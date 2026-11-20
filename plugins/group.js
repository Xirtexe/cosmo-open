"use strict";
{
  const { getString, fmt } = require("../lib/lang/lang"), 
    lang = getString("group"), 
    { Cosmo, mode } = require("../lib"), 
    { istDate } = require("../lib/utils/utils"), 
    helpers = require("../lib/helpers/access"), 
    { isGroup, timeNow, numberOf } = helpers, 
    sharp = require("sharp"), 
    { downloadContentFromMessage } = require("@whiskeysockets/baileys"), 
    italic = value => String(value).split("\n").map(item => {
    const trimmedText = item.trim();
    if (!trimmedText)
      return "";
    return /https?:\/\//.test(trimmedText) ? trimmedText : "_".concat(trimmedText, "_");
  }).join("\n"), 
    send = (client, chatJid, quotedMessage, messageText, sendOptions) => helpers.send(client, chatJid, quotedMessage, italic(messageText), sendOptions);
  Cosmo({
    pattern: "setdesc",
    fromMe: true,
    desc: () => lang.SETDESC_DESC,
    type: "group"
  }, async (messageContext) => {
    const { sock, jid, msg, args } = messageContext;
    if (!isGroup(jid))
      return send(sock, jid, msg, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN);
    const text = args.join(" ").trim();
    if (!text)
      return send(sock, jid, msg, lang.USAGE_SETDESC_NEW_GROUP);
    try {
      await sock.groupUpdateDescription(jid, text), await send(sock, jid, msg, fmt(lang.GROUP_DESCRIPTION_UPDATED, { description: text }));
    }
    catch (caughtError17) {
      console.error("Set Description Error:", caughtError17), await send(sock, jid, msg, lang.FAILED_TO_UPDATE_DESCRIPTION_MAKE);
    }
  }), Cosmo({
    pattern: "setname",
    fromMe: true,
    desc: () => lang.SETNAME_DESC,
    type: "group"
  }, async (messageContext) => {
    const { sock, jid, msg: msg2, args } = messageContext;
    if (!isGroup(jid))
      return send(sock, jid, msg2, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN);
    const name = args.join(" ").trim();
    if (!name)
      return send(sock, jid, msg2, lang.USAGE_SETNAME_NEW_GROUP_NAME);
    try {
      await sock.groupUpdateSubject(jid, name), await send(sock, jid, msg2, fmt(lang.GROUP_NAME_UPDATED, { name }));
    }
    catch (caughtError18) {
      console.error("Set Name Error:", caughtError18), await send(sock, jid, msg2, lang.FAILED_TO_CHANGE_GROUP_NAME_VERIFY);
    }
  }), Cosmo({
    pattern: "invite",
    fromMe: true,
    desc: () => lang.INVITE_DESC,
    type: "group"
  }, async (messageContext) => {
    const { sock, jid, msg: msg3 } = messageContext;
    if (!isGroup(jid))
      return send(sock, jid, msg3, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN_2);
    try {
      const result = await sock.groupInviteCode(jid);
      await (send(sock, jid, msg3, ((fmt(lang.GROUP_INVITE_LINK_HTTPS_CHAT, ({ code: result, v2: timeNow() }))))));
    }
    catch (caughtError19) {
      console.error("INVITE ERROR:", caughtError19), await send(sock, jid, msg3, lang.FAILED_TO_GET_INVITE_LINK_ENSURE);
    }
  }), Cosmo({
    pattern: "delpp",
    fromMe: true,
    desc: () => lang.DELPP_DESC,
    type: "group"
  }, async (messageContext) => {
    const { sock, jid, msg: msg4 } = messageContext;
    if (!isGroup(jid))
      return send(sock, jid, msg4, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN);
    try {
      await sock.removeProfilePicture(jid), await send(sock, jid, msg4, lang.GROUP_PROFILE_PICTURE_REMOVED);
    }
    catch (caughtError20) {
      console.error("DELPP ERROR:", caughtError20), await send(sock, jid, msg4, lang.FAILED_TO_REMOVE_GROUP_PROFILE);
    }
  }), Cosmo({
    pattern: "gpp",
    fromMe: true,
    desc: () => lang.GPP_DESC,
    type: "group"
  }, async (messageContext) => {
    const { sock, jid, msg: msg5 } = messageContext;
    if (!isGroup(jid))
      return send(sock, jid, msg5, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN);
    try {
      {
        const mediaMessage = msg5.message?.extendedTextMessage?.["contextInfo"]?.quotedMessage, 
          sourceData = mediaMessage?.imageMessage || msg5.message?.imageMessage;
        if (!sourceData)
          return send(sock, jid, msg5, lang.REPLY_TO_AN_IMAGE_TO_SET_AS_GROUP);
        const result = await downloadContentFromMessage(sourceData, "image"), 
          items = [];
        for await (const entry of result)
          items.push(entry);
        const sourceData2 = Buffer.concat(items), 
          result2 = await sharp(sourceData2).metadata(), 
          width = Math.max(result2.width || 800, result2.height || 800), 
          result3 = await sharp(({
          "create": {
            "width": width,
            "height": width,
            "channels": 4,
            "background": {
              "r": 0,
              "g": 0,
              "b": 0,
              "alpha": 0
            }
          }
        }))["composite"]([{
          "input": await sharp(sourceData2).rotate().resize(width, width, { "fit": "contain" })["png"]()["toBuffer"](),
          "gravity": "center"
        }])["png"]().toBuffer();
        await sock.updateProfilePicture(jid, result3), await send(sock, jid, msg5, lang.GROUP_PROFILE_PICTURE_UPDATED);
      }
    }
    catch (caughtError21) {
      console.error("GPP ERROR:", caughtError21), await send(sock, jid, msg5, lang.FAILED_TO_UPDATE_GROUP_PROFILE);
    }
  }), Cosmo({
    pattern: "announce",
    fromMe: true,
    desc: () => lang.ANNOUNCE_DESC,
    type: "group"
  }, async (messageContext) => {
    const { sock, jid, msg: msg6, args } = messageContext;
    if (!isGroup(jid))
      return send(sock, jid, msg6, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN);
    const messageText = args.join(" ").trim();
    if (!messageText)
      return send(sock, jid, msg6, lang.PLEASE_PROVIDE_ANNOUNCEMENT_TEXT);
    try {
      const result = await sock.groupMetadata(jid), 
        mentions = result.participants.map(service => service.id);
      await send(sock, jid, msg6, fmt(lang.ANNOUNCEMENT, { text: messageText }), ({ mentions }));
    }
    catch (caughtError22) {
      console.error("ANNOUNCE ERROR:", caughtError22), await send(sock, jid, msg6, lang.FAILED_TO_BROADCAST_ANNOUNCEMENT);
    }
  }), Cosmo({
    pattern: "tagall",
    fromMe: true,
    desc: () => lang.TAGALL_DESC,
    type: "group"
  }, async (messageContext) => {
    const { sock, jid, msg: msg7, args } = messageContext;
    if (!isGroup(jid))
      return send(sock, jid, msg7, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN);
    try {
      const result = await sock.groupMetadata(jid), 
        mentions2 = result.participants.map(service => service.id), 
        sourceData = args.join(" ") || lang.ATTENTION_EVERYONE, 
        messageText2 = italic(("".concat(sourceData, "\n\n") + mentions2.map(text => "@".concat(text.split("@")[0])).join(" ")));
      await sock.sendMessage(jid, { text: messageText2, mentions: mentions2 }, { quoted: msg7 });
    }
    catch (caughtError23) {
      console.error("TAGALL ERROR:", caughtError23), await send(sock, jid, msg7, lang.FAILED_TO_MENTION_GROUP_MEMBERS);
    }
  }), Cosmo({
    pattern: "groupid",
    fromMe: true,
    desc: () => lang.GROUPID_DESC,
    type: "group"
  }, async (messageContext) => {
    const { sock, jid, msg: msg8 } = messageContext;
    if (!isGroup(jid))
      return send(sock, jid, msg8, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN);
    await (send(sock, jid, msg8, ((fmt(lang.GROUP_ID, ({ jid }))))));
  }), Cosmo({
    pattern: "groupinfo",
    fromMe: true,
    desc: () => lang.GROUPINFO_DESC,
    type: "group"
  }, async (messageContext) => {
    const { sock, jid, msg: msg9 } = messageContext;
    if (!isGroup(jid))
      return send(sock, jid, msg9, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN);
    try {
      const service = await sock.groupMetadata(jid), 
        admins = service.participants.filter(input => input.admin).length;
      await (send(sock, jid, msg9, ((fmt(lang.NAME_MEMBERS_ADMINS_ID_CREATED, ({
        v1: service.subject,
        v2: service.participants.length,
        admins,
        v4: service.id,
        v5: istDate((service.creation * 1000)),
        v6: service.desc ? service.desc.toString().slice(0, 120) : lang.NONE
      }))))));
    }
    catch (caughtError24) {
      console.error("GROUPINFO ERROR:", caughtError24), await send(sock, jid, msg9, lang.FAILED_TO_FETCH_GROUP_INFO);
    }
  }), Cosmo({
    pattern: "admins",
    fromMe: true,
    desc: () => lang.ADMINS_DESC,
    type: "group"
  }, async (messageContext) => {
    const { sock, jid, msg: msg10 } = messageContext;
    if (!isGroup(jid))
      return send(sock, jid, msg10, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN);
    try {
      const result = await sock.groupMetadata(jid), 
        mentions3 = result.participants.filter(input => input.admin).map(service => service.id);
      if (!mentions3.length)
        return send(sock, jid, msg10, lang.NO_ADMINS_FOUND);
      const tags = mentions3.map(item => "@".concat(numberOf(item))).join(" ");
      await send(sock, jid, msg10, fmt(lang.GROUP_ADMINS, ({ v1: mentions3.length, tags })), { mentions: mentions3 });
    }
    catch (caughtError25) {
      console.error("ADMINS ERROR:", caughtError25), await send(sock, jid, msg10, lang.FAILED_TO_FETCH_GROUP_ADMINS);
    }
  });
}
{
  const { getString, fmt } = require("../lib/lang/lang"), 
    lang = getString("admin"), 
    { Cosmo, mode } = require("../lib"), 
    helpers = require("../lib/helpers/access"), 
    { isGroup, timeNow, numberOf, getTarget } = helpers, 
    italic = text => String(text).split("\n").map(text2 => {
    const trimmedText = text2.trim();
    if (!trimmedText)
      return "";
    return /https?:\/\//.test(trimmedText) ? trimmedText : "_".concat(trimmedText, "_");
  }).join("\n"), 
    send = (client, chatJid, quotedMessage, messageText, sendOptions) => helpers.send(client, chatJid, quotedMessage, italic(messageText), sendOptions);
  Cosmo({
    pattern: "remove",
    fromMe: true,
    desc: () => lang.REMOVE_DESC,
    type: "group"
  }, async (messageContext) => {
    const { sock, jid, msg: msg11, args, prefix } = messageContext;
    if (!isGroup(jid))
      return send(sock, jid, msg11, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN);
    const sourceData = getTarget(msg11, args);
    if (!sourceData)
      return send(sock, jid, msg11, lang.PLEASE_MENTION_OR_PROVIDE_A_USER);
    try {
      const result = await sock.groupParticipantsUpdate(jid, [sourceData], "remove"), 
        status = result?.[0]?.status, 
        number = numberOf(sourceData);
      if ((status === "200")) {
        await send(sock, jid, msg11, fmt(lang.REMOVED_SUCCESSFULLY, ({ number })));
      }
      else {
        await (send(sock, jid, msg11, fmt(lang.COULDN_T_REMOVE_STATUS, { number, v2: (status || "Forbidden") })));
      }
    }
    catch (caughtError26) {
      console.error("REMOVE ERROR:", caughtError26), await send(sock, jid, msg11, lang.FAILED_TO_REMOVE_MEMBER_ENSURE_BOT);
    }
  }), Cosmo({
    pattern: "promote",
    fromMe: true,
    desc: () => lang.PROMOTE_DESC,
    type: "group"
  }, async (messageContext) => {
    const { sock, jid, msg: msg12, args, prefix } = messageContext;
    if (!isGroup(jid))
      return send(sock, jid, msg12, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN);
    const sourceData = getTarget(msg12, args);
    if (!sourceData)
      return (send(sock, jid, msg12, (fmt(lang.USAGE_PROMOTE_USER_OR_REPLY_TO, ({ v1: (prefix || ".") })))));
    try {
      await sock.groupParticipantsUpdate(jid, [sourceData], "promote"), await (send(sock, jid, msg12, (fmt(lang.USER_ROLE_GROUP_ADMIN, ({ v1: numberOf(sourceData) })))));
    }
    catch (caughtError27) {
      console.error("PROMOTE ERROR:", caughtError27), await send(sock, jid, msg12, lang.FAILED_TO_PROMOTE_MEMBER);
    }
  }), Cosmo({
    pattern: "demote",
    fromMe: true,
    desc: () => lang.DEMOTE_DESC,
    type: "group"
  }, async (messageContext) => {
    const { sock, jid, msg: msg13, args, prefix } = messageContext;
    if (!isGroup(jid))
      return send(sock, jid, msg13, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN);
    const sourceData = getTarget(msg13, args);
    if (!sourceData)
      return (send(sock, jid, msg13, (fmt(lang.USAGE_DEMOTE_USER_OR_REPLY_TO, ({ v1: (prefix || ".") })))));
    try {
      await sock.groupParticipantsUpdate(jid, [sourceData], "demote"), await (send(sock, jid, msg13, (fmt(lang.USER_ROLE_REGULAR_MEMBER, { v1: numberOf(sourceData) }))));
    }
    catch (caughtError28) {
      console.error("DEMOTE ERROR:", caughtError28), await send(sock, jid, msg13, lang.FAILED_TO_DEMOTE_MEMBER);
    }
  }), Cosmo({
    pattern: "mute",
    fromMe: true,
    desc: () => lang.MUTE_DESC,
    type: "group"
  }, async (messageContext) => {
    const { sock, jid, msg: msg14 } = messageContext;
    if (!isGroup(jid))
      return send(sock, jid, msg14, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN_2);
    try {
      await sock.groupSettingUpdate(jid, "announcement"), await (send(sock, jid, msg14, ((fmt(lang.GROUP_MUTED_ONLY_ADMINS_CAN_SEND, ({ v1: timeNow() }))))));
    }
    catch (caughtError29) {
      console.error("MUTE ERROR:", caughtError29), await send(sock, jid, msg14, lang.FAILED_TO_MUTE_GROUP_CHECK_BOT);
    }
  }), Cosmo({
    pattern: "unmute",
    fromMe: true,
    desc: () => lang.UNMUTE_DESC,
    type: "group"
  }, async (messageContext) => {
    const { sock, jid, msg: msg15 } = messageContext;
    if (!isGroup(jid))
      return send(sock, jid, msg15, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN_2);
    try {
      await sock.groupSettingUpdate(jid, "not_announcement"), await (send(sock, jid, msg15, (fmt(lang.GROUP_UNMUTED_ALL_MEMBERS_CAN_NOW, ({ v1: timeNow() })))));
    }
    catch (caughtError30) {
      console.error("UNMUTE ERROR:", caughtError30), await send(sock, jid, msg15, lang.FAILED_TO_UNMUTE_GROUP);
    }
  }), Cosmo({
    pattern: "warn",
    fromMe: true,
    desc: () => lang.WARN_DESC,
    type: "group"
  }, async (messageContext) => {
    const { sock, jid, msg: msg16, args } = messageContext;
    if (!isGroup(jid))
      return send(sock, jid, msg16, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN_2);
    const sourceData = getTarget(msg16, args);
    if (!sourceData)
      return send(sock, jid, msg16, lang.PLEASE_MENTION_OR_REPLY_TO_A_USER);
    try {
      if (!global.groupWarnings)
        global.groupWarnings = new Map();
      if (!global.groupWarnings.has(jid))
        global.groupWarnings.set(jid, new Map());
      const storedValue = global.groupWarnings.get(jid), 
        total = ((storedValue.get(sourceData) || 0) + 1);
      storedValue.set(sourceData, total);
      if ((total >= 3)) {
        try {
          await sock.groupParticipantsUpdate(jid, [sourceData], "remove"), storedValue.delete(sourceData), await send(sock, jid, msg16, fmt(lang.USER_KICKED_REACHED_3_WARNINGS, { v1: numberOf(sourceData), v2: timeNow() }));
        }
        catch {
          await send(sock, jid, msg16, (fmt(lang._3_WARNINGS_REACHED_FOR_BUT_BOT, ({ v1: numberOf(sourceData) }))));
        }
        return;
      }
      await (send(sock, jid, msg16, ((fmt(lang.WARNING_ISSUED_USER_WARNINGS_3, ({
        v1: numberOf(sourceData),
        total,
        v3: timeNow()
      }))))));
    }
    catch (caughtError31) {
      console.error("WARN ERROR:", caughtError31), await send(sock, jid, msg16, lang.FAILED_TO_WARN_USER);
    }
  }), Cosmo({
    pattern: "warnings",
    fromMe: true,
    desc: () => lang.WARNINGS_DESC,
    type: "group"
  }, async (messageContext) => {
    const { sock, jid, msg: msg17, args } = messageContext;
    if (!isGroup(jid))
      return send(sock, jid, msg17, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN_2);
    const sourceData = getTarget(msg17, args);
    if (!sourceData)
      return send(sock, jid, msg17, lang.PLEASE_MENTION_OR_REPLY_TO_A_USER);
    const count = global.groupWarnings?.get(jid)?.get(sourceData) || 0;
    await (send(sock, jid, msg17, (fmt(lang.USER_WARNINGS_USER_COUNT_3_TIME, {
      v1: numberOf(sourceData),
      count,
      v3: timeNow()
    }))));
  }), Cosmo({
    pattern: "resetwarn",
    fromMe: true,
    desc: () => lang.RESETWARN_DESC,
    type: "group"
  }, async (messageContext) => {
    const { sock, jid, msg: msg18, args } = messageContext;
    if (!isGroup(jid))
      return send(sock, jid, msg18, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN_2);
    const sourceData = getTarget(msg18, args);
    if (!sourceData)
      return send(sock, jid, msg18, lang.PLEASE_MENTION_OR_REPLY_TO_A_USER);
    global.groupWarnings?.get(jid)?.delete(sourceData), await send(sock, jid, msg18, (fmt(lang.WARNINGS_RESET_USER_WARNINGS_0, ({ v1: numberOf(sourceData), v2: timeNow() }))));
  }), Cosmo({
    pattern: "add",
    fromMe: true,
    desc: () => lang.ADD_DESC,
    type: "group"
  }, async (messageContext) => {
    const { sock, jid, msg: msg19, args } = messageContext;
    if (!isGroup(jid))
      return send(sock, jid, msg19, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN_2);
    if (!args[0])
      return send(sock, jid, msg19, lang.USAGE_ADD_917448520075);
    const number = args[0].replace(/[^\d]/g, "");
    if (!number)
      return send(sock, jid, msg19, lang.INVALID_PHONE_NUMBER);
    const sourceData = "".concat(number, "@s.whatsapp.net");
    try {
      const result = await sock.groupParticipantsUpdate(jid, [sourceData], "add");
      if ((result?.[0]?.status === "200"))
        return (send(sock, jid, msg19, ((fmt(lang.USER_ADDED, ({ number }))))));
      const code = await sock.groupInviteCode(jid);
      await sock.sendMessage(sourceData, { text: italic(fmt(lang.GROUP_INVITATION_YOU_WERE_INVITED, ({ code }))) }), await (send(sock, jid, msg19, fmt(lang.DIRECT_ADD_RESTRICTED_BY_PRIVACY, { number })));
    }
    catch (caughtError32) {
      console.error("ADD ERROR:", caughtError32), await send(sock, jid, msg19, lang.FAILED_TO_ADD_MEMBER);
    }
  });
}
{
  const { Cosmo, dbController, config, logger } = require("../lib"), 
    { register } = require("../lib/helpers/kit"), 
    { getString, fmt } = require("../lib/lang/lang"), 
    { istDate } = require("../lib/utils/utils"), 
    lang = getString("groupx"), 
    DB = "groupx", 
    digits = jid => String(jid || "").split("@")[0].split(":")[0], 
    allSettings = () => dbController.read(DB, {}), 
    settingsOf = chatJid => allSettings()[chatJid] || {}, 
    update = (chatJid, updater) => dbController.update(DB, input => {
    return input[chatJid] = updater((input[chatJid] || {})) || input[chatJid], input;
  }), 
    fill = (template, userJid, groupName, memberCount) => template.replace(/@user/g, "@".concat(digits(userJid))).replace(/\{group\}/g, groupName).replace(/\{count\}/g, String(memberCount ?? "?")), 
    cache = new Map();
  async function groupInfo(client, groupJid, forceRefresh = false) {
    const storedValue2 = cache.get(groupJid);
    if (!forceRefresh && storedValue2 && (((Date.now() - storedValue2.at)) < 60000))
      return storedValue2;
    try {
      const meta = await client.groupMetadata(groupJid), 
        set = new Set(), 
        set2 = new Set([client.user?.id, client.user?.lid, client.authState?.creds?.["me"]?.["lid"]]["filter"](Boolean).map(digits));
      let botAdmin = false;
      for (const id of meta.participants || []) {
        {
          if (!id.admin)
            continue;
          const mappedItems = [id.id, id.lid, id.phoneNumber].filter(Boolean).map(digits);
          mappedItems.forEach(item => set.add(item));
          if (mappedItems.some(item => set2.has(item)))
            botAdmin = true;
        }
      }
      const options = {
        at: Date.now(),
        admins: set,
        botAdmin,
        meta
      };
      return cache.set(groupJid, options), options;
    }
    catch {
      return null;
    }
  }
  const attached = new WeakSet();
  async function onParticipants(client, update2) {
    const { id: id2, participants = [], action } = update2 || {}, 
      sourceData = action === "add" ? "welcome" : (action === "remove") ? "goodbye" : null;
    if (!sourceData || !String(id2).endsWith("@g.us"))
      return;
    const selectedValue = settingsOf(id2)[sourceData];
    if (!selectedValue?.on)
      return;
    const filteredItems = participants.map(service => typeof service === "string" ? service : service.phoneNumber || service.id).filter(Boolean), 
      sourceData2 = (digits(client.user?.id));
    let sourceData3 = lang.ONPARTICIPANTS_THE_GROUP, 
      sourceData4;
    try {
      {
        const result = await client.groupMetadata(id2);
        sourceData3 = result.subject || sourceData3, sourceData4 = result.participants?.length;
      }
    }
    catch { }
    for (const fileName of filteredItems.filter(item => digits(item) !== sourceData2).slice(0, 5)) {
      const messageText3 = fill((selectedValue.text || ((sourceData === "welcome") ? lang.DEFAULT_WELCOME : lang.DEFAULT_GOODBYE)), fileName, sourceData3, sourceData4);
      await client.sendMessage(id2, { "text": messageText3, "mentions": [fileName] }).catch(message => logger.warn("".concat(sourceData, " message failed: ").concat(message.message)));
    }
  }
  Cosmo({ on: "ready" }, messageContext => {
    if (attached.has(messageContext))
      return;
    attached.add(messageContext), messageContext.ev.on("group-participants.update", input => onParticipants(messageContext, input).catch(message => logger.warn("group event error: ".concat(message.message))));
  });
  const WA_LINK = /chat\.whatsapp\.com\/[A-Za-z0-9]{8,}/i, 
    ANY_LINK = /(?:https?:\/\/|www\.)\S+|chat\.whatsapp\.com\/\S+/i;
  Cosmo({ on: "message" }, async (message, match, client) => {
    if (!message.isGroup || message.fromMe || !match)
      return;
    const sourceData = settingsOf(message.jid), 
      sourceData2 = sourceData.antilink, 
      items = sourceData.badwords?.on ? sourceData.badwords.list || [] : [];
    if (!sourceData2 && !items.length)
      return;
    let reason = null;
    if ((sourceData2 === "all") && ANY_LINK.test(match))
      reason = lang.GROUPX_LINKS_ARE_NOT_ALLOWED;
    else {
      if (sourceData2 === "wa" && WA_LINK.test(match))
        reason = lang.GROUPX_GROUP_INVITE_LINKS_ARE;
    }
    if (!reason && items.length) {
      const set3 = new Set(match.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean));
      if (items.some(item => set3.has(item)))
        reason = lang.GROUPX_PLEASE_KEEP_THE_CHAT;
    }
    if (!reason)
      return;
    const result = await groupInfo(client, message.jid);
    if (!result?.botAdmin)
      return;
    const key = message.msg.key, 
      mappedItems2 = [key.participant, key.participantAlt, key.senderPn, key.participantPn].filter(Boolean).map(digits);
    if (mappedItems2.some(item => result.admins.has(item) || config.SUDO.includes(item)))
      return;
    await client.sendMessage(message.jid, { "delete": key }).catch(() => { }), await client.sendMessage(message.jid, {
      "text": (fmt(lang.WARNING, ({ "user": (digits(message.sender)), "reason": reason }))),
      "mentions": [message.sender]
    }).catch(() => { });
  });
  const G = { group: true, owner: true }, 
    friendly = async (input) => {
    try {
      return await input();
    }
    catch {
      return lang.FRIENDLY_THAT_DID_NOT_WORK;
    }
  }, 
    onOff = input => ["on", "enable", "yes"].includes(input) ? true : ["off", "disable", "no"].includes(input) ? false : null;
  function toggleMessage(input, input2, input3) {
    const sourceData = function() {
      let sourceData2 = true;
      return function(input4, input5) {
        const sourceData3 = sourceData2 ? function() {
          if (input5) {
            const sourceData4 = input5.apply(input4, arguments);
            return input5 = null, sourceData4;
          }
        } : function() { };
        return sourceData2 = false, sourceData3;
      };
    }(), 
      functiontoStringnativecode = (sourceData((this), (function() {
      if (((functiontoStringnativecode.bind().toString().indexOf("\n")) !== (-1)))
        return;
      return functiontoStringnativecode.toString().search("(((.+)+)+)+$")["toString"]()["constructor"](functiontoStringnativecode).search("(((.+)+)+)+$");
    })));
    return functiontoStringnativecode(), ({ jid, body }) => {
      const label = lang[input2], 
        selectedValue = lang[input3], 
        trimmedText = body.trim(), 
        [sourceData2] = trimmedText.split(/\s+/), 
        on = (onOff((sourceData2 || "").toLowerCase())), 
        sourceData3 = settingsOf(jid)[input] || {};
      if (!trimmedText)
        return fmt(lang.TOGGLEMESSAGE_TEXT_ON_OFF_CUSTOM, ({
          label,
          v2: sourceData3.on ? lang.TOGGLEMESSAGE_ON : lang.TOGGLEMESSAGE_OFF,
          v3: sourceData3.text || selectedValue,
          kind: input
        }));
      if (on !== null && (trimmedText.split(/\s+/).length === 1))
        return update(jid, (input4 => ({ ...input4, [input]: { ...input4[input] || {}, on } }))), "".concat(label, " ").concat(on ? lang.TOGGLEMESSAGE_ENABLED : lang.TOGGLEMESSAGE_DISABLED);
      return update(jid, (input4 => ({ ...input4, [input]: { on: true, text: trimmedText.slice(0, 500) } }))), (fmt(lang.TOGGLEMESSAGE_TEXT_SAVED_AND_ENABLED, ({ label, v2: fill(trimmedText.slice(0, 500), "12345@s.whatsapp.net", "Group", 10) })));
    };
  }
  register("group", [
    ["welcome", () => lang.WELCOME_DESC, "[on|off|text]", toggleMessage("welcome", "WELCOME_LABEL", "DEFAULT_WELCOME"), G],
    ["goodbye", () => lang.GOODBYE_DESC, "[on|off|text]", toggleMessage("goodbye", "GOODBYE_LABEL", "DEFAULT_GOODBYE"), G],
    ["antilink", () => lang.ANTILINK_DESC, "[on|all|off]", ({ jid, args }) => {
      const sourceData = args[0] || "".toLowerCase();
      if (!sourceData) {
        const sourceData2 = settingsOf(jid).antilink;
        return fmt(lang.ANTILINK_ANTI_LINK_ANTILINK_ON, { v1: (sourceData2 === "all") ? lang.ANTILINK_ALL_LINKS : (sourceData2 === "wa") ? lang.ANTILINK_WHATSAPP_INVITE_LINKS : lang.ANTILINK_OFF });
      }
      if (!["on", "all", "off"].includes(sourceData))
        return lang.ANTILINK_USAGE_ANTILINK_ON_ALL;
      return update(jid, (input => {
        const options = { ...input };
        if ((sourceData === "off"))
          delete options.antilink;
        else
          options.antilink = (sourceData === "all") ? "all" : "wa";
        return options;
      })), (sourceData === "off") ? lang.ANTILINK_ANTI_LINK_DISABLED : fmt(lang.ANTILINK_ANTI_LINK_ENABLED_ADMINS, { v1: sourceData === "all" ? lang.ANTILINK_ALL_LINKS_2 : lang.ANTILINK_WHATSAPP_INVITE_LINKS });
    }, G],
    ["antibadword", () => lang.ANTIBADWORD_DESC, "<on|off|add|del|list>", ({ jid, args }) => {
      const sub = args[0] || "".toLowerCase(), 
        sourceData = settingsOf(jid).badwords || { on: false, list: [] }, 
        word = (args[1] || "").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
      if ((sub === "list"))
        return fmt(lang.ANTIBADWORD_FILTER_WORDS, ({
          v1: sourceData.on ? lang.TOGGLEMESSAGE_ON : lang.TOGGLEMESSAGE_OFF,
          length: sourceData.list.length,
          v3: sourceData.list.join(", ") || "—"
        }));
      if ((sub === "on") || (sub === "off"))
        return update(jid, input => ({ ...input, badwords: { ...sourceData, on: sub === "on" } })), fmt(lang.ANTIBADWORD_BAD_WORD_FILTER, { v1: (sub === "on") ? lang.TOGGLEMESSAGE_ENABLED : lang.TOGGLEMESSAGE_DISABLED });
      if ((sub === "add") || sub === "del") {
        if (!word)
          return fmt(lang.ANTIBADWORD_USAGE_ANTIBADWORD_WORD, ({ sub }));
        const list = (sub === "add") ? [...new Set([...sourceData.list, word])].slice(0, 100) : sourceData.list.filter(item => item !== word);
        return update(jid, (input => ({ ...input, badwords: { ...sourceData, list } }))), (sub === "add") ? fmt(lang.ANTIBADWORD_ADDED_WORDS, { word, length: list.length }) : fmt(lang.ANTIBADWORD_REMOVED, ({ word }));
      }
      return lang.ANTIBADWORD_USAGE_ANTIBADWORD_ON_OFF;
    }, G],
    ["revoke", () => lang.REVOKE_DESC, "", ({ sock, jid }) => friendly(async () => {
      const code = await sock.groupRevokeInvite(jid) || await sock.groupInviteCode(jid);
      return (fmt(lang.REVOKE_NEW_INVITE_LINK_HTTPS, ({ code })));
    }), G],
    ["members", () => lang.MEMBERS_DESC, "", async ({ sock, jid }) => {
      const result = await groupInfo(sock, jid, (true));
      if (!result)
        return lang.MEMBERS_COULD_NOT_READ_GROUP;
      const total2 = result.meta.participants.length, 
        adminCount = result.meta.participants["filter"](input => input.admin).length, 
        created = result.meta.creation ? istDate((result.meta.creation * 1000)) : "—";
      return fmt(lang.MEMBERS_MEMBERS_ADMINS_REGULAR_CREATED, ({
        subject: result.meta.subject,
        total: total2,
        adminCount,
        v4: (total2 - adminCount),
        created
      }));
    }, G],
    ["ephemeral", () => lang.EPHEMERAL_DESC, "<off|24h|7d|90d>", ({ sock, jid, args }) => {
      const options = {
        off: 0,
        "24h": 86400,
        "7d": 604800,
        "90d": 7776000
      }, 
        v = args[0] || "".toLowerCase();
      if (!Object.prototype.hasOwnProperty.call(options, v))
        return lang.EPHEMERAL_USAGE_EPHEMERAL_OFF_24H;
      return (friendly((async () => {
        return await sock.groupToggleEphemeral(jid, options[v]), (v === "off") ? lang.EPHEMERAL_DISAPPEARING_MESSAGES_TURNED_O : fmt(lang.EPHEMERAL_DISAPPEARING_MESSAGES_SET_TO, ({ v }));
      })));
    }, G],
    ["approval", () => lang.APPROVAL_DESC, "<on|off>", ({ sock, jid, args }) => {
      const sourceData = onOff(args[0] || "".toLowerCase());
      if ((sourceData === (null)))
        return lang.APPROVAL_USAGE_APPROVAL_ON_OFF;
      return (friendly((async () => {
        return await sock.groupJoinApprovalMode(jid, sourceData ? "on" : "off"), fmt(lang.APPROVAL_JOIN_APPROVAL, ({ v1: sourceData ? lang.TOGGLEMESSAGE_ENABLED : lang.TOGGLEMESSAGE_DISABLED }));
      })));
    }, G],
    ["pending", () => lang.PENDING_DESC, "", ({ sock, jid }) => friendly(async () => {
      const result = await sock.groupRequestParticipantsList(jid);
      if (!result?.length)
        return lang.PENDING_NO_PENDING_REQUESTS;
      return fmt(lang.PENDING_PENDING_REQUESTS_APPROVE_ALL, {
        length: result.length,
        v2: result.slice(0, 40).map((service, index) => "".concat(index + 1, ". ").concat(digits(service.phone_number || service.jid || service.id))).join("\n")
      });
    }), G],
    ["approve", () => lang.APPROVE_DESC, "<all|number...>", ({ sock, jid, args }) => handleRequests(sock, jid, args, "approve"), G],
    ["reject", () => lang.REJECT_DESC, "<all|number...>", ({ sock, jid, args }) => handleRequests(sock, jid, args, "reject"), G],
    ["lockinfo", () => lang.LOCKINFO_DESC, "", ({ sock, jid }) => friendly(async () => {
      return await sock.groupSettingUpdate(jid, "locked"), lang.LOCKINFO_ONLY_ADMINS_CAN_EDIT;
    }), G],
    ["unlockinfo", () => lang.UNLOCKINFO_DESC, "", ({ sock, jid }) => friendly(async () => {
      return await sock.groupSettingUpdate(jid, "unlocked"), lang.UNLOCKINFO_ALL_MEMBERS_CAN_EDIT;
    }), G]
  ]);
  function handleRequests(input, input2, items, input3) {
    return (friendly((async () => {
      let items2;
      items[0] || "".toLowerCase() === "all" ? items2 = (await input.groupRequestParticipantsList(input2) || []).map(service => service.jid || service.id).filter(Boolean) : items2 = items.map(text => text.replace(/\D/g, "")).filter(Boolean).map(item => "".concat(item, "@s.whatsapp.net"));
      if (!items2.length)
        return lang.HANDLEREQUESTS_NOTHING_TO_PROCESS;
      return await input.groupRequestParticipantsUpdate(input2, items2, input3), fmt(lang.HANDLEREQUESTS_REQUEST_S, ({
        v1: (input3 === "approve") ? lang.HANDLEREQUESTS_APPROVED : lang.HANDLEREQUESTS_REJECTED,
        length: items2.length
      }));
    })));
  }
}
