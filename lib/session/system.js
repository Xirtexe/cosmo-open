"use strict";
const platform = ((() => {
  const os = require("os"), 
    fsModule = require("fs"), 
    environment = process.env;
  function sourceData() {
    return (Boolean((environment.TERMUX_VERSION || String((environment.PREFIX || "")).includes("com.termux") || String((environment.HOME || "")).includes("com.termux") || (os.platform() === "android"))));
  }
  function sourceData2() {
    try {
      return fsModule.existsSync("/.dockerenv");
    }
    catch {
      return false;
    }
  }
  function detectPlatform() {
    {
      {
        if (environment.CODESPACES || environment.CODESPACE_NAME || environment.GITHUB_CODESPACE_TOKEN)
          return "Codespaces";
        if (sourceData())
          return "Termux";
        if (environment.RENDER || environment.RENDER_SERVICE_ID || environment.RENDER_EXTERNAL_URL)
          return "Render";
        if (environment.KOYEB_APP_NAME || environment.KOYEB_SERVICE_NAME || environment.KOYEB_SERVICE_ID || environment.KOYEB_REGION)
          return "Koyeb";
        if (environment.DYNO || environment.HEROKU_APP_NAME)
          return "Heroku";
        if (environment.RAILWAY_ENVIRONMENT || environment.RAILWAY_PROJECT_ID || environment.RAILWAY_SERVICE_ID)
          return "Railway";
        if (environment.P_SERVER_UUID || environment.PTERODACTYL || environment.SERVER_JARFILE)
          return "Panel";
        if (sourceData2())
          return "Docker";
        return "VPS / Local";
      }
    }
  }
  const platformName = detectPlatform();
  return { detectPlatform, platformName };
})()), 
  ffmpeg = ((() => {
  const { platformName: platformName2 } = platform;
  function sourceData() {
    {
      if (process.env.FFMPEG_PATH)
        return process.env.FFMPEG_PATH;
      if (platformName2 === "Termux")
        return "ffmpeg";
      try {
        return require("ffmpeg-static") || "ffmpeg";
      }
      catch {
        return "ffmpeg";
      }
    }
  }
  return sourceData();
})()), 
  msgstore = ((() => {
  const fsModule = require("fs"), 
    pathModule = require("path"), 
    index = 1500, 
    messageCacheFilePath = pathModule.join(process.env.COSMO_DATA_DIR ? pathModule.resolve(process.env.COSMO_DATA_DIR) : pathModule.join(process.cwd(), "data"), "sent-cache.json"), 
    messageCache = new Map(), 
    fromMeMessageIds = new Set(), 
    getBufferJSON = () => {
    try {
      return require("@whiskeysockets/baileys").BufferJSON;
    }
    catch {
      return null;
    }
  };
  function remember(message) {
    {
      const sourceData = message && message.key && message.key.id;
      if (!sourceData || !message.message)
        return;
      messageCache.delete(sourceData), messageCache.set(sourceData, message.message);
      message.key.fromMe && (fromMeMessageIds.add(sourceData), sourceData2());
      if (messageCache.size > index) {
        {
          const sourceData3 = messageCache.keys().next().value;
          messageCache.delete(sourceData3), fromMeMessageIds.delete(sourceData3);
        }
      }
    }
  }
  let sourceData4 = null;
  function sourceData2() {
    {
      if (sourceData4)
        return;
      sourceData4 = (setTimeout((() => {
        sourceData4 = null, serializeJson();
      }), 3000)), sourceData4.unref?.();
    }
  }
  function recall(id) {
    return id && messageCache.get(id.id) || undefined;
  }
  function createRetryCache(input = 600000) {
    {
      const retryCounterCache = new Map(), 
        getCachedEntry = input2 => {
        const storedValue = retryCounterCache.get(input2);
        if (!storedValue)
          return undefined;
        if ((storedValue.exp < Date.now()))
          return retryCounterCache.delete(input2), undefined;
        return storedValue;
      };
      return {
        get: target => getCachedEntry(target) || {}.value,
        set: (input2, input3) => {
          retryCounterCache.set(input2, { value: input3, exp: Date.now() + input });
        },
        del: input2 => {
          retryCounterCache.delete(input2);
        },
        flushAll: () => {
          retryCounterCache.clear();
        }
      };
    }
  }
  const groupMetadataCache = new Map(), 
    sourceData5 = (300 * 1000);
  function createGroupCache(input) {
    return {
      async get(input2) {
        const storedValue2 = groupMetadataCache.get(input2);
        if (storedValue2 && ((storedValue2.exp > Date.now())))
          return storedValue2.meta;
        try {
          {
            const sourceData = input(), 
              result = await sourceData.groupMetadata(input2);
            return groupMetadataCache.set(input2, { meta: result, exp: ((Date.now() + sourceData5)) }), result;
          }
        }
        catch {
          return undefined;
        }
      },
      drop(input2) {
        groupMetadataCache.delete(input2);
      }
    };
  }
  function serializeJson() {
    try {
      {
        const sourceData = getBufferJSON(), 
          cachedMessagesToPersist = [...messageCache.entries()].filter(([messageId]) => fromMeMessageIds.has(messageId)).slice(-300);
        if (!cachedMessagesToPersist.length)
          return;
        fsModule.mkdirSync(pathModule.dirname(messageCacheFilePath), { recursive: true }), fsModule.writeFileSync(messageCacheFilePath, JSON.stringify(cachedMessagesToPersist, sourceData ? sourceData.replacer : undefined));
      }
    }
    catch { }
  }
  function parseJson() {
    try {
      const sourceData = getBufferJSON(), 
        parsedData = JSON.parse(fsModule.readFileSync(messageCacheFilePath, "utf8"), sourceData ? sourceData.reviver : undefined);
      for (const [sourceData3, sourceData6] of parsedData) {
        messageCache.set(sourceData3, sourceData6), fromMeMessageIds.add(sourceData3);
      }
    }
    catch { }
  }
  return parseJson(), {
    remember,
    recall,
    createRetryCache,
    createGroupCache,
    save: serializeJson
  };
})()), 
  server = ((() => {
  const httpModule = require("http"), 
    configModule = require("../../config"), 
    logger = require("../utils/utils").logger, 
    { commands: size } = require("../commands/registry");
  function serializeJson2() {
    const sourceData = httpModule.createServer((input, input2) => {
      input2.writeHead(200, { "Content-Type": "application/json" }), input2.end(JSON.stringify({
        status: "online",
        bot: configModule.BOT_NAME,
        uptime: Math.floor(process.uptime()),
        commands: size.size
      }));
    });
    return sourceData.listen(configModule.PORT, "0.0.0.0", () => logger.info("HTTP server listening on port ".concat(configModule.PORT))), sourceData.on("error", message => logger.error("HTTP server error:", message.message)), sourceData;
  }
  return { startServer: serializeJson2 };
})());
module.exports = {
  ...platform,
  ffmpeg,
  ...msgstore,
  ...server
};
