const __L = () => require("../lang/lang"), 
  LX = new Proxy({}, { get: (value, propertyKey) => typeof propertyKey === "string" ? __L().getString("x_media")[propertyKey] : undefined }), 
  fs = require("fs"), 
  os = require("os"), 
  path = require("path"), 
  { spawn } = require("child_process"), 
  sharp = require("sharp"), 
  webp = require("node-webpmux"), 
  ffmpegPath = require("../session/system").ffmpeg, 
  { downloadMediaMessage } = require("@whiskeysockets/baileys"), 
  silent = require("pino")({ level: "silent" }), 
  MAX_BYTES = (Number(process.env.MEDIA_MAX_MB) || 50) * 1024 * 1024;
function unwrap(right) {
  if (!right)
    return null;
  return right.ephemeralMessage?.message || right.viewOnceMessage?.message || right.viewOnceMessageV2?.message || right.documentWithCaptionMessage?.message || right;
}
function pickMedia(mediaMessage) {
  mediaMessage = unwrap(mediaMessage);
  if (!mediaMessage)
    return null;
  for (const entry of ["imageMessage", "videoMessage", "stickerMessage"]) {
    if (mediaMessage[entry])
      return {
        kind: entry.replace("Message", ""),
        content: mediaMessage,
        node: mediaMessage[entry]
      };
  }
  if (mediaMessage.audioMessage)
    return {
      kind: "audio",
      content: mediaMessage,
      node: mediaMessage.audioMessage
    };
  const mediaMessage2 = mediaMessage.documentMessage, 
    text = String((mediaMessage2?.mimetype || ""));
  if (mediaMessage2 && /^(image|video|audio)\//.test(text))
    return {
      kind: text.split("/")[0],
      content: mediaMessage,
      node: mediaMessage2
    };
  return null;
}
function findTarget(key) {
  const mediaMessage3 = unwrap(key.message), 
    participant = mediaMessage3?.extendedTextMessage?.contextInfo || mediaMessage3?.imageMessage?.contextInfo || mediaMessage3?.videoMessage?.contextInfo || mediaMessage3?.documentMessage?.contextInfo;
  if (participant?.quotedMessage) {
    const sourceData = pickMedia(participant.quotedMessage);
    if (sourceData)
      return {
        ...sourceData,
        key: {
          remoteJid: key.key.remoteJid,
          id: participant.stanzaId,
          participant: participant.participant,
          fromMe: false
        }
      };
  }
  const sourceData2 = pickMedia(mediaMessage3);
  return sourceData2 ? { ...sourceData2, key: key.key } : null;
}
async function download(url, message) {
  if ((((Number(message.node.fileLength)) || 0) > MAX_BYTES))
    throw new Error(LX.MEDIA_IS_TOO_LARGE);
  const result = await downloadMediaMessage(({ key: message.key, message: message.content }), "buffer", ({}), ({ logger: silent, reuploadRequest: url.updateMediaMessage }));
  if (!result || !result.length)
    throw new Error(LX.DOWNLOADED_MEDIA_WAS_EMPTY);
  if ((result.length > MAX_BYTES))
    throw new Error(LX.MEDIA_IS_TOO_LARGE);
  return result;
}
async function withTmp(input) {
  const result = await fs.promises.mkdtemp(path.join(os.tmpdir(), "cosmo-"));
  try {
    return await input(result);
  }
  finally {
    await fs.promises.rm(result, { "recursive": true, "force": true }).catch(() => { });
  }
}
function ffmpeg(input) {
  return new Promise((input2, input3) => {
    {
      if (!ffmpegPath)
        return input3(new Error("ffmpeg binary not found (install ffmpeg-static or system ffmpeg)."));
      const sourceData = spawn(ffmpegPath, (["-y", "-hide_banner", "-loglevel", "error", ...input]));
      let text = "";
      sourceData.stderr.on("data", input4 => {
        text += input4;
      }), sourceData.on("error", input3), sourceData.on("close", input4 => input4 === 0 ? input2() : input3(new Error("ffmpeg failed: " + text.trim().split("\n")["slice"](-2).join(" "))));
    }
  });
}
const isAnimatedWebp = text => text.slice(0, 256).includes("ANIM"), 
  CLEAR = {
  r: 0,
  g: 0,
  b: 0,
  alpha: 0
};
function imageToWebp(input, input2 = "contain") {
  return sharp(input)["resize"](512, 512, { "fit": input2, "background": CLEAR })["webp"]({ "quality": 80 }).toBuffer();
}
function videoToWebp(input) {
  return withTmp(async (input2) => {
    {
      const filePath = path.join(input2, "in"), 
        filePath2 = path.join(input2, "out.webp");
      await fs.promises.writeFile(filePath, input);
      let items;
      for (const entry of [50, 30, 15]) {
        await (ffmpeg(([
          "-i",
          filePath,
          "-t",
          "8",
          "-an",
          "-vf",
          "fps=15,scale=512:512:force_original_aspect_ratio=decrease,format=rgba,pad=512:512:(ow-iw)/2:(oh-ih)/2:color=0x00000000",
          "-c:v",
          "libwebp",
          "-loop",
          "0",
          "-q:v",
          String(entry),
          filePath2
        ]))), items = await fs.promises.readFile(filePath2);
        if ((items.length <= ((1000 * 1024))))
          return items;
      }
      throw new Error(LX.VIDEO_IS_TOO_COMPLEX_TO);
    }
  });
}
async function addExif(input, input2, input3) {
  const items = Buffer.from(JSON.stringify({
    "sticker-pack-id": ("cosmo-bot-" + Date.now()),
    "sticker-pack-name": input2,
    "sticker-pack-publisher": input3,
    emojis: ["🐱"]
  }), "utf8"), 
    sourceData = Buffer.from([
    73,
    73,
    42,
    0,
    8,
    0,
    0,
    0,
    1,
    0,
    65,
    87,
    7,
    0,
    0,
    0,
    0,
    0,
    22,
    0,
    0,
    0
  ]), 
    sourceData2 = Buffer.concat([sourceData, items]);
  sourceData2.writeUIntLE(items.length, 14, 4);
  const sourceData3 = new webp.Image();
  return await sourceData3.load(input), sourceData3.exif = sourceData2, sourceData3.save(null);
}
async function makeSticker(input, input2, { pack, author, fit } = {}) {
  let sourceData;
  if ((input2 === "sticker"))
    sourceData = input;
  else {
    if ((input2 === "video"))
      sourceData = await videoToWebp(input);
    else
      sourceData = await imageToWebp(input, fit);
  }
  return addExif(sourceData, pack, author);
}
async function stickerToPng(input) {
  return sharp(input)["png"]().toBuffer();
}
async function stickerToMp4(input) {
  return (withTmp((async (input2) => {
    const result = await sharp(input, ({ "animated": true })).metadata(), 
      sourceData = Math.min(result.pages || 1, 150), 
      sourceData2 = Array.isArray(result.delay) && result.delay.length ? (result.delay.reduce((input3, input4) => input3 + input4, 0) / result.delay.length) : 100, 
      sourceData3 = Math.min(30, Math.max(1, Math.round((1000 / ((sourceData2 || 100))))));
    for (let page = 0; (page < sourceData); page++) {
      await sharp(input, ({ "page": page }))["flatten"]({ "background": "#000000" })["png"]().toFile(path.join(input2, "f".concat(String(page).padStart(4, "0"), ".png")));
    }
    const filePath3 = path.join(input2, "out.mp4"), 
      sourceData4 = sourceData === 1 ? ["-loop", "1", "-t", "3"] : [];
    return await ffmpeg(([
      ...sourceData4,
      "-framerate",
      String(sourceData3),
      "-i",
      path.join(input2, "f%04d.png"),
      "-vf",
      "scale=trunc(iw/2)*2:trunc(ih/2)*2",
      "-pix_fmt",
      "yuv420p",
      "-movflags",
      "+faststart",
      filePath3
    ])), fs.promises.readFile(filePath3);
  })));
}
const esc = text => text.replace(/[<>&"']/g, input => ({
  "<": "&lt;",
  ">": "&gt;",
  "&": "&amp;",
  "\"": "&quot;",
  "'": "&apos;"
}[input]));
function wrap(text, input = 12) {
  const items = [];
  let text2 = "";
  for (const entry of text.split(/\s+/)) {
    {
      if (text2 && ((text2 + " ") + entry).length > input) {
        items.push(text2), text2 = entry;
      }
      else
        text2 = text2 ? (((text2 + " ")) + entry) : entry;
    }
  }
  if (text2)
    items.push(text2);
  return items.flatMap(input2 => input2.match(new RegExp(".{1,".concat(input, "}"), "gu")) || []);
}
function textSvg(input, input2 = "#ffffff") {
  const items = wrap(input), 
    sourceData = Math.max(...items.map(item => [...item].length)), 
    sourceData2 = Math.floor(Math.min(130, (480 / (items.length * 1.15)), (480 / ((sourceData * 0.62))))), 
    sourceData3 = (256 - ((((((items.length - 1)) * sourceData2) * 1.1) / 2))), 
    filePath4 = items.map((item, index) => "<text x=\"256\" y=\"".concat(sourceData3 + index * sourceData2 * 1.1, "\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-family=\"DejaVu Sans, Arial, sans-serif\" font-weight=\"bold\" font-size=\"").concat(sourceData2, "\" fill=\"")["concat"](input2, "\" stroke=\"#000\" stroke-width=\"")["concat"](Math.max(2, sourceData2 / 14), "\" paint-order=\"stroke\">")["concat"](esc(item), "</text>")).join("");
  return "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"512\" height=\"512\">".concat(filePath4, "</svg>");
}
const textToWebp = (input, input2) => sharp(Buffer.from(textSvg(input, input2))).webp({ "quality": 90 }).toBuffer();
async function animatedTextWebp(input) {
  const items = [
    "#ff3b30",
    "#ff9500",
    "#ffe600",
    "#34c759",
    "#00c7ff",
    "#af52de"
  ];
  return (withTmp((async (input2) => {
    {
      for (let index = 0; (index < items.length); index++) {
        await (sharp((Buffer.from(textSvg(input, items[index])))))["png"]().toFile(path.join(input2, "f".concat(index, ".png")));
      }
      const filePath5 = path.join(input2, "out.webp");
      return await ffmpeg(([
        "-framerate",
        "4",
        "-i",
        path.join(input2, "f%d.png"),
        "-vf",
        "format=rgba",
        "-c:v",
        "libwebp",
        "-loop",
        "0",
        "-q:v",
        "60",
        filePath5
      ])), fs.promises.readFile(filePath5);
    }
  })));
}
function videoToMp4(input) {
  return withTmp((async (input2) => {
    {
      const filePath6 = path.join(input2, "in"), 
        filePath7 = path.join(input2, "out.mp4");
      return await fs.promises.writeFile(filePath6, input), await ffmpeg([
        "-i",
        filePath6,
        "-t",
        "120",
        "-vf",
        "scale=trunc(iw/2)*2:trunc(ih/2)*2",
        "-c:v",
        "libx264",
        "-pix_fmt",
        "yuv420p",
        "-preset",
        "veryfast",
        "-c:a",
        "aac",
        "-movflags",
        "+faststart",
        filePath7
      ]), fs.promises.readFile(filePath7);
    }
  }));
}
async function circleWebp(input) {
  const input2 = Buffer.from("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"512\" height=\"512\"><circle cx=\"256\" cy=\"256\" r=\"256\" fill=\"#fff\"/></svg>");
  return sharp(input)["resize"](512, 512, { "fit": "cover" })["ensureAlpha"]()["composite"]([{ "input": input2, "blend": "dest-in" }])["webp"]({ "quality": 85 }).toBuffer();
}
module.exports = {
  videoToMp4,
  circleWebp,
  findTarget,
  download,
  makeSticker,
  addExif,
  stickerToPng,
  stickerToMp4,
  textToWebp,
  animatedTextWebp,
  isAnimatedWebp
};
