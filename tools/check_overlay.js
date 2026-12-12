// Checks that a block's overlay (overlay/med/<block>/overlay.json) still fits its imported notes:
// every lecture, section title and visual it names must exist. Run by build.py; exits 1 with a list if not.
// Usage: node tools/check_overlay.js content/med/<block>/bundle.js overlay/med/<block>/overlay.json
const fs = require("fs"), vm = require("vm");
const [bundle, ovf] = process.argv.slice(2);
let reg = null;
const noop = () => {};
const ctx = { matchMedia: () => ({ matches: false, addEventListener: noop }), IntersectionObserver: function () { return { observe: noop }; },
  document: { addEventListener: noop, querySelectorAll: () => [], createElement: () => ({}) }, addEventListener: noop, console };
ctx.window = ctx.self = ctx;
ctx.GM_MED_REGISTER = (id, o) => { reg = o; };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(bundle, "utf8"), ctx);
const ov = JSON.parse(fs.readFileSync(ovf, "utf8")), bad = [], secs = {};
reg.BK.weeks.forEach((w) => w.groups.forEach((g) => g.lectures.forEach((l) => { secs[l.id] = new Set(l.secs.map((s) => s.t)); })));
const sec = (l, t, why) => { if (!secs[l]) bad.push(`${why}: no lecture ${l}`); else if (!secs[l].has(t)) bad.push(`${why}: ${l} has no section "${t}"`); };
(ov.replace || []).forEach(([l, t]) => sec(l, t, "replace"));
Object.entries(ov.figs || {}).forEach(([l, o]) => Object.keys(o).forEach((t) => sec(l, t, "figs")));
(ov.hide || []).forEach((v) => { if (!reg.V || !reg.V[v]) bad.push(`hide: no visual ${v}`); });
if (bad.length) { console.log(bad.join("\n")); process.exit(1); }
