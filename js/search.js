/* ============================================================
   Search: a finder over every course, block, week and lecture, and over the text of every block's notes.
   The notes' text comes from med/search.json (built by tools/build_search.js), fetched the first time search opens.

   A search for a term should land you where the term is taught, not bury you in every passing mention. So:
   - a glossary term (or one of its other names) gets its definition first, then the sections that teach it;
   - a section scores high when the term is its heading, is bolded or highlighted in it (the notes bold a term where
     they explain it), is followed by "is / are / means" (a definition), or is in the lecture's objectives;
   - sections that only mention it in passing are folded into one line per lecture, which opens on a tap;
   - flowcharts and study sheets that cover it get their own short group.
   ============================================================ */
const SRCH = { data: null, loading: null, sel: 0, block: "", recentKey: "gm-recent", t: 0, fixed: null };
const S_STOP = new Set("a an the of and or in on to for with is are was what how why when which does do vs versus".split(" "));

// Lower-case and plain letters, one character for one character, so a match's position is the same in the original
function sFold(s) {
  s = String(s || "").toLowerCase();
  let o = "";
  for (const ch of s) {
    const c = ch.normalize("NFD")[0];
    o += /[a-z0-9]/.test(c) ? c : " ";
  }
  return o;
}
const sRx = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
// A word matches at the start of a word, and a plural or "-ic/-ia" ending doesn't stop it
function sStem(w) {
  if (w.length > 5 && /(ies)$/.test(w)) return w.slice(0, -3);
  if (w.length > 4 && /(es|s)$/.test(w) && !/ss$/.test(w)) return w.replace(/(es|s)$/, "");
  return w;
}
// Everyday short forms and other names the glossary doesn't list as aliases
const S_SYN = [["aspirin", "asa", "acetylsalicylic acid"], ["hemoglobin", "hb", "hgb"], ["red blood cell", "red cell", "rbc", "erythrocyte"], ["white blood cell", "white cell", "wbc", "leukocyte"], ["platelet", "plt", "thrombocyte"], ["blood pressure", "bp"], ["heart rate", "hr"], ["myocardial infarction", "mi", "heart attack"], ["vitamin b12", "b12", "cobalamin"], ["folate", "folic acid", "b9"], ["acetaminophen", "paracetamol", "tylenol"], ["ibuprofen", "nsaid"], ["complete blood count", "cbc"]];
// The notes use Canadian/American medical spelling, so a British spelling in the search is read the same way
const S_SPELL = [[/haem/g, "hem"], [/anaem/g, "anem"], [/aemia/g, "emia"], [/oedem/g, "edem"], [/oesoph/g, "esoph"], [/paed/g, "ped"], [/foet/g, "fet"], [/oestr/g, "estr"], [/leucocyt/g, "leukocyt"], [/sulph/g, "sulf"], [/tumour/g, "tumor"], [/colour/g, "color"], [/behaviour/g, "behavior"], [/\bvit /g, "vitamin "]];
function sWords(q) {
  let f = " " + sFold(q).replace(/\s+/g, " ").trim() + " ";
  S_SPELL.forEach(([a, b]) => (f = f.replace(a, b)));
  return f.split(" ").filter(Boolean);
}
// The pattern for a phrase: each word at a word start, anything that isn't a letter between them
function sPhraseRx(words, flags = "g") {
  if (!words.length) return null;
  // A short abbreviation (DIC, HSC, ITP) matches only itself or its plural, not every longer word it starts
  const last = words[words.length - 1], tail = last.length <= 3 ? "s?(?![a-z0-9])" : "[a-z0-9]*";
  return new RegExp("(^|[^a-z0-9])(" + words.map((w, i) => sRx(i === words.length - 1 && w.length > 3 ? sStem(w) : w)).join("[^a-z0-9]+") + tail + ")", flags);
}
// Every match of a pattern from sPhraseRx, as [start, end] of the words themselves
function sHits(rx, s, max = 400) {
  const out = [];
  rx.lastIndex = 0;
  let m;
  while ((m = rx.exec(s)) && out.length < max) {
    const a = m.index + m[1].length;
    out.push([a, a + m[2].length]);
    if (rx.lastIndex === m.index) rx.lastIndex++;
  }
  return out;
}

function searchNav() {
  const out = [];
  GM_SUBJECTS.forEach((s) => {
    out.push({ k: "Course", t: s.title, ctx: s.courses.length ? `${s.courses.length} ${s.courses.length === 1 ? "block" : "blocks"}` : "Coming soon", h: "#subject/" + s.id });
    s.courses.forEach((c) => {
      out.push({ k: "Block", t: c.title + (c.sub ? ": " + c.sub : ""), ctx: s.title, h: "#course/" + c.id, c: c.id });
      (c.charts || []).forEach((x) => out.push({ k: "Flowchart", t: x.title, ctx: `${c.title} · ${x.q}`, h: `#course/${c.id}/flowcharts/${x.id}`, c: c.id }));
      c.units.forEach((u) => {
        out.push({ k: isMed(c) ? "Week" : "Unit", t: `${unitName(c, u)}: ${u.title}`, ctx: `${c.title}`, h: unitHref(c, u), c: c.id });
        u.lessons.forEach((l) => out.push({ k: isMed(c) ? "Lecture" : "Lesson", t: lessonName(c, l), ctx: `${c.title} › ${unitName(c, u)}${l.who ? " · " + l.who : ""}`, h: itemHref(c, u, l, 0), c: c.id }));
        if (u.sheet) out.push({ k: "Sheet", t: `${unitName(c, u)} study sheet`, ctx: `${c.title} · ${u.title}`, h: unitHref(c, u) + "/sheet", c: c.id });
      });
    });
  });
  return out;
}

/* ---------- loading and preparing the notes' text ---------- */
function searchLoad() {
  if (SRCH.data) return Promise.resolve(SRCH.data);
  if (SRCH.loading) return SRCH.loading;
  SRCH.loading = fetch("med/search.json").then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then((d) => {
    const unitOf = {}, lecHref = {};
    GM_SUBJECTS.forEach((s) => s.courses.forEach((c) => c.units.forEach((u) => {
      unitOf[c.id + ":" + u.wk] = u;
      u.lessons.forEach((l) => (lecHref[l.id] = { h: itemHref(c, u, l, 0), c, u }));
    })));
    d.secs.forEach((s) => {
      s.cid = d.blocks[s.b];
      s.f = { t: sFold(s.t), lt: sFold(s.lt), lo: sFold(s.lo), kw: sFold(s.kw), x: sFold(s.x), big: sFold(s.big || "") };
      const L = lecHref[s.l];
      s.h = L ? L.h : "#course/" + s.cid;
      s.wk = L ? unitName(L.c, L.u) : "Week " + s.w;
    });
    d.gloss.forEach((g) => { g.cid = d.blocks[g.b]; g.names = [g.t, ...(g.a || [])].map(sFold).map((x) => x.trim().replace(/\s+/g, " ")).filter(Boolean); });
    d.sheets.forEach((x) => { x.cid = d.blocks[x.b]; const u = unitOf[x.cid + ":" + x.w]; x.h = u ? unitHref(courseById(x.cid), u) + "/sheet" : "#course/" + x.cid; x.f = sFold(x.t + " · " + x.q + " · " + x.x); });
    d.charts.forEach((c) => { c.cid = d.blocks[c.b]; c.br.forEach((b) => (b.f = sFold(b.n + " · " + b.x))); c.f = sFold(c.t + " · " + c.q + " · " + c.s); });
    // Every word the notes use, for "did you mean"
    const vocab = new Map();
    const add = (s, w) => sFold(s).split(" ").forEach((x) => { if (x.length > 3) vocab.set(x, (vocab.get(x) || 0) + w); });
    d.gloss.forEach((g) => add(g.t + " " + (g.a || []).join(" "), 5));
    d.secs.forEach((s) => add(s.t + " " + s.kw, 2));
    d.vocab = vocab;
    SRCH.data = d;
    return d;
  });
  SRCH.loading.catch(() => (SRCH.loading = null));
  return SRCH.loading;
}

/* ---------- scoring ---------- */
// How many times a pattern appears, and where first
function sCount(rx, s) {
  const h = sHits(rx, s, 60);
  return { n: h.length, first: h.length ? h[0][0] : -1 };
}
// Where the folded text reads like a definition of the phrase: "X is", "X (abbrev) are", "X means", "X refers to"
function sDefRx(phrases) {
  return phrases.map((w) => new RegExp("(^|[^a-z0-9])(" + w.map(sRx).join("[^a-z0-9]+") + "[a-z0-9]{0,3}(?: +[a-z0-9]{1,8}){0,2}? +(?:is|are|means|refers to|describes|also called|is called|are called)) "));
}
function sDefAt(defRx, f) {
  for (const rx of defRx) { const m = rx.exec(f); if (m) return m.index + m[1].length; }
  return -1;
}
function scoreSec(s, Q) {
  const f = s.f;
  let sc = 0, why = "", pos = -1, n = 0;
  // Every word of the search has to be somewhere in the section
  const all = f.t + " " + f.lt + " " + f.lo + " " + f.kw + " " + f.x + " " + f.big;
  let hasPhrase = false;
  for (const rx of Q.phraseRx) if (sHits(rx, all, 1).length) { hasPhrase = true; break; }
  if (!hasPhrase && !(Q.wordRx.length > 1 && Q.wordRx.every((rx) => sHits(rx, all, 1).length))) return null;
  for (let pi = 0; pi < Q.phraseRx.length; pi++) {
    const rx = Q.phraseRx[pi], ph = Q.phrases[pi].join(" ");
    const inT = sCount(rx, f.t), inKw = sCount(rx, f.kw), inX = sCount(rx, f.x), inLt = sCount(rx, f.lt), inLo = sCount(rx, f.lo), inBig = sCount(rx, f.big);
    let v = 0;
    if (inT.n) { const hl = f.t.replace(/\s+/g, " ").trim().length || 1; v += 55 + 40 * Math.min(1, ph.length / hl); why = why || "Section on it"; }
    if (inKw.n) {
      // A bolded or highlighted word that is the term itself, not just a phrase containing it
      const items = s.kw.split(" | ").map((k) => sFold(k).trim().replace(/\s+/g, " "));
      const exact = items.some((k) => Q.forms.has(k) || Q.forms.has(sStem(k)));
      v += exact ? 45 : 22;
      why = why || (exact ? "Explained here" : "Key point");
    }
    if (inX.n) {
      v += Math.min(24, 7 * Math.log2(1 + inX.n));
      if (inX.first >= 0 && inX.first < 320) v += 8;
      n += inX.n;
      if (pos < 0) pos = inX.first;
    }
    if (inLt.n) {
      // A lecture named for the term ("Approach to thrombocytopenia") is the place to start
      const core = f.lt.replace(/\b(approach to|introduction to|intro to|overview of|principles of|the|an?|and|in|of|pediatrics|adults|online lab)\b/g, " ").replace(/\s+/g, " ").trim();
      v += s.k === 0 ? (core && ph.length >= core.length * 0.6 ? 95 : 28) : 14;
      if (s.k === 0 && core && ph.length >= core.length * 0.6) why = "The lecture on it";
      why = why || "Lecture topic";
    }
    if (inLo.n) { v += 16; why = why || "Learning objective"; }
    if (inBig.n) v += 10;
    sc = Math.max(sc, v * Q.pw[pi]);
  }
  if (!sc) {
    // The words are all there but not side by side
    Q.wordRx.forEach((rx) => { const a = sCount(rx, f.t), b = sCount(rx, f.x), c = sCount(rx, f.kw); sc += (a.n ? 14 : 0) + (c.n ? 8 : 0) + Math.min(10, 3 * b.n); if (pos < 0 && b.first >= 0) pos = b.first; n += b.n; });
    sc = sc / Math.max(1, Q.wordRx.length) + 4;
  }
  const d = sDefAt(Q.defRx, f.x);
  if (d >= 0) { sc += 30; pos = d; why = why === "Section on it" ? why : "Defined here"; }
  if (s.y === "H") sc += 6; else if (s.y === "M") sc += 3;
  return { s, sc, why, pos, n };
}

// The search, pulled apart: its words, the term it names (if any), and every form to look for
function sQuery(q, d) {
  const words = sWords(q).filter((w) => !S_STOP.has(w) || sWords(q).length === 1);
  const key = words.join(" ");
  const terms = [];
  if (d && key.length >= 2) {
    const ks = sStem(key);
    d.gloss.forEach((g) => { if (g.names.some((x) => x === key || sStem(x) === ks || x === ks)) terms.push(g); });
  }
  // Still typing: finish the word to the closest term, so "reticulocyt" already finds Reticulocyte
  let done = "";
  if (d && !terms.length && key.length >= 4 && !d.vocab.has(key.split(" ").pop())) {
    let best = null;
    d.gloss.forEach((g) => g.names.forEach((x, i) => {
      if (!x.startsWith(key) || x === key) return;
      const r = x.length + (i ? 3 : 0) + (x.split(" ").length - key.split(" ").length) * 6;
      if (!best || r < best[0]) best = [r, g, x];
    }));
    if (best) {
      const name = best[2];
      d.gloss.forEach((g) => { if (g.names.includes(name)) terms.push(g); });
      done = name;
    } else {
      const parts = key.split(" "), last = parts.pop();
      if (last.length >= 4 && !d.vocab.has(last)) {
        let w = null;
        d.vocab.forEach((f, x) => { if (x.startsWith(last) && (!w || f > w[1])) w = [x, f]; });
        if (w) done = [...parts, w[0]].join(" ");
      }
    }
  }
  // Look for the search as typed, and for every other name of the term it matches
  const forms = new Set([key, sStem(key)]);
  if (done) { forms.add(done); forms.add(sStem(done)); }
  terms.forEach((g) => g.names.forEach((x) => { forms.add(x); forms.add(sStem(x)); }));
  S_SYN.forEach((row) => { if (row.includes(key) || row.includes(sStem(key)) || row.some((x) => x + "s" === key)) row.forEach((x) => forms.add(x)); });
  const main = new Set([key, sStem(key), done, ...terms.map((g) => g.names[0])]);
  const phrases = [...new Set([...forms].filter((x) => x.length > 1))].map((x) => x.split(" ")).filter((w) => w.length);
  return {
    pw: phrases.map((w) => (main.has(w.join(" ")) || main.has(sStem(w.join(" "))) ? 1 : 0.75)),
    key, words, terms, forms, phrases, len: key.length, done,
    phraseRx: phrases.map((w) => sPhraseRx(w)),
    defRx: sDefRx(phrases),
    wordRx: words.map((w) => sPhraseRx([w])),
  };
}

// A short piece of the text around a match, with every match marked
function sSnip(orig, pos, Q, span = 190) {
  if (!orig) return "";
  let a = Math.max(0, pos < 0 ? 0 : pos - 60), b = Math.min(orig.length, a + span);
  if (a > 0) { const sp = orig.lastIndexOf(" ", a); a = sp > a - 25 && sp > 0 ? sp + 1 : a; }
  if (b < orig.length) { const sp = orig.indexOf(" ", b); b = sp > 0 && sp < b + 25 ? sp : b; }
  return (a > 0 ? "…" : "") + sMark(orig.slice(a, b), Q) + (b < orig.length ? "…" : "");
}
function sMark(text, Q) {
  const f = sFold(text), hits = [];
  [...Q.phraseRx, ...Q.wordRx].forEach((rx) => hits.push(...sHits(rx, f)));
  hits.sort((x, y) => x[0] - y[0] || y[1] - x[1]);
  let o = "", at = 0;
  hits.forEach(([s, e]) => { if (s < at) return; o += esc(text.slice(at, s)) + "<mark>" + esc(text.slice(s, e)) + "</mark>"; at = e; });
  return o + esc(text.slice(at));
}

const sHitsAll = (Q, f) => Q.phraseRx.reduce((a, rx) => a + sHits(rx, f, 20).length, 0);
// Closest words the notes use, for a search that finds nothing
function sNear(q, d) {
  const w = sFold(q).trim();
  if (w.length < 4 || !d) return [];
  const dist = (a, b) => {
    if (Math.abs(a.length - b.length) > 2) return 9;
    const m = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) m[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return m[a.length][b.length];
  };
  const last = w.split(" ").pop(), head = w.slice(0, w.length - last.length);
  const lim = last.length > 7 ? 2 : 1;
  if (w.includes(" ")) {
    const g = d.gloss.map((x) => [x.names[0], dist(w, x.names[0])]).filter((x) => x[1] <= 2).sort((a, b) => a[1] - b[1]);
    if (g.length) return [...new Set(g.map((x) => x[0]))].slice(0, 3);
  }
  return [...d.vocab.entries()].map(([x, f]) => [x, dist(last, x), f]).filter((x) => x[1] <= lim && x[0] !== last).sort((a, b) => a[1] - b[1] || b[2] - a[2]).slice(0, 3).map((x) => head + x[0]);
}

/* ---------- drawing the results ---------- */
const sBlockTitle = (cid) => { const c = courseById(cid); return c ? c.title : cid; };
const sItem = (o) => `<a class="pitem${o.cls ? " " + o.cls : ""}" href="${o.h}"${o.jump ? ` data-jump='${esc(JSON.stringify(o.jump))}'` : ""}><span class="pk">${o.k}</span><span class="pt">${o.t}</span>${o.ctx ? `<span class="pc">${o.ctx}</span>` : ""}${o.snip ? `<span class="ps">${o.snip}</span>` : ""}</a>`;

function runSearch() {
  const raw = $("#pq").value, q = raw.trim();
  const box = $("#pres");
  SRCH.sel = 0;
  if (!q) { box.innerHTML = sEmptyHTML(); sWire(); return; }
  const d = SRCH.data;
  const Q = sQuery(q, d);
  const navAll = searchNav();
  const nav = navAll.filter((x) => { const f = sFold(x.t + " " + x.ctx + " " + x.k); return Q.words.length && Q.words.every((w) => sHits(sPhraseRx([w]), f, 1).length); })
    .filter((x) => !SRCH.block || !x.c || x.c === SRCH.block);
  let html = "";
  if (!d) {
    html += nav.length ? `<p class="plab">Go to</p>` + nav.slice(0, 12).map((x) => sItem({ k: x.k, t: esc(x.t), ctx: esc(x.ctx), h: x.h })).join("") : "";
    html += `<p class="pload">${SRCH.loading ? "Loading the notes so you can search inside them…" : "The notes couldn’t load for searching. Check your connection and try again."}</p>`;
    box.innerHTML = html; sWire();
    if (!SRCH.loading) searchLoad().then(() => { if ($("#pq").value === raw) runSearch(); }, () => {});
    return;
  }
  const inBlock = (cid) => !SRCH.block || cid === SRCH.block;
  // Sections, scored
  const scored = [], blocksHit = new Map();
  if (Q.key.length >= 2) d.secs.forEach((s) => { const r = scoreSec(s, Q); if (r) { scored.push(r); blocksHit.set(s.cid, (blocksHit.get(s.cid) || 0) + 1); } });
  const secs = scored.filter((r) => inBlock(r.s.cid)).sort((a, b) => b.sc - a.sc);
  // The term's definition, one card for each block that defines it (the same wording only once)
  const defs = [], seenDef = new Set();
  Q.terms.filter((g) => inBlock(g.cid)).sort((a, b) => (a.names[0] === Q.key ? 0 : 1) - (b.names[0] === Q.key ? 0 : 1)).forEach((g) => { const k = sFold(g.d).slice(0, 60); if (!seenDef.has(k) && !seenDef.has(g.cid)) { seenDef.add(k); seenDef.add(g.cid); defs.push(g); } });
  // Glossary terms that start with what's typed, while you're still typing
  const near = Q.terms.length || Q.key.length < 3 ? [] : d.gloss.filter((g) => inBlock(g.cid) && g.names.some((x) => x.startsWith(Q.key) || (" " + x).includes(" " + Q.key))).reduce((m, g) => (m.find((x) => x.t.toLowerCase() === g.t.toLowerCase()) ? m : m.concat(g)), []).sort((a, b) => a.t.length - b.t.length).slice(0, 4);

  // Strong sections are where it's taught; the rest are passing mentions, folded by lecture
  const top = secs.length ? secs[0].sc : 0;
  const strongCut = Math.max(55, Math.min(top * 0.35, 65));
  const best = [], seenLec = new Map();
  for (const r of secs) {
    if (best.length >= (defs.length ? 3 : 5)) break;
    if (r.sc < strongCut) break;
    if ((seenLec.get(r.s.l) || 0) >= 2) continue;
    seenLec.set(r.s.l, (seenLec.get(r.s.l) || 0) + 1);
    best.push(r);
  }
  const bestSet = new Set(best);
  const rest = new Map();
  secs.forEach((r) => { if (bestSet.has(r)) return; const k = r.s.l; if (!rest.has(k)) rest.set(k, []); rest.get(k).push(r); });
  const restList = [...rest.values()].sort((a, b) => b[0].sc - a[0].sc);
  // Flowcharts and study sheets that cover it
  const tests = (f) => Q.phraseRx.some((rx) => sHits(rx, f, 1).length) || (Q.wordRx.length > 1 && Q.wordRx.every((rx) => sHits(rx, f, 1).length));
  const aids = [];
  if (Q.key.length >= 2) {
    d.charts.forEach((c) => { if (!inBlock(c.cid)) return; const bi = c.br.findIndex((b) => tests(b.f)); if (bi >= 0 || tests(c.f)) aids.push({ k: "Flowchart", t: esc(c.t), ctx: esc(sBlockTitle(c.cid) + (bi >= 0 ? " · " + c.br[bi].n : "")), h: `#course/${c.cid}/flowcharts/${c.id}`, jump: bi >= 0 ? { sel: `#br-${c.id}-${bi}`, q } : { q }, w: (tests(sFold(c.t + " " + c.q)) ? 30 : 0) + (bi >= 0 && tests(sFold(c.br[bi].n)) ? 20 : 0) + sHitsAll(Q, c.f) }); });
    d.sheets.forEach((x) => { if (!inBlock(x.cid) || !tests(x.f)) return; aids.push({ k: "Sheet", t: esc(x.t), ctx: esc(`${sBlockTitle(x.cid)} · Week ${x.w} study sheet`), h: x.h, jump: { sel: `.mmb.c${x.i}`, q }, w: (tests(sFold(x.t + " " + x.q)) ? 30 : 0) + sHitsAll(Q, x.f) }); });
    aids.sort((a, b) => b.w - a.w);
  }

  // Block filter, once the results span more than one block
  if (blocksHit.size > 1 || SRCH.block) {
    const chips = [["", "All blocks", [...blocksHit.values()].reduce((a, b) => a + b, 0)], ...d.blocks.filter((b) => blocksHit.has(b) || b === SRCH.block).map((b) => [b, sBlockTitle(b), blocksHit.get(b) || 0])];
    html += `<div class="pblocks" role="group" aria-label="Search in">${chips.map(([id, t, n]) => `<button type="button" data-blk="${id}" aria-pressed="${SRCH.block === id}">${esc(t)}<span>${n}</span></button>`).join("")}</div>`;
  }
  defs.slice(0, 2).forEach((g) => {
    html += `<div class="pdef"><p class="plab">${defs.length > 1 ? esc(sBlockTitle(g.cid)) + " · " : ""}Definition</p><b>${esc(g.t)}</b>${g.a && g.a.length ? `<span class="pal">Also: ${esc(g.a.slice(0, 4).join(", "))}</span>` : ""}<p>${esc(g.d)}</p><a class="pgl" href="#course/${g.cid}/glossary" data-jump='${esc(JSON.stringify({ gloss: g.t }))}'>In the ${esc(sBlockTitle(g.cid))} glossary ${ico("chev")}</a></div>`;
  });
  if (best.length) {
    html += `<p class="plab">${defs.length || Q.terms.length ? "Where it’s taught" : "Best matches"}</p>`;
    html += best.map((r) => sItem({ cls: "pbest", k: r.why || "Notes", t: `${esc(r.s.t)}`, ctx: esc(`${r.s.lt} · ${sBlockTitle(r.s.cid)} · ${r.s.wk}`), snip: sSnip(r.s.x, r.pos, Q), h: r.s.h, jump: { l: r.s.l, k: r.s.k, q } })).join("");
  }
  if (near.length) html += `<p class="plab">Terms</p>` + near.map((g) => `<button type="button" class="pitem pterm" data-term="${esc(g.t)}"><span class="pk">Term</span><span class="pt">${sMark(g.t, Q)}</span><span class="pc">${esc(g.d.length > 110 ? g.d.slice(0, 108) + "…" : g.d)}</span></button>`).join("");
  if (nav.length) html += `<p class="plab">Go to</p>` + nav.slice(0, best.length ? 4 : 8).map((x) => sItem({ k: x.k, t: sMark(x.t, Q), ctx: esc(x.ctx), h: x.h })).join("");
  if (aids.length) html += `<p class="plab">Flowcharts and study sheets</p>` + aids.slice(0, 4).map((x) => sItem(x)).join("");
  if (restList.length) {
    html += `<p class="plab">${best.length ? "Also mentioned in" : "Mentioned in"} · ${restList.length} lecture${restList.length === 1 ? "" : "s"}</p>`;
    html += restList.slice(0, 12).map((L) => {
      const s = L[0].s;
      return `<details class="pmore"><summary class="pitem"><span class="pk">${L.length} ${L.length === 1 ? "spot" : "spots"}</span><span class="pt">${esc(s.lt)}</span><span class="pc">${esc(sBlockTitle(s.cid) + " · " + s.wk)}</span></summary>${L.slice(0, 6).map((r) => sItem({ cls: "psub", k: "", t: esc(r.s.t), snip: sSnip(r.s.x, r.pos, Q, 150), h: r.s.h, jump: { l: r.s.l, k: r.s.k, q } })).join("")}</details>`;
    }).join("");
    if (restList.length > 12) html += `<p class="pnote">${restList.length - 12} more lectures mention it. Add a word to narrow it down.</p>`;
  }
  if (!html || (!best.length && !nav.length && !restList.length && !defs.length && !near.length && !aids.length)) {
    const sug = sNear(q, d).filter((x) => { const Z = sQuery(x, d); return d.secs.some((s2) => Z.phraseRx.some((rx) => sHits(rx, s2.f.x, 1).length || sHits(rx, s2.f.t, 1).length)); });
    if (sug.length && !SRCH.fixed) {
      SRCH.fixed = q;
      $("#pq").value = sug[0];
      runSearch();
      $("#pq").value = raw;
      SRCH.fixed = null;
      box.insertAdjacentHTML("afterbegin", `<p class="pfix">Showing results for <b>${esc(sug[0])}</b>. Nothing matched “${esc(q)}”.</p>`);
      return;
    }
    html = (SRCH.block ? `<div class="pblocks"><button type="button" data-blk="" aria-pressed="false">Search every block</button></div>` : "") +
      `<p class="pnone">Nothing in the notes matches “${esc(q)}”.${sug.length ? "" : " Try a shorter word or another name for it."}</p>` +
      (sug.length ? `<p class="plab">Did you mean</p>` + sug.map((x) => `<button type="button" class="pitem pterm" data-term="${esc(x)}"><span class="pk">Try</span><span class="pt">${esc(x)}</span></button>`).join("") : "");
  }
  box.innerHTML = html;
  sWire();
}

function sEmptyHTML() {
  const rec = sRecent();
  const here = hashParts();
  const c = here[0] === "course" && courseById(here[1]);
  let h = "";
  if (rec.length) h += `<p class="plab">Recent searches</p>` + rec.map((x) => `<button type="button" class="pitem pterm" data-term="${esc(x)}"><span class="pk">${ico("search")}</span><span class="pt">${esc(x)}</span></button>`).join("");
  h += `<p class="plab">Jump to</p>` + searchNav().filter((x) => x.k === "Block" || (x.k === "Course" && !x.ctx.startsWith("Coming"))).map((x) => sItem({ k: x.k, t: esc(x.t), ctx: esc(x.ctx), h: x.h })).join("");
  h += `<p class="phint">Search any term, like <button type="button" class="lnk" data-term="reticulocyte">reticulocyte</button> or <button type="button" class="lnk" data-term="heparin">heparin</button>. You get its definition and the sections that teach it first${c && isMed(c) ? ". Use the block buttons to stay in one block" : ""}.</p>`;
  return h;
}
function sRecent() { try { return JSON.parse(localStorage.getItem(SRCH.recentKey) || "[]").slice(0, 5); } catch (e) { return []; } }
function sRemember(q) {
  q = q.trim();
  if (q.length < 2) return;
  try { localStorage.setItem(SRCH.recentKey, JSON.stringify([q, ...sRecent().filter((x) => x.toLowerCase() !== q.toLowerCase())].slice(0, 5))); } catch (e) {}
}

function sItems() { return [...document.querySelectorAll("#pres .pitem")].filter((x) => x.offsetParent !== null); }
function sWire() {
  const box = $("#pres");
  const items = sItems();
  items.forEach((x, i) => x.setAttribute("aria-selected", i === SRCH.sel ? "true" : "false"));
  box.querySelectorAll("[data-term]").forEach((b) => (b.onclick = (e) => { e.preventDefault(); $("#pq").value = b.dataset.term; runSearch(); $("#pq").focus(); }));
  box.querySelectorAll("[data-blk]").forEach((b) => (b.onclick = () => { SRCH.block = b.dataset.blk; runSearch(); }));
  box.querySelectorAll("details.pmore").forEach((dd) => dd.addEventListener("toggle", () => { SRCH.sel = Math.max(0, sItems().indexOf(dd.querySelector("summary"))); sItems().forEach((x, i) => x.setAttribute("aria-selected", i === SRCH.sel ? "true" : "false")); }));
}
// Following a result: remember the search, and leave a note for the page to open the section and mark the words
function searchFollow(a, ev) {
  const href = a.getAttribute("href");
  if (!href) return;
  sRemember($("#pq").value);
  const j = a.dataset.jump ? JSON.parse(a.dataset.jump) : null;
  window.GM_JUMP = j;
  closeSearch();
  if (href === location.hash) {
    if (ev) ev.preventDefault();
    if (j) searchJump(document.querySelector("#main") || document);
  }
}
// Called by the notes pages once they're drawn
function searchJump(root) {
  const j = window.GM_JUMP;
  if (!j || !root) return;
  window.GM_JUMP = null;
  if (j.gloss) {
    const f = root.querySelector("#glf");
    if (f) { f.value = j.gloss; f.dispatchEvent(new Event("input")); f.blur(); }
    return;
  }
  let el = null;
  if (j.l != null) el = root.querySelector(`.sec[id="${CSS.escape(j.l + "-s" + j.k)}"]`);
  else if (j.sel) el = root.querySelector(j.sel);
  if (!el) return;
  if (el.tagName === "DETAILS") el.open = true;
  el.classList.add("jumped");
  if (j.q) {
    const Q = sQuery(j.q, SRCH.data);
    const rxs = [...Q.phraseRx, ...(Q.phraseRx.length ? [] : Q.wordRx)];
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentElement.closest("button, summary .yl, mark, script, style, svg") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    let first = null;
    nodes.forEach((n) => {
      const t = n.nodeValue, f = sFold(t), hits = [];
      rxs.forEach((rx) => hits.push(...sHits(rx, f)));
      if (!hits.length) return;
      hits.sort((a, b) => a[0] - b[0]);
      const frag = document.createDocumentFragment();
      let at = 0;
      hits.forEach(([s, e]) => { if (s < at) return; frag.append(t.slice(at, s)); const mk = document.createElement("mark"); mk.className = "hit"; mk.textContent = t.slice(s, e); frag.append(mk); if (!first) first = mk; at = e; });
      frag.append(t.slice(at));
      n.replaceWith(frag);
    });
    const target = first && el.querySelector("summary") && !el.querySelector("summary").contains(first) ? first : el;
    setTimeout(() => {
      const y = target.getBoundingClientRect().top + scrollY - (target === el ? 0 : innerHeight * 0.3) - (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--navh")) || 62) - 60;
      scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }, 60);
  } else el.scrollIntoView({ behavior: "smooth", block: "start" });
  el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash");
}

function openSearch() {
  closeMega();
  const p = $("#palette");
  p.hidden = false;
  document.documentElement.classList.add("menu-open");
  SRCH.block = "";
  $("#pq").value = "";
  runSearch();
  setTimeout(() => $("#pq").focus(), 20);
  searchLoad().then(() => { if (!p.hidden && $("#pq").value.trim()) runSearch(); }, () => { if (!p.hidden && $("#pq").value.trim()) runSearch(); });
}
function closeSearch() {
  const p = $("#palette");
  if (p.hidden) return;
  p.hidden = true;
  document.documentElement.classList.remove("menu-open");
}
function moveSel(dir) {
  const items = sItems();
  if (!items.length) return;
  SRCH.sel = (SRCH.sel + dir + items.length) % items.length;
  items.forEach((x, i) => x.setAttribute("aria-selected", i === SRCH.sel ? "true" : "false"));
  items[SRCH.sel].scrollIntoView({ block: "nearest" });
}
function searchEnter() {
  const a = sItems()[SRCH.sel];
  if (!a) return false;
  if (a.tagName === "SUMMARY") { a.parentElement.open = !a.parentElement.open; return true; }
  a.click();
  return true;
}
function searchInput() {
  clearTimeout(SRCH.t);
  SRCH.t = setTimeout(runSearch, SRCH.data ? 60 : 0);
}
