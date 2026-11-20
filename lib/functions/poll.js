"use strict";
const fs = require("fs"), 
  path = require("path"), 
  { canUse } = require("../helpers/access"), 
  FILE = path.join(process.cwd(), "data", "polls.json"), 
  TTL = 86400000, 
  MAX_KEEP = 200;
let sock = null, 
  B = {}, 
  polls = {};
const actions = new Map(), 
  handledVotes = new Set();
let saveTimer = null;
const numOf = left => String(left || "").split("@")[0].split(":")[0], 
  toJid = value => String(value).replace(/\D/g, "") + "@s.whatsapp.net", 
  normJid = jid => {
  if (!jid)
    return "";
  try {
    return B.jidNormalizedUser ? B.jidNormalizedUser(jid) : jid.replace(/:\d+@/, "@");
  }
  catch {
    return jid;
  }
};
function resolveJid(message, fallbackJid = "") {
  const mentionedJids = message?.message?.extendedTextMessage?.contextInfo || message?.message?.imageMessage?.contextInfo || message?.message?.videoMessage?.contextInfo || {};
  if (mentionedJids.mentionedJid?.length)
    return normJid(mentionedJids.mentionedJid[0]);
  if (mentionedJids.participant)
    return normJid(mentionedJids.participant);
  const text = String(fallbackJid).replace(/\D/g, "");
  if ((text.length >= 7))
    return toJid(text);
  return null;
}
function senderOf(key) {
  if (key.key.fromMe)
    return (normJid(sock.user.id));
  return normJid(key.key.participant || key.key.remoteJid);
}
function buildMention(messageText2, mentionedJids = []) {
  const items = [...new Set(mentionedJids.map(normJid).filter(Boolean))];
  let messageText = (messageText2 || "");
  for (const item of items)
    if (!messageText.includes("@" + numOf(item)))
      messageText += (messageText ? " " : "") + "@" + numOf(item);
  return { text: messageText, mentions: items };
}
async function mention(chatJid, messageText, mentionedJids = [], quoted) {
  const { text, mentions } = buildMention(messageText, mentionedJids);
  return sock.sendMessage(chatJid, { text, mentions }, quoted ? { quoted } : undefined);
}
async function tagAll(chatJid2, messageText = "", options = {}, quoted2) {
  const result = await sock.groupMetadata(chatJid2);
  let items = result.participants;
  if (options.adminsOnly)
    items = items.filter(item => item.admin);
  const mentions2 = items.map(service => service.phoneNumber || service.id), 
    filePath = mentions2.map(item => "• @" + numOf(item)).join("\n");
  return sock.sendMessage(chatJid2, {
    text: "".concat(messageText).concat(messageText ? "\n\n" : "").concat(filePath),
    mentions: mentions2
  }, quoted2 ? { quoted: quoted2 } : undefined);
}
function save() {
  clearTimeout(saveTimer), saveTimer = setTimeout(() => {
    try {
      fs.mkdirSync(path.dirname(FILE), { recursive: true }), fs.writeFileSync(FILE, JSON.stringify(polls, B.BufferJSON.replacer));
    }
    catch (caughtError5) {
      console.error("[pollCore] save failed:", caughtError5.message);
    }
  }, 500);
}
function load() {
  try {
    polls = JSON.parse(fs.readFileSync(FILE, "utf8"), B.BufferJSON.reviver);
  }
  catch {
    polls = {};
  }
  cleanup();
}
function cleanup() {
  const timestamp = Date.now(), 
    sortedItems = Object.keys(polls).sort((input, input2) => polls[input2].created - polls[input].created);
  sortedItems.forEach((item, index) => {
    {
      if ((((timestamp - polls[item].created)) > TTL) || (index >= MAX_KEEP))
        delete polls[item];
    }
  });
}
const crypto = require("crypto");
function aggregate(pollVote) {
  const mappedItems = pollVote.options.map(item => ({
    name: item,
    hex: crypto.createHash("sha256").update(Buffer.from(item)).digest("hex")
  })), 
    map = new Map();
  for (const entry of pollVote.updates) {
    {
      const jid = entry.pollUpdateMessageKey || {}, 
        sourceData = normJid(jid.participant || (jid.fromMe ? sock.user.id : jid.remoteJid));
      if (!sourceData || !entry.vote)
        continue;
      const storedValue = map.get(sourceData);
      if (!storedValue || ((Number((entry.senderTimestampMs || 0))) >= Number(storedValue.senderTimestampMs || 0)))
        map.set(sourceData, entry);
    }
  }
  const mappedItems2 = mappedItems.map(pluginCommand => ({
    name: pluginCommand.name,
    hex: pluginCommand.hex,
    voters: []
  }));
  for (const [sourceData2, sourceData3] of map) {
    for (const entry2 of sourceData3.vote.selectedOptions || []) {
      const sourceData4 = Buffer.from(entry2).toString("hex"), 
        foundItem = mappedItems2.find(item => item.hex === sourceData4);
      if (foundItem)
        foundItem.voters.push(sourceData2);
    }
  }
  return mappedItems2;
}
function registerAction(action, input) {
  actions.set(action, input);
}
function getPollMessage(id) {
  const msg = polls[id && id.id];
  return msg && msg.msg ? msg.msg.message : undefined;
}
async function sendPoll(chatJid3, { title, options, action, payload = {}, multi = false, ownerOnly = null, once = false }) {
  if (!actions.has(action))
    throw new Error(("Poll action not registered: " + action));
  if ((options.length < 2) || (options.length > 12))
    throw new Error("Poll needs 2-12 options");
  const msg3 = await sock.sendMessage(chatJid3, {
    poll: {
      name: title,
      values: options,
      selectableCount: multi ? options.length : 1
    }
  });
  return polls[msg3.key.id] = {
    msg: msg3,
    chat: chatJid3,
    action,
    payload,
    options,
    multi,
    once,
    ownerOnly: ownerOnly ? normJid(ownerOnly) : null,
    updates: [],
    created: Date.now()
  }, cleanup(), save(), msg3;
}
async function onMessagesUpdate(updates) {
  for (const { key, update } of updates) {
    {
      if (!update?.pollUpdates?.length)
        continue;
      const poll = polls[key.id];
      if (!poll) {
        {
          console.log("[poll] unknown poll id", key.id);
          continue;
        }
      }
      console.log("[poll] vote update received for", key.id, "- votes:", update.pollUpdates.length);
      for (const entry of update.pollUpdates) {
        const sourceData = entry.pollUpdateMessageKey && entry.pollUpdateMessageKey.id;
        if (sourceData)
          handledVotes.add(sourceData);
      }
      poll.updates.push(...update.pollUpdates);
      let items;
      try {
        items = aggregate(poll);
      }
      catch (caughtError6) {
        {
          console.error("[pollCore] aggregate failed:", caughtError6.message);
          continue;
        }
      }
      for (const entry2 of update.pollUpdates) {
        const key2 = entry2.pollUpdateMessageKey || {}, 
          voter = normJid(key2.participant || (key2.fromMe ? sock.user.id : key2.remoteJid));
        if (!voter)
          continue;
        if (!await canUse(sock, ({ key: key2 }))) {
          console.log("[poll] ignored vote from", voter, "(private mode)");
          continue;
        }
        if (poll.ownerOnly && (voter !== poll.ownerOnly)) {
          {
            console.log("[poll] ignored voter", voter, "expected", poll.ownerOnly);
            continue;
          }
        }
        const selected = items.filter(item => item.voters.some(input => normJid(input) === voter)).map(pluginCommand2 => pluginCommand2.name);
        if (!selected.length) {
          console.log("[poll] no option selected for", voter, "(vote removed, or could not be decrypted)");
          continue;
        }
        const storedValue2 = actions.get(poll.action);
        if (!storedValue2)
          continue;
        try {
          await storedValue2(({
            sock,
            voter,
            chat: poll.chat,
            poll,
            selected,
            option: selected[0],
            index: poll.options.indexOf(selected[0]),
            payload: poll.payload,
            reply: input => mention(poll.chat, input, [voter])
          }));
        }
        catch (caughtError7) {
          console.error("[pollCore] action error:", caughtError7);
        }
        if (poll.once) {
          {
            delete polls[key.id];
            break;
          }
        }
      }
      save();
    }
  }
}
const uniq = values => [...new Set(values.filter(Boolean))];
function jidCandidates(...values) {
  const items = [];
  for (const entry of values) {
    {
      if (!entry)
        continue;
      items.push(entry, normJid(entry));
    }
  }
  return uniq(items);
}
async function onRawVote(environmentVariable) {
  const sourceData = environmentVariable && environmentVariable.message && environmentVariable.message.pollUpdateMessage;
  if (!sourceData)
    return;
  const service = sourceData.pollCreationMessageKey || {};
  console.log("[poll] raw vote message arrived for poll", service.id, "from", environmentVariable.key && (environmentVariable.key.participant || environmentVariable.key.remoteJid));
  const msg2 = polls[service.id];
  if (!msg2) {
    console.log("[poll] this vote is for an unknown/old poll (not saved by this bot)");
    return;
  }
  await new Promise(message => setTimeout(message, 1500));
  if (handledVotes.has(environmentVariable.key.id))
    return;
  if (!B.decryptPollVote) {
    console.log("[poll] decryptPollVote is not available in this Baileys build");
    return;
  }
  const pollEncKey = msg2.msg && msg2.msg.message && msg2.msg.message.messageContextInfo && msg2.msg.message["messageContextInfo"].messageSecret;
  if (!pollEncKey) {
    {
      console.log("[poll] poll has no messageSecret saved, cannot decrypt");
      return;
    }
  }
  const id2 = sock.user || {}, 
    items = [];
  try {
    {
      const sourceData2 = sock.signalRepository && sock.signalRepository.lidMapping, 
        filteredItems = [environmentVariable.key.participant, environmentVariable.key.remoteJid].filter(item => item && /@lid$/.test(item));
      for (const fileName of filteredItems) {
        const sourceData3 = sourceData2 && sourceData2.getPNForLID ? await sourceData2.getPNForLID(fileName) : null;
        if (sourceData3)
          items.push(sourceData3);
      }
    }
  }
  catch { }
  const items2 = jidCandidates(id2.id, id2.lid, service.participant, service.participantAlt, service.remoteJid, msg2.chat), 
    items3 = jidCandidates(environmentVariable.key.participant, environmentVariable.key.participantAlt, environmentVariable.key.remoteJid, environmentVariable.key.remoteJidAlt, environmentVariable.participant, ...items);
  let text = "";
  for (const pollCreatorJid of items2) {
    for (const voterJid of items3) {
      try {
        const vote = B.decryptPollVote(sourceData.vote, {
          pollEncKey,
          pollCreatorJid,
          pollMsgId: service.id,
          voterJid,
          pollVoterJid: voterJid
        }), 
          sourceData4 = voterJid;
        console.log("[poll] fallback decrypt OK (creator", pollCreatorJid, "voter", (sourceData4 + ")")), handledVotes.add(environmentVariable.key.id), await onMessagesUpdate(([{
          key: service,
          update: {
            pollUpdates: [{
              pollUpdateMessageKey: environmentVariable.key,
              vote,
              senderTimestampMs: sourceData.senderTimestampMs
            }]
          }
        }]));
        return;
      }
      catch (caughtError8) {
        text = caughtError8 && caughtError8.message;
      }
    }
  }
  console.log("[poll] fallback decrypt failed for all", (items2.length * items3.length), "JID combinations - last error:", text);
}
function init(input, input2) {
  sock = input, B = input2, load(), sock.ev.on("messages.update", onMessagesUpdate), sock.ev.on("messages.upsert", ({ messages }) => {
    for (const message of messages || [])
      onRawVote(message).catch(message2 => console.error("[poll] raw vote error:", message2.message));
  }), console.log("[poll] ready - decryptPollVote", B.decryptPollVote ? "available" : "MISSING");
}
module.exports = {
  init,
  registerAction,
  sendPoll,
  getPollMessage,
  resolveJid,
  senderOf,
  normJid,
  numOf,
  toJid,
  mention,
  buildMention,
  tagAll
};
