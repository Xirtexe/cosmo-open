"use strict";
const { Cosmo, mode } = require(".."), 
  { getString, fmt } = require("../lang/lang"), 
  lang = getString("kit"), 
  PREFIX_HINT = ".";
function register(type, value) {
  for (const entry of value) {
    const [item, desc, sourceData, sourceData2, sourceData3 = {}] = entry, 
      [pattern, ...alias] = item.split("|"), 
      isValid = /</.test((sourceData || ""));
    Cosmo({
      pattern,
      alias,
      fromMe: sourceData3.owner ? true : sourceData3.open ? false : mode,
      desc,
      usage: "".concat(PREFIX_HINT).concat(pattern).concat(sourceData ? (" " + sourceData) : ""),
      type
    }, async (replyMessage) => {
      const { sock, jid, msg, args, body } = replyMessage, 
        sourceData4 = replyMessage.reply_message?.text || "", 
        input = body || sourceData4 || "".trim(), 
        reply = chatJid => replyMessage.reply(chatJid);
      if (sourceData3.group && !replyMessage.isGroup)
        return reply(lang.GROUP_ONLY);
      if (isValid && !input)
        return (reply(((fmt(lang.USAGE, ({
          command: "".concat(PREFIX_HINT).concat(pattern, " ").concat(sourceData),
          desc: typeof desc === "function" ? desc() : desc
        }))))));
      const result = await sourceData2({
        m: replyMessage,
        sock,
        jid,
        msg,
        args,
        body,
        input,
        sender: replyMessage.sender,
        isGroup: replyMessage.isGroup,
        reply
      });
      if (result === undefined || (result === (null)) || (result === ""))
        return;
      return reply(result);
    });
  }
}
const pick = items => items[Math.floor(Math.random() * items.length)], 
  has = (input, input2) => Object.prototype.hasOwnProperty.call(input, input2);
module.exports = {
  register,
  pick,
  has
};
