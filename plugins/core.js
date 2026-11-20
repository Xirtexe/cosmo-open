"use strict";
const __L = () => require("../lib/lang/lang"), 
  LX = new Proxy({}, { get: (value, propertyKey) => typeof propertyKey === "string" ? __L().getString("x_core")[propertyKey] : undefined }), 
  __fmt = (...formatArguments) => __L().fmt(...formatArguments);
{
  const { getString, fmt } = require("../lib/lang/lang"), 
    lang = getString("info"), 
    os = require("os"), 
    { Cosmo, mode, sendMenu, formatTime, dbController, config } = require("../lib"), 
    { platformName } = require("../lib/session/system"), 
    { istDateTime, istTime } = require("../lib/utils/utils"), 
    BOT_NAME = config.BOT_NAME, 
    OWNER_NAME = process.env.OWNER_NAME || config.BOT_OWNER, 
    italic = text => String(text).split("\n").map(item => {
    const trimmedText = item.trim();
    if (!trimmedText)
      return "";
    return /https?:\/\//.test(trimmedText) ? trimmedText : "_".concat(trimmedText, "_");
  }).join("\n"), 
    send = (client, chatJid, quoted, messageText, sendOptions = {}) => client.sendMessage(chatJid, { text: italic(messageText), ...sendOptions }, { quoted }), 
    loadAlive = () => dbController.read("alive", {}), 
    saveAlive = aliveSettings => dbController.write("alive", aliveSettings);
  Cosmo({
    pattern: "menu",
    fromMe: mode,
    desc: () => lang.MENU_DESC,
    type: "info"
  }, async (message, match, client) => {
    return sendMenu(message, client);
  }), Cosmo({
    pattern: "ping",
    fromMe: mode,
    desc: () => LX.TEST_NETWORK_RESPONSIVENESS_AND_COMMAND,
    type: "info"
  }, async (reply) => {
    const timestamp = Date.now(), 
      pingLabel = process.env.PING || "Cosmo", 
      result = await reply.reply(italic("Pong...")), 
      elapsedMs = (Date.now() - timestamp), 
      formattedText = (italic("".concat(pingLabel, "!\nLatency: ").concat(elapsedMs, "ms")));
    try {
      await result.edit(formattedText);
    }
    catch {
      await reply.reply(formattedText);
    }
  }), Cosmo({
    pattern: "runtime",
    fromMe: mode,
    desc: () => lang.RUNTIME_DESC,
    type: "info"
  }, async (chatJid2) => {
    const { sock, jid, msg } = chatJid2;
    await (send(sock, jid, msg, (fmt(lang.COSMO_BOT_UPTIME_ACTIVE_DURATION, {
      v1: formatTime(process.uptime()),
      v2: istDateTime(((Date.now() - ((process.uptime() * 1000)))))
    }))));
  }), Cosmo({
    pattern: "speed",
    fromMe: mode,
    desc: () => lang.SPEED_DESC,
    type: "info"
  }, async (messageContext) => {
    const { sock, jid, msg: msg2 } = messageContext, 
      timestamp2 = Date.now();
    await sock.sendPresenceUpdate("composing", jid).catch(() => { });
    const diff = Date.now() - timestamp2;
    await (send(sock, jid, msg2, (fmt(lang.EXECUTION_SPEED_MS, ({ diff })))));
  }), Cosmo({
    pattern: "alive",
    fromMe: mode,
    desc: () => lang.ALIVE_DESC,
    type: "info"
  }, async (messageContext) => {
    const { sock, jid, msg: msg3, args, prefix } = messageContext, 
      aliveSettings = loadAlive(), 
      url = aliveSettings[jid] || aliveSettings.default || { type: "text", url: null }, 
      caption = italic(fmt(lang.IS_ALIVE_RUNNING, { BOT_NAME }));
    if (!args.length) {
      if ((url.type === "image") && url.url)
        return sock.sendMessage(jid, { image: { url: url.url }, caption }, { quoted: msg3 });
      if (url.type === "video" && url.url)
        return sock.sendMessage(jid, { video: { url: url.url }, caption }, { quoted: msg3 });
      if ((url.type === "audio") && url.url) {
        return sock.sendMessage(jid, {
          audio: { url: url.url },
          mimetype: "audio/mpeg",
          ptt: false
        }, { quoted: msg3 });
      }
      return (send(sock, jid, msg3, (fmt(lang.IS_ALIVE_ACTIVE_PREFIX_MODE, ({
        BOT_NAME,
        v2: (prefix || "."),
        v3: config.MODE,
        OWNER_NAME
      })))));
    }
    const subcommand = args[0] || "".toLowerCase();
    if ((subcommand === "reset"))
      return delete aliveSettings[jid], saveAlive(aliveSettings), send(sock, jid, msg3, lang.ALIVE_CONFIGURATION_RESET_TO_TEXT);
    if ((subcommand === "set")) {
      const type = args[1] || "".toLowerCase(), 
        text = args.slice(2).join(" ").trim();
      if (!["image", "video", "audio", "text"].includes(type)) {
        return (send(sock, jid, msg3, (fmt(lang.VALID_TYPES_IMAGE_VIDEO_AUDIO_TEXT, ({ v1: (prefix || ".") })))));
      }
      return aliveSettings[jid] = { type, url: type === "text" ? null : text }, saveAlive(aliveSettings), (send(sock, jid, msg3, (fmt(lang.ALIVE_STATUS_UPDATED_TO_MODE, ({ v1: type.toUpperCase() })))));
    }
  }), Cosmo({
    pattern: "platform",
    fromMe: mode,
    desc: () => lang.SERVER_DESC,
    type: "info"
  }, async (messageContext) => {
    const { sock, jid, msg: msg4 } = messageContext, 
      usedMem = ((((process.memoryUsage().rss) / 1024)) / 1024).toFixed(1), 
      totalMem = (((((os.totalmem() / 1024)) / 1024)) / 1024).toFixed(2), 
      freeMem = (((os.freemem() / 1024) / 1024) / 1024).toFixed(2);
    await (send(sock, jid, msg4, (fmt(lang.STATUS_ONLINE_PLATFORM_BOT_RAM_MB, ({
      v1: platformName,
      v2: "".concat(os.type(), " ").concat(os.release()),
      v3: os.arch(),
      usedMem,
      freeMem,
      totalMem,
      v7: process.version,
      v8: Math.floor((os.uptime() / 3600))
    })))));
  }), Cosmo({
    pattern: "info",
    fromMe: mode,
    desc: () => lang.INFO_DESC,
    type: "info"
  }, async (messageContext) => {
    const { sock, jid, msg: msg5 } = messageContext;
    await (send(sock, jid, msg5, (fmt(lang.SPECIFICATION_CREATOR_ENGINE, ({
      BOT_NAME,
      OWNER_NAME,
      v3: process.version
    })))));
  });
  {
    const { generateWAMessageFromContent, prepareWAMessageMedia, proto } = require("@whiskeysockets/baileys"), 
      fs = require("fs"), 
      CARD_CONFIG = {
      footer: "Cosmo-Bot",
      github: {
        url: "https://github.com/shuhbap/Cosmo",
        logo: "https://cosmo-shuhaiiiiib.onrender.com/f/tut26cQ3.jpg"
      },
      session: {
        url: "https://cosmo-xd.vercel.app",
        logo: "https://cosmo-shuhaiiiiib.onrender.com/f/tut26cQ3.jpg"
      },
      owner: {
        name: "Shuhaib Ap",
        number: "639050967801",
        logo: "https://cosmo-shuhaiiiiib.onrender.com/f/tut26cQ3.jpg"
      }
    }, 
      IM = proto.Message.InteractiveMessage, 
      urlBtn = (buttonText, targetUrl) => ({
      name: "cta_url",
      buttonParamsJson: JSON.stringify({
        display_text: buttonText,
        url: targetUrl,
        merchant_url: targetUrl
      })
    });
    function buildCards() {
      const { github, session, owner } = CARD_CONFIG;
      return [{
        title: lang.REPO_CARD_GITHUB_TITLE,
        body: lang.REPO_CARD_GITHUB_BODY,
        image: github.logo,
        buttons: [urlBtn(lang.REPO_BTN_OPEN_REPO, github.url)]
      }, {
        title: lang.REPO_CARD_SESSION_TITLE,
        body: lang.REPO_CARD_SESSION_BODY,
        image: session.logo,
        buttons: [urlBtn(lang.REPO_BTN_GET_SESSION, session.url)]
      }, {
        title: lang.REPO_CARD_OWNER_TITLE,
        body: "".concat(owner.name, "\n+").concat(owner.number),
        image: owner.logo,
        buttons: [urlBtn(lang.REPO_BTN_CHAT_WHATSAPP, "https://wa.me/".concat(owner.number)), {
          name: "cta_copy",
          buttonParamsJson: JSON.stringify({
            display_text: lang.REPO_BTN_COPY_NUMBER,
            id: "owner_num",
            copy_code: "+".concat(owner.number)
          })
        }]
      }];
    }
    async function loadImage(imageSource) {
      if (/^https?:\/\//i.test(imageSource))
        return { url: imageSource };
      return fs.readFileSync(imageSource);
    }
    async function sendRepoCards(client, chatJid) {
      const items = [];
      for (const body of buildCards()) {
        const result = await prepareWAMessageMedia(({ image: await loadImage(body.image) }), ({ upload: client.waUploadToServer }));
        items.push(IM.create({
          header: IM.Header.fromObject({
            title: body.title,
            hasMediaAttachment: true,
            ...result
          }),
          body: IM.Body.create({ text: body.body }),
          footer: IM.Footer.create({ text: "Cosmo-Bot" }),
          nativeFlowMessage: IM.NativeFlowMessage.create({ buttons: body.buttons })
        }));
      }
      const requestOptions = {
        messageContextInfo: { deviceListMetadata: {}, deviceListMetadataVersion: 2 },
        interactiveMessage: IM.create({
          body: IM.Body.create({ text: lang.REPO_SWIPE }),
          footer: IM.Footer.create({ text: "Cosmo-Bot" }),
          carouselMessage: IM.CarouselMessage.create({ cards: items, messageVersion: 1 })
        })
      }, 
        message = generateWAMessageFromContent(chatJid, requestOptions, ({ userJid: client.user.id })), 
        additionalNodes = [{
        tag: "biz",
        attrs: {},
        content: [{
          tag: "interactive",
          attrs: { type: "native_flow", v: "1" },
          content: [{ tag: "native_flow", attrs: { v: "9", name: "mixed" } }]
        }]
      }];
      await client.relayMessage(chatJid, message.message, { messageId: message.key.id, additionalNodes });
    }
    Cosmo({
      pattern: "repo",
      fromMe: mode,
      desc: () => lang.REPO_DESC,
      type: "info"
    }, async (messageContext) => {
      const { sock, msg: msg6 } = messageContext, 
        chatJid7 = msg6.key.remoteJid;
      try {
        await sendRepoCards(sock, chatJid7);
      }
      catch (caughtError11) {
        console.error("[REPO CAROUSEL ERROR]", caughtError11), await sock.sendMessage(chatJid7, { text: fmt(lang.REPO_FAILED, ({ error: caughtError11.message })) }, { quoted: msg6 });
      }
    });
  }
  Cosmo({
    pattern: "privacy",
    fromMe: mode,
    desc: () => lang.PRIVACY_DESC,
    type: "info"
  }, async (messageContext) => {
    const { sock, jid, msg: msg7 } = messageContext;
    await send(sock, jid, msg7, lang.COSMO_BOT_PRIVACY_NOTICE_THIS_BOT);
  }), Cosmo({
    pattern: "help",
    fromMe: mode,
    desc: () => lang.HELP_DESC,
    type: "info"
  }, async (messageContext) => {
    const { sock, jid, msg: msg8, prefix } = messageContext, 
      p = (prefix || ".");
    await send(sock, jid, msg8, fmt(lang.COSMO_BOT_QUICK_MANUAL_MENU_OPEN, ({ p })));
  }), Cosmo({
    pattern: "owner",
    fromMe: mode,
    desc: () => lang.OWNER_DESC,
    type: "info"
  }, async (messageContext) => {
    const { sock, jid, msg: msg9 } = messageContext, 
      sourceData = String((process.env.OWNER_NUMBER || "917448520075")).replace(/\D/g, ""), 
      vcard = ("BEGIN:VCARD\nVERSION:3.0\nFN:".concat(OWNER_NAME, "\nORG:").concat(BOT_NAME, "\n") + "TEL;type=CELL;type=VOICE;waid=".concat(sourceData, ":+").concat(sourceData, "\nEND:VCARD"));
    await sock.sendMessage(jid, { contacts: { displayName: OWNER_NAME, contacts: [{ displayName: OWNER_NAME, vcard }] } }, { quoted: msg9 });
  });
}
{
  const { getString, fmt } = require("../lib/lang/lang"), 
    lang = getString("list"), 
    { Cosmo } = require("../lib"), 
    toList = input => {
    if (!input)
      return [];
    if (Array.isArray(input))
      return input;
    if (input instanceof Map)
      return [...new Set(input.values())];
    return Object.values(input);
  };
  Cosmo({
    pattern: "list",
    fromMe: false,
    desc: () => lang.LIST_DESC,
    type: "info"
  }, async (messageContext) => {
    const { sock, jid, msg: msg10, plugins } = messageContext, 
      prefix = messageContext.prefix || ".", 
      filteredItems = toList(plugins).filter(options => options && options.name && !options.hidden);
    if (!filteredItems.length) {
      return sock.sendMessage(jid, { text: lang.NO_COMMANDS_FOUND }, { quoted: msg10 });
    }
    const plugins2 = [
      "INFO",
      "UTILITY",
      "MEDIA",
      "DOWNLOADER",
      "TOOLS",
      "WEB",
      "AI",
      "SEARCH",
      "GAME",
      "GROUP",
      "OWNER"
    ], 
      options2 = {};
    for (const fileName of filteredItems)
      (options2[fileName.category || "OTHERS"] ||= []).push(fileName);
    const plugins3 = [...plugins2.filter(item => options2[item]), ...Object.keys(options2).filter(input => !plugins2.includes(input)).sort()], 
      plugins4 = [lang.COMMAND_LIST, fmt(lang.TOTAL, { v1: filteredItems.length }), (fmt(lang.PREFIX, ({ prefix }))), "╰━━━━━━━━━━━━━━━━━━━━┈⊷", ""];
    for (const entry of plugins3) {
      {
        const sortedItems = options2[entry].sort((pluginCommand, pluginCommand2) => pluginCommand.name.localeCompare(pluginCommand2.name));
        plugins4.push("╭──〔 *".concat(entry, "* · ").concat(sortedItems.length, " 〕"));
        const length = String(sortedItems.length).length;
        sortedItems.forEach((options, index) => {
          const sourceData = String(((index + 1))).padStart(length, "0");
          plugins4.push("│ ".concat(sourceData, " ⬩ *").concat(prefix)["concat"](options.name, "*").concat(options.desc ? " — _".concat(options.desc, "_") : ""));
        }), plugins4.push("╰──────────────────❍", "");
      }
    }
    await sock.sendMessage(jid, { text: plugins4.join("\n").trimEnd() }, { quoted: msg10 });
  });
}
{
  const { getString, fmt } = require("../lib/lang/lang"), 
    lang = getString("utility"), 
    { Cosmo, mode } = require("../lib"), 
    path = require("path"), 
    axios = require("axios"), 
    FormData = require("form-data"), 
    { downloadContentFromMessage } = require("@whiskeysockets/baileys"), 
    { googleTranslate, toManglish } = require("../lib/lang/lang"), 
    mc = require("../lib/commands/setcmd"), 
    italic = text => String(text).split("\n").map(text2 => {
    const trimmedText = text2.trim();
    if (!trimmedText)
      return "";
    return /https?:\/\//.test(trimmedText) ? trimmedText : "_".concat(trimmedText, "_");
  }).join("\n"), 
    send = (client, chatJid8, quoted2, messageText, sendOptions = {}) => client.sendMessage(chatJid8, { text: italic(messageText), ...sendOptions }, { quoted: quoted2 });
  async function streamToBuffer(input) {
    const plugins = [];
    for await (const entry of input)
      plugins.push(entry);
    return Buffer.concat(plugins);
  }
  function getMedia(mediaMessage) {
    {
      if (!mediaMessage)
        return null;
      if (mediaMessage.imageMessage)
        return { type: "image", data: mediaMessage.imageMessage };
      if (mediaMessage.videoMessage)
        return { type: "video", data: mediaMessage.videoMessage };
      if (mediaMessage.audioMessage)
        return { type: "audio", data: mediaMessage.audioMessage };
      if (mediaMessage.documentMessage)
        return { type: "document", data: mediaMessage.documentMessage };
      if (mediaMessage.stickerMessage)
        return { type: "sticker", data: mediaMessage.stickerMessage };
      return null;
    }
  }
  function getExtension(graphqlResponse) {
    const text = graphqlResponse.data?.fileName || "";
    if (text.includes("."))
      return text.split(".").pop().toLowerCase();
    const text2 = graphqlResponse.data?.mimetype || "";
    return text2.split("/")[1] || "bin";
  }
  function parseTriggers(input) {
    const items = Array.isArray(input) ? input : [], 
      contains = items.some(item => String(item).toLowerCase() === "--contains"), 
      filePath = items.filter(item => String(item).toLowerCase() !== "--contains").join(" "), 
      triggers = [];
    for (const entry of filePath.split(",")) {
      const sourceData = mc.normalize(entry);
      if (sourceData && !triggers.includes(sourceData))
        triggers.push(sourceData);
    }
    return { triggers, contains };
  }
  function mediaLabel(input) {
    if ((input.type === "sticker"))
      return input.isAnimated ? lang.ANIMATED_STICKER : lang.STICKER_LABEL;
    if ((input.type === "video") && input.gifPlayback)
      return lang.GIF_LABEL;
    if ((input.type === "audio") && input.ptt)
      return lang.VOICE_NOTE;
    return input.type;
  }
  Cosmo({
    pattern: "poll",
    fromMe: mode,
    desc: () => lang.POLL_DESC,
    usage: ".poll Question, Option 1, Option 2, Option 3",
    type: "utility"
  }, async (messageContext) => {
    const { sock, jid, msg: msg11, args } = messageContext, 
      trimmedText = args.join(" ").trim();
    if (!trimmedText) {
      return send(sock, jid, msg11, lang.POLL_USAGE_POLL_WHICH_FEATURE_IS);
    }
    const filteredItems2 = trimmedText.split(",").map(text => text.trim()).filter(Boolean), 
      name = filteredItems2.shift(), 
      values = filteredItems2;
    if (!name || (values.length < 2)) {
      return send(sock, jid, msg11, lang.PLEASE_PROVIDE_A_QUESTION_AND_AT);
    }
    if ((values.length > 12))
      return send(sock, jid, msg11, lang.MAXIMUM_12_OPTIONS_ALLOWED_IN);
    await sock.sendMessage(jid, {
      poll: {
        name,
        values,
        selectableCount: 1
      }
    }, { quoted: msg11 });
  }), Cosmo({
    pattern: "weather",
    fromMe: mode,
    desc: () => lang.WEATHER_DESC,
    usage: ".weather <city / location>",
    type: "utility"
  }, async (messageContext) => {
    const { sock, jid, msg: msg12, args } = messageContext, 
      location = args.join(" ").trim() || "London";
    try {
      const result = await (fetch(("https://wttr.in/".concat(encodeURIComponent(location), "?format=j1"))));
      if (!result.ok)
        throw new Error(fmt(lang.WEATHER_API_STATUS, ({ v1: result.status })));
      const responseData = await result.json(), 
        selectedValue = responseData.current_condition?.[0], 
        selectedValue2 = responseData.nearest_area?.[0], 
        areaName = selectedValue2?.areaName?.[0]?.value || location, 
        sourceData = selectedValue2?.country?.[0]?.value || "", 
        sourceData2 = fmt(lang.WEATHER_FOR_CONDITION_TEMPERATURE, {
        areaName,
        v2: sourceData ? ", ".concat(sourceData) : "",
        v3: selectedValue?.weatherDesc?.[0]?.value || lang.CLEAR,
        v4: selectedValue?.temp_C,
        v5: selectedValue?.FeelsLikeC,
        v6: selectedValue?.humidity,
        v7: selectedValue?.windspeedKmph,
        v8: selectedValue?.winddir16Point,
        v9: selectedValue?.visibility,
        v10: selectedValue?.uvIndex
      });
      await send(sock, jid, msg12, sourceData2);
    }
    catch (error) {
      await send(sock, jid, msg12, fmt(lang.WEATHER_LOOKUP_FAILED_FOR, { location }));
    }
  }), Cosmo({
    pattern: "calendar",
    fromMe: mode,
    desc: () => lang.CALENDAR_DESC,
    type: "utility"
  }, async (messageContext) => {
    const { sock, jid, msg: msg13 } = messageContext;
    try {
      let sourceData;
      try {
        sourceData = require("kollavarsham").Kollavarsham;
      }
      catch { }
      const date = new Date(), 
        timeZone = "Asia/Kolkata", 
        english = new Intl.DateTimeFormat("en-IN", {
        "timeZone": timeZone,
        "month": "long",
        "day": "numeric",
        "year": "numeric"
      }).format(date);
      let malayalam2 = lang.NOT_AVAILABLE;
      if (sourceData)
        try {
          {
            const sourceData2 = new sourceData({
              system: "SuryaSiddhanta",
              latitude: 10.5,
              longitude: 76.2
            }), 
              sourceData3 = sourceData2.fromGregorianDate(date);
            malayalam2 = "".concat(sourceData3.mlMasaName, " ").concat(sourceData3.date, ", ").concat(sourceData3.year);
          }
        }
        catch { }
      const hijri = new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura", {
        "timeZone": timeZone,
        "day": "numeric",
        "month": "long",
        "year": "numeric"
      }).format(date);
      await (send(sock, jid, msg13, ((fmt(lang.COSMO_MULTI_CALENDAR_ENGLISH, ({
        english,
        malayalam: malayalam2,
        hijri,
        v4: istTime(date)
      }))))));
    }
    catch (caughtError12) {
      await (send(sock, jid, msg13, (fmt(lang.CALENDAR_ERROR, ({ v1: caughtError12.message })))));
    }
  }), Cosmo({
    pattern: "qr",
    fromMe: mode,
    desc: () => lang.QR_DESC,
    type: "utility"
  }, async (messageContext) => {
    const { sock, jid, msg: msg14, args } = messageContext, 
      messageText = args.join(" ").trim();
    if (!messageText)
      return send(sock, jid, msg14, lang.USAGE_QR_TEXT_OR_LINK);
    try {
      const sourceData = "https://api.qrserver.com/v1/create-qr-code/?size=600x600&data=".concat(encodeURIComponent(messageText)), 
        graphqlResponse = await axios.get(sourceData, { responseType: "arraybuffer" });
      await sock.sendMessage(jid, {
        image: Buffer.from(graphqlResponse.data),
        caption: (italic((fmt(lang.QR_CODE_GENERATED, ({ text: messageText })))))
      }, { quoted: msg14 });
    }
    catch (caughtError13) {
      await (send(sock, jid, msg14, (fmt(lang.QR_CREATION_FAILED, ({ v1: caughtError13.message })))));
    }
  }), Cosmo({
    pattern: "readqr",
    fromMe: mode,
    desc: () => lang.READQR_DESC,
    type: "utility"
  }, async (messageContext) => {
    const { sock, jid, msg: msg15 } = messageContext, 
      sourceData = msg15?.message?.imageMessage || msg15?.message?.extendedTextMessage?.["contextInfo"]?.["quotedMessage"]?.imageMessage;
    if (!sourceData)
      return send(sock, jid, msg15, lang.REPLY_TO_A_QR_CODE_IMAGE_WITH);
    try {
      {
        const result = await downloadContentFromMessage(sourceData, "image"), 
          result2 = await streamToBuffer(result), 
          sourceData2 = new FormData();
        sourceData2.append("file", result2, { filename: "qr.jpg", contentType: "image/jpeg" });
        const graphqlResponse = await axios.post("https://api.qrserver.com/v1/read-qr-code/", sourceData2, { headers: sourceData2.getHeaders(), timeout: 20000 }), 
          data = graphqlResponse.data?.[0]?.symbol?.[0]?.data;
        if (!data)
          return send(sock, jid, msg15, lang.NO_READABLE_QR_CODE_DETECTED);
        await (send(sock, jid, msg15, ((fmt(lang.DECODED_QR_CODE, ({ data }))))));
      }
    }
    catch (caughtError14) {
      await send(sock, jid, msg15, fmt(lang.QR_DECODE_FAILED, ({ v1: caughtError14.message })));
    }
  }), Cosmo({
    pattern: "short",
    fromMe: mode,
    desc: () => lang.SHORT_DESC,
    type: "utility"
  }, async (messageContext) => {
    const { sock, jid, msg: msg16, args } = messageContext, 
      selectedValue = args[0];
    if (!selectedValue || !/^https?:\/\//i.test(selectedValue))
      return send(sock, jid, msg16, lang.USAGE_SHORT_HTTPS_EXAMPLE_COM_VERY);
    try {
      {
        const graphqlResponse = await axios.get("https://tinyurl.com/api-create.php?url=".concat(encodeURIComponent(selectedValue)));
        await (send(sock, jid, msg16, (fmt(lang.SHORTENED_LINK, ({ v1: graphqlResponse.data.trim() })))));
      }
    }
    catch (caughtError15) {
      await send(sock, jid, msg16, fmt(lang.SHORTEN_FAILED, ({ v1: caughtError15.message })));
    }
  }), Cosmo({
    pattern: "calc",
    fromMe: mode,
    desc: () => lang.CALC_DESC,
    type: "utility"
  }, async (messageContext) => {
    const { sock, jid, msg: msg17, args } = messageContext, 
      exp = args.join(" ").trim();
    if (!exp)
      return send(sock, jid, msg17, lang.USAGE_CALC_50_4_12);
    if (!/^[0-9+\-*/().%^ xX]+$/.test(exp))
      return send(sock, jid, msg17, lang.INVALID_MATHEMATICAL_EXPRESSION);
    try {
      const sourceData = exp.replace(/[xX]/g, "*").replace(/\^/g, "**"), 
        res = Function("\"use strict\"; return (".concat(sourceData, ")"))();
      if (((typeof res) !== "number") || !Number.isFinite(res))
        throw new Error(lang.NON_FINITE_RESULT);
      await (send(sock, jid, msg17, fmt(lang.CALCULATOR_EXPRESSION_RESULT, { exp, res })));
    }
    catch {
      await send(sock, jid, msg17, lang.COULD_NOT_CALCULATE_EXPRESSION);
    }
  }), Cosmo({
    pattern: "trt",
    fromMe: mode,
    desc: () => lang.TRT_DESC,
    type: "utility"
  }, async (messageContext) => {
    const { sock, jid, msg: msg18, args } = messageContext, 
      langArg = args[0] || "".toLowerCase(), 
      sourceData = msg18.message?.extendedTextMessage?.contextInfo, 
      sourceData2 = sourceData?.quotedMessage?.conversation || sourceData?.quotedMessage?.extendedTextMessage?.text, 
      sourceData3 = args.slice(1).join(" ") || sourceData2;
    if (!langArg || !sourceData3) {
      return send(sock, jid, msg18, lang.TRANSLATION_USAGE_TRT_LANGUAGE);
    }
    try {
      if ((langArg === "manglish")) {
        {
          const { translated } = await googleTranslate(sourceData3, "ml");
          await (send(sock, jid, msg18, ((fmt(lang.MANGLISH, ({ v1: toManglish(translated) }))))));
        }
      }
      else {
        {
          const { translated: translated2, detected } = await googleTranslate(sourceData3, langArg);
          await (send(sock, jid, msg18, (fmt(lang.TRANSLATION, ({
            detected,
            langArg,
            translated: translated2
          })))));
        }
      }
    }
    catch (caughtError16) {
      await send(sock, jid, msg18, fmt(lang.TRANSLATION_FAILED, ({ v1: caughtError16.message })));
    }
  }), Cosmo({
    pattern: "id",
    fromMe: mode,
    desc: () => lang.ID_DESC,
    type: "utility"
  }, async (messageContext) => {
    const { sock, jid, msg: msg19 } = messageContext;
    return (send(sock, jid, msg19, fmt(lang.CHAT_ID, { jid })));
  }), Cosmo({
    pattern: "reverse",
    fromMe: mode,
    desc: () => lang.REVERSE_DESC,
    type: "utility"
  }, async (messageContext) => {
    const { sock, jid, msg: msg20, args } = messageContext, 
      filePath2 = args.join(" ");
    if (!filePath2)
      return send(sock, jid, msg20, lang.USAGE_REVERSE_TEXT);
    await send(sock, jid, msg20, filePath2.split("").reverse().join(""));
  }), Cosmo({
    pattern: "upper",
    fromMe: mode,
    desc: () => lang.UPPER_DESC,
    type: "utility"
  }, async (messageContext) => {
    const { sock, jid, msg: msg21, args } = messageContext, 
      filePath3 = args.join(" ");
    if (!filePath3)
      return send(sock, jid, msg21, lang.USAGE_UPPER_TEXT);
    await send(sock, jid, msg21, filePath3.toUpperCase());
  }), Cosmo({
    pattern: "lower",
    fromMe: mode,
    desc: () => lang.LOWER_DESC,
    type: "utility"
  }, async (messageContext) => {
    const { sock, jid, msg: msg22, args } = messageContext, 
      filePath4 = args.join(" ");
    if (!filePath4)
      return send(sock, jid, msg22, lang.USAGE_LOWER_TEXT);
    await send(sock, jid, msg22, filePath4.toLowerCase());
  }), Cosmo({
    pattern: "count",
    fromMe: mode,
    desc: () => lang.COUNT_DESC,
    type: "utility"
  }, async (messageContext) => {
    const { sock, jid, msg: msg23, args } = messageContext, 
      filePath5 = args.join(" ");
    await (send(sock, jid, msg23, (fmt(lang.CHARACTERS, ({ v1: filePath5.length })))));
  }), Cosmo({
    pattern: "words",
    fromMe: mode,
    desc: () => lang.WORDS_DESC,
    type: "utility"
  }, async (messageContext) => {
    const { sock, jid, msg: msg24, args } = messageContext, 
      trimmedText = args.join(" ").trim(), 
      count = trimmedText ? trimmedText.split(/\s+/).length : 0;
    await (send(sock, jid, msg24, (fmt(lang.WORDS, ({ count })))));
  }), Cosmo({
    pattern: "link",
    fromMe: mode,
    desc: () => lang.LINK_DESC,
    type: "utility"
  }, async (messageContext) => {
    const { sock, jid, msg: msg25, args } = messageContext, 
      matches = args.join(" ").match(/https?:\/\/[^\s]+/i);
    await (send(sock, jid, msg25, (matches ? fmt(lang.DETECTED_LINK, ({ v1: matches[0] })) : lang.NO_LINK_DETECTED)));
  }), Cosmo({
    pattern: "readmore",
    fromMe: mode,
    desc: () => lang.READMORE_DESC,
    type: "utility"
  }, async (messageContext) => {
    const { sock, jid, msg: msg26, args } = messageContext, 
      trimmedText = args.join(" ").trim();
    if (!trimmedText)
      return send(sock, jid, msg26, lang.USAGE_READMORE_FRONT_TEXT_HIDDEN);
    const sourceData = String.fromCharCode(8206).repeat(4001), 
      [sourceData2, sourceData3] = trimmedText.includes("|") ? trimmedText.split("|").map(text => text.trim()) : [trimmedText, ""];
    await (send(sock, jid, msg26, ("".concat(sourceData2).concat(sourceData).concat(sourceData3))));
  }), Cosmo({
    pattern: "feedback",
    fromMe: mode,
    desc: () => lang.FEEDBACK_DESC,
    type: "utility"
  }, async (messageContext) => {
    const { sock, jid, msg: msg27, args } = messageContext, 
      message = args.join(" ").trim();
    if (!message)
      return send(sock, jid, msg27, lang.USAGE_FEEDBACK_YOUR_THOUGHTS_HERE);
    const text = process.env.OWNER_NUMBER;
    if (text) {
      const sourceData = "".concat(text.replace(/\D/g, ""), "@s.whatsapp.net");
      await sock.sendMessage(sourceData, { "text": italic((fmt(lang.BOT_FEEDBACK_FROM, ({ "jid": jid, "message": message })))) }).catch(() => { });
    }
    await send(sock, jid, msg27, lang.THANK_YOU_YOUR_FEEDBACK_HAS_BEEN);
  }), Cosmo({
    pattern: "setcmd",
    fromMe: true,
    desc: () => lang.SETCMD_DESC,
    type: "utility"
  }, async (messageContext) => {
    const { sock, jid, msg: msg28, args, prefix } = messageContext, 
      { triggers: triggers2, contains: contains2 } = parseTriggers(args);
    if (!triggers2.length) {
      return (send(sock, jid, msg28, (fmt(lang.SET_CUSTOM_COMMAND_REPLY_TO_ANY, ({ v1: (prefix || "."), v2: (prefix || ".") })))));
    }
    const sourceData = mc.unwrap(msg28?.message), 
      sourceData2 = mc.getMedia(sourceData?.extendedTextMessage?.contextInfo?.quotedMessage);
    if (!sourceData2)
      return send(sock, jid, msg28, lang.REPLY_TO_MEDIA_TO_SAVE_IT_AS_A);
    const { data: sourceData3, error } = mc.getStore();
    if (error || !sourceData3)
      return (send(sock, jid, msg28, ((fmt(lang.STORAGE_ERROR, ({ error }))))));
    try {
      const result = await mc.downloadToBuffer(sourceData2), 
        sourceData4 = mc.writeMediaFile(result, sourceData2), 
        sourceData5 = mc.buildEntry(sourceData2, sourceData4, result.length, contains2 ? "contains" : "exact");
      for (const entry of triggers2)
        sourceData3[entry] = sourceData5;
      mc.saveStore(sourceData3), await send(sock, jid, msg28, fmt(lang.CUSTOM_TRIGGER_SAVED, { v1: triggers2.join(", "), v2: mediaLabel(sourceData5) }));
    }
    catch (caughtError17) {
      await (send(sock, jid, msg28, (fmt(lang.FAILED_TO_SAVE_COMMAND, ({ v1: caughtError17.message })))));
    }
  }), Cosmo({
    pattern: "delcmd",
    fromMe: true,
    desc: () => lang.DELCMD_DESC,
    type: "utility"
  }, async (messageContext) => {
    const { sock, jid, msg: msg29, args } = messageContext, 
      { triggers: triggers3 } = parseTriggers(args);
    if (!triggers3.length)
      return send(sock, jid, msg29, lang.USAGE_DELCMD_TRIGGER);
    const { data: sourceData } = mc.getStore();
    if (!sourceData)
      return;
    const plugins = [];
    for (const entry of triggers3) {
      if (sourceData[entry]) {
        delete sourceData[entry], plugins.push(entry);
      }
    }
    mc.saveStore(sourceData), await send(sock, jid, msg29, plugins.length ? fmt(lang.REMOVED, ({ v1: plugins.join(", ") })) : lang.TRIGGER_NOT_FOUND);
  }), Cosmo({
    pattern: "listcmd",
    fromMe: mode,
    desc: () => lang.LISTCMD_DESC,
    type: "utility"
  }, async (messageContext) => {
    const { sock, jid, msg: msg30 } = messageContext, 
      { data: sourceData } = mc.getStore();
    if (!sourceData || !Object.keys(sourceData).length)
      return send(sock, jid, msg30, lang.NO_CUSTOM_MEDIA_COMMANDS_SAVED_YET);
    const mappedItems = Object.entries(sourceData).map(([sourceData2, sourceData3], item) => "".concat(item + 1, ". ").concat(sourceData2, " [").concat(mediaLabel(sourceData3), "]"));
    await send(sock, jid, msg30, fmt(lang.CUSTOM_MEDIA_COMMANDS, { v1: mappedItems.length, v2: mappedItems.join("\n") }));
  });
}
{
  const { Cosmo, mode } = require("../lib"), 
    doc = require("../lib/media/documents");
  Cosmo({
    pattern: "textpdf",
    fromMe: mode,
    desc: () => doc.describe.textpdf,
    type: "utility"
  }, doc.makeRun("textpdf", true)), Cosmo({
    pattern: "imagetotext",
    fromMe: mode,
    desc: () => doc.describe.imagetotext,
    type: "utility"
  }, doc.makeRun("imagetotext", false)), Cosmo({
    pattern: "photopdf",
    fromMe: mode,
    desc: () => doc.describe.photopdf,
    type: "utility"
  }, doc.makeRun("photopdf", false)), Cosmo({
    pattern: "pdftotext",
    fromMe: mode,
    desc: () => doc.describe.pdftotext,
    type: "utility"
  }, doc.makeRun("pdftotext", false));
}
{
  const crypto = require("crypto"), 
    { register } = require("../lib/helpers/kit"), 
    { getString, fmt } = require("../lib/lang/lang"), 
    { istISODate } = require("../lib/utils/utils"), 
    lang = getString("tools"), 
    nums = input => String(input).split(/[\s,;]+/).filter(Boolean).map(Number), 
    allFinite = items => items.length > 0 && items.every(item => Number.isFinite(item)), 
    fmtNum = (input, input2 = 2) => Number.isInteger(input) ? String(input) : Number(input.toFixed(input2)).toString(), 
    money = functiontoLocaleStringnativecode => functiontoLocaleStringnativecode.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }), 
    DIGITS = "0123456789abcdefghijklmnopqrstuvwxyz";
  function parseBase(text, input) {
    let sourceData = 0x0n;
    const sourceData2 = BigInt(input);
    if (!text)
      return null;
    for (const entry of text.toLowerCase()) {
      {
        const itemIndex = DIGITS.indexOf(entry);
        if ((itemIndex < 0) || (itemIndex >= input))
          return null;
        sourceData = (((sourceData * sourceData2)) + (BigInt(itemIndex)));
      }
    }
    return sourceData;
  }
  const ROMAN = [
    [1000, "M"],
    [900, "CM"],
    [500, "D"],
    [400, "CD"],
    [100, "C"],
    [90, "XC"],
    [50, "L"],
    [40, "XL"],
    [10, "X"],
    [9, "IX"],
    [5, "V"],
    [4, "IV"],
    [1, "I"]
  ], 
    toRoman = input => ROMAN.reduce((input2, [sourceData, sourceData2]) => {
    while ((input >= sourceData)) {
      input2 += sourceData2, input -= sourceData;
    }
    return input2;
  }, ""), 
    fromRoman = items => {
    const options = {
      I: 1,
      V: 5,
      X: 10,
      L: 50,
      C: 100,
      D: 500,
      M: 1000
    };
    let index = 0;
    for (let index2 = 0; (index2 < items.length); index2++) {
      {
        const selectedValue = options[items[index2]];
        index += (selectedValue < (options[items[(index2 + 1)]] || 0)) ? -selectedValue : selectedValue;
      }
    }
    return index;
  }, 
    ONES = [
    "zero",
    "one",
    "two",
    "three",
    "four",
    "five",
    "six",
    "seven",
    "eight",
    "nine",
    "ten",
    "eleven",
    "twelve",
    "thirteen",
    "fourteen",
    "fifteen",
    "sixteen",
    "seventeen",
    "eighteen",
    "nineteen"
  ], 
    TENS = [
    "",
    "",
    "twenty",
    "thirty",
    "forty",
    "fifty",
    "sixty",
    "seventy",
    "eighty",
    "ninety"
  ], 
    SCALES = [
    "",
    "thousand",
    "million",
    "billion",
    "trillion",
    "quadrillion"
  ];
  function below1000(input) {
    const plugins = [];
    (input >= 100) && (plugins.push("".concat(ONES[Math.floor((input / 100))], " hundred")), input %= 100);
    if ((input >= 20)) {
      plugins.push(TENS[Math.floor((input / 10))] + ((input % 10) ? "-".concat(ONES[(input % 10)]) : ""));
    }
    else {
      if ((input > 0))
        plugins.push(ONES[input]);
    }
    return plugins.join(" ");
  }
  function toWords(input) {
    if (input === 0)
      return "zero";
    const plugins = [];
    let index = 0;
    while ((input > 0)) {
      {
        const sourceData = (input % 1000);
        if (sourceData)
          plugins.unshift("".concat(below1000(sourceData)).concat(SCALES[index] ? (" " + SCALES[index]) : ""));
        input = Math.floor((input / 1000)), index++;
      }
    }
    return plugins.join(" ");
  }
  function parseDate(input) {
    const trimmedText = String(input).trim();
    let sourceData, 
      sourceData2, 
      sourceData3, 
      matches2 = trimmedText.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/);
    if (matches2)
      [, sourceData, sourceData2, sourceData3] = matches2;
    else {
      if (matches2 = trimmedText.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})$/))
        [, sourceData3, sourceData2, sourceData] = matches2;
      else
        return null;
    }
    [sourceData, sourceData2, sourceData3] = [Number(sourceData), Number(sourceData2), Number(sourceData3)];
    const date = new Date(Date.UTC(sourceData, (sourceData2 - 1), sourceData3));
    return (date.getUTCFullYear() === sourceData) && date.getUTCMonth() === (sourceData2 - 1) && (date.getUTCDate() === sourceData3) ? date : null;
  }
  const todayUTC = () => {
    const [sourceData, sourceData2, sourceData3] = istISODate()["split"]("-").map(Number);
    return new Date(Date.UTC(sourceData, (sourceData2 - 1), sourceData3));
  }, 
    DAY = 86400000, 
    TZ_ALIAS = {
    ist: "Asia/Kolkata",
    india: "Asia/Kolkata",
    kerala: "Asia/Kolkata",
    utc: "UTC",
    gmt: "UTC",
    dubai: "Asia/Dubai",
    uae: "Asia/Dubai",
    riyadh: "Asia/Riyadh",
    saudi: "Asia/Riyadh",
    doha: "Asia/Qatar",
    qatar: "Asia/Qatar",
    kuwait: "Asia/Kuwait",
    muscat: "Asia/Muscat",
    bahrain: "Asia/Bahrain",
    singapore: "Asia/Singapore",
    tokyo: "Asia/Tokyo",
    japan: "Asia/Tokyo",
    london: "Europe/London",
    uk: "Europe/London",
    paris: "Europe/Paris",
    berlin: "Europe/Berlin",
    moscow: "Europe/Moscow",
    newyork: "America/New_York",
    est: "America/New_York",
    chicago: "America/Chicago",
    cst: "America/Chicago",
    denver: "America/Denver",
    la: "America/Los_Angeles",
    pst: "America/Los_Angeles",
    sydney: "Australia/Sydney",
    toronto: "America/Toronto",
    hongkong: "Asia/Hong_Kong",
    kualalumpur: "Asia/Kuala_Lumpur",
    colombo: "Asia/Colombo"
  }, 
    UNITS = {
    length: {
      base: "m",
      u: {
        mm: 0.001,
        cm: 0.01,
        m: 1,
        km: 1000,
        in: 0.0254,
        ft: 0.3048,
        yd: 0.9144,
        mi: 1609.344,
        nmi: 1852
      }
    },
    mass: {
      base: "kg",
      u: {
        mg: 0.000001,
        g: 0.001,
        kg: 1,
        t: 1000,
        oz: 0.028349523125,
        lb: 0.45359237,
        st: 6.35029318
      }
    },
    volume: {
      base: "l",
      u: {
        ml: 0.001,
        l: 1,
        tsp: 0.00492892159375,
        tbsp: 0.01478676478125,
        floz: 0.0295735295625,
        cup: 0.2365882365,
        pt: 0.473176473,
        qt: 0.946352946,
        gal: 3.785411784
      }
    },
    speed: {
      base: "m/s",
      u: {
        "m/s": 1,
        "km/h": 0.277777777778,
        mph: 0.44704,
        kn: 0.514444444444
      }
    },
    data: {
      base: "B",
      u: {
        bit: 0.125,
        b: 0.125,
        B: 1,
        KB: 1024,
        MB: 1048576,
        GB: 1073741824,
        TB: 1099511627776
      }
    },
    time: {
      base: "s",
      u: {
        ms: 0.001,
        s: 1,
        min: 60,
        h: 3600,
        d: 86400,
        wk: 604800,
        yr: 31557600
      }
    },
    area: {
      base: "m2",
      u: {
        m2: 1,
        km2: 1000000,
        ft2: 0.09290304,
        yd2: 0.83612736,
        acre: 4046.8564224,
        ha: 10000,
        cent: 40.468564224
      }
    }
  }, 
    UNIT_ALIAS = {
    millimeter: "mm",
    millimeters: "mm",
    centimeter: "cm",
    centimeters: "cm",
    meter: "m",
    meters: "m",
    metre: "m",
    metres: "m",
    kilometer: "km",
    kilometers: "km",
    inch: "in",
    inches: "in",
    foot: "ft",
    feet: "ft",
    yard: "yd",
    yards: "yd",
    mile: "mi",
    miles: "mi",
    gram: "g",
    grams: "g",
    kilogram: "kg",
    kilograms: "kg",
    kgs: "kg",
    tonne: "t",
    ounce: "oz",
    ounces: "oz",
    pound: "lb",
    pounds: "lb",
    lbs: "lb",
    liter: "l",
    liters: "l",
    litre: "l",
    litres: "l",
    milliliter: "ml",
    gallon: "gal",
    gallons: "gal",
    cups: "cup",
    kmh: "km/h",
    kph: "km/h",
    kmph: "km/h",
    mps: "m/s",
    knot: "kn",
    knots: "kn",
    byte: "B",
    bytes: "B",
    kb: "KB",
    mb: "MB",
    gb: "GB",
    tb: "TB",
    bits: "bit",
    sec: "s",
    secs: "s",
    second: "s",
    seconds: "s",
    mins: "min",
    minute: "min",
    minutes: "min",
    hr: "h",
    hrs: "h",
    hour: "h",
    hours: "h",
    day: "d",
    days: "d",
    week: "wk",
    weeks: "wk",
    year: "yr",
    years: "yr",
    sqm: "m2",
    sqft: "ft2",
    sqkm: "km2",
    sqyd: "yd2",
    acres: "acre",
    hectare: "ha",
    hectares: "ha",
    cents: "cent"
  };
  function findUnit(input) {
    const trimmedText = String(input).trim(), 
      filteredItems3 = [trimmedText, UNIT_ALIAS[trimmedText.toLowerCase()], trimmedText.toLowerCase()].filter(Boolean);
    for (const unit of filteredItems3) {
      for (const [cat, sourceData] of Object.entries(UNITS)) {
        if (Object.prototype.hasOwnProperty.call(sourceData.u, unit))
          return {
            cat,
            unit,
            factor: sourceData.u[unit]
          };
      }
    }
    return null;
  }
  const toC = {
    c: input => input,
    f: input => (input - 32) * 5 / 9,
    k: input => input - 273.15
  }, 
    fromC = {
    c: input => input,
    f: input => input * 9 / 5 + 32,
    k: input => input + 273.15
  }, 
    ZODIAC = [
    [12, 22, 1, 19],
    [1, 20, 2, 18],
    [2, 19, 3, 20],
    [3, 21, 4, 19],
    [4, 20, 5, 20],
    [5, 21, 6, 20],
    [6, 21, 7, 22],
    [7, 23, 8, 22],
    [8, 23, 9, 22],
    [9, 23, 10, 22],
    [10, 23, 11, 21],
    [11, 22, 12, 21]
  ];
  function zodiacOf(input, input2) {
    for (let index = 0; (index < ZODIAC.length); index++) {
      {
        const [sourceData, sourceData2, sourceData3, sourceData4] = ZODIAC[index];
        if (input === sourceData && (input2 >= sourceData2) || (input === sourceData3) && (input2 <= sourceData4))
          return lang.ZODIAC_SIGNS[index];
      }
    }
    return null;
  }
  register("tools", [
    ["uuid", () => lang.UUID_DESC, "", () => crypto.randomUUID()],
    ["password", () => lang.PASSWORD_DESC, "[length]", ({ args }) => {
      const len = Math.min(Math.max(parseInt(args[0], 10) || 16, 6), 64), 
        plugins = ["abcdefghijklmnopqrstuvwxyz", "ABCDEFGHIJKLMNOPQRSTUVWXYZ", "0123456789", "!@#$%^&*-_=+?"], 
        filePath6 = plugins.join(""), 
        mappedItems2 = plugins.map(items => items[crypto.randomInt(items.length)]);
      while ((mappedItems2.length < len))
        mappedItems2.push(filePath6[crypto.randomInt(filePath6.length)]);
      for (let sourceData = (mappedItems2.length - 1); (sourceData > 0); sourceData--) {
        {
          const sourceData2 = crypto.randomInt((sourceData + 1));
          [mappedItems2[sourceData], mappedItems2[sourceData2]] = [mappedItems2[sourceData2], mappedItems2[sourceData]];
        }
      }
      return fmt(lang.PASSWORD_LENGTH_NEVER_REUSE_PASSWORDS, ({ v1: mappedItems2.join(""), len }));
    }],
    ["random", () => lang.RANDOM_DESC, "[min] [max]", ({ args }) => {
      let [sourceData, sourceData2] = (args.length >= 2) ? [parseInt(args[0], 10), parseInt(args[1], 10)] : [1, parseInt(args[0], 10) || 100];
      if (!Number.isInteger(sourceData) || !Number.isInteger(sourceData2))
        return lang.RANDOM_USE_WHOLE_NUMBERS_E;
      if (sourceData > sourceData2)
        [sourceData, sourceData2] = [sourceData2, sourceData];
      return "🎲 ".concat(crypto.randomInt(sourceData, (sourceData2 + 1)), "  _(").concat(sourceData, "–").concat(sourceData2, ")_");
    }],
    ["urlencode", () => lang.URLENCODE_DESC, "<text>", ({ input: sourceValue }) => encodeURIComponent(sourceValue)],
    ["urldecode", () => lang.URLDECODE_DESC, "<text>", ({ input }) => {
      try {
        return decodeURIComponent(input);
      }
      catch {
        return lang.URLDECODE_INVALID_PERCENT_ENCODING;
      }
    }],
    ["jsonfmt", () => lang.JSONFMT_DESC, "<json>", ({ input }) => {
      try {
        return (("```" + JSON.stringify(JSON.parse(input), null, 2)) + "```");
      }
      catch (caughtError18) {
        return fmt(lang.JSONFMT_INVALID_JSON, ({ message: caughtError18.message }));
      }
    }],
    ["jsonmin", () => lang.JSONMIN_DESC, "<json>", ({ input }) => {
      try {
        return JSON.stringify(JSON.parse(input));
      }
      catch (caughtError19) {
        return fmt(lang.JSONFMT_INVALID_JSON, ({ message: caughtError19.message }));
      }
    }],
    ["baseconv", () => lang.BASECONV_DESC, "<number> <from> <to>  e.g. ff 16 2", ({ args }) => {
      const [num, from, to] = [args[0], parseInt(args[1], 10), parseInt(args[2], 10)];
      if (!num || ![from, to].every(item => item >= 2 && item <= 36))
        return lang.BASECONV_USAGE_BASECONV_NUMBER_FROM;
      const functiontoStringnativecode = parseBase(num, from);
      return (functiontoStringnativecode === (null)) ? fmt(lang.BASECONV_IS_NOT_A_VALID, ({ num, from })) : fmt(lang.BASECONV_BASE_BASE, ({
        num,
        from,
        v3: functiontoStringnativecode.toString(to).toUpperCase(),
        to
      }));
    }],
    ["roman", () => lang.ROMAN_DESC, "<number or numeral>", ({ input }) => {
      const uppercaseText = input.trim().toUpperCase();
      if (/^\d+$/.test(uppercaseText)) {
        {
          const numericValue = Number(uppercaseText);
          return numericValue >= 1 && numericValue <= 3999 ? "".concat(numericValue, " = *").concat(toRoman(numericValue), "*") : lang.ROMAN_USE_A_NUMBER_FROM;
        }
      }
      if (/^[IVXLCDM]+$/.test(uppercaseText)) {
        const sourceData = fromRoman(uppercaseText);
        return ((toRoman(sourceData)) === uppercaseText) ? "".concat(uppercaseText, " = *").concat(sourceData, "*") : lang.ROMAN_NOT_A_VALID_ROMAN;
      }
      return lang.ROMAN_GIVE_A_NUMBER_OR;
    }],
    ["numword", () => lang.NUMWORD_DESC, "<number>", ({ input }) => {
      const trimmedText = input.replace(/,/g, "").trim();
      if (!/^-?\d+$/.test(trimmedText))
        return lang.NUMWORD_GIVE_A_WHOLE_NUMBER;
      const numericValue = Number(trimmedText);
      if (!Number.isSafeInteger(numericValue) || (Math.abs(numericValue) >= 1000000000000000))
        return lang.NUMWORD_NUMBER_TOO_LARGE_MAX;
      const words = (((numericValue < 0) ? "minus " : "") + toWords(Math.abs(numericValue)));
      return fmt(lang.NUMWORD_INDIAN_INTL, {
        words,
        v2: Math.abs(numericValue).toLocaleString("en-IN"),
        v3: Math.abs(numericValue).toLocaleString("en-US")
      });
    }],
    ["isprime", () => lang.ISPRIME_DESC, "<number>", ({ args }) => {
      const n = Number(args[0]);
      if (!Number.isSafeInteger(n) || (n < 2) || (n > 1000000000000))
        return lang.ISPRIME_GIVE_A_WHOLE_NUMBER;
      for (let d = 2; (((d * d)) <= n); d += (d === 2) ? 1 : 2)
        if ((((n % d)) === 0))
          return fmt(lang.ISPRIME_IS_NOT_PRIME_DIVISIBLE, ({ n, d }));
      return fmt(lang.ISPRIME_IS_PRIME, ({ n }));
    }],
    ["factors", () => lang.FACTORS_DESC, "<number>", ({ args }) => {
      let numericValue2 = Number(args[0]);
      if (!Number.isSafeInteger(numericValue2) || (numericValue2 < 2) || (numericValue2 > 1000000000000))
        return lang.ISPRIME_GIVE_A_WHOLE_NUMBER;
      const sourceData = numericValue2, 
        plugins = [];
      for (let index = 2; index * index <= numericValue2; index += (index === 2) ? 1 : 2) {
        let index2 = 0;
        while ((((numericValue2 % index)) === 0)) {
          numericValue2 /= index, index2++;
        }
        if (index2)
          plugins.push(index2 > 1 ? "".concat(index, "^").concat(index2) : "".concat(index));
      }
      if ((numericValue2 > 1))
        plugins.push("".concat(numericValue2));
      return "".concat(sourceData, " = ").concat(plugins.join(" × "));
    }],
    ["gcd", () => lang.GCD_DESC, "<n1> <n2> ...", ({ input }) => {
      const items = nums(input);
      if ((items.length < 2) || !items.every(Number.isSafeInteger))
        return lang.GCD_GIVE_AT_LEAST_TWO;
      const helper = (input2, input3) => input3 ? helper(input3, input2 % input3) : Math.abs(input2);
      return fmt(lang.GCD_GCD, ({ v1: items.reduce(helper) }));
    }],
    ["lcm", () => lang.LCM_DESC, "<n1> <n2> ...", ({ input }) => {
      const items = nums(input);
      if (items.length < 2 || !items.every(item => Number.isSafeInteger(item) && item !== 0))
        return lang.LCM_GIVE_AT_LEAST_TWO;
      const helper = (input2, input3) => input3 ? helper(input3, input2 % input3) : Math.abs(input2), 
        l = items.reduce((input2, input3) => Math.abs(input2 * input3) / helper(input2, input3));
      return Number.isSafeInteger(l) ? fmt(lang.LCM_LCM, ({ l })) : lang.LCM_RESULT_IS_TOO_LARGE;
    }],
    ["fib", () => lang.FIB_DESC, "<n>", ({ args }) => {
      const n2 = parseInt(args[0], 10);
      if (!Number.isInteger(n2) || (n2 < 0) || n2 > 1000)
        return lang.FIB_GIVE_N_BETWEEN_0;
      const plugins = [];
      let [sourceData, sourceData2] = [0x0n, 0x1n];
      for (let index = 0; (index < 12); index++) {
        (plugins.push(sourceData), [sourceData, sourceData2] = [sourceData2, (sourceData + sourceData2)]);
      }
      let [sourceData3, sourceData4] = [0x0n, 0x1n];
      for (let index2 = 0; (index2 < n2); index2++)
        [sourceData3, sourceData4] = [sourceData4, (sourceData3 + sourceData4)];
      return fmt(lang.FIB_F_FIRST_TERMS, ({
        n: n2,
        v2: sourceData3.toString(),
        v3: plugins.join(", ")
      }));
    }],
    ["factorial", () => lang.FACTORIAL_DESC, "<n>", ({ args }) => {
      const sourceData = parseInt(args[0], 10);
      if (!Number.isInteger(sourceData) || (sourceData < 0) || (sourceData > 200))
        return lang.FACTORIAL_GIVE_N_BETWEEN_0;
      let sourceData2 = 0x1n;
      for (let sourceData3 = 0x2n; sourceData3 <= BigInt(sourceData); sourceData3++)
        sourceData2 *= sourceData3;
      return "".concat(sourceData, "! = *").concat(sourceData2.toString(), "*");
    }],
    ["percent", () => lang.PERCENT_DESC, "<x> <y> | change <old> <new>", ({ args }) => {
      if (args[0] || "".toLowerCase() === "change") {
        const [sourceData, sourceData2] = [Number(args[1]), Number(args[2])];
        if (!Number.isFinite(sourceData) || !Number.isFinite(sourceData2) || sourceData === 0)
          return lang.PERCENT_USAGE_PERCENT_CHANGE_OLD;
        const sourceData3 = (((sourceData2 - sourceData) / Math.abs(sourceData)) * 100);
        return "".concat(sourceData, " → ").concat(sourceData2, ": *")["concat"]((sourceData3 >= 0) ? "+" : "")["concat"](fmtNum(sourceData3), "%* ").concat((sourceData3 >= 0) ? "📈" : "📉");
      }
      const [sourceData4, sourceData5] = [Number(args[0]), Number(args[1])];
      if (!Number.isFinite(sourceData4) || !Number.isFinite(sourceData5))
        return lang.PERCENT_USAGE_PERCENT_X_Y;
      return fmt(lang.PERCENT_OF_IS_OF, {
        v1: fmtNum(sourceData4),
        v2: fmtNum(sourceData5),
        v3: fmtNum(((((sourceData4 * sourceData5)) / 100)), 4),
        v4: (sourceData5 === 0) ? "∞" : fmtNum(((((sourceData4 / sourceData5)) * 100)), 4)
      });
    }],
    ["average", () => lang.AVERAGE_DESC, "<n1> <n2> ...", ({ input }) => {
      const items = nums(input);
      if (!allFinite(items))
        return lang.AVERAGE_GIVE_NUMBERS_SEPARATED_BY;
      const sortedItems2 = [...items].sort((input2, input3) => input2 - input3), 
        sourceData = items.reduce((input2, input3) => input2 + input3, 0), 
        sourceData2 = Math.floor((sortedItems2.length / 2)), 
        sourceData3 = (sortedItems2.length % 2) ? sortedItems2[sourceData2] : (((sortedItems2[(sourceData2 - 1)] + sortedItems2[sourceData2])) / 2);
      return (fmt(lang.AVERAGE_COUNT_SUM_MEAN_MEDIAN, ({
        length: items.length,
        v2: fmtNum(sourceData, 4),
        v3: fmtNum(((sourceData / items.length)), 4),
        v4: fmtNum(sourceData3, 4),
        v5: sortedItems2[0],
        v6: sortedItems2[sortedItems2.length - 1]
      })));
    }],
    ["emi", () => lang.EMI_DESC, "<principal> <rate%> <years>", ({ args }) => {
      const [sourceData, sourceData2, sourceData3] = args.map(Number);
      if (![sourceData, sourceData2, sourceData3].every(Number.isFinite) || sourceData <= 0 || (sourceData2 < 0) || (sourceData3 <= 0))
        return lang.EMI_USAGE_EMI_PRINCIPAL_RATE;
      const n3 = Math.round((sourceData3 * 12)), 
        sourceData4 = ((sourceData2 / 12) / 100), 
        sourceData5 = (sourceData4 === 0) ? (sourceData / n3) : sourceData * sourceData4 * (((1 + sourceData4)) ** n3) / (((1 + sourceData4) ** n3) - 1), 
        sourceData6 = (sourceData5 * n3);
      return (fmt(lang.EMI_MONTHLY_EMI_MONTHS_TOTAL, ({
        v1: money(sourceData5),
        n: n3,
        v3: money(sourceData6),
        v4: money(((sourceData6 - sourceData)))
      })));
    }],
    ["discount", () => lang.DISCOUNT_DESC, "<price> <discount%>", ({ args }) => {
      const [sourceData, sourceData2] = args.map(Number);
      if (![sourceData, sourceData2].every(Number.isFinite) || (sourceData < 0) || (sourceData2 < 0) || (sourceData2 > 100))
        return lang.DISCOUNT_USAGE_DISCOUNT_PRICE_DISCOUNT;
      return fmt(lang.DISCOUNT_YOU_SAVE_FINAL_PRICE, {
        v1: money((((sourceData * sourceData2) / 100))),
        v2: money(((sourceData - ((sourceData * sourceData2) / 100))))
      });
    }],
    ["tip", () => lang.TIP_DESC, "<bill> <tip%> [people]", ({ args }) => {
      const [sourceData, sourceData2] = [Number(args[0]), Number(args[1])], 
        people = Math.max(parseInt(args[2], 10) || 1, 1);
      if (![sourceData, sourceData2].every(Number.isFinite) || (sourceData < 0) || (sourceData2 < 0))
        return lang.TIP_USAGE_TIP_BILL_TIP;
      const sourceData3 = (((sourceData * sourceData2)) / 100);
      return (fmt(lang.TIP_TIP_TOTAL_PER_PERSON, ({
        v1: money(sourceData3),
        v2: money(((sourceData + sourceData3))),
        people,
        v4: money(((((sourceData + sourceData3)) / people)))
      })));
    }],
    ["bmi", () => lang.BMI_DESC, "<kg> <cm>", ({ args }) => {
      const [sourceData, sourceData2] = args.map(Number);
      if (![sourceData, sourceData2].every(Number.isFinite) || (sourceData < 2) || (sourceData > 500) || (sourceData2 < 50) || sourceData2 > 260)
        return lang.BMI_USAGE_BMI_WEIGHT_KG;
      const sourceData3 = sourceData / (sourceData2 / 100) ** 2, 
        cat2 = (sourceData3 < 18.5) ? lang.BMI_UNDERWEIGHT : (sourceData3 < 25) ? lang.BMI_NORMAL : (sourceData3 < 30) ? lang.BMI_OVERWEIGHT : lang.BMI_OBESE;
      return fmt(lang.BMI_BMI_CATEGORY_GENERAL_GUIDE, { v1: sourceData3.toFixed(1), cat: cat2 });
    }],
    ["age", () => lang.AGE_DESC, "<dd-mm-yyyy>", ({ input }) => {
      const sourceData = parseDate(input), 
        sourceData2 = todayUTC();
      if (!sourceData || (sourceData > sourceData2))
        return lang.AGE_GIVE_A_VALID_PAST;
      let y = (sourceData2.getUTCFullYear() - sourceData.getUTCFullYear()), 
        mo = (sourceData2.getUTCMonth() - sourceData.getUTCMonth()), 
        d2 = (sourceData2.getUTCDate() - sourceData.getUTCDate());
      if ((d2 < 0)) {
        mo--, d2 += new Date(Date.UTC(sourceData2.getUTCFullYear(), sourceData2.getUTCMonth(), 0)).getUTCDate();
      }
      if ((mo < 0)) {
        y--, mo += 12;
      }
      let date = new Date(Date.UTC(sourceData2.getUTCFullYear(), sourceData.getUTCMonth(), sourceData.getUTCDate()));
      if ((date < sourceData2))
        date = new Date(Date.UTC((sourceData2.getUTCFullYear() + 1), sourceData.getUTCMonth(), sourceData.getUTCDate()));
      return fmt(lang.AGE_YEARS_MONTHS_DAYS_TOTAL, ({
        y,
        mo,
        d: d2,
        v4: Math.floor((((sourceData2 - sourceData)) / DAY)),
        v5: lang.WEEKDAYS[sourceData.getUTCDay()],
        v6: Math.round(((date - sourceData2) / DAY))
      }));
    }],
    ["daysleft", () => lang.DAYSLEFT_DESC, "<dd-mm-yyyy>", ({ input }) => {
      const sourceData = parseDate(input);
      if (!sourceData)
        return lang.DAYSLEFT_GIVE_A_VALID_DATE;
      const diff2 = Math.round((((sourceData - (todayUTC()))) / DAY)), 
        day = lang.WEEKDAYS[sourceData.getUTCDay()];
      if (diff2 === 0)
        return fmt(lang.DAYSLEFT_THAT_IS_TODAY, ({ day }));
      return (diff2 > 0) ? fmt(lang.DAYSLEFT_DAYS_LEFT, ({ diff: diff2, day })) : fmt(lang.DAYSLEFT_IT_WAS_DAYS_AGO, { v1: -diff2, day });
    }],
    ["timein", () => lang.TIMEIN_DESC, "<city / timezone>  e.g. dubai, Asia/Tokyo", ({ input }) => {
      const sourceData = input.trim().toLowerCase().replace(/\s+/g, ""), 
        timeZone2 = TZ_ALIAS[sourceData] || input.trim().replace(/\s+/g, "_");
      try {
        {
          const sourceData2 = new Intl.DateTimeFormat("en-GB", {
            "timeZone": timeZone2,
            "weekday": "long",
            "day": "2-digit",
            "month": "short",
            "year": "numeric",
            "hour": "2-digit",
            "minute": "2-digit",
            "second": "2-digit",
            "hour12": true,
            "timeZoneName": "short"
          }).format(new Date());
          return "🕒 *".concat(timeZone2, "*\n").concat(sourceData2);
        }
      }
      catch {
        return (fmt(lang.TIMEIN_UNKNOWN_TIMEZONE_USE_NAMES, ({ v1: Object.keys(TZ_ALIAS).slice(0, 14).join(", ") })));
      }
    }],
    ["epoch", () => lang.EPOCH_DESC, "[number | dd-mm-yyyy]", ({ input }) => {
      if (!input) {
        {
          const n4 = Date.now();
          return fmt(lang.EPOCH_SECONDS_MILLIS, ({ v1: Math.floor((n4 / 1000)), n: n4 }));
        }
      }
      if (/^-?\d+$/.test(input)) {
        let numericValue = Number(input);
        if (Math.abs(numericValue) < 100000000000)
          numericValue *= 1000;
        const date = new Date(numericValue);
        return Number.isNaN(date.getTime()) ? lang.EPOCH_INVALID_TIMESTAMP : "".concat(date.toISOString(), "\n_").concat(date.toUTCString(), "_");
      }
      const sourceData = parseDate(input);
      return sourceData ? fmt(lang.EPOCH_00_00_UTC, { input, v2: (sourceData.getTime() / 1000) }) : lang.EPOCH_GIVE_A_UNIX_NUMBER;
    }],
    ["convert", () => lang.CONVERT_DESC, "<value> <from> <to>  e.g. 5 km mi", ({ args }) => {
      const numericValue = Number(args[0]), 
        [text, text2] = [args[1], args[2]];
      if (!Number.isFinite(numericValue) || !text || !text2)
        return lang.CONVERT_USAGE_CONVERT_VALUE_FROM;
      const [items, items2] = [text.toLowerCase(), text2.toLowerCase()];
      if (toC[items] && toC[items2] && (items.length === 1) && (items2.length === 1)) {
        {
          const sourceData = fromC[items2](toC[items](numericValue));
          return "".concat(fmtNum(numericValue, 4), " °")["concat"](items.toUpperCase(), " = *")["concat"](fmtNum(sourceData, 4), " °").concat(items2.toUpperCase(), "*");
        }
      }
      const [sourceData2, sourceData3] = [findUnit(text), findUnit(text2)];
      if (!sourceData2 || !sourceData3)
        return fmt(lang.CONVERT_UNKNOWN_UNIT, ({ v1: !sourceData2 ? text : text2 }));
      if ((sourceData2.cat !== sourceData3.cat))
        return fmt(lang.CONVERT_CANNOT_CONVERT_TO, {
          cat: sourceData2.cat,
          unit: sourceData2.unit,
          cat2: sourceData3.cat,
          unit2: sourceData3.unit
        });
      const sourceData4 = ((numericValue * sourceData2.factor) / sourceData3.factor);
      return "".concat(fmtNum(numericValue, 6), " ").concat(sourceData2.unit, " = *")["concat"](Number(sourceData4.toPrecision(10)), " ").concat(sourceData3.unit, "*");
    }],
    ["color", () => lang.COLOR_DESC, "<#hex | r g b>", ({ input }) => {
      let r, 
        g, 
        b;
      const items = input.trim().replace(/^#/, "");
      if (/^([0-9a-f]{3}|[0-9a-f]{6})$/i.test(items)) {
        const sourceData = items.length === 3 ? [...items].map(item => item + item).join("") : items;
        [r, g, b] = [0, 2, 4].map(item => parseInt(sourceData.slice(item, item + 2), 16));
      }
      else {
        const items2 = nums(input.replace(/rgb|\(|\)/gi, " "));
        if ((items2.length !== 3) || !items2.every(item => Number.isInteger(item) && item >= 0 && item <= 255))
          return lang.COLOR_GIVE_A_HEX_LIKE;
        [r, g, b] = items2;
      }
      const [sourceData2, sourceData3, sourceData4] = [r, g, b].map(item => item / 255), 
        sourceData5 = Math.max(sourceData2, sourceData3, sourceData4), 
        sourceData6 = Math.min(sourceData2, sourceData3, sourceData4), 
        sourceData7 = ((sourceData5 + sourceData6) / 2), 
        sourceData8 = (sourceData5 - sourceData6), 
        sourceData9 = (sourceData8 === 0) ? 0 : (sourceData8 / ((1 - Math.abs((2 * sourceData7) - 1))));
      let h = 0;
      if (sourceData8)
        h = sourceData5 === sourceData2 ? (((((sourceData3 - sourceData4)) / sourceData8)) % 6) : sourceData5 === sourceData3 ? (((sourceData4 - sourceData2) / sourceData8) + 2) : ((((sourceData2 - sourceData3) / sourceData8)) + 4);
      h = Math.round(((h * 60) + 360) % 360);
      const hexOut = ("#" + ([r, g, b].map(item => item.toString(16).padStart(2, "0"))["join"]("").toUpperCase()));
      return fmt(lang.COLOR_HEX_RGB_RGB_HSL, {
        hexOut,
        r,
        g,
        b,
        h,
        v6: Math.round((sourceData9 * 100)),
        v7: Math.round(sourceData7 * 100)
      });
    }],
    ["zodiac", () => lang.ZODIAC_DESC, "<dd-mm[-yyyy]>", ({ input }) => {
      const matches3 = input.trim().match(/^(\d{1,2})[-/.](\d{1,2})(?:[-/.]\d{4})?$/);
      if (!matches3)
        return lang.ZODIAC_GIVE_A_DATE_LIKE;
      const [sourceData, sourceData2] = [Number(matches3[1]), Number(matches3[2])], 
        date = new Date(Date.UTC(2000, (sourceData2 - 1), sourceData));
      if (date.getUTCMonth() !== sourceData2 - 1 || (date.getUTCDate() !== sourceData))
        return lang.ZODIAC_THAT_DATE_DOES_NOT;
      return "✨ ".concat(sourceData, "-").concat(sourceData2, ": *").concat(zodiacOf(sourceData2, sourceData), "*");
    }],
    ["leapyear", () => lang.LEAPYEAR_DESC, "<year>", ({ args }) => {
      const y2 = parseInt(args[0], 10);
      if (!Number.isInteger(y2) || (y2 < 1))
        return lang.LEAPYEAR_GIVE_A_VALID_YEAR;
      return (((y2 % 4)) === 0) && (((y2 % 100)) !== 0) || (((y2 % 400)) === 0) ? fmt(lang.LEAPYEAR_IS_A_LEAP_YEAR, ({ y: y2 })) : fmt(lang.LEAPYEAR_IS_NOT_A_LEAP, ({ y: y2 }));
    }]
  ]);
}
{
  const axios = require("axios"), 
    { register } = require("../lib/helpers/kit"), 
    { getString, fmt } = require("../lib/lang/lang"), 
    lang = getString("web"), 
    http = axios.create({
    timeout: 15000,
    headers: { "User-Agent": "Cosmo-Bot/1.0" },
    validateStatus: () => true
  }), 
    clip = (text, maxLength) => String(text).length > maxLength ? "".concat(String(text).slice(0, maxLength - 1).trim(), "…") : String(text), 
    NOT_FOUND = Symbol("not-found");
  async function getJson(input, input2) {
    const graphqlResponse = await http.get(input, { params: input2 });
    if ((graphqlResponse.status === 404))
      return NOT_FOUND;
    if ((graphqlResponse.status >= 400))
      throw new Error("HTTP ".concat(graphqlResponse.status));
    return graphqlResponse.data;
  }
  const guard = input => async (input2) => {
    try {
      return await input(input2);
    }
    catch (caughtError20) {
      return (fmt(lang.GUARD_THE_SERVICE_IS_NOT, ({ v1: clip(caughtError20.message, 60) })));
    }
  }, 
    COINS = {
    btc: "bitcoin",
    eth: "ethereum",
    usdt: "tether",
    bnb: "binancecoin",
    sol: "solana",
    xrp: "ripple",
    doge: "dogecoin",
    ada: "cardano",
    trx: "tron",
    ton: "the-open-network",
    matic: "matic-network",
    ltc: "litecoin",
    dot: "polkadot",
    shib: "shiba-inu"
  };
  register("web", [
    ["wiki", () => lang.WIKI_DESC, "<topic>", guard(async ({ input }) => {
      const result = await getJson("https://en.wikipedia.org/w/api.php", {
        action: "opensearch",
        search: input,
        limit: 1,
        format: "json",
        redirects: "resolve"
      }), 
        title = Array.isArray(result) && result[1] && result[1][0];
      if (!title)
        return (fmt(lang.WIKI_NO_WIKIPEDIA_ARTICLE_FOUND, ({ input })));
      const result2 = await getJson("https://en.wikipedia.org/api/rest_v1/page/summary/".concat(encodeURIComponent(title.replace(/ /g, "_"))));
      if ((result2 === NOT_FOUND) || !result2.extract)
        return fmt(lang.WIKI_NO_SUMMARY_AVAILABLE_FOR, ({ title }));
      return "📖 *".concat(result2.title, "*\n").concat(clip(result2.extract, 1000), "\n\n🔗 ")["concat"](result2.content_urls?.mobile?.["page"] || result2.content_urls?.desktop?.["page"] || "").trim();
    })],
    ["define", () => lang.DEFINE_DESC, "<word>", guard(async ({ args }) => {
      const word = args[0], 
        result = await (getJson(("https://api.dictionaryapi.dev/api/v2/entries/en/".concat(encodeURIComponent(word)))));
      if ((result === NOT_FOUND) || !Array.isArray(result) || !result[0])
        return fmt(lang.DEFINE_NO_DEFINITION_FOUND_FOR, { word });
      const selectedValue = result[0], 
        sourceData = selectedValue.phonetic || selectedValue.phonetics?.find(input => input.text)?.text || "", 
        mappedItems3 = (selectedValue.meanings || []).slice(0, 3).map(item => {
        const service = item.definitions?.[0];
        return "*".concat(item.partOfSpeech, "* — ").concat(clip((service?.definition || ""), 200)).concat(service?.example ? "\n_“".concat(clip(service.example, 120), "”_") : "");
      });
      return "📚 *".concat(selectedValue.word, "* ").concat(sourceData, "\n\n").concat(mappedItems3.join("\n\n"));
    })],
    ["country", () => lang.COUNTRY_DESC, "<country name>", guard(async ({ input }) => {
      const result = await (getJson(("https://restcountries.com/v3.1/name/".concat(encodeURIComponent(input))), ({ fields: "name,capital,region,subregion,population,area,languages,currencies,flag,cca2,timezones,idd" })));
      if ((result === NOT_FOUND) || !Array.isArray(result) || !result.length)
        return fmt(lang.COUNTRY_COUNTRY_NOT_FOUND, { input });
      const selectedValue = result[0], 
        filePath7 = Object.values(selectedValue.currencies || {}).map(pluginCommand3 => "".concat(pluginCommand3.name, " (").concat(pluginCommand3.symbol || "", ")")).join(", "), 
        dial = selectedValue.idd?.root ? "".concat(selectedValue.idd.root).concat((selectedValue.idd.suffixes || [])[0] || "") : "—";
      return (fmt(lang.COUNTRY_OFFICIAL_CAPITAL_REGION_POPULA, ({
        v1: selectedValue.flag || "🌍",
        common: selectedValue.name.common,
        cca2: selectedValue.cca2,
        official: selectedValue.name.official,
        v5: selectedValue.capital || ["—"].join(", "),
        region: selectedValue.region,
        v7: selectedValue.subregion ? " / ".concat(selectedValue.subregion) : "",
        v8: (Number(selectedValue.population)).toLocaleString("en-US"),
        v9: (Number(selectedValue.area)).toLocaleString("en-US"),
        v10: Object.values(selectedValue.languages || {}).join(", ") || "—",
        v11: (filePath7 || "—"),
        dial,
        v13: (selectedValue.timezones || []).slice(0, 3).join(", ")
      })));
    })],
    ["currency", () => lang.CURRENCY_DESC, "<amount> <from> <to>  e.g. 100 usd inr", guard(async ({ args }) => {
      const functiontoLocaleStringnativecode2 = Number(args[0]), 
        [from2, to2] = [args[1] || "".toUpperCase(), args[2] || "".toUpperCase()];
      if (!Number.isFinite(functiontoLocaleStringnativecode2) || !/^[A-Z]{3}$/.test(from2) || !/^[A-Z]{3}$/.test(to2))
        return lang.CURRENCY_USAGE_CURRENCY_AMOUNT_FROM;
      const result = await getJson("https://api.frankfurter.app/latest", ({
        amount: functiontoLocaleStringnativecode2,
        from: from2,
        to: to2
      }));
      if (result === NOT_FOUND || !result?.rates || (result.rates[to2] === undefined))
        return lang.CURRENCY_UNSUPPORTED_CURRENCY_PAIR;
      return fmt(lang.CURRENCY_RATE_DATE, ({
        v1: functiontoLocaleStringnativecode2.toLocaleString("en-US"),
        from: from2,
        v3: Number(result.rates[to2]).toLocaleString("en-US", { maximumFractionDigits: 4 }),
        to: to2,
        date: result.date
      }));
    })],
    ["crypto", () => lang.CRYPTO_DESC, "<btc | eth | coin id>", guard(async ({ args }) => {
      const normalizedText = args[0].toLowerCase(), 
        id = COINS[normalizedText] || normalizedText, 
        result = await getJson("https://api.coingecko.com/api/v3/simple/price", ({
        ids: id,
        vs_currencies: "usd,inr",
        include_24hr_change: "true"
      })), 
        sourceData = result && (result !== NOT_FOUND) ? result[id] : null;
      if (!sourceData)
        return fmt(lang.CRYPTO_COIN_NOT_FOUND_TRY, ({ v1: args[0] }));
      const sourceData2 = sourceData.usd_24h_change;
      return (fmt(lang.CRYPTO_USD_INR, ({
        id,
        v2: Number(sourceData.usd).toLocaleString("en-US"),
        v3: (Number(sourceData.inr)).toLocaleString("en-IN"),
        v4: ((typeof sourceData2) === "number") ? "\n*24h:* ".concat((sourceData2 >= 0) ? "📈 +" : "📉 ").concat(sourceData2.toFixed(2), "%") : ""
      })));
    })],
    ["ipinfo", () => lang.IPINFO_DESC, "<ip address>", guard(async ({ args }) => {
      const selectedValue = args[0];
      if (!/^[0-9a-fA-F:.]{3,45}$/.test(selectedValue))
        return lang.IPINFO_THAT_DOES_NOT_LOOK;
      const result = await (getJson(("https://ipwho.is/".concat(encodeURIComponent(selectedValue)))));
      if ((result === NOT_FOUND) || !result || result.success === false)
        return "❌ ".concat(result?.message || lang.IPINFO_LOOKUP_FAILED);
      return fmt(lang.IPINFO_LOCATION_ISP_ORG_TIMEZONE, {
        ip: result.ip,
        v2: [result.city, result.region, result.country].filter(Boolean).join(", "),
        v3: result.connection?.isp || "—",
        v4: result.connection?.org || "—",
        v5: result.timezone?.id || "—"
      });
    })],
    ["pincode", () => lang.PINCODE_DESC, "<6-digit pincode>", guard(async ({ args }) => {
      if (!/^\d{6}$/.test(args[0]))
        return lang.PINCODE_GIVE_A_6_DIGIT;
      const result = await getJson("https://api.postalpincode.in/pincode/".concat(args[0])), 
        sourceData = Array.isArray(result) ? result[0] : null;
      if (!sourceData || sourceData.Status !== "Success" || !sourceData.PostOffice?.length)
        return fmt(lang.PINCODE_NO_POST_OFFICE_FOUND, ({ v1: args[0] }));
      const selectedValue = sourceData.PostOffice[0];
      return "📮 *".concat(args[0], "* — ").concat(selectedValue.District, ", ")["concat"](selectedValue.State, "\n").concat(sourceData.PostOffice.slice(0, 12)["map"](input => "• ".concat(input.Name, " (").concat(input.BranchType, ")")).join("\n"));
    })],
    ["ifsc", () => lang.IFSC_DESC, "<IFSC code>", guard(async ({ args }) => {
      const code = args[0].toUpperCase();
      if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(code))
        return lang.IFSC_INVALID_IFSC_FORMAT_E;
      const result = await getJson("https://ifsc.razorpay.com/".concat(code));
      if ((result === NOT_FOUND) || ((typeof result) !== "object"))
        return fmt(lang.IFSC_IFSC_NOT_FOUND, ({ code }));
      return fmt(lang.IFSC_BRANCH_IFSC_MICR_ADDRESS, ({
        BANK: result.BANK,
        BRANCH: result.BRANCH,
        IFSC: result.IFSC,
        v4: result.MICR || "—",
        ADDRESS: result.ADDRESS,
        CITY: result.CITY,
        STATE: result.STATE,
        v8: result.UPI ? lang.IFSC_YES : lang.IFSC_NO,
        v9: result.NEFT ? lang.IFSC_YES : lang.IFSC_NO,
        v10: result.RTGS ? lang.IFSC_YES : lang.IFSC_NO
      }));
    })],
    ["github", () => lang.GITHUB_DESC, "<username>", guard(async ({ args }) => {
      const result = await (getJson(("https://api.github.com/users/".concat(encodeURIComponent(args[0])))));
      if ((result === NOT_FOUND) || !result?.login)
        return fmt(lang.GITHUB_GITHUB_USER_NOT_FOUND, ({ v1: args[0] }));
      return (fmt(lang.GITHUB_REPOS_FOLLOWERS_FOLLOWING_LOCA, ({
        v1: result.name || result.login,
        login: result.login,
        v3: result.bio ? "".concat(clip(result.bio, 160), "\n") : "",
        public_repos: result.public_repos,
        followers: result.followers,
        following: result.following,
        v7: result.location || "—",
        v8: (String(result.created_at)).slice(0, 10),
        html_url: result.html_url
      })));
    })],
    ["npm", () => lang.NPM_DESC, "<package>", guard(async ({ args }) => {
      const name = args[0];
      if (!/^(@[a-z0-9-~][a-z0-9-._~]*\/)?[a-z0-9-~][a-z0-9-._~]*$/i.test(name))
        return lang.NPM_INVALID_PACKAGE_NAME;
      const result = await getJson("https://registry.npmjs.org/".concat(name.replace("/", "%2F"), "/latest"));
      if ((result === NOT_FOUND) || !result?.name)
        return (fmt(lang.NPM_PACKAGE_NOT_FOUND, ({ name })));
      return (fmt(lang.NPM_V_LICENSE_INSTALL_NPM, ({
        name: result.name,
        version: result.version,
        v3: clip((result.description || ""), 200),
        v4: ((typeof result.license) === "string") ? result.license : "—"
      })));
    })],
    ["prayer", () => lang.PRAYER_DESC, "<city> [country]", guard(async ({ args }) => {
      const city = args[0], 
        country = args.slice(1).join(" ") || "India", 
        graphqlResponse = await getJson("https://api.aladhan.com/v1/timingsByCity", ({ city, country })), 
        sourceData = graphqlResponse && graphqlResponse !== NOT_FOUND ? graphqlResponse.data?.timings : null;
      if (!sourceData)
        return fmt(lang.PRAYER_COULD_NOT_FIND_PRAYER, ({ city, country }));
      const helper = (input, input2) => "*".concat(input, ":* ").concat(sourceData[input2]);
      return (fmt(lang.PRAYER_PRAYER_TIMES_AH, ({
        city,
        country,
        v3: graphqlResponse.data.date?.readable || "",
        v4: graphqlResponse.data.date?.["hijri"]?.day || "",
        v5: graphqlResponse.data.date?.["hijri"]?.["month"]?.en || "",
        v6: graphqlResponse.data.date?.["hijri"]?.year || "",
        v7: [
          (helper(lang.PRAYER_FAJR, "Fajr")),
          helper(lang.PRAYER_SUNRISE, "Sunrise"),
          (helper(lang.PRAYER_DHUHR, "Dhuhr")),
          (helper(lang.PRAYER_ASR, "Asr")),
          helper(lang.PRAYER_MAGHRIB, "Maghrib"),
          (helper(lang.PRAYER_ISHA, "Isha"))
        ].join("\n")
      })));
    })],
    ["quran", () => lang.QURAN_DESC, "<surah:ayah>  e.g. 2:255", guard(async ({ args }) => {
      const sourceData = args[0] || "".match(/^(\d{1,3})[:.](\d{1,3})$/);
      if (!sourceData)
        return lang.QURAN_USAGE_QURAN_SURAH_AYAH;
      const graphqlResponse = await (getJson("https://api.alquran.cloud/v1/ayah/".concat(sourceData[1], ":").concat(sourceData[2], "/editions/quran-uthmani,en.asad")));
      if ((graphqlResponse === NOT_FOUND) || (graphqlResponse?.code !== 200) || !Array.isArray(graphqlResponse.data))
        return lang.QURAN_VERSE_NOT_FOUND_CHECK;
      const [sourceData2, sourceData3] = graphqlResponse.data;
      return "📖 *".concat(sourceData2.surah.englishName, "* (")["concat"](sourceData[1], ":")["concat"](sourceData[2], ")\n\n")["concat"](sourceData2.text, "\n\n_").concat(sourceData3?.text || "", "_");
    })],
    ["urban", () => LX.URBAN_DICTIONARY_MEANING_OF_A, "<word>", guard(async ({ input }) => {
      const result = await getJson("https://api.urbandictionary.com/v0/define", { term: input }), 
        service = (result !== NOT_FOUND) && result?.list?.[0];
      if (!service)
        return __fmt(LX.NO_URBAN_DICTIONARY_ENTRY_FOR, ({ v1: clip(input, 40) }));
      const helper = input2 => String(input2 || "").replace(/[\[\]\r]/g, "");
      return "📖 *".concat(service.word, "*\n\n").concat((clip(((helper(service.definition))), 700)))["concat"](service.example ? "\n\n💬 _".concat((clip(helper(service.example), 300)), "_") : "", "\n\n👍 ")["concat"](service.thumbs_up, "   👎 ").concat(service.thumbs_down);
    })],
    ["anime", () => LX.ANIME_INFO_SCORE_EPISODES_STATUS, "<anime name>", guard(async ({ input }) => {
      const graphqlResponse = await getJson("https://api.jikan.moe/v4/anime", {
        q: input,
        limit: 1,
        sfw: true
      }), 
        response = graphqlResponse !== NOT_FOUND && graphqlResponse?.data?.[0];
      if (!response)
        return (__fmt(LX.NO_ANIME_FOUND_FOR, ({ v1: clip(input, 40) })));
      const eng = response.title_english && response.title_english !== response.title ? " (".concat(response.title_english, ")") : "", 
        caption2 = __fmt(LX.ANIME_CARD, {
        title: response.title,
        eng,
        score: response.score ?? "—",
        type: response.type || "—",
        episodes: response.episodes ?? "?",
        status: response.status || "—",
        genres: (response.genres || []).map(pluginCommand4 => pluginCommand4.name).join(", ") || "—",
        synopsis: clip((response.synopsis || LX.NO_SYNOPSIS), 600),
        url: response.url
      }), 
        url = response.images?.jpg?.large_image_url || response.images?.jpg?.image_url;
      return url ? { image: { url }, caption: caption2 } : caption2;
    })],
    ["book", () => LX.BOOK_INFO_FROM_OPEN_LIBRARY, "<title or author>", guard(async ({ input }) => {
      const result = await getJson("https://openlibrary.org/search.json", ({
        q: input,
        limit: 1,
        fields: "title,author_name,first_publish_year,number_of_pages_median,subject,cover_i,key,ratings_average"
      })), 
        key = result !== NOT_FOUND && result?.docs?.[0];
      if (!key)
        return (__fmt(LX.NO_BOOK_FOUND_FOR, ({ v1: clip(input, 40) })));
      const caption3 = __fmt(LX.BOOK_CARD, {
        title: key.title,
        author: (key.author_name || ["—"]).slice(0, 3).join(", "),
        year: key.first_publish_year || "—",
        pages: key.number_of_pages_median || "—",
        rating: key.ratings_average ? key.ratings_average.toFixed(1) : "—",
        subjects: (key.subject || []).slice(0, 5).join(", ") || "—",
        key: key.key
      });
      return key.cover_i ? {
        image: { url: "https://covers.openlibrary.org/b/id/".concat(key.cover_i, "-L.jpg") },
        caption: caption3
      } : caption3;
    })],
    ["tvshow", () => LX.TV_SERIES_INFO_RATING_GENRES, "<show name>", guard(async ({ input }) => {
      const result = await getJson("https://api.tvmaze.com/search/shows", { q: input }), 
        response = Array.isArray(result) && result[0]?.show;
      if (!response)
        return (__fmt(LX.NO_TV_SHOW_FOUND_FOR, ({ v1: clip(input, 40) })));
      const trimmedText = String(response.summary || "").replace(/<[^>]+>/g, "").trim(), 
        caption4 = (__fmt(LX.TVSHOW_CARD, ({
        name: response.name,
        rating: response.rating?.average ?? "—",
        genres: response.genres || [].join(", ") || "—",
        premiered: response.premiered || "—",
        status: response.status || "—",
        language: response.language || "—",
        plot: clip((trimmedText || LX.NO_SUMMARY), 600),
        url: response.url
      }))), 
        url = response.image?.original || response.image?.medium;
      return url ? { image: { url }, caption: caption4 } : caption4;
    })],
    ["recipe", () => LX.RECIPE_WITH_INGREDIENTS_AND_METHOD, "<dish name>", guard(async ({ input }) => {
      const result = await getJson("https://www.themealdb.com/api/json/v1/1/search.php", { s: input }), 
        sourceData = (result !== NOT_FOUND) && result?.meals?.[0];
      if (!sourceData)
        return __fmt(LX.NO_RECIPE_FOUND_FOR, ({ v1: clip(input, 40) }));
      const plugins = [];
      for (let index = 1; (index <= 20); index++) {
        const selectedValue = sourceData["strIngredient".concat(index)];
        if (selectedValue && selectedValue.trim())
          plugins.push("• ".concat((sourceData["strMeasure".concat(index)] || "").trim(), " ")["concat"](selectedValue.trim()).replace("•  ", "• "));
      }
      const caption5 = (((__fmt(LX.RECIPE_CARD, ({
        name: sourceData.strMeal,
        meta: [sourceData.strCategory, sourceData.strArea].filter(Boolean).join(" · "),
        items: plugins.join("\n"),
        method: clip((sourceData.strInstructions || ""), 900)
      })))) + "".concat(sourceData.strYoutube ? "\n\n▶️ ".concat(sourceData.strYoutube) : ""));
      return sourceData.strMealThumb ? { image: { url: sourceData.strMealThumb }, caption: caption5 } : caption5;
    })],
    ["cat", () => lang.CAT_DESC, "", guard(async () => {
      const result = await getJson("https://api.thecatapi.com/v1/images/search"), 
        url = Array.isArray(result) && result[0]?.url;
      return url ? { image: { url }, caption: lang.CAT_COSMO } : lang.CAT_NO_CAT_FOUND_RIGHT;
    })],
    ["dog", () => lang.DOG_DESC, "", guard(async () => {
      const result = await getJson("https://dog.ceo/api/breeds/image/random");
      return result?.status === "success" && result.message ? { image: { url: result.message }, caption: lang.DOG_WOOF } : lang.DOG_NO_DOG_FOUND_RIGHT;
    })]
  ]);
}
{
  const { Cosmo, mode } = require("../lib"), 
    { getString, fmt } = require("../lib/lang/lang"), 
    lang = getString("fancy"), 
    UP = "ABCDEFGHIJKLMNOPQRSTUVWXYZ", 
    LO = "abcdefghijklmnopqrstuvwxyz", 
    DG = "0123456789", 
    cp = input => String.fromCodePoint(input);
  function block({ up, lo, dg, ex = {} }) {
    const sourceData = function() {
      let sourceData2 = true;
      return function(input, input2) {
        const sourceData3 = sourceData2 ? function() {
          {
            if (input2) {
              {
                const sourceData4 = input2.apply(input, arguments);
                return input2 = null, sourceData4;
              }
            }
          }
        } : function() { };
        return sourceData2 = false, sourceData3;
      };
    }(), 
      functiontoStringnativecode2 = (sourceData((this), (function() {
      if (((functiontoStringnativecode2.bind().toString().indexOf("\n")) !== (-1)))
        return;
      return functiontoStringnativecode2.toString().search("(((.+)+)+)+$")["toString"]()["constructor"](functiontoStringnativecode2).search("(((.+)+)+)+$");
    })));
    functiontoStringnativecode2();
    const options = {};
    if (up)
      [...UP].forEach((item, item2) => options[item] = cp(up + item2));
    if (lo)
      [...LO].forEach((item, item2) => options[item] = cp(lo + item2));
    if (dg)
      [...DG].forEach((item, item2) => options[item] = cp(dg + item2));
    return Object.assign(options, ex);
  }
  const pairs = (input, input2) => Object.fromEntries([...input].map((item, item2) => [item, [...input2][item2]])), 
    convert = (inputPath, outputName) => [...outputName].map(item => inputPath[item] || item).join(""), 
    combine = input => input2 => [...input2].map(item => item === " " ? item : item + input).join(""), 
    letters = (input, { cased = false, upper } = {}) => {
    const sourceData = pairs(LO, input);
    if (cased)
      return { ...sourceData, ...upper || {} };
    return { ...sourceData, ...pairs(UP, input) };
  }, 
    M = {
    Bold: block({
      up: 119808,
      lo: 119834,
      dg: 120782
    }),
    Italic: block({
      up: 119860,
      lo: 119886,
      ex: { h: "ℎ" }
    }),
    BoldItalic: block({ up: 119912, lo: 119938 }),
    Script: block({
      up: 119964,
      lo: 119990,
      ex: {
        B: "ℬ",
        E: "ℰ",
        F: "ℱ",
        H: "ℋ",
        I: "ℐ",
        L: "ℒ",
        M: "ℳ",
        R: "ℛ",
        e: "ℯ",
        g: "ℊ",
        o: "ℴ"
      }
    }),
    BoldScript: block({ up: 120016, lo: 120042 }),
    Fraktur: block({
      up: 120068,
      lo: 120094,
      ex: {
        C: "ℭ",
        H: "ℌ",
        I: "ℑ",
        R: "ℜ",
        Z: "ℨ"
      }
    }),
    BoldFraktur: block({ up: 120172, lo: 120198 }),
    DoubleStruck: block({
      up: 120120,
      lo: 120146,
      dg: 120792,
      ex: {
        C: "ℂ",
        H: "ℍ",
        N: "ℕ",
        P: "ℙ",
        Q: "ℚ",
        R: "ℝ",
        Z: "ℤ"
      }
    }),
    Sans: block({
      up: 120224,
      lo: 120250,
      dg: 120802
    }),
    SansBold: block({
      up: 120276,
      lo: 120302,
      dg: 120812
    }),
    SansItalic: block({ up: 120328, lo: 120354 }),
    SansBoldItalic: block({ up: 120380, lo: 120406 }),
    Mono: block({
      up: 120432,
      lo: 120458,
      dg: 120822
    }),
    Circled: block({
      up: 9398,
      lo: 9424,
      ex: {
        0: "⓪",
        ...Object.fromEntries([..."123456789"].map((item, item2) => [item, cp(9312 + item2)]))
      }
    }),
    Fullwidth: block({
      up: 65313,
      lo: 65345,
      dg: 65296
    }),
    BlackCircled: block({ up: 127312, lo: 127312 }),
    Squared: block({ up: 127280, lo: 127280 }),
    BlackSquared: block({ up: 127344, lo: 127344 }),
    Parenthesized: block({ up: 127248, lo: 9372 }),
    SmallCaps: ((() => {
      const text = "ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ";
      return { ...pairs(LO, text), ...pairs(UP, text) };
    })()),
    Superscript: {
      ...pairs(UP, "ᴬᴮᶜᴰᴱᶠᴳᴴᴵᴶᴷᴸᴹᴺᴼᴾꟴᴿˢᵀᵁⱽᵂˣʸᶻ"),
      ...pairs(LO, "ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖᑫʳˢᵗᵘᵛʷˣʸᶻ"),
      ...pairs(DG, "⁰¹²³⁴⁵⁶⁷⁸⁹")
    },
    Subscript: {
      ...pairs(LO, "ₐbcdₑfgₕᵢⱼₖₗₘₙₒₚqᵣₛₜᵤᵥwₓyz"),
      ...pairs(UP, "ₐbcdₑfgₕᵢⱼₖₗₘₙₒₚqᵣₛₜᵤᵥwₓyz"),
      ...pairs(DG, "₀₁₂₃₄₅₆₇₈₉")
    },
    Mini: letters("ǟɮƈɖɛʄɢɧɨʝӄʟʍռօքզཞʂɬʉʋաҳʏʐ"),
    Kata: letters("ﾑ乃ᄃり乇ｷムんﾉﾌズﾚﾶ刀のｱゐ尺丂ｲひ√Wﾒﾘ乙"),
    Kanji: letters("卂乃匚刀乇下厶卄工丁长乚从ん口尸㔿尺丂ㄒ凵リ山乂丫乙"),
    Cherokee: letters("ꭺᏰᏟᎠᏋᎦᏀᏂᎥᎫᏦᏝᎷᏁᎧᎮᏩᏒᏕᏖᏬᏉᏇጀᎩᏃ"),
    Canadian: letters("ᗩᗷᑕᗪEᖴGᕼIᒍKᒪᗰᑎOᑭᑫᖇᔕTᑌᐯᗯ᙭Yᘔ"),
    Tiny: letters("ǟɮƈɖɛʄɢɦɨʝӄʟʍռօքզʀֆȶʊʋաӼʏʐ"),
    Cased: letters("αႦƈԃҽϝɠԋιʝƙʅɱɳσρϙɾʂƚυʋɯxყȥ", { cased: true }),
    Coin: letters("₳฿₵ĐɆ₣₲ⱧłJ₭Ⱡ₥₦Ø₱QⱤ₴₮ɄV₩ӾɎⱫ"),
    Cyr: letters("αв¢∂єƒgнιנкℓмησρqяѕтυνωχуz"),
    Armenian: letters("ɑҍçժҽբցհìյκƖʍղօթգɾʂէմѵա×վՀ", { cased: true, upper: { T: "Ͳ" } }),
    Greek: letters("ΛßϾDΣFGΉIJKႨMΠӨPǪЯƧƬƱVƜXYZ"),
    Thai: letters("ค๖¢໓єŦງђเวкɭ๓ภ๏קợгรՇยνฬאץչ"),
    Tai: letters("ꪖ᥇ᥴᦔꫀᠻᧁꫝᎥꪝᛕꪶꪑꪀꪮρꪉ᥅ᦓꪻꪊꪜꪲ᥊ꪗɀ"),
    Yi: letters("ꍏꌃꉓꀸꍟꎇꁅꃅꀤꀭꀘ꒒ꂵꈤꂦꉣꆰꋪꌗ꓄ꀎ꒦ꅏꇓꌩꁴ"),
    ItalicGreek: {
      ...pairs(UP, "𝛢𝛣𝐶𝐷𝛯𝐹𝐺𝛨𝛪𝐽𝛫𝐿𝛭𝛮𝛰𝛲𝑄𝑅𝑆𝑇𝑈𝑉𝑊𝛸𝛶𝛧"),
      ...pairs(LO, "𝛢𝛣𝐶𝐷𝛯𝐹𝐺𝛨𝛪𝐽𝛫𝐿𝛭𝛮𝛰𝛲𝑄𝑅𝑆𝑇𝑈𝑉𝑊𝛸𝛶𝛧")
    },
    BoldGreek: {
      ...pairs(UP, "𝚨𝚩𝐂𝐃𝚵𝐅𝐆𝚮𝚰𝐉𝚱𝐋𝚳𝚴𝚶𝚸𝐐𝚪𝐒𝚻𝐔𝐕𝐖𝚾𝚼𝚭"),
      ...pairs(LO, "𝚨𝚩𝐂𝐃𝚵𝐅𝐆𝚮𝚰𝐉𝚱𝐋𝚳𝚴𝚶𝚸𝐐𝚪𝐒𝚻𝐔𝐕𝐖𝚾𝚼𝚭")
    }
  }, 
    f = input => input2 => convert(M[input], input2), 
    macron = text => convert({
    a: "ā",
    e: "ē",
    i: "ī",
    o: "ō",
    u: "ū"
  }, text.toLowerCase()), 
    circumflex = text => convert({
    a: "â",
    e: "ê",
    i: "î",
    o: "ô",
    u: "û",
    t: "†"
  }, text.toLowerCase()), 
    mixedItalic = input => [...input].map(item => UP.includes(item) ? M.Italic[item] : M.BoldItalic[item] || item).join(""), 
    ML_CONS = {
    chh: "ഛ",
    ksh: "ക്ഷ",
    ngh: "ങ",
    kh: "ഖ",
    gh: "ഘ",
    ch: "ച",
    jh: "ഝ",
    nj: "ഞ",
    ng: "ങ",
    th: "ത",
    dh: "ധ",
    ph: "ഫ",
    bh: "ഭ",
    sh: "ഷ",
    zh: "ഴ",
    ll: "ള",
    rr: "റ",
    k: "ക",
    g: "ഗ",
    c: "ക",
    j: "ജ",
    t: "ട",
    d: "ഡ",
    n: "ന",
    p: "പ",
    b: "ബ",
    m: "മ",
    y: "യ",
    r: "ര",
    l: "ല",
    v: "വ",
    w: "വ",
    s: "സ",
    h: "ഹ",
    f: "ഫ",
    z: "സ",
    q: "ക",
    x: "ക്സ"
  }, 
    ML_VOW = [
    ["aa", "ആ", "ാ"],
    ["ee", "ഈ", "ീ"],
    ["oo", "ഊ", "ൂ"],
    ["ai", "ഐ", "ൈ"],
    ["au", "ഔ", "ൗ"],
    ["a", "അ", ""],
    ["i", "ഇ", "ി"],
    ["u", "ഉ", "ു"],
    ["e", "എ", "െ"],
    ["o", "ഒ", "ൊ"]
  ], 
    ML_ORDER = Object.keys(ML_CONS).sort((items, items2) => items2.length - items.length);
  function malayalam(text) {
    const normalizedText2 = text.toLowerCase();
    let text2 = "", 
      index = 0;
    const findItem = input => ML_VOW.find(([sourceData]) => normalizedText2.startsWith(sourceData, input)), 
      findItem2 = input => ML_ORDER.find(item => normalizedText2.startsWith(item, input));
    while ((index < normalizedText2.length)) {
      const sourceData2 = findItem(index), 
        items = findItem2(index);
      if (items) {
        index += items.length;
        let selectedValue = ML_CONS[items];
        const sourceData3 = findItem(index);
        if (sourceData3)
          index += sourceData3[0].length, text2 += (selectedValue + sourceData3[2]);
        else {
          if ((index >= normalizedText2.length) || !/[a-z]/.test(normalizedText2[index])) {
            text2 += selectedValue + "്";
          }
          else
            (findItem2(index) === items) ? text2 += (selectedValue + "്") : text2 += (selectedValue + "്");
        }
      }
      else {
        if (sourceData2) {
          index += sourceData2[0].length, text2 += sourceData2[1];
        }
        else
          text2 += normalizedText2[index], index += 1;
      }
    }
    const options = {
      "ന്": "ൻ",
      "ല്": "ൽ",
      "ര്": "ർ",
      "ള്": "ൾ",
      "ണ്": "ൺ"
    };
    return text2.replace(/([നലരളണ])്(?![\u0D00-\u0D7F])/g, (input, input2) => options[input2 + "്"]);
  }
  const STYLES = [
    macron,
    f("Mini"),
    f("Kata"),
    f("Kanji"),
    f("Squared"),
    f("Cherokee"),
    f("Canadian"),
    f("Tiny"),
    f("Mono"),
    f("SansBoldItalic"),
    f("Bold"),
    f("SansBold"),
    f("SansItalic"),
    f("Cased"),
    f("Coin"),
    circumflex,
    f("Cyr"),
    f("Armenian"),
    f("Greek"),
    f("Subscript"),
    f("Superscript"),
    f("Thai"),
    f("DoubleStruck"),
    f("BoldFraktur"),
    f("BlackSquared"),
    f("BoldScript"),
    f("Fraktur"),
    f("Fullwidth"),
    f("SmallCaps"),
    mixedItalic,
    f("ItalicGreek"),
    f("BoldGreek"),
    f("Tai"),
    malayalam,
    f("Circled"),
    f("BlackCircled"),
    f("Parenthesized"),
    f("Sans"),
    f("Script"),
    f("Yi"),
    combine("̶"),
    combine("̲"),
    combine("̳"),
    combine("̸"),
    combine("̅"),
    input => combine("̣")(input).normalize("NFC"),
    input => combine("̃")(input).normalize("NFC"),
    combine("҉"),
    combine("̴")
  ], 
    sampleList = () => STYLES.map((item, item2) => "".concat(item2 + 1, ". ").concat(item(LX.FANCY_SAMPLE_TEXT))).join("\n"), 
    MAX = 60;
  Cosmo({
    pattern: "fancy",
    alias: ["fancylist"],
    fromMe: mode,
    desc: () => lang.DESC,
    usage: ".fancy hello  |  .fancy 12 hello  |  .fancy hello 12  |  .fancy list",
    type: "utility"
  }, async (replyMessage) => {
    let trimmedText = String((replyMessage.body || "")).trim(), 
      sourceData = null;
    if ((replyMessage.command === "fancylist") || /^(list|styles)$/i.test(trimmedText))
      return replyMessage.reply("".concat(lang.TITLE, "\n\n").concat(lang.USAGE, "\n\n")["concat"](lang.CODES, "\n\n").concat(sampleList()));
    const matches4 = trimmedText.match(/^(\d{1,2})(?:\s+([\s\S]+))?$/);
    if (matches4 && (Number(matches4[1]) >= 1) && ((Number(matches4[1])) <= STYLES.length) && (matches4[2] || replyMessage.reply_message?.text))
      (sourceData = Number(matches4[1]), trimmedText = matches4[2] || "".trim());
    else {
      {
        const matches5 = trimmedText.match(/^([\s\S]*\S)\s+(\d{1,2})$/);
        if (matches5 && ((Number(matches5[2])) >= 1) && (Number(matches5[2]) <= STYLES.length)) {
          trimmedText = matches5[1].trim(), sourceData = Number(matches5[2]);
        }
      }
    }
    if (!trimmedText)
      trimmedText = (String((replyMessage.reply_message?.text || ""))).trim();
    if (!trimmedText)
      return replyMessage.reply("".concat(lang.TITLE, "\n\n").concat(lang.USAGE, "\n\n")["concat"](lang.CODES, "\n\n").concat(sampleList()));
    if ((trimmedText.length > MAX))
      trimmedText = trimmedText.slice(0, MAX);
    if (sourceData)
      return replyMessage.reply(STYLES[(sourceData - 1)](trimmedText));
    const filePath8 = STYLES.map((item, item2) => "".concat(item2 + 1, ". ").concat(item(trimmedText))).join("\n");
    return replyMessage.reply("".concat(lang.TITLE, "\n\n").concat(filePath8, "\n\n").concat(fmt(lang.HINT, ({ v1: trimmedText.slice(0, 12) }))));
  });
}
