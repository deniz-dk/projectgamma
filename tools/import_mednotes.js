/* Copies the live MedNotes blocks into Project Gamma.

     node tools/import_mednotes.js /path/to/mednotes

   For every block marked "live" in MedNotes' content/catalog.json it writes, under content/med/<block>/:
     bundle.js   the block's own data and visuals, wrapped so several blocks can share one page
     img/        the lecture-slide figures
   and content/med/catalog.json, the light index (subjects, blocks, weeks, lectures) the site's menus are built from.
   The heavy notes stay in bundle.js and are only loaded when someone opens that block.
   Run it again whenever MedNotes changes. Nothing in MedNotes is modified. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const SRC = path.resolve(process.argv[2] || "");
const OUT = path.resolve(__dirname, "..", "content", "med");
if (!fs.existsSync(path.join(SRC, "content", "catalog.json"))) { console.error("usage: node tools/import_mednotes.js /path/to/mednotes"); process.exit(1); }
const cat = JSON.parse(fs.readFileSync(path.join(SRC, "content", "catalog.json"), "utf8"));

// The block's build.py lists its data files and its visual files; read both lists from it.
function fileLists(dir) {
  // A build.py that builds its lists in code (e.g. PoM Cardiology) names them DATA and VIZ: ask Python for those first.
  try {
    const out = require("child_process").execFileSync("python3", ["-I", "-c", "import importlib.util,json,sys;s=importlib.util.spec_from_file_location('b',sys.argv[1]);m=importlib.util.module_from_spec(s);s.loader.exec_module(m);print(json.dumps([getattr(m,'DATA',None),getattr(m,'VIZ',None)]))", path.join(dir, "build.py")], { encoding: "utf8" });
    const [d, v] = JSON.parse(out);
    if (Array.isArray(d) && Array.isArray(v)) return { data: d, viz: v };
  } catch (e) {}
  const b = fs.readFileSync(path.join(dir, "build.py"), "utf8");
  const lists = [...b.matchAll(/\[([^\[\]]*\.js'[^\[\]]*)\]/g)].map((m) => m[1].match(/'([^']+\.js)'/g).map((s) => s.slice(1, -1)));
  const data = lists.find((l) => l.some((f) => /^(w\d+|exam|story|gloss|sheet|flow|figs)/.test(f) && !/^viz/.test(f)));
  const viz = lists.find((l) => l.every((f) => /^viz/.test(f)));
  return { data: data || [], viz: viz || [] };
}
// Block 4 keeps its visual map in app.js (const VMAP={...}); later blocks build VMAPX in their visual files.
function vmapFromApp(dir) {
  const a = fs.readFileSync(path.join(dir, "src", "app.js"), "utf8");
  const i = a.indexOf("const VMAP={");
  if (i < 0) return null;
  let d = 0, j = a.indexOf("{", i);
  for (let k = j; k < a.length; k++) { if (a[k] === "{") d++; else if (a[k] === "}" && --d === 0) return a.slice(j, k + 1); }
  return null;
}
const strip = (h) => String(h || "").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const index = { source: "MedNotes", subjects: [] };
let icon = 0;
for (const course of cat.courses) {
  const subj = { id: course.slug, title: course.title, short: course.short, blurb: course.blurb, courses: [] };
  for (const blk of course.blocks || []) {
    if (blk.status !== "live" || !blk.app) continue;
    const dir = path.join(SRC, "blocks", blk.app);
    if (!fs.existsSync(dir)) continue;
    const { data, viz } = fileLists(dir);
    const read = (f) => fs.readFileSync(path.join(dir, "src", f), "utf8");
    const dataJs = data.filter((f) => fs.existsSync(path.join(dir, "src", f))).map(read).join("\n");
    const vizJs = viz.filter((f) => fs.existsSync(path.join(dir, "src", f))).map(read).join("\n");
    const vmap = vmapFromApp(dir);
    // Load the data on its own to build the index.
    const ctx = { console };
    vm.createContext(ctx);
    vm.runInContext("var BK={weeks:[],cal:{},story:{},gloss:[],sheets:{},charts:[],figs:{}};var B4=BK;" + dataJs, ctx);
    const BK = ctx.BK;
    const id = blk.app;
    const units = BK.weeks.map((w, wi) => {
      let n = 0;
      return {
        n: wi + 1, wk: w.n, title: w.title, blurb: w.blurb || "",
        groups: w.groups.map((g) => ({
          name: g.name,
          lessons: g.lectures.map((l) => ({
            n: ++n, id: l.id, title: l.title, who: l.who || "", y: l.y || 1, mins: l.mins || 0, big: l.big || "",
            nlos: (l.los || []).length, ncards: (l.cards || []).length, nsecs: (l.secs || []).length,
            charts: (BK.charts || []).filter((c) => c.br.some((b) => b.l.includes(l.id))).map((c) => c.id),
          })),
        })),
        sheet: !!(BK.sheets && BK.sheets[w.n]),
      };
    });
    subj.courses.push({
      id, title: blk.title, sub: blk.subtitle || "", weeks: blk.weeks || "", icon: ++icon,
      units,
      charts: (BK.charts || []).map((c) => ({ id: c.id, title: c.title, q: c.q, n: c.br.length })),
      gloss: (BK.gloss || []).length,
    });
    // The bundle: everything inside one function so two blocks' visuals never clash, then handed to the site.
    const bundle = `/* ${blk.title}: ${blk.subtitle}. Copied from MedNotes blocks/${blk.app} by tools/import_mednotes.js. Do not edit here. */
(function () {
"use strict";
const BK = {weeks:[],cal:{},story:{},gloss:[],sheets:{},charts:[],figs:{}}; const B4 = BK;
${dataJs}
${vizJs}
const VM = ${vmap ? vmap : "(typeof VMAPX !== 'undefined' ? VMAPX : {})"};
GM_MED_REGISTER(${JSON.stringify(id)}, { BK, V: typeof V !== "undefined" ? V : {}, VM, mountViz: typeof mountViz === "function" ? mountViz : () => {}, stopAllViz: typeof stopAllViz === "function" ? stopAllViz : () => {} });
})();
`;
    const bdir = path.join(OUT, id);
    fs.mkdirSync(bdir, { recursive: true });
    fs.writeFileSync(path.join(bdir, "bundle.js"), bundle);
    if (fs.existsSync(path.join(dir, "img"))) fs.cpSync(path.join(dir, "img"), path.join(bdir, "img"), { recursive: true });
    console.log(`${id}: ${units.length} weeks, ${units.reduce((a, u) => a + u.groups.reduce((b, g) => b + g.lessons.length, 0), 0)} lectures, bundle ${Math.round(bundle.length / 1024)} KB`);
  }
  index.subjects.push(subj);
}
fs.writeFileSync(path.join(OUT, "catalog.json"), JSON.stringify(index, null, 1));
console.log("wrote", path.join(OUT, "catalog.json"));
