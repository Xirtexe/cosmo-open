'use strict';
const menu = ((() => { const helpers = { XVPlc: function (value, value2) { return value(value2); }, ZReGv: function (left, right) { return left === right; }, DnjUs: "NtCvD", ltIex: function (left2, right2) { return left2 + right2; }, KpOdz: function (left3, right3) { return left3 !== right3; }, SSlCx: function (left4, right4) { return left4 + right4; }, xYCsR: 'abcdefghijklmnopqrstuvwxyz', bSQrM: function (left5, right5) { return left5 - right5; }, vsREs: function (value3, value4, value5) { return value3(value4, value5); }, zXpYi: "User", JnLaR: "bKMPU", AOOAM: function (left6, right6) { return left6 >= right6; }, qUTdY: "tohsn", eRVNL: function (left7, right7) { return left7 - right7; }, tUBhj: function (value6, value7) { return value6(value7); }, uSAVO: function (left8, right8) { return left8 !== right8; }, HmVlx: "mzrFl", pJYJU: "package.json", UPxvo: function (left9, right9) { return left9 === right9; }, QHmcG: 'lQZBZ', sNPaC: "1.0.0", mpjtR: "╰──────────❍", zRvfC: 'LzLzp', RHupA: "OTHERS", OHOaE: function (left10, right10) { return left10 <= right10; }, vLNlj: function (left11, right11) { return left11 !== right11; }, Ezpbv: "oiOHw", HSBao: "sticker", ayUsy: function (left12, right12) { return left12 !== right12; }, GdPKp: "RhQli", OiMSx: function (left13, right13) { return left13 !== right13; }, byuwR: 'nAQeo', Kkieb: "USER", PUiqg: function (left14, right14) { return left14 || right14; }, Mndxf: "COMMANDS", UqaUe: "MODE", dWiVm: "PLATFORM", qGhgF: 'RAM', oWsAZ: 'VERSION', lHVjk: function (value8, value9) { return value8(value9); }, eBlMe: '┃\x20\x20༝╭──────────', yDAKY: "OQTom", gSRFq: function (value10, value11) { return value10(value11); }, srnlW: 'rxRMc', UwgYP: function (left15, right15) { return left15 <= right15; }, mcHDs: function (left16, right16) { return left16 - right16; }, eQmib: function (left17, right17) { return left17 - right17; }, YRNgm: function (left18, right18) { return left18 + right18; }, hBhdf: "utf8", RnEqp: "JvSKv", KkhLM: function (left19, right19) { return left19 === right19; }, tfGTG: "gif", RPSYn: "mov", QjteN: "mkv", fKYkX: "webm", tpZsj: "3gp", hUdvS: "MyQvO", LyQCV: "CauhC", Ihjye: 'video', UWQfR: 'webp', vcNBG: function (left20, right20) { return left20 === right20; }, JlERi: "lRIvP", sflpP: 'image', ouleH: 'eBfUp', jWPZv: function (left21, right21) { return left21 === right21; }, lgRiX: function (left22, right22) { return left22 === right22; }, iTPcc: "nARWQ", dvvJf: function (left23, right23) { return left23 === right23; }, AxmRp: function (value12, value13, value14, value15, value16) { return value12(value13, value14, value15, value16); }, ytOuZ: function (value17, value18, value19, value20) { return value17(value18, value19, value20); }, EjlRd: "biz", fPKSZ: "interactive", iuQZF: "native_flow", GChKj: 'mixed', zlMGt: "KCtSY", gqzRJ: "[MENU INTERACTIVE ERROR]", isHvb: function (value21, value22, value23, value24, value25, value26) { return value21(value22, value23, value24, value25, value26); }, rRQww: "path", RSHyE: function (value27, value28) { return value27(value28); }, VxnCv: "@whiskeysockets/baileys", uAkKi: '../../config', uSRyg: "../session/system", rWtka: function (value29, value30) { return value29(value30); }, gmTTR: function (left24, right24) { return left24 !== right24; }, qllHR: 'small', qWkIz: "insta", FGqVT: "ytv", NnKiY: "tiktok", UlRmT: "play", ElpoM: 'song', ohGkL: "menu", kcIlf: "ping", vhhsl: "status", pMYvL: "help", zmhWR: 'runtime', TZTkm: "INFO", GGFta: 'UTILITY', GgdCa: "MEDIA", RRFtV: "TOOLS", knhxD: "WEB", NjbAp: 'GAME', UCSPc: "GROUP", wsryZ: "ADMIN", PWYBV: 'DOCUMENT', hLRZI: "OWNER" }, value31 = helpers.gSRFq(require, 'os'), fs = require('fs'), path = require("path"), { proto: value32, generateWAMessageFromContent: value33, prepareWAMessageMedia: value34 } = helpers.RSHyE(require, "@whiskeysockets/baileys"), value35 = require("../../config"), { platformName: value36 } = require("../session/system"), value37 = require('../session/system'), { formatTime: value38 } = helpers.rWtka(require, '../utils/utils'), name = value35.BOT_NAME, owner = process.env.OWNER_NAME || value35.BOT_OWNER, value39 = helpers.gmTTR(process.env.MENU_FOOTER, undefined) ? process.env.MENU_FOOTER : '𝐶𝛩𝑆𝛭𝛩\x20𝐵𝛩𝑇', text = "small", options = { DOWNLOADER: ["insta", 'ig', "story", "ytv", 'fb', "tiktok", 'tt', "play", "song"], UTILITY: ['tr'], INFO: ["menu", "alive", "ping", "status", "help", "runtime"] }, items = ["INFO", "UTILITY", "MEDIA", "STICKER", "TOOLS", "WEB", 'AI', "SEARCH", 'DOWNLOADER', "GAME", "GROUP", "ADMIN", "DOCUMENT", "OWNER"]; function value40(value41, name2 = {}) { const options2 = { BnDAg: "video" }, options3 = { ...name2 }; if (!value41 || !String(value41).trim())
    return options3; const text2 = helpers["XVPlc"](String, value41).trim(); if (/^(https?:\/\/|(image|video|gif|sticker):|\.{0,2}\/)/i.test(text2))
    return options3.url = text2, options3; const left25 = text2.indexOf(','); if (left25 === -1) {
    return options3.name = text2, options3;
} const left26 = text2.indexOf(',', left25 + 1); return options3.name = text2["slice"](0x0, left25).trim() || name2.name, options3.owner = (left26 === -1 ? text2["slice"](helpers["ltIex"](left25, 0x1)) : text2["slice"](left25 + 0x1, left26)).trim() || name2.owner, helpers.KpOdz(left26, -1) && (options3.url = text2['slice'](helpers["SSlCx"](left26, 0x1)).trim()), options3; } const options4 = {}; ((() => { const text3 = "abcdefghijklmnopqrstuvwxyz", items2 = Array.from("ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴩǫʀꜱᴛᴜᴠᴡxʏᴢ"); Array["from"](text3).forEach((item, index) => { options4[item] = items2[index]; }); })()); function value42(value43, value44, value45, value46) { const helpers2 = { QzOpG: function (value47, value48) { return helpers.bSQrM(value47, value48); }, eryLu: function (value49, value50) { return helpers.SSlCx(value49, value50); }, fEUzu: function (value51, value52, value53) { return helpers.vsREs(value51, value52, value53); }, PZXue: function (value54, value55) { return value54(value55); }, kLsoh: "User", xojCS: "bKMPU", kxxgP: function (value56, value57) { return helpers.AOOAM(value56, value57); }, rLcKK: function (left27, right25) { return left27 <= right25; }, oKIBc: "tohsn", edxJP: "PvVUX", cbFzR: function (value58, value59) { return helpers.ltIex(value58, value59); }, XrVWN: function (value60, value61) { return helpers.eRVNL(value60, value61); }, ilILh: function (left28, right26) { return left28 + right26; } }; return Array["from"](helpers["tUBhj"](String, value43))['map'](item2 => { const helpers3 = { 'abFjZ': function (value62, value63, value64) { return helpers2["fEUzu"](value62, value63, value64); }, 'rZVvu': function (value65, value66) { return helpers2['PZXue'](value65, value66); }, 'SGxce': "User" }; {
    const value67 = item2['codePointAt'](0x0);
    if (helpers2['kxxgP'](value67, 0x41) && helpers2['rLcKK'](value67, 0x5a)) {
        return String["fromCodePoint"](helpers2["cbFzR"](value44, value67) - 0x41);
    }
    if (helpers2['kxxgP'](value67, 0x61) && helpers2["rLcKK"](value67, 0x7a))
        return String['fromCodePoint'](helpers2["QzOpG"](helpers2["eryLu"](value45, value67), 0x61));
    if (helpers2["kxxgP"](value67, 0x30) && helpers2["rLcKK"](value67, 0x39))
        return String["fromCodePoint"](helpers2["XrVWN"](helpers2["ilILh"](value46, value67), 0x30));
    return item2;
} }).join(''); } const helper = value68 => value42(value68, 119808, 119834, 120782), helper2 = value69 => value42(value69, 120432, 120458, 120822), helper3 = value70 => value42(value70, 120276, 120302, 120812), helper4 = value71 => Array["from"](String(value71)["toLowerCase"]())["map"](item3 => options4[item3] || item3).join(''), helper5 = value72 => text === "small" ? helper4(value72) : String(value72), helper6 = left29 => (left29 / 1073741824).toFixed(2); function value73() { if (process.env.BOT_VERSION)
    return process.env.BOT_VERSION; try {
    {
        const text4 = path.join(process.cwd(), "package.json"), value74 = JSON.parse(fs.readFileSync(text4, 'utf8'));
        return value74.version || "1.0.0";
    }
}
catch {
    return "1.0.0";
} } function value75(name3) { const helpers4 = { egdoB: function (value76, value77) { return value76(value77); }, DAOJF: function (value78, value79) { return helpers.tUBhj(value78, value79); }, JlIjy: "╰──────────❍" }; if (name3.category)
    return helpers["XVPlc"](String, name3["category"]).toUpperCase(); for (const [item4, item5] of Object.entries(options)) {
    {
        if (item5.includes(name3.name))
            return item4;
    }
} return "OTHERS"; } function value80({ plugins: value81, userName: value82, botName: botName = name, ownerName: ownerName = owner, prefix: prefix = '.' }) { const options5 = { xkzny: function (left30, right27) { return left30 > right27; }, yMLjN: "sticker" }; {
    const items3 = [...value81["values"]()].filter(item6 => item6 && item6.name && !item6.hidden), options6 = {};
    for (const value83 of items3) {
        {
            const value84 = value75(value83);
            if (!options6[value84])
                options6[value84] = [];
            options6[value84].push(value83);
        }
    }
    const value85 = Object.keys(options6), items4 = [...items.filter(item7 => value85.includes(item7)), ...value85.filter(item8 => !items.includes(item8) && item8 !== "OTHERS"), ...value85.includes("OTHERS") ? ["OTHERS"] : []], value86 = helpers.eRVNL(value31.totalmem(), value31.freemem()), items5 = [["OWNER", ownerName], ["USER", helpers.PUiqg(value82, "User")], ["COMMANDS", items3.length], ["MODE", value35.MODE], ["PLATFORM", value36], ["RAM", ''["concat"](helper6(value86), '\x20GB\x20/\x20').concat(helpers.XVPlc(helper6, value31.totalmem()), '\x20GB')], ["VERSION", value73()]], value87 = Math.max(...items5.map(([item9]) => item9.length)), items6 = [];
    items6.push('╭━━━〔\x20'.concat(helpers.lHVjk(helper, botName), " 〕━━━┈⊷")), items6.push("┃  ༝╭──────────"), items5.forEach(([item10, item11]) => { const options7 = { Bkuhs: function (value88, value89) { return helpers.OHOaE(value88, value89); } }; items6.push('┃\x20\x20༝│\x20`'["concat"](item10["padEnd"](value87), " :` ").concat(item11)); }), items6.push("┃  ༝╰─────────"), items6.push("╰━━━━━━━━━━━━━━━┈⊷"), items6.push('');
    for (const value90 of items4) {
        {
            items6.push('╭─\x20\x20`〔'.concat(helpers.gSRFq(helper3, value90), '〕`\x20\x20────❍'));
            for (const name4 of options6[value90]) {
                {
                    const value91 = name4.trigger ? name4.trigger : ''["concat"](prefix).concat(name4.name);
                    items6.push("│⬩ ".concat(helper5(value91)));
                }
            }
            items6.push("╰──────────❍"), items6.push('');
        }
    }
    return items6['join']('\x0a').trimEnd();
} } function value92(value93) { const options8 = { rWvJy: "package.json", UtzUH: "utf8", dswkx: "1.0.0", DkDXd: function (value94, value95) { return helpers.ltIex(value94, value95); } }; {
    let text5 = String(value93).trim(), left31 = null;
    const left32 = text5.match(/^(image|video|gif|sticker):(.+)$/i);
    left32 && (left31 = left32[0x1].toLowerCase(), text5 = left32[0x2].trim());
    if (!left31) {
        {
            const value96 = (text5['split'](/[?#]/)[0x0].match(/\.([a-z0-9]+)$/i) || [])[1] || '', text6 = value96.toLowerCase();
            if (helpers.KkhLM(text6, "gif"))
                left31 = "gif";
            else {
                if (['mp4', "mov", "mkv", "webm", "3gp"].includes(text6))
                    left31 = "video";
                else {
                    if (text6 === "webp") {
                        left31 = "sticker";
                    }
                    else
                        left31 = "image";
                }
            }
        }
    }
    return { type: left31, url: text5 };
} } function value97(url) { {
    if (/^https?:\/\//i.test(url))
        return { url: url };
    return fs.readFileSync(path.resolve(url));
} } async function value98(value99, value100, quoted, value101) { if (!value101)
    return; try {
    const { type: type, url: url2 } = value92(value101), value102 = value97(url2), options9 = { quoted: quoted };
    if (type === "sticker") {
        await value99.sendMessage(value100, { sticker: value102 }, options9);
        return;
    }
    if (helpers.jWPZv(type, "video") || type === "gif") {
        {
            await value99.sendMessage(value100, { video: value102, gifPlayback: helpers.lgRiX(type, "gif") }, options9);
            return;
        }
    }
    await value99.sendMessage(value100, { image: value102 }, options9);
}
catch (error) {
    console.error("[MENU MEDIA ERROR]", error?.message || error);
} } async function value103(value104, value105) { {
    if (!value105)
        return { hasMediaAttachment: false };
    const { type: type2, url: url3 } = helpers.XVPlc(value92, value105);
    if (helpers.lgRiX(type2, "sticker"))
        return null;
    const value106 = helpers.gSRFq(value97, url3), options10 = { upload: value104.waUploadToServer };
    if (type2 === "video" || type2 === 'gif') {
        const result = await helpers.vsREs(value34, { video: value106, gifPlayback: helpers.dvvJf(type2, "gif") }, options10);
        return { hasMediaAttachment: true, videoMessage: result.videoMessage };
    }
    const result2 = await value34({ image: value106 }, options10);
    return { hasMediaAttachment: true, imageMessage: result2.imageMessage };
} } async function value107(value108, value109, quoted2, text7, left33, text8 = value39) { try {
    let result3 = await helpers.vsREs(value103, value108, left33);
    helpers.vcNBG(result3, null) && (await helpers.AxmRp(value98, value108, value109, quoted2, left33), result3 = { hasMediaAttachment: false });
    const message = helpers.ytOuZ(value33, value109, { viewOnceMessage: { message: { messageContextInfo: { deviceListMetadata: {}, deviceListMetadataVersion: 2 }, interactiveMessage: value32['Message']["InteractiveMessage"].create({ header: result3, body: { text: text7 }, nativeFlowMessage: { buttons: [] }, footer: { text: text8 } }) } } }, { userJid: value108["user"]?.id });
    await value108.relayMessage(value109, message.message, { messageId: message['key'].id, additionalNodes: [{ tag: "biz", attrs: {}, content: [{ tag: "interactive", attrs: { type: "native_flow", v: '1' }, content: [{ tag: "native_flow", attrs: { v: '9', name: "mixed" } }] }] }] }), value37.remember(message);
}
catch (error2) {
    console.error("[MENU INTERACTIVE ERROR]", error2?.message || error2), left33 && await helpers.AxmRp(value98, value108, value109, quoted2, left33), await value108.sendMessage(value109, { text: text8 ? ''["concat"](text7, "\n\n_").concat(text8, '_') : text7 }, quoted2 ? { quoted: quoted2 } : undefined);
} } async function value110(jid, left34) { const value111 = left34 || jid.sock, url4 = value40(process.env.MENU_INFO || process.env.MENU_DATA, { name: name, owner: owner, url: "https://cosmo-shuhaiiiiib.onrender.com/f/tut26cQ3.jpg" }), value112 = value80({ plugins: jid.plugins, userName: jid.pushName || "User", botName: url4.name, ownerName: url4.owner, prefix: jid.prefix || '.' }); return helpers.isHvb(value107, value111, jid.jid, jid.msg, value112, url4.url); } return { parseData: value40, buildMenu: value80, sendInteractiveMenu: value107, sendMenu: value110 }; })()), replymenu = ((() => { const helpers5 = { ksnBy: function (value113, value114) { return value113(value114); }, uzfmQ: function (left35, right28) { return left35 === right28; }, PRcUl: function (left36, right29) { return left36 === right29; }, ALHKY: function (left37, right30) { return left37 + right30; }, oUWMh: function (left38, right31) { return left38 + right31; }, IhmXk: "gwEcu", khOEG: 'ztcqR', vyPTq: function (left39, right32) { return left39 <= right32; }, YGSIV: function (left40, right33) { return left40 !== right33; }, QAVvN: "object", opqTS: function (value115) { return value115(); }, ZzZrD: function (value116, value117) { return value116(value117); }, izxpl: function (left41, right34) { return left41 !== right34; }, UKLmD: function (left42, right35) { return left42 !== right35; }, qIigH: "PCjCJ", cfgXS: function (left43, right36) { return left43 <= right36; }, tXnMK: 'zuPlF', ulFrS: function (left44, right37) { return left44 !== right37; }, EBrvt: function (value118, value119) { return value118(value119); }, ISAze: function (left45, right38) { return left45 || right38; }, SlhGS: "Unknown error", jtZXt: "../utils/utils", AnuYv: function (left46, right39) { return left46 * right39; } }, error3 = helpers5["EBrvt"](require, "../utils/utils").logger, value120 = helpers5.AnuYv(helpers5.AnuYv(2, 60), 1000), value121 = 200, map = new Map(); function value122() { const value123 = Date.now(); for (const [item12, item13] of map) {
    {
        if (helpers5.vyPTq(item13.expires, value123))
            map.delete(item12);
    }
} while (map.size > value121) {
    map.delete(map['keys']()["next"]().value);
} } function value124({ id: id, chat: value125, sender: sender, options: options11, ttl: ttl = value120 }) { if (!id || !value125 || !sender || !options11 || helpers5.YGSIV(typeof options11, "object"))
    return false; helpers5.opqTS(value122); const options12 = {}; for (const [item14, item15] of Object.entries(options11)) {
    if (helpers5.PRcUl(typeof item15, "function"))
        options12[helpers5["ZzZrD"](String, item14)["trim"]().toLowerCase()] = item15;
} if (!Object['keys'](options12).length)
    return false; return map.set(id, { chat: value125, sender: sender, options: options12, expires: helpers5.ALHKY(Date.now(), ttl), busy: false }), true; } function value126(value127) { return map.delete(value127); } async function value128(value129, message2, value130, value131, value132, value133) { {
    const value134 = message2["message"]?.["extendedTextMessage"]?.['contextInfo']?.stanzaId;
    if (!value134)
        return false;
    const sender2 = map.get(value134);
    if (!sender2)
        return false;
    if (helpers5.cfgXS(sender2.expires, Date.now()))
        return (map.delete(value134), false);
    if (helpers5.ulFrS(sender2.chat, value131) || helpers5.ulFrS(sender2.sender, value132))
        return false;
    const text9 = helpers5["EBrvt"](String, helpers5['ISAze'](value130, ''))['trim']().toLowerCase(), value135 = sender2.options[text9];
    if (!value135)
        return false;
    if (sender2.busy)
        return true;
    sender2.busy = true;
    try {
        await value135(value133(), text9), map.delete(value134);
    }
    catch (error4) {
        sender2.busy = false, error3.error("Reply menu failed ("['concat'](text9, "): ").concat(error4.message)), await value129['sendMessage'](value131, { 'text': "*FAILED*\n\n"["concat"](String(error4['message'] || "Unknown error")["slice"](0x0, 0xfa)) }, { 'quoted': message2 }).catch(() => { });
    }
    return true;
} } return { registerReplyMenu: value124, dropReplyMenu: value126, handleReplyMenu: value128 }; })());
module.exports = { ...menu, ...replymenu };
