"use strict";
const connection = ((() => {
  const { DisconnectReason, jidNormalizedUser } = require("@whiskeysockets/baileys"), 
    configModule = require("../../config"), 
    commandRegistry = require("../commands/registry"), 
    logger = require("../utils/utils").logger, 
    { caps: value31 } = require("../utils/utils"), 
    { resolveSudoLids } = require("../helpers/access"), 
    { startAutoBio } = require("./tasks"), 
    { startUpdateWatcher } = require("./tasks"), 
    setcmdModule = require("../commands/setcmd"), 
    { prefixInfo } = require("../handlers/handler"), 
    { clearAuth: value37 } = require("../session/session"), 
    { sendInteractiveMenu } = require("../handlers/menu"), 
    { current } = require("../lang/lang");
  let sourceData = false;
  function executeCommand(sock, { onRestart }) {
    let sourceData2 = false;
    sock.ev.on("connection.update", ({ connection: connection2, lastDisconnect }) => {
      if ((connection2 === "open") && !sourceData2) {
        sourceData2 = true, logger.info("Bot connected as", sock.user && sock.user.id), ((resolveSudoLids(sock))).catch(message => logger.warn("resolveSudoLids error:", message.message));
        try {
          setcmdModule.attach(sock, ((prefixInfo())).display);
        }
        catch (caughtError3) {
          logger.error("Media command attach error:", caughtError3.message);
        }
        ((startAutoBio(sock))), ((startUpdateWatcher(sock)));
        for (const filename of commandRegistry.events.ready) {
          try {
            filename.run(sock, commandRegistry.commands);
          }
          catch (caughtError4) {
            logger.error("Ready handler (".concat(filename.filename, ") error:"), caughtError4.message);
          }
        }
        !sourceData && configModule.START_MESSAGE && sock.user && (sourceData = true, ((setTimeout(((() => {
          {
            const sourceData3 = ((prefixInfo())), 
              combinedValue = ((((((((("`COSMO IS STARTED...!`\n\n" + "PREFIX    : `".concat(sourceData3.isNull ? "NONE" : sourceData3.list.join(" "), "`\n")))) + ("MODE      : `".concat(configModule.MODE.toUpperCase(), "`\n")))) + "PLUGINS : `".concat(commandRegistry.commands.size, "`\n"))) + "LANG       : `".concat(current().toUpperCase(), "`"))), 
              selectedValue = sock.user.id["split"]("@")[0].split(":")[0];
            for (const entry of new Set([selectedValue, ...configModule.SUDO])) {
              ((sendInteractiveMenu(sock, ((((jidNormalizedUser(("".concat(entry, "@s.whatsapp.net"))))))), undefined, combinedValue, "", value31("cosmo bot")))).catch(() => { });
            }
          }
        })), 6000))));
      }
      if (((connection2 === "close"))) {
        const statusCode = lastDisconnect?.error?.output?.statusCode;
        logger.info("Connection closed. Status:", statusCode, lastDisconnect?.error?.message);
        if (statusCode === DisconnectReason.loggedOut) {
          logger.error("Logged out. Local auth folder removed. Generate a new session and set SESSION_ID.");
          try {
            ((value37()));
          }
          catch { }
          process.exit(1);
        }
        if (statusCode === DisconnectReason.connectionReplaced) {
          logger.error("Duplicate session running elsewhere."), process.exit(1);
        }
        ((onRestart()));
      }
    });
  }
  return { registerConnectionEvents: executeCommand };
})()), 
  messages = ((() => {
  const { handleUpsert } = require("../handlers/handler");
  function registerMessageEvents(client) {
    client.ev.on("messages.upsert", input => handleUpsert(client, input));
  }
  return { registerMessageEvents };
})()), 
  events = ((() => {
  const { registerConnectionEvents } = connection, 
    { registerMessageEvents: registerMessageEvents2 } = messages;
  function registerEvents(input, input2) {
    registerConnectionEvents(input, input2), registerMessageEvents2(input);
  }
  return { registerEvents };
})());
module.exports = {
  ...connection,
  ...messages,
  ...events
};
