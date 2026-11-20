'use strict';
const logger = ((() => { const helpers = { oiLls: function (left, right) { return left !== right; }, AhjMu: "DKjMq", LhCQH: function (left2, right2) { return left2 === right2; }, ENhGr: function (value, value2) { return value(value2); }, UVUlD: "[redacted]", SFfoi: "$1[redacted]", xszYt: "SESSION_ID", EuTKm: "GITHUB_TOKEN", HBbgq: "GH_PAT", kjxUG: "RENDER_API_KEY", rxIeb: 'RAILWAY_API_TOKEN', wEwrC: "KOYEB_API_TOKEN", JApkj: 'HEROKU_API_KEY' }, items = ["SESSION_ID", "GITHUB_TOKEN", "GH_PAT", "RENDER_API_KEY", "RAILWAY_API_TOKEN", "KOYEB_API_TOKEN", "HEROKU_API_KEY"]; function value3(message) { const options = { jaxzL: function (value4, value5) { return helpers.oiLls(value4, value5); }, nndQI: '(((.+)+)+)+$' }; {
    let left3 = helpers.LhCQH(typeof message, "string") ? message : message && message.message ? message.message : helpers.ENhGr(String, message);
    for (const value6 of items) {
        const left4 = process.env[value6];
        if (left4 && left4.length >= 6)
            left3 = left3['split'](left4).join("[redacted]");
    }
    return left3["replace"](/((?:api[_-]?key|apikey|token|secret|password|passwd|session)=)[^&\s"']+/gi, "$1[redacted]").replace(/(Bearer\s+)[A-Za-z0-9._~+/=-]+/gi, "$1[redacted]");
} } const text = "[Cosmo-Bot]"; return { redact: value3, info: (...value7) => console.log(text, ...value7.map(item => typeof item === "string" ? value3(item) : item)), warn: (...value8) => console.warn(text, ...value8.map(item2 => typeof item2 === 'string' ? value3(item2) : item2)), error: (...value9) => console.error(text, ...value9.map(item3 => typeof item3 === "string" || item3 instanceof Error ? value3(item3) : item3)) }; })()), font = ((() => { const helpers2 = { OSamt: function (left5, right3) { return left5 - right3; }, eMQyT: function (left6, right4) { return left6 === right4; }, bJXfJ: function (left7, right5) { return left7 >= right5; }, eLWrH: function (left8, right6) { return left8 < right6; }, ImGlk: function (left9, right7) { return left9 <= right7; }, ioAsX: function (left10, right8) { return left10 + right8; }, Vtqra: "ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ" }, text2 = "ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ", helper = value10 => Array["from"](String(value10))["map"](item4 => { const value11 = helpers2["OSamt"](item4['toLowerCase']()["charCodeAt"](0x0), 0x61); return helpers2["eMQyT"](item4['length'], 0x1) && helpers2["bJXfJ"](value11, 0x0) && helpers2["eLWrH"](value11, 0x1a) ? Array['from'](text2)[value11] : item4; }).join(''), helper2 = value12 => Array["from"](String(value12)["toUpperCase"]())["map"](item5 => { const value13 = item5["charCodeAt"](0x0); return helpers2['bJXfJ'](value13, 0x41) && helpers2["ImGlk"](value13, 0x5a) ? String["fromCodePoint"](helpers2['ioAsX'](0x1d4d0, value13) - 0x41) : item5; }).join(''); return { caps: helper, title: helper2 }; })()), format = ((() => { const helpers3 = { IihbE: function (value14, value15) { return value14(value15); }, nLUKy: function (left11, right9) { return left11 / right9; }, tNULL: function (left12, right10) { return left12 % right10; }, xnqUz: function (left13, right11) { return left13 / right11; }, oonVT: function (left14, right12) { return left14 >= right12; }, KalwX: function (left15, right13) { return left15 <= right13; }, oQCRZ: function (left16, right14) { return left16 - right14; }, PlzlF: function (left17, right15) { return left17 + right15; }, TgpSa: function (left18, right16) { return left18 !== right16; }, Eztep: "pcVYK", BKapy: "EfawO", GXEue: function (left19, right17) { return left19 <= right17; }, pasJk: function (left20, right18) { return left20 + right18; }, iqXEX: function (value16, value17) { return value16(value17); }, hhsyR: function (left21, right19) { return left21 < right19; }, TKzAg: 'unknown', dMVxb: function (left22, right20) { return left22 * right20; }, FVKcK: function (left23, right21) { return left23 / right21; } }; function value18(value19) { const value20 = Math.max(0, Math.floor(helpers3.IihbE(Number, value19) || 0)), value21 = Math.floor(helpers3.nLUKy(value20, 86400)), value22 = Math.floor(helpers3.nLUKy(helpers3.tNULL(value20, 86400), 3600)), value23 = Math.floor(helpers3.xnqUz(helpers3.tNULL(value20, 3600), 60)), value24 = helpers3.tNULL(value20, 60); return ''["concat"](value21, 'day,\x20')['concat'](value22, "Hours, ")["concat"](value23, "minutes, ").concat(value24, 'seconds'); } function value25(value26) { const helpers4 = { Vromw: function (value27, value28) { return helpers3.oonVT(value27, value28); }, hhFNe: function (value29, value30) { return helpers3.KalwX(value29, value30); }, EYNry: function (value31, value32) { return helpers3.oQCRZ(value31, value32); }, OqNyx: function (value33, value34) { return helpers3.PlzlF(value33, value34); } }; {
    const value35 = 120276, value36 = 120302, value37 = 120812;
    let text3 = '';
    for (const right22 of helpers3.IihbE(String, value26)) {
        const left24 = right22.codePointAt(0);
        if (left24 >= 65 && helpers3.GXEue(left24, 90))
            text3 += String.fromCodePoint(helpers3.oQCRZ(helpers3.pasJk(value35, left24), 65));
        else {
            if (left24 >= 97 && helpers3.KalwX(left24, 122))
                text3 += String.fromCodePoint(helpers3.oQCRZ(helpers3.pasJk(value36, left24), 97));
            else {
                if (left24 >= 48 && helpers3.GXEue(left24, 57))
                    text3 += String.fromCodePoint(value37 + left24 - 48);
                else
                    text3 += right22;
            }
        }
    }
    return text3;
} } function value38(value39) { const value40 = helpers3.iqXEX(Number, value39); if (!value40 || helpers3.hhsyR(value40, 0))
    return "unknown"; if (helpers3.hhsyR(value40, 1024))
    return ''.concat(value40, '\x20B'); if (helpers3.hhsyR(value40, helpers3.dMVxb(1024, 1024)))
    return ''.concat(helpers3["xnqUz"](value40, 0x400).toFixed(1), " KB"); return ''.concat(helpers3["nLUKy"](helpers3['FVKcK'](value40, 0x400), 0x400).toFixed(2), '\x20MB'); } return { formatTime: value18, toBoldSans: value25, formatBytes: value38 }; })()), time = ((() => { const helpers5 = { VPLDz: 'en-IN', sPfhL: "2-digit", lIpXd: function (value41, value42) { return value41(value42); }, SrTkO: "short", DvMha: 'numeric', FDicq: function (left25, right23) { return left25 >= right23; }, PERis: "[redacted]", rBppI: function (left26, right24) { return left26 !== right24; }, JSWht: 'jqauV', sbGtW: "hGvAo", CHrDl: function (value43, value44) { return value43(value44); }, SlQYp: function (value45, value46) { return value45(value46); }, PLOBT: 'en-CA' }, text4 = "Asia/Kolkata", helper3 = left27 => left27 instanceof Date ? left27 : new Date(left27 ?? Date.now()); function value47(value48) { return helper3(value48).toLocaleTimeString("en-IN", { timeZone: text4, hour: "2-digit", minute: "2-digit", hour12: true }); } function value49(value50) { return helpers5["lIpXd"](helper3, value50).toLocaleDateString('en-IN', { timeZone: text4, day: "2-digit", month: "short", year: "numeric" }); } function value51(value52) { return helpers5["lIpXd"](helper3, value52).toLocaleString("en-IN", { timeZone: text4, day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true }); } function value53(value54) { return helpers5["CHrDl"](helper3, value54).toLocaleString("en-IN", { timeZone: text4, day: "2-digit", month: 'short', hour: '2-digit', minute: "2-digit", hour12: true }); } function value55(value56) { return helpers5["SlQYp"](helper3, value56).toLocaleDateString("en-CA", { timeZone: text4 }); } return { TZ: text4, istTime: value47, istDate: value49, istDateTime: value51, istShort: value53, istISODate: value55 }; })()), unwrap = ((() => { const helpers6 = { zrrUu: "2-digit", MIJWg: function (value57, value58) { return value57(value58); }, EkAkI: function (left28, right25) { return left28 >= right25; }, PyUWl: function (left29, right26) { return left29 - right26; }, YwYaJ: function (left30, right27) { return left30 + right27; }, NbkTt: function (left31, right28) { return left31 <= right28; }, QPXFA: function (left32, right29) { return left32 + right29; }, rJsGV: function (left33, right30) { return left33 >= right30; }, nEfQg: function (left34, right31) { return left34 <= right31; }, xeXNQ: function (left35, right32) { return left35 + right32; }, YtJTH: function (left36, right33) { return left36 === right33; }, AGsns: "iusLH", lBQIt: function (left37, right34) { return left37 !== right34; }, QIBAl: "mMfqj", LSAbw: "NcXJn", JPBPc: 'ephemeralMessage', XPBSO: "viewOnceMessageV2", BgZQs: "viewOnceMessageV2Extension" }, items2 = ["ephemeralMessage", 'documentWithCaptionMessage', 'viewOnceMessage', "viewOnceMessageV2", "viewOnceMessageV2Extension"]; function value59(left38, value60 = items2) { let left39 = left38 || {}; for (let value61 = 0; value61 < 4; value61++) {
    {
        let left40 = null;
        for (const value62 of value60) {
            {
                if (left39[value62]?.message) {
                    left40 = left39[value62].message;
                    break;
                }
            }
        }
        if (!left40)
            break;
        left39 = left40;
    }
} return left39; } return { unwrapMessage: value59, WRAPPERS: items2 }; })());
module.exports = { logger: logger, ...font, ...format, ...time, ...unwrap };
