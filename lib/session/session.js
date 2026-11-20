'use strict';
const session = ((() => { const helpers = { urRDQ: function (value, value2) { return value(value2); }, MAYPz: "Local auth folder is corrupt. Re-downloading session", vRtZM: function (left, right) { return left <= right; }, prfjA: function (left2, right2) { return left2 !== right2; }, Pjjjd: "yUnpN", NpRFZ: function (left3, right3) { return left3 >= right3; }, gKEsV: function (left4, right4) { return left4 === right4; }, HzjLv: "JCCmR", qsXWn: "eaSnm", lKdOD: "IzJSF", WYdwZ: function (left5, right5) { return left5 < right5; }, YtPOo: function (value3, value4) { return value3(value4); }, jwaGW: 'QNzCz', qZJWA: "sfCFL", vnXPG: function (left6, right6) { return left6 !== right6; }, BjDbF: "AwAvA", ahxas: "object", zltva: function (left7, right7) { return left7 !== right7; }, fgerc: "SpxcN", YRjjU: "RbiXY", AJMbv: "creds.json", CqHKi: "utf8", ufuEb: function (left8, right8) { return left8 === right8; }, iFiXu: "pXjXK", HExqn: function (left9, right9) { return left9 === right9; }, jJTZi: function (value5) { return value5(); }, dIlFs: function (left10, right10) { return left10 !== right10; }, akMYS: "IpQsD", sztih: function (left11, right11) { return left11 !== right11; }, HjUwC: "VDDpW", SJtzL: "Session data is missing creds.json", fXdbp: function (value6, value7) { return value6(value7); }, UOKxg: 'true', Fsqxq: "pNKly", wmTOc: 'bcEMS', ncVah: function (left12, right12) { return left12 === right12; }, OVVOv: function (value8, value9) { return value8(value9); }, RIpaX: function (value10, value11) { return value10(value11); }, jxoLU: "Empty response from session server", yMnMX: function (left13, right13) { return left13 === right13; }, bpkKB: "string", lfTRL: "sXFkU", VNKFx: "Woqdm", AILVm: 'base64', nwhBg: "Unrecognised session data", CxySn: "files", bQRsP: "session", YnHBK: "data", FlosQ: 'ljpXd', fPYhc: "boolean", GfIFR: function (value12, value13) { return value12(value13); }, OsVTN: "Session data is missing creds", JZjYr: function (value14, value15) { return value14(value15); }, zHMtl: "Using existing local auth folder", PHaEW: "tCxnE", tMVkY: function (value16, value17) { return value16(value17); }, aiFbn: 'Session\x20server\x20did\x20not\x20respond', pzfaO: function (left14, right14) { return left14 !== right14; }, knJpb: "Wzyhi", MJCtU: 'VuBIQ', gUuRB: "gQGQd", RYSIg: function (left15, right15) { return left15 === right15; }, rmmDG: "eJjWx", VoRtE: "TjupP", UcvwZ: "lTJEK", zficu: function (value18, value19) { return value18(value19); }, ejUXC: function (value20, value21) { return value20(value21); }, PaReH: "jgvlN", EiczO: function (left16, right16) { return left16 !== right16; }, SkXtW: "lgbfq", lfjge: function (value22, value23, value24) { return value22(value23, value24); }, bWRaW: "Cosmo-Bot", WvkMB: function (left17, right17) { return left17 <= right17; }, ynIRr: function (left18, right18) { return left18 < right18; }, mKzAd: function (value25, value26, value27) { return value25(value26, value27); }, oWPOo: function (value28, value29) { return value28(value29); }, MRNkS: "SESSION_ID must be set", kZNZX: function (value30, value31, value32) { return value30(value31, value32); }, NrxMH: "path", PXCJI: function (value33, value34) { return value33(value34); }, seVyD: '../utils/utils' }, fs = require('fs'), value35 = helpers.oWPOo(require, "path"), right19 = value35.resolve(__dirname, '..', '..', "auth"), text = "https://cosmo-xd.vercel.app/", value36 = 60000, value37 = 4, value38 = helpers["PXCJI"](require, "../utils/utils").logger, helper = value39 => new Promise(value40 => setTimeout(value40, value39)); async function value41(value42, value43 = {}) { const options = { oHQqh: "Local auth folder is corrupt. Re-downloading session", giCTB: function (value44) { return value44(); } }; let message; for (let value45 = 1; helpers.vRtZM(value45, value37); value45++) {
    {
        try {
            const result = await fetch(value42, { ...value43, signal: AbortSignal.timeout(value36) });
            if (helpers.NpRFZ(result.status, 500) || helpers.gKEsV(result.status, 408) || helpers.gKEsV(result.status, 429)) {
                message = new Error('HTTP\x20'.concat(result.status)), message.status = result.status;
            }
            else {
                return result;
            }
        }
        catch (error) {
            message = error;
        }
        if (helpers.WYdwZ(value45, value37)) {
            const left19 = value45 * 4000;
            value38.warn("Session server not ready ("['concat'](message["message"], "). Retry ")["concat"](value45, '/')['concat'](value37 - 0x1, " in ").concat(left19 / 1000, 's')), await helpers.urRDQ(helper, left19);
        }
    }
} throw message; } function value46(value47) { const options2 = { JWTjO: function (value48, value49) { return helpers.YtPOo(value48, value49); } }; fs.rmSync(value47, { recursive: true, force: true }); } function value50() { value46(right19); } function value51() { const options3 = { EapPm: "utf8", YiceH: "object" }; {
    const text2 = value35.join(right19, "creds.json");
    if (!fs.existsSync(text2))
        return false;
    try {
        const value52 = JSON.parse(fs.readFileSync(text2, "utf8"));
        return !!value52 && helpers.gKEsV(typeof value52, "object");
    }
    catch {
        return value38.warn("Local auth folder is corrupt. Re-downloading session"), value50(), false;
    }
} } const value53 = /^(session|sender-key|sender-key-memory)-/; function value54(value55) { const helpers2 = { vkzXn: function (value56, value57) { return helpers.dIlFs(value56, value57); }, ZgAZO: "boolean", SGVYF: function (value58, value59) { return value58(value59); }, PTSNB: function (value60, value61) { return value60(value61); } }; {
    if (!value55 || typeof value55 !== "object" || !value55["creds.json"]) {
        throw new Error("Session data is missing creds.json");
    }
    const items = ''['concat'](right19, ".tmp-").concat(process.pid);
    helpers.fXdbp(value46, items), fs.mkdirSync(items, { recursive: true });
    try {
        const items2 = Object["keys"](value55).sort((left20, left21) => (left20 === "creds.json") - (left21 === 'creds.json'));
        let value62 = 0, value63 = 0;
        const value64 = process.env.KEEP_SESSION_KEYS === "true";
        for (const value65 of items2) {
            {
                if (helpers.prfjA(value35.basename(value65), value65) || value65.startsWith('.'))
                    continue;
                if (!value64 && value53.test(value65)) {
                    {
                        value63++;
                        continue;
                    }
                }
                const value66 = value55[value65], value67 = helpers.ncVah(typeof value66, "string") ? value66 : JSON.stringify(value66);
                fs.writeFileSync(value35.join(items, value65), value67), value62++;
            }
        }
        JSON.parse(fs.readFileSync(value35.join(items, "creds.json"), "utf8")), helpers.OVVOv(value46, right19), fs.renameSync(items, right19), value38.info("Session loaded ("["concat"](value62, " files").concat(value63 ? ',\x20'.concat(value63, '\x20stale\x20chat\x20keys\x20skipped') : '', ')'));
    }
    catch (error2) {
        helpers.RIpaX(value46, items);
        throw error2;
    }
} } function value68(value69) { if (!value69)
    throw new Error("Empty response from session server"); if (helpers.yMnMX(typeof value69, "string")) {
    {
        const text3 = value69.trim();
        try {
            return helpers.fXdbp(value68, JSON.parse(text3));
        }
        catch { }
        try {
            return value68(JSON.parse(Buffer['from'](text3, "base64").toString("utf8")));
        }
        catch { }
        throw new Error("Unrecognised session data");
    }
} if (typeof value69 !== "object")
    throw new Error("Unrecognised session data"); for (const value70 of ["files", "session", "data", "result"]) {
    {
        if (value69[value70] && helpers.zltva(typeof value69[value70], "boolean"))
            try {
                return helpers.GfIFR(value68, value69[value70]);
            }
            catch { }
    }
} if (value69['creds.json'])
    return value69; if (value69.creds)
    return { 'creds.json': value69.creds }; if (value69.noiseKey || value69.signedIdentityKey)
    return { 'creds.json': value69 }; throw new Error("Session data is missing creds"); } async function value71(value72, value73) { const options4 = { jNTvc: "Using existing local auth folder" }; {
    const text4 = value73.replace(/\/+$/, ''), value74 = helpers.tMVkY(encodeURIComponent, value72), items3 = [''["concat"](text4, "/api/session/").concat(value74), ''["concat"](text4, '/session/').concat(value74), ''["concat"](text4, "/api/get/").concat(value74), ''["concat"](text4, '/get/').concat(value74), ''["concat"](text4, "/api/session?id=").concat(value74)];
    let error3 = new Error("Session server did not respond");
    for (const value75 of items3) {
        try {
            {
                const result2 = await value41(value75);
                if (!result2.ok) {
                    {
                        let text5 = '';
                        try {
                            text5 = (await result2["json"]())["error"]?.reason || '';
                        }
                        catch { }
                        error3 = new Error("Generator responded "["concat"](result2['status']).concat(text5 ? ':\x20'.concat(text5) : ''));
                        continue;
                    }
                }
                const result3 = await result2.text();
                helpers.zficu(value54, helpers.ejUXC(value68, result3));
                return;
            }
        }
        catch (error4) {
            error3 = error4;
        }
    }
    throw error3;
} } async function value76(value77, value78) { const options5 = { MKzhi: function (value79, value80) { return helpers.EiczO(value79, value80); } }; {
    const result4 = await helpers.lfjge(value41, value77, { headers: { Authorization: "Bearer ".concat(value78), Accept: "application/vnd.github+json", 'User-Agent': "Cosmo-Bot" } });
    if (!result4.ok)
        throw new Error("GitHub responded ".concat(result4.status));
    return result4;
} } async function value81(value82, value83) { const items4 = ''.concat(value82, ".json"); for (let value84 = 1; helpers.WvkMB(value84, 5); value84++) {
    const result5 = await (await value76("https://api.github.com/gists?per_page=100&page="["concat"](value84), value83)).json(), id = result5.find(item => item.files && item.files[items4]);
    if (id)
        return id.id;
    if (helpers.ynIRr(result5.length, 100))
        break;
} throw new Error('Session\x20'.concat(value82, " not found in your Gists")); } async function value85(value86, value87) { const value88 = process.env.GIST_ID || await helpers.lfjge(value81, value86, value87), result6 = await (await helpers['mKzAd'](value76, 'https://api.github.com/gists/'["concat"](value88), value87)).json(), value89 = result6.files && result6.files[''.concat(value86, ".json")]; if (!value89)
    throw new Error('Session\x20'.concat(value86, '\x20not\x20found\x20in\x20Gist\x20(re-save\x20it\x20from\x20the\x20generator)')); const value90 = value89.truncated ? await (await helpers["mKzAd"](value76, value89['raw_url'], value87)).text() : value89.content; helpers.oWPOo(value54, JSON.parse(value90)); } async function value91() { const value92 = process.env.SESSION_ID || ''.trim(), value93 = process.env.GITHUB_TOKEN; if (value51())
    return value38.info("Using existing local auth folder"), right19; if (!value92)
    throw new Error("SESSION_ID must be set"); const value94 = process.env.SESSION_URL || text; if (value92.includes('~') || value92.includes('.'))
    await helpers.kZNZX(value71, value92, value94);
else {
    if (value93)
        await helpers.mKzAd(value85, value92, value93);
    else
        throw new Error("Use the full COSMO Session ID (COSMO~XXXXXXXX), or set GITHUB_TOKEN for Gist mode");
} return right19; } return { loadSession: value91, clearAuth: value50, AUTH_DIR: right19 }; })()), client = ((() => { const helpers3 = { NoBgs: function (left22, right20) { return left22 === right20; }, xaeXp: 'close', GVEjK: function (value95, value96) { return value95(value96); }, QMomu: function (value97) { return value97(); }, wMvrz: function (value98, value99, value100) { return value98(value99, value100); }, fAbev: "Chrome", QENtQ: "messages.upsert", ErZPl: 'group-participants.update', XRSIS: function (value101, value102, value103) { return value101(value102, value103); }, yqOEz: function (left23, right21) { return left23 * right21; }, UvvaA: "creds.update", xbzbj: "pino", mpehk: function (value104, value105) { return value104(value105); }, OdQeM: "@whiskeysockets/baileys", ltqMR: "../functions/poll", OFRMN: "./system", chhkg: "silent" }, value106 = helpers3.GVEjK(require, "pino"), value107 = helpers3.mpehk(require, "@whiskeysockets/baileys"), { loadSession: value108 } = session, value109 = helpers3.GVEjK(require, "../functions/poll"), value110 = require("./system"), value111 = value107.default, { useMultiFileAuthState: value112, fetchLatestBaileysVersion: value113, Browsers: value114, makeCacheableSignalKeyStore: value115 } = value107, value116 = helpers3.GVEjK(value106, { level: "silent" }); async function value117() { const helpers4 = { fTNJK: function (value118, value119) { return helpers3.NoBgs(value118, value119); }, DgnID: "close", RDhGC: function (value120, value121) { return helpers3.GVEjK(value120, value121); } }, result7 = await helpers3.QMomu(value108), { state: value122, saveCreds: value123 } = await helpers3.GVEjK(value112, result7); let value124; try {
    ({ version: value124 } = await helpers3.QMomu(value113));
}
catch { } const value125 = value110.createGroupCache(() => right22), right22 = helpers3.GVEjK(value111, { ...value124 ? { version: value124 } : {}, logger: value116, auth: { creds: value122.creds, keys: helpers3.wMvrz(value115, value122.keys, value116) }, browser: value114.ubuntu("Chrome"), printQRInTerminal: false, markOnlineOnConnect: false, syncFullHistory: false, getMessage: async (value126) => value109.getPollMessage(value126) || value110.recall(value126), msgRetryCounterCache: value110.createRetryCache(), cachedGroupMetadata: value127 => value125.get(value127) }); right22['ev'].on("messages.upsert", ({ messages: left24 }) => { for (const value128 of left24 || [])
    value110.remember(value128); }), right22['ev'].on('groups.update', left25 => left25 || [].forEach(item2 => item2.id && value125.drop(item2.id))), right22['ev'].on("group-participants.update", id2 => id2 && id2.id && value125.drop(id2.id)); const value129 = helpers3.XRSIS(setInterval, value110.save, helpers3.yqOEz(60, 1000)); return value129.unref?.(), right22['ev'].on("connection.update", ({ connection: value130 }) => { helpers4.fTNJK(value130, "close") && (helpers4.RDhGC(clearInterval, value129), value110.save()); }), right22['ev'].on("creds.update", value123), right22; } return { createClient: value117 }; })());
module.exports = { ...session, ...client };
