"use strict";
const lang = ((() => {
  const fsModule = require("fs"), 
    pathModule = require("path"), 
    { dbController } = require("../database/database"), 
    sourceData = __dirname, 
    text = "english", 
    options = {
    en: "english",
    ml: "malayalam",
    mn: "manglish",
    hi: "hindi",
    ch: "chinese",
    zh: "chinese",
    sp: "spanish",
    es: "spanish",
    ar: "arabic",
    fr: "french",
    bn: "bengali",
    ur: "urdu"
  };
  let sourceData2 = null;
  const map = new Map();
  function parseJson(httpMethod) {
    const filePath = pathModule.join(sourceData, "".concat(httpMethod, ".json"));
    try {
      const mtime = fsModule.statSync(filePath).mtimeMs, 
        storedValue = map.get(httpMethod);
      if (storedValue && (storedValue.mtime === mtime)) {
        return storedValue.data;
      }
      const parsedData = JSON.parse(fsModule.readFileSync(filePath, "utf8"));
      return map.set(httpMethod, { mtime, data: parsedData }), parsedData;
    }
    catch {
      return {};
    }
  }
  const isValid = input => /[._]|^(c|posix)$/i.test(String(input));
  function normalize(input) {
    const normalizedText = String(((input || "")))["trim"]()["replace"](/^['"]|['"]$/g, "")["trim"]().toLowerCase();
    return options[normalizedText] || normalizedText;
  }
  function getPluginFiles() {
    try {
      return fsModule.readdirSync(sourceData).filter(item => item.endsWith(".json"))["map"](text2 => text2.replace(/\.json$/, "")).sort();
    }
    catch {
      return [text];
    }
  }
  function current() {
    const sourceData3 = getPluginFiles();
    if (sourceData2 && sourceData3.includes(sourceData2)) {
      return sourceData2;
    }
    const sourceData4 = dbController.read("variables", {}), 
      sourceData5 = dbController.read("settings", {}), 
      items = [
      process.env.BOT_LANG,
      sourceData4.BOT_LANG,
      sourceData5.language,
      sourceData4.LANG,
      process.env.LANG,
      sourceData4.LANGUAGE,
      process.env.LANGUAGE
    ];
    for (const item of items) {
      {
        if (!item || isValid(item))
          continue;
        const sourceData6 = normalize(item);
        if (sourceData3.includes(sourceData6))
          return sourceData6;
      }
    }
    return text;
  }
  function setLanguage(input) {
    const sourceData3 = normalize(input);
    if (!getPluginFiles().includes(sourceData3))
      return false;
    return sourceData2 = sourceData3, true;
  }
  function sourceData7(input, input2) {
    const selectedValue = (parseJson((current())))[input]?.[input2];
    if ((selectedValue !== undefined))
      return selectedValue;
    return parseJson(text)[input]?.[input2];
  }
  function fmt(input, input2 = {}) {
    return String(((input ?? ""))).replace(/\{(\w+)\}/g, (input3, input4) => input2[input4] ?? "{".concat(input4, "}"));
  }
  function getString(input) {
    return new Proxy({}, {
      get: (target, propertyKey) => typeof propertyKey === "string" ? sourceData7(input, propertyKey) : undefined,
      has: (input2, input3) => sourceData7(input, input3) !== undefined,
      ownKeys: () => Object.keys(parseJson(current())[input] || {}),
      getOwnPropertyDescriptor: () => ({ enumerable: true, configurable: true })
    });
  }
  function resetLanguage() {
    sourceData2 = null;
  }
  return {
    getString,
    fmt,
    current,
    setLanguage,
    available: getPluginFiles,
    normalize,
    resetLanguage
  };
})()), 
  langmenu = ((() => {
  const { available, setLanguage: setLanguage2, current: current2, getString: getString2, fmt: fmt2 } = lang, 
    { persistVar, canSync } = require("../database/database"), 
    options = {
    english: "🇬🇧 English",
    malayalam: "🇮🇳 Malayalam",
    manglish: "🇮🇳 Manglish",
    hindi: "🇮🇳 Hindi",
    chinese: "🇨🇳 Chinese",
    spanish: "🇪🇸 Spanish",
    arabic: "🇸🇦 Arabic",
    french: "🇫🇷 French",
    bengali: "🇧🇩 Bengali",
    urdu: "🇵🇰 Urdu"
  }, 
    helper = text => text.replace(/^./, text2 => text2.toUpperCase());
  function languageList() {
    {
      const items = available(), 
        filteredItems = Object.keys(options).filter(item => items.includes(item)), 
        sortedItems = items.filter(item => !options[item]).sort();
      return [...filteredItems, ...sortedItems].map(item => ({ key: item, label: options[item] || "🌐 ".concat(helper(item)) }));
    }
  }
  async function applyLanguage(input) {
    if (!setLanguage2(input))
      return { ok: false, text: fmt2(getString2("lang").UNKNOWN, ({ name: input })) };
    const sourceData = canSync() ? await persistVar("BOT_LANG", current2()) : "";
    return {
      ok: true,
      text: (((fmt2((getString2("lang").CHANGED), ({ name: current2() })))) + sourceData)
    };
  }
  const map2 = new Map();
  function registerMenu({ id, chat, sender }) {
    if (!id || !chat || !sender)
      return;
    map2.set(id, { chat, sender });
  }
  function findMenu({ id: id2, chat: chat2, sender }) {
    {
      if (!id2)
        return null;
      const storedValue2 = map2.get(id2);
      if (!storedValue2 || storedValue2.chat !== chat2 || (storedValue2.sender !== sender))
        return null;
      return storedValue2;
    }
  }
  return {
    registerMenu,
    findMenu,
    languageList,
    applyLanguage
  };
})()), 
  translate = ((() => {
  const options = {
    "അ": "a",
    "ആ": "aa",
    "ഇ": "i",
    "ഈ": "ee",
    "ഉ": "u",
    "ഊ": "oo",
    "ഋ": "ru",
    "ൠ": "ruu",
    "എ": "e",
    "ഏ": "e",
    "ഐ": "ai",
    "ഒ": "o",
    "ഓ": "o",
    "ഔ": "au",
    "ഌ": "l",
    "ൡ": "ll"
  }, 
    options2 = {
    "ാ": "aa",
    "ി": "i",
    "ീ": "ee",
    "ു": "u",
    "ൂ": "oo",
    "ൃ": "ru",
    "ൄ": "ruu",
    "െ": "e",
    "േ": "e",
    "ൈ": "ai",
    "ൊ": "o",
    "ോ": "o",
    "ൌ": "au",
    "ൗ": "au"
  }, 
    options3 = {
    "ക": "k",
    "ഖ": "kh",
    "ഗ": "g",
    "ഘ": "gh",
    "ങ": "ng",
    "ച": "ch",
    "ഛ": "chh",
    "ജ": "j",
    "ഝ": "jh",
    "ഞ": "nj",
    "ട": "t",
    "ഠ": "th",
    "ഡ": "d",
    "ഢ": "dh",
    "ണ": "n",
    "ത": "th",
    "ഥ": "th",
    "ദ": "d",
    "ധ": "dh",
    "ന": "n",
    "പ": "p",
    "ഫ": "ph",
    "ബ": "b",
    "ഭ": "bh",
    "മ": "m",
    "യ": "y",
    "ര": "r",
    "ല": "l",
    "വ": "v",
    "ശ": "sh",
    "ഷ": "sh",
    "സ": "s",
    "ഹ": "h",
    "ള": "l",
    "ഴ": "zh",
    "റ": "r"
  }, 
    options4 = {
    "ൻ": "n",
    "ൺ": "n",
    "ർ": "r",
    "ൽ": "l",
    "ൾ": "l",
    "ൿ": "k"
  }, 
    text = "്", 
    options5 = { "ം": "m" }, 
    options6 = { "ഃ": "h" }, 
    options7 = {
    "൦": "0",
    "൧": "1",
    "൨": "2",
    "൩": "3",
    "൪": "4",
    "൫": "5",
    "൬": "6",
    "൭": "7",
    "൮": "8",
    "൯": "9"
  };
  function toManglish(input) {
    let text2 = "";
    const items = [...input];
    for (let index = 0; (index < items.length); index++) {
      {
        const selectedValue = items[index];
        if (options3[selectedValue]) {
          const selectedValue2 = items[(index + 1)];
          if ((selectedValue2 === text))
            text2 += options3[selectedValue], index++;
          else {
            if (selectedValue2 && options2[selectedValue2])
              text2 += (options3[selectedValue] + options2[selectedValue2]), index++;
            else
              text2 += (options3[selectedValue] + "a");
          }
        }
        else {
          if (options[selectedValue])
            text2 += options[selectedValue];
          else {
            if (options4[selectedValue])
              text2 += options4[selectedValue];
            else {
              if (options5[selectedValue])
                text2 += options5[selectedValue];
              else {
                if (options6[selectedValue])
                  text2 += options6[selectedValue];
                else {
                  if (options7[selectedValue])
                    text2 += options7[selectedValue];
                  else {
                    if ((selectedValue === text)) { }
                    else
                      text2 += selectedValue;
                  }
                }
              }
            }
          }
        }
      }
    }
    return text2;
  }
  async function googleTranslate(input, input2) {
    const sourceData = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=".concat(encodeURIComponent(input2), "&dt=t&q=").concat(encodeURIComponent(input)), 
      result = await fetch(sourceData, ({ headers: { "User-Agent": "Mozilla/5.0" } }));
    if (!result.ok)
      throw new Error("Translate server replied ".concat(result.status));
    const responseData = await result.json(), 
      translated = (responseData[0] || []).map(item => item[0]).join(""), 
      detected = responseData[2] || "auto";
    if (!translated)
      throw new Error("No translation returned (check the language code)");
    return { translated, detected };
  }
  return { googleTranslate, toManglish };
})());
module.exports = {
  ...lang,
  ...langmenu,
  ...translate
};
