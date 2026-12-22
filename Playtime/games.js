/* The games of the Playtime (Spiele) tab.
   Words: ../Vocabulary/words.js. Pictures and hints: clues.js. Riddles: riddles.js. Question cards: cards.js. Word groups: groups.js. */
"use strict";
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
/* Random order, but what this game has not shown yet comes first, so a new round brings new words. */
const SEEN = {};
const seen = (game, x) => (SEEN[game] = SEEN[game] || new Set()).add(x);
function fresh(game, list) {
  const old = SEEN[game] || new Set();
  if (list.every(x => old.has(x))) list.forEach(x => old.delete(x));
  return [...shuffle(list.filter(x => !old.has(x))), ...shuffle(list.filter(x => old.has(x)))];
}
/* Saved names start with de-, because the English sites use the same web address. */
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
const PRAISE = ["Super!", "Toll gemacht!", "Klasse!", "Spitze!", "Prima!", "Wunderbar!", "Ausgezeichnet!", "Fantastisch!"];
const COLOURS = ["#1f5fd6", "#cf2740", "#1b7d43", "#8a3fd1", "#c2410c", "#0e7490"];

/* ---------- Words ---------- */
const CLUE = new Map();
CLUES.split("\n").forEach(l => {
  const i = l.indexOf("=");
  if (i > 0 && !l.startsWith("##")) CLUE.set(l.slice(0, i).trim(), l.slice(i + 1).trim());
});
const LEVELS = [], WORDS = [];
WORDLISTS.forEach(L => {
  const level = { id: L.id, title: L.title, topics: [] };
  let topic = "";
  L.words.split("\n").forEach(line => {
    line = line.trim();
    if (line.startsWith("##")) { topic = line.replace(/^#+\s*/, ""); level.topics.push(topic); return; }
    const i = line.indexOf("=");
    if (i < 0) return;
    const de = line.slice(0, i).trim(), onlyPl = /\(Pl\.\)/.test(de);
    const parts = de.replace(/\s*\(Pl\.\)/, "").split(", ");
    const m = parts[0].match(/^(der|die|das) (.+)$/);
    const w = { full: parts[0], art: m ? m[1] : "", word: m ? m[2] : parts[0], plural: parts[1] || "", onlyPl, lvl: L.id, topic };
    w.clue = CLUE.get(w.full) || CLUE.get(w.word) || "";
    WORDS.push(w);
  });
  LEVELS.push(level);
});

/* ---------- Pictures ---------- */
const isPic = c => c && !/[a-z0-9]/i.test(c);
function picFile(e) {
  let cp = [...e].map(c => c.codePointAt(0).toString(16));
  if (!cp.includes("200d")) cp = cp.filter(c => c !== "fe0f");
  return `img/${cp.join("-")}.svg`;
}
const img = (e, alt = "") => `<img src="${picFile(e)}" alt="${esc(alt)}">`;
const clueHTML = c => isPic(c) ? img(c, "Bild") : c.length < 12 ? `<b>${esc(c)}</b>` : esc(c);
const scene = spec => `<span class="pic">${spec.split(";").map(p => {
  const [e, x, y, size, ...more] = p.trim().split(/\s+/), turn = more.find(t => t !== "f") || 0;
  return `<img src="${picFile(e)}" alt="" style="left:${x}%;top:${y}%;width:${size}%;transform:translate(-50%,-50%) rotate(${turn}deg)${more.includes("f") ? " scaleX(-1)" : ""}">`;
}).join("")}</span>`;

/* ---------- Device voice (only a German one) ---------- */
const synth = window.speechSynthesis;
let voices = [], anyVoices = false;
function loadVoices() {
  const all = synth ? synth.getVoices() : [];
  anyVoices = all.length > 0;
  voices = all.filter(v => /^de([-_]|$)/i.test(v.lang));
  const n = $("#novoice"); if (n) n.hidden = !noVoice();
}
const noVoice = () => !synth || (anyVoices && !voices.length);
if (synth) { loadVoices(); synth.onvoiceschanged = loadVoices; }
function speak(...texts) {
  if (noVoice()) return;
  synth.cancel();
  const de = v => /^de[-_]DE/i.test(v.lang);
  const v = voices.find(x => de(x) && /natural|google|online/i.test(x.name)) || voices.find(de) || voices[0];
  texts.forEach(t => {
    const u = new SpeechSynthesisUtterance(t);
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "de-DE";
    u.rate = 0.85;
    synth.speak(u);
  });
}
const SPEAKER = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>`;
const sayBtn = text => synth ? `<button class="say" data-say="${esc(text)}" aria-label="Hören">${SPEAKER}</button>` : "";
document.addEventListener("click", e => { const b = e.target.closest("[data-say]"); if (b) speak(b.dataset.say); });

/* ---------- Level, topic and game ---------- */
const GROUPS = [["word", "Wörter", "Bilder, Rätsel, Buchstaben"], ["sound", "Hören", "Hören und schreiben"], ["grammar", "Grammatik", "Artikel und Fragen"]];
const GAMES = [
  { id: "memory",  grp: "word",    ic: "🃏", name: "Paare finden", about: "Finde das Bild und das Wort.", run: memory, topics: true },
  { id: "riddle",  grp: "word",    ic: "❓", name: "Wer oder was bin ich?", about: "Lies das Rätsel und rate.", run: riddle },
  { id: "hunt",    grp: "word",    ic: "🌼", name: "Pusteblume", about: "Rate das Wort Buchstabe für Buchstabe.", run: hunt, topics: true },
  { id: "search",  grp: "word",    ic: "🔍", name: "Wortsuche", about: "Finde die Wörter im Gitter.", run: search, topics: true },
  { id: "odd",     grp: "word",    ic: "🐑", name: "Was passt nicht?", about: "Drei Wörter passen zusammen. Eins passt nicht.", run: odd },
  { id: "beaver",  grp: "word",    ic: "🦫", name: "Fang den Biber!", about: "Tippe nur auf die richtigen Wörter.", run: beaver },
  { id: "spell",   grp: "sound",   ic: "🐝", name: "Buchstabieren", about: "Hör zu und schreib.", run: spell },
  { id: "article", grp: "grammar", ic: "⚡", name: "der, die, das", about: "Wähle schnell den Artikel.", run: article, topics: true },
  { id: "cards",   grp: "grammar", ic: "🎴", name: "Dreh die Karte um!", about: "Lies die Frage, antworte und dreh um.", run: cards }
];
const state = Object.assign({ levels: ["a0"], topic: "", game: "memory", sb: "letters", view: "all" }, store.get("de-spiele", {}));
state.levels = LEVELS.map(l => l.id).filter(id => state.levels.includes(id));
if (!state.levels.length) state.levels = [LEVELS[0].id];
if (!GAMES.some(g => g.id === state.game)) state.game = "memory";
const save = () => store.set("de-spiele", state);
const game = () => GAMES.find(g => g.id === state.game);
const pool = () => WORDS.filter(w => state.levels.includes(w.lvl) && (!state.topic || w.lvl + "|" + w.topic === state.topic));
const fromLevels = data => state.levels.flatMap(id => data[id] || []);

let keys = null, clock = 0;
document.addEventListener("keydown", e => {
  if (keys && !e.ctrlKey && !e.metaKey && !e.altKey && !e.target.matches("input, select")) keys(e);
});
function draw() {
  const open = LEVELS.filter(l => state.levels.includes(l.id));
  if (state.topic && !open.some(l => l.topics.some(t => l.id + "|" + t === state.topic))) state.topic = "";
  $("#levels").innerHTML = LEVELS.map(l => `<button class="chip" data-l="${l.id}" aria-pressed="${state.levels.includes(l.id)}">${l.title}</button>`).join("");
  const az = (a, b) => a.localeCompare(b, "de");
  $("#topic").innerHTML = `<option value="">Alle Themen</option>` + open.map(l => `<optgroup label="${l.title}">${l.topics.slice().sort(az).map(t =>
    `<option value="${esc(l.id + "|" + t)}" ${l.id + "|" + t === state.topic ? "selected" : ""}>${esc(t)}</option>`).join("")}</optgroup>`).join("");
  $("#topicbox").hidden = !game().topics;
  const grp = game().grp;
  $("#games").innerHTML = `<div class="modes">${GROUPS.map(([id, name, about]) => `<button class="mode" data-grp="${id}" aria-pressed="${id === grp}"><b>${name}</b><span>${about}</span></button>`).join("")}</div>
    <div class="games">${GAMES.filter(g => g.grp === grp).map(g => `<button class="game" data-g="${g.id}" aria-pressed="${g.id === state.game}">${img(g.ic)}<span><b>${g.name}</b><span>${g.about}</span></span></button>`).join("")}</div>`;
}
function start() {
  save(); draw(); keys = null; clearInterval(clock);
  if (synth) synth.cancel();
  game().run();
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-l], [data-g], [data-grp]");
  if (!b) return;
  const { l, g, grp } = b.dataset;
  if (l) {
    if (!state.levels.includes(l)) state.levels = LEVELS.map(x => x.id).filter(x => x === l || state.levels.includes(x));
    else if (state.levels.length > 1) state.levels = state.levels.filter(x => x !== l);
  }
  if (grp && grp !== game().grp) state.game = GAMES.find(x => x.grp === grp).id;
  if (g) state.game = g;
  start();
  const same = $(l ? `[data-l="${l}"]` : g ? `[data-g="${g}"]` : `[data-grp="${grp}"]`); if (same) same.focus({ preventScroll: true });
  if (g) $("#stage").scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
});
$("#topic").onchange = e => { state.topic = e.target.value; start(); };

const headHTML = (left, right) => `<div class="head"><div class="row">${left}</div><div class="row">${right}</div></div>`;
const tooFew = () => { $("#stage").innerHTML = `<p>Hier gibt es zu wenige Wörter. Wähle bitte ein anderes Thema.</p>`; };
const withPlural = w => w.full + (w.plural ? ", " + w.plural : "");

/* =================== Paare finden =================== */
function memory() {
  const pairs = [], used = new Set();
  for (const w of fresh("memory", pool().filter(w => w.clue))) {
    if (used.has(w.clue)) continue;               // never the same picture twice
    used.add(w.clue); pairs.push(w); seen("memory", w);
    if (pairs.length === 6) break;
  }
  if (pairs.length < 3) return tooFew();
  const deck = shuffle(pairs.flatMap((w, p) => [{ p, w, word: true }, { p, w }]));
  const face = c => {
    if (c.word) return `<span class="face w ${c.w.full.length > 14 ? "long" : ""}">${esc(c.w.full)}</span>`;
    return `<span class="face ${!isPic(c.w.clue) && c.w.clue.length < 12 ? "big" : ""}">${isPic(c.w.clue) ? img(c.w.clue, "Bild") : esc(c.w.clue)}</span>`;
  };
  $("#stage").innerHTML = headHTML(`<h2>Paare finden</h2>`, `<span class="muted" id="turns"></span><button class="btn ghost" data-new>Neue Karten</button>`) +
    `<div class="mem">${deck.map((c, i) => `<button class="card" data-c="${i}" aria-label="Karte ${i + 1}"><span class="back">?</span>${face(c)}</button>`).join("")}</div>
     <div class="msg" id="msg" role="status"></div><div class="row mid" id="end"></div>`;
  let open = [], done = 0, turns = 0, wait = false;
  const count = () => { $("#turns").textContent = `Versuche: ${turns}`; };
  count();
  $("[data-new]").onclick = start;
  $(".mem").onclick = e => {
    const b = e.target.closest("[data-c]");
    if (!b || wait || b.classList.contains("up")) return;
    const c = deck[b.dataset.c];
    b.classList.add("up"); open.push(b);
    b.setAttribute("aria-label", c.word ? c.w.full : isPic(c.w.clue) ? "Bild " + c.w.clue : c.w.clue);
    if (c.word) speak(c.w.full);
    if (open.length < 2) return;
    const two = open; open = []; turns++; count();
    if (deck[two[0].dataset.c].p === deck[two[1].dataset.c].p) {
      two.forEach(x => x.classList.add("matched"));
      if (++done === pairs.length) {
        $("#msg").className = "msg good"; $("#msg").textContent = `${pick(PRAISE)} Du hast alle Paare. Versuche: ${turns}`;
        $("#end").innerHTML = `<button class="btn">Noch einmal</button>`; $("#end button").onclick = start;
      }
    } else {
      wait = true;
      setTimeout(() => { two.forEach(x => { x.classList.remove("up"); x.setAttribute("aria-label", `Karte ${+x.dataset.c + 1}`); }); wait = false; }, 1400);
    }
  };
}

/* =================== Wer oder was bin ich? =================== */
function riddle() {
  const all = fromLevels(RIDDLES);
  const chosen = fresh("riddle", all).slice(0, 12);
  chosen.forEach(x => seen("riddle", x));
  const board = shuffle(chosen).map(([answer, pic, text], i) => ({ answer, pic, text, l: "ABCDEFGHIJKL"[i], c: COLOURS[i % COLOURS.length], done: false }));
  function overview() {
    keys = null;
    const left = board.filter(r => !r.done).length;
    $("#stage").innerHTML = headHTML(`<h2>Wer oder was bin ich?</h2>`, `<button class="btn ghost" data-new>Neue Rätsel</button>`) +
      `<p style="margin:0 0 14px">${left ? "Wähle einen Buchstaben." : `<b>${pick(PRAISE)}</b> Du hast alle Rätsel gelesen.`}</p>
      <div class="rgrid">${board.map((r, i) => `<button class="rcard" style="--c:${r.c}" data-r="${i}" aria-label="${r.done ? esc(r.answer) : "Rätsel " + r.l}"><span class="let">${r.done ? img(r.pic) : r.l}</span><span class="nm">${r.done ? esc(r.answer) : "???"}</span></button>`).join("")}</div>`;
    $("[data-new]").onclick = start;
    $$("[data-r]").forEach(b => b.onclick = () => show(board[b.dataset.r]));
  }
  function show(r) {
    const q = "Wer oder was bin ich?";
    $("#stage").innerHTML = `<div class="rbox" style="--c:${r.c}">
      <div class="head"><h2>Rätsel ${r.l}</h2><button class="btn ghost" data-back>Zurück</button></div>
      <p class="q">${esc(r.text)}<b>${q}</b></p>
      <div id="ans"></div>
      <div class="row mid" id="btns">${synth ? `<button class="btn" data-say="${esc(r.text + " " + q)}">Hören</button>` : ""}<button class="btn" data-pics>Bilder zeigen</button><button class="btn" data-ans>Antwort zeigen</button></div></div>`;
    $("[data-back]").onclick = overview;
    $("[data-back]").focus({ preventScroll: true });
    const answer = right => {
      r.done = true;
      $("#ans").innerHTML = `<div class="rans">${img(r.pic)}<div>${right ? `<div>Richtig! ${pick(PRAISE)}</div>` : ""}<strong>${esc(r.answer)}</strong> ${sayBtn(r.answer)}</div></div>`;
      $("[data-pics]").remove(); $("[data-ans]").remove();
      $("#btns").insertAdjacentHTML("beforeend", `<button class="btn" data-next>Weiter</button>`);
      $("[data-next]").onclick = overview; $("[data-next]").focus({ preventScroll: true });
    };
    $("[data-ans]").onclick = () => answer(false);
    $("[data-pics]").onclick = () => {
      $("[data-pics]").disabled = true;
      const others = shuffle(all.filter(x => x[1] !== r.pic)).slice(0, 3).map(x => x[1]);
      $("#ans").innerHTML = `<div class="pics">${shuffle([r.pic, ...others]).map((p, i) => `<button data-p="${p}" aria-label="Bild ${i + 1} ${p}">${img(p)}</button>`).join("")}</div>`;
      $$("[data-p]").forEach(b => b.onclick = () => { if (b.dataset.p === r.pic) answer(true); else { b.classList.add("no"); b.disabled = true; } });
    };
  }
  overview();
}

/* =================== Pusteblume: a wrong letter blows a seed away =================== */
const SEEDS = 9;
function flowerSVG() {
  const at = (i, n, r) => { const a = i * 2 * Math.PI / n - Math.PI / 2; return [100 + r * Math.cos(a), 90 + r * Math.sin(a), Math.cos(a), Math.sin(a)]; };
  let seeds = "", petals = "";
  for (let i = 0; i < SEEDS; i++) {
    const [x, y, cx, cy] = at(i, SEEDS, 46);
    let fluff = `<line x1="${100 + 10 * cx}" y1="${90 + 10 * cy}" x2="${x}" y2="${y}"/>`;
    for (let k = -3; k <= 3; k++) { const a = Math.atan2(cy, cx) + k * 0.36; fluff += `<line x1="${x}" y1="${y}" x2="${x + 20 * Math.cos(a)}" y2="${y + 20 * Math.sin(a)}"/>`; }
    seeds += `<g class="seed fl" style="--dx:${Math.round(cx * 70 + 60)}px;--dy:${Math.round(cy * 40 - 120)}px">${fluff}</g>`;
  }
  for (let i = 0; i < 24; i++) petals += `<ellipse cx="100" cy="64" rx="6" ry="22" fill="${i % 2 ? "#ffce00" : "#f5b000"}" transform="rotate(${i * 15} 100 90)"/>`;
  return `<svg viewBox="0 0 200 262" role="img" aria-label="Pusteblume" style="overflow:visible"><path class="leaf" d="M100 255C70 250 40 235 25 205c30 5 60 20 75 50zM100 255c30-5 60-20 75-50-30 5-60 20-75 50z"/>
    <path class="stem" d="M100 255V200"/><g class="flower-top"><path class="stem" d="M100 200V98"/>${seeds}<g class="bloom">${petals}</g><circle cx="100" cy="90" r="11" fill="#9a6b1f"/></g></svg>`;
}
function hunt() {
  const isL = c => /[a-zäöüß]/i.test(c);
  const words = pool().filter(w => w.clue && w.word.length > 2 && w.word.length < 20);
  if (!words.length) return tooFew();
  const w = fresh("hunt", words)[0], need = new Set([...w.word.toLowerCase()].filter(isL)), tried = new Set();
  seen("hunt", w);
  let gone = 0, over = false;
  const lvl = LEVELS.find(l => l.id === w.lvl).title;
  $("#stage").innerHTML = headHTML(`<h2>Pusteblume</h2>`, `<button class="btn ghost" id="tip">Tipp</button><button class="btn ghost" data-new>Neues Wort</button>`) +
    `<div class="hunt"><div class="flower">${flowerSVG()}</div><div>
      <p class="muted" style="text-align:center;margin:0">${lvl}: ${esc(w.topic)}</p>
      <div class="clue" id="clue"></div><div class="slots" id="slots"></div>
      <div class="msg" id="msg" role="status"></div><div class="abc" id="abc"></div><div id="end"></div></div></div>`;
  $("[data-new]").onclick = start;
  $("#tip").onclick = () => { $("#clue").innerHTML = clueHTML(w.clue); $("#tip").disabled = true; };
  function paint() {
    $("#slots").innerHTML = (w.art ? `<span class="art">${w.art}</span>` : "") + w.word.split(" ").map(x => `<div class="wd">${[...x].map(c => {
      const ok = !isL(c) || tried.has(c.toLowerCase());
      return `<div class="slot ${isL(c) ? "" : "sym"} ${over && !ok ? "lost" : ""}">${ok || over ? esc(c) : ""}</div>`; }).join("")}</div>`).join("");
    $("#abc").innerHTML = [..."abcdefghijklmnopqrstuvwxyzäöüß"].map(c => {
      const st = tried.has(c) ? (need.has(c) ? "hit" : "miss") : "";
      return `<button class="key ${st}" data-h="${c}" ${st ? "disabled" : ""}>${c}</button>`; }).join("");
  }
  function guess(c) {
    if (over || tried.has(c)) return;
    tried.add(c);
    if (!need.has(c)) $$(".seed")[gone++].classList.add("fly");
    const won = [...need].every(x => tried.has(x));
    over = won || gone === SEEDS;
    paint();
    if (!over) { $("#msg").textContent = gone ? `Noch ${SEEDS - gone} Samen` : ""; return; }
    $(".flower").classList.add(won ? "won" : "lost");
    $("#abc").hidden = $("#slots").hidden = $("#clue").hidden = true; $("#tip").disabled = true;
    $("#msg").className = "msg " + (won ? "good" : ""); $("#msg").textContent = won ? pick(PRAISE) : "Schade! Das Wort ist:";
    $("#end").innerHTML = `<div class="reveal ${won ? "" : "bad"}">${isPic(w.clue) ? img(w.clue) : ""}<div class="w">${esc(withPlural(w))}</div>${isPic(w.clue) ? "" : `<div>${esc(w.clue)}</div>`}
      <div class="row mid">${sayBtn(withPlural(w))}<button class="btn" data-next>Weiter</button></div></div>`;
    $("[data-next]").onclick = start; $("[data-next]").focus({ preventScroll: true });
  }
  paint();
  $("#abc").onclick = e => { const b = e.target.closest("[data-h]"); if (b) guess(b.dataset.h); };
  keys = e => { const c = e.key.toLowerCase(); if (c.length === 1 && isL(c)) { guess(c); e.preventDefault(); } };
}

/* =================== Wortsuche: find the words in a square of letters =================== */
function search() {
  const N = 10, up = w => w.word.replace(/ß/g, "ẞ").toUpperCase().replace(/ẞ/g, "ß");
  const words = fresh("search", pool().filter(w => w.clue && /^[a-zäöüß]{3,9}$/i.test(w.word)));
  const steps = state.levels.some(l => l !== "a0") ? [[0, 1], [1, 0], [1, 1]] : [[0, 1], [1, 0]];   // A0: only across and down
  const grid = Array.from({ length: N }, () => Array(N).fill("")), hidden = [];
  for (const w of words) {
    if (hidden.length === 7) break;
    const t = up(w);
    if (hidden.some(h => h.t.includes(t) || t.includes(h.t) || h.w.clue === w.clue)) continue;
    for (let k = 0; k < 60; k++) {
      const [dr, dc] = pick(steps), r = Math.floor(Math.random() * (N - dr * (t.length - 1))), c = Math.floor(Math.random() * (N - dc * (t.length - 1)));
      const at = [...t].map((ch, i) => [r + dr * i, c + dc * i, ch]);
      if (at.some(([y, x, ch]) => grid[y][x] && grid[y][x] !== ch)) continue;
      at.forEach(([y, x, ch]) => { grid[y][x] = ch; });
      seen("search", w);
      hidden.push({ w, t, cells: at.map(([y, x]) => y * N + x), found: false });
      break;
    }
  }
  if (hidden.length < 3) return tooFew();
  const flat = grid.flat().map(ch => ch || pick([..."ABDEFGHIKLMNOPRSTUWZÄÖÜ"]));
  $("#stage").innerHTML = headHTML(`<h2>Wortsuche</h2>`, `<button class="chip" id="help" aria-pressed="false">Wörter zeigen</button><button class="btn ghost" data-new>Neue Wörter</button>`) +
    `<p style="margin:0 0 14px">Tippe auf den ersten und auf den letzten Buchstaben.</p>
     <div class="ws-wrap"><div class="ws">${flat.map((ch, i) => `<button class="wc" data-i="${i}" aria-label="${ch}, Zeile ${Math.floor(i / N) + 1}, Spalte ${i % N + 1}">${ch}</button>`).join("")}</div>
     <div><ul class="ws-list"></ul><div class="msg" id="msg" role="status"></div><div class="row mid" id="end"></div></div></div>`;
  $("[data-new]").onclick = start;
  const cells = $$(".wc");
  let first = -1, help = false;
  /* The pictures are drawn once; later only the words change, so nothing flickers. */
  $(".ws-list").innerHTML = hidden.map(h => `<li>${isPic(h.w.clue) ? img(h.w.clue, "Bild") : ""}<span>${isPic(h.w.clue) ? "" : `<span>${esc(h.w.clue)}</span><br>`}<b></b></span></li>`).join("");
  const list = () => $$(".ws-list li").forEach((li, i) => {
    const h = hidden[i];
    li.className = h.found ? "got" : "";
    $("b", li).textContent = h.found || help ? h.w.full : isPic(h.w.clue) ? "?" : "";
  });
  list();
  $("#help").onclick = () => { help = !help; $("#help").setAttribute("aria-pressed", help); list(); };
  function mark(i) { if (first >= 0) cells[first].classList.remove("sel"); first = i; if (i >= 0) cells[i].classList.add("sel"); }
  function end(i) {
    const h = hidden.find(x => { const a = x.cells[0], z = x.cells[x.cells.length - 1]; return (a === first && z === i) || (a === i && z === first); });
    mark(-1);
    if (!h) { $("#msg").className = "msg bad"; $("#msg").textContent = "Das ist kein Wort aus der Liste."; return; }
    if (h.found) return;
    h.found = true; h.cells.forEach(c => cells[c].classList.add("found")); list(); speak(h.w.full);
    $("#msg").className = "msg good"; $("#msg").textContent = h.w.full;
    if (hidden.every(x => x.found)) {
      $("#msg").textContent = `${pick(PRAISE)} Du hast alle Wörter.`;
      $("#end").innerHTML = `<button class="btn">Noch einmal</button>`; $("#end button").onclick = start;
    }
  }
  /* Tap two letters, or drag from the first to the last one. */
  let down = -1;
  const cellAt = e => { const el = document.elementFromPoint(e.clientX, e.clientY), b = el && el.closest(".wc"); return b ? +b.dataset.i : -1; };
  $(".ws").onpointerdown = e => { down = cellAt(e); };
  $(".ws").onpointerup = e => { const z = cellAt(e); if (down >= 0 && z >= 0 && z !== down) { mark(down); end(z); } down = -1; };
  $(".ws").onclick = e => { const b = e.target.closest(".wc"); if (!b) return; const i = +b.dataset.i; if (first < 0) mark(i); else if (first === i) mark(-1); else end(i); };
}

/* ---------- Word groups ---------- */
const GROUP_LISTS = Object.fromEntries(Object.entries(GROUPS_DE).map(([lvl, text]) => [lvl, text.trim().split("\n").map(l => {
  const i = l.indexOf("=");
  return { name: l.slice(0, i).trim(), words: l.slice(i + 1).split(",").map(w => w.trim()) };
})]));
const picOf = full => { const c = CLUE.get(full) || CLUE.get(full.replace(/^(der|die|das) /, "")) || ""; return isPic(c) ? c : ""; };

/* =================== Was passt nicht? =================== */
function odd() {
  const ROUNDS = 10;
  let n = 0, points = 0, last = "";
  function next() {
    if (n === ROUNDS) {
      $("#stage").innerHTML = headHTML(`<h2>Was passt nicht?</h2>`, "") + `<div class="reveal"><div class="w">${points} von ${ROUNDS} richtig</div><div>${points > 6 ? pick(PRAISE) : "Gut geübt! Probier es noch einmal."}</div><button class="btn" data-go>Noch einmal</button></div>`;
      $("[data-go]").onclick = start; $("[data-go]").focus({ preventScroll: true });
      return;
    }
    const all = GROUP_LISTS[pick(state.levels)], main = pick(all.filter(g => g.name !== last)), other = pick(all.filter(g => g !== main));
    last = main.name; n++;
    const wrong = pick(other.words), four = shuffle([...shuffle(main.words).slice(0, 3), wrong]);
    $("#stage").innerHTML = headHTML(`<h2>Was passt nicht?</h2>`, `<span>${n} von ${ROUNDS}</span><span>Punkte: ${points}</span>`) +
      `<div class="odd">${four.map(w => `<button data-w="${esc(w)}">${picOf(w) ? img(picOf(w)) : ""}<b>${esc(w)}</b></button>`).join("")}</div><div class="msg" id="msg" role="status"></div><div class="row mid" id="end"></div>`;
    $$("[data-w]").forEach(b => b.onclick = () => {
      const ok = b.dataset.w === wrong;
      if (ok) points++;
      $$("[data-w]").forEach(x => { x.disabled = true; x.classList.add(x.dataset.w === wrong ? "yes" : "rest"); });
      if (!ok) b.classList.add("no");
      $("#msg").className = "msg " + (ok ? "good" : "bad");
      $("#msg").innerHTML = `${ok ? "Richtig!" : `Richtig ist: ${esc(wrong)}.`}<br><span style="color:var(--ink);font-weight:400">Die anderen Wörter gehören zum Thema <b>${esc(main.name)}</b>.</span>`;
      $("#end").innerHTML = `<button class="btn">Weiter</button>`; $("#end button").onclick = next; $("#end button").focus({ preventScroll: true });
    });
  }
  next();
}

/* =================== Fang den Biber! =================== */
function beaver() {
  const SECS = 45, HOLES = 6, all = GROUP_LISTS[pick(state.levels)], main = pick(all);
  const rest = all.filter(g => g !== main).flatMap(g => g.words);
  const missed = new Set();
  let points = 0, bag = [];
  $("#stage").innerHTML = headHTML(`<h2>Fang den Biber!</h2>`, `<span id="pts">Punkte: 0</span><span class="timer" id="time">${SECS} s</span>`) +
    `<p class="bv-t">Thema: <b>${esc(main.name)}</b></p>
     <div class="noun" id="intro"><p style="margin:0">Tippe nur auf Biber mit einem Wort zum Thema <b>${esc(main.name)}</b>.<br>Richtig: 1 Punkt mehr. Falsch: 1 Punkt weniger.</p><div class="row mid"><button class="btn" data-go>Start</button><button class="btn ghost" data-new>Anderes Thema</button></div></div>
     <div class="holes" hidden>${`<div class="hole"><span class="pit"></span><button class="bv" tabindex="-1">${img("🦫")}<b></b></button><span class="lip"></span></div>`.repeat(HOLES)}</div><div id="end"></div>`;
  $("[data-new]").onclick = start;
  const bvs = $$(".bv");
  const word = good => { if (!good) return pick(rest); if (!bag.length) bag = shuffle(main.words); return bag.pop(); };
  function pop() {
    const free = bvs.filter(b => !b.dataset.busy);
    if (!free.length) return;
    const b = pick(free), good = Math.random() < 0.55, w = word(good);
    if (bvs.some(x => x.dataset.busy && x.dataset.w === w)) return;
    b.className = "bv up"; b.dataset.busy = "1"; b.dataset.w = w; b.tabIndex = 0; $("b", b).textContent = w;
    let hit = false;
    b.onclick = () => {
      if (hit || !b.classList.contains("up")) return;
      hit = true; points += good ? 1 : -1; if (points < 0) points = 0;
      b.classList.add(good ? "hit" : "bad"); $("#pts").textContent = `Punkte: ${points}`;
      clearTimeout(away); setTimeout(down, 450);
    };
    const down = () => { if (!b.isConnected) return; b.classList.remove("up"); b.tabIndex = -1; setTimeout(() => { delete b.dataset.busy; }, 300); };
    const away = setTimeout(() => { if (good && !hit) missed.add(w); down(); }, 2800);
  }
  $("[data-go]").onclick = () => {
    $("#intro").hidden = true; $(".holes").hidden = false;
    const stop = Date.now() + SECS * 1000; let nextPop = 0;
    pop();
    clock = setInterval(() => {
      const left = Math.max(0, Math.ceil((stop - Date.now()) / 1000));
      $("#time").textContent = `${left} s`;
      if (!left) {
        clearInterval(clock); $(".holes").hidden = true;
        $("#end").innerHTML = `<div class="reveal"><div class="w">Punkte: ${points}</div><div>${points > 7 ? pick(PRAISE) : "Gut geübt!"}</div><button class="btn" data-go2>Noch einmal</button></div>
          <p style="text-align:center;margin:18px 0 0">Alle Wörter zum Thema ${esc(main.name)}:</p><ul class="list">${main.words.map(w => `<li style="background:${missed.has(w) ? "#b8332b" : "#1b7d43"}">${esc(w)}</li>`).join("")}</ul>${missed.size ? `<p class="muted small" style="text-align:center">Rot: Diese Biber waren zu schnell für dich.</p>` : ""}`;
        $("[data-go2]").onclick = start;
      } else if (++nextPop % 5 === 0) pop();
    }, 200);
  };
}

/* =================== Buchstabieren =================== */
const LETTER_NAME = { "ß": "Eszett", "y": "Ypsilon" };          // the voice says the other letters by itself
const letterName = c => LETTER_NAME[c.toLowerCase()] || c.toUpperCase();
const NUMBERS = { a0: [0, 20], a1: [21, 100], a2: [101, 999] };
const plainWord = s => s.toLowerCase().replace(/ae/g, "ä").replace(/oe/g, "ö").replace(/ue/g, "ü");
function spell() {
  const MODES = [["letters", "Buchstaben"], ["numbers", "Zahlen"], ["words", "Wörter"]];
  const ROUNDS = 10;
  let n = 0, points = 0, cur;
  const list = fresh("spell", pool0().filter(w => /^[a-zäöüß]{3,9}$/i.test(w.word)));
  let bag = [];
  function pool0() { return WORDS.filter(w => state.levels.includes(w.lvl) && w.clue); }
  function make() {
    if (state.sb === "numbers") {
      const [a, b] = NUMBERS[pick(state.levels)], v = String(a + Math.floor(Math.random() * (b - a + 1)));
      return cur && cur.answer === v ? make() : { answer: v, say: [v] };
    }
    if (state.sb === "words") { const w = list[n % list.length]; seen("spell", w); return { answer: w.word, w, say: [...w.word].map(letterName) }; }
    if (!bag.length) bag = shuffle([..."abcdefghijklmnopqrstuvwxyzäöüß"]);
    const c = bag.pop();
    return { answer: c, say: [letterName(c)] };
  }
  const play = () => speak(...cur.say);
  $("#stage").innerHTML = headHTML(`<h2>Buchstabieren</h2>`, MODES.map(([id, t]) => `<button class="chip" data-sb="${id}" aria-pressed="${state.sb === id}">${t}</button>`).join("")) +
    `<p class="warn" id="novoice" ${noVoice() ? "" : "hidden"}>Dein Gerät hat keine deutsche Stimme. Nimm bitte ein anderes Spiel oder ein anderes Gerät.</p><div class="sb" id="sb"></div>`;
  $$("[data-sb]").forEach(b => b.onclick = () => { state.sb = b.dataset.sb; start(); });
  $("#sb").innerHTML = `<p>${{ letters: "Du hörst einen Buchstaben. Schreib ihn.", numbers: "Du hörst eine Zahl. Schreib sie mit Ziffern, zum Beispiel 12.", words: "Du hörst Buchstaben. Schreib das Wort." }[state.sb]}</p><button class="btn" data-go>Start</button>`;
  $("[data-go]").onclick = next;
  function next() {
    if (n === ROUNDS) {
      $("#sb").innerHTML = `<div class="reveal" style="background:none;padding:0"><div class="w">${points} von ${ROUNDS} richtig</div><div>${points > 6 ? pick(PRAISE) : "Gut geübt! Probier es noch einmal."}</div><button class="btn" data-go>Noch einmal</button></div>`;
      $("[data-go]").onclick = start; $("[data-go]").focus({ preventScroll: true });
      return;
    }
    cur = make(); n++;
    $("#sb").innerHTML = `<p style="margin-top:0">${n} von ${ROUNDS}</p><button class="say big" id="play" aria-label="Hören">${SPEAKER}</button>
      <form><input aria-label="Schreib, was du hörst" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" ${state.sb === "numbers" ? `inputmode="numeric" maxlength="4"` : `maxlength="${state.sb === "letters" ? 2 : 14}"`}><button class="btn" id="check">Prüfen</button></form>
      ${state.sb === "numbers" ? "" : `<div class="row mid" style="margin-top:10px" id="uml">${[..."äöüß"].map(c => `<button class="key" data-u="${c}">${c}</button>`).join("")}</div>`}
      <div class="msg" id="msg" role="status"></div>`;
    $("#play").onclick = () => { play(); $("#sb input").focus(); };
    $$("[data-u]").forEach(b => b.onclick = () => {
      const i = $("#sb input"), a = i.selectionStart, z = i.selectionEnd;
      if (i.readOnly) return;
      i.setRangeText(b.dataset.u, a, z, "end"); i.focus();
    });
    $("#sb form").onsubmit = check;
    $("#sb input").focus({ preventScroll: true });
    play();
  }
  function check(e) {
    e.preventDefault();
    const i = $("#sb input"), v = i.value.trim();
    if (i.readOnly) return next();
    if (!v) return;
    const a = cur.answer, same = v.toLowerCase() === a.toLowerCase(), alt = plainWord(v) === plainWord(a) || v.toLowerCase() === a.toLowerCase().replace(/ß/g, "ss");
    const small = same && state.sb === "words" && a[0] !== a[0].toLowerCase() && v[0] !== a[0];
    const ok = same || alt;
    if (ok) points++;
    i.readOnly = true;
    $("#msg").className = "msg " + (ok ? "good" : "bad");
    const show = cur.w ? cur.w.full : state.sb === "letters" ? (a === "ß" ? a : a.toUpperCase() + " " + a) : a;
    $("#msg").innerHTML = (small ? "Fast richtig! Schreib das Wort groß: " : ok ? "Richtig! " : "Richtig ist: ") + `<b>${esc(show)}</b>` +
      (cur.w && isPic(cur.w.clue) ? `<br><img src="${picFile(cur.w.clue)}" alt="" width="64" height="64">` : "");
    if (cur.w) speak(cur.w.full);
    $("#check").textContent = "Weiter"; $("#check").focus({ preventScroll: true });
  }
}

/* =================== der, die, das =================== */
const TWO_ARTICLES = ["Kaugummi", "Bonbon", "Link", "App", "Poster"];   // dictionaries allow two articles here
function article() {
  const SECS = 60;
  const words = fresh("article", pool().filter(w => w.art && !w.onlyPl && !TWO_ARTICLES.includes(w.word)));
  if (words.length < 6) return tooFew();
  const key = "de-spiele-rekord", id = state.levels.join("+") + (state.topic ? "|" + state.topic : "");
  const best = store.get(key, {})[id] || 0;
  let i = 0, points = 0, left = SECS, on = false, wait = false;
  const wrong = new Map();
  $("#stage").innerHTML = headHTML(`<h2>der, die, das</h2>`, `<span id="pts">Punkte: 0</span><span class="timer" id="time">${SECS} s</span>`) +
    `<div class="noun" id="noun"><p style="margin:0">Du hast 60 Sekunden. Wähle den Artikel.</p><button class="btn" data-go>Start</button>${best ? `<span class="muted small">Rekord auf diesem Gerät: ${best}</span>` : ""}</div>
     <div class="arts">${["der", "die", "das"].map(a => `<button class="${a}" data-a="${a}" disabled>${a}</button>`).join("")}</div>
     <div id="end"></div>`;
  function show() { const w = words[i % words.length]; seen("article", w); $("#noun").className = "noun"; $("#noun").innerHTML = `${isPic(w.clue) ? img(w.clue) : ""}<div class="w">${esc(w.word)}</div>`; }
  function answer(a) {
    if (!on || wait) return;
    const w = words[i % words.length], ok = a === w.art;
    if (ok) { points++; $("#pts").textContent = `Punkte: ${points}`; } else wrong.set(w.full, w);
    $("#noun").classList.add(ok ? "ok" : "no"); $("#noun .w").textContent = w.full;
    wait = true;
    setTimeout(() => { wait = false; if (on) { i++; show(); } }, ok ? 450 : 1500);
  }
  function finish() {
    on = false; clearInterval(clock);
    $$("[data-a]").forEach(b => b.disabled = true);
    if (points > best) store.set(key, Object.assign(store.get(key, {}), { [id]: points }));
    $("#noun").className = "noun ok";
    $("#noun").innerHTML = `<div class="w">Punkte: ${points}</div><div>${points > best && best ? "Neuer Rekord!" : points > 9 ? pick(PRAISE) : "Gut geübt!"}</div><button class="btn" data-go>Noch einmal</button>`;
    $("[data-go]").onclick = start; 
    if (wrong.size) $("#end").innerHTML = `<p style="text-align:center;margin:18px 0 0">Diese Wörter kannst du noch üben:</p><ul class="list">${[...wrong.values()].map(w => `<li class="${w.art}">${esc(w.full)}</li>`).join("")}</ul>`;
  }
  $("[data-go]").onclick = () => {
    on = true; $$("[data-a]").forEach(b => { b.disabled = false; b.onclick = () => answer(b.dataset.a); });
    show();
    const stop = Date.now() + SECS * 1000;
    clock = setInterval(() => { left = Math.max(0, Math.ceil((stop - Date.now()) / 1000)); $("#time").textContent = `${left} s`; if (!left) finish(); }, 200);
  };
}

/* =================== Dreh die Karte um! =================== */
function cards() {
  let order = shuffle(fromLevels(CARDS)), pos = 0;
  const one = state.view === "one", bold = t => esc(t).replace(/\*(.+?)\*/g, "<b>$1</b>");
  $("#stage").innerHTML = headHTML(`<h2>Dreh die Karte um!</h2>`, `<button class="chip" data-v="all" aria-pressed="${!one}">Alle Karten</button><button class="chip" data-v="one" aria-pressed="${one}">Eine Karte</button><button class="btn ghost" id="mix">Mischen</button>`) +
    `<p style="margin:0 0 14px">Lies die Frage und antworte. Dreh dann die Karte um. Dort steht ein Beispiel.</p><div id="deck"></div>`;
  $$("[data-v]").forEach(b => b.onclick = () => { state.view = b.dataset.v; start(); });
  const col = new Map(order.map((c, i) => [c, COLOURS[i % COLOURS.length]]));
  const tile = c => {
    const side = (cls, text, pic) => `<span class="side ${cls}">${scene(pic)}<span class="ftx ${text.length > 44 ? "long" : ""}"><span>${bold(text)}</span></span></span>`;
    return `<button class="ftile" style="--c:${col.get(c)}" aria-label="${esc(c[0])}" data-back="${esc(c[1].replace(/\*/g, ""))}"><span class="fin">${side("fr", c[0], c[2])}${side("bk", c[1], c[3])}</span></button>`;
  };
  function paint() {
    if (!one) { $("#deck").className = "fgrid"; $("#deck").innerHTML = order.map(tile).join(""); return; }
    $("#deck").className = "one";
    $("#deck").innerHTML = `${tile(order[pos])}<div class="row mid" style="margin-top:14px"><button class="btn ghost" id="prev" ${pos ? "" : "disabled"}>Zurück</button><span>${pos + 1} von ${order.length}</span><button class="btn" id="next" ${pos < order.length - 1 ? "" : "disabled"}>Weiter</button></div>`;
    $("#prev").onclick = () => { pos--; paint(); }; $("#next").onclick = () => { pos++; paint(); };
  }
  $("#deck").onclick = e => {
    const b = e.target.closest(".ftile"); if (!b) return;
    const other = b.dataset.back; b.dataset.back = b.getAttribute("aria-label"); b.setAttribute("aria-label", other);
    b.classList.toggle("on");
  };
  $("#mix").onclick = () => { order = shuffle(order); pos = 0; paint(); };
  paint();
  if (one) keys = e => { const b = { ArrowRight: "#next", ArrowLeft: "#prev" }[e.key]; if (b && !$(b).disabled) { $(b).click(); e.preventDefault(); } };
}

start();
