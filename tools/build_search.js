// Builds med/search.json: the text of every block's notes, glossary, study sheets and flowcharts, for the search finder.
// Usage: node tools/build_search.js <content/med dir> <out file>
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const [, , dir, out] = process.argv;
const cat = JSON.parse(fs.readFileSync(path.join(dir, "catalog.json"), "utf8"));
const plain = (h) => String(h || "")
  .replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ")
  .replace(/<br\s*\/?>|<\/(p|li|div|h\d|tr|td|th)>/gi, " · ")
  .replace(/<[^>]+>/g, " ")
  .replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&[a-z]+;/g, " ")
  .replace(/(\s*·\s*)+/g, " · ").replace(/\s+/g, " ").replace(/^ · | · $/g, "").trim();
// Bold or highlighted words are where the notes name a term they explain
const keys = (h) => [...String(h || "").matchAll(/<(b|strong|span class=['"]k['"])>([\s\S]*?)<\/(b|strong|span)>/gi)].map((m) => plain(m[2])).filter((x) => x && x.length < 60);
const blocks = (cat.blocks || cat.courses || cat).filter ? (cat.blocks || cat.courses || cat) : [];
const idx = { v: 1, blocks: [], secs: [], gloss: [], sheets: [], charts: [] };
for (const ent of fs.readdirSync(dir).filter((d) => fs.existsSync(path.join(dir, d, "bundle.js"))).sort()) {
  // The bundles also carry drawing code for the browser; anything browser-only they touch at load gets a harmless stand-in
  const stub = () => new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => 0 : k === "matches" ? false : stub()), apply: () => stub(), construct: () => stub() });
  let reg = null, src = fs.readFileSync(path.join(dir, ent, "bundle.js"), "utf8");
  const box = { GM_MED_REGISTER: (id, o) => (reg = { id, ...o }), console, setTimeout, clearTimeout };
  box.window = box; box.globalThis = box;
  for (let tries = 0; tries < 40 && !reg; tries++) {
    try { vm.runInNewContext(src, box, { filename: ent }); }
    catch (e) { const m = /^(\w+) is not defined/.exec(e.message); if (!m || e.name !== "ReferenceError") throw e; box[m[1]] = stub(); }
  }
  if (!reg) continue;
  const BK = reg.BK, b = idx.blocks.length;
  idx.blocks.push(reg.id);
  BK.weeks.forEach((w) => w.groups.forEach((g) => g.lectures.forEach((l) => {
    (l.secs || []).forEach((s, k) => idx.secs.push({
      b, w: w.n, l: l.id, lt: l.title, k, t: s.t, y: s.y || "M",
      lo: (s.lo || []).map((i) => (l.los || [])[i - 1]).filter(Boolean).join(" · "),
      kw: [...new Set(keys(s.h))].join(" | "),
      x: plain(s.h),
      ...(k === 0 ? { big: plain(l.big) } : {}),
    }));
  })));
  (BK.gloss || []).forEach((e) => idx.gloss.push({ b, t: e[0], d: plain(e[1]), a: e[2] || [] }));
  Object.entries(BK.sheets || {}).forEach(([w, sh]) => (sh.branches || []).forEach((br, i) => idx.sheets.push({
    b, w: +w, i, t: plain(br.t), q: plain(br.q), x: (br.n || []).map((n) => plain(n[0]) + ": " + plain(n[1])).join(" · ") + (br.x ? " · " + plain(br.x) : ""),
  })));
  (BK.charts || []).forEach((c) => idx.charts.push({
    b, id: c.id, t: plain(c.title), q: plain(c.q),
    br: c.br.map((r) => ({ n: plain(r.n), x: plain(r.tell) + " · " + r.r.map((z) => plain(z[1])).join(" · "), l: r.l })),
    s: (c.sum || []).map(plain).join(" · "),
  }));
}
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, JSON.stringify(idx));
console.log("search index", out, idx.secs.length, "sections,", idx.gloss.length, "terms,", idx.sheets.length, "sheet branches,", idx.charts.length, "flowcharts,", Math.round(fs.statSync(out).size / 1024) + " KB");
