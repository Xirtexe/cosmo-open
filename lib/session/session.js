"use strict";
const session = ((() => {
  const fs = require("fs"), 
    pathModule = require("path"), 
    AUTH_DIR = pathModule.resolve(__dirname, "..", "..", "auth"), 
    defaultSessionServerUrl = "https://cosmo-xd.vercel.app/", 
    timeout = 60000, 
    timeout2 = 4, 
    logger = require("../utils/utils").logger, 
    delay = input => new Promise(input2 => setTimeout(input2, input));
  async function sourceData(input, input2 = {}) {
    let lastError;
    for (let timeout3 = 1; (timeout3 <= timeout2); timeout3++) {
      {
        try {
          const response = await fetch(input, { ...input2, signal: AbortSignal.timeout(timeout) });
          if ((response.status >= 500) || (response.status === 408) || (response.status === 429)) {
            lastError = new Error("HTTP ".concat(response.status)), lastError.status = response.status;
          }
          else {
            return response;
          }
        }
        catch (caughtError4) {
          lastError = caughtError4;
        }
        if ((timeout3 < timeout2)) {
          const sourceData2 = timeout3 * 4000;
          logger.warn("Session server not ready (".concat(lastError.message, "). Retry ").concat(timeout3, "/")["concat"](timeout2 - 1, " in ").concat(sourceData2 / 1000, "s")), await delay(sourceData2);
        }
      }
    }
    throw lastError;
  }
  function sourceData3(input) {
    fs.rmSync(input, { recursive: true, force: true });
  }
  function clearAuth() {
    sourceData3(AUTH_DIR);
  }
  function parseJson() {
    {
      const filePath = pathModule.join(AUTH_DIR, "creds.json");
      if (!fs.existsSync(filePath))
        return false;
      let parsedData;
      try {
        parsedData = JSON.parse(fs.readFileSync(filePath, "utf8"));
      }
      catch {
        return logger.warn("Local auth folder is corrupt. Re-downloading session"), clearAuth(), false;
      }
      if (!parsedData || (typeof parsedData !== "object"))
        return false;
      // A downloaded session is often stored as one bundle: { "creds.json": {...}, "app-state-sync-key-X.json": {...} }.
      // Baileys expects one file per entry, so unpack the bundle in place before use.
      if (parsedData["creds.json"] && (typeof parsedData["creds.json"] === "object")) {
        try {
          for (const [name, value] of Object.entries(parsedData)) {
            if ((pathModule.basename(name) !== name) || name.startsWith("."))
              continue;
            const contents = (typeof value === "string") ? value : JSON.stringify(value);
            fs.writeFileSync(pathModule.join(AUTH_DIR, name), contents);
          }
          logger.info("Unpacked bundled session into auth folder");
        }
        catch {
          return logger.warn("Local auth bundle is corrupt. Re-downloading session"), clearAuth(), false;
        }
      }
      return true;
    }
  }
  const sourceData4 = /^(session|sender-key|sender-key-memory)-/;
  function validateInput(input) {
    {
      if (!input || typeof input !== "object" || !input["creds.json"]) {
        throw new Error("Session data is missing creds.json");
      }
      const temporaryAuthDirectory = "".concat(AUTH_DIR, ".tmp-").concat(process.pid);
      sourceData3(temporaryAuthDirectory), fs.mkdirSync(temporaryAuthDirectory, { recursive: true });
      try {
        const sortedItems = Object.keys(input).sort((input2, input3) => (input2 === "creds.json") - (input3 === "creds.json"));
        let index = 0, 
          index2 = 0;
        const isMatch = process.env.KEEP_SESSION_KEYS === "true";
        for (const entry of sortedItems) {
          {
            if ((pathModule.basename(entry) !== entry) || entry.startsWith("."))
              continue;
            if (!isMatch && sourceData4.test(entry)) {
              {
                index2++;
                continue;
              }
            }
            const selectedValue = input[entry], 
              sourceData2 = ((typeof selectedValue) === "string") ? selectedValue : JSON.stringify(selectedValue);
            fs.writeFileSync(pathModule.join(temporaryAuthDirectory, entry), sourceData2), index++;
          }
        }
        JSON.parse(fs.readFileSync(pathModule.join(temporaryAuthDirectory, "creds.json"), "utf8")), sourceData3(AUTH_DIR), fs.renameSync(temporaryAuthDirectory, AUTH_DIR), logger.info("Session loaded (".concat(index, " files").concat(index2 ? ", ".concat(index2, " stale chat keys skipped") : "", ")"));
      }
      catch (caughtError5) {
        sourceData3(temporaryAuthDirectory);
        throw caughtError5;
      }
    }
  }
  function parseJson2(credentialsFilePath) {
    if (!credentialsFilePath)
      throw new Error("Empty response from session server");
    if (((typeof credentialsFilePath) === "string")) {
      {
        const trimmedText = credentialsFilePath.trim();
        try {
          return parseJson2(JSON.parse(trimmedText));
        }
        catch { }
        try {
          return parseJson2(JSON.parse(Buffer.from(trimmedText, "base64").toString("utf8")));
        }
        catch { }
        throw new Error("Unrecognised session data");
      }
    }
    if (typeof credentialsFilePath !== "object")
      throw new Error("Unrecognised session data");
    for (const fileName of ["files", "session", "data", "result"]) {
      {
        if (credentialsFilePath[fileName] && ((typeof credentialsFilePath[fileName]) !== "boolean"))
          try {
            return parseJson2(credentialsFilePath[fileName]);
          }
          catch { }
      }
    }
    if (credentialsFilePath["creds.json"])
      return credentialsFilePath;
    if (credentialsFilePath.creds)
      return { "creds.json": credentialsFilePath.creds };
    if (credentialsFilePath.noiseKey || credentialsFilePath.signedIdentityKey)
      return { "creds.json": credentialsFilePath };
    throw new Error("Session data is missing creds");
  }
  async function sourceData5(requestHeaders, text) {
    {
      const sourceData2 = text.replace(/\/+$/, ""), 
        sourceData6 = encodeURIComponent(requestHeaders), 
        sessionFileNames = ["".concat(sourceData2, "/api/session/").concat(sourceData6), "".concat(sourceData2, "/session/").concat(sourceData6), "".concat(sourceData2, "/api/get/").concat(sourceData6), "".concat(sourceData2, "/get/").concat(sourceData6), "".concat(sourceData2, "/api/session?id=").concat(sourceData6)];
      let lastError = new Error("Session server did not respond");
      for (const item of sessionFileNames) {
        try {
          {
            const response = await sourceData(item);
            if (!response.ok) {
              {
                let normalizedServerUrl = "";
                try {
                  normalizedServerUrl = (await response.json()).error?.reason || "";
                }
                catch { }
                lastError = new Error("Generator responded ".concat(response.status).concat(normalizedServerUrl ? ": ".concat(normalizedServerUrl) : ""));
                continue;
              }
            }
            const responseText = await response.text();
            (validateInput((parseJson2(responseText))));
            return;
          }
        }
        catch (caughtError6) {
          lastError = caughtError6;
        }
      }
      throw lastError;
    }
  }
  async function sourceData7(input, input2) {
    {
      const sessionResponseText = await sourceData(input, ({
        headers: {
          Authorization: "Bearer ".concat(input2),
          Accept: "application/vnd.github+json",
          "User-Agent": "Cosmo-Bot"
        }
      }));
      if (!sessionResponseText.ok)
        throw new Error("GitHub responded ".concat(sessionResponseText.status));
      return sessionResponseText;
    }
  }
  async function sourceData8(input, input2) {
    const sourceData2 = "".concat(input, ".json");
    for (let index = 1; (index <= 5); index++) {
      const responseData = await (await sourceData7("https://api.github.com/gists?per_page=100&page=".concat(index), input2)).json(), 
        gist = responseData.find(item => item.files && item.files[sourceData2]);
      if (gist)
        return gist.id;
      if ((responseData.length < 100))
        break;
    }
    throw new Error("Session ".concat(input, " not found in your Gists"));
  }
  async function parseJson3(input, input2) {
    const environmentValue = process.env.GIST_ID || await sourceData8(input, input2), 
      responseData2 = await (await (sourceData7("https://api.github.com/gists/".concat(environmentValue), input2))).json(), 
      sourceData2 = responseData2.files && responseData2.files["".concat(input, ".json")];
    if (!sourceData2)
      throw new Error("Session ".concat(input, " not found in Gist (re-save it from the generator)"));
    const sourceData6 = sourceData2.truncated ? await (await (sourceData7(sourceData2.raw_url, input2))).text() : sourceData2.content;
    validateInput(JSON.parse(sourceData6));
  }
  async function loadSession() {
    const environmentValue = process.env.SESSION_ID || "".trim(), 
      sourceData2 = process.env.GITHUB_TOKEN;
    if (parseJson())
      return logger.info("Using existing local auth folder"), AUTH_DIR;
    if (!environmentValue)
      throw new Error("SESSION_ID must be set");
    const environmentValue2 = process.env.SESSION_URL || defaultSessionServerUrl;
    if (environmentValue.includes("~") || environmentValue.includes("."))
      await sourceData5(environmentValue, environmentValue2);
    else {
      if (sourceData2)
        await parseJson3(environmentValue, sourceData2);
      else
        throw new Error("Use the full COSMO Session ID (COSMO~XXXXXXXX), or set GITHUB_TOKEN for Gist mode");
    }
    return AUTH_DIR;
  }
  return {
    loadSession,
    clearAuth,
    AUTH_DIR
  };
})()), 
  client = ((() => {
  const pinoModule = require("pino"), 
    baileysModule = require("@whiskeysockets/baileys"), 
    { loadSession: loadSession2 } = session, 
    pollModule = require("../functions/poll"), 
    value110 = require("./system"), 
    sourceData = baileysModule.default, 
    { useMultiFileAuthState, fetchLatestBaileysVersion, Browsers, makeCacheableSignalKeyStore } = baileysModule, 
    logger2 = pinoModule(({ level: "silent" }));
  async function createClient() {
    const githubResponse = await loadSession2(), 
      { state, saveCreds } = await useMultiFileAuthState(githubResponse);
    let version;
    try {
      ({ version } = await fetchLatestBaileysVersion());
    }
    catch { }
    const sourceData2 = value110.createGroupCache(() => sock), 
      sock = (sourceData(({
      ...version ? { version } : {},
      logger: logger2,
      auth: { creds: state.creds, keys: makeCacheableSignalKeyStore(state.keys, logger2) },
      browser: Browsers.ubuntu("Chrome"),
      printQRInTerminal: false,
      markOnlineOnConnect: false,
      syncFullHistory: false,
      getMessage: async (input) => pollModule.getPollMessage(input) || value110.recall(input),
      msgRetryCounterCache: value110.createRetryCache(),
      cachedGroupMetadata: input => sourceData2.get(input)
    })));
    sock.ev.on("messages.upsert", ({ messages }) => {
      for (const entry of messages || [])
        value110.remember(entry);
    }), sock.ev.on("groups.update", input => input || [].forEach(service => service.id && sourceData2.drop(service.id))), sock.ev.on("group-participants.update", participantUpdate => participantUpdate && participantUpdate.id && sourceData2.drop(participantUpdate.id));
    const sourceData3 = setInterval(value110.save, ((60 * 1000)));
    return sourceData3.unref?.(), sock.ev.on("connection.update", ({ connection }) => {
      ((connection === "close")) && (((clearInterval(sourceData3))), value110.save());
    }), sock.ev.on("creds.update", saveCreds), sock;
  }
  return { createClient };
})());
module.exports = { ...session, ...client };
