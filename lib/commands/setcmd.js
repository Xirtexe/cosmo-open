const { getString, fmt } = require("../lang/lang"), lang = getString("mediacmd"), fs = require('fs'), path = require("path"), crypto = require("crypto"), { downloadContentFromMessage } = require("@whiskeysockets/baileys"), { DATA_DIR } = require("../database/database"), { canUse } = require("../helpers/access"), MEDIA_DIR = path.join(DATA_DIR, "cmdmedia"), STORE_FILE = path.join(DATA_DIR, 'setcmd.json'), MAX_TRIGGERS = 500, MAX_TRIGGER_LENGTH = 50, MAX_BYTES = (Number(process.env.CMD_MAX_MB) || 50) * 1024 * 1024, COOLDOWN_MS = 3000, SEEN_MAX = 2000, MAX_TEXT_LENGTH = 500, AUTO_GROUPS = process.env.CMD_GROUPS !== "false", AUTO_PRIVATE = process.env.CMD_PRIVATE !== "false", ALLOW_FROMME = process.env.CMD_ALLOW_FROMME === "true", BLOCKED = new Set(["__proto__", 'constructor', "prototype"]), TYPES = new Set(["sticker", "image", "video", 'audio', "document"]), FILE_REGEX = /^[a-z0-9]+-[a-f0-9]+\.[a-z0-9]{1,6}$/;
function normalize(left) { const options = { bEaNP: "NFKC" }; return String(left || '')["normalize"]("NFKC")['replace'](/\s+/g, '\x20')["trim"]().toLowerCase(); }
function validateTrigger(value, value2) { const helpers = { YMySA: function (value3) { return value3(); }, yxrAO: function (left2, right) { return left2 > right; }, Lzgvo: function (left3, right2) { return left3 === right2; }, emcbu: "baFPK", uypMd: function (left4, right3) { return left4 || right3; }, xwiAg: function (value4, value5, value6) { return value4(value5, value6); } }; if (!value)
    return lang.TRIGGER_CANNOT_BE_EMPTY; if (helpers.yxrAO(value.length, MAX_TRIGGER_LENGTH))
    return fmt(lang.TRIGGER_IS_TOO_LONG_MAX_CHARACTERS, { MAX_TRIGGER_LENGTH: MAX_TRIGGER_LENGTH }); if (/[\u0000-\u001f\u007f]/.test(value))
    return lang.TRIGGER_CONTAINS_INVALID; if (BLOCKED.has(value))
    return lang.THAT_TRIGGER_NAME_IS_RESERVED; const text = String(helpers["uypMd"](value2, '')).toLowerCase(); if (text && value.startsWith(text))
    return helpers.xwiAg(fmt, lang.TRIGGERS_CANNOT_START_WITH_THE, { prefix: value2 }); return null; }
function escapeRegex(value7) { const options2 = { XgekM: "\\$&" }; return value7.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
let cache = null, loadErrorLogged = false;
function emptyData() { return Object.create(null); }
function loadStore() { const helpers2 = { cnwfc: function (value8) { return value8(); }, cRikr: function (left5, right4) { return left5 !== right4; }, RCoNX: "AkYcr", datdw: function (left6, right5) { return left6 !== right5; }, BoSPY: function (value9) { return value9(); }, fbUJR: "object", dDugn: 'string', CWPKB: function (left7, right6) { return left7 === right6; }, giOEW: "contains", vlnZx: "exact", frBmQ: function (left8, right7) { return left8 === right7; }, AWtZn: function (value10, value11) { return value10(value11); }, oNikd: function (value12, value13) { return value12(value13); }, SxHJU: "setcmd load error:" }; try {
    fs.mkdirSync(MEDIA_DIR, { recursive: true });
    if (!fs.existsSync(STORE_FILE))
        return { data: helpers2.cnwfc(emptyData), error: null };
    const text2 = fs["readFileSync"](STORE_FILE, 'utf8').trim();
    if (!text2) {
        return { data: helpers2.cnwfc(emptyData), error: null };
    }
    let left9;
    try {
        left9 = JSON.parse(text2);
    }
    catch {
        return { data: null, error: lang.DATA_SETCMD_JSON_CONTAINS_INVALID };
    }
    if (!left9 || helpers2.datdw(typeof left9, "object") || Array.isArray(left9))
        return { data: null, error: lang.DATA_SETCMD_JSON_HAS_AN_INVALID };
    const data = helpers2.BoSPY(emptyData);
    for (const [item, item2] of Object.entries(left9)) {
        if (BLOCKED.has(item))
            continue;
        if (!item2 || helpers2.cRikr(typeof item2, "object"))
            continue;
        if (typeof item2.file !== "string" || !FILE_REGEX.test(item2.file))
            continue;
        if (!TYPES.has(item2.type))
            continue;
        data[item] = { file: item2.file, type: item2.type, mimetype: helpers2.CWPKB(typeof item2.mimetype, 'string') ? item2.mimetype : '', mode: helpers2.CWPKB(item2.mode, "contains") ? "contains" : "exact", ptt: item2.ptt === true, gifPlayback: helpers2.CWPKB(item2.gifPlayback, true), isAnimated: helpers2.CWPKB(item2.isAnimated, true), fileName: helpers2.frBmQ(typeof item2.fileName, "string") ? item2.fileName : '', caption: typeof item2.caption === "string" ? item2.caption : '', size: helpers2.AWtZn(Number, item2.size) || 0, createdAt: helpers2.oNikd(Number, item2.createdAt) || 0 };
    }
    return { data: data, error: null };
}
catch (error) {
    return console.error("setcmd load error:", error), { data: null, error: lang.COULD_NOT_READ_THE_TRIGGER_STORAGE };
} }
function getStore() { const helpers3 = { JvMjo: function (value14, value15) { return value14(value15); }, zJmOX: function (value16) { return value16(); }, NDUMU: "cExCV", yNTKc: function (left10, right8) { return left10 !== right8; }, dpSkA: "JJRyT", BQXJM: "setcmd storage error:" }; if (cache)
    return { data: cache.data, error: null }; const data2 = helpers3.zJmOX(loadStore); if (data2.error)
    return (!loadErrorLogged && ((console.error("setcmd storage error:", data2.error), loadErrorLogged = true)), data2); return loadErrorLogged = false, cache = { data: data2.data, contains: null }, { data: cache.data, error: null }; }
function saveStore(data3) { const helpers4 = { ekPLb: function (value17, value18, value19) { return value17(value18, value19); }, qFUWY: function (left11, right9) { return left11 !== right9; }, mrlPB: "veaVj", qfrhv: function (left12, right10) { return left12 + right10; }, deafl: "setcmd save error:" }; try {
    {
        fs.mkdirSync(DATA_DIR, { recursive: true });
        const items = ''["concat"](STORE_FILE, '.').concat(process.pid, '.tmp');
        return fs.writeFileSync(items, helpers4.qfrhv(JSON.stringify(data3, null, 2), '\x0a')), fs.renameSync(items, STORE_FILE), cache = { data: data3, contains: null }, true;
    }
}
catch (error2) {
    return console.error("setcmd save error:", error2), false;
} }
function containsList() { const helpers5 = { nabjg: function (left13, right11) { return left13 + right11; }, YBobk: function (left14, right12) { return left14 === right12; }, XTOhw: "YJqVq", YCDMW: "XSnfz", nxwBY: function (left15, right13) { return left15 !== right13; }, mMvNV: "contains", WXmEu: function (value20, value21) { return value20(value21); } }; if (!cache)
    return []; if (!cache.contains) {
    {
        cache.contains = [];
        for (const [item3, item4] of Object.entries(cache.data)) {
            {
                if (helpers5.nxwBY(item4.mode, "contains"))
                    continue;
                cache['contains'].push({ trigger: item3, re: new RegExp("(^|[^\\p{L}\\p{N}_])".concat(helpers5.WXmEu(escapeRegex, item3), "($|[^\\p{L}\\p{N}_])"), 'u') });
            }
        }
    }
} return cache.contains; }
function has(value22, value23) { return Object['prototype']['hasOwnProperty'].call(value22, value23); }
function mediaPath(value24) { if (!FILE_REGEX.test(value24))
    throw new Error(lang.INVALID_MEDIA_FILE_NAME); return path.join(MEDIA_DIR, value24); }
function cleanupOrphans(value25, value26) { const options3 = { vwvzZ: 'yDtaw', djUTW: function (value27, value28) { return value27(value28); } }, set = new Set(Object["values"](value25).map(item5 => item5.file)); for (const value29 of new Set(value26)) {
    {
        if (!value29 || set.has(value29))
            continue;
        try {
            fs.unlinkSync(options3.djUTW(mediaPath, value29));
        }
        catch { }
    }
} }
const WRAPPERS = ["ephemeralMessage", "viewOnceMessage", 'viewOnceMessageV2', "viewOnceMessageV2Extension", "documentWithCaptionMessage", 'editedMessage'];
function unwrap(value30) { const helpers6 = { BFyIY: function (left16, right14) { return left16 < right14; }, QOeHD: function (left17, right15) { return left17 || right15; } }; let right16 = value30; for (let value31 = 0; helpers6.BFyIY(value31, 5) && right16; value31++) {
    const value32 = WRAPPERS.find(item6 => right16[item6]?.message);
    if (!value32)
        break;
    right16 = right16[value32].message;
} return helpers6.QOeHD(right16, null); }
function getMedia(value33) { const options4 = { auhma: 'sticker', MAhMT: "image", TsaPO: "video", Xmxkw: "document" }, mediaMessage = unwrap(value33); if (!mediaMessage)
    return null; if (mediaMessage.stickerMessage)
    return { type: "sticker", data: mediaMessage.stickerMessage }; if (mediaMessage.imageMessage)
    return { type: "image", data: mediaMessage.imageMessage }; if (mediaMessage.videoMessage)
    return { type: "video", data: mediaMessage.videoMessage }; if (mediaMessage.audioMessage)
    return { type: "audio", data: mediaMessage.audioMessage }; if (mediaMessage.documentMessage)
    return { type: "document", data: mediaMessage.documentMessage }; return null; }
function toNumber(value34) { const helpers7 = { WudIE: function (left18, right17) { return left18 == right17; }, EEwJl: function (left19, right18) { return left19 === right18; }, HKnoa: "number", VCBQw: function (left20, right19) { return left20 === right19; }, LAPwV: "function", mNRzl: function (value35, value36) { return value35(value36); } }; if (helpers7.WudIE(value34, null))
    return 0; if (helpers7.EEwJl(typeof value34, "number"))
    return value34; if (helpers7.VCBQw(typeof value34.toNumber, "function"))
    return value34.toNumber(); return helpers7.mNRzl(Number, value34) || 0; }
function extensionFor(data4) { const helpers8 = { IwZUL: function (left21, right20) { return left21 === right20; }, TmxYT: "jpeg", xLkAy: "jpg", fTtbJ: function (left22, right21) { return left22 === right21; }, nMdBG: "mpeg" }, value37 = data4["data"]?.fileName || ''; if (value37.includes('.')) {
    const text3 = value37['split']('.')["pop"]().toLowerCase();
    if (/^[a-z0-9]{1,5}$/.test(text3))
        return text3;
} const value38 = data4['data']?.["mimetype"] || ''.split(';')[0], value39 = value38["split"]('/')[0x1] || ''.toLowerCase(); if (helpers8.IwZUL(value39, "jpeg"))
    return "jpg"; if (helpers8.fTtbJ(value39, "mpeg"))
    return "mp3"; if (/^[a-z0-9]{1,5}$/.test(value39))
    return value39; return "bin"; }
async function downloadToBuffer(data5) { const helpers9 = { orRbY: function (left23, right22) { return left23 === right22; }, MpnVz: "jpeg", iaGzr: "jpg", YFsdn: "mpeg", xnFDP: 'mp3', sqSPq: 'bin', VTDNR: function (value40, value41, value42) { return value40(value41, value42); }, BTeYS: 'YnroI' }, result = await helpers9.VTDNR(downloadContentFromMessage, data5.data, data5.type), items2 = []; for await (const value43 of result) {
    items2.push(value43);
} return Buffer.concat(items2); }
function writeMediaFile(value44, value45) { const helpers10 = { HDfzw: function (left24, right23) { return left24 + right23; }, xdypw: function (value46, value47) { return value46(value47); } }; fs.mkdirSync(MEDIA_DIR, { recursive: true }); const right24 = helpers10.HDfzw(''["concat"](Date["now"]()["toString"](0x24), '-').concat(crypto["randomBytes"](0x6).toString("hex")), '.'.concat(helpers10.xdypw(extensionFor, value45))); return fs.writeFileSync(mediaPath(right24), value44, { flag: 'wx' }), right24; }
function removeMediaFile(value48) { const options5 = { biHqf: function (value49, value50) { return value49(value50); } }; try {
    fs.unlinkSync(options5.biHqf(mediaPath, value48));
}
catch { } }
function buildEntry(data6, file, size, value51) { const helpers11 = { eoihF: function (left25, right25) { return left25 === right25; }, vrQbD: function (left26, right26) { return left26 === right26; }, bOGBJ: "video", yUUhW: function (left27, right27) { return left27 === right27; }, OOrjA: "sticker", uXqVT: function (left28, right28) { return left28 === right28; }, CkbOl: "document", RGYmI: function (left29, right29) { return left29 === right29; }, hggLV: 'string' }, mimeType = data6.data || {}; return { file: file, type: data6.type, mimetype: mimeType.mimetype || '', mode: value51, ptt: helpers11.eoihF(data6.type, "audio") && helpers11.vrQbD(mimeType.ptt, true), gifPlayback: helpers11.eoihF(data6.type, "video") && mimeType.gifPlayback === true, isAnimated: helpers11.yUUhW(data6.type, "sticker") && helpers11.eoihF(mimeType.isAnimated, true), fileName: helpers11.uXqVT(data6.type, "document") ? mimeType.fileName || '' : '', caption: helpers11.RGYmI(typeof mimeType.caption, "string") ? mimeType.caption : '', size: size, createdAt: Date.now() }; }
function buildContent(mimeType2, value52) { const helpers12 = { gfKYS: function (left30, right30) { return left30 == right30; }, GXLCQ: function (left31, right31) { return left31 === right31; }, BVRCA: "function", wUKsw: function (value53, value54) { return value53(value54); }, xfKRE: 'setcmd\x20save\x20error:', XyMzV: "sticker", xeUlg: 'video', jfhxB: "yqNTd", Ekour: "audio", TKEHW: 'audio/mpeg', XNllE: 'document', cFNDC: function (left32, right32) { return left32 === right32; }, tRRGa: "UXaUq", AanNR: "application/octet-stream", HZCyC: 'file' }; switch (mimeType2.type) {
    case "sticker": return { sticker: value52 };
    case 'image': return mimeType2.caption ? { image: value52, caption: mimeType2.caption } : { image: value52 };
    case "video": {
        {
            const options6 = { video: value52 };
            if (mimeType2.caption)
                options6.caption = mimeType2.caption;
            if (mimeType2.gifPlayback)
                options6.gifPlayback = true;
            if (mimeType2.mimetype)
                options6.mimetype = mimeType2.mimetype;
            return options6;
        }
    }
    case "audio": return { audio: value52, mimetype: mimeType2.mimetype || "audio/mpeg", ptt: mimeType2.ptt };
    case "document": {
        {
            const options7 = { document: value52, mimetype: mimeType2.mimetype || "application/octet-stream", fileName: mimeType2.fileName || "file" };
            if (mimeType2.caption)
                options7.caption = mimeType2.caption;
            return options7;
        }
    }
    default: throw new Error(lang.UNSUPPORTED_MEDIA_TYPE);
} }
const sentIds = new Set();
function rememberSent(value55) { const options8 = { Gtsyo: function (left33, right33) { return left33 > right33; } }; if (!value55)
    return; sentIds.add(value55), options8.Gtsyo(sentIds.size, SEEN_MAX) && sentIds.delete(sentIds["values"]()["next"]().value); }
async function sendEntry(value56, value57, quoted, file2) { const helpers13 = { ORBoI: function (left34, right34) { return left34 !== right34; }, nHgrJ: "SiTxh", UhmYl: function (left35, right35) { return left35 === right35; }, AxFVb: "ywTyg", fPttS: "MEDIA_MISSING", ohRXY: function (value58, value59, value60) { return value58(value59, value60); }, LjvRE: function (value61, value62) { return value61(value62); } }; let left36; try {
    left36 = fs.readFileSync(mediaPath(file2.file));
}
catch (error3) {
    {
        if (error3 && helpers13.UhmYl(error3.code, "ENOENT")) {
            {
                const error4 = new Error("MEDIA_MISSING");
                error4.code = "MEDIA_MISSING";
                throw error4;
            }
        }
        throw error3;
    }
} const result2 = await value56.sendMessage(value57, helpers13.ohRXY(buildContent, file2, left36), quoted ? { quoted: quoted } : {}); return helpers13.LjvRE(rememberSent, result2?.["key"]?.id), result2; }
const seen = new Set(), lastFired = new Map();
function markSeen(value63) { const options9 = { wONWo: function (left37, right36) { return left37 > right36; } }; seen.add(value63), options9.wONWo(seen.size, SEEN_MAX) && seen.delete(seen["values"]()["next"]().value); }
async function handle(value64, key, left38) { const helpers14 = { Oqfkv: "\\$&", mGrcD: function (left39, right37) { return left39 === right37; }, gRzrg: "MEDIA_MISSING", YtKnY: "setcmd: saved media file is missing on disk for a trigger.", zHTUK: "setcmd auto-reply error:", KgelA: function (left40, right38) { return left40 > right38; }, HVzYc: 'setcmd\x20save\x20error:', lPDDp: "status@broadcast", RjcVi: '@g.us', WBJKl: function (left41, right39) { return left41 > right39; }, kiAJy: function (value65, value66) { return value65(value66); }, wdbYv: function (value67) { return value67(); }, taUqk: function (value68, value69, value70) { return value68(value69, value70); }, CMBCg: "rVkzd", zquBc: function (left42, right40) { return left42 === right40; }, aWhFb: "uXyUe", FSjge: 'fNIlq', depuQ: function (left43, right41) { return left43 === right41; }, xMmtR: "BDenT", JHQKa: "zfoug", leDdx: function (value71, value72, value73) { return value71(value72, value73); }, hclwp: function (value74, value75) { return value74(value75); }, ZaGKP: function (left44, right42) { return left44 < right42; }, wPBSo: function (left45, right43) { return left45 > right43; }, IeLGi: function (value76, value77, value78, value79, value80) { return value76(value77, value78, value79, value80); }, jgYSh: function (left46, right44) { return left46 === right44; }, uzXvr: "XAOAC", tguqA: function (left47, right45) { return left47 === right45; }, DVkLi: function (left48, right46) { return left48 === right46; }, ueQmT: "AOXYW", BBuuG: "xYTnN" }; try {
    if (!key || !key.message || !key.key)
        return;
    const jid = key['key'].remoteJid, id = key['key'].id;
    if (!jid || !id || jid === "status@broadcast")
        return;
    if (sentIds.has(id))
        return;
    if (key["key"].fromMe && !ALLOW_FROMME)
        return;
    const left49 = jid.endsWith("@g.us");
    if (!left49 && !/@(s\.whatsapp\.net|lid)$/.test(jid))
        return;
    if (left49 && !AUTO_GROUPS)
        return;
    if (!left49 && !AUTO_PRIVATE)
        return;
    const items3 = ''["concat"](jid, '|').concat(id);
    if (seen.has(items3))
        return;
    const value81 = unwrap(key.message), value82 = value81?.conversation || value81?.["extendedTextMessage"]?.text || '';
    if (!value82 || helpers14.WBJKl(value82.length, MAX_TEXT_LENGTH))
        return;
    const right47 = normalize(value82);
    if (!right47)
        return;
    const text4 = helpers14['kiAJy'](String, left38 || process.env.PREFIX || '.').toLowerCase();
    if (text4 && right47.startsWith(text4))
        return;
    const { data: data7, error: error5 } = helpers14.wdbYv(getStore);
    if (error5 || !data7)
        return;
    let left50 = null;
    if (helpers14.taUqk(has, data7, right47)) {
        left50 = right47;
    }
    else {
        for (const value83 of helpers14.wdbYv(containsList)) {
            {
                if (value83['re'].test(right47)) {
                    {
                        left50 = value83.trigger;
                        break;
                    }
                }
            }
        }
    }
    if (!left50)
        return;
    if (!await helpers14.leDdx(canUse, value64, key))
        return;
    helpers14.hclwp(markSeen, items3);
    const items4 = ''['concat'](jid, '|').concat(left50), left51 = Date.now();
    if (helpers14.ZaGKP(left51 - (lastFired.get(items4) || 0), COOLDOWN_MS))
        return;
    lastFired.set(items4, left51), helpers14.wPBSo(lastFired.size, SEEN_MAX) && lastFired.delete(lastFired["keys"]()['next']().value), await helpers14.IeLGi(sendEntry, value64, jid, key, data7[left50]);
}
catch (error6) {
    {
        if (error6 && helpers14.tguqA(error6.code, "MEDIA_MISSING"))
            console.error("setcmd: saved media file is missing on disk for a trigger.");
        else {
            console.error('setcmd\x20auto-reply\x20error:', error6);
        }
    }
} }
const attached = new WeakSet();
function attach(value84, value85) { const helpers15 = { MOPTQ: function (left52, right48) { return left52 !== right48; }, uSXFK: "dGvIi", lVKol: "EBEvH", jkEvH: function (left53, right49) { return left53 !== right49; }, gSDjo: function (value86, value87, value88, value89) { return value86(value87, value88, value89); }, BmMsl: function (left54, right50) { return left54 !== right50; }, WAXcg: 'function', NftRj: "messages.upsert" }; if (!value84 || !value84.ev || helpers15.BmMsl(typeof value84['ev'].on, "function"))
    return false; if (attached.has(value84))
    return false; return attached.add(value84), value84['ev'].on("messages.upsert", ({ messages: left55, type: type }) => { {
    if (helpers15.jkEvH(type, "notify"))
        return;
    for (const value90 of left55 || []) {
        helpers15["gSDjo"](handle, value84, value90, value85).catch(value91 => console.error("setcmd listener error:", value91));
    }
} }), true; }
module.exports = { DATA_DIR: DATA_DIR, MEDIA_DIR: MEDIA_DIR, STORE_FILE: STORE_FILE, MAX_TRIGGERS: MAX_TRIGGERS, MAX_BYTES: MAX_BYTES, normalize: normalize, validateTrigger: validateTrigger, getStore: getStore, saveStore: saveStore, has: has, getMedia: getMedia, unwrap: unwrap, toNumber: toNumber, downloadToBuffer: downloadToBuffer, writeMediaFile: writeMediaFile, removeMediaFile: removeMediaFile, buildEntry: buildEntry, cleanupOrphans: cleanupOrphans, sendEntry: sendEntry, handle: handle, attach: attach };
