const __L = () => require('../lang/lang'), LX = new Proxy({}, { get: (value, value2) => typeof value2 === 'string' ? __L().getString("x_media")[value2] : undefined }), __fmt = (...value3) => __L().fmt(...value3), fs = require('fs'), os = require('os'), path = require("path"), { spawn } = require("child_process"), sharp = require("sharp"), webp = require("node-webpmux"), ffmpegPath = require("../session/system").ffmpeg, { downloadMediaMessage } = require('@whiskeysockets/baileys'), silent = require('pino')({ level: "silent" }), MAX_BYTES = (Number(process.env.MEDIA_MAX_MB) || 50) * 1024 * 1024;
function unwrap(right) { if (!right)
    return null; return right["ephemeralMessage"]?.message || right['viewOnceMessage']?.message || right["viewOnceMessageV2"]?.message || right["documentWithCaptionMessage"]?.message || right; }
function pickMedia(mediaMessage) { const options = { SHJvk: "stickerMessage", fWPjm: 'Message', IvKAY: "audio", fcSJO: function (value4, value5) { return value4(value5); } }; mediaMessage = unwrap(mediaMessage); if (!mediaMessage)
    return null; for (const value6 of ["imageMessage", "videoMessage", "stickerMessage"]) {
    if (mediaMessage[value6])
        return { kind: value6.replace("Message", ''), content: mediaMessage, node: mediaMessage[value6] };
} if (mediaMessage.audioMessage)
    return { kind: "audio", content: mediaMessage, node: mediaMessage.audioMessage }; const mediaMessage2 = mediaMessage.documentMessage, value7 = options.fcSJO(String, mediaMessage2?.mimetype || ''); if (mediaMessage2 && /^(image|video|audio)\//.test(value7))
    return { kind: value7.split('/')[0], content: mediaMessage, node: mediaMessage2 }; return null; }
function findTarget(key) { const options2 = { DSMfG: function (value8, value9) { return value8(value9); } }, mediaMessage3 = unwrap(key.message), participant = mediaMessage3?.["extendedTextMessage"]?.contextInfo || mediaMessage3?.["imageMessage"]?.contextInfo || mediaMessage3?.["videoMessage"]?.contextInfo || mediaMessage3?.['documentMessage']?.contextInfo; if (participant?.quotedMessage) {
    const value10 = pickMedia(participant.quotedMessage);
    if (value10)
        return { ...value10, key: { remoteJid: key['key'].remoteJid, id: participant.stanzaId, participant: participant.participant, fromMe: false } };
} const value11 = options2.DSMfG(pickMedia, mediaMessage3); return value11 ? { ...value11, key: key.key } : null; }
async function download(value12, key2) { const helpers = { KVaqO: function (left, right2) { return left > right2; }, RDewB: function (value13, value14) { return value13(value14); }, LwlzX: function (value15, value16, value17, value18, value19) { return value15(value16, value17, value18, value19); }, mmapO: 'buffer' }; if (helpers.KVaqO(helpers.RDewB(Number, key2["node"].fileLength) || 0, MAX_BYTES))
    throw new Error(LX.MEDIA_IS_TOO_LARGE); const result = await helpers.LwlzX(downloadMediaMessage, { key: key2.key, message: key2.content }, "buffer", {}, { logger: silent, reuploadRequest: value12.updateMediaMessage }); if (!result || !result.length)
    throw new Error(LX.DOWNLOADED_MEDIA_WAS_EMPTY); if (helpers.KVaqO(result.length, MAX_BYTES))
    throw new Error(LX.MEDIA_IS_TOO_LARGE); return result; }
async function withTmp(value20) { const options3 = { jUXEw: "cosmo-", zDAHc: function (value21, value22) { return value21(value22); }, IAtSz: 'nankm' }, result2 = await fs['promises'].mkdtemp(path.join(os.tmpdir(), "cosmo-")); try {
    return await options3.zDAHc(value20, result2);
}
finally {
    await fs["promises"]['rm'](result2, { 'recursive': true, 'force': true }).catch(() => { });
} }
function ffmpeg(value23) { const helpers2 = { uezqE: function (value24, value25) { return value24(value25); }, CfKcW: "-hide_banner", sBlNS: "close", Wbhnh: function (left2, right3) { return left2 === right3; }, pddoE: "UEApt", ualmC: "rCVxJ", CBnIz: function (left3, right4) { return left3 !== right4; }, EFxWQ: "nAHyu", VDyVK: "ffmpeg binary not found (install ffmpeg-static or system ffmpeg).", TNiTm: function (value26, value27, value28) { return value26(value27, value28); }, UvSdZ: "-loglevel", tarQT: "error" }; return new Promise((value29, value30) => { {
    if (!ffmpegPath)
        return value30(new Error("ffmpeg binary not found (install ffmpeg-static or system ffmpeg)."));
    const value31 = helpers2.TNiTm(spawn, ffmpegPath, ['-y', "-hide_banner", "-loglevel", "error", ...value23]);
    let text = '';
    value31["stderr"].on("data", right5 => { text += right5; }), value31.on("error", value30), value31.on("close", left4 => left4 === 0 ? value29() : value30(new Error('ffmpeg\x20failed:\x20' + text["trim"]()["split"]('\x0a')['slice'](-2).join('\x20'))));
} }); }
const isAnimatedWebp = value32 => value32["slice"](0x0, 0x100).includes("ANIM"), CLEAR = { r: 0, g: 0, b: 0, alpha: 0 };
function imageToWebp(value33, value34 = "contain") { const options4 = { zWxSb: function (value35, value36) { return value35(value36); } }; return options4["zWxSb"](sharp, value33)["resize"](0x200, 0x200, { 'fit': value34, 'background': CLEAR })["webp"]({ 'quality': 0x50 }).toBuffer(); }
function videoToWebp(value37) { const helpers3 = { cumWo: function (value38, value39) { return value38(value39); }, voNkw: '-hide_banner', EUhMU: '-loglevel', BvVXH: "error", sRcNB: "close", sWOiW: function (left5, right6) { return left5 !== right6; }, swKHx: "out.webp", ICgWY: "-an", VfFav: "-vf", DzyYI: "-q:v", ZLrLN: function (left6, right7) { return left6 <= right7; }, nzzku: function (left7, right8) { return left7 * right8; } }; return withTmp(async (value40) => { {
    const text2 = path.join(value40, 'in'), text3 = path.join(value40, "out.webp");
    await fs['promises'].writeFile(text2, value37);
    let left8;
    for (const value41 of [50, 30, 15]) {
        await helpers3.cumWo(ffmpeg, ['-i', text2, '-t', '8', "-an", "-vf", "fps=15,scale=512:512:force_original_aspect_ratio=decrease,format=rgba,pad=512:512:(ow-iw)/2:(oh-ih)/2:color=0x00000000", "-c:v", "libwebp", "-loop", '0', "-q:v", helpers3.cumWo(String, value41), text3]), left8 = await fs["promises"].readFile(text3);
        if (helpers3.ZLrLN(left8.length, helpers3.nzzku(1000, 1024)))
            return left8;
    }
    throw new Error(LX.VIDEO_IS_TOO_COMPLEX_TO);
} }); }
async function addExif(value42, value43, value44) { const options5 = { iyadv: function (left9, right9) { return left9 + right9; }, vgYjM: "utf8" }, items = Buffer.from(JSON.stringify({ 'sticker-pack-id': options5.iyadv("cosmo-bot-", Date.now()), 'sticker-pack-name': value43, 'sticker-pack-publisher': value44, emojis: ['🐱'] }), "utf8"), items2 = Buffer.from([73, 73, 42, 0, 8, 0, 0, 0, 1, 0, 65, 87, 7, 0, 0, 0, 0, 0, 22, 0, 0, 0]), items3 = Buffer.concat([items2, items]); items3.writeUIntLE(items.length, 14, 4); const value45 = new webp.Image(); return await value45.load(value42), value45.exif = items3, value45.save(null); }
async function makeSticker(right10, value46, { pack: value47, author: author, fit: value48 } = {}) { const helpers4 = { ImvQp: function (left10, right11) { return left10 === right11; }, zniVL: "sticker", tWtNc: function (left11, right12) { return left11 === right12; }, AbPxX: 'video', VzGYP: function (value49, value50) { return value49(value50); } }; let left12; if (helpers4.ImvQp(value46, "sticker"))
    left12 = right10;
else {
    if (helpers4.tWtNc(value46, "video"))
        left12 = await helpers4.VzGYP(videoToWebp, right10);
    else
        left12 = await imageToWebp(right10, value48);
} return addExif(left12, value47, author); }
async function stickerToPng(value51) { const options6 = { piGGG: function (value52, value53) { return value52(value53); } }; return options6["piGGG"](sharp, value51)['png']().toBuffer(); }
async function stickerToMp4(value54) { const helpers5 = { eJtec: function (value55, value56, value57) { return value55(value56, value57); }, LGWPR: function (left13, right13) { return left13 / right13; }, DDKTa: function (left14, right14) { return left14 || right14; }, nZWMy: function (left15, right15) { return left15 < right15; }, vuyAX: "#000000", hOQiW: function (value58, value59) { return value58(value59); }, IVMTY: "out.mp4", Rjljm: "-loop", XhaPZ: "-framerate", BHMLH: "f%04d.png", FhiNf: "-vf", MEsSh: "scale=trunc(iw/2)*2:trunc(ih/2)*2", nlHot: "yuv420p", AXUqo: "-movflags", rtydA: "+faststart" }; return helpers5.hOQiW(withTmp, async (value60) => { const result3 = await helpers5["eJtec"](sharp, value54, { 'animated': true }).metadata(), left16 = Math.min(result3.pages || 1, 150), value61 = Array.isArray(result3.delay) && result3["delay"].length ? helpers5.LGWPR(result3["delay"].reduce((left17, right16) => left17 + right16, 0), result3["delay"].length) : 100, value62 = Math.min(30, Math.max(1, Math.round(helpers5.LGWPR(1000, helpers5.DDKTa(value61, 100))))); for (let value63 = 0; helpers5.nZWMy(value63, left16); value63++) {
    await helpers5['eJtec'](sharp, value54, { 'page': value63 })["flatten"]({ 'background': "#000000" })["png"]().toFile(path.join(value60, 'f'.concat(helpers5['hOQiW'](String, value63).padStart(4, '0'), '.png')));
} const text4 = path.join(value60, "out.mp4"), value64 = left16 === 1 ? ["-loop", '1', '-t', '3'] : []; return await helpers5.hOQiW(ffmpeg, [...value64, "-framerate", String(value62), '-i', path.join(value60, "f%04d.png"), "-vf", "scale=trunc(iw/2)*2:trunc(ih/2)*2", '-pix_fmt', "yuv420p", "-movflags", "+faststart", text4]), fs["promises"].readFile(text4); }); }
const esc = value65 => value65.replace(/[<>&"']/g, value66 => ({ '<': "&lt;", '>': '&gt;', '&': "&amp;", '\x22': '&quot;', '\x27': "&apos;" }[value66]));
function wrap(value67, right17 = 12) { const helpers6 = { eZyIg: function (left18, right18) { return left18 !== right18; }, FjyBD: 'MLjYO', BUaCS: function (left19, right19) { return left19 + right19; }, urdOu: function (left20, right20) { return left20 === right20; }, bwuCB: 'DqOiF', YVOCc: function (left21, right21) { return left21 + right21; }, WgWxQ: function (left22, right22) { return left22 + right22; } }, items4 = []; let text5 = ''; for (const right23 of value67.split(/\s+/)) {
    {
        if (text5 && (helpers6["BUaCS"](text5, '\x20') + right23).length > right17) {
            items4.push(text5), text5 = right23;
        }
        else
            text5 = text5 ? helpers6.YVOCc(helpers6.WgWxQ(text5, '\x20'), right23) : right23;
    }
} if (text5)
    items4.push(text5); return items4.flatMap(value68 => value68.match(new RegExp(".{1,".concat(right17, '}'), 'gu')) || []); }
function textSvg(value69, value70 = "#ffffff") { const helpers7 = { IXRsb: function (left23, right24) { return left23 / right24; }, RnPAX: function (left24, right25) { return left24 * right25; }, rbrka: function (left25, right26) { return left25 - right26; }, bqplJ: function (left26, right27) { return left26 - right27; } }, value71 = wrap(value69), value72 = Math.max(...value71.map(item => [...item].length)), right28 = Math.floor(Math.min(130, helpers7.IXRsb(480, value71.length * 1.15), helpers7.IXRsb(480, helpers7.RnPAX(value72, 0.62)))), left27 = helpers7.rbrka(256, helpers7.IXRsb(helpers7.RnPAX(helpers7.bqplJ(value71.length, 1), right28) * 1.1, 2)), text6 = value71["map"]((item2, index) => '<text\x20x=\x22256\x22\x20y=\x22'["concat"](left27 + index * right28 * 1.1, "\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-family=\"DejaVu Sans, Arial, sans-serif\" font-weight=\"bold\" font-size=\"")["concat"](right28, "\" fill=\"")["concat"](value70, '\x22\x20stroke=\x22#000\x22\x20stroke-width=\x22')["concat"](Math['max'](0x2, right28 / 0xe), '\x22\x20paint-order=\x22stroke\x22>')["concat"](esc(item2), "</text>")).join(''); return "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"512\" height=\"512\">".concat(text6, '</svg>'); }
const textToWebp = (value73, value74) => sharp(Buffer['from'](textSvg(value73, value74)))["webp"]({ 'quality': 0x5a }).toBuffer();
async function animatedTextWebp(value75) { const helpers8 = { AMnVH: function (value76, value77) { return value76(value77); }, qMaMi: function (value78, value79) { return value78(value79); }, VilJO: function (left28, right29) { return left28 !== right29; }, gcFVd: "QJEOT", CTzMq: function (left29, right30) { return left29 < right30; }, owYlS: function (value80, value81, value82) { return value80(value81, value82); }, qdpkD: 'out.webp', phPPN: '-framerate', UFAwx: 'f%d.png', UProD: "-vf", ITRha: "format=rgba", SwVMq: '-c:v', bZSuL: "libwebp", whOKf: '-q:v', dumPc: "#ff3b30", PNLCM: "#ff9500", mdFHU: "#34c759", FnSJg: "#00c7ff", iiqeW: "#af52de" }, items5 = ["#ff3b30", "#ff9500", "#ffe600", "#34c759", "#00c7ff", "#af52de"]; return helpers8.AMnVH(withTmp, async (value83) => { {
    for (let value84 = 0; helpers8.CTzMq(value84, items5.length); value84++) {
        await helpers8["qMaMi"](sharp, Buffer["from"](helpers8["owYlS"](textSvg, value75, items5[value84])))["png"]().toFile(path.join(value83, 'f'.concat(value84, '.png')));
    }
    const text7 = path.join(value83, "out.webp");
    return await helpers8.qMaMi(ffmpeg, ["-framerate", '4', '-i', path.join(value83, "f%d.png"), "-vf", "format=rgba", "-c:v", "libwebp", "-loop", '0', "-q:v", '60', text7]), fs["promises"].readFile(text7);
} }); }
function videoToMp4(value85) { const helpers9 = { xNWSl: function (value86, value87) { return value86(value87); }, tMQgw: function (left30, right31) { return left30 / right31; }, pKOzi: function (left31, right32) { return left31 * right32; }, iMwyv: function (left32, right33) { return left32 * right33; }, wdSvT: function (left33, right34) { return left33 - right34; }, cjbqW: function (left34, right35) { return left34 - right35; }, LrsSk: "RHaoK", AkIox: "120", yuxku: "-vf", iIuYe: "scale=trunc(iw/2)*2:trunc(ih/2)*2", KHLeN: '-c:v', MAnnJ: "libx264", tQzJb: "-pix_fmt", NQHCc: "yuv420p", MLjQS: '-preset', FRZkB: "veryfast", kBrUz: "-c:a", FiBOH: "-movflags", mEwnq: function (value88, value89) { return value88(value89); } }; return helpers9.mEwnq(withTmp, async (value90) => { {
    const text8 = path.join(value90, 'in'), text9 = path.join(value90, 'out.mp4');
    return await fs['promises'].writeFile(text8, value85), await ffmpeg(['-i', text8, '-t', "120", "-vf", "scale=trunc(iw/2)*2:trunc(ih/2)*2", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-preset", "veryfast", "-c:a", "aac", "-movflags", "+faststart", text9]), fs["promises"].readFile(text9);
} }); }
async function circleWebp(value91) { const options7 = { slDTw: function (value92, value93) { return value92(value93); }, YFSLR: "cover" }, items6 = Buffer.from('<svg\x20xmlns=\x22http://www.w3.org/2000/svg\x22\x20width=\x22512\x22\x20height=\x22512\x22><circle\x20cx=\x22256\x22\x20cy=\x22256\x22\x20r=\x22256\x22\x20fill=\x22#fff\x22/></svg>'); return options7["slDTw"](sharp, value91)['resize'](0x200, 0x200, { 'fit': "cover" })["ensureAlpha"]()['composite']([{ 'input': items6, 'blend': "dest-in" }])["webp"]({ 'quality': 0x55 }).toBuffer(); }
module.exports = { videoToMp4: videoToMp4, circleWebp: circleWebp, findTarget: findTarget, download: download, makeSticker: makeSticker, addExif: addExif, stickerToPng: stickerToPng, stickerToMp4: stickerToMp4, textToWebp: textToWebp, animatedTextWebp: animatedTextWebp, isAnimatedWebp: isAnimatedWebp };
