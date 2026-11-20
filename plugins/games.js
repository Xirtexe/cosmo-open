"use strict";
const __L = () => require("../lib/lang/lang"), 
  LX = new Proxy({}, { get: (value, propertyKey) => typeof propertyKey === "string" ? __L().getString("x_games")[propertyKey] : undefined }), 
  __fmt = (...formatArguments) => __L().fmt(...formatArguments), 
  crypto = require("crypto"), 
  { Cosmo, mode, config, dbController, isOwner } = require("../lib"), 
  { caps, title } = require("../lib/utils/utils"), 
  TTL = 900000, 
  rint = (input, left) => crypto.randomInt(input, left + 1), 
  pick = items => items[rint(0, items.length - 1)], 
  shuffle = input => {
  const items = [...input];
  for (let sourceData = (items.length - 1); (sourceData > 0); sourceData--) {
    const sourceData2 = rint(0, sourceData);
    [items[sourceData], items[sourceData2]] = [items[sourceData2], items[sourceData]];
  }
  return items;
}, 
  digits = jid => String(jid || "").split("@")[0].split(":")[0], 
  head = (input, input2) => "".concat(input2, " ").concat(title(input)), 
  boards = new Map(), 
  words = new Map(), 
  live = (input, input2) => {
  const storedValue = input.get(input2);
  if (storedValue && (storedValue.expires < Date.now()))
    return input.delete(input2), null;
  return (storedValue || (null));
}, 
  put = (input, input2, input3) => {
  return input.set(input2, { ...input3, expires: Date.now() + TTL }), input.get(input2);
}, 
  who = sock => digits(sock.fromMe ? sock.sock.user?.id : sock.sender), 
  nameOf = message => message.pushName || "+".concat(who(message));
function addScore(input, input2, input3, input4 = 1) {
  dbController.update("gamescores", input5 => {
    const sourceData = input5[input] = input5[input] || {}, 
      sourceData2 = sourceData[input2] = sourceData[input2] || { name: input3, points: 0 };
    sourceData2.name = input3, sourceData2.points += input4;
  });
}
const LINES3 = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
], 
  win3 = items => {
  for (const [item, sourceData, sourceData2] of LINES3)
    if (items[item] && (items[item] === items[sourceData]) && (items[item] === items[sourceData2]))
      return items[item];
  return items.every(Boolean) ? "draw" : null;
};
function minimax(input, input2) {
  const sourceData = win3(input);
  if ((sourceData === "O"))
    return { score: 1 };
  if (sourceData === "X")
    return { score: -1 };
  if ((sourceData === "draw"))
    return { score: 0 };
  let sourceData2 = null;
  for (let move = 0; move < 9; move++) {
    {
      if (input[move])
        continue;
      input[move] = input2;
      const { score } = minimax(input, ((input2 === "O") ? "X" : "O"));
      input[move] = null;
      if (!sourceData2 || ((input2 === "O") ? (score > sourceData2.score) : score < sourceData2.score))
        sourceData2 = { score, move };
    }
  }
  return sourceData2;
}
const NUM = [
  "1️⃣",
  "2️⃣",
  "3️⃣",
  "4️⃣",
  "5️⃣",
  "6️⃣",
  "7️⃣",
  "8️⃣",
  "9️⃣"
], 
  draw3 = input => [0, 3, 6].map(item => [0, 1, 2].map(item2 => ({ "X": "❌", "O": "⭕" }[input[item + item2]] || NUM[item + item2])).join(" ")).join("\n"), 
  ROWS = 6, 
  COLS = 7, 
  draw4 = text => "".concat(NUM.slice(0, 7).join(""), "\n") + Array.from({ "length": ROWS }, (input, input2) => text.slice(input2 * COLS, input2 * COLS + COLS).map(input3 => ({ "R": "🔴", "Y": "🟡" }[input3] || "⚪"))["join"]("")).join("\n");
function win4(items) {
  const helper = (input, input2) => input >= 0 && input < ROWS && input2 >= 0 && input2 < COLS ? items[input * COLS + input2] : null;
  for (let index = 0; (index < ROWS); index++) {
    for (let index2 = 0; index2 < COLS; index2++) {
      {
        const sourceData = helper(index, index2);
        if (!sourceData)
          continue;
        for (const [sourceData2, sourceData3] of [[0, 1], [1, 0], [1, 1], [1, -1]]) {
          {
            if ([1, 2, 3].every(item => helper(index + sourceData2 * item, index2 + sourceData3 * item) === sourceData))
              return sourceData;
          }
        }
      }
    }
  }
  return items.every(Boolean) ? "draw" : null;
}
const drop = (input, input2, input3) => {
  for (let sourceData = (ROWS - 1); (sourceData >= 0); sourceData--)
    if (!input[(((sourceData * COLS)) + input2)])
      return (input[(((sourceData * COLS)) + input2)] = input3, true);
  return false;
};
function botCol(input) {
  const filteredItems = [...Array(COLS).keys()].filter(item => !input[item]), 
    helper = (input2, input3) => {
    {
      const plugins = [...input];
      return drop(plugins, input2, input3), ((win4(plugins)) === input3);
    }
  };
  for (const fileName of filteredItems)
    if (helper(fileName, "Y"))
      return fileName;
  for (const fileName2 of filteredItems)
    if (helper(fileName2, "R"))
      return fileName2;
  const filteredItems2 = filteredItems.filter(chatJid => chatJid >= 2 && chatJid <= 4);
  return pick((filteredItems2.length ? filteredItems2 : filteredItems));
}
function startBoard(chatJid) {
  return async (reply) => {
    const jid = reply.jid, 
      subcommand = reply.args[0] || "".toLowerCase(), 
      sourceData = live(boards, jid);
    if ((subcommand === "stop")) {
      if (sourceData && (sourceData.kind === chatJid))
        return boards.delete(jid), reply.reply("🛑 ".concat(caps(LX.GAME_STOPPED)));
      return reply.reply(caps(LX.NO_GAME_RUNNING_HERE));
    }
    if (sourceData)
      return reply.reply("⚠️ ".concat((caps(LX.A_GAME_IS_ALREADY_RUNNING)), "\n")["concat"](caps(LX.W_USE), " ").concat(reply.prefix, "endgame"));
    const status = put(boards, jid, {
      kind: chatJid,
      status: "lobby",
      board: Array((chatJid === "ttt" ? 9 : (ROWS * COLS))).fill(null),
      players: [{ id: who(reply), name: nameOf(reply) }],
      turn: 0
    });
    if ((subcommand === "bot"))
      return status.players.push({ id: "bot", name: "Cosmo" }), status.status = "play", reply.reply((boardText(status, ("".concat((caps(LX.YOU_PLAY_FIRST)), " — ")["concat"]((caps(LX.W_SEND)), " ").concat((chatJid === "ttt") ? "1-9" : "1-7")))));
    return reply.reply((((("".concat(head(((chatJid === "ttt") ? LX.T_TIC_TAC_TOE : LX.T_CONNECT_4), ((chatJid === "ttt") ? "❌" : "🔴")), "\n\n")) + ("".concat((caps(((__fmt(LX.IS_WAITING_FOR_AN_OPPONENT, ({ v1: nameOf(reply) })))))), "\n"))) + "".concat((caps(LX.W_SEND)), " *join* ").concat(caps(LX.W_TO_PLAY), "\n")) + ("".concat((caps(LX.W_OR)), " ")["concat"](reply.prefix).concat(chatJid, " bot"))));
  };
}
const marks = input => input.kind === "ttt" ? ["X", "O"] : ["R", "Y"], 
  icon = (input, input2) => ({
  X: "❌",
  O: "⭕",
  R: "🔴",
  Y: "🟡"
}[marks(input)[input2]]);
function boardText(input, input2) {
  const [sourceData, sourceData2] = input.players;
  return (("".concat(head(((input.kind === "ttt") ? LX.T_TIC_TAC_TOE : LX.T_CONNECT_4), ((input.kind === "ttt") ? "❌" : "🔴")), "\n") + "".concat(icon(input, 0), " ")["concat"](sourceData.name, "  ")["concat"](caps(LX.W_VS), "  ")["concat"](icon(input, 1), " ").concat(sourceData2.name, "\n\n")) + ("".concat((input.kind === "ttt") ? (draw3(input.board)) : draw4(input.board), "\n\n").concat(input2)));
}
async function finish(chatJid, chatJid2, chatJid3) {
  boards.delete(chatJid.jid);
  if ((chatJid3 === "draw"))
    return chatJid.reply(boardText(chatJid2, "🤝 ".concat(caps(LX.W_DRAW))));
  const service = chatJid2.players[marks(chatJid2).indexOf(chatJid3)];
  if ((service.id !== "bot"))
    addScore(chatJid.jid, service.id, service.name, 3);
  return chatJid.reply((boardText(chatJid2, ("🏆 ".concat(caps(__fmt(LX.NAME_WINS, ({ name: service.name }))))))));
}
async function boardListener(chatJid, text2) {
  const response = live(boards, chatJid.jid);
  if (!response)
    return false;
  const text = text2.trim().toLowerCase(), 
    id = who(chatJid);
  if ((response.status === "lobby")) {
    {
      {
        if ((text !== "join") || (id === response.players[0].id))
          return false;
        response.players.push({ id, name: nameOf(chatJid) });
        response.status = "play";
        response.expires = Date.now() + TTL;
        await chatJid.reply(boardText(response, "▶️ ".concat((caps((__fmt(LX.NAME_TURN, ({ name: response.players[0].name }))))))));
        return true;
      }
    }
  }
  const sourceData = response.kind === "ttt" ? 9 : 7;
  if (!/^\d$/.test(text) || ((Number(text)) < 1) || Number(text) > sourceData)
    return false;
  const id2 = response.players[response.turn];
  if ((id2.id !== id))
    return false;
  const selectedValue = marks(response)[response.turn], 
    sourceData2 = Number(text) - 1;
  if ((response.kind === "ttt")) {
    if (response.board[sourceData2]) {
      return await chatJid.reply(caps(LX.THAT_SQUARE_IS_TAKEN)), true;
    }
    response.board[sourceData2] = selectedValue;
  }
  else {
    if (!drop(response.board, sourceData2, selectedValue))
      return await chatJid.reply(caps(LX.THAT_COLUMN_IS_FULL)), true;
  }
  const helper = async () => {
    {
      const sourceData3 = (response.kind === "ttt") ? win3(response.board) : win4(response.board);
      if (sourceData3) {
        return await finish(chatJid, response, sourceData3), true;
      }
      return false;
    }
  };
  if (await helper())
    return true;
  response.turn = (1 - response.turn);
  if ((response.players[response.turn].id === "bot")) {
    if (response.kind === "ttt") {
      const filteredItems3 = response.board.map((input, index) => input ? null : index).filter(item => item !== null);
      response.board[((rint(0, 99)) < 15) ? pick(filteredItems3) : minimax(([...response.board]), "O").move] = "O";
    }
    else
      drop(response.board, botCol(response.board), "Y");
    if (await helper())
      return true;
    response.turn = 0;
  }
  return response.expires = (Date.now() + TTL), await chatJid.reply((boardText(response, ("▶️ ".concat(caps(__fmt(LX.NAME_TURN, ({ name: response.players[response.turn].name })))))))), true;
}
Cosmo({
  pattern: "ttt",
  fromMe: mode,
  desc: () => LX.TIC_TAC_TOE_VS_A,
  usage: ".ttt  |  .ttt bot  |  .ttt stop",
  type: "game"
}, startBoard("ttt")), Cosmo({
  pattern: "c4",
  fromMe: mode,
  desc: () => LX.CONNECT_4_VS_A_FRIEND,
  usage: ".c4  |  .c4 bot  |  .c4 stop",
  type: "game"
}, startBoard("c4"));
const WORDLE = "about above actor adult agent alarm album alert alike alive allow alone angel anger angle apple april arena argue arise armor aside asset audio avoid awake award aware basic beach beard beast begin being below bench berry black blade blame blank blast blaze blend bless blind block blood bloom board boost brain brand bread break brick bride brief bring broad brown brush build cabin cable candy carry catch cause chain chair chalk charm chart chase cheap check cheek cheer chess chest chief child chill choir civil claim class clean clear clerk click cliff climb clock close cloud coach coast color couch could count court cover craft crane crash crazy cream crime cross crowd crown cycle daily dance death delay depth dirty doubt dozen draft drama dream dress drift drink drive eager early earth eight elite empty enemy enjoy enter equal error event every exact exist extra faith false fancy fault feast fever field fifth fifty fight final first flame flash fleet flesh float flood floor flour fluid focus force forth forty found frame fresh front fruit fully giant given glass globe glory grace grade grain grand grant grape graph grasp grass great green greet grief gross group grown guard guess guest guide habit happy harsh heart heavy hello hence honey honor horse hotel house human humor ideal image imply index inner input irony issue ivory jelly joint judge juice knife knock known label labor large laser later laugh layer learn lease least leave legal lemon level light limit linen local logic loose lucky lunch magic major maker march match maybe mayor meant media melon mercy merge merit metal meter might minor minus mixed model money month moral motor mount mouse mouth movie music naive nasty nerve never newly night noise north novel nurse ocean offer often olive onion opera orbit order other ought outer owner paint panel paper party pasta patch pause peace pearl phase phone photo piano piece pilot pitch pixel pizza place plain plane plant plate plaza point polar power press price pride prime print prize proof proud pulse punch pupil queen quest quick quiet quite quote radio raise range rapid ratio reach react ready realm rebel refer relax reply rider ridge right rigid river robot rocky rough round route royal rural salad sauce scale scare scene scope score sense serve seven shade shake shall shape share sharp sheep sheet shelf shell shift shine shirt shock shoot short shout sight silly since sixth skill sleep slice slide small smart smile smoke snake solar solid solve sorry sound south space spare speak speed spell spend spice spoon sport spray staff stage stair stamp stand stare start state steak steam steel stick still stock stone store storm story strip study stuff style sugar suite sunny super sweet swing table taste teach thank theme there thick thing think third those three throw thumb tiger tight tired title toast today token tooth topic total touch tough tower trace track trade trail train treat trend trial tribe trick truck truly trust truth twice uncle under union unity until upper upset urban usage usual valid value video virus visit vital vocal voice waste watch water weigh wheel where which while white whole whose woman world worry worth would wound write wrong youth zebra".split(" "), 
  HANG = [
  "elephant",
  "coconut",
  "backwater",
  "monsoon",
  "keyboard",
  "whatsapp",
  "computer",
  "festival",
  "mountain",
  "chocolate",
  "umbrella",
  "notebook",
  "calendar",
  "football",
  "sunshine",
  "treasure",
  "kingdom",
  "library",
  "guitar",
  "rainbow",
  "bicycle",
  "vacation",
  "lantern",
  "pineapple",
  "dolphin",
  "volcano",
  "galaxy",
  "pyramid",
  "butterfly",
  "telescope"
];
function wordleRow(input, input2) {
  const sourceData = Array(5).fill("⬛"), 
    plugins = [...input2];
  for (let index = 0; index < 5; index++)
    if (input[index] === input2[index]) {
      sourceData[index] = "🟩", plugins[index] = null;
    }
  for (let index2 = 0; index2 < 5; index2++) {
    {
      if ((sourceData[index2] === "🟩"))
        continue;
      const itemIndex = plugins.indexOf(input[index2]);
      if ((itemIndex !== (-1))) {
        sourceData[index2] = "🟨", plugins[itemIndex] = null;
      }
    }
  }
  return sourceData.join("");
}
Cosmo({
  pattern: "wordle",
  fromMe: mode,
  desc: () => LX.GUESS_THE_5_LETTER_WORD,
  usage: ".wordle  |  .wordle <word>",
  type: "game"
}, async (messageContext) => {
  const chatJid = messageContext.jid, 
    subcommand = messageContext.args[0] || "".toLowerCase();
  let sourceData = live(words, chatJid);
  if ((subcommand === "stop")) {
    {
      if (sourceData?.kind === "wordle")
        return words.delete(chatJid), messageContext.reply("🛑 ".concat((caps(LX.THE_WORD_WAS)), " *").concat(sourceData.secret, "*"));
      return messageContext.reply(caps(LX.NO_WORDLE_RUNNING_HERE));
    }
  }
  if (!sourceData || sourceData.kind !== "wordle") {
    if (sourceData)
      return messageContext.reply("⚠️ ".concat(caps(LX.ANOTHER_GAME_IS_RUNNING_HERE)));
    return sourceData = (put(words, chatJid, ({
      kind: "wordle",
      secret: pick(WORDLE),
      rows: []
    }))), messageContext.reply("".concat((head(LX.T_WORDLE, "🟩")), "\n\n")["concat"](caps(LX.GUESS_THE_5_LETTER_WORD_2), "\n🟩 ")["concat"](caps(LX.RIGHT_SPOT), "   🟨 ")["concat"]((caps(LX.WRONG_SPOT)), "   ⬛ ")["concat"](caps(LX.NOT_IN_WORD), "\n\n")["concat"](messageContext.prefix, "wordle ").concat(caps("<word>")));
  }
  if (!/^[a-z]{5}$/.test(subcommand))
    return messageContext.reply("".concat((caps(LX.SEND_A_5_LETTER_WORD)), ": ").concat(messageContext.prefix, "wordle crane"));
  sourceData.rows.push("".concat((wordleRow(subcommand, sourceData.secret)), "  ").concat(subcommand.toUpperCase())), sourceData.expires = (Date.now() + TTL);
  const filePath = sourceData.rows.join("\n");
  if ((subcommand === sourceData.secret))
    return (words.delete(chatJid), (addScore(chatJid, (who(messageContext)), (nameOf(messageContext)), 3)), messageContext.reply("".concat((head(LX.T_WORDLE, "🟩")), "\n\n")["concat"](filePath, "\n\n🏆 ").concat(caps(__fmt(LX.SOLVED_IT_IN_6, { v1: nameOf(messageContext), v2: sourceData.rows.length })))));
  if ((sourceData.rows.length >= 6))
    return words.delete(chatJid), messageContext.reply("".concat((head(LX.T_WORDLE, "🟩")), "\n\n")["concat"](filePath, "\n\n💀 ")["concat"]((caps(LX.THE_WORD_WAS)), " *").concat(sourceData.secret, "*"));
  return messageContext.reply("".concat((head(LX.T_WORDLE, "🟩")), "\n\n")["concat"](filePath, "\n\n").concat(caps(__fmt(LX.TRIES_LEFT, ({ v1: 6 - sourceData.rows.length })))));
});
const HANGMAN_ART = [
  "",
  "😐",
  "😐\n |",
  "😐\n/|",
  "😐\n/|\\",
  "😐\n/|\\\n/",
  "💀\n/|\\\n/ \\"
], 
  hangView = input => "".concat(head(LX.T_HANGMAN, "🪢"), "\n\n*").concat([...input.word].map(input2 => input.got.has(input2) ? input2 : "_").join(" "), "*\n\n") + "".concat(caps(LX.W_WRONG), ": ").concat([...input.wrong].join(" ") || "—", "  (")["concat"](input.wrong.size, "/6)\n").concat(HANGMAN_ART[input.wrong.size]);
Cosmo({
  pattern: "hangman",
  fromMe: mode,
  desc: () => LX.GUESS_THE_WORD_LETTER_BY,
  usage: ".hangman  |  .hangman <letter or word>",
  type: "game"
}, async (messageContext) => {
  const chatJid = messageContext.jid, 
    subcommand = messageContext.args[0] || "".toLowerCase();
  let sourceData = live(words, chatJid);
  if ((subcommand === "stop")) {
    if ((sourceData?.kind === "hangman")) {
      return words.delete(chatJid), messageContext.reply("🛑 ".concat((caps(LX.THE_WORD_WAS)), " *").concat(sourceData.word, "*"));
    }
    return messageContext.reply(caps(LX.NO_HANGMAN_RUNNING_HERE));
  }
  if (!sourceData || (sourceData.kind !== "hangman")) {
    if (sourceData)
      return messageContext.reply("⚠️ ".concat(caps(LX.ANOTHER_GAME_IS_RUNNING_HERE)));
    return sourceData = (put(words, chatJid, ({
      kind: "hangman",
      word: pick(HANG),
      got: new Set(),
      wrong: new Set()
    }))), messageContext.reply("".concat(hangView(sourceData), "\n\n").concat(messageContext.prefix, "hangman ").concat(caps("<letter>")));
  }
  if (!/^[a-z]+$/.test(subcommand))
    return messageContext.reply("".concat(caps(LX.SEND_A_LETTER_OR_THE)));
  sourceData.expires = Date.now() + TTL;
  if ((subcommand.length > 1)) {
    {
      if (subcommand === sourceData.word)
        return words.delete(chatJid), addScore(chatJid, who(messageContext), nameOf(messageContext), 3), messageContext.reply("🏆 ".concat((caps((__fmt(LX.NAME_GOT_IT, { "name": nameOf(messageContext) })))), ": *").concat(sourceData.word, "*"));
      sourceData.wrong.add((subcommand.slice(0, 1) + "…"));
    }
  }
  else {
    if (sourceData.got.has(subcommand) || sourceData.wrong.has(subcommand)) {
      return messageContext.reply(caps(LX.ALREADY_TRIED));
    }
    else {
      if (sourceData.word.includes(subcommand))
        sourceData.got.add(subcommand);
      else
        sourceData.wrong.add(subcommand);
    }
  }
  if ([...sourceData.word].every(chatJid57 => sourceData.got.has(chatJid57)))
    return words.delete(chatJid), addScore(chatJid, who(messageContext), nameOf(messageContext), 2), messageContext.reply("🏆 ".concat((caps(((__fmt(LX.NAME_GOT_IT, ({ "name": nameOf(messageContext) })))))), ": *").concat(sourceData.word, "*"));
  if ((sourceData.wrong.size >= 6))
    return words.delete(chatJid), messageContext.reply("".concat(hangView(sourceData), "\n\n💀 ").concat((caps(LX.THE_WORD_WAS)), " *").concat(sourceData.word, "*"));
  return messageContext.reply(hangView(sourceData));
});
const TRIVIA = [
  ["Which planet is known as the Red Planet?", ["Mars", "Venus", "Jupiter", "Mercury"], 0],
  ["What is the capital of Japan?", ["Seoul", "Tokyo", "Beijing", "Bangkok"], 1],
  ["How many continents are there?", ["5", "6", "7", "8"], 2],
  ["Who painted the Mona Lisa?", ["Van Gogh", "Picasso", "Da Vinci", "Michelangelo"], 2],
  ["Which is the largest ocean?", ["Atlantic", "Indian", "Arctic", "Pacific"], 3],
  ["What is H2O commonly called?", ["Water", "Salt", "Oxygen", "Hydrogen"], 0],
  ["Which animal is the tallest?", ["Elephant", "Giraffe", "Horse", "Camel"], 1],
  ["What is the national animal of India?", ["Lion", "Elephant", "Tiger", "Peacock"], 2],
  ["Who wrote the play Romeo and Juliet?", ["Dickens", "Tagore", "Shakespeare", "Austen"], 2],
  ["Which gas do plants absorb?", ["Oxygen", "Nitrogen", "Helium", "Carbon dioxide"], 3],
  ["What is the smallest prime number?", ["2", "1", "3", "5"], 0],
  ["Which country has the most people?", ["USA", "India", "Indonesia", "Brazil"], 1],
  ["How many days are in a leap year?", ["364", "365", "366", "367"], 2],
  ["Which metal is liquid at room temperature?", ["Iron", "Mercury", "Copper", "Lead"], 1],
  ["What is the fastest land animal?", ["Lion", "Horse", "Cheetah", "Leopard"], 2],
  ["Which is the longest river in India?", ["Ganga", "Yamuna", "Godavari", "Narmada"], 0],
  ["How many players are in a football team on the pitch?", ["9", "10", "11", "12"], 2],
  ["Which organ pumps blood?", ["Liver", "Heart", "Lung", "Kidney"], 1],
  ["Who developed the theory of relativity?", ["Newton", "Einstein", "Galileo", "Tesla"], 1],
  ["What colour do you get mixing blue and yellow?", ["Green", "Purple", "Orange", "Brown"], 0],
  ["Which is the capital of Kerala?", ["Kochi", "Kozhikode", "Thiruvananthapuram", "Thrissur"], 2],
  ["Which planet has the most prominent rings?", ["Mars", "Saturn", "Earth", "Neptune"], 1],
  ["How many minutes are in two hours?", ["100", "120", "150", "180"], 1],
  ["Which language is used to style web pages?", ["Python", "SQL", "CSS", "Java"], 2]
], 
  LETTERS = ["a", "b", "c", "d"];
Cosmo({
  pattern: "trivia",
  fromMe: mode,
  desc: () => LX.QUIZ_QUESTION_FIRST_CORRECT_ANSWER,
  usage: ".trivia  (answer with a / b / c / d)",
  type: "game"
}, async (messageContext) => {
  const chatJid = messageContext.jid;
  if (live(words, chatJid) || live(boards, chatJid))
    return messageContext.reply("⚠️ ".concat(caps(LX.ANOTHER_GAME_IS_RUNNING_HERE)));
  const [sourceData, items, sourceData2] = pick(TRIVIA), 
    items2 = shuffle(items.map((chatJid67, chatJid68) => ({ o: chatJid67, ok: chatJid68 === sourceData2 }))), 
    answer = LETTERS[items2.findIndex(response => response.ok)], 
    sourceData3 = put(words, chatJid, ({
    kind: "trivia",
    answer,
    reveal: items2.find(response => response.ok).o
  }));
  return sourceData3.expires = (Date.now() + 30000), sourceData3.timer = (setTimeout((() => {
    {
      const storedValue2 = words.get(chatJid);
      (storedValue2 === sourceData3) && (words.delete(chatJid), messageContext.send("⏰ ".concat((caps(LX.TIME_UP_ANSWER)), ": *")["concat"](answer, ")* ")["concat"](sourceData3.reveal)).catch(() => { }));
    }
  }), 30000)), messageContext.reply("".concat((head(LX.T_TRIVIA, "🧠")), "\n\n*")["concat"](sourceData, "*\n\n")["concat"](items2.map((chatJid71, chatJid72) => "".concat(LETTERS[chatJid72], ") ").concat(chatJid71.o))["join"]("\n"), "\n\n").concat(caps(LX.W_SEND), " a / b / c / d  •  30s"));
}), Cosmo({
  pattern: "mathrace",
  fromMe: mode,
  desc: () => LX.SOLVE_THE_SUM_FIRST_TO,
  usage: ".mathrace [easy|medium|hard]",
  type: "game"
}, async (args) => {
  const chatJid = args.jid;
  if (live(words, chatJid) || live(boards, chatJid))
    return args.reply("⚠️ ".concat(caps(LX.ANOTHER_GAME_IS_RUNNING_HERE)));
  const subcommand = ["easy", "medium", "hard"].includes(args.args[0] || "".toLowerCase()) ? args.args[0].toLowerCase() : "easy";
  let sourceData, 
    sourceData2;
  if ((subcommand === "easy")) {
    {
      const sourceData3 = rint(5, 50), 
        sourceData4 = rint(5, 50);
      if (rint(0, 1)) {
        sourceData = "".concat(sourceData3, " + ").concat(sourceData4), sourceData2 = (sourceData3 + sourceData4);
      }
      else
        sourceData = "".concat((sourceData3 + sourceData4), " − ").concat(sourceData4), sourceData2 = sourceData3;
    }
  }
  else {
    if ((subcommand === "medium")) {
      const sourceData5 = rint(3, 15), 
        sourceData6 = rint(3, 15);
      sourceData = "".concat(sourceData5, " × ").concat(sourceData6), sourceData2 = (sourceData5 * sourceData6);
    }
    else {
      {
        const sourceData7 = rint(11, 40), 
          sourceData8 = rint(11, 40), 
          sourceData9 = rint(2, 9);
        sourceData = "(".concat(sourceData7, " × ").concat(sourceData8, ") + ").concat(sourceData9), sourceData2 = sourceData7 * sourceData8 + sourceData9;
      }
    }
  }
  const sourceData10 = (put(words, chatJid, ({ kind: "math", answer: String(sourceData2) })));
  return sourceData10.expires = (Date.now() + 30000), sourceData10.timer = (setTimeout((() => {
    (words.get(chatJid) === sourceData10) && (words.delete(chatJid), args.send("⏰ ".concat((caps(LX.TIME_UP_ANSWER)), ": *")["concat"](sourceData2, "*")).catch(() => { }));
  }), 30000)), args.reply("".concat((head(LX.T_MATH_RACE, "➗")), " (")["concat"](subcommand, ")\n\n*")["concat"](sourceData, " = ?*\n\n").concat(caps(LX.FIRST_CORRECT_NUMBER_WINS), " • 30s"));
});
async function quickListener(input, text) {
  const sourceData = live(words, input.jid);
  if (!sourceData || (sourceData.kind !== "trivia") && (sourceData.kind !== "math"))
    return false;
  const normalizedText = text.trim().toLowerCase();
  if (sourceData.kind === "trivia" ? !LETTERS.includes(normalizedText) : !/^-?\d+$/.test(normalizedText))
    return false;
  if ((normalizedText !== sourceData.answer))
    return false;
  return clearTimeout(sourceData.timer), words.delete(input.jid), (addScore(input.jid, (who(input)), (nameOf(input)), 1)), await input.reply("🏆 ".concat((caps((__fmt(LX.NAME_IS_CORRECT, { "name": nameOf(input) }))))).concat(sourceData.reveal ? ": *".concat(sourceData.reveal, "*") : "", "  +1")), true;
}
Cosmo({
  pattern: "rps",
  fromMe: mode,
  desc: () => LX.ROCK_PAPER_SCISSORS_AGAINST_THE,
  usage: ".rps <rock|paper|scissors>",
  type: "game"
}, async (messageContext) => {
  const options = {
    r: "rock",
    rock: "rock",
    p: "paper",
    paper: "paper",
    s: "scissors",
    scissors: "scissors"
  }, 
    subcommand = options[messageContext.args[0] || "".toLowerCase()];
  if (!subcommand)
    return messageContext.reply(__fmt(LX.RPS_ROCK_PAPER_SCISSORS, ({ v1: caps(LX.W_USAGE), v2: messageContext.prefix })));
  const sourceData = pick((["rock", "paper", "scissors"])), 
    options2 = {
    rock: "🪨",
    paper: "📄",
    scissors: "✂️"
  }, 
    options3 = {
    rock: "scissors",
    paper: "rock",
    scissors: "paper"
  }, 
    sourceData2 = (subcommand === sourceData) ? "🤝 ".concat(caps(LX.W_DRAW)) : (options3[subcommand] === sourceData) ? "🏆 ".concat(caps(LX.W_YOU_WIN)) : "💀 ".concat(caps(LX.W_I_WIN));
  if ((options3[subcommand] === sourceData))
    (addScore(messageContext.jid, (who(messageContext)), (nameOf(messageContext)), 1));
  return messageContext.reply("".concat((head(LX.T_RPS, "✊")), "\n\n")["concat"](options2[subcommand], " ")["concat"]((caps(LX.W_YOU)), "  ")["concat"]((caps(LX.W_VS)), "  ")["concat"](options2[sourceData], " ")["concat"]((caps(LX.W_ME)), "\n\n").concat(sourceData2));
}), Cosmo({
  pattern: "dice",
  fromMe: mode,
  desc: () => LX.ROLL_DICE,
  usage: ".dice [1-5]",
  type: "game"
}, async (messageContext) => {
  const length = Math.min(Math.max(parseInt(messageContext.args[0], 10) || 1, 1), 5), 
    plugins = [
    "⚀",
    "⚁",
    "⚂",
    "⚃",
    "⚄",
    "⚅"
  ], 
    items = Array.from({ length }, () => rint(1, 6));
  return messageContext.reply("".concat((head(LX.T_DICE, "🎲")), "\n\n")["concat"](items.map(item => plugins[item - 1]).join(" "), "\n")["concat"](caps(LX.W_TOTAL), ": *").concat(items.reduce((input, chatJid87) => input + chatJid87, 0), "*"));
}), Cosmo({
  pattern: "flip",
  fromMe: mode,
  desc: () => LX.FLIP_DESC,
  type: "game"
}, async (messageContext) => messageContext.reply("".concat(head(LX.T_COIN, "🪙"), "\n\n").concat(rint(0, 1) ? "🟡 ".concat(caps(LX.W_HEADS)) : "⚪ ".concat(caps(LX.W_TAILS))))), Cosmo({
  pattern: "slots",
  fromMe: mode,
  desc: () => LX.SPIN_THE_SLOT_MACHINE,
  type: "game"
}, async (messageContext) => {
  const plugins = [
    "🍒",
    "🍋",
    "🍉",
    "⭐",
    "🔔",
    "7️⃣"
  ], 
    plugins2 = [pick(plugins), pick(plugins), pick(plugins)], 
    size = new Set(plugins2).size, 
    sourceData = size === 1 ? (plugins2[0] === "7️⃣") ? "💎 ".concat(caps(LX.W_JACKPOT)) : "🔥 ".concat(caps(LX.THREE_OF_A_KIND)) : (size === 2) ? "✨ ".concat(caps(LX.W_SO_CLOSE)) : caps(LX.NO_MATCH_SPIN_AGAIN);
  if ((size === 1))
    addScore(messageContext.jid, who(messageContext), nameOf(messageContext), plugins2[0] === "7️⃣" ? 5 : 2);
  return messageContext.reply("".concat((head(LX.T_SLOTS, "🎰")), "\n\n| ")["concat"](plugins2.join(" | "), " |\n\n").concat(sourceData));
}), Cosmo({
  pattern: "8ball",
  fromMe: mode,
  desc: () => LX.ASK_THE_MAGIC_8_BALL,
  usage: ".8ball <question>",
  type: "game"
}, async (body) => {
  if (!body.body)
    return body.reply(__fmt(LX.T_8BALL_WILL_I_PASS, { v1: caps(LX.W_USAGE), v2: body.prefix }));
  const plugins = [
    "Yes, definitely.",
    "It is certain.",
    "Most likely.",
    "Looks good.",
    "Ask again later.",
    "Cannot predict now.",
    "Do not count on it.",
    "My sources say no.",
    "Very doubtful.",
    "Without a doubt."
  ];
  return body.reply("".concat((head(LX.T_8_BALL, "🎱")), "\n\n")["concat"]((caps((body.body.slice(0, 120)))), "\n➤ *").concat(pick(plugins), "*"));
}), Cosmo({
  pattern: "top",
  fromMe: mode,
  desc: () => LX.GAME_LEADERBOARD_OF_THIS_CHAT,
  type: "game"
}, async (chatJid88) => {
  const sourceData = dbController.read("gamescores", {})[chatJid88.jid] || {}, 
    items = Object.values(sourceData).sort((chatJid92, chatJid93) => chatJid93.points - chatJid92.points).slice(0, 10);
  if (!items.length)
    return chatJid88.reply("🏆 ".concat(caps(LX.NO_SCORES_YET_PLAY_A)));
  const plugins = ["🥇", "🥈", "🥉"];
  return chatJid88.reply("".concat((head(LX.T_LEADERBOARD, "🏆")), "\n\n").concat(items.map((pluginCommand, chatJid94) => "".concat(plugins[chatJid94] || "".concat(chatJid94 + 1, "."), " ").concat(pluginCommand.name, " — *")["concat"](pluginCommand.points, "*")).join("\n")));
}), Cosmo({
  pattern: "endgame",
  fromMe: mode,
  desc: () => LX.STOP_THE_GAME_RUNNING_IN,
  type: "game"
}, async (chatJid95) => {
  const sourceData = live(boards, chatJid95.jid) || live(words, chatJid95.jid);
  if (!sourceData)
    return chatJid95.reply(caps(LX.NO_GAME_RUNNING_HERE));
  const sourceData2 = who(chatJid95), 
    sourceData3 = sourceData.players?.some(chatJid103 => chatJid103.id === sourceData2);
  if (sourceData.players && !sourceData3 && !await isOwner(chatJid95.sock, chatJid95.msg))
    return chatJid95.reply(caps(LX.ONLY_A_PLAYER_CAN_STOP));
  return clearTimeout(sourceData.timer), boards.delete(chatJid95.jid), words.delete(chatJid95.jid), chatJid95.reply("🛑 ".concat(caps(LX.GAME_STOPPED)));
}), Cosmo({ on: "message" }, async (message, match) => {
  if (!match || (match.length > 12))
    return;
  if ((config.MODE === "private") && !await isOwner(message.sock, message.msg))
    return;
  if (await boardListener(message, match))
    return;
  await quickListener(message, match);
});
