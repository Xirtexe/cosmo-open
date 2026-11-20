'use strict';
const platform = ((() => {
    const helpers = { ylBMR: "lfDum", SUmsS: 'cIBxa', NTPEJ: function (value, value2) { return value(value2); }, dHZCa: function (value3, value4) { return value3(value4); }, qqaTf: function (left, right) { return left === right; }, xDzwX: 'android', cYXzR: "/.dockerenv", eEtMe: "QbySv", uESij: function (value5) { return value5(); }, iRSSh: function (value6, value7, value8) { return value6(value7, value8); }, stooS: function (left2, right2) { return left2 === right2; }, czReU: "ZOtLS", vUJcK: '5|0|7|2|3|1|8|4|6', iSODo: "Koyeb", bGGAS: "Heroku", QNvOb: "Docker", NsuaR: "Codespaces", FqsTC: 'VPS\x20/\x20Local', BbDvv: function (value9) { return value9(); } }, os = require('os'), value10 = helpers.dHZCa(require, 'fs'), value11 = process.env;
    function value12() { return helpers.NTPEJ(Boolean, value11.TERMUX_VERSION || helpers["NTPEJ"](String, value11["PREFIX"] || '').includes("com.termux") || helpers["dHZCa"](String, value11['HOME'] || '').includes("com.termux") || helpers.qqaTf(os.platform(), "android")); }
    function value13() { const options = { VZffn: "/.dockerenv" }; try {
        return value10.existsSync("/.dockerenv");
    }
    catch {
        return false;
    } }
    function value14() {
        const helpers2 = { ZJter: function (value15) { return helpers.uESij(value15); }, ABQec: function (value16, value17, value18) { return helpers.iRSSh(value16, value17, value18); } };
        {
            {
                if (value11.CODESPACES || value11.CODESPACE_NAME || value11.GITHUB_CODESPACE_TOKEN)
                    return "Codespaces";
                if (value12())
                    return "Termux";
                if (value11.RENDER || value11.RENDER_SERVICE_ID || value11.RENDER_EXTERNAL_URL)
                    return "Render";
                if (value11.KOYEB_APP_NAME || value11.KOYEB_SERVICE_NAME || value11.KOYEB_SERVICE_ID || value11.KOYEB_REGION)
                    return "Koyeb";
                if (value11.DYNO || value11.HEROKU_APP_NAME)
                    return "Heroku";
                if (value11.RAILWAY_ENVIRONMENT || value11.RAILWAY_PROJECT_ID || value11.RAILWAY_SERVICE_ID)
                    return 'Railway';
                if (value11.P_SERVER_UUID || value11.PTERODACTYL || value11.SERVER_JARFILE)
                    return "Panel";
                if (value13())
                    return "Docker";
                return "VPS / Local";
            }
        }
    }
    const value19 = helpers.BbDvv(value14);
    return { detectPlatform: value14, platformName: value19 };
})()), ffmpeg = ((() => { const helpers3 = { CaTof: function (value20) { return value20(); }, qzDjx: function (value21, value22) { return value21(value22); }, yBGXI: "ffmpeg", taaFT: function (left3, right3) { return left3 !== right3; }, DMxBI: "YVWyG", oKWUr: "GyUym", GYnoX: "Termux", HKcXM: "ffmpeg-static", hemAR: function (left4, right4) { return left4 === right4; }, ChdBa: "MAwUu", ONViN: function (value23) { return value23(); } }, { platformName: left5 } = platform; function value24() { const options2 = { NfaeI: function (value25, value26) { return helpers3.qzDjx(value25, value26); }, zqqcj: "ffmpeg-static", mHpds: "ffmpeg" }; {
    if (process.env.FFMPEG_PATH)
        return process.env.FFMPEG_PATH;
    if (left5 === "Termux")
        return "ffmpeg";
    try {
        return helpers3.qzDjx(require, "ffmpeg-static") || "ffmpeg";
    }
    catch {
        return "ffmpeg";
    }
} } return helpers3.ONViN(value24); })()), msgstore = ((() => { const helpers4 = { Pebie: function (value27, value28) { return value27(value28); }, UdBVG: "@whiskeysockets/baileys", ABhFb: function (left6, right5) { return left6 === right5; }, YmxhR: "ffmpeg", dGHgm: function (value29, value30) { return value29(value30); }, tWwEp: "ffmpeg-static", sxnMf: function (left7, right6) { return left7 === right6; }, rpkvc: "AZArk", bcdMM: function (value31) { return value31(); }, oDqzx: function (left8, right7) { return left8 === right7; }, BKfvT: 'KdojT', XZCbr: function (value32) { return value32(); }, uXubJ: function (left9, right8) { return left9 !== right8; }, snMrm: "smrZV", EuaPm: function (value33, value34, value35) { return value33(value34, value35); }, LLXrn: function (left10, right9) { return left10 !== right9; }, xoTIM: 'NUKNw', bDscH: "ebeUL", llCgp: function (left11, right10) { return left11 < right10; }, sqqIf: function (left12, right11) { return left12 !== right11; }, QUHao: "WjSWK", ggHht: function (left13, right12) { return left13 > right12; }, EbInf: "chAkl", FjHUh: function (left14, right13) { return left14 + right13; }, kdBLQ: function (left15, right14) { return left15 !== right14; }, Xkgpx: "VSeMe", GXnOn: "tWxmc", fQjTv: function (value36) { return value36(); }, qzArH: 'voRSr', DgflC: "HHjRR", fidAw: "mVOMI", DeDHQ: "RBMeR", qjEib: function (value37) { return value37(); }, NYzAV: "utf8", joPpD: 'yKzsv', wUInQ: "AhwuG", ZKAwt: function (value38, value39) { return value38(value39); }, BNjbF: "path", QBgqS: "data", ZmgMl: "sent-cache.json", UAlnp: function (left16, right15) { return left16 * right15; } }, value40 = helpers4.ZKAwt(require, 'fs'), value41 = helpers4.dGHgm(require, "path"), value42 = 1500, text = value41.join(process.env.COSMO_DATA_DIR ? value41.resolve(process.env.COSMO_DATA_DIR) : value41.join(process.cwd(), "data"), "sent-cache.json"), map = new Map(), set = new Set(), helper = () => { try {
    return helpers4["Pebie"](require, "@whiskeysockets/baileys").BufferJSON;
}
catch {
    return null;
} }; function value43(key) { {
    const value44 = key && key.key && key["key"].id;
    if (!value44 || !key.message)
        return;
    map.delete(value44), map.set(value44, key.message);
    key["key"].fromMe && (set.add(value44), helpers4.bcdMM(value45));
    if (map.size > value42) {
        {
            const value46 = map['keys']()["next"]().value;
            map.delete(value46), set.delete(value46);
        }
    }
} } let left17 = null; function value45() { const options3 = { wOwOo: "ffmpeg" }; {
    if (left17)
        return;
    left17 = helpers4.EuaPm(setTimeout, () => { left17 = null, helpers4.XZCbr(value47); }, 3000), left17.unref?.();
} } function value48(id) { const options4 = { TuYCd: function (value49, value50) { return value49(value50); }, twIdg: "@whiskeysockets/baileys" }; return id && map.get(id.id) || undefined; } function value51(right16 = 600000) { const options5 = { eEZNj: function (value52, value53) { return helpers4.llCgp(value52, value53); } }; {
    const map2 = new Map(), helper2 = value54 => { const value55 = map2.get(value54); if (!value55)
        return undefined; if (helpers4.llCgp(value55.exp, Date.now()))
        return map2.delete(value54), undefined; return value55; };
    return { get: value56 => helper2(value56) || {}.value, set: (value57, value58) => { map2.set(value57, { value: value58, exp: Date.now() + right16 }); }, del: value59 => { map2.delete(value59); }, flushAll: () => { map2.clear(); } };
} } const map3 = new Map(), value60 = helpers4.UAlnp(300, 1000); function value61(value62) { const helpers5 = { HZrbj: function (value63, value64) { return helpers4.ggHht(value63, value64); }, wcxLS: "chAkl", zPNPE: function (value65) { return value65(); }, WjPBA: function (value66, value67) { return helpers4.FjHUh(value66, value67); }, brkdk: function (value68, value69) { return helpers4.kdBLQ(value68, value69); }, relUy: "VSeMe", UNbkq: "tWxmc", YFoIe: function (value70) { return helpers4.fQjTv(value70); }, OyvDN: "voRSr" }; return { async get(value71) { const options6 = { zcbOn: 'utf8' }, left18 = map3.get(value71); if (left18 && helpers5.HZrbj(left18.exp, Date.now()))
        return left18.meta; try {
        {
            const value72 = helpers5.zPNPE(value62), result = await value72.groupMetadata(value71);
            return map3.set(value71, { meta: result, exp: helpers5.WjPBA(Date.now(), value60) }), result;
        }
    }
    catch {
        return undefined;
    } }, drop(value73) { const options7 = { zbAmq: function (value74) { return helpers5.YFoIe(value74); } }; map3.delete(value73); } }; } function value47() { try {
    {
        const value75 = helpers4.qjEib(helper), items = [...map["entries"]()]['filter'](([item]) => set["has"](item)).slice(-300);
        if (!items.length)
            return;
        value40.mkdirSync(value41.dirname(text), { recursive: true }), value40.writeFileSync(text, JSON.stringify(items, value75 ? value75.replacer : undefined));
    }
}
catch { } } function value76() { try {
    const value77 = helper(), value78 = JSON.parse(value40.readFileSync(text, "utf8"), value77 ? value77.reviver : undefined);
    for (const [item2, item3] of value78) {
        map.set(item2, item3), set.add(item2);
    }
}
catch { } } return helpers4.XZCbr(value76), { remember: value43, recall: value48, createRetryCache: value51, createGroupCache: value61, save: value47 }; })()), server = ((() => { const helpers6 = { yNdVE: "application/json", JRivx: "online", GMsaC: "0.0.0.0", jznZS: 'error', RlgEv: function (value79, value80) { return value79(value80); }, tpLkM: 'http', uoPdp: function (value81, value82) { return value81(value82); }, jAgFH: "../../config", uSpLm: function (value83, value84) { return value83(value84); }, ZLyIA: "../utils/utils", PQxhh: '../commands/registry' }, value85 = helpers6.RlgEv(require, "http"), value86 = helpers6.uoPdp(require, "../../config"), error = helpers6["uSpLm"](require, "../utils/utils").logger, { commands: size } = require("../commands/registry"); function value87() { const right17 = value85.createServer((value88, value89) => { value89.writeHead(200, { 'Content-Type': "application/json" }), value89.end(JSON.stringify({ status: "online", bot: value86.BOT_NAME, uptime: Math.floor(process.uptime()), commands: size.size })); }); return right17.listen(value86.PORT, "0.0.0.0", () => error.info("HTTP server listening on port ".concat(value86.PORT))), right17.on("error", message => error.error("HTTP server error:", message.message)), right17; } return { startServer: value87 }; })());
module.exports = { ...platform, ffmpeg: ffmpeg, ...msgstore, ...server };
