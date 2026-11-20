'use strict';
const fs = require('fs'), path = require("path"), { canUse } = require("../helpers/access"), FILE = path.join(process.cwd(), "data", "polls.json"), TTL = 86400000, MAX_KEEP = 200;
let sock = null, B = {}, polls = {};
const actions = new Map(), handledVotes = new Set();
let saveTimer = null;
const numOf = left => String(left || '')["split"]('@')[0x0].split(':')[0], toJid = value => String(value).replace(/\D/g, '') + '@s.whatsapp.net', normJid = value2 => { const helpers = { OhTfl: function (left2, right) { return left2 > right; }, rNHcY: function (left3, right2) { return left3 - right2; }, kpsfJ: function (left4, right3) { return left4 === right3; }, BzexM: "rSLlu" }; if (!value2)
    return ''; try {
    return B.jidNormalizedUser ? B.jidNormalizedUser(value2) : value2.replace(/:\d+@/, '@');
}
catch {
    return value2;
} };
function resolveJid(message, value3 = '') { const helpers2 = { GaQOS: function (value4, value5) { return value4(value5); }, aLggf: function (left5, right4) { return left5 >= right4; } }, mentionedJids = message?.['message']?.["extendedTextMessage"]?.contextInfo || message?.["message"]?.["imageMessage"]?.contextInfo || message?.['message']?.["videoMessage"]?.contextInfo || {}; if (mentionedJids["mentionedJid"]?.length)
    return normJid(mentionedJids.mentionedJid[0]); if (mentionedJids.participant)
    return helpers2.GaQOS(normJid, mentionedJids.participant); const text = helpers2["GaQOS"](String, value3).replace(/\D/g, ''); if (helpers2.aLggf(text.length, 7))
    return toJid(text); return null; }
function senderOf(key) { const options = { uMOOe: function (value6, value7) { return value6(value7); } }; if (key['key'].fromMe)
    return options.uMOOe(normJid, sock["user"].id); return normJid(key["key"].participant || key["key"].remoteJid); }
function buildMention(value8, value9 = []) { const helpers3 = { MOXSm: function (left6, right5) { return left6 || right5; }, sWHSB: function (value10, value11) { return value10(value11); } }, items = [...new Set(value9['map'](normJid).filter(Boolean))]; let text2 = helpers3.MOXSm(value8, ''); for (const value12 of items)
    if (!text2.includes('@' + numOf(value12)))
        text2 += (text2 ? '\x20' : '') + '@' + helpers3.sWHSB(numOf, value12); return { text: text2, mentions: items }; }
async function mention(value13, value14, value15 = [], quoted) { const options2 = { qvDsj: function (value16, value17, value18) { return value16(value17, value18); } }, { text: text3, mentions: mentions } = options2.qvDsj(buildMention, value14, value15); return sock.sendMessage(value13, { text: text3, mentions: mentions }, quoted ? { quoted: quoted } : undefined); }
async function tagAll(value19, value20 = '', value21 = {}, quoted2) { const result = await sock.groupMetadata(value19); let left7 = result.participants; if (value21.adminsOnly)
    left7 = left7.filter(item => item.admin); const items2 = left7.map(item2 => item2.phoneNumber || item2.id), text4 = items2['map'](item3 => "• @" + numOf(item3)).join('\x0a'); return sock.sendMessage(value19, { text: ''['concat'](value20)['concat'](value20 ? '\x0a\x0a' : '').concat(text4), mentions: items2 }, quoted2 ? { quoted: quoted2 } : undefined); }
function save() { const helpers4 = { iMEIC: function (left8, right6) { return left8 !== right6; }, ovXCq: "GFjgr", NEqJb: "UMmtc", HRfek: "[pollCore] save failed:", povLy: function (value22, value23) { return value22(value23); } }; helpers4.povLy(clearTimeout, saveTimer), saveTimer = setTimeout(() => { try {
    fs.mkdirSync(path.dirname(FILE), { recursive: true }), fs.writeFileSync(FILE, JSON.stringify(polls, B["BufferJSON"].replacer));
}
catch (error) {
    console.error("[pollCore] save failed:", error.message);
} }, 500); }
function load() { const options3 = { rdizg: function (value24) { return value24(); } }; try {
    polls = JSON.parse(fs.readFileSync(FILE, "utf8"), B["BufferJSON"].reviver);
}
catch {
    polls = {};
} options3.rdizg(cleanup); }
function cleanup() { const helpers5 = { zrSkr: function (left9, right7) { return left9 !== right7; }, hfvbP: "JkBNo", YDlcp: function (left10, right8) { return left10 > right8; }, LLerc: function (left11, right9) { return left11 - right9; }, HQMfP: function (left12, right10) { return left12 >= right10; } }, value25 = Date.now(), items3 = Object["keys"](polls).sort((value26, value27) => polls[value27].created - polls[value26].created); items3.forEach((item4, index) => { const options4 = { SZPiv: "[poll] poll has no messageSecret saved, cannot decrypt" }; {
    if (helpers5.YDlcp(helpers5.LLerc(value25, polls[item4].created), TTL) || helpers5.HQMfP(index, MAX_KEEP))
        delete polls[item4];
} }); }
const crypto = require('crypto');
function aggregate(options5) { const helpers6 = { JAbMU: "[pollCore] action error:", DSSzM: function (value28, value29) { return value28(value29); }, LjnvZ: "VqyqB", HPfFi: function (left13, right11) { return left13 >= right11; }, BjdGw: "bJPvn", NImVn: 'hex' }, items4 = options5["options"].map(item5 => ({ name: item5, hex: crypto["createHash"]("sha256")["update"](Buffer["from"](item5)).digest("hex") })), map = new Map(); for (const value30 of options5.updates) {
    {
        const jid = value30.pollUpdateMessageKey || {}, value31 = normJid(jid.participant || (jid.fromMe ? sock["user"].id : jid.remoteJid));
        if (!value31 || !value30.vote)
            continue;
        const value32 = map.get(value31);
        if (!value32 || helpers6.HPfFi(helpers6.DSSzM(Number, value30.senderTimestampMs || 0), Number(value32.senderTimestampMs || 0)))
            map.set(value31, value30);
    }
} const items5 = items4.map(item6 => ({ name: item6.name, hex: item6.hex, voters: [] })); for (const [item7, item8] of map) {
    for (const value33 of item8['vote'].selectedOptions || []) {
        const text5 = Buffer["from"](value33).toString("hex"), value34 = items5.find(item9 => item9.hex === text5);
        if (value34)
            value34["voters"].push(item7);
    }
} return items5; }
function registerAction(value35, value36) { actions.set(value35, value36); }
function getPollMessage(id) { const msg = polls[id && id.id]; return msg && msg.msg ? msg['msg'].message : undefined; }
async function sendPoll(value37, { title: title, options: options6, action: value38, payload: payload = {}, multi: multi = false, ownerOnly: ownerOnly = null, once: once = false }) { const helpers7 = { smlir: function (left14, right12) { return left14 + right12; }, CKPZf: "Poll action not registered: ", BCwbt: function (left15, right13) { return left15 < right13; }, wYkjj: function (left16, right14) { return left16 > right14; }, qJOiR: function (value39, value40) { return value39(value40); }, pbOUV: function (value41) { return value41(); } }; if (!actions.has(value38))
    throw new Error(helpers7.smlir("Poll action not registered: ", value38)); if (helpers7.BCwbt(options6.length, 2) || helpers7.wYkjj(options6.length, 12))
    throw new Error("Poll needs 2-12 options"); const result2 = await sock.sendMessage(value37, { poll: { name: title, values: options6, selectableCount: multi ? options6.length : 1 } }); return polls[result2["key"].id] = { msg: result2, chat: value37, action: value38, payload: payload, options: options6, multi: multi, once: once, ownerOnly: ownerOnly ? helpers7.qJOiR(normJid, ownerOnly) : null, updates: [], created: Date.now() }, helpers7.pbOUV(cleanup), helpers7.pbOUV(save), result2; }
async function onMessagesUpdate(value42) { const helpers8 = { Zmvtm: "[poll] decryptPollVote is not available in this Baileys build", UzShe: function (value43, value44) { return value43(value44); }, nWZAk: function (value45, value46) { return value45(value46); }, RxGib: function (left17, right15) { return left17 >= right15; }, ycxlg: "messages.update", PefIX: "[poll] ready - decryptPollVote", rgpqZ: "available", cjDoq: function (left18, right16) { return left18 === right16; }, LeTsC: "vbtxD", WQdLy: "uWJdc", wIQzt: function (left19, right17) { return left19 !== right17; }, YVyvf: "Ugvhz", SGUkF: "[poll] vote update received for", BmzoL: "- votes:", HZtwE: 'Muhnh', RXRbF: "[pollCore] aggregate failed:", VYalY: function (value47, value48, value49) { return value47(value48, value49); }, sHcza: '[poll]\x20ignored\x20vote\x20from', BbyRD: "(private mode)", NYMjc: function (left20, right18) { return left20 !== right18; }, mTjlI: "GUhtq", rrRGG: '[poll]\x20ignored\x20voter', hgSAA: "[poll] no option selected for", SaGJL: "(vote removed, or could not be decrypted)", lSsdl: function (left21, right19) { return left21 === right19; }, pzfnn: "jwfYx", SebMJ: 'tMMQL', IqCZf: "[pollCore] action error:", PHGVm: "eMLCu", wHLyZ: "kQTLM", njPvL: function (value50) { return value50(); } }; for (const { key: key2, update: value51 } of value42) {
    {
        if (!value51?.["pollUpdates"]?.length)
            continue;
        const options7 = polls[key2.id];
        if (!options7) {
            {
                console.log("[poll] unknown poll id", key2.id);
                continue;
            }
        }
        console.log("[poll] vote update received for", key2.id, "- votes:", value51["pollUpdates"].length);
        for (const value52 of value51.pollUpdates) {
            const value53 = value52.pollUpdateMessageKey && value52["pollUpdateMessageKey"].id;
            if (value53)
                handledVotes.add(value53);
        }
        options7['updates'].push(...value51.pollUpdates);
        let left22;
        try {
            left22 = helpers8.UzShe(aggregate, options7);
        }
        catch (error2) {
            {
                console.error("[pollCore] aggregate failed:", error2.message);
                continue;
            }
        }
        for (const value54 of value51.pollUpdates) {
            const key3 = value54.pollUpdateMessageKey || {}, right20 = normJid(key3.participant || (key3.fromMe ? sock["user"].id : key3.remoteJid));
            if (!right20)
                continue;
            if (!await helpers8.VYalY(canUse, sock, { key: key3 })) {
                console.log("[poll] ignored vote from", right20, "(private mode)");
                continue;
            }
            if (options7.ownerOnly && helpers8.NYMjc(right20, options7.ownerOnly)) {
                {
                    console.log("[poll] ignored voter", right20, 'expected', options7.ownerOnly);
                    continue;
                }
            }
            const items6 = left22["filter"](item10 => item10["voters"]["some"](item11 => normJid(item11) === right20)).map(item12 => item12.name);
            if (!items6.length) {
                console.log("[poll] no option selected for", right20, "(vote removed, or could not be decrypted)");
                continue;
            }
            const value55 = actions.get(options7.action);
            if (!value55)
                continue;
            try {
                await helpers8.nWZAk(value55, { sock: sock, voter: right20, chat: options7.chat, poll: options7, selected: items6, option: items6[0], index: options7['options'].indexOf(items6[0]), payload: options7.payload, reply: value56 => mention(options7.chat, value56, [right20]) });
            }
            catch (error3) {
                console.error("[pollCore] action error:", error3);
            }
            if (options7.once) {
                {
                    delete polls[key2.id];
                    break;
                }
            }
        }
        helpers8.njPvL(save);
    }
} }
const uniq = value57 => [...new Set(value57.filter(Boolean))];
function jidCandidates(...value58) { const options8 = { gAynE: "UUFGg", uUQoy: function (value59, value60) { return value59(value60); } }, items7 = []; for (const value61 of value58) {
    {
        if (!value61)
            continue;
        items7.push(value61, normJid(value61));
    }
} return options8.uUQoy(uniq, items7); }
async function onRawVote(key4) { const helpers9 = { GkgyO: "[poll] raw vote message arrived for poll", rKYbx: "from", NYmIv: "[poll] this vote is for an unknown/old poll (not saved by this bot)", GIFrt: "[poll] decryptPollVote is not available in this Baileys build", BQrDY: function (left23, right21) { return left23 === right21; }, aKVdO: "MXANL", TyStg: "[poll] poll has no messageSecret saved, cannot decrypt", THfgW: function (left24, right22) { return left24 !== right22; }, FgIad: "BDkMO", xLfUu: function (value62, value63, value64, value65, value66, value67, value68) { return value62(value63, value64, value65, value66, value67, value68); }, tVBml: function (left25, right23) { return left25 !== right23; }, LiHYU: "jCmEE", AiXQR: function (left26, right24) { return left26 + right24; }, tcfDS: function (value69, value70) { return value69(value70); }, KjJsb: '[poll]\x20fallback\x20decrypt\x20failed\x20for\x20all', NeUvF: function (left27, right25) { return left27 * right25; }, NHYZP: "JID combinations - last error:" }, value71 = key4 && key4.message && key4['message'].pollUpdateMessage; if (!value71)
    return; const key5 = value71.pollCreationMessageKey || {}; console.log("[poll] raw vote message arrived for poll", key5.id, "from", key4.key && (key4["key"].participant || key4["key"].remoteJid)); const msg2 = polls[key5.id]; if (!msg2) {
    console.log("[poll] this vote is for an unknown/old poll (not saved by this bot)");
    return;
} await new Promise(value72 => setTimeout(value72, 1500)); if (handledVotes.has(key4["key"].id))
    return; if (!B.decryptPollVote) {
    console.log("[poll] decryptPollVote is not available in this Baileys build");
    return;
} const value73 = msg2.msg && msg2["msg"].message && msg2['msg']['message'].messageContextInfo && msg2["msg"]["message"]["messageContextInfo"].messageSecret; if (!value73) {
    {
        console.log("[poll] poll has no messageSecret saved, cannot decrypt");
        return;
    }
} const id2 = sock.user || {}, items8 = []; try {
    {
        const left28 = sock.signalRepository && sock["signalRepository"].lidMapping, items9 = [key4["key"]["participant"], key4['key']['remoteJid']].filter(item13 => item13 && /@lid$/.test(item13));
        for (const value74 of items9) {
            const value75 = left28 && left28.getPNForLID ? await left28.getPNForLID(value74) : null;
            if (value75)
                items8.push(value75);
        }
    }
}
catch { } const value76 = helpers9.xLfUu(jidCandidates, id2.id, id2.lid, key5.participant, key5.participantAlt, key5.remoteJid, msg2.chat), value77 = jidCandidates(key4["key"].participant, key4["key"].participantAlt, key4["key"].remoteJid, key4["key"].remoteJidAlt, key4.participant, ...items8); let text6 = ''; for (const value78 of value76) {
    for (const value79 of value77) {
        try {
            const value80 = B.decryptPollVote(value71.vote, { pollEncKey: value73, pollCreatorJid: value78, pollMsgId: key5.id, voterJid: value79, pollVoterJid: value79 }), value81 = value79;
            console.log("[poll] fallback decrypt OK (creator", value78, 'voter', helpers9.AiXQR(value81, ')')), handledVotes.add(key4['key'].id), await helpers9.tcfDS(onMessagesUpdate, [{ key: key5, update: { pollUpdates: [{ pollUpdateMessageKey: key4.key, vote: value80, senderTimestampMs: value71.senderTimestampMs }] } }]);
            return;
        }
        catch (error4) {
            text6 = error4 && error4.message;
        }
    }
} console.log("[poll] fallback decrypt failed for all", helpers9.NeUvF(value76.length, value77.length), "JID combinations - last error:", text6); }
function init(right26, right27) { const helpers10 = { wOtCF: function (value82, value83) { return value82(value83); }, bYtHx: function (value84) { return value84(); }, KPbks: "messages.update", cImBT: 'messages.upsert', Likyx: "[poll] ready - decryptPollVote", xTpIc: "available", nCfut: "MISSING" }; sock = right26, B = right27, helpers10.bYtHx(load), sock['ev'].on("messages.update", onMessagesUpdate), sock['ev'].on("messages.upsert", ({ messages: left29 }) => { for (const value85 of left29 || [])
    helpers10['wOtCF'](onRawVote, value85).catch(message2 => console.error("[poll] raw vote error:", message2.message)); }), console.log("[poll] ready - decryptPollVote", B.decryptPollVote ? "available" : "MISSING"); }
module.exports = { init: init, registerAction: registerAction, sendPoll: sendPoll, getPollMessage: getPollMessage, resolveJid: resolveJid, senderOf: senderOf, normJid: normJid, numOf: numOf, toJid: toJid, mention: mention, buildMention: buildMention, tagAll: tagAll };
