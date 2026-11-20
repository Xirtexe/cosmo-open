"use strict";
const context = ((() => {
  const items = [
    "extendedTextMessage",
    "imageMessage",
    "videoMessage",
    "documentMessage",
    "audioMessage",
    "stickerMessage",
    "buttonsResponseMessage",
    "listResponseMessage"
  ];
  function getMessageContextInfo(message) {
    {
      const sourceData = message.message || {};
      for (const messageType of items) {
        if (sourceData[messageType]?.contextInfo)
          return sourceData[messageType].contextInfo;
      }
      return null;
    }
  }
  function extractMessageText(mediaMessage) {
    if (!mediaMessage)
      return "";
    return mediaMessage.conversation || mediaMessage.extendedTextMessage?.text || mediaMessage.imageMessage?.caption || mediaMessage.videoMessage?.caption || mediaMessage.documentMessage?.caption || "";
  }
  function createMessageContext({ sock, msg, text = "", args = [], body = "", prefix = "", plugins, match, command }) {
    {
      const jid = msg.key.remoteJid, 
        mentionedJids = getMessageContextInfo(msg), 
        attachEditMethod = key => {
        if (key && key.key) {
          Object.defineProperty(key, "edit", {
            enumerable: false,
            value: messageText => sock.sendMessage(jid, { text: messageText, edit: key.key })
          });
        }
        return key;
      }, 
        toMessageContent = messageContent => typeof messageContent === "string" ? { text: messageContent } : messageContent, 
        messageContext = {
        sock,
        client: sock,
        jid,
        msg,
        key: msg.key,
        text,
        args,
        body,
        match: match === undefined ? body : match,
        command,
        prefix,
        plugins,
        pushName: msg.pushName || "",
        sender: msg.key.participant || msg.key.remoteJid,
        isGroup: String(jid).endsWith("@g.us"),
        fromMe: !!msg.key.fromMe,
        mention: mentionedJids?.mentionedJid || [],
        reply_message: mentionedJids?.quotedMessage ? {
          id: mentionedJids.stanzaId,
          sender: mentionedJids.participant,
          message: mentionedJids.quotedMessage,
          text: extractMessageText(mentionedJids.quotedMessage)
        } : null,
        reply: async (chatJid, chatJid2 = {}) => attachEditMethod(await sock.sendMessage(jid, toMessageContent(chatJid), { quoted: msg, ...chatJid2 })),
        send: async (chatJid3, chatJid4 = {}) => attachEditMethod(await sock.sendMessage(jid, toMessageContent(chatJid3), chatJid4)),
        react: reaction => sock.sendMessage(jid, { react: { text: reaction, key: msg.key } })
      };
      return messageContext;
    }
  }
  return { createContext: createMessageContext };
})()), 
  dispatcher = ((() => {
  const { getString, fmt } = require("../lang/lang"), 
    { findMenu, languageList, applyLanguage } = require("../lang/lang"), 
    { handleReplyMenu } = require("./menu"), 
    systemStrings = getString("system"), 
    config = require("../../config"), 
    registry = require("../commands/registry"), 
    logger = require("../utils/utils").logger, 
    { isOwner } = require("../helpers/access"), 
    { createContext: createMessageContext2 } = context, 
    { unwrapMessage } = require("../utils/utils"), 
    startupTimestamp = Date.now();
  function extractMessageText2(message) {
    {
      const messageContent = message.message;
      if (!messageContent)
        return "";
      return messageContent.conversation || messageContent.extendedTextMessage?.text || messageContent.imageMessage?.caption || messageContent.videoMessage?.caption || messageContent.documentMessage?.caption || "";
    }
  }
  function getPrefixInfo() {
    const text = String((config.PREFIX ?? ".")), 
      isNull = (text.toLowerCase() === "null"), 
      pluginLoadOrder = isNull ? [""] : [...text].filter(Boolean);
    return {
      isNull,
      list: pluginLoadOrder.length ? pluginLoadOrder : ["."],
      display: isNull ? "" : pluginLoadOrder[0] || "."
    };
  }
  function stripPrefix(text, prefixInfo) {
    if (prefixInfo.isNull)
      return text;
    const foundItem = prefixInfo.list.find(item => text.startsWith(item));
    return (foundItem === undefined) ? null : text.slice(foundItem.length);
  }
  async function handleLanguageSelection(client, quoted, languageSelection, chatJid5, sender) {
    const id = quoted.message?.extendedTextMessage?.["contextInfo"]?.stanzaId;
    if (!id || !/^\d{1,2}$/.test(languageSelection))
      return false;
    const menuEntry = findMenu(({
      id,
      chat: chatJid5,
      sender
    }));
    if (!menuEntry)
      return false;
    const environmentVariable = languageList()[((Number(languageSelection)) - 1)];
    if (!environmentVariable)
      return await client.sendMessage(chatJid5, { text: systemStrings.INVALID_LANGUAGE_SELECTION }, { quoted }), true;
    const { text } = await applyLanguage(environmentVariable.key);
    return await client.sendMessage(chatJid5, { text }, { quoted }), true;
  }
  async function executeCommand(client, msg2, options, commandOptions) {
    const sourceData = createMessageContext2({
      sock: client,
      msg: msg2,
      plugins: registry.commands,
      ...commandOptions
    });
    try {
      await options.run(sourceData);
    }
    catch (caughtError5) {
      logger.error("Command \"".concat(options.name, "\" (").concat(options.filename, ") failed:"), caughtError5.message), await client.sendMessage(sourceData.jid, { "text": (fmt(systemStrings.FAILED, ({ "v1": options.name, "v2": logger.redact(caughtError5.message).slice(0, 200) }))) }, { "quoted": msg2 }).catch(() => { });
    }
  }
  async function handleMessage(client, environmentVariable, eventType13) {
    if (!environmentVariable.message || (environmentVariable.key.remoteJid === "status@broadcast"))
      return;
    const msg3 = {
      ...environmentVariable,
      message: unwrapMessage(environmentVariable.message, ["ephemeralMessage", "documentWithCaptionMessage"])
    }, 
      sourceData = Number(msg3.messageTimestamp) || 0;
    if (eventType13 === "append" && (!msg3.key.fromMe || !sourceData || (((sourceData * 1000)) < startupTimestamp))) {
      return;
    }
    if (sourceData && (((sourceData * 1000)) < (startupTimestamp - 10000)))
      return;
    const messageText = extractMessageText2(msg3).trim();
    if (!messageText)
      return;
    const chatJid6 = msg3.key.remoteJid, 
      senderJid = msg3.key.participant || msg3.key.remoteJid, 
      messagePrefixInfo = getPrefixInfo(), 
      result = await isOwner(client, msg3), 
      isPrivateMode = (config.MODE === "private") && !result;
    if (!isPrivateMode) {
      const result2 = await handleLanguageSelection(client, msg3, messageText, chatJid6, senderJid);
      if (result2)
        return;
      const result3 = await handleReplyMenu(client, msg3, messageText, chatJid6, senderJid, (() => createMessageContext2({
        sock: client,
        msg: msg3,
        text: messageText,
        prefix: messagePrefixInfo.display,
        plugins: registry.commands
      })));
      if (result3)
        return;
    }
    for (const filename of registry.events.message) {
      try {
        await filename.run(createMessageContext2({
          sock: client,
          msg: msg3,
          text: messageText,
          prefix: messagePrefixInfo.display,
          plugins: registry.commands
        }), messageText, client);
      }
      catch (caughtError6) {
        logger.error("Message handler (".concat(filename.filename, ") error:"), caughtError6.message);
      }
    }
    if (isPrivateMode)
      return;
    const triggeredCommand = registry.findTrigger(messageText);
    if (triggeredCommand) {
      if (triggeredCommand.ownerOnly && !result)
        return;
      const body = messageText.slice(triggeredCommand.trigger.length).trim();
      return executeCommand(client, msg3, triggeredCommand, {
        text: messageText,
        args: [],
        body,
        match: body,
        prefix: messagePrefixInfo.display,
        command: triggeredCommand.name
      });
    }
    const commandText = stripPrefix(messageText, messagePrefixInfo);
    if ((commandText === (null)))
      return;
    const resolvedPath = registry.resolve(commandText);
    if (!resolvedPath)
      return;
    const { entry: commandEntry } = resolvedPath;
    if (commandEntry.ownerOnly && !result) {
      await client.sendMessage(chatJid6, { "text": systemStrings.ACCESS_DENIED_THIS_COMMAND_IS }, { "quoted": msg3 }).catch(() => { });
      return;
    }
    return executeCommand(client, msg3, commandEntry, ({
      text: messageText,
      args: resolvedPath.args,
      body: resolvedPath.body,
      match: resolvedPath.match,
      prefix: messagePrefixInfo.display,
      command: resolvedPath.command
    }));
  }
  async function handleUpsert(input, { messages, type }) {
    {
      if (type !== "notify" && type !== "append")
        return;
      for (const message of messages) {
        try {
          await handleMessage(input, message, type);
        }
        catch (caughtError7) {
          logger.error("Message handling error:", caughtError7.message);
        }
      }
    }
  }
  return {
    handleUpsert,
    handleMessage,
    prefixInfo: getPrefixInfo,
    getText: extractMessageText2
  };
})()), 
  loader = ((() => {
  const fs = require("fs"), 
    pathModule = require("path"), 
    registry2 = require("../commands/registry"), 
    error5 = require("../utils/utils").logger, 
    pluginDirectory = pathModule.join(__dirname, "..", "..", "plugins"), 
    pluginLoadOrder = [
    "core",
    "media",
    "downloader",
    "ai",
    "games",
    "group",
    "owner",
    "eval"
  ], 
    set = new Set();
  function getPluginFiles(directoryPath) {
    const filteredItems = fs.readdirSync(directoryPath).filter(text => text.endsWith(".js") && !text.startsWith("_")), 
      helper = pluginFileName => {
      {
        const loadOrderIndex = pluginLoadOrder.indexOf(pluginFileName.replace(/\.js$/, ""));
        return ((loadOrderIndex === ((-1)))) ? pluginLoadOrder.length : loadOrderIndex;
      }
    };
    return filteredItems.sort((firstFileName, secondFileName) => helper(firstFileName) - helper(secondFileName) || firstFileName.localeCompare(secondFileName));
  }
  function registerPluginCommands(pluginCommands, pluginFileName2) {
    const pluginCommandList = Array.isArray(pluginCommands) ? pluginCommands : [pluginCommands];
    let registeredCount = 0;
    for (const entry of pluginCommandList) {
      if (!entry || ((typeof entry.name) !== "string") || ((typeof entry.run) !== "function"))
        continue;
      registry2.Cosmo({
        pattern: entry.name,
        alias: entry.aliases,
        fromMe: !!entry.ownerOnly,
        desc: entry.desc,
        usage: entry.usage,
        type: entry.category || pathModule.basename(pluginFileName2, ".js"),
        trigger: entry.trigger
      }, commandContext => entry.run(commandContext)), registeredCount++;
    }
    return registeredCount;
  }
  function loadPlugins({ dir = pluginDirectory } = {}) {
    const loadSummary = {
      files: 0,
      failed: [],
      commands: 0
    };
    if (!fs.existsSync(dir))
      return error5.warn("Plugin directory not found: ".concat(dir)), loadSummary;
    for (const file of getPluginFiles(dir)) {
      const filePath = pathModule.join(dir, file);
      if (set.has(filePath))
        continue;
      const size = registry2.commands.size;
      registry2.setCurrentFile(file);
      try {
        const sourceData = require(filePath);
        sourceData && (Array.isArray(sourceData) || ((typeof sourceData.run) === "function")) && registerPluginCommands(sourceData, file);
        set.add(filePath), loadSummary.files++;
        const addedCommandCount = (registry2.commands.size - size);
        if (!addedCommandCount)
          error5.warn("Plugin ".concat(file, " loaded but registered no commands."));
      }
      catch (caughtError8) {
        (loadSummary.failed.push({ file, error: caughtError8.message }), error5.error("Failed to load plugin ".concat(file, ": ").concat(caughtError8.message)));
      }
      finally {
        registry2.setCurrentFile(null);
      }
    }
    return loadSummary.commands = registry2.commands.size, error5.info(("Loaded ".concat(loadSummary.commands, " commands from ").concat(loadSummary.files, " plugin files") + (loadSummary.failed.length ? " (".concat(loadSummary.failed.length, " failed)") : "")) + "."), loadSummary;
  }
  return {
    loadPlugins,
    PLUGIN_DIR: pluginDirectory,
    LOAD_ORDER: pluginLoadOrder
  };
})());
module.exports = {
  ...context,
  ...dispatcher,
  ...loader
};
