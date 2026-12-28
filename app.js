const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const link = p => `<a href="#${p.id}"${location.hash === "#" + p.id ? ' aria-current="page"' : ""}>${esc(p.name)}</a>`;
const matches = q => PARTS.filter(p => JSON.stringify(p).toLowerCase().includes(q));
const list = (title, items) => items ? `<h2>${title}</h2><ul>${items.map(i => `<li>${esc(i)}</li>`).join("")}</ul>` : "";

function renderNav() {
  const q = $("#search").value.trim().toLowerCase(), found = matches(q);
  $("#nav").innerHTML = CATEGORIES.map(c => {
    const items = found.filter(p => p.category === c);
    if (q && !items.length) return "";
    return `<details open><summary>${c}</summary>${items.map(link).join("")}</details>`;
  }).join("") || "<p>No parts match. Try another word.</p>";
}

function renderPage() {
  const p = PARTS.find(p => p.id === location.hash.slice(1));
  document.title = (p ? p.name + " | " : "") + "reefbase";
  $("#page").innerHTML = p ? `
    <p><a href="#">Home</a> / ${esc(p.category)}${p.brand ? " / " + esc(p.brand) : ""}</p>
    <h1>${esc(p.name)}</h1><p>${esc(p.summary)}</p>
    ${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" style="max-width:100%">` : ""}
    ${p.specs ? `<h2>Specs</h2><table>${Object.entries(p.specs).map(([k,v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</table>` : ""}
    ${list("What it's used for", p.uses)}${list("Wiring", p.wiring)}${list("Tips", p.tips)}
    ${p.links ? `<h2>Links</h2><ul>${p.links.map(l => `<li><a href="${esc(l.url)}">${esc(l.label)}</a></li>`).join("")}</ul>` : ""}`
  : `<h1>Every FTC part, and what it does</h1>
    <p>Pick a part from the menu or search for one. Check the current Competition Manual before using any part in a match.</p>
    <table>${CATEGORIES.map(c => `<tr><th>${c}</th><td>${PARTS.filter(p => p.category === c).map(link).join(", ") || "No parts yet"}</td></tr>`).join("")}</table>`;
}

$("#search").addEventListener("input", renderNav);
addEventListener("hashchange", () => { renderNav(); renderPage(); scrollTo(0, 0); });
renderNav(); renderPage();