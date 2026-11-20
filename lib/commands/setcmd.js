const { getString, fmt } = require("../lang/lang"), 
  lang = getString("mediacmd"), 
  fs = require("fs"), 
  path = require("path"), 
  crypto = require("crypto"), 
  { downloadContentFromMessage } = require("@whiskeysockets/baileys"), 
  { DATA_DIR } = require("../database/database"), 
  { canUse } = require("../helpers/access"), 
  MEDIA_DIR = path.join(DATA_DIR, "cmdmedia"), 
  STORE_FILE = path.join(DATA_DIR, "setcmd.json"), 
  MAX_TRIGGERS = 500, 
  MAX_TRIGGER_LENGTH = 50, 
  MAX_BYTES = (Number(process.env.CMD_MAX_MB) || 50) * 1024 * 1024, 
  COOLDOWN_MS = 3000, 
  SEEN_MAX = 2000, 
  MAX_TEXT_LENGTH = 500, 
  AUTO_GROUPS = process.env.CMD_GROUPS !== "false", 
  AUTO_PRIVATE = process.env.CMD_PRIVATE !== "false", 
  ALLOW_FROMME = process.env.CMD_ALLOW_FROMME === "true", 
  BLOCKED = new Set(["__proto__", "constructor", "prototype"]), 
  TYPES = new Set(["sticker", "image", "video", "audio", "document"]), 
  FILE_REGEX = /^[a-z0-9]+-[a-f0-9]+\.[a-z0-9]{1,6}$/;
function normalize(left) {
  return String(left || "").normalize("NFKC").replace(/\s+/g, " ")["trim"]().toLowerCase();
}
function validateTrigger(value, input) {
  if (!value)
    return lang.TRIGGER_CANNOT_BE_EMPTY;
  if ((value.length > MAX_TRIGGER_LENGTH))
    return fmt(lang.TRIGGER_IS_TOO_LONG_MAX_CHARACTERS, { MAX_TRIGGER_LENGTH });
  if (/[\u0000-\u001f\u007f]/.test(value))
    return lang.TRIGGER_CONTAINS_INVALID;
  if (BLOCKED.has(value))
    return lang.THAT_TRIGGER_NAME_IS_RESERVED;
  const text = String((input || "")).toLowerCase();
  if (text && value.startsWith(text))
    return fmt(lang.TRIGGERS_CANNOT_START_WITH_THE, ({ prefix: input }));
  return null;
}
function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
let cache = null, 
  loadErrorLogged = false;
function emptyData() {
  return Object.create(null);
}
function loadStore() {
  try {
    fs.mkdirSync(MEDIA_DIR, { recursive: true });
    if (!fs.existsSync(STORE_FILE))
      return { data: emptyData(), error: null };
    const trimmedText = fs.readFileSync(STORE_FILE, "utf8").trim();
    if (!trimmedText) {
      return { data: emptyData(), error: null };
    }
    let sourceData;
    try {
      sourceData = JSON.parse(trimmedText);
    }
    catch {
      return { data: null, error: lang.DATA_SETCMD_JSON_CONTAINS_INVALID };
    }
    if (!sourceData || ((typeof sourceData) !== "object") || Array.isArray(sourceData))
      return { data: null, error: lang.DATA_SETCMD_JSON_HAS_AN_INVALID };
    const data = emptyData();
    for (const [item, mediaMessage2] of Object.entries(sourceData)) {
      if (BLOCKED.has(item))
        continue;
      if (!mediaMessage2 || ((typeof mediaMessage2) !== "object"))
        continue;
      if (typeof mediaMessage2.file !== "string" || !FILE_REGEX.test(mediaMessage2.file))
        continue;
      if (!TYPES.has(mediaMessage2.type))
        continue;
      data[item] = {
        file: mediaMessage2.file,
        type: mediaMessage2.type,
        mimetype: ((typeof mediaMessage2.mimetype) === "string") ? mediaMessage2.mimetype : "",
        mode: (mediaMessage2.mode === "contains") ? "contains" : "exact",
        ptt: mediaMessage2.ptt === true,
        gifPlayback: (mediaMessage2.gifPlayback === (true)),
        isAnimated: (mediaMessage2.isAnimated === (true)),
        fileName: ((typeof mediaMessage2.fileName) === "string") ? mediaMessage2.fileName : "",
        caption: typeof mediaMessage2.caption === "string" ? mediaMessage2.caption : "",
        size: Number(mediaMessage2.size) || 0,
        createdAt: Number(mediaMessage2.createdAt) || 0
      };
    }
    return { data, error: null };
  }
  catch (caughtError5) {
    return console.error("setcmd load error:", caughtError5), { data: null, error: lang.COULD_NOT_READ_THE_TRIGGER_STORAGE };
  }
}
function getStore() {
  if (cache)
    return { data: cache.data, error: null };
  const graphqlResponse = loadStore();
  if (graphqlResponse.error)
    return (!loadErrorLogged && ((console.error("setcmd storage error:", graphqlResponse.error), loadErrorLogged = true)), graphqlResponse);
  return loadErrorLogged = false, cache = { data: graphqlResponse.data, contains: null }, { data: cache.data, error: null };
}
function saveStore(input) {
  try {
    {
      fs.mkdirSync(DATA_DIR, { recursive: true });
      const items = "".concat(STORE_FILE, ".").concat(process.pid, ".tmp");
      return fs.writeFileSync(items, (JSON.stringify(input, null, 2) + "\n")), fs.renameSync(items, STORE_FILE), cache = { data: input, contains: null }, true;
    }
  }
  catch (caughtError6) {
    return console.error("setcmd save error:", caughtError6), false;
  }
}
function containsList() {
  if (!cache)
    return [];
  if (!cache.contains) {
    {
      cache.contains = [];
      for (const [trigger, sourceData] of Object.entries(cache.data)) {
        {
          if ((sourceData.mode !== "contains"))
            continue;
          cache.contains.push({
            trigger,
            re: new RegExp("(^|[^\\p{L}\\p{N}_])".concat(escapeRegex(trigger), "($|[^\\p{L}\\p{N}_])"), "u")
          });
        }
      }
    }
  }
  return cache.contains;
}
function has(input, input2) {
  return Object.prototype.hasOwnProperty.call(input, input2);
}
function mediaPath(fileName) {
  if (!FILE_REGEX.test(fileName))
    throw new Error(lang.INVALID_MEDIA_FILE_NAME);
  return path.join(MEDIA_DIR, fileName);
}
function cleanupOrphans(store, fileNames) {
  const set = new Set(Object.values(store).map(item => item.file));
  for (const entry of new Set(fileNames)) {
    {
      if (!entry || set.has(entry))
        continue;
      try {
        fs.unlinkSync(mediaPath(entry));
      }
      catch { }
    }
  }
}
const WRAPPERS = [
  "ephemeralMessage",
  "viewOnceMessage",
  "viewOnceMessageV2",
  "viewOnceMessageV2Extension",
  "documentWithCaptionMessage",
  "editedMessage"
];
function unwrap(messageContent) {
  let sourceData = messageContent;
  for (let index = 0; (index < 5) && sourceData; index++) {
    const foundItem = WRAPPERS.find(item => sourceData[item]?.message);
    if (!foundItem)
      break;
    sourceData = sourceData[foundItem].message;
  }
  return (sourceData || (null));
}
function getMedia(message) {
  const mediaMessage = unwrap(message);
  if (!mediaMessage)
    return null;
  if (mediaMessage.stickerMessage)
    return { type: "sticker", data: mediaMessage.stickerMessage };
  if (mediaMessage.imageMessage)
    return { type: "image", data: mediaMessage.imageMessage };
  if (mediaMessage.videoMessage)
    return { type: "video", data: mediaMessage.videoMessage };
  if (mediaMessage.audioMessage)
    return { type: "audio", data: mediaMessage.audioMessage };
  if (mediaMessage.documentMessage)
    return { type: "document", data: mediaMessage.documentMessage };
  return null;
}
function toNumber(input) {
  if ((input == (null)))
    return 0;
  if (((typeof input) === "number"))
    return input;
  if (((typeof input.toNumber) === "function"))
    return input.toNumber();
  return Number(input) || 0;
}
function extensionFor(graphqlResponse) {
  const text = graphqlResponse.data?.fileName || "";
  if (text.includes(".")) {
    const normalizedText = text.split(".").pop().toLowerCase();
    if (/^[a-z0-9]{1,5}$/.test(normalizedText))
      return normalizedText;
  }
  const text2 = graphqlResponse.data?.mimetype || "".split(";")[0], 
    sourceData = text2.split("/")[1] || "".toLowerCase();
  if ((sourceData === "jpeg"))
    return "jpg";
  if ((sourceData === "mpeg"))
    return "mp3";
  if (/^[a-z0-9]{1,5}$/.test(sourceData))
    return sourceData;
  return "bin";
}
async function downloadToBuffer(graphqlResponse) {
  const result = await downloadContentFromMessage(graphqlResponse.data, graphqlResponse.type), 
    items = [];
  for await (const entry of result) {
    items.push(entry);
  }
  return Buffer.concat(items);
}
function writeMediaFile(fileName, buffer) {
  fs.mkdirSync(MEDIA_DIR, { recursive: true });
  const combinedValue = (("".concat(Date.now().toString(36), "-").concat(crypto.randomBytes(6).toString("hex"))) + (".".concat(extensionFor(buffer))));
  return fs.writeFileSync(mediaPath(combinedValue), fileName, { flag: "wx" }), combinedValue;
}
function removeMediaFile(fileName) {
  try {
    fs.unlinkSync(mediaPath(fileName));
  }
  catch { }
}
function buildEntry(graphqlResponse, file, size, metadata) {
  const mimeType = graphqlResponse.data || {};
  return {
    file,
    type: graphqlResponse.type,
    mimetype: mimeType.mimetype || "",
    mode: metadata,
    ptt: (graphqlResponse.type === "audio") && (mimeType.ptt === (true)),
    gifPlayback: (graphqlResponse.type === "video") && mimeType.gifPlayback === true,
    isAnimated: (graphqlResponse.type === "sticker") && (mimeType.isAnimated === (true)),
    fileName: (graphqlResponse.type === "document") ? mimeType.fileName || "" : "",
    caption: ((typeof mimeType.caption) === "string") ? mimeType.caption : "",
    size,
    createdAt: Date.now()
  };
}
function buildContent(mediaMessage3, buffer) {
  switch (mediaMessage3.type) {
    case "sticker":
      return { sticker: buffer };
    case "image":
      return mediaMessage3.caption ? { image: buffer, caption: mediaMessage3.caption } : { image: buffer };
    case "video":
      {
        {
          const options = { video: buffer };
          if (mediaMessage3.caption)
            options.caption = mediaMessage3.caption;
          if (mediaMessage3.gifPlayback)
            options.gifPlayback = true;
          if (mediaMessage3.mimetype)
            options.mimetype = mediaMessage3.mimetype;
          return options;
        }
      }
    case "audio":
      return {
        audio: buffer,
        mimetype: mediaMessage3.mimetype || "audio/mpeg",
        ptt: mediaMessage3.ptt
      };
    case "document":
      {
        {
          const options2 = {
            document: buffer,
            mimetype: mediaMessage3.mimetype || "application/octet-stream",
            fileName: mediaMessage3.fileName || "file"
          };
          if (mediaMessage3.caption)
            options2.caption = mediaMessage3.caption;
          return options2;
        }
      }
    default:
      throw new Error(lang.UNSUPPORTED_MEDIA_TYPE);
  }
}
const sentIds = new Set();
function rememberSent(messageId) {
  if (!messageId)
    return;
  sentIds.add(messageId), (sentIds.size > SEEN_MAX) && sentIds.delete(sentIds.values().next().value);
}
async function sendEntry(sock, chatJid, quoted, entry) {
  let sourceData;
  try {
    sourceData = fs.readFileSync(mediaPath(entry.file));
  }
  catch (caughtError7) {
    {
      if (caughtError7 && (caughtError7.code === "ENOENT")) {
        {
          const error = new Error("MEDIA_MISSING");
          error.code = "MEDIA_MISSING";
          throw error;
        }
      }
      throw caughtError7;
    }
  }
  const sentMessage = await sock.sendMessage(chatJid, buildContent(entry, sourceData), quoted ? { quoted } : {});
  return (rememberSent(sentMessage?.key?.id)), sentMessage;
}
const seen = new Set(), 
  lastFired = new Map();
function markSeen(messageId) {
  seen.add(messageId), (seen.size > SEEN_MAX) && seen.delete(seen.values().next().value);
}
async function handle(messageUpdate, key, context) {
  try {
    if (!key || !key.message || !key.key)
      return;
    const jid = key.key.remoteJid, 
      id = key.key.id;
    if (!jid || !id || jid === "status@broadcast")
      return;
    if (sentIds.has(id))
      return;
    if (key.key.fromMe && !ALLOW_FROMME)
      return;
    const sourceData = jid.endsWith("@g.us");
    if (!sourceData && !/@(s\.whatsapp\.net|lid)$/.test(jid))
      return;
    if (sourceData && !AUTO_GROUPS)
      return;
    if (!sourceData && !AUTO_PRIVATE)
      return;
    const sourceData2 = "".concat(jid, "|").concat(id);
    if (seen.has(sourceData2))
      return;
    const sourceData3 = unwrap(key.message), 
      items = sourceData3?.conversation || sourceData3?.extendedTextMessage?.text || "";
    if (!items || (items.length > MAX_TEXT_LENGTH))
      return;
    const text = normalize(items);
    if (!text)
      return;
    const normalizedText2 = String((context || process.env.PREFIX || ".")).toLowerCase();
    if (normalizedText2 && text.startsWith(normalizedText2))
      return;
    const { data: sourceData4, error } = getStore();
    if (error || !sourceData4)
      return;
    let sourceData5 = null;
    if (has(sourceData4, text)) {
      sourceData5 = text;
    }
    else {
      for (const entry of containsList()) {
        {
          if (entry.re.test(text)) {
            {
              sourceData5 = entry.trigger;
              break;
            }
          }
        }
      }
    }
    if (!sourceData5)
      return;
    if (!await canUse(messageUpdate, key))
      return;
    markSeen(sourceData2);
    const sourceData6 = "".concat(jid, "|").concat(sourceData5), 
      timestamp = Date.now();
    if (((timestamp - (lastFired.get(sourceData6) || 0)) < COOLDOWN_MS))
      return;
    lastFired.set(sourceData6, timestamp), (lastFired.size > SEEN_MAX) && lastFired.delete(lastFired.keys().next().value), await sendEntry(messageUpdate, jid, key, sourceData4[sourceData5]);
  }
  catch (caughtError8) {
    {
      if (caughtError8 && (caughtError8.code === "MEDIA_MISSING"))
        console.error("setcmd: saved media file is missing on disk for a trigger.");
      else {
        console.error("setcmd auto-reply error:", caughtError8);
      }
    }
  }
}
const attached = new WeakSet();
function attach(client, options) {
  if (!client || !client.ev || ((typeof client.ev.on) !== "function"))
    return false;
  if (attached.has(client))
    return false;
  return attached.add(client), client.ev.on("messages.upsert", ({ messages, type }) => {
    {
      if ((type !== "notify"))
        return;
      for (const message of messages || []) {
        handle(client, message, options).catch(input => console.error("setcmd listener error:", input));
      }
    }
  }), true;
}
module.exports = {
  DATA_DIR,
  MEDIA_DIR,
  STORE_FILE,
  MAX_TRIGGERS,
  MAX_BYTES,
  normalize,
  validateTrigger,
  getStore,
  saveStore,
  has,
  getMedia,
  unwrap,
  toNumber,
  downloadToBuffer,
  writeMediaFile,
  removeMediaFile,
  buildEntry,
  cleanupOrphans,
  sendEntry,
  handle,
  attach
};
