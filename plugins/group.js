'use strict';
{
    const { getString, fmt } = require("../lib/lang/lang"), lang = getString("group"), { Cosmo, mode } = require("../lib"), { istDate } = require("../lib/utils/utils"), helpers = require('../lib/helpers/access'), { isGroup, timeNow, numberOf } = helpers, sharp = require("sharp"), { downloadContentFromMessage } = require('@whiskeysockets/baileys'), italic = value => String(value)['split']('\x0a')["map"](item => { const value2 = item['trim'](); if (!value2)
        return ''; return /https?:\/\//["test"](value2) ? value2 : '_'["concat"](value2, '_'); }).join('\x0a'), send = (value3, value4, value5, value6, value7) => helpers.send(value3, value4, value5, italic(value6), value7);
    Cosmo({ pattern: "setdesc", fromMe: true, desc: () => lang.SETDESC_DESC, type: "group" }, async (value8) => { const helpers2 = { JQknN: 'group-participants.update', XTYyk: function (value9, value10) { return value9(value10); }, QgJFz: function (value11, value12, value13, value14, value15) { return value11(value12, value13, value14, value15); }, ghwRp: "Fxzah", BhbjT: "fNRiL", whIsv: "Set Description Error:", stwyV: function (value16, value17, value18, value19, value20) { return value16(value17, value18, value19, value20); } }, { sock: sock, jid: jid, msg: msg, args: args } = value8; if (!helpers2.XTYyk(isGroup, jid))
        return helpers2.QgJFz(send, sock, jid, msg, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN); const text = args['join']('\x20').trim(); if (!text)
        return helpers2.QgJFz(send, sock, jid, msg, lang.USAGE_SETDESC_NEW_GROUP); try {
        await sock.groupUpdateDescription(jid, text), await helpers2.QgJFz(send, sock, jid, msg, fmt(lang.GROUP_DESCRIPTION_UPDATED, { description: text }));
    }
    catch (error) {
        console.error("Set Description Error:", error), await helpers2.stwyV(send, sock, jid, msg, lang.FAILED_TO_UPDATE_DESCRIPTION_MAKE);
    } }), Cosmo({ pattern: "setname", fromMe: true, desc: () => lang.SETNAME_DESC, type: 'group' }, async (value21) => { const helpers3 = { Duczs: function (value22, value23) { return value22(value23); }, xtSFk: function (value24, value25) { return value24(value25); }, xrZFu: function (value26, value27, value28, value29, value30) { return value26(value27, value28, value29, value30); }, AVjKU: function (left, right) { return left === right; }, OUssf: "Qwwce", kjYTF: 'SkqLT', RfoCD: "Set Name Error:" }, { sock: sock2, jid: jid2, msg: msg2, args: args2 } = value21; if (!helpers3.xtSFk(isGroup, jid2))
        return helpers3.xrZFu(send, sock2, jid2, msg2, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN); const text2 = args2["join"]('\x20').trim(); if (!text2)
        return helpers3.xrZFu(send, sock2, jid2, msg2, lang.USAGE_SETNAME_NEW_GROUP_NAME); try {
        await sock2.groupUpdateSubject(jid2, text2), await send(sock2, jid2, msg2, fmt(lang.GROUP_NAME_UPDATED, { name: text2 }));
    }
    catch (error2) {
        console.error("Set Name Error:", error2), await send(sock2, jid2, msg2, lang.FAILED_TO_CHANGE_GROUP_NAME_VERIFY);
    } }), Cosmo({ pattern: "invite", fromMe: true, desc: () => lang.INVITE_DESC, type: "group" }, async (value31) => { const helpers4 = { PZnjK: function (value32, value33) { return value32(value33); }, rGIoJ: function (value34, value35, value36) { return value34(value35, value36); }, jfXbG: function (value37, value38) { return value37(value38); }, rIWsX: function (value39, value40, value41, value42, value43) { return value39(value40, value41, value42, value43); }, PGijP: function (value44, value45, value46, value47, value48) { return value44(value45, value46, value47, value48); }, cmXOj: function (value49) { return value49(); }, OrgHY: function (left2, right2) { return left2 !== right2; }, KqPue: "INVITE ERROR:", tJLIH: function (value50, value51, value52, value53, value54) { return value50(value51, value52, value53, value54); } }, { sock: sock3, jid: jid3, msg: msg3 } = value31; if (!helpers4.jfXbG(isGroup, jid3))
        return helpers4.rIWsX(send, sock3, jid3, msg3, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN_2); try {
        const result = await sock3.groupInviteCode(jid3);
        await helpers4.PGijP(send, sock3, jid3, msg3, helpers4.rGIoJ(fmt, lang.GROUP_INVITE_LINK_HTTPS_CHAT, { code: result, v2: helpers4.cmXOj(timeNow) }));
    }
    catch (error3) {
        console.error("INVITE ERROR:", error3), await helpers4.tJLIH(send, sock3, jid3, msg3, lang.FAILED_TO_GET_INVITE_LINK_ENSURE);
    } }), Cosmo({ pattern: "delpp", fromMe: true, desc: () => lang.DELPP_DESC, type: 'group' }, async (value55) => { const helpers5 = { yvkmw: "off", GOzNx: function (left3, right3) { return left3 === right3; }, LwFkd: "all", OZYPp: function (value56, value57, value58) { return value56(value57, value58); }, mMMmR: function (left4, right4) { return left4 === right4; }, wrLHZ: "add", EiuPC: function (left5, right5) { return left5 === right5; }, vFmWk: function (value59, value60, value61) { return value59(value60, value61); }, pLpao: function (value62, value63, value64) { return value62(value63, value64); }, oGtZE: function (value65, value66, value67, value68, value69) { return value65(value66, value67, value68, value69); }, gmITr: function (left6, right6) { return left6 !== right6; }, eJFzJ: "eJvNs", zaNNY: 'GXNPY', wyuVD: "DELPP ERROR:" }, { sock: sock4, jid: jid4, msg: msg4 } = value55; if (!isGroup(jid4))
        return helpers5.oGtZE(send, sock4, jid4, msg4, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN); try {
        await sock4.removeProfilePicture(jid4), await helpers5.oGtZE(send, sock4, jid4, msg4, lang.GROUP_PROFILE_PICTURE_REMOVED);
    }
    catch (error4) {
        console.error("DELPP ERROR:", error4), await helpers5.oGtZE(send, sock4, jid4, msg4, lang.FAILED_TO_REMOVE_GROUP_PROFILE);
    } }), Cosmo({ pattern: 'gpp', fromMe: true, desc: () => lang.GPP_DESC, type: "group" }, async (value70) => { const helpers6 = { yeCTJ: function (value71, value72) { return value71(value72); }, AbDnO: function (value73, value74, value75, value76, value77) { return value73(value74, value75, value76, value77); }, jfCoN: "hWkJA", ckZmN: function (value78, value79, value80, value81, value82) { return value78(value79, value80, value81, value82); }, TYBbt: function (value83, value84, value85) { return value83(value84, value85); }, nKsuv: "image", fMDvQ: function (value86, value87) { return value86(value87); }, SqaEO: function (value88, value89) { return value88(value89); }, eNvIP: "contain", qgJrZ: function (value90, value91, value92, value93, value94) { return value90(value91, value92, value93, value94); }, bcSEp: "GPP ERROR:", phcaV: function (value95, value96, value97, value98, value99) { return value95(value96, value97, value98, value99); } }, { sock: sock5, jid: jid5, msg: msg5 } = value70; if (!helpers6.yeCTJ(isGroup, jid5))
        return helpers6.AbDnO(send, sock5, jid5, msg5, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN); try {
        {
            const mediaMessage = msg5["message"]?.["extendedTextMessage"]?.["contextInfo"]?.quotedMessage, value100 = mediaMessage?.imageMessage || msg5['message']?.imageMessage;
            if (!value100)
                return helpers6.ckZmN(send, sock5, jid5, msg5, lang.REPLY_TO_AN_IMAGE_TO_SET_AS_GROUP);
            const result2 = await helpers6.TYBbt(downloadContentFromMessage, value100, "image"), items = [];
            for await (const value101 of result2)
                items.push(value101);
            const items2 = Buffer.concat(items), result3 = await helpers6['fMDvQ'](sharp, items2).metadata(), value102 = Math.max(result3.width || 800, result3.height || 800), result4 = await helpers6["SqaEO"](sharp, { 'create': { 'width': value102, 'height': value102, 'channels': 0x4, 'background': { 'r': 0x0, 'g': 0x0, 'b': 0x0, 'alpha': 0x0 } } })["composite"]([{ 'input': await sharp(items2)['rotate']()["resize"](value102, value102, { 'fit': "contain" })["png"]()["toBuffer"](), 'gravity': 'center' }])["png"]().toBuffer();
            await sock5.updateProfilePicture(jid5, result4), await helpers6.qgJrZ(send, sock5, jid5, msg5, lang.GROUP_PROFILE_PICTURE_UPDATED);
        }
    }
    catch (error5) {
        console.error("GPP ERROR:", error5), await helpers6.phcaV(send, sock5, jid5, msg5, lang.FAILED_TO_UPDATE_GROUP_PROFILE);
    } }), Cosmo({ pattern: "announce", fromMe: true, desc: () => lang.ANNOUNCE_DESC, type: "group" }, async (value103) => { const helpers7 = { AQCGW: function (value104, value105) { return value104(value105); }, DEBQz: function (value106, value107, value108, value109, value110) { return value106(value107, value108, value109, value110); }, syXLx: function (value111, value112, value113, value114, value115) { return value111(value112, value113, value114, value115); }, gxZbY: function (value116, value117, value118, value119, value120, value121) { return value116(value117, value118, value119, value120, value121); } }, { sock: sock6, jid: jid6, msg: msg6, args: args3 } = value103; if (!helpers7.AQCGW(isGroup, jid6))
        return helpers7.DEBQz(send, sock6, jid6, msg6, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN); const text3 = args3['join']('\x20').trim(); if (!text3)
        return helpers7.syXLx(send, sock6, jid6, msg6, lang.PLEASE_PROVIDE_ANNOUNCEMENT_TEXT); try {
        const result5 = await sock6.groupMetadata(jid6), items3 = result5["participants"].map(item2 => item2.id);
        await helpers7.gxZbY(send, sock6, jid6, msg6, fmt(lang.ANNOUNCEMENT, { text: text3 }), { mentions: items3 });
    }
    catch (error6) {
        console.error("ANNOUNCE ERROR:", error6), await helpers7.DEBQz(send, sock6, jid6, msg6, lang.FAILED_TO_BROADCAST_ANNOUNCEMENT);
    } }), Cosmo({ pattern: "tagall", fromMe: true, desc: () => lang.TAGALL_DESC, type: "group" }, async (value122) => { const helpers8 = { nmRps: function (value123, value124, value125, value126, value127) { return value123(value124, value125, value126, value127); }, OzLgD: function (value128, value129) { return value128(value129); } }, { sock: sock7, jid: jid7, msg: msg7, args: args4 } = value122; if (!isGroup(jid7))
        return helpers8.nmRps(send, sock7, jid7, msg7, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN); try {
        const result6 = await sock7.groupMetadata(jid7), items4 = result6["participants"].map(item3 => item3.id), value130 = args4.join('\x20') || lang.ATTENTION_EVERYONE, text4 = helpers8.OzLgD(italic, ''.concat(value130, '\x0a\x0a') + items4["map"](item4 => '@'["concat"](item4["split"]('@')[0x0])).join('\x20'));
        await sock7.sendMessage(jid7, { text: text4, mentions: items4 }, { quoted: msg7 });
    }
    catch (error7) {
        console.error("TAGALL ERROR:", error7), await helpers8.nmRps(send, sock7, jid7, msg7, lang.FAILED_TO_MENTION_GROUP_MEMBERS);
    } }), Cosmo({ pattern: "groupid", fromMe: true, desc: () => lang.GROUPID_DESC, type: "group" }, async (value131) => { const helpers9 = { dCUmG: function (value132, value133) { return value132(value133); }, ksovw: function (value134, value135, value136, value137, value138) { return value134(value135, value136, value137, value138); }, tJAUJ: function (value139, value140, value141) { return value139(value140, value141); } }, { sock: sock8, jid: jid8, msg: msg8 } = value131; if (!helpers9.dCUmG(isGroup, jid8))
        return helpers9.ksovw(send, sock8, jid8, msg8, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN); await helpers9.ksovw(send, sock8, jid8, msg8, helpers9.tJAUJ(fmt, lang.GROUP_ID, { jid: jid8 })); }), Cosmo({ pattern: "groupinfo", fromMe: true, desc: () => lang.GROUPINFO_DESC, type: 'group' }, async (value142) => { const helpers10 = { TxYAt: function (left7, right7) { return left7 || right7; }, UPGsD: function (value143, value144) { return value143(value144); }, xLpbQ: function (value145, value146, value147) { return value145(value146, value147); }, gpvWM: function (left8, right8) { return left8 !== right8; }, TGDZd: function (left9, right9) { return left9 === right9; }, eqvmO: function (value148, value149, value150, value151, value152) { return value148(value149, value150, value151, value152); }, tnnKr: "12345@s.whatsapp.net", UoXrd: function (value153, value154) { return value153(value154); }, TTFCc: function (value155, value156, value157, value158, value159) { return value155(value156, value157, value158, value159); }, PkvKg: function (left10, right10) { return left10 * right10; }, fXEjQ: 'QUdkO', jdEAJ: "PGCEU", sgCpz: "GROUPINFO ERROR:" }, { sock: sock9, jid: jid9, msg: msg9 } = value142; if (!helpers10.UoXrd(isGroup, jid9))
        return helpers10.TTFCc(send, sock9, jid9, msg9, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN); try {
        const result7 = await sock9.groupMetadata(jid9), value160 = result7["participants"]['filter'](item5 => item5["admin"]).length;
        await helpers10.TTFCc(send, sock9, jid9, msg9, helpers10.xLpbQ(fmt, lang.NAME_MEMBERS_ADMINS_ID_CREATED, { v1: result7.subject, v2: result7["participants"].length, admins: value160, v4: result7.id, v5: istDate(helpers10.PkvKg(result7.creation, 1000)), v6: result7.desc ? result7["desc"]["toString"]().slice(0, 120) : lang.NONE }));
    }
    catch (error8) {
        console.error("GROUPINFO ERROR:", error8), await send(sock9, jid9, msg9, lang.FAILED_TO_FETCH_GROUP_INFO);
    } }), Cosmo({ pattern: 'admins', fromMe: true, desc: () => lang.ADMINS_DESC, type: "group" }, async (value161) => { const helpers11 = { rdTEn: function (left11, right11) { return left11 === right11; }, dsthP: 'off', iXSVi: function (value162, value163) { return value162(value163); }, OWyIT: function (value164, value165, value166) { return value164(value165, value166); }, JanCk: "all", vIdPr: function (value167, value168, value169) { return value167(value168, value169); }, HClLb: function (value170, value171) { return value170(value171); }, dLFYI: function (value172, value173, value174, value175, value176) { return value172(value173, value174, value175, value176); }, Nogyf: function (value177, value178, value179, value180, value181) { return value177(value178, value179, value180, value181); }, OWfKB: function (left12, right12) { return left12 === right12; }, KLlhF: "jlmIB", iLenV: function (value182, value183, value184, value185, value186) { return value182(value183, value184, value185, value186); } }, { sock: sock10, jid: jid10, msg: msg10 } = value161; if (!helpers11.HClLb(isGroup, jid10))
        return helpers11.dLFYI(send, sock10, jid10, msg10, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN); try {
        const result8 = await sock10.groupMetadata(jid10), items5 = result8['participants']["filter"](item6 => item6["admin"]).map(item7 => item7.id);
        if (!items5.length)
            return helpers11.Nogyf(send, sock10, jid10, msg10, lang.NO_ADMINS_FOUND);
        const text5 = items5["map"](item8 => '@'["concat"](numberOf(item8))).join('\x20');
        await send(sock10, jid10, msg10, helpers11.vIdPr(fmt, lang.GROUP_ADMINS, { v1: items5.length, tags: text5 }), { mentions: items5 });
    }
    catch (error9) {
        console.error('ADMINS\x20ERROR:', error9), await helpers11.iLenV(send, sock10, jid10, msg10, lang.FAILED_TO_FETCH_GROUP_ADMINS);
    } });
}
{
    const { getString, fmt } = require("../lib/lang/lang"), lang = getString("admin"), { Cosmo, mode } = require("../lib"), helpers = require('../lib/helpers/access'), { isGroup, timeNow, numberOf, getTarget } = helpers, italic = value187 => String(value187)["split"]('\x0a')["map"](item9 => { const value188 = item9["trim"](); if (!value188)
        return ''; return /https?:\/\//["test"](value188) ? value188 : '_'["concat"](value188, '_'); }).join('\x0a'), send = (value189, value190, value191, value192, value193) => helpers.send(value189, value190, value191, italic(value192), value193);
    Cosmo({ pattern: "remove", fromMe: true, desc: () => lang.REMOVE_DESC, type: "group" }, async (value194) => { const helpers12 = { Enwrr: function (value195, value196, value197, value198, value199) { return value195(value196, value197, value198, value199); }, sWqVC: function (value200, value201) { return value200(value201); }, YpxkH: function (value202, value203, value204) { return value202(value203, value204); }, pjSxQ: function (value205, value206, value207, value208, value209) { return value205(value206, value207, value208, value209); }, iriXO: "remove", jhZRk: function (left13, right13) { return left13 === right13; }, luKcr: "200", lmdet: function (left14, right14) { return left14 !== right14; }, mKwPF: "VxmUd", sAXzr: function (left15, right15) { return left15 === right15; }, FnStj: "Bivwm", lHWOI: "GBjRO", sBDJD: function (value210, value211, value212, value213, value214) { return value210(value211, value212, value213, value214); }, nRecd: function (left16, right16) { return left16 || right16; }, MlrAE: 'Forbidden', WPjyR: "REMOVE ERROR:", FBTHf: function (value215, value216, value217, value218, value219) { return value215(value216, value217, value218, value219); } }, { sock: sock11, jid: jid11, msg: msg11, args: args5, prefix: value220 } = value194; if (!helpers12.sWqVC(isGroup, jid11))
        return helpers12.Enwrr(send, sock11, jid11, msg11, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN); const value221 = helpers12.YpxkH(getTarget, msg11, args5); if (!value221)
        return helpers12.pjSxQ(send, sock11, jid11, msg11, lang.PLEASE_MENTION_OR_PROVIDE_A_USER); try {
        const result9 = await sock11.groupParticipantsUpdate(jid11, [value221], "remove"), status = result9?.[0x0]?.status, value222 = helpers12.sWqVC(numberOf, value221);
        if (helpers12.jhZRk(status, "200")) {
            await send(sock11, jid11, msg11, helpers12.YpxkH(fmt, lang.REMOVED_SUCCESSFULLY, { number: value222 }));
        }
        else {
            await helpers12.sBDJD(send, sock11, jid11, msg11, fmt(lang.COULDN_T_REMOVE_STATUS, { number: value222, v2: helpers12.nRecd(status, "Forbidden") }));
        }
    }
    catch (error10) {
        console.error("REMOVE ERROR:", error10), await helpers12.FBTHf(send, sock11, jid11, msg11, lang.FAILED_TO_REMOVE_MEMBER_ENSURE_BOT);
    } }), Cosmo({ pattern: "promote", fromMe: true, desc: () => lang.PROMOTE_DESC, type: "group" }, async (value223) => { const helpers13 = { dkCrn: function (value224, value225, value226, value227, value228) { return value224(value225, value226, value227, value228); }, BdsfQ: function (value229, value230, value231) { return value229(value230, value231); }, PYDyk: function (left17, right17) { return left17 || right17; }, lJEWK: function (left18, right18) { return left18 !== right18; }, tuKqf: "EdJyw", DyeOW: "PROMOTE ERROR:" }, { sock: sock12, jid: jid12, msg: msg12, args: args6, prefix: value232 } = value223; if (!isGroup(jid12))
        return helpers13.dkCrn(send, sock12, jid12, msg12, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN); const value233 = helpers13.BdsfQ(getTarget, msg12, args6); if (!value233)
        return helpers13.dkCrn(send, sock12, jid12, msg12, helpers13.BdsfQ(fmt, lang.USAGE_PROMOTE_USER_OR_REPLY_TO, { v1: helpers13.PYDyk(value232, '.') })); try {
        await sock12.groupParticipantsUpdate(jid12, [value233], 'promote'), await helpers13.dkCrn(send, sock12, jid12, msg12, helpers13.BdsfQ(fmt, lang.USER_ROLE_GROUP_ADMIN, { v1: numberOf(value233) }));
    }
    catch (error11) {
        console.error("PROMOTE ERROR:", error11), await send(sock12, jid12, msg12, lang.FAILED_TO_PROMOTE_MEMBER);
    } }), Cosmo({ pattern: "demote", fromMe: true, desc: () => lang.DEMOTE_DESC, type: 'group' }, async (value234) => { const helpers14 = { sGBZi: function (value235, value236) { return value235(value236); }, NQFBb: function (left19, right19) { return left19 === right19; }, kHWyF: function (value237, value238, value239) { return value237(value238, value239); }, YkEub: "off", Bipnh: function (value240, value241, value242) { return value240(value241, value242); }, aVfuA: function (left20, right20) { return left20 === right20; }, lGOOe: "add", eFfdB: function (left21, right21) { return left21 === right21; }, AdErl: function (left22, right22) { return left22 === right22; }, KwmYj: function (value243, value244, value245) { return value243(value244, value245); }, xDgIL: function (value246, value247, value248, value249, value250) { return value246(value247, value248, value249, value250); }, lBLbg: function (value251, value252, value253, value254, value255) { return value251(value252, value253, value254, value255); }, oqhZt: function (value256, value257, value258) { return value256(value257, value258); }, WeRLO: function (left23, right23) { return left23 || right23; }, Exydh: function (left24, right24) { return left24 === right24; }, BweXp: "RYoMz", tYtCC: "demote", FrdYy: "DEMOTE ERROR:", iCEel: function (value259, value260, value261, value262, value263) { return value259(value260, value261, value262, value263); } }, { sock: sock13, jid: jid13, msg: msg13, args: args7, prefix: value264 } = value234; if (!isGroup(jid13))
        return helpers14.xDgIL(send, sock13, jid13, msg13, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN); const value265 = getTarget(msg13, args7); if (!value265)
        return helpers14.lBLbg(send, sock13, jid13, msg13, helpers14.oqhZt(fmt, lang.USAGE_DEMOTE_USER_OR_REPLY_TO, { v1: helpers14.WeRLO(value264, '.') })); try {
        await sock13.groupParticipantsUpdate(jid13, [value265], "demote"), await helpers14.xDgIL(send, sock13, jid13, msg13, fmt(lang.USER_ROLE_REGULAR_MEMBER, { v1: helpers14.sGBZi(numberOf, value265) }));
    }
    catch (error12) {
        console.error("DEMOTE ERROR:", error12), await helpers14.iCEel(send, sock13, jid13, msg13, lang.FAILED_TO_DEMOTE_MEMBER);
    } }), Cosmo({ pattern: "mute", fromMe: true, desc: () => lang.MUTE_DESC, type: "group" }, async (value266) => { const helpers15 = { aVLPN: function (value267, value268, value269) { return value267(value268, value269); }, lVRQM: function (value270, value271, value272) { return value270(value271, value272); }, zJcDV: function (left25, right25) { return left25 === right25; }, iDSaJ: function (value273, value274) { return value273(value274); }, ryWZH: function (value275, value276, value277, value278, value279) { return value275(value276, value277, value278, value279); }, NHnVw: "announcement", UaQfO: function (value280) { return value280(); }, zXbdy: function (left26, right26) { return left26 === right26; }, EJhbc: "JbPBJ", SVpQx: 'OlyvW', tEHIr: "MUTE ERROR:" }, { sock: sock14, jid: jid14, msg: msg14 } = value266; if (!helpers15.iDSaJ(isGroup, jid14))
        return helpers15.ryWZH(send, sock14, jid14, msg14, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN_2); try {
        await sock14.groupSettingUpdate(jid14, "announcement"), await helpers15.ryWZH(send, sock14, jid14, msg14, helpers15.aVLPN(fmt, lang.GROUP_MUTED_ONLY_ADMINS_CAN_SEND, { v1: helpers15.UaQfO(timeNow) }));
    }
    catch (error13) {
        console.error("MUTE ERROR:", error13), await helpers15.ryWZH(send, sock14, jid14, msg14, lang.FAILED_TO_MUTE_GROUP_CHECK_BOT);
    } }), Cosmo({ pattern: "unmute", fromMe: true, desc: () => lang.UNMUTE_DESC, type: "group" }, async (value281) => { const helpers16 = { uXBpm: function (value282, value283, value284, value285, value286) { return value282(value283, value284, value285, value286); }, axRdC: "not_announcement", QJuDb: function (value287, value288, value289, value290, value291) { return value287(value288, value289, value290, value291); }, uLnvN: function (value292, value293, value294) { return value292(value293, value294); } }, { sock: sock15, jid: jid15, msg: msg15 } = value281; if (!isGroup(jid15))
        return send(sock15, jid15, msg15, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN_2); try {
        await sock15.groupSettingUpdate(jid15, "not_announcement"), await helpers16.QJuDb(send, sock15, jid15, msg15, helpers16.uLnvN(fmt, lang.GROUP_UNMUTED_ALL_MEMBERS_CAN_NOW, { v1: timeNow() }));
    }
    catch (error14) {
        console.error("UNMUTE ERROR:", error14), await send(sock15, jid15, msg15, lang.FAILED_TO_UNMUTE_GROUP);
    } }), Cosmo({ pattern: "warn", fromMe: true, desc: () => lang.WARN_DESC, type: "group" }, async (value295) => { const helpers17 = { UBYim: function (value296, value297, value298) { return value296(value297, value298); }, sqBKV: function (value299, value300, value301, value302, value303) { return value299(value300, value301, value302, value303); }, nSIog: function (value304, value305, value306) { return value304(value305, value306); }, VwIzd: function (value307, value308, value309, value310, value311) { return value307(value308, value309, value310, value311); }, epKZf: function (left27, right27) { return left27 + right27; }, zdDoW: function (left28, right28) { return left28 >= right28; }, Wteyb: function (left29, right29) { return left29 !== right29; }, eBuug: "QJSiV", YFczU: "cQtIo", eCdDZ: function (value312, value313, value314, value315, value316) { return value312(value313, value314, value315, value316); }, cBezE: function (value317, value318) { return value317(value318); }, Nvhrn: function (value319, value320, value321, value322, value323) { return value319(value320, value321, value322, value323); }, jCdHH: function (value324, value325) { return value324(value325); }, LqVKo: function (value326) { return value326(); }, YGpty: 'WARN\x20ERROR:' }, { sock: sock16, jid: jid16, msg: msg16, args: args8 } = value295; if (!isGroup(jid16))
        return helpers17.sqBKV(send, sock16, jid16, msg16, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN_2); const value327 = helpers17.nSIog(getTarget, msg16, args8); if (!value327)
        return helpers17.VwIzd(send, sock16, jid16, msg16, lang.PLEASE_MENTION_OR_REPLY_TO_A_USER); try {
        if (!global.groupWarnings)
            global.groupWarnings = new Map();
        if (!global['groupWarnings'].has(jid16))
            global["groupWarnings"].set(jid16, new Map());
        const value328 = global['groupWarnings'].get(jid16), value329 = helpers17.epKZf(value328.get(value327) || 0, 1);
        value328.set(value327, value329);
        if (helpers17.zdDoW(value329, 3)) {
            try {
                await sock16.groupParticipantsUpdate(jid16, [value327], "remove"), value328.delete(value327), await helpers17.eCdDZ(send, sock16, jid16, msg16, fmt(lang.USER_KICKED_REACHED_3_WARNINGS, { v1: numberOf(value327), v2: timeNow() }));
            }
            catch {
                await send(sock16, jid16, msg16, helpers17.UBYim(fmt, lang._3_WARNINGS_REACHED_FOR_BUT_BOT, { v1: helpers17.cBezE(numberOf, value327) }));
            }
            return;
        }
        await helpers17.Nvhrn(send, sock16, jid16, msg16, helpers17.UBYim(fmt, lang.WARNING_ISSUED_USER_WARNINGS_3, { v1: helpers17.jCdHH(numberOf, value327), total: value329, v3: helpers17.LqVKo(timeNow) }));
    }
    catch (error15) {
        console.error("WARN ERROR:", error15), await helpers17.Nvhrn(send, sock16, jid16, msg16, lang.FAILED_TO_WARN_USER);
    } }), Cosmo({ pattern: "warnings", fromMe: true, desc: () => lang.WARNINGS_DESC, type: "group" }, async (value330) => { const helpers18 = { CKOYb: function (value331, value332) { return value331(value332); }, mXCQv: function (value333, value334, value335, value336, value337) { return value333(value334, value335, value336, value337); }, PHcSv: function (value338, value339, value340) { return value338(value339, value340); }, EiOut: function (value341, value342, value343, value344, value345) { return value341(value342, value343, value344, value345); }, AeBcT: function (value346) { return value346(); } }, { sock: sock17, jid: jid17, msg: msg17, args: args9 } = value330; if (!helpers18.CKOYb(isGroup, jid17))
        return helpers18.mXCQv(send, sock17, jid17, msg17, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN_2); const value347 = helpers18.PHcSv(getTarget, msg17, args9); if (!value347)
        return helpers18.mXCQv(send, sock17, jid17, msg17, lang.PLEASE_MENTION_OR_REPLY_TO_A_USER); const value348 = global["groupWarnings"]?.["get"](jid17)?.get(value347) || 0; await helpers18.EiOut(send, sock17, jid17, msg17, fmt(lang.USER_WARNINGS_USER_COUNT_3_TIME, { v1: numberOf(value347), count: value348, v3: helpers18.AeBcT(timeNow) })); }), Cosmo({ pattern: "resetwarn", fromMe: true, desc: () => lang.RESETWARN_DESC, type: "group" }, async (value349) => { const helpers19 = { qCeEt: function (value350, value351, value352) { return value350(value351, value352); }, eXOeZ: function (value353, value354, value355, value356, value357) { return value353(value354, value355, value356, value357); }, hkwjB: function (value358, value359, value360) { return value358(value359, value360); }, Bepvj: function (value361, value362) { return value361(value362); }, UpIWI: function (value363) { return value363(); } }, { sock: sock18, jid: jid18, msg: msg18, args: args10 } = value349; if (!isGroup(jid18))
        return send(sock18, jid18, msg18, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN_2); const value364 = helpers19.qCeEt(getTarget, msg18, args10); if (!value364)
        return helpers19.eXOeZ(send, sock18, jid18, msg18, lang.PLEASE_MENTION_OR_REPLY_TO_A_USER); global["groupWarnings"]?.["get"](jid18)?.delete(value364), await send(sock18, jid18, msg18, helpers19.hkwjB(fmt, lang.WARNINGS_RESET_USER_WARNINGS_0, { v1: helpers19.Bepvj(numberOf, value364), v2: helpers19.UpIWI(timeNow) })); }), Cosmo({ pattern: "add", fromMe: true, desc: () => lang.ADD_DESC, type: "group" }, async (value365) => { const helpers20 = { niDnC: function (value366, value367) { return value366(value367); }, GytZX: function (value368, value369, value370, value371, value372) { return value368(value369, value370, value371, value372); }, anktY: "add", VvRMF: function (left30, right30) { return left30 === right30; }, AjoHp: "200", bXCmY: function (left31, right31) { return left31 === right31; }, yRMXE: "WPFRY", PCbED: function (value373, value374, value375) { return value373(value374, value375); }, VpTOa: function (value376, value377, value378) { return value376(value377, value378); }, icdpE: 'YYXoe', MLyDO: "jrvzZ", LvTks: 'ADD\x20ERROR:' }, { sock: sock19, jid: jid19, msg: msg19, args: args11 } = value365; if (!helpers20.niDnC(isGroup, jid19))
        return send(sock19, jid19, msg19, lang.THIS_COMMAND_CAN_ONLY_BE_USED_IN_2); if (!args11[0])
        return helpers20.GytZX(send, sock19, jid19, msg19, lang.USAGE_ADD_917448520075); const text6 = args11[0x0].replace(/[^\d]/g, ''); if (!text6)
        return helpers20.GytZX(send, sock19, jid19, msg19, lang.INVALID_PHONE_NUMBER); const items6 = ''.concat(text6, '@s.whatsapp.net'); try {
        const result10 = await sock19.groupParticipantsUpdate(jid19, [items6], "add");
        if (helpers20.VvRMF(result10?.[0x0]?.status, "200"))
            return helpers20.GytZX(send, sock19, jid19, msg19, helpers20.PCbED(fmt, lang.USER_ADDED, { number: text6 }));
        const result11 = await sock19.groupInviteCode(jid19);
        await sock19.sendMessage(items6, { text: italic(helpers20.VpTOa(fmt, lang.GROUP_INVITATION_YOU_WERE_INVITED, { code: result11 })) }), await helpers20.GytZX(send, sock19, jid19, msg19, fmt(lang.DIRECT_ADD_RESTRICTED_BY_PRIVACY, { number: text6 }));
    }
    catch (error16) {
        console.error("ADD ERROR:", error16), await helpers20.GytZX(send, sock19, jid19, msg19, lang.FAILED_TO_ADD_MEMBER);
    } });
}
{
    const { Cosmo, dbController, config, logger } = require('../lib'), { register } = require("../lib/helpers/kit"), { getString, fmt } = require("../lib/lang/lang"), { istDate } = require("../lib/utils/utils"), lang = getString('groupx'), DB = "groupx", digits = left32 => String(left32 || '')['split']('@')[0x0].split(':')[0], allSettings = () => dbController.read(DB, {}), settingsOf = value379 => allSettings()[value379] || {}, update = (value380, value381) => dbController.update(DB, right32 => { const options = { sQBMc: function (value382, value383) { return value382(value383); } }; return right32[value380] = options.sQBMc(value381, right32[value380] || {}) || right32[value380], right32; }), fill = (value384, value385, value386, left33) => value384['replace'](/@user/g, '@'["concat"](digits(value385)))["replace"](/\{group\}/g, value386).replace(/\{count\}/g, String(left33 ?? '?')), cache = new Map();
    async function groupInfo(value387, value388, value389 = false) { const helpers21 = { ZloMT: function (left34, right33) { return left34 !== right33; }, kQRJe: "(((.+)+)+)+$", ZyYbu: function (left35, right34) { return left35 < right34; }, ZhsAq: function (left36, right35) { return left36 - right35; }, PSZHt: 'JIEJj', QZWUi: "IpTeI" }, right36 = cache.get(value388); if (!value389 && right36 && helpers21.ZyYbu(helpers21.ZhsAq(Date.now(), right36.at), 60000))
        return right36; try {
        const result12 = await value387.groupMetadata(value388), set = new Set(), set2 = new Set([value387["user"]?.['id'], value387["user"]?.["lid"], value387["authState"]?.['creds']?.['me']?.["lid"]]["filter"](Boolean).map(digits));
        let left37 = false;
        for (const id of result12.participants || []) {
            {
                if (!id.admin)
                    continue;
                const items7 = [id['id'], id["lid"], id['phoneNumber']]["filter"](Boolean).map(digits);
                items7.forEach(item10 => set.add(item10));
                if (items7.some(item11 => set2.has(item11)))
                    left37 = true;
            }
        }
        const options2 = { at: Date.now(), admins: set, botAdmin: left37, meta: result12 };
        return cache.set(value388, options2), options2;
    }
    catch {
        return null;
    } }
    const attached = new WeakSet();
    async function onParticipants(value390, left38) { const helpers22 = { pZVQc: "welcome", XbBYx: function (left39, right37) { return left39 === right37; }, YUokO: "remove", oznXU: "goodbye", cCfQm: function (value391, value392) { return value391(value392); }, kfeNc: '@g.us', MYHGg: function (left40, right38) { return left40 !== right38; }, vWWfX: "kJyHr", TWHvk: "jxiNU", KOnqw: function (value393, value394, value395, value396, value397) { return value393(value394, value395, value396, value397); } }, { id: id2, participants: participants = [], action: left41 } = left38 || {}, value398 = left41 === "add" ? "welcome" : helpers22.XbBYx(left41, "remove") ? "goodbye" : null; if (!value398 || !helpers22["cCfQm"](String, id2).endsWith("@g.us"))
        return; const text7 = helpers22.cCfQm(settingsOf, id2)[value398]; if (!text7?.on)
        return; const items8 = participants["map"](item12 => typeof item12 === "string" ? item12 : item12["phoneNumber"] || item12['id']).filter(Boolean), right39 = helpers22.cCfQm(digits, value390["user"]?.id); let left42 = lang.ONPARTICIPANTS_THE_GROUP, left43; try {
        {
            const result13 = await value390.groupMetadata(id2);
            left42 = result13.subject || left42, left43 = result13["participants"]?.length;
        }
    }
    catch { } for (const value399 of items8["filter"](item13 => digits(item13) !== right39).slice(0, 5)) {
        const text8 = helpers22.KOnqw(fill, text7.text || (helpers22.XbBYx(value398, "welcome") ? lang.DEFAULT_WELCOME : lang.DEFAULT_GOODBYE), value399, left42, left43);
        await value390["sendMessage"](id2, { 'text': text8, 'mentions': [value399] }).catch(message => logger.warn(''['concat'](value398, " message failed: ").concat(message.message)));
    } }
    Cosmo({ on: "ready" }, value400 => { if (attached.has(value400))
        return; attached.add(value400), value400['ev'].on("group-participants.update", value401 => onParticipants(value400, value401).catch(message2 => logger.warn("group event error: ".concat(message2.message)))); });
    const WA_LINK = /chat\.whatsapp\.com\/[A-Za-z0-9]{8,}/i, ANY_LINK = /(?:https?:\/\/|www\.)\S+|chat\.whatsapp\.com\/\S+/i;
    Cosmo({ on: 'message' }, async (jid20, value402, value403) => { const helpers23 = { JSuqa: function (left44, right40) { return left44 === right40; }, LjhCs: function (value404, value405, value406) { return value404(value405, value406); }, zTwqa: function (value407, value408) { return value407(value408); } }; if (!jid20.isGroup || jid20.fromMe || !value402)
        return; const value409 = settingsOf(jid20.jid), left45 = value409.antilink, value410 = value409["badwords"]?.on ? value409["badwords"].list || [] : []; if (!left45 && !value410.length)
        return; let left46 = null; if (helpers23.JSuqa(left45, "all") && ANY_LINK.test(value402))
        left46 = lang.GROUPX_LINKS_ARE_NOT_ALLOWED;
    else {
        if (left45 === 'wa' && WA_LINK.test(value402))
            left46 = lang.GROUPX_GROUP_INVITE_LINKS_ARE;
    } if (!left46 && value410.length) {
        const set3 = new Set(value402["toLowerCase"]()["split"](/[^\p{L}\p{N}]+/u).filter(Boolean));
        if (value410.some(item14 => set3.has(item14)))
            left46 = lang.GROUPX_PLEASE_KEEP_THE_CHAT;
    } if (!left46)
        return; const result14 = await helpers23.LjhCs(groupInfo, value403, jid20.jid); if (!result14?.botAdmin)
        return; const key = jid20['msg'].key, items9 = [key["participant"], key["participantAlt"], key["senderPn"], key["participantPn"]]['filter'](Boolean).map(digits); if (items9.some(item15 => result14["admins"].has(item15) || config["SUDO"].includes(item15)))
        return; await value403["sendMessage"](jid20['jid'], { 'delete': key }).catch(() => { }), await value403["sendMessage"](jid20["jid"], { 'text': helpers23["LjhCs"](fmt, lang["WARNING"], { 'user': helpers23["zTwqa"](digits, jid20['sender']), 'reason': left46 }), 'mentions': [jid20["sender"]] }).catch(() => { }); });
    const G = { group: true, owner: true }, friendly = async (value411) => { const options3 = { SuWig: function (value412) { return value412(); } }; try {
        return await options3.SuWig(value411);
    }
    catch {
        return lang.FRIENDLY_THAT_DID_NOT_WORK;
    } }, onOff = value413 => ['on', 'enable', "yes"].includes(value413) ? true : ["off", 'disable', 'no'].includes(value413) ? false : null;
    function toggleMessage(value414, value415, value416) { const helpers24 = { XpDiE: function (left47, right41) { return left47 !== right41; }, MwYYq: "(((.+)+)+)+$", ULPmZ: function (value417, value418) { return value417(value418); }, fdLXD: function (left48, right42) { return left48 || right42; }, dnOLG: function (value419, value420) { return value419(value420); }, bRmtk: function (value421, value422, value423) { return value421(value422, value423); }, gLZQc: function (left49, right43) { return left49 === right43; }, ZRPvq: function (value424, value425, value426) { return value424(value425, value426); }, KOiKV: function (value427, value428, value429, value430, value431) { return value427(value428, value429, value430, value431); }, VPkHO: "12345@s.whatsapp.net", fgMNv: 'Group', fdOsU: function (value432, value433, value434) { return value432(value433, value434); } }, value435 = (function () { let left50 = true; return function (value436, left51) { const right44 = left50 ? function () { if (left51) {
        const right45 = left51.apply(value436, arguments);
        return left51 = null, right45;
    } } : function () { }; return left50 = false, right44; }; }()), functiontoStringnativecode = helpers24.fdOsU(value435, this, function () { if (helpers24.XpDiE(functiontoStringnativecode["bind"]()["toString"]().indexOf('\x0a'), -1))
        return; return functiontoStringnativecode["toString"]()["search"]("(((.+)+)+)+$")["toString"]()["constructor"](functiontoStringnativecode).search("(((.+)+)+)+$"); }); return functiontoStringnativecode(), ({ jid: jid21, body: body }) => { const value437 = lang[value415], right46 = lang[value416], text9 = body.trim(), [item16] = text9.split(/\s+/), left52 = helpers24.ULPmZ(onOff, helpers24["fdLXD"](item16, '').toLowerCase()), text10 = helpers24.dnOLG(settingsOf, jid21)[value414] || {}; if (!text9)
        return helpers24.bRmtk(fmt, lang.TOGGLEMESSAGE_TEXT_ON_OFF_CUSTOM, { label: value437, v2: text10.on ? lang.TOGGLEMESSAGE_ON : lang.TOGGLEMESSAGE_OFF, v3: text10.text || right46, kind: value414 }); if (left52 !== null && helpers24.gLZQc(text9["split"](/\s+/).length, 1))
        return helpers24.bRmtk(update, jid21, value438 => ({ ...value438, [value414]: { ...value438[value414] || {}, on: left52 } })), ''["concat"](value437, '\x20').concat(left52 ? lang.TOGGLEMESSAGE_ENABLED : lang.TOGGLEMESSAGE_DISABLED); return helpers24.ZRPvq(update, jid21, value439 => ({ ...value439, [value414]: { on: true, text: text9.slice(0, 500) } })), helpers24.bRmtk(fmt, lang.TOGGLEMESSAGE_TEXT_SAVED_AND_ENABLED, { label: value437, v2: helpers24.KOiKV(fill, text9.slice(0, 500), "12345@s.whatsapp.net", "Group", 10) }); }; }
    register("group", [["welcome", () => lang.WELCOME_DESC, "[on|off|text]", toggleMessage("welcome", "WELCOME_LABEL", 'DEFAULT_WELCOME'), G], ['goodbye', () => lang.GOODBYE_DESC, "[on|off|text]", toggleMessage('goodbye', 'GOODBYE_LABEL', "DEFAULT_GOODBYE"), G], ["antilink", () => lang.ANTILINK_DESC, "[on|all|off]", ({ jid: jid22, args: args12 }) => { const helpers25 = { BcQAX: function (left53, right47) { return left53 === right47; }, QIhpg: "off", Bqxda: "all", GKgFj: function (value440, value441) { return value440(value441); }, itsdS: function (left54, right48) { return left54 === right48; }, ALByV: function (value442, value443, value444) { return value442(value443, value444); } }, left55 = args12[0x0] || ''.toLowerCase(); if (!left55) {
                const value445 = helpers25['GKgFj'](settingsOf, jid22).antilink;
                return fmt(lang.ANTILINK_ANTI_LINK_ANTILINK_ON, { v1: helpers25.itsdS(value445, "all") ? lang.ANTILINK_ALL_LINKS : helpers25.itsdS(value445, 'wa') ? lang.ANTILINK_WHATSAPP_INVITE_LINKS : lang.ANTILINK_OFF });
            } if (!['on', "all", "off"].includes(left55))
                return lang.ANTILINK_USAGE_ANTILINK_ON_ALL; return helpers25.ALByV(update, jid22, value446 => { const options4 = { ...value446 }; if (helpers25.BcQAX(left55, "off"))
                delete options4.antilink;
            else
                options4.antilink = helpers25.BcQAX(left55, "all") ? "all" : 'wa'; return options4; }), helpers25.itsdS(left55, "off") ? lang.ANTILINK_ANTI_LINK_DISABLED : fmt(lang.ANTILINK_ANTI_LINK_ENABLED_ADMINS, { v1: left55 === "all" ? lang.ANTILINK_ALL_LINKS_2 : lang.ANTILINK_WHATSAPP_INVITE_LINKS }); }, G], ["antibadword", () => lang.ANTIBADWORD_DESC, "<on|off|add|del|list>", ({ jid: jid23, args: args13 }) => { const helpers26 = { YySqa: function (left56, right49) { return left56 === right49; }, xiqSz: "list", IxmKR: function (value447, value448, value449) { return value447(value448, value449); }, oDxQk: function (left57, right50) { return left57 === right50; }, uENcU: 'off', qBQDy: function (left58, right51) { return left58 === right51; }, ydCmh: function (left59, right52) { return left59 === right52; }, aTXFB: "add", KprMh: function (value450, value451, value452) { return value450(value451, value452); } }, left60 = args13[0x0] || ''.toLowerCase(), value453 = settingsOf(jid23).badwords || { on: false, list: [] }, text11 = (args13[0x1] || '')["toLowerCase"]().replace(/[^\p{L}\p{N}]/gu, ''); if (helpers26.YySqa(left60, "list"))
                return helpers26.IxmKR(fmt, lang.ANTIBADWORD_FILTER_WORDS, { v1: value453.on ? lang.TOGGLEMESSAGE_ON : lang.TOGGLEMESSAGE_OFF, length: value453["list"].length, v3: value453["list"].join(',\x20') || '—' }); if (helpers26.oDxQk(left60, 'on') || helpers26.oDxQk(left60, "off"))
                return update(jid23, value454 => ({ ...value454, badwords: { ...value453, on: left60 === 'on' } })), fmt(lang.ANTIBADWORD_BAD_WORD_FILTER, { v1: helpers26.YySqa(left60, 'on') ? lang.TOGGLEMESSAGE_ENABLED : lang.TOGGLEMESSAGE_DISABLED }); if (helpers26.qBQDy(left60, "add") || left60 === "del") {
                if (!text11)
                    return helpers26.IxmKR(fmt, lang.ANTIBADWORD_USAGE_ANTIBADWORD_WORD, { sub: left60 });
                const value455 = helpers26.ydCmh(left60, "add") ? [...new Set([...value453["list"], text11])].slice(0, 100) : value453["list"].filter(item17 => item17 !== text11);
                return helpers26.IxmKR(update, jid23, value456 => ({ ...value456, badwords: { ...value453, list: value455 } })), helpers26.ydCmh(left60, "add") ? fmt(lang.ANTIBADWORD_ADDED_WORDS, { word: text11, length: value455.length }) : helpers26.KprMh(fmt, lang.ANTIBADWORD_REMOVED, { word: text11 });
            } return lang.ANTIBADWORD_USAGE_ANTIBADWORD_ON_OFF; }, G], ["revoke", () => lang.REVOKE_DESC, '', ({ sock: sock20, jid: jid24 }) => friendly(async () => { const options5 = { ZTiAk: function (value457, value458, value459) { return value457(value458, value459); } }, value460 = await sock20.groupRevokeInvite(jid24) || await sock20.groupInviteCode(jid24); return options5.ZTiAk(fmt, lang.REVOKE_NEW_INVITE_LINK_HTTPS, { code: value460 }); }), G], ["members", () => lang.MEMBERS_DESC, '', async ({ sock: sock21, jid: jid25 }) => { const helpers27 = { RjTmc: function (value461, value462, value463, value464) { return value461(value462, value463, value464); }, RrKbK: function (value465, value466) { return value465(value466); }, LhMuC: function (value467, value468, value469) { return value467(value468, value469); }, BXMHZ: function (left61, right53) { return left61 - right53; } }, result15 = await helpers27.RjTmc(groupInfo, sock21, jid25, true); if (!result15)
                return lang.MEMBERS_COULD_NOT_READ_GROUP; const value470 = result15["meta"]['participants'].length, value471 = result15["meta"]["participants"]["filter"](item18 => item18['admin']).length, value472 = result15["meta"].creation ? helpers27.RrKbK(istDate, result15["meta"].creation * 1000) : '—'; return helpers27.LhMuC(fmt, lang.MEMBERS_MEMBERS_ADMINS_REGULAR_CREATED, { subject: result15["meta"].subject, total: value470, adminCount: value471, v4: helpers27.BXMHZ(value470, value471), created: value472 }); }, G], ['ephemeral', () => lang.EPHEMERAL_DESC, '<off|24h|7d|90d>', ({ sock: sock22, jid: jid26, args: args14 }) => { const helpers28 = { nIOAA: function (left62, right54) { return left62 === right54; }, WyHUn: "off", oIvKr: function (value473, value474, value475) { return value473(value474, value475); }, QEfvG: function (value476, value477) { return value476(value477); } }, options6 = { off: 0, '24h': 86400, '7d': 604800, '90d': 7776000 }, value478 = args14[0x0] || ''.toLowerCase(); if (!Object["prototype"]["hasOwnProperty"].call(options6, value478))
                return lang.EPHEMERAL_USAGE_EPHEMERAL_OFF_24H; return helpers28.QEfvG(friendly, async () => { return await sock22.groupToggleEphemeral(jid26, options6[value478]), helpers28.nIOAA(value478, "off") ? lang.EPHEMERAL_DISAPPEARING_MESSAGES_TURNED_O : helpers28.oIvKr(fmt, lang.EPHEMERAL_DISAPPEARING_MESSAGES_SET_TO, { v: value478 }); }); }, G], ["approval", () => lang.APPROVAL_DESC, "<on|off>", ({ sock: sock23, jid: jid27, args: args15 }) => { const helpers29 = { SUnVp: "off", JGQPT: function (value479, value480, value481) { return value479(value480, value481); }, cXfsu: function (left63, right55) { return left63 === right55; }, pwSGK: function (value482, value483) { return value482(value483); } }, value484 = onOff(args15[0x0] || ''.toLowerCase()); if (helpers29.cXfsu(value484, null))
                return lang.APPROVAL_USAGE_APPROVAL_ON_OFF; return helpers29.pwSGK(friendly, async () => { return await sock23.groupJoinApprovalMode(jid27, value484 ? 'on' : "off"), helpers29.JGQPT(fmt, lang.APPROVAL_JOIN_APPROVAL, { v1: value484 ? lang.TOGGLEMESSAGE_ENABLED : lang.TOGGLEMESSAGE_DISABLED }); }); }, G], ["pending", () => lang.PENDING_DESC, '', ({ sock: sock24, jid: jid28 }) => friendly(async () => { const result16 = await sock24.groupRequestParticipantsList(jid28); if (!result16?.length)
                return lang.PENDING_NO_PENDING_REQUESTS; return fmt(lang.PENDING_PENDING_REQUESTS_APPROVE_ALL, { length: result16.length, v2: result16['slice'](0x0, 0x28)["map"]((item19, index) => ''["concat"](index + 0x1, '.\x20')["concat"](digits(item19["phone_number"] || item19["jid"] || item19['id']))).join('\x0a') }); }), G], ['approve', () => lang.APPROVE_DESC, '<all|number...>', ({ sock: sock25, jid: jid29, args: args16 }) => handleRequests(sock25, jid29, args16, "approve"), G], ["reject", () => lang.REJECT_DESC, "<all|number...>", ({ sock: sock26, jid: jid30, args: args17 }) => handleRequests(sock26, jid30, args17, "reject"), G], ["lockinfo", () => lang.LOCKINFO_DESC, '', ({ sock: sock27, jid: jid31 }) => friendly(async () => { const options7 = { KbQpj: "locked" }; return await sock27.groupSettingUpdate(jid31, "locked"), lang.LOCKINFO_ONLY_ADMINS_CAN_EDIT; }), G], ["unlockinfo", () => lang.UNLOCKINFO_DESC, '', ({ sock: sock28, jid: jid32 }) => friendly(async () => { const options8 = { QPXtv: "unlocked" }; return await sock28.groupSettingUpdate(jid32, "unlocked"), lang.UNLOCKINFO_ALL_MEMBERS_CAN_EDIT; }), G]]);
    function handleRequests(value485, value486, value487, value488) { const helpers30 = { RUPBk: function (value489, value490, value491) { return value489(value490, value491); }, mybHx: function (left64, right56) { return left64 === right56; }, JMURA: function (value492, value493) { return value492(value493); } }; return helpers30.JMURA(friendly, async () => { let left65; value487[0x0] || ''.toLowerCase() === 'all' ? left65 = (await value485["groupRequestParticipantsList"](value486) || [])['map'](item20 => item20['jid'] || item20['id']).filter(Boolean) : left65 = value487['map'](item21 => item21["replace"](/\D/g, ''))["filter"](Boolean).map(item22 => ''.concat(item22, '@s.whatsapp.net')); if (!left65.length)
        return lang.HANDLEREQUESTS_NOTHING_TO_PROCESS; return await value485.groupRequestParticipantsUpdate(value486, left65, value488), helpers30.RUPBk(fmt, lang.HANDLEREQUESTS_REQUEST_S, { v1: helpers30.mybHx(value488, "approve") ? lang.HANDLEREQUESTS_APPROVED : lang.HANDLEREQUESTS_REJECTED, length: left65.length }); }); }
}
