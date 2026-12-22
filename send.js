/* The step "Senden" on the pages Lesen, Hören and Sprechen: students send their work to their teacher.
   The teachers are in teachers.js. While that list is empty, SEND.on is false and the pages don't show the step.
   The work goes straight from the browser to the teacher's own Google script (send-to-teacher/Code.gs). */
const SEND = (function () {
  const TEACHER_LIST = (window.TEACHERS || []).filter(t => t && t.code && /^https:\/\/script\.google\.com\//.test(t.sendTo || ""));
  const same = s => String(s || "").trim().toUpperCase();
  const find = c => TEACHER_LIST.find(t => same(t.code) === same(c)) || null;
  const on = TEACHER_LIST.length > 0;

  /* The class and the code are remembered on this device. The name never is, because school devices are shared.
     A link with ?teacher=CODE (see tabs.js) fills in the code and locks it. */
  const get = k => { try { return localStorage.getItem("de-" + k) || ""; } catch (e) { return ""; } };
  const set = (k, v) => { try { localStorage.setItem("de-" + k, v); } catch (e) {} };

  const css = document.createElement("style");
  css.textContent = `
    .send-done { display: flex; flex-wrap: wrap; gap: 8px 24px; margin: 0 0 16px; }
    .send-done div { display: grid; }
    .send-done span { color: var(--muted); font-size: 0.85rem; }
    .send-done b { font-family: var(--font-display); font-size: 1.1rem; }
    .send-fields { display: flex; flex-wrap: wrap; gap: 12px; }
    .send-fields label { display: grid; gap: 4px; flex: 1 1 150px; font-size: 0.9rem; color: var(--muted); }
    .send-fields label:first-child { flex: 2 1 240px; }
    .send-fields input { width: 100%; min-width: 0; border: 1px solid var(--line); background: var(--bg); color: var(--ink); border-radius: 8px; padding: 10px 12px; font-size: 1rem; }
    .send-fields input[readonly] { background: var(--accent-soft); color: var(--muted); cursor: not-allowed; }
    .send-form p { margin: 10px 0; }
    .send-form .btn:disabled { opacity: 0.55; cursor: default; }
    .send-form .bad { color: var(--bad); }
    .send-new { background: none; border: 0; padding: 0; color: var(--accent); text-decoration: underline; font-size: 0.85rem; }`;
  document.head.appendChild(css);

  /* Sentences such as "Niemand bekommt sie." are only true while sending is off. */
  document.querySelectorAll("[data-send]").forEach(x => { x.hidden = (x.dataset.send === "on") !== on; });

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const TEACHER = "deiner Lehrerin oder deinem Lehrer";

  /* o: { site, title, level,
          done()   what is finished: [[name, text or ""], ...]
          buttons  [{ kind, text, check() → a message if something is missing, data() → { field: value } }]
          stays    where the work stays if Google asks the student to sign in }
     Returns { draw } to show again what is finished. */
  function wire(el, o) {
    el.innerHTML = `
      <div class="send-done" aria-live="polite"></div>
      <form class="send-form" method="post" target="_blank" accept-charset="utf-8" autocomplete="off">
        <div class="send-fields">
          <label>Vorname und Nachname<input name="name" required maxlength="60" autocomplete="off" spellcheck="false"></label>
          <label>Klasse<input name="cls" required maxlength="20" autocomplete="off" placeholder="z. B. 8.A"></label>
          <label>Code<input name="code" required maxlength="20" autocomplete="off" autocapitalize="characters" spellcheck="false"></label>
        </div>
        <p class="small" data-who aria-live="polite"></p>
        <div data-fields hidden></div>
        <div class="row">${o.buttons.map((b, i) => `<button class="btn primary" type="submit" data-b="${i}">${esc(b.text)}</button>`).join("")}</div>
        <p data-msg role="status"></p>
        <p class="small muted">Ein neuer Tab geht auf. Dort steht: „Danke!“ Dann ist alles angekommen. Du brauchst dein <b>Google-Konto von der Schule</b>. Google fragt nach deinem Konto? Melde dich an, komm zurück und klick noch einmal. ${esc(o.stays)}</p>
        <button class="send-new" type="button">Nicht deine Arbeit? Neu anfangen</button>
      </form>`;
    const form = el.querySelector("form"), { name, cls, code } = form.elements, who = el.querySelector("[data-who]"), msg = el.querySelector("[data-msg]"), buttons = [...el.querySelectorAll("[data-b]")];
    const tell = (t, bad) => { msg.textContent = t; msg.classList.toggle("bad", !!bad); };
    cls.value = get("class"); code.value = get("teacher");
    if (get("teacherLink") && find(code.value)) code.readOnly = true;

    const teacher = () => {
      const t = find(code.value), wrong = !t && code.value.trim();
      form.action = t ? t.sendTo : "";
      who.textContent = t ? (t.name ? `Das geht an ${t.name}.` : "✓ Der Code ist richtig.") : wrong ? `Diesen Code gibt es nicht. Frag nach bei ${TEACHER}.` : `Den Code bekommst du von ${TEACHER}.`;
      who.classList.toggle("bad", !!wrong);
      buttons.forEach(b => { b.disabled = !t; });
      return t;
    };
    code.oninput = teacher; teacher();

    form.onsubmit = e => {
      const t = teacher(), b = o.buttons[e.submitter ? +e.submitter.dataset.b : 0];
      const missing = t && b.check();
      if (!t || missing) { e.preventDefault(); if (missing) tell(missing, true); return; }
      set("class", cls.value.trim()); set("teacher", same(t.code));
      const box = form.querySelector("[data-fields]"); box.textContent = "";
      Object.entries({ site: o.site, kind: b.kind, title: o.title, level: o.level, ...b.data() }).forEach(([k, v]) => {
        const f = document.createElement("textarea"); f.name = k; f.value = v; box.append(f);
      });
      tell("Ich sende … Sieh in den neuen Tab.");
    };

    /* For the next student at the same device: empties everything typed or answered in this tab. */
    el.querySelector(".send-new").onclick = e => {
      if (!e.target.dataset.sure) { e.target.dataset.sure = "1"; e.target.textContent = "Alles löschen? Klick noch einmal."; return; }
      try { Object.keys(sessionStorage).filter(k => k.startsWith("de-")).forEach(k => sessionStorage.removeItem(k)); } catch (err) {}
      location.reload();
    };

    const draw = () => { tell(""); el.querySelector(".send-done").innerHTML = o.done().map(([k, v]) => `<div><span>${esc(k)}</span><b>${v ? esc(v) : "–"}</b></div>`).join(""); };
    draw();
    return { draw };
  }
  return { on, wire, hint: "Schick deine Arbeit an deine Lehrerin oder deinen Lehrer." };
})();
