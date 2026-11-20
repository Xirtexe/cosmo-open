"use strict";
const __L = () => require("../lib/lang/lang"), 
  LX = new Proxy({}, { get: (value, propertyKey) => typeof propertyKey === "string" ? __L().getString("x_owner")[propertyKey] : undefined }), 
  __fmt = (...formatArguments) => __L().fmt(...formatArguments);
{
  const { getString, fmt } = require("../lib/lang/lang"), 
    lang = getString("owner"), 
    LIB = require("../lib"), 
    { Cosmo, mode } = LIB, 
    dbController = LIB.dbController || require("../lib/database/database").dbController, 
    fs = require("fs"), 
    path = require("path"), 
    BOT_NAME = process.env.BOT_NAME || "Cosmo-Bot", 
    italic = text => String(text).split("\n").map(item => {
    const trimmedText = item.trim();
    if (!trimmedText)
      return "";
    return /https?:\/\//.test(trimmedText) ? trimmedText : "_".concat(trimmedText, "_");
  }).join("\n"), 
    send = (client, chatJid, quoted, messageText, sendOptions = {}) => client.sendMessage(chatJid, { text: italic(messageText), ...sendOptions }, { quoted }), 
    loadVars = () => dbController.read("variables", {}), 
    saveVars = input => dbController.write("variables", input);
  try {
    for (const [k, v] of Object.entries(loadVars() || {})) {
      if (process.env[k] === undefined)
        process.env[k] = String(v);
    }
  }
  catch { }
  const { persistVar, platformDel, PLATFORM_LABEL } = require("../lib/database/database"), 
    baileys = require("@whiskeysockets/baileys"), 
    { downloadContentFromMessage, jidNormalizedUser } = baileys;
  let sharp;
  try {
    sharp = require("sharp");
  }
  catch { }
  const TARGET_SIDE = 640;
  function unwrap(messageContent) {
    let sourceData = messageContent;
    for (let index = 0; (index < 5) && sourceData; index++) {
      const sourceData2 = sourceData.ephemeralMessage?.message || sourceData.viewOnceMessage?.message || sourceData.viewOnceMessageV2?.message || sourceData.documentWithCaptionMessage?.message;
      if (!sourceData2)
        break;
      sourceData = sourceData2;
    }
    return sourceData || {};
  }
  function findImage(message) {
    const mediaMessage = unwrap(message.message), 
      sourceData = mediaMessage.extendedTextMessage?.contextInfo || mediaMessage.imageMessage?.contextInfo || null, 
      items = [];
    if (sourceData && sourceData.quotedMessage)
      items.push(unwrap(sourceData.quotedMessage));
    items.push(mediaMessage);
    for (const mediaMessage2 of items) {
      if (mediaMessage2.imageMessage)
        return { node: mediaMessage2.imageMessage, type: "image" };
      if (mediaMessage2.documentMessage && (String((mediaMessage2.documentMessage.mimetype || ""))).startsWith("image/"))
        return { node: mediaMessage2.documentMessage, type: "document" };
    }
    return null;
  }
  async function buildProfileImage(input, input2) {
    if (!sharp)
      throw new Error("MISSING_SHARP");
    const helper = () => sharp(input, { "failOn": "none" }).rotate(), 
      { width, height } = await helper().metadata();
    if (!width || !height)
      throw new Error("INVALID_IMAGE");
    const sourceData = Math.min(Math.max(width, height), TARGET_SIDE);
    if ((width === height)) {
      return helper()["resize"](sourceData, sourceData, { "kernel": "lanczos3" })["jpeg"]({ "quality": 95 }).toBuffer();
    }
    if ((input2 === "raw"))
      return helper()["resize"]({
        "width": (width >= height) ? sourceData : undefined,
        "height": (height > width) ? sourceData : undefined,
        "withoutEnlargement": true,
        "kernel": "lanczos3"
      })["jpeg"]({ "quality": 95 }).toBuffer();
    if ((input2 === "crop")) {
      return helper()["resize"](sourceData, sourceData, {
        "fit": "cover",
        "position": "centre",
        "kernel": "lanczos3"
      })["jpeg"]({ "quality": 95 }).toBuffer();
    }
    return helper()["resize"](sourceData, sourceData, {
      "fit": "contain",
      "background": {
        "r": 0,
        "g": 0,
        "b": 0,
        "alpha": 0
      },
      "kernel": "lanczos3"
    })["png"]({ "compressionLevel": 9 }).toBuffer();
  }
  Cosmo({
    pattern: "setvar",
    fromMe: true,
    desc: () => lang.SETVAR_DESC,
    type: "owner"
  }, async (messageContext) => {
    const { sock, jid, msg, args } = messageContext, 
      text = (args || []).join(" ").trim(), 
      itemIndex = text.indexOf("=");
    if (itemIndex === -1) {
      return send(sock, jid, msg, lang.USAGE_SETVAR_KEY_VALUE_EXAMPLE);
    }
    const key = text.slice(0, itemIndex).trim(), 
      val = text.slice((itemIndex + 1)).trim();
    if (!/^[A-Za-z0-9_.-]{1,50}$/.test(key))
      return send(sock, jid, msg, lang.INVALID_VARIABLE_KEY_FORMAT);
    const result = await persistVar(key, val);
    await send(sock, jid, msg, (fmt(lang.VARIABLE_SAVED, ({ key, val }))) + result);
  }), Cosmo({
    pattern: "getvar",
    fromMe: true,
    desc: () => lang.GETVAR_DESC,
    type: "owner"
  }, async (messageContext) => {
    const { sock, jid, msg: msg2, args } = messageContext, 
      key = (args || [])[0] || "".trim();
    if (!key)
      return send(sock, jid, msg2, lang.USAGE_GETVAR_KEY);
    const sourceData = loadVars() || {}, 
      environmentVariableValue = sourceData[key] ?? process.env[key];
    if (environmentVariableValue === undefined)
      return send(sock, jid, msg2, fmt(lang.VARIABLE_NOT_FOUND, ({ key })));
    await send(sock, jid, msg2, "".concat(key, " = ").concat(environmentVariableValue));
  }), Cosmo({
    pattern: "delvar",
    fromMe: true,
    desc: () => lang.DELVAR_DESC,
    type: "owner"
  }, async (messageContext) => {
    const { sock, jid, msg: msg3, args } = messageContext, 
      key = (args || [])[0] || "".trim();
    if (!key)
      return send(sock, jid, msg3, lang.USAGE_DELVAR_KEY);
    const sourceData = loadVars() || {};
    if ((sourceData[key] === undefined) && (process.env[key] === undefined))
      return (send(sock, jid, msg3, ((fmt(lang.VARIABLE_DOES_NOT_EXIST, ({ key }))))));
    delete sourceData[key], delete process.env[key];
    try {
      saveVars(sourceData);
    }
    catch (caughtError16) {
      console.error("[DELVAR LOCAL ERROR]", caughtError16.message);
    }
    let text = "";
    try {
      {
        const result = await platformDel(key);
        if (result)
          text = __fmt(LX.DELVAR_REMOVED_PLATFORM, { platform: PLATFORM_LABEL[result] });
      }
    }
    catch (caughtError17) {
      console.error("[DELVAR PLATFORM ERROR]", caughtError17.message), text = __fmt(LX.DELVAR_PLATFORM_FAILED, ({ error: caughtError17.message }));
    }
    await (send(sock, jid, msg3, ((fmt(lang.DELETED_VARIABLE, { key }) + text))));
  }), Cosmo({
    pattern: "varlist",
    fromMe: true,
    desc: () => lang.VARLIST_DESC,
    type: "owner"
  }, async (messageContext) => {
    const { sock, jid, msg: msg4 } = messageContext, 
      sourceData = loadVars() || {}, 
      items = Object.keys(sourceData);
    if (!items.length)
      return send(sock, jid, msg4, lang.NO_CUSTOM_VARIABLES_SAVED);
    const mappedItems = items.map((item, index) => "".concat(index + 1, ". ").concat(item, " = ").concat(sourceData[item]));
    await (send(sock, jid, msg4, (fmt(lang.STORED_VARIABLES, ({ v1: items.length, v2: mappedItems.join("\n") })))));
  }), Cosmo({
    pattern: "setpp",
    fromMe: true,
    desc: () => lang.SETPP_DESC,
    type: "owner"
  }, async (messageContext) => {
    const { sock, jid, msg: msg5, args, body, prefix } = messageContext, 
      sourceData = Array.isArray(args) && args[0] || (typeof body === "string" ? body.trim().split(/\s+/)[1] : "") || "", 
      normalizedText = String(sourceData).toLowerCase(), 
      sourceData2 = (normalizedText === "full") || (normalizedText === "fit") ? "fit" : (normalizedText === "raw") ? "raw" : "crop", 
      type = findImage(msg5);
    if (!type) {
      return (send(sock, jid, msg5, (fmt(lang.SET_BOT_PROFILE_PICTURE_REPLY_TO, ({
        v1: (prefix || "."),
        v2: (prefix || "."),
        v3: prefix || "."
      })))));
    }
    try {
      {
        const result = await downloadContentFromMessage(type.node, type.type), 
          plugins = [];
        for await (const entry of result)
          plugins.push(entry);
        const sourceData3 = Buffer.concat(plugins), 
          content = await buildProfileImage(sourceData3, sourceData2), 
          sourceData4 = jidNormalizedUser((sock.user?.id || ""));
        if ((sourceData2 === "raw"))
          await sock.query({
            tag: "iq",
            attrs: {
              to: "@s.whatsapp.net",
              type: "set",
              xmlns: "w:profile:picture"
            },
            content: [{
              tag: "picture",
              attrs: { type: "image" },
              content
            }]
          });
        else {
          await sock.updateProfilePicture(sourceData4, content);
        }
        return (send(sock, jid, msg5, (fmt(lang.BOT_PROFILE_PICTURE_UPDATED_MODE, ({ v1: sourceData2.toUpperCase() })))));
      }
    }
    catch (caughtError18) {
      return console.error("[SETPP ERROR]", caughtError18), send(sock, jid, msg5, fmt(lang.FAILED_TO_UPDATE_BOT_PROFILE, { v1: caughtError18.message }));
    }
  }), Cosmo({
    pattern: "restart",
    fromMe: true,
    desc: () => lang.RESTART_DESC,
    type: "owner"
  }, async (messageContext) => {
    const { sock, jid, msg: msg6 } = messageContext;
    await send(sock, jid, msg6, lang.RESTARTING_COSMO_BOT_INSTANCE), setTimeout((() => {
      process.exit(0);
    }), 1200);
  }), Cosmo({
    pattern: "broadcast",
    fromMe: true,
    desc: () => lang.BROADCAST_DESC,
    type: "owner"
  }, async (messageContext) => {
    const { sock, jid, msg: msg7, args } = messageContext, 
      message = args.join(" ").trim();
    if (!message)
      return send(sock, jid, msg7, lang.USAGE_BROADCAST_MESSAGE);
    await (send(sock, jid, msg7, fmt(lang.BROADCAST_DISPATCHING, { message })));
  }), Cosmo({
    pattern: "bcgroup",
    fromMe: true,
    desc: () => lang.BCGROUP_DESC,
    type: "owner"
  }, async (messageContext) => {
    const { sock, jid, msg: msg8, args } = messageContext, 
      message = args.join(" ").trim();
    if (!message)
      return send(sock, jid, msg8, lang.USAGE_BCGROUP_MESSAGE);
    await (send(sock, jid, msg8, fmt(lang.GROUP_BROADCAST_INITIALIZED, { message })));
  }), Cosmo({
    pattern: "join",
    fromMe: true,
    desc: () => lang.JOIN_DESC,
    type: "owner"
  }, async (messageContext) => {
    const { sock, jid, msg: msg9, args } = messageContext, 
      sourceData = args[0] || "", 
      matches = sourceData.match(/chat\.whatsapp\.com\/([0-9A-Za-z]{20,24})/);
    if (!matches)
      return send(sock, jid, msg9, lang.PLEASE_PROVIDE_A_VALID_WHATSAPP);
    try {
      await sock.groupAcceptInvite(matches[1]), await send(sock, jid, msg9, lang.SUCCESSFULLY_JOINED_GROUP);
    }
    catch (caughtError19) {
      await (send(sock, jid, msg9, (fmt(lang.FAILED_TO_JOIN_GROUP, ({ v1: caughtError19.message })))));
    }
  }), Cosmo({
    pattern: "leave",
    fromMe: true,
    desc: () => lang.LEAVE_DESC,
    type: "owner"
  }, async (messageContext) => {
    const { sock, jid, msg: msg10 } = messageContext;
    if (!jid.endsWith("@g.us"))
      return send(sock, jid, msg10, lang.CAN_ONLY_BE_USED_INSIDE_A_GROUP);
    await send(sock, jid, msg10, lang.LEAVING_GROUP_GOODBYE), await sock.groupLeave(jid);
  }), Cosmo({
    pattern: "setmode",
    fromMe: true,
    desc: () => lang.SETMODE_DESC,
    type: "owner"
  }, async (messageContext) => {
    const { sock, jid, msg: msg11, args } = messageContext, 
      sourceData = args[0] || "".toLowerCase();
    if (!["public", "private"].includes(sourceData)) {
      return send(sock, jid, msg11, lang.USAGE_SETMODE_PUBLIC_PRIVATE);
    }
    const result = await persistVar("MODE", sourceData);
    await send(sock, jid, msg11, (fmt(lang.BOT_MODE_UPDATED_TO, { v1: sourceData.toUpperCase() }) + result));
  }), Cosmo({
    pattern: "setprefix",
    fromMe: true,
    desc: () => lang.SETPREFIX_DESC,
    type: "owner"
  }, async (messageContext) => {
    const { sock, jid, msg: msg12, args } = messageContext, 
      prefix = args[0];
    if (!prefix)
      return send(sock, jid, msg12, lang.USAGE_SETPREFIX_NEW_PREFIX_NULL);
    const result = await persistVar("PREFIX", prefix);
    await (send(sock, jid, msg12, ((((fmt(lang.COMMAND_PREFIX_UPDATED_TO, ({ prefix })))) + result))));
  });
  const { removeVar } = require("../lib/database/database");
  Cosmo({
    pattern: "setping",
    fromMe: true,
    desc: () => LX.SET_THE_WORD_THE_PING,
    type: "owner"
  }, async (messageContext) => {
    const { sock, jid, msg: msg13, args, prefix } = messageContext, 
      trimmedText = (args || []).join(" ").trim(), 
      p = prefix || ".";
    if (!trimmedText)
      return (send(sock, jid, msg13, (__fmt(LX.PING_SHOW, ({ value: process.env.PING || "Cosmo", p })))));
    if (["reset", "delete", "default"].includes(trimmedText.toLowerCase())) {
      const note = await removeVar("PING");
      return (send(sock, jid, msg13, (__fmt(LX.PING_RESET, ({ note })))));
    }
    const note2 = await persistVar("PING", trimmedText);
    await (send(sock, jid, msg13, (__fmt(LX.PING_UPDATED, ({ value: trimmedText, note: note2 })))));
  }), Cosmo({
    pattern: "setcaption",
    fromMe: true,
    desc: () => LX.SET_THE_CAPTION_USED_ON,
    type: "owner"
  }, async (messageContext) => {
    const { sock, jid, msg: msg14, args, prefix } = messageContext, 
      trimmedText = (args || []).join(" ").trim(), 
      p2 = prefix || ".";
    if (!trimmedText)
      return (send(sock, jid, msg14, (__fmt(LX.CAPTION_SHOW, ({ value: process.env.CAPTION || LX.DEFAULT_PAREN, p: p2 })))));
    if (["reset", "delete", "default"].includes(trimmedText.toLowerCase())) {
      const note3 = await removeVar("CAPTION");
      return (send(sock, jid, msg14, (__fmt(LX.CAPTION_RESET, ({ note: note3 })))));
    }
    const note4 = await persistVar("CAPTION", trimmedText);
    await (send(sock, jid, msg14, (__fmt(LX.CAPTION_UPDATED, ({ value: trimmedText, note: note4 })))));
  }), Cosmo({
    pattern: "setmenuinfo",
    fromMe: true,
    desc: () => LX.SET_THE_MENU_NAME_OWNER,
    type: "owner"
  }, async (messageContext) => {
    const { sock, jid, msg: msg15, args, prefix } = messageContext, 
      { parseData } = require("../lib/handlers/menu"), 
      p3 = (prefix || "."), 
      trimmedText = (args || []).join(" ").trim(), 
      helper = url => __fmt(LX.MENUINFO_SHOW, {
      name: url.name,
      owner: url.owner,
      media: url.url || LX.MEDIA_NONE
    }), 
      options = {
      name: BOT_NAME,
      owner: process.env.OWNER_NAME || process.env.BOT_OWNER || "Cosmo",
      url: ""
    }, 
      environmentValue = process.env.MENU_INFO || process.env.MENU_DATA;
    if (!trimmedText) {
      const sourceData = parseData(environmentValue, options);
      return (send(sock, jid, msg15, (__fmt(LX.MENUINFO_CURRENT, { info: helper(sourceData), p: p3 }))));
    }
    if (["reset", "delete", "default"].includes(trimmedText.toLowerCase())) {
      {
        if ((process.env.MENU_DATA !== undefined))
          await removeVar("MENU_DATA");
        const note5 = await removeVar("MENU_INFO");
        return (send(sock, jid, msg15, (__fmt(LX.MENUINFO_RESET, ({ note: note5 })))));
      }
    }
    const sourceData2 = parseData(trimmedText, options), 
      note6 = await persistVar("MENU_INFO", trimmedText);
    await send(sock, jid, msg15, (__fmt(LX.MENUINFO_UPDATED, ({ info: helper(sourceData2), note: note6 }))));
  }), Cosmo({
    pattern: "setbio",
    fromMe: true,
    desc: () => lang.SETBIO_DESC,
    type: "owner"
  }, async (messageContext) => {
    const { sock, jid, msg: msg16, args } = messageContext, 
      bio = args.join(" ").trim();
    if (!bio)
      return send(sock, jid, msg16, lang.USAGE_SETBIO_NEW_STATUS_TEXT);
    try {
      (await sock.updateProfileStatus(bio), await send(sock, jid, msg16, fmt(lang.PROFILE_BIO_UPDATED, ({ bio }))));
    }
    catch (caughtError20) {
      await (send(sock, jid, msg16, (fmt(lang.FAILED_TO_UPDATE_BIO, ({ v1: caughtError20.message })))));
    }
  }), Cosmo({
    pattern: "setnamebot",
    fromMe: true,
    desc: () => lang.SETNAMEBOT_DESC,
    type: "owner"
  }, async (messageContext) => {
    const { sock, jid, msg: msg17, args } = messageContext, 
      name = args.join(" ").trim();
    if (!name)
      return send(sock, jid, msg17, lang.USAGE_SETNAMEBOT_NEW_BOT_NAME);
    try {
      await sock.updateProfileName(name), await (send(sock, jid, msg17, (fmt(lang.BOT_DISPLAY_NAME_UPDATED, { name }))));
    }
    catch (caughtError21) {
      await send(sock, jid, msg17, fmt(lang.FAILED_TO_UPDATE_NAME, { v1: caughtError21.message }));
    }
  }), Cosmo({
    pattern: "shutdown",
    fromMe: true,
    desc: () => lang.SHUTDOWN_DESC,
    type: "owner"
  }, async (messageContext) => {
    const { sock, jid, msg: msg18 } = messageContext;
    await send(sock, jid, msg18, lang.SHUTTING_DOWN_COSMO_BOT_INSTANCE), setTimeout((() => process.exit(64)), 1000);
  }), Cosmo({
    pattern: "update",
    fromMe: true,
    desc: () => lang.UPDATE_DESC,
    type: "owner"
  }, async (messageContext) => {
    const { sock, jid, msg: msg19 } = messageContext;
    try {
      const { checkNow, buildNotice } = require("../lib/events/tasks"), 
        result = await checkNow();
      if (result.upToDate)
        return send(sock, jid, msg19, lang.COSMO_BOT_IS_UP_TO_DATE_ON_CURRENT);
      const sourceData = (result.upToDate === (null)) ? LX.UPDATE_VERSION_UNKNOWN : "";
      return sock.sendMessage(jid, { text: ((buildNotice(result)) + sourceData) }, { quoted: msg19 });
    }
    catch (caughtError22) {
      return send(sock, jid, msg19, __fmt(LX.UPDATE_CHECK_FAILED, { error: caughtError22.message }));
    }
  }), Cosmo({
    pattern: "getsession",
    fromMe: true,
    desc: () => lang.GETSESSION_DESC,
    type: "owner"
  }, async (messageContext) => {
    const { sock, jid, msg: msg20 } = messageContext, 
      sourceData = require("../lib/session/session").AUTH_DIR, 
      sourceData2 = fs.existsSync(path.join(sourceData, "creds.json"));
    await (send(sock, jid, msg20, (fmt(lang.SESSION_STATUS_CONNECTED_USER, ({
      v1: sock.user?.id || "Active",
      v2: sourceData2 ? lang.STORED : lang.MISSING,
      v3: LIB.config.MODE
    })))));
  }), Cosmo({
    pattern: "logs",
    fromMe: true,
    desc: () => lang.LOGS_DESC,
    type: "owner"
  }, async (messageContext) => {
    const { sock, jid, msg: msg21 } = messageContext;
    await (send(sock, jid, msg21, (fmt(lang.RECENT_ACTIVITY_LOGS_INFO_BOT, ({ v1: Math.floor(process.uptime()) })))));
  });
}
{
  const { Cosmo } = require("../lib"), 
    { getString, current } = require("../lib/lang/lang"), 
    { registerMenu, languageList, applyLanguage } = require("../lib/lang/lang");
  Cosmo({
    pattern: "lang",
    fromMe: true,
    desc: () => getString("lang").DESC,
    type: "owner"
  }, async (message, match) => {
    const normalizedText2 = String(((match || "")))["trim"]().toLowerCase(), 
      items = languageList();
    if (normalizedText2) {
      {
        const environmentVariable = items.find(environmentVariable2 => environmentVariable2.key === normalizedText2) || items[((Number(normalizedText2)) - 1)], 
          { text } = await applyLanguage((environmentVariable ? environmentVariable.key : normalizedText2));
        return message.reply(text);
      }
    }
    const plugins = [
      LX.LANGUAGES_TITLE,
      "",
      ...items.map((chatJid4, chatJid5) => "".concat(chatJid5 + 1, ". ").concat(chatJid4.label)),
      "",
      LX.LANGUAGES_REPLY_HINT,
      __fmt(LX.LANGUAGES_CURRENT, { name: current() })
    ], 
      environmentVariable3 = await message.send(plugins.join("\n"));
    environmentVariable3?.key?.id && registerMenu(({
      id: environmentVariable3.key.id,
      chat: message.jid,
      sender: message.sender
    }));
  });
}
{
  const fs = require("fs"), 
    path = require("path"), 
    crypto = require("crypto"), 
    vm = require("vm"), 
    Module = require("module"), 
    { Cosmo, logger } = require("../lib"), 
    registry = require("../lib/commands/registry"), 
    { dbController, DATA_DIR } = require("../lib/database/database"), 
    { getString, fmt } = require("../lib/lang/lang"), 
    { persistVar, removeVar, canSync, detectPlatform } = require("../lib/database/database"), 
    lang = getString("gist"), 
    PLUGIN_DIR = __dirname, 
    STORE_DIR = path.join(DATA_DIR, "plugins"), 
    DB_NAME = "plugins", 
    MAX_BYTES = 1048576, 
    TIMEOUT_MS = 20000, 
    NAME_RE = /^[a-z0-9][a-z0-9_-]{0,39}$/, 
    GIST_ID = /^[0-9a-f]{20,40}$/i;
  if (typeof globalThis.Cosmo === "undefined")
    globalThis.Cosmo = Cosmo;
  const LIB_INDEX = require("../lib"), 
    RISKY = [[/\beval\s*\(/, "eval()"], [/\bnew\s+Function\s*\(/, "new Function()"], [/\bprocess\s*\.\s*exit\s*\(/, "process.exit()"], [/\bchild_process\b/, "child_process"]], 
    token = () => process.env.GITHUB_TOKEN || "", 
    slug = input => String(input).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""), 
    builtIn = () => new Set(fs.readdirSync(PLUGIN_DIR).filter(input => input.endsWith(".js")).map(text => text.slice(0, -3))), 
    tagOf = input => "ext:".concat(input), 
    fileOf = input => path.join(STORE_DIR, "".concat(input, ".js")), 
    readDb = () => dbController.read(DB_NAME, {}), 
    writeDb = input => {
    dbController.write(DB_NAME, input);
  };
  function unloadFile(input) {
    for (const [sourceData, sourceData2] of [...registry.commands]) {
      {
        if (sourceData2.filename !== input)
          continue;
        registry.commands.delete(sourceData);
        for (const [sourceData3, sourceData4] of [...registry.aliasMap])
          if ((sourceData4 === sourceData))
            registry.aliasMap.delete(sourceData3);
      }
    }
    for (const entry of Object.values(registry.events)) {
      const filteredItems = entry.filter(options => options.filename !== input);
      entry.splice(0, entry.length, ...filteredItems);
    }
  }
  const commandsOf = input => [...registry.commands.values()]["filter"](options => options.filename === tagOf(input)).map(pluginCommand => pluginCommand.name), 
    isGithubHost = input => ["gist.github.com", "api.github.com", "raw.githubusercontent.com"].includes(input) || input.endsWith(".githubusercontent.com");
  async function get(input, { auth = true, accept = "*/*" } = {}) {
    const headers = { "User-Agent": "Cosmo-Bot-Plugin-Manager", Accept: accept };
    if (auth && token() && isGithubHost(new URL(input).hostname))
      headers.Authorization = "token ".concat(token());
    const result = await fetch(input, {
      headers,
      redirect: "follow",
      signal: AbortSignal.timeout(TIMEOUT_MS)
    });
    if (!(isGithubHost(new URL(result.url).hostname)))
      throw new Error(lang.ERR_REDIRECT);
    return result;
  }
  async function readText(response) {
    if (((Number((response.headers.get("content-length") || 0))) > MAX_BYTES))
      throw new Error(lang.ERR_TOO_LARGE);
    const responseText = await response.text();
    if ((Buffer.byteLength(responseText, "utf8") > MAX_BYTES))
      throw new Error(lang.ERR_TOO_LARGE);
    return responseText;
  }
  const httpError = status => new Error(status.status === 404 ? lang.ERR_NOT_FOUND : fmt(lang.ERR_GITHUB, { status: status.status }));
  function parseSource(input) {
    const trimmedText = String((input || "")).trim();
    let sourceData = /^gist:([0-9a-f]{20,40})(?:\/(.+))?$/i.exec(trimmedText);
    if (sourceData)
      return {
        kind: "gist",
        id: sourceData[1].toLowerCase(),
        file: sourceData[2]
      };
    if (GIST_ID.test(trimmedText))
      return { kind: "gist", id: trimmedText.toLowerCase() };
    sourceData = /^[\w-]+\/([0-9a-f]{20,40})$/i.exec(trimmedText);
    if (sourceData)
      return { kind: "gist", id: sourceData[1].toLowerCase() };
    let url;
    try {
      url = new URL(trimmedText);
    }
    catch {
      throw new Error(lang.ERR_SOURCE);
    }
    if (url.username || url.password)
      throw new Error(lang.ERR_SOURCE);
    if ((url.protocol !== "https:"))
      throw new Error(lang.ERR_HOST);
    const normalizedText3 = url.hostname.toLowerCase(), 
      mappedItems2 = url.pathname.split("/")["filter"](Boolean).map(item => decodeURIComponent(item)), 
      sourceData2 = (decodeURIComponent(url.hash.replace(/^#file-?/, "")));
    if ((normalizedText3 === "gist.github.com")) {
      const foundItem = mappedItems2.find(item => GIST_ID.test(item));
      if (!foundItem)
        throw new Error(lang.ERR_SOURCE);
      return {
        kind: "gist",
        id: foundItem.toLowerCase(),
        file: sourceData2 || undefined
      };
    }
    if ((normalizedText3 === "gist.githubusercontent.com")) {
      const foundItem2 = mappedItems2.find(item => GIST_ID.test(item));
      if (!foundItem2)
        throw new Error(lang.ERR_SOURCE);
      const selectedValue = mappedItems2[(mappedItems2.length - 1)];
      return {
        kind: "gist",
        id: foundItem2.toLowerCase(),
        file: /\.js$/i.test(selectedValue) ? selectedValue : undefined
      };
    }
    if ((normalizedText3 === "api.github.com") && (mappedItems2[0] === "gists") && GIST_ID.test(mappedItems2[1] || ""))
      return { kind: "gist", id: mappedItems2[1].toLowerCase() };
    if ((normalizedText3 === "raw.githubusercontent.com")) {
      return {
        kind: "raw",
        url: url.toString(),
        hint: mappedItems2[(mappedItems2.length - 1)] || "".replace(/\.js$/i, "")
      };
    }
    throw new Error(lang.ERR_HOST);
  }
  async function fetchGist(text) {
    const sourceData = "https://api.github.com/gists/".concat(text);
    let result = await get(sourceData, ({ accept: "application/vnd.github+json" }));
    if (((result.status === 401) || (result.status === 403)) && token())
      result = await get(sourceData, ({ auth: false, accept: "application/vnd.github+json" }));
    if (result.status === 403 || (result.status === 429)) {
      const result2 = await get("https://gist.githubusercontent.com/".concat(text, "/raw"));
      if (result2.ok)
        return [{ file: "gist-".concat(text.slice(0, 8), ".js"), source: await readText(result2) }];
    }
    if (!result.ok)
      throw httpError(result);
    const responseData = await result.json(), 
      plugins = [];
    for (const filename of Object.values(responseData.files || {})) {
      if (!/\.js$/i.test(filename.filename))
        continue;
      let source = filename.content;
      if (filename.truncated || typeof source !== "string") {
        const result3 = await get(filename.raw_url);
        if (!result3.ok)
          throw httpError(result3);
        source = await readText(result3);
      }
      plugins.push({ file: filename.filename, source });
    }
    if (!plugins.length)
      throw new Error(lang.ERR_NO_JS);
    return plugins;
  }
  async function fetchPlugins(input) {
    const service = parseSource(input);
    if ((service.kind === "raw")) {
      const result = await get(service.url);
      if (!result.ok)
        throw httpError(result);
      return [{
        hint: service.hint,
        source: await readText(result),
        origin: service.url
      }];
    }
    let result2 = await fetchGist(service.id);
    if (service.file) {
      const sourceData = slug(service.file), 
        filteredItems2 = result2.filter(item => slug(item.file) === sourceData || slug(item.file.replace(/\.js$/i, "")) === sourceData);
      if (filteredItems2.length)
        result2 = filteredItems2;
    }
    return result2.map(item => ({
      hint: item.file.replace(/\.js$/i, ""),
      source: item.source,
      origin: "https://gist.github.com/".concat(service.id, "#file-").concat(slug(item.file))
    }));
  }
  function validateSource(text) {
    if (((typeof text) !== "string") || !text.trim())
      throw new Error(lang.ERR_EMPTY);
    if (text.includes("\u0000"))
      throw new Error(lang.ERR_EMPTY);
    new vm.Script(text, { filename: "external-plugin.js" });
    for (const [sourceData, label] of RISKY) {
      if (sourceData.test(text))
        throw new Error(fmt(lang.ERR_BLOCKED, ({ label })));
    }
    if (!/\bCosmo\s*\(/.test(text) && !/module\.exports|exports\./.test(text)) {
      throw new Error(fmt(lang.ERR_NO_COMMANDS, ({ used: "-" })));
    }
  }
  function adaptLegacy(input) {
    for (const entry of Array.isArray(input) ? input : [input]) {
      if (!entry || typeof entry.name !== "string" || ((typeof entry.run) !== "function"))
        continue;
      Cosmo(({
        pattern: entry.name,
        alias: entry.aliases,
        fromMe: !!entry.ownerOnly,
        desc: entry.desc,
        usage: entry.usage,
        type: entry.category || "external",
        trigger: entry.trigger
      }), (input2 => entry.run(input2)));
    }
  }
  function loadSource(input, input2) {
    const sourceData = tagOf(input);
    unloadFile(sourceData);
    const filePath = path.join(PLUGIN_DIR, "".concat(input, ".js")), 
      sourceData2 = new Module(filePath, module);
    sourceData2.filename = filePath, sourceData2.paths = Module._nodeModulePaths(PLUGIN_DIR);
    const sourceData3 = sourceData2.require.bind(sourceData2);
    sourceData2.require = input3 => /^\.\.\/lib\/?(index)?$/i.test(String(input3)) ? LIB_INDEX : sourceData3(input3), registry.setCurrentFile(sourceData);
    try {
      sourceData2._compile(input2, filePath), adaptLegacy(sourceData2.exports);
    }
    catch (caughtError23) {
      unloadFile(sourceData);
      throw new Error(fmt(lang.ERR_START, ({ error: caughtError23.message })));
    }
    finally {
      registry.setCurrentFile(null);
    }
    let length = commandsOf(input).length;
    for (const entry of Object.values(registry.events))
      length += entry.filter(options => options.filename === sourceData).length;
    if (!length) {
      {
        unloadFile(sourceData);
        const plugins = [];
        for (const entry2 of input2.matchAll(/\b(?:pattern|name)\s*:\s*['"`]([^'"`\s(\\]+)['"`]/g)) {
          const normalizedText4 = entry2[1].toLowerCase(), 
            storedValue = registry.commands.get(registry.aliasMap.get(normalizedText4) || normalizedText4);
          if (storedValue && !plugins.some(text => text.startsWith("".concat(normalizedText4, " "))))
            plugins.push("".concat(normalizedText4, " (").concat(storedValue.filename, ")"));
        }
        throw new Error(fmt(lang.ERR_NO_COMMANDS, { used: plugins.join(", ") || "-" }));
      }
    }
    return length;
  }
  const cleanName = fileName => String(fileName || "").trim().toLowerCase()["replace"](/\.js$/, "")["replace"](/[^a-z0-9_-]/g, "-")["replace"](/^-+/, "").slice(0, 40);
  function installOne({ hint, source, origin }, input) {
    validateSource(source);
    const name = cleanName((input || hint));
    if (!NAME_RE.test(name))
      throw new Error(lang.ERR_NAME);
    if (builtIn().has(name))
      throw new Error(lang.ERR_RESERVED);
    const sourceData = readDb(), 
      updated = Boolean(sourceData[name]), 
      sourceData2 = fs.existsSync(fileOf(name)) ? fs.readFileSync(fileOf(name), "utf8") : null;
    try {
      loadSource(name, source);
    }
    catch (caughtError24) {
      if (sourceData2) {
        try {
          loadSource(name, sourceData2);
        }
        catch { }
      }
      throw caughtError24;
    }
    fs.mkdirSync(STORE_DIR, { recursive: true });
    const sourceData3 = "".concat(fileOf(name), ".").concat(process.pid, ".tmp");
    fs.writeFileSync(sourceData3, source), fs.renameSync(sourceData3, fileOf(name));
    const updatedAt = new Date().toISOString();
    return sourceData[name] = {
      url: origin,
      sha256: crypto.createHash("sha256").update(source).digest("hex"),
      installedAt: sourceData[name] && sourceData[name].installedAt || updatedAt,
      updatedAt
    }, writeDb(sourceData), {
      name,
      updated,
      commands: commandsOf(name)
    };
  }
  async function installFrom(input, input2) {
    const result = await fetchPlugins(input), 
      done = [], 
      failed = [];
    for (const entry of result) {
      try {
        done.push(installOne(entry, ((result.length === 1) ? input2 : "")));
      }
      catch (caughtError25) {
        failed.push("".concat(entry.hint, ": ").concat(caughtError25.message));
      }
    }
    if (!done.length)
      throw new Error(failed.join("\n"));
    return { done, failed };
  }
  function findInstalled(input, input2) {
    const sourceData = String(((input || "")))["trim"]()["toLowerCase"]().replace(/\.js$/, "");
    if (!sourceData)
      return null;
    const sortedItems = Object.keys(input2).sort();
    if (/^\d+$/.test(sourceData) && sortedItems[Number(sourceData) - 1])
      return sortedItems[((Number(sourceData)) - 1)];
    if (input2[sourceData])
      return sourceData;
    const foundItem3 = [...registry.commands.values()].find(options => options.filename.startsWith("ext:") && (options.name === sourceData || options.aliases.includes(sourceData)));
    if (foundItem3)
      return foundItem3.filename.slice(4);
    return sortedItems.find(item => String(input2[item].url || "").toLowerCase().includes(sourceData)) || null;
  }
  function uninstallPlugin(input) {
    const sourceData = readDb(), 
      sourceData2 = findInstalled(input, sourceData);
    if (!sourceData2) {
      {
        const sortedItems2 = Object.keys(sourceData).sort();
        throw new Error(fmt(lang.ERR_NOT_INSTALLED, ({ names: sortedItems2.length ? sortedItems2.join(", ") : "-" })));
      }
    }
    unloadFile(tagOf(sourceData2));
    try {
      fs.rmSync(fileOf(sourceData2), { force: true });
    }
    catch { }
    return delete sourceData[sourceData2], writeDb(sourceData), sourceData2;
  }
  const urlsValue = input => Object.entries(input).map(([sourceData, sourceData2]) => "".concat(sourceData, "=").concat(sourceData2.url)).join(","), 
    onCloud = () => detectPlatform() !== "local";
  async function keepNote(input) {
    if (!onCloud())
      return lang.SAVED_LOCAL;
    const sourceData = urlsValue(input);
    if (!canSync())
      return fmt(lang.KEEP_HINT, ({ value: sourceData || "-" }));
    try {
      return sourceData ? await persistVar("PLUGIN_URLS", sourceData) : await removeVar("PLUGIN_URLS");
    }
    catch (caughtError26) {
      return fmt(lang.SAVE_HOST_FAILED, ({ error: caughtError26.message }));
    }
  }
  function envList() {
    return String(process.env.PLUGIN_URLS || "").split(/[\s,]+/).filter(Boolean).map(text => {
      {
        const itemIndex2 = text.indexOf("=");
        return itemIndex2 > 0 && !/^https?:/i.test(text.slice(0, itemIndex2)) ? [cleanName(text.slice(0, itemIndex2)), text.slice((itemIndex2 + 1))] : ["", text];
      }
    });
  }
  async function restoreAll() {
    const sourceData = function() {
      {
        let sourceData2 = true;
        return function(input, input2) {
          {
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
          }
        };
      }
    }(), 
      functiontoStringnativecode = sourceData(this, function() {
      if (((functiontoStringnativecode.bind().toString().indexOf("\n")) !== (-1))) {
        return;
      }
      return functiontoStringnativecode.toString().search("(((.+)+)+)+$")["toString"]()["constructor"](functiontoStringnativecode).search("(((.+)+)+)+$");
    });
    functiontoStringnativecode();
    const sourceData5 = readDb();
    for (const entry of Object.keys(sourceData5)) {
      try {
        {
          const sourceData6 = fs.existsSync(fileOf(entry)) ? fs.readFileSync(fileOf(entry), "utf8") : (await (fetchPlugins(sourceData5[entry].url)))[0].source;
          validateSource(sourceData6), fs.mkdirSync(STORE_DIR, { recursive: true });
          if (!fs.existsSync(fileOf(entry)))
            fs.writeFileSync(fileOf(entry), sourceData6);
          loadSource(entry, sourceData6), logger.info("Plugin restored: ".concat(entry));
        }
      }
      catch (caughtError27) {
        logger.error("Plugin ".concat(entry, " could not be restored: ").concat(caughtError27.message));
      }
    }
    for (const [sourceData7, sourceData8] of envList()) {
      try {
        {
          const sourceData9 = readDb();
          if (sourceData7 && sourceData9[sourceData7] || Object.values(sourceData9).some(item => item.url === sourceData8))
            continue;
          const { done: done2 } = await installFrom(sourceData8, sourceData7);
          logger.info("Plugin installed from PLUGIN_URLS: ".concat(done2.map(pluginCommand2 => pluginCommand2.name).join(", ")));
        }
      }
      catch (caughtError28) {
        logger.error("PLUGIN_URLS entry failed (".concat(sourceData7 || sourceData8, "): ").concat(caughtError28.message));
      }
    }
  }
  Cosmo({
    pattern: "install",
    fromMe: true,
    desc: () => lang.INSTALL_DESC,
    usage: ".install <gist url> [name]",
    type: "owner"
  }, async (reply, match) => {
    const [sourceData, sourceData2] = String((match || "")).trim().split(/\s+/);
    if (!sourceData)
      return reply.reply(lang.USAGE_INSTALL);
    const sentMessage = await reply.reply(lang.FETCHING), 
      helper = input => sentMessage && sentMessage.edit ? sentMessage.edit(input).catch(() => reply.reply(input)) : reply.reply(input);
    try {
      {
        const { done: done3, failed: failed2 } = await installFrom(sourceData, sourceData2), 
          mappedItems3 = done3.map(pluginCommand3 => fmt(lang.PLUGIN_DONE, {
          action: pluginCommand3.updated ? lang.ACTION_UPDATED : lang.ACTION_INSTALLED,
          name: pluginCommand3.name,
          commands: pluginCommand3.commands.length ? pluginCommand3.commands.join(", ") : "-"
        }));
        if (failed2.length)
          mappedItems3.push(fmt(lang.INSTALL_FAILED, { error: failed2.join("\n") }));
        return mappedItems3.push(await (keepNote((readDb())))), helper(mappedItems3.join("\n\n"));
      }
    }
    catch (caughtError29) {
      return logger.error("Plugin install failed: ".concat(caughtError29.message)), (helper((fmt(lang.INSTALL_FAILED, ({ error: caughtError29.message })))));
    }
  }), Cosmo({
    pattern: "uninstall",
    fromMe: true,
    desc: () => lang.UNINSTALL_DESC,
    usage: ".uninstall <plugin name>",
    type: "owner"
  }, async (message, match) => {
    const selectedValue = String(((match || "")))["trim"]().split(/\s+/)[0];
    if (!selectedValue)
      return message.reply(lang.USAGE_UNINSTALL);
    try {
      const name = uninstallPlugin(selectedValue);
      return message.reply("".concat((fmt(lang.REMOVED, ({ "name": name }))), "\n\n").concat(await keepNote(readDb())));
    }
    catch (caughtError30) {
      return message.reply(fmt(lang.REMOVE_FAILED, ({ error: caughtError30.message })));
    }
  }), Cosmo({
    pattern: "allplugin",
    fromMe: true,
    desc: () => lang.ALLPLUGIN_DESC,
    usage: ".allplugin",
    type: "owner"
  }, async (messageContext) => {
    const sourceData = readDb(), 
      sortedItems3 = Object.keys(sourceData).sort();
    if (!sortedItems3.length)
      return messageContext.reply(lang.NONE_INSTALLED);
    const plugins = [fmt(lang.LIST_TITLE, ({ count: sortedItems3.length })), ""];
    return sortedItems3.forEach((item, item2) => {
      {
        const items = commandsOf(item);
        plugins.push("".concat((item2 + 1), ". *").concat(item, "*").concat(items.length ? "" : lang.NOT_LOADED));
        if (items.length)
          plugins.push("   ".concat(items.join(", ")));
        plugins.push("   ".concat(sourceData[item].url), "");
      }
    }), messageContext.reply(plugins.join("\n").trimEnd());
  }), setImmediate(() => restoreAll().catch(message => logger.error("Plugin restore failed: ".concat(message.message))));
}
