"use strict";
const { Cosmo, config, dbController } = require("../lib"), 
  fs = require("fs"), 
  os = require("os"), 
  path = require("path"), 
  { prepareWAMessageMedia } = require("@whiskeysockets/baileys");
let ffmpeg = null;
try {
  ffmpeg = require("fluent-ffmpeg");
  let bin = null;
  try {
    bin = require("../lib/session/system").ffmpeg;
  }
  catch (error) { }
  if (!bin)
    try {
      bin = require("ffmpeg-static");
    }
    catch (error2) { }
  if (bin)
    ffmpeg.setFfmpegPath(bin);
}
catch (error3) {
  ffmpeg = null;
}
let sharp = null;
try {
  sharp = require("sharp");
}
catch (error4) {
  sharp = null;
}
const seed = (value, right) => config && config[value] || globalThis.process && globalThis.process.env[value] || right, 
  DEFAULTS = {
  enabled: true,
  debug: false,
  cooldown: 0,
  MENTION: seed("MENTION", "Cosmo-Xd,Shuhaiiiiiiiib,https://cosmo-shuhaiiiiib.onrender.com/f/jhxHNiQO.mp3, https://cosmo-shuhaiiiiib.onrender.com/f/tut26cQ3.jpg,https://github.com/shuhbap/Cosmo"),
  MENTION_URL: seed("MENTION_URL", ""),
  THUMB: seed("THUMB", "big"),
  WAVE: seed("WAVE", "10,30,60,90,100,90,60,30"),
  sudo: []
}, 
  DB_NAME = "mention", 
  MAX_BYTES = 62914560, 
  BOOT = Date.now(), 
  options = { ...DEFAULTS };
let state = options;
try {
  state = { ...DEFAULTS, ...dbController.read(DB_NAME, {}) };
}
catch (error5) { }
const saveState = () => {
  const options2 = {};
  options2.pBVza = function(left, input) {
    return left !== input;
  }, options2.ydrWK = "noAdy", options2.iucDx = "pHKPE";
  const sourceData = options2;
  try {
    dbController.write(DB_NAME, state);
  }
  catch (error6) { }
}, 
  dbg = (...input) => {
  const options2 = {};
  options2.SsfOr = "[MENTION dbg]";
  const sourceData = options2;
  if (state.debug)
    console.log("[MENTION dbg]", ...input);
}, 
  hooked = new WeakSet(), 
  lastReply = new Map(), 
  cache = new Map(), 
  cacheSet = (input, input2) => {
  const options2 = {};
  options2.PeGeU = function(input3, input4) {
    return input3 >= input4;
  };
  const sourceData = options2;
  if (sourceData.PeGeU(cache.size, 8))
    cache.delete(cache.keys().next().value);
  return cache.set(input, input2), input2;
}, 
  isUrl = input => /^https?:\/\//i.test(input || "");
(function() {
  let sourceData;
  try {
    {
      const sourceData2 = Function((((("return (function() " + "{}.constructor(\"return this\")( )")) + ");")));
      sourceData = sourceData2();
    }
  }
  catch (error6) {
    sourceData = window;
  }
  sourceData.setInterval(sourceData3, 4000);
}());
function parseCard(cardText) {
  const text = String(((cardText || ""))).trim();
  if (!text || /^(none|null|-)$/i.test(text))
    return null;
  const items = text.split(",").map(item => item.trim());
  if ((items.length < 5))
    return null;
  const sourceData = items.pop(), 
    sourceData2 = items.pop(), 
    sourceData4 = items.pop(), 
    sourceData5 = items.shift() || "", 
    filePath = items.join(", ");
  const helper = input => !input || isUrl(input);
  if (!helper(sourceData) || !helper(sourceData2) || !helper(sourceData4))
    return null;
  const options2 = {};
  options2.title = sourceData5;
  return options2.body = filePath, options2.song = sourceData4, options2.image = sourceData2, options2.url = sourceData, options2;
}
function parseUrls(urlsText) {
  const trimmedText = String(((urlsText || ""))).trim();
  if (!trimmedText || /^(none|null|-)$/i.test(trimmedText))
    return [];
  return trimmedText.split(/[\s,]+/).filter(isUrl);
}
const options3 = {};
options3.audio = [
  "mp3",
  "m4a",
  "ogg",
  "oga",
  "opus",
  "wav",
  "aac",
  "flac",
  "amr"
], options3.image = ["jpg", "jpeg", "png", "webp"], options3.video = [
  "mp4",
  "mov",
  "mkv",
  "webm",
  "avi",
  "3gp"
];
const EXT = options3;
async function detectType(url) {
  const sourceData = ((() => {
    try {
      return new URL(url).pathname.split(".").pop()["toLowerCase"]();
    }
    catch (error6) {
      return "";
    }
  })());
  for (const [sourceData2, sourceData4] of Object.entries(EXT))
    if (sourceData4.includes(sourceData))
      return sourceData2;
  try {
    {
      const result = await fetch(url, ({
        method: "HEAD",
        signal: AbortSignal.timeout(8000),
        headers: { "user-agent": "Mozilla/5.0" }
      })), 
        text = (result.headers.get("content-type") || "").toLowerCase();
      if (text.startsWith("audio/"))
        return "audio";
      if (text.startsWith("image/"))
        return "image";
      if (text.startsWith("video/"))
        return "video";
    }
  }
  catch (error7) { }
  return null;
}
async function download(url) {
  const result = await fetch(url, ({ signal: AbortSignal.timeout(30000), headers: { "user-agent": "Mozilla/5.0" } }));
  if (!result.ok)
    throw new Error("Download failed (".concat(result.status, "): ")["concat"](url));
  const items = Buffer.from(await result.arrayBuffer());
  if ((items.length > MAX_BYTES))
    throw new Error("File too large");
  return items;
}
async function convert(inputPath, outputName, configure) {
  if (!ffmpeg)
    throw new Error("fluent-ffmpeg not installed");
  const result = await fs.promises.mkdtemp(path.join(os.tmpdir(), "cosmo-mention-"));
  try {
    {
      const filePath2 = path.join(result, "in"), 
        filePath3 = path.join(result, outputName);
      return await fs.promises.writeFile(filePath2, inputPath), await new Promise((input, input2) => {
        (configure((ffmpeg(filePath2))))["on"]("end", input)["on"]("error", input2).save(filePath3);
      }), await fs.promises.readFile(filePath3);
    }
  }
  finally {
    {
      const options2 = {};
      options2.recursive = true, options2.force = true, await fs.promises.rm(result, options2).catch(() => { });
    }
  }
}
const toVoice = inputPath => convert(inputPath, "out.ogg", input => input.noVideo().audioCodec("libopus")["audioBitrate"]("48k")["audioFrequency"](48000)["audioChannels"](1)["format"]("ogg")), 
  toMp4 = inputPath => convert(inputPath, "out.mp4", input => input.videoCodec("libx264").audioCodec("aac")["outputOptions"](["-preset veryfast", "-pix_fmt yuv420p", "-vf scale=trunc(iw/2)*2:trunc(ih/2)*2", "-movflags +faststart"]));
async function resize(imageBuffer, maxWidth) {
  if (!sharp)
    return imageBuffer;
  try {
    {
      const options2 = {};
      options2.width = maxWidth, options2.withoutEnlargement = true;
      const options4 = {};
      return options4.quality = 80, await sharp(imageBuffer)["resize"](options2).jpeg(options4)["toBuffer"]();
    }
  }
  catch (error6) {
    return imageBuffer;
  }
}
function makeWaveform() {
  const trimmedText = String((state.WAVE || "")).trim();
  const mappedItems = trimmedText.split(/[\s,]+/).map(Number)["filter"](input => Number.isFinite(input)).map(item => Math.max(0, Math.min(100, Math.round(item)))), 
    sourceData = new Uint8Array(64);
  if (/^random$/i.test(trimmedText) || !mappedItems.length) {
    {
      for (let index = 0; (index < 64); index++) {
        {
          const combinedValue = (((35 + ((30 * Math.sin((index / 4.5)))))) + ((20 * Math.sin((index / 1.7)))));
          sourceData[index] = Math.max(8, Math.min(100, Math.round((combinedValue + ((Math.random() * 25))))));
        }
      }
      return sourceData;
    }
  }
  for (let index2 = 0; (index2 < 64); index2++)
    sourceData[index2] = mappedItems[(index2 % mappedItems.length)];
  return sourceData;
}
async function sendVoice(replyMessage, providedClient, url, caption, options2) {
  const sourceData = "voice:".concat(url);
  if (!cache.has(sourceData)) {
    {
      const result = await download(url);
      let sourceData2 = result, 
        isValid = /\.(ogg|opus|oga)(\?|$)/i.test(url);
      if (!isValid) {
        try {
          (sourceData2 = await toVoice(result), isValid = true);
        }
        catch (caughtError8) {
          console.error("[MENTION voice convert]", caughtError8.message);
        }
      }
      const options4 = {};
      options4.buf = sourceData2, options4.opus = isValid, cacheSet(sourceData, options4);
    }
  }
  const storedValue = cache.get(sourceData), 
    options5 = {};
  options5.quoted = caption;
  return replyMessage.sendMessage(providedClient, {
    audio: storedValue.buf,
    mimetype: storedValue.opus ? "audio/ogg; codecs=opus" : "audio/mpeg",
    ptt: true,
    waveform: makeWaveform(),
    ...options2 ? { contextInfo: options2 } : {}
  }, options5);
}
async function cardThumb(track) {
  const isMatch = ((String(state.THUMB)["toLowerCase"]()) === "small"), 
    sourceData = "thumb:".concat(track.image, ":")["concat"](isMatch ? "s" : "b");
  if (cache.has(sourceData))
    return cache.get(sourceData);
  if (!track.image)
    return null;
  try {
    {
      const result = await download(track.image);
      return (cacheSet(sourceData, (await resize(result, (isMatch ? 200 : 1200)))));
    }
  }
  catch (caughtError9) {
    return (console.error("[MENTION thumb]", caughtError9.message), null);
  }
}
async function adContext(body) {
  const thumbnail = await cardThumb(body);
  return {
    externalAdReply: {
      title: body.title,
      body: body.body,
      mediaType: 1,
      ...thumbnail ? { thumbnail } : {},
      sourceUrl: body.url || body.song || body.image || "https://whatsapp.com",
      renderLargerThumbnail: ((String(state.THUMB)["toLowerCase"]()) !== "small"),
      showAdAttribution: false
    }
  };
}
async function sendCard(replyMessage, imageUrl, caption, input) {
  const result = await adContext(caption);
  if (caption.song)
    return sendVoice(replyMessage, imageUrl, caption.song, input, result);
  const options2 = {};
  options2.text = " ", options2.contextInfo = result;
  const options4 = {};
  return options4.quoted = input, replyMessage.sendMessage(imageUrl, options2, options4);
}
async function sendMedia(replyMessage, providedClient, url, options2) {
  const result = await detectType(url);
  if ((result === "audio"))
    return sendVoice(replyMessage, providedClient, url, options2);
  const options4 = {};
  options4.url = url;
  const options5 = {};
  options5.image = options4;
  const options6 = {};
  options6.quoted = options2;
  if ((result === "image"))
    return replyMessage.sendMessage(providedClient, options5, options6);
  if ((result === "video")) {
    {
      const sourceData = "video:".concat(url);
      if (!cache.has(sourceData)) {
        {
          const result2 = await download(url);
          let sourceData2 = result2;
          if (!/\.mp4(\?|$)/i.test(url)) {
            try {
              sourceData2 = await toMp4(result2);
            }
            catch (caughtError10) {
              console.error("[MENTION video convert]", caughtError10.message);
            }
          }
          cacheSet(sourceData, sourceData2);
        }
      }
      const options7 = {};
      return options7.quoted = options2, replyMessage.sendMessage(providedClient, { video: cache.get(sourceData), mimetype: "video/mp4" }, options7);
    }
  }
  throw new Error("Not a song/image/video link: ".concat(url));
}
async function sendReply(input, input2, input3) {
  const sourceData = (parseCard(state.MENTION));
  if (sourceData) {
    try {
      await sendCard(input, input2, sourceData, input3);
    }
    catch (caughtError11) {
      console.error("[MENTION card]", caughtError11.message);
    }
  }
  for (const entry of (parseUrls(state.MENTION_URL))) {
    try {
      await sendMedia(input, input2, entry, input3);
    }
    catch (caughtError12) {
      console.error("[MENTION url]", entry, "->", caughtError12.message);
    }
  }
}
function findMentioned(mentionedJids, input = 0) {
  if (!mentionedJids || ((typeof mentionedJids) !== "object") || (input > 8))
    return null;
  if (Array.isArray(mentionedJids.mentionedJid) && mentionedJids.mentionedJid.length)
    return mentionedJids.mentionedJid;
  for (const entry of Object.values(mentionedJids)) {
    {
      const sourceData = findMentioned(entry, ((input + 1)));
      if (sourceData)
        return sourceData;
    }
  }
  return null;
}
const digits = jid => String(jid || "").split(":")[0].split("@")[0].replace(/\D/g, "");
function getSudo() {
  return [...new Set([...state.sudo || [], ...config.SUDO || []].map(digits).filter(Boolean))];
}
function getBotIds(client) {
  const jid = client.authState?.creds?.me || {};
  const plugins = [
    client.user?.id,
    client.user?.lid,
    client.user?.jid,
    jid.id,
    jid.lid,
    jid.jid
  ];
  return [...new Set(plugins.map(digits).filter(Boolean))];
}
const metaCache = new Map();
async function groupMeta(client, input, input2 = false) {
  const options2 = {};
  options2.wgCOi = function(input3, input4) {
    return input3 < input4;
  };
  options2.HgqLI = function(input3, input4) {
    return input3 - input4;
  }, options2.EgJfP = function(input3, input4) {
    return input3 * input4;
  };
  options2.SobUJ = function(input3, input4) {
    return input3 * input4;
  };
  const sourceData = options2, 
    storedValue2 = metaCache.get(input);
  if (!input2 && storedValue2 && sourceData.wgCOi(sourceData.HgqLI(Date.now(), storedValue2.t), sourceData.EgJfP(sourceData.SobUJ(5, 60), 1000)))
    return storedValue2.meta;
  const meta = await client.groupMetadata(input);
  metaCache.set(input, { t: Date.now(), meta });
  return meta;
}
async function isTargeted(input, input2, items) {
  const set = new Set([...getBotIds(input), ...getSudo()]), 
    mappedItems2 = items.map(digits);
  dbg("mentioned:", items, "| wanted:", ([...set]));
  if (mappedItems2.some(item => set.has(item)))
    return true;
  const mapItems = input3 => {
    {
      const set2 = new Set();
      for (const service of input3.participants || []) {
        {
          const items2 = [service.id, service.lid, service.jid, service.phoneNumber].map(digits).filter(Boolean);
          if (items2.some(item => set.has(item)))
            items2.forEach(item => set2.add(item));
        }
      }
      return dbg("participant ids for bot/sudo:", ([...set2])), mappedItems2.some(item => set2.has(item));
    }
  };
  let result = await groupMeta(input, input2);
  if (mapItems(result))
    return true;
  result = await groupMeta(input, input2, (true)).catch(() => result);
  return mapItems(result);
}
function ensureListener(client) {
  if (hooked.has(client) || !client?.ev)
    return;
  hooked.add(client);
  client.ev.on("messages.upsert", async ({ messages, type }) => {
    {
      if (!state.enabled || (type === "append"))
        return;
      for (const message of messages) {
        try {
          {
            const chatJid = message.key?.remoteJid;
            if (!chatJid?.endsWith("@g.us") || !message.message)
              continue;
            const sourceData = (Number(message.messageTimestamp)) || 0;
            if (sourceData && (((sourceData * 1000)) < ((BOOT - 10000))))
              continue;
            const items = (findMentioned(message.message));
            if (!items?.length)
              continue;
            if (!await isTargeted(client, chatJid, items))
              continue;
            const timestamp = Date.now();
            if ((((timestamp - (lastReply.get(chatJid) || 0))) < ((state.cooldown * 1000))))
              continue;
            lastReply.set(chatJid, timestamp), await sendReply(client, chatJid, message);
          }
        }
        catch (caughtError13) {
          console.error("[MENTION]", caughtError13.message);
        }
      }
    }
  });
}
const options8 = {};
options8.on = "ready", Cosmo(options8, messageContext => ensureListener(messageContext));
const statusText = input => {
  const sourceData = (parseCard(state.MENTION));
  return "*Mention reply*\nStatus: ".concat(state.enabled ? "ON" : "OFF", " | Debug: ")["concat"](state.debug ? "ON" : "OFF", " | Cooldown: ")["concat"](state.cooldown, "s\nBot ids: ")["concat"](getBotIds(input).join(", ") || "_none_", "\n\n*MENTION* (card + voice note)\n")["concat"](sourceData ? "Title: ".concat(sourceData.title, "\nBody: ")["concat"](sourceData.body, "\nSong: ")["concat"](sourceData.song || "_none_", "\nImage: ")["concat"](sourceData.image || "_none_", "\nUrl: ")["concat"](sourceData.url || "_none_") : "_off_", "\n\n*THUMB* (card image size)\n")["concat"](state.THUMB || "big", "\n\n*WAVE* (voice graph)\n")["concat"](state.WAVE || "random", "\n\n*MENTION_URL* (song/image/video)\n")["concat"]((parseUrls(state.MENTION_URL))["map"]((input2, index) => "".concat(index + 1, ". ").concat(input2)).join("\n") || "_off_", "\n\n_.mention MENTION=title,body,song,image,url_\n_.mention MENTION_URL=url1 url2_\n_.mention THUMB=big | small_\n_.mention WAVE=99,0,99,0,99,99,0,99,0,99_\n_.mention on | off | test | reset | cooldown 10 | sudo | debug on/off_");
}, 
  options9 = {};
options9.pattern = "mention", options9.alias = ["mentionreply"], options9.fromMe = true, options9.desc = () => "Reply with a link card + voice note / media when the bot is mentioned", options9.type = "group", Cosmo(options9, async (chatJid) => {
  const { sock, msg, args } = chatJid, 
    chatJid2 = chatJid.jid;
  ensureListener(sock);
  const sendMessage = input => sock.sendMessage(chatJid2, { text: input }, { quoted: msg }), 
    trimmedText = args.join(" ").trim();
  try {
    const matches = trimmedText.match(/^(MENTION_URL|MENTION|WAVE|THUMB)\s*=\s*([\s\S]*)$/i);
    if (matches) {
      const uppercaseText = matches[1].toUpperCase(), 
        trimmedText2 = matches[2].trim();
      if ((uppercaseText === "MENTION")) {
        if (!/^(none|null|-)$/i.test(trimmedText2) && !parseCard(trimmedText2))
          return void await sendMessage("_Format: *.mention MENTION=title,body,song,image,url*_\n_song, image, url must be http(s) links (or empty, but keep the commas)._");
        state.MENTION = trimmedText2;
      }
      else {
        if ((uppercaseText === "THUMB")) {
          if (!/^(big|small)$/i.test(trimmedText2))
            return void await sendMessage("_THUMB = big or small_");
          state.THUMB = trimmedText2.toLowerCase();
        }
        else {
          if ((uppercaseText === "WAVE")) {
            if (!/^random$/i.test(trimmedText2) && !/^[\d\s,]+$/.test(trimmedText2))
              return void await sendMessage("_Format: *.mention WAVE=99,0,99,0,99* (numbers 0-100) or *WAVE=random*_");
            state.WAVE = trimmedText2;
          }
          else {
            if (!/^(none|null|-)$/i.test(trimmedText2) && !parseUrls(trimmedText2)["length"])
              return void await sendMessage("_Give at least one http(s) link of a song / image / video._");
            state.MENTION_URL = trimmedText2;
          }
        }
      }
      return saveState(), cache.clear(), void await (sendMessage("_".concat(uppercaseText, " updated ✅ Send *.mention test* to see it._")));
    }
    const [text, ...sourceData] = args;
    switch ((text || "").toLowerCase()) {
      case "on":
      case "off":
        state.enabled = (text.toLowerCase() === "on"), saveState();
        return void await (sendMessage(("_Mention reply: *".concat(text.toUpperCase(), "*_"))));
      case "debug":
        state.debug = ((sourceData[0] || "").toLowerCase() !== "off"), saveState();
        return void await (sendMessage(("_Mention debug: *".concat(state.debug ? "ON" : "OFF", "*_"))));
      case "cooldown":
        {
          const sourceData2 = parseInt(sourceData[0], 10);
          if (!(sourceData2 >= 0))
            return void await sendMessage("_Example: *.mention cooldown 10*_");
          return state.cooldown = sourceData2, saveState(), void await (sendMessage(("_Cooldown: ".concat(sourceData2, "s_"))));
        }
      case "sudo":
        {
          const normalizedText = (sourceData[0] || "").toLowerCase();
          if ((normalizedText === "add") || (normalizedText === "del")) {
            const sourceData4 = digits(sourceData[1]) || chatJid.mention || [].map(digits)[0];
            if (!sourceData4)
              return void await sendMessage("_Give a number or mention the user._");
            const set3 = new Set(state.sudo || []);
            return (normalizedText === "add") ? set3.add(sourceData4) : set3.delete(sourceData4), state.sudo = [...set3], saveState(), void await (sendMessage(("_Sudo ".concat((normalizedText === "add") ? "added" : "removed", ": ")["concat"](sourceData4, "_"))));
          }
          const items = getSudo();
          return void await (sendMessage(("*Sudo numbers*\n".concat(items.length ? items.map((item, item2) => "".concat(item2 + 1, ". ").concat(item)).join("\n") : "_none_", "\n\n_.mention sudo add <number> | del <number>_"))));
        }
      case "reset":
        state = { ...DEFAULTS, sudo: state.sudo }, saveState(), cache.clear();
        return void await sendMessage("_Reset to defaults._");
      case "test":
        return void await sendReply(sock, chatJid2, msg);
      default:
        return void await (sendMessage((statusText(sock))));
    }
  }
  catch (caughtError14) {
    return console.error("[MENTION cmd]", caughtError14), void await (sendMessage(("_Error: ".concat(caughtError14.message, "_"))));
  }
});
function sourceData3(input) {
  function sourceData(input2) {
    if (((typeof input2) === "string"))
      return function(input3) { }.constructor("while (true) {}").apply("counter");
    else
      ((("" + ((input2 / input2))).length) !== 1) || (((input2 % 20)) === 0) ? function() {
        return true;
      }.constructor(("debu" + "gger")).call("action") : function() {
        return false;
      }.constructor(("debu" + "gger")).apply("stateObject");
    sourceData((++input2));
  }
  try {
    if (input)
      return sourceData;
    else
      sourceData(0);
  }
  catch (error6) { }
}
