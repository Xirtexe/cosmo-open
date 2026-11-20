'use strict';
const context = ((() => { const helpers = { UimkL: function (left, right) { return left === right; }, ZsABC: 'uPEJx', TZZZp: function (left2, right2) { return left2 !== right2; }, ohbfw: 'ODfnW', vliZi: function (left3, right3) { return left3 !== right3; }, SQMUw: function (left4, right4) { return left4 === right4; }, FaSKV: "MiIjY", ffnXR: 'wNxMi', xaCvE: function (value, value2) { return value(value2); }, jzBkG: "extendedTextMessage", FxdDN: "imageMessage", TkSHK: "documentMessage", NNTHP: "audioMessage", veGOB: "stickerMessage", fuJSA: "listResponseMessage" }, items = ["extendedTextMessage", "imageMessage", "videoMessage", "documentMessage", "audioMessage", "stickerMessage", "buttonsResponseMessage", "listResponseMessage"]; function value3(message) { {
    const value4 = message.message || {};
    for (const value5 of items) {
        if (value4[value5]?.contextInfo)
            return value4[value5].contextInfo;
    }
    return null;
} } function value6(mediaMessage) { if (!mediaMessage)
    return ''; return mediaMessage.conversation || mediaMessage["extendedTextMessage"]?.text || mediaMessage["imageMessage"]?.caption || mediaMessage["videoMessage"]?.caption || mediaMessage['documentMessage']?.caption || ''; } function value7({ sock: sock, msg: msg, text: text = '', args: args = [], body: body = '', prefix: prefix = '', plugins: value8, match: left5, command: command }) { const options = { gReXM: function (value9, value10) { return helpers.vliZi(value9, value10); } }; {
    const jid = msg['key'].remoteJid, mentionedJids = helpers.xaCvE(value3, msg), helper = key => { if (key && key.key) {
        Object.defineProperty(key, "edit", { enumerable: false, value: text2 => sock.sendMessage(jid, { text: text2, edit: key.key }) });
    } return key; }, helper2 = text3 => typeof text3 === 'string' ? { text: text3 } : text3, helpers2 = { sock: sock, client: sock, jid: jid, msg: msg, key: msg.key, text: text, args: args, body: body, match: left5 === undefined ? body : left5, command: command, prefix: prefix, plugins: value8, pushName: msg.pushName || '', sender: msg["key"].participant || msg["key"].remoteJid, isGroup: String(jid).endsWith("@g.us"), fromMe: !!msg['key'].fromMe, mention: mentionedJids?.mentionedJid || [], reply_message: mentionedJids?.quotedMessage ? { id: mentionedJids.stanzaId, sender: mentionedJids.participant, message: mentionedJids.quotedMessage, text: value6(mentionedJids.quotedMessage) } : null, reply: async (value11, value12 = {}) => helper(await sock.sendMessage(jid, helper2(value11), { quoted: msg, ...value12 })), send: async (value13, value14 = {}) => helper(await sock.sendMessage(jid, helper2(value13), value14)), react: text4 => sock.sendMessage(jid, { react: { text: text4, key: msg.key } }) };
    return helpers2;
} } return { createContext: value7 }; })()), dispatcher = ((() => { const helpers3 = { lcwfC: "edit", TpQuK: "nJYJq", cnGxe: "WBKwE", MLqCr: function (value15, value16) { return value15(value16); }, hBhOb: function (left6, right5) { return left6 === right5; }, TJgcy: function (left7, right6) { return left7 === right6; }, cWNQG: function (value17) { return value17(); }, PKwOz: function (left8, right7) { return left8 - right7; }, NvbjR: function (value18, value19) { return value18(value19); }, Uvfxu: function (value20, value21, value22) { return value20(value21, value22); }, YmmMp: function (left9, right8) { return left9 === right8; }, xHQwg: "documentWithCaptionMessage", ZUIoo: function (value23, value24) { return value23(value24); }, rlFxv: "append", MOcui: function (left10, right9) { return left10 < right9; }, viLlN: function (left11, right10) { return left11 * right10; }, giXaI: function (left12, right11) { return left12 !== right11; }, xqLKz: 'ywUZK', Nkepk: function (value25, value26, value27) { return value25(value26, value27); }, sGFot: function (left13, right12) { return left13 === right12; }, wfuOp: function (value28, value29, value30, value31, value32, value33) { return value28(value29, value30, value31, value32, value33); }, rbHgQ: function (value34, value35, value36, value37, value38, value39, value40) { return value34(value35, value36, value37, value38, value39, value40); }, zCNHV: "ULseX", vsFlM: 'yAMyb', KIukH: function (value41, value42, value43) { return value41(value42, value43); }, FkHwx: function (value44, value45, value46, value47, value48) { return value44(value45, value46, value47, value48); }, hmysX: "xOZNM", fwyMQ: "CjhRJ", tIaJT: "notify", BcITp: function (left14, right13) { return left14 === right13; }, JpqIY: "JHSuY", BjInO: function (value49, value50, value51, value52) { return value49(value50, value51, value52); }, BNlDl: "Message handling error:", WGDZD: "../lang/lang", WVlef: function (value53, value54) { return value53(value54); }, zUeIn: function (value55, value56) { return value55(value56); }, xQORQ: function (value57, value58) { return value57(value58); }, AjVHw: 'system', IYrtr: function (value59, value60) { return value59(value60); }, SiYCn: '../commands/registry', VUPSD: '../utils/utils' }, { getString: value61, fmt: value62 } = helpers3.ZUIoo(require, "../lang/lang"), { findMenu: value63, languageList: value64, applyLanguage: value65 } = helpers3.WVlef(require, '../lang/lang'), { handleReplyMenu: value66 } = helpers3.zUeIn(require, './menu'), value67 = helpers3.xQORQ(value61, "system"), value68 = helpers3.IYrtr(require, "../../config"), value69 = helpers3.ZUIoo(require, "../commands/registry"), error = helpers3["NvbjR"](require, "../utils/utils").logger, { isOwner: isOwner } = require('../helpers/access'), { createContext: value70 } = context, { unwrapMessage: value71 } = helpers3.xQORQ(require, "../utils/utils"), left15 = Date.now(); function value72(message2) { const options2 = { CJnaV: "edit" }; {
    const message3 = message2.message;
    if (!message3)
        return '';
    return message3.conversation || message3["extendedTextMessage"]?.text || message3["imageMessage"]?.caption || message3['videoMessage']?.caption || message3['documentMessage']?.caption || '';
} } function value73() { const value74 = helpers3.MLqCr(String, value68.PREFIX ?? '.'), value75 = helpers3.hBhOb(value74.toLowerCase(), 'null'), value76 = value75 ? [''] : [...value74].filter(Boolean); return { isNull: value75, list: value76.length ? value76 : ['.'], display: value75 ? '' : value76[0] || '.' }; } function value77(value78, value79) { if (value79.isNull)
    return value78; const value80 = value79["list"].find(item => value78.startsWith(item)); return helpers3.TJgcy(value80, undefined) ? null : value78.slice(value80.length); } async function value81(value82, quoted, value83, value84, sender) { const id = quoted['message']?.["extendedTextMessage"]?.["contextInfo"]?.stanzaId; if (!id || !/^\d{1,2}$/.test(value83))
    return false; const value85 = helpers3.MLqCr(value63, { id: id, chat: value84, sender: sender }); if (!value85)
    return false; const key2 = helpers3.cWNQG(value64)[helpers3.PKwOz(helpers3.NvbjR(Number, value83), 1)]; if (!key2)
    return await value82.sendMessage(value84, { text: value67.INVALID_LANGUAGE_SELECTION }, { quoted: quoted }), true; const { text: text5 } = await helpers3.MLqCr(value65, key2.key); return await value82.sendMessage(value84, { text: text5 }, { quoted: quoted }), true; } async function value86(sock2, msg2, name, value87) { const jid2 = value70({ sock: sock2, msg: msg2, plugins: value69.commands, ...value87 }); try {
    await name.run(jid2);
}
catch (error2) {
    error.error('Command\x20\x22'['concat'](name["name"], "\" (").concat(name.filename, ") failed:"), error2.message), await sock2["sendMessage"](jid2["jid"], { 'text': helpers3["Uvfxu"](value62, value67['FAILED'], { 'v1': name["name"], 'v2': error['redact'](error2["message"])['slice'](0x0, 0xc8) }) }, { 'quoted': msg2 }).catch(() => { });
} } async function value88(sock3, message4, left16) { if (!message4.message || helpers3.YmmMp(message4['key'].remoteJid, "status@broadcast"))
    return; const options3 = { ...message4, message: value71(message4.message, ['ephemeralMessage', "documentWithCaptionMessage"]) }, left17 = helpers3.ZUIoo(Number, options3.messageTimestamp) || 0; if (left16 === "append" && (!options3['key'].fromMe || !left17 || helpers3.MOcui(helpers3.viLlN(left17, 1000), left15))) {
    return;
} if (left17 && helpers3.MOcui(helpers3.viLlN(left17, 1000), left15 - 10000))
    return; const text6 = value72(options3).trim(); if (!text6)
    return; const jid3 = options3['key'].remoteJid, value89 = options3["key"].participant || options3['key'].remoteJid, value90 = helpers3.cWNQG(value73), result = await helpers3.Nkepk(isOwner, sock3, options3), value91 = helpers3.sGFot(value68.MODE, 'private') && !result; if (!value91) {
    const result2 = await helpers3.wfuOp(value81, sock3, options3, text6, jid3, value89);
    if (result2)
        return;
    const result3 = await helpers3.rbHgQ(value66, sock3, options3, text6, jid3, value89, () => value70({ sock: sock3, msg: options3, text: text6, prefix: value90.display, plugins: value69.commands }));
    if (result3)
        return;
} for (const filename of value69["events"].message) {
    try {
        await filename.run(value70({ sock: sock3, msg: options3, text: text6, prefix: value90.display, plugins: value69.commands }), text6, sock3);
    }
    catch (error3) {
        error.error("Message handler (".concat(filename.filename, ") error:"), error3.message);
    }
} if (value91)
    return; const name2 = value69.findTrigger(text6); if (name2) {
    if (name2.ownerOnly && !result)
        return;
    const text7 = text6["slice"](name2["trigger"]["length"]).trim();
    return value86(sock3, options3, name2, { text: text6, args: [], body: text7, match: text7, prefix: value90.display, command: name2.name });
} const value92 = helpers3.KIukH(value77, text6, value90); if (helpers3.YmmMp(value92, null))
    return; const args2 = value69.resolve(value92); if (!args2)
    return; const { entry: value93 } = args2; if (value93.ownerOnly && !result) {
    await sock3["sendMessage"](jid3, { 'text': value67["ACCESS_DENIED_THIS_COMMAND_IS"] }, { 'quoted': options3 }).catch(() => { });
    return;
} return helpers3.FkHwx(value86, sock3, options3, value93, { text: text6, args: args2.args, body: args2.body, match: args2.match, prefix: value90.display, command: args2.command }); } async function value94(value95, { messages: value96, type: type }) { {
    if (type !== "notify" && type !== "append")
        return;
    for (const value97 of value96) {
        try {
            await helpers3.BjInO(value88, value95, value97, type);
        }
        catch (error4) {
            error.error("Message handling error:", error4.message);
        }
    }
} } return { handleUpsert: value94, handleMessage: value88, prefixInfo: value73, getText: value72 }; })()), loader = ((() => { const helpers4 = { qSRKa: function (left18, right14) { return left18 === right14; }, bdCQP: "mZgoH", jaEkF: function (left19, right15) { return left19 === right15; }, tFEKY: function (left20, right16) { return left20 !== right16; }, CTsKQ: 'string', WHlvH: function (left21, right17) { return left21 !== right17; }, uKrtr: function (value98, value99, value100) { return value98(value99, value100); }, GeUBu: function (value101, value102) { return value101(value102); }, DdKUM: "function", jnMsk: "ZReXp", asIpz: "FJete", llAcT: function (left22, right18) { return left22 - right18; }, nrWCl: function (left23, right19) { return left23 !== right19; }, tcBPI: "KjAGe", WpWoP: "chCwF", oOoFg: 'FkHgq', uYBgR: function (left24, right20) { return left24 + right20; }, RMhWE: function (value103, value104) { return value103(value104); }, bWwHD: "path", XotzA: "../commands/registry", QwjoC: "plugins", prYRm: "media", aepde: 'downloader', NKzSP: 'group', RMEVi: "owner" }, fs = require('fs'), value105 = helpers4.RMhWE(require, "path"), value106 = helpers4.GeUBu(require, "../commands/registry"), error5 = require("../utils/utils").logger, text8 = value105.join(__dirname, '..', '..', "plugins"), items2 = ["core", "media", "downloader", 'ai', "games", "group", "owner", "eval"], set = new Set(); function value107(value108) { const helpers5 = { PhqRH: function (value109, value110) { return helpers4.qSRKa(value109, value110); }, DhVoa: "mZgoH", UNKCY: function (value111, value112) { return helpers4.jaEkF(value111, value112); } }, items3 = fs["readdirSync"](value108).filter(item2 => item2.endsWith(".js") && !item2.startsWith('_')), helper3 = value113 => { {
    const value114 = items2.indexOf(value113.replace(/\.js$/, ''));
    return helpers5.UNKCY(value114, -1) ? items2.length : value114;
} }; return items3.sort((value115, value116) => helper3(value115) - helper3(value116) || value115.localeCompare(value116)); } function value117(value118, value119) { const value120 = Array.isArray(value118) ? value118 : [value118]; let value121 = 0; for (const name3 of value120) {
    if (!name3 || helpers4.tFEKY(typeof name3.name, "string") || helpers4.WHlvH(typeof name3.run, "function"))
        continue;
    value106.Cosmo({ pattern: name3.name, alias: name3.aliases, fromMe: !!name3.ownerOnly, desc: name3.desc, usage: name3.usage, type: name3.category || value105.basename(value119, ".js"), trigger: name3.trigger }, value122 => name3.run(value122)), value121++;
} return value121; } function value123({ dir: dir = text8 } = {}) { const options4 = { aGnQz: function (value124, value125, value126) { return helpers4.uKrtr(value124, value125, value126); } }, options5 = { files: 0, failed: [], commands: 0 }; if (!fs.existsSync(dir))
    return error5.warn("Plugin directory not found: ".concat(dir)), options5; for (const file of helpers4.GeUBu(value107, dir)) {
    const text9 = value105.join(dir, file);
    if (set.has(text9))
        continue;
    const size = value106["commands"].size;
    value106.setCurrentFile(file);
    try {
        const left25 = helpers4.GeUBu(require, text9);
        left25 && (Array.isArray(left25) || helpers4.jaEkF(typeof left25.run, "function")) && (value117(left25, file));
        set.add(text9), options5.files++;
        const value127 = helpers4.llAcT(value106["commands"].size, size);
        if (!value127)
            error5.warn("Plugin ".concat(file, " loaded but registered no commands."));
    }
    catch (error6) {
        (options5["failed"].push({ file: file, error: error6.message }), error5.error("Failed to load plugin "["concat"](file, ':\x20').concat(error6.message)));
    }
    finally {
        value106.setCurrentFile(null);
    }
} return options5.commands = value106["commands"].size, error5.info(helpers4.uYBgR('Loaded\x20'["concat"](options5["commands"], " commands from ").concat(options5.files, '\x20plugin\x20files'), options5["failed"].length ? '\x20('.concat(options5['failed'].length, " failed)") : '') + '.'), options5; } return { loadPlugins: value123, PLUGIN_DIR: text8, LOAD_ORDER: items2 }; })());
module.exports = { ...context, ...dispatcher, ...loader };
