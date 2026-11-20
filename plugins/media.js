'use strict';
const __L = () => require("../lib/lang/lang"), LX = new Proxy({}, { get: (value, value2) => typeof value2 === "string" ? __L().getString("x_media")[value2] : undefined }), __fmt = (...value3) => __L().fmt(...value3);
{
    {
        const { getString, fmt } = require('../lib/lang/lang'), lang = getString('media'), { Cosmo, mode } = require("../lib"), axios = require("axios"), fs = require('fs'), os = require('os'), path = require("path"), { spawn } = require("child_process"), M = require("../lib/media/media"), ffmpegPath = require('../lib/session/system').ffmpeg, italic = value4 => String(value4)["split"]('\x0a')["map"](item => { const value5 = item["trim"](); if (!value5)
            return ''; return /https?:\/\//["test"](value5) ? value5 : '_'['concat'](value5, '_'); }).join('\x0a'), sendText = (value6, value7, quoted, value8) => value6.sendMessage(value7, { text: italic(value8) }, { quoted: quoted }), safe = value9 => async (jid) => { const options = { ufLBd: "dbWxY", WFFNY: "[Cosmo-Bot] Media error:" }; try {
            await value9(jid);
        }
        catch (error) {
            console.log("[Cosmo-Bot] Media error:", error.message), await sendText(jid["sock"], jid['jid'], jid['msg'], error["message"]).catch(() => { });
        } }, reply = (jid2, value10) => sendText(jid2.sock, jid2.jid, jid2.msg, value10);
        async function needMedia(msg, value11, value12) { const helpers = { OuPJa: function (left, right) { return left !== right; }, zOSSD: "UZqKX", irEGt: function (value13, value14, value15) { return value13(value14, value15); } }, value16 = M.findTarget(msg.msg); if (!value16 || !value11.includes(value16.kind)) {
            return await helpers.irEGt(reply, msg, value12), null;
        } return value16; }
        function runFfmpeg(value17, value18) { const helpers2 = { TBSXq: function (left2, right2) { return left2 === right2; }, alsAF: function (value19, value20) { return value19(value20); }, AgJiZ: function (value21, value22) { return value21(value22); }, EMPlD: function (value23, value24, value25) { return value23(value24, value25); }, BVPgp: "data", rvbTi: "error", FjppN: "close" }; return new Promise((value26, value27) => { const value28 = helpers2.EMPlD(spawn, ffmpegPath, value17), items = []; value28["stdout"].on("data", value29 => items.push(value29)), value28.on("error", value27), value28.on("close", value30 => { const items2 = Buffer.concat(items); helpers2.TBSXq(value30, 0) && items2.length ? helpers2.alsAF(value26, items2) : helpers2.AgJiZ(value27, new Error(lang.FFMPEG_FAILED)); }), value28["stdin"].on("error", () => { }); if (value18)
            value28["stdin"].end(value18);
        else
            value28['stdin'].end(); }); }
        async function toMp3Buffer(value31) { const helpers3 = { DbfJI: function (value32, value33, value34) { return value32(value33, value34); }, UvfFO: '-loglevel', CauAi: "error", ZoYhx: '-vn', IPEks: "-ac", TOGAz: "-b:a", ztzDy: "128k", hfeAx: "mp3", VkmPI: "pipe:1", TUiai: function (value35, value36, value37) { return value35(value36, value37); }, NdvYj: function (left3, right3) { return left3 === right3; }, vDMGg: "jDSvJ", bVaOr: function (value38, value39) { return value38(value39); }, XpKNf: "haUlW" }, items3 = ["-hide_banner", "-loglevel", "error", "-vn", "-ac", '2', "-b:a", "128k", '-f', "mp3", "pipe:1"]; try {
            return await helpers3.TUiai(runFfmpeg, ['-i', "pipe:0", ...items3], value31);
        }
        catch {
            {
                const text = path.join(os.tmpdir(), 'mp3_'.concat(Date.now()));
                fs.writeFileSync(text, value31);
                try {
                    return await helpers3.bVaOr(runFfmpeg, ['-i', text, ...items3]);
                }
                finally {
                    fs.unlink(text, () => { });
                }
            }
        } }
        const LANGUAGES = { en: 'English', ml: 'Malayalam', hi: 'Hindi', ta: "Tamil", te: "Telugu", kn: "Kannada", ur: "Urdu", ar: "Arabic", bn: "Bengali", pa: "Punjabi", gu: 'Gujarati', mr: 'Marathi', es: "Spanish", fr: "French", de: "German", it: 'Italian', pt: "Portuguese", ru: "Russian", ja: "Japanese", ko: "Korean", zh: "Chinese", id: "Indonesian", ms: "Malay", th: "Thai", tr: 'Turkish' };
        Cosmo({ pattern: 'toimg', fromMe: mode, desc: () => lang.TOIMG_DESC, type: "media" }, safe(async (sock) => { const helpers4 = { gVfxI: function (value40, value41, value42, value43) { return value40(value41, value42, value43); }, QhkrY: "sticker", meUTb: function (value44, value45, value46) { return value44(value45, value46); }, MeazA: function (value47, value48) { return value47(value48); } }, result = await helpers4.gVfxI(needMedia, sock, ["sticker"], helpers4.meUTb(fmt, lang.REPLY_TO_A_NON_ANIMATED_STICKER, { v1: sock.prefix })); if (!result)
            return; const result2 = await M.stickerToPng(await M.download(sock.sock, result)); await sock["sock"].sendMessage(sock.jid, { image: result2, mimetype: 'image/png', caption: helpers4.MeazA(italic, lang.CONVERTED_BY_COSMO_BOT) }, { quoted: sock.msg }); })), Cosmo({ pattern: 'tovideo', fromMe: mode, desc: () => lang.TOVIDEO_DESC, type: "media" }, safe(async (sock2) => { const options2 = { xKMWd: "sticker", VMxip: function (value49, value50, value51) { return value49(value50, value51); }, RXWOC: "video/mp4" }, result3 = await needMedia(sock2, ["sticker"], options2.VMxip(fmt, lang.REPLY_TO_AN_ANIMATED_STICKER_WITH, { v1: sock2.prefix })); if (!result3)
            return; const result4 = await M.stickerToMp4(await M.download(sock2.sock, result3)); await sock2["sock"].sendMessage(sock2.jid, { video: result4, mimetype: "video/mp4" }, { quoted: sock2.msg }); })), Cosmo({ pattern: "tomp4", fromMe: mode, desc: () => lang.TOMP4_DESC, type: "media" }, safe(async (sock3) => { const helpers5 = { bhUNF: "video", RpiwI: 'sticker', ZtbQv: function (value52, value53, value54) { return value52(value53, value54); }, edWtB: function (left4, right4) { return left4 === right4; }, bWnBf: "video/mp4" }, result5 = await needMedia(sock3, ["video", "sticker"], helpers5.ZtbQv(fmt, lang.REPLY_TO_A_VIDEO_GIF_OR_ANIMATED, { v1: sock3.prefix })); if (!result5)
            return; const result6 = await M.download(sock3.sock, result5), value55 = helpers5.edWtB(result5.kind, "sticker") ? await M.stickerToMp4(result6) : await M.videoToMp4(result6); await sock3['sock'].sendMessage(sock3.jid, { video: value55, mimetype: "video/mp4" }, { quoted: sock3.msg }); })), Cosmo({ pattern: "mp3", fromMe: mode, desc: () => lang.MP3_DESC, type: "media" }, async (value56) => { const helpers6 = { BLdCG: "video", sRkfM: "audio", NyOBS: function (value57, value58, value59, value60, value61) { return value57(value58, value59, value60, value61); }, RYRfw: function (value62, value63, value64) { return value62(value63, value64); }, ZtIHN: function (left5, right5) { return left5 || right5; }, XYDdN: function (value65, value66) { return value65(value66); }, uSJrr: "audio/mpeg", KjFpF: function (value67, value68, value69, value70, value71) { return value67(value68, value69, value70, value71); } }, { sock: sock4, jid: jid3, msg: msg2, prefix: value72 } = value56, value73 = M.findTarget(msg2); if (!value73 || !["video", "audio"].includes(value73.kind))
            return helpers6.NyOBS(sendText, sock4, jid3, msg2, helpers6.RYRfw(fmt, lang.REPLY_TO_A_VIDEO_OR_VOICE_NOTE, { v1: helpers6.ZtIHN(value72, '.') })); try {
            const result7 = await M.download(sock4, value73), result8 = await helpers6.XYDdN(toMp3Buffer, result7);
            await sock4.sendMessage(jid3, { audio: result8, mimetype: "audio/mpeg", ptt: false, fileName: "audio_".concat(Date.now(), '.mp3') }, { quoted: msg2 });
        }
        catch (error2) {
            console.error("MP3 ERROR:", error2.message), await helpers6.KjFpF(sendText, sock4, jid3, msg2, fmt(lang.MP3_CONVERSION_FAILED, { v1: error2.message }));
        } }), Cosmo({ pattern: "tts", fromMe: mode, desc: () => lang.TTS_DESC, type: "media" }, async (value74) => { const helpers7 = { mzrPq: function (left6, right6) { return left6 > right6; }, BmhMW: function (value75) { return value75(); }, HPDgp: function (value76, value77) { return value76(value77); }, SYfJY: "audio", Dqqdn: "video", gyLfi: 'document', QgOHs: function (left7, right7) { return left7 === right7; }, ThnPu: "ZuVfh", PoXZx: function (value78, value79, value80, value81, value82) { return value78(value79, value80, value81, value82); }, qDlYA: function (value83, value84, value85) { return value83(value84, value85); }, wVTcO: function (left8, right8) { return left8 || right8; }, IIxFw: function (left9, right9) { return left9 || right9; }, PKZNJ: function (left10, right10) { return left10 || right10; }, MgreA: "fFPRr", pmsVP: function (left11, right11) { return left11 === right11; }, mfyil: 'DMFJh', lwPtl: "Jyyro", Tvhav: "jYekx", isGJi: "JPUus", xmHAo: function (left12, right12) { return left12 <= right12; }, Mjoud: function (left13, right13) { return left13 < right13; }, OQFTO: "https://translate.google.com/translate_tts", TRWfZ: "UTF-8", SiGRn: "arraybuffer", yNpQB: "audio/mpeg", GNrvR: function (value86, value87, value88, value89, value90) { return value86(value87, value88, value89, value90); }, JeMRe: function (value91, value92, value93) { return value91(value92, value93); } }, { sock: sock5, jid: jid4, msg: msg3, args: args, prefix: value94 } = value74; try {
            const text2 = args["join"]('\x20').trim();
            if (!text2) {
                return helpers7.PoXZx(sendText, sock5, jid4, msg3, helpers7.qDlYA(fmt, lang.COSMO_TEXT_TO_SPEECH_USAGE_TTS_EN, { v1: helpers7.wVTcO(value94, '.'), v2: helpers7.IIxFw(value94, '.'), v3: helpers7.PKZNJ(value94, '.'), v4: helpers7.PKZNJ(value94, '.') }));
            }
            const value95 = text2.split(/\s+/);
            let text3 = value95[0x0].toLowerCase(), text4 = value95["slice"](0x1)['join']('\x20').trim();
            if (!LANGUAGES[text3]) {
                text3 = 'en', text4 = text2;
            }
            if (!text4) {
                return helpers7.PoXZx(sendText, sock5, jid4, msg3, lang.PLEASE_PROVIDE_TEXT_TO_CONVERT_TO);
            }
            const items4 = [];
            let left14 = text4;
            while (left14.length) {
                {
                    if (helpers7.xmHAo(left14.length, 190)) {
                        items4.push(left14);
                        break;
                    }
                    let left15 = Math.max(left14.lastIndexOf('\x20', 190), left14.lastIndexOf('.', 190));
                    if (helpers7.Mjoud(left15, 50))
                        left15 = 190;
                    items4.push(left14["slice"](0x0, left15).trim()), left14 = left14["slice"](left15).trim();
                }
            }
            if (items4.length > 8)
                throw new Error(LX.TEXT_IS_TOO_LONG_FOR);
            const items5 = [];
            for (const value96 of items4) {
                const result9 = await axios.get("https://translate.google.com/translate_tts", { params: { ie: "UTF-8", client: "tw-ob", tl: text3, q: value96 }, responseType: "arraybuffer", timeout: 30000, headers: { 'User-Agent': "Mozilla/5.0" } });
                items5.push(Buffer.from(result9.data));
            }
            const items6 = Buffer.concat(items5);
            await sock5.sendMessage(jid4, { audio: items6, mimetype: "audio/mpeg", fileName: "cosmo-tts-".concat(text3, ".mp3"), ptt: false }, { quoted: msg3 });
        }
        catch (error3) {
            console.error("[TTS ERROR]", error3.message), await helpers7.GNrvR(sendText, sock5, jid4, msg3, helpers7.JeMRe(fmt, lang.TEXT_TO_SPEECH_FAILED, { v1: error3.message }));
        } }), Cosmo({ pattern: "ttslangs", fromMe: mode, desc: () => lang.TTSLANGS_DESC, type: "media" }, async (value97) => { const helpers8 = { VxtqV: function (value98, value99, value100, value101, value102) { return value98(value99, value100, value101, value102); }, MUWTa: function (value103, value104, value105) { return value103(value104, value105); } }, { sock: sock6, jid: jid5, msg: msg4 } = value97, text5 = Object["entries"](LANGUAGES)["map"](([item2, item3]) => '•\x20'["concat"](item2, '\x20:\x20')['concat'](item3)).join('\x0a'); await helpers8.VxtqV(sendText, sock6, jid5, msg4, helpers8.MUWTa(fmt, lang.SUPPORTED_TTS_LANGUAGES, { list: text5 })); });
    }
    {
        const { getString, fmt } = require('../lib/lang/lang'), lang = getString('sticker'), { Cosmo, mode } = require('../lib'), M = require("../lib/media/media"), PACK = process.env.STICKER_PACK || "Cosmo-Bot", AUTHOR = process.env.STICKER_AUTHOR || "Cosmo-Bot", italic = value106 => String(value106)["split"]('\x0a')["map"](item4 => { const value107 = item4["trim"](); if (!value107)
            return ''; return /https?:\/\//["test"](value107) ? value107 : '_'["concat"](value107, '_'); }).join('\x0a'), sendText = (value108, value109, quoted2, value110) => value108.sendMessage(value109, { text: italic(value110) }, { quoted: quoted2 }), safe = value111 => async (jid6) => { const helpers9 = { BVHAC: function (value112, value113) { return value112(value113); }, kbcVS: function (value114, value115, value116, value117, value118) { return value114(value115, value116, value117, value118); } }; try {
            await helpers9.BVHAC(value111, jid6);
        }
        catch (error4) {
            console.log("[Cosmo-Bot] Media error:", error4.message), await helpers9["kbcVS"](sendText, jid6["sock"], jid6['jid'], jid6["msg"], error4['message']).catch(() => { });
        } }, reply = (jid7, value119) => sendText(jid7.sock, jid7.jid, jid7.msg, value119);
        async function needMedia(msg5, value120, value121) { const options3 = { vNXiR: function (value122, value123, value124) { return value122(value123, value124); } }, value125 = M.findTarget(msg5.msg); if (!value125 || !value120.includes(value125.kind))
            return await options3.vNXiR(reply, msg5, value121), null; return value125; }
        const registerSticker = (name, value126, desc) => Cosmo({ pattern: name, fromMe: mode, desc: desc, type: "media" }, safe(async (sock7) => { const helpers10 = { qmkMc: function (value127, value128, value129, value130) { return value127(value128, value129, value130); }, FJNnV: "video", zdyUW: "sticker", yyrHi: function (value131, value132, value133) { return value131(value132, value133); } }, result10 = await helpers10.qmkMc(needMedia, sock7, ["image", "video", "sticker"], helpers10.yyrHi(fmt, lang.REPLY_TO_AN_IMAGE_VIDEO_OR_STICKER, { v1: sock7.prefix, name: name })); if (!result10)
            return; const result11 = await M.download(sock7.sock, result10), result12 = await M.makeSticker(result11, result10.kind, { pack: PACK, author: sock7["msg"].pushName || AUTHOR, fit: value126 }); await sock7['sock'].sendMessage(sock7.jid, { sticker: result12 }, { quoted: sock7.msg }); }));
        registerSticker('sticker', "contain", () => lang.CONVERT_REPLIED_IMAGE_VIDEO_TO_A), registerSticker("crop", "cover", () => lang.CONVERT_IMAGE_TO_A_SQUARE_CROPPED), Cosmo({ pattern: "take", fromMe: mode, desc: () => lang.TAKE_DESC, type: "media" }, safe(async (sock8) => { const helpers11 = { eWEhN: function (value134, value135, value136, value137) { return value134(value135, value136, value137); }, hgJTc: "sticker", Bexuk: function (value138, value139, value140) { return value138(value139, value140); } }, text6 = sock8['args']['join']('\x20').trim(), [item5, item6] = text6.includes('|') ? text6['split']('|').map(item7 => item7.trim()) : [text6, ''], value141 = item5 || PACK, result13 = await helpers11.eWEhN(needMedia, sock8, ["sticker"], helpers11.Bexuk(fmt, lang.REPLY_TO_A_STICKER_TAKE_PACKNAME, { v1: sock8.prefix })); if (!result13)
            return; const result14 = await M.download(sock8.sock, result13); await sock8["sock"].sendMessage(sock8.jid, { sticker: await M.addExif(result14, value141, item6 || sock8["msg"].pushName || AUTHOR) }, { quoted: sock8.msg }); })), Cosmo({ pattern: 'steal', fromMe: mode, desc: () => lang.STEAL_DESC, type: 'media' }, safe(async (sock9) => { const options4 = { fNHrZ: "sticker", vANnY: function (value142, value143, value144) { return value142(value143, value144); } }, result15 = await needMedia(sock9, ["sticker"], options4.vANnY(fmt, lang.REPLY_TO_A_STICKER_WITH_STEAL, { v1: sock9.prefix })); if (!result15)
            return; const result16 = await M.download(sock9.sock, result15); await sock9["sock"].sendMessage(sock9.jid, { sticker: await M.addExif(result16, PACK, sock9["msg"].pushName || AUTHOR) }, { quoted: sock9.msg }); })), Cosmo({ pattern: "circle", fromMe: mode, desc: () => lang.CIRCLE_DESC, type: "media" }, safe(async (sock10) => { const helpers12 = { bgNAC: function (value145, value146, value147, value148) { return value145(value146, value147, value148); }, FYPQo: "image", yxpya: 'sticker', KZCOp: function (value149, value150, value151) { return value149(value150, value151); }, njVVp: function (left16, right14) { return left16 === right14; } }, result17 = await helpers12.bgNAC(needMedia, sock10, ["image", "sticker"], helpers12.KZCOp(fmt, lang.REPLY_TO_AN_IMAGE_WITH_CIRCLE, { v1: sock10.prefix })); if (!result17)
            return; const result18 = await M.download(sock10.sock, result17); if (helpers12.njVVp(result17.kind, "sticker") && M.isAnimatedWebp(result18))
            throw new Error(lang.ANIMATED_STICKERS_ARE_NOT); const result19 = await M.addExif(await M.circleWebp(result18), PACK, sock10['msg'].pushName || AUTHOR); await sock10["sock"].sendMessage(sock10.jid, { sticker: result19 }, { quoted: sock10.msg }); })), Cosmo({ pattern: "ttp", fromMe: mode, desc: () => lang.TTP_DESC, type: "media" }, safe(async (jid8) => { const helpers13 = { HfnWb: "OvPyO", RrbEQ: "knPMl", aHRTA: function (value152, value153, value154) { return value152(value153, value154); }, cIFav: function (value155, value156, value157) { return value155(value156, value157); }, fStUK: function (left17, right15) { return left17 > right15; }, IPDmA: function (value158, value159, value160) { return value158(value159, value160); } }, text7 = jid8["args"]["join"]('\x20').trim(); if (!text7) {
            return helpers13.aHRTA(reply, jid8, helpers13.cIFav(fmt, lang.USAGE_TTP_YOUR_TEXT, { v1: jid8.prefix }));
        } if (helpers13.fStUK(text7.length, 80))
            return helpers13.IPDmA(reply, jid8, lang.TEXT_IS_TOO_LONG_MAX_80_CHARACTERS); const result20 = await M.textToWebp(text7); await jid8['sock'].sendMessage(jid8.jid, { sticker: await M.addExif(result20, PACK, AUTHOR) }, { quoted: jid8.msg }); })), Cosmo({ pattern: "attp", fromMe: mode, desc: () => lang.ATTP_DESC, type: 'media' }, safe(async (jid9) => { const helpers14 = { cvSkU: function (value161, value162, value163, value164, value165) { return value161(value162, value163, value164, value165); }, TVtPf: function (value166, value167, value168) { return value166(value167, value168); }, hQLgJ: function (left18, right16) { return left18 || right16; }, ShhfN: function (value169, value170, value171) { return value169(value170, value171); }, vhDpg: function (left19, right17) { return left19 > right17; }, VMFhw: 'PLtGE' }, text8 = jid9["args"]["join"]('\x20').trim(); if (!text8)
            return reply(jid9, helpers14.ShhfN(fmt, lang.USAGE_ATTP_YOUR_TEXT, { v1: jid9.prefix })); if (helpers14.vhDpg(text8.length, 80))
            return reply(jid9, lang.TEXT_IS_TOO_LONG_MAX_80_CHARACTERS); const result21 = await M.animatedTextWebp(text8); await jid9["sock"].sendMessage(jid9.jid, { sticker: await M.addExif(result21, PACK, AUTHOR) }, { quoted: jid9.msg }); }));
    }
}
{
    const fs = require('fs'), path = require("path"), { Cosmo, mode } = require("../lib"), { DATA_DIR } = require("../lib/database/database"), M = require("../lib/media/media"), { proto, generateWAMessage } = require("@whiskeysockets/baileys"), SAVED_DIR = path.join(DATA_DIR, "sreact"), NAME_RE = /^[a-z0-9_-]{1,30}$/, RESERVED = new Set(["list"]), MAX_COUNT = Math.max(1, Number(process.env.SREACT_MAX) || 10), GAP_MS = 700, PACK = process.env.STICKER_PACK || 'Cosmo-Bot', AUTHOR = process.env.STICKER_AUTHOR || "Cosmo-Bot", sleep = value172 => new Promise(value173 => setTimeout(value173, value172)), digits = left20 => String(left20 || '')["split"]('@')[0x0].split(':')[0];
    function ensureDirectory() { fs.mkdirSync(SAVED_DIR, { recursive: true }); }
    function collection() { const helpers15 = { ZiGuA: function (left21, right18) { return left21 === right18; }, yMIgE: function (value174, value175) { return value174(value175); }, bcnwG: function (value176) { return value176(); }, kMWkj: "aAsRB", bMulm: 'YeAET', hnkzC: function (left22, right19) { return left22 !== right19; }, rCVap: 'QztyT', cFZzv: ".webp" }; helpers15.bcnwG(ensureDirectory); const map = new Map(); let items7 = []; try {
        items7 = fs.readdirSync(SAVED_DIR);
    }
    catch {
        return map;
    } for (const value177 of items7) {
        if (!value177["toLowerCase"]().endsWith(".webp"))
            continue;
        const text9 = value177["slice"](0x0, -5).toLowerCase();
        map.set(text9, path.join(SAVED_DIR, value177));
    } return map; }
    function pickStickers(value178) { const helpers16 = { SvYXx: function (value179) { return value179(); }, JurFk: function (left23, right20) { return left23 < right20; }, emOhp: function (left24, right21) { return left24 - right21; } }, items8 = [...helpers16["SvYXx"](collection).values()]; if (!items8.length)
        return []; const items9 = []; while (helpers16.JurFk(items9.length, value178)) {
        const items10 = [...items8].sort(() => Math.random() - 0.5);
        items9.push(...items10.slice(0, helpers16.emOhp(value178, items9.length)));
    } return items9.map(item8 => fs.readFileSync(item8)); }
    async function sendStickerReaction(value180, value181, value182, value183) { const options5 = { JNIdw: function (value184, value185, value186, value187) { return value184(value185, value186, value187); }, iAfht: "STICKER_ANNOTATION" }, result22 = await options5.JNIdw(generateWAMessage, value181, { sticker: value183 }, { userJid: value180["user"].id, upload: value180.waUploadToServer }); result22["message"].messageContextInfo = proto["MessageContextInfo"].fromObject({ messageAssociation: { associationType: "STICKER_ANNOTATION", parentMessageKey: value182 } }), await value180.relayMessage(value181, result22.message, { messageId: result22["key"].id }); }
    function reactionKey(replyMessage) { const options6 = { BXdnB: function (value188, value189) { return value188(value189); } }, { sock: sock11, jid: jid10, msg: msg6 } = replyMessage, replyMessage2 = replyMessage.reply_message; if (!replyMessage2)
        return msg6.key; const set = new Set([options6["BXdnB"](digits, sock11['user'] && sock11["user"]['id']), options6["BXdnB"](digits, sock11["user"] && sock11["user"]["lid"])].filter(Boolean)), left25 = replyMessage2.sender || (replyMessage.isGroup ? undefined : jid10); return { remoteJid: jid10, id: replyMessage2.id, fromMe: set.has(digits(left25)), participant: left25 || undefined }; }
    Cosmo({ pattern: 'sreact', fromMe: mode, desc: () => LX.REACT_WITH_SAVED_STICKERS, type: 'sticker' }, async (reply2) => { const helpers17 = { frGQs: function (value190, value191) { return value190(value191); }, UMkcu: function (left26, right22) { return left26 / right22; }, KXBPG: function (left27, right23) { return left27 < right23; }, sGggy: function (left28, right24) { return left28 === right24; }, iZwPp: function (left29, right25) { return left29 - right25; }, CLsYu: function (left30, right26) { return left30 + right26; }, UPGCJ: function (left31, right27) { return left31 < right27; }, CwQop: function (left32, right28) { return left32 * right28; }, ENpjD: function (left33, right29) { return left33 / right29; }, BnwuY: function (value192, value193, value194) { return value192(value193, value194); }, FWsNz: function (value195) { return value195(); }, VanLq: function (left34, right30) { return left34 === right30; }, ENMot: "list", CCBNF: "FvHlM", gpQgQ: 'SiTaM', BfXfr: function (left35, right31) { return left35 + right31; }, hWQoo: function (left36, right32) { return left36 + right32; }, eUVDb: function (value196, value197, value198) { return value196(value197, value198); }, EVazu: function (left37, right33) { return left37 < right33; }, QsnuX: function (left38, right34) { return left38 > right34; }, kMmAn: function (left39, right35) { return left39 === right35; }, plgGf: "jwnLZ", OFDrZ: function (value199, value200, value201) { return value199(value200, value201); }, DuhUY: function (left40, right36) { return left40 < right36; }, KXuTM: function (left41, right37) { return left41 > right37; }, tenHf: function (left42, right38) { return left42 !== right38; }, ZYtIe: "pFPhb", pzFrV: function (value202, value203, value204, value205, value206) { return value202(value203, value204, value205, value206); }, ehsqs: 'YbNmQ', JKunq: function (value207, value208, value209) { return value207(value208, value209); } }, { sock: sock12, jid: jid11, args: args2 } = reply2, text10 = (args2 || [])["join"]('\x20').trim(), size = helpers17.FWsNz(collection); if (helpers17.VanLq(text10.toLowerCase(), "list")) {
        {
            const items11 = [...size["keys"]()].sort();
            if (!items11.length)
                return reply2.reply(LX.NO_SAVED_STICKERS_YET_REPLY);
            return reply2.reply(helpers17.BfXfr(helpers17.hWQoo(helpers17.eUVDb(__fmt, LX.STICKERS_SAVED, { v1: items11.length }), items11["map"](item9 => '•\x20'["concat"](item9)).join('\x0a')), '\x0a\x0a_Use\x20.sr\x201\x20to\x20.sr\x20'.concat(MAX_COUNT, '._')));
        }
    } if (!size.size)
        return reply2.reply(LX.NO_STICKERS_AVAILABLE_REPLY_TO); let items12 = []; const left43 = /^\d+$/.test(text10) ? Number(text10) : null; if (left43 !== null) {
        if (helpers17.EVazu(left43, 1) || helpers17.QsnuX(left43, MAX_COUNT)) {
            return reply2.reply(helpers17.OFDrZ(__fmt, LX.CHOOSE_A_NUMBER_BETWEEN_1, { v1: MAX_COUNT }));
        }
        items12 = pickStickers(left43);
    }
    else {
        if (text10 && size.has(text10.toLowerCase()))
            items12 = [fs.readFileSync(size.get(text10.toLowerCase()))];
        else {
            if (!text10)
                items12 = pickStickers(1);
            else
                return reply2.reply(__fmt(LX.STICKER_NOT_FOUND_USE_SR, { v1: text10 }));
        }
    } if (!items12.length)
        return reply2.reply(LX.NO_SAVED_STICKERS_FOUND); const value210 = helpers17.frGQs(reactionKey, reply2); try {
        for (let value211 = 0; helpers17.DuhUY(value211, items12.length); value211++) {
            if (helpers17.KXuTM(value211, 0)) {
                await helpers17.frGQs(sleep, GAP_MS);
            }
            await helpers17.pzFrV(sendStickerReaction, sock12, jid11, value210, items12[value211]);
        }
    }
    catch (error5) {
        await reply2["reply"](helpers17["JKunq"](__fmt, LX['STICKER_REACTION_FAILED'], { 'v1': String(error5 && error5["message"])["slice"](0x0, 0xc8) })).catch(() => { });
    } }), Cosmo({ pattern: "addsr", fromMe: true, desc: () => LX.SAVE_A_WHATSAPP_STICKER, type: "sticker" }, async (reply3) => { const helpers18 = { KoBRH: function (value212) { return value212(); }, jLiCC: function (left44, right39) { return left44 === right39; }, MzmEm: "YXERb", mcveX: "sMYWW", OSwGE: "DqbWv", WSdGs: function (value213, value214, value215) { return value213(value214, value215); }, ygwkM: function (left45, right40) { return left45 || right40; }, sLkqx: function (left46, right41) { return left46 !== right41; }, JIUqo: function (value216) { return value216(); } }, { sock: sock13, msg: msg7, args: args3, prefix: value217 } = reply3; let left47 = args3[0x0] || ''.toLowerCase(); if (!left47) {
        const value218 = helpers18.KoBRH(collection);
        let value219 = 1;
        while (value218.has('s'.concat(value219))) {
            value219++;
        }
        left47 = 's'.concat(value219);
    } if (!NAME_RE.test(left47) || RESERVED.has(left47) || /^\d+$/.test(left47)) {
        return reply3.reply(helpers18.WSdGs(__fmt, LX.USAGE_ADDSR_NAME_USE_LETTERS, { v1: helpers18.ygwkM(value217, '.') }));
    } const value220 = M.findTarget(msg7); if (!value220 || helpers18.sLkqx(value220.kind, "sticker"))
        return reply3.reply(LX.REPLY_TO_A_WHATSAPP_STICKER); try {
        const result23 = await M.download(sock13, value220);
        if (!result23 || !result23.length)
            throw new Error(LX.EMPTY_STICKER_DATA);
        helpers18.JIUqo(ensureDirectory);
        const text11 = path.join(SAVED_DIR, ''.concat(left47, ".webp"));
        fs.writeFileSync(text11, result23);
        const size2 = collection().size;
        await reply3.reply(__fmt(LX.STICKER_SAVED_SUCCESSFULLY_NAME_TOTAL, { v1: left47, v2: size2 }));
    }
    catch (error6) {
        await reply3.reply(helpers18.WSdGs(__fmt, LX.COULD_NOT_SAVE_STICKER, { v1: String(error6 && error6["message"]).slice(0, 150) }));
    } }), Cosmo({ pattern: "delsr", fromMe: true, desc: () => LX.DELETE_A_SAVED_STICKER, type: 'sticker' }, async (reply4) => { const helpers19 = { pixfq: function (value221, value222, value223) { return value221(value222, value223); }, GcRWj: function (left48, right42) { return left48 !== right42; }, PSYcz: "LHOZX", eemJZ: function (value224) { return value224(); }, uoyRv: function (left49, right43) { return left49 !== right43; }, YvNyg: 'EneMZ' }, value225 = reply4['args'][0x0] || ''.toLowerCase(); if (!value225 || !NAME_RE.test(value225)) {
        return reply4.reply(LX.USAGE_DELSR_STICKERNAME);
    } const value226 = helpers19.eemJZ(collection), value227 = value226.get(value225); if (!value227)
        return reply4.reply(LX.STICKER_NOT_FOUND_USE_SR_2); try {
        fs.unlinkSync(value227), await reply4.reply(__fmt(LX.STICKER_DELETED_SUCCESSFULLY, { v1: value225 }));
    }
    catch (error7) {
        await reply4.reply(helpers19.pixfq(__fmt, LX.DELETE_FAILED, { v1: String(error7 && error7['message']).slice(0, 150) }));
    } });
}
{
    const { Cosmo, mode } = require("../lib"), { downloadMediaMessage } = require("@whiskeysockets/baileys"), pino = require("pino"), logger = pino({ level: 'silent' }), HOST = 'https://cosmo-shuhaiiiiib.onrender.com', KEY = "8254db055c4638be2f82e828941326a5055c7a8779af776fe79b9f26ad407894", MAX_BYTES = 104857600, TYPES = ['imageMessage', "videoMessage", 'audioMessage', "stickerMessage", "documentMessage"], EXT = { 'image/jpeg': 'jpg', 'image/png': "png", 'image/webp': "webp", 'image/gif': "gif", 'video/mp4': "mp4", 'video/webm': "webm", 'video/3gpp': '3gp', 'audio/mpeg': "mp3", 'audio/mp4': "m4a", 'audio/ogg': "ogg", 'audio/aac': "aac", 'audio/wav': 'wav', 'application/pdf': "pdf", 'application/zip': "zip" };
    function unwrap(right44) { if (!right44)
        return null; return right44["ephemeralMessage"]?.message || right44['viewOnceMessage']?.message || right44['viewOnceMessageV2']?.message || right44["documentWithCaptionMessage"]?.message || right44; }
    function findTarget(key) { const options7 = { uHrqG: function (value228, value229) { return value228(value229); } }, mediaMessage = unwrap(key.message), participant = mediaMessage?.["extendedTextMessage"]?.contextInfo || mediaMessage?.["imageMessage"]?.contextInfo || mediaMessage?.["videoMessage"]?.contextInfo || mediaMessage?.["documentMessage"]?.contextInfo, left50 = options7.uHrqG(unwrap, participant?.quotedMessage), message = left50 || mediaMessage, type = TYPES.find(item10 => message?.[item10]); if (!type)
        return null; return { key: left50 ? { remoteJid: key["key"].remoteJid, id: participant.stanzaId, participant: participant.participant, fromMe: false } : key.key, message: message, node: message[type], type: type }; }
    Cosmo({ pattern: "url", fromMe: mode, desc: () => LX.URL_DESC, type: 'media' }, async (value230) => { const helpers20 = { TWSnI: function (value231, value232) { return value231(value232); }, HcbzR: function (value233, value234) { return value233(value234); }, SxrFp: function (left51, right45) { return left51 || right45; }, XDSmT: function (left52, right46) { return left52 > right46; }, iUPtg: function (value235, value236) { return value235(value236); }, nhEkk: "application/octet-stream", hEMKo: "bin", aobkJ: function (value237, value238, value239, value240, value241) { return value237(value238, value239, value240, value241); }, EOnuE: "buffer", DbOUi: "POST", tdmiN: function (value242, value243) { return value242(value243); }, jJrzU: function (value244, value245, value246) { return value244(value245, value246); }, tTioZ: function (value247, value248, value249) { return value247(value248, value249); } }, { sock: sock14, jid: jid12, msg: msg8, prefix: value250 } = value230, helper = text12 => sock14.sendMessage(jid12, { text: text12 }, { quoted: msg8 }), message2 = helpers20.TWSnI(findTarget, msg8); if (!message2)
        return helpers20.HcbzR(helper, __fmt(LX.URL_REPLY_TO_MEDIA, { v1: helpers20.SxrFp(value250, '.') })); try {
        const { node: fileName } = message2;
        if (helpers20.XDSmT(helpers20.iUPtg(Number, fileName.fileLength) || 0, MAX_BYTES))
            throw new Error(LX.FILE_VALUTHAANU_MAX_100MB);
        const text13 = (fileName["mimetype"] || "application/octet-stream")["split"](';')[0x0].toLowerCase(), value251 = EXT[text13] || fileName["fileName"]?.["split"]('.').pop() || text13.split('/')[1] || "bin", value252 = fileName.fileName || 'cosmo-'["concat"](Date["now"](), '.').concat(value251);
        await helper(LX.URL_UPLOADING);
        const result24 = await helpers20.aobkJ(downloadMediaMessage, { key: message2.key, message: message2.message }, "buffer", {}, { logger: logger, reuploadRequest: sock14.updateMediaMessage });
        if (!result24?.length)
            throw new Error(LX.DOWNLOAD_FAILED);
        if (helpers20.XDSmT(result24.length, MAX_BYTES))
            throw new Error(LX.FILE_VALUTHAANU_MAX_100MB);
        const result25 = await fetch(''.concat(HOST, '/upload'), { method: "POST", headers: { 'x-api-key': KEY, 'content-type': text13, 'x-filename': helpers20.TWSnI(encodeURIComponent, value252) }, body: result24, signal: AbortSignal.timeout(180000) }), result26 = await result25["json"]().catch(() => ({}));
        if (!result25.ok || !result26.url)
            throw new Error(result26.error || 'HTTP\x20'.concat(result25.status));
        await helpers20.tdmiN(helper, helpers20.jJrzU(__fmt, LX.URL_RESULT, { v1: result26.url }));
    }
    catch (error8) {
        console.error("[Cosmo-Bot URL]", error8.message), await helper(helpers20["tTioZ"](__fmt, LX['URL_UPLOAD_FAILED'], { 'v1': error8["message"] })).catch(() => { });
    } });
}
{
    const fs = require('fs'), os = require('os'), path = require('path'), { spawn } = require('child_process'), { downloadContentFromMessage } = require('@whiskeysockets/baileys'), { Cosmo, mode } = require('../lib'), FFMPEG = require("../lib/session/system").ffmpeg, MAX_BYTES = 52428800, WAVE_BARS = 64, AUDIO_EXT = /\.(mp3|m4a|aac|wav|ogg|oga|opus|flac|amr|wma|mp4|mkv|webm|mov)$/i, italic = value253 => String(value253)["split"]('\x0a')["map"](item11 => { const value254 = item11['trim'](); if (!value254)
        return ''; return /https?:\/\//["test"](value254) ? value254 : '_'["concat"](value254, '_'); }).join('\x0a');
    function runFfmpeg(value255, { collectStdout: collectStdout = false } = {}) { const helpers21 = { bFdPa: function (left53, right47) { return left53 !== right47; }, PHHXg: "JSmso", aStnO: "SbeNU", HvEwg: "DkecF", WYWJB: function (value256, value257, value258, value259, value260) { return value256(value257, value258, value259, value260); }, PWQBB: function (value261, value262, value263) { return value261(value262, value263); }, dSlnL: "-loglevel", PlGrk: "error", MMbgN: "data" }; return new Promise((value264, value265) => { const options8 = { fiPMU: function (value266, value267, value268, value269, value270) { return helpers21.WYWJB(value266, value267, value268, value269, value270); } }, value271 = helpers21.PWQBB(spawn, FFMPEG, ['-y', "-hide_banner", "-loglevel", "error", ...value255]), items13 = []; let text14 = ''; value271['stdout'].on("data", value272 => { {
        if (collectStdout)
            items13.push(value272);
    } }), value271["stderr"].on("data", right48 => { text14 += right48; }), value271.on("error", value265), value271.on("close", left54 => left54 === 0 ? value264(Buffer.concat(items13)) : value265(new Error(__fmt(LX.FFMPEG_FAILED, { error: text14["trim"]()['split']('\x0a')["slice"](-2).join('\x20') })))); }); }
    async function withTmp(value273) { const options9 = { ttQwv: function (value274, value275) { return value274(value275); } }, result27 = await fs["promises"].mkdtemp(path.join(os.tmpdir(), 'cosmo-wave-')); try {
        return await options9.ttQwv(value273, result27);
    }
    finally {
        await fs["promises"]['rm'](result27, { 'recursive': true, 'force': true }).catch(() => { });
    } }
    function computeWaveform(value276) { const helpers22 = { TruFa: function (value277, value278, value279) { return value277(value278, value279); }, fCEbU: '-hide_banner', DmsAy: '-loglevel', ahYLm: "data", fLoZJ: "error", nMzox: "close", TMfwE: function (left55, right49) { return left55 / right49; }, yAPlB: function (left56, right50) { return left56 < right50; }, IsqNB: function (left57, right51) { return left57 !== right51; }, BrczP: 'IIsGF', hrgro: function (left58, right52) { return left58 - right52; }, iPZce: function (left59, right53) { return left59 + right53; }, IbPkR: function (left60, right54) { return left60 < right54; }, rjPaS: function (left61, right55) { return left61 * right55; }, ytKWH: function (left62, right56) { return left62 / right56; } }, value280 = Math.floor(helpers22.TMfwE(value276.length, 2)), value281 = new Array(WAVE_BARS).fill(0); if (!value280)
        return value281; const right57 = Math.max(1, Math.floor(helpers22.TMfwE(value280, WAVE_BARS))), items14 = []; for (let value282 = 0; helpers22.yAPlB(value282, WAVE_BARS); value282++) {
        {
            const value283 = value282 * right57, value284 = value282 === helpers22.hrgro(WAVE_BARS, 1) ? value280 : Math.min(value280, helpers22.iPZce(value283, right57));
            let value285 = 0, value286 = 0;
            for (let value287 = value283; helpers22.IbPkR(value287, value284); value287++) {
                const value288 = value276.readInt16LE(helpers22.rjPaS(value287, 2));
                value285 += helpers22.rjPaS(value288, value288), value286++;
            }
            items14.push(value286 ? Math.sqrt(helpers22.ytKWH(value285, value286)) : 0);
        }
    } const right58 = Math.max(...items14, 1); return items14.map(item12 => Math.max(2, Math.round(item12 / right58 * 100))); }
    function toVoice(value289) { const helpers23 = { CDJaZ: function (value290, value291, value292) { return value290(value291, value292); }, oqLCb: function (left63, right59) { return left63 || right59; }, xRQOJ: function (left64, right60) { return left64 !== right60; }, JGjuV: "ezMPC", BEzjN: "in.bin", VrvYt: '-ac', hvPEI: '-ar', fEHnU: "-c:a", Oikqj: "libopus", QOgKk: '64k', tGPqB: 'audio', ExAqy: 'ogg', LSjhU: '8000', XokJK: 's16le', GkWpc: "pipe:1", NhOPd: function (value293, value294) { return value293(value294); }, xakum: function (left65, right61) { return left65 / right61; }, soDUr: function (left66, right62) { return left66 / right62; }, nLCTl: function (value295, value296) { return value295(value296); } }; return helpers23.nLCTl(withTmp, async (value297) => { {
        const text15 = path.join(value297, "in.bin"), text16 = path.join(value297, "out.ogg");
        await fs["promises"].writeFile(text15, value289), await runFfmpeg(['-i', text15, "-vn", "-ac", '1', "-ar", "48000", "-c:a", "libopus", '-b:a', "64k", '-application', "audio", '-f', "ogg", text16]);
        const result28 = await helpers23.CDJaZ(runFfmpeg, ['-i', text16, "-ac", '1', "-ar", "8000", '-f', "s16le", "pipe:1"], { collectStdout: true });
        return { buffer: await fs["promises"].readFile(text16), waveform: helpers23.NhOPd(computeWaveform, result28), seconds: Math.max(1, Math.round(helpers23.xakum(helpers23.soDUr(result28.length, 2), 8000))) };
    } }); }
    const WRAPPERS = ["ephemeralMessage", "viewOnceMessage", "viewOnceMessageV2", "viewOnceMessageV2Extension", "documentWithCaptionMessage"];
    function unwrap(left67) { const helpers24 = { fLlua: function (value298, value299, value300) { return value298(value299, value300); }, hPVON: "data", LSyEw: "error", gmMJV: function (left68, right63) { return left68 < right63; }, kCgwE: function (left69, right64) { return left69 !== right64; }, rPzIr: "Kynat" }; let left70 = left67 || {}; for (let value301 = 0; helpers24.gmMJV(value301, 4); value301++) {
        {
            const value302 = WRAPPERS.find(item13 => left70[item13]?.message);
            if (!value302)
                break;
            left70 = left70[value302].message;
        }
    } return left70; }
    function findAudio(value303) { const helpers25 = { VZNqo: function (value304, value305, value306) { return value304(value305, value306); }, iPNvd: "-hide_banner", RyBsj: 'error', vQzgB: "data", jntno: function (value307, value308) { return value307(value308); }, tkttt: "audio", ivFKU: "video", wfumj: function (left71, right65) { return left71 !== right65; }, iASed: 'YTDEV', aXOSb: function (value309, value310) { return value309(value310); }, vuixx: 'document' }, mediaMessage2 = helpers25.jntno(unwrap, value303); if (mediaMessage2.audioMessage)
        return { type: "audio", data: mediaMessage2.audioMessage }; if (mediaMessage2.videoMessage)
        return { type: "video", data: mediaMessage2.videoMessage }; const mediaMessage3 = mediaMessage2.documentMessage; if (mediaMessage3) {
        {
            const value311 = helpers25.aXOSb(String, mediaMessage3.mimetype || '');
            if (/^(audio|video)\//i.test(value311) || AUDIO_EXT.test(mediaMessage3.fileName || ''))
                return { type: "document", data: mediaMessage3 };
        }
    } return null; }
    async function download(data) { const helpers26 = { pqget: function (value312, value313, value314) { return value312(value313, value314); }, fDytl: function (left72, right66) { return left72 > right66; } }, result29 = await helpers26.pqget(downloadContentFromMessage, data.data, data.type), items15 = []; let value315 = 0; for await (const value316 of result29) {
        value315 += value316.length;
        if (helpers26.fDytl(value315, MAX_BYTES))
            throw new Error(LX.FILE_TOO_LARGE_MAX_50);
        items15.push(value316);
    } return Buffer.concat(items15); }
    Cosmo({ pattern: "wave", fromMe: mode, desc: () => LX.CONVERT_AN_MP3_AUDIO_VIDEO, usage: '.wave\x20(reply\x20to\x20an\x20mp3,\x20audio,\x20voice\x20note\x20or\x20video)', type: 'media' }, async (replyMessage3) => { const helpers27 = { XCbLn: function (value317, value318) { return value317(value318); }, msGlj: function (value319, value320) { return value319(value320); }, mNmCP: function (value321, value322) { return value321(value322); }, GHgvS: "audio/ogg; codecs=opus", VSDHU: function (value323, value324, value325) { return value323(value324, value325); }, akMaW: function (value326, value327) { return value326(value327); } }, { sock: sock15, jid: jid13, msg: msg9 } = replyMessage3, helper2 = value328 => sock15.sendMessage(jid13, { text: italic(value328) }, { quoted: msg9 }), value329 = findAudio(replyMessage3["reply_message"]?.message) || helpers27.XCbLn(findAudio, msg9.message); if (!value329)
        return helpers27.msGlj(helper2, LX.WAVE_REPLY_HINT); await sock15["sendMessage"](jid13, { 'react': { 'text': '⏳', 'key': msg9['key'] } }).catch(() => { }); try {
        const result30 = await helpers27.mNmCP(toVoice, await download(value329));
        await sock15.sendMessage(jid13, { audio: result30.buffer, mimetype: "audio/ogg; codecs=opus", ptt: true, seconds: result30.seconds, waveform: Uint8Array.from(result30.waveform) }, { quoted: msg9 }), await sock15["sendMessage"](jid13, { 'react': { 'text': '✅', 'key': msg9["key"] } }).catch(() => { });
    }
    catch (error9) {
        console.error("WAVE ERROR:", error9.message), await sock15["sendMessage"](jid13, { 'react': { 'text': '❌', 'key': msg9["key"] } }).catch(() => { }), await helper2(helpers27.VSDHU(__fmt, LX.WAVE_CONVERT_FAILED, { error: helpers27["akMaW"](String, error9["message"]).slice(0, 200) }));
    } });
}
{
    const { Cosmo, mode } = require("../lib"), { getString, fmt } = require("../lib/lang/lang"), { downloadMediaMessage } = require("@whiskeysockets/baileys"), { spawn } = require("child_process"), fs = require('fs'), os = require('os'), path = require('path'), pino = require('pino'), ffmpegPath = require("../lib/session/system").ffmpeg, logger = pino({ level: 'silent' }), MAX_BYTES = 15728640, lang = getString('black');
    function unwrap(right67) { if (!right67)
        return null; return right67['ephemeralMessage']?.message || right67["viewOnceMessage"]?.message || right67["viewOnceMessageV2"]?.message || right67["documentWithCaptionMessage"]?.message || right67; }
    function findAudioTarget(message3) { const helpers28 = { FwDUV: function (value330, value331) { return value330(value331); }, dlzht: function (value332, value333) { return value332(value333); } }, mediaMessage4 = helpers28.FwDUV(unwrap, message3.message), participant2 = mediaMessage4?.["extendedTextMessage"]?.contextInfo || mediaMessage4?.['imageMessage']?.contextInfo || mediaMessage4?.["videoMessage"]?.contextInfo || mediaMessage4?.['documentMessage']?.contextInfo, mediaMessage5 = helpers28.dlzht(unwrap, participant2?.quotedMessage); if (!mediaMessage5)
        return null; const mimeType = mediaMessage5.audioMessage || mediaMessage5.documentMessage; if (!mimeType || !mediaMessage5.audioMessage && !/^audio\//i.test(mimeType.mimetype || ''))
        return null; return { key: { remoteJid: message3["key"].remoteJid, id: participant2.stanzaId, participant: participant2.participant, fromMe: false }, message: participant2.quotedMessage, node: mimeType }; }
    function runFfmpeg(value334) { const helpers29 = { GQaIq: "-hide_banner", eSgua: "-loglevel", aqDWr: 'data', JgYml: function (left73, right68) { return left73 !== right68; }, GawQP: function (value335, value336, value337) { return value335(value336, value337); }, JFkgM: 'error', foCzh: "close" }; return new Promise((value338, value339) => { const helpers30 = { VTfgW: function (value340, value341, value342) { return value340(value341, value342); }, xJpBZ: "-hide_banner", XzFgI: "-loglevel", DrRxI: 'error', AeVQO: "data", HNHsp: "close", XLmaN: function (value343, value344) { return helpers29.JgYml(value343, value344); }, jtnZl: "oCeTu" }, value345 = helpers29.GawQP(spawn, ffmpegPath, ['-y', "-hide_banner", "-loglevel", "error", ...value334]); let text17 = ''; value345['stderr'].on("data", functiontoStringnativecode => { const options10 = { CXkyK: function (value346, value347, value348) { return helpers30.VTfgW(value346, value347, value348); }, mUVfA: "-hide_banner", MaHjT: "-loglevel", NCQLp: "error", SRFUm: "data", kqnRe: "close" }; text17 += functiontoStringnativecode.toString(); }), value345.on("error", value339), value345.on("close", left74 => left74 === 0 ? value338() : value339(new Error(text17["trim"]().slice(-700) || __fmt(LX.FFMPEG_EXITED_CODE, { code: left74 })))); }); }
    Cosmo({ pattern: "black", fromMe: mode, desc: () => lang.DESC, type: "media" }, async (value349) => { const helpers31 = { eFUeS: function (value350, value351) { return value350(value351); }, DyGPi: function (value352, value353, value354) { return value352(value353, value354); }, WGlHs: function (left75, right69) { return left75 > right69; }, pHDsZ: function (value355, value356) { return value355(value356); }, gzfTb: "input-audio", UxoWL: function (value357, value358, value359, value360, value361) { return value357(value358, value359, value360, value361); }, IQems: 'buffer', HnyiT: "lavfi", lsBZF: 'color=c=black:s=640x360:r=25', DjeWn: "-map", pyCJH: "0:v:0", Iiqoq: "1:a:0", uQRPE: "-c:v", hnBVk: "libx264", ZNWeU: "-preset", ZqtcJ: "veryfast", iFBvy: '-pix_fmt', HwDOI: "yuv420p", BmDbP: '-c:a', VfdBt: 'aac', xaNGM: "-b:a", NCOZd: '128k', VPSaV: "-shortest", CvpCb: "-movflags", EtBfM: "+faststart", ZVvsR: "cosmo-toblack.mp4" }, { sock: sock16, jid: jid14, msg: msg10, prefix: left76 } = value349, message4 = helpers31.eFUeS(findAudioTarget, msg10); if (!message4) {
        await sock16.sendMessage(jid14, { text: helpers31.DyGPi(fmt, lang.USAGE, { prefix: left76 || '.' }) }, { quoted: msg10 });
        return;
    } let left77; try {
        if (helpers31.WGlHs(helpers31.pHDsZ(Number, message4['node'].fileLength) || 0, MAX_BYTES))
            throw new Error(lang.TOO_LARGE);
        left77 = await fs["promises"].mkdtemp(path.join(os.tmpdir(), "cosmo-toblack-"));
        const text18 = path.join(left77, "input-audio"), text19 = path.join(left77, 'black-video.mp4'), result31 = await helpers31.UxoWL(downloadMediaMessage, { key: message4.key, message: message4.message }, "buffer", {}, { logger: logger, reuploadRequest: sock16.updateMediaMessage });
        if (!result31?.length)
            throw new Error(lang.DOWNLOAD_FAILED);
        if (result31.length > MAX_BYTES)
            throw new Error(lang.TOO_LARGE);
        await fs["promises"].writeFile(text18, result31), await helpers31.pHDsZ(runFfmpeg, ['-f', "lavfi", '-i', "color=c=black:s=640x360:r=25", '-i', text18, "-map", "0:v:0", "-map", "1:a:0", "-c:v", "libx264", "-preset", "veryfast", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k", "-shortest", "-movflags", "+faststart", text19]);
        const result32 = await fs["promises"].readFile(text19);
        await sock16.sendMessage(jid14, { video: result32, mimetype: "video/mp4", fileName: "cosmo-toblack.mp4", caption: lang.CAPTION }, { quoted: msg10 });
    }
    catch (error10) {
        console.error("[Cosmo-Bot TOBLACK]", error10.message), await sock16["sendMessage"](jid14, { 'text': fmt(lang["FAILED"], { 'message': error10["message"] }) }, { 'quoted': msg10 }).catch(() => { });
    }
    finally {
        if (left77)
            await fs["promises"]['rm'](left77, { 'recursive': true, 'force': true }).catch(() => { });
    } });
}
