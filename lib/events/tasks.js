'use strict';
const __L = () => require('../lang/lang'), LX = new Proxy({}, { get: (value, value2) => typeof value2 === "string" ? __L().getString("x_tasks")[value2] : undefined }), __fmt = (...value3) => __L().fmt(...value3), autobio = ((() => { const helpers = { fGyGn: function (value4, value5) { return value4(value5); }, PJJlW: function (left, right) { return left !== right; }, AcpkM: "wCuAJ", mFBbs: function (left2, right2) { return left2 !== right2; }, cHAAS: 'esaRO', YsLMZ: function (value6) { return value6(); }, IFxlM: "Update check failed:", HebLK: "BWgWZ", XZvZo: function (value7) { return value7(); }, BQAEL: function (value8, value9) { return value8(value9); }, jRfrS: '../../config', qYqCs: "../database/database", LfwcT: function (value10, value11) { return value10(value11); }, JSKpM: "../utils/utils", ytdYq: function (value12, value13) { return value12(value13); } }, value14 = helpers.fGyGn(require, "../../config"), { dbController: value15 } = helpers.fGyGn(require, "../database/database"), value16 = helpers["LfwcT"](require, "../utils/utils").logger, { istTime: value17 } = helpers.ytdYq(require, "../utils/utils"); let left3 = null; function value18() { if (left3)
    helpers.fGyGn(clearInterval, left3); left3 = null; } function value19(value20) { const options = { ShusL: function (value21, value22) { return helpers.fGyGn(value21, value22); }, qPazu: "Update check failed:" }; {
    helpers.XZvZo(value18);
    const value23 = value15.read("autobio", {});
    if (!value23.enabled)
        return;
    const value24 = Math.max(30000, helpers.BQAEL(Number, value23.interval) || 60000);
    left3 = setInterval(async () => { try {
        {
            const value25 = helpers.YsLMZ(value17);
            await value20.updateProfileStatus("🕒 "["concat"](value25, '\x20|\x20').concat(value14.BOT_NAME));
        }
    }
    catch (error) {
        value16.warn("AutoBio update failed:", error.message);
    } }, value24), left3.unref?.();
} } return { startAutoBio: value19, stopAutoBio: value18 }; })()), updatecheck = ((() => { const helpers2 = { YcIkC: "AutoBio update failed:", zeCoC: 'CvaFP', VyKUO: function (value26, value27) { return value26(value27); }, UjQzQ: function (left4, right3) { return left4 !== right3; }, VAreQ: "update", RcdIX: function (left5, right4) { return left5 === right4; }, fSjJR: "quNNO", fneeA: '.git', XPJfh: "HEAD", yHrmw: "utf8", EgHuY: "ref:", PusFv: "bIQcU", mldpx: 'packed-refs', bHfgL: "bKqdu", wrzhc: function (value28, value29) { return value28(value29); }, CxOOL: 'application/vnd.github+json', MwMeb: "Cosmo-Bot", RBBRn: function (value30, value31, value32) { return value30(value31, value32); }, sYwne: function (value33, value34) { return value33(value34); }, usyFq: function (value35) { return value35(); }, CnPdH: function (left6, right5) { return left6 === right5; }, lzmQv: "wwfJx", FxsIb: 'LNXkK', wsiVa: 'wByCQ', GaBRC: 'MQYiZ', VliHv: "WmYUZ", nqbPl: function (left7, right6) { return left7 + right6; }, udohV: function (left8, right7) { return left8 + right7; }, HMuTO: "UPDATE AVAILABLE", fzQll: function (left9, right8) { return left9 > right8; }, tYhay: function (left10, right9) { return left10 + right9; }, rcIZz: "TlaGJ", ScTdC: "cQTNv", WqRPY: function (value36, value37) { return value36(value37); }, PIycE: "Update check failed:", XGsyn: function (value38, value39) { return value38(value39); }, HSzRC: "false", vtsoc: function (value40, value41) { return value40(value41); }, gVCao: function (left11, right10) { return left11 * right10; }, zeFSN: function (left12, right11) { return left12 * right11; }, dOUXc: function (left13, right12) { return left13 * right12; }, hSZeV: function (value42, value43) { return value42(value43); }, wXJQC: 'path', OkhHf: function (value44, value45) { return value44(value45); }, TbaSd: "@whiskeysockets/baileys", YEbfP: function (value46, value47) { return value46(value47); }, WJcaI: "../../config", lyHwx: '../database/database', HEsNS: "../utils/utils" }, value48 = helpers2.hSZeV(require, 'fs'), value49 = helpers2.sYwne(require, "path"), { jidNormalizedUser: value50 } = helpers2.OkhHf(require, "@whiskeysockets/baileys"), value51 = helpers2.YEbfP(require, "../../config"), { dbController: value52 } = require("../database/database"), value53 = helpers2["VyKUO"](require, "../utils/utils").logger, { toBoldSans: value54 } = helpers2.YEbfP(require, "../utils/utils"), { istDateTime: value55 } = require("../utils/utils"); let left14 = null, left15 = null; function value56() { const options2 = { qDewl: "AutoBio update failed:" }; {
    if (process.env.UPDATE_REPO)
        return process.env.UPDATE_REPO.trim();
    const value57 = helpers2["VyKUO"](String, value51["BOT_URL"] || '').match(/github\.com\/([^/\s]+\/[^/\s#?]+)/i);
    return value57 ? value57[0x1].replace(/\.git$/, '') : null;
} } function value58() { const value59 = process.env, value60 = value59.RENDER_GIT_COMMIT || value59.HEROKU_SLUG_COMMIT || value59.KOYEB_GIT_SHA || value59.SOURCE_VERSION || value59.GIT_COMMIT || value59.COMMIT_SHA; if (value60)
    return String(value60).trim(); try {
    {
        const text = value49.join(process.cwd(), ".git"), text2 = value48['readFileSync'](value49["join"](text, "HEAD"), "utf8").trim();
        if (!text2.startsWith("ref:"))
            return text2;
        const text3 = text2['slice'](0x4).trim();
        try {
            return value48["readFileSync"](value49["join"](text, text3), "utf8").trim();
        }
        catch {
            const value61 = value48.readFileSync(value49.join(text, "packed-refs"), "utf8"), value62 = value61["split"]('\x0a').find(item => item.endsWith('\x20'.concat(text3)));
            return value62 ? value62.split('\x20')[0] : null;
        }
    }
}
catch {
    return null;
} } async function value63(value64) { const value65 = process.env.UPDATE_BRANCH ? "&sha=".concat(helpers2.wrzhc(encodeURIComponent, process.env.UPDATE_BRANCH)) : '', options3 = { Accept: "application/vnd.github+json", 'User-Agent': "Cosmo-Bot" }; if (process.env.GITHUB_TOKEN)
    options3.Authorization = "Bearer ".concat(process.env.GITHUB_TOKEN); const result = await helpers2.RBBRn(fetch, "https://api.github.com/repos/"["concat"](value64, "/commits?per_page=10").concat(value65), { headers: options3, signal: AbortSignal.timeout(20000) }); if (!result.ok)
    throw new Error(helpers2.RBBRn(__fmt, LX.GITHUB_RESPONDED, { v1: result.status })); const result2 = await result.json(); return result2.map(item2 => ({ sha: item2.sha, message: String(item2["commit"] && item2["commit"]["message"] || '')["split"]('\x0a')[0x0].slice(0, 120), author: item2.commit && item2['commit'].author && item2["commit"]["author"].name || item2.author && item2['author'].login || "unknown", date: item2.commit && item2["commit"].author && item2["commit"]['author'].date, url: item2.html_url })); } async function value66() { const value67 = helpers2.usyFq(value56); if (!value67)
    throw new Error(LX.NO_GITHUB_REPO_CONFIGURED_SET); const result3 = await helpers2.sYwne(value63, value67); if (!result3.length)
    throw new Error(LX.NO_COMMITS_FOUND); const value68 = result3[0], left16 = helpers2.usyFq(value58), left17 = left16 ? result3.findIndex(value69 => value69.sha === left16) : -1; let left18, left19; if (left16 && helpers2.CnPdH(left17, 0))
    (left18 = [], left19 = true);
else {
    if (left16 && left17 > 0) {
        left18 = result3.slice(0, left17), left19 = false;
    }
    else
        left16 ? (left18 = result3.slice(0, 5), left19 = false) : (left18 = null, left19 = null);
} return { repo: value67, latest: value68, current: left16, fresh: left18, upToDate: left19 }; } function value70({ repo: value71, latest: url, fresh: left20 }) { const items = (left20 && left20["length"] ? left20 : [url]).slice(0, 5), items2 = items.map(item3 => '•\x20'['concat'](item3['message'] || item3['sha']["slice"](0x0, 0x7), '\x20—\x20')["concat"](item3["author"]).concat(item3.date ? ',\x20'.concat(value55(item3.date)) : '')); return helpers2.nqbPl(helpers2.udohV(helpers2.nqbPl(helpers2.udohV(helpers2.nqbPl(''.concat(value54("UPDATE AVAILABLE"), '\x0a'), "────────────────\n"), '*'["concat"](value71, "* has ").concat(helpers2.fzQll(items.length, 1) ? __fmt(LX.NEW_COMMITS, { v1: items.length }) : LX.A_NEW_COMMIT, ":\n\n")), ''.concat(items2.join('\x0a'), '\x0a\x0a')), ''.concat(url.url, '\x0a')), LX.REDEPLOY_THE_BOT_TO_GET); } async function value72(value73) { const options4 = { PnbvB: "update" }; try {
    {
        const result4 = await value66(), value74 = value52.read("update", {}), right13 = result4["latest"].sha;
        if (result4.upToDate) {
            {
                if (helpers2.UjQzQ(value74.sha, right13))
                    value52.write("update", { sha: right13 });
                return;
            }
        }
        if (value74.sha === right13)
            return;
        if (result4.upToDate === null && !value74.sha) {
            value52.write("update", { sha: right13 });
            return;
        }
        const value75 = value73.user && value73["user"].id ? value73['user']['id']["split"]('@')[0x0].split(':')[0] : null;
        if (!value75)
            return;
        await value73.sendMessage(helpers2.WqRPY(value50, ''.concat(value75, "@s.whatsapp.net")), { text: helpers2.WqRPY(value70, result4) }), value52.write("update", { sha: right13 });
    }
}
catch (error2) {
    value53.warn("Update check failed:", error2.message);
} } function value76() { if (left14)
    helpers2.wrzhc(clearInterval, left14); if (left15)
    helpers2.XGsyn(clearTimeout, left15); left14 = null, left15 = null; } function value77(value78) { helpers2.usyFq(value76); if (helpers2["VyKUO"](String, process.env.UPDATE_CHECK || '').toLowerCase() === "false")
    return; const value79 = Math.max(5, helpers2.vtsoc(Number, process.env.UPDATE_CHECK_MINUTES) || 30); left15 = setTimeout(() => value72(value78), helpers2.gVCao(30, 1000)), left14 = setInterval(() => value72(value78), helpers2.zeFSN(helpers2.dOUXc(value79, 60), 1000)), left15.unref?.(), left14.unref?.(); } return { startUpdateWatcher: value77, stopUpdateWatcher: value76, checkNow: value66, buildNotice: value70, localCommit: value58 }; })());
module.exports = { ...autobio, ...updatecheck };
