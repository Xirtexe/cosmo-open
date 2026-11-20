'use strict';
const __L = () => require("../lib/lang/lang"), LX = new Proxy({}, { get: (value, value2) => typeof value2 === "string" ? __L().getString("x_ai")[value2] : undefined }), __fmt = (...value3) => __L().fmt(...value3), axios = require("axios"), { Cosmo, mode, logger } = require("../lib"), TEXT_API = 'https://text.pollinations.ai/', IMAGE_API = 'https://image.pollinations.ai/prompt/', XENOS_CHAT = "https://xenosirapis.zone.id/api/chatgpt", MAX_INPUT = 4000, clip = (left, value4) => { const helpers = { fguzb: function (value5, value6) { return value5(value6); }, PPeFg: function (left2, right) { return left2 > right; }, aYlEO: function (left3, right2) { return left3 - right2; } }, text = helpers["fguzb"](String, left || '')['replace'](/\s+/g, '\x20').trim(); return helpers.PPeFg(text.length, value4) ? ''.concat(text.slice(0, helpers.aYlEO(value4, 1)), '…') : text; }, mdToWa = left4 => String(left4 || '')["replace"](/^#{1,6}\s+(.+)$/gm, "*$1*")["replace"](/\*\*(.+?)\*\*/g, "*$1*")["replace"](/__(.+?)__/g, "_$1_")['replace'](/^\s*[-*]\s+/gm, '•\x20').trim(), inputOf = replyMessage => String(replyMessage["body"] || replyMessage["reply_message"]?.['text'] || '')["trim"]().slice(0, MAX_INPUT);
async function viaPollinations(value7, value8) { const helpers2 = { EfqUN: "openai", qqyol: "system", rnRMv: function (left5, right3) { return left5 !== right3; }, RDPOD: function (left6, right4) { return left6 === right4; } }, result = await axios.post(TEXT_API, { model: "openai", messages: [{ role: "system", content: value7 }, { role: "user", content: value8 }] }, { timeout: 60000, validateStatus: () => true }); if (helpers2.rnRMv(result.status, 200))
    throw new Error(__fmt(LX.POLLINATIONS_HTTP, { v1: result.status })); const data = result.data, value9 = helpers2.RDPOD(typeof data, "string") ? data : data?.["choices"]?.[0x0]?.["message"]?.content || data?.response || data?.text; if (!value9 || !String(value9).trim())
    throw new Error(LX.POLLINATIONS_RETURNED_AN_EMPTY_ANSWER); return String(value9).trim(); }
async function viaXenos(value10, value11) { const helpers3 = { mXqmU: function (value12, value13, value14) { return value12(value13, value14); }, dDqtZ: function (left7, right5) { return left7 === right5; }, NFBDV: "string", BcmoQ: function (left8, right6) { return left8 !== right6; } }, result2 = await axios.get(XENOS_CHAT, { params: { prompt: ''["concat"](value10, '\x0a\x0a').concat(value11) }, timeout: 90000, validateStatus: () => true }); if (result2.status !== 200)
    throw new Error(helpers3.mXqmU(__fmt, LX.XENOS_HTTP, { v1: result2.status })); const data2 = result2.data, value15 = helpers3.dDqtZ(typeof data2, "string") ? data2 : data2?.result ?? data2?.response ?? data2?.answer ?? data2?.data; if (!value15 || helpers3.BcmoQ(typeof value15, 'string'))
    throw new Error(LX.XENOS_RETURNED_AN_EMPTY_ANSWER); return value15.trim(); }
async function ask(value16, value17) { const helpers4 = { IdvQK: function (value18, value19, value20) { return value18(value19, value20); }, ClNUb: function (value21, value22, value23) { return value21(value22, value23); }, frExJ: '\x20|\x20' }, items = []; for (const name of [viaPollinations, viaXenos]) {
    try {
        return await helpers4.IdvQK(name, value16, value17);
    }
    catch (error) {
        items.push(error.message), logger.warn("[AI] "['concat'](name['name'], ':\x20').concat(error.message));
    }
} throw new Error(helpers4.ClNUb(__fmt, LX.ALL_AI_SERVICES_ARE_BUSY, { v1: items.join(" | ") })); }
async function sendLong(reply, value24, right7 = 3500) { const helpers5 = { SYUmb: function (left9, right8) { return left9 || right8; }, cgTIc: function (left10, right9) { return left10 + right9; } }, value25 = String(helpers5.SYUmb(value24, '')); for (let value26 = 0; value26 < value25.length; value26 += right7)
    await reply.reply(value25.slice(value26, helpers5.cgTIc(value26, right7))); }
const TEXT_COMMANDS = [{ pattern: "summarize", desc: () => LX.SUMMARIZE_A_LONG_TEXT_OR, usage: ".summarize <text>  (or reply to a message)", system: "You summarize text. Reply with 3 to 6 short bullet points that start with \"•\". Keep the key facts, names and numbers. Answer in the same language as the text. No introduction." }, { pattern: "explain", desc: () => LX.EXPLAIN_ANYTHING_IN_SIMPLE_WORDS, usage: ".explain <topic or question>", system: "You explain things simply, like a friendly teacher. Use easy words, one short example and at most 150 words. Answer in the same language as the question." }, { pattern: "grammar", desc: () => LX.FIX_GRAMMAR_SPELLING_AND_PUNCTUATION, usage: '.grammar\x20<text>\x20\x20(or\x20reply\x20to\x20a\x20message)', system: "You are a proofreader. Correct the grammar, spelling and punctuation of the text without changing its meaning or language. Return only the corrected text." }, { pattern: "aicode", desc: () => LX.WRITE_OR_FIX_CODE_WITH, usage: '.aicode\x20<what\x20you\x20need>', system: "You are a senior programmer. Give working code in one fenced code block, then at most three short lines of explanation. If the request is unclear, make a sensible assumption and say it in one line." }];
for (const { pattern, desc, usage, system } of TEXT_COMMANDS) {
    Cosmo({ pattern: pattern, fromMe: mode, desc: desc, usage: usage, type: 'ai' }, async (reply2) => { const helpers6 = { DYeSf: function (value27, value28) { return value27(value28); }, JSdpL: function (value29, value30, value31) { return value29(value30, value31); }, emspp: function (value32, value33, value34) { return value32(value33, value34); }, eNzZA: function (value35, value36) { return value35(value36); }, CEJtj: function (value37, value38, value39) { return value37(value38, value39); } }, value40 = helpers6.DYeSf(inputOf, reply2); if (!value40)
        return reply2.reply('*Usage:*\x20'.concat(usage)); try {
        await reply2["react"]('⏳').catch(() => { });
        const result3 = await helpers6.JSdpL(ask, system, value40);
        await helpers6.emspp(sendLong, reply2, helpers6.eNzZA(mdToWa, result3)), await reply2['react']('✅').catch(() => { });
    }
    catch (error2) {
        logger.error('['["concat"](pattern["toUpperCase"](), ']\x20').concat(error2.message)), await reply2.reply('*'["concat"](pattern["toUpperCase"](), " FAILED*\n\n").concat(helpers6.CEJtj(clip, error2.message, 300)));
    } });
}
Cosmo({ pattern: "imagine", fromMe: mode, desc: () => LX.CREATE_AN_IMAGE_FROM_YOUR, usage: '.imagine\x20<describe\x20the\x20picture>', type: 'ai' }, async (reply3) => { const helpers7 = { eVpRW: function (value41, value42) { return value41(value42); }, QGfuO: function (left11, right10) { return left11 + right10; }, SwkDG: "content-type", ZGTSz: function (left12, right11) { return left12 !== right11; }, KXGDr: "image/", jMCEb: function (value43, value44, value45) { return value43(value44, value45); }, GikiD: function (value46, value47, value48) { return value46(value47, value48); } }, items2 = helpers7["eVpRW"](inputOf, reply3).slice(0, 500); if (!items2)
    return reply3.reply(LX.USAGE_IMAGINE_DESCRIBE_THE_PICTURE); try {
    await reply3["react"]('🎨').catch(() => { });
    const result4 = await axios.get(helpers7.QGfuO(IMAGE_API, helpers7.eVpRW(encodeURIComponent, items2)), { params: { width: 1024, height: 1024, nologo: true, seed: Math.floor(Math.random() * 1000000) }, responseType: 'arraybuffer', timeout: 120000, validateStatus: () => true }), value49 = helpers7.eVpRW(String, result4.headers["content-type"] || '');
    if (helpers7.ZGTSz(result4.status, 200) || !value49.startsWith("image/"))
        throw new Error(__fmt(LX.IMAGE_SERVICE_RETURNED_HTTP, { v1: result4.status }));
    await reply3.reply({ image: Buffer.from(result4.data), caption: "🎨 *".concat(helpers7.jMCEb(clip, items2, 200), '*') }), await reply3["react"]('✅').catch(() => { });
}
catch (error3) {
    logger.error("[IMAGINE] ".concat(error3.message)), await reply3.reply(helpers7.GikiD(__fmt, LX.IMAGINE_FAILED, { v1: clip(error3.message, 300) }));
} });
