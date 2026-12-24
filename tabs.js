/* The bar at the top and the Erasmus+ note at the bottom of every page of Wir üben Deutsch.
   A page gets both by loading this file: <script src="../tabs.js"></script>
   To add a part of the site when it is ready: add one line to TABS. */
(function () {
  const TABS = [
    { name: "Wortschatz", folder: "Vocabulary" },
    { name: "Grammatik", folder: "Grammar" },
    { name: "Lesen", folder: "Reading" },
    { name: "Hören", folder: "Listening" },
    { name: "Sprechen", folder: "Speaking" },
    { name: "Spiele", folder: "Playtime" }
  ];
  /* A teacher's link, e.g. …/Wir-ueben-Deutsch/?teacher=NOV, remembers the teacher code on this device and locks it (see send.js). */
  const code = new URLSearchParams(location.search).get("teacher");
  if (code) try { localStorage.setItem("de-teacher", code.trim().toUpperCase()); localStorage.setItem("de-teacherLink", "1"); } catch (e) {}
  const root = document.currentScript.src.replace(/tabs\.js.*$/, "");
  const css = document.createElement("style");
  css.textContent = `
    .de-bar { background: #1a1a1a; color: #fff; font-family: "Lexend", "Segoe UI", system-ui, sans-serif; }
    .de-bar div { max-width: 952px; margin: 0 auto; padding: 6px 16px; display: flex; flex-wrap: wrap; align-items: center; gap: 4px 16px; }
    .de-bar a { color: #fff; text-decoration: none; padding: 8px 2px; border-bottom: 3px solid transparent; }
    .de-bar a:first-child { font-weight: 600; margin-right: 8px; }
    .de-bar a:hover, .de-bar a[aria-current] { border-bottom-color: #ffce00; }
    .de-bar a:focus-visible { outline: 3px solid #ffce00; outline-offset: 2px; }
    .de-flag { height: 16px; background: linear-gradient(#dd0000 50%, #ffce00 50%); }
    .de-fund { background: #fff; color: #1a1a1a; border-top: 1px solid #e2dfd8; font: 15px/1.5 "Lexend", "Segoe UI", system-ui, sans-serif; }
    .de-fund div { max-width: 952px; margin: 0 auto; padding: 20px 16px 24px; display: flex; flex-wrap: wrap; align-items: center; gap: 12px 24px; }
    .de-fund img { display: block; width: 260px; max-width: 100%; height: auto; }
    .de-fund p { margin: 0; flex: 1 1 300px; }`;
  document.head.appendChild(css);
  document.addEventListener("DOMContentLoaded", () => {
    const here = location.pathname.toLowerCase();
    const bar = document.createElement("nav");
    bar.className = "de-bar";
    bar.setAttribute("aria-label", "Wir üben Deutsch");
    bar.innerHTML = `<div><a href="${root}index.html">Wir üben Deutsch</a>${TABS.map(t => `<a href="${root}${t.folder}/index.html"${here.includes("/" + t.folder.toLowerCase() + "/") ? ' aria-current="page"' : ""}>${t.name}</a>`).join("")}</div>`;
    document.body.prepend(bar);
    /* Black, red and gold: pages with a big red title have the stripes there, the others get them under the bar. */
    if (!document.querySelector(".site-head")) {
      const flag = document.createElement("div");
      flag.className = "de-flag";
      bar.after(flag);
    }
    const fund = document.createElement("aside");
    fund.className = "de-fund";
    fund.setAttribute("aria-label", "Erasmus+");
    fund.innerHTML = `<div><img src="${root}eu-logo-cs.jpg" alt="Spolufinancováno Evropskou unií" lang="cs" width="640" height="152"><p lang="cs">Aplikace vznikla v rámci projektu Erasmus+ <b>Brána do světa: Rozvoj jazykových a digitálních dovedností učitelů</b>.</p></div>`;
    document.body.append(fund);
  });
})();
