"use strict";
const __L = () => require("../lib/lang/lang"), 
  LX = new Proxy({}, { get: (value, propertyKey) => typeof propertyKey === "string" ? __L().getString("x_downloader")[propertyKey] : undefined }), 
  __fmt = (...formatArguments) => __L().fmt(...formatArguments);
{
  const axios = require("axios"), 
    { spawn } = require("child_process"), 
    { Cosmo, mode, logger } = require("../lib"), 
    X = require("../lib/functions/xenos"), 
    pollCore = require("../lib/functions/poll"), 
    FFMPEG = require("../lib/session/system").ffmpeg, 
    BASE = "https://xenosirapis.zone.id/api/", 
    SLEEP = input => new Promise(input2 => setTimeout(input2, input)), 
    RE = {
    pin: /pin\.it\/|pinterest\.[a-z.]+\//i,
    spotifyPlaylist: /open\.spotify\.com\/playlist\//i,
    dailymotion: /dailymotion\.com\/|dai\.ly\//i,
    facebook: /facebook\.com\/|fb\.watch\/|fb\.com\//i,
    instagram: /instagram\.com\//i
  };
  function getError(message) {
    return String(message?.message || LX.UNKNOWN_ERROR).slice(0, 300);
  }
  function num(left) {
    const functiontoLocaleStringnativecode = Number(left);
    return Number.isFinite(functiontoLocaleStringnativecode) ? functiontoLocaleStringnativecode.toLocaleString("en-US") : String((left ?? LX.NA));
  }
  function clip(text2, maxLength) {
    const text = String((text2 || "")).replace(/\s+/g, " ").trim();
    return (text.length > maxLength) ? (text.slice(0, (maxLength - 1)) + "…") : text;
  }
  function cleanName(fileName, fallback) {
    const items = String(((fileName || "")))["replace"](/[\\/:*?"<>|\n\r]/g, "")["trim"]().slice(0, 80);
    return items || fallback;
  }
  async function api(url, params, timeoutMs = 60000) {
    const result = await axios.get((BASE + url), {
      params,
      timeout: timeoutMs,
      maxRedirects: 10,
      validateStatus: () => true
    });
    if ((result.status < 200) || (result.status >= 300))
      throw new Error(__fmt(LX.API_HTTP_ERROR, { status: result.status }));
    let data = result.data;
    if (((typeof data) === "string")) {
      try {
        data = JSON.parse(data);
      }
      catch {
        throw new Error(LX.INVALID_API_RESPONSE);
      }
    }
    if (!data || typeof data !== "object") {
      throw new Error(LX.EMPTY_API_RESPONSE);
    }
    if ((data.success === (false)) || (data.status === (false)) || (data.status === "error")) {
      throw new Error(data.message || data.error || LX.API_RETURNED_AN_ERROR);
    }
    return data;
  }
  function cmd(input, input2) {
    const sourceData = function() {
      {
        let sourceData2 = true;
        return function(input3, input4) {
          {
            const sourceData3 = sourceData2 ? function() {
              if (input4) {
                const sourceData4 = input4.apply(input3, arguments);
                return input4 = null, sourceData4;
              }
            } : function() { };
            return sourceData2 = false, sourceData3;
          }
        };
      }
    }(), 
      functiontoStringnativecode = (sourceData((this), (function() {
      {
        if (((functiontoStringnativecode.bind().toString().indexOf("\n")) !== (-1))) {
          return;
        }
        return functiontoStringnativecode.toString().search("(((.+)+)+)+$")["toString"]()["constructor"](functiontoStringnativecode).search("(((.+)+)+)+$");
      }
    })));
    return functiontoStringnativecode(), X.guard(async (reply) => {
      try {
        return await input2(reply);
      }
      catch (caughtError13) {
        return logger.error("[".concat(input, "] ").concat(getError(caughtError13))), reply.reply("*".concat(input, " FAILED*\n\n").concat(getError(caughtError13)));
      }
    });
  }
  async function sendCard(replyMessage, imageUrl, caption) {
    if (imageUrl && /^https?:\/\//i.test(imageUrl))
      try {
        return await X.sendMedia(replyMessage, "image", imageUrl, { caption });
      }
      catch (caughtError14) {
        logger.warn("[CARD] image failed: ".concat(getError(caughtError14)));
      }
    return replyMessage.reply(caption);
  }
  async function sendLong(replyMessage, messageText, maxLength = 3500) {
    const items = String(messageText || "");
    for (let timeout2 = 0; (timeout2 < items.length); timeout2 += maxLength) {
      await replyMessage.reply(items.slice(timeout2, timeout2 + maxLength));
    }
  }
  function hlsToBuffer(input, { timeout = 120000, maxBytes = 67108864 } = {}) {
    return new Promise((input2, input3) => {
      {
        const sourceData = spawn(FFMPEG, ([
          "-loglevel",
          "error",
          "-i",
          input,
          "-c",
          "copy",
          "-bsf:a",
          "aac_adtstoasc",
          "-movflags",
          "frag_keyframe+empty_moov",
          "-f",
          "mp4",
          "pipe:1"
        ])), 
          plugins = [];
        let index = 0, 
          sourceData2 = false;
        const helper = (input4, input5) => {
          if (sourceData2)
            return;
          sourceData2 = true, clearTimeout(sourceData3);
          if (input4) {
            {
              try {
                sourceData.kill("SIGKILL");
              }
              catch { }
              return input3(input4);
            }
          }
          input2(input5);
        }, 
          sourceData3 = setTimeout((() => helper(new Error(LX.FFMPEG_TIMEOUT))), timeout);
        sourceData.stdout.on("data", items => {
          {
            index += items.length;
            if ((index > maxBytes))
              return helper((new Error(LX.VIDEO_TOO_LARGE)));
            plugins.push(items);
          }
        }), sourceData.on("error", message => helper(new Error(__fmt(LX.FFMPEG_NOT_AVAILABLE, { error: message.message })))), sourceData.on("close", input4 => {
          if (((input4 === 0)) && ((index > 0)))
            return helper(null, Buffer.concat(plugins));
          ((helper(((new Error(((__fmt(LX.FFMPEG_EXITED_CODE, (({ code: input4 })))))))))));
        });
      }
    });
  }
  function sendVideoBuffer(jid, chatJid, chatJid2 = {}) {
    return jid.sock.sendMessage(jid.jid, {
      video: chatJid,
      mimetype: "video/mp4",
      ...chatJid2
    }, { quoted: jid.msg });
  }
  Cosmo({
    pattern: "pinterest",
    fromMe: mode,
    desc: () => LX.DOWNLOAD_PINTEREST_VIDEO_IMAGE_FROM,
    type: "downloader"
  }, cmd("PINDL", async (chatJid) => {
    const url = X.firstUrl(X.inputOf(chatJid), RE.pin);
    if (!url)
      return chatJid.reply(LX.USAGE_PINDL_PINTEREST_URL);
    await chatJid.reply(LX.DOWNLOADING_PINTEREST_MEDIA);
    const result = await api("klickpin", { url }), 
      sourceData = result.downloadUrl || result.mp4 || result.videos?.[0]?.url || result.image || result.images?.[0]?.url;
    if (!sourceData)
      throw new Error(LX.DOWNLOAD_URL_NOT_FOUND);
    const sourceData2 = (result.type === "video") || /\.mp4(\?|$)/i.test(sourceData);
    return X.sendMedia(chatJid, sourceData2 ? "video" : "image", sourceData, {
      caption: "*PINTEREST*\n\n*Title:* ".concat(clip(result.title, 100) || "Pinterest"),
      ...sourceData2 ? { mimetype: "video/mp4", fileName: "pinterest.mp4" } : {}
    });
  })), Cosmo({
    pattern: "spintrest",
    fromMe: mode,
    desc: () => LX.SEARCH_PINTEREST_IMAGES,
    type: "downloader"
  }, cmd("PINTEREST", async (input) => {
    const query = X.inputOf(input).trim();
    if (!query)
      return input.reply(LX.USAGE_PINTEREST_QUERY);
    await input.reply(LX.SEARCHING_PINTEREST);
    const result = await api("pinterest", ({ query })), 
      items = result.results || [].filter(item => item.downloadUrl || item.image);
    if (!items.length)
      throw new Error(LX.NO_IMAGES_FOUND);
    let index = 0;
    for (const entry of items.slice(0, 5)) {
      try {
        await X.sendMedia(input, "image", entry.downloadUrl || entry.image, { caption: (index === 0) ? "*PINTEREST:* ".concat(query) : "" }), index++, await SLEEP(600);
      }
      catch (caughtError15) {
        logger.warn("[PINTEREST] skip: ".concat(getError(caughtError15)));
      }
    }
    if (!index)
      throw new Error(LX.COULD_NOT_SEND_ANY_IMAGE);
  })), Cosmo({
    pattern: "spplaylist",
    fromMe: mode,
    desc: () => LX.DOWNLOAD_TRACKS_FROM_A_SPOTIFY,
    type: "downloader"
  }, cmd("SPOTIFY PLAYLIST", async (input) => {
    const trimmedText = X.inputOf(input).trim(), 
      url = X.firstUrl(trimmedText, RE.spotifyPlaylist);
    if (!url)
      return input.reply(LX.USAGE_SPPLAYLIST_PLAYLIST_URL_LIMIT);
    const trimmedText2 = trimmedText.replace(url, "").trim(), 
      v1 = Math.min(Math.max(parseInt(trimmedText2, 10) || 5, 1), 10);
    await input.reply(__fmt(LX.FETCHING_PLAYLIST_TRACKS, ({ v1 })));
    const result = await (api("spotifyplaylist", ({
      url,
      limit: v1,
      offset: 0,
      download: true
    }), 180000)), 
      sourceData = result.playlist || {}, 
      items = result.tracks || [].filter(item => item.downloadUrl);
    await sendCard(input, sourceData.cover, (((((LX.SPOTIFY_PLAYLIST + "*Name:* ".concat(sourceData.name || LX.NA, "\n")) + "*Owner:* ".concat(sourceData.owner || LX.NA, "\n")) + (__fmt(LX.TOTAL_TRACKS, ({ v1: sourceData.totalTracks ?? LX.NA }))))) + "*Sending:* ".concat(items.length)));
    if (!items.length)
      throw new Error(LX.NO_DOWNLOADABLE_TRACKS_FOUND);
    for (const title of items) {
      try {
        await X.sendMedia(input, "audio", title.downloadUrl, {
          mimetype: "audio/mpeg",
          fileName: "".concat((cleanName("".concat(title.artist, " - ").concat(title.title), "track")), ".mp3")
        }), await SLEEP(800);
      }
      catch (caughtError16) {
        logger.warn("[SPPLAYLIST] ".concat(title.title, ": ").concat(getError(caughtError16))), await input.reply("*Failed:* ".concat(title.title));
      }
    }
  })), Cosmo({
    pattern: "spotify",
    fromMe: mode,
    desc: () => LX.SEARCH_A_SONG_AND_DOWNLOAD,
    type: "downloader"
  }, cmd("SPOTIFY", async (input) => {
    const search = X.inputOf(input).trim();
    if (!search)
      return input.reply(LX.USAGE_SPOTIFY_SONG_NAME);
    await input.reply(LX.SEARCHING_SONG);
    const result = await api("spotifysearch", ({ search }), 90000), 
      title2 = result.topResult || result.searchResults?.[0];
    if (!title2)
      throw new Error(LX.NO_SONG_FOUND);
    const v12 = (result.searchResults || []).slice(1, 5)["map"]((input2, index) => "".concat(index + 1, ". ").concat(input2.title, " — ")["concat"](input2.artist)).join("\n");
    await (sendCard(input, title2.thumbnail, ((((((((LX.SPOTIFY_SEARCH + "*Title:* ".concat(title2.title, "\n"))) + "*Artist:* ".concat(title2.artist, "\n"))) + "*Album:* ".concat(title2.album || LX.NA))) + (v12 ? __fmt(LX.MORE_RESULTS, ({ v1: v12 })) : "")))));
    const sourceData = title2.downloadUrl || title2.previewUrl;
    if (!sourceData)
      throw new Error(LX.NO_AUDIO_URL_AVAILABLE);
    return X.sendMedia(input, "audio", sourceData, {
      mimetype: title2.downloadUrl ? "audio/mpeg" : "audio/mp4",
      fileName: "".concat((cleanName(("".concat(title2.artist, " - ").concat(title2.title)), "song")), ".").concat(title2.downloadUrl ? "mp3" : "m4a")
    });
  })), Cosmo({
    pattern: "ginfo",
    fromMe: mode,
    desc: () => LX.GITHUB_PROFILE_INFO,
    type: "search"
  }, cmd("GITHUB", async (input) => {
    const username = X.inputOf(input).trim()["replace"](/^@/, "").split(/\s+/)[0];
    if (!username)
      return input.reply(LX.USAGE_GHSTALK_USERNAME);
    const result = await api("githubuser", { username });
    return sendCard(input, result.avatarUrl, (((((((((((((((((LX.GITHUB_PROFILE + "*Username:* ".concat(result.username, "\n"))) + "*Name:* ".concat(result.name || LX.NA, "\n")) + "*Bio:* ".concat(clip(result.bio, 200) || LX.NA, "\n")) + "*Company:* ".concat(result.company || LX.NA, "\n"))) + "*Location:* ".concat(result.location || LX.NA, "\n"))) + "*Blog:* ".concat(result.blog || LX.NA, "\n"))) + ((__fmt(LX.PUBLIC_REPOS, ({ v1: num(result.publicRepos) })))))) + ("*Gists:* ".concat(num(result.publicGists), "\n"))) + "*Followers:* ".concat(num(result.followers), "\n") + "*Following:* ".concat(num(result.following), "\n")) + "*Joined:* ".concat(String(result.createdAt || "").slice(0, 10) || LX.NA, "\n\n"))) + ("".concat(result.profileUrl || __fmt(LX.HTTPS_GITHUB_COM, ({ v1: username }))))));
  })), Cosmo({
    pattern: "lyrics",
    fromMe: mode,
    desc: () => LX.GET_SONG_LYRICS,
    type: "search"
  }, cmd("LYRICS", async (input) => {
    const query2 = X.inputOf(input).trim();
    if (!query2)
      return input.reply(LX.USAGE_LYRICS_SONG_NAME);
    await input.reply(LX.SEARCHING_LYRICS);
    const result = await api("lyrics", ({ query: query2 }));
    if (!result.lyrics)
      throw new Error(LX.LYRICS_NOT_FOUND);
    await sendLong(input, ((((("*LYRICS*\n\n" + "*Title:* ".concat(result.title || query2, "\n")) + "*Artist:* ".concat(result.artist || LX.NA, "\n"))) + "*Album:* ".concat(result.album || LX.NA, "\n\n")) + result.lyrics));
  }));
  function firstArray(input) {
    for (const item of ["results", "result", "data", "videos", "items"]) {
      {
        if (Array.isArray(input[item]))
          return input[item];
        if (input[item] && ((typeof input[item]) === "object")) {
          {
            const items = firstArray(input[item]);
            if (items.length)
              return items;
          }
        }
      }
    }
    return Array.isArray(input) ? input : [];
  }
  function searchCommand({ pattern, endpoint, tag, label }) {
    (Cosmo(({
      pattern,
      fromMe: mode,
      desc: () => __fmt(LX.SEARCH_COMMAND_DESC, { label }),
      type: "search"
    }), ((cmd(tag, (async (input) => {
      {
        const query3 = X.inputOf(input).trim();
        if (!query3)
          return input.reply(__fmt(LX.USAGE_SEARCH_QUERY, { pattern }));
        await input.reply(LX.SEARCHING_PLAIN);
        const result = await api(endpoint, ({ query: query3 })), 
          items = firstArray(result).slice(0, 10);
        if (!items.length)
          throw new Error(LX.NO_RESULTS_FOUND);
        const mappedItems = items.map((pluginCommand, item) => {
          {
            const sourceData = clip(pluginCommand.title || pluginCommand.name || LX.UNTITLED, 90), 
              sourceData2 = pluginCommand.url || pluginCommand.link || pluginCommand.videoUrl || "", 
              filePath = [pluginCommand.duration, pluginCommand.views, pluginCommand.quality].filter(Boolean).join(" • ");
            return "*".concat((item + 1), ".* ").concat(sourceData)["concat"](filePath ? "\n    ".concat(filePath) : "").concat(sourceData2 ? "\n    ".concat(sourceData2) : "");
          }
        });
        await (sendLong(input, ("*".concat(label.toUpperCase(), " — ").concat(query3, "*\n\n").concat(mappedItems.join("\n\n")))));
      }
    }))))));
  }
  searchCommand({
    pattern: "xnxx",
    endpoint: "xnxxsearch",
    tag: "XNXX",
    label: "XNXX"
  }), searchCommand({
    pattern: "xvideos",
    endpoint: "xvideosearch",
    tag: "XVIDEOS",
    label: "XVideos"
  }), Cosmo({
    pattern: "ttstalk",
    fromMe: mode,
    desc: () => LX.TIKTOK_PROFILE_INFO,
    type: "search"
  }, cmd("TTSTALK", async (input) => {
    const user = X.inputOf(input).trim()["replace"](/^@/, "").split(/\s+/)[0];
    if (!user)
      return input.reply(LX.USAGE_TTSTALK_USERNAME);
    const graphqlResponse = await api("tiktokstalk", ({ user })), 
      sourceData = graphqlResponse.data || graphqlResponse;
    if (!sourceData.username)
      throw new Error(LX.USER_NOT_FOUND);
    return (sendCard(input, sourceData.avatar, (((((((((((((((LX.TIKTOK_PROFILE + "*Username:* @".concat(sourceData.username, "\n") + "*Nickname:* ".concat(sourceData.nickname || LX.NA, "\n")) + "*Verified:* ".concat(sourceData.verified ? "Yes" : "No", "\n"))) + ("*Bio:* ".concat(clip(sourceData.bio, 200) || LX.NA, "\n")))) + ("*Followers:* ".concat(num(sourceData.followers), "\n")))) + ("*Following:* ".concat(num(sourceData.following), "\n")))) + ("*Likes:* ".concat(num(sourceData.likes), "\n")))) + ("*Videos:* ".concat(num(sourceData.videos), "\n\n")))) + (__fmt(LX.HTTPS_WWW_TIKTOK_COM, ({ v1: sourceData.username })))))));
  })), Cosmo({
    pattern: "dailymotion",
    fromMe: mode,
    desc: () => LX.DOWNLOAD_DAILYMOTION_VIDEOS,
    type: "downloader"
  }, cmd("DAILYMOTION", async (input) => {
    const url = X.firstUrl(X.inputOf(input), RE.dailymotion);
    if (!url)
      return input.reply(LX.USAGE_DAILYMOTION_DAILYMOTION_URL);
    await input.reply(LX.DOWNLOADING_DAILYMOTION_VIDEO);
    const result = await (api("dailymotiondl", ({ url }), 90000)), 
      v13 = result.bestDownload || result.streams?.[0]?.url;
    if (!v13)
      throw new Error(LX.VIDEO_URL_NOT_FOUND);
    const caption = ((((("*DAILYMOTION*\n\n" + ("*Title:* ".concat(clip(result.title, 100) || LX.NA, "\n")))) + "*Owner:* ".concat(result.owner || LX.NA, "\n"))) + "*Duration:* ".concat(result.duration ?? LX.NA, "s"));
    if (/\.m3u8(\?|$)/i.test(v13))
      try {
        const result2 = await hlsToBuffer(v13);
        return await (sendVideoBuffer(input, result2, ({
          caption,
          mimetype: "video/mp4",
          fileName: "".concat(cleanName(result.title, "dailymotion"), ".mp4")
        })));
      }
      catch (caughtError17) {
        return logger.warn("[DAILYMOTION] HLS convert failed: ".concat(getError(caughtError17))), input.reply(((__fmt(LX.COULD_NOT_CONVERT_STREAM_TO, ({ v1: caption }))) + (__fmt(LX.STREAM_LINK_OPEN_IN_A, ({ v1: v13 })))));
      }
    return X.sendMedia(input, "video", v13, {
      caption,
      mimetype: "video/mp4",
      fileName: "".concat(cleanName(result.title, "dailymotion"), ".mp4")
    });
  })), Cosmo({
    pattern: "fb",
    fromMe: mode,
    desc: () => LX.DOWNLOAD_FACEBOOK_VIDEOS,
    type: "downloader"
  }, cmd("FACEBOOK", async (input) => {
    const url = X.firstUrl(X.inputOf(input), RE.facebook);
    if (!url)
      return input.reply(LX.USAGE_FB_FACEBOOK_VIDEO_URL);
    await input.reply(LX.DOWNLOADING_FACEBOOK_VIDEO);
    const result = await (api("fbdl", ({ url }), 90000)), 
      sourceData = result.hdUrl || result.downloadUrl || result.sdUrl;
    if (!sourceData)
      throw new Error(LX.VIDEO_URL_NOT_FOUND);
    return X.sendMedia(input, "video", sourceData, {
      caption: (__fmt(LX.FACEBOOK_CARD, ({
        title: clip(result.title, 120) || LX.FACEBOOK_VIDEO,
        quality: result.hdUrl ? "HD" : "SD"
      }))),
      mimetype: "video/mp4",
      fileName: "facebook-video.mp4"
    });
  }));
  const igKind = type => /video/i.test(type.type || "") ? "Video" : "Photo";
  async function sendIgItems(input, items, input2, input3 = false) {
    let index = 0;
    for (const entry of input2) {
      const selectedValue = items[entry];
      if (!selectedValue)
        continue;
      const isValid = /video/i.test(selectedValue.type || "");
      try {
        await X.sendMedia(input, isValid ? "video" : "image", selectedValue.url, {
          caption: input3 && (index === 0) ? "*INSTAGRAM*\n\n*Media:* ".concat(items.length) : "",
          ...isValid ? { mimetype: "video/mp4" } : {}
        }), index++, await SLEEP(600);
      }
      catch (caughtError18) {
        logger.warn("[INSTAGRAM] item ".concat(entry + 1, ": ").concat(getError(caughtError18)));
      }
    }
    if (!index)
      throw new Error(LX.COULD_NOT_SEND_ANY_MEDIA);
    return index;
  }
  async function fetchIgMedia(input) {
    const result = await api("igdl2", ({ url: input }), 90000);
    let items = Array.isArray(result.media) ? result.media.filter(item => item && item.url) : [];
    return !items.length && result.downloadUrl && (items = [{ type: "video", url: result.downloadUrl }]), items.slice(0, 10);
  }
  pollCore.registerAction("igdl_pick", async ({ sock, chat, selected, voter, payload }) => {
    logger.info("[INSTAGRAM] vote from ".concat(voter, ": ").concat(JSON.stringify(selected)));
    let items = payload?.media || [];
    if (!items.length)
      return;
    const sourceData = String(((voter || "")));
    payload.sent = payload.sent || {};
    const set = new Set(payload.sent[sourceData] || []);
    let plugins = [];
    for (const entry of selected) {
      {
        if (/^all/i.test(entry)) {
          plugins = items.map((item, item2) => item2);
          break;
        }
        const sourceData2 = parseInt(entry, 10);
        if ((sourceData2 >= 1) && (sourceData2 <= items.length))
          plugins.push(sourceData2 - 1);
      }
    }
    plugins = [...new Set(plugins)].filter(item => !set.has(item));
    if (!plugins.length)
      return;
    try {
      if (payload.link && (Date.now() - (payload.fetchedAt || 0)) > (((5 * 60)) * 1000)) {
        try {
          const result = await fetchIgMedia(payload.link);
          (result.length === items.length) && (items = result, payload.media = result, payload.fetchedAt = Date.now());
        }
        catch (caughtError19) {
          logger.warn("[INSTAGRAM] refresh failed, using saved links: ".concat(getError(caughtError19)));
        }
      }
      await sock.sendMessage(chat, { "text": (__fmt(LX.SENDING_MEDIA, ({ "count": plugins.length }))) }).catch(() => { });
      const result2 = await sendIgItems(({ sock, jid: chat }), items, plugins);
      plugins.forEach(item => set.add(item)), payload.sent[sourceData] = [...set], logger.info("[INSTAGRAM] sent ".concat(result2, " item(s) to ").concat(chat));
    }
    catch (caughtError20) {
      logger.error("[INSTAGRAM] poll download: ".concat(getError(caughtError20))), await sock.sendMessage(chat, { "text": (__fmt(LX.INSTAGRAM_FAILED, ({ "v1": getError(caughtError20) }))) }).catch(() => { });
    }
  }), Cosmo({
    pattern: "insta",
    fromMe: mode,
    desc: () => LX.DOWNLOAD_INSTAGRAM_POSTS_REELS_AND,
    type: "downloader"
  }, cmd("INSTAGRAM", async (chatJid3) => {
    const link = X.firstUrl(X.inputOf(chatJid3), RE.instagram);
    if (!link)
      return chatJid3.reply(LX.USAGE_IGDL_INSTAGRAM_URL);
    await chatJid3.reply(LX.DOWNLOADING_INSTAGRAM_MEDIA);
    let media = await fetchIgMedia(link);
    if (!media.length)
      throw new Error(LX.NO_MEDIA_FOUND);
    if ((media.length === 1)) {
      {
        await sendIgItems({
          sock: chatJid3.sock,
          jid: chatJid3.jid,
          msg: chatJid3.msg
        }, media, [0], true);
        return;
      }
    }
    const mappedItems2 = media.map((item, item2) => "".concat(item2 + 1, ". ").concat(igKind(item)));
    mappedItems2.push("All (".concat(media.length, " media)")), await pollCore.sendPoll(chatJid3.jid, {
      title: __fmt(LX.INSTAGRAM_MEDIA_FOUND_SELECT_WHAT, ({ v1: media.length })),
      options: mappedItems2,
      action: "igdl_pick",
      payload: {
        media,
        link,
        fetchedAt: Date.now(),
        sent: {}
      },
      multi: true
    });
  }));
  const IMG_EXT = /\.(?:jpe?g|png|webp|gif)(?:\?|$)/i;
  function findMediaUrl(input, input2 = [], input3 = 0) {
    if (!input || input3 > 8)
      return null;
    if (typeof input === "string")
      return /^https?:\/\//i.test(input) && !IMG_EXT.test(input) ? input : null;
    if (Array.isArray(input)) {
      {
        for (const entry of input) {
          const sourceData = findMediaUrl(entry, input2, ((input3 + 1)));
          if (sourceData)
            return sourceData;
        }
        return null;
      }
    }
    if (typeof input !== "object")
      return null;
    for (const entry2 of input2) {
      const sourceData2 = findMediaUrl(input[entry2], input2, (input3 + 1));
      if (sourceData2)
        return sourceData2;
    }
    for (const entry3 of Object.values(input)) {
      const sourceData3 = findMediaUrl(entry3, input2, (input3 + 1));
      if (sourceData3)
        return sourceData3;
    }
    return null;
  }
  function mdToWa(input) {
    return String((input || "")).replace(/^#{1,6}\s+(.+)$/gm, "*$1*")["replace"](/\*\*(.+?)\*\*/g, "*$1*")["replace"](/__(.+?)__/g, "_$1_")["replace"](/^\s*[-*]\s+/gm, "• ").trim();
  }
  Cosmo({
    pattern: "xnxxdl",
    fromMe: mode,
    desc: () => LX.DOWNLOAD_VIDEO_FROM_A_LINK,
    type: "downloader"
  }, cmd("XNXXDL", async (input) => {
    const url = X.firstUrl(X.inputOf(input), /xnxx\.[a-z]+\//i);
    if (!url)
      return input.reply(LX.USAGE_XNXXDL_VIDEO_URL);
    await input.reply(LX.DOWNLOADING_VIDEO);
    const graphqlResponse = await api("xnxx", { url }, 120000), 
      title3 = graphqlResponse.result ?? graphqlResponse.data ?? graphqlResponse, 
      sourceData = findMediaUrl(title3, [
      "high",
      "hd",
      "download_url",
      "downloadUrl",
      "mp4",
      "video",
      "low",
      "url",
      "link"
    ]);
    if (!sourceData)
      throw new Error(LX.VIDEO_URL_NOT_FOUND);
    const sourceData2 = clip(title3.title || graphqlResponse.title, 100) || "Video", 
      caption2 = "*VIDEO*\n\n*Title:* ".concat(sourceData2);
    if (/\.m3u8(\?|$)/i.test(sourceData)) {
      const result = await hlsToBuffer(sourceData);
      return sendVideoBuffer(input, result, ({
        caption: caption2,
        mimetype: "video/mp4",
        fileName: "".concat(cleanName(sourceData2, "video"), ".mp4")
      }));
    }
    return X.sendMedia(input, "video", sourceData, {
      caption: caption2,
      mimetype: "video/mp4",
      fileName: "".concat(cleanName(sourceData2, "video"), ".mp4")
    });
  })), Cosmo({
    pattern: "tiktok",
    fromMe: mode,
    desc: () => LX.DOWNLOAD_TIKTOK_VIDEO_ADD_MP3,
    type: "downloader"
  }, cmd("TIKTOK", async (input) => {
    const trimmedText = X.inputOf(input).trim(), 
      url = X.firstUrl(trimmedText, /tiktok\.com\//i);
    if (!url)
      return input.reply(LX.USAGE_TIKTOK_TIKTOK_URL_MP3);
    const isValid2 = /\bmp3\b/i.test(trimmedText.replace(url, ""));
    await input.reply(__fmt(LX.DOWNLOADING_TIKTOK, ({ v1: isValid2 ? "audio" : "video" })));
    const result = await (api("tikdl", ({ url }), 90000));
    if (isValid2) {
      if (!result.mp3DownloadLink)
        throw new Error(LX.MP3_LINK_NOT_FOUND);
      return X.sendMedia(input, "audio", result.mp3DownloadLink, {
        mimetype: "audio/mpeg",
        fileName: "".concat(cleanName(result.author, "tiktok"), ".mp3")
      });
    }
    if (!result.downloadLink)
      throw new Error(LX.VIDEO_LINK_NOT_FOUND);
    return X.sendMedia(input, "video", result.downloadLink, {
      caption: ((("*TIKTOK*\n\n" + "*Author:* ".concat(clip(result.author, 60) || LX.NA, "\n")) + "*Caption:* ".concat(clip(result.description, 150) || LX.NA, "\n")) + ((__fmt(LX.TIKTOK_STATS, ({ likes: num(result.likes), comments: num(result.comments) }))))),
      mimetype: "video/mp4",
      fileName: "tiktok.mp4"
    });
  })), Cosmo({
    pattern: "twdl",
    fromMe: mode,
    desc: () => LX.DOWNLOAD_TWITTER_X_VIDEOS_AND,
    type: "downloader"
  }, cmd("TWITTER", async (input) => {
    const url = X.firstUrl(X.inputOf(input), /(?:twitter|x)\.com\//i);
    if (!url)
      return input.reply(LX.USAGE_TWDL_TWEET_URL);
    await input.reply(LX.DOWNLOADING_TWEET_MEDIA);
    const result = await (api("twitter", ({ url }), 90000)), 
      items = Array.isArray(result.media) ? result.media.filter(item => item.url) : [], 
      v14 = ((((("*TWITTER / X*\n\n" + "*Author:* ".concat(result.author || LX.NA, " (@").concat(result.screenName || LX.NA, ")\n"))) + "*Tweet:* ".concat(clip(result.text, 250) || LX.NA, "\n"))) + ((__fmt(LX.TWEET_STATS, ({ likes: num(result.likes), retweets: num(result.retweets) })))));
    if (!items.length)
      return input.reply(__fmt(LX.NO_MEDIA_IN_THIS_TWEET, ({ v1: v14 })));
    let index = 0;
    for (const [sourceData, sourceData2] of items.slice(0, 10).entries()) {
      const isValid3 = /video|gif/i.test(sourceData2.type || "");
      try {
        await X.sendMedia(input, isValid3 ? "video" : "image", sourceData2.url, { caption: (sourceData === 0) ? v14 : "", ...isValid3 ? { mimetype: "video/mp4" } : {} }), index++, await SLEEP(600);
      }
      catch (caughtError21) {
        logger.warn("[TWITTER] item ".concat(sourceData + 1, ": ").concat(getError(caughtError21)));
      }
    }
    if (!index)
      throw new Error(LX.COULD_NOT_SEND_ANY_MEDIA);
  })), Cosmo({
    pattern: "ytsearch",
    fromMe: mode,
    desc: () => LX.SEARCH_YOUTUBE_TITLES_LINKS,
    type: "search"
  }, cmd("YTSEARCH", async (input) => {
    const query4 = X.inputOf(input).trim();
    if (!query4)
      return input.reply(LX.USAGE_YTSEARCH_QUERY);
    await input.reply(LX.SEARCHING_YOUTUBE);
    const result = await api("ytsearch", ({ query: query4 })), 
      items = result.results || [].slice(0, 8);
    if (!items.length)
      throw new Error(LX.NO_RESULTS_FOUND);
    const mappedItems3 = items.map((item, item2) => "*".concat(item2 + 1, ".* ").concat(clip(item.title, 90), "\n") + "    ".concat(item.author || LX.NA, " • ").concat(item.duration || LX.NA, " • ")["concat"](num(item.views), " views • ").concat(item.ago || "", "\n") + "    ".concat(item.url));
    return (sendCard(input, items[0].thumbnail, "*YOUTUBE — ".concat(query4, "*\n\n").concat(mappedItems3.join("\n\n"))));
  })), Cosmo({
    pattern: "grepo",
    fromMe: mode,
    desc: () => LX.SEARCH_GITHUB_REPOSITORIES,
    type: "search"
  }, cmd("GITHUB REPO", async (input) => {
    const query5 = X.inputOf(input).trim();
    if (!query5)
      return input.reply(LX.USAGE_GITHUBREPO_NAME);
    const result = await api("githubrepo", ({ query: query5 })), 
      items = result.repositories || [].slice(0, 8);
    if (!items.length)
      throw new Error(LX.NO_REPOSITORIES_FOUND);
    const mappedItems4 = items.map((item, item2) => "*".concat(item2 + 1, ".* ").concat(item.fullName, "\n") + "    ".concat(clip(item.description, 100) || "No description", "\n") + "    ⭐ ".concat(num(item.stars), " • 🍴 ").concat(num(item.forks), " • ").concat(item.language || LX.NA, "\n") + "    ".concat(item.url));
    return (sendCard(input, items[0].avatar, (__fmt(LX.GITHUB_REPOS, ({
      v1: query5,
      v2: result.totalCount ?? items.length,
      v3: mappedItems4.join("\n\n")
    })))));
  })), Cosmo({
    pattern: "iginfo",
    fromMe: mode,
    desc: () => LX.INSTAGRAM_PROFILE_INFO,
    type: "search"
  }, cmd("IGSTALK", async (input) => {
    const user = X.inputOf(input).trim()["replace"](/^@/, "").split(/\s+/)[0];
    if (!user)
      return input.reply(LX.USAGE_IGSTALK_USERNAME);
    const graphqlResponse = await api("instastalk", { user }), 
      sourceData = graphqlResponse.data || graphqlResponse;
    if (!sourceData.username)
      throw new Error(LX.USER_NOT_FOUND);
    return (sendCard(input, sourceData.photo, ((((((((((((((LX.INSTAGRAM_PROFILE + "*Username:* @".concat(sourceData.username, "\n"))) + "*Name:* ".concat(sourceData.name || LX.NA, "\n"))) + "*Bio:* ".concat(clip(sourceData.about, 200) || LX.NA, "\n"))) + ("*Followers:* ".concat(num(sourceData.follower), "\n")))) + ("*Following:* ".concat(num(sourceData.following), "\n")))) + ("*Posts:* ".concat(num(sourceData.post), "\n")))) + "*Private:* ".concat(sourceData.private ? "Yes" : "No", "\n\n")) + "".concat(sourceData.profile || __fmt(LX.HTTPS_WWW_INSTAGRAM_COM, ({ v1: sourceData.username }))))));
  }));
  function aiCommand({ pattern, endpoint: endpoint2, tag: tag2, label: label2 }) {
    (Cosmo(({
      pattern,
      fromMe: mode,
      desc: () => __fmt(LX.ASK_AI_DESC, { label: label2 }),
      type: "ai"
    }), ((cmd(tag2, (async (input) => {
      {
        const prompt = X.inputOf(input).trim();
        if (!prompt)
          return input.reply(__fmt(LX.USAGE_YOUR_QUESTION, { v1: pattern }));
        const graphqlResponse = await api(endpoint2, { prompt }, 120000), 
          sourceData = graphqlResponse.result ?? graphqlResponse.response ?? graphqlResponse.answer ?? graphqlResponse.data;
        if (!sourceData || typeof sourceData !== "string")
          throw new Error(LX.EMPTY_AI_RESPONSE);
        await (sendLong(input, (mdToWa(sourceData))));
      }
    }))))));
  }
  aiCommand({
    pattern: "gpt",
    endpoint: "chatgpt",
    tag: "CHATGPT",
    label: "ChatGPT"
  }), aiCommand({
    pattern: "gemini",
    endpoint: "gemini",
    tag: "GEMINI",
    label: "Gemini"
  });
}
{
  const axios = require("axios"), 
    { Cosmo, mode, logger, registerReplyMenu, toBoldSans } = require("../lib"), 
    X = require("../lib/functions/xenos"), 
    XENOS_SEARCH_API = "https://xenosirapis.zone.id/api/ytsearch", 
    SEARCH_API = "https://xenoytserch.vercel.app/api/ytsearch?q=", 
    MP3_API = "https://xenoytdl-2.vercel.app/api/youtube?format=mp3&url=", 
    SONG_API = "https://xenoytdl-2.vercel.app/api/youtube?url=", 
    MP4_API = "https://xenosirapis.zone.id/api/ytmp4dl", 
    OEMBED_API = "https://www.youtube.com/oembed", 
    MENU_TTL = 120000, 
    DEFAULT_VIDEO_QUALITY = "720", 
    QUALITY_OPTIONS = [
    { value: "144", note: "Low" },
    { value: "240", note: "Basic" },
    { value: "360", note: "Standard" },
    { value: "480", note: "Good" },
    { value: "720", note: "HD" },
    { value: "1080", note: "Full HD" }
  ], 
    YOUTUBE = /youtu\.be\/|youtube\.com\//i, 
    YOUTUBE_STRICT = /^https?:\/\/(?:www\.|m\.)?(?:youtube\.com|youtu\.be)\//i, 
    MSG = {
    audioUsage: LX.USAGE_YTA_SONG_NAME_YOUTUBE,
    videoUsage: LX.USAGE_YTV_YOUTUBE_URL,
    invalid: LX.INVALID_YOUTUBE_URL,
    searching: LX.SEARCHING_YOUTUBE,
    downloadingAudio: LX.DOWNLOADING_MP3,
    downloadingVideo: LX.DOWNLOADING_VIDEO_2
  };
  function getError(message) {
    return String((message?.message || LX.UNKNOWN_ERROR)).slice(0, 300);
  }
  function parseBody(input) {
    if (((typeof input) === "string"))
      try {
        return JSON.parse(input);
      }
      catch {
        throw new Error(LX.INVALID_API_JSON_RESPONSE);
      }
    return input;
  }
  function cleanName(fileName, fallback = "youtube") {
    const sourceData = String(((fileName || "")))["replace"](/[\\/:*?"<>|]/g, "")["trim"]().slice(0, 80);
    return sourceData || fallback;
  }
  function clip(text, maxLength) {
    const trimmedText = String((text || "")).replace(/\s+/g, " ").trim();
    return (trimmedText.length > maxLength) ? trimmedText.slice(0, maxLength - 1) + "…" : trimmedText;
  }
  function num(input) {
    const functiontoLocaleStringnativecode2 = Number(input);
    return Number.isFinite(functiontoLocaleStringnativecode2) && (functiontoLocaleStringnativecode2 > 0) ? functiontoLocaleStringnativecode2.toLocaleString("en-US") : "";
  }
  function isYouTubeUrl(input) {
    return ((typeof input) === "string") && /(?:youtube\.com|youtu\.be)/i.test(input);
  }
  function videoIdOf(input) {
    const matches = String(((input || ""))).match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([A-Za-z0-9_-]{11})/);
    return matches ? matches[1] : "";
  }
  function thumbOf(input) {
    const v15 = videoIdOf(input);
    return v15 ? __fmt(LX.HTTPS_I_YTIMG_COM_VI, ({ v1: v15 })) : "";
  }
  function findVideo(pluginCommand2, input = 0) {
    if (!pluginCommand2 || (input > 7))
      return null;
    if (Array.isArray(pluginCommand2)) {
      {
        for (const entry of pluginCommand2) {
          {
            const sourceData = findVideo(entry, ((input + 1)));
            if (sourceData)
              return sourceData;
          }
        }
        return null;
      }
    }
    if (((typeof pluginCommand2) !== "object"))
      return null;
    const title4 = pluginCommand2.title || pluginCommand2.name || pluginCommand2.videoTitle || pluginCommand2.track || LX.YOUTUBE_VIDEO_FALLBACK, 
      url = pluginCommand2.url || pluginCommand2.link || pluginCommand2.videoUrl || pluginCommand2.video_url || pluginCommand2.youtubeUrl || pluginCommand2.youtube_url;
    if (isYouTubeUrl(url))
      return { url, title: title4 };
    const sourceData2 = pluginCommand2.videoId || pluginCommand2.video_id || pluginCommand2.id;
    if (typeof sourceData2 === "string" && /^[a-zA-Z0-9_-]{11}$/.test(sourceData2))
      return { url: "https://www.youtube.com/watch?v=".concat(sourceData2), title: title4 };
    for (const entry2 of Object.values(pluginCommand2)) {
      {
        const sourceData3 = findVideo(entry2, ((input + 1)));
        if (sourceData3)
          return sourceData3;
      }
    }
    return null;
  }
  function findDownloadUrl(input, input2 = 0) {
    if (!input || input2 > 8)
      return null;
    if (((typeof input) === "string"))
      return /^https?:\/\//i.test(input) ? input : null;
    if (Array.isArray(input)) {
      for (const entry of input) {
        {
          const sourceData = findDownloadUrl(entry, ((input2 + 1)));
          if (sourceData)
            return sourceData;
        }
      }
      return null;
    }
    if (typeof input !== "object")
      return null;
    const plugins = [
      "download_url",
      "downloadUrl",
      "audio_url",
      "audioUrl",
      "video_url",
      "videoUrl",
      "mp3",
      "video",
      "url",
      "link"
    ];
    for (const entry2 of plugins) {
      const selectedValue = input[entry2];
      if (typeof selectedValue === "string" && /^https?:\/\//i.test(selectedValue))
        return selectedValue;
      if (selectedValue && ((typeof selectedValue) === "object")) {
        const sourceData2 = findDownloadUrl(selectedValue, ((input2 + 1)));
        if (sourceData2)
          return sourceData2;
      }
    }
    for (const entry3 of Object.values(input)) {
      const sourceData3 = findDownloadUrl(entry3, input2 + 1);
      if (sourceData3)
        return sourceData3;
    }
    return null;
  }
  function assertApiOk(message) {
    if (!message || ((typeof message) !== "object")) {
      throw new Error(LX.EMPTY_API_RESPONSE);
    }
    if ((message.success === (false)) || (message.status === (false)) || (message.status === "error")) {
      throw new Error(message.message || message.error || LX.API_RETURNED_AN_ERROR);
    }
  }
  async function searchFirst(input) {
    try {
      const graphqlResponse = await axios.get(XENOS_SEARCH_API, {
        params: { query: input },
        timeout: 30000,
        validateStatus: () => true
      });
      if ((graphqlResponse.status === 200)) {
        const sourceData = parseBody(graphqlResponse.data), 
          sourceData2 = Array.isArray(sourceData?.results) ? sourceData.results[0] : null;
        if (sourceData2 && isYouTubeUrl(sourceData2.url))
          return {
            url: sourceData2.url,
            title: sourceData2.title || LX.YOUTUBE_VIDEO,
            author: sourceData2.author || "",
            duration: sourceData2.duration || "",
            views: sourceData2.views,
            ago: sourceData2.ago || "",
            thumbnail: sourceData2.thumbnail || thumbOf(sourceData2.url)
          };
      }
    }
    catch (caughtError22) {
      logger.warn("[YT] primary search failed: ".concat(getError(caughtError22)));
    }
    const graphqlResponse2 = await axios.get(SEARCH_API + encodeURIComponent(input), { timeout: 45000, validateStatus: () => true });
    if ((graphqlResponse2.status !== 200)) {
      throw new Error(__fmt(LX.SEARCH_API_HTTP, { v1: graphqlResponse2.status }));
    }
    const graphqlResponse3 = parseBody(graphqlResponse2.data);
    assertApiOk(graphqlResponse3);
    const sourceData3 = findVideo((graphqlResponse3.results || graphqlResponse3.result || graphqlResponse3.data || graphqlResponse3));
    if (!sourceData3)
      throw new Error(LX.NO_YOUTUBE_VIDEO_FOUND);
    return {
      url: sourceData3.url,
      title: sourceData3.title,
      author: "",
      duration: "",
      views: undefined,
      ago: "",
      thumbnail: thumbOf(sourceData3.url)
    };
  }
  async function infoFromUrl(input) {
    const options = {
      url: input,
      title: LX.YOUTUBE_VIDEO,
      author: "",
      duration: "",
      views: undefined,
      ago: "",
      thumbnail: thumbOf(input)
    };
    try {
      const graphqlResponse = await axios.get(OEMBED_API, {
        params: { url: input, format: "json" },
        timeout: 15000,
        validateStatus: () => true
      });
      if ((graphqlResponse.status === 200) && graphqlResponse.data) {
        const title5 = parseBody(graphqlResponse.data);
        options.title = title5.title || options.title, options.author = title5.author_name || "", options.thumbnail = options.thumbnail || title5.thumbnail_url || "";
      }
    }
    catch (caughtError23) {
      logger.warn("[YT] oEmbed failed: ".concat(getError(caughtError23)));
    }
    return options;
  }
  const TOP = "┏━━━━━━━━━━━━━━━━━━━━┓", 
    BOTTOM = "┗━━━━━━━━━━━━━━━━━━━━┛", 
    B = input => toBoldSans(input);
  function buildCard(input, input2, items) {
    const filteredItems = [
      ["Title", (clip(input.title, 100))],
      ["Channel", (clip(input.author, 60))],
      ["Duration", input.duration],
      ["Views", (num(input.views))],
      ["Uploaded", input.ago],
      ["Link", input.url]
    ].filter(([, sourceData]) => sourceData), 
      plugins = [
      TOP,
      "┃  ".concat(B("COSMO"), "  ⟡  ").concat(B("YOUTUBE")),
      BOTTOM,
      "",
      ...filteredItems.map(([sourceData, sourceData2]) => " ▸ ".concat(B(sourceData), "  ").concat(sourceData2)),
      "",
      "─── ".concat(B(input2), " ───"),
      "",
      ...items.map((item, item2) => " [ ".concat(B(String(item2 + 1)), " ]  ").concat(B(item.label)).concat(item.note ? "  ─  ".concat(item.note) : "")),
      "",
      " » ".concat(B("Reply with a number")),
      " » ".concat(B("Valid for 2 min"))
    ];
    return plugins.join("\n");
  }
  async function sendMenuCard(input, input2, input3, items) {
    const caption3 = buildCard(input2, input3, items);
    let key = null;
    if (input2.thumbnail)
      try {
        key = await X.sendMedia(input, "image", input2.thumbnail, { caption: caption3 });
      }
      catch (caughtError24) {
        logger.warn("[YT] thumbnail failed: ".concat(getError(caughtError24)));
      }
    if (!key)
      key = await input.reply(caption3);
    const options = {};
    items.forEach((commandEntry, chatJid11) => {
      options[String(((chatJid11 + 1)))] = commandEntry.run;
    });
    const sourceData = (registerReplyMenu(({
      id: key?.key?.id,
      chat: input.jid,
      sender: input.sender,
      ttl: MENU_TTL,
      options
    })));
    if (!sourceData)
      throw new Error(LX.COULD_NOT_CREATE_THE_REPLY);
  }
  async function downloadAudio(input) {
    let graphqlResponse = await axios.get((MP3_API + encodeURIComponent(input)), { timeout: 120000, validateStatus: () => true });
    if ((graphqlResponse.status !== 200)) {
      logger.warn("[YTA] MP3 API HTTP ".concat(graphqlResponse.status, ", trying fallback")), graphqlResponse = await axios.get(SONG_API + encodeURIComponent(input), { timeout: 120000, validateStatus: () => true });
    }
    if ((graphqlResponse.status !== 200)) {
      throw new Error(__fmt(LX.DOWNLOADER_HTTP, ({ v1: graphqlResponse.status })));
    }
    const graphqlResponse2 = parseBody(graphqlResponse.data);
    assertApiOk(graphqlResponse2);
    const sourceData = graphqlResponse2.result ?? graphqlResponse2.data ?? graphqlResponse2, 
      sourceData2 = X.pickMedia(sourceData, "audio", "mp3") || X.pickMedia(graphqlResponse2, "audio", "mp3") || findDownloadUrl(sourceData) || findDownloadUrl(graphqlResponse2);
    if (!sourceData2)
      throw new Error(LX.MP3_URL_NOT_FOUND_IN);
    return sourceData2;
  }
  async function getVideo(input, input2) {
    const graphqlResponse = await axios.get(MP4_API, {
      params: { url: input, quality: input2 },
      timeout: 120000,
      maxRedirects: 10,
      validateStatus: () => true
    });
    if ((graphqlResponse.status !== 200)) {
      throw new Error(__fmt(LX.API_HTTP_ERROR, { status: graphqlResponse.status }));
    }
    const graphqlResponse2 = parseBody(graphqlResponse.data);
    assertApiOk(graphqlResponse2);
    const sourceData = graphqlResponse2.result ?? graphqlResponse2.data ?? graphqlResponse2, 
      url = findDownloadUrl(sourceData);
    if (!url) {
      throw new Error(LX.VIDEO_URL_NOT_FOUND_IN);
    }
    return { url, title: sourceData.title || sourceData.name || graphqlResponse2.title || "" };
  }
  async function sendAudio(input, input2) {
    await input.reply(MSG.downloadingAudio);
    const result = await downloadAudio(input2.url);
    return X.sendMedia(input, "audio", result, {
      mimetype: "audio/mpeg",
      fileName: "".concat(cleanName(input2.title, "YouTube Audio"), ".mp3")
    });
  }
  async function sendVideo(input, title6, input2) {
    await input.reply("".concat(MSG.downloadingVideo, " (").concat(input2, "p)"));
    const result = await getVideo(title6.url, input2), 
      sourceData = title6.title && (title6.title !== LX.YOUTUBE_VIDEO_FALLBACK) ? title6.title : result.title || LX.YOUTUBE_VIDEO_FALLBACK;
    return X.sendMedia(input, "video", result.url, {
      caption: (__fmt(LX.YOUTUBE_VIDEO_TITLE_QUALITY_P, ({ v1: clip(sourceData, 100), v2: input2 }))),
      mimetype: "video/mp4",
      fileName: "".concat(cleanName(sourceData, "youtube-video"), ".mp4")
    });
  }
  Cosmo({
    pattern: "yta",
    fromMe: mode,
    desc: () => LX.SEARCH_A_SONG_YOUTUBE_LINK,
    type: "downloader"
  }, X.guard(async (input) => {
    const trimmedText = X.inputOf(input).trim();
    if (!trimmedText)
      return input.reply(MSG.audioUsage);
    const sourceData = X.firstUrl(trimmedText, YOUTUBE);
    let sourceData2;
    if (sourceData) {
      sourceData2 = await infoFromUrl(sourceData);
    }
    else
      await input.reply(MSG.searching), sourceData2 = await searchFirst(trimmedText);
    return sendMenuCard(input, sourceData2, LX.SELECT_FORMAT, ([{
      label: "Audio",
      note: "MP3",
      run: input2 => sendAudio(input2, sourceData2)
    }, {
      label: "Video",
      note: "".concat(DEFAULT_VIDEO_QUALITY, "p"),
      run: input2 => sendVideo(input2, sourceData2, DEFAULT_VIDEO_QUALITY)
    }]));
  })), Cosmo({
    pattern: "ytv",
    fromMe: mode,
    desc: () => LX.YOUTUBE_VIDEO_SEND_A_LINK,
    type: "downloader"
  }, X.guard(async (input) => {
    const trimmedText = X.inputOf(input).trim();
    if (!trimmedText)
      return input.reply(MSG.videoUsage);
    const sourceData = X.firstUrl(trimmedText, YOUTUBE);
    if (!sourceData || !YOUTUBE_STRICT.test(sourceData))
      return input.reply(MSG.invalid);
    const result = await infoFromUrl(sourceData);
    return sendMenuCard(input, result, LX.SELECT_QUALITY, QUALITY_OPTIONS.map(item => ({
      label: "".concat(item.value, "p"),
      note: item.note,
      run: input2 => sendVideo(input2, result, item.value)
    })));
  }));
}
