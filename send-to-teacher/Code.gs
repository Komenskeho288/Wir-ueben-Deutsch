/* =====================================================================
   WIR ÜBEN DEUTSCH: students' work from Lesen, Hören and Sprechen
   ---------------------------------------------------------------------
   Paste this whole file into Extensions → Apps Script of a NEW Google
   Sheet. It has nothing to do with the script of the English sites.
   The steps are in SEND-TO-TEACHER.md.

   Only the first part (SETTINGS) is for you to change. After every
   change: Deploy → Manage deployments → ✏️ → Version: New version → Deploy.
   ===================================================================== */

/* ---------- SETTINGS ---------- */

// Your own teacher code. Work sent with it goes to your email, your Drive and this Sheet.
const MY_CODE = "VAN";

// Your colleagues: "CODE": "school email", one line each, with a comma at the end.
// Their students' work goes to their inbox. They don't have to set anything up.
// The addresses stay here. Never put them on GitHub.
const COLLEAGUES = {
  // "NOV": "novakova@example.cz",
};

const SEND_ME_EMAILS = true;      // false = no emails to you, only the Sheet and Drive
const KEEP_COPY = true;           // true = this Sheet also lists what your colleagues received (tab "Kollegium")
const DELETE_RECORDINGS = true;   // true = on 1 July all voice recordings in your Drive go to the bin

/* ---------- Nothing to change below this line ---------- */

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
    // The work is safe in the Sheet now, so a problem with Drive or email doesn't stop anything.
    try { mail(w, what); } catch (err) { console.error(err); }
  }
  return thanks(w);
}

// Makes a Google Doc with the work and sends it as a PDF and a Word file. Yours is also kept in your Drive.
function mail(w, what) {
  const file = fileName([w.name, w.cls, w.title + " " + w.level, w.part.name + " " + what].join(", "));
  const doc = DocumentApp.create(file), id = doc.getId();
  try {
    writeDoc(doc.getBody(), w);
    doc.saveAndClose();
    const pdf = DriveApp.getFileById(id).getAs("application/pdf").setName(file + ".pdf");
    if (!w.mine || SEND_ME_EMAILS) {
      const word = UrlFetchApp.fetch("https://docs.google.com/document/d/" + id + "/export?format=docx", { headers: { Authorization: "Bearer " + ScriptApp.getOAuthToken() } }).getBlob().setName(file + ".docx");
      email(w, what, (w.percent === "" ? "" : "Ergebnis: " + w.percent + " %\n") + "\nDie Arbeit ist als PDF und als Word-Datei dabei.", [pdf, word]);
    }
    if (w.mine) { DriveApp.getFileById(id).moveTo(folder("Arbeiten", w.cls)); return; }
  } catch (err) {
    DriveApp.getFileById(id).setTrashed(true);
    throw err;
  }
  DriveApp.getFileById(id).setTrashed(true);
}

function writeDoc(body, w) {
  const GREEN = "#1e7b34", RED = "#c62828", ORANGE = "#8a5a00", H = DocumentApp.ParagraphHeading;
  const title = t => body.appendParagraph(t).setHeading(H.HEADING2);
  // One line: black text, then coloured text.
  const answer = (label, text, color) => {
    const t = body.appendParagraph(label + text).editAsText();
    if (text) t.setForegroundColor(label.length, label.length + text.length - 1, color);
  };
  body.getParagraphs()[0].setText(w.name + " (" + w.cls + ")").setHeading(H.HEADING1);
  body.appendParagraph([SITE, w.part.name, w.title + " " + w.level, now("d. M. yyyy, H:mm")].join("  ·  "));
  const rows = [];
  if (w.account) rows.push(["Schulkonto", w.account]);
  w.scores.forEach((s, i) => { if (s) rows.push([w.part.scores[i], s[0] + " von " + s[1]]); });
  if (w.percent !== "") rows.push(["Ergebnis", w.percent + " %"]);
  if (w.tries) rows.push(["Versuch", w.tries + "."]);
  if (rows.length) body.appendTable(rows);

  if (w.text) {
    title(w.part.work + " (" + countWords(w.text) + " Wörter)");
    const marks = Array.isArray(w.detail.marks) ? w.detail.marks.slice(0, 3000) : null;
    if (marks) {
      // The dictation: red and crossed out = wrong, [red] = missing, orange = a capital letter is missing.
      const words = marks.map(m => m[1] === "miss" ? "[" + m[0] + "]" : String(m[0])), t = body.appendParagraph(words.join(" ")).editAsText();
      let at = 0;
      marks.forEach((m, i) => {
        const end = at + words[i].length - 1;
        if (m[1] !== "ok" && end >= at) { t.setForegroundColor(at, end, m[1] === "near" ? ORANGE : RED); if (m[1] === "bad") t.setStrikethrough(at, end, true); }
        at = end + 2;
      });
      body.appendParagraph("Rot und durchgestrichen = falsch. [Rot] = Das Wort fehlt. Orange = Der große Buchstabe fehlt.").editAsText().setItalic(true).setFontSize(9);
    } else w.text.split(/\r?\n/).forEach(l => body.appendParagraph(l).setLineSpacing(1.5));
  }
  (Array.isArray(w.detail.parts) ? w.detail.parts.slice(0, 5) : []).forEach(part => {
    title(part[0] + ": erster Versuch");
    part[1].slice(0, 60).forEach((r, i) => {
      if (r[0]) body.appendParagraph((i + 1) + ". " + r[0]);
      answer(r[0] ? "    " : (i + 1) + ". ", (r[1] || "(leer)") + (r[3] ? "  ✓" : "  ✗   (richtig: " + r[2] + ")"), r[3] ? GREEN : RED);
    });
  });
  title("Kommentar");
  body.appendParagraph("");
}

/* ---------- Sprechen ---------- */

function saveRecordings(w, p) {
  const n = Math.min(Number(p.n) || 0, 20), files = [], labels = [], stamp = now("yyyy-MM-dd HH.mm");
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
  if (!w.mine) {
    if (KEEP_COPY) copyRow(w, what, "", labels.join("\n"));
    email(w, what, "\n" + labels.join("\n"), files);
    return thanks(w);
  }
  if (DELETE_RECORDINGS) { try { startCleaning(); } catch (err) { console.error(err); } }
  const box = folder("Aufnahmen", w.cls).createFolder(fileName([w.name, w.title, stamp].join(", ")));
  files.forEach(f => box.createFile(f));
  const sh = sheet("Sprechen", ["Datum", "Name", "Klasse", "Schulkonto", "Thema", "Stufe", "Aufnahmen", "Anhören", "Aufgaben", "Kommentar"], 9);
  add(sh, [new Date(), w.name, w.cls, w.account, w.title, w.level, files.length, "", labels.join("\n"), ""],
    (sh, row) => sh.getRange(row, 8).setRichTextValue(SpreadsheetApp.newRichTextValue().setText("Aufnahmen öffnen").setLinkUrl(box.getUrl()).build()));
  if (SEND_ME_EMAILS) { try { email(w, what, "\nAnhören: " + box.getUrl() + "\n\n" + labels.join("\n"), []); } catch (err) { console.error(err); } }
  return thanks(w);
}

// Runs early on the 1st of every month and does something only on 1 July.
function startCleaning() {
  if (!ScriptApp.getProjectTriggers().some(t => t.getHandlerFunction() === "deleteRecordings")) ScriptApp.newTrigger("deleteRecordings").timeBased().onMonthDay(1).atHour(6).create();
}
function deleteRecordings() {
  if (!DELETE_RECORDINGS || new Date().getMonth() !== 6) return;   // 6 = July
  const id = PropertiesService.getScriptProperties().getProperty("folder Aufnahmen");
  if (!id) return;
  const all = DriveApp.getFolderById(id).getFolders();
  while (all.hasNext()) all.next().setTrashed(true);
}

/* ---------- Sheet, Drive, email ---------- */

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
function add(sh, row, then) {
  locked(() => {
    sh.appendRow(row.map(x => typeof x === "string" && /^[=+\-@]/.test(x) ? "'" + x : x));
    sh.getRange(sh.getLastRow(), 1, 1, row.length).setWrap(true).setVerticalAlignment("top");
    if (then) then(sh, sh.getLastRow());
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
// "Wir üben Deutsch – Arbeiten" and "Wir üben Deutsch – Aufnahmen", each with one folder per class.
function folder(kind, cls) {
  return locked(() => {
    const props = PropertiesService.getScriptProperties(), key = "folder " + kind;
    let top = null;
    try { const id = props.getProperty(key); if (id) { top = DriveApp.getFolderById(id); if (top.isTrashed()) top = null; } } catch (err) { top = null; }
    if (!top) { top = DriveApp.createFolder(SITE + " – " + kind); props.setProperty(key, top.getId()); }
    const name = fileName(cls), it = top.getFoldersByName(name);
    return it.hasNext() ? it.next() : top.createFolder(name);
  });
}
function email(w, what, text, files) {
  MailApp.sendEmail({
    to: w.to, name: SITE + " – " + w.name, replyTo: w.account || undefined, attachments: files,
    subject: "[" + SITE + " – " + w.part.name + "] " + [w.name, w.cls, w.title + " " + w.level, what].join(", "),
    body: "Name: " + w.name + "\nKlasse: " + w.cls + (w.account ? "\nSchulkonto: " + w.account : "") + "\nThema: " + w.title + " (" + w.level + ")\nGesendet: " + what + "\n" + text
  });
}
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
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  return HtmlService.createHtmlOutput('<div style="font-family:Arial,sans-serif;max-width:520px;margin:60px auto;padding:24px;text-align:center"><h1 style="color:#2346c4">' + esc(title) + '</h1><p style="font-size:18px">' + esc(text) + "</p></div>")
    .setTitle(title).addMetaTag("viewport", "width=device-width, initial-scale=1");
}

/* ---------- TEST: choose "test" at the top of the editor and click Run ----------
   Google asks for permission the first time. Then you get two sample emails, and the Sheet gets sample rows, which you can delete. */
function test() {
  const who = { code: MY_CODE, name: "Test Schüler", cls: "8.A", level: "A1" };
  doPost({ parameter: Object.assign({ site: "lesen", kind: "work", title: "Meine Familie", text: "Das ist ein Test.\nIch habe einen Bruder.", scores: '[["Fragen",1,2]]',
    detail: '{"parts":[["Fragen",[["Wie heißt der Hund?","Bruno","Bruno",true],["Wie alt ist Lotte?","zwölf","dreizehn",false]]]]}' }, who) });
  doPost({ parameter: Object.assign({ site: "hoeren", kind: "results", title: "Mein Zimmer", scores: '[["Quiz",4,5],["Diktat",30,40]]', detail: "{}" }, who) });
}
