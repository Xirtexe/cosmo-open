'use strict';
const permissions = ((() => { const helpers = { OaIMP: function (value, value2) { return value(value2); }, YfNBr: function (value3, value4) { return value3(value4); }, SoKcn: function (left, right) { return left !== right; }, ACFWN: "KqYVp", TtsOe: 'TWPRP', IAHhn: function (left2, right2) { return left2 === right2; }, aeADi: "HCbSQ", mMbJF: 'tTOYN', AkzFm: function (value5, value6) { return value5(value6); }, rzGAu: "Resolved owner number to LID", jyNXw: function (left3, right3) { return left3 === right3; }, EOIhy: "jGGIn", oxxnN: 'Could\x20not\x20resolve\x20owner\x20LID:', QOsTT: 'aleKO', zxMzj: function (value7, value8) { return value7(value8); }, DwyTT: 'VCbtC', SESPa: 'FwGGA', uACae: "hSoNC", omoRO: '@lid', dZNsi: function (left4, right4) { return left4 === right4; }, JMLya: 'UYLdI', CHlnw: function (value9, value10) { return value9(value10); }, AzRPr: function (value11, value12) { return value11(value12); }, fjBnP: function (left5, right5) { return left5 !== right5; }, uegCB: "bnPHF", uHNLU: "hpEcO", ExQFw: "private", rDvhP: '../../config' }, value13 = require("../../config"), value14 = helpers['YfNBr'](require, '../utils/utils').logger, map = new Map(), map2 = new Map(), helper = value15 => String(value15)["split"]('@')[0x0].split(':')[0]; async function value16(value17) { const options = { xcpIp: "Resolved owner number to LID" }; for (const value18 of value13.SUDO) {
    try {
        const [item] = await value17.onWhatsApp(value18);
        if (item && item.lid) {
            {
                const value19 = helpers.AkzFm(helper, item.lid);
                map2.set(value18, value19), map.set(value19, value18), value14.info("Resolved owner number to LID");
            }
        }
    }
    catch (error) {
        value14.warn("Could not resolve owner LID:", error.message);
    }
} } function value20(key) { const helpers2 = { YfHlq: function (left6, right6) { return left6 === right6; }, UpOAb: "aleKO", MkyhD: function (value21, value22) { return helpers.zxMzj(value21, value22); } }; {
    const set = new Set(), helper2 = value23 => { {
        if (value23)
            set.add(helpers2.MkyhD(helper, value23));
    } }, jid = key.key || {};
    return [jid["participant"], jid["remoteJid"], jid["participantAlt"], jid["remoteJidAlt"], jid["senderPn"], jid['participantPn']].forEach(helper2), set;
} } async function isOwner(value24, key2) { {
    if (key2['key'].fromMe)
        return true;
    const value25 = value13.SUDO;
    if (!value25.length)
        return false;
    for (const value26 of helpers.AkzFm(value20, key2)) {
        if (value25.includes(value26))
            return true;
        if (map.has(value26) && value25.includes(map.get(value26)))
            return true;
    }
    const left7 = key2["key"].participant || key2["key"].remoteJid;
    if (left7 && left7.endsWith("@lid") && value24["signalRepository"]?.["lidMapping"]?.getPNForLID)
        try {
            const result = await value24["signalRepository"]['lidMapping'].getPNForLID(left7);
            if (result) {
                {
                    const value27 = helpers.CHlnw(helper, result);
                    map.set(helpers.AzRPr(helper, left7), value27);
                    if (value25.includes(value27))
                        return true;
                }
            }
        }
        catch { }
    return false;
} } async function value28(value29, value30) { {
    if (helpers.SoKcn(value13.MODE, "private"))
        return true;
    return isOwner(value29, value30);
} } return { isOwner: isOwner, canUse: value28, resolveSudoLids: value16, digitsOf: helper, senderDigits: value20 }; })()), group = ((() => { const helpers3 = { sonWV: function (left8, right7) { return left8 !== right7; }, wDvcR: "eKyKS", CZOxo: function (left9, right8) { return left9 !== right8; }, PCINi: function (value31, value32, value33) { return value31(value32, value33); }, DpjMs: function (left10, right9) { return left10 !== right9; }, Fwoqb: '(((.+)+)+)+$', TIqeF: function (value34, value35) { return value34(value35); }, UUFqa: "HnRXV", ccFrT: "FWYJv", OipiQ: "YEBYn", sCOFT: "CKLSL", AbHbr: function (left11, right10) { return left11 === right10; }, ekKrB: "sCwzQ", dfCvF: '../utils/utils' }, helper3 = value36 => value36.endsWith("@g.us"), helper4 = (value37, value38, quoted, text, value39 = {}) => value37.sendMessage(value38, { text: text, ...value39 }, { quoted: quoted }), { istTime: value40 } = helpers3.TIqeF(require, "../utils/utils"), helper5 = () => value40(), helper6 = value41 => value41['split']('@')[0x0].split(':')[0]; function value42(message, value43) { {
    const mentionedJids = message?.["message"]?.["extendedTextMessage"]?.contextInfo;
    if (mentionedJids?.mentionedJid?.[0])
        return mentionedJids.mentionedJid[0];
    if (mentionedJids?.participant)
        return mentionedJids.participant;
    if (value43?.[0]) {
        const text2 = value43[0x0].replace(/[^\d]/g, '');
        if (text2)
            return ''.concat(text2, "@s.whatsapp.net");
    }
    return null;
} } async function value44(value45, value46, key3) { const helpers4 = { xvKaG: function (value47, value48) { return helpers3.TIqeF(value47, value48); }, aOSUx: function (left12, right11) { return left12 !== right11; }, DaZkM: "HnRXV", XwPQW: "FWYJv" }; {
    if (key3['key'].fromMe)
        return true;
    if (await permissions.isOwner(value45, key3))
        return true;
    try {
        {
            const result2 = await value45.groupMetadata(value46), value49 = permissions.senderDigits(key3);
            return value49.delete(permissions.digitsOf(value46)), result2["participants"].some(item2 => { {
                if (!item2.admin)
                    return false;
                return [item2['id'], item2["lid"], item2["phoneNumber"]]["filter"](Boolean).some(item3 => value49.has(permissions.digitsOf(item3)));
            } });
        }
    }
    catch {
        return false;
    }
} } return { isGroup: helper3, send: helper4, timeNow: helper5, numberOf: helper6, getTarget: value42, verifyAdmin: value44 }; })());
module.exports = { ...permissions, ...group };
