"use strict";
const logger = require("../utils/utils").logger, 
  config = require("../../config"), 
  commands = new Map(), 
  aliasMap = new Map(), 
  regexCommands = [], 
  events = { message: [], ready: [] }, 
  state = { currentFile: null }, 
  SIMPLE_NAME = /^[^\s\\^$.*+?()[\]{}|]+$/u, 
  norm = value => String(value).trim().toLowerCase(), 
  mode = () => config.MODE === "private", 
  resolveFromMe = modeValue => typeof modeValue === "function" ? !!modeValue() : !!modeValue;
function removeEntry(pluginCommand) {
  commands.delete(pluginCommand.name);
  for (const [item, sourceData] of aliasMap)
    if (sourceData === pluginCommand.name)
      aliasMap.delete(item);
  const commandIndex = regexCommands.indexOf(pluginCommand);
  if ((commandIndex !== (-1)))
    regexCommands.splice(commandIndex, 1);
}
function Cosmo(registrationOptions, handler) {
  if (!registrationOptions || typeof registrationOptions !== "object")
    throw new TypeError("Cosmo(options, handler): options must be an object");
  if (((typeof handler) !== "function"))
    throw new TypeError("Cosmo(".concat(registrationOptions.pattern || registrationOptions.on || "?", "): handler must be a function"));
  const filename = registrationOptions.filename || null || "runtime";
  if (registrationOptions.on) {
    const eventName = norm(registrationOptions.on);
    if (!events[eventName])
      throw new TypeError("Cosmo: unsupported event \"".concat(registrationOptions.on, "\""));
    return events[eventName].push({ filename, run: handler }), null;
  }
  const { pattern } = registrationOptions;
  let commandName = registrationOptions.name ? norm(registrationOptions.name) : null, 
    commandRegex = null;
  if ((pattern instanceof RegExp))
    commandRegex = new RegExp(pattern.source, pattern.flags.includes("i") ? pattern.flags : "".concat(pattern.flags, "i")), commandName = commandName || (pattern.source.match(/^\^?([\p{L}\p{N}_-]+)/u) || [])[1]?.toLowerCase() || null;
  else {
    if (((typeof pattern) === "string") && pattern.trim()) {
      const text = pattern.trim();
      SIMPLE_NAME.test(text) ? commandName = commandName || text.toLowerCase() : (commandRegex = new RegExp("^(?:".concat(text, ")$"), "is"), commandName = commandName || (text.match(/^\^?([\p{L}\p{N}_-]+)/u) || [])[1]?.toLowerCase() || null);
    }
    else {
      if (!registrationOptions.trigger)
        throw new TypeError("Cosmo: \"pattern\" (string or RegExp) is required");
    }
  }
  if (!commandName)
    throw new TypeError("Cosmo: cannot derive a command name from pattern ".concat(String(pattern), "; pass \"name\""));
  const existingCommand = commands.get(commandName);
  if (existingCommand) {
    if (existingCommand.filename !== filename) {
      return logger.warn("Duplicate command \"".concat(commandName, "\" in ").concat(filename, " ignored (already registered by ").concat(existingCommand.filename, ").")), existingCommand;
    }
    removeEntry(existingCommand);
  }
  const aliases = Array.isArray(registrationOptions.alias) ? registrationOptions.alias : registrationOptions.alias ? [registrationOptions.alias] : [], 
    commandEntry = {
    name: commandName,
    pattern: pattern ?? null,
    regex: commandRegex,
    aliases: [],
    get desc() {
      const desc = registrationOptions.desc;
      return (((typeof desc) === "function") ? desc() : desc) || "";
    },
    usage: registrationOptions.usage || "",
    type: registrationOptions.type || "misc",
    category: String((registrationOptions.type || "misc")).toUpperCase(),
    fromMe: (registrationOptions.fromMe === undefined) ? false : registrationOptions.fromMe,
    trigger: registrationOptions.trigger || null,
    hidden: !!registrationOptions.hidden,
    filename,
    get ownerOnly() {
      return resolveFromMe(this.fromMe);
    },
    run: client => handler(client, client.match, client.client || client.sock)
  };
  for (const alias of aliases) {
    {
      const normalizedAlias = norm(alias);
      if (!normalizedAlias || (normalizedAlias === commandName))
        continue;
      if (aliasMap.has(normalizedAlias) || commands.has(normalizedAlias)) {
        {
          logger.warn("Alias \"".concat(normalizedAlias, "\" of \"").concat(commandName, "\" skipped: already in use."));
          continue;
        }
      }
      aliasMap.set(normalizedAlias, commandName), commandEntry.aliases.push(normalizedAlias);
    }
  }
  commands.set(commandName, commandEntry);
  if (commandRegex)
    regexCommands.push(commandEntry);
  return commandEntry;
}
function resolve(commandText) {
  const normalizedCommandText = String(commandText || "").trim();
  if (!normalizedCommandText)
    return null;
  const [commandToken, ...args] = normalizedCommandText.split(/\s+/), 
    normalizedCommandName = commandToken.toLowerCase(), 
    commandBody = normalizedCommandText.slice(commandToken.length).trim(), 
    existingCommand2 = commands.get(aliasMap.get(normalizedCommandName) || normalizedCommandName);
  if (existingCommand2 && !existingCommand2.regex)
    return {
      entry: existingCommand2,
      command: normalizedCommandName,
      body: commandBody,
      match: commandBody,
      args
    };
  for (const regexCommandEntry of regexCommands) {
    const regexMatch = regexCommandEntry.regex.exec(normalizedCommandText);
    if (regexMatch)
      return {
        entry: regexCommandEntry,
        command: normalizedCommandName,
        body: commandBody,
        match: regexMatch,
        args
      };
  }
  return null;
}
function findTrigger(commandText2) {
  for (const commandEntry2 of commands.values()) {
    if (commandEntry2.trigger && commandText2.startsWith(commandEntry2.trigger))
      return commandEntry2;
  }
  return null;
}
function setCurrentFile(fileName) {
  state.currentFile = fileName;
}
module.exports = {
  Cosmo,
  mode,
  commands,
  aliasMap,
  events,
  resolve,
  findTrigger,
  setCurrentFile
};
