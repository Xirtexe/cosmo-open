"use strict";
const permissions = ((() => {
  const value13 = require("../../config"), 
    logger = require("../utils/utils").logger, 
    map = new Map(), 
    map2 = new Map(), 
    digitsOf = input => String(input).split("@")[0].split(":")[0];
  async function resolveSudoLids(input) {
    for (const entry of value13.SUDO) {
      try {
        const [item] = await input.onWhatsApp(entry);
        if (item && item.lid) {
          {
            const sourceData = digitsOf(item.lid);
            map2.set(entry, sourceData), map.set(sourceData, entry), logger.info("Resolved owner number to LID");
          }
        }
      }
      catch (caughtError2) {
        logger.warn("Could not resolve owner LID:", caughtError2.message);
      }
    }
  }
  function senderDigits(key) {
    {
      const set = new Set(), 
        helper = input => {
        {
          if (input)
            set.add(((digitsOf(input))));
        }
      }, 
        jid = key.key || {};
      return [
        jid.participant,
        jid.remoteJid,
        jid.participantAlt,
        jid.remoteJidAlt,
        jid.senderPn,
        jid.participantPn
      ].forEach(helper), set;
    }
  }
  async function isOwner(client, environmentVariable) {
    {
      if (environmentVariable.key.fromMe)
        return true;
      const items = value13.SUDO;
      if (!items.length)
        return false;
      for (const entry of senderDigits(environmentVariable)) {
        if (items.includes(entry))
          return true;
        if (map.has(entry) && items.includes(map.get(entry)))
          return true;
      }
      const senderJid = environmentVariable.key.participant || environmentVariable.key.remoteJid;
      if (senderJid && senderJid.endsWith("@lid") && client.signalRepository?.lidMapping?.getPNForLID)
        try {
          const result = await client.signalRepository.lidMapping.getPNForLID(senderJid);
          if (result) {
            {
              const sourceData = digitsOf(result);
              map.set(digitsOf(senderJid), sourceData);
              if (items.includes(sourceData))
                return true;
            }
          }
        }
        catch { }
      return false;
    }
  }
  async function canUse(input, input2) {
    {
      if ((value13.MODE !== "private"))
        return true;
      return isOwner(input, input2);
    }
  }
  return {
    isOwner,
    canUse,
    resolveSudoLids,
    digitsOf,
    senderDigits
  };
})()), 
  group = ((() => {
  const isGroup = input => input.endsWith("@g.us"), 
    send = (sock, chatJid, quoted, text, sendOptions = {}) => sock.sendMessage(chatJid, { text, ...sendOptions }, { quoted }), 
    { istTime } = require("../utils/utils"), 
    timeNow = () => istTime(), 
    numberOf = text => text.split("@")[0].split(":")[0];
  function getTarget(message, input) {
    {
      const mentionedJids = message?.message?.extendedTextMessage?.contextInfo;
      if (mentionedJids?.mentionedJid?.[0])
        return mentionedJids.mentionedJid[0];
      if (mentionedJids?.participant)
        return mentionedJids.participant;
      if (input?.[0]) {
        const sourceData = input[0].replace(/[^\d]/g, "");
        if (sourceData)
          return "".concat(sourceData, "@s.whatsapp.net");
      }
      return null;
    }
  }
  async function verifyAdmin(client, input, environmentVariable) {
    {
      if (environmentVariable.key.fromMe)
        return true;
      if (await permissions.isOwner(client, environmentVariable))
        return true;
      try {
        {
          const result = await client.groupMetadata(input), 
            sourceData = permissions.senderDigits(environmentVariable);
          return sourceData.delete(permissions.digitsOf(input)), result.participants.some(service => {
            {
              if (!service.admin)
                return false;
              return [service.id, service.lid, service.phoneNumber].filter(Boolean).some(item => sourceData.has(permissions.digitsOf(item)));
            }
          });
        }
      }
      catch {
        return false;
      }
    }
  }
  return {
    isGroup,
    send,
    timeNow,
    numberOf,
    getTarget,
    verifyAdmin
  };
})());
module.exports = { ...permissions, ...group };
