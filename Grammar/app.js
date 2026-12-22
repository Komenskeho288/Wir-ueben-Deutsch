/* Baue den Satz. You don't need to change anything in this file.
   Sentences are in the sets folder; other translation languages go in the lang folder. */
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const rand = n => Math.floor(Math.random() * n);
const pick = a => a[rand(a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rand(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/* All school sites share one address, so every saved setting starts with "de-". */
const KEY = "de-grammar-settings", BEST = "de-grammar-best";
const store = { get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
                set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

const TEXT = {
  word: ["Super!", "Toll!", "Genau!", "Richtig!", "Klasse!", "Sehr gut!", "Stark!"],
  wrong: ["Fast! Richtig ist „%“.", "Leider nicht. Richtig ist „%“.", "Oh! Richtig ist „%“."],
  perfect: ["Perfekt! Alles richtig!", "Wunderbar! Der Satz ist fertig.", "Spitze! Kein Fehler!", "Fantastisch!", "Du bist ein Profi!"],
  good: ["Gut gemacht!", "Nicht schlecht!", "Fast perfekt!"],
  low: ["Weiter so!", "Übung macht den Meister!", "Der nächste Satz wird besser!"],
  time: "Die Zeit ist um. Die grauen Wörter sind richtig.",
  end: [[90, "Fantastisch!"], [70, "Sehr gut!"], [50, "Gut gemacht!"], [0, "Übung macht den Meister!"]]
};

/* ---------- Sentences ----------
   Czech = German. {a|b|c} straight after a word are its wrong options; a word without { } is given.
   _ joins words into one box. */
function parse(text) {
  const sets = [];
  text.split("\n").forEach(line => {
    line = line.trim();
    if (line.startsWith("##")) { sets.push({ title: line.slice(2).trim(), s: [] }); return; }
    const i = line.indexOf(" = ");
    if (i < 0 || line.startsWith("#") || !sets.length) return;
    const words = line.slice(i + 3).trim().match(/[^\s{]+\{[^}]*\}|\S+/g).map(p => {
      if (/^[.,?!]$/.test(p)) return { p };
      const m = p.match(/^(.+?)\{(.+)\}$/);
      return m ? { ok: m[1].replace(/_/g, " "), wrong: m[2].split("|").map(x => x.trim()) } : { ok: p.replace(/_/g, " ") };
    });
    const de = words.map(w => w.p || " " + w.ok).join("").trim();
    sets[sets.length - 1].s.push({ cs: line.slice(0, i).trim(), de, words, set: sets[sets.length - 1].title });
  });
  return sets;
}
const LEVELS = GRAMMAR.map(l => ({ id: l.id, title: l.title, sets: parse(l.sentences) }));

/* ---------- Translation languages ----------
   To add one: put a file in the lang folder (see README.md) and a line here. */
const LANGS = [{ code: "cs", own: "Čeština" }];
const prompts = {};
const promptOf = s => (state.lang !== "cs" && (prompts[state.lang] || {})[s.de]) || s.cs;
const promptLang = s => promptOf(s) === s.cs ? "cs" : state.lang;
function loadLang(code, then) {
  if (code === "cs" || prompts[code]) return then();
  const tag = document.createElement("script");
  tag.src = `lang/${code}.js`;
  tag.onload = () => {
    prompts[code] = {};
    (GRAMMAR_LANG[code] || "").split("\n").forEach(line => { const i = line.indexOf(" = "); if (i > 0) prompts[code][line.slice(0, i).trim()] = line.slice(i + 3).trim(); });
    then();
  };
  tag.onerror = () => { state.lang = "cs"; then(); };
  document.head.appendChild(tag);
}

/* ---------- Start ---------- */
const state = Object.assign({ level: LEVELS[0].id, off: [], size: 10, limit: 90, timed: true, lang: "cs" }, store.get(KEY, {}));
if (!LEVELS.some(l => l.id === state.level)) state.level = LEVELS[0].id;
if (!LANGS.some(l => l.code === state.lang)) state.lang = "cs";
const save = () => store.set(KEY, state);
const level = () => LEVELS.find(l => l.id === state.level);
/* "off" keeps the sets a student switched off, so new sets start switched on. */
const setKey = s => state.level + ":" + s.title;
const isOn = s => !state.off.includes(setKey(s));
const pool = () => level().sets.filter(isOn).flatMap(s => s.s);
const count = n => n === 1 ? "1 Satz" : `${n} Sätze`;

function drawSetup() {
  const n = pool().length, size = Math.min(state.size, n);
  $("levels").innerHTML = LEVELS.map(l => `<button class="chip" data-l="${l.id}" aria-pressed="${l.id === state.level}">${esc(l.title)}<span class="n">${l.sets.reduce((a, s) => a + s.s.length, 0)}</span></button>`).join("");
  $("sets").innerHTML = level().sets.map((s, i) => `<label class="set"><input type="checkbox" data-i="${i}" ${isOn(s) ? "checked" : ""}><span class="num">${i + 1}</span><span>${esc(s.title)}</span></label>`).join("");
  $("info").textContent = n ? `Das sind ${count(n)}.` : "Wähle mindestens ein Thema.";
  $("size").max = Math.max(1, n); $("size").value = size; $("size").disabled = !n; $("size-v").textContent = size;
  $("limit").value = state.limit; $("limit").style.opacity = state.timed ? 1 : 0.45;
  $("limit-v").textContent = state.timed ? state.limit + " Sekunden" : "ohne Zeit";
  $("notime").setAttribute("aria-pressed", !state.timed);
  $("go").disabled = !n;
  const b = store.get(BEST, {})[state.level];
  $("best").textContent = b ? `Dein bestes Ergebnis (${level().title}): ${b} %` : "";
}
function show(id) { ["setup", "play", "done"].forEach(x => { $(x).hidden = x !== id; }); }
function changed() { save(); drawSetup(); }
$("levels").onclick = e => { const b = e.target.closest("button"); if (!b) return; state.level = b.dataset.l; changed(); $("levels").querySelector(`[data-l="${state.level}"]`).focus(); };
$("sets").onchange = e => {
  const i = e.target.dataset.i, k = setKey(level().sets[i]);
  state.off = e.target.checked ? state.off.filter(x => x !== k) : [...state.off, k];
  changed(); $("sets").querySelector(`[data-i="${i}"]`).focus();
};
const others = () => state.off.filter(k => !k.startsWith(state.level + ":"));
$("all").onclick = () => { state.off = others(); changed(); };
$("none").onclick = () => { state.off = [...others(), ...level().sets.map(setKey)]; changed(); };
$("size").oninput = e => { state.size = +e.target.value; $("size-v").textContent = state.size; save(); };
$("limit").oninput = e => { state.limit = +e.target.value; state.timed = true; changed(); };
$("notime").onclick = () => { state.timed = !state.timed; changed(); };
$("langbox").hidden = LANGS.length < 2;
$("lang").innerHTML = LANGS.map(l => `<option value="${l.code}" ${l.code === state.lang ? "selected" : ""}>${esc(l.own)}</option>`).join("");
$("lang").onchange = e => { state.lang = e.target.value; loadLang(state.lang, () => { save(); if (run && !$("play").hidden) drawPrompt(); }); };

/* ---------- Exercise ---------- */
let run = null;                       // the round: list, i, boxes, active, left, ...
const now = () => run.list[run.i];
const isBox = b => b.st !== "given" && b.st !== "punct";

function start() {
  const list = shuffle(pool()).slice(0, state.size);
  if (!list.length) return;
  if (run) clearInterval(run.tick);
  run = { list, i: 0, right: 0, total: 0, inTime: 0, log: [], timed: state.timed, limit: state.limit };
  $("p-level").textContent = level().title;
  $("timebox").hidden = !run.timed;
  show("play"); load();
}
function drawPrompt() { $("prompt").textContent = promptOf(now()); $("prompt").lang = promptLang(now()); }
function load() {
  run.boxes = now().words.map(w => w.p ? { st: "punct" } : w.wrong ? { st: "empty", opts: shuffle([w.ok, ...w.wrong]) } : { st: "given" });
  run.over = false; run.left = run.limit; run.active = run.boxes.findIndex(b => b.st === "empty");
  $("p-count").textContent = `Satz ${run.i + 1} von ${run.list.length}`;
  $("p-set").textContent = now().set;
  $("msg").textContent = ""; $("msg").className = "msg"; $("next").hidden = true; $("hint").hidden = false; $("pause").hidden = false;
  drawPrompt(); setPause(false); drawTime(); draw();
  clearInterval(run.tick);
  if (run.timed) { let last = Date.now(); run.tick = setInterval(() => { const t = Date.now(); if (!run.paused) { run.left -= (t - last) / 1000; if (run.left <= 0) { run.left = 0; finish(false); } drawTime(); } last = t; }, 250); }
}
function draw() {
  $("strip").innerHTML = now().words.map((w, i) => {
    const b = run.boxes[i];
    if (b.st === "punct") return `<span class="punct">${esc(w.p)}</span>`;
    if (b.st === "empty") return `<button class="slot${i === run.active ? " active" : ""}" data-i="${i}" aria-label="Leeres Feld">&nbsp;</button>`;
    return `<span class="slot ${b.st}">${esc(w.ok)}${b.st === "bad" ? `<s>${esc(b.pick)}</s>` : ""}</span>`;
  }).join("");
  $("p-score").textContent = "Richtig: " + run.right;
  $("opts").innerHTML = run.active < 0 ? "" : run.boxes[run.active].opts.map(o => `<button data-o="${esc(o)}">${esc(o)}</button>`).join("");
}
function drawTime() {
  $("left").textContent = `Noch ${Math.ceil(run.left)} Sekunden`;
  $("fill").style.width = run.left / run.limit * 100 + "%";
  $("fill").classList.toggle("low", run.left <= 10);
}
function setPause(p) {
  run.paused = p;
  $("pause").textContent = p ? "Weiter" : "Pause";
  $("strip").style.filter = $("prompt").style.filter = p ? "blur(7px)" : "";
  $("opts").style.visibility = p ? "hidden" : "";
}
function message(text, good) { $("msg").textContent = text; $("msg").className = "msg " + (good ? "ok" : "bad"); }
function answer(o) {
  const w = now().words[run.active], b = run.boxes[run.active], good = o === w.ok;
  b.st = good ? "ok" : "bad"; b.pick = o;
  if (good) run.right++;
  message(good ? pick(TEXT.word) : pick(TEXT.wrong).replace("%", w.ok), good);
  const after = run.boxes.findIndex((x, i) => i > run.active && x.st === "empty");
  run.active = after >= 0 ? after : run.boxes.findIndex(x => x.st === "empty");
  if (run.active < 0) finish(true, good ? "" : $("msg").textContent + " "); else draw();
}
function finish(inTime, before = "") {
  run.over = true; run.active = -1; clearInterval(run.tick); setPause(false);
  const boxes = run.boxes.filter(isBox);
  boxes.forEach(b => { if (b.st === "empty") b.st = "miss"; });
  const ok = boxes.filter(b => b.st === "ok").length, share = ok / boxes.length;
  run.total += boxes.length;
  if (inTime) { run.inTime++; message(before + pick(share === 1 ? TEXT.perfect : share >= 0.5 ? TEXT.good : TEXT.low), share >= 0.5); }
  else message(TEXT.time, false);
  run.log.push({ s: now(), ok, n: boxes.length, inTime });
  draw();
  $("hint").hidden = true; $("pause").hidden = true;
  $("next").textContent = run.i === run.list.length - 1 ? "Mein Ergebnis" : "Nächster Satz";
  $("next").hidden = false; $("next").focus();
}
function results() {
  show("done");
  const pct = Math.round(run.right / run.total * 100), best = store.get(BEST, {}), old = best[state.level] || 0;
  if (pct > old) { best[state.level] = pct; store.set(BEST, best); }
  $("pct").textContent = `${level().title} · ${pct} %`;
  $("cheer").textContent = TEXT.end.find(e => pct >= e[0])[1] + (old && pct > old ? " Das ist dein neuer Rekord!" : "");
  $("stats").innerHTML = `<div><b>${run.right} von ${run.total}</b>Wörter richtig</div>` + (run.timed ? `<div><b>${run.inTime} von ${run.list.length}</b>Sätze in der Zeit fertig</div>` : "");
  $("rev").innerHTML = run.log.map(l => `<li><span class="de">${esc(l.s.de)}</span><span class="tag${l.ok === l.n ? " all" : ""}">${l.ok} von ${l.n}</span>${l.inTime ? "" : `<span class="tag">Zeit um</span>`}<span class="tr" lang="${promptLang(l.s)}">${esc(promptOf(l.s))}</span></li>`).join("");
}
$("strip").onclick = e => { const b = e.target.closest("button"); if (b && !run.paused && !run.over) { run.active = +b.dataset.i; draw(); } };
$("opts").onclick = e => { const b = e.target.closest("button"); if (b && !run.paused && !run.over) answer(b.dataset.o); };
document.onkeydown = e => {
  if ($("play").hidden || run.over || run.paused) return;
  const o = run.boxes[run.active].opts[+e.key - 1];
  if (o) answer(o);
};
$("next").onclick = () => { run.i++; if (run.i < run.list.length) load(); else results(); };
$("pause").onclick = () => setPause(!run.paused);
$("go").onclick = $("again").onclick = start;
$("change").onclick = () => { show("setup"); drawSetup(); };
loadLang(state.lang, drawSetup);
