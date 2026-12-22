/* The bar at the top of every page of Wir üben Deutsch.
   To add a part of the site when it is ready: add one line to TABS. */
(function () {
  const TABS = [
    { name: "Wortschatz", folder: "Vocabulary" },
    { name: "Lesen", folder: "Reading" },
    { name: "Grammatik", folder: "Grammar" }
  ];
  const root = document.currentScript.src.replace(/tabs\.js.*$/, "");
  const css = document.createElement("style");
  css.textContent = `
    .de-bar { background: #14213d; color: #fff; font-family: "Lexend", "Segoe UI", system-ui, sans-serif; }
    .de-bar div { max-width: 952px; margin: 0 auto; padding: 6px 16px; display: flex; flex-wrap: wrap; align-items: center; gap: 4px 16px; }
    .de-bar a { color: #fff; text-decoration: none; padding: 8px 2px; border-bottom: 3px solid transparent; }
    .de-bar a:first-child { font-weight: 600; margin-right: 8px; }
    .de-bar a:hover, .de-bar a[aria-current] { border-bottom-color: #ffce00; }
    .de-bar a:focus-visible { outline: 3px solid #ffce00; outline-offset: 2px; }`;
  document.head.appendChild(css);
  document.addEventListener("DOMContentLoaded", () => {
    const here = location.pathname.toLowerCase();
    const bar = document.createElement("nav");
    bar.className = "de-bar";
    bar.setAttribute("aria-label", "Wir üben Deutsch");
    bar.innerHTML = `<div><a href="${root}index.html">Wir üben Deutsch</a>${TABS.map(t => `<a href="${root}${t.folder}/index.html"${here.includes("/" + t.folder.toLowerCase() + "/") ? ' aria-current="page"' : ""}>${t.name}</a>`).join("")}</div>`;
    document.body.prepend(bar);
  });
})();
