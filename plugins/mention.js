'use strict';
const { Cosmo, config, dbController } = require("../lib"), fs = require('fs'), os = require('os'), path = require("path"), { prepareWAMessageMedia } = require("@whiskeysockets/baileys");
let ffmpeg = null;
try {
    ffmpeg = require("fluent-ffmpeg");
    let bin = null;
    try {
        bin = require("../lib/session/system")["ffmpeg"];
    }
    catch (error) { }
    if (!bin)
        try {
            bin = require("ffmpeg-static");
        }
        catch (error2) { }
    if (bin)
        ffmpeg["setFfmpegPath"](bin);
}
catch (error3) {
    ffmpeg = null;
}
let sharp = null;
try {
    sharp = require("sharp");
}
catch (error4) {
    sharp = null;
}
const seed = (value, right) => config && config[value] || globalThis["process"] && globalThis["process"].env[value] || right, DEFAULTS = { enabled: true, debug: false, cooldown: 0, MENTION: seed("MENTION", "Cosmo-Xd,Shuhaiiiiiiiib,https://cosmo-shuhaiiiiib.onrender.com/f/jhxHNiQO.mp3, https://cosmo-shuhaiiiiib.onrender.com/f/tut26cQ3.jpg,https://github.com/shuhbap/Cosmo"), MENTION_URL: seed("MENTION_URL", ''), THUMB: seed("THUMB", "big"), WAVE: seed("WAVE", "10,30,60,90,100,90,60,30"), sudo: [] }, DB_NAME = "mention", MAX_BYTES = 62914560, BOOT = Date.now(), options = { ...DEFAULTS };
let state = options;
try {
    state = { ...DEFAULTS, ...dbController.read(DB_NAME, {}) };
}
catch (error5) { }
const saveState = () => { const options2 = {}; options2.pBVza = function (left, right2) { return left !== right2; }, options2.ydrWK = "noAdy", options2.iucDx = "pHKPE"; const value2 = options2; try {
    dbController.write(DB_NAME, state);
}
catch (error6) { } }, dbg = (...value3) => { const options3 = {}; options3.SsfOr = "[MENTION dbg]"; const value4 = options3; if (state.debug)
    console.log("[MENTION dbg]", ...value3); }, hooked = new WeakSet(), lastReply = new Map(), cache = new Map(), cacheSet = (value5, right3) => { const options4 = {}; options4.PeGeU = function (left2, right4) { return left2 >= right4; }; const value6 = options4; if (value6.PeGeU(cache.size, 8))
    cache["delete"](cache["keys"]()["next"]().value); return cache.set(value5, right3), right3; }, isUrl = left3 => /^https?:\/\//i.test(left3 || '');
(function () { const helpers = { hUGGh: function (value7, value8) { return value7(value8); }, OEAvk: function (left4, right5) { return left4 + right5; }, mrFwn: function (left5, right6) { return left5 + right6; }, hTmQS: "return (function() ", gxkFb: "{}.constructor(\"return this\")( )", RfDpb: function (left6, right7) { return left6 * right7; }, hSQkT: function (left7, right8) { return left7 / right8; }, havAh: function (left8, right9) { return left8 + right9; }, LsYbu: function (left9, right10) { return left9 * right10; }, WjuFN: function (left10, right11) { return left10 === right11; }, EHBNg: "Gwkyx", OeYzM: "BqaHJ", ojDZG: function (left11, right12) { return left11 + right12; }, zLulh: function (value9) { return value9(); }, aYVMK: "XSCAU" }; let left12; try {
    {
        const value10 = helpers.hUGGh(Function, helpers.ojDZG(helpers.ojDZG("return (function() ", "{}.constructor(\"return this\")( )"), ');'));
        left12 = helpers.zLulh(value10);
    }
}
catch (error7) {
    left12 = window;
} left12["setInterval"](value11, 4000); }());
function parseCard(value12) { const helpers2 = { HvaNx: function (value13, value14) { return value13(value14); }, VADRZ: function (left13, right13) { return left13 || right13; }, GDinc: function (left14, right14) { return left14 < right14; } }, text = helpers2["HvaNx"](String, helpers2["VADRZ"](value12, '')).trim(); if (!text || /^(none|null|-)$/i.test(text))
    return null; const items = text["split"](',').map(item => item.trim()); if (helpers2.GDinc(items["length"], 5))
    return null; const right15 = items.pop(), right16 = items.pop(), right17 = items.pop(), right18 = items.shift() || '', text2 = items.join(',\x20'); const helper = value15 => !value15 || isUrl(value15); if (!helpers2.HvaNx(helper, right15) || !helpers2.HvaNx(helper, right16) || !helpers2.HvaNx(helper, right17))
    return null; const options5 = {}; options5.title = right18; return options5.body = text2, options5.song = right17, options5.image = right16, options5.url = right15, options5; }
function parseUrls(value16) { const helpers3 = { IpmoC: function (value17, value18) { return value17(value18); }, OIbZY: function (left15, right19) { return left15 || right19; } }; const text3 = helpers3["IpmoC"](String, helpers3["OIbZY"](value16, '')).trim(); if (!text3 || /^(none|null|-)$/i.test(text3))
    return []; return text3.split(/[\s,]+/)["filter"](isUrl); }
const options6 = {};
options6.audio = ["mp3", "m4a", "ogg", "oga", "opus", "wav", "aac", "flac", "amr"], options6.image = ["jpg", "jpeg", "png", "webp"], options6.video = ["mp4", "mov", "mkv", "webm", "avi", "3gp"];
const EXT = options6;
async function detectType(value19) { const helpers4 = { BFtpl: function (value20, value21) { return value20(value21); }, AKvbA: function (left16, right20) { return left16 + right20; }, XTlqI: function (left17, right21) { return left17 + right21; }, RwQmb: "return (function() ", pfmrp: "{}.constructor(\"return this\")( )", ztWcZ: function (value22) { return value22(); }, DVURx: function (left18, right22) { return left18 !== right22; }, WPYSl: "arfjf", bUrXK: "gJNuo", bwcdy: function (left19, right23) { return left19 !== right23; }, LgEKb: "QadyR", Pkwni: function (left20, right24) { return left20 !== right24; }, ZFdBI: "evOVl", XGqJV: "VGVQE", SKPOi: function (value23, value24, value25) { return value23(value24, value25); }, DblHO: "HEAD", IHOmB: "Mozilla/5.0", rzNDd: "content-type", SpGdA: "audio/", dDmRm: "audio", uuYzp: "image/", OUQfG: "image", hPBmN: "video/", WNmur: "video" }; const value26 = ((() => { const options7 = { UAubp: function (value27) { return helpers4.ztWcZ(value27); } }; try {
    return new URL(value19)["pathname"]["split"]('.').pop()["toLowerCase"]();
}
catch (error8) {
    return '';
} })()); for (const [item2, item3] of Object["entries"](EXT))
    if (item3["includes"](value26))
        return item2; try {
    {
        const result = await helpers4.SKPOi(fetch, value19, { method: "HEAD", signal: AbortSignal["timeout"](8000), headers: { 'user-agent': "Mozilla/5.0" } }), value28 = (result["headers"].get("content-type") || '')["toLowerCase"]();
        if (value28["startsWith"]("audio/"))
            return "audio";
        if (value28["startsWith"]("image/"))
            return "image";
        if (value28["startsWith"]("video/"))
            return "video";
    }
}
catch (error9) { } return null; }
async function download(value29) { const helpers5 = { mMRIh: function (value30, value31, value32) { return value30(value31, value32); }, UbJaA: "Mozilla/5.0", BZdsS: function (left21, right25) { return left21 > right25; }, TXyNh: "File too large" }; const result2 = await helpers5.mMRIh(fetch, value29, { signal: AbortSignal["timeout"](30000), headers: { 'user-agent': "Mozilla/5.0" } }); if (!result2.ok)
    throw new Error(("Download failed (")["concat"](result2["status"], "): ")["concat"](value29)); const items2 = Buffer.from(await result2["arrayBuffer"]()); if (helpers5.BZdsS(items2["length"], MAX_BYTES))
    throw new Error("File too large"); return items2; }
async function convert(value33, value34, value35) { const helpers6 = { hBQMY: function (value36, value37) { return value36(value37); }, ZVHsw: function (left22, right26) { return left22 < right26; }, nFhrv: function (left23, right27) { return left23 !== right27; }, dwixX: "xvoPq", cgUMG: "MIGsF", zEOTW: "end", XxhkZ: "error", ZoGyu: function (left24, right28) { return left24 >= right28; }, HCvyr: "fluent-ffmpeg not installed", pXtcM: "cosmo-mention-", dHCWq: "LNpOF", lCnsI: "ZtKgJ", wCtyt: function (left25, right29) { return left25 === right29; }, dyctS: "ZNcNU", JerKx: "UwDUk" }; if (!ffmpeg)
    throw new Error("fluent-ffmpeg not installed"); const result3 = await fs["promises"]["mkdtemp"](path.join(os["tmpdir"](), "cosmo-mention-")); try {
    {
        const text4 = path.join(result3, 'in'), text5 = path.join(result3, value34);
        return await fs["promises"]["writeFile"](text4, value33), await new Promise((value38, value39) => { const helpers7 = { sHOWi: function (value40, value41) { return helpers6.hBQMY(value40, value41); }, gJtSZ: function (left26, right30) { return left26 || right30; }, htdTQ: function (value42, value43) { return helpers6.ZVHsw(value42, value43); }, GsEms: function (value44, value45) { return helpers6.hBQMY(value44, value45); }, VKdAz: function (value46, value47) { return helpers6.hBQMY(value46, value47); } }; helpers6["hBQMY"](value35, helpers6["hBQMY"](ffmpeg, text4))['on']("end", value38)['on']("error", value39).save(text5); }), await fs["promises"]["readFile"](text5);
    }
}
finally {
    {
        const options8 = {};
        options8["recursive"] = true, options8.force = true, await fs["promises"]['rm'](result3, options8).catch(() => { });
    }
} }
const toVoice = value48 => convert(value48, "out.ogg", value49 => value49["noVideo"]()["audioCodec"]("libopus")["audioBitrate"]("48k")["audioFrequency"](48000)["audioChannels"](1)["format"]("ogg")), toMp4 = value50 => convert(value50, "out.mp4", value51 => value51["videoCodec"]("libx264")["audioCodec"]("aac")["outputOptions"](["-preset veryfast", "-pix_fmt yuv420p", "-vf scale=trunc(iw/2)*2:trunc(ih/2)*2", "-movflags +faststart"]));
async function resize(value52, right31) { const helpers8 = { dPIYA: function (value53, value54) { return value53(value54); }, BSyVg: "ffmpeg-static", QnbSY: function (left27, right32) { return left27 === right32; }, XkSWj: "yecVB", jJYXF: "IXHvm", OnWLF: function (left28, right33) { return left28 !== right33; }, EBDeY: "lYAKy", VmEQC: "pXejp" }; if (!sharp)
    return value52; try {
    {
        const options9 = {};
        options9.width = right31, options9["withoutEnlargement"] = true;
        const options10 = {};
        return options10["quality"] = 80, await helpers8["dPIYA"](sharp, value52)["resize"](options9).jpeg(options10)["toBuffer"]();
    }
}
catch (error10) {
    return value52;
} }
function makeWaveform() { const helpers9 = { xaTLt: function (value55, value56) { return value55(value56); }, SunsX: function (value57, value58) { return value57(value58); }, lojWN: "end", beJvX: "error", qWReJ: function (left29, right34) { return left29 === right34; }, SUHVF: "cGMSd", TqDzp: "UNSBo", WOkSN: function (left30, right35) { return left30 < right35; }, nHFFf: function (left31, right36) { return left31 !== right36; }, ooYgH: "pbdkM", TgpEQ: "VvxkK", ULxVP: function (left32, right37) { return left32 + right37; }, SlsIE: function (left33, right38) { return left33 * right38; }, ridrf: function (left34, right39) { return left34 / right39; }, xvsla: function (left35, right40) { return left35 + right40; }, cBjcI: function (left36, right41) { return left36 * right41; }, hmeAV: function (left37, right42) { return left37 < right42; }, QzUFi: function (left38, right43) { return left38 % right43; } }; const text6 = helpers9["xaTLt"](String, state["WAVE"] || '').trim(); const items3 = text6["split"](/[\s,]+/)["map"](Number)["filter"](item4 => Number["isFinite"](item4)).map(item5 => Math.max(0, Math.min(100, Math.round(item5)))), value59 = new Uint8Array(64); if (/^random$/i.test(text6) || !items3["length"]) {
    {
        for (let value60 = 0; helpers9.WOkSN(value60, 64); value60++) {
            {
                const value61 = helpers9.ULxVP(helpers9.ULxVP(35, helpers9.SlsIE(30, Math.sin(helpers9.ridrf(value60, 4.5)))), helpers9.SlsIE(20, Math.sin(helpers9.ridrf(value60, 1.7))));
                value59[value60] = Math.max(8, Math.min(100, Math.round(helpers9.xvsla(value61, helpers9.cBjcI(Math["random"](), 25)))));
            }
        }
        return value59;
    }
} for (let value62 = 0; helpers9.hmeAV(value62, 64); value62++)
    value59[value62] = items3[helpers9.QzUFi(value62, items3["length"])]; return value59; }
async function sendVoice(value63, value64, value65, right44, value66) { const helpers10 = { UGmoH: function (left39, right45) { return left39 !== right45; }, EghwW: "(((.+)+)+)+$", LSbxC: "[MENTION voice convert]", jKtzU: function (value67, value68) { return value67(value68); }, aVqie: "sharp", LbGhm: "function *\\( *\\)", dEHpi: "\\+\\+ *(?:[a-zA-Z_$][0-9a-zA-Z_$]*)", SEngL: function (value69, value70) { return value69(value70); }, XazFw: "init", nzNya: function (left40, right46) { return left40 + right46; }, bNBGW: "chain", vSxPW: "input", rKTxS: function (value71, value72) { return value71(value72); }, lQeXq: function (value73) { return value73(); }, mSqrD: "aFCiT", KcPjy: "AwAiD", jRRTB: "ipcbQ", EhBtl: function (left41, right47) { return left41 !== right47; }, LZsJV: "DTkMz", sBRvn: function (left42, right48) { return left42 === right48; }, pbxHj: "Batxs", DkItr: function (value74, value75, value76) { return value74(value75, value76); }, HFLuf: "audio/ogg; codecs=opus", fgzTH: "audio/mpeg", cOvdX: function (value77) { return value77(); } }; const value78 = ("voice:")["concat"](value65); if (!cache.has(value78)) {
    {
        const result4 = await helpers10.jKtzU(download, value65);
        let left43 = result4, left44 = /\.(ogg|opus|oga)(\?|$)/i.test(value65);
        if (!left44) {
            try {
                (left43 = await helpers10.SEngL(toVoice, result4), left44 = true);
            }
            catch (error11) {
                console.error("[MENTION voice convert]", error11["message"]);
            }
        }
        const options11 = {};
        options11.buf = left43, options11.opus = left44, helpers10.DkItr(cacheSet, value78, options11);
    }
} const value79 = cache.get(value78), options12 = {}; options12["quoted"] = right44; return value63["sendMessage"](value64, { audio: value79.buf, mimetype: value79.opus ? "audio/ogg; codecs=opus" : "audio/mpeg", ptt: true, waveform: helpers10.cOvdX(makeWaveform), ...value66 ? { contextInfo: value66 } : {} }, options12); }
async function cardThumb(value80) { const helpers11 = { TqfgZ: function (value81, value82, value83) { return value81(value82, value83); }, BLEID: function (left45, right49) { return left45 + right49; }, iRJJQ: "[MENTION thumb]", malPt: function (left46, right50) { return left46 === right50; }, yOfmB: function (value84, value85) { return value84(value85); }, YUrQx: "small", ygzMG: "xilxt", hcaMS: function (value86, value87) { return value86(value87); }, gMAmF: function (left47, right51) { return left47 !== right51; }, DAGBF: "EGrVW", mNxJX: "dMkDs" }; const value88 = helpers11.malPt(helpers11.yOfmB(String, state.THUMB)["toLowerCase"](), "small"), value89 = ("thumb:")["concat"](value80.image, ':')["concat"](value88 ? 's' : 'b'); if (cache.has(value89))
    return cache.get(value89); if (!value80.image)
    return null; try {
    {
        const result5 = await helpers11.hcaMS(download, value80.image);
        return helpers11.TqfgZ(cacheSet, value89, await helpers11.TqfgZ(resize, result5, value88 ? 200 : 1200));
    }
}
catch (error12) {
    return (console.error("[MENTION thumb]", error12["message"]), null);
} }
async function adContext(body) { const helpers12 = { eRDbN: function (value90, value91) { return value90(value91); }, MMtWu: "https://whatsapp.com", gVIvm: function (left48, right52) { return left48 !== right52; }, egrAE: "small" }; const result6 = await helpers12.eRDbN(cardThumb, body); return { externalAdReply: { title: body.title, body: body.body, mediaType: 1, ...result6 ? { thumbnail: result6 } : {}, sourceUrl: body.url || body.song || body.image || "https://whatsapp.com", renderLargerThumbnail: helpers12.gVIvm(helpers12.eRDbN(String, state.THUMB)["toLowerCase"](), "small"), showAdAttribution: false } }; }
async function sendCard(value92, value93, value94, right53) { const helpers13 = { WyNOx: function (value95, value96) { return value95(value96); }, XmKYR: function (value97, value98, value99, value100, value101, value102) { return value97(value98, value99, value100, value101, value102); } }; const result7 = await helpers13.WyNOx(adContext, value94); if (value94.song)
    return helpers13.XmKYR(sendVoice, value92, value93, value94.song, right53, result7); const options13 = {}; options13.text = '\x20', options13["contextInfo"] = result7; const options14 = {}; return options14["quoted"] = right53, value92["sendMessage"](value93, options13, options14); }
async function sendMedia(value103, value104, right54, right55) { const helpers14 = { FzXHC: function (value105, value106) { return value105(value106); }, dkGjm: function (left49, right56) { return left49 || right56; }, JCOJK: function (left50, right57) { return left50 + right57; }, ehejV: "debu", FWhTV: "gger", zzXEO: "action", soWMO: function (value107, value108) { return value107(value108); }, hAIuP: "[MENTION url]", HmmFW: function (value109, value110) { return value109(value110); }, hLfax: function (left51, right58) { return left51 === right58; }, dgvgW: "audio", DoaIh: function (value111, value112, value113, value114, value115) { return value111(value112, value113, value114, value115); }, asKNx: "image", UHmih: function (left52, right59) { return left52 === right59; }, DEebr: "video", mLNPy: "ldXJq", yYwGG: "Egqha", PUyBV: function (left53, right60) { return left53 !== right60; }, dvwqs: "ptWBy", fuIVS: "iWbUu", JxcKR: function (value116, value117) { return value116(value117); }, iuyqO: "FgEwb", hCKvv: "YBNLd", sYALK: "lGubt", CbNax: "mZsrg", kHJfD: function (value118, value119) { return value118(value119); }, bdZvc: "cuDrf", pmasL: "rBbEn", IqRNE: "[MENTION video convert]", cxUQM: function (value120, value121, value122) { return value120(value121, value122); }, PZjZH: "video/mp4" }; const result8 = await helpers14.HmmFW(detectType, right54); if (helpers14.hLfax(result8, "audio"))
    return helpers14.DoaIh(sendVoice, value103, value104, right54, right55); const options15 = {}; options15.url = right54; const options16 = {}; options16.image = options15; const options17 = {}; options17["quoted"] = right55; if (helpers14.hLfax(result8, "image"))
    return value103["sendMessage"](value104, options16, options17); if (helpers14.UHmih(result8, "video")) {
    {
        const value123 = ("video:")["concat"](right54);
        if (!cache.has(value123)) {
            {
                const result9 = await helpers14.JxcKR(download, right54);
                let left54 = result9;
                if (!/\.mp4(\?|$)/i.test(right54)) {
                    try {
                        left54 = await helpers14.kHJfD(toMp4, result9);
                    }
                    catch (error13) {
                        console.error("[MENTION video convert]", error13["message"]);
                    }
                }
                helpers14.cxUQM(cacheSet, value123, left54);
            }
        }
        const options18 = {};
        return options18["quoted"] = right55, value103["sendMessage"](value104, { video: cache.get(value123), mimetype: "video/mp4" }, options18);
    }
} throw new Error(("Not a song/image/video link: ")["concat"](right54)); }
async function sendReply(value124, value125, value126) { const helpers15 = { dsDra: "[MENTION video convert]", rxPvU: function (value127, value128) { return value127(value128); }, npIbO: function (left55, right61) { return left55 === right61; }, iAItE: "uESAD", sNEli: "MdcuQ", USQzH: function (left56, right62) { return left56 !== right62; }, kHZXB: "hyhMZ", AFvhA: function (value129, value130, value131, value132, value133) { return value129(value130, value131, value132, value133); }, GSAWo: "TlTvk", thhGl: "ToizQ", BEGjh: "[MENTION card]", EUTpf: function (left57, right63) { return left57 !== right63; }, jwsob: "BrSiw", FdrIW: "OtvZy", gBQBZ: function (left58, right64) { return left58 !== right64; }, qjNaA: "lfdhn", FKMKm: "MAswk", JErKG: function (value134, value135, value136, value137, value138) { return value134(value135, value136, value137, value138); }, BxztC: function (left59, right65) { return left59 === right65; }, GsjuG: "qATsc", mWICc: "FiKNw", rriIh: "[MENTION url]" }; const value139 = helpers15.rxPvU(parseCard, state["MENTION"]); if (value139) {
    try {
        await helpers15.AFvhA(sendCard, value124, value125, value139, value126);
    }
    catch (error14) {
        console.error("[MENTION card]", error14["message"]);
    }
} for (const value140 of helpers15.rxPvU(parseUrls, state["MENTION_URL"])) {
    try {
        await helpers15.JErKG(sendMedia, value124, value125, value140, value126);
    }
    catch (error15) {
        console.error("[MENTION url]", value140, '->', error15["message"]);
    }
} }
function findMentioned(mentionedJids, value141 = 0) { const helpers16 = { MxjQw: function (value142, value143) { return value142(value143); }, RBCxh: "ffmpeg-static", wiZmB: function (left60, right66) { return left60 !== right66; }, UaBmI: "object", hHiSX: function (left61, right67) { return left61 > right67; }, ImfLx: function (left62, right68) { return left62 !== right68; }, NbYfd: "tdtWG", UixgF: function (value144, value145, value146) { return value144(value145, value146); }, pxFqt: function (left63, right69) { return left63 + right69; } }; if (!mentionedJids || helpers16.wiZmB(typeof mentionedJids, "object") || helpers16.hHiSX(value141, 8))
    return null; if (Array["isArray"](mentionedJids["mentionedJid"]) && mentionedJids["mentionedJid"]["length"])
    return mentionedJids["mentionedJid"]; for (const value147 of Object["values"](mentionedJids)) {
    {
        const value148 = helpers16.UixgF(findMentioned, value147, helpers16.pxFqt(value141, 1));
        if (value148)
            return value148;
    }
} return null; }
const digits = left64 => String(left64 || '')["split"](':')[0].split('@')[0]["replace"](/\D/g, '');
function getSudo() { return [...new Set([...state["sudo"] || [], ...config["SUDO"] || []].map(digits)["filter"](Boolean))]; }
function getBotIds(value149) { const jid = value149["authState"]?.["creds"]?.me || {}; const items4 = [value149["user"]?.id, value149["user"]?.lid, value149["user"]?.jid, jid.id, jid.lid, jid.jid]; return [...new Set(items4.map(digits)["filter"](Boolean))]; }
const metaCache = new Map();
async function groupMeta(value150, value151, value152 = false) { const options19 = {}; options19.wgCOi = function (left65, right70) { return left65 < right70; }; options19.HgqLI = function (left66, right71) { return left66 - right71; }, options19.EgJfP = function (left67, right72) { return left67 * right72; }; options19.SobUJ = function (left68, right73) { return left68 * right73; }; const value153 = options19, right74 = metaCache.get(value151); if (!value152 && right74 && value153.wgCOi(value153.HgqLI(Date.now(), right74.t), value153.EgJfP(value153.SobUJ(5, 60), 1000)))
    return right74.meta; const result10 = await value150["groupMetadata"](value151); metaCache.set(value151, { t: Date.now(), meta: result10 }); return result10; }
async function isTargeted(value154, value155, value156) { const helpers17 = { dkTIY: function (left69, right75) { return left69 !== right75; }, xEHEW: "HWYCt", JuehB: function (left70, right76) { return left70 === right76; }, bRPAP: "vlqIP", mzefn: function (value157, value158, value159) { return value157(value158, value159); }, TbAfE: "participant ids for bot/sudo:", gfrxL: function (value160, value161) { return value160(value161); }, fzJdZ: function (value162) { return value162(); }, edbHE: function (value163, value164, value165, value166, value167) { return value163(value164, value165, value166, value167); }, qZGOB: "mentioned:", lxHdi: "| wanted:", YGZbC: function (value168, value169, value170) { return value168(value169, value170); }, DaYog: function (value171, value172, value173, value174) { return value171(value172, value173, value174); }, YrECK: function (value175, value176) { return value175(value176); } }, set = new Set([...helpers17.gfrxL(getBotIds, value154), ...helpers17.fzJdZ(getSudo)]), items5 = value156.map(digits); helpers17.edbHE(dbg, "mentioned:", value156, "| wanted:", [...set]); if (items5.some(item6 => set.has(item6)))
    return true; const helper2 = value177 => { {
    const set2 = new Set();
    for (const jid2 of value177["participants"] || []) {
        {
            const value178 = [jid2['id'], jid2["lid"], jid2["jid"], jid2["phoneNumber"]].map(digits)["filter"](Boolean);
            if (value178.some(item7 => set.has(item7)))
                value178["forEach"](item8 => set2.add(item8));
        }
    }
    return helpers17.mzefn(dbg, "participant ids for bot/sudo:", [...set2]), items5.some(item9 => set2.has(item9));
} }; let result11 = await helpers17.YGZbC(groupMeta, value154, value155); if (helpers17.gfrxL(helper2, result11))
    return true; result11 = await helpers17["DaYog"](groupMeta, value154, value155, true).catch(() => result11); return helpers17.YrECK(helper2, result11); }
function ensureListener(value179) { const helpers18 = { ohtYK: function (value180, value181) { return value180(value181); }, ASpTD: function (value182, value183, value184) { return value182(value183, value184); }, wdODI: "participant ids for bot/sudo:", fTNFq: function (left71, right77) { return left71 === right77; }, bRBho: "LAJSS", DLKFR: "ArhtN", RxlAq: "append", NZqgu: "OonJO", PRrus: "zhyxd", YeIlT: function (left72, right78) { return left72 === right78; }, EHpWX: "JUyEY", sGIfD: "@g.us", Udmsr: function (left73, right79) { return left73 < right79; }, zOrrp: function (left74, right80) { return left74 * right80; }, FyBeh: function (left75, right81) { return left75 - right81; }, BswsS: function (value185, value186) { return value185(value186); }, Sylrg: function (value187, value188, value189, value190) { return value187(value188, value189, value190); }, FdsEX: function (left76, right82) { return left76 * right82; }, eiyqT: function (value191, value192, value193, value194) { return value191(value192, value193, value194); }, hiSUA: function (left77, right83) { return left77 === right83; }, iZVsm: "NAWtX", rDwoj: "zLsxy", cAYqI: "[MENTION]", miiki: "messages.upsert" }; if (hooked.has(value179) || !value179?.ev)
    return; hooked.add(value179); value179['ev'].on("messages.upsert", async ({ messages: value195, type: type }) => { const options20 = { WrBrW: function (value196, value197, value198) { return helpers18.ASpTD(value196, value197, value198); }, GvxDr: "participant ids for bot/sudo:" }; {
    if (!state["enabled"] || helpers18.fTNFq(type, "append"))
        return;
    for (const message of value195) {
        try {
            {
                const value199 = message.key?.["remoteJid"];
                if (!value199?.["endsWith"]("@g.us") || !message["message"])
                    continue;
                const left78 = helpers18.ohtYK(Number, message["messageTimestamp"]) || 0;
                if (left78 && helpers18.Udmsr(helpers18.zOrrp(left78, 1000), helpers18.FyBeh(BOOT, 10000)))
                    continue;
                const value200 = helpers18.BswsS(findMentioned, message["message"]);
                if (!value200?.["length"])
                    continue;
                if (!await helpers18.Sylrg(isTargeted, value179, value199, value200))
                    continue;
                const value201 = Date.now();
                if (helpers18.Udmsr(helpers18.FyBeh(value201, lastReply.get(value199) || 0), helpers18.FdsEX(state["cooldown"], 1000)))
                    continue;
                lastReply.set(value199, value201), await helpers18.eiyqT(sendReply, value179, value199, message);
            }
        }
        catch (error16) {
            console.error("[MENTION]", error16["message"]);
        }
    }
} }); }
const options21 = {};
options21.on = "ready", Cosmo(options21, value202 => ensureListener(value202));
const statusText = value203 => { const options22 = { LQcZm: function (value204, value205) { return value204(value205); }, DpniG: "OFF", JWHIy: "_none_", SIrCE: "_off_", NFrgI: "big", LOAVo: "random" }; const body2 = options22.LQcZm(parseCard, state["MENTION"]); return ("*Mention reply*\nStatus: ")["concat"](state["enabled"] ? 'ON' : "OFF", " | Debug: ")["concat"](state.debug ? 'ON' : "OFF", " | Cooldown: ")["concat"](state["cooldown"], "s\nBot ids: ")["concat"](options22["LQcZm"](getBotIds, value203).join(',\x20') || "_none_", "\n\n*MENTION* (card + voice note)\n")["concat"](body2 ? ("Title: ")["concat"](body2.title, "\nBody: ")["concat"](body2.body, "\nSong: ")["concat"](body2.song || "_none_", "\nImage: ")["concat"](body2.image || "_none_", "\nUrl: ")["concat"](body2.url || "_none_") : "_off_", "\n\n*THUMB* (card image size)\n")["concat"](state.THUMB || "big", "\n\n*WAVE* (voice graph)\n")["concat"](state.WAVE || "random", "\n\n*MENTION_URL* (song/image/video)\n")["concat"](options22["LQcZm"](parseUrls, state["MENTION_URL"])["map"]((item10, index) => ''["concat"](index + (1), '.\x20')["concat"](item10)).join('\x0a') || "_off_", "\n\n_.mention MENTION=title,body,song,image,url_\n_.mention MENTION_URL=url1 url2_\n_.mention THUMB=big | small_\n_.mention WAVE=99,0,99,0,99,99,0,99,0,99_\n_.mention on | off | test | reset | cooldown 10 | sudo | debug on/off_"); }, options23 = {};
options23["pattern"] = "mention", options23.alias = ["mentionreply"], options23["fromMe"] = true, options23.desc = () => "Reply with a link card + voice note / media when the bot is mentioned", options23.type = "group", Cosmo(options23, async (jid3) => { const helpers19 = { oxadP: function (value206, value207) { return value206(value207); }, YhHqB: function (left79, right84) { return left79 === right84; }, AzyVi: "MENTION", sDFMC: "_Format: *.mention MENTION=title,body,song,image,url*_\n_song, image, url must be http(s) links (or empty, but keep the commas)._", aeywm: function (left80, right85) { return left80 === right85; }, IlOty: "THUMB", cKext: "_THUMB = big or small_", qBWqw: "WAVE", lSehQ: "_Format: *.mention WAVE=99,0,99,0,99* (numbers 0-100) or *WAVE=random*_", lstMq: "_Give at least one http(s) link of a song / image / video._", JAejL: function (value208) { return value208(); }, GhcLi: function (left81, right86) { return left81 || right86; }, qXjAI: "off", pYOdj: function (left82, right87) { return left82 === right87; }, lUptF: function (value209) { return value209(); }, ZHNMC: "debug", JuEST: function (left83, right88) { return left83 !== right88; }, lpRnN: function (value210) { return value210(); }, AgJjb: function (value211, value212) { return value211(value212); }, KpwbL: "OFF", Lzddj: "cooldown", nadSu: function (value213, value214, value215) { return value213(value214, value215); }, akAsv: function (left84, right89) { return left84 >= right89; }, xMElp: "_Example: *.mention cooldown 10*_", XXUSN: function (value216) { return value216(); }, tZvML: function (value217, value218) { return value217(value218); }, jYTxS: "sudo", ihyJp: function (left85, right90) { return left85 === right90; }, hookV: "add", xbiuW: function (left86, right91) { return left86 === right91; }, fahGm: "del", spVWK: function (value219, value220) { return value219(value220); }, eXeVf: "_Give a number or mention the user._", JPrVS: function (left87, right92) { return left87 === right92; }, gGLdX: function (left88, right93) { return left88 === right93; }, Ekgel: "added", PRJer: "removed", JmXjF: "_none_", VgXit: "reset", Pqejf: function (value221, value222) { return value221(value222); }, Eonxv: "_Reset to defaults._", uoRFg: "test", ltyjL: function (value223, value224, value225, value226) { return value223(value224, value225, value226); }, YgcWZ: function (value227, value228) { return value227(value228); }, qvOlo: function (value229, value230) { return value229(value230); }, xiCGV: "[MENTION cmd]", cHWpi: function (value231, value232) { return value231(value232); } }; const { sock: sock, msg: msg, args: args } = jid3, jid4 = jid3.jid; helpers19.oxadP(ensureListener, sock); const helper3 = text7 => sock["sendMessage"](jid4, { text: text7 }, { quoted: msg }), text8 = args["join"]('\x20').trim(); try {
    const value233 = text8.match(/^(MENTION_URL|MENTION|WAVE|THUMB)\s*=\s*([\s\S]*)$/i);
    if (value233) {
        const value234 = value233[1]["toUpperCase"](), text9 = value233[2].trim();
        if (helpers19.YhHqB(value234, "MENTION")) {
            if (!/^(none|null|-)$/i.test(text9) && !helpers19.oxadP(parseCard, text9))
                return void await helpers19.oxadP(helper3, "_Format: *.mention MENTION=title,body,song,image,url*_\n_song, image, url must be http(s) links (or empty, but keep the commas)._");
            state["MENTION"] = text9;
        }
        else {
            if (helpers19.aeywm(value234, "THUMB")) {
                if (!/^(big|small)$/i.test(text9))
                    return void await helpers19.oxadP(helper3, "_THUMB = big or small_");
                state.THUMB = text9["toLowerCase"]();
            }
            else {
                if (helpers19.YhHqB(value234, "WAVE")) {
                    if (!/^random$/i.test(text9) && !/^[\d\s,]+$/.test(text9))
                        return void await helpers19.oxadP(helper3, "_Format: *.mention WAVE=99,0,99,0,99* (numbers 0-100) or *WAVE=random*_");
                    state.WAVE = text9;
                }
                else {
                    if (!/^(none|null|-)$/i.test(text9) && !helpers19.oxadP(parseUrls, text9)["length"])
                        return void await helpers19.oxadP(helper3, "_Give at least one http(s) link of a song / image / video._");
                    state["MENTION_URL"] = text9;
                }
            }
        }
        return helpers19.JAejL(saveState), cache.clear(), void await helpers19.oxadP(helper3, '_'["concat"](value234, " updated ✅ Send *.mention test* to see it._"));
    }
    const [item11, ...item12] = args;
    switch (helpers19.GhcLi(item11, '')["toLowerCase"]()) {
        case 'on':
        case "off":
            state["enabled"] = helpers19.pYOdj(item11["toLowerCase"](), 'on'), helpers19.lUptF(saveState);
            return void await helpers19.oxadP(helper3, ("_Mention reply: *")["concat"](item11["toUpperCase"](), '*_'));
        case "debug":
            state.debug = helpers19.JuEST((item12[0] || '')["toLowerCase"](), "off"), helpers19.lpRnN(saveState);
            return void await helpers19.AgJjb(helper3, ("_Mention debug: *")["concat"](state.debug ? 'ON' : "OFF", '*_'));
        case "cooldown": {
            const right94 = helpers19.nadSu(parseInt, item12[0], 10);
            if (!helpers19.akAsv(right94, 0))
                return void await helpers19.oxadP(helper3, "_Example: *.mention cooldown 10*_");
            return state["cooldown"] = right94, helpers19.XXUSN(saveState), void await helpers19.tZvML(helper3, ("_Cooldown: ")["concat"](right94, 's_'));
        }
        case "sudo": {
            const value235 = (item12[0] || '')["toLowerCase"]();
            if (helpers19.ihyJp(value235, "add") || helpers19.xbiuW(value235, "del")) {
                const value236 = helpers19.AgJjb(digits, item12[1]) || jid3["mention"] || [].map(digits)[0];
                if (!value236)
                    return void await helpers19.spVWK(helper3, "_Give a number or mention the user._");
                const set3 = new Set(state.sudo || []);
                return helpers19.JPrVS(value235, "add") ? set3.add(value236) : set3["delete"](value236), state.sudo = [...set3], helpers19.XXUSN(saveState), void await helpers19.oxadP(helper3, ("_Sudo ")["concat"](helpers19.gGLdX(value235, "add") ? "added" : "removed", ':\x20')["concat"](value236, '_'));
            }
            const value237 = helpers19.lpRnN(getSudo);
            return void await helpers19.tZvML(helper3, ("*Sudo numbers*\n")["concat"](value237["length"] ? value237["map"]((item13, index2) => ''["concat"](index2 + (1), '.\x20')["concat"](item13)).join('\x0a') : "_none_", "\n\n_.mention sudo add <number> | del <number>_"));
        }
        case "reset":
            state = { ...DEFAULTS, sudo: state.sudo }, helpers19.JAejL(saveState), cache.clear();
            return void await helpers19.Pqejf(helper3, "_Reset to defaults._");
        case "test": return void await helpers19.ltyjL(sendReply, sock, jid4, msg);
        default: return void await helpers19.YgcWZ(helper3, helpers19.qvOlo(statusText, sock));
    }
}
catch (error17) {
    return console.error("[MENTION cmd]", error17), void await helpers19.cHWpi(helper3, ("_Error: ")["concat"](error17["message"], '_'));
} });
function value11(value238) { const helpers20 = { toyuS: function (left89, right95) { return left89 === right95; }, qSLhK: "string", MBQMQ: "while (true) {}", vjwfJ: "counter", HhuTe: function (left90, right96) { return left90 !== right96; }, tVtlN: function (left91, right97) { return left91 + right97; }, hjGuF: function (left92, right98) { return left92 / right98; }, mxuqj: "length", wGoOS: function (left93, right99) { return left93 % right99; }, lpALG: "debu", wqhka: "gger", oYYUT: "action", orUWa: function (left94, right100) { return left94 + right100; }, HzZnw: "stateObject", ixccN: function (value239, value240) { return value239(value240); } }; function value241(value242) { if (helpers20.toyuS(typeof value242, "string"))
    return function (value243) { }["constructor"]("while (true) {}").apply("counter");
else
    helpers20.HhuTe(helpers20.tVtlN('', helpers20.hjGuF(value242, value242))["length"], 1) || helpers20.toyuS(helpers20.wGoOS(value242, 20), 0) ? function () { return true; }["constructor"](helpers20["tVtlN"]("debu", "gger")).call("action") : function () { return false; }["constructor"](helpers20["orUWa"]("debu", "gger")).apply("stateObject"); helpers20.ixccN(value241, ++value242); } try {
    if (value238)
        return value241;
    else
        helpers20.ixccN(value241, 0);
}
catch (error18) { } }
