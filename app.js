const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const id = p => p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const all = Object.entries(PARTS).flatMap(([category, list]) => list.map(p => ({...p, category, brand: p.brand || category})));
$("#search").insertAdjacentHTML("afterend", `<select id="sort" aria-label="Sort parts" style="width:100%;margin-top:8px;padding:8px;font:inherit;background:var(--bg);color:var(--text);border:1px solid var(--line);border-radius:4px">
  <option value="brand">By brand</option><option value="type">By product type</option><option value="popular">Popular products</option></select>`);

function group(found) {
  const mode = $("#sort").value;
  if (mode === "popular") return [["Popular products", found.filter(p => p.popular)]];
  const key = mode === "type" ? "type" : "category";
  const names = [...new Set(all.map(p => p[key] || "Other"))];
  return names.map(n => [n, found.filter(p => (p[key] || "Other") === n)]);
}
const pic = p => p.image
  ? `<img class="pic" src="${esc(p.image)}" alt="">`
  : `<div class="pic">${esc(p.name.split(" ").map(w => w[0]).join("").slice(0, 3))}</div>`;
const card = p => `<a class="card" href="#${id(p)}">${pic(p)}<h3>${esc(p.name)}</h3>
  ${p.new ? '<span class="badge">new</span>' : ""}<p>${esc(p.summary || "")}</p></a>`;
const list = (title, items) => items ? `<h2>${title}</h2><ul>${items.map(i => `<li>${esc(i)}</li>`).join("")}</ul>` : "";

function render() {
  const q = $("#search").value.trim().toLowerCase();
  const found = all.filter(p => JSON.stringify(p).toLowerCase().includes(q));
  const groups = group(found).filter(([, l]) => l.length);
  $("#nav").innerHTML = groups.map(([c, l]) =>
    `<details ${q || l.some(p => "#" + id(p) === location.hash) ? "open" : ""}><summary>${esc(c)}</summary>${l.map(p => `<a href="#${id(p)}">${esc(p.name)}</a>`).join("")}</details>`).join("");
  const p = !q && all.find(p => "#" + id(p) === location.hash);
  $("#page").innerHTML = p ? `${pic(p)}<h1>${esc(p.name)}</h1>
    <p>${esc([p.brand, p.type].filter(Boolean).join(" / "))}</p><p>${esc(p.summary || "")}</p>
    ${p.specs ? `<h2>Specs</h2><table>${Object.entries(p.specs).map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</table>` : ""}
    ${list("What it's used for", p.uses)}${list("Wiring", p.wiring)}${list("Tips", p.tips)}`
    : `<h1>Every FTC part, and what it does</h1>` + (groups.filter(([, l]) => l.length).map(([c, l]) =>
      `<h2>${esc(c)}</h2><div class="grid">${l.map(card).join("")}</div>`).join("") || "<p>No parts match. Try another word.</p>");
}

$("#search").addEventListener("input", render);
$("#sort").addEventListener("change", () => { history.replaceState(null, "", location.pathname); render(); });
addEventListener("hashchange", () => { $("#search").value = ""; render(); scrollTo(0, 0); });
render();