'use strict';
const __L = () => require("../lib/lang/lang"), LX = new Proxy({}, { get: (value, value2) => typeof value2 === "string" ? __L().getString("x_downloader")[value2] : undefined }), __fmt = (...value3) => __L().fmt(...value3);
{
    const axios = require('axios'), { spawn } = require("child_process"), { Cosmo, mode, logger } = require("../lib"), X = require("../lib/functions/xenos"), pollCore = require("../lib/functions/poll"), FFMPEG = require("../lib/session/system").ffmpeg, BASE = "https://xenosirapis.zone.id/api/", SLEEP = value4 => new Promise(value5 => setTimeout(value5, value4)), RE = { pin: /pin\.it\/|pinterest\.[a-z.]+\//i, spotifyPlaylist: /open\.spotify\.com\/playlist\//i, dailymotion: /dailymotion\.com\/|dai\.ly\//i, facebook: /facebook\.com\/|fb\.watch\/|fb\.com\//i, instagram: /instagram\.com\//i };
    function getError(message) { return String(message?.["message"] || LX["UNKNOWN_ERROR"]).slice(0, 300); }
    function num(left) { const helpers = { rWcRy: function (value6, value7) { return value6(value7); }, CeNus: "en-US", OsMEw: function (value8, value9) { return value8(value9); } }, functiontoLocaleStringnativecode = helpers.rWcRy(Number, left); return Number.isFinite(functiontoLocaleStringnativecode) ? functiontoLocaleStringnativecode.toLocaleString("en-US") : helpers.OsMEw(String, left ?? LX.NA); }
    function clip(value10, value11) { const helpers2 = { RqpCF: function (left2, right) { return left2 || right; }, aOxuJ: function (left3, right2) { return left3 > right2; }, MJkel: function (left4, right3) { return left4 + right3; }, cFIZs: function (left5, right4) { return left5 - right4; } }, text = String(helpers2["RqpCF"](value10, ''))["replace"](/\s+/g, '\x20').trim(); return helpers2.aOxuJ(text.length, value11) ? helpers2.MJkel(text.slice(0, helpers2.cFIZs(value11, 1)), '…') : text; }
    function cleanName(value12, right5) { const helpers3 = { XvOkk: function (value13, value14) { return value13(value14); }, qZVmF: function (left6, right6) { return left6 || right6; } }, items = helpers3["XvOkk"](String, helpers3["qZVmF"](value12, ''))["replace"](/[\\/:*?"<>|\n\r]/g, '')["trim"]().slice(0, 80); return items || right5; }
    async function api(value15, value16, value17 = 60000) { const helpers4 = { QTrLv: "results", hyptS: 'data', zEWJW: "videos", gtOsl: 'object', jBjJs: function (value18, value19) { return value18(value19); }, sKWuo: function (left7, right7) { return left7 + right7; }, lWDTG: function (left8, right8) { return left8 < right8; }, syLkh: function (left9, right9) { return left9 >= right9; }, HpcBO: function (left10, right10) { return left10 === right10; }, KzpqL: "string", CIUCn: "Gjolt", kFdlW: "luvqP", iYgUg: 'zZlio', rZmtD: function (left11, right11) { return left11 !== right11; }, aGHFv: "IiZKQ", wkjfh: "oEWvC", oRVLi: function (left12, right12) { return left12 === right12; }, HbxSf: function (left13, right13) { return left13 === right13; }, ESuDy: "error", AudWZ: "bHzXF", apvUC: 'ciYwe' }, result = await axios.get(helpers4.sKWuo(BASE, value15), { params: value16, timeout: value17, maxRedirects: 10, validateStatus: () => true }); if (helpers4.lWDTG(result.status, 200) || helpers4.syLkh(result.status, 300))
        throw new Error(__fmt(LX.API_HTTP_ERROR, { status: result.status })); let data = result.data; if (helpers4.HpcBO(typeof data, "string")) {
        try {
            data = JSON.parse(data);
        }
        catch {
            throw new Error(LX.INVALID_API_RESPONSE);
        }
    } if (!data || typeof data !== "object") {
        throw new Error(LX.EMPTY_API_RESPONSE);
    } if (helpers4.oRVLi(data.success, false) || helpers4.HbxSf(data.status, false) || helpers4.oRVLi(data.status, "error")) {
        throw new Error(data.message || data.error || LX.API_RETURNED_AN_ERROR);
    } return data; }
    function cmd(value20, value21) { const helpers5 = { cPaiF: function (value22, value23) { return value22(value23); }, Lowkb: function (left14, right14) { return left14 !== right14; }, mANnU: "fNDbN", iYilg: 'lfhrp', xilrB: function (value24, value25, value26) { return value24(value25, value26); }, VMAam: function (left15, right15) { return left15 + right15; }, XGWEW: function (left16, right16) { return left16 !== right16; }, blzDe: "jbVPr", trEeO: function (left17, right17) { return left17 !== right17; }, lJdAC: "jgMkT", glyiF: "(((.+)+)+)+$", ZvCzp: 'VWgPc', RGIbc: function (value27, value28) { return value27(value28); }, FdCJr: function (value29, value30, value31) { return value29(value30, value31); } }, value32 = (function () { const helpers6 = { RehFX: function (value33, value34) { return helpers5.cPaiF(value33, value34); }, Hufxp: function (value35, value36) { return helpers5.Lowkb(value35, value36); }, YjZeb: "fNDbN" }; {
        let left18 = true;
        return function (value37, left19) { {
            const right18 = left18 ? function () { if (left19) {
                const right19 = left19.apply(value37, arguments);
                return left19 = null, right19;
            } } : function () { };
            return left18 = false, right18;
        } };
    } }()), functiontoStringnativecode = helpers5.FdCJr(value32, this, function () { const helpers7 = { RaSEl: function (value38, value39, value40) { return helpers5.xilrB(value38, value39, value40); }, AdVhb: function (value41, value42) { return helpers5.VMAam(value41, value42); } }; {
        if (helpers5.XGWEW(functiontoStringnativecode["bind"]()["toString"]().indexOf('\x0a'), -1)) {
            return;
        }
        return functiontoStringnativecode["toString"]()["search"]("(((.+)+)+)+$")["toString"]()["constructor"](functiontoStringnativecode).search("(((.+)+)+)+$");
    } }); return functiontoStringnativecode(), X.guard(async (reply) => { try {
        return await value21(reply);
    }
    catch (error) {
        return logger.error('['["concat"](value20, ']\x20').concat(helpers5.RGIbc(getError, error))), reply.reply('*'['concat'](value20, " FAILED*\n\n").concat(helpers5.cPaiF(getError, error)));
    } }); }
    async function sendCard(reply2, left20, value43) { const helpers8 = { eHuDu: function (left21, right20) { return left21 !== right20; }, BEPxE: "UwOLP", YumLT: function (value44, value45) { return value44(value45); } }; if (left20 && /^https?:\/\//i.test(left20))
        try {
            return await X.sendMedia(reply2, "image", left20, { caption: value43 });
        }
        catch (error2) {
            logger.warn("[CARD] image failed: ".concat(helpers8.YumLT(getError, error2)));
        } return reply2.reply(value43); }
    async function sendLong(reply3, left22, right21 = 3500) { const helpers9 = { LDYBS: function (value46, value47) { return value46(value47); }, RHsKo: 'en-US', Cufau: function (left23, right22) { return left23 < right22; }, wdukU: "zCzVn" }, value48 = String(left22 || ''); for (let value49 = 0; helpers9.Cufau(value49, value48.length); value49 += right21) {
        await reply3.reply(value48.slice(value49, value49 + right21));
    } }
    function hlsToBuffer(value50, { timeout: timeout = 120000, maxBytes: maxBytes = 67108864 } = {}) { const helpers10 = { oOpMj: function (value51, value52) { return value51(value52); }, lhszw: "bFKLK", jbZte: "FeDph", AUDVV: "SIGKILL", GbFlJ: function (left24, right23) { return left24 !== right23; }, VDQWs: function (left25, right24) { return left25 > right24; }, zrAii: function (left26, right25) { return left26 !== right25; }, FKbiq: function (left27, right26) { return left27 === right26; }, kjkRM: 'error', JqHOO: function (left28, right27) { return left28 > right27; }, gMFMG: function (value53, value54, value55) { return value53(value54, value55); }, ZVzcp: 'AEloF', YyZEb: "-loglevel", thUCY: "copy", YGcxP: "-bsf:a", IyDYI: "aac_adtstoasc", yBaTX: 'frag_keyframe+empty_moov', gqNkw: "mp4", PhBPD: "pipe:1", RNcYl: function (value56, value57, value58) { return value56(value57, value58); }, sdIbl: "close" }; return new Promise((value59, value60) => { const helpers11 = { oahwo: function (value61, value62) { return helpers10.zrAii(value61, value62); }, SVwQn: function (left29, right28) { return left29 === right28; }, oVFKj: function (value63, value64) { return helpers10.FKbiq(value63, value64); }, gRFnp: "error", mxAKp: function (value65, value66) { return helpers10.FKbiq(value65, value66); }, SXtPW: function (value67, value68) { return helpers10.JqHOO(value67, value68); }, TzoFt: function (value69, value70) { return helpers10.oOpMj(value69, value70); }, zXYPQ: function (value71, value72, value73) { return helpers10.gMFMG(value71, value72, value73); } }; {
        const value74 = helpers10.gMFMG(spawn, FFMPEG, ["-loglevel", "error", '-i', value50, '-c', "copy", "-bsf:a", "aac_adtstoasc", "-movflags", "frag_keyframe+empty_moov", '-f', "mp4", "pipe:1"]), items2 = [];
        let value75 = 0, left30 = false;
        const helper = (value76, value77) => { const options = { qyQQu: function (value78, value79, value80) { return value78(value79, value80); } }; if (left30)
            return; left30 = true, helpers10.oOpMj(clearTimeout, value81); if (value76) {
            {
                try {
                    value74.kill("SIGKILL");
                }
                catch { }
                return helpers10.oOpMj(value60, value76);
            }
        } helpers10.oOpMj(value59, value77); }, value81 = helpers10.RNcYl(setTimeout, () => helper(new Error(LX.FFMPEG_TIMEOUT)), timeout);
        value74["stdout"].on("data", value82 => { {
            value75 += value82.length;
            if (helpers10.VDQWs(value75, maxBytes))
                return helpers10.oOpMj(helper, new Error(LX.VIDEO_TOO_LARGE));
            items2.push(value82);
        } }), value74.on("error", message2 => helper(new Error(__fmt(LX.FFMPEG_NOT_AVAILABLE, { error: message2.message })))), value74.on("close", value83 => { if (helpers11.mxAKp(value83, 0) && helpers11.SXtPW(value75, 0))
            return helper(null, Buffer.concat(items2)); helpers11.TzoFt(helper, new Error(helpers11.zXYPQ(__fmt, LX.FFMPEG_EXITED_CODE, { code: value83 }))); });
    } }); }
    function sendVideoBuffer(jid, value84, value85 = {}) { return jid['sock'].sendMessage(jid.jid, { video: value84, mimetype: "video/mp4", ...value85 }, { quoted: jid.msg }); }
    Cosmo({ pattern: "pinterest", fromMe: mode, desc: () => LX.DOWNLOAD_PINTEREST_VIDEO_IMAGE_FROM, type: "downloader" }, cmd("PINDL", async (reply4) => { const helpers12 = { sfSph: 'klickpin', TdWsX: function (left31, right29) { return left31 === right29; }, snYxM: 'video', Rrilk: "image", HsInh: function (value86, value87, value88) { return value86(value87, value88); }, mXkNv: "Pinterest", gAETN: "video/mp4" }, url = X.firstUrl(X.inputOf(reply4), RE.pin); if (!url)
        return reply4.reply(LX.USAGE_PINDL_PINTEREST_URL); await reply4.reply(LX.DOWNLOADING_PINTEREST_MEDIA); const result2 = await api("klickpin", { url: url }), value89 = result2.downloadUrl || result2.mp4 || result2["videos"]?.[0x0]?.url || result2.image || result2['images']?.[0x0]?.url; if (!value89)
        throw new Error(LX.DOWNLOAD_URL_NOT_FOUND); const value90 = helpers12.TdWsX(result2.type, "video") || /\.mp4(\?|$)/i.test(value89); return X.sendMedia(reply4, value90 ? 'video' : "image", value89, { caption: "*PINTEREST*\n\n*Title:* ".concat(helpers12.HsInh(clip, result2.title, 100) || "Pinterest"), ...value90 ? { mimetype: "video/mp4", fileName: "pinterest.mp4" } : {} }); })), Cosmo({ pattern: "spintrest", fromMe: mode, desc: () => LX.SEARCH_PINTEREST_IMAGES, type: "downloader" }, cmd("PINTEREST", async (reply5) => { const helpers13 = { DPyEb: function (left32, right30) { return left32 === right30; }, qECNB: "string", yUgls: function (value91, value92, value93) { return value91(value92, value93); }, QWrpb: 'pinterest', Hqill: function (left33, right31) { return left33 !== right31; }, QxFja: "QHuAX", LnHjq: "image", rIivf: function (value94, value95) { return value94(value95); }, SvhoU: function (left34, right32) { return left34 !== right32; }, ZfjdN: "OIEIb" }, text2 = X["inputOf"](reply5).trim(); if (!text2)
        return reply5.reply(LX.USAGE_PINTEREST_QUERY); await reply5.reply(LX.SEARCHING_PINTEREST); const result3 = await helpers13.yUgls(api, "pinterest", { query: text2 }), value96 = result3['results'] || [].filter(item => item.downloadUrl || item.image); if (!value96.length)
        throw new Error(LX.NO_IMAGES_FOUND); let value97 = 0; for (const value98 of value96.slice(0, 5)) {
        try {
            await X.sendMedia(reply5, "image", value98.downloadUrl || value98.image, { caption: helpers13.DPyEb(value97, 0) ? '*PINTEREST:*\x20'.concat(text2) : '' }), value97++, await helpers13.rIivf(SLEEP, 600);
        }
        catch (error3) {
            logger.warn("[PINTEREST] skip: ".concat(getError(error3)));
        }
    } if (!value97)
        throw new Error(LX.COULD_NOT_SEND_ANY_IMAGE); })), Cosmo({ pattern: "spplaylist", fromMe: mode, desc: () => LX.DOWNLOAD_TRACKS_FROM_A_SPOTIFY, type: 'downloader' }, cmd("SPOTIFY PLAYLIST", async (reply6) => { const helpers14 = { ZJasO: "SIGKILL", zeexi: function (value99, value100) { return value99(value100); }, yEbtu: function (value101, value102, value103) { return value101(value102, value103); }, ojBoD: function (value104, value105, value106, value107) { return value104(value105, value106, value107); }, wNJjH: function (left35, right33) { return left35 + right33; }, nGWTu: function (left36, right34) { return left36 + right34; }, hiJIu: "audio/mpeg", wyqTD: "BWVap", QqygA: 'cqEPw', NypDp: function (value108, value109) { return value108(value109); } }, text3 = X["inputOf"](reply6).trim(), url2 = X.firstUrl(text3, RE.spotifyPlaylist); if (!url2)
        return reply6.reply(LX.USAGE_SPPLAYLIST_PLAYLIST_URL_LIMIT); const text4 = text3["replace"](url2, '').trim(), value110 = Math.min(Math.max(helpers14.yEbtu(parseInt, text4, 10) || 5, 1), 10); await reply6.reply(helpers14.yEbtu(__fmt, LX.FETCHING_PLAYLIST_TRACKS, { v1: value110 })); const result4 = await helpers14.ojBoD(api, 'spotifyplaylist', { url: url2, limit: value110, offset: 0, download: true }, 180000), name = result4.playlist || {}, value111 = result4["tracks"] || [].filter(item2 => item2.downloadUrl); await sendCard(reply6, name.cover, helpers14.wNJjH(helpers14.nGWTu(helpers14.nGWTu(LX.SPOTIFY_PLAYLIST, "*Name:* ".concat(name.name || LX.NA, '\x0a')) + "*Owner:* ".concat(name.owner || LX.NA, '\x0a'), helpers14.yEbtu(__fmt, LX.TOTAL_TRACKS, { v1: name.totalTracks ?? LX.NA })), "*Sending:* ".concat(value111.length))); if (!value111.length)
        throw new Error(LX.NO_DOWNLOADABLE_TRACKS_FOUND); for (const title of value111) {
        try {
            await X.sendMedia(reply6, "audio", title.downloadUrl, { mimetype: "audio/mpeg", fileName: ''.concat(helpers14.yEbtu(cleanName, ''["concat"](title["artist"], " - ").concat(title.title), "track"), '.mp3') }), await SLEEP(800);
        }
        catch (error4) {
            logger.warn("[SPPLAYLIST] "["concat"](title["title"], ':\x20').concat(helpers14.NypDp(getError, error4))), await reply6.reply('*Failed:*\x20'.concat(title.title));
        }
    } })), Cosmo({ pattern: "spotify", fromMe: mode, desc: () => LX.SEARCH_A_SONG_AND_DOWNLOAD, type: "downloader" }, cmd("SPOTIFY", async (reply7) => { const helpers15 = { wgvvY: function (value112, value113, value114, value115) { return value112(value113, value114, value115); }, NDvuy: "spotifysearch", rLMKV: function (value116, value117, value118, value119) { return value116(value117, value118, value119); }, Tqofv: function (left37, right35) { return left37 + right35; }, HNHBK: function (left38, right36) { return left38 + right36; }, Pllrl: function (value120, value121, value122) { return value120(value121, value122); }, vyurX: "audio/mpeg", lZKjl: 'audio/mp4', XXPHV: "song", zTipC: 'mp3', uNnBd: 'm4a' }, text5 = X['inputOf'](reply7).trim(); if (!text5)
        return reply7.reply(LX.USAGE_SPOTIFY_SONG_NAME); await reply7.reply(LX.SEARCHING_SONG); const result5 = await helpers15.wgvvY(api, "spotifysearch", { search: text5 }, 90000), title2 = result5.topResult || result5.searchResults?.[0]; if (!title2)
        throw new Error(LX.NO_SONG_FOUND); const text6 = (result5["searchResults"] || [])["slice"](0x1, 0x5)["map"]((item3, index) => ''["concat"](index + 0x1, '.\x20')["concat"](item3["title"], " — ")['concat'](item3["artist"])).join('\x0a'); await helpers15.rLMKV(sendCard, reply7, title2.thumbnail, helpers15.Tqofv(helpers15.Tqofv(helpers15.Tqofv(helpers15.HNHBK(LX.SPOTIFY_SEARCH, '*Title:*\x20'.concat(title2.title, '\x0a')), '*Artist:*\x20'.concat(title2.artist, '\x0a')), "*Album:* ".concat(title2.album || LX.NA)), text6 ? helpers15.Pllrl(__fmt, LX.MORE_RESULTS, { v1: text6 }) : '')); const value123 = title2.downloadUrl || title2.previewUrl; if (!value123)
        throw new Error(LX.NO_AUDIO_URL_AVAILABLE); return X.sendMedia(reply7, "audio", value123, { mimetype: title2.downloadUrl ? "audio/mpeg" : "audio/mp4", fileName: ''["concat"](helpers15["Pllrl"](cleanName, ''["concat"](title2['artist'], '\x20-\x20')["concat"](title2["title"]), "song"), '.').concat(title2.downloadUrl ? "mp3" : "m4a") }); })), Cosmo({ pattern: "ginfo", fromMe: mode, desc: () => LX.GITHUB_PROFILE_INFO, type: "search" }, cmd('GITHUB', async (reply8) => { const helpers16 = { gcvmk: "githubuser", kfhOQ: function (left39, right37) { return left39 + right37; }, wrRnK: function (left40, right38) { return left40 + right38; }, XxfdD: function (left41, right39) { return left41 + right39; }, cVZtg: function (left42, right40) { return left42 + right40; }, eigwJ: function (left43, right41) { return left43 + right41; }, QpKKE: function (value124, value125, value126) { return value124(value125, value126); }, WqJCB: function (value127, value128) { return value127(value128); }, YQjEz: function (value129, value130, value131) { return value129(value130, value131); } }, value132 = X["inputOf"](reply8)["trim"]()['replace'](/^@/, '').split(/\s+/)[0]; if (!value132)
        return reply8.reply(LX.USAGE_GHSTALK_USERNAME); const result6 = await api("githubuser", { username: value132 }); return sendCard(reply8, result6.avatarUrl, helpers16.kfhOQ(helpers16.kfhOQ(helpers16.kfhOQ(helpers16.kfhOQ(helpers16.wrRnK(helpers16.XxfdD(helpers16.cVZtg(helpers16.kfhOQ(helpers16.eigwJ(LX.GITHUB_PROFILE, "*Username:* ".concat(result6.username, '\x0a')), "*Name:* ".concat(result6.name || LX.NA, '\x0a')) + '*Bio:*\x20'.concat(helpers16.QpKKE(clip, result6.bio, 200) || LX.NA, '\x0a'), '*Company:*\x20'.concat(result6.company || LX.NA, '\x0a')), "*Location:* ".concat(result6.location || LX.NA, '\x0a')), "*Blog:* ".concat(result6.blog || LX.NA, '\x0a')), helpers16.QpKKE(__fmt, LX.PUBLIC_REPOS, { v1: helpers16.WqJCB(num, result6.publicRepos) })), "*Gists:* ".concat(helpers16.WqJCB(num, result6.publicGists), '\x0a')) + "*Followers:* ".concat(num(result6.followers), '\x0a') + "*Following:* ".concat(helpers16.WqJCB(num, result6.following), '\x0a'), '*Joined:*\x20'.concat(String(result6["createdAt"] || '').slice(0, 10) || LX.NA, '\x0a\x0a')), ''.concat(result6.profileUrl || helpers16.YQjEz(__fmt, LX.HTTPS_GITHUB_COM, { v1: value132 })))); })), Cosmo({ pattern: 'lyrics', fromMe: mode, desc: () => LX.GET_SONG_LYRICS, type: "search" }, cmd("LYRICS", async (reply9) => { const helpers17 = { rWALa: function (value133, value134, value135) { return value133(value134, value135); }, QbBPF: "lyrics", cWZYR: function (value136, value137, value138) { return value136(value137, value138); }, QQMNf: function (left44, right42) { return left44 + right42; }, swUWs: function (left45, right43) { return left45 + right43; } }, text7 = X["inputOf"](reply9).trim(); if (!text7)
        return reply9.reply(LX.USAGE_LYRICS_SONG_NAME); await reply9.reply(LX.SEARCHING_LYRICS); const result7 = await helpers17.rWALa(api, "lyrics", { query: text7 }); if (!result7.lyrics)
        throw new Error(LX.LYRICS_NOT_FOUND); await helpers17.cWZYR(sendLong, reply9, helpers17.QQMNf(helpers17.swUWs("*LYRICS*\n\n" + "*Title:* ".concat(result7.title || text7, '\x0a'), "*Artist:* ".concat(result7.artist || LX.NA, '\x0a')), '*Album:*\x20'.concat(result7.album || LX.NA, '\x0a\x0a')) + result7.lyrics); }));
    function firstArray(value139) { const helpers18 = { xiTEG: function (value140, value141) { return value140(value141); }, FDOyn: function (left46, right44) { return left46 + right44; }, bvuNg: "results", nXMEd: 'result', xFMTM: 'data', XCEvR: "videos", YwiHR: "vBTLP", ONWLa: function (left47, right45) { return left47 === right45; }, mCZys: "object", eVmQz: function (left48, right46) { return left48 !== right46; }, jBBLJ: 'qcsfe' }; for (const value142 of ["results", "result", "data", "videos", "items"]) {
        {
            if (Array.isArray(value139[value142]))
                return value139[value142];
            if (value139[value142] && helpers18.ONWLa(typeof value139[value142], "object")) {
                {
                    const value143 = firstArray(value139[value142]);
                    if (value143.length)
                        return value143;
                }
            }
        }
    } return Array.isArray(value139) ? value139 : []; }
    function searchCommand({ pattern: pattern, endpoint: value144, tag: value145, label: value146 }) { const helpers19 = { TdvLr: function (left49, right47) { return left49 !== right47; }, JxnKE: "rLoOM", IgDJC: " • ", SHAgZ: function (left50, right48) { return left50 + right48; }, pHTxa: function (value147, value148) { return value147(value148); }, loDcw: function (left51, right49) { return left51 || right49; }, COOrw: "1|4|3|2|0", gxriJ: function (value149, value150) { return value149(value150); }, jnFuV: "SIGKILL", xzUor: function (left52, right50) { return left52 !== right50; }, tEFFY: "xmigt", xGtVW: "IFRfT", EDIBp: function (value151, value152, value153) { return value151(value152, value153); }, cnTcb: function (value154, value155) { return value154(value155); }, KsGAi: function (value156, value157, value158) { return value156(value157, value158); }, leOsk: function (value159, value160, value161) { return value159(value160, value161); }, CnkJc: 'search', aWMfu: function (value162, value163, value164) { return value162(value163, value164); } }; helpers19.leOsk(Cosmo, { pattern: pattern, fromMe: mode, desc: () => __fmt(LX.SEARCH_COMMAND_DESC, { label: value146 }), type: "search" }, helpers19.aWMfu(cmd, value145, async (reply10) => { const helpers20 = { DovKP: "1|4|3|2|0", IdifT: function (value165, value166) { return helpers19.gxriJ(value165, value166); }, bbgTQ: "SIGKILL", NbJyo: function (value167, value168) { return helpers19.pHTxa(value167, value168); }, zDgrk: function (value169, value170) { return helpers19.pHTxa(value169, value170); } }; {
        const text8 = X["inputOf"](reply10).trim();
        if (!text8)
            return reply10.reply(__fmt(LX.USAGE_SEARCH_QUERY, { pattern: pattern }));
        await reply10.reply(LX.SEARCHING_PLAIN);
        const result8 = await helpers19.EDIBp(api, value144, { query: text8 }), items3 = helpers19["cnTcb"](firstArray, result8).slice(0, 10);
        if (!items3.length)
            throw new Error(LX.NO_RESULTS_FOUND);
        const items4 = items3.map((item4, index2) => { {
            const value171 = clip(item4.title || item4.name || LX.UNTITLED, 90), value172 = item4.url || item4.link || item4.videoUrl || '', text9 = [item4["duration"], item4["views"], item4["quality"]]['filter'](Boolean).join(" • ");
            return '*'["concat"](helpers19["SHAgZ"](index2, 0x1), ".* ")["concat"](value171)['concat'](text9 ? '\x0a\x20\x20\x20\x20'['concat'](text9) : '').concat(value172 ? "\n    ".concat(value172) : '');
        } });
        await helpers19.KsGAi(sendLong, reply10, '*'["concat"](value146["toUpperCase"](), " — ")['concat'](text8, '*\x0a\x0a').concat(items4.join('\x0a\x0a')));
    } })); }
    searchCommand({ pattern: "xnxx", endpoint: "xnxxsearch", tag: "XNXX", label: "XNXX" }), searchCommand({ pattern: 'xvideos', endpoint: "xvideosearch", tag: "XVIDEOS", label: "XVideos" }), Cosmo({ pattern: "ttstalk", fromMe: mode, desc: () => LX.TIKTOK_PROFILE_INFO, type: "search" }, cmd('TTSTALK', async (reply11) => { const helpers21 = { kxgqb: function (value173, value174, value175) { return value173(value174, value175); }, PNHos: "tiktokstalk", dJRzk: function (value176, value177, value178, value179) { return value176(value177, value178, value179); }, IKSLe: function (left53, right51) { return left53 + right51; }, jfZmU: function (left54, right52) { return left54 + right52; }, FCOas: function (left55, right53) { return left55 + right53; }, CAOdA: function (value180, value181, value182) { return value180(value181, value182); }, fcIXn: function (value183, value184) { return value183(value184); }, JNHmg: function (value185, value186, value187) { return value185(value186, value187); } }, value188 = X["inputOf"](reply11)["trim"]()["replace"](/^@/, '').split(/\s+/)[0]; if (!value188)
        return reply11.reply(LX.USAGE_TTSTALK_USERNAME); const result9 = await helpers21.kxgqb(api, "tiktokstalk", { user: value188 }), value189 = result9.data || result9; if (!value189.username)
        throw new Error(LX.USER_NOT_FOUND); return helpers21.dJRzk(sendCard, reply11, value189.avatar, helpers21.IKSLe(helpers21.IKSLe(helpers21.IKSLe(helpers21.IKSLe(helpers21.IKSLe(helpers21.jfZmU(helpers21.FCOas(LX.TIKTOK_PROFILE + "*Username:* @".concat(value189.username, '\x0a') + '*Nickname:*\x20'.concat(value189.nickname || LX.NA, '\x0a'), "*Verified:* ".concat(value189.verified ? "Yes" : 'No', '\x0a')), "*Bio:* ".concat(helpers21.CAOdA(clip, value189.bio, 200) || LX.NA, '\x0a')), "*Followers:* ".concat(helpers21.fcIXn(num, value189.followers), '\x0a')), "*Following:* ".concat(helpers21.fcIXn(num, value189.following), '\x0a')), "*Likes:* ".concat(helpers21.fcIXn(num, value189.likes), '\x0a')), '*Videos:*\x20'.concat(helpers21.fcIXn(num, value189.videos), '\x0a\x0a')), helpers21.JNHmg(__fmt, LX.HTTPS_WWW_TIKTOK_COM, { v1: value189.username }))); })), Cosmo({ pattern: 'dailymotion', fromMe: mode, desc: () => LX.DOWNLOAD_DAILYMOTION_VIDEOS, type: "downloader" }, cmd("DAILYMOTION", async (reply12) => { const helpers22 = { eyjds: function (left56, right54) { return left56 + right54; }, EGxht: function (value190, value191, value192, value193) { return value190(value191, value192, value193); }, kbkbc: function (left57, right55) { return left57 + right55; }, YlxRI: function (value194, value195, value196) { return value194(value195, value196); }, uduzP: function (value197, value198) { return value197(value198); }, xLiqV: function (value199, value200, value201, value202) { return value199(value200, value201, value202); }, ltOvn: "video/mp4", QEPUe: function (value203, value204, value205) { return value203(value204, value205); }, GDUng: 'dailymotion', eGfCl: function (left58, right56) { return left58 !== right56; }, ypjAZ: 'EvocL', EYECk: function (value206, value207, value208) { return value206(value207, value208); }, xJNzJ: 'video', YkSug: function (value209, value210, value211) { return value209(value210, value211); } }, url3 = X.firstUrl(X.inputOf(reply12), RE.dailymotion); if (!url3)
        return reply12.reply(LX.USAGE_DAILYMOTION_DAILYMOTION_URL); await reply12.reply(LX.DOWNLOADING_DAILYMOTION_VIDEO); const result10 = await helpers22.EGxht(api, "dailymotiondl", { url: url3 }, 90000), value212 = result10.bestDownload || result10["streams"]?.[0x0]?.url; if (!value212)
        throw new Error(LX.VIDEO_URL_NOT_FOUND); const value213 = helpers22.eyjds(helpers22.kbkbc(helpers22.eyjds("*DAILYMOTION*\n\n", '*Title:*\x20'.concat(helpers22.YlxRI(clip, result10.title, 100) || LX.NA, '\x0a')), "*Owner:* ".concat(result10.owner || LX.NA, '\x0a')), "*Duration:* ".concat(result10.duration ?? LX.NA, 's')); if (/\.m3u8(\?|$)/i.test(value212))
        try {
            const result11 = await helpers22.uduzP(hlsToBuffer, value212);
            return await helpers22.xLiqV(sendVideoBuffer, reply12, result11, { caption: value213, mimetype: "video/mp4", fileName: ''.concat(helpers22.QEPUe(cleanName, result10.title, "dailymotion"), ".mp4") });
        }
        catch (error5) {
            return logger.warn("[DAILYMOTION] HLS convert failed: ".concat(helpers22.uduzP(getError, error5))), reply12.reply(helpers22.kbkbc(helpers22.YlxRI(__fmt, LX.COULD_NOT_CONVERT_STREAM_TO, { v1: value213 }), helpers22.EYECk(__fmt, LX.STREAM_LINK_OPEN_IN_A, { v1: value212 })));
        } return X.sendMedia(reply12, "video", value212, { caption: value213, mimetype: "video/mp4", fileName: ''.concat(helpers22.YkSug(cleanName, result10.title, "dailymotion"), '.mp4') }); })), Cosmo({ pattern: 'fb', fromMe: mode, desc: () => LX.DOWNLOAD_FACEBOOK_VIDEOS, type: "downloader" }, cmd('FACEBOOK', async (reply13) => { const helpers23 = { RnIRW: function (value214, value215, value216, value217) { return value214(value215, value216, value217); }, xIoFZ: "fbdl", GLVzJ: "video", vZozi: function (value218, value219, value220) { return value218(value219, value220); }, aBdXG: function (value221, value222, value223) { return value221(value222, value223); }, KmgjY: "video/mp4", FUkpA: 'facebook-video.mp4' }, url4 = X.firstUrl(X.inputOf(reply13), RE.facebook); if (!url4)
        return reply13.reply(LX.USAGE_FB_FACEBOOK_VIDEO_URL); await reply13.reply(LX.DOWNLOADING_FACEBOOK_VIDEO); const result12 = await helpers23.RnIRW(api, "fbdl", { url: url4 }, 90000), value224 = result12.hdUrl || result12.downloadUrl || result12.sdUrl; if (!value224)
        throw new Error(LX.VIDEO_URL_NOT_FOUND); return X.sendMedia(reply13, "video", value224, { caption: helpers23.vZozi(__fmt, LX.FACEBOOK_CARD, { title: helpers23.aBdXG(clip, result12.title, 120) || LX.FACEBOOK_VIDEO, quality: result12.hdUrl ? 'HD' : 'SD' }), mimetype: "video/mp4", fileName: "facebook-video.mp4" }); }));
    const igKind = type => /video/i.test(type.type || '') ? 'Video' : "Photo";
    async function sendIgItems(value225, value226, value227, left59 = false) { const helpers24 = { ZOnMc: function (left60, right57) { return left60 !== right57; }, tDEsB: "vgkoS", qnpMc: "video", YoMcv: function (left61, right58) { return left61 === right58; }, guweW: "video/mp4", bAzjo: function (value228, value229) { return value228(value229); } }; let value230 = 0; for (const left62 of value227) {
        const url5 = value226[left62];
        if (!url5)
            continue;
        const value231 = /video/i.test(url5.type || '');
        try {
            await X.sendMedia(value225, value231 ? "video" : "image", url5.url, { caption: left59 && helpers24.YoMcv(value230, 0) ? '*INSTAGRAM*\x0a\x0a*Media:*\x20'.concat(value226.length) : '', ...value231 ? { mimetype: "video/mp4" } : {} }), value230++, await helpers24.bAzjo(SLEEP, 600);
        }
        catch (error6) {
            logger.warn("[INSTAGRAM] item "["concat"](left62 + 0x1, ':\x20').concat(getError(error6)));
        }
    } if (!value230)
        throw new Error(LX.COULD_NOT_SEND_ANY_MEDIA); return value230; }
    async function fetchIgMedia(url6) { const options2 = { TLLGC: function (value232, value233, value234, value235) { return value232(value233, value234, value235); }, SRTvG: "igdl2", wyXFu: "video" }, result13 = await options2.TLLGC(api, "igdl2", { url: url6 }, 90000); let left63 = Array.isArray(result13.media) ? result13['media'].filter(item5 => item5 && item5.url) : []; return !left63.length && result13.downloadUrl && (left63 = [{ type: "video", url: result13.downloadUrl }]), left63.slice(0, 10); }
    pollCore.registerAction("igdl_pick", async ({ sock: sock, chat: jid2, selected: value236, voter: value237, payload: value238 }) => { const helpers25 = { PABOJ: "Title", NKsHu: function (value239, value240, value241) { return value239(value240, value241); }, VHBzr: "Channel", KKXlm: "Duration", ZnYPk: "Views", LNEnE: function (value242, value243) { return value242(value243); }, VrZlb: 'Uploaded', jjTyb: function (value244, value245) { return value244(value245); }, cvLsU: "COSMO", qTlLy: "YOUTUBE", DDNqy: function (value246, value247) { return value246(value247); }, CqaOe: "Reply with a number", HgDRa: "Valid for 2 min", ANmBr: " • ", pFXhl: function (left64, right59) { return left64 + right59; }, ffRat: function (value248, value249) { return value248(value249); }, QKSfo: function (left65, right60) { return left65 || right60; }, HYFeb: function (left66, right61) { return left66 === right61; }, cmgOu: "HJBHo", HoYVK: "RcFNx", HYuMs: function (left67, right62) { return left67 >= right62; }, eqbEj: function (left68, right63) { return left68 <= right63; }, brVTb: function (left69, right64) { return left69 - right64; }, hpLuV: function (left70, right65) { return left70 * right65; }, sEAKF: "LEQJY", FxWdL: "dlTEz", FSnmR: function (value250, value251) { return value250(value251); }, MaTOY: function (left71, right66) { return left71 === right66; }, BXrIp: function (value252, value253, value254) { return value252(value253, value254); }, ApxwG: function (value255, value256, value257, value258) { return value255(value256, value257, value258); }, qvGwe: function (value259, value260) { return value259(value260); } }; logger.info("[INSTAGRAM] vote from "['concat'](value237, ':\x20').concat(JSON.stringify(value236))); let left72 = value238?.media || []; if (!left72.length)
        return; const value261 = helpers25.ffRat(String, helpers25.QKSfo(value237, '')); value238.sent = value238.sent || {}; const set = new Set(value238.sent[value261] || []); let items5 = []; for (const value262 of value236) {
        {
            if (/^all/i.test(value262)) {
                items5 = left72.map((item6, index3) => index3);
                break;
            }
            const left73 = parseInt(value262, 10);
            if (helpers25.HYuMs(left73, 1) && helpers25.eqbEj(left73, left72.length))
                items5.push(left73 - 1);
        }
    } items5 = [...new Set(items5)].filter(item7 => !set.has(item7)); if (!items5.length)
        return; try {
        if (value238.link && helpers25.brVTb(Date.now(), value238.fetchedAt || 0) > helpers25.hpLuV(helpers25.hpLuV(5, 60), 1000)) {
            try {
                const result14 = await helpers25.FSnmR(fetchIgMedia, value238.link);
                helpers25.MaTOY(result14.length, left72.length) && (left72 = result14, value238.media = result14, value238.fetchedAt = Date.now());
            }
            catch (error7) {
                logger.warn('[INSTAGRAM]\x20refresh\x20failed,\x20using\x20saved\x20links:\x20'.concat(getError(error7)));
            }
        }
        await sock["sendMessage"](jid2, { 'text': helpers25['BXrIp'](__fmt, LX['SENDING_MEDIA'], { 'count': items5['length'] }) }).catch(() => { });
        const result15 = await helpers25.ApxwG(sendIgItems, { sock: sock, jid: jid2 }, left72, items5);
        items5.forEach(item8 => set.add(item8)), value238.sent[value261] = [...set], logger.info("[INSTAGRAM] sent "["concat"](result15, " item(s) to ").concat(jid2));
    }
    catch (error8) {
        logger.error("[INSTAGRAM] poll download: ".concat(helpers25.qvGwe(getError, error8))), await sock["sendMessage"](jid2, { 'text': helpers25["NKsHu"](__fmt, LX["INSTAGRAM_FAILED"], { 'v1': helpers25['DDNqy'](getError, error8) }) }).catch(() => { });
    } }), Cosmo({ pattern: "insta", fromMe: mode, desc: () => LX.DOWNLOAD_INSTAGRAM_POSTS_REELS_AND, type: "downloader" }, cmd("INSTAGRAM", async (jid3) => { const helpers26 = { LaJur: '*$1*', FogKb: "_$1_", YarMe: function (left74, right67) { return left74 === right67; }, hujaZ: function (left75, right68) { return left75 !== right68; }, AZxFo: 'lOzuj', kUJJm: function (value263, value264, value265) { return value263(value264, value265); } }, value266 = X.firstUrl(X.inputOf(jid3), RE.instagram); if (!value266)
        return jid3.reply(LX.USAGE_IGDL_INSTAGRAM_URL); await jid3.reply(LX.DOWNLOADING_INSTAGRAM_MEDIA); let result16 = await fetchIgMedia(value266); if (!result16.length)
        throw new Error(LX.NO_MEDIA_FOUND); if (helpers26.YarMe(result16.length, 1)) {
        {
            await sendIgItems({ sock: jid3.sock, jid: jid3.jid, msg: jid3.msg }, result16, [0], true);
            return;
        }
    } const items6 = result16.map((item9, index4) => ''["concat"](index4 + 0x1, '.\x20').concat(igKind(item9))); items6.push("All (".concat(result16.length, " media)")), await pollCore.sendPoll(jid3.jid, { title: helpers26.kUJJm(__fmt, LX.INSTAGRAM_MEDIA_FOUND_SELECT_WHAT, { v1: result16.length }), options: items6, action: 'igdl_pick', payload: { media: result16, link: value266, fetchedAt: Date.now(), sent: {} }, multi: true }); }));
    const IMG_EXT = /\.(?:jpe?g|png|webp|gif)(?:\?|$)/i;
    function findMediaUrl(value267, value268 = [], left76 = 0) { const helpers27 = { tGGfl: function (left77, right69) { return left77 === right69; }, uYJUq: function (value269, value270) { return value269(value270); }, dEUAt: 'string', jyiKn: "DCbaa", qCcIa: function (value271, value272, value273, value274) { return value271(value272, value273, value274); }, yQVDw: function (left78, right70) { return left78 + right70; }, SXutS: "object", KqgkC: function (left79, right71) { return left79 + right71; } }; if (!value267 || left76 > 8)
        return null; if (typeof value267 === "string")
        return /^https?:\/\//i.test(value267) && !IMG_EXT.test(value267) ? value267 : null; if (Array.isArray(value267)) {
        {
            for (const value275 of value267) {
                const value276 = helpers27.qCcIa(findMediaUrl, value275, value268, helpers27.yQVDw(left76, 1));
                if (value276)
                    return value276;
            }
            return null;
        }
    } if (typeof value267 !== "object")
        return null; for (const value277 of value268) {
        const value278 = findMediaUrl(value267[value277], value268, helpers27.yQVDw(left76, 1));
        if (value278)
            return value278;
    } for (const value279 of Object.values(value267)) {
        const value280 = findMediaUrl(value279, value268, helpers27.KqgkC(left76, 1));
        if (value280)
            return value280;
    } return null; }
    function mdToWa(value281) { const options3 = { iGXnT: function (left80, right72) { return left80 || right72; }, sNize: "*$1*", PreXz: '_$1_' }; return String(options3["iGXnT"](value281, ''))["replace"](/^#{1,6}\s+(.+)$/gm, "*$1*")["replace"](/\*\*(.+?)\*\*/g, "*$1*")['replace'](/__(.+?)__/g, "_$1_")["replace"](/^\s*[-*]\s+/gm, '•\x20').trim(); }
    Cosmo({ pattern: 'xnxxdl', fromMe: mode, desc: () => LX.DOWNLOAD_VIDEO_FROM_A_LINK, type: "downloader" }, cmd('XNXXDL', async (reply14) => { const helpers28 = { jZWjA: "xnxx", DxIsK: "high", eWZUl: 'download_url', cWuoM: "downloadUrl", STbtD: "mp4", RafHe: "low", GfiKF: "Video", ycICM: function (value282, value283) { return value282(value283); }, CFIex: function (value284, value285, value286, value287) { return value284(value285, value286, value287); }, Evhst: "video/mp4", XQfpd: "video", GgOHe: function (value288, value289, value290) { return value288(value289, value290); } }, url7 = X.firstUrl(X.inputOf(reply14), /xnxx\.[a-z]+\//i); if (!url7)
        return reply14.reply(LX.USAGE_XNXXDL_VIDEO_URL); await reply14.reply(LX.DOWNLOADING_VIDEO); const result17 = await api("xnxx", { url: url7 }, 120000), title3 = result17.result ?? result17.data ?? result17, value291 = findMediaUrl(title3, ["high", 'hd', "download_url", "downloadUrl", "mp4", "video", "low", 'url', "link"]); if (!value291)
        throw new Error(LX.VIDEO_URL_NOT_FOUND); const value292 = clip(title3.title || result17.title, 100) || "Video", items7 = "*VIDEO*\n\n*Title:* ".concat(value292); if (/\.m3u8(\?|$)/i.test(value291)) {
        const result18 = await helpers28.ycICM(hlsToBuffer, value291);
        return helpers28.CFIex(sendVideoBuffer, reply14, result18, { caption: items7, mimetype: "video/mp4", fileName: ''.concat(cleanName(value292, "video"), ".mp4") });
    } return X.sendMedia(reply14, "video", value291, { caption: items7, mimetype: "video/mp4", fileName: ''.concat(helpers28.GgOHe(cleanName, value292, "video"), ".mp4") }); })), Cosmo({ pattern: "tiktok", fromMe: mode, desc: () => LX.DOWNLOAD_TIKTOK_VIDEO_ADD_MP3, type: "downloader" }, cmd('TIKTOK', async (reply15) => { const helpers29 = { wKwGg: function (value293, value294, value295) { return value293(value294, value295); }, SsTIN: function (value296, value297, value298, value299) { return value296(value297, value298, value299); }, EsVAU: "tikdl", srYHd: "audio", EiBxZ: "audio/mpeg", OYiju: "tiktok", UIUqa: function (left81, right73) { return left81 + right73; }, WbhlR: function (value300, value301) { return value300(value301); }, fVaGC: function (value302, value303) { return value302(value303); }, DXvtj: "video/mp4", CLzOX: "tiktok.mp4" }, text10 = X['inputOf'](reply15).trim(), url8 = X.firstUrl(text10, /tiktok\.com\//i); if (!url8)
        return reply15.reply(LX.USAGE_TIKTOK_TIKTOK_URL_MP3); const value304 = /\bmp3\b/i.test(text10.replace(url8, '')); await reply15.reply(helpers29.wKwGg(__fmt, LX.DOWNLOADING_TIKTOK, { v1: value304 ? 'audio' : "video" })); const result19 = await helpers29.SsTIN(api, "tikdl", { url: url8 }, 90000); if (value304) {
        if (!result19.mp3DownloadLink)
            throw new Error(LX.MP3_LINK_NOT_FOUND);
        return X.sendMedia(reply15, "audio", result19.mp3DownloadLink, { mimetype: "audio/mpeg", fileName: ''.concat(cleanName(result19.author, "tiktok"), ".mp3") });
    } if (!result19.downloadLink)
        throw new Error(LX.VIDEO_LINK_NOT_FOUND); return X.sendMedia(reply15, "video", result19.downloadLink, { caption: helpers29.UIUqa(helpers29.UIUqa('*TIKTOK*\x0a\x0a', "*Author:* ".concat(clip(result19.author, 60) || LX.NA, '\x0a')) + '*Caption:*\x20'.concat(clip(result19.description, 150) || LX.NA, '\x0a'), helpers29.wKwGg(__fmt, LX.TIKTOK_STATS, { likes: helpers29.WbhlR(num, result19.likes), comments: helpers29.fVaGC(num, result19.comments) })), mimetype: "video/mp4", fileName: "tiktok.mp4" }); })), Cosmo({ pattern: "twdl", fromMe: mode, desc: () => LX.DOWNLOAD_TWITTER_X_VIDEOS_AND, type: "downloader" }, cmd("TWITTER", async (reply16) => { const helpers30 = { swvaA: function (value305, value306, value307, value308) { return value305(value306, value307, value308); }, FiKyT: 'twitter', TFCVt: function (left82, right74) { return left82 + right74; }, uwgEP: function (left83, right75) { return left83 + right75; }, Rggzv: function (value309, value310, value311) { return value309(value310, value311); }, wKEfD: function (value312, value313) { return value312(value313); }, iDulG: function (value314, value315) { return value314(value315); }, PqRed: function (value316, value317, value318) { return value316(value317, value318); }, YGpaW: 'video', NCoSG: "image", whIET: function (left84, right76) { return left84 === right76; }, AWeVV: "video/mp4", MFRlb: function (value319, value320) { return value319(value320); } }, url9 = X.firstUrl(X.inputOf(reply16), /(?:twitter|x)\.com\//i); if (!url9)
        return reply16.reply(LX.USAGE_TWDL_TWEET_URL); await reply16.reply(LX.DOWNLOADING_TWEET_MEDIA); const result20 = await helpers30.swvaA(api, "twitter", { url: url9 }, 90000), value321 = Array.isArray(result20.media) ? result20["media"].filter(item10 => item10.url) : [], value322 = helpers30.TFCVt(helpers30.TFCVt(helpers30.uwgEP("*TWITTER / X*\n\n", "*Author:* "["concat"](result20["author"] || LX['NA'], " (@").concat(result20.screenName || LX.NA, ')\x0a')), "*Tweet:* ".concat(clip(result20.text, 250) || LX.NA, '\x0a')), helpers30.Rggzv(__fmt, LX.TWEET_STATS, { likes: helpers30.wKEfD(num, result20.likes), retweets: helpers30.iDulG(num, result20.retweets) })); if (!value321.length)
        return reply16.reply(helpers30.PqRed(__fmt, LX.NO_MEDIA_IN_THIS_TWEET, { v1: value322 })); let value323 = 0; for (const [item11, item12] of value321["slice"](0x0, 0xa).entries()) {
        const value324 = /video|gif/i.test(item12.type || '');
        try {
            await X.sendMedia(reply16, value324 ? "video" : "image", item12.url, { caption: helpers30.whIET(item11, 0) ? value322 : '', ...value324 ? { mimetype: "video/mp4" } : {} }), value323++, await helpers30.MFRlb(SLEEP, 600);
        }
        catch (error9) {
            logger.warn("[TWITTER] item "['concat'](item11 + 0x1, ':\x20').concat(getError(error9)));
        }
    } if (!value323)
        throw new Error(LX.COULD_NOT_SEND_ANY_MEDIA); })), Cosmo({ pattern: 'ytsearch', fromMe: mode, desc: () => LX.SEARCH_YOUTUBE_TITLES_LINKS, type: "search" }, cmd('YTSEARCH', async (reply17) => { const helpers31 = { dNgqu: function (value325, value326, value327) { return value325(value326, value327); }, trFGt: function (value328, value329, value330, value331) { return value328(value329, value330, value331); } }, text11 = X['inputOf'](reply17).trim(); if (!text11)
        return reply17.reply(LX.USAGE_YTSEARCH_QUERY); await reply17.reply(LX.SEARCHING_YOUTUBE); const result21 = await helpers31.dNgqu(api, "ytsearch", { query: text11 }), value332 = result21["results"] || [].slice(0, 8); if (!value332.length)
        throw new Error(LX.NO_RESULTS_FOUND); const items8 = value332.map((item13, index5) => '*'["concat"](index5 + 0x1, ".* ").concat(clip(item13.title, 90), '\x0a') + '\x20\x20\x20\x20'["concat"](item13['author'] || LX['NA'], " • ")["concat"](item13['duration'] || LX['NA'], " • ")['concat'](num(item13["views"]), " views • ").concat(item13.ago || '', '\x0a') + "    ".concat(item13.url)); return helpers31.trFGt(sendCard, reply17, value332[0x0].thumbnail, "*YOUTUBE — "['concat'](text11, "*\n\n").concat(items8.join('\x0a\x0a'))); })), Cosmo({ pattern: "grepo", fromMe: mode, desc: () => LX.SEARCH_GITHUB_REPOSITORIES, type: 'search' }, cmd('GITHUB\x20REPO', async (reply18) => { const helpers32 = { SPNUT: function (value333, value334, value335) { return value333(value334, value335); }, iuuBM: "githubrepo", cwipV: function (value336, value337, value338, value339) { return value336(value337, value338, value339); } }, text12 = X["inputOf"](reply18).trim(); if (!text12)
        return reply18.reply(LX.USAGE_GITHUBREPO_NAME); const result22 = await helpers32.SPNUT(api, "githubrepo", { query: text12 }), value340 = result22['repositories'] || [].slice(0, 8); if (!value340.length)
        throw new Error(LX.NO_REPOSITORIES_FOUND); const items9 = value340.map((item14, index6) => '*'["concat"](index6 + 0x1, ".* ").concat(item14.fullName, '\x0a') + "    ".concat(clip(item14.description, 100) || 'No\x20description', '\x0a') + "    ⭐ "['concat'](num(item14["stars"]), " • 🍴 ")["concat"](num(item14['forks']), " • ").concat(item14.language || LX.NA, '\x0a') + '\x20\x20\x20\x20'.concat(item14.url)); return helpers32.cwipV(sendCard, reply18, value340[0x0].avatar, helpers32.SPNUT(__fmt, LX.GITHUB_REPOS, { v1: text12, v2: result22.totalCount ?? value340.length, v3: items9.join('\x0a\x0a') })); })), Cosmo({ pattern: "iginfo", fromMe: mode, desc: () => LX.INSTAGRAM_PROFILE_INFO, type: "search" }, cmd("IGSTALK", async (reply19) => { const helpers33 = { UngxV: "instastalk", aIxuE: function (value341, value342, value343, value344) { return value341(value342, value343, value344); }, jBVZQ: function (left85, right77) { return left85 + right77; }, OGuZt: function (left86, right78) { return left86 + right78; }, YDsNa: function (left87, right79) { return left87 + right79; }, ZdAld: function (left88, right80) { return left88 + right80; }, SMwmh: function (left89, right81) { return left89 + right81; }, vWSVF: function (value345, value346) { return value345(value346); }, NeWbb: function (value347, value348) { return value347(value348); }, cDJpU: "Yes", QDNza: function (value349, value350, value351) { return value349(value350, value351); } }, value352 = X["inputOf"](reply19)["trim"]()["replace"](/^@/, '').split(/\s+/)[0]; if (!value352)
        return reply19.reply(LX.USAGE_IGSTALK_USERNAME); const result23 = await api("instastalk", { user: value352 }), name2 = result23.data || result23; if (!name2.username)
        throw new Error(LX.USER_NOT_FOUND); return helpers33.aIxuE(sendCard, reply19, name2.photo, helpers33.jBVZQ(helpers33.OGuZt(helpers33.YDsNa(helpers33.jBVZQ(helpers33.ZdAld(helpers33.jBVZQ(helpers33.SMwmh(LX.INSTAGRAM_PROFILE, "*Username:* @".concat(name2.username, '\x0a')), "*Name:* ".concat(name2.name || LX.NA, '\x0a')), "*Bio:* ".concat(clip(name2.about, 200) || LX.NA, '\x0a')), "*Followers:* ".concat(helpers33.vWSVF(num, name2.follower), '\x0a')), "*Following:* ".concat(helpers33.vWSVF(num, name2.following), '\x0a')), "*Posts:* ".concat(helpers33.NeWbb(num, name2.post), '\x0a')), '*Private:*\x20'.concat(name2.private ? "Yes" : 'No', '\x0a\x0a')) + ''.concat(name2.profile || helpers33.QDNza(__fmt, LX.HTTPS_WWW_INSTAGRAM_COM, { v1: name2.username }))); }));
    function aiCommand({ pattern: pattern2, endpoint: value353, tag: value354, label: value355 }) { const helpers34 = { KWSeW: function (left90, right82) { return left90 === right82; }, PPDDe: "xJwAY", tlnxi: "string", eNZyd: function (value356, value357, value358) { return value356(value357, value358); }, zLRqu: function (value359, value360) { return value359(value360); }, YeuAH: function (value361, value362, value363) { return value361(value362, value363); }, ByMFD: function (value364, value365, value366) { return value364(value365, value366); } }; helpers34.YeuAH(Cosmo, { pattern: pattern2, fromMe: mode, desc: () => __fmt(LX.ASK_AI_DESC, { label: value355 }), type: 'ai' }, helpers34.ByMFD(cmd, value354, async (reply20) => { {
        const text13 = X["inputOf"](reply20).trim();
        if (!text13)
            return reply20.reply(__fmt(LX.USAGE_YOUR_QUESTION, { v1: pattern2 }));
        const result24 = await api(value353, { prompt: text13 }, 120000), value367 = result24.result ?? result24.response ?? result24.answer ?? result24.data;
        if (!value367 || typeof value367 !== "string")
            throw new Error(LX.EMPTY_AI_RESPONSE);
        await helpers34.eNZyd(sendLong, reply20, helpers34.zLRqu(mdToWa, value367));
    } })); }
    aiCommand({ pattern: 'gpt', endpoint: "chatgpt", tag: "CHATGPT", label: "ChatGPT" }), aiCommand({ pattern: "gemini", endpoint: "gemini", tag: 'GEMINI', label: "Gemini" });
}
{
    const axios = require("axios"), { Cosmo, mode, logger, registerReplyMenu, toBoldSans } = require("../lib"), X = require("../lib/functions/xenos"), XENOS_SEARCH_API = "https://xenosirapis.zone.id/api/ytsearch", SEARCH_API = "https://xenoytserch.vercel.app/api/ytsearch?q=", MP3_API = 'https://xenoytdl-2.vercel.app/api/youtube?format=mp3&url=', SONG_API = "https://xenoytdl-2.vercel.app/api/youtube?url=", MP4_API = "https://xenosirapis.zone.id/api/ytmp4dl", OEMBED_API = "https://www.youtube.com/oembed", MENU_TTL = 120000, DEFAULT_VIDEO_QUALITY = "720", QUALITY_OPTIONS = [{ value: "144", note: "Low" }, { value: "240", note: "Basic" }, { value: "360", note: "Standard" }, { value: "480", note: "Good" }, { value: "720", note: 'HD' }, { value: "1080", note: 'Full\x20HD' }], YOUTUBE = /youtu\.be\/|youtube\.com\//i, YOUTUBE_STRICT = /^https?:\/\/(?:www\.|m\.)?(?:youtube\.com|youtu\.be)\//i, MSG = { audioUsage: LX.USAGE_YTA_SONG_NAME_YOUTUBE, videoUsage: LX.USAGE_YTV_YOUTUBE_URL, invalid: LX.INVALID_YOUTUBE_URL, searching: LX.SEARCHING_YOUTUBE, downloadingAudio: LX.DOWNLOADING_MP3, downloadingVideo: LX.DOWNLOADING_VIDEO_2 };
    function getError(message3) { const options4 = { IngdM: function (value368, value369) { return value368(value369); } }; return options4["IngdM"](String, message3?.['message'] || LX["UNKNOWN_ERROR"]).slice(0, 300); }
    function parseBody(value370) { const options5 = { JJCKM: function (left91, right83) { return left91 === right83; }, OkuTe: "string" }; if (options5.JJCKM(typeof value370, "string"))
        try {
            return JSON.parse(value370);
        }
        catch {
            throw new Error(LX.INVALID_API_JSON_RESPONSE);
        } return value370; }
    function cleanName(value371, right84 = "youtube") { const helpers35 = { tyyDu: function (value372, value373) { return value372(value373); }, tbhDj: function (left92, right85) { return left92 || right85; } }, items10 = helpers35["tyyDu"](String, helpers35["tbhDj"](value371, ''))["replace"](/[\\/:*?"<>|]/g, '')["trim"]().slice(0, 80); return items10 || right84; }
    function clip(value374, left93) { const helpers36 = { LqJDy: function (left94, right86) { return left94 || right86; }, SUWkU: function (left95, right87) { return left95 > right87; } }, text14 = String(helpers36["LqJDy"](value374, ''))['replace'](/\s+/g, '\x20').trim(); return helpers36.SUWkU(text14.length, left93) ? text14.slice(0, left93 - 1) + '…' : text14; }
    function num(value375) { const helpers37 = { qXGUb: function (value376, value377) { return value376(value377); }, nRqEl: function (left96, right88) { return left96 > right88; }, oLbYd: "en-US" }, functiontoLocaleStringnativecode2 = helpers37.qXGUb(Number, value375); return Number.isFinite(functiontoLocaleStringnativecode2) && helpers37.nRqEl(functiontoLocaleStringnativecode2, 0) ? functiontoLocaleStringnativecode2.toLocaleString("en-US") : ''; }
    function isYouTubeUrl(value378) { const options6 = { dySHN: function (left97, right89) { return left97 === right89; }, bmlCG: "string" }; return options6.dySHN(typeof value378, "string") && /(?:youtube\.com|youtu\.be)/i.test(value378); }
    function videoIdOf(value379) { const helpers38 = { hyYyP: function (value380, value381) { return value380(value381); }, QjkGQ: function (left98, right90) { return left98 || right90; } }, value382 = helpers38["hyYyP"](String, helpers38["QjkGQ"](value379, '')).match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([A-Za-z0-9_-]{11})/); return value382 ? value382[1] : ''; }
    function thumbOf(value383) { const options7 = { ZHgSs: function (value384, value385, value386) { return value384(value385, value386); } }, value387 = videoIdOf(value383); return value387 ? options7.ZHgSs(__fmt, LX.HTTPS_I_YTIMG_COM_VI, { v1: value387 }) : ''; }
    function findVideo(url10, value388 = 0) { const helpers39 = { SrCta: function (value389, value390) { return value389(value390); }, bpkFu: function (left99, right91) { return left99 > right91; }, sOccD: function (left100, right92) { return left100 === right92; }, AkYox: "qGTbq", pNlyk: "eIhqC", lHWyY: function (value391, value392, value393) { return value391(value392, value393); }, iXEUA: function (left101, right93) { return left101 + right93; }, iZmnr: function (left102, right94) { return left102 !== right94; }, HKhes: "object", TqitG: "zvuwQ", KyWib: "wVzLH", QLeSD: "VouNI", eKuYl: function (value394, value395, value396) { return value394(value395, value396); }, UGHjp: function (left103, right95) { return left103 + right95; } }; if (!url10 || helpers39.bpkFu(value388, 7))
        return null; if (Array.isArray(url10)) {
        {
            for (const value397 of url10) {
                {
                    const value398 = helpers39.lHWyY(findVideo, value397, helpers39.iXEUA(value388, 1));
                    if (value398)
                        return value398;
                }
            }
            return null;
        }
    } if (helpers39.iZmnr(typeof url10, "object"))
        return null; const title4 = url10.title || url10.name || url10.videoTitle || url10.track || LX.YOUTUBE_VIDEO_FALLBACK, url11 = url10.url || url10.link || url10.videoUrl || url10.video_url || url10.youtubeUrl || url10.youtube_url; if (isYouTubeUrl(url11))
        return { url: url11, title: title4 }; const value399 = url10.videoId || url10.video_id || url10.id; if (typeof value399 === 'string' && /^[a-zA-Z0-9_-]{11}$/.test(value399))
        return { url: "https://www.youtube.com/watch?v=".concat(value399), title: title4 }; for (const value400 of Object.values(url10)) {
        {
            const value401 = helpers39.eKuYl(findVideo, value400, helpers39.UGHjp(value388, 1));
            if (value401)
                return value401;
        }
    } return null; }
    function findDownloadUrl(value402, left104 = 0) { const helpers40 = { GIvjp: function (left105, right96) { return left105 === right96; }, TmpDH: "string", Zawxi: function (left106, right97) { return left106 !== right97; }, pzusc: "JCgeO", eWfyP: "WVwAD", jLwNJ: function (value403, value404, value405) { return value403(value404, value405); }, hIFiu: function (left107, right98) { return left107 + right98; }, SNmrR: 'object', mhTPT: 'download_url', AOaHa: "audio_url", Dveyq: 'audioUrl', IMPJu: "video_url", nfGla: "videoUrl", rRtxo: "mp3", BvLmC: 'video', UIohn: "url", IrzyK: 'link', rhQGW: function (left108, right99) { return left108 === right99; } }; if (!value402 || left104 > 8)
        return null; if (helpers40.GIvjp(typeof value402, "string"))
        return /^https?:\/\//i.test(value402) ? value402 : null; if (Array.isArray(value402)) {
        for (const value406 of value402) {
            {
                const value407 = helpers40.jLwNJ(findDownloadUrl, value406, helpers40.hIFiu(left104, 1));
                if (value407)
                    return value407;
            }
        }
        return null;
    } if (typeof value402 !== "object")
        return null; const items11 = ["download_url", "downloadUrl", "audio_url", "audioUrl", "video_url", "videoUrl", "mp3", "video", "url", "link"]; for (const value408 of items11) {
        const left109 = value402[value408];
        if (typeof left109 === "string" && /^https?:\/\//i.test(left109))
            return left109;
        if (left109 && helpers40.rhQGW(typeof left109, "object")) {
            const value409 = helpers40.jLwNJ(findDownloadUrl, left109, helpers40.hIFiu(left104, 1));
            if (value409)
                return value409;
        }
    } for (const value410 of Object.values(value402)) {
        const value411 = findDownloadUrl(value410, left104 + 1);
        if (value411)
            return value411;
    } return null; }
    function assertApiOk(message4) { const helpers41 = { MENyt: function (value412, value413) { return value412(value413); }, KEWkk: 'en-US', qUuiL: function (left110, right100) { return left110 !== right100; }, amyaD: "object", DlbRc: function (left111, right101) { return left111 !== right101; }, tZHrt: "jwbeI", sjnRn: function (left112, right102) { return left112 === right102; } }; if (!message4 || helpers41.qUuiL(typeof message4, "object")) {
        throw new Error(LX.EMPTY_API_RESPONSE);
    } if (helpers41.sjnRn(message4.success, false) || helpers41.sjnRn(message4.status, false) || helpers41.sjnRn(message4.status, "error")) {
        throw new Error(message4.message || message4.error || LX.API_RETURNED_AN_ERROR);
    } }
    async function searchFirst(value414) { const helpers42 = { uyAeI: "(((.+)+)+)+$", HOFHr: function (left113, right103) { return left113 === right103; }, WwGMr: function (value415, value416) { return value415(value416); }, kVQBy: function (value417, value418) { return value417(value418); }, PqqlP: function (value419, value420) { return value419(value420); }, vVmoU: function (left114, right104) { return left114 !== right104; }, VTowZ: "ulKbx", mIZfV: "ZezLP", vmFSP: function (value421, value422) { return value421(value422); }, KtwjF: function (value423, value424) { return value423(value424); }, NoXeD: function (value425, value426) { return value425(value426); } }; try {
        const result25 = await axios.get(XENOS_SEARCH_API, { params: { query: value414 }, timeout: 30000, validateStatus: () => true });
        if (helpers42.HOFHr(result25.status, 200)) {
            const value427 = helpers42.WwGMr(parseBody, result25.data), url12 = Array.isArray(value427?.results) ? value427.results[0] : null;
            if (url12 && helpers42.WwGMr(isYouTubeUrl, url12.url))
                return { url: url12.url, title: url12.title || LX.YOUTUBE_VIDEO, author: url12.author || '', duration: url12.duration || '', views: url12.views, ago: url12.ago || '', thumbnail: url12.thumbnail || helpers42.kVQBy(thumbOf, url12.url) };
        }
    }
    catch (error10) {
        logger.warn("[YT] primary search failed: ".concat(getError(error10)));
    } const result26 = await axios.get(SEARCH_API + helpers42.PqqlP(encodeURIComponent, value414), { timeout: 45000, validateStatus: () => true }); if (helpers42.vVmoU(result26.status, 200)) {
        throw new Error(__fmt(LX.SEARCH_API_HTTP, { v1: result26.status }));
    } const data2 = helpers42.vmFSP(parseBody, result26.data); helpers42.KtwjF(assertApiOk, data2); const url13 = helpers42.NoXeD(findVideo, data2.results || data2.result || data2.data || data2); if (!url13)
        throw new Error(LX.NO_YOUTUBE_VIDEO_FOUND); return { url: url13.url, title: url13.title, author: '', duration: '', views: undefined, ago: '', thumbnail: helpers42.WwGMr(thumbOf, url13.url) }; }
    async function infoFromUrl(url14) { const helpers43 = { zRsgL: function (value428, value429) { return value428(value429); }, imkDE: "json", qBQtG: function (left115, right105) { return left115 === right105; } }, options8 = { url: url14, title: LX.YOUTUBE_VIDEO, author: '', duration: '', views: undefined, ago: '', thumbnail: helpers43.zRsgL(thumbOf, url14) }; try {
        const result27 = await axios.get(OEMBED_API, { params: { url: url14, format: "json" }, timeout: 15000, validateStatus: () => true });
        if (helpers43.qBQtG(result27.status, 200) && result27.data) {
            const title5 = helpers43.zRsgL(parseBody, result27.data);
            options8.title = title5.title || options8.title, options8.author = title5.author_name || '', options8.thumbnail = options8.thumbnail || title5.thumbnail_url || '';
        }
    }
    catch (error11) {
        logger.warn("[YT] oEmbed failed: ".concat(helpers43.zRsgL(getError, error11)));
    } return options8; }
    const TOP = '┏━━━━━━━━━━━━━━━━━━━━┓', BOTTOM = "┗━━━━━━━━━━━━━━━━━━━━┛", B = value430 => toBoldSans(value430);
    function buildCard(url15, value431, value432) { const helpers44 = { ogdnd: "Title", aikYy: function (value433, value434, value435) { return value433(value434, value435); }, wVBfE: 'Channel', IDEbg: function (value436, value437, value438) { return value436(value437, value438); }, BiKKE: "Duration", GrLUa: "Views", FHhFo: function (value439, value440) { return value439(value440); }, PSmPC: "Uploaded", WXwpX: "Link", aMVWf: "COSMO", ExtrV: "YOUTUBE", BVHXy: "Reply with a number", McEgJ: "Valid for 2 min" }, items12 = [["Title", helpers44["aikYy"](clip, url15["title"], 0x64)], ["Channel", helpers44["IDEbg"](clip, url15['author'], 0x3c)], ["Duration", url15["duration"]], ["Views", helpers44["FHhFo"](num, url15['views'])], ["Uploaded", url15["ago"]], ["Link", url15["url"]]].filter(([, item15]) => item15), items13 = [TOP, "┃  "["concat"](helpers44["FHhFo"](B, "COSMO"), "  ⟡  ").concat(helpers44.FHhFo(B, "YOUTUBE")), BOTTOM, '', ...items12.map(([item16, item17]) => " ▸ "["concat"](B(item16), '\x20\x20').concat(item17)), '', "─── ".concat(helpers44.FHhFo(B, value431), " ───"), '', ...value432.map((item18, index7) => " [ "["concat"](B(String(index7 + 0x1)), " ]  ")['concat'](B(item18["label"])).concat(item18.note ? "  ─  ".concat(item18.note) : '')), '', " » ".concat(helpers44.FHhFo(B, "Reply with a number")), " » ".concat(helpers44.FHhFo(B, "Valid for 2 min"))]; return items13.join('\x0a'); }
    async function sendMenuCard(jid4, value441, value442, value443) { const helpers45 = { aWKwR: function (value444, value445, value446) { return value444(value445, value446); }, zBmWB: function (left116, right106) { return left116 + right106; }, WRSYv: function (left117, right107) { return left117 === right107; }, EDygw: 'GcKqf', utgBM: function (value447, value448) { return value447(value448); }, qWbcf: "VJKoj" }, value449 = buildCard(value441, value442, value443); let key = null; if (value441.thumbnail)
        try {
            key = await X.sendMedia(jid4, "image", value441.thumbnail, { caption: value449 });
        }
        catch (error12) {
            logger.warn("[YT] thumbnail failed: ".concat(getError(error12)));
        } if (!key)
        key = await jid4.reply(value449); const options9 = {}; value443.forEach((item19, index8) => { options9[helpers45.utgBM(String, helpers45.zBmWB(index8, 1))] = item19.run; }); const value450 = helpers45.utgBM(registerReplyMenu, { id: key?.['key']?.id, chat: jid4.jid, sender: jid4.sender, ttl: MENU_TTL, options: options9 }); if (!value450)
        throw new Error(LX.COULD_NOT_CREATE_THE_REPLY); }
    async function downloadAudio(value451) { const helpers46 = { DLMXr: function (left118, right108) { return left118 === right108; }, KjKqc: "string", THThK: function (left119, right109) { return left119 === right109; }, rJDyb: 'object', zlQeL: function (value452, value453, value454) { return value452(value453, value454); }, ONyhZ: function (left120, right110) { return left120 + right110; }, EDhOS: function (left121, right111) { return left121 + right111; }, JTxQG: function (left122, right112) { return left122 !== right112; }, uDEVx: 'fxCHs', aMRwn: function (value455, value456) { return value455(value456); }, EtlHP: "uOzLu", QfxHT: function (value457, value458, value459) { return value457(value458, value459); }, uxSGo: function (value460, value461) { return value460(value461); }, AhIKr: "audio", CEiTv: "mp3" }; let result28 = await axios.get(helpers46.EDhOS(MP3_API, encodeURIComponent(value451)), { timeout: 120000, validateStatus: () => true }); if (helpers46.JTxQG(result28.status, 200)) {
        logger.warn('[YTA]\x20MP3\x20API\x20HTTP\x20'.concat(result28.status, ", trying fallback")), result28 = await axios.get(SONG_API + helpers46.aMRwn(encodeURIComponent, value451), { timeout: 120000, validateStatus: () => true });
    } if (helpers46.JTxQG(result28.status, 200)) {
        throw new Error(helpers46.QfxHT(__fmt, LX.DOWNLOADER_HTTP, { v1: result28.status }));
    } const data3 = helpers46.uxSGo(parseBody, result28.data); assertApiOk(data3); const value462 = data3.result ?? data3.data ?? data3, value463 = X.pickMedia(value462, "audio", "mp3") || X.pickMedia(data3, "audio", "mp3") || findDownloadUrl(value462) || findDownloadUrl(data3); if (!value463)
        throw new Error(LX.MP3_URL_NOT_FOUND_IN); return value463; }
    async function getVideo(url16, value464) { const helpers47 = { pWJgs: "SIGKILL", cUfWs: function (value465, value466, value467) { return value465(value466, value467); }, imHmS: function (left123, right113) { return left123 !== right113; }, xRjHM: "oZkpd", saUcX: "bPSDJ", msQvR: function (value468, value469) { return value468(value469); }, YKxkZ: function (value470, value471) { return value470(value471); }, dNLMT: function (left124, right114) { return left124 === right114; }, NIvtz: 'wPMPP' }, result29 = await axios.get(MP4_API, { params: { url: url16, quality: value464 }, timeout: 120000, maxRedirects: 10, validateStatus: () => true }); if (helpers47.imHmS(result29.status, 200)) {
        throw new Error(__fmt(LX.API_HTTP_ERROR, { status: result29.status }));
    } const data4 = helpers47.msQvR(parseBody, result29.data); helpers47.msQvR(assertApiOk, data4); const name3 = data4.result ?? data4.data ?? data4, url17 = helpers47.YKxkZ(findDownloadUrl, name3); if (!url17) {
        throw new Error(LX.VIDEO_URL_NOT_FOUND_IN);
    } return { url: url17, title: name3.title || name3.name || data4.title || '' }; }
    async function sendAudio(reply21, url18) { const helpers48 = { qGSSY: function (value472, value473) { return value472(value473); }, wjBJa: 'audio', fkbVw: "audio/mpeg", gSKdq: function (value474, value475, value476) { return value474(value475, value476); }, yHUpl: "YouTube Audio" }; await reply21.reply(MSG.downloadingAudio); const result30 = await helpers48.qGSSY(downloadAudio, url18.url); return X.sendMedia(reply21, "audio", result30, { mimetype: "audio/mpeg", fileName: ''.concat(helpers48.gSKdq(cleanName, url18.title, "YouTube Audio"), ".mp3") }); }
    async function sendVideo(reply22, title6, value477) { const helpers49 = { DOQUF: function (value478, value479, value480) { return value478(value479, value480); }, PRvtW: function (left125, right115) { return left125 !== right115; }, vyLFY: function (value481, value482, value483) { return value481(value482, value483); }, PACfG: function (value484, value485, value486) { return value484(value485, value486); }, vmzER: "video/mp4" }; await reply22.reply(''["concat"](MSG["downloadingVideo"], '\x20(').concat(value477, 'p)')); const result31 = await helpers49.DOQUF(getVideo, title6.url, value477), value487 = title6.title && helpers49.PRvtW(title6.title, LX.YOUTUBE_VIDEO_FALLBACK) ? title6.title : result31.title || LX.YOUTUBE_VIDEO_FALLBACK; return X.sendMedia(reply22, 'video', result31.url, { caption: helpers49.vyLFY(__fmt, LX.YOUTUBE_VIDEO_TITLE_QUALITY_P, { v1: helpers49.PACfG(clip, value487, 100), v2: value477 }), mimetype: "video/mp4", fileName: ''.concat(cleanName(value487, "youtube-video"), ".mp4") }); }
    Cosmo({ pattern: 'yta', fromMe: mode, desc: () => LX.SEARCH_A_SONG_YOUTUBE_LINK, type: "downloader" }, X.guard(async (reply23) => { const helpers50 = { KBgtE: function (left126, right116) { return left126 === right116; }, kZsSv: 'FBHxU', XqXEO: function (value488, value489) { return value488(value489); }, nJuyw: function (value490, value491) { return value490(value491); }, TispZ: function (value492, value493, value494, value495, value496) { return value492(value493, value494, value495, value496); }, pQxmo: "Audio", RIEcD: "MP3", RdeoJ: "Video" }, text15 = X["inputOf"](reply23).trim(); if (!text15)
        return reply23.reply(MSG.audioUsage); const value497 = X.firstUrl(text15, YOUTUBE); let left127; if (value497) {
        left127 = await helpers50.XqXEO(infoFromUrl, value497);
    }
    else
        await reply23.reply(MSG.searching), left127 = await helpers50.nJuyw(searchFirst, text15); return helpers50.TispZ(sendMenuCard, reply23, left127, LX.SELECT_FORMAT, [{ label: "Audio", note: "MP3", run: value498 => sendAudio(value498, left127) }, { label: "Video", note: ''.concat(DEFAULT_VIDEO_QUALITY, 'p'), run: value499 => sendVideo(value499, left127, DEFAULT_VIDEO_QUALITY) }]); })), Cosmo({ pattern: "ytv", fromMe: mode, desc: () => LX.YOUTUBE_VIDEO_SEND_A_LINK, type: 'downloader' }, X.guard(async (reply24) => { const helpers51 = { NAwJo: function (value500, value501) { return value500(value501); }, MKNhO: function (value502, value503, value504, value505, value506) { return value502(value503, value504, value505, value506); } }, text16 = X["inputOf"](reply24).trim(); if (!text16)
        return reply24.reply(MSG.videoUsage); const value507 = X.firstUrl(text16, YOUTUBE); if (!value507 || !YOUTUBE_STRICT.test(value507))
        return reply24.reply(MSG.invalid); const result32 = await helpers51.NAwJo(infoFromUrl, value507); return helpers51.MKNhO(sendMenuCard, reply24, result32, LX.SELECT_QUALITY, QUALITY_OPTIONS.map(item20 => ({ label: ''.concat(item20.value, 'p'), note: item20.note, run: value508 => sendVideo(value508, result32, item20.value) }))); }));
}
