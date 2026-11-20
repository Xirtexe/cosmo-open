'use strict';
const lang = ((() => { const helpers = { RhXkR: function (left, right) { return left === right; }, vQGHH: function (left2, right2) { return left2 !== right2; }, jPOiJ: "vLZGA", THTud: "utf8", sudpS: function (value, value2) { return value(value2); }, SYXlj: function (left3, right3) { return left3 || right3; }, kfAJM: "EQmMp", UaWqK: 'fbMOk', pEqeA: "variables", NUEar: "settings", cnOgV: "GFgNs", VRJMR: function (value3, value4) { return value3(value4); }, stJAf: function (value5, value6) { return value5(value6); }, IuaoH: function (left4, right4) { return left4 !== right4; }, sLtuU: "OdgTu", ylIto: function (value7) { return value7(); }, BjTPs: 'KaVcY', MwyIr: function (value8, value9) { return value8(value9); }, HRMjK: function (left5, right5) { return left5 !== right5; }, CZaAK: "TOBDj", nftBg: function (left6, right6) { return left6 ?? right6; }, vCoRo: "path", YmfQR: function (value10, value11) { return value10(value11); }, UNeKT: "../database/database", dvWDh: "english", UIBdV: "malayalam", LaJwW: "manglish", LtTce: 'hindi', LSjDf: "chinese", kUHzu: 'spanish', VDGdC: 'arabic', CWaLN: 'bengali', rOAPU: "urdu" }, value12 = helpers.MwyIr(require, 'fs'), value13 = helpers.sudpS(require, "path"), { dbController: value14 } = helpers.YmfQR(require, "../database/database"), value15 = __dirname, text = "english", options = { en: 'english', ml: "malayalam", mn: "manglish", hi: "hindi", ch: "chinese", zh: "chinese", sp: "spanish", es: "spanish", ar: "arabic", fr: 'french', bn: "bengali", ur: "urdu" }; let left7 = null; const map = new Map(); function value16(value17) { const text2 = value13.join(value15, ''.concat(value17, ".json")); try {
    const value18 = value12['statSync'](text2).mtimeMs, data = map.get(value17);
    if (data && helpers.RhXkR(data.mtime, value18)) {
        return data.data;
    }
    const data2 = JSON.parse(value12.readFileSync(text2, "utf8"));
    return map.set(value17, { mtime: value18, data: data2 }), data2;
}
catch {
    return {};
} } const helper = value19 => /[._]|^(c|posix)$/i.test(String(value19)); function value20(value21) { const text3 = helpers['sudpS'](String, helpers["SYXlj"](value21, ''))["trim"]()["replace"](/^['"]|['"]$/g, '')["trim"]().toLowerCase(); return options[text3] || text3; } function value22() { try {
    return value12['readdirSync'](value15)["filter"](item => item['endsWith']('.json'))["map"](item2 => item2["replace"](/\.json$/, '')).sort();
}
catch {
    return [text];
} } function value23() { const value24 = value22(); if (left7 && value24.includes(left7)) {
    return left7;
} const value25 = value14.read("variables", {}), value26 = value14.read("settings", {}), items = [process.env.BOT_LANG, value25.BOT_LANG, value26.language, value25.LANG, process.env.LANG, value25.LANGUAGE, process.env.LANGUAGE]; for (const value27 of items) {
    {
        if (!value27 || helpers.VRJMR(helper, value27))
            continue;
        const value28 = helpers.stJAf(value20, value27);
        if (value24.includes(value28))
            return value28;
    }
} return text; } function value29(value30) { const right7 = value20(value30); if (!helpers["ylIto"](value22).includes(right7))
    return false; return left7 = right7, true; } function value31(value32, value33) { const value34 = helpers.MwyIr(value16, helpers.ylIto(value23))[value32]?.[value33]; if (helpers.HRMjK(value34, undefined))
    return value34; return value16(text)[value32]?.[value33]; } function value35(value36, value37 = {}) { return helpers["VRJMR"](String, helpers["nftBg"](value36, '')).replace(/\{(\w+)\}/g, (value38, value39) => value37[value39] ?? '{'.concat(value39, '}')); } function value40(value41) { return new Proxy({}, { get: (value42, value43) => typeof value43 === 'string' ? value31(value41, value43) : undefined, has: (value44, value45) => value31(value41, value45) !== undefined, ownKeys: () => Object.keys(value16(value23())[value41] || {}), getOwnPropertyDescriptor: () => ({ enumerable: true, configurable: true }) }); } function value46() { left7 = null; } return { getString: value40, fmt: value35, current: value23, setLanguage: value29, available: value22, normalize: value20, resetLanguage: value46 }; })()), langmenu = ((() => { const helpers2 = { fdQMR: function (left8, right8) { return left8 + right8; }, ygcQC: function (value47, value48) { return value47(value48); }, qnbdt: function (value49, value50, value51) { return value49(value50, value51); }, QtrEg: "lang", UkAhR: function (value52) { return value52(); }, LAPkc: 'BOT_LANG', ALOPI: function (left9, right9) { return left9 + right9; }, UdGua: function (value53, value54, value55) { return value53(value54, value55); }, RJDhe: function (left10, right10) { return left10 || right10; }, NCvMU: function (left11, right11) { return left11 !== right11; }, rXNwl: "NdaYH", yQnYn: "WvVcs", cjiFG: function (left12, right12) { return left12 !== right12; }, DnXtp: function (value56, value57) { return value56(value57); }, pdgGa: '../database/database', qlKOt: '🇬🇧\x20English', wmeKx: "🇮🇳 Manglish", GHAnU: "🇮🇳 Hindi", XuqZG: '🇸🇦\x20Arabic', OsLPW: "🇫🇷 French", amjyl: '🇵🇰\x20Urdu' }, { available: value58, setLanguage: value59, current: value60, getString: value61, fmt: value62 } = lang, { persistVar: value63, canSync: value64 } = helpers2.DnXtp(require, "../database/database"), options2 = { english: "🇬🇧 English", malayalam: "🇮🇳 Malayalam", manglish: "🇮🇳 Manglish", hindi: "🇮🇳 Hindi", chinese: "🇨🇳 Chinese", spanish: "🇪🇸 Spanish", arabic: "🇸🇦 Arabic", french: "🇫🇷 French", bengali: "🇧🇩 Bengali", urdu: "🇵🇰 Urdu" }, helper2 = value65 => value65.replace(/^./, value66 => value66.toUpperCase()); function value67() { {
    const value68 = value58(), items2 = Object["keys"](options2).filter(item3 => value68.includes(item3)), items3 = value68["filter"](item4 => !options2[item4]).sort();
    return [...items2, ...items3].map(item5 => ({ key: item5, label: options2[item5] || '🌐\x20'.concat(helper2(item5)) }));
} } async function value69(name) { if (!helpers2.ygcQC(value59, name))
    return { ok: false, text: helpers2.qnbdt(value62, value61("lang").UNKNOWN, { name: name }) }; const value70 = helpers2.UkAhR(value64) ? await value63("BOT_LANG", value60()) : ''; return { ok: true, text: helpers2.ALOPI(helpers2.UdGua(value62, helpers2["ygcQC"](value61, "lang").CHANGED, { name: helpers2.UkAhR(value60) }), value70) }; } const map2 = new Map(); function value71({ id: id, chat: value72, sender: sender }) { if (!id || !value72 || !sender)
    return; map2.set(id, { chat: value72, sender: sender }); } function value73({ id: id2, chat: right13, sender: sender2 }) { {
    if (!id2)
        return null;
    const sender3 = map2.get(id2);
    if (!sender3 || sender3.chat !== right13 || helpers2.cjiFG(sender3.sender, sender2))
        return null;
    return sender3;
} } return { registerMenu: value71, findMenu: value73, languageList: value67, applyLanguage: value69 }; })()), translate = ((() => { const helpers3 = { BFZoG: function (value74, value75) { return value74(value75); }, vsoQP: function (value76) { return value76(); }, Sdiyo: function (left13, right14) { return left13 < right14; }, geqDd: function (left14, right15) { return left14 === right15; }, bzzcm: "hxsjE", sbKaO: function (left15, right16) { return left15 + right16; }, pSoFe: function (left16, right17) { return left16 === right17; }, cwnqq: function (left17, right18) { return left17 + right18; }, XyvjN: function (left18, right19) { return left18 + right19; }, eVBPF: function (value77, value78) { return value77(value78); }, VcPFJ: function (value79, value80) { return value79(value80); }, ctVxg: function (value81, value82, value83) { return value81(value82, value83); }, OBGmI: "auto", GQxDa: "ruu" }, options3 = { 'അ': 'a', 'ആ': 'aa', 'ഇ': 'i', 'ഈ': 'ee', 'ഉ': 'u', 'ഊ': 'oo', 'ഋ': 'ru', 'ൠ': "ruu", 'എ': 'e', 'ഏ': 'e', 'ഐ': 'ai', 'ഒ': 'o', 'ഓ': 'o', 'ഔ': 'au', 'ഌ': 'l', 'ൡ': 'll' }, options4 = { 'ാ': 'aa', 'ി': 'i', 'ീ': 'ee', 'ു': 'u', 'ൂ': 'oo', 'ൃ': 'ru', 'ൄ': "ruu", 'െ': 'e', 'േ': 'e', 'ൈ': 'ai', 'ൊ': 'o', 'ോ': 'o', 'ൌ': 'au', 'ൗ': 'au' }, options5 = { 'ക': 'k', 'ഖ': 'kh', 'ഗ': 'g', 'ഘ': 'gh', 'ങ': 'ng', 'ച': 'ch', 'ഛ': "chh", 'ജ': 'j', 'ഝ': 'jh', 'ഞ': 'nj', 'ട': 't', 'ഠ': 'th', 'ഡ': 'd', 'ഢ': 'dh', 'ണ': 'n', 'ത': 'th', 'ഥ': 'th', 'ദ': 'd', 'ധ': 'dh', 'ന': 'n', 'പ': 'p', 'ഫ': 'ph', 'ബ': 'b', 'ഭ': 'bh', 'മ': 'm', 'യ': 'y', 'ര': 'r', 'ല': 'l', 'വ': 'v', 'ശ': 'sh', 'ഷ': 'sh', 'സ': 's', 'ഹ': 'h', 'ള': 'l', 'ഴ': 'zh', 'റ': 'r' }, options6 = { 'ൻ': 'n', 'ൺ': 'n', 'ർ': 'r', 'ൽ': 'l', 'ൾ': 'l', 'ൿ': 'k' }, text4 = '\u0D4D', options7 = { 'ം': 'm' }, options8 = { 'ഃ': 'h' }, options9 = { '൦': '0', '൧': '1', '൨': '2', '൩': '3', '൪': '4', '൫': '5', '൬': '6', '൭': '7', '൮': '8', '൯': '9' }; function value84(value85) { let text5 = ''; const items4 = [...value85]; for (let value86 = 0; helpers3.Sdiyo(value86, items4.length); value86++) {
    {
        const right20 = items4[value86];
        if (options5[right20]) {
            const left19 = items4[helpers3.sbKaO(value86, 1)];
            if (helpers3.pSoFe(left19, text4))
                text5 += options5[right20], value86++;
            else {
                if (left19 && options4[left19])
                    text5 += helpers3.cwnqq(options5[right20], options4[left19]), value86++;
                else
                    text5 += helpers3.XyvjN(options5[right20], 'a');
            }
        }
        else {
            if (options3[right20])
                text5 += options3[right20];
            else {
                if (options6[right20])
                    text5 += options6[right20];
                else {
                    if (options7[right20])
                        text5 += options7[right20];
                    else {
                        if (options8[right20])
                            text5 += options8[right20];
                        else {
                            if (options9[right20])
                                text5 += options9[right20];
                            else {
                                if (helpers3.geqDd(right20, text4)) { }
                                else
                                    text5 += right20;
                            }
                        }
                    }
                }
            }
        }
    }
} return text5; } async function value87(value88, value89) { const items5 = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl='["concat"](helpers3["eVBPF"](encodeURIComponent, value89), "&dt=t&q=").concat(helpers3.VcPFJ(encodeURIComponent, value88)), result = await helpers3.ctVxg(fetch, items5, { headers: { 'User-Agent': "Mozilla/5.0" } }); if (!result.ok)
    throw new Error("Translate server replied ".concat(result.status)); const result2 = await result.json(), text6 = (result2[0x0] || [])["map"](item6 => item6[0x0]).join(''), value90 = result2[2] || "auto"; if (!text6)
    throw new Error("No translation returned (check the language code)"); return { translated: text6, detected: value90 }; } return { googleTranslate: value87, toManglish: value84 }; })());
module.exports = { ...lang, ...langmenu, ...translate };
