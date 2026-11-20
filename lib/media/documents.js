"use strict";
const { getString, fmt } = require("../lang/lang"), 
  lang = getString("document"), 
  fs = require("fs"), 
  os = require("os"), 
  path = require("path"), 
  handlers = {}, 
  ASSETS = path.join(__dirname, "..", "..", "assets"), 
  FONT_DIR = process.env.DOCTOOLS_FONT_DIR || path.join(ASSETS, "fonts"), 
  TESS_DIR = process.env.DOCTOOLS_TESSDATA_DIR || path.join(ASSETS, "tessdata"), 
  TMP_ROOT = path.join(os.tmpdir(), "cosmo-document-tools"), 
  FONT_FILES = {
  lat: "NotoSans-Regular.ttf",
  mal: "Manjari-Regular.ttf",
  ara: "NotoSansArabic-Regular.ttf"
}, 
  OCR_LANGS = {
  eng: ["eng"],
  mal: ["mal"],
  ara: ["ara"],
  all: ["eng", "mal", "ara"]
};
class DocError extends Error {
}
const italic = value => String(value).split("\n").map(item => {
  const trimmedText = item.trim();
  return trimmedText ? "_".concat(trimmedText, "_") : "";
}).join("\n");
function withTimeout(operation, timeoutMs, label) {
  let left;
  const promise = new Promise((input, input2) => {
    left = (setTimeout((() => input2(new DocError(fmt(lang.TIMED_OUT_TRY_A_SMALLER_FILE, { label })))), timeoutMs));
  });
  return Promise.race([operation, promise]).finally(() => clearTimeout(left));
}
function toNum(value) {
  if ((value == (null)))
    return 0;
  if (((typeof value) === "number"))
    return value;
  if (((typeof value.toNumber) === "function"))
    return value.toNumber();
  return Number(value) || 0;
}
const mb = bytes => "".concat((bytes / 1024 / 1024).toFixed(0), " MB");
function argText(argument) {
  if (Array.isArray(argument))
    return String(argument[1] ?? "").trim();
  return String((argument ?? "")).trim();
}
async function mkTmp() {
  return await fs.promises.mkdir(TMP_ROOT, { recursive: true }), fs.promises.mkdtemp(path.join(TMP_ROOT, "job-"));
}
async function rmrf(directoryPath) {
  if (directoryPath)
    await fs.promises.rm(directoryPath, { "recursive": true, "force": true }).catch(() => { });
}
((async () => {
  try {
    {
      const result = await fs.promises.readdir(TMP_ROOT), 
        timestamp = Date.now();
      for (const entry of result) {
        {
          const text = path.join(TMP_ROOT, entry), 
            result2 = await fs.promises.stat(text).catch(() => null);
          if (result2 && (((timestamp - result2.mtimeMs)) > 7200000))
            await rmrf(text);
        }
      }
    }
  }
  catch { }
})());
function unwrap(messageContent) {
  let sourceData = messageContent;
  for (let index = 0; index < 5 && sourceData; index++) {
    const sourceData2 = sourceData.ephemeralMessage?.message || sourceData.viewOnceMessage?.message || sourceData.viewOnceMessageV2?.message || sourceData.viewOnceMessageV2Extension?.message || sourceData.documentWithCaptionMessage?.message || sourceData.editedMessage?.message;
    if (!sourceData2)
      break;
    sourceData = sourceData2;
  }
  return (sourceData || (null));
}
function findContext(messageContent) {
  const sourceData = unwrap(messageContent);
  if (!sourceData)
    return null;
  for (const entry of Object.keys(sourceData)) {
    const sourceData2 = sourceData[entry] && ((typeof sourceData[entry]) === "object") ? sourceData[entry].contextInfo : null;
    if (sourceData2)
      return sourceData2;
  }
  return null;
}
const getJid = jid => jid.jid || jid.chat || jid.from || jid.key?.remoteJid || jid.data?.key?.remoteJid, 
  getRaw = message => message.data || message.raw || message.mek || (message.key && message.message ? message : null) || null, 
  getSock = (client, providedClient) => providedClient && typeof providedClient.sendMessage === "function" ? providedClient : client.client, 
  getSenderId = sender => String(sender.sender || sender.participant || sender.data?.key?.participant || getJid(sender) || "unknown");
async function say(reply, providedClient, messageText2, preserveFormatting = false) {
  const messageText = preserveFormatting ? messageText2 : italic(messageText2);
  if (typeof reply.reply === "function")
    return reply.reply(messageText);
  return getSock(reply, providedClient).sendMessage(getJid(reply), { text: messageText }, { quoted: getRaw(reply) || undefined });
}
async function sendDocument(replyMessage, providedClient, documentBuffer, fileName, mimeType) {
  return getSock(replyMessage, providedClient).sendMessage(getJid(replyMessage), {
    document: documentBuffer,
    mimetype: mimeType,
    fileName
  }, { quoted: getRaw(replyMessage) || undefined });
}
let baileysCache;
async function loadBaileys() {
  if (baileysCache)
    return baileysCache;
  for (const entry of ["@whiskeysockets/baileys", "baileys", "@adiwajshing/baileys"]) {
    try {
      return baileysCache = require(entry), baileysCache;
    }
    catch { }
    try {
      return baileysCache = await import(entry), baileysCache;
    }
    catch { }
  }
  return null;
}
const silentLogger = {
  level: "silent",
  trace() { },
  debug() { },
  info() { },
  warn() { },
  error() { },
  child() {
    return silentLogger;
  }
};
async function resolveMedia(replyMessage, providedClient) {
  const sourceData = getRaw(replyMessage), 
    sourceData2 = getSock(replyMessage, providedClient), 
    remoteJid = getJid(replyMessage), 
    helper = (chatJid11, chatJid12) => {
    const mediaMessage = unwrap(chatJid11);
    if (!mediaMessage)
      return null;
    let mediaMessage3, 
      kind = "other";
    if (mediaMessage.imageMessage) {
      mediaMessage3 = mediaMessage.imageMessage, kind = "image";
    }
    else {
      if (mediaMessage.documentMessage) {
        mediaMessage3 = mediaMessage.documentMessage;
        const text = mediaMessage3.mimetype || "".toLowerCase(), 
          sourceData3 = mediaMessage3.fileName || "".toLowerCase();
        if ((text === "application/pdf") || sourceData3.endsWith(".pdf"))
          kind = "pdf";
        else {
          if (text.startsWith("image/"))
            kind = "image";
        }
      }
      else {
        if (mediaMessage.stickerMessage || mediaMessage.videoMessage || mediaMessage.audioMessage) {
          mediaMessage3 = mediaMessage.stickerMessage || mediaMessage.videoMessage || mediaMessage.audioMessage;
        }
        else
          return null;
      }
    }
    return {
      kind,
      mimetype: mediaMessage3.mimetype || "",
      fileName: mediaMessage3.fileName || "",
      size: toNum(mediaMessage3.fileLength),
      download: async () => {
        const result = await loadBaileys();
        if (!result?.downloadMediaMessage)
          throw new DocError(lang.BAILEYS_DOWNLOADMEDIAMESSAGE_IS);
        return result.downloadMediaMessage(chatJid12, "buffer", {}, {
          logger: silentLogger,
          reuploadRequest: sourceData2?.updateMediaMessage?.bind(sourceData2)
        });
      }
    };
  }, 
    participant = findContext(sourceData?.message);
  if (participant?.quotedMessage) {
    {
      const messageContext = {
        key: {
          remoteJid,
          id: participant.stanzaId,
          participant: participant.participant,
          fromMe: false
        },
        message: participant.quotedMessage
      }, 
        sourceData4 = helper(participant.quotedMessage, messageContext);
      if (sourceData4)
        return sourceData4;
    }
  }
  if (sourceData?.message) {
    const sourceData5 = helper(sourceData.message, sourceData);
    if (sourceData5)
      return sourceData5;
  }
  const mediaMessage4 = replyMessage.reply_message || replyMessage.quoted || null;
  if (mediaMessage4 && typeof mediaMessage4.download === "function") {
    const mimetype = String((mediaMessage4.mimetype || mediaMessage4.mime || "")).toLowerCase(), 
      fileName = String((mediaMessage4.fileName || mediaMessage4.filename || "")).toLowerCase();
    let kind2 = "other";
    if ((mimetype === "application/pdf") || fileName.endsWith(".pdf"))
      kind2 = "pdf";
    else {
      if (mimetype.startsWith("image/") || mediaMessage4.image)
        kind2 = "image";
    }
    return {
      kind: kind2,
      mimetype,
      fileName,
      size: toNum((mediaMessage4.fileLength || mediaMessage4.size)),
      download: async () => {
        const result = await mediaMessage4.download();
        if (Buffer.isBuffer(result))
          return result;
        if (((typeof result) === "string"))
          return fs.promises.readFile(result);
        throw new DocError(lang.COULD_NOT_DOWNLOAD_THE_REPLIED);
      }
    };
  }
  return null;
}
async function fetchBuffer(size, maxBytes) {
  if (size.size && (size.size > maxBytes)) {
    throw new DocError(fmt(lang.FILE_IS_TOO_LARGE_LIMIT_IS, { v1: mb(size.size), v2: mb(maxBytes) }));
  }
  const result = await withTimeout(size.download(), 60000, lang.DOWNLOAD);
  if (!Buffer.isBuffer(result) || result.length === 0)
    throw new DocError(lang.COULD_NOT_DOWNLOAD_THE_MEDIA);
  if ((result.length > maxBytes))
    throw new DocError(fmt(lang.FILE_IS_TOO_LARGE_LIMIT_IS, { v1: mb(result.length), v2: mb(maxBytes) }));
  return result;
}
const busy = new Set();
async function guarded(replyMessage, providedClient, job) {
  const sourceData = getSenderId(replyMessage);
  if (busy.has(sourceData))
    return say(replyMessage, providedClient, lang.YOUR_PREVIOUS_DOCUMENT_JOB_IS);
  busy.add(sourceData);
  try {
    await job();
  }
  catch (caughtError6) {
    if ((caughtError6 instanceof DocError))
      await (say(replyMessage, providedClient, caughtError6.message)).catch(() => { });
    else
      console.error("[document-tools]", caughtError6), await (say(replyMessage, providedClient, lang.SOMETHING_WENT_WRONG_WHILE)).catch(() => { });
  }
  finally {
    busy.delete(sourceData);
  }
}
const sharp = ((() => {
  try {
    return require("sharp");
  }
  catch {
    return null;
  }
})()), 
  { PDFDocument } = require("pdf-lib"), 
  photoQueues = new Map(), 
  queueKey = replyMessage => "".concat(getJid(replyMessage), "|").concat(getSenderId(replyMessage));
async function clearQueue(queueId) {
  const storedValue = photoQueues.get(queueId);
  if (!storedValue)
    return;
  clearTimeout(storedValue.timer), photoQueues.delete(queueId), await rmrf(storedValue.dir);
}
async function getQueue(queueId) {
  let storedValue2 = photoQueues.get(queueId);
  !storedValue2 && (storedValue2 = {
    dir: await mkTmp(),
    files: [],
    timer: null
  }, photoQueues.set(queueId, storedValue2));
  clearTimeout(storedValue2.timer), storedValue2.timer = setTimeout((() => clearQueue(queueId)), 1800000);
  if (storedValue2.timer.unref)
    storedValue2.timer.unref();
  return storedValue2;
}
async function normaliseImage(imageBuffer) {
  if (!sharp)
    throw new DocError(lang.THE_SHARP_PACKAGE_IS_NOT_INSTALLED);
  try {
    return await sharp(imageBuffer, { "failOn": "error" }).rotate().flatten({ "background": "#ffffff" })["resize"]({
      "width": 2480,
      "height": 3508,
      "fit": "inside",
      "withoutEnlargement": true
    })["jpeg"]({ "quality": 85 }).toBuffer();
  }
  catch {
    throw new DocError(lang.THAT_IMAGE_COULD_NOT_BE_READ_SEND);
  }
}
async function buildPdfFromImages(imageQueue) {
  const result = await PDFDocument.create();
  result.setProducer("Cosmo BOT");
  const index = 20;
  for (const entry of imageQueue) {
    {
      const result2 = await normaliseImage((await fs.promises.readFile(entry))), 
        result3 = await result.embedJpg(result2), 
        isMatch = (result3.width > result3.height), 
        [sourceData, sourceData2] = isMatch ? [841.89, 595.28] : [595.28, 841.89], 
        canvasContext = result.addPage([sourceData, sourceData2]), 
        sourceData3 = Math.min((((sourceData - ((2 * index)))) / result3.width), ((sourceData2 - (2 * index)) / result3.height)), 
        width = (result3.width * sourceData3), 
        height = result3.height * sourceData3;
      canvasContext.drawImage(result3, {
        x: (((sourceData - width)) / 2),
        y: ((sourceData2 - height) / 2),
        width,
        height
      });
    }
  }
  return Buffer.from(await result.save());
}
async function addImageToQueue(imageQueue, imageSource) {
  if ((imageQueue.files.length >= 15))
    throw new DocError(fmt(lang.YOU_ALREADY_HAVE_IMAGES_QUEUED_THE, ({ v1: 15 })));
  const result = await fetchBuffer(imageSource, 15728640), 
    result2 = await sharp(result)["metadata"]().catch(() => null);
  if (!result2 || !["jpeg", "png", "webp"].includes(result2.format))
    throw new DocError(lang.ONLY_JPG_PNG_OR_WEBP_IMAGES_ARE);
  const filePath = path.join(imageQueue.dir, "".concat((String((((imageQueue.files.length) + 1))))["padStart"](2, "0"), ".").concat(result2.format));
  await fs.promises.writeFile(filePath, result), imageQueue.files.push(filePath);
}
handlers.photopdf = async (input, input2, input3) => {
  const normalizedText = argText(input2).toLowerCase(), 
    sourceData = queueKey(input);
  if (normalizedText === "clear") {
    return await clearQueue(sourceData), say(input, input3, lang.PHOTO_QUEUE_CLEARED);
  }
  if ((normalizedText === "status")) {
    const storedValue3 = photoQueues.get(sourceData);
    return (say(input, input3, (storedValue3?.files.length ? fmt(lang.IMAGES_QUEUED_SEND_PHOTOPDF_TO, ({ v1: storedValue3.files.length, v2: 15 })) : lang.QUEUE_IS_EMPTY_REPLY_TO_AN_IMAGE)));
  }
  if (normalizedText && (normalizedText !== "add") && (normalizedText !== "done"))
    return say(input, input3, lang.USAGE_REPLY_TO_AN_IMAGE_PHOTOPDF);
  await guarded(input, input3, async () => {
    {
      const result = await resolveMedia(input, input3), 
        sourceData2 = result && (result.kind === "image");
      if (result && !sourceData2 && normalizedText === "add")
        throw new DocError(lang.THAT_IS_NOT_AN_IMAGE);
      if ((normalizedText === "add")) {
        {
          if (!sourceData2)
            throw new DocError(lang.REPLY_TO_AN_IMAGE_WITH_PHOTOPDF);
          const result2 = await getQueue(sourceData);
          return await addImageToQueue(result2, result), (say(input, input3, (fmt(lang.ADDED_REPLY_TO_MORE_IMAGES_WITH, ({ v1: result2.files.length, v2: 15 })))));
        }
      }
      const storedValue4 = photoQueues.get(sourceData);
      if (!sourceData2 && !(storedValue4 && storedValue4.files.length)) {
        throw new DocError(lang.REPLY_TO_AN_IMAGE_WITH_PHOTOPDF_OR);
      }
      const result3 = await getQueue(sourceData);
      try {
        if (sourceData2)
          await addImageToQueue(result3, result);
        const count = result3.files.length, 
          result4 = await (withTimeout((buildPdfFromImages(result3.files)), 90000, lang.PDF_CREATION));
        await sendDocument(input, input3, result4, "photos-".concat(Date.now(), ".pdf"), "application/pdf"), await (say(input, input3, (fmt(lang.PDF_CREATED_WITH_PAGE, ({ count, v2: (count > 1) ? "s" : "" })))));
      }
      finally {
        await clearQueue(sourceData);
      }
    }
  });
};
const SCRIPT_RANGES = {
  mal: [[3328, 3455]],
  ara: [[1536, 1791], [1872, 1919], [2208, 2303], [64336, 65023], [65136, 65279]]
}, 
  inRanges = (codePoint, ranges) => ranges.some(([sourceData, sourceData2]) => codePoint >= sourceData && codePoint <= sourceData2);
function classify(character) {
  const sourceData = character.codePointAt(0);
  if (inRanges(sourceData, SCRIPT_RANGES.mal))
    return "mal";
  if (inRanges(sourceData, SCRIPT_RANGES.ara))
    return "ara";
  if ((sourceData === 8204) || (sourceData === 8205))
    return "join";
  if (/\s/u.test(character))
    return "space";
  if (/[\p{P}\p{S}\p{N}]/u.test(character))
    return "neutral";
  return "lat";
}
function splitRuns(text) {
  const items = [];
  let sourceData = null;
  for (const messageText2 of text) {
    const sourceData2 = classify(messageText2);
    let font;
    if (sourceData2 === "mal" || (sourceData2 === "ara") || sourceData2 === "lat")
      font = sourceData2;
    else {
      if (!sourceData)
        font = "lat";
      else {
        if (sourceData2 === "neutral" && sourceData.font === "mal")
          font = "lat";
        else
          font = sourceData.font;
      }
    }
    if (sourceData && (sourceData.font === font))
      sourceData.text += messageText2;
    else
      (sourceData = { font, text: messageText2 }, items.push(sourceData));
  }
  return items;
}
function fontPaths() {
  const options = {};
  for (const [sourceData, sourceData2] of Object.entries(FONT_FILES)) {
    const filePath2 = path.join(FONT_DIR, sourceData2);
    if (fs.existsSync(filePath2))
      options[sourceData] = filePath2;
  }
  return options;
}
function buildTextPdf(text) {
  const pdfkitModule = require("pdfkit"), 
    sourceData = fontPaths(), 
    set = new Set(), 
    mappedItems = text.split("\n").map(text2 => splitRuns(text2.replace(/\t/g, "    ")));
  mappedItems.forEach(items => items.forEach(item => set.add(item.font)));
  for (const entry of set) {
    {
      if (!sourceData[entry] && !(entry === "lat"))
        throw new DocError(fmt(lang.FONT_FILE_MISSING_FOR_TEXT_IN_ASK, ({
          v1: (entry === "mal") ? lang.MALAYALAM : lang.ARABIC,
          v2: FONT_FILES[entry],
          FONT_DIR
        })));
    }
  }
  return new Promise((input, input2) => {
    {
      const sourceData2 = new pdfkitModule({
        size: "A4",
        margin: 50,
        info: { Producer: "Cosmo BOT" }
      }), 
        items = [];
      sourceData2.on("data", input3 => items.push(input3)), sourceData2.on("end", () => input(Buffer.concat(items))), sourceData2.on("error", input2);
      try {
        for (const [sourceData3, sourceData4] of Object.entries(sourceData))
          sourceData2.registerFont(sourceData3, sourceData4);
        const sourceData5 = sourceData.lat ? "lat" : "Helvetica", 
          helper = input3 => input3 === "lat" ? sourceData5 : input3;
        sourceData2.fontSize(12);
        for (const entry2 of mappedItems) {
          if ((entry2.length === 0) || entry2.every(item => !item.text.trim())) {
            {
              sourceData2.moveDown(0.8);
              continue;
            }
          }
          const sourceData6 = entry2.every(item => item.font === "ara" || !item.text.trim() || item.font === "lat" && /^[\s\d\p{P}\p{S}]+$/u.test(item.text)), 
            sourceData7 = entry2.some(item => item.font === "ara");
          if (sourceData7 && sourceData6) {
            sourceData2.font("ara").text(entry2.map(item => item.text).join(""), { align: "right", lineGap: 4 });
          }
          else
            entry2.forEach((item, index) => {
              sourceData2.font((helper(item.font))).text(item.text, {
                continued: (index < ((entry2.length - 1))),
                lineGap: 4,
                align: "left"
              });
            });
        }
        sourceData2.end();
      }
      catch (caughtError7) {
        input2(caughtError7);
      }
    }
  });
}
handlers.textpdf = async (replyMessage2, input, input2) => {
  await (guarded(replyMessage2, input2, (async () => {
    let text = argText(input);
    if (!text) {
      const sourceData = getRaw(replyMessage2), 
        mediaMessage2 = (unwrap(findContext(sourceData?.message)?.quotedMessage));
      text = mediaMessage2?.conversation || mediaMessage2?.extendedTextMessage?.text || mediaMessage2?.imageMessage?.caption || "".trim();
      if (!text && replyMessage2.reply_message)
        text = (String((replyMessage2.reply_message.text || ""))).trim();
    }
    if (!text)
      throw new DocError(lang.USAGE_TEXTPDF_TEXT_OR_REPLY_TO_A);
    const text2 = text.replace(/[\p{Extended_Pictographic}\uFE0E\uFE0F\u20E3]/gu, "").replace(/\r\n?/g, "\n"), 
      length = Array.from(text).length;
    if (length > 3000) {
      throw new DocError(fmt(lang.TEXT_IS_TOO_LONG_CHARACTERS, ({ length, v2: 3000 })));
    }
    if (!text2.trim())
      throw new DocError(lang.NOTHING_TO_CONVERT_AFTER_REMOVING);
    const result = await (withTimeout((buildTextPdf(text2)), 90000, lang.PDF_CREATION));
    await sendDocument(replyMessage2, input2, result, "text-".concat(Date.now(), ".pdf"), "application/pdf"), (text2.length !== text.replace(/\r\n?/g, "\n").length) && (await say(replyMessage2, input2, lang.EMOJI_WERE_LEFT_OUT_OF_THE_PDF));
  })));
};
function chunkText(text, maxLength) {
  const items = [];
  let items2 = text;
  while ((items2.length > maxLength)) {
    let sourceData = items2.lastIndexOf("\n", maxLength);
    if (sourceData < maxLength * 0.5)
      sourceData = items2.lastIndexOf(" ", maxLength);
    if ((sourceData < ((maxLength * 0.5))))
      sourceData = maxLength;
    items.push(items2.slice(0, sourceData)), items2 = items2.slice(sourceData).replace(/^\s+/, "");
  }
  if (items2)
    items.push(items2);
  return items;
}
async function sendLongText(replyMessage, providedClient, text, caption) {
  const total = text.length, 
    items = text.slice(0, 16000), 
    items2 = chunkText(items, 4000);
  for (let index = 0; index < items2.length; index++) {
    const formattedText = (index === 0) && caption ? "".concat(italic(caption), "\n\n") : "";
    await say(replyMessage, providedClient, (formattedText + items2[index]), true);
  }
  (total > items.length) && await say(replyMessage, providedClient, fmt(lang.OUTPUT_TRUNCATED_SHOWING_OF, ({ v1: items.length, total })));
}
handlers.pdftotext = async (input, input2, input3) => {
  await (guarded(input, input3, (async () => {
    const result = await resolveMedia(input, input3);
    if (!result || result.kind !== "pdf")
      throw new DocError(lang.REPLY_TO_A_PDF_DOCUMENT_WITH);
    const result2 = await fetchBuffer(result, 20971520);
    if ((result2.subarray(0, 1024).indexOf("%PDF-") === (-1)))
      throw new DocError(lang.THAT_FILE_IS_NOT_A_VALID_PDF);
    const pdfparsejsModule = require("pdf-parse/lib/pdf-parse.js");
    let sourceData;
    try {
      sourceData = await (withTimeout((pdfparsejsModule(result2, ({ max: 100 }))), 90000, lang.PDF_TEXT_EXTRACTION));
    }
    catch (caughtError8) {
      {
        if ((caughtError8 instanceof DocError))
          throw caughtError8;
        if (/password/i.test(String(caughtError8?.name || caughtError8?.message)))
          throw new DocError(lang.THIS_PDF_IS_PASSWORD_PROTECTED);
        throw new DocError(lang.COULD_NOT_READ_THIS_PDF_IT_MAY_BE);
      }
    }
    const trimmedText = String((sourceData.text || ""))["replace"](/\r\n?/g, "\n")["replace"](/\n{3,}/g, "\n\n").trim();
    if (!trimmedText)
      throw new DocError(lang.NO_SELECTABLE_TEXT_FOUND_THIS);
    const pages = (sourceData.numpages > 100) ? fmt(lang.FIRST_OF, ({ v1: 100, v2: sourceData.numpages })) : sourceData.numpages;
    await (sendLongText(input, input3, trimmedText, (fmt(lang.EXTRACTED_TEXT_PAGE, ({ pages, v2: (sourceData.numpages > 1) ? "s" : "" })))));
  })));
};
const ocrWorkers = new Map();
let ocrChain = Promise.resolve();
function tessOptions(languages) {
  const sourceData = languages.every(item => fs.existsSync(path.join(TESS_DIR, "".concat(item, ".traineddata")))), 
    options = { logger: () => { }, errorHandler: () => { } };
  if (sourceData)
    options.langPath = TESS_DIR, options.gzip = false;
  else {
    fs.mkdirSync(TESS_DIR, { recursive: true });
  }
  return options.cachePath = TESS_DIR, options;
}
async function dropWorker(languageKey) {
  const storedValue5 = ocrWorkers.get(languageKey);
  if (!storedValue5)
    return;
  clearTimeout(storedValue5.timer), ocrWorkers.delete(languageKey), await storedValue5.worker.terminate().catch(() => { });
}
async function getWorker(languageKey) {
  let storedValue6 = ocrWorkers.get(languageKey);
  if (!storedValue6) {
    {
      const { createWorker } = require("tesseract.js"), 
        selectedValue = OCR_LANGS[languageKey], 
        worker = await (createWorker(selectedValue, 1, (tessOptions(selectedValue))));
      storedValue6 = { worker, timer: null }, ocrWorkers.set(languageKey, storedValue6);
    }
  }
  clearTimeout(storedValue6.timer), storedValue6.timer = setTimeout(() => dropWorker(languageKey), 600000);
  if (storedValue6.timer.unref)
    storedValue6.timer.unref();
  return storedValue6.worker;
}
function runOcr(imageBuffer, languageKey) {
  const sourceData = ocrChain.then(async () => {
    const result = await getWorker(languageKey);
    try {
      const { data: sourceData2 } = await result.recognize(imageBuffer);
      return { text: sourceData2.text || "", confidence: sourceData2.confidence };
    }
    catch (caughtError9) {
      {
        await dropWorker(languageKey);
        throw caughtError9;
      }
    }
  });
  return ocrChain = sourceData.catch(() => { }), withTimeout(sourceData, 120000, lang.OCR).catch(async (input) => {
    {
      if ((input instanceof DocError))
        await dropWorker(languageKey);
      throw input;
    }
  });
}
async function prepareForOcr(imageBuffer) {
  if (!sharp)
    throw new DocError(lang.THE_SHARP_PACKAGE_IS_NOT_INSTALLED);
  try {
    {
      const result = await sharp(imageBuffer, ({ "failOn": "error" })).metadata();
      if (!["jpeg", "png", "webp"].includes(result.format))
        throw new Error("format");
      const width2 = Math.min(3000, Math.max(result.width || 0, 1600));
      return await sharp(imageBuffer)["rotate"]()["flatten"]({ "background": "#ffffff" })["resize"]({
        "width": width2,
        "withoutEnlargement": false,
        "kernel": "lanczos3"
      })["grayscale"]()["normalize"]()["png"]().toBuffer();
    }
  }
  catch {
    throw new DocError(lang.THAT_IMAGE_COULD_NOT_BE_READ_SEND);
  }
}
handlers.imagetotext = async (input, input2, input3) => {
  const normalizedText2 = argText(input2).toLowerCase(), 
    key = (normalizedText2 || "all");
  if (!OCR_LANGS[key])
    return say(input, input3, lang.LANGUAGE_MUST_BE_ONE_OF_ENG_MAL);
  await (guarded(input, input3, (async () => {
    const result = await resolveMedia(input, input3);
    if (!result || (result.kind !== "image"))
      throw new DocError(lang.REPLY_TO_AN_IMAGE_JPG_PNG_OR_WEBP);
    const result2 = await fetchBuffer(result, 10485760), 
      result3 = await prepareForOcr(result2);
    let sourceData;
    try {
      sourceData = await runOcr(result3, key);
    }
    catch (caughtError10) {
      {
        if (caughtError10 instanceof DocError)
          throw caughtError10;
        console.error("[document-tools] OCR failed:", caughtError10);
        throw new DocError(lang.OCR_FAILED_IF_THIS_IS_THE_FIRST);
      }
    }
    const trimmedText = sourceData.text.replace(/\r\n?/g, "\n")["replace"](/\n{3,}/g, "\n\n").trim();
    if (!trimmedText)
      throw new DocError(lang.NO_TEXT_DETECTED_IN_THIS_IMAGE);
    await (sendLongText(input, input3, trimmedText, (fmt(lang.EXTRACTED_TEXT, ({ key })))));
  })));
};
function makeRun(chatJid14, chatJid15) {
  return async function sourceData({ sock, jid, msg, args, body, prefix }) {
    const messagePayload = {
      jid,
      data: msg,
      sender: msg?.key?.participant || msg?.participant || jid,
      reply: chatJid18 => sock.sendMessage(jid, { text: chatJid18 }, { quoted: msg })
    };
    let sourceData2 = Array.isArray(args) ? args.join(" ") : "";
    if (chatJid15 && ((typeof body) === "string"))
      sourceData2 = body.replace(/^\s*\S+[ \t]?/, "");
    return handlers[chatJid14](messagePayload, sourceData2, sock);
  };
}
module.exports = {
  makeRun,
  describe: {
    get photopdf() {
      return lang.PHOTOPDF_DESC;
    },
    get textpdf() {
      return lang.TEXTPDF_DESC;
    },
    get pdftotext() {
      return lang.PDFTOTEXT_DESC;
    },
    get imagetotext() {
      return lang.IMAGETOTEXT_DESC;
    }
  }
};
