"use strict";
const __L = () => require("../lang/lang"), 
  LX = new Proxy({}, { get: (value, propertyKey) => typeof propertyKey === "string" ? __L().getString("x_tasks")[propertyKey] : undefined }), 
  __fmt = (...formatArguments) => __L().fmt(...formatArguments), 
  autobio = ((() => {
  const configModule = require("../../config"), 
    { dbController } = require("../database/database"), 
    logger = require("../utils/utils").logger, 
    { istTime } = require("../utils/utils");
  let sourceData = null;
  function stopAutoBio() {
    if (sourceData)
      clearInterval(sourceData);
    sourceData = null;
  }
  function startAutoBio(client) {
    {
      stopAutoBio();
      const sourceData2 = dbController.read("autobio", {});
      if (!sourceData2.enabled)
        return;
      const sourceData3 = Math.max(30000, Number(sourceData2.interval) || 60000);
      sourceData = setInterval(async () => {
        try {
          {
            const sourceData4 = istTime();
            await client.updateProfileStatus("🕒 ".concat(sourceData4, " | ").concat(configModule.BOT_NAME));
          }
        }
        catch (caughtError3) {
          logger.warn("AutoBio update failed:", caughtError3.message);
        }
      }, sourceData3), sourceData.unref?.();
    }
  }
  return { startAutoBio, stopAutoBio };
})()), 
  updatecheck = ((() => {
  const fsModule = require("fs"), 
    pathModule = require("path"), 
    { jidNormalizedUser } = require("@whiskeysockets/baileys"), 
    configModule = require("../../config"), 
    { dbController: value52 } = require("../database/database"), 
    logger2 = require("../utils/utils").logger, 
    { toBoldSans } = require("../utils/utils"), 
    { istDateTime: value55 } = require("../utils/utils");
  let sourceData = null, 
    sourceData2 = null;
  function sourceData3() {
    {
      if (process.env.UPDATE_REPO)
        return process.env.UPDATE_REPO.trim();
      const matches = String((configModule.BOT_URL || "")).match(/github\.com\/([^/\s]+\/[^/\s#?]+)/i);
      return matches ? matches[1].replace(/\.git$/, "") : null;
    }
  }
  function readFile() {
    const environment = process.env, 
      sourceData4 = environment.RENDER_GIT_COMMIT || environment.HEROKU_SLUG_COMMIT || environment.KOYEB_GIT_SHA || environment.SOURCE_VERSION || environment.GIT_COMMIT || environment.COMMIT_SHA;
    if (sourceData4)
      return String(sourceData4).trim();
    try {
      {
        const text = pathModule.join(process.cwd(), ".git"), 
          trimmedText = fsModule.readFileSync(pathModule.join(text, "HEAD"), "utf8").trim();
        if (!trimmedText.startsWith("ref:"))
          return trimmedText;
        const trimmedText2 = trimmedText.slice(4).trim();
        try {
          return fsModule.readFileSync(pathModule.join(text, trimmedText2), "utf8").trim();
        }
        catch {
          const fileContents = fsModule.readFileSync(pathModule.join(text, "packed-refs"), "utf8"), 
            foundItem = fileContents.split("\n").find(item => item.endsWith(" ".concat(trimmedText2)));
          return foundItem ? foundItem.split(" ")[0] : null;
        }
      }
    }
    catch {
      return null;
    }
  }
  async function sourceData5(input) {
    const sourceData4 = process.env.UPDATE_BRANCH ? "&sha=".concat(encodeURIComponent(process.env.UPDATE_BRANCH)) : "", 
      headers = { Accept: "application/vnd.github+json", "User-Agent": "Cosmo-Bot" };
    if (process.env.GITHUB_TOKEN)
      headers.Authorization = "Bearer ".concat(process.env.GITHUB_TOKEN);
    const result = await (fetch("https://api.github.com/repos/".concat(input, "/commits?per_page=10").concat(sourceData4), ({ headers, signal: AbortSignal.timeout(20000) })));
    if (!result.ok)
      throw new Error(__fmt(LX.GITHUB_RESPONDED, ({ v1: result.status })));
    const responseData = await result.json();
    return responseData.map(item => ({
      sha: item.sha,
      message: String(item.commit && item.commit.message || "")["split"]("\n")[0].slice(0, 120),
      author: item.commit && item.commit.author && item.commit.author.name || item.author && item.author.login || "unknown",
      date: item.commit && item.commit.author && item.commit.author.date,
      url: item.html_url
    }));
  }
  async function checkNow() {
    const repo = sourceData3();
    if (!repo)
      throw new Error(LX.NO_GITHUB_REPO_CONFIGURED_SET);
    const result = await sourceData5(repo);
    if (!result.length)
      throw new Error(LX.NO_COMMITS_FOUND);
    const latest = result[0], 
      current = readFile(), 
      sourceData4 = current ? result.findIndex(input => input.sha === current) : -1;
    let fresh, 
      upToDate;
    if (current && (sourceData4 === 0))
      (fresh = [], upToDate = true);
    else {
      if (current && sourceData4 > 0) {
        fresh = result.slice(0, sourceData4), upToDate = false;
      }
      else
        current ? (fresh = result.slice(0, 5), upToDate = false) : (fresh = null, upToDate = null);
    }
    return {
      repo,
      latest,
      current,
      fresh,
      upToDate
    };
  }
  function buildNotice({ repo: repo2, latest: url, fresh: fresh2 }) {
    const items = (fresh2 && fresh2.length ? fresh2 : [url]).slice(0, 5), 
      mappedItems = items.map(message => "• ".concat(message.message || message.sha.slice(0, 7), " — ")["concat"](message.author).concat(message.date ? ", ".concat(value55(message.date)) : ""));
    return ((((((((("".concat(toBoldSans("UPDATE AVAILABLE"), "\n") + "────────────────\n")) + "*".concat(repo2, "* has ").concat((items.length > 1) ? __fmt(LX.NEW_COMMITS, { v1: items.length }) : LX.A_NEW_COMMIT, ":\n\n"))) + "".concat(mappedItems.join("\n"), "\n\n"))) + "".concat(url.url, "\n"))) + LX.REDEPLOY_THE_BOT_TO_GET);
  }
  async function sourceData6(sock) {
    try {
      {
        const result = await checkNow(), 
          sourceData4 = value52.read("update", {}), 
          sha = result.latest.sha;
        if (result.upToDate) {
          {
            if ((sourceData4.sha !== sha))
              value52.write("update", { sha });
            return;
          }
        }
        if (sourceData4.sha === sha)
          return;
        if (result.upToDate === null && !sourceData4.sha) {
          value52.write("update", { sha });
          return;
        }
        const sourceData7 = sock.user && sock.user.id ? sock.user.id["split"]("@")[0].split(":")[0] : null;
        if (!sourceData7)
          return;
        await sock.sendMessage(jidNormalizedUser("".concat(sourceData7, "@s.whatsapp.net")), { text: buildNotice(result) }), value52.write("update", { sha });
      }
    }
    catch (caughtError4) {
      logger2.warn("Update check failed:", caughtError4.message);
    }
  }
  function stopUpdateWatcher() {
    if (sourceData)
      clearInterval(sourceData);
    if (sourceData2)
      clearTimeout(sourceData2);
    sourceData = null, sourceData2 = null;
  }
  function startUpdateWatcher(client) {
    stopUpdateWatcher();
    if (String((process.env.UPDATE_CHECK || "")).toLowerCase() === "false")
      return;
    const sourceData4 = Math.max(5, Number(process.env.UPDATE_CHECK_MINUTES) || 30);
    sourceData2 = setTimeout(() => sourceData6(client), (30 * 1000)), sourceData = setInterval(() => sourceData6(client), (((sourceData4 * 60)) * 1000)), sourceData2.unref?.(), sourceData.unref?.();
  }
  return {
    startUpdateWatcher,
    stopUpdateWatcher,
    checkNow,
    buildNotice,
    localCommit: readFile
  };
})());
module.exports = { ...autobio, ...updatecheck };
