"use strict";
const __L = () => require("../lib/lang/lang"), 
  LX = new Proxy({}, { get: (value, propertyKey) => typeof propertyKey === "string" ? __L().getString("x_media")[propertyKey] : undefined }), 
  __fmt = (...formatArguments) => __L().fmt(...formatArguments);
{
  {
    const { getString, fmt } = require("../lib/lang/lang"), 
      lang = getString("media"), 
      { Cosmo, mode } = require("../lib"), 
      axios = require("axios"), 
      fs = require("fs"), 
      os = require("os"), 
      path = require("path"), 
      { spawn } = require("child_process"), 
      M = require("../lib/media/media"), 
      ffmpegPath = require("../lib/session/system").ffmpeg, 
      italic = text => String(text).split("\n").map(item => {
      const trimmedText = item.trim();
      if (!trimmedText)
        return "";
      return /https?:\/\//.test(trimmedText) ? trimmedText : "_".concat(trimmedText, "_");
    }).join("\n"), 
      sendText = (client, chatJid, quoted, chatJid2) => client.sendMessage(chatJid, { text: italic(chatJid2) }, { quoted }), 
      safe = chatJid2 => async (jid) => {
      try {
        await chatJid2(jid);
      }
      catch (caughtError11) {
        console.log("[Cosmo-Bot] Media error:", caughtError11.message), await sendText(jid.sock, jid.jid, jid.msg, caughtError11.message).catch(() => { });
      }
    }, 
      reply = (chatJid3, chatJid4) => sendText(chatJid3.sock, chatJid3.jid, chatJid3.msg, chatJid4);
    async function needMedia(msg, chatJid5, chatJid6) {
      const sourceData = M.findTarget(msg.msg);
      if (!sourceData || !chatJid5.includes(sourceData.kind)) {
        return await reply(msg, chatJid6), null;
      }
      return sourceData;
    }
    function runFfmpeg(ffmpegArgs, input) {
      return new Promise((input2, input3) => {
        const sourceData = spawn(ffmpegPath, ffmpegArgs), 
          items = [];
        sourceData.stdout.on("data", input4 => items.push(input4)), sourceData.on("error", input3), sourceData.on("close", input4 => {
          const items2 = Buffer.concat(items);
          (input4 === 0) && items2.length ? input2(items2) : input3((new Error(lang.FFMPEG_FAILED)));
        }), sourceData.stdin.on("error", () => { });
        if (input)
          sourceData.stdin.end(input);
        else
          sourceData.stdin.end();
      });
    }
    async function toMp3Buffer(input) {
      const plugins = [
        "-hide_banner",
        "-loglevel",
        "error",
        "-vn",
        "-ac",
        "2",
        "-b:a",
        "128k",
        "-f",
        "mp3",
        "pipe:1"
      ];
      try {
        return await runFfmpeg((["-i", "pipe:0", ...plugins]), input);
      }
      catch {
        {
          const text = path.join(os.tmpdir(), "mp3_".concat(Date.now()));
          fs.writeFileSync(text, input);
          try {
            return await runFfmpeg((["-i", text, ...plugins]));
          }
          finally {
            fs.unlink(text, () => { });
          }
        }
      }
    }
    const LANGUAGES = {
      en: "English",
      ml: "Malayalam",
      hi: "Hindi",
      ta: "Tamil",
      te: "Telugu",
      kn: "Kannada",
      ur: "Urdu",
      ar: "Arabic",
      bn: "Bengali",
      pa: "Punjabi",
      gu: "Gujarati",
      mr: "Marathi",
      es: "Spanish",
      fr: "French",
      de: "German",
      it: "Italian",
      pt: "Portuguese",
      ru: "Russian",
      ja: "Japanese",
      ko: "Korean",
      zh: "Chinese",
      id: "Indonesian",
      ms: "Malay",
      th: "Thai",
      tr: "Turkish"
    };
    Cosmo({
      pattern: "toimg",
      fromMe: mode,
      desc: () => lang.TOIMG_DESC,
      type: "media"
    }, safe(async (sock) => {
      const result = await (needMedia(sock, (["sticker"]), (fmt(lang.REPLY_TO_A_NON_ANIMATED_STICKER, ({ v1: sock.prefix })))));
      if (!result)
        return;
      const image = await M.stickerToPng(await M.download(sock.sock, result));
      await sock.sock.sendMessage(sock.jid, {
        image,
        mimetype: "image/png",
        caption: italic(lang.CONVERTED_BY_COSMO_BOT)
      }, { quoted: sock.msg });
    })), Cosmo({
      pattern: "tovideo",
      fromMe: mode,
      desc: () => lang.TOVIDEO_DESC,
      type: "media"
    }, safe(async (input) => {
      const result = await needMedia(input, ["sticker"], fmt(lang.REPLY_TO_AN_ANIMATED_STICKER_WITH, ({ v1: input.prefix })));
      if (!result)
        return;
      const video = await M.stickerToMp4(await M.download(input.sock, result));
      await input.sock.sendMessage(input.jid, { video, mimetype: "video/mp4" }, { quoted: input.msg });
    })), Cosmo({
      pattern: "tomp4",
      fromMe: mode,
      desc: () => lang.TOMP4_DESC,
      type: "media"
    }, safe(async (input) => {
      const result = await needMedia(input, ["video", "sticker"], fmt(lang.REPLY_TO_A_VIDEO_GIF_OR_ANIMATED, ({ v1: input.prefix })));
      if (!result)
        return;
      const result2 = await M.download(input.sock, result), 
        video2 = (result.kind === "sticker") ? await M.stickerToMp4(result2) : await M.videoToMp4(result2);
      await input.sock.sendMessage(input.jid, { video: video2, mimetype: "video/mp4" }, { quoted: input.msg });
    })), Cosmo({
      pattern: "mp3",
      fromMe: mode,
      desc: () => lang.MP3_DESC,
      type: "media"
    }, async (messageContext) => {
      const { sock, jid, msg: msg2, prefix } = messageContext, 
        sourceData = M.findTarget(msg2);
      if (!sourceData || !["video", "audio"].includes(sourceData.kind))
        return (sendText(sock, jid, msg2, (fmt(lang.REPLY_TO_A_VIDEO_OR_VOICE_NOTE, ({ v1: (prefix || ".") })))));
      try {
        const result = await M.download(sock, sourceData), 
          audio = await toMp3Buffer(result);
        await sock.sendMessage(jid, {
          audio,
          mimetype: "audio/mpeg",
          ptt: false,
          fileName: "audio_".concat(Date.now(), ".mp3")
        }, { quoted: msg2 });
      }
      catch (caughtError12) {
        console.error("MP3 ERROR:", caughtError12.message), await sendText(sock, jid, msg2, fmt(lang.MP3_CONVERSION_FAILED, { v1: caughtError12.message }));
      }
    }), Cosmo({
      pattern: "tts",
      fromMe: mode,
      desc: () => lang.TTS_DESC,
      type: "media"
    }, async (messageContext) => {
      const { sock, jid, msg: msg3, args, prefix } = messageContext;
      try {
        const trimmedText = args.join(" ").trim();
        if (!trimmedText) {
          return (sendText(sock, jid, msg3, (fmt(lang.COSMO_TEXT_TO_SPEECH_USAGE_TTS_EN, ({
            v1: (prefix || "."),
            v2: (prefix || "."),
            v3: (prefix || "."),
            v4: (prefix || ".")
          })))));
        }
        const parts = trimmedText.split(/\s+/);
        let tl = parts[0].toLowerCase(), 
          trimmedText2 = parts.slice(1).join(" ").trim();
        if (!LANGUAGES[tl]) {
          tl = "en", trimmedText2 = trimmedText;
        }
        if (!trimmedText2) {
          return sendText(sock, jid, msg3, lang.PLEASE_PROVIDE_TEXT_TO_CONVERT_TO);
        }
        const plugins = [];
        let items = trimmedText2;
        while (items.length) {
          {
            if ((items.length <= 190)) {
              plugins.push(items);
              break;
            }
            let sourceData = Math.max(items.lastIndexOf(" ", 190), items.lastIndexOf(".", 190));
            if ((sourceData < 50))
              sourceData = 190;
            plugins.push(items.slice(0, sourceData).trim()), items = items.slice(sourceData).trim();
          }
        }
        if (plugins.length > 8)
          throw new Error(LX.TEXT_IS_TOO_LONG_FOR);
        const plugins2 = [];
        for (const q of plugins) {
          const graphqlResponse = await axios.get("https://translate.google.com/translate_tts", {
            params: {
              ie: "UTF-8",
              client: "tw-ob",
              tl,
              q
            },
            responseType: "arraybuffer",
            timeout: 30000,
            headers: { "User-Agent": "Mozilla/5.0" }
          });
          plugins2.push(Buffer.from(graphqlResponse.data));
        }
        const audio2 = Buffer.concat(plugins2);
        await sock.sendMessage(jid, {
          audio: audio2,
          mimetype: "audio/mpeg",
          fileName: "cosmo-tts-".concat(tl, ".mp3"),
          ptt: false
        }, { quoted: msg3 });
      }
      catch (caughtError13) {
        console.error("[TTS ERROR]", caughtError13.message), await (sendText(sock, jid, msg3, (fmt(lang.TEXT_TO_SPEECH_FAILED, ({ v1: caughtError13.message })))));
      }
    }), Cosmo({
      pattern: "ttslangs",
      fromMe: mode,
      desc: () => lang.TTSLANGS_DESC,
      type: "media"
    }, async (messageContext) => {
      const { sock, jid, msg: msg4 } = messageContext, 
        list = Object.entries(LANGUAGES).map(([sourceData, sourceData2]) => "• ".concat(sourceData, " : ").concat(sourceData2)).join("\n");
      await (sendText(sock, jid, msg4, (fmt(lang.SUPPORTED_TTS_LANGUAGES, ({ list })))));
    });
  }
  {
    const { getString, fmt } = require("../lib/lang/lang"), 
      lang = getString("sticker"), 
      { Cosmo, mode } = require("../lib"), 
      M = require("../lib/media/media"), 
      PACK = process.env.STICKER_PACK || "Cosmo-Bot", 
      AUTHOR = process.env.STICKER_AUTHOR || "Cosmo-Bot", 
      italic = text => String(text).split("\n").map(text2 => {
      const trimmedText = text2.trim();
      if (!trimmedText)
        return "";
      return /https?:\/\//.test(trimmedText) ? trimmedText : "_".concat(trimmedText, "_");
    }).join("\n"), 
      sendText = (client, chatJid9, quoted2, input) => client.sendMessage(chatJid9, { text: italic(input) }, { quoted: quoted2 }), 
      safe = chatJid => async (chatJid2) => {
      try {
        await chatJid(chatJid2);
      }
      catch (caughtError14) {
        console.log("[Cosmo-Bot] Media error:", caughtError14.message), await (sendText(chatJid2.sock, chatJid2.jid, chatJid2.msg, caughtError14.message)).catch(() => { });
      }
    }, 
      reply = (chatJid15, chatJid16) => sendText(chatJid15.sock, chatJid15.jid, chatJid15.msg, chatJid16);
    async function needMedia(msg5, chatJid17, chatJid18) {
      const sourceData = M.findTarget(msg5.msg);
      if (!sourceData || !chatJid17.includes(sourceData.kind))
        return await reply(msg5, chatJid18), null;
      return sourceData;
    }
    const registerSticker = (input, input2, desc) => Cosmo({
      pattern: input,
      fromMe: mode,
      desc,
      type: "media"
    }, safe(async (input3) => {
      const result = await (needMedia(input3, (["image", "video", "sticker"]), (fmt(lang.REPLY_TO_AN_IMAGE_VIDEO_OR_STICKER, ({ v1: input3.prefix, name: input })))));
      if (!result)
        return;
      const result2 = await M.download(input3.sock, result), 
        sticker = await M.makeSticker(result2, result.kind, {
        pack: PACK,
        author: input3.msg.pushName || AUTHOR,
        fit: input2
      });
      await input3.sock.sendMessage(input3.jid, { sticker }, { quoted: input3.msg });
    }));
    registerSticker("sticker", "contain", () => lang.CONVERT_REPLIED_IMAGE_VIDEO_TO_A), registerSticker("crop", "cover", () => lang.CONVERT_IMAGE_TO_A_SQUARE_CROPPED), Cosmo({
      pattern: "take",
      fromMe: mode,
      desc: () => lang.TAKE_DESC,
      type: "media"
    }, safe(async (input) => {
      const trimmedText = input.args.join(" ").trim(), 
        [sourceData, sourceData2] = trimmedText.includes("|") ? trimmedText.split("|").map(text => text.trim()) : [trimmedText, ""], 
        sourceData3 = sourceData || PACK, 
        result = await (needMedia(input, (["sticker"]), (fmt(lang.REPLY_TO_A_STICKER_TAKE_PACKNAME, ({ v1: input.prefix })))));
      if (!result)
        return;
      const result2 = await M.download(input.sock, result);
      await input.sock.sendMessage(input.jid, { sticker: await M.addExif(result2, sourceData3, sourceData2 || input.msg.pushName || AUTHOR) }, { quoted: input.msg });
    })), Cosmo({
      pattern: "steal",
      fromMe: mode,
      desc: () => lang.STEAL_DESC,
      type: "media"
    }, safe(async (input) => {
      const result = await needMedia(input, ["sticker"], fmt(lang.REPLY_TO_A_STICKER_WITH_STEAL, ({ v1: input.prefix })));
      if (!result)
        return;
      const result2 = await M.download(input.sock, result);
      await input.sock.sendMessage(input.jid, { sticker: await M.addExif(result2, PACK, input.msg.pushName || AUTHOR) }, { quoted: input.msg });
    })), Cosmo({
      pattern: "circle",
      fromMe: mode,
      desc: () => lang.CIRCLE_DESC,
      type: "media"
    }, safe(async (input) => {
      const result = await (needMedia(input, (["image", "sticker"]), (fmt(lang.REPLY_TO_AN_IMAGE_WITH_CIRCLE, ({ v1: input.prefix })))));
      if (!result)
        return;
      const result2 = await M.download(input.sock, result);
      if ((result.kind === "sticker") && M.isAnimatedWebp(result2))
        throw new Error(lang.ANIMATED_STICKERS_ARE_NOT);
      const sticker2 = await M.addExif(await M.circleWebp(result2), PACK, input.msg.pushName || AUTHOR);
      await input.sock.sendMessage(input.jid, { sticker: sticker2 }, { quoted: input.msg });
    })), Cosmo({
      pattern: "ttp",
      fromMe: mode,
      desc: () => lang.TTP_DESC,
      type: "media"
    }, safe(async (chatJid) => {
      const trimmedText = chatJid.args.join(" ").trim();
      if (!trimmedText) {
        return (reply(chatJid, (fmt(lang.USAGE_TTP_YOUR_TEXT, ({ v1: chatJid.prefix })))));
      }
      if ((trimmedText.length > 80))
        return reply(chatJid, lang.TEXT_IS_TOO_LONG_MAX_80_CHARACTERS);
      const result = await M.textToWebp(trimmedText);
      await chatJid.sock.sendMessage(chatJid.jid, { sticker: await M.addExif(result, PACK, AUTHOR) }, { quoted: chatJid.msg });
    })), Cosmo({
      pattern: "attp",
      fromMe: mode,
      desc: () => lang.ATTP_DESC,
      type: "media"
    }, safe(async (input) => {
      const trimmedText = input.args.join(" ").trim();
      if (!trimmedText)
        return reply(input, fmt(lang.USAGE_ATTP_YOUR_TEXT, ({ v1: input.prefix })));
      if ((trimmedText.length > 80))
        return reply(input, lang.TEXT_IS_TOO_LONG_MAX_80_CHARACTERS);
      const result = await M.animatedTextWebp(trimmedText);
      await input.sock.sendMessage(input.jid, { sticker: await M.addExif(result, PACK, AUTHOR) }, { quoted: input.msg });
    }));
  }
}
{
  const fs = require("fs"), 
    path = require("path"), 
    { Cosmo, mode } = require("../lib"), 
    { DATA_DIR } = require("../lib/database/database"), 
    M = require("../lib/media/media"), 
    { proto, generateWAMessage } = require("@whiskeysockets/baileys"), 
    SAVED_DIR = path.join(DATA_DIR, "sreact"), 
    NAME_RE = /^[a-z0-9_-]{1,30}$/, 
    RESERVED = new Set(["list"]), 
    MAX_COUNT = Math.max(1, Number(process.env.SREACT_MAX) || 10), 
    GAP_MS = 700, 
    PACK = process.env.STICKER_PACK || "Cosmo-Bot", 
    AUTHOR = process.env.STICKER_AUTHOR || "Cosmo-Bot", 
    sleep = input => new Promise(input2 => setTimeout(input2, input)), 
    digits = jid => String(jid || "").split("@")[0].split(":")[0];
  function ensureDirectory() {
    fs.mkdirSync(SAVED_DIR, { recursive: true });
  }
  function collection() {
    ensureDirectory();
    const map = new Map();
    let plugins = [];
    try {
      plugins = fs.readdirSync(SAVED_DIR);
    }
    catch {
      return map;
    }
    for (const entry of plugins) {
      if (!entry.toLowerCase().endsWith(".webp"))
        continue;
      const normalizedText = entry.slice(0, -5).toLowerCase();
      map.set(normalizedText, path.join(SAVED_DIR, entry));
    }
    return map;
  }
  function pickStickers(input) {
    const plugins = [...collection().values()];
    if (!plugins.length)
      return [];
    const plugins2 = [];
    while ((plugins2.length < input)) {
      const sortedItems = [...plugins].sort(() => Math.random() - 0.5);
      plugins2.push(...sortedItems.slice(0, (input - plugins2.length)));
    }
    return plugins2.map(item => fs.readFileSync(item));
  }
  async function sendStickerReaction(client, input, input2, input3) {
    const environmentVariable = await generateWAMessage(input, ({ sticker: input3 }), ({ userJid: client.user.id, upload: client.waUploadToServer }));
    environmentVariable.message.messageContextInfo = proto.MessageContextInfo.fromObject({ messageAssociation: { associationType: "STICKER_ANNOTATION", parentMessageKey: input2 } }), await client.relayMessage(input, environmentVariable.message, { messageId: environmentVariable.key.id });
  }
  function reactionKey(replyMessage) {
    const { sock, jid, msg: msg6 } = replyMessage, 
      replyMessage2 = replyMessage.reply_message;
    if (!replyMessage2)
      return msg6.key;
    const set = new Set([(digits((sock.user && sock.user.id))), (digits((sock.user && sock.user.lid)))].filter(Boolean)), 
      sourceData = replyMessage2.sender || (replyMessage.isGroup ? undefined : jid);
    return {
      remoteJid: jid,
      id: replyMessage2.id,
      fromMe: set.has(digits(sourceData)),
      participant: sourceData || undefined
    };
  }
  Cosmo({
    pattern: "sreact",
    fromMe: mode,
    desc: () => LX.REACT_WITH_SAVED_STICKERS,
    type: "sticker"
  }, async (messageContext) => {
    const { sock, jid, args } = messageContext, 
      v1 = (args || []).join(" ").trim(), 
      size = collection();
    if ((v1.toLowerCase() === "list")) {
      {
        const sortedItems2 = [...size.keys()].sort();
        if (!sortedItems2.length)
          return messageContext.reply(LX.NO_SAVED_STICKERS_YET_REPLY);
        return messageContext.reply(((((__fmt(LX.STICKERS_SAVED, ({ v1: sortedItems2.length }))) + sortedItems2.map(item => "• ".concat(item)).join("\n"))) + "\n\n_Use .sr 1 to .sr ".concat(MAX_COUNT, "._")));
      }
    }
    if (!size.size)
      return messageContext.reply(LX.NO_STICKERS_AVAILABLE_REPLY_TO);
    let plugins = [];
    const sourceData = /^\d+$/.test(v1) ? Number(v1) : null;
    if (sourceData !== null) {
      if ((sourceData < 1) || (sourceData > MAX_COUNT)) {
        return messageContext.reply(__fmt(LX.CHOOSE_A_NUMBER_BETWEEN_1, ({ v1: MAX_COUNT })));
      }
      plugins = pickStickers(sourceData);
    }
    else {
      if (v1 && size.has(v1.toLowerCase()))
        plugins = [fs.readFileSync(size.get(v1.toLowerCase()))];
      else {
        if (!v1)
          plugins = pickStickers(1);
        else
          return messageContext.reply(__fmt(LX.STICKER_NOT_FOUND_USE_SR, { v1 }));
      }
    }
    if (!plugins.length)
      return messageContext.reply(LX.NO_SAVED_STICKERS_FOUND);
    const sourceData2 = reactionKey(messageContext);
    try {
      for (let index = 0; (index < plugins.length); index++) {
        if ((index > 0)) {
          await sleep(GAP_MS);
        }
        await sendStickerReaction(sock, jid, sourceData2, plugins[index]);
      }
    }
    catch (caughtError15) {
      await messageContext.reply((__fmt(LX.STICKER_REACTION_FAILED, ({ "v1": String(caughtError15 && caughtError15.message).slice(0, 200) })))).catch(() => { });
    }
  }), Cosmo({
    pattern: "addsr",
    fromMe: true,
    desc: () => LX.SAVE_A_WHATSAPP_STICKER,
    type: "sticker"
  }, async (messageContext) => {
    const { sock, msg: msg7, args, prefix } = messageContext;
    let v12 = args[0] || "".toLowerCase();
    if (!v12) {
      const sourceData = collection();
      let index = 1;
      while (sourceData.has("s".concat(index))) {
        index++;
      }
      v12 = "s".concat(index);
    }
    if (!NAME_RE.test(v12) || RESERVED.has(v12) || /^\d+$/.test(v12)) {
      return messageContext.reply(__fmt(LX.USAGE_ADDSR_NAME_USE_LETTERS, ({ v1: (prefix || ".") })));
    }
    const sourceData2 = M.findTarget(msg7);
    if (!sourceData2 || (sourceData2.kind !== "sticker"))
      return messageContext.reply(LX.REPLY_TO_A_WHATSAPP_STICKER);
    try {
      const result = await M.download(sock, sourceData2);
      if (!result || !result.length)
        throw new Error(LX.EMPTY_STICKER_DATA);
      ensureDirectory();
      const filePath = path.join(SAVED_DIR, "".concat(v12, ".webp"));
      fs.writeFileSync(filePath, result);
      const v2 = collection().size;
      await messageContext.reply(__fmt(LX.STICKER_SAVED_SUCCESSFULLY_NAME_TOTAL, { v1: v12, v2 }));
    }
    catch (caughtError16) {
      await messageContext.reply(__fmt(LX.COULD_NOT_SAVE_STICKER, ({ v1: String(caughtError16 && caughtError16.message).slice(0, 150) })));
    }
  }), Cosmo({
    pattern: "delsr",
    fromMe: true,
    desc: () => LX.DELETE_A_SAVED_STICKER,
    type: "sticker"
  }, async (messageContext) => {
    const v13 = messageContext.args[0] || "".toLowerCase();
    if (!v13 || !NAME_RE.test(v13)) {
      return messageContext.reply(LX.USAGE_DELSR_STICKERNAME);
    }
    const sourceData = collection(), 
      storedValue = sourceData.get(v13);
    if (!storedValue)
      return messageContext.reply(LX.STICKER_NOT_FOUND_USE_SR_2);
    try {
      fs.unlinkSync(storedValue), await messageContext.reply(__fmt(LX.STICKER_DELETED_SUCCESSFULLY, { v1: v13 }));
    }
    catch (caughtError17) {
      await messageContext.reply(__fmt(LX.DELETE_FAILED, ({ v1: String(caughtError17 && caughtError17.message).slice(0, 150) })));
    }
  });
}
{
  const { Cosmo, mode } = require("../lib"), 
    { downloadMediaMessage } = require("@whiskeysockets/baileys"), 
    pino = require("pino"), 
    logger = pino({ level: "silent" }), 
    HOST = "https://cosmo-shuhaiiiiib.onrender.com", 
    KEY = "8254db055c4638be2f82e828941326a5055c7a8779af776fe79b9f26ad407894", 
    MAX_BYTES = 104857600, 
    TYPES = ["imageMessage", "videoMessage", "audioMessage", "stickerMessage", "documentMessage"], 
    EXT = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
    "image/gif": "gif",
    "video/mp4": "mp4",
    "video/webm": "webm",
    "video/3gpp": "3gp",
    "audio/mpeg": "mp3",
    "audio/mp4": "m4a",
    "audio/ogg": "ogg",
    "audio/aac": "aac",
    "audio/wav": "wav",
    "application/pdf": "pdf",
    "application/zip": "zip"
  };
  function unwrap(messageContent) {
    if (!messageContent)
      return null;
    return messageContent.ephemeralMessage?.message || messageContent.viewOnceMessage?.message || messageContent.viewOnceMessageV2?.message || messageContent.documentWithCaptionMessage?.message || messageContent;
  }
  function findTarget(key) {
    const mediaMessage = unwrap(key.message), 
      participant = mediaMessage?.extendedTextMessage?.contextInfo || mediaMessage?.imageMessage?.contextInfo || mediaMessage?.videoMessage?.contextInfo || mediaMessage?.documentMessage?.contextInfo, 
      sourceData = unwrap(participant?.quotedMessage), 
      message = sourceData || mediaMessage, 
      type = TYPES.find(message2 => message?.[message2]);
    if (!type)
      return null;
    return {
      key: sourceData ? {
        remoteJid: key.key.remoteJid,
        id: participant.stanzaId,
        participant: participant.participant,
        fromMe: false
      } : key.key,
      message,
      node: message[type],
      type
    };
  }
  Cosmo({
    pattern: "url",
    fromMe: mode,
    desc: () => LX.URL_DESC,
    type: "media"
  }, async (messageContext) => {
    const { sock, jid, msg: msg8, prefix } = messageContext, 
      sendMessage = input => sock.sendMessage(jid, { text: input }, { quoted: msg8 }), 
      environmentVariable = findTarget(msg8);
    if (!environmentVariable)
      return (sendMessage(__fmt(LX.URL_REPLY_TO_MEDIA, { v1: (prefix || ".") })));
    try {
      const { node: fileName } = environmentVariable;
      if (((Number(fileName.fileLength) || 0) > MAX_BYTES))
        throw new Error(LX.FILE_VALUTHAANU_MAX_100MB);
      const contenttype = (fileName.mimetype || "application/octet-stream").split(";")[0].toLowerCase(), 
        sourceData = EXT[contenttype] || fileName.fileName?.split(".").pop() || contenttype.split("/")[1] || "bin", 
        sourceData2 = fileName.fileName || "cosmo-".concat(Date.now(), ".").concat(sourceData);
      await sendMessage(LX.URL_UPLOADING);
      const body = await downloadMediaMessage(({ key: environmentVariable.key, message: environmentVariable.message }), "buffer", ({}), ({ logger, reuploadRequest: sock.updateMediaMessage }));
      if (!body?.length)
        throw new Error(LX.DOWNLOAD_FAILED);
      if ((body.length > MAX_BYTES))
        throw new Error(LX.FILE_VALUTHAANU_MAX_100MB);
      const result = await fetch("".concat(HOST, "/upload"), {
        method: "POST",
        headers: {
          "x-api-key": KEY,
          "content-type": contenttype,
          "x-filename": encodeURIComponent(sourceData2)
        },
        body,
        signal: AbortSignal.timeout(180000)
      }), 
        result2 = await result.json().catch(() => ({}));
      if (!result.ok || !result2.url)
        throw new Error(result2.error || "HTTP ".concat(result.status));
      await (sendMessage((__fmt(LX.URL_RESULT, ({ v1: result2.url })))));
    }
    catch (caughtError18) {
      console.error("[Cosmo-Bot URL]", caughtError18.message), await sendMessage((__fmt(LX.URL_UPLOAD_FAILED, ({ "v1": caughtError18.message })))).catch(() => { });
    }
  });
}
{
  const fs = require("fs"), 
    os = require("os"), 
    path = require("path"), 
    { spawn } = require("child_process"), 
    { downloadContentFromMessage } = require("@whiskeysockets/baileys"), 
    { Cosmo, mode } = require("../lib"), 
    FFMPEG = require("../lib/session/system").ffmpeg, 
    MAX_BYTES = 52428800, 
    WAVE_BARS = 64, 
    AUDIO_EXT = /\.(mp3|m4a|aac|wav|ogg|oga|opus|flac|amr|wma|mp4|mkv|webm|mov)$/i, 
    italic = text => String(text).split("\n").map(text2 => {
    const trimmedText = text2.trim();
    if (!trimmedText)
      return "";
    return /https?:\/\//.test(trimmedText) ? trimmedText : "_".concat(trimmedText, "_");
  }).join("\n");
  function runFfmpeg(ffmpegArgs, { collectStdout = false } = {}) {
    return new Promise((input, input2) => {
      const sourceData = spawn(FFMPEG, (["-y", "-hide_banner", "-loglevel", "error", ...ffmpegArgs])), 
        plugins = [];
      let text = "";
      sourceData.stdout.on("data", input3 => {
        {
          if (collectStdout)
            plugins.push(input3);
        }
      }), sourceData.stderr.on("data", input3 => {
        text += input3;
      }), sourceData.on("error", input2), sourceData.on("close", input3 => input3 === 0 ? input(Buffer.concat(plugins)) : input2(new Error(__fmt(LX.FFMPEG_FAILED, { error: text.trim().split("\n")["slice"](-2).join(" ") }))));
    });
  }
  async function withTmp(input) {
    const result = await fs.promises.mkdtemp(path.join(os.tmpdir(), "cosmo-wave-"));
    try {
      return await input(result);
    }
    finally {
      await fs.promises.rm(result, { "recursive": true, "force": true }).catch(() => { });
    }
  }
  function computeWaveform(items) {
    const sourceData = Math.floor((items.length / 2)), 
      sourceData2 = new Array(WAVE_BARS).fill(0);
    if (!sourceData)
      return sourceData2;
    const sourceData3 = Math.max(1, Math.floor((sourceData / WAVE_BARS))), 
      plugins = [];
    for (let index = 0; (index < WAVE_BARS); index++) {
      {
        const sourceData4 = index * sourceData3, 
          sourceData5 = index === (WAVE_BARS - 1) ? sourceData : Math.min(sourceData, (sourceData4 + sourceData3));
        let count = 0, 
          index2 = 0;
        for (let sourceData6 = sourceData4; (sourceData6 < sourceData5); sourceData6++) {
          const sourceData7 = items.readInt16LE((sourceData6 * 2));
          count += (sourceData7 * sourceData7), index2++;
        }
        plugins.push(index2 ? Math.sqrt((count / index2)) : 0);
      }
    }
    const sourceData8 = Math.max(...plugins, 1);
    return plugins.map(item => Math.max(2, Math.round(item / sourceData8 * 100)));
  }
  function toVoice(inputPath) {
    return (withTmp((async (input) => {
      {
        const filePath2 = path.join(input, "in.bin"), 
          filePath3 = path.join(input, "out.ogg");
        await fs.promises.writeFile(filePath2, inputPath), await runFfmpeg([
          "-i",
          filePath2,
          "-vn",
          "-ac",
          "1",
          "-ar",
          "48000",
          "-c:a",
          "libopus",
          "-b:a",
          "64k",
          "-application",
          "audio",
          "-f",
          "ogg",
          filePath3
        ]);
        const result = await runFfmpeg(([
          "-i",
          filePath3,
          "-ac",
          "1",
          "-ar",
          "8000",
          "-f",
          "s16le",
          "pipe:1"
        ]), ({ collectStdout: true }));
        return {
          buffer: await fs.promises.readFile(filePath3),
          waveform: computeWaveform(result),
          seconds: Math.max(1, Math.round((((result.length / 2)) / 8000)))
        };
      }
    })));
  }
  const WRAPPERS = ["ephemeralMessage", "viewOnceMessage", "viewOnceMessageV2", "viewOnceMessageV2Extension", "documentWithCaptionMessage"];
  function unwrap(messageContent) {
    let sourceData = messageContent || {};
    for (let index = 0; (index < 4); index++) {
      {
        const foundItem = WRAPPERS.find(item => sourceData[item]?.message);
        if (!foundItem)
          break;
        sourceData = sourceData[foundItem].message;
      }
    }
    return sourceData;
  }
  function findAudio(input) {
    const mediaMessage2 = unwrap(input);
    if (mediaMessage2.audioMessage)
      return { type: "audio", data: mediaMessage2.audioMessage };
    if (mediaMessage2.videoMessage)
      return { type: "video", data: mediaMessage2.videoMessage };
    const mediaMessage3 = mediaMessage2.documentMessage;
    if (mediaMessage3) {
      {
        const sourceData = String((mediaMessage3.mimetype || ""));
        if (/^(audio|video)\//i.test(sourceData) || AUDIO_EXT.test(mediaMessage3.fileName || ""))
          return { type: "document", data: mediaMessage3 };
      }
    }
    return null;
  }
  async function download(graphqlResponse) {
    const result = await downloadContentFromMessage(graphqlResponse.data, graphqlResponse.type), 
      plugins = [];
    let index = 0;
    for await (const entry of result) {
      index += entry.length;
      if ((index > MAX_BYTES))
        throw new Error(LX.FILE_TOO_LARGE_MAX_50);
      plugins.push(entry);
    }
    return Buffer.concat(plugins);
  }
  Cosmo({
    pattern: "wave",
    fromMe: mode,
    desc: () => LX.CONVERT_AN_MP3_AUDIO_VIDEO,
    usage: ".wave (reply to an mp3, audio, voice note or video)",
    type: "media"
  }, async (replyMessage3) => {
    const { sock, jid, msg: msg9 } = replyMessage3, 
      sendMessage2 = chatJid67 => sock.sendMessage(jid, { text: italic(chatJid67) }, { quoted: msg9 }), 
      sourceData = findAudio(replyMessage3.reply_message?.message) || findAudio(msg9.message);
    if (!sourceData)
      return sendMessage2(LX.WAVE_REPLY_HINT);
    await sock.sendMessage(jid, { "react": { "text": "⏳", "key": msg9.key } }).catch(() => { });
    try {
      const result = await toVoice((await download(sourceData)));
      await sock.sendMessage(jid, {
        audio: result.buffer,
        mimetype: "audio/ogg; codecs=opus",
        ptt: true,
        seconds: result.seconds,
        waveform: Uint8Array.from(result.waveform)
      }, { quoted: msg9 }), await sock.sendMessage(jid, { "react": { "text": "✅", "key": msg9.key } }).catch(() => { });
    }
    catch (caughtError19) {
      console.error("WAVE ERROR:", caughtError19.message), await sock.sendMessage(jid, { "react": { "text": "❌", "key": msg9.key } }).catch(() => { }), await sendMessage2((__fmt(LX.WAVE_CONVERT_FAILED, ({ error: (String(caughtError19.message)).slice(0, 200) }))));
    }
  });
}
{
  const { Cosmo, mode } = require("../lib"), 
    { getString, fmt } = require("../lib/lang/lang"), 
    { downloadMediaMessage } = require("@whiskeysockets/baileys"), 
    { spawn } = require("child_process"), 
    fs = require("fs"), 
    os = require("os"), 
    path = require("path"), 
    pino = require("pino"), 
    ffmpegPath = require("../lib/session/system").ffmpeg, 
    logger = pino({ level: "silent" }), 
    MAX_BYTES = 15728640, 
    lang = getString("black");
  function unwrap(messageContent) {
    if (!messageContent)
      return null;
    return messageContent.ephemeralMessage?.message || messageContent.viewOnceMessage?.message || messageContent.viewOnceMessageV2?.message || messageContent.documentWithCaptionMessage?.message || messageContent;
  }
  function findAudioTarget(environmentVariable) {
    const mediaMessage4 = unwrap(environmentVariable.message), 
      participant2 = mediaMessage4?.extendedTextMessage?.contextInfo || mediaMessage4?.imageMessage?.contextInfo || mediaMessage4?.videoMessage?.contextInfo || mediaMessage4?.documentMessage?.contextInfo, 
      mediaMessage5 = unwrap(participant2?.quotedMessage);
    if (!mediaMessage5)
      return null;
    const mimeType = mediaMessage5.audioMessage || mediaMessage5.documentMessage;
    if (!mimeType || !mediaMessage5.audioMessage && !/^audio\//i.test(mimeType.mimetype || ""))
      return null;
    return {
      key: {
        remoteJid: environmentVariable.key.remoteJid,
        id: participant2.stanzaId,
        participant: participant2.participant,
        fromMe: false
      },
      message: participant2.quotedMessage,
      node: mimeType
    };
  }
  function runFfmpeg(ffmpegArgs) {
    return new Promise((input, input2) => {
      const sourceData = spawn(ffmpegPath, (["-y", "-hide_banner", "-loglevel", "error", ...ffmpegArgs]));
      let filePath4 = "";
      sourceData.stderr.on("data", functiontoStringnativecode => {
        filePath4 += functiontoStringnativecode.toString();
      }), sourceData.on("error", input2), sourceData.on("close", input3 => input3 === 0 ? input() : input2(new Error(filePath4.trim().slice(-700) || __fmt(LX.FFMPEG_EXITED_CODE, { code: input3 }))));
    });
  }
  Cosmo({
    pattern: "black",
    fromMe: mode,
    desc: () => lang.DESC,
    type: "media"
  }, async (messageContext) => {
    const { sock, jid, msg: msg10, prefix } = messageContext, 
      environmentVariable = findAudioTarget(msg10);
    if (!environmentVariable) {
      await sock.sendMessage(jid, { text: fmt(lang.USAGE, ({ prefix: prefix || "." })) }, { quoted: msg10 });
      return;
    }
    let sourceData;
    try {
      if ((((Number(environmentVariable.node.fileLength)) || 0) > MAX_BYTES))
        throw new Error(lang.TOO_LARGE);
      sourceData = await fs.promises.mkdtemp(path.join(os.tmpdir(), "cosmo-toblack-"));
      const filePath5 = path.join(sourceData, "input-audio"), 
        filePath6 = path.join(sourceData, "black-video.mp4"), 
        result = await downloadMediaMessage(({ key: environmentVariable.key, message: environmentVariable.message }), "buffer", ({}), ({ logger, reuploadRequest: sock.updateMediaMessage }));
      if (!result?.length)
        throw new Error(lang.DOWNLOAD_FAILED);
      if (result.length > MAX_BYTES)
        throw new Error(lang.TOO_LARGE);
      await fs.promises.writeFile(filePath5, result), await runFfmpeg(([
        "-f",
        "lavfi",
        "-i",
        "color=c=black:s=640x360:r=25",
        "-i",
        filePath5,
        "-map",
        "0:v:0",
        "-map",
        "1:a:0",
        "-c:v",
        "libx264",
        "-preset",
        "veryfast",
        "-pix_fmt",
        "yuv420p",
        "-c:a",
        "aac",
        "-b:a",
        "128k",
        "-shortest",
        "-movflags",
        "+faststart",
        filePath6
      ]));
      const video3 = await fs.promises.readFile(filePath6);
      await sock.sendMessage(jid, {
        video: video3,
        mimetype: "video/mp4",
        fileName: "cosmo-toblack.mp4",
        caption: lang.CAPTION
      }, { quoted: msg10 });
    }
    catch (caughtError20) {
      console.error("[Cosmo-Bot TOBLACK]", caughtError20.message), await sock.sendMessage(jid, { "text": fmt(lang.FAILED, { "message": caughtError20.message }) }, { "quoted": msg10 }).catch(() => { });
    }
    finally {
      if (sourceData)
        await fs.promises.rm(sourceData, { "recursive": true, "force": true }).catch(() => { });
    }
  });
}
