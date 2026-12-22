/* =====================================================================
   WIR ÜBEN DEUTSCH: students' work from Lesen, Hören and Sprechen
   ---------------------------------------------------------------------
   Paste this whole file into Extensions → Apps Script of a NEW Google
   Sheet. It has nothing to do with the script of the English sites.
   The steps are in SEND-TO-TEACHER.md.

   Only the first part (SETTINGS) is for you to change. After every
   change: Deploy → Manage deployments → ✏️ → Version: New version → Deploy.
   ===================================================================== */

/**
 * The next line limits this script to the one Sheet it belongs to. It can't open your other files.
 * @OnlyCurrentDoc
 */

/* ---------- SETTINGS ---------- */

// Your own teacher code. Work sent with it goes to your email and this Sheet.
const MY_CODE = "VAN";

// Your colleagues: "CODE": "school email", one line each, with a comma at the end.
// Their students' work goes to their inbox. They don't have to set anything up.
// The addresses stay here. Never put them on GitHub.
const COLLEAGUES = {
  // "NOV": "novakova@example.cz",
};

const SEND_ME_EMAILS = true;      // false = no emails to you for Lesen and Hören, only rows in the Sheet
const KEEP_COPY = true;           // true = this Sheet also lists what your colleagues received (tab "Kollegium")

/* ---------- Nothing to change below this line ---------- */

/* TEST: choose "test" at the top of the editor and click Run. Google asks for permission the first time.
   Then you get two sample emails, and the Sheet gets sample rows, which you can delete. */
let testing = false;
function test() {
  ScriptApp.requireAllScopes(ScriptApp.AuthMode.FULL);   // asks for permission again if a box was left empty
  testing = true;   // a problem stops the test with a red message
  const who = { code: MY_CODE, name: "Test Schüler", cls: "8.A", level: "A1" };
  doPost({ parameter: Object.assign({ site: "lesen", kind: "work", title: "Meine Familie", text: "Das ist ein Test.\nIch habe einen Bruder.", scores: '[["Fragen",1,2]]',
    detail: '{"parts":[["Fragen",[["Wie heißt der Hund?","Bruno","Bruno",true],["Wie alt ist Lotte?","zwölf","dreizehn",false]]]]}' }, who) });
  doPost({ parameter: Object.assign({ site: "hoeren", kind: "results", title: "Mein Zimmer", scores: '[["Quiz",4,5],["Diktat",30,40]]', detail: "{}" }, who) });
}

const SITE = "Wir üben Deutsch";
const PARTS = {
  lesen: { name: "Lesen", scores: ["Fragen", "Wörter", "Lücken"], work: "Text" },
  hoeren: { name: "Hören", scores: ["Quiz", "Sätze", "Wörter", "Diktat"], work: "Diktat" },
  sprechen: { name: "Sprechen" }
};

function doPost(e) {
  const p = (e && e.parameter) || {}, part = PARTS[p.site];
  const line = (s, max) => String(s || "").replace(/\s+/g, " ").trim().slice(0, max);
  const code = line(p.code, 20).toUpperCase();
  const colleague = Object.keys(COLLEAGUES).find(k => k.toUpperCase() === code);
  const mine = !colleague && code === MY_CODE.toUpperCase();
  if (!part) return page("Nicht gesendet", "Diese Seite kenne ich nicht.");
  if (!colleague && !mine) return page("Der Code ist falsch", "Frag deine Lehrerin oder deinen Lehrer nach dem Code. Dann versuch es noch einmal.");
  let account = "";
  try { account = Session.getActiveUser().getEmail(); } catch (err) {}
  const w = {
    part, code, mine, account, to: mine ? Session.getEffectiveUser().getEmail() : COLLEAGUES[colleague],
    name: line(p.name, 60) || "Ohne Namen", cls: line(p.cls, 20).toUpperCase() || "Ohne Klasse", title: line(p.title, 120), level: line(p.level, 5)
  };
  try {
    return p.site === "sprechen" ? saveRecordings(w, p) : saveWork(w, p);
  } catch (err) {
    if (testing) throw err;
    console.error(err);
    return page("Nicht gesendet", "Es gibt ein Problem. Sag es bitte deiner Lehrerin oder deinem Lehrer und versuch es später noch einmal.");
  }
}

/* ---------- Lesen and Hören ---------- */

function saveWork(w, p) {
  const json = (s, d) => { try { return JSON.parse(String(s || "").slice(0, 100000)) || d; } catch (err) { return d; } };
  const given = json(p.scores, []);
  w.work = p.kind === "work";
  w.text = w.work ? String(p.text || "").trim().slice(0, 10000) : "";
  w.detail = json(p.detail, {});
  // Only points like [name, 3, 5] with a name this part of the site has.
  w.scores = w.part.scores.map(n => { const s = (Array.isArray(given) ? given : []).find(x => x[0] === n); return s && s[1] >= 0 && s[2] > 0 && s[1] <= s[2] ? [Number(s[1]), Number(s[2])] : null; });
  const done = w.scores.filter(Boolean), sum = i => done.reduce((a, x) => a + x[i], 0);
  if (w.work ? !w.text : !done.length) return page("Nichts gesendet", w.work ? "Dein Text ist leer." : "Mach zuerst eine Übung fertig.");
  // Lesen: all points together. Hören: the average of the exercises, so that a long dictation doesn't outweigh the quiz.
  w.percent = !done.length ? "" : Math.round(100 * (w.part === PARTS.hoeren ? done.reduce((a, x) => a + x[0] / x[1], 0) / done.length : sum(0) / sum(1)));
  const points = w.scores.map(s => s ? s[0] + " von " + s[1] : "");
  const what = w.work ? w.part.work : "Ergebnisse";

  if (!w.mine) {
    if (KEEP_COPY) copyRow(w, what, w.part.scores.map((n, i) => points[i] && n + " " + points[i]).filter(Boolean).join(", "), w.text);
    mail(w, what);
  } else {
    if (w.work) {
      const sh = sheet(w.part.name + " " + w.cls, ["Datum", "Name", "Klasse", "Schulkonto", "Thema", "Stufe", "Wörter", w.part.work, "Ergebnis %", "Kommentar"], 8);
      add(sh, [new Date(), w.name, w.cls, w.account, w.title, w.level, countWords(w.text), w.text, w.percent, ""]);
    } else {
      const n = w.part.scores.length, sh = sheet("Punkte " + w.part.name, ["Datum", "Name", "Klasse", "Schulkonto", "Thema", "Stufe", "Versuch"].concat(w.part.scores, ["Ergebnis %"]));
      overview(w.part, String.fromCharCode(65 + 7 + n));
      const key = [w.name, w.cls, w.title, w.level].join("|").toLowerCase();
      const rows = sh.getLastRow() > 1 ? sh.getRange(2, 2, sh.getLastRow() - 1, 5).getValues() : [];
      w.tries = rows.filter(r => [r[0], r[1], r[3], r[4]].join("|").toLowerCase() === key).length + 1;
      add(sh, [new Date(), w.name, w.cls, w.account, w.title, w.level, w.tries].concat(points, [w.percent]));
    }
    // The work is safe in the Sheet now, so a problem with the email doesn't stop anything.
    if (SEND_ME_EMAILS) { try { mail(w, what); } catch (err) { if (testing) throw err; console.error(err); } }
  }
  return thanks(w);
}

// The work is in the email itself, and also attached as a PDF and as a file for Word.
function mail(w, what) {
  const file = fileName([w.name, w.cls, w.title + " " + w.level, w.part.name + " " + what].join(", ")), work = workHtml(w);
  const whole = '<html><head><meta charset="utf-8"></head><body>' + work + "</body></html>";
  const pdf = Utilities.newBlob(whole, "text/html", file + ".html").getAs("application/pdf").setName(file + ".pdf");
  const word = Utilities.newBlob(whole, "application/msword", file + ".doc");
  email(w, what, w.percent === "" ? "" : "Ergebnis: " + w.percent + " %", work, [pdf, word]);
}

function workHtml(w) {
  const GREEN = "#1e7b34", RED = "#c62828", ORANGE = "#8a5a00";
  const p = (html, style) => '<p style="margin:4px 0;' + (style || "") + '">' + html + "</p>", title = t => '<h2 style="font-size:17px;margin:20px 0 6px">' + esc(t) + "</h2>";
  const colored = (text, color, more) => '<span style="color:' + color + ";" + (more || "") + '">' + esc(text) + "</span>";
  const rows = [];
  if (w.account) rows.push(["Schulkonto", w.account]);
  w.scores.forEach((s, i) => { if (s) rows.push([w.part.scores[i], s[0] + " von " + s[1]]); });
  if (w.percent !== "") rows.push(["Ergebnis", w.percent + " %"]);
  if (w.tries) rows.push(["Versuch", w.tries + "."]);
  let html = '<h1 style="font-size:22px;margin:0 0 6px">' + esc(w.name + " (" + w.cls + ")") + "</h1>" + p(esc([SITE, w.part.name, w.title + " " + w.level, now("d. M. yyyy, H:mm")].join("  ·  "))) +
    '<table style="border-collapse:collapse;margin:10px 0">' + rows.map(r => r.map(x => '<td style="border:1px solid #bbb;padding:4px 10px">' + esc(x) + "</td>").join("")).map(r => "<tr>" + r + "</tr>").join("") + "</table>";
  if (w.text) {
    html += title(w.part.work + " (" + countWords(w.text) + " Wörter)");
    const marks = Array.isArray(w.detail.marks) ? w.detail.marks.slice(0, 3000) : null;
    if (marks) {
      html += p(marks.map(m => m[1] === "miss" ? colored("[" + m[0] + "]", RED) : m[1] === "bad" ? colored(m[0], RED, "text-decoration:line-through") : m[1] === "near" ? colored(m[0], ORANGE) : esc(m[0])).join(" "), "line-height:1.8") +
        p("Rot und durchgestrichen = falsch. [Rot] = Das Wort fehlt. Orange = Der große Buchstabe fehlt.", "font-size:12px;font-style:italic");
    } else html += w.text.split(/\r?\n/).map(l => p(esc(l) || "&nbsp;", "line-height:1.6")).join("");
  }
  (Array.isArray(w.detail.parts) ? w.detail.parts.slice(0, 5) : []).forEach(part => {
    html += title(part[0] + ": erster Versuch");
    part[1].slice(0, 60).forEach((r, i) => {
      const answer = colored((r[1] || "(leer)") + (r[3] ? "  ✓" : "  ✗  (richtig: " + r[2] + ")"), r[3] ? GREEN : RED);
      html += r[0] ? p((i + 1) + ". " + esc(r[0])) + p(answer, "padding-left:20px") : p((i + 1) + ". " + answer);
    });
  });
  return '<div style="font-family:Arial,sans-serif;font-size:14px;color:#15203a">' + html + title("Kommentar") + p("&nbsp;") + "</div>";
}

/* ---------- Sprechen ---------- */

function saveRecordings(w, p) {
  const n = Math.min(Number(p.n) || 0, 20), files = [], labels = [];
  for (let k = 1; k <= n; k++) {
    if (!p["a" + k]) continue;
    const type = String(p["t" + k] || "audio/webm").split(";")[0];
    if (!/^audio\/[\w.+-]+$/.test(type)) continue;
    const end = /mp4|m4a|aac/.test(type) ? "m4a" : /ogg/.test(type) ? "ogg" : /mpeg|mp3/.test(type) ? "mp3" : "webm";
    files.push(Utilities.newBlob(Utilities.base64Decode(p["a" + k]), type, fileName([w.name, w.title, files.length + 1].join(", ")) + "." + end));
    labels.push((files.length) + ") " + String(p["q" + k] || "").slice(0, 200));
  }
  if (!files.length) return page("Nichts gesendet", "Mach zuerst eine Aufnahme.");
  const what = files.length === 1 ? "1 Aufnahme" : files.length + " Aufnahmen";
  if (!w.mine) { if (KEEP_COPY) copyRow(w, what, "", labels.join("\n")); }
  else add(sheet("Sprechen", ["Datum", "Name", "Klasse", "Schulkonto", "Thema", "Stufe", "Aufnahmen", "Aufgaben", "Kommentar"], 8), [new Date(), w.name, w.cls, w.account, w.title, w.level, files.length, labels.join("\n"), ""]);
  // The recordings are only in this email, so the student must hear about it if it fails.
  email(w, what, labels.join("\n"), "", files);
  return thanks(w);
}

/* ---------- Sheet and email ---------- */

// One at a time: a whole class may press "senden" in the same minute.
function locked(f) {
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  try { return f(); } finally { lock.releaseLock(); }
}
function sheet(name, head, wide) {
  name = name.replace(/[\[\]*?\/\\:]/g, "-").slice(0, 90);
  return locked(() => {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sh = ss.getSheetByName(name);
    if (!sh) {
      sh = ss.insertSheet(name);
      sh.appendRow(head); sh.setFrozenRows(1); sh.getRange(1, 1, 1, head.length).setFontWeight("bold");
      if (wide) sh.setColumnWidth(wide, 480);
    }
    return sh;
  });
}
// The ' in front stops the Sheet from reading a student's text as a formula.
function add(sh, row) {
  locked(() => {
    sh.appendRow(row.map(x => typeof x === "string" && /^[=+\-@]/.test(x) ? "'" + x : x));
    sh.getRange(sh.getLastRow(), 1, 1, row.length).setWrap(true).setVerticalAlignment("top");
    SpreadsheetApp.flush();
  });
}
function copyRow(w, what, points, text) {
  add(sheet("Kollegium", ["Datum", "Code", "Name", "Klasse", "Schulkonto", "Teil", "Thema", "Stufe", "Gesendet", "Punkte", "Text / Aufgaben"], 11),
    [new Date(), w.code, w.name, w.cls, w.account, w.part.name, w.title, w.level, what, points, text]);
}
// "Übersicht Lesen" and "Übersicht Hören": one line per student. They update themselves.
function overview(part, col) {
  const ss = SpreadsheetApp.getActiveSpreadsheet(), name = "Übersicht " + part.name;
  if (ss.getSheetByName(name)) return;
  const sh = sheet(name, [""]);
  sh.getRange("A1").setFormula("=QUERY('Punkte " + part.name + "'!A:" + col + ", \"select C, B, count(E), avg(" + col + "), max(" + col + ") where B is not null group by C, B order by C, B label C 'Klasse', B 'Name', count(E) 'Gesendet', avg(" + col + ") 'Durchschnitt %', max(" + col + ") 'Bestes %'\", 1)");
  sh.getRange("A1:E1").setFontWeight("bold");
}
function email(w, what, text, html, files) {
  const lines = ["Name: " + w.name, "Klasse: " + w.cls].concat(w.account ? ["Schulkonto: " + w.account] : [], ["Thema: " + w.title + " (" + w.level + ")", "Gesendet: " + what, "", text]);
  const mail = {
    to: w.to, name: SITE + " – " + w.name, attachments: files, body: lines.join("\n"),
    subject: "[" + SITE + " – " + w.part.name + "] " + [w.name, w.cls, w.title + " " + w.level, what].join(", ")
  };
  if (html) mail.htmlBody = html;
  if (w.account) mail.replyTo = w.account;
  MailApp.sendEmail(mail);
}
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fileName = s => String(s).replace(/[\\/:*?"<>|]/g, "-").trim();
const countWords = t => (t.match(/[\p{L}\p{N}'’-]+/gu) || []).length;
const now = f => Utilities.formatDate(new Date(), Session.getScriptTimeZone(), f);

/* ---------- What students see ---------- */

const thanks = w => page("Danke, " + w.name + "!", "Alles ist angekommen. Du kannst diesen Tab schließen.");

// Shown when someone opens the address itself, or after a student had to sign in to Google first.
function doGet() {
  return page("Du bist angemeldet", "Geh zurück zu „Wir üben Deutsch“ und klick noch einmal auf „senden“. Deine Arbeit ist noch da.");
}
function page(title, text) {
  return HtmlService.createHtmlOutput('<div style="font-family:Arial,sans-serif;max-width:520px;margin:60px auto;padding:24px;text-align:center"><h1 style="color:#2346c4">' + esc(title) + '</h1><p style="font-size:18px">' + esc(text) + "</p></div>")
    .setTitle(title).addMetaTag("viewport", "width=device-width, initial-scale=1");
}
