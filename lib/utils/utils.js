"use strict";
const logger = ((() => {
  const items = [
    "SESSION_ID",
    "GITHUB_TOKEN",
    "GH_PAT",
    "RENDER_API_KEY",
    "RAILWAY_API_TOKEN",
    "KOYEB_API_TOKEN",
    "HEROKU_API_KEY"
  ];
  function redact(message) {
    {
      let messageText = ((typeof message) === "string") ? message : message && message.message ? message.message : String(message);
      for (const item of items) {
        const environmentVariableValue = process.env[item];
        if (environmentVariableValue && environmentVariableValue.length >= 6)
          messageText = messageText.split(environmentVariableValue).join("[redacted]");
      }
      return messageText.replace(/((?:api[_-]?key|apikey|token|secret|password|passwd|session)=)[^&\s"']+/gi, "$1[redacted]").replace(/(Bearer\s+)[A-Za-z0-9._~+/=-]+/gi, "$1[redacted]");
    }
  }
  const text = "[Cosmo-Bot]";
  return {
    redact,
    info: (...items2) => console.log(text, ...items2.map(item => typeof item === "string" ? redact(item) : item)),
    warn: (...items2) => console.warn(text, ...items2.map(item => typeof item === "string" ? redact(item) : item)),
    error: (...items2) => console.error(text, ...items2.map(item => typeof item === "string" || item instanceof Error ? redact(item) : item))
  };
})()), 
  font = ((() => {
  const text = "ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ", 
    caps = text2 => Array.from(String(text2)).map(text3 => {
    const sourceData = ((text3.toLowerCase().charCodeAt(0)) - 97);
    return (text3.length === 1) && (sourceData >= 0) && (sourceData < 26) ? Array.from(text)[sourceData] : text3;
  }).join(""), 
    title = text2 => Array.from(String(text2).toUpperCase()).map(input => {
    const sourceData = input.charCodeAt(0);
    return (sourceData >= 65) && (sourceData <= 90) ? String.fromCodePoint((120016 + sourceData) - 65) : input;
  }).join("");
  return { caps, title };
})()), 
  format = ((() => {
  function formatTime(input) {
    const sourceData = Math.max(0, Math.floor(Number(input) || 0)), 
      sourceData2 = Math.floor((sourceData / 86400)), 
      sourceData3 = Math.floor((((sourceData % 86400)) / 3600)), 
      sourceData4 = Math.floor((((sourceData % 3600)) / 60)), 
      sourceData5 = (sourceData % 60);
    return "".concat(sourceData2, "day, ").concat(sourceData3, "Hours, ")["concat"](sourceData4, "minutes, ").concat(sourceData5, "seconds");
  }
  function toBoldSans(input) {
    {
      const count = 120276, 
        index = 120302, 
        index2 = 120812;
      let text = "";
      for (const entry of String(input)) {
        const sourceData = entry.codePointAt(0);
        if (sourceData >= 65 && (sourceData <= 90))
          text += String.fromCodePoint((((count + sourceData)) - 65));
        else {
          if (sourceData >= 97 && (sourceData <= 122))
            text += String.fromCodePoint((((index + sourceData)) - 97));
          else {
            if (sourceData >= 48 && (sourceData <= 57))
              text += String.fromCodePoint(index2 + sourceData - 48);
            else
              text += entry;
          }
        }
      }
      return text;
    }
  }
  function formatBytes(input) {
    const numericValue = Number(input);
    if (!numericValue || (numericValue < 0))
      return "unknown";
    if ((numericValue < 1024))
      return "".concat(numericValue, " B");
    if ((numericValue < ((1024 * 1024))))
      return "".concat((numericValue / 1024).toFixed(1), " KB");
    return "".concat((((numericValue / 1024)) / 1024).toFixed(2), " MB");
  }
  return {
    formatTime,
    toBoldSans,
    formatBytes
  };
})()), 
  time = ((() => {
  const timeZone = "Asia/Kolkata", 
    helper = input => input instanceof Date ? input : new Date(input ?? Date.now());
  function istTime(input) {
    return helper(input).toLocaleTimeString("en-IN", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    });
  }
  function istDate(input) {
    return helper(input).toLocaleDateString("en-IN", {
      timeZone,
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  }
  function istDateTime(input) {
    return helper(input).toLocaleString("en-IN", {
      timeZone,
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    });
  }
  function istShort(input) {
    return helper(input).toLocaleString("en-IN", {
      timeZone,
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    });
  }
  function istISODate(input) {
    return helper(input).toLocaleDateString("en-CA", { timeZone });
  }
  return {
    TZ: timeZone,
    istTime,
    istDate,
    istDateTime,
    istShort,
    istISODate
  };
})()), 
  unwrap = (() => {
  const WRAPPERS = ["ephemeralMessage", "documentWithCaptionMessage", "viewOnceMessage", "viewOnceMessageV2", "viewOnceMessageV2Extension"];
  function unwrapMessage(input, input2 = WRAPPERS) {
    let sourceData = input || {};
    for (let index = 0; index < 4; index++) {
      {
        let sourceData2 = null;
        for (const entry of input2) {
          {
            if (sourceData[entry]?.message) {
              sourceData2 = sourceData[entry].message;
              break;
            }
          }
        }
        if (!sourceData2)
          break;
        sourceData = sourceData2;
      }
    }
    return sourceData;
  }
  return { unwrapMessage, WRAPPERS };
})();
module.exports = {
  logger,
  ...font,
  ...format,
  ...time,
  ...unwrap
};
