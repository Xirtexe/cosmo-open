'use strict';
const { getString, fmt } = require("../lang/lang"), lang = getString("document"), fs = require('fs'), os = require('os'), path = require("path"), handlers = {}, LIMITS = { maxImages: 15, maxImageBytes: 15728640, maxPdfBytes: 20971520, maxOcrImageBytes: 10485760, maxTextChars: 3000, maxPdfPages: 100, maxReplyChars: 16000, chunkChars: 4000, queueTtlMs: 1800000, downloadTimeoutMs: 60000, buildTimeoutMs: 90000, ocrTimeoutMs: 120000, ocrIdleMs: 600000 }, ASSETS = path.join(__dirname, '..', '..', "assets"), FONT_DIR = process.env.DOCTOOLS_FONT_DIR || path.join(ASSETS, "fonts"), TESS_DIR = process.env.DOCTOOLS_TESSDATA_DIR || path.join(ASSETS, 'tessdata'), TMP_ROOT = path.join(os.tmpdir(), "cosmo-document-tools"), FONT_FILES = { lat: "NotoSans-Regular.ttf", mal: 'Manjari-Regular.ttf', ara: "NotoSansArabic-Regular.ttf" }, OCR_LANGS = { eng: ["eng"], mal: ["mal"], ara: ["ara"], all: ["eng", "mal", "ara"] };
class DocError extends Error {
}
const italic = value => String(value)["split"]('\x0a')["map"](item => { const value2 = item["trim"](); return value2 ? '_'["concat"](value2, '_') : ''; }).join('\x0a');
function withTimeout(value3, value4, value5) { const options = { alsSn: function (value6, value7, value8) { return value6(value7, value8); } }; let left; const promise = new Promise((value9, value10) => { left = options.alsSn(setTimeout, () => value10(new DocError(fmt(lang.TIMED_OUT_TRY_A_SMALLER_FILE, { label: value5 }))), value4); }); return Promise['race']([value3, promise]).finally(() => clearTimeout(left)); }
function toNum(value11) { const helpers = { lreZW: function (left2, right) { return left2 == right; }, ytjQG: function (left3, right2) { return left3 === right2; }, mylEu: "number", xCQur: function (left4, right3) { return left4 === right3; }, ZWWRl: 'function' }; if (helpers.lreZW(value11, null))
    return 0; if (helpers.ytjQG(typeof value11, "number"))
    return value11; if (helpers.xCQur(typeof value11.toNumber, "function"))
    return value11.toNumber(); return Number(value11) || 0; }
const mb = left5 => ''.concat((left5 / 0x400 / 0x400).toFixed(0), " MB");
function argText(left6) { const options2 = { oEOMo: function (value12, value13) { return value12(value13); } }; if (Array.isArray(left6))
    return String(left6[0x1] ?? '').trim(); return options2['oEOMo'](String, left6 ?? '').trim(); }
async function mkTmp() { const options3 = { qIEYc: 'job-' }; return await fs["promises"].mkdir(TMP_ROOT, { recursive: true }), fs["promises"].mkdtemp(path.join(TMP_ROOT, "job-")); }
async function rmrf(value14) { if (value14)
    await fs["promises"]['rm'](value14, { 'recursive': true, 'force': true }).catch(() => { }); }
((async () => { const helpers2 = { VTfNm: function (value15, value16) { return value15(value16); }, NHGDm: "KrmCo", XwFov: 'DxXBJ', UuIZa: function (left7, right4) { return left7 === right4; }, ziJVc: 'TLNim', bqaHD: function (left8, right5) { return left8 > right5; }, Aukcc: function (left9, right6) { return left9 - right6; }, lrRxw: function (left10, right7) { return left10 * right7; } }; try {
    {
        const result = await fs["promises"].readdir(TMP_ROOT), value17 = Date.now();
        for (const value18 of result) {
            {
                const text = path.join(TMP_ROOT, value18), result2 = await fs["promises"]["stat"](text).catch(() => null);
                if (result2 && helpers2.bqaHD(helpers2.Aukcc(value17, result2.mtimeMs), 7200000))
                    await helpers2.VTfNm(rmrf, text);
            }
        }
    }
}
catch { } })());
function unwrap(value19) { const options4 = { FSBjJ: function (left11, right8) { return left11 || right8; } }; let right9 = value19; for (let value20 = 0; value20 < 5 && right9; value20++) {
    const right10 = right9["ephemeralMessage"]?.message || right9["viewOnceMessage"]?.message || right9["viewOnceMessageV2"]?.message || right9['viewOnceMessageV2Extension']?.message || right9["documentWithCaptionMessage"]?.message || right9["editedMessage"]?.message;
    if (!right10)
        break;
    right9 = right10;
} return options4.FSBjJ(right9, null); }
function findContext(value21) { const helpers3 = { cAJPS: function (value22, value23) { return value22(value23); }, uZsoz: function (left12, right11) { return left12 === right11; }, mKQXx: "object" }, value24 = helpers3.cAJPS(unwrap, value21); if (!value24)
    return null; for (const value25 of Object.keys(value24)) {
    const value26 = value24[value25] && helpers3.uZsoz(typeof value24[value25], "object") ? value24[value25].contextInfo : null;
    if (value26)
        return value26;
} return null; }
const getJid = jid => jid.jid || jid.chat || jid.from || jid["key"]?.remoteJid || jid['data']?.["key"]?.remoteJid, getRaw = message => message.data || message.raw || message.mek || (message.key && message.message ? message : null) || null, getSock = (client, left13) => left13 && typeof left13.sendMessage === "function" ? left13 : client.client, getSenderId = sender => String(sender.sender || sender.participant || sender["data"]?.["key"]?.participant || getJid(sender) || "unknown");
async function say(reply, value27, value28, value29 = false) { const helpers4 = { qkdTh: function (value30, value31) { return value30(value31); }, GgtFM: 'function', lnimy: function (value32, value33, value34) { return value32(value33, value34); }, wXOYp: function (value35, value36) { return value35(value36); } }, text2 = value29 ? value28 : helpers4.qkdTh(italic, value28); if (typeof reply.reply === "function")
    return reply.reply(text2); return helpers4["lnimy"](getSock, reply, value27).sendMessage(helpers4.wXOYp(getJid, reply), { text: text2 }, { quoted: getRaw(reply) || undefined }); }
async function sendDocument(value37, value38, value39, fileName, mimeType) { const helpers5 = { Egroi: function (value40, value41, value42) { return value40(value41, value42); }, Fxnkt: function (value43, value44) { return value43(value44); } }; return helpers5['Egroi'](getSock, value37, value38).sendMessage(helpers5.Fxnkt(getJid, value37), { document: value39, mimetype: mimeType, fileName: fileName }, { quoted: getRaw(value37) || undefined }); }
let baileysCache;
async function loadBaileys() { const helpers6 = { kzbWI: "ara", MCsZV: 'baileys', HOPTD: '@adiwajshing/baileys', TCsnD: "Fednw", AKfeh: 'pnGrO', QoEbu: function (value45, value46) { return value45(value46); }, pMlUL: function (left14, right12) { return left14 === right12; }, PoCJP: "ybGEw" }; if (baileysCache)
    return baileysCache; for (const value47 of ["@whiskeysockets/baileys", "baileys", "@adiwajshing/baileys"]) {
    try {
        return baileysCache = helpers6.QoEbu(require, value47), baileysCache;
    }
    catch { }
    try {
        return baileysCache = await import(value47), baileysCache;
    }
    catch { }
} return null; }
const silentLogger = { level: "silent", trace() { }, debug() { }, info() { }, warn() { }, error() { }, child() { return silentLogger; } };
async function resolveMedia(replyMessage, value48) { const helpers7 = { Wqncq: 'application/pdf', JTwAB: "pdf", gzxgm: "image", bNrJL: "buffer", HpSrW: "other", KSJDG: function (left15, right13) { return left15 === right13; }, wkZau: "GhCFB", VZpGp: 'iIKaz', IoiAD: function (left16, right14) { return left16 === right14; }, IAHPe: '.pdf', UCLom: 'image/', gVIQO: function (left17, right15) { return left17 === right15; }, hSYfB: "tgcYQ", BdzDZ: "wVGnF", ebkYv: function (value49, value50) { return value49(value50); }, FxMSX: function (left18, right16) { return left18 < right16; }, kEtcY: function (left19, right17) { return left19 - right17; }, jJFGk: "left", CBHch: function (left20, right18) { return left20 === right18; }, uIqzO: "string", dJJoh: function (value51, value52, value53) { return value51(value52, value53); }, qBwdh: function (value54, value55) { return value54(value55); }, cVNNh: function (left21, right19) { return left21 !== right19; }, DwbQE: "jrXmI", pJhWS: function (value56, value57, value58) { return value56(value57, value58); }, brHly: function (value59, value60, value61) { return value59(value60, value61); }, UfkfK: function (value62, value63) { return value62(value63); }, yuHxZ: function (value64, value65) { return value64(value65); } }, message2 = helpers7.ebkYv(getRaw, replyMessage), value66 = helpers7.dJJoh(getSock, replyMessage, value48), jid2 = helpers7.qBwdh(getJid, replyMessage), helper = (value67, value68) => { const options5 = { dWzNF: function (value69) { return value69(); }, SgiWK: "buffer" }, mediaMessage = unwrap(value67); if (!mediaMessage)
    return null; let left22, text3 = "other"; if (mediaMessage.imageMessage) {
    left22 = mediaMessage.imageMessage, text3 = "image";
}
else {
    if (mediaMessage.documentMessage) {
        left22 = mediaMessage.documentMessage;
        const value70 = left22['mimetype'] || ''.toLowerCase(), value71 = left22["fileName"] || ''.toLowerCase();
        if (helpers7.IoiAD(value70, "application/pdf") || value71.endsWith(".pdf"))
            text3 = "pdf";
        else {
            if (value70.startsWith("image/"))
                text3 = "image";
        }
    }
    else {
        if (mediaMessage.stickerMessage || mediaMessage.videoMessage || mediaMessage.audioMessage) {
            left22 = mediaMessage.stickerMessage || mediaMessage.videoMessage || mediaMessage.audioMessage;
        }
        else
            return null;
    }
} return { kind: text3, mimetype: left22.mimetype || '', fileName: left22.fileName || '', size: helpers7.ebkYv(toNum, left22.fileLength), download: async () => { const result3 = await options5.dWzNF(loadBaileys); if (!result3?.downloadMediaMessage)
        throw new DocError(lang.BAILEYS_DOWNLOADMEDIAMESSAGE_IS); return result3.downloadMediaMessage(value68, "buffer", {}, { logger: silentLogger, reuploadRequest: value66?.["updateMediaMessage"]?.bind(value66) }); } }; }, participant = helpers7.qBwdh(findContext, message2?.message); if (participant?.quotedMessage) {
    {
        const options6 = { key: { remoteJid: jid2, id: participant.stanzaId, participant: participant.participant, fromMe: false }, message: participant.quotedMessage }, value72 = helpers7.pJhWS(helper, participant.quotedMessage, options6);
        if (value72)
            return value72;
    }
} if (message2?.message) {
    const value73 = helpers7.brHly(helper, message2.message, message2);
    if (value73)
        return value73;
} const left23 = replyMessage.reply_message || replyMessage.quoted || null; if (left23 && typeof left23.download === "function") {
    const text4 = helpers7["UfkfK"](String, left23["mimetype"] || left23['mime'] || '').toLowerCase(), text5 = helpers7["UfkfK"](String, left23["fileName"] || left23['filename'] || '').toLowerCase();
    let text6 = "other";
    if (helpers7.IoiAD(text4, "application/pdf") || text5.endsWith(".pdf"))
        text6 = "pdf";
    else {
        if (text4.startsWith("image/") || left23.image)
            text6 = "image";
    }
    return { kind: text6, mimetype: text4, fileName: text5, size: helpers7.yuHxZ(toNum, left23.fileLength || left23.size), download: async () => { const result4 = await left23.download(); if (Buffer.isBuffer(result4))
            return result4; if (helpers7.CBHch(typeof result4, "string"))
            return fs['promises'].readFile(result4); throw new DocError(lang.COULD_NOT_DOWNLOAD_THE_REPLIED); } };
} return null; }
async function fetchBuffer(size, value74) { const helpers8 = { smzsK: function (left24, right20) { return left24 > right20; }, YPZpC: function (left25, right21) { return left25 !== right21; }, IAULk: "JOJen", BIWpW: "SorbQ", vPqkd: function (value75, value76) { return value75(value76); }, JtuZP: function (value77, value78, value79, value80) { return value77(value78, value79, value80); }, HSbcI: function (value81, value82) { return value81(value82); } }; if (size.size && helpers8.smzsK(size.size, value74)) {
    throw new DocError(fmt(lang.FILE_IS_TOO_LARGE_LIMIT_IS, { v1: helpers8.vPqkd(mb, size.size), v2: mb(value74) }));
} const result5 = await helpers8.JtuZP(withTimeout, size.download(), LIMITS.downloadTimeoutMs, lang.DOWNLOAD); if (!Buffer.isBuffer(result5) || result5.length === 0)
    throw new DocError(lang.COULD_NOT_DOWNLOAD_THE_MEDIA); if (helpers8.smzsK(result5.length, value74))
    throw new DocError(fmt(lang.FILE_IS_TOO_LARGE_LIMIT_IS, { v1: helpers8.vPqkd(mb, result5.length), v2: helpers8.HSbcI(mb, value74) })); return result5; }
const busy = new Set();
async function guarded(value83, value84, value85) { const helpers9 = { JBpbo: function (value86, value87) { return value86(value87); }, QZZan: function (value88, value89, value90, value91) { return value88(value89, value90, value91); }, xXecM: function (value92) { return value92(); }, hnEeK: function (left26, right22) { return left26 instanceof right22; }, DnXGm: function (value93, value94, value95, value96) { return value93(value94, value95, value96); }, MzVKE: "[document-tools]" }, value97 = helpers9.JBpbo(getSenderId, value83); if (busy.has(value97))
    return helpers9.QZZan(say, value83, value84, lang.YOUR_PREVIOUS_DOCUMENT_JOB_IS); busy.add(value97); try {
    await helpers9.xXecM(value85);
}
catch (error) {
    if (helpers9.hnEeK(error, DocError))
        await helpers9["DnXGm"](say, value83, value84, error['message']).catch(() => { });
    else
        console.error("[document-tools]", error), await helpers9['DnXGm'](say, value83, value84, lang["SOMETHING_WENT_WRONG_WHILE"]).catch(() => { });
}
finally {
    busy.delete(value97);
} }
const sharp = ((() => { const helpers10 = { kIyGt: function (value98, value99) { return value98(value99); }, kuyGK: function (left27, right23) { return left27 === right23; }, UTvvt: "mal", AYrQE: "ara", yvCGw: "lat", iWHBl: function (left28, right24) { return left28 === right24; }, ARfvl: function (left29, right25) { return left29 === right25; }, DjpnI: "yGxhM", itYZC: "sharp", QEggH: "thGVG" }; try {
    return helpers10.kIyGt(require, "sharp");
}
catch {
    return null;
} })()), { PDFDocument } = require("pdf-lib"), photoQueues = new Map(), queueKey = value100 => ''['concat'](getJid(value100), '|').concat(getSenderId(value100));
async function clearQueue(value101) { const options7 = { rtYeJ: function (value102, value103) { return value102(value103); } }, value104 = photoQueues.get(value101); if (!value104)
    return; options7.rtYeJ(clearTimeout, value104.timer), photoQueues.delete(value101), await options7.rtYeJ(rmrf, value104.dir); }
async function getQueue(value105) { const helpers11 = { lObLP: function (value106) { return value106(); }, BCsGk: function (value107, value108) { return value107(value108); }, ycsPj: function (value109, value110, value111) { return value109(value110, value111); } }; let left30 = photoQueues.get(value105); !left30 && (left30 = { dir: await helpers11.lObLP(mkTmp), files: [], timer: null }, photoQueues.set(value105, left30)); helpers11.BCsGk(clearTimeout, left30.timer), left30.timer = helpers11.ycsPj(setTimeout, () => clearQueue(value105), LIMITS.queueTtlMs); if (left30['timer'].unref)
    left30["timer"].unref(); return left30; }
async function normaliseImage(value112) { const options8 = { TioXC: 'error', pIvNL: "#ffffff", oHDDv: "inside" }; if (!sharp)
    throw new DocError(lang.THE_SHARP_PACKAGE_IS_NOT_INSTALLED); try {
    return await sharp(value112, { 'failOn': "error" })["rotate"]()["flatten"]({ 'background': "#ffffff" })["resize"]({ 'width': 0x9b0, 'height': 0xdb4, 'fit': "inside", 'withoutEnlargement': true })["jpeg"]({ 'quality': 0x55 }).toBuffer();
}
catch {
    throw new DocError(lang.THAT_IMAGE_COULD_NOT_BE_READ_SEND);
} }
async function buildPdfFromImages(value113) { const helpers12 = { ruiRS: function (value114, value115, value116, value117) { return value114(value115, value116, value117); }, hQhTI: "Cosmo BOT", RigEw: function (left31, right26) { return left31 === right26; }, HtKUM: "QylXW", oOesi: function (value118, value119) { return value118(value119); }, qVfpo: function (left32, right27) { return left32 > right27; }, SGGFK: function (left33, right28) { return left33 / right28; }, GrzZS: function (left34, right29) { return left34 - right29; }, mITui: function (left35, right30) { return left35 * right30; }, IFQTF: function (left36, right31) { return left36 / right31; }, kAadm: function (left37, right32) { return left37 / right32; } }, result6 = await PDFDocument.create(); result6.setProducer("Cosmo BOT"); const value120 = 20; for (const value121 of value113) {
    {
        const result7 = await helpers12.oOesi(normaliseImage, await fs['promises'].readFile(value121)), result8 = await result6.embedJpg(result7), value122 = helpers12.qVfpo(result8.width, result8.height), [item2, item3] = value122 ? [841.89, 595.28] : [595.28, 841.89], value123 = result6.addPage([item2, item3]), right33 = Math.min(helpers12.SGGFK(helpers12.GrzZS(item2, helpers12.mITui(2, value120)), result8.width), helpers12.SGGFK(item3 - helpers12.mITui(2, value120), result8.height)), value124 = helpers12.mITui(result8.width, right33), right34 = result8.height * right33;
        value123.drawImage(result8, { x: helpers12.IFQTF(helpers12.GrzZS(item2, value124), 2), y: helpers12.kAadm(item3 - right34, 2), width: value124, height: right34 });
    }
} return Buffer.from(await result6.save()); }
async function addImageToQueue(value125, value126) { const helpers13 = { qNbsY: function (left38, right35) { return left38 >= right35; }, CNfFR: function (value127, value128, value129) { return value127(value128, value129); }, jQGaN: function (value130, value131, value132) { return value130(value131, value132); }, gTpMb: function (value133, value134) { return value133(value134); }, Xspkj: "png", Tyeim: function (value135, value136) { return value135(value136); }, EJrAy: function (left39, right36) { return left39 + right36; } }; if (helpers13.qNbsY(value125['files'].length, LIMITS.maxImages))
    throw new DocError(helpers13.CNfFR(fmt, lang.YOU_ALREADY_HAVE_IMAGES_QUEUED_THE, { v1: LIMITS.maxImages })); const result9 = await helpers13.jQGaN(fetchBuffer, value126, LIMITS.maxImageBytes), result10 = await helpers13["gTpMb"](sharp, result9)["metadata"]().catch(() => null); if (!result10 || !['jpeg', "png", "webp"].includes(result10.format))
    throw new DocError(lang.ONLY_JPG_PNG_OR_WEBP_IMAGES_ARE); const text7 = path.join(value125.dir, ''["concat"](helpers13["Tyeim"](String, helpers13["EJrAy"](value125["files"]['length'], 0x1))["padStart"](0x2, '0'), '.').concat(result10.format)); await fs["promises"].writeFile(text7, result9), value125["files"].push(text7); }
handlers.photopdf = async (value137, value138, value139) => { const helpers14 = { jAUeX: function (left40, right37) { return left40 < right37; }, cIKFw: "left", oDVEN: function (left41, right38) { return left41 === right38; }, peNAW: function (value140, value141) { return value140(value141); }, QMuku: function (value142, value143, value144) { return value142(value143, value144); }, tCCel: "VUmKm", ZXuGK: function (value145, value146, value147) { return value145(value146, value147); }, Shyca: 'image', BtpiY: "add", CXssX: "zPINs", uKggr: function (value148, value149, value150) { return value148(value149, value150); }, jVzOx: function (value151, value152, value153, value154) { return value151(value152, value153, value154); }, dLdCl: "fCcYT", MONlW: function (value155, value156) { return value155(value156); }, NUNEQ: function (value157, value158, value159, value160, value161, value162) { return value157(value158, value159, value160, value161, value162); }, aOlNe: "application/pdf", QtWXM: function (left42, right39) { return left42 > right39; }, nrfhH: function (left43, right40) { return left43 !== right40; }, kpqFH: "msaoO", FTPzV: function (value163, value164) { return value163(value164); }, EYRxI: function (value165, value166) { return value165(value166); }, CmMrd: function (left44, right41) { return left44 !== right41; }, FWdLV: "ggozB", Nllno: function (value167, value168) { return value167(value168); }, SMRBo: function (left45, right42) { return left45 === right42; }, LbBOB: "status", ykSYe: function (value169, value170, value171, value172) { return value169(value170, value171, value172); }, qQHcg: function (left46, right43) { return left46 !== right43; }, elAxI: "done", QEfCv: function (value173, value174, value175, value176) { return value173(value174, value175, value176); } }, text8 = helpers14['FTPzV'](argText, value138).toLowerCase(), value177 = helpers14.EYRxI(queueKey, value137); if (text8 === "clear") {
    return await helpers14.Nllno(clearQueue, value177), helpers14.jVzOx(say, value137, value139, lang.PHOTO_QUEUE_CLEARED);
} if (helpers14.SMRBo(text8, "status")) {
    const value178 = photoQueues.get(value177);
    return helpers14.ykSYe(say, value137, value139, value178?.["files"].length ? helpers14.uKggr(fmt, lang.IMAGES_QUEUED_SEND_PHOTOPDF_TO, { v1: value178["files"].length, v2: LIMITS.maxImages }) : lang.QUEUE_IS_EMPTY_REPLY_TO_AN_IMAGE);
} if (text8 && helpers14.qQHcg(text8, "add") && helpers14.qQHcg(text8, "done"))
    return helpers14.QEfCv(say, value137, value139, lang.USAGE_REPLY_TO_AN_IMAGE_PHOTOPDF); await guarded(value137, value139, async () => { const helpers15 = { SNqZI: function (value179, value180) { return helpers14.oDVEN(value179, value180); }, FPzWx: function (value181, value182) { return helpers14.peNAW(value181, value182); }, crMrN: function (value183, value184, value185) { return helpers14.QMuku(value183, value184, value185); } }; {
    const result11 = await helpers14.ZXuGK(resolveMedia, value137, value139), value186 = result11 && helpers14.oDVEN(result11.kind, "image");
    if (result11 && !value186 && text8 === "add")
        throw new DocError(lang.THAT_IS_NOT_AN_IMAGE);
    if (helpers14.oDVEN(text8, "add")) {
        {
            if (!value186)
                throw new DocError(lang.REPLY_TO_AN_IMAGE_WITH_PHOTOPDF);
            const result12 = await helpers14.peNAW(getQueue, value177);
            return await helpers14.uKggr(addImageToQueue, result12, result11), helpers14.jVzOx(say, value137, value139, helpers14.uKggr(fmt, lang.ADDED_REPLY_TO_MORE_IMAGES_WITH, { v1: result12["files"].length, v2: LIMITS.maxImages }));
        }
    }
    const left47 = photoQueues.get(value177);
    if (!value186 && !(left47 && left47["files"].length)) {
        throw new DocError(lang.REPLY_TO_AN_IMAGE_WITH_PHOTOPDF_OR);
    }
    const result13 = await getQueue(value177);
    try {
        if (value186)
            await addImageToQueue(result13, result11);
        const value187 = result13["files"].length, result14 = await helpers14.jVzOx(withTimeout, helpers14.MONlW(buildPdfFromImages, result13.files), LIMITS.buildTimeoutMs, lang.PDF_CREATION);
        await helpers14.NUNEQ(sendDocument, value137, value139, result14, "photos-".concat(Date.now(), '.pdf'), "application/pdf"), await helpers14.jVzOx(say, value137, value139, helpers14.ZXuGK(fmt, lang.PDF_CREATED_WITH_PAGE, { count: value187, v2: helpers14.QtWXM(value187, 1) ? 's' : '' }));
    }
    finally {
        await helpers14.peNAW(clearQueue, value177);
    }
} }); };
const SCRIPT_RANGES = { mal: [[3328, 3455]], ara: [[1536, 1791], [1872, 1919], [2208, 2303], [64336, 65023], [65136, 65279]] }, inRanges = (left48, value188) => value188.some(([item4, item5]) => left48 >= item4 && left48 <= item5);
function classify(value189) { const helpers16 = { mjwaM: function (value190, value191, value192) { return value190(value191, value192); }, uVmXI: "mal", JswSC: function (value193, value194, value195) { return value193(value194, value195); }, dAsvo: 'ara', kWZiH: function (left49, right44) { return left49 === right44; }, mHbXC: "join", foIDz: 'space', ydSOA: "neutral", euANm: "lat" }, value196 = value189.codePointAt(0); if (helpers16.mjwaM(inRanges, value196, SCRIPT_RANGES.mal))
    return "mal"; if (helpers16.JswSC(inRanges, value196, SCRIPT_RANGES.ara))
    return "ara"; if (helpers16.kWZiH(value196, 8204) || helpers16.kWZiH(value196, 8205))
    return "join"; if (/\s/u.test(value189))
    return "space"; if (/[\p{P}\p{S}\p{N}]/u.test(value189))
    return "neutral"; return "lat"; }
function splitRuns(value197) { const helpers17 = { cWkVm: function (value198, value199) { return value198(value199); }, XirSc: "mal", sDtRS: function (left50, right45) { return left50 === right45; }, LYZYs: "ara", RnmtG: "lat", nFJUM: "neutral", flcWY: function (left51, right46) { return left51 === right46; }, kCSOO: "KbvaY", VvNyu: "vrZmd" }, items = []; let text9 = null; for (const text10 of value197) {
    const left52 = helpers17.cWkVm(classify, text10);
    let left53;
    if (left52 === "mal" || helpers17.sDtRS(left52, "ara") || left52 === "lat")
        left53 = left52;
    else {
        if (!text9)
            left53 = "lat";
        else {
            if (left52 === "neutral" && text9.font === "mal")
                left53 = "lat";
            else
                left53 = text9.font;
        }
    }
    if (text9 && helpers17.flcWY(text9.font, left53))
        text9.text += text10;
    else
        (text9 = { font: left53, text: text10 }, items.push(text9));
} return items; }
function fontPaths() { const options9 = {}; for (const [item6, item7] of Object.entries(FONT_FILES)) {
    const text11 = path.join(FONT_DIR, item7);
    if (fs.existsSync(text11))
        options9[item6] = text11;
} return options9; }
function buildTextPdf(value200) { const helpers18 = { FxsZL: function (left54, right47) { return left54 === right47; }, RNmJA: 'fCeRh', Uhgpl: function (value201, value202) { return value201(value202); }, KbjUu: function (left55, right48) { return left55 < right48; }, IczTj: function (left56, right49) { return left56 - right49; }, aaslZ: 'left', IIkok: function (value203, value204, value205, value206) { return value203(value204, value205, value206); }, ZmKtB: function (value207, value208, value209) { return value207(value208, value209); }, tOalM: function (value210, value211) { return value210(value211); }, EwiIS: function (value212, value213) { return value212(value213); }, BqEvL: "dKGex", CMHZv: "data", uBpIt: "end", wEtQJ: "error", dAYcK: "lat", qdPEU: "Helvetica", gBxYf: function (left57, right50) { return left57 === right50; }, OSqbd: function (left58, right51) { return left58 !== right51; }, JYVZj: "Pimuy", zHYuL: "VIkJl", ILZQz: 'PctlT', xPGiK: "ara", OLiNM: "right", dwXIr: "HjRdh", LgBBu: function (value214, value215) { return value214(value215); }, bTKTv: "pdfkit", UnhyR: function (value216) { return value216(); }, ZVMZH: function (left59, right52) { return left59 !== right52; }, TiHeu: "luICb", pnFSN: function (value217, value218, value219) { return value217(value218, value219); }, TOPtK: function (left60, right53) { return left60 === right53; }, EubQQ: 'mal' }, value220 = helpers18.LgBBu(require, "pdfkit"), value221 = helpers18.UnhyR(fontPaths), set = new Set(), items2 = value200["split"]('\x0a').map(item8 => splitRuns(item8.replace(/\t/g, "    "))); items2.forEach(item9 => item9.forEach(item10 => set.add(item10.font))); for (const value222 of set) {
    {
        if (!value221[value222] && !helpers18.FxsZL(value222, "lat"))
            throw new DocError(helpers18.pnFSN(fmt, lang.FONT_FILE_MISSING_FOR_TEXT_IN_ASK, { v1: helpers18.TOPtK(value222, "mal") ? lang.MALAYALAM : lang.ARABIC, v2: FONT_FILES[value222], FONT_DIR: FONT_DIR }));
    }
} return new Promise((value223, value224) => { const helpers19 = { ByIuI: function (value225, value226) { return helpers18.tOalM(value225, value226); }, XPcOt: function (value227, value228) { return helpers18.EwiIS(value227, value228); } }; {
    const value229 = new value220({ size: 'A4', margin: 50, info: { Producer: "Cosmo BOT" } }), items3 = [];
    value229.on("data", value230 => items3.push(value230)), value229.on("end", () => value223(Buffer.concat(items3))), value229.on("error", value224);
    try {
        for (const [item11, item12] of Object.entries(value221))
            value229.registerFont(item11, item12);
        const value231 = value221.lat ? "lat" : "Helvetica", helper2 = left61 => left61 === "lat" ? value231 : left61;
        value229.fontSize(12);
        for (const value232 of items2) {
            if (helpers18.gBxYf(value232.length, 0) || value232.every(item13 => !item13["text"].trim())) {
                {
                    value229.moveDown(0.8);
                    continue;
                }
            }
            const right54 = value232.every(item14 => item14.font === "ara" || !item14["text"].trim() || item14.font === "lat" && /^[\s\d\p{P}\p{S}]+$/u.test(item14.text)), left62 = value232.some(item15 => item15.font === "ara");
            if (left62 && right54) {
                value229["font"]("ara").text(value232['map'](item16 => item16["text"]).join(''), { align: "right", lineGap: 4 });
            }
            else
                value232.forEach((item17, index) => { value229["font"](helpers18["Uhgpl"](helper2, item17["font"])).text(item17.text, { continued: helpers18.KbjUu(index, helpers18.IczTj(value232.length, 1)), lineGap: 4, align: "left" }); });
        }
        value229.end();
    }
    catch (error2) {
        value224(error2);
    }
} }); }
handlers.textpdf = async (replyMessage2, value233, value234) => { const helpers20 = { pJNLz: function (value235, value236) { return value235(value236); }, fWHTV: function (value237, value238) { return value237(value238); }, EHjFk: function (left63, right55) { return left63 !== right55; }, SFeUA: "DFAEw", WoFlw: function (value239, value240, value241) { return value239(value240, value241); }, McCvy: function (value242, value243, value244, value245) { return value242(value243, value244, value245); }, ZwRHL: function (value246, value247) { return value246(value247); }, CkvXD: function (left64, right56) { return left64 !== right56; }, YlIAH: function (left65, right57) { return left65 === right57; }, hIipm: "dXyFg" }; await helpers20.McCvy(guarded, replyMessage2, value234, async () => { let left66 = argText(value233); if (!left66) {
    const message3 = getRaw(replyMessage2), mediaMessage2 = helpers20.pJNLz(unwrap, findContext(message3?.['message'])?.quotedMessage);
    left66 = mediaMessage2?.["conversation"] || mediaMessage2?.["extendedTextMessage"]?.["text"] || mediaMessage2?.["imageMessage"]?.["caption"] || ''.trim();
    if (!left66 && replyMessage2.reply_message)
        left66 = helpers20["fWHTV"](String, replyMessage2["reply_message"]["text"] || '').trim();
} if (!left66)
    throw new DocError(lang.USAGE_TEXTPDF_TEXT_OR_REPLY_TO_A); const text12 = left66["replace"](/[\p{Extended_Pictographic}\uFE0E\uFE0F\u20E3]/gu, '').replace(/\r\n?/g, '\x0a'), left67 = Array['from'](left66).length; if (left67 > LIMITS.maxTextChars) {
    throw new DocError(helpers20.WoFlw(fmt, lang.TEXT_IS_TOO_LONG_CHARACTERS, { length: left67, v2: LIMITS.maxTextChars }));
} if (!text12.trim())
    throw new DocError(lang.NOTHING_TO_CONVERT_AFTER_REMOVING); const result15 = await helpers20.McCvy(withTimeout, helpers20.ZwRHL(buildTextPdf, text12), LIMITS.buildTimeoutMs, lang.PDF_CREATION); await sendDocument(replyMessage2, value234, result15, "text-".concat(Date.now(), ".pdf"), "application/pdf"), helpers20.CkvXD(text12.length, left66["replace"](/\r\n?/g, '\x0a').length) && (await say(replyMessage2, value234, lang.EMOJI_WERE_LEFT_OUT_OF_THE_PDF)); }); };
function chunkText(value248, left68) { const helpers21 = { fkPAR: function (left69, right58) { return left69 > right58; }, oazUT: function (left70, right59) { return left70 < right59; }, PIVDF: function (left71, right60) { return left71 * right60; } }, items4 = []; let left72 = value248; while (helpers21.fkPAR(left72.length, left68)) {
    let left73 = left72.lastIndexOf('\x0a', left68);
    if (left73 < left68 * 0.5)
        left73 = left72.lastIndexOf('\x20', left68);
    if (helpers21.oazUT(left73, helpers21.PIVDF(left68, 0.5)))
        left73 = left68;
    items4.push(left72.slice(0, left73)), left72 = left72["slice"](left73).replace(/^\s+/, '');
} if (left72)
    items4.push(left72); return items4; }
async function sendLongText(value249, value250, value251, right61) { const helpers22 = { TyNiZ: function (value252, value253, value254) { return value252(value253, value254); }, naVPW: function (left74, right62) { return left74 === right62; }, MWNZu: function (value255, value256) { return value255(value256); }, AGzCq: function (left75, right63) { return left75 + right63; }, Fpnhy: function (left76, right64) { return left76 > right64; } }, value257 = value251.length, items5 = value251.slice(0, LIMITS.maxReplyChars), value258 = helpers22.TyNiZ(chunkText, items5, LIMITS.chunkChars); for (let value259 = 0; value259 < value258.length; value259++) {
    const value260 = helpers22.naVPW(value259, 0) && right61 ? ''.concat(helpers22.MWNZu(italic, right61), '\x0a\x0a') : '';
    await say(value249, value250, helpers22.AGzCq(value260, value258[value259]), true);
} helpers22.Fpnhy(value257, items5.length) && await say(value249, value250, helpers22.TyNiZ(fmt, lang.OUTPUT_TRUNCATED_SHOWING_OF, { v1: items5.length, total: value257 })); }
handlers.pdftotext = async (value261, value262, value263) => { const helpers23 = { SEkKH: "pdf", umkrR: function (value264, value265, value266) { return value264(value265, value266); }, SYvpW: function (left77, right65) { return left77 === right65; }, lCRGY: function (value267, value268) { return value267(value268); }, OPfwv: "pdf-parse/lib/pdf-parse.js", WLjcb: function (value269, value270, value271, value272) { return value269(value270, value271, value272); }, Pvtbw: function (value273, value274, value275) { return value273(value274, value275); }, RwfLv: "QJjBJ", uhuru: "xHSlm", BbrFd: function (left78, right66) { return left78 instanceof right66; }, GtYol: function (left79, right67) { return left79 > right67; }, HCXHi: function (value276, value277, value278, value279, value280) { return value276(value277, value278, value279, value280); }, UDYHc: function (left80, right68) { return left80 > right68; }, iNjDE: function (value281, value282, value283, value284) { return value281(value282, value283, value284); } }; await helpers23.iNjDE(guarded, value261, value263, async () => { const result16 = await resolveMedia(value261, value263); if (!result16 || result16.kind !== "pdf")
    throw new DocError(lang.REPLY_TO_A_PDF_DOCUMENT_WITH); const result17 = await helpers23.umkrR(fetchBuffer, result16, LIMITS.maxPdfBytes); if (helpers23.SYvpW(result17["subarray"](0x0, 0x400).indexOf("%PDF-"), -1))
    throw new DocError(lang.THAT_FILE_IS_NOT_A_VALID_PDF); const value285 = helpers23.lCRGY(require, "pdf-parse/lib/pdf-parse.js"); let text13; try {
    text13 = await helpers23.WLjcb(withTimeout, helpers23.Pvtbw(value285, result17, { max: LIMITS.maxPdfPages }), LIMITS.buildTimeoutMs, lang.PDF_TEXT_EXTRACTION);
}
catch (error3) {
    {
        if (helpers23.BbrFd(error3, DocError))
            throw error3;
        if (/password/i.test(String(error3?.name || error3?.message)))
            throw new DocError(lang.THIS_PDF_IS_PASSWORD_PROTECTED);
        throw new DocError(lang.COULD_NOT_READ_THIS_PDF_IT_MAY_BE);
    }
} const text14 = helpers23["lCRGY"](String, text13['text'] || '')["replace"](/\r\n?/g, '\x0a')["replace"](/\n{3,}/g, '\x0a\x0a').trim(); if (!text14)
    throw new DocError(lang.NO_SELECTABLE_TEXT_FOUND_THIS); const value286 = helpers23.GtYol(text13.numpages, LIMITS.maxPdfPages) ? helpers23.umkrR(fmt, lang.FIRST_OF, { v1: LIMITS.maxPdfPages, v2: text13.numpages }) : text13.numpages; await helpers23.HCXHi(sendLongText, value261, value263, text14, helpers23.umkrR(fmt, lang.EXTRACTED_TEXT_PAGE, { pages: value286, v2: helpers23.UDYHc(text13.numpages, 1) ? 's' : '' })); }); };
const ocrWorkers = new Map();
let ocrChain = Promise.resolve();
function tessOptions(value287) { const helpers24 = { DjozM: function (left81, right69) { return left81 === right69; }, MqLtK: function (value288, value289, value290) { return value288(value289, value290); }, axlJb: "mal", qedVC: "QLCwj", IeBFG: "EPjjo" }, value291 = value287.every(item18 => fs.existsSync(path.join(TESS_DIR, ''.concat(item18, ".traineddata")))), helpers25 = { logger: () => { }, errorHandler: () => { } }; if (value291)
    helpers25.langPath = TESS_DIR, helpers25.gzip = false;
else {
    fs.mkdirSync(TESS_DIR, { recursive: true });
} return helpers25.cachePath = TESS_DIR, helpers25; }
async function dropWorker(value292) { const value293 = ocrWorkers.get(value292); if (!value293)
    return; clearTimeout(value293.timer), ocrWorkers.delete(value292), await value293["worker"]['terminate']().catch(() => { }); }
async function getWorker(value294) { const helpers26 = { RJxdb: function (left82, right70) { return left82 < right70; }, qlOHQ: function (left83, right71) { return left83 * right71; }, IVxNt: function (left84, right72) { return left84 < right72; }, NYLJI: function (left85, right73) { return left85 * right73; }, jExIs: "DpIvr", dayCu: 'iizoH', FolFH: function (value295, value296) { return value295(value296); }, gvFPz: 'tesseract.js', Tavpm: function (value297, value298, value299, value300) { return value297(value298, value299, value300); }, UVwSh: function (value301, value302) { return value301(value302); } }; let left86 = ocrWorkers.get(value294); if (!left86) {
    {
        const { createWorker: value303 } = helpers26.FolFH(require, "tesseract.js"), value304 = OCR_LANGS[value294], result18 = await helpers26.Tavpm(value303, value304, 1, helpers26.UVwSh(tessOptions, value304));
        left86 = { worker: result18, timer: null }, ocrWorkers.set(value294, left86);
    }
} helpers26.FolFH(clearTimeout, left86.timer), left86.timer = setTimeout(() => dropWorker(value294), LIMITS.ocrIdleMs); if (left86["timer"].unref)
    left86["timer"].unref(); return left86.worker; }
function runOcr(value305, value306) { const helpers27 = { PMBya: function (value307, value308) { return value307(value308); }, eREOv: function (left87, right74) { return left87 !== right74; }, OaMuH: "uXAnc", dvSDY: function (left88, right75) { return left88 == right75; }, MLZRf: function (left89, right76) { return left89 === right76; }, HiLzA: 'number', cnZeb: "function", EHpBF: function (left90, right77) { return left90 === right77; }, ueWTq: "uYboe", faIHs: function (left91, right78) { return left91 instanceof right78; } }, value309 = ocrChain.then(async () => { const result19 = await helpers27.PMBya(getWorker, value306); try {
    const { data: data } = await result19.recognize(value305);
    return { text: data.text || '', confidence: data.confidence };
}
catch (error4) {
    {
        await helpers27.PMBya(dropWorker, value306);
        throw error4;
    }
} }); return ocrChain = value309.catch(() => { }), withTimeout(value309, LIMITS["ocrTimeoutMs"], lang['OCR']).catch(async (value310) => { const helpers28 = { mRfDU: function (value311, value312) { return helpers27.dvSDY(value311, value312); }, rHCQh: function (value313, value314) { return helpers27.MLZRf(value313, value314); }, zHPUZ: "number", OaazU: function (value315, value316) { return helpers27.MLZRf(value315, value316); }, OxyRO: "function", ZQPGz: function (value317, value318) { return helpers27.PMBya(value317, value318); } }; {
    if (helpers27.faIHs(value310, DocError))
        await helpers27.PMBya(dropWorker, value306);
    throw value310;
} }); }
async function prepareForOcr(value319) { const helpers29 = { edHqa: 'mal', tSsLy: function (value320, value321, value322) { return value320(value321, value322); }, dJKnk: function (left92, right79) { return left92 === right79; }, jSbZL: function (left93, right80) { return left93 === right80; }, VqEbC: "join", twpFp: "space", FPluq: "neutral", wxhmx: 'string', RIoCM: function (left94, right81) { return left94 === right81; }, BTBpu: "RqwTJ", buwnn: 'error', thONN: 'png', cKyoz: "webp", EeKQU: "format", HMjKm: function (value323, value324) { return value323(value324); }, fXxde: "#ffffff", JdcLg: "KmHfE" }; if (!sharp)
    throw new DocError(lang.THE_SHARP_PACKAGE_IS_NOT_INSTALLED); try {
    {
        const result20 = await helpers29['tSsLy'](sharp, value319, { 'failOn': "error" }).metadata();
        if (!['jpeg', "png", "webp"].includes(result20.format))
            throw new Error("format");
        const value325 = Math.min(3000, Math.max(result20.width || 0, 1600));
        return await helpers29["HMjKm"](sharp, value319)["rotate"]()['flatten']({ 'background': "#ffffff" })["resize"]({ 'width': value325, 'withoutEnlargement': false, 'kernel': "lanczos3" })["grayscale"]()['normalize']()["png"]().toBuffer();
    }
}
catch {
    throw new DocError(lang.THAT_IMAGE_COULD_NOT_BE_READ_SEND);
} }
handlers.imagetotext = async (value326, value327, value328) => { const helpers30 = { ljbfq: function (value329, value330, value331) { return value329(value330, value331); }, KnoKW: function (left95, right82) { return left95 !== right82; }, AGKja: function (value332, value333) { return value332(value333); }, EVRfg: function (left96, right83) { return left96 === right83; }, OluOk: 'nCjIL', MTFSo: '[document-tools]\x20OCR\x20failed:', PMQYO: function (value334, value335, value336, value337, value338) { return value334(value335, value336, value337, value338); }, aJhkP: function (value339, value340, value341) { return value339(value340, value341); }, qRQYD: function (left97, right84) { return left97 || right84; }, JuOaQ: function (value342, value343, value344, value345) { return value342(value343, value344, value345); }, YcnFi: function (value346, value347, value348, value349) { return value346(value347, value348, value349); } }, text15 = argText(value327).toLowerCase(), key = helpers30.qRQYD(text15, 'all'); if (!OCR_LANGS[key])
    return helpers30.JuOaQ(say, value326, value328, lang.LANGUAGE_MUST_BE_ONE_OF_ENG_MAL); await helpers30.YcnFi(guarded, value326, value328, async () => { const result21 = await helpers30.ljbfq(resolveMedia, value326, value328); if (!result21 || helpers30.KnoKW(result21.kind, "image"))
    throw new DocError(lang.REPLY_TO_AN_IMAGE_JPG_PNG_OR_WEBP); const result22 = await helpers30.ljbfq(fetchBuffer, result21, LIMITS.maxOcrImageBytes), result23 = await helpers30.AGKja(prepareForOcr, result22); let text16; try {
    text16 = await helpers30.ljbfq(runOcr, result23, key);
}
catch (error5) {
    {
        if (error5 instanceof DocError)
            throw error5;
        console.error("[document-tools] OCR failed:", error5);
        throw new DocError(lang.OCR_FAILED_IF_THIS_IS_THE_FIRST);
    }
} const text17 = text16["text"]['replace'](/\r\n?/g, '\x0a')["replace"](/\n{3,}/g, '\x0a\x0a').trim(); if (!text17)
    throw new DocError(lang.NO_TEXT_DETECTED_IN_THIS_IMAGE); await helpers30.PMQYO(sendLongText, value326, value328, text17, helpers30.aJhkP(fmt, lang.EXTRACTED_TEXT, { key: key })); }); };
function makeRun(value350, left98) { const options10 = { gGMZW: function (left99, right85) { return left99 === right85; }, nGhbH: "string" }; return async function value351({ sock: sock, jid: jid3, msg: msg, args: args, body: body, prefix: value352 }) { const options11 = { jid: jid3, data: msg, sender: msg?.["key"]?.participant || msg?.participant || jid3, reply: text18 => sock.sendMessage(jid3, { text: text18 }, { quoted: msg }) }; let left100 = Array.isArray(args) ? args.join('\x20') : ''; if (left98 && options10.gGMZW(typeof body, "string"))
    left100 = body.replace(/^\s*\S+[ \t]?/, ''); return handlers[value350](options11, left100, sock); }; }
module.exports = { makeRun: makeRun, describe: { get photopdf() { return lang.PHOTOPDF_DESC; }, get textpdf() { return lang.TEXTPDF_DESC; }, get pdftotext() { return lang.PDFTOTEXT_DESC; }, get imagetotext() { return lang.IMAGETOTEXT_DESC; } } };
