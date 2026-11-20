"use strict";
const __L = () => require("../lib/lang/lang"), 
  LX = new Proxy({}, { get: (value, propertyKey) => typeof propertyKey === "string" ? __L().getString("x_ai")[propertyKey] : undefined }), 
  __fmt = (...formatArguments) => __L().fmt(...formatArguments), 
  axios = require("axios"), 
  { Cosmo, mode, logger } = require("../lib"), 
  TEXT_API = "https://text.pollinations.ai/", 
  IMAGE_API = "https://image.pollinations.ai/prompt/", 
  XENOS_CHAT = "https://xenosirapis.zone.id/api/chatgpt", 
  MAX_INPUT = 4000, 
  clip = (left, maxLength) => {
  const text = String((left || ""))["replace"](/\s+/g, " ").trim();
  return (text.length > maxLength) ? "".concat(text.slice(0, (maxLength - 1)), "…") : text;
}, 
  mdToWa = input => String(input || "").replace(/^#{1,6}\s+(.+)$/gm, "*$1*").replace(/\*\*(.+?)\*\*/g, "*$1*")["replace"](/__(.+?)__/g, "_$1_")["replace"](/^\s*[-*]\s+/gm, "• ").trim(), 
  inputOf = replyMessage => String(replyMessage.body || replyMessage.reply_message?.text || "")["trim"]().slice(0, MAX_INPUT);
async function viaPollinations(input, input2) {
  const result = await axios.post(TEXT_API, {
    model: "openai",
    messages: [{ role: "system", content: input }, { role: "user", content: input2 }]
  }, { timeout: 60000, validateStatus: () => true });
  if ((result.status !== 200))
    throw new Error(__fmt(LX.POLLINATIONS_HTTP, { v1: result.status }));
  const data = result.data, 
    sourceData = ((typeof data) === "string") ? data : data?.choices?.[0]?.message?.content || data?.response || data?.text;
  if (!sourceData || !String(sourceData).trim())
    throw new Error(LX.POLLINATIONS_RETURNED_AN_EMPTY_ANSWER);
  return String(sourceData).trim();
}
async function viaXenos(input, input2) {
  const graphqlResponse = await axios.get(XENOS_CHAT, {
    params: { prompt: "".concat(input, "\n\n").concat(input2) },
    timeout: 90000,
    validateStatus: () => true
  });
  if (graphqlResponse.status !== 200)
    throw new Error(__fmt(LX.XENOS_HTTP, ({ v1: graphqlResponse.status })));
  const graphqlResponse2 = graphqlResponse.data, 
    text = ((typeof graphqlResponse2) === "string") ? graphqlResponse2 : graphqlResponse2?.result ?? graphqlResponse2?.response ?? graphqlResponse2?.answer ?? graphqlResponse2?.data;
  if (!text || ((typeof text) !== "string"))
    throw new Error(LX.XENOS_RETURNED_AN_EMPTY_ANSWER);
  return text.trim();
}
async function ask(input, input2) {
  const items = [];
  for (const entry of [viaPollinations, viaXenos]) {
    try {
      return await entry(input, input2);
    }
    catch (caughtError4) {
      items.push(caughtError4.message), logger.warn("[AI] ".concat(entry.name, ": ").concat(caughtError4.message));
    }
  }
  throw new Error(__fmt(LX.ALL_AI_SERVICES_ARE_BUSY, ({ v1: items.join(" | ") })));
}
async function sendLong(reply, messageText, maxLength = 3500) {
  const items = String((messageText || ""));
  for (let index = 0; index < items.length; index += maxLength)
    await reply.reply(items.slice(index, (index + maxLength)));
}
const TEXT_COMMANDS = [{
  pattern: "summarize",
  desc: () => LX.SUMMARIZE_A_LONG_TEXT_OR,
  usage: ".summarize <text>  (or reply to a message)",
  system: "You summarize text. Reply with 3 to 6 short bullet points that start with \"•\". Keep the key facts, names and numbers. Answer in the same language as the text. No introduction."
}, {
  pattern: "explain",
  desc: () => LX.EXPLAIN_ANYTHING_IN_SIMPLE_WORDS,
  usage: ".explain <topic or question>",
  system: "You explain things simply, like a friendly teacher. Use easy words, one short example and at most 150 words. Answer in the same language as the question."
}, {
  pattern: "grammar",
  desc: () => LX.FIX_GRAMMAR_SPELLING_AND_PUNCTUATION,
  usage: ".grammar <text>  (or reply to a message)",
  system: "You are a proofreader. Correct the grammar, spelling and punctuation of the text without changing its meaning or language. Return only the corrected text."
}, {
  pattern: "aicode",
  desc: () => LX.WRITE_OR_FIX_CODE_WITH,
  usage: ".aicode <what you need>",
  system: "You are a senior programmer. Give working code in one fenced code block, then at most three short lines of explanation. If the request is unclear, make a sensible assumption and say it in one line."
}];
for (const { pattern, desc, usage, system } of TEXT_COMMANDS) {
  Cosmo({
    pattern,
    fromMe: mode,
    desc,
    usage,
    type: "ai"
  }, async (messageContext) => {
    const sourceData = inputOf(messageContext);
    if (!sourceData)
      return messageContext.reply("*Usage:* ".concat(usage));
    try {
      await messageContext.react("⏳").catch(() => { });
      const result = await ask(system, sourceData);
      await (sendLong(messageContext, (mdToWa(result)))), await messageContext.react("✅").catch(() => { });
    }
    catch (caughtError5) {
      logger.error("[".concat(pattern.toUpperCase(), "] ").concat(caughtError5.message)), await messageContext.reply("*".concat(pattern.toUpperCase(), " FAILED*\n\n").concat(clip(caughtError5.message, 300)));
    }
  });
}
Cosmo({
  pattern: "imagine",
  fromMe: mode,
  desc: () => LX.CREATE_AN_IMAGE_FROM_YOUR,
  usage: ".imagine <describe the picture>",
  type: "ai"
}, async (messageContext) => {
  const sourceData = inputOf(messageContext).slice(0, 500);
  if (!sourceData)
    return messageContext.reply(LX.USAGE_IMAGINE_DESCRIBE_THE_PICTURE);
  try {
    await messageContext.react("🎨").catch(() => { });
    const graphqlResponse = await axios.get((IMAGE_API + (encodeURIComponent(sourceData))), {
      params: {
        width: 1024,
        height: 1024,
        nologo: true,
        seed: Math.floor(Math.random() * 1000000)
      },
      responseType: "arraybuffer",
      timeout: 120000,
      validateStatus: () => true
    }), 
      text = String((graphqlResponse.headers["content-type"] || ""));
    if ((graphqlResponse.status !== 200) || !text.startsWith("image/"))
      throw new Error(__fmt(LX.IMAGE_SERVICE_RETURNED_HTTP, { v1: graphqlResponse.status }));
    await messageContext.reply({
      image: Buffer.from(graphqlResponse.data),
      caption: "🎨 *".concat(clip(sourceData, 200), "*")
    }), await messageContext.react("✅").catch(() => { });
  }
  catch (caughtError6) {
    logger.error("[IMAGINE] ".concat(caughtError6.message)), await messageContext.reply(__fmt(LX.IMAGINE_FAILED, ({ v1: clip(caughtError6.message, 300) })));
  }
});
