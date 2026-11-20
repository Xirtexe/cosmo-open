'use strict';
const __L = () => require("../lib/lang/lang"), LX = new Proxy({}, { get: (value, value2) => typeof value2 === "string" ? __L().getString("x_owner")[value2] : undefined }), __fmt = (...value3) => __L().fmt(...value3);
{
    const { getString, fmt } = require("../lib/lang/lang"), lang = getString("owner"), LIB = require('../lib'), { Cosmo, mode } = LIB, dbController = LIB.dbController || require("../lib/database/database").dbController, fs = require('fs'), path = require('path'), BOT_NAME = process.env.BOT_NAME || "Cosmo-Bot", italic = value4 => String(value4)["split"]('\x0a')["map"](item => { const value5 = item["trim"](); if (!value5)
        return ''; return /https?:\/\//["test"](value5) ? value5 : '_'['concat'](value5, '_'); }).join('\x0a'), send = (value6, value7, quoted, value8, value9 = {}) => value6.sendMessage(value7, { text: italic(value8), ...value9 }, { quoted: quoted }), loadVars = () => dbController.read("variables", {}), saveVars = value10 => dbController.write('variables', value10);
    try {
        for (const [k, v] of Object.entries(loadVars() || {})) {
            if (process.env[k] === undefined)
                process.env[k] = String(v);
        }
    }
    catch { }
    const { persistVar, platformDel, PLATFORM_LABEL } = require('../lib/database/database'), baileys = require("@whiskeysockets/baileys"), { downloadContentFromMessage, jidNormalizedUser } = baileys;
    let sharp;
    try {
        sharp = require("sharp");
    }
    catch { }
    const TARGET_SIDE = 640;
    function unwrap(value11) { const options = { NrdjG: function (left, right) { return left < right; } }; let left2 = value11; for (let value12 = 0; options.NrdjG(value12, 5) && left2; value12++) {
        const right2 = left2["ephemeralMessage"]?.message || left2["viewOnceMessage"]?.message || left2["viewOnceMessageV2"]?.message || left2["documentWithCaptionMessage"]?.message;
        if (!right2)
            break;
        left2 = right2;
    } return left2 || {}; }
    function findImage(message) { const options2 = { zzisN: function (value13, value14) { return value13(value14); }, peeBc: "image/", sNLHb: "document" }, mediaMessage = unwrap(message.message), left3 = mediaMessage["extendedTextMessage"]?.contextInfo || mediaMessage['imageMessage']?.contextInfo || null, items = []; if (left3 && left3.quotedMessage)
        items.push(options2.zzisN(unwrap, left3.quotedMessage)); items.push(mediaMessage); for (const mediaMessage2 of items) {
        if (mediaMessage2.imageMessage)
            return { node: mediaMessage2.imageMessage, type: "image" };
        if (mediaMessage2.documentMessage && options2['zzisN'](String, mediaMessage2["documentMessage"]['mimetype'] || '').startsWith("image/"))
            return { node: mediaMessage2.documentMessage, type: "document" };
    } return null; }
    async function buildProfileImage(value15, value16) { const helpers = { smbEN: function (value17, value18) { return value17(value18); }, dzeEb: function (value19, value20, value21) { return value19(value20, value21); }, GuYNy: "MISSING_SHARP", QHqrV: function (value22) { return value22(); }, DkZsU: function (left4, right3) { return left4 === right3; }, WrGED: function (left5, right4) { return left5 !== right4; }, UJZMV: "OVIhc", oCjjw: "lanczos3", dvMIN: "raw", VweNe: function (value23) { return value23(); }, YrPmf: function (left6, right5) { return left6 >= right5; }, LYSJw: function (left7, right6) { return left7 > right6; }, wTlVG: function (left8, right7) { return left8 === right7; }, dvSlU: 'crop', bOriE: function (left9, right8) { return left9 === right8; }, oxSkM: "YRfYj", IPBKp: "centre", ZQsIM: "contain" }; if (!sharp)
        throw new Error("MISSING_SHARP"); const helper = () => sharp(value15, { 'failOn': "none" }).rotate(), { width: value24, height: value25 } = await helpers["QHqrV"](helper).metadata(); if (!value24 || !value25)
        throw new Error("INVALID_IMAGE"); const value26 = Math.min(Math.max(value24, value25), TARGET_SIDE); if (helpers.DkZsU(value24, value25)) {
        return helpers["QHqrV"](helper)['resize'](value26, value26, { 'kernel': "lanczos3" })["jpeg"]({ 'quality': 0x5f }).toBuffer();
    } if (helpers.DkZsU(value16, "raw"))
        return helpers['VweNe'](helper)["resize"]({ 'width': helpers["YrPmf"](value24, value25) ? value26 : undefined, 'height': helpers["LYSJw"](value25, value24) ? value26 : undefined, 'withoutEnlargement': true, 'kernel': "lanczos3" })['jpeg']({ 'quality': 0x5f }).toBuffer(); if (helpers.wTlVG(value16, "crop")) {
        return helpers['VweNe'](helper)["resize"](value26, value26, { 'fit': 'cover', 'position': "centre", 'kernel': 'lanczos3' })["jpeg"]({ 'quality': 0x5f }).toBuffer();
    } return helpers["VweNe"](helper)["resize"](value26, value26, { 'fit': "contain", 'background': { 'r': 0x0, 'g': 0x0, 'b': 0x0, 'alpha': 0x0 }, 'kernel': "lanczos3" })["png"]({ 'compressionLevel': 0x9 }).toBuffer(); }
    Cosmo({ pattern: "setvar", fromMe: true, desc: () => lang.SETVAR_DESC, type: "owner" }, async (value27) => { const helpers2 = { LrucK: function (value28, value29, value30) { return value28(value29, value30); }, RoneT: "VVWcQ", WgJra: function (value31, value32, value33, value34, value35) { return value31(value32, value33, value34, value35); }, PzQzD: function (left10, right9) { return left10 + right9; }, HiJCr: function (value36, value37, value38) { return value36(value37, value38); }, KNkzl: function (value39, value40, value41) { return value39(value40, value41); } }, { sock: sock, jid: jid, msg: msg, args: args } = value27, text = (args || [])["join"]('\x20').trim(), left11 = text.indexOf('='); if (left11 === -1) {
        return helpers2.WgJra(send, sock, jid, msg, lang.USAGE_SETVAR_KEY_VALUE_EXAMPLE);
    } const text2 = text["slice"](0x0, left11).trim(), text3 = text["slice"](helpers2["PzQzD"](left11, 0x1)).trim(); if (!/^[A-Za-z0-9_.-]{1,50}$/.test(text2))
        return helpers2.WgJra(send, sock, jid, msg, lang.INVALID_VARIABLE_KEY_FORMAT); const result = await helpers2.HiJCr(persistVar, text2, text3); await send(sock, jid, msg, helpers2.KNkzl(fmt, lang.VARIABLE_SAVED, { key: text2, val: text3 }) + result); }), Cosmo({ pattern: "getvar", fromMe: true, desc: () => lang.GETVAR_DESC, type: 'owner' }, async (value42) => { const helpers3 = { eCJFt: function (value43) { return value43(); }, AqaCC: function (value44, value45, value46) { return value44(value45, value46); } }, { sock: sock2, jid: jid2, msg: msg2, args: args2 } = value42, key = (args2 || [])[0x0] || ''.trim(); if (!key)
        return send(sock2, jid2, msg2, lang.USAGE_GETVAR_KEY); const value47 = helpers3.eCJFt(loadVars) || {}, left12 = value47[key] ?? process.env[key]; if (left12 === undefined)
        return send(sock2, jid2, msg2, helpers3.AqaCC(fmt, lang.VARIABLE_NOT_FOUND, { key: key })); await send(sock2, jid2, msg2, ''['concat'](key, '\x20=\x20').concat(left12)); }), Cosmo({ pattern: "delvar", fromMe: true, desc: () => lang.DELVAR_DESC, type: 'owner' }, async (value48) => { const helpers4 = { TCcXw: function (value49, value50, value51) { return value49(value50, value51); }, FIVpV: function (value52, value53) { return value52(value53); }, hoeri: function (value54, value55, value56, value57, value58) { return value54(value55, value56, value57, value58); }, IUpUP: function (value59, value60, value61) { return value59(value60, value61); }, KJpCo: function (value62, value63, value64) { return value62(value63, value64); }, urfNG: function (value65) { return value65(); }, cgHCK: function (left13, right10) { return left13 === right10; }, VAprg: function (left14, right11) { return left14 === right11; }, vXAVl: function (left15, right12) { return left15 !== right12; }, EqYRk: "VjNrI", pKFkW: function (value66, value67) { return value66(value67); }, TUdGf: function (left16, right13) { return left16 === right13; }, tMUGb: "xsMDo", QOsvS: "wKOgv", kKLWm: "KFGVd", sBfAs: function (value68, value69) { return value68(value69); }, nGRSH: "OXyJw", KScZP: "[DELVAR PLATFORM ERROR]", rDVRR: function (value70, value71, value72) { return value70(value71, value72); }, iNJpC: function (left17, right14) { return left17 + right14; } }, { sock: sock3, jid: jid3, msg: msg3, args: args3 } = value48, key2 = (args3 || [])[0x0] || ''.trim(); if (!key2)
        return helpers4.hoeri(send, sock3, jid3, msg3, lang.USAGE_DELVAR_KEY); const value73 = helpers4.urfNG(loadVars) || {}; if (helpers4.cgHCK(value73[key2], undefined) && helpers4.VAprg(process.env[key2], undefined))
        return helpers4.hoeri(send, sock3, jid3, msg3, helpers4.IUpUP(fmt, lang.VARIABLE_DOES_NOT_EXIST, { key: key2 })); delete value73[key2], delete process.env[key2]; try {
        helpers4.pKFkW(saveVars, value73);
    }
    catch (error) {
        console.error("[DELVAR LOCAL ERROR]", error.message);
    } let text4 = ''; try {
        {
            const result2 = await helpers4.sBfAs(platformDel, key2);
            if (result2)
                text4 = __fmt(LX.DELVAR_REMOVED_PLATFORM, { platform: PLATFORM_LABEL[result2] });
        }
    }
    catch (error2) {
        console.error("[DELVAR PLATFORM ERROR]", error2.message), text4 = helpers4.rDVRR(__fmt, LX.DELVAR_PLATFORM_FAILED, { error: error2.message });
    } await helpers4.hoeri(send, sock3, jid3, msg3, helpers4.iNJpC(fmt(lang.DELETED_VARIABLE, { key: key2 }), text4)); }), Cosmo({ pattern: 'varlist', fromMe: true, desc: () => lang.VARLIST_DESC, type: "owner" }, async (value74) => { const helpers5 = { jJqvz: function (value75) { return value75(); }, tMrAj: function (value76, value77, value78, value79, value80) { return value76(value77, value78, value79, value80); }, dzmkH: function (value81, value82, value83, value84, value85) { return value81(value82, value83, value84, value85); }, RjqIG: function (value86, value87, value88) { return value86(value87, value88); } }, { sock: sock4, jid: jid4, msg: msg4 } = value74, value89 = helpers5.jJqvz(loadVars) || {}, value90 = Object.keys(value89); if (!value90.length)
        return helpers5.tMrAj(send, sock4, jid4, msg4, lang.NO_CUSTOM_VARIABLES_SAVED); const items2 = value90.map((item2, index) => ''["concat"](index + 0x1, '.\x20')["concat"](item2, " = ").concat(value89[item2])); await helpers5.dzmkH(send, sock4, jid4, msg4, helpers5.RjqIG(fmt, lang.STORED_VARIABLES, { v1: value90.length, v2: items2.join('\x0a') })); }), Cosmo({ pattern: "setpp", fromMe: true, desc: () => lang.SETPP_DESC, type: 'owner' }, async (value91) => { const helpers6 = { uKDgs: function (value92, value93) { return value92(value93); }, RrSsI: "sharp", Piipi: function (value94, value95, value96, value97, value98) { return value94(value95, value96, value97, value98); }, gbZts: "string", pWLTm: function (value99, value100) { return value99(value100); }, ymdte: function (left18, right15) { return left18 === right15; }, JeMDh: "full", hjUAx: "fit", vJCAT: 'raw', WLjkv: "crop", qCimZ: function (value101, value102) { return value101(value102); }, WmLCj: function (left19, right16) { return left19 !== right16; }, mDNHz: 'fSZlv', RzzPR: function (value103, value104, value105, value106, value107) { return value103(value104, value105, value106, value107); }, IloHl: function (value108, value109, value110) { return value108(value109, value110); }, oiDfh: function (left20, right17) { return left20 || right17; }, zGABm: function (left21, right18) { return left21 || right18; }, WhuHH: function (left22, right19) { return left22 === right19; }, ztAoe: 'ASmhh', WtdqC: function (value111, value112, value113) { return value111(value112, value113); }, geydA: function (value114, value115) { return value114(value115); }, IvcTL: function (left23, right20) { return left23 === right20; }, nemAh: function (left24, right21) { return left24 !== right21; }, DzSvx: "BLbOm", DVwhF: "pzJhq", ENpZP: "@s.whatsapp.net", BBHcI: 'set', ctBoK: "w:profile:picture", iowfj: "picture", rcMJn: "image", YCtSV: function (left25, right22) { return left25 !== right22; }, JiKuQ: 'MqXcP', tEVNb: function (value116, value117, value118, value119, value120) { return value116(value117, value118, value119, value120); }, RZbND: function (value121, value122, value123) { return value121(value122, value123); }, dsHQK: "[SETPP ERROR]" }, { sock: sock5, jid: jid5, msg: msg5, args: args4, body: body, prefix: left26 } = value91, value124 = Array.isArray(args4) && args4[0] || (typeof body === "string" ? body['trim']().split(/\s+/)[1] : '') || '', text5 = helpers6["pWLTm"](String, value124).toLowerCase(), value125 = helpers6.ymdte(text5, "full") || helpers6.ymdte(text5, "fit") ? "fit" : helpers6.ymdte(text5, "raw") ? "raw" : "crop", type = helpers6.qCimZ(findImage, msg5); if (!type) {
        return helpers6.RzzPR(send, sock5, jid5, msg5, helpers6.IloHl(fmt, lang.SET_BOT_PROFILE_PICTURE_REPLY_TO, { v1: helpers6.oiDfh(left26, '.'), v2: helpers6.zGABm(left26, '.'), v3: left26 || '.' }));
    } try {
        {
            const result3 = await helpers6.IloHl(downloadContentFromMessage, type.node, type.type), items3 = [];
            for await (const value126 of result3)
                items3.push(value126);
            const items4 = Buffer.concat(items3), result4 = await helpers6.WtdqC(buildProfileImage, items4, value125), value127 = helpers6.geydA(jidNormalizedUser, sock5["user"]?.id || '');
            if (helpers6.IvcTL(value125, "raw"))
                await sock5.query({ tag: 'iq', attrs: { to: "@s.whatsapp.net", type: "set", xmlns: "w:profile:picture" }, content: [{ tag: "picture", attrs: { type: "image" }, content: result4 }] });
            else {
                await sock5.updateProfilePicture(value127, result4);
            }
            return helpers6.tEVNb(send, sock5, jid5, msg5, helpers6.RZbND(fmt, lang.BOT_PROFILE_PICTURE_UPDATED_MODE, { v1: value125.toUpperCase() }));
        }
    }
    catch (error3) {
        return console.error("[SETPP ERROR]", error3), helpers6.RzzPR(send, sock5, jid5, msg5, fmt(lang.FAILED_TO_UPDATE_BOT_PROFILE, { v1: error3.message }));
    } }), Cosmo({ pattern: "restart", fromMe: true, desc: () => lang.RESTART_DESC, type: "owner" }, async (value128) => { const helpers7 = { VhREe: function (value129, value130, value131, value132, value133) { return value129(value130, value131, value132, value133); }, LBfDH: function (value134, value135, value136) { return value134(value135, value136); } }, { sock: sock6, jid: jid6, msg: msg6 } = value128; await helpers7.VhREe(send, sock6, jid6, msg6, lang.RESTARTING_COSMO_BOT_INSTANCE), helpers7.LBfDH(setTimeout, () => { process.exit(0); }, 1200); }), Cosmo({ pattern: "broadcast", fromMe: true, desc: () => lang.BROADCAST_DESC, type: "owner" }, async (value137) => { const helpers8 = { jtCvl: function (value138, value139, value140, value141, value142) { return value138(value139, value140, value141, value142); }, KMKUm: function (value143, value144, value145, value146, value147) { return value143(value144, value145, value146, value147); } }, { sock: sock7, jid: jid7, msg: msg7, args: args5 } = value137, text6 = args5["join"]('\x20').trim(); if (!text6)
        return helpers8.jtCvl(send, sock7, jid7, msg7, lang.USAGE_BROADCAST_MESSAGE); await helpers8.KMKUm(send, sock7, jid7, msg7, fmt(lang.BROADCAST_DISPATCHING, { message: text6 })); }), Cosmo({ pattern: "bcgroup", fromMe: true, desc: () => lang.BCGROUP_DESC, type: "owner" }, async (value148) => { const options3 = { YrATb: function (value149, value150, value151, value152, value153) { return value149(value150, value151, value152, value153); } }, { sock: sock8, jid: jid8, msg: msg8, args: args6 } = value148, text7 = args6["join"]('\x20').trim(); if (!text7)
        return send(sock8, jid8, msg8, lang.USAGE_BCGROUP_MESSAGE); await options3.YrATb(send, sock8, jid8, msg8, fmt(lang.GROUP_BROADCAST_INITIALIZED, { message: text7 })); }), Cosmo({ pattern: "join", fromMe: true, desc: () => lang.JOIN_DESC, type: "owner" }, async (value154) => { const helpers9 = { mcjym: function (value155, value156, value157, value158, value159) { return value155(value156, value157, value158, value159); }, YZboz: function (value160, value161, value162, value163, value164) { return value160(value161, value162, value163, value164); }, ETuax: function (value165, value166, value167) { return value165(value166, value167); } }, { sock: sock9, jid: jid9, msg: msg9, args: args7 } = value154, value168 = args7[0] || '', value169 = value168.match(/chat\.whatsapp\.com\/([0-9A-Za-z]{20,24})/); if (!value169)
        return helpers9.mcjym(send, sock9, jid9, msg9, lang.PLEASE_PROVIDE_A_VALID_WHATSAPP); try {
        await sock9.groupAcceptInvite(value169[1]), await send(sock9, jid9, msg9, lang.SUCCESSFULLY_JOINED_GROUP);
    }
    catch (error4) {
        await helpers9.YZboz(send, sock9, jid9, msg9, helpers9.ETuax(fmt, lang.FAILED_TO_JOIN_GROUP, { v1: error4.message }));
    } }), Cosmo({ pattern: "leave", fromMe: true, desc: () => lang.LEAVE_DESC, type: 'owner' }, async (value170) => { const options4 = { hkaDh: "@g.us", TLeKX: function (value171, value172, value173, value174, value175) { return value171(value172, value173, value174, value175); } }, { sock: sock10, jid: jid10, msg: msg10 } = value170; if (!jid10.endsWith("@g.us"))
        return options4.TLeKX(send, sock10, jid10, msg10, lang.CAN_ONLY_BE_USED_INSIDE_A_GROUP); await options4.TLeKX(send, sock10, jid10, msg10, lang.LEAVING_GROUP_GOODBYE), await sock10.groupLeave(jid10); }), Cosmo({ pattern: 'setmode', fromMe: true, desc: () => lang.SETMODE_DESC, type: "owner" }, async (value176) => { const helpers10 = { eGxRF: function (left27, right23) { return left27 > right23; }, KJTBx: function (value177, value178) { return value177(value178); }, VeEiU: function (left28, right24) { return left28 + right24; }, EShlU: "public", RMNeM: 'private', CSIzo: function (left29, right25) { return left29 === right25; }, XxErg: 'aEvtq', RDcCp: function (value179, value180, value181, value182, value183) { return value179(value180, value181, value182, value183); }, BNuiG: function (value184, value185, value186) { return value184(value185, value186); }, EXmgk: "MODE", JxTQR: function (value187, value188, value189, value190, value191) { return value187(value188, value189, value190, value191); } }, { sock: sock11, jid: jid11, msg: msg11, args: args8 } = value176, value192 = args8[0x0] || ''.toLowerCase(); if (!["public", "private"].includes(value192)) {
        return helpers10.RDcCp(send, sock11, jid11, msg11, lang.USAGE_SETMODE_PUBLIC_PRIVATE);
    } const result5 = await helpers10.BNuiG(persistVar, "MODE", value192); await helpers10.JxTQR(send, sock11, jid11, msg11, fmt(lang.BOT_MODE_UPDATED_TO, { v1: value192.toUpperCase() }) + result5); }), Cosmo({ pattern: "setprefix", fromMe: true, desc: () => lang.SETPREFIX_DESC, type: 'owner' }, async (value193) => { const helpers11 = { IarVO: function (value194, value195, value196, value197, value198) { return value194(value195, value196, value197, value198); }, wGpiL: function (value199, value200, value201) { return value199(value200, value201); }, EEkEy: function (left30, right26) { return left30 + right26; }, MchOi: function (value202, value203, value204) { return value202(value203, value204); } }, { sock: sock12, jid: jid12, msg: msg12, args: args9 } = value193, value205 = args9[0]; if (!value205)
        return helpers11.IarVO(send, sock12, jid12, msg12, lang.USAGE_SETPREFIX_NEW_PREFIX_NULL); const result6 = await helpers11.wGpiL(persistVar, "PREFIX", value205); await helpers11.IarVO(send, sock12, jid12, msg12, helpers11.EEkEy(helpers11.MchOi(fmt, lang.COMMAND_PREFIX_UPDATED_TO, { prefix: value205 }), result6)); });
    const { removeVar } = require("../lib/database/database");
    Cosmo({ pattern: "setping", fromMe: true, desc: () => LX.SET_THE_WORD_THE_PING, type: "owner" }, async (value206) => { const helpers12 = { uEZtD: function (value207, value208, value209, value210, value211) { return value207(value208, value209, value210, value211); }, owTqp: function (value212, value213, value214) { return value212(value213, value214); }, JXMZg: 'Cosmo', umFBJ: 'delete', meRTy: "default", biwls: function (value215, value216) { return value215(value216); }, yaZKI: "PING", FnoHs: function (value217, value218, value219) { return value217(value218, value219); }, vlJkY: function (value220, value221, value222) { return value220(value221, value222); } }, { sock: sock13, jid: jid13, msg: msg13, args: args10, prefix: left31 } = value206, text8 = (args10 || [])['join']('\x20').trim(), value223 = left31 || '.'; if (!text8)
        return helpers12.uEZtD(send, sock13, jid13, msg13, helpers12.owTqp(__fmt, LX.PING_SHOW, { value: process.env.PING || "Cosmo", p: value223 })); if (["reset", "delete", "default"].includes(text8.toLowerCase())) {
        const result7 = await helpers12.biwls(removeVar, "PING");
        return helpers12.uEZtD(send, sock13, jid13, msg13, helpers12.FnoHs(__fmt, LX.PING_RESET, { note: result7 }));
    } const result8 = await helpers12.vlJkY(persistVar, 'PING', text8); await helpers12.uEZtD(send, sock13, jid13, msg13, helpers12.vlJkY(__fmt, LX.PING_UPDATED, { value: text8, note: result8 })); }), Cosmo({ pattern: 'setcaption', fromMe: true, desc: () => LX.SET_THE_CAPTION_USED_ON, type: 'owner' }, async (value224) => { const helpers13 = { BgMrh: function (value225, value226, value227, value228, value229) { return value225(value226, value227, value228, value229); }, rWJbX: function (value230, value231, value232) { return value230(value231, value232); }, jfRNa: 'reset', pGGbJ: "delete", wOlea: 'default', cuagz: function (value233, value234, value235, value236, value237) { return value233(value234, value235, value236, value237); }, ZsICn: function (value238, value239, value240) { return value238(value239, value240); }, eAxcZ: function (value241, value242, value243, value244, value245) { return value241(value242, value243, value244, value245); } }, { sock: sock14, jid: jid14, msg: msg14, args: args11, prefix: left32 } = value224, text9 = (args11 || [])["join"]('\x20').trim(), value246 = left32 || '.'; if (!text9)
        return helpers13.BgMrh(send, sock14, jid14, msg14, helpers13.rWJbX(__fmt, LX.CAPTION_SHOW, { value: process.env.CAPTION || LX.DEFAULT_PAREN, p: value246 })); if (["reset", "delete", "default"].includes(text9.toLowerCase())) {
        const result9 = await removeVar("CAPTION");
        return helpers13.cuagz(send, sock14, jid14, msg14, helpers13.ZsICn(__fmt, LX.CAPTION_RESET, { note: result9 }));
    } const result10 = await persistVar('CAPTION', text9); await helpers13.eAxcZ(send, sock14, jid14, msg14, helpers13.rWJbX(__fmt, LX.CAPTION_UPDATED, { value: text9, note: result10 })); }), Cosmo({ pattern: "setmenuinfo", fromMe: true, desc: () => LX.SET_THE_MENU_NAME_OWNER, type: "owner" }, async (value247) => { const helpers14 = { CPBSI: "[DELVAR PLATFORM ERROR]", zgCOV: function (value248, value249, value250) { return value248(value249, value250); }, lisXi: function (value251, value252) { return value251(value252); }, aNSBP: "../lib/handlers/menu", WEodx: function (left33, right27) { return left33 || right27; }, EzbKK: "Cosmo", xDOJa: function (value253, value254, value255) { return value253(value254, value255); }, fAJIf: function (value256, value257, value258, value259, value260) { return value256(value257, value258, value259, value260); }, CzFlh: "reset", uibrz: "delete", IxvRB: "default", iqKxG: function (left34, right28) { return left34 === right28; }, dgvmW: "nvvny", FHLzq: function (left35, right29) { return left35 !== right29; }, RRTby: function (value261, value262, value263, value264, value265) { return value261(value262, value263, value264, value265); }, etSwS: function (value266, value267, value268) { return value266(value267, value268); }, qmMQX: function (value269, value270, value271) { return value269(value270, value271); } }, { sock: sock15, jid: jid15, msg: msg15, args: args12, prefix: value272 } = value247, { parseData: value273 } = helpers14.lisXi(require, "../lib/handlers/menu"), value274 = helpers14.WEodx(value272, '.'), text10 = (args12 || [])["join"]('\x20').trim(), helper2 = url => __fmt(LX.MENUINFO_SHOW, { name: url.name, owner: url.owner, media: url.url || LX.MEDIA_NONE }), options5 = { name: BOT_NAME, owner: process.env.OWNER_NAME || process.env.BOT_OWNER || "Cosmo", url: '' }, value275 = process.env.MENU_INFO || process.env.MENU_DATA; if (!text10) {
        const value276 = helpers14.xDOJa(value273, value275, options5);
        return helpers14.fAJIf(send, sock15, jid15, msg15, __fmt(LX.MENUINFO_CURRENT, { info: helpers14.lisXi(helper2, value276), p: value274 }));
    } if (["reset", "delete", "default"].includes(text10.toLowerCase())) {
        {
            if (helpers14.FHLzq(process.env.MENU_DATA, undefined))
                await helpers14.lisXi(removeVar, "MENU_DATA");
            const result11 = await helpers14.lisXi(removeVar, "MENU_INFO");
            return helpers14.RRTby(send, sock15, jid15, msg15, helpers14.zgCOV(__fmt, LX.MENUINFO_RESET, { note: result11 }));
        }
    } const value277 = value273(text10, options5), result12 = await helpers14.etSwS(persistVar, 'MENU_INFO', text10); await send(sock15, jid15, msg15, helpers14.qmMQX(__fmt, LX.MENUINFO_UPDATED, { info: helpers14.lisXi(helper2, value277), note: result12 })); }), Cosmo({ pattern: "setbio", fromMe: true, desc: () => lang.SETBIO_DESC, type: "owner" }, async (value278) => { const helpers15 = { BehDA: function (value279, value280, value281) { return value279(value280, value281); }, iKqOt: function (value282, value283, value284, value285, value286) { return value282(value283, value284, value285, value286); }, Cjxzo: 'FUYQf', FTyjz: function (value287, value288, value289) { return value287(value288, value289); }, anLxR: function (left36, right30) { return left36 === right30; }, wUYKe: "vxpKW", GnbqC: function (value290, value291, value292, value293, value294) { return value290(value291, value292, value293, value294); }, ZKieg: function (value295, value296, value297) { return value295(value296, value297); } }, { sock: sock16, jid: jid16, msg: msg16, args: args13 } = value278, text11 = args13["join"]('\x20').trim(); if (!text11)
        return helpers15.iKqOt(send, sock16, jid16, msg16, lang.USAGE_SETBIO_NEW_STATUS_TEXT); try {
        (await sock16.updateProfileStatus(text11), await send(sock16, jid16, msg16, helpers15.FTyjz(fmt, lang.PROFILE_BIO_UPDATED, { bio: text11 })));
    }
    catch (error5) {
        await helpers15.GnbqC(send, sock16, jid16, msg16, helpers15.ZKieg(fmt, lang.FAILED_TO_UPDATE_BIO, { v1: error5.message }));
    } }), Cosmo({ pattern: "setnamebot", fromMe: true, desc: () => lang.SETNAMEBOT_DESC, type: "owner" }, async (value298) => { const helpers16 = { fAZDk: function (value299, value300, value301, value302, value303) { return value299(value300, value301, value302, value303); }, FEAaX: function (value304, value305, value306, value307, value308) { return value304(value305, value306, value307, value308); } }, { sock: sock17, jid: jid17, msg: msg17, args: args14 } = value298, text12 = args14['join']('\x20').trim(); if (!text12)
        return helpers16.fAZDk(send, sock17, jid17, msg17, lang.USAGE_SETNAMEBOT_NEW_BOT_NAME); try {
        await sock17.updateProfileName(text12), await helpers16.fAZDk(send, sock17, jid17, msg17, fmt(lang.BOT_DISPLAY_NAME_UPDATED, { name: text12 }));
    }
    catch (error6) {
        await helpers16.FEAaX(send, sock17, jid17, msg17, fmt(lang.FAILED_TO_UPDATE_NAME, { v1: error6.message }));
    } }), Cosmo({ pattern: "shutdown", fromMe: true, desc: () => lang.SHUTDOWN_DESC, type: "owner" }, async (value309) => { const helpers17 = { lgwlT: function (value310, value311, value312, value313, value314) { return value310(value311, value312, value313, value314); }, mqZHA: function (value315, value316, value317) { return value315(value316, value317); } }, { sock: sock18, jid: jid18, msg: msg18 } = value309; await helpers17.lgwlT(send, sock18, jid18, msg18, lang.SHUTTING_DOWN_COSMO_BOT_INSTANCE), helpers17.mqZHA(setTimeout, () => process.exit(64), 1000); }), Cosmo({ pattern: 'update', fromMe: true, desc: () => lang.UPDATE_DESC, type: "owner" }, async (value318) => { const helpers18 = { ZqqkU: function (value319, value320) { return value319(value320); }, MAkdO: function (value321) { return value321(); }, KtEDA: function (value322, value323, value324, value325, value326) { return value322(value323, value324, value325, value326); }, GAvNN: function (left37, right31) { return left37 === right31; }, HsoIO: function (left38, right32) { return left38 + right32; }, NcgwT: function (value327, value328) { return value327(value328); } }, { sock: sock19, jid: jid19, msg: msg19 } = value318; try {
        const { checkNow: value329, buildNotice: value330 } = helpers18.ZqqkU(require, '../lib/events/tasks'), result13 = await helpers18.MAkdO(value329);
        if (result13.upToDate)
            return helpers18.KtEDA(send, sock19, jid19, msg19, lang.COSMO_BOT_IS_UP_TO_DATE_ON_CURRENT);
        const value331 = helpers18.GAvNN(result13.upToDate, null) ? LX.UPDATE_VERSION_UNKNOWN : '';
        return sock19.sendMessage(jid19, { text: helpers18.HsoIO(helpers18.NcgwT(value330, result13), value331) }, { quoted: msg19 });
    }
    catch (error7) {
        return helpers18.KtEDA(send, sock19, jid19, msg19, __fmt(LX.UPDATE_CHECK_FAILED, { error: error7.message }));
    } }), Cosmo({ pattern: 'getsession', fromMe: true, desc: () => lang.GETSESSION_DESC, type: "owner" }, async (value332) => { const helpers19 = { lVlKB: function (value333, value334) { return value333(value334); }, NBeLt: '../lib/session/session', tlfNU: 'creds.json', CxXLf: function (value335, value336, value337, value338, value339) { return value335(value336, value337, value338, value339); }, hGxLx: function (value340, value341, value342) { return value340(value341, value342); }, lLsQF: "Active" }, { sock: sock20, jid: jid20, msg: msg20 } = value332, value343 = helpers19["lVlKB"](require, "../lib/session/session").AUTH_DIR, value344 = fs.existsSync(path.join(value343, "creds.json")); await helpers19.CxXLf(send, sock20, jid20, msg20, helpers19.hGxLx(fmt, lang.SESSION_STATUS_CONNECTED_USER, { v1: sock20["user"]?.id || "Active", v2: value344 ? lang.STORED : lang.MISSING, v3: LIB["config"].MODE })); }), Cosmo({ pattern: 'logs', fromMe: true, desc: () => lang.LOGS_DESC, type: "owner" }, async (value345) => { const helpers20 = { hptMH: function (value346, value347, value348, value349, value350) { return value346(value347, value348, value349, value350); }, jDslJ: function (value351, value352, value353) { return value351(value352, value353); } }, { sock: sock21, jid: jid21, msg: msg21 } = value345; await helpers20.hptMH(send, sock21, jid21, msg21, helpers20.jDslJ(fmt, lang.RECENT_ACTIVITY_LOGS_INFO_BOT, { v1: Math.floor(process.uptime()) })); });
}
{
    const { Cosmo } = require("../lib"), { getString, current } = require('../lib/lang/lang'), { registerMenu, languageList, applyLanguage } = require("../lib/lang/lang");
    Cosmo({ pattern: "lang", fromMe: true, desc: () => getString("lang").DESC, type: "owner" }, async (jid22, value354) => { const helpers21 = { iKxJo: function (left39, right33) { return left39 !== right33; }, jDrUu: "(((.+)+)+)+$", kkTxL: function (value355, value356) { return value355(value356); }, SCfGG: function (left40, right34) { return left40 || right34; }, DRQrH: function (value357) { return value357(); }, CsoCo: function (left41, right35) { return left41 === right35; }, tDdys: 'YmWkj', CGahR: "HCSzk", gucng: function (left42, right36) { return left42 - right36; }, mEXXb: function (value358, value359) { return value358(value359); }, JZxGl: function (value360, value361) { return value360(value361); }, UzOgm: function (value362, value363) { return value362(value363); } }, text13 = helpers21["kkTxL"](String, helpers21["SCfGG"](value354, ''))['trim']().toLowerCase(), value364 = helpers21.DRQrH(languageList); if (text13) {
        {
            const key3 = value364.find(item3 => item3.key === text13) || value364[helpers21.gucng(helpers21.mEXXb(Number, text13), 1)], { text: text14 } = await helpers21.JZxGl(applyLanguage, key3 ? key3.key : text13);
            return jid22.reply(text14);
        }
    } const items5 = [LX.LANGUAGES_TITLE, '', ...value364.map((item4, index2) => ''["concat"](index2 + 0x1, '.\x20').concat(item4.label)), '', LX.LANGUAGES_REPLY_HINT, __fmt(LX.LANGUAGES_CURRENT, { name: helpers21.DRQrH(current) })], result14 = await jid22.send(items5.join('\x0a')); result14?.["key"]?.id && helpers21.UzOgm(registerMenu, { id: result14["key"].id, chat: jid22.jid, sender: jid22.sender }); });
}
{
    const fs = require('fs'), path = require("path"), crypto = require("crypto"), vm = require('vm'), Module = require("module"), { Cosmo, logger } = require("../lib"), registry = require('../lib/commands/registry'), { dbController, DATA_DIR } = require("../lib/database/database"), { getString, fmt } = require("../lib/lang/lang"), { persistVar, removeVar, canSync, detectPlatform } = require("../lib/database/database"), lang = getString("gist"), PLUGIN_DIR = __dirname, STORE_DIR = path.join(DATA_DIR, "plugins"), DB_NAME = "plugins", MAX_BYTES = 1048576, TIMEOUT_MS = 20000, NAME_RE = /^[a-z0-9][a-z0-9_-]{0,39}$/, GIST_ID = /^[0-9a-f]{20,40}$/i;
    if (typeof globalThis.Cosmo === "undefined")
        globalThis.Cosmo = Cosmo;
    const LIB_INDEX = require("../lib"), RISKY = [[/\beval\s*\(/, "eval()"], [/\bnew\s+Function\s*\(/, "new Function()"], [/\bprocess\s*\.\s*exit\s*\(/, "process.exit()"], [/\bchild_process\b/, 'child_process']], token = () => process.env.GITHUB_TOKEN || '', slug = value365 => String(value365)["toLowerCase"]()["replace"](/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''), builtIn = () => new Set(fs["readdirSync"](PLUGIN_DIR)['filter'](item5 => item5['endsWith']('.js')).map(item6 => item6.slice(0, -3))), tagOf = value366 => "ext:".concat(value366), fileOf = value367 => path.join(STORE_DIR, ''.concat(value367, ".js")), readDb = () => dbController.read(DB_NAME, {}), writeDb = value368 => { dbController.write(DB_NAME, value368); };
    function unloadFile(right37) { const options6 = { GvfCm: "RhJNa", ssUGg: function (left43, right38) { return left43 === right38; } }; for (const [item7, item8] of [...registry.commands]) {
        {
            if (item8.filename !== right37)
                continue;
            registry["commands"].delete(item7);
            for (const [item9, item10] of [...registry.aliasMap])
                if (options6.ssUGg(item10, item7))
                    registry["aliasMap"].delete(item9);
        }
    } for (const value369 of Object.values(registry.events)) {
        const items6 = value369.filter(item11 => item11.filename !== right37);
        value369.splice(0, value369.length, ...items6);
    } }
    const commandsOf = value370 => [...registry['commands']["values"]()]["filter"](item12 => item12["filename"] === tagOf(value370)).map(item13 => item13.name), isGithubHost = value371 => ["gist.github.com", "api.github.com", "raw.githubusercontent.com"].includes(value371) || value371.endsWith(".githubusercontent.com");
    async function get(value372, { auth: auth = true, accept: accept = "*/*" } = {}) { const helpers22 = { bXwkE: function (value373) { return value373(); }, dlyCF: function (value374, value375) { return value374(value375); } }, options7 = { 'User-Agent': "Cosmo-Bot-Plugin-Manager", Accept: accept }; if (auth && helpers22.bXwkE(token) && helpers22.dlyCF(isGithubHost, new URL(value372).hostname))
        options7.Authorization = "token ".concat(token()); const result15 = await fetch(value372, { headers: options7, redirect: "follow", signal: AbortSignal.timeout(TIMEOUT_MS) }); if (!helpers22.dlyCF(isGithubHost, new URL(result15["url"]).hostname))
        throw new Error(lang.ERR_REDIRECT); return result15; }
    async function readText(text15) { const helpers23 = { mRSPx: function (left44, right39) { return left44 > right39; }, nPYRb: function (value376, value377) { return value376(value377); }, pwFTZ: "content-length", vfbiq: function (left45, right40) { return left45 > right40; } }; if (helpers23.mRSPx(helpers23.nPYRb(Number, text15["headers"].get("content-length") || 0), MAX_BYTES))
        throw new Error(lang.ERR_TOO_LARGE); const result16 = await text15.text(); if (helpers23.vfbiq(Buffer.byteLength(result16, 'utf8'), MAX_BYTES))
        throw new Error(lang.ERR_TOO_LARGE); return result16; }
    const httpError = status => new Error(status.status === 404 ? lang.ERR_NOT_FOUND : fmt(lang.ERR_GITHUB, { status: status.status }));
    function parseSource(left46) { const helpers24 = { vLkHu: function (value378, value379, value380) { return value378(value379, value380); }, iPpen: function (value381, value382) { return value381(value382); }, Kqzfs: 'gist', zwWsl: function (left47, right41) { return left47 === right41; }, VodzF: "IGznt", oglJD: function (left48, right42) { return left48 !== right42; }, nMOSe: 'https:', qRRPP: function (value383, value384) { return value383(value384); }, XHcuD: function (left49, right43) { return left49 === right43; }, ZamOd: "gist.github.com", cYCkA: "gist.githubusercontent.com", eiZWZ: function (left50, right44) { return left50 - right44; }, AsEfv: "raw.githubusercontent.com", JYFRG: "BtYcj", Jvcen: 'JCsQL', VQpZm: "raw", aRFft: function (left51, right45) { return left51 - right45; } }, text16 = helpers24["iPpen"](String, left46 || '').trim(); let left52 = /^gist:([0-9a-f]{20,40})(?:\/(.+))?$/i.exec(text16); if (left52)
        return { kind: "gist", id: left52[0x1].toLowerCase(), file: left52[2] }; if (GIST_ID.test(text16))
        return { kind: "gist", id: text16.toLowerCase() }; left52 = /^[\w-]+\/([0-9a-f]{20,40})$/i.exec(text16); if (left52)
        return { kind: "gist", id: left52[0x1].toLowerCase() }; let left53; try {
        left53 = new URL(text16);
    }
    catch {
        throw new Error(lang.ERR_SOURCE);
    } if (left53.username || left53.password)
        throw new Error(lang.ERR_SOURCE); if (helpers24.oglJD(left53.protocol, "https:"))
        throw new Error(lang.ERR_HOST); const text17 = left53["hostname"].toLowerCase(), items7 = left53["pathname"]['split']('/')["filter"](Boolean).map(item14 => decodeURIComponent(item14)), left54 = helpers24.qRRPP(decodeURIComponent, left53["hash"].replace(/^#file-?/, '')); if (helpers24.XHcuD(text17, "gist.github.com")) {
        const value385 = items7.find(item15 => GIST_ID.test(item15));
        if (!value385)
            throw new Error(lang.ERR_SOURCE);
        return { kind: "gist", id: value385.toLowerCase(), file: left54 || undefined };
    } if (helpers24.XHcuD(text17, "gist.githubusercontent.com")) {
        const value386 = items7.find(item16 => GIST_ID.test(item16));
        if (!value386)
            throw new Error(lang.ERR_SOURCE);
        const value387 = items7[helpers24.eiZWZ(items7.length, 1)];
        return { kind: "gist", id: value386.toLowerCase(), file: /\.js$/i.test(value387) ? value387 : undefined };
    } if (helpers24.XHcuD(text17, 'api.github.com') && helpers24.XHcuD(items7[0], "gists") && GIST_ID.test(items7[1] || ''))
        return { kind: "gist", id: items7[0x1].toLowerCase() }; if (helpers24.XHcuD(text17, "raw.githubusercontent.com")) {
        return { kind: "raw", url: left53.toString(), hint: items7[helpers24["aRFft"](items7["length"], 0x1)] || ''.replace(/\.js$/i, '') };
    } throw new Error(lang.ERR_HOST); }
    async function fetchGist(value388) { const helpers25 = { TklDi: function (value389, value390, value391) { return value389(value390, value391); }, XCImW: 'application/vnd.github+json', ZEVMQ: function (left55, right46) { return left55 === right46; }, wMoPq: function (left56, right47) { return left56 === right47; }, ieHjJ: function (value392) { return value392(); }, Begjq: function (left57, right48) { return left57 === right48; }, SbHzl: function (value393, value394) { return value393(value394); }, NcONp: "string" }, items8 = 'https://api.github.com/gists/'.concat(value388); let result17 = await helpers25.TklDi(get, items8, { accept: "application/vnd.github+json" }); if ((helpers25.ZEVMQ(result17.status, 401) || helpers25.wMoPq(result17.status, 403)) && helpers25.ieHjJ(token))
        result17 = await helpers25.TklDi(get, items8, { auth: false, accept: "application/vnd.github+json" }); if (result17.status === 403 || helpers25.Begjq(result17.status, 429)) {
        const result18 = await helpers25.SbHzl(get, "https://gist.githubusercontent.com/".concat(value388, "/raw"));
        if (result18.ok)
            return [{ file: 'gist-'.concat(value388.slice(0, 8), ".js"), source: await helpers25.SbHzl(readText, result18) }];
    } if (!result17.ok)
        throw httpError(result17); const result19 = await result17.json(), items9 = []; for (const filename of Object.values(result19.files || {})) {
        if (!/\.js$/i.test(filename.filename))
            continue;
        let left58 = filename.content;
        if (filename.truncated || typeof left58 !== "string") {
            const result20 = await helpers25.SbHzl(get, filename.raw_url);
            if (!result20.ok)
                throw httpError(result20);
            left58 = await helpers25.SbHzl(readText, result20);
        }
        items9.push({ file: filename.filename, source: left58 });
    } if (!items9.length)
        throw new Error(lang.ERR_NO_JS); return items9; }
    async function fetchPlugins(value395) { const helpers26 = { TkFDP: function (value396, value397) { return value396(value397); }, XzaMq: function (left59, right49) { return left59 === right49; }, aiYPN: "raw", QGnYQ: function (value398, value399) { return value398(value399); } }, url2 = helpers26.TkFDP(parseSource, value395); if (helpers26.XzaMq(url2.kind, "raw")) {
        const result21 = await get(url2.url);
        if (!result21.ok)
            throw httpError(result21);
        return [{ hint: url2.hint, source: await helpers26.TkFDP(readText, result21), origin: url2.url }];
    } let result22 = await helpers26.QGnYQ(fetchGist, url2.id); if (url2.file) {
        const right50 = slug(url2.file), items10 = result22.filter(item17 => slug(item17.file) === right50 || slug(item17["file"].replace(/\.js$/i, '')) === right50);
        if (items10.length)
            result22 = items10;
    } return result22.map(item18 => ({ hint: item18["file"].replace(/\.js$/i, ''), source: item18.source, origin: 'https://gist.github.com/'['concat'](url2['id'], '#file-').concat(slug(item18.file)) })); }
    function validateSource(value400) { const helpers27 = { RkTVC: function (left60, right51) { return left60 !== right51; }, VCzYY: "external-plugin.js", zWUbg: function (value401, value402, value403) { return value401(value402, value403); }, MWCVN: function (left61, right52) { return left61 !== right52; }, gmpdE: "GawAt" }; if (helpers27.RkTVC(typeof value400, "string") || !value400.trim())
        throw new Error(lang.ERR_EMPTY); if (value400.includes('\u0000'))
        throw new Error(lang.ERR_EMPTY); new vm.Script(value400, { filename: "external-plugin.js" }); for (const [item19, item20] of RISKY) {
        if (item19.test(value400))
            throw new Error(helpers27.zWUbg(fmt, lang.ERR_BLOCKED, { label: item20 }));
    } if (!/\bCosmo\s*\(/.test(value400) && !/module\.exports|exports\./.test(value400)) {
        throw new Error(helpers27.zWUbg(fmt, lang.ERR_NO_COMMANDS, { used: '-' }));
    } }
    function adaptLegacy(value404) { const helpers28 = { KrgCG: 'string', FqPYP: function (left62, right53) { return left62 !== right53; }, ZnzwF: "function", ahTGa: function (value405, value406, value407) { return value405(value406, value407); }, wrGGd: "external" }; for (const name of Array.isArray(value404) ? value404 : [value404]) {
        if (!name || typeof name.name !== "string" || helpers28.FqPYP(typeof name.run, "function"))
            continue;
        helpers28.ahTGa(Cosmo, { pattern: name.name, alias: name.aliases, fromMe: !!name.ownerOnly, desc: name.desc, usage: name.usage, type: name.category || "external", trigger: name.trigger }, value408 => name.run(value408));
    } }
    function loadSource(value409, value410) { const helpers29 = { pEfsi: function (value411, value412) { return value411(value412); }, kxzVL: function (value413, value414) { return value413(value414); }, zmgpw: function (value415, value416) { return value415(value416); }, zJnsT: function (value417, value418, value419) { return value417(value418, value419); }, vwRgM: function (left63, right54) { return left63 === right54; }, PhGst: "NOKhn" }, right55 = helpers29.pEfsi(tagOf, value409); helpers29.kxzVL(unloadFile, right55); const text18 = path.join(PLUGIN_DIR, ''.concat(value409, ".js")), filename2 = new Module(text18, module); filename2.filename = text18, filename2.paths = Module._nodeModulePaths(PLUGIN_DIR); const value420 = filename2["require"].bind(filename2); filename2.require = value421 => /^\.\.\/lib\/?(index)?$/i.test(String(value421)) ? LIB_INDEX : value420(value421), registry.setCurrentFile(right55); try {
        filename2._compile(value410, text18), helpers29.pEfsi(adaptLegacy, filename2.exports);
    }
    catch (error8) {
        helpers29.zmgpw(unloadFile, right55);
        throw new Error(helpers29.zJnsT(fmt, lang.ERR_START, { error: error8.message }));
    }
    finally {
        registry.setCurrentFile(null);
    } let left64 = helpers29["zmgpw"](commandsOf, value409).length; for (const value422 of Object.values(registry.events))
        left64 += value422["filter"](item21 => item21['filename'] === right55).length; if (!left64) {
        {
            helpers29.pEfsi(unloadFile, right55);
            const items11 = [];
            for (const value423 of value410.matchAll(/\b(?:pattern|name)\s*:\s*['"`]([^'"`\s(\\]+)['"`]/g)) {
                const text19 = value423[0x1].toLowerCase(), left65 = registry["commands"].get(registry["aliasMap"].get(text19) || text19);
                if (left65 && !items11.some(item22 => item22.startsWith(''.concat(text19, '\x20'))))
                    items11.push(''["concat"](text19, '\x20(').concat(left65.filename, ')'));
            }
            throw new Error(fmt(lang.ERR_NO_COMMANDS, { used: items11.join(',\x20') || '-' }));
        }
    } return left64; }
    const cleanName = left66 => String(left66 || '')["trim"]()["toLowerCase"]()["replace"](/\.js$/, '')["replace"](/[^a-z0-9_-]/g, '-')["replace"](/^-+/, '').slice(0, 40);
    function installOne({ hint: right56, source: value424, origin: url3 }, left67) { const helpers30 = { zyEOM: function (value425, value426, value427, value428, value429) { return value425(value426, value427, value428, value429); }, wpFqH: function (value430, value431, value432) { return value430(value431, value432); }, MlwOD: function (left68, right57) { return left68 || right57; }, qOGON: function (left69, right58) { return left69 || right58; }, AjRUK: function (value433, value434, value435) { return value433(value434, value435); }, yELXp: function (value436, value437, value438) { return value436(value437, value438); }, NFNjy: function (value439, value440) { return value439(value440); }, ybhys: function (value441) { return value441(); }, xZyrm: function (value442) { return value442(); }, vmlDK: "utf8", agKyo: function (left70, right59) { return left70 === right59; }, RcvzU: "gzkyX", PNfvM: function (value443, value444, value445) { return value443(value444, value445); }, osYxD: "GeyOr", JkpeR: function (left71, right60) { return left71 === right60; }, wTmgn: "gafNu", bZDmx: 'sha256', iMiwP: "hex" }; validateSource(value424); const name2 = helpers30.NFNjy(cleanName, left67 || right56); if (!NAME_RE.test(name2))
        throw new Error(lang.ERR_NAME); if (helpers30["ybhys"](builtIn).has(name2))
        throw new Error(lang.ERR_RESERVED); const value446 = helpers30.xZyrm(readDb), value447 = Boolean(value446[name2]), value448 = fs.existsSync(helpers30.NFNjy(fileOf, name2)) ? fs.readFileSync(helpers30.NFNjy(fileOf, name2), "utf8") : null; try {
        helpers30.PNfvM(loadSource, name2, value424);
    }
    catch (error9) {
        if (value448) {
            try {
                loadSource(name2, value448);
            }
            catch { }
        }
        throw error9;
    } fs.mkdirSync(STORE_DIR, { recursive: true }); const items12 = ''["concat"](helpers30["NFNjy"](fileOf, name2), '.').concat(process.pid, ".tmp"); fs.writeFileSync(items12, value424), fs.renameSync(items12, helpers30.NFNjy(fileOf, name2)); const right61 = new Date().toISOString(); return value446[name2] = { url: url3, sha256: crypto['createHash']("sha256")['update'](value424).digest("hex"), installedAt: value446[name2] && value446[name2].installedAt || right61, updatedAt: right61 }, helpers30.NFNjy(writeDb, value446), { name: name2, updated: value447, commands: helpers30.NFNjy(commandsOf, name2) }; }
    async function installFrom(value449, value450) { const helpers31 = { Asnuj: function (value451, value452) { return value451(value452); }, tpPLl: function (left72, right62) { return left72 || right62; }, IKMoO: function (left73, right63) { return left73 - right63; }, xPEzO: function (value453, value454, value455) { return value453(value454, value455); }, pvVwZ: function (left74, right64) { return left74 > right64; }, nOMZY: function (value456, value457) { return value456(value457); }, xHlfl: function (left75, right65) { return left75 === right65; }, JPbxj: 'UxMej', dmiQZ: function (left76, right66) { return left76 !== right66; }, kxTTJ: "LjLkN", ZFizs: function (left77, right67) { return left77 === right67; }, cgQsE: function (left78, right68) { return left78 !== right68; }, GqjQO: "NjrqG" }, result23 = await fetchPlugins(value449), items13 = [], items14 = []; for (const value458 of result23) {
        try {
            items13.push(helpers31.xPEzO(installOne, value458, helpers31.ZFizs(result23.length, 1) ? value450 : ''));
        }
        catch (error10) {
            items14.push(''["concat"](value458["hint"], ':\x20').concat(error10.message));
        }
    } if (!items13.length)
        throw new Error(items14.join('\x0a')); return { done: items13, failed: items14 }; }
    function findInstalled(value459, value460) { const helpers32 = { qYmDk: function (value461, value462) { return value461(value462); }, qhXXk: function (left79, right69) { return left79 || right69; }, SnwXs: function (left80, right70) { return left80 - right70; }, SSZWy: function (value463, value464) { return value463(value464); } }, text20 = helpers32["qYmDk"](String, helpers32["qhXXk"](value459, ''))["trim"]()['toLowerCase']().replace(/\.js$/, ''); if (!text20)
        return null; const items15 = Object['keys'](value460).sort(); if (/^\d+$/.test(text20) && items15[helpers32.qYmDk(Number, text20) - 1])
        return items15[helpers32.SnwXs(helpers32.SSZWy(Number, text20), 1)]; if (value460[text20])
        return text20; const filename3 = [...registry['commands']["values"]()].find(item23 => item23["filename"].startsWith('ext:') && (item23.name === text20 || item23["aliases"].includes(text20))); if (filename3)
        return filename3["filename"].slice(4); return items15.find(item24 => String(value460[item24]["url"] || '')['toLowerCase']().includes(text20)) || null; }
    function uninstallPlugin(value465) { const helpers33 = { uqGgA: function (value466, value467, value468, value469, value470) { return value466(value467, value468, value469, value470); }, zPymF: function (value471, value472, value473) { return value471(value472, value473); }, edcli: function (value474) { return value474(); }, HEOEc: 'nHNds', axSbb: "BjcXz", miTQL: function (value475, value476) { return value475(value476); }, aoMrJ: function (left81, right71) { return left81 === right71; }, cMyWf: "mTXlH", CyRal: "utfQp" }, value477 = helpers33.edcli(readDb), right72 = helpers33.zPymF(findInstalled, value465, value477); if (!right72) {
        {
            const items16 = Object["keys"](value477).sort();
            throw new Error(helpers33.zPymF(fmt, lang.ERR_NOT_INSTALLED, { names: items16.length ? items16.join(',\x20') : '-' }));
        }
    } unloadFile(helpers33.miTQL(tagOf, right72)); try {
        fs.rmSync(helpers33.miTQL(fileOf, right72), { force: true });
    }
    catch { } return delete value477[right72], helpers33.miTQL(writeDb, value477), right72; }
    const urlsValue = value478 => Object["entries"](value478)['map'](([item25, item26]) => ''["concat"](item25, '=')['concat'](item26["url"])).join(','), onCloud = () => detectPlatform() !== "local";
    async function keepNote(value479) { const helpers34 = { zPFCg: function (value480, value481) { return value480(value481); }, MmKDf: 'image', IJEIU: "image/", nWuri: "document", uTMnj: function (value482) { return value482(); }, KNIIX: function (value483) { return value483(); }, kNtfT: function (value484, value485, value486) { return value484(value485, value486); }, bkEfy: function (value487, value488) { return value487(value488); }, mJnDp: "PLUGIN_URLS", OQyfu: function (left82, right73) { return left82 === right73; }, bwGnh: 'gcJOM' }; if (!helpers34.uTMnj(onCloud))
        return lang.SAVED_LOCAL; const left83 = helpers34.zPFCg(urlsValue, value479); if (!helpers34.KNIIX(canSync))
        return helpers34.kNtfT(fmt, lang.KEEP_HINT, { value: left83 || '-' }); try {
        return left83 ? await helpers34.kNtfT(persistVar, "PLUGIN_URLS", left83) : await helpers34.bkEfy(removeVar, "PLUGIN_URLS");
    }
    catch (error11) {
        return helpers34.kNtfT(fmt, lang.SAVE_HOST_FAILED, { error: error11.message });
    } }
    function envList() { const helpers35 = { urrpd: function (value489, value490) { return value489(value490); }, YIwvB: function (left84, right74) { return left84 === right74; }, ygKvt: "OUcgL", iASOQ: "PlkAg", UzsqB: function (value491, value492) { return value491(value492); }, rovmz: function (left85, right75) { return left85 + right75; } }; return String(process.env.PLUGIN_URLS || '')['split'](/[\s,]+/)["filter"](Boolean).map(item27 => { {
        const left86 = item27.indexOf('=');
        return left86 > 0 && !/^https?:/i.test(item27.slice(0, left86)) ? [helpers35.UzsqB(cleanName, item27.slice(0, left86)), item27.slice(helpers35.rovmz(left86, 1))] : ['', item27];
    } }); }
    async function restoreAll() { const helpers36 = { zCCQE: function (left87, right76) { return left87 === right76; }, QhpEG: 'ucdMW', CVqUI: function (left88, right77) { return left88 !== right77; }, JpUAj: function (value493, value494) { return value493(value494); }, CyQXF: function (left89, right78) { return left89 !== right78; }, ZRHhw: "XtMoY", lnzeN: 'AIvaH', JXypS: function (value495, value496, value497) { return value495(value496, value497); }, ddtik: function (left90, right79) { return left90 !== right79; }, CNKbQ: 'OItBJ', ipYrX: "(((.+)+)+)+$", fgnRm: function (left91, right80) { return left91 === right80; }, qXXOo: function (value498) { return value498(); }, OzNWF: "YwIjK", mjeLi: function (value499, value500) { return value499(value500); }, FoBtO: 'utf8', uNvSg: function (value501, value502) { return value501(value502); }, IeVZx: function (value503, value504) { return value503(value504); }, Wmchl: function (value505, value506, value507) { return value505(value506, value507); }, sSOEY: 'bWWGx', BRkko: function (value508) { return value508(); }, HWeen: function (value509, value510, value511) { return value509(value510, value511); } }, value512 = (function () { const helpers37 = { awCZL: function (value513, value514) { return helpers36.zCCQE(value513, value514); }, RVwPx: "ucdMW", btmis: function (value515, value516) { return helpers36.CVqUI(value515, value516); }, iAvAG: "hBmsz", NJofX: function (value517, value518) { return helpers36.JpUAj(value517, value518); } }; {
        let left92 = true;
        return function (value519, left93) { const helpers38 = { IzmPq: function (value520, value521) { return value520(value521); }, sXCrx: function (value522, value523) { return helpers37.awCZL(value522, value523); }, EJTGA: "ucdMW", ePQWw: "Bdbtd" }; {
            const right81 = left92 ? function () { const options8 = { HmonT: function (value524, value525) { return helpers38.IzmPq(value524, value525); } }; {
                if (left93) {
                    {
                        const right82 = left93.apply(value519, arguments);
                        return left93 = null, right82;
                    }
                }
            } } : function () { };
            return left92 = false, right81;
        } };
    } }()), functiontoStringnativecode = value512(this, function () { if (helpers36.CyQXF(functiontoStringnativecode["bind"]()['toString']().indexOf('\x0a'), -1)) {
        return;
    } return functiontoStringnativecode['toString']()["search"]("(((.+)+)+)+$")['toString']()["constructor"](functiontoStringnativecode).search("(((.+)+)+)+$"); }); helpers36.qXXOo(functiontoStringnativecode); const value526 = readDb(); for (const value527 of Object.keys(value526)) {
        try {
            {
                const value528 = fs.existsSync(helpers36.JpUAj(fileOf, value527)) ? fs.readFileSync(helpers36.mjeLi(fileOf, value527), "utf8") : (await helpers36['uNvSg'](fetchPlugins, value526[value527]['url']))[0x0].source;
                validateSource(value528), fs.mkdirSync(STORE_DIR, { recursive: true });
                if (!fs.existsSync(helpers36.JpUAj(fileOf, value527)))
                    fs.writeFileSync(helpers36.IeVZx(fileOf, value527), value528);
                helpers36.Wmchl(loadSource, value527, value528), logger.info("Plugin restored: ".concat(value527));
            }
        }
        catch (error12) {
            logger.error("Plugin "["concat"](value527, " could not be restored: ").concat(error12.message));
        }
    } for (const [item28, item29] of envList()) {
        try {
            {
                const value529 = helpers36.BRkko(readDb);
                if (item28 && value529[item28] || Object["values"](value529).some(item30 => item30.url === item29))
                    continue;
                const { done: value530 } = await helpers36.HWeen(installFrom, item29, item28);
                logger.info('Plugin\x20installed\x20from\x20PLUGIN_URLS:\x20'.concat(value530["map"](item31 => item31["name"]).join(',\x20')));
            }
        }
        catch (error13) {
            logger.error("PLUGIN_URLS entry failed ("["concat"](item28 || item29, "): ").concat(error13.message));
        }
    } }
    Cosmo({ pattern: 'install', fromMe: true, desc: () => lang.INSTALL_DESC, usage: ".install <gist url> [name]", type: 'owner' }, async (reply, value531) => { const helpers39 = { xUisZ: function (value532) { return value532(); }, ljstr: function (value533, value534) { return value533(value534); }, DbJay: function (value535, value536) { return value535(value536); }, zxDEc: function (value537, value538) { return value537(value538); }, aSrBu: function (left94, right83) { return left94 || right83; }, QhpxC: "KPUCu", WwCEs: "fdXAz", XQJKQ: function (value539, value540, value541) { return value539(value540, value541); }, qqrah: function (value542, value543) { return value542(value543); }, NUeMF: function (value544) { return value544(); }, vNkpP: function (left95, right84) { return left95 !== right84; }, XOuwP: "MMxSo", UsIty: "geAtl" }, [item32, item33] = String(helpers39["aSrBu"](value531, ''))['trim']().split(/\s+/); if (!item32)
        return reply.reply(lang.USAGE_INSTALL); const result24 = await reply.reply(lang.FETCHING), helper3 = value545 => result24 && result24.edit ? result24["edit"](value545).catch(() => reply.reply(value545)) : reply.reply(value545); try {
        {
            const { done: value546, failed: value547 } = await helpers39.XQJKQ(installFrom, item32, item33), items17 = value546.map(item34 => fmt(lang.PLUGIN_DONE, { action: item34.updated ? lang.ACTION_UPDATED : lang.ACTION_INSTALLED, name: item34.name, commands: item34["commands"].length ? item34["commands"].join(',\x20') : '-' }));
            if (value547.length)
                items17.push(fmt(lang.INSTALL_FAILED, { error: value547.join('\x0a') }));
            return items17.push(await helpers39.qqrah(keepNote, helpers39.NUeMF(readDb))), helpers39.zxDEc(helper3, items17.join('\x0a\x0a'));
        }
    }
    catch (error14) {
        return logger.error("Plugin install failed: ".concat(error14.message)), helpers39.DbJay(helper3, helpers39.XQJKQ(fmt, lang.INSTALL_FAILED, { error: error14.message }));
    } }), Cosmo({ pattern: "uninstall", fromMe: true, desc: () => lang.UNINSTALL_DESC, usage: ".uninstall <plugin name>", type: "owner" }, async (reply2, value548) => { const helpers40 = { eqJpo: function (value549, value550) { return value549(value550); }, ySnoT: function (left96, right85) { return left96 || right85; }, OzayD: function (value551, value552) { return value551(value552); }, COkke: function (value553, value554, value555) { return value553(value554, value555); }, qMLUQ: function (value556, value557) { return value556(value557); }, yNvSA: function (value558, value559, value560) { return value558(value559, value560); } }, value561 = helpers40['eqJpo'](String, helpers40["ySnoT"](value548, ''))["trim"]().split(/\s+/)[0]; if (!value561)
        return reply2.reply(lang.USAGE_UNINSTALL); try {
        const name3 = helpers40.OzayD(uninstallPlugin, value561);
        return reply2.reply(''["concat"](helpers40["COkke"](fmt, lang["REMOVED"], { 'name': name3 }), '\x0a\x0a').concat(await helpers40.qMLUQ(keepNote, readDb())));
    }
    catch (error15) {
        return reply2.reply(helpers40.yNvSA(fmt, lang.REMOVE_FAILED, { error: error15.message }));
    } }), Cosmo({ pattern: "allplugin", fromMe: true, desc: () => lang.ALLPLUGIN_DESC, usage: ".allplugin", type: "owner" }, async (reply3) => { const helpers41 = { MSLWN: function (left97, right86) { return left97 === right86; }, WJJIq: "NpOcZ", RaKJQ: function (value562, value563) { return value562(value563); }, bDDVd: function (left98, right87) { return left98 + right87; }, zspcL: function (value564) { return value564(); }, LqiUH: function (value565, value566, value567) { return value565(value566, value567); } }, value568 = helpers41.zspcL(readDb), items18 = Object["keys"](value568).sort(); if (!items18.length)
        return reply3.reply(lang.NONE_INSTALLED); const items19 = [helpers41.LqiUH(fmt, lang.LIST_TITLE, { count: items18.length }), '']; return items18.forEach((item35, index3) => { const options9 = { qhLrF: "cover", GhSAq: "centre", VfgFX: 'lanczos3' }; {
        const value569 = helpers41.RaKJQ(commandsOf, item35);
        items19.push(''["concat"](helpers41['bDDVd'](index3, 0x1), ". *")['concat'](item35, '*').concat(value569.length ? '' : lang.NOT_LOADED));
        if (value569.length)
            items19.push('\x20\x20\x20'.concat(value569.join(',\x20')));
        items19.push("   ".concat(value568[item35].url), '');
    } }), reply3.reply(items19["join"]('\x0a').trimEnd()); }), setImmediate(() => restoreAll().catch(message2 => logger.error('Plugin\x20restore\x20failed:\x20'.concat(message2.message))));
}
