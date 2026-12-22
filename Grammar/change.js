/* Was ändert sich? The page builds every sentence from the lists below. */
const $ = id => document.getElementById(id);
const KEY = "de-grammar-change";
const LEVELS = ["A0", "A1", "A2"];

const WHO = [
  { id: "ich", w: "ich", f: 0, refl: "mich" }, { id: "du", w: "du", f: 1, refl: "dich" },
  { id: "er", w: "er", f: 2, refl: "sich" }, { id: "sie1", w: "sie", f: 2, refl: "sich", sub: "Mia" }, { id: "es", w: "es", f: 2, refl: "sich", sub: "das Kind" },
  { id: "wir", w: "wir", f: 3, refl: "uns" }, { id: "ihr", w: "ihr", f: 4, refl: "euch" },
  { id: "sie2", w: "sie", f: 3, refl: "sich", sub: "Mia und Emil" }, { id: "Sie", w: "Sie", f: 3, refl: "sich", sub: "höflich" }
];
/* f = ich, du, er/sie/es, wir/sie/Sie, ihr. pre = the part that goes to the end. obj = other words, no = the same with a negative.
   part = Partizip, aux = its helper. change = what is special about the forms. */
const VERBS = [
  { lv: "A0", inf: "sein", f: "bin bist ist sind seid", obj: "in Wien", part: "gewesen", aux: "sein", change: "Lern die Formen von „sein“: ich bin, du bist, er ist, wir sind, ihr seid, sie sind." },
  { lv: "A0", inf: "haben", f: "habe hast hat haben habt", obj: "frei", part: "gehabt", aux: "haben", change: "Bei „haben“ fehlt das b: du hast, er hat." },
  { lv: "A0", inf: "spielen", f: "spiele spielst spielt spielen spielt", obj: "Fußball", part: "gespielt", aux: "haben" },
  { lv: "A0", inf: "schwimmen", f: "schwimme schwimmst schwimmt schwimmen schwimmt", part: "geschwommen", aux: "sein" },
  { lv: "A0", inf: "kochen", f: "koche kochst kocht kochen kocht", part: "gekocht", aux: "haben" },
  { lv: "A0", inf: "tanzen", f: "tanze tanzt tanzt tanzen tanzt", part: "getanzt", aux: "haben", change: "Nach z kommt bei „du“ nur -t: du tanzt." },
  { lv: "A1", inf: "arbeiten", f: "arbeite arbeitest arbeitet arbeiten arbeitet", part: "gearbeitet", aux: "haben", change: "Nach t kommt noch ein e: du arbeitest, er arbeitet." },
  { lv: "A1", inf: "essen", f: "esse isst isst essen esst", obj: "Pizza", no: "keine Pizza", part: "gegessen", aux: "haben", change: "Aus e wird i: du isst, er isst." },
  { lv: "A1", inf: "fahren", f: "fahre fährst fährt fahren fahrt", obj: "nach Wien", part: "gefahren", aux: "sein", change: "Aus a wird ä: du fährst, er fährt." },
  { lv: "A1", inf: "aufstehen", f: "stehe stehst steht stehen steht", pre: "auf", obj: "früh", part: "aufgestanden", aux: "sein" },
  { lv: "A1", inf: "fernsehen", f: "sehe siehst sieht sehen seht", pre: "fern", part: "ferngesehen", aux: "haben", change: "Aus e wird ie: du siehst fern, er sieht fern." },
  { lv: "A1", inf: "einkaufen", f: "kaufe kaufst kauft kaufen kauft", pre: "ein", part: "eingekauft", aux: "haben" },
  { lv: "A2", inf: "sich ausruhen", f: "ruhe ruhst ruht ruhen ruht", pre: "aus", refl: true, part: "ausgeruht", aux: "haben" }
];
const formsOf = inf => VERBS.find(v => v.inf === inf).f.split(" ");
const FORMS = [
  { id: "now", lv: "A0", name: "Präsens" },
  { id: "want", lv: "A1", name: "möchten", f: "möchte möchtest möchte möchten möchtet" },
  { id: "must", lv: "A1", name: "müssen", f: "muss musst muss müssen müsst" },
  { id: "can", lv: "A1", name: "können", f: "kann kannst kann können könnt" },
  { id: "past", lv: "A2", name: "Perfekt" }
];
const MODES = [
  { id: "plain", lv: "A0", name: "Aussage" }, { id: "front", lv: "A0", name: "Zeit zuerst" }, { id: "not", lv: "A0", name: "mit nicht" },
  { id: "ask", lv: "A0", name: "Ja/Nein-Frage" }, { id: "when", lv: "A0", name: "Frage mit wann" }, { id: "weil", lv: "A2", name: "mit weil" }
];
const TIMES = [{ w: "heute" }, { w: "am Montag" }, { w: "morgen", not: "past" }, { w: "gestern", only: "past" }, { w: "letzte Woche", only: "past" }];

let st = { lv: "A0", who: "ich", mode: "plain", form: "now", time: "heute", verb: "spielen" };
try { st.lv = LEVELS.find(l => l === localStorage.getItem(KEY)) || "A0"; } catch (e) {}
let before = null;
const allowed = x => LEVELS.indexOf(x.lv) <= LEVELS.indexOf(st.lv);
const timeOk = t => (t.only || st.form) === st.form && t.not !== st.form;

/* Returns the words in order: [text, kind]. */
function build() {
  const who = WHO.find(w => w.id === st.who), v = VERBS.find(x => x.inf === st.verb), form = FORMS.find(f => f.id === st.form);
  const inf = v.inf.replace("sich ", "");
  let finite, tail;
  if (st.form === "now") { finite = v.f.split(" ")[who.f]; tail = v.pre || ""; }
  else if (st.form === "past") { finite = formsOf(v.aux)[who.f]; tail = v.part; }
  else { finite = form.f.split(" ")[who.f]; tail = inf; }
  const S = [who.w, "who"], V = [finite, "verb"], T = [st.time, "time"], end = tail ? [[tail, "verb"]] : [];
  const refl = v.refl ? [[who.refl, ""]] : [];
  const obj = st.mode === "not" ? (v.no ? [[v.no, ""]] : [["nicht", ""], ...(v.obj ? [[v.obj, ""]] : [])]) : v.obj ? [[v.obj, ""]] : [];
  let words;
  if (st.mode === "front") words = [T, V, S, ...refl, ...obj, ...end];
  else if (st.mode === "ask") words = [V, S, ...refl, T, ...obj, ...end];
  else if (st.mode === "when") words = [["wann", "time"], V, S, ...refl, ...obj, ...end];
  else if (st.mode === "weil") words = [["Das ist super,", ""], ["weil", ""], S, ...refl, T, ...obj, ...(st.form === "now" ? [[(v.pre || "") + finite, "verb"]] : [...end, V])];
  else words = [S, V, ...refl, T, ...obj, ...end];
  words[0] = [words[0][0][0].toUpperCase() + words[0][0].slice(1), words[0][1]];
  return { words, end: st.mode === "ask" || st.mode === "when" ? "?" : ".", v, who, form };
}
function rules({ v, form }) {
  const two = st.form !== "now" || v.pre, r = [];
  if (st.mode === "weil") {
    r.push("Nach „weil“ steht das Verb am Ende.");
    if (st.form === "now" && v.pre) r.push(`„${v.pre}“ und das Verb sind hier ein Wort.`);
  }
  else {
    r.push({ plain: "Das Verb steht auf Platz 2.", not: "Das Verb steht auf Platz 2.", front: "Das Verb bleibt auf Platz 2. Die Person kommt nach dem Verb.",
      ask: "Die Frage beginnt mit dem Verb.", when: "Zuerst kommt „wann“. Das Verb steht auf Platz 2." }[st.mode]);
    if (two) r.push(st.form === "now" ? `Das Verb hat zwei Teile. „${v.pre}“ steht am Ende.` : st.form === "past" ? `Perfekt: „${v.aux}“ und das Partizip. Das Partizip steht am Ende.` : `„${form.name}“ und ein Verb. Das zweite Verb steht am Ende.`);
  }
  if (st.mode === "not" && v.no) r.push("Vor „Pizza“ sagen wir „keine“, nicht „nicht“.");
  if (st.form === "now") r.push(v.change || "Endungen: ich -e, du -st, er/sie/es -t, wir -en, ihr -t, sie/Sie -en.");
  else if (st.form !== "past") r.push("ich und er/sie/es haben hier die gleiche Form.");
  return r;
}
function chips(id, items, value, key) {
  $(id).innerHTML = items.map(x => `<button class="chip" data-v="${x.v}" aria-pressed="${x.v === value}" ${x.off ? "disabled" : ""}>${x.t}${x.sub ? `<small>${x.sub}</small>` : ""}</button>`).join("");
  $(id).onclick = e => { const b = e.target.closest("button"); if (!b) return; st[key] = b.dataset.v; render(); $(id).querySelector(`[data-v="${b.dataset.v}"]`).focus(); };
}
/* Which words stay as they were? The others are new or have moved, and turn yellow. */
function kept(a, b) {
  const n = a.map(() => 0).concat(0).map(() => b.map(() => 0).concat(0)), same = new Set();
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) n[i][j] = a[i] === b[j] ? n[i + 1][j + 1] + 1 : Math.max(n[i + 1][j], n[i][j + 1]);
  for (let i = 0, j = 0; i < a.length && j < b.length;) if (a[i] === b[j]) { same.add(j); i++; j++; } else if (n[i + 1][j] >= n[i][j + 1]) i++; else j++;
  return same;
}
function render() {
  try { localStorage.setItem(KEY, st.lv); } catch (e) {}
  for (const [key, list, id] of [["mode", MODES, "id"], ["form", FORMS, "id"], ["verb", VERBS, "inf"]])
    if (!allowed(list.find(x => x[id] === st[key]))) st[key] = key === "verb" ? "spielen" : list[0].id;
  if (!timeOk(TIMES.find(t => t.w === st.time))) st.time = st.form === "past" ? "gestern" : "heute";
  chips("level", LEVELS.map(l => ({ v: l, t: l })), st.lv, "lv");
  chips("who", WHO.map(w => ({ v: w.id, t: w.w, sub: w.sub })), st.who, "who");
  chips("mode", MODES.filter(allowed).map(m => ({ v: m.id, t: m.name })), st.mode, "mode");
  chips("form", FORMS.filter(allowed).map(f => ({ v: f.id, t: f.name })), st.form, "form");
  $("form-group").hidden = st.lv === "A0";
  chips("time", TIMES.filter(t => timeOk(t)).map(t => ({ v: t.w, t: t.w, off: st.mode === "when" })), st.time, "time");
  chips("verb", VERBS.filter(allowed).map(v => ({ v: v.inf, t: v.inf + (v.obj ? ` (${v.obj})` : "") })), st.verb, "verb");
  const b = build(), words = b.words.map(w => w[0].toLowerCase()), stays = before ? kept(before, words) : null;
  $("sent").innerHTML = b.words.map(([t, k], i) => {
    const last = i === words.length - 1, place = st.mode !== "weil" && i < 2 ? `Platz ${i + 1}` : "";
    return `<span class="w ${k}${stays && !stays.has(i) ? " new" : ""}"><span>${t}${last ? b.end : ""}</span><small>${place}</small></span>`;
  }).join("");
  before = words;
  $("rule").innerHTML = rules(b).map(r => `<p>${r}</p>`).join("");
}
render();
