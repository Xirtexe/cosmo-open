"use strict";
const menu = ((() => {
  const osModule = require("os"), 
    fs = require("fs"), 
    path = require("path"), 
    { proto, generateWAMessageFromContent, prepareWAMessageMedia } = require("@whiskeysockets/baileys"), 
    value35 = require("../../config"), 
    { platformName: value36 } = require("../session/system"), 
    value37 = require("../session/system"), 
    { formatTime } = require("../utils/utils"), 
    name = value35.BOT_NAME, 
    owner = process.env.OWNER_NAME || value35.BOT_OWNER, 
    sourceData = (process.env.MENU_FOOTER !== undefined) ? process.env.MENU_FOOTER : "𝐶𝛩𝑆𝛭𝛩 𝐵𝛩𝑇", 
    text = "small", 
    options = {
    DOWNLOADER: [
      "insta",
      "ig",
      "story",
      "ytv",
      "fb",
      "tiktok",
      "tt",
      "play",
      "song"
    ],
    UTILITY: ["tr"],
    INFO: [
      "menu",
      "alive",
      "ping",
      "status",
      "help",
      "runtime"
    ]
  }, 
    items = [
    "INFO",
    "UTILITY",
    "MEDIA",
    "STICKER",
    "TOOLS",
    "WEB",
    "AI",
    "SEARCH",
    "DOWNLOADER",
    "GAME",
    "GROUP",
    "ADMIN",
    "DOCUMENT",
    "OWNER"
  ];
  function parseData(input, pluginCommand = {}) {
    const options2 = { ...pluginCommand };
    if (!input || !String(input).trim())
      return options2;
    const trimmedText = String(input).trim();
    if (/^(https?:\/\/|(image|video|gif|sticker):|\.{0,2}\/)/i.test(trimmedText))
      return options2.url = trimmedText, options2;
    const itemIndex = trimmedText.indexOf(",");
    if (itemIndex === -1) {
      return options2.name = trimmedText, options2;
    }
    const itemIndex2 = trimmedText.indexOf(",", itemIndex + 1);
    return options2.name = trimmedText.slice(0, itemIndex).trim() || pluginCommand.name, options2.owner = (itemIndex2 === -1 ? trimmedText.slice((itemIndex + 1)) : trimmedText.slice(itemIndex + 1, itemIndex2)).trim() || pluginCommand.owner, (itemIndex2 !== (-1)) && (options2.url = trimmedText.slice((itemIndex2 + 1)).trim()), options2;
  }
  const options3 = {};
  (() => {
    const text2 = "abcdefghijklmnopqrstuvwxyz", 
      sourceData2 = Array.from("ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴩǫʀꜱᴛᴜᴠᴡxʏᴢ");
    Array.from(text2).forEach((item, index) => {
      options3[item] = sourceData2[index];
    });
  })();
  function sourceData3(input, input2, input3, input4) {
    return Array.from(String(input))["map"](input5 => {
      {
        const sourceData2 = input5.codePointAt(0);
        if (((sourceData2 >= 65)) && (sourceData2 <= 90)) {
          return String.fromCodePoint(((input2 + sourceData2)) - 65);
        }
        if (((sourceData2 >= 97)) && (sourceData2 <= 122))
          return String.fromCodePoint(((((((input3 + sourceData2)))) - 97)));
        if (((sourceData2 >= 48)) && (sourceData2 <= 57))
          return String.fromCodePoint((((((input4 + sourceData2))) - 48)));
        return input5;
      }
    }).join("");
  }
  const helper = input => sourceData3(input, 119808, 119834, 120782), 
    helper2 = input => sourceData3(input, 120276, 120302, 120812), 
    helper3 = input => Array.from(String(input).toLowerCase()).map(input2 => options3[input2] || input2).join(""), 
    helper4 = input => text === "small" ? helper3(input) : String(input), 
    helper5 = input => (input / 1073741824).toFixed(2);
  function parseJson() {
    if (process.env.BOT_VERSION)
      return process.env.BOT_VERSION;
    try {
      {
        const filePath = path.join(process.cwd(), "package.json"), 
          parsedData = JSON.parse(fs.readFileSync(filePath, "utf8"));
        return parsedData.version || "1.0.0";
      }
    }
    catch {
      return "1.0.0";
    }
  }
  function sourceData4(options2) {
    if (options2.category)
      return (String(options2.category)).toUpperCase();
    for (const [sourceData2, sourceData5] of Object.entries(options)) {
      {
        if (sourceData5.includes(options2.name))
          return sourceData2;
      }
    }
    return "OTHERS";
  }
  function buildMenu({ plugins, userName, botName = name, ownerName = owner, prefix = "." }) {
    {
      const filteredItems = [...plugins.values()].filter(options2 => options2 && options2.name && !options2.hidden), 
        options4 = {};
      for (const fileName of filteredItems) {
        {
          const sourceData2 = sourceData4(fileName);
          if (!options4[sourceData2])
            options4[sourceData2] = [];
          options4[sourceData2].push(fileName);
        }
      }
      const items2 = Object.keys(options4), 
        items3 = [...items.filter(item => items2.includes(item)), ...items2.filter(item => !items.includes(item) && item !== "OTHERS"), ...items2.includes("OTHERS") ? ["OTHERS"] : []], 
        sourceData5 = (osModule.totalmem() - osModule.freemem()), 
        items4 = [
        ["OWNER", ownerName],
        ["USER", (userName || "User")],
        ["COMMANDS", filteredItems.length],
        ["MODE", value35.MODE],
        ["PLATFORM", value36],
        ["RAM", "".concat(helper5(sourceData5), " GB / ").concat(helper5(osModule.totalmem()), " GB")],
        ["VERSION", parseJson()]
      ], 
        sourceData6 = Math.max(...items4.map(([items5]) => items5.length)), 
        items6 = [];
      items6.push("╭━━━〔 ".concat(helper(botName), " 〕━━━┈⊷")), items6.push("┃  ༝╭──────────"), items4.forEach(([sourceData7, sourceData8]) => {
        items6.push("┃  ༝│ `".concat(sourceData7.padEnd(sourceData6), " :` ").concat(sourceData8));
      }), items6.push("┃  ༝╰─────────"), items6.push("╰━━━━━━━━━━━━━━━┈⊷"), items6.push("");
      for (const item2 of items3) {
        {
          items6.push("╭─  `〔".concat(helper2(item2), "〕`  ────❍"));
          for (const entry of options4[item2]) {
            {
              const sourceData9 = entry.trigger ? entry.trigger : "".concat(prefix).concat(entry.name);
              items6.push("│⬩ ".concat(helper4(sourceData9)));
            }
          }
          items6.push("╰──────────❍"), items6.push("");
        }
      }
      return items6.join("\n").trimEnd();
    }
  }
  function sourceData10(input) {
    {
      let url = String(input).trim(), 
        type = null;
      const matches = url.match(/^(image|video|gif|sticker):(.+)$/i);
      matches && (type = matches[1].toLowerCase(), url = matches[2].trim());
      if (!type) {
        {
          const text2 = (url.split(/[?#]/)[0].match(/\.([a-z0-9]+)$/i) || [])[1] || "", 
            normalizedText = text2.toLowerCase();
          if ((normalizedText === "gif"))
            type = "gif";
          else {
            if (["mp4", "mov", "mkv", "webm", "3gp"].includes(normalizedText))
              type = "video";
            else {
              if (normalizedText === "webp") {
                type = "sticker";
              }
              else
                type = "image";
            }
          }
        }
      }
      return { type, url };
    }
  }
  function readFile(url) {
    {
      if (/^https?:\/\//i.test(url))
        return { url };
      return fs.readFileSync(path.resolve(url));
    }
  }
  async function sourceData11(sock, chatJid, quoted, input) {
    if (!input)
      return;
    try {
      const { type, url } = sourceData10(input), 
        sticker = readFile(url), 
        messagePayload = { quoted };
      if (type === "sticker") {
        await sock.sendMessage(chatJid, { sticker }, messagePayload);
        return;
      }
      if ((type === "video") || type === "gif") {
        {
          await sock.sendMessage(chatJid, { video: sticker, gifPlayback: (type === "gif") }, messagePayload);
          return;
        }
      }
      await sock.sendMessage(chatJid, { image: sticker }, messagePayload);
    }
    catch (caughtError4) {
      console.error("[MENU MEDIA ERROR]", caughtError4?.message || caughtError4);
    }
  }
  async function sourceData12(client, input) {
    {
      if (!input)
        return { hasMediaAttachment: false };
      const { type, url } = sourceData10(input);
      if ((type === "sticker"))
        return null;
      const video = readFile(url), 
        options2 = { upload: client.waUploadToServer };
      if (type === "video" || type === "gif") {
        const result = await prepareWAMessageMedia(({ video, gifPlayback: (type === "gif") }), options2);
        return { hasMediaAttachment: true, videoMessage: result.videoMessage };
      }
      const result2 = await prepareWAMessageMedia({ image: video }, options2);
      return { hasMediaAttachment: true, imageMessage: result2.imageMessage };
    }
  }
  async function sendInteractiveMenu(client, chatJid2, quoted2, input, input2, input3 = sourceData) {
    try {
      let header = await sourceData12(client, input2);
      (header === (null)) && (await sourceData11(client, chatJid2, quoted2, input2), header = { hasMediaAttachment: false });
      const message = (generateWAMessageFromContent(chatJid2, ({
        viewOnceMessage: {
          message: {
            messageContextInfo: { deviceListMetadata: {}, deviceListMetadataVersion: 2 },
            interactiveMessage: proto.Message.InteractiveMessage.create({
              header,
              body: { text: input },
              nativeFlowMessage: { buttons: [] },
              footer: { text: input3 }
            })
          }
        }
      }), ({ userJid: client.user?.id })));
      await client.relayMessage(chatJid2, message.message, {
        messageId: message.key.id,
        additionalNodes: [{
          tag: "biz",
          attrs: {},
          content: [{
            tag: "interactive",
            attrs: { type: "native_flow", v: "1" },
            content: [{ tag: "native_flow", attrs: { v: "9", name: "mixed" } }]
          }]
        }]
      }), value37.remember(message);
    }
    catch (caughtError5) {
      console.error("[MENU INTERACTIVE ERROR]", caughtError5?.message || caughtError5), input2 && await sourceData11(client, chatJid2, quoted2, input2), await client.sendMessage(chatJid2, { text: input3 ? "".concat(input, "\n\n_").concat(input3, "_") : input }, quoted2 ? { quoted: quoted2 } : undefined);
    }
  }
  async function sendMenu(jid, input) {
    const sourceData2 = input || jid.sock, 
      sourceData5 = parseData(process.env.MENU_INFO || process.env.MENU_DATA, {
      name,
      owner,
      url: "https://cosmo-shuhaiiiiib.onrender.com/f/tut26cQ3.jpg"
    }), 
      sourceData6 = buildMenu({
      plugins: jid.plugins,
      userName: jid.pushName || "User",
      botName: sourceData5.name,
      ownerName: sourceData5.owner,
      prefix: jid.prefix || "."
    });
    return sendInteractiveMenu(sourceData2, jid.jid, jid.msg, sourceData6, sourceData5.url);
  }
  return {
    parseData,
    buildMenu,
    sendInteractiveMenu,
    sendMenu
  };
})()), 
  replymenu = ((() => {
  const logger = require("../utils/utils").logger, 
    sourceData = (((2 * 60)) * 1000), 
    index = 200, 
    map = new Map();
  function sourceData2() {
    const timestamp = Date.now();
    for (const [sourceData3, sourceData4] of map) {
      {
        if ((sourceData4.expires <= timestamp))
          map.delete(sourceData3);
      }
    }
    while (map.size > index) {
      map.delete(map.keys().next().value);
    }
  }
  function registerReplyMenu({ id, chat, sender, options, ttl = sourceData }) {
    if (!id || !chat || !sender || !options || ((typeof options) !== "object"))
      return false;
    sourceData2();
    const options2 = {};
    for (const [sourceData3, sourceData4] of Object.entries(options)) {
      if (((typeof sourceData4) === "function"))
        options2[String(sourceData3)["trim"]().toLowerCase()] = sourceData4;
    }
    if (!Object.keys(options2).length)
      return false;
    return map.set(id, {
      chat,
      sender,
      options: options2,
      expires: (Date.now() + ttl),
      busy: false
    }), true;
  }
  function dropReplyMenu(input) {
    return map.delete(input);
  }
  async function handleReplyMenu(client, message, input, chatJid, input2, input3) {
    {
      const sourceData3 = message.message?.extendedTextMessage?.["contextInfo"]?.stanzaId;
      if (!sourceData3)
        return false;
      const storedValue = map.get(sourceData3);
      if (!storedValue)
        return false;
      if ((storedValue.expires <= Date.now()))
        return (map.delete(sourceData3), false);
      if ((storedValue.chat !== chatJid) || (storedValue.sender !== input2))
        return false;
      const normalizedText2 = String(((input || "")))["trim"]().toLowerCase(), 
        selectedValue = storedValue.options[normalizedText2];
      if (!selectedValue)
        return false;
      if (storedValue.busy)
        return true;
      storedValue.busy = true;
      try {
        await selectedValue(input3(), normalizedText2), map.delete(sourceData3);
      }
      catch (caughtError6) {
        storedValue.busy = false, logger.error("Reply menu failed (".concat(normalizedText2, "): ").concat(caughtError6.message)), await client.sendMessage(chatJid, { "text": "*FAILED*\n\n".concat(String(caughtError6.message || "Unknown error").slice(0, 250)) }, { "quoted": message }).catch(() => { });
      }
      return true;
    }
  }
  return {
    registerReplyMenu,
    dropReplyMenu,
    handleReplyMenu
  };
})());
module.exports = { ...menu, ...replymenu };
