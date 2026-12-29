const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const id = p => p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
let all = [];
function parse(text) {
  let company = "Other brands", p;
  const parts = [];
  for (const line of text.replace(/^\uFEFF/, "").split(/\r?\n/)) {
    const head = line.match(/^\s*\[(.+)\]\s*$/);
    if (head) { company = head[1].trim(); p = null; continue; }
    const m = line.match(/^\s*(\w+)\s*:\s*(.+?)\s*$/);
    if (!m) continue;
    const key = m[1].toLowerCase(), v = m[2];
    if (key === "name") parts.push(p = {name: v, category: company, brand: company});
    else if (!p) continue;
    else if (["type", "brand", "summary", "price", "serial", "stl", "image"].includes(key)) p[key] = v;
    else if (key === "popular" || key === "new") p[key] = v.toLowerCase() === "yes";
    else if (key === "use") (p.uses ||= []).push(v);
    else if (key === "wiring") (p.wiring ||= []).push(v);
    else if (key === "tip") (p.tips ||= []).push(v);
    else if (key === "spec") { const [k, ...rest] = v.split("="); (p.specs ||= {})[k.trim()] = rest.join("=").trim(); }
  }
  return parts;
}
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
const CURRENCIES = ["USD", "CAD", "MXN", "EUR", "GBP", "INR", "CNY", "JPY", "KRW", "AUD", "NZD", "BRL"];
let currency = "USD", rates = {USD: 1}, rateDate = "";
function money(p) {
  const usd = parseFloat(String(p.price ?? "").replace(/[^0-9.]/g, ""));
  if (Number.isNaN(usd)) return "Price not listed";
  const code = rates[currency] ? currency : "USD";
  return new Intl.NumberFormat(undefined, {style: "currency", currency: code}).format(usd * rates[code]);
}
// Only web links and files in this site are allowed
const safe = url => /^https?:\/\//i.test(url) || !url.includes(":");
const stl = p => p.stl && safe(p.stl) ? `<a href="${esc(p.stl)}" download>Download STL</a>` : "Not available";
const card = p => `<a class="card" href="#${id(p)}">${pic(p)}<h3>${esc(p.name)}</h3>
  ${p.new ? '<span class="badge">new</span>' : ""}<p>${esc(p.brand)}</p><p><b>${money(p)}</b></p><p>${esc(p.summary || "")}</p></a>`;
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
    <table>
      <tr><th>Price</th><td>${money(p)}</td></tr>
      <tr><th>Serial number</th><td>${esc(p.serial || "Not listed")}</td></tr>
      <tr><th>3D model</th><td>${stl(p)}</td></tr>
    </table>
    ${currency !== "USD" && rateDate ? `<p><small>Converted from USD at rates dated ${esc(rateDate)}. Store prices may differ.</small></p>` : ""}
    ${p.specs ? `<h2>Specs</h2><table>${Object.entries(p.specs).map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</table>` : ""}
    ${list("What it's used for", p.uses)}${list("Wiring", p.wiring)}${list("Tips", p.tips)}`
    : `<h1>Every FTC part, and what it does</h1>` + (groups.filter(([, l]) => l.length).map(([c, l]) =>
      `<h2>${esc(c)}</h2><div class="grid">${l.map(card).join("")}</div>`).join("") || "<p>No parts match. Try another word.</p>");
}

$("#search").addEventListener("input", render);
$("#sort").addEventListener("change", () => { history.replaceState(null, "", location.pathname); render(); });
addEventListener("hashchange", () => { $("#search").value = ""; render(); scrollTo(0, 0); });
$("#sort").insertAdjacentHTML("afterend", `<select id="currency" aria-label="Currency" style="width:100%;margin-top:8px;padding:8px;font:inherit;background:var(--bg);color:var(--text);border:1px solid var(--line);border-radius:4px">${CURRENCIES.map(c => `<option>${c}</option>`).join("")}</select>`);
try { const saved = localStorage.getItem("currency"); if (CURRENCIES.includes(saved)) currency = saved; } catch {}
$("#currency").value = currency;
$("#currency").addEventListener("change", () => {
  currency = $("#currency").value;
  try { localStorage.setItem("currency", currency); } catch {}
  render();
});
render();

// Daily exchange rates from frankfurter.dev
fetch("https://api.frankfurter.dev/v2/rates?base=USD&quotes=" + CURRENCIES.slice(1).join(","))
  .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .then(rows => { for (const x of rows) { rates[x.quote] = x.rate; rateDate = x.date; } render(); })
  .catch(() => $("#currency").title = "Exchange rates unavailable, showing USD");

fetch("parts.txt", {cache: "no-cache"})
  .then(r => { if (!r.ok) throw new Error("parts.txt was not found."); return r.text(); })
  .then(text => { all = parse(text); render(); })
  .catch(e => $("#page").textContent = "Could not load parts. " + e.message);