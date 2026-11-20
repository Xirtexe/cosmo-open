'use strict';
const logger = require("../utils/utils").logger, config = require("../../config"), commands = new Map(), aliasMap = new Map(), regexCommands = [], events = { message: [], ready: [] }, state = { currentFile: null }, SIMPLE_NAME = /^[^\s\\^$.*+?()[\]{}|]+$/u, norm = value => String(value)["trim"]().toLowerCase(), mode = () => config.MODE === "private", resolveFromMe = value2 => typeof value2 === "function" ? !!value2() : !!value2;
function removeEntry(name) {
    const options = { JqXIM: function (left, right) { return left !== right; } }; commands.delete(name.name); for (const [item, item2] of aliasMap)
        if (item2 === name.name)
            aliasMap.delete(item); const value3 = regexCommands.indexOf(name); if (options.JqXIM(value3, -1))
        regexCommands.splice(value3, 1);
}
function Cosmo(name2, value4) {
    const helpers = { BLpos: function (left2, right2) { return left2 === right2; }, FZMgx: "function", BTsCL: function (value5) { return value5(); }, Tptjm: function (value6, value7) { return value6(value7); }, CBOHH: "object", PCcsg: 'Cosmo(options,\x20handler):\x20options\x20must\x20be\x20an\x20object', AKAAW: function (left3, right3) { return left3 !== right3; }, jkqcx: function (value8, value9) { return value8(value9); }, feDon: function (value10, value11) { return value10(value11); }, kcNzR: function (left4, right4) { return left4 instanceof right4; }, oxqLC: 'Cosmo:\x20\x22pattern\x22\x20(string\x20or\x20RegExp)\x20is\x20required', MGmDd: function (value12, value13) { return value12(value13); }, jaUWV: 'ndywL', JLVzf: 'SqPgg', rJjgT: "misc", MwvDd: function (value14, value15) { return value14(value15); }, YYStB: function (left5, right5) { return left5 === right5; }, uCAGK: function (left6, right6) { return left6 !== right6; }, QkSUM: "Jtwyz", HRyBq: 'QvkwE', LViqE: function (left7, right7) { return left7 !== right7; } }; if (!name2 || typeof name2 !== "object")
        throw new TypeError("Cosmo(options, handler): options must be an object"); if (helpers.AKAAW(typeof value4, "function"))
        throw new TypeError("Cosmo(".concat(name2.pattern || name2.on || '?', "): handler must be a function")); const filename = name2.filename || state.currentFile || 'runtime'; if (name2.on) {
            const value16 = helpers.jkqcx(norm, name2.on);
            if (!events[value16])
                throw new TypeError('Cosmo:\x20unsupported\x20event\x20\x22'.concat(name2.on, '\x22'));
            return events[value16].push({ filename: filename, run: value4 }), null;
        } const { pattern: pattern } = name2; let left8 = name2.name ? helpers.feDon(norm, name2.name) : null, left9 = null; if (helpers.kcNzR(pattern, RegExp))
        left9 = new RegExp(pattern.source, pattern["flags"].includes('i') ? pattern.flags : ''.concat(pattern.flags, 'i')), left8 = left8 || (pattern["source"]["match"](/^\^?([\p{L}\p{N}_-]+)/u) || [])[0x1]?.toLowerCase() || null;
    else {
        if (helpers.BLpos(typeof pattern, "string") && pattern.trim()) {
            const text = pattern.trim();
            SIMPLE_NAME.test(text) ? left8 = left8 || text.toLowerCase() : (left9 = new RegExp("^(?:".concat(text, ')$'), 'is'), left8 = left8 || (text['match'](/^\^?([\p{L}\p{N}_-]+)/u) || [])[0x1]?.toLowerCase() || null);
        }
        else {
            if (!name2.trigger)
                throw new TypeError("Cosmo: \"pattern\" (string or RegExp) is required");
        }
    } if (!left8)
        throw new TypeError('Cosmo:\x20cannot\x20derive\x20a\x20command\x20name\x20from\x20pattern\x20'.concat(helpers.MGmDd(String, pattern), "; pass \"name\"")); const filename2 = commands.get(left8); if (filename2) {
            if (filename2.filename !== filename) {
                return logger.warn("Duplicate command \""['concat'](left8, '\x22\x20in\x20')["concat"](filename, " ignored (already registered by ").concat(filename2.filename, ').')), filename2;
            }
            removeEntry(filename2);
        } const value17 = Array.isArray(name2.alias) ? name2.alias : name2.alias ? [name2.alias] : [], options2 = { name: left8, pattern: pattern ?? null, regex: left9, aliases: [], get desc() { const desc = name2.desc; return (helpers.BLpos(typeof desc, "function") ? helpers.BTsCL(desc) : desc) || ''; }, usage: name2.usage || '', type: name2.type || "misc", category: helpers["MwvDd"](String, name2["type"] || "misc").toUpperCase(), fromMe: helpers.YYStB(name2.fromMe, undefined) ? false : name2.fromMe, trigger: name2.trigger || null, hidden: !!name2.hidden, filename: filename, get ownerOnly() { return helpers.Tptjm(resolveFromMe, this.fromMe); }, run: client => value4(client, client.match, client.client || client.sock) }; for (const value18 of value17) {
            {
                const value19 = helpers.jkqcx(norm, value18);
                if (!value19 || helpers.YYStB(value19, left8))
                    continue;
                if (aliasMap.has(value19) || commands.has(value19)) {
                    {
                        logger.warn('Alias\x20\x22'["concat"](value19, "\" of \"").concat(left8, "\" skipped: already in use."));
                        continue;
                    }
                }
                aliasMap.set(value19, left8), options2["aliases"].push(value19);
            }
        } commands.set(left8, options2); if (left9)
        regexCommands.push(options2); return options2;
}
function resolve(left10) {
    const text2 = String(left10 || '').trim(); if (!text2)
        return null; const [item3, ...item4] = text2.split(/\s+/), text3 = item3.toLowerCase(), text4 = text2["slice"](item3["length"]).trim(), left11 = commands.get(aliasMap.get(text3) || text3); if (left11 && !left11.regex)
        return { entry: left11, command: text3, body: text4, match: text4, args: item4 }; for (const value20 of regexCommands) {
            const value21 = value20["regex"].exec(text2);
            if (value21)
                return { entry: value20, command: text3, body: text4, match: value21, args: item4 };
        } return null;
}
function findTrigger(value22) {
    for (const value23 of commands.values()) {
        if (value23.trigger && value22.startsWith(value23.trigger))
            return value23;
    } return null;
}
function setCurrentFile(right8) { state.currentFile = right8; }
module.exports = { Cosmo: Cosmo, mode: mode, commands: commands, aliasMap: aliasMap, events: events, resolve: resolve, findTrigger: findTrigger, setCurrentFile: setCurrentFile };
