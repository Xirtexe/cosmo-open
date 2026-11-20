'use strict';
const __L = () => require("../lang/lang"), LX = new Proxy({}, { get: (value, value2) => typeof value2 === "string" ? __L().getString("x_database")[value2] : undefined }), __fmt = (...value3) => __L().fmt(...value3), database = ((() => { const helpers = { RSDGD: function (value4, value5) { return value4(value5); }, hnBJY: function (value6, value7, value8) { return value6(value7, value8); }, XXRPi: function (value9) { return value9(); }, HPsbG: function (value10, value11, value12) { return value10(value11, value12); }, Bzpuj: "snLzM", Qimwo: "utf8", doGlk: function (left, right) { return left !== right; }, BIxvo: "uZxoE", QiDNZ: "cFhXw", wIXnD: function (left2, right2) { return left2 === right2; }, VMRkr: "OXYPt", irVUn: "GpPJv", HNhUX: function (left3, right3) { return left3 === right3; }, fnUQA: "YVGlP", AwoKk: "VwPPU", ZlAmy: function (left4, right4) { return left4 === right4; }, SqbJU: function (value13, value14) { return value13(value14); }, HQlJN: "data" }, fs = require('fs'), value15 = helpers.SqbJU(require, "path"), value16 = process.env.COSMO_DATA_DIR ? value15.resolve(process.env.COSMO_DATA_DIR) : value15.join(process.cwd(), "data"), value17 = /^[A-Za-z0-9_-]+$/; function file(value18) { if (!value17.test(helpers.RSDGD(String, value18)))
    throw new Error(helpers.hnBJY(__fmt, LX.INVALID_DATABASE_NAME, { v1: value18 })); return value15.join(value16, ''.concat(value18, ".json")); } const options = { dir: value16, file: file, read(value19, value20 = {}) { try {
        {
            const value21 = fs.readFileSync(helpers.RSDGD(file, value19), "utf8");
            return value21.trim() ? JSON.parse(value21) : value20;
        }
    }
    catch {
        return value20;
    } }, write(value22, value23) { try {
        {
            fs.mkdirSync(value16, { recursive: true });
            const value24 = file(value22), items = ''["concat"](value24, '.').concat(process.pid, '.tmp');
            return fs.writeFileSync(items, JSON.stringify(value23, null, 2)), fs.renameSync(items, value24), true;
        }
    }
    catch {
        return false;
    } }, update(value25, value26, value27 = {}) { {
        const value28 = options.read(value25, value27), value29 = value26(value28);
        return options.write(value25, helpers.ZlAmy(value29, undefined) ? value28 : value29);
    } } }; return { dbController: options, DATA_DIR: value16 }; })()), hostsync = ((() => {
    const helpers2 = { INWaY: "2|4|3|0|1", nfZqd: "heroku", yUGiY: "local", kXcgM: 'render', rZBlM: 'koyeb', sxakg: "railway", nOGQa: function (left5, right5) { return left5 !== right5; }, vrjTT: "ZgGCz", rSVuc: function (value30, value31, value32) { return value30(value31, value32); }, shssa: function (value33, value34, value35) { return value33(value34, value35); }, OSwVO: function (value36) { return value36(); }, ECwbt: function (value37, value38, value39) { return value37(value38, value39); }, URnVY: "application/json", lYABP: function (left6, right6) { return left6 === right6; }, kUmfz: "QCdOZ", ebKhM: "oxHgX", aoWTF: function (value40, value41) { return value40(value41); }, xJNyI: function (value42, value43, value44, value45, value46) { return value42(value43, value44, value45, value46); }, LgeZv: 'POST', DQHap: "RAILWAY_API_TOKEN", SvnFF: "KOYEB_SERVICE_NAME", YlnsY: function (value47, value48, value49, value50) { return value47(value48, value49, value50); }, olVVn: "GET", VmzjT: "utf8", UIfCe: function (value51, value52) { return value51(value52); }, WWtHm: function (value53, value54, value55, value56) { return value53(value54, value55, value56); }, AiIQA: 'PATCH', icNsR: '[REMOVE\x20PLATFORM\x20ERROR]', nBsvI: function (value57, value58, value59) { return value57(value58, value59); }, sETaI: '(((.+)+)+)+$', GxytR: 'KYmCl', aRbRw: "Mxgpx", nKUZB: function (left7, right7) { return left7 === right7; }, Sxkyu: function (left8, right8) { return left8 - right8; }, XuwIM: function (left9, right9) { return left9 !== right9; }, GHTbP: "rCWeY", Ecuzn: function (value60, value61) { return value60(value61); }, ZEwLc: 'PUT', IfkAV: function (value62) { return value62(); }, qIzOL: "mutation($input: VariableUpsertInput!){variableUpsert(input:$input)}", ftzOl: function (value63, value64) { return value63(value64); }, EjxPD: function (value65) { return value65(); }, jGBjH: function (left10, right10) { return left10 !== right10; }, tBFnm: 'SNelB', LIwip: "mutation($input: VariableDeleteInput!){variableDelete(input:$input)}", NYVsj: function (value66) { return value66(); }, ymyTn: function (value67, value68, value69) { return value67(value68, value69); }, ZyfPQ: function (value70) { return value70(); }, QVXmI: "[PERSIST PLATFORM ERROR]", EJCOt: function (value71, value72) { return value71(value72); }, muTkw: function (value73, value74) { return value73(value74); }, ZkMbo: function (value75, value76) { return value75(value76); }, gOCjy: function (left11, right11) { return left11 === right11; }, zByLj: "GspSV", BvJyu: function (left12, right12) { return left12 !== right12; }, hYpti: "dxWBC", bdPuE: function (value77) { return value77(); }, Ejrlx: "[REMOVE LOCAL ERROR]", qjrtZ: "XhqHi", lAiBU: function (value78, value79, value80) { return value78(value79, value80); }, bRMEQ: "path", gMbXG: ".env", HanXe: "Render", TQSVf: "Railway", GIgIo: "Koyeb", ZkFNN: "Heroku" }, fs2 = require('fs'), value81 = helpers2.ZkMbo(require, "path"), { dbController: value82 } = database, helper = () => value82.read("variables", {}), helper2 = value83 => value82.write("variables", value83), helper3 = () => {
        {
            if (process.env.RENDER || process.env.RENDER_SERVICE_ID)
                return "render";
            if (process.env.RAILWAY_ENVIRONMENT_ID || process.env.RAILWAY_PROJECT_ID || process.env.RAILWAY_SERVICE_ID)
                return "railway";
            if (process.env.KOYEB_APP_NAME || process.env.KOYEB_SERVICE_NAME || process.env.KOYEB_SERVICE_ID)
                return "koyeb";
            if (process.env.DYNO || process.env.HEROKU_APP_NAME)
                return "heroku";
            return "local";
        }
    }, helper4 = value84 => { {
        const value85 = process.env[value84];
        if (!value85)
            throw new Error(helpers2.rSVuc(__fmt, LX.IS_NOT_SET_ON_THE, { v1: value84 }));
        return value85;
    } };
    async function value86(method, value87, value88, value89) { const result = await helpers2.ECwbt(fetch, value87, { method: method, headers: { 'Content-Type': "application/json", Accept: "application/json", ...value88 }, body: helpers2.lYABP(value89, undefined) ? undefined : JSON.stringify(value89), signal: AbortSignal.timeout(20000) }), result2 = await result.text(); let message; try {
        message = result2 ? JSON.parse(result2) : {};
    }
    catch {
        message = { raw: result2 };
    } if (!result.ok) {
        throw new Error(''["concat"](result["status"], '\x20').concat(helpers2['aoWTF'](String, message["message"] || message['error'] || result2 || '').slice(0, 150)));
    } return message; }
    const helper5 = () => ({ Authorization: "Bearer ".concat(helper4("RENDER_API_KEY")) }), helper6 = value90 => "https://api.render.com/v1/services/"["concat"](helper4("RENDER_SERVICE_ID"), "/env-vars/").concat(encodeURIComponent(value90)), helper7 = () => value86('POST', 'https://api.render.com/v1/services/'.concat(helper4("RENDER_SERVICE_ID"), "/deploys"), helper5(), { clearCache: "do_not_clear" });
    async function value91(value92, input) { const result3 = await helpers2.xJNyI(value86, "POST", 'https://backboard.railway.app/graphql/v2', { Authorization: 'Bearer\x20'.concat(helpers2.aoWTF(helper4, "RAILWAY_API_TOKEN")) }, { query: value92, variables: { input: input } }); if (result3.errors && result3["errors"].length)
        throw new Error(result3["errors"][0x0].message); return result3.data; }
    const helper8 = () => ({ projectId: helper4("RAILWAY_PROJECT_ID"), environmentId: helper4("RAILWAY_ENVIRONMENT_ID"), serviceId: helper4("RAILWAY_SERVICE_ID") }), helper9 = () => ({ Authorization: "Bearer ".concat(helper4("HEROKU_API_KEY")), Accept: "application/vnd.heroku+json; version=3" }), helper10 = () => "https://api.heroku.com/apps/".concat(helper4("HEROKU_APP_NAME"), "/config-vars"), helper11 = () => ({ Authorization: "Bearer ".concat(helper4("KOYEB_API_TOKEN")) });
    async function value93(value94) { if (process.env.KOYEB_SERVICE_ID)
        return process.env.KOYEB_SERVICE_ID; const right13 = helper4("KOYEB_SERVICE_NAME"), result4 = await helpers2.YlnsY(value86, "GET", 'https://app.koyeb.com/v1/services?name='.concat(helpers2.aoWTF(encodeURIComponent, right13)), value94), id = result4["services"] || [].find(item => item.name === right13) || (result4.services || [])[0]; if (!id)
        throw new Error(LX.KOYEB_SERVICE_NOT_FOUND_SET); return id.id; }
    async function value95(value96) { const options2 = { zDhAI: function (value97, value98) { return helpers2.aoWTF(value97, value98); }, QPsrI: "utf8" }; {
        const value99 = helpers2.OSwVO(helper11), result5 = await helpers2.UIfCe(value93, value99), value100 = (await helpers2['WWtHm'](value86, "GET", "https://app.koyeb.com/v1/services/"["concat"](result5), value99)).service, value101 = value100.latest_deployment_id;
        if (!value101)
            throw new Error(LX.KOYEB_DEPLOYMENT_NOT_FOUND);
        const value102 = (await helpers2['WWtHm'](value86, "GET", 'https://app.koyeb.com/v1/deployments/'['concat'](value101), value99)).deployment, value103 = value102.definition || {};
        value103.env = helpers2.UIfCe(value96, value103.env || []), await value86("PATCH", "https://app.koyeb.com/v1/services/".concat(result5), value99, { definition: value103 });
    } }
    const value104 = value81.resolve(__dirname, '..', '..', ".env");
    function value105(value106, value107) { const helpers3 = { bSaKH: function (left13, right14) { return left13 !== right14; }, fkymB: "(((.+)+)+)+$", ECFwd: function (value108) { return helpers2.OSwVO(value108); }, SeTxI: function (value109, value110) { return value109(value110); } }; {
        let items2 = [];
        try {
            items2 = fs2["readFileSync"](value104, "utf8").split(/\r?\n/);
        }
        catch { }
        const regex = new RegExp("^\\s*".concat(value106, '\x5cs*='));
        items2 = items2.filter(item2 => !regex.test(item2));
        while (items2.length && helpers2.nKUZB(items2[helpers2.Sxkyu(items2.length, 1)], ''))
            items2.pop();
        if (helpers2.XuwIM(value107, null)) {
            {
                const text = helpers2['Ecuzn'](String, value107).replace(/\r?\n/g, '\x5cn'), value111 = !text.includes('\x22') ? '\x22' : !text.includes('\x27') ? '\x27' : '`';
                items2.push(''["concat"](value106, '=')["concat"](value111)["concat"](text).concat(value111));
            }
        }
        fs2.writeFileSync(value104, ''.concat(items2.join('\x0a'), '\x0a'));
    } }
    function value112(value113 = 2500) { setTimeout(() => process.exit(0), value113); }
    async function value114(key, value115) { const left14 = helpers2.OSwVO(helper3); if (left14 === "render")
        await value86("PUT", helpers2.UIfCe(helper6, key), helpers2.IfkAV(helper5), { value: value115 }), await helper7();
    else {
        if (helpers2.nKUZB(left14, "railway"))
            await value91("mutation($input: VariableUpsertInput!){variableUpsert(input:$input)}", { ...helper8(), name: key, value: value115 });
        else {
            if (left14 === "heroku")
                await helpers2.xJNyI(value86, 'PATCH', helpers2.IfkAV(helper10), helper9(), { [key]: value115 });
            else {
                if (helpers2.lYABP(left14, "koyeb"))
                    await helpers2.Ecuzn(value95, value116 => { const items3 = value116.filter(item3 => item3.key !== key), right15 = value116["find"](item4 => item4['scopes'] && item4["scopes"]["length"]) || {}.scopes || (process.env.KOYEB_REGION ? ['region:'.concat(process.env.KOYEB_REGION)] : undefined), options3 = { key: key, value: value115 }; if (right15)
                        options3.scopes = right15; return items3.push(options3), items3; });
                else
                    return value105(key, value115), helpers2.OSwVO(value112), "local";
            }
        }
    } return left14; }
    async function value117(name) { const left15 = helpers2.IfkAV(helper3); if (helpers2.lYABP(left15, "render"))
        await helpers2.YlnsY(value86, 'DELETE', helper6(name), helpers2.EjxPD(helper5)), await helper7();
    else {
        if (helpers2.nKUZB(left15, 'railway')) {
            await value91("mutation($input: VariableDeleteInput!){variableDelete(input:$input)}", { ...helper8(), name: name });
        }
        else {
            if (left15 === "heroku")
                await helpers2.xJNyI(value86, "PATCH", helpers2.OSwVO(helper10), helpers2.NYVsj(helper9), { [name]: null });
            else {
                if (left15 === "koyeb")
                    await helpers2.Ecuzn(value95, value118 => value118.filter(item5 => item5.key !== name));
                else
                    return helpers2.ymyTn(value105, name, null), helpers2.NYVsj(value112), "local";
            }
        }
    } return left15; }
    const options4 = { render: "Render", railway: "Railway", koyeb: "Koyeb", heroku: "Heroku", local: ".env file" };
    async function value119(value120, right16) { try {
        const value121 = helpers2.ZyfPQ(helper) || {};
        value121[value120] = right16, helper2(value121);
    }
    catch (error) {
        console.error("[PERSIST LOCAL ERROR]", error.message);
    } process.env[value120] = right16; try {
        const result6 = await value114(value120, right16);
        return helpers2.nBsvI(__fmt, LX.SAVED_ON_THE_BOT_WILL, { v1: options4[result6] });
    }
    catch (error2) {
        return console.error("[PERSIST PLATFORM ERROR]", error2.message), __fmt(LX.PLATFORM_SYNC_FAILED, { v1: error2.message });
    } }
    function value122() { {
        const value123 = process.env;
        switch (helper3()) {
            case 'render': return Boolean(value123.RENDER_API_KEY && value123.RENDER_SERVICE_ID);
            case 'railway': return helpers2.aoWTF(Boolean, value123.RAILWAY_API_TOKEN);
            case "heroku": return helpers2.muTkw(Boolean, value123.HEROKU_API_KEY && value123.HEROKU_APP_NAME);
            case "koyeb": return Boolean(value123.KOYEB_API_TOKEN);
            default: return true;
        }
    } }
    async function value124(value125) { const options5 = { TItnR: function (value126, value127) { return helpers2.ZkMbo(value126, value127); } }; {
        try {
            {
                const value128 = helpers2.bdPuE(helper) || {};
                delete value128[value125], helpers2.aoWTF(helper2, value128);
            }
        }
        catch (error3) {
            console.error("[REMOVE LOCAL ERROR]", error3.message);
        }
        delete process.env[value125];
        try {
            {
                const result7 = await helpers2.UIfCe(value117, value125);
                return result7 ? __fmt(LX.REMOVED_FROM_THE_BOT_WILL, { v1: options4[result7] }) : '';
            }
        }
        catch (error4) {
            return console.error("[REMOVE PLATFORM ERROR]", error4.message), helpers2.lAiBU(__fmt, LX.PLATFORM_SYNC_FAILED, { v1: error4.message });
        }
    } }
    return { persistVar: value119, platformSet: value114, platformDel: value117, removeVar: value124, canSync: value122, detectPlatform: helper3, PLATFORM_LABEL: options4 };
})());
module.exports = { ...database, ...hostsync };
