"use strict";
const __L = () => require("../lang/lang"), 
  LX = new Proxy({}, { get: (value, propertyKey) => typeof propertyKey === "string" ? __L().getString("x_xenos")[propertyKey] : undefined }), 
  __fmt = (...formatArguments) => __L().fmt(...formatArguments), 
  savetube = ((() => {
  const cryptoModule = require("crypto"), 
    text = "https://media.savetube.vip/api", 
    text2 = "C5D58EF67A7584E4A29F6C35BBC4EB12", 
    index = 25000, 
    options = {
    "content-type": "application/json",
    origin: "https://yt.savetube.me",
    "user-agent": "Mozilla/5.0 (Android 14; Mobile; rv:130.0) Gecko/130.0 Firefox/130.0"
  }, 
    items = [
    "144",
    "240",
    "360",
    "480",
    "720",
    "1080"
  ];
  function extractVideoId(url2) {
    try {
      const url = new URL(url2), 
        sourceData = url.hostname.replace(/^www\.|^m\.|^music\./, "");
      if ((sourceData === "youtu.be"))
        return url.pathname.slice(1).split("/")[0] || null;
      if ((sourceData === "youtube.com")) {
        {
          if (url.pathname === "/watch")
            return url.searchParams.get("v");
          const matches = url.pathname.match(/^\/(?:shorts|embed|live|v)\/([\w-]{6,})/);
          if (matches)
            return matches[1];
        }
      }
    }
    catch (error) { }
    return null;
  }
  function parseJson(httpMethod) {
    const sourceData = Buffer.from(httpMethod, "base64"), 
      sourceData2 = cryptoModule.createDecipheriv("aes-128-cbc", Buffer.from(text2, "hex"), sourceData.subarray(0, 16)), 
      sourceData3 = Buffer.concat([sourceData2.update(sourceData.subarray(16)), sourceData2.final()]).toString("utf8");
    return JSON.parse(sourceData3);
  }
  async function serializeJson(url, body = {}) {
    {
      const result = await fetch(url, ({
        ...body,
        headers: options,
        body: body.body ? JSON.stringify(body.body) : undefined,
        signal: AbortSignal.timeout(index)
      }));
      if (!result.ok)
        throw new Error(__fmt(LX.SAVETUBE_RETURNED_STATUS, ({ v1: result.status })));
      return result.json();
    }
  }
  async function sourceData4(input) {
    try {
      {
        const result = await fetch(input, ({
          headers: { range: "bytes=0-1023" },
          redirect: "manual",
          signal: AbortSignal.timeout(10000)
        }));
        if (result.status >= 300)
          return false;
        return !/text\/html/i.test(result.headers.get("content-type") || "");
      }
    }
    catch (error) {
      return false;
    }
  }
  async function getDownload(url, { type = "video", quality = "360" } = {}) {
    const id = extractVideoId(url);
    if (!id)
      throw new Error(LX.INVALID_YOUTUBE_LINK);
    const isMatch = (type === "audio"), 
      quality2 = isMatch ? "128" : String(quality);
    if (!isMatch && !items.includes(quality2))
      throw new Error(LX.INVALID_QUALITY);
    const { cdn } = await serializeJson("".concat(text, "/random-cdn"));
    if (!cdn)
      throw new Error(LX.SAVETUBE_SERVER_NOT_AVAILABLE);
    const graphqlResponse = await serializeJson("https://".concat(cdn, "/v2/info"), ({ method: "POST", body: { url: "https://www.youtube.com/watch?v=".concat(id) } }));
    if (!graphqlResponse || !graphqlResponse.data)
      throw new Error(LX.VIDEO_NOT_FOUND);
    let key;
    try {
      key = parseJson(graphqlResponse.data);
    }
    catch (error) {
      throw new Error(LX.COULD_NOT_READ_SAVETUBE_DATA);
    }
    const graphqlResponse2 = await serializeJson("https://".concat(cdn, "/download"), ({
      method: "POST",
      body: {
        id,
        downloadType: isMatch ? "audio" : "video",
        quality: quality2,
        key: key.key
      }
    })), 
      url2 = graphqlResponse2 && graphqlResponse2.data && graphqlResponse2.data.downloadUrl;
    if (!url2)
      throw new Error(LX.NO_DOWNLOAD_LINK_FOR_THIS);
    if (!await sourceData4(url2))
      throw new Error(LX.SAVETUBE_LINK_IS_NOT_DOWNLOADABLE);
    return {
      id,
      title: key.title || "YouTube",
      duration: Number(key.duration) || null,
      thumbnail: key.thumbnail || "https://i.ytimg.com/vi/".concat(id, "/hqdefault.jpg"),
      quality: isMatch ? "128kbps" : "".concat(quality2, "p"),
      type: isMatch ? "audio" : "video",
      url: url2
    };
  }
  return {
    getDownload,
    extractVideoId,
    QUALITIES: items
  };
})()), 
  xenos = ((() => {
  const sourceData = (require("axios")), 
    logger = (require("../utils/utils")).logger, 
    { getString: value135, fmt: value136 } = require("../lang/lang"), 
    { getDownload: getDownload2, QUALITIES } = savetube, 
    sourceData2 = (value135("xenos")), 
    environmentValue = process.env.XENOS_API_BASE || "https://xenosirapis.zone.id/api".replace(/\/+$/, ""), 
    environmentValue2 = process.env.XENOS_API_KEY || "", 
    SHORTS_API = process.env.XENOS_SHORTS_API !== undefined ? process.env.XENOS_SHORTS_API : "https://xenoytdl-2.vercel.app/api/youtube", 
    timeout = 180000, 
    maxContentLength = (((250 * 1024)) * 1024), 
    UserAgent = "Mozilla/5.0 (Linux; Android 14; Mobile) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Mobile Safari/537.36", 
    sourceData3 = sourceData.create({
    timeout,
    maxRedirects: 10,
    maxContentLength,
    maxBodyLength: maxContentLength,
    headers: { "User-Agent": UserAgent },
    validateStatus: () => true
  });
  function sourceData4(input) {
    logger.info("[XENOS DEBUG] ".concat(input));
  }
  function sourceData5(input, message) {
    logger.error("[XENOS DEBUG] ".concat(input, ": ").concat(message?.stack || message?.message || message));
  }
  function sourceData6(input) {
    try {
      const url = new URL(input);
      return "".concat(url.origin).concat(url.pathname);
    }
    catch {
      return LX.INVALID_URL;
    }
  }
  const helper = input => input !== null && typeof input === "object" && !Array.isArray(input), 
    normalizeText = input => input === undefined || input === null ? "" : String(input).trim(), 
    sleep = input => new Promise(input2 => setTimeout(input2, input)), 
    clip = (text, maxLength) => normalizeText(text).length > maxLength ? "".concat(normalizeText(text).slice(0, maxLength - 3).trim(), "...") : normalizeText(text), 
    safe = input => normalizeText(input).replace(/\*/g, "").replace(/\s+/g, " "), 
    bold = input => safe(input) ? "*".concat(safe(input), "*") : "", 
    boldLines = input => String(input || "").replace(/\r/g, "").split("\n")["map"](item => item.trim() ? "*".concat(item.replace(/\*/g, "").trim(), "*") : "").join("\n"), 
    number = input => {
    const functiontoLocaleStringnativecode = Number((String(((input ?? "")))).replace(/[, ]/g, ""));
    return Number.isFinite(functiontoLocaleStringnativecode) && (((normalizeText(input))) !== "") ? functiontoLocaleStringnativecode.toLocaleString("en-US") : normalizeText(input) || "-";
  }, 
    or = input => safe(input) || "-";
  function duration(input) {
    const sourceData7 = (normalizeText(input));
    if (!sourceData7)
      return "-";
    if (!/^\d+(\.\d+)?$/.test(sourceData7))
      return sourceData7;
    let sourceData8 = Math.round((Number(sourceData7)));
    if ((sourceData8 >= 10000))
      sourceData8 = Math.round(sourceData8 / 1000);
    const sourceData9 = Math.floor((sourceData8 / 3600)), 
      sourceData10 = Math.floor((((sourceData8 % 3600)) / 60)), 
      sourceData11 = (String((sourceData8 % 60))).padStart(2, "0");
    return sourceData9 ? "".concat(sourceData9, ":").concat((String(sourceData10))["padStart"](2, "0"), ":").concat(sourceData11) : "".concat(sourceData10, ":").concat(sourceData11);
  }
  function date2(input) {
    const sourceData7 = (normalizeText(input));
    if (!sourceData7)
      return "-";
    const date = new Date(sourceData7);
    return Number.isNaN(date.getTime()) ? sourceData7 : date.toISOString().slice(0, 10);
  }
  function label(pluginCommand) {
    if ((pluginCommand === undefined) || (pluginCommand === (null)))
      return "";
    if (Array.isArray(pluginCommand))
      return pluginCommand.map(label).filter(Boolean).join(", ");
    if ((helper(pluginCommand))) {
      return (label((pluginCommand.name ?? pluginCommand.title ?? pluginCommand.username ?? "")));
    }
    return (normalizeText(pluginCommand));
  }
  function pick(input, ...input2) {
    {
      if (!(helper(input)))
        return undefined;
      for (const entry of input2) {
        let sourceData7 = input;
        for (const entry2 of entry.split(".")) {
          if (!helper(sourceData7)) {
            sourceData7 = undefined;
            break;
          }
          const foundItem = Object.keys(sourceData7).find(text => text.toLowerCase() === entry2.toLowerCase());
          sourceData7 = (foundItem === undefined) ? undefined : sourceData7[foundItem];
        }
        if ((sourceData7 !== undefined) && (sourceData7 !== (null)) && (label(sourceData7)) !== "")
          return sourceData7;
      }
      return undefined;
    }
  }
  function dig(input, ...input2) {
    {
      const helper2 = (text, input3) => {
        {
          if ((input3 > 4) || (text === (null)) || ((typeof text) !== "object")) {
            return undefined;
          }
          const sourceData7 = (helper(text)) ? (pick(text, ...input2)) : undefined;
          if ((sourceData7 !== undefined))
            return sourceData7;
          const sourceData8 = Array.isArray(text) ? text.slice(0, 5) : Object.values(text);
          for (const entry of sourceData8) {
            const sourceData9 = helper2(entry, (input3 + 1));
            if ((sourceData9 !== undefined))
              return sourceData9;
          }
          return undefined;
        }
      };
      return (helper2(input, 0));
    }
  }
  const str = (input, ...input2) => label(dig(input, ...input2));
  function toList(input, ...input2) {
    if (Array.isArray(input))
      return input;
    if (!(helper(input)))
      return [];
    const items = [
      ...input2,
      "results",
      "result",
      "items",
      "data",
      "tracks",
      "videos",
      "images",
      "list",
      "songs",
      "entries",
      "pins"
    ];
    for (const item of items) {
      const foundItem2 = Object.keys(input).find(text => text.toLowerCase() === item.toLowerCase());
      if ((foundItem2 === undefined))
        continue;
      if (Array.isArray(input[foundItem2]) && input[foundItem2].length) {
        return input[foundItem2];
      }
      if (helper(input[foundItem2])) {
        const items2 = (toList(input[foundItem2], ...input2));
        if (items2.length)
          return items2;
      }
    }
    for (const entry of Object.values(input)) {
      {
        if (Array.isArray(entry) && entry.length)
          return entry;
      }
    }
    for (const entry2 of Object.values(input)) {
      if ((helper(entry2))) {
        {
          const items3 = toList(entry2, ...input2);
          if (items3.length)
            return items3;
        }
      }
    }
    return [];
  }
  const EXT = {
    video: /(\.(mp4|webm|mov|mkv|m4v)(\?|#|$)|mime=video|videoplayback)/i,
    audio: /(\.(mp3|m4a|opus|ogg|aac|wav|flac)(\?|#|$)|mime=audio)/i,
    image: /\.(jpe?g|png|webp|gif)(\?|#|$)/i
  }, 
    options2 = {
    video: /(video|mp4|download|dl|nowm|hd|sd|play|src|media|link|url)/i,
    audio: /(audio|mp3|download|dl|music|track|play|media|link|url)/i,
    image: /(image|img|photo|pic|original|large|hd|media|download|src|url|link)/i
  }, 
    sourceData12 = /(thumb|cover|avatar|poster|preview|icon|profile|logo|banner|artwork|image|photo)/i, 
    sourceData13 = /(avatar|icon|logo|profile)/i, 
    sourceData14 = /^https?:\/\/(?:[\w-]+\.)*(?:youtube\.com\/(?:watch|shorts|playlist)|youtu\.be\/|facebook\.com\/|fb\.watch\/|fb\.com\/|dai\.ly\/|dailymotion\.com\/video|tiktok\.com\/|pin\.it\/|pinterest\.[a-z.]+\/pin|open\.spotify\.com\/|instagram\.com\/|github\.com\/)/i, 
    items4 = [
    "quality",
    "resolution",
    "label",
    "format",
    "height",
    "res"
  ];
  function sourceData15(text, path, items, input, input2 = "") {
    {
      if ((input > 7) || (text === (null)) || (text === undefined))
        return items;
      if (typeof text === "string") {
        {
          const url = text.trim();
          if (/^https?:\/\/\S+$/i.test(url)) {
            items.push({
              path,
              url,
              tag: input2
            });
          }
        }
      }
      else {
        if (Array.isArray(text))
          text.slice(0, 50).forEach(item => sourceData15(item, path, items, input + 1, input2));
        else {
          if (((typeof text) === "object")) {
            {
              const foundItem3 = items4.map(item => text[item]).find(item => typeof item === "string" || typeof item === "number");
              for (const [sourceData7, sourceData8] of Object.entries(text)) {
                (sourceData15(sourceData8, (path ? "".concat(path, ".").concat(sourceData7) : sourceData7), items, ((input + 1)), ((foundItem3 !== undefined) ? (String(foundItem3)) : input2)));
              }
            }
          }
        }
      }
      return items;
    }
  }
  function sourceData16({ path, url, tag }, input, input2) {
    {
      let index = 0;
      if (EXT[input].test(url))
        index += 10;
      else {
        if ((input !== "image") && EXT.image.test(url))
          index -= 12;
        else {
          if (input === "audio" && EXT.video.test(url))
            index -= 4;
          else
            (input === "image") && (EXT.video.test(url) || EXT.audio.test(url)) && (index -= 12);
        }
      }
      if (options2[input].test(path))
        index += 3;
      input === "video" && (EXT.audio.test(url) || /(audio|mp3|music|track)/i.test(path)) && (index -= 30);
      (input === "audio") && (EXT.video.test(url) || /(video|mp4)/i.test(path)) && (index -= 20);
      if ((input === "image") ? sourceData13.test(path) : sourceData12.test(path)) {
        index -= 15;
      }
      if (/\.m3u8(\?|#|$)/i.test(url))
        index -= 20;
      if (sourceData14.test(url) && !EXT[input].test(url)) {
        index -= 20;
      }
      return /(hd|high|best|1080|720)/i.test(path) && (index += 1), input2 && new RegExp("(^|\\D)".concat(input2, "(\\D|$)")).test("".concat(tag, " ").concat(path)) && (index += 8), index;
    }
  }
  function pickMedia(input, input2, input3 = "") {
    {
      const items = (sourceData15(input, "", ([]), 0));
      (sourceData4("Media candidates found: ".concat(items.length)));
      const sortedItems = items.map((item, index) => ({
        ...item,
        "i": index,
        "s": sourceData16(item, input2, input3)
      })).filter(input4 => input4.s > -5).sort((input4, input5) => input5.s - input4.s || input4.i - input5.i);
      return sortedItems.length ? ((sourceData4("Selected media candidate: ".concat(sortedItems[0].path || "unknown path"))), (sourceData4("Selected media URL: ".concat(sourceData6(sortedItems[0].url))))) : (sourceData4("No suitable media candidate found")), sortedItems.length ? sortedItems[0].url : "";
    }
  }
  function sourceData17(message) {
    if (!(helper(message)))
      return ((typeof message) === "string") && message.length < 200 ? message : "";
    const sourceData7 = message.message ?? message.error ?? message.msg ?? message.detail;
    return typeof sourceData7 === "string" ? sourceData7 : "";
  }
  async function validateInput(input, input2 = {}) {
    const params = { ...input2 }, 
      isValid = /^https?:\/\//i.test(input);
    environmentValue2 && !isValid && (params.apikey = environmentValue2);
    (sourceData4(("API request: ".concat(isValid ? (sourceData6(input)) : input))));
    const graphqlResponse = await sourceData3.get(isValid ? input : "".concat(environmentValue, "/").concat(input), { params });
    (sourceData4("API response HTTP: ".concat(graphqlResponse.status)));
    let raw = graphqlResponse.data;
    if (((typeof raw) === "string"))
      try {
        raw = JSON.parse(raw);
      }
      catch { }
    if (graphqlResponse.status >= 400)
      throw new Error(sourceData17(raw) || "HTTP ".concat(graphqlResponse.status));
    if (helper(raw)) {
      const sourceData7 = typeof raw.status === "string" ? raw.status.toLowerCase() : raw.status, 
        sourceData8 = (sourceData7 === (false)) || (sourceData7 === "error") || sourceData7 === "failed" || (raw.success === (false)) || (raw.ok === (false));
      if (sourceData8)
        throw new Error(sourceData17(raw) || sourceData2.API_ERROR);
    }
    let data = raw;
    if ((helper(raw))) {
      data = raw.result ?? raw.results ?? raw.data ?? raw;
    }
    if ((data === undefined) || (data === (null)) || data === "")
      throw new Error(sourceData2.API_ERROR);
    return { raw, data };
  }
  const inputOf = replyMessage => normalizeText(replyMessage.body || replyMessage.reply_message && replyMessage.reply_message.text || "");
  function firstUrl(input, input2) {
    {
      const sourceData7 = (String(((input || "")))).match(/https?:\/\/[^\s<>"']+/gi) || [];
      return sourceData7.find(item => !input2 || input2.test(item)) || "";
    }
  }
  function sourceData18(items) {
    if (!Buffer.isBuffer(items) || (items.length < 12))
      return "unknown";
    const functiontoStringnativecode = items.subarray(0, 16);
    if ((functiontoStringnativecode.toString("ascii", 4, 8) === "ftyp"))
      return "mp4";
    if ((functiontoStringnativecode.toString("hex", 0, 4) === "1a45dfa3"))
      return "webm";
    if ((functiontoStringnativecode.toString("ascii", 0, 4) === "RIFF") && (functiontoStringnativecode.toString("ascii", 8, 12) === "AVI "))
      return "avi";
    if ((functiontoStringnativecode.toString("ascii", 0, 3) === "ID3"))
      return "mp3";
    if ((functiontoStringnativecode[0] === 255) && ((functiontoStringnativecode[1] & 224) === 224))
      return "audio";
    if ((functiontoStringnativecode.toString("ascii", 0, 4) === "OggS"))
      return "ogg";
    if (functiontoStringnativecode.toString("ascii", 0, 4) === "RIFF" && (functiontoStringnativecode.toString("ascii", 8, 12) === "WAVE"))
      return "wav";
    if ((functiontoStringnativecode[0] === 137) && (functiontoStringnativecode.toString("ascii", 1, 4) === "PNG")) {
      return "png";
    }
    if (functiontoStringnativecode[0] === 255 && (functiontoStringnativecode[1] === 216) && (functiontoStringnativecode[2] === 255))
      return "jpg";
    if ((functiontoStringnativecode.toString("ascii", 0, 4) === "RIFF") && (functiontoStringnativecode.toString("ascii", 8, 12) === "WEBP"))
      return "webp";
    if ((functiontoStringnativecode.toString("ascii", 0, 3) === "GIF"))
      return "gif";
    return "unknown";
  }
  async function validateInput2(input) {
    if (!/^https?:\/\//i.test(input)) {
      throw new Error(LX.INVALID_MEDIA_URL);
    }
    (sourceData4(("Download started: ".concat((sourceData6(input))))));
    let response;
    try {
      response = await sourceData3.get(input, {
        responseType: "arraybuffer",
        timeout,
        maxContentLength,
        maxBodyLength: maxContentLength,
        maxRedirects: 10,
        headers: { "User-Agent": UserAgent, Accept: "video/mp4,video/*,audio/*,image/*,*/*" },
        validateStatus: () => true
      });
    }
    catch (caughtError6) {
      {
        sourceData5("HTTP download request failed", caughtError6);
        throw new Error((__fmt(LX.MEDIA_DOWNLOAD_REQUEST_FAILED, ({ v1: caughtError6.message }))));
      }
    }
    const normalizedText = String(response.headers["content-type"] || "").toLowerCase(), 
      sourceData7 = response.headers["content-length"] || "unknown";
    (sourceData4("Download HTTP status: ".concat(response.status))), sourceData4("Download content type: ".concat((normalizedText || "unknown"))), (sourceData4("Download content length: ".concat(sourceData7)));
    if ((response.status < 200) || response.status >= 300) {
      throw new Error((__fmt(LX.CDN_DOWNLOAD_FAILED_HTTP, ({ v1: response.status }))));
    }
    const items = Buffer.from(response.data);
    (sourceData4("Downloaded buffer size: ".concat(items.length, " bytes")));
    if (!items.length)
      throw new Error(LX.DOWNLOADED_FILE_IS_EMPTY);
    if ((items.length > maxContentLength)) {
      throw new Error(LX.MEDIA_FILE_EXCEEDS_250_MB);
    }
    if (normalizedText.includes("text/html") || normalizedText.includes("application/json") || normalizedText.includes("text/plain"))
      throw new Error(LX.CDN_RETURNED_AN_ERROR_PAGE);
    const sourceData8 = (sourceData18(items));
    (sourceData4("Detected media signature: ".concat(sourceData8))), (sourceData4("First 16 bytes: ".concat(items.subarray(0, 16).toString("hex"))));
    if (sourceData8 === "unknown")
      throw new Error(LX.DOWNLOADED_DATA_IS_NOT_A);
    return items;
  }
  function sourceData19(input) {
    {
      if (/\.(m4a|mp4)(\?|#|$)/i.test(input))
        return "audio/mp4";
      if (/\.(ogg|opus)(\?|#|$)/i.test(input)) {
        return "audio/ogg; codecs=opus";
      }
      return "audio/mpeg";
    }
  }
  async function sendMedia(jid, providedClient, url, options3 = {}) {
    const items = ["video", "audio", "image"];
    if (!items.includes(providedClient))
      throw new Error(LX.UNSUPPORTED_MEDIA_TYPE);
    sourceData4("WhatsApp send started: ".concat(providedClient)), sourceData4("Media URL: ".concat((sourceData6(url))));
    const result = await validateInput2(url), 
      v1 = (sourceData18(result));
    if (providedClient === "video") {
      if (!["mp4", "webm", "avi"].includes(v1)) {
        throw new Error((__fmt(LX.EXPECTED_VIDEO_BUT_RECEIVED, ({ v1 }))));
      }
      if ((v1 !== "mp4")) {
        throw new Error((__fmt(LX.VIDEO_FORMAT_IS_NOT_MP4, ({ v1 }))));
      }
    }
    if ((providedClient === "audio")) {
      {
        if (!["mp3", "audio", "ogg", "wav", "mp4"].includes(v1))
          throw new Error(__fmt(LX.EXPECTED_AUDIO_BUT_RECEIVED, { v1 }));
      }
    }
    if (providedClient === "image") {
      if (!["jpg", "png", "webp"].includes(v1))
        throw new Error((__fmt(LX.EXPECTED_IMAGE_BUT_RECEIVED, ({ v1 }))));
    }
    const options4 = { ...options3, [providedClient]: result };
    (providedClient === "video") && (options4.mimetype = "video/mp4");
    providedClient === "audio" && (options4.mimetype = (sourceData19(url)), options4.ptt = false);
    (providedClient === "image") && (options4.mimetype = (v1 === "png") ? "image/png" : (v1 === "webp") ? "image/webp" : "image/jpeg");
    sourceData4("Upload buffer size: ".concat(result.length, " bytes")), (sourceData4("Upload media signature: ".concat(v1))), (sourceData4("WhatsApp upload started"));
    try {
      {
        const sentMessage = await jid.sock.sendMessage(jid.jid, options4, { quoted: jid.msg });
        return (sourceData4("WhatsApp upload completed successfully")), sentMessage;
      }
    }
    catch (caughtError7) {
      sourceData5("WhatsApp upload failed", caughtError7);
      throw new Error((__fmt(LX.WHATSAPP_UPLOAD_FAILED, ({ v1: caughtError7.message }))));
    }
  }
  function guard(input) {
    return async (reply, input2, input3) => {
      try {
        await input(reply, input2, input3);
      }
      catch (caughtError8) {
        logger.error("Plugin error: ".concat(caughtError8.message)), await reply.reply(((value136((sourceData2.FAILED), (({ "v1": ((clip((safe(caughtError8.message)), 120))) })))))).catch(() => { });
      }
    };
  }
  async function validateInput3(input, input2, input3, input4 = false, input5 = "") {
    {
      const quality = QUALITIES.includes((String(input3))) ? String(input3) : "360", 
        options3 = { url: input2 };
      if (input4) {
        options3.quality = quality;
      }
      const filteredItems = [input5, input].filter(Boolean);
      let text = "";
      for (const fileName of filteredItems) {
        {
          const sourceData7 = /^https?:\/\//i.test(fileName) ? "Shorts API" : fileName;
          try {
            (sourceData4("Trying downloader source: ".concat(sourceData7)));
            const { data: sourceData8 } = await (validateInput(fileName, options3)), 
              url = pickMedia(sourceData8, "video", input4 ? quality : "");
            if (url)
              return sourceData4("".concat(sourceData7, " returned a video URL")), {
                url,
                title: str(sourceData8, "title", "name", "videoTitle"),
                quality: "".concat(quality, "p")
              };
            text = text || sourceData2.NO_LINK_SHORT, logger.warn("".concat(sourceData7, " returned no video link."));
          }
          catch (caughtError9) {
            text = text || caughtError9.message, logger.warn("".concat(sourceData7, " failed (").concat((clip(caughtError9.message, 80)), ")."));
          }
        }
      }
      (sourceData4("Trying SaveTube fallback"));
      try {
        const result = await (getDownload2(input2, ({ type: "video", quality })));
        if (!result?.url)
          throw new Error(LX.SAVETUBE_RETURNED_NO_DOWNLOAD_URL);
        return (sourceData4("SaveTube returned a download URL")), {
          url: result.url,
          title: result.title,
          quality: result.quality
        };
      }
      catch (caughtError10) {
        sourceData5("SaveTube fallback failed", caughtError10);
        throw new Error(text || caughtError10.message);
      }
    }
  }
  return {
    call: validateInput,
    guard,
    inputOf,
    firstUrl,
    download: validateInput2,
    sendMedia,
    youtubeVideo: validateInput3,
    SHORTS_API,
    pickMedia,
    pick,
    dig,
    str,
    label,
    toList,
    safe,
    bold,
    boldLines,
    or,
    number,
    duration,
    date: date2,
    clip,
    sleep,
    EXT,
    QUALITIES
  };
})());
module.exports = { ...savetube, ...xenos };
