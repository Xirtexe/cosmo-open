'use strict';
const __L = () => require('../lang/lang'), LX = new Proxy({}, { get: (value, value2) => typeof value2 === "string" ? __L().getString("x_xenos")[value2] : undefined }), __fmt = (...value3) => __L().fmt(...value3), savetube = ((() => { const helpers = { CwnWo: function (value4, value5, value6) { return value4(value5, value6); }, fVgei: function (left, right) { return left === right; }, KTmkp: "youtu.be", NZuTT: function (left2, right2) { return left2 === right2; }, eLtbk: "youtube.com", kVgxs: "oBjzh", OYSOq: 'aes-128-cbc', cPRQM: "hex", GBGXC: "utf8", FBSLb: "SaveTube fallback failed", OqiUP: function (left3, right3) { return left3 === right3; }, cREzd: "lyLuD", vYjdo: function (left4, right4) { return left4 !== right4; }, aCYUx: "SmyoT", rjZSL: "bytes=0-1023", ilSuJ: "content-type", pKCQY: function (value7, value8) { return value7(value8); }, sCgOc: '128', PrDNe: function (value9, value10) { return value9(value10); }, zrkUT: function (value11, value12, value13) { return value11(value12, value13); }, AWHPS: "POST", hwdIf: 'audio', mUJFB: 'video', NbdCZ: "crypto", CKsuA: "C5D58EF67A7584E4A29F6C35BBC4EB12", yFxAs: 'https://yt.savetube.me', pNhwu: "Mozilla/5.0 (Android 14; Mobile; rv:130.0) Gecko/130.0 Firefox/130.0", QaMdw: "480", hsaPC: "1080" }, value14 = helpers.PrDNe(require, "crypto"), text = "https://media.savetube.vip/api", text2 = "C5D58EF67A7584E4A29F6C35BBC4EB12", value15 = 25000, options = { 'content-type': "application/json", origin: "https://yt.savetube.me", 'user-agent': "Mozilla/5.0 (Android 14; Mobile; rv:130.0) Gecko/130.0 Firefox/130.0" }, items = ["144", "240", "360", "480", "720", "1080"]; function value16(value17) { const options2 = { EpIvA: function (value18, value19, value20) { return helpers.CwnWo(value18, value19, value20); } }; try {
    const url = new URL(value17), text3 = url["hostname"].replace(/^www\.|^m\.|^music\./, '');
    if (helpers.fVgei(text3, "youtu.be"))
        return url["pathname"]["slice"](0x1).split('/')[0] || null;
    if (helpers.NZuTT(text3, "youtube.com")) {
        {
            if (url.pathname === "/watch")
                return url["searchParams"].get('v');
            const value21 = url['pathname'].match(/^\/(?:shorts|embed|live|v)\/([\w-]{6,})/);
            if (value21)
                return value21[1];
        }
    }
}
catch (error) { } return null; } function value22(value23) { const items2 = Buffer.from(value23, "base64"), value24 = value14.createDecipheriv("aes-128-cbc", Buffer.from(text2, "hex"), items2.subarray(0, 16)), text4 = Buffer["concat"]([value24["update"](items2["subarray"](0x10)), value24["final"]()]).toString("utf8"); return JSON.parse(text4); } async function value25(value26, body = {}) { const options3 = { XLEPK: "SaveTube fallback failed" }; {
    const result = await helpers.CwnWo(fetch, value26, { ...body, headers: options, body: body.body ? JSON.stringify(body.body) : undefined, signal: AbortSignal.timeout(value15) });
    if (!result.ok)
        throw new Error(helpers.CwnWo(__fmt, LX.SAVETUBE_RETURNED_STATUS, { v1: result.status }));
    return result.json();
} } async function value27(value28) { try {
    {
        const result2 = await helpers.CwnWo(fetch, value28, { headers: { range: "bytes=0-1023" }, redirect: 'manual', signal: AbortSignal.timeout(10000) });
        if (result2.status >= 300)
            return false;
        return !/text\/html/i.test(result2["headers"].get("content-type") || '');
    }
}
catch (error2) {
    return false;
} } async function value29(value30, { type: type = "video", quality: quality = "360" } = {}) { const id = helpers.pKCQY(value16, value30); if (!id)
    throw new Error(LX.INVALID_YOUTUBE_LINK); const value31 = helpers.fVgei(type, "audio"), value32 = value31 ? "128" : helpers.PrDNe(String, quality); if (!value31 && !items.includes(value32))
    throw new Error(LX.INVALID_QUALITY); const { cdn: value33 } = await value25(''.concat(text, "/random-cdn")); if (!value33)
    throw new Error(LX.SAVETUBE_SERVER_NOT_AVAILABLE); const result3 = await helpers.zrkUT(value25, "https://".concat(value33, "/v2/info"), { method: "POST", body: { url: 'https://www.youtube.com/watch?v='.concat(id) } }); if (!result3 || !result3.data)
    throw new Error(LX.VIDEO_NOT_FOUND); let key; try {
    key = helpers.PrDNe(value22, result3.data);
}
catch (error3) {
    throw new Error(LX.COULD_NOT_READ_SAVETUBE_DATA);
} const result4 = await helpers.CwnWo(value25, "https://".concat(value33, '/download'), { method: "POST", body: { id: id, downloadType: value31 ? "audio" : "video", quality: value32, key: key.key } }), url2 = result4 && result4.data && result4["data"].downloadUrl; if (!url2)
    throw new Error(LX.NO_DOWNLOAD_LINK_FOR_THIS); if (!await value27(url2))
    throw new Error(LX.SAVETUBE_LINK_IS_NOT_DOWNLOADABLE); return { id: id, title: key.title || "YouTube", duration: helpers.PrDNe(Number, key.duration) || null, thumbnail: key.thumbnail || "https://i.ytimg.com/vi/".concat(id, "/hqdefault.jpg"), quality: value31 ? "128kbps" : ''.concat(value32, 'p'), type: value31 ? "audio" : "video", url: url2 }; } return { getDownload: value29, extractVideoId: value16, QUALITIES: items }; })()), xenos = ((() => { const helpers2 = { lcDoN: function (value34, value35) { return value34(value35); }, Rizgp: function (left5, right5) { return left5 ?? right5; }, wkEbJ: function (left6, right6) { return left6 !== right6; }, zHirb: function (value36, value37) { return value36(value37); }, JEMqH: function (value38, value39) { return value38(value39); }, ZoSKT: function (value40, value41) { return value40(value41); }, ZlnDV: function (left7, right7) { return left7 >= right7; }, wXUoi: function (left8, right8) { return left8 / right8; }, VoUEU: function (left9, right9) { return left9 / right9; }, tAFzE: function (left10, right10) { return left10 % right10; }, oilrL: function (value42, value43) { return value42(value43); }, OCpod: function (left11, right11) { return left11 > right11; }, fWSqJ: function (left12, right12) { return left12 === right12; }, napCN: "object", WHYZN: function (value44, value45) { return value44(value45); }, cYhOh: function (left13, right13) { return left13 + right13; }, kEKQX: function (left14, right14) { return left14 === right14; }, Smhdh: "OldXY", xwetR: "eNDaq", hPHXg: function (left15, right15) { return left15 === right15; }, rfqXa: function (value46, value47) { return value46(value47); }, lPGmx: function (left16, right16) { return left16 !== right16; }, wNWJK: 'kakkj', cgylQ: "BzHmt", MDDdk: function (left17, right17) { return left17 !== right17; }, DMsjc: function (value48, value49) { return value48(value49); }, cMOAN: "Lloah", nkQPK: 'QTYMV', gdOQy: function (left18, right18) { return left18 > right18; }, Tddgx: function (left19, right19) { return left19 !== right19; }, qZjbO: 'jWqOp', hvEpW: 'HiMlI', PgLfo: function (value50, value51) { return value50(value51); }, hbdoq: function (value52, value53, ...value54) { return value52(value53, ...value54); }, erICS: function (left20, right20) { return left20 !== right20; }, ossZB: function (left21, right21) { return left21 === right21; }, teIVl: 'BqvAI', nXOtU: function (value55, value56, value57) { return value55(value56, value57); }, ZfwYw: 'results', CFUIn: "result", kMZeI: "items", OVogT: "data", hvpIX: "tracks", NqPTj: "videos", bXDjs: "list", kMaGQ: "songs", XmJQP: 'entries', kKVig: "pins", bGPRQ: "NDSDY", sLjMl: 'IJtaR', QdVbE: 'NNFWo', BIcLG: "uRppU", LnVvc: function (left22, right22) { return left22 === right22; }, oWxOp: "faNfn", DfoCt: function (value58, value59) { return value58(value59); }, zlQvc: function (left23, right23) { return left23 || right23; }, qZXqn: "(((.+)+)+)+$", akeLL: function (value60, value61, value62) { return value60(value61, value62); }, RLXqN: 'KTwQU', XfWFB: "tGIET", cqdiC: function (left24, right24) { return left24 > right24; }, YngAg: "string", yLwJO: "HCurl", blsFG: "gysFM", EORFi: function (left25, right25) { return left25 === right25; }, PYalF: "wYbiI", iBpnk: function (value63, value64, value65, value66, value67, value68) { return value63(value64, value65, value66, value67, value68); }, AKqcx: function (left26, right26) { return left26 !== right26; }, KgRwv: "ogg", QsLkD: "hxofq", mFDLF: "LMQgR", uDTGX: function (left27, right27) { return left27 !== right27; }, iVlNL: 'image', WzkGT: 'audio', GcLFO: "video", RLokO: function (left28, right28) { return left28 === right28; }, FIyMq: function (left29, right29) { return left29 === right29; }, BmQgV: function (left30, right30) { return left30 === right30; }, IHEfz: "Bomcd", xfLzI: function (left31, right31) { return left31 !== right31; }, HEHmc: "MBUxD", RRFsu: "TPPmJ", hhBLc: "audio/mp4", XaVfe: function (left32, right32) { return left32 === right32; }, ZblHq: 'YcblE', FqlzO: function (value69, value70, value71, value72, value73) { return value69(value70, value71, value72, value73); }, FWPTj: function (value74, value75) { return value74(value75); }, ofZcu: function (value76, value77) { return value76(value77); }, VwHOe: "unknown path", bGqJi: function (value78, value79) { return value78(value79); }, HcNRk: "RqXGq", HkMvY: "YYImU", clwVB: function (value80, value81) { return value80(value81); }, ZLHzW: "No suitable media candidate found", wkUjz: function (value82, value83) { return value82(value83); }, SJHhh: "jpg", ElIZC: function (value84, value85) { return value84(value85); }, vOVIy: function (value86, value87) { return value86(value87); }, YqPHY: function (left33, right33) { return left33 === right33; }, rhBYH: "BLlzJ", PUAtF: function (left34, right34) { return left34 === right34; }, WtpNR: function (left35, right35) { return left35 === right35; }, JwUKE: 'error', GjFIp: "failed", tRgSb: function (left36, right36) { return left36 === right36; }, BlDRZ: function (value88, value89) { return value88(value89); }, cNdkH: "yFRwe", ltqfk: function (left37, right37) { return left37 || right37; }, wfroD: function (left38, right38) { return left38 < right38; }, BKNen: 'unknown', jZgAH: function (left39, right39) { return left39 === right39; }, ZPale: "ascii", rAmpN: "mp4", OiaDR: function (left40, right40) { return left40 === right40; }, kNoHB: "hex", hoHZl: "1a45dfa3", iELXQ: function (left41, right41) { return left41 === right41; }, gCUHf: "rMhnu", bFJfX: "webm", MBZKY: function (left42, right42) { return left42 === right42; }, aVENP: "RIFF", qkYVM: "AVI ", bbljc: 'avi', ajXnY: "ID3", wNDQb: 'Xxxuo', bLuLR: "mp3", NKQAn: function (left43, right43) { return left43 === right43; }, zkeMq: function (left44, right44) { return left44 === right44; }, yhkbD: "OggS", LKAwu: function (left45, right45) { return left45 === right45; }, Xemsx: "wav", weZLE: function (left46, right46) { return left46 === right46; }, mnQxr: function (left47, right47) { return left47 === right47; }, bAVav: "xuOAy", tVlbd: "png", KRgoX: function (left48, right48) { return left48 === right48; }, dkOxf: function (left49, right49) { return left49 === right49; }, SLECb: function (left50, right50) { return left50 === right50; }, ZAtEp: "WEBP", HmhKx: 'GIF', CamUT: "gif", YDgka: 'video/mp4', KAhMa: 'youtube.com', pWhcK: function (left51, right51) { return left51 === right51; }, xqyNB: "/watch", RdvHM: "jGiMR", whdLJ: function (value90, value91) { return value90(value91); }, YDdVA: function (value92, value93) { return value92(value93); }, tgGfF: function (left52, right52) { return left52 === right52; }, fCWjG: "Wmxpr", cnJvQ: 'arraybuffer', AJHJb: "video/mp4,video/*,audio/*,image/*,*/*", paAdU: "CXOwt", nsxpX: "MdJVN", SfsYp: 'HTTP\x20download\x20request\x20failed', HJoda: "content-length", VGpQt: function (left53, right53) { return left53 || right53; }, QZCqj: function (value94, value95) { return value94(value95); }, apnVO: function (left54, right54) { return left54 < right54; }, AfpyL: "YVMlc", VdZZE: "rsDRH", nanZc: function (value96, value97, value98) { return value96(value97, value98); }, tcymL: function (value99, value100) { return value99(value100); }, GgyoN: "OmFgn", fnBSg: "varzN", yIdIG: "text/html", bOcGo: "application/json", EnEms: function (value101, value102) { return value101(value102); }, vCbYF: function (value103, value104) { return value103(value104); }, RXxFX: function (value105, value106) { return value105(value106); }, bGrGh: "MKIoR", ZZYnH: 'UMzUl', aUScM: function (left55, right55) { return left55 === right55; }, tvyFZ: 'IJdcx', cMLuy: "audio/ogg; codecs=opus", oJrGG: "audio/mpeg", WpeSp: function (value107, value108) { return value107(value108); }, Zield: function (value109, value110) { return value109(value110); }, CLoFb: "TIgpm", GgYWG: "uQXCF", DFxnr: function (left56, right56) { return left56 !== right56; }, HFXuI: "QuPYt", jcZeu: function (value111, value112, value113) { return value111(value112, value113); }, IjCJF: "wLxrI", vAkSx: "webp", cFrnA: function (value114, value115, value116) { return value114(value115, value116); }, grFut: function (value117, value118) { return value117(value118); }, WEsbD: "image/png", QkvaK: function (left57, right57) { return left57 === right57; }, PrAzc: "image/webp", SQdgF: "image/jpeg", EcaJA: function (value119, value120) { return value119(value120); }, tFQFv: "WhatsApp upload started", ELnqE: "vsnSG", VOhEo: function (value121, value122) { return value121(value122); }, vknQh: 'WhatsApp\x20upload\x20completed\x20successfully', NRxeZ: "WhatsApp upload failed", USpzc: function (left58, right58) { return left58 === right58; }, RKNjb: "IpzaH", pAErC: 'dTwYW', aHKya: "360", Rzoqv: function (left59, right59) { return left59 !== right59; }, QGGZB: 'jXLnH', DdLGZ: function (left60, right60) { return left60 !== right60; }, OVxhz: "owGpa", ogiaA: 'Shorts\x20API', tVHkQ: function (value123, value124) { return value123(value124); }, EUcmT: function (value125, value126, value127) { return value125(value126, value127); }, UInbW: "title", tOUOY: "name", fBJxy: "videoTitle", FhWnj: function (value128, value129) { return value128(value129); }, xggVn: 'Trying\x20SaveTube\x20fallback', PLrAo: function (value130, value131) { return value130(value131); }, lblav: "SaveTube returned a download URL", XhXkI: "axios", LcRGs: "../utils/utils", mMjMG: "../lang/lang", ubvfg: function (value132, value133) { return value132(value133); }, AJPjN: "xenos", GLcAt: "https://xenosirapis.zone.id/api", Xdwyq: "https://xenoytdl-2.vercel.app/api/youtube", UzccY: function (left61, right61) { return left61 * right61; }, XvzjG: function (left62, right62) { return left62 * right62; }, ARFwt: "Mozilla/5.0 (Linux; Android 14; Mobile) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Mobile Safari/537.36", AfPCd: 'resolution', aRZzf: "label", yMMAD: 'format', IoiSu: "res" }, value134 = helpers2.clwVB(require, "axios"), error4 = helpers2['lcDoN'](require, "../utils/utils").logger, { getString: value135, fmt: value136 } = require("../lang/lang"), { getDownload: value137, QUALITIES: value138 } = savetube, value139 = helpers2.ubvfg(value135, "xenos"), value140 = process.env.XENOS_API_BASE || "https://xenosirapis.zone.id/api".replace(/\/+$/, ''), left63 = process.env.XENOS_API_KEY || '', value141 = process.env.XENOS_SHORTS_API !== undefined ? process.env.XENOS_SHORTS_API : "https://xenoytdl-2.vercel.app/api/youtube", value142 = 180000, value143 = helpers2.UzccY(helpers2.XvzjG(250, 1024), 1024), text5 = "Mozilla/5.0 (Linux; Android 14; Mobile) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Mobile Safari/537.36", value144 = value134.create({ timeout: value142, maxRedirects: 10, maxContentLength: value143, maxBodyLength: value143, headers: { 'User-Agent': text5 }, validateStatus: () => true }); function value145(value146) { error4.info('[XENOS\x20DEBUG]\x20'.concat(value146)); } function value147(value148, message) { error4.error("[XENOS DEBUG] "["concat"](value148, ':\x20').concat(message?.stack || message?.message || message)); } function value149(value150) { try {
    const url3 = new URL(value150);
    return ''['concat'](url3["origin"]).concat(url3.pathname);
}
catch {
    return LX.INVALID_URL;
} } const helper = left64 => left64 !== null && typeof left64 === "object" && !Array.isArray(left64), helper2 = left65 => left65 === undefined || left65 === null ? '' : String(left65).trim(), helper3 = value151 => new Promise(value152 => setTimeout(value152, value151)), helper4 = (value153, right63) => helper2(value153).length > right63 ? ''.concat(helper2(value153)["slice"](0x0, right63 - 0x3).trim(), "...") : helper2(value153), helper5 = value154 => helper2(value154)["replace"](/\*/g, '').replace(/\s+/g, '\x20'), helper6 = value155 => helper5(value155) ? '*'.concat(helper5(value155), '*') : '', helper7 = left66 => String(left66 || '')["replace"](/\r/g, '')["split"]('\x0a')["map"](item => item["trim"]() ? '*'["concat"](item["replace"](/\*/g, '')["trim"](), '*') : '').join('\x0a'), helper8 = value156 => { const functiontoLocaleStringnativecode = Number(helpers2["lcDoN"](String, helpers2["Rizgp"](value156, '')).replace(/[, ]/g, '')); return Number.isFinite(functiontoLocaleStringnativecode) && helpers2.wkEbJ(helpers2.zHirb(helper2, value156), '') ? functiontoLocaleStringnativecode.toLocaleString("en-US") : helper2(value156) || '-'; }, helper9 = value157 => helper5(value157) || '-'; function duration(value158) { const value159 = helpers2.JEMqH(helper2, value158); if (!value159)
    return '-'; if (!/^\d+(\.\d+)?$/.test(value159))
    return value159; let left67 = Math.round(helpers2.ZoSKT(Number, value159)); if (helpers2.ZlnDV(left67, 10000))
    left67 = Math.round(left67 / 1000); const value160 = Math.floor(helpers2.wXUoi(left67, 3600)), value161 = Math.floor(helpers2.VoUEU(helpers2.tAFzE(left67, 3600), 60)), value162 = helpers2["oilrL"](String, left67 % 0x3c).padStart(2, '0'); return value160 ? ''["concat"](value160, ':')["concat"](helpers2["zHirb"](String, value161)["padStart"](0x2, '0'), ':').concat(value162) : ''["concat"](value161, ':').concat(value162); } function value163(value164) { const value165 = helpers2.zHirb(helper2, value164); if (!value165)
    return '-'; const date = new Date(value165); return Number.isNaN(date.getTime()) ? value165 : date["toISOString"]().slice(0, 10); } function value166(name) { if (helpers2.fWSqJ(name, undefined) || helpers2.kEKQX(name, null))
    return ''; if (Array.isArray(name))
    return name['map'](value166)["filter"](Boolean).join(',\x20'); if (helpers2.ZoSKT(helper, name)) {
    return helpers2.JEMqH(value166, name.name ?? name.title ?? name.username ?? '');
} return helpers2.lcDoN(helper2, name); } function value167(value168, ...value169) { {
    if (!helpers2.ZoSKT(helper, value168))
        return undefined;
    for (const value170 of value169) {
        let left68 = value168;
        for (const value171 of value170.split('.')) {
            if (!helper(left68)) {
                left68 = undefined;
                break;
            }
            const value172 = Object["keys"](left68).find(item2 => item2.toLowerCase() === value171.toLowerCase());
            left68 = helpers2.hPHXg(value172, undefined) ? undefined : left68[value172];
        }
        if (helpers2.lPGmx(left68, undefined) && helpers2.MDDdk(left68, null) && helpers2.DMsjc(value166, left68) !== '')
            return left68;
    }
    return undefined;
} } function value173(value174, ...value175) { const helpers3 = { IPIHD: function (value176, value177, value178) { return value176(value177, value178); }, WRrLj: function (left69, right64) { return left69 + right64; }, KtyOc: function (value179, value180) { return helpers2.erICS(value179, value180); } }; {
    const helper10 = (value181, value182) => { {
        if (helpers2.gdOQy(value182, 4) || helpers2.fWSqJ(value181, null) || helpers2.Tddgx(typeof value181, "object")) {
            return undefined;
        }
        const value183 = helpers2.PgLfo(helper, value181) ? helpers2.hbdoq(value167, value181, ...value175) : undefined;
        if (helpers2.Tddgx(value183, undefined))
            return value183;
        const value184 = Array.isArray(value181) ? value181.slice(0, 5) : Object.values(value181);
        for (const value185 of value184) {
            const value186 = helper10(value185, helpers2.cYhOh(value182, 1));
            if (helpers2.wkEbJ(value186, undefined))
                return value186;
        }
        return undefined;
    } };
    return helpers2.nXOtU(helper10, value174, 0);
} } const helper11 = (value187, ...value188) => value166(value173(value187, ...value188)); function value189(value190, ...value191) { if (Array.isArray(value190))
    return value190; if (!helpers2.zHirb(helper, value190))
    return []; const items3 = [...value191, "results", "result", "items", "data", "tracks", "videos", "images", "list", "songs", "entries", "pins"]; for (const value192 of items3) {
    const value193 = Object["keys"](value190).find(item3 => item3.toLowerCase() === value192.toLowerCase());
    if (helpers2.kEKQX(value193, undefined))
        continue;
    if (Array.isArray(value190[value193]) && value190[value193].length) {
        return value190[value193];
    }
    if (helper(value190[value193])) {
        const value194 = helpers2.hbdoq(value189, value190[value193], ...value191);
        if (value194.length)
            return value194;
    }
} for (const value195 of Object.values(value190)) {
    {
        if (Array.isArray(value195) && value195.length)
            return value195;
    }
} for (const value196 of Object.values(value190)) {
    if (helpers2.lcDoN(helper, value196)) {
        {
            const value197 = value189(value196, ...value191);
            if (value197.length)
                return value197;
        }
    }
} return []; } const options4 = { video: /(\.(mp4|webm|mov|mkv|m4v)(\?|#|$)|mime=video|videoplayback)/i, audio: /(\.(mp3|m4a|opus|ogg|aac|wav|flac)(\?|#|$)|mime=audio)/i, image: /\.(jpe?g|png|webp|gif)(\?|#|$)/i }, options5 = { video: /(video|mp4|download|dl|nowm|hd|sd|play|src|media|link|url)/i, audio: /(audio|mp3|download|dl|music|track|play|media|link|url)/i, image: /(image|img|photo|pic|original|large|hd|media|download|src|url|link)/i }, value198 = /(thumb|cover|avatar|poster|preview|icon|profile|logo|banner|artwork|image|photo)/i, value199 = /(avatar|icon|logo|profile)/i, value200 = /^https?:\/\/(?:[\w-]+\.)*(?:youtube\.com\/(?:watch|shorts|playlist)|youtu\.be\/|facebook\.com\/|fb\.watch\/|fb\.com\/|dai\.ly\/|dailymotion\.com\/video|tiktok\.com\/|pin\.it\/|pinterest\.[a-z.]+\/pin|open\.spotify\.com\/|instagram\.com\/|github\.com\/)/i, items4 = ["quality", "resolution", "label", "format", 'height', "res"]; function value201(value202, path, value203, left70, value204 = '') { const options6 = { KtJMH: function (value205, value206, value207) { return helpers2.akeLL(value205, value206, value207); } }; {
    if (helpers2.cqdiC(left70, 7) || helpers2.ossZB(value202, null) || helpers2.LnVvc(value202, undefined))
        return value203;
    if (typeof value202 === "string") {
        {
            const text6 = value202.trim();
            if (/^https?:\/\/\S+$/i.test(text6)) {
                value203.push({ path: path, url: text6, tag: value204 });
            }
        }
    }
    else {
        if (Array.isArray(value202))
            value202["slice"](0x0, 0x32).forEach(item4 => value201(item4, path, value203, left70 + 1, value204));
        else {
            if (helpers2.EORFi(typeof value202, "object")) {
                {
                    const value208 = items4["map"](item5 => value202[item5]).find(item6 => typeof item6 === "string" || typeof item6 === "number");
                    for (const [item7, item8] of Object.entries(value202)) {
                        helpers2.iBpnk(value201, item8, path ? ''["concat"](path, '.').concat(item7) : item7, value203, helpers2.cYhOh(left70, 1), helpers2.AKqcx(value208, undefined) ? helpers2.DMsjc(String, value208) : value204);
                    }
                }
            }
        }
    }
    return value203;
} } function value209({ path: path2, url: url4, tag: value210 }, left71, left72) { const options7 = { MRyEP: "audio", sjYpB: "ogg", ZTiuz: function (value211, value212, value213) { return value211(value212, value213); } }; {
    let value214 = 0;
    if (options4[left71].test(url4))
        value214 += 10;
    else {
        if (helpers2.uDTGX(left71, "image") && options4["image"].test(url4))
            value214 -= 12;
        else {
            if (left71 === "audio" && options4['video'].test(url4))
                value214 -= 4;
            else
                helpers2.fWSqJ(left71, "image") && (options4["video"].test(url4) || options4["audio"].test(url4)) && (value214 -= 12);
        }
    }
    if (options5[left71].test(path2))
        value214 += 3;
    left71 === "video" && (options4['audio'].test(url4) || /(audio|mp3|music|track)/i.test(path2)) && (value214 -= 30);
    helpers2.RLokO(left71, "audio") && (options4["video"].test(url4) || /(video|mp4)/i.test(path2)) && (value214 -= 20);
    if (helpers2.FIyMq(left71, "image") ? value199.test(path2) : value198.test(path2)) {
        value214 -= 15;
    }
    if (/\.m3u8(\?|#|$)/i.test(url4))
        value214 -= 20;
    if (value200.test(url4) && !options4[left71].test(url4)) {
        value214 -= 20;
    }
    return /(hd|high|best|1080|720)/i.test(path2) && (value214 += 1), left72 && new RegExp("(^|\\D)"["concat"](left72, '(\x5cD|$)')).test(''['concat'](value210, '\x20').concat(path2)) && (value214 += 8), value214;
} } function value215(value216, value217, value218 = '') { const options8 = { rOBGT: "audio/mp4", iZXCq: "audio/mpeg" }; {
    const value219 = helpers2.FqlzO(value201, value216, '', [], 0);
    helpers2.FWPTj(value145, "Media candidates found: ".concat(value219.length));
    const items5 = value219['map']((item9, index) => ({ ...item9, 'i': index, 's': value209(item9, value217, value218) }))["filter"](item10 => item10['s'] > -5).sort((value220, value221) => value221.s - value220.s || value220.i - value221.i);
    return items5.length ? (helpers2.ofZcu(value145, "Selected media candidate: ".concat(items5[0x0].path || "unknown path")), helpers2.bGqJi(value145, "Selected media URL: ".concat(value149(items5[0x0].url)))) : helpers2.clwVB(value145, "No suitable media candidate found"), items5.length ? items5[0x0].url : '';
} } function value222(message2) { if (!helpers2.wkUjz(helper, message2))
    return helpers2.fWSqJ(typeof message2, 'string') && message2.length < 200 ? message2 : ''; const value223 = message2.message ?? message2.error ?? message2.msg ?? message2.detail; return typeof value223 === "string" ? value223 : ''; } async function value224(value225, value226 = {}) { const options9 = { ...value226 }, value227 = /^https?:\/\//i.test(value225); left63 && !value227 && (options9.apikey = left63); helpers2.ElIZC(value145, "API request: ".concat(value227 ? helpers2.lcDoN(value149, value225) : value225)); const result5 = await value144.get(value227 ? value225 : ''['concat'](value140, '/').concat(value225), { params: options9 }); helpers2.vOVIy(value145, "API response HTTP: ".concat(result5.status)); let data = result5.data; if (helpers2.YqPHY(typeof data, "string"))
    try {
        data = JSON.parse(data);
    }
    catch { } if (result5.status >= 400)
    throw new Error(value222(data) || 'HTTP\x20'.concat(result5.status)); if (helper(data)) {
    const left73 = typeof data.status === "string" ? data["status"].toLowerCase() : data.status, value228 = helpers2.PUAtF(left73, false) || helpers2.WtpNR(left73, "error") || left73 === "failed" || helpers2.tRgSb(data.success, false) || helpers2.fWSqJ(data.ok, false);
    if (value228)
        throw new Error(value222(data) || value139.API_ERROR);
} let data2 = data; if (helpers2.BlDRZ(helper, data)) {
    data2 = data.result ?? data.results ?? data.data ?? data;
} if (helpers2.RLokO(data2, undefined) || helpers2.FIyMq(data2, null) || data2 === '')
    throw new Error(value139.API_ERROR); return { raw: data, data: data2 }; } const helper12 = replyMessage => helper2(replyMessage.body || replyMessage.reply_message && replyMessage['reply_message'].text || ''); function value229(value230, value231) { {
    const value232 = helpers2["oilrL"](String, helpers2["ltqfk"](value230, '')).match(/https?:\/\/[^\s<>"']+/gi) || [];
    return value232.find(item11 => !value231 || value231.test(item11)) || '';
} } function value233(value234) { const options10 = { DInOw: function (value235, value236) { return value235(value236); } }; if (!Buffer.isBuffer(value234) || helpers2.wfroD(value234.length, 12))
    return "unknown"; const functiontoStringnativecode = value234.subarray(0, 16); if (helpers2.jZgAH(functiontoStringnativecode.toString("ascii", 4, 8), "ftyp"))
    return "mp4"; if (helpers2.OiaDR(functiontoStringnativecode.toString("hex", 0, 4), "1a45dfa3"))
    return "webm"; if (helpers2.MBZKY(functiontoStringnativecode.toString("ascii", 0, 4), "RIFF") && helpers2.ossZB(functiontoStringnativecode.toString("ascii", 8, 12), "AVI "))
    return "avi"; if (helpers2.MBZKY(functiontoStringnativecode.toString("ascii", 0, 3), "ID3"))
    return "mp3"; if (helpers2.NKQAn(functiontoStringnativecode[0], 255) && helpers2.zkeMq(functiontoStringnativecode[1] & 224, 224))
    return "audio"; if (helpers2.NKQAn(functiontoStringnativecode.toString("ascii", 0, 4), "OggS"))
    return "ogg"; if (functiontoStringnativecode.toString("ascii", 0, 4) === "RIFF" && helpers2.LKAwu(functiontoStringnativecode.toString("ascii", 8, 12), 'WAVE'))
    return "wav"; if (helpers2.weZLE(functiontoStringnativecode[0], 137) && helpers2.hPHXg(functiontoStringnativecode.toString("ascii", 1, 4), "PNG")) {
    return "png";
} if (functiontoStringnativecode[0] === 255 && helpers2.zkeMq(functiontoStringnativecode[1], 216) && helpers2.KRgoX(functiontoStringnativecode[2], 255))
    return "jpg"; if (helpers2.dkOxf(functiontoStringnativecode.toString("ascii", 0, 4), "RIFF") && helpers2.SLECb(functiontoStringnativecode.toString("ascii", 8, 12), "WEBP"))
    return "webp"; if (helpers2.kEKQX(functiontoStringnativecode.toString("ascii", 0, 3), "GIF"))
    return "gif"; return "unknown"; } async function value237(value238) { const options11 = { CEEeI: function (value239, value240, ...value241) { return value239(value240, ...value241); } }; if (!/^https?:\/\//i.test(value238)) {
    throw new Error(LX.INVALID_MEDIA_URL);
} helpers2.whdLJ(value145, "Download started: ".concat(helpers2.YDdVA(value149, value238))); let data3; try {
    data3 = await value144.get(value238, { responseType: "arraybuffer", timeout: value142, maxContentLength: value143, maxBodyLength: value143, maxRedirects: 10, headers: { 'User-Agent': text5, Accept: "video/mp4,video/*,audio/*,image/*,*/*" }, validateStatus: () => true });
}
catch (error5) {
    {
        value147("HTTP download request failed", error5);
        throw new Error(helpers2.akeLL(__fmt, LX.MEDIA_DOWNLOAD_REQUEST_FAILED, { v1: error5.message }));
    }
} const text7 = String(data3["headers"]["content-type"] || '').toLowerCase(), value242 = data3.headers["content-length"] || "unknown"; helpers2.DfoCt(value145, "Download HTTP status: ".concat(data3.status)), value145("Download content type: ".concat(helpers2.VGpQt(text7, "unknown"))), helpers2.QZCqj(value145, "Download content length: ".concat(value242)); if (helpers2.apnVO(data3.status, 200) || data3.status >= 300) {
    throw new Error(helpers2.nanZc(__fmt, LX.CDN_DOWNLOAD_FAILED_HTTP, { v1: data3.status }));
} const items6 = Buffer.from(data3.data); helpers2.tcymL(value145, 'Downloaded\x20buffer\x20size:\x20'.concat(items6.length, " bytes")); if (!items6.length)
    throw new Error(LX.DOWNLOADED_FILE_IS_EMPTY); if (helpers2.gdOQy(items6.length, value143)) {
    throw new Error(LX.MEDIA_FILE_EXCEEDS_250_MB);
} if (text7.includes("text/html") || text7.includes("application/json") || text7.includes("text/plain"))
    throw new Error(LX.CDN_RETURNED_AN_ERROR_PAGE); const left74 = helpers2.EnEms(value233, items6); helpers2.whdLJ(value145, 'Detected\x20media\x20signature:\x20'.concat(left74)), helpers2.vCbYF(value145, "First 16 bytes: ".concat(items6["subarray"](0x0, 0x10).toString("hex"))); if (left74 === "unknown")
    throw new Error(LX.DOWNLOADED_DATA_IS_NOT_A); return items6; } function value243(value244) { {
    if (/\.(m4a|mp4)(\?|#|$)/i.test(value244))
        return 'audio/mp4';
    if (/\.(ogg|opus)(\?|#|$)/i.test(value244)) {
        return "audio/ogg; codecs=opus";
    }
    return "audio/mpeg";
} } async function value245(jid, left75, value246, value247 = {}) { const helpers4 = { GXNLy: function (value248, value249, value250, value251, value252, value253) { return value248(value249, value250, value251, value252, value253); }, jORli: function (value254, value255) { return helpers2.erICS(value254, value255); }, EsiQh: function (value256, value257) { return helpers2.ElIZC(value256, value257); } }, items7 = ["video", "audio", "image"]; if (!items7.includes(left75))
    throw new Error(LX.UNSUPPORTED_MEDIA_TYPE); value145("WhatsApp send started: ".concat(left75)), value145("Media URL: ".concat(helpers2.JEMqH(value149, value246))); const result6 = await value237(value246), value258 = helpers2.Zield(value233, result6); if (left75 === "video") {
    if (!["mp4", "webm", "avi"].includes(value258)) {
        throw new Error(helpers2.akeLL(__fmt, LX.EXPECTED_VIDEO_BUT_RECEIVED, { v1: value258 }));
    }
    if (helpers2.AKqcx(value258, "mp4")) {
        throw new Error(helpers2.jcZeu(__fmt, LX.VIDEO_FORMAT_IS_NOT_MP4, { v1: value258 }));
    }
} if (helpers2.zkeMq(left75, 'audio')) {
    {
        if (!["mp3", "audio", "ogg", "wav", "mp4"].includes(value258))
            throw new Error(__fmt(LX.EXPECTED_AUDIO_BUT_RECEIVED, { v1: value258 }));
    }
} if (left75 === "image") {
    if (!["jpg", "png", "webp"].includes(value258))
        throw new Error(helpers2.cFrnA(__fmt, LX.EXPECTED_IMAGE_BUT_RECEIVED, { v1: value258 }));
} const options12 = { ...value247, [left75]: result6 }; helpers2.LKAwu(left75, "video") && (options12.mimetype = "video/mp4"); left75 === "audio" && (options12.mimetype = helpers2.grFut(value243, value246), options12.ptt = false); helpers2.XaVfe(left75, "image") && (options12.mimetype = helpers2.tRgSb(value258, "png") ? "image/png" : helpers2.QkvaK(value258, "webp") ? "image/webp" : "image/jpeg"); value145("Upload buffer size: ".concat(result6.length, " bytes")), helpers2.EcaJA(value145, "Upload media signature: ".concat(value258)), helpers2.ZoSKT(value145, "WhatsApp upload started"); try {
    {
        const result7 = await jid["sock"].sendMessage(jid.jid, options12, { quoted: jid.msg });
        return helpers2.VOhEo(value145, "WhatsApp upload completed successfully"), result7;
    }
}
catch (error6) {
    value147("WhatsApp upload failed", error6);
    throw new Error(helpers2.nanZc(__fmt, LX.WHATSAPP_UPLOAD_FAILED, { v1: error6.message }));
} } function value259(value260) { const helpers5 = { MYrJP: function (value261, value262) { return helpers2.USpzc(value261, value262); }, rMKui: function (left76, right65) { return left76 === right65; }, NRSgY: "/watch", dyrUe: function (value263, value264, value265, value266) { return value263(value264, value265, value266); }, cEUfn: function (value267, value268) { return helpers2.DFxnr(value267, value268); }, juCUr: "Hlkdr", lJEQK: "IpzaH", ncZVQ: function (value269, value270, value271) { return helpers2.nXOtU(value269, value270, value271); } }; return async (reply, value272, value273) => { try {
    await helpers5.dyrUe(value260, reply, value272, value273);
}
catch (error7) {
    error4.error("Plugin error: ".concat(error7.message)), await reply["reply"](helpers5["ncZVQ"](value136, value139["FAILED"], { 'v1': helpers5['ncZVQ'](helper4, helper5(error7["message"]), 0x78) })).catch(() => { });
} }; } async function value274(value275, url5, value276, value277 = false, value278 = '') { {
    const right66 = value138.includes(helpers2.FWPTj(String, value276)) ? String(value276) : "360", options13 = { url: url5 };
    if (value277) {
        options13.quality = right66;
    }
    const items8 = [value278, value275].filter(Boolean);
    let text8 = '';
    for (const value279 of items8) {
        {
            const value280 = /^https?:\/\//i.test(value279) ? "Shorts API" : value279;
            try {
                helpers2.tVHkQ(value145, "Trying downloader source: ".concat(value280));
                const { data: data4 } = await helpers2.EUcmT(value224, value279, options13), url6 = value215(data4, "video", value277 ? right66 : '');
                if (url6)
                    return value145(''.concat(value280, " returned a video URL")), { url: url6, title: helper11(data4, "title", "name", "videoTitle"), quality: ''.concat(right66, 'p') };
                text8 = text8 || value139.NO_LINK_SHORT, error4.warn(''.concat(value280, " returned no video link."));
            }
            catch (error8) {
                text8 = text8 || error8.message, error4.warn(''["concat"](value280, " failed (").concat(helpers2.jcZeu(helper4, error8.message, 80), ').'));
            }
        }
    }
    helpers2.FhWnj(value145, "Trying SaveTube fallback");
    try {
        const result8 = await helpers2.nanZc(value137, url5, { type: "video", quality: right66 });
        if (!result8?.url)
            throw new Error(LX.SAVETUBE_RETURNED_NO_DOWNLOAD_URL);
        return helpers2.PLrAo(value145, "SaveTube returned a download URL"), { url: result8.url, title: result8.title, quality: result8.quality };
    }
    catch (error9) {
        value147("SaveTube fallback failed", error9);
        throw new Error(text8 || error9.message);
    }
} } return { call: value224, guard: value259, inputOf: helper12, firstUrl: value229, download: value237, sendMedia: value245, youtubeVideo: value274, SHORTS_API: value141, pickMedia: value215, pick: value167, dig: value173, str: helper11, label: value166, toList: value189, safe: helper5, bold: helper6, boldLines: helper7, or: helper9, number: helper8, duration: duration, date: value163, clip: helper4, sleep: helper3, EXT: options4, QUALITIES: value138 }; })());
module.exports = { ...savetube, ...xenos };
