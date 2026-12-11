/* ============================================================
   PROJECT GAMMA: the study notes, copied in from MedNotes (Foundations of Medicine, Blocks 1, 3 and 4).
   The menus come from GM_MED_CATALOG (built into the page). The notes themselves are heavy, so each
   block's notes, flashcards, study sheets, flowcharts and visuals sit in med/<block>/bundle.js and are
   fetched the first time someone opens that block. tools/import_mednotes.js writes both.

   Each lecture is a lesson with three or four steps:
     Notes          the big idea, how it's tested, objectives, primer, then the sections (must know first)
     Flowcharts     the block's flowcharts that use this lecture (only where there are some)
     Rapid review   the lines to know cold
     Flashcards     the deck; your first-try score sets the lesson's mastery square
   Each week (unit) ends with its study sheet, and each block (course) has its flowcharts and a glossary.
   Progress is kept in this browser only (localStorage "gm-med-<block>").
   ============================================================ */
const MED = {}, MED_Q = {};
const YL = { H: "Must know", M: "Good to know", L: "Background" };
const KL = { tell: "Clue", bug: "Bugs", test: "Test", do: "Do", watch: "Watch", trap: "Trap" };
const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const medShuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- loading a block ---------- */
// Each bundle calls this when it has loaded.
function GM_MED_REGISTER(id, o) {
  MED[id] = medPrep(id, o);
  (MED_Q[id] || []).forEach(([ok]) => ok(MED[id]));
  delete MED_Q[id];
}
function medPrep(id, o) {
  const BK = o.BK, LEC = [], BY = {};
  BK.weeks.forEach((w) => w.groups.forEach((g) => g.lectures.forEach((l) => { l.week = w; l.group = g; LEC.push(l); BY[l.id] = l; })));
  const CH = BK.charts || [];
  LEC.forEach((l) => {
    l.story = (BK.story || {})[l.id] || "";
    l.charts = CH.filter((c) => c.br.some((b) => b.l.includes(l.id)));
    const x = (BK.cal || {})[l.id];
    if (x) l.exam = x.exam;
  });
  // The glossary: every term and its other names, longest first so "iron deficiency anemia" beats "anemia"
  const GL = new Map(), GLT = [];
  (BK.gloss || []).forEach(([t, d, al]) => { const e = { t, d }; [t, ...(al || [])].forEach((x) => { GL.set(x.toLowerCase(), e); GLT.push(x); }); });
  GLT.sort((a, b) => b.length - a.length);
  const isAcr = (x) => /^[A-Z0-9₂+\-−()]+$/.test(x) && x.length <= 6;
  const re = (list, f) => (list.length ? new RegExp("(?<![\\w-])(" + list.map(reEsc).join("|") + ")(?![\\w-])", f) : null);
  return { id, base: `med/${id}/`, BK, V: o.V, VM: o.VM || {}, mountViz: o.mountViz, stopAllViz: o.stopAllViz, LEC, BY, CH, GL, GRE: [re(GLT.filter((x) => !isAcr(x)), "gi"), re(GLT.filter(isAcr), "g")].filter(Boolean) };
}
function medLoad(cid) {
  return new Promise((ok, no) => {
    if (MED[cid]) return ok(MED[cid]);
    (MED_Q[cid] = MED_Q[cid] || []).push([ok, no]);
    if (document.querySelector(`script[data-med="${cid}"]`)) return;
    const s = document.createElement("script");
    s.src = `med/${cid}/bundle.js`;
    s.dataset.med = cid;
    s.onerror = () => { s.remove(); (MED_Q[cid] || []).forEach(([, bad]) => bad(new Error("The notes did not load"))); delete MED_Q[cid]; };
    document.head.appendChild(s);
  });
}
// Fills `el` once the block has loaded, unless the reader has moved on by then.
function medInto(el, cid, fill) {
  const here = location.hash;
  el.innerHTML = `<p class="medload">Loading the notes…</p>`;
  medLoad(cid).then((M) => {
    if (location.hash !== here || !el.isConnected) return;
    fill(M);
    medImgs(M, el);
  }, () => {
    if (el.isConnected) el.innerHTML = `<div class="empty"><b>The notes didn’t load.</b><span>Check your connection, then reload the page.</span></div>`;
  });
}
// Slide pictures are stored as img/… inside each block's folder
function medImgs(M, root) {
  root.querySelectorAll('img[src^="img/"]').forEach((i) => i.setAttribute("src", M.base + i.getAttribute("src")));
  root.querySelectorAll('[data-full^="img/"]').forEach((b) => (b.dataset.full = M.base + b.dataset.full));
}
function medStop() {
  Object.values(MED).forEach((M) => { try { M.stopAllViz && M.stopAllViz(); } catch (e) {} });
  if (MED_RO) { MED_RO.disconnect(); MED_RO = null; }
  MED_KEY = null;
  medPop(null);
}

/* ---------- progress, kept in this browser ---------- */
const MEDS = {};
function medS(cid) {
  if (MEDS[cid]) return MEDS[cid];
  let s = null;
  try { s = JSON.parse(localStorage.getItem("gm-med-" + cid) || "null"); } catch (e) {}
  return (MEDS[cid] = Object.assign({ los: {}, cards: {}, rr: {} }, s || {}));
}
function medSave(cid) { try { localStorage.setItem("gm-med-" + cid, JSON.stringify(MEDS[cid])); } catch (e) {} }
let MEDSET = { hy: false, rc: false };
try { MEDSET = Object.assign(MEDSET, JSON.parse(localStorage.getItem("gm-med-set") || "{}")); } catch (e) {}
const medSetSave = () => { try { localStorage.setItem("gm-med-set", JSON.stringify(MEDSET)); } catch (e) {} };
// A lesson's mastery square comes from its flashcards: the share of cards known on the first try, last run
const medScore = (cid, lid) => medS(cid).cards[lid];
function medLevel(v) {
  if (v == null) return "notstarted";
  return v < 50 ? "attempted" : v < 70 ? "familiar" : v < 90 ? "proficient" : "mastered";
}
const LEVEL = { notstarted: "Not started", attempted: "Attempted", familiar: "Familiar", proficient: "Proficient", mastered: "Mastered" };
const medUnitPct = (c, u) => (u.lessons.length ? Math.round(u.lessons.reduce((n, l) => n + (medScore(c.id, l.id) || 0), 0) / u.lessons.length) : 0);
const medCoursePct = (c) => { const ls = c.units.flatMap((u) => u.lessons); return ls.length ? Math.round(ls.reduce((n, l) => n + (medScore(c.id, l.id) || 0), 0) / ls.length) : 0; };
function medLessonHref(cid, lid, kind = "notes") {
  const c = courseById(cid);
  for (const u of (c ? c.units : [])) for (const l of u.lessons) if (l.id === lid) { const k = l.items.findIndex((i) => i.kind === kind); return itemHref(c, u, l, Math.max(0, k)); }
  return "#course/" + cid;
}

/* ---------- glossary: dotted terms you tap for a plain-English meaning ---------- */
function glossify(M, root, sel) {
  if (!M.GRE.length) return;
  root.querySelectorAll(sel).forEach((box) => {
    const seen = new Set();
    const w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentElement.closest("a,button,.gl,h3,summary,.fstar,.yl,script,style,svg,.lfigs,[data-v]") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
    const nodes = [];
    while (w.nextNode()) nodes.push(w.currentNode);
    nodes.forEach((tn) => {
      const txt = tn.nodeValue, hits = [];
      for (const re of M.GRE) { re.lastIndex = 0; let m; while ((m = re.exec(txt))) hits.push([m.index, m[0]]); }
      if (!hits.length) return;
      hits.sort((a, b) => a[0] - b[0] || b[1].length - a[1].length);
      const frag = document.createDocumentFragment();
      let pos = 0, used = false;
      hits.forEach(([i, word]) => {
        if (i < pos) return;
        const e = M.GL.get(word.toLowerCase());
        if (!e || seen.has(e.t)) return;
        seen.add(e.t);
        frag.append(txt.slice(pos, i));
        const b = document.createElement("button");
        b.className = "gl"; b.type = "button"; b.dataset.g = e.t; b.dataset.cid = M.id; b.textContent = word;
        frag.append(b);
        pos = i + word.length; used = true;
      });
      if (!used) return;
      frag.append(txt.slice(pos));
      tn.replaceWith(frag);
    });
  });
}
// The popover and the picture viewer live in one layer on top of the page
function medLayer() {
  let l = document.querySelector(".medlayer");
  if (!l) { l = document.createElement("div"); l.className = "med medlayer"; l.innerHTML = '<div class="glpop" role="tooltip"></div>'; document.body.appendChild(l); }
  return l;
}
function medPop(b) {
  const pop = document.querySelector(".medlayer .glpop");
  if (!b) { if (pop) pop.classList.remove("on"); return; }
  const M = MED[b.dataset.cid], e = M && M.GL.get(b.dataset.g.toLowerCase());
  if (!e) return;
  const p = medLayer().querySelector(".glpop");
  p.innerHTML = `<b>${esc(e.t)}</b><span>${esc(e.d)}</span><a href="#course/${M.id}/glossary">Open the glossary ${ico("chev")}</a>`;
  p.classList.add("on");
  const r = b.getBoundingClientRect(), pw = Math.min(340, innerWidth - 24);
  p.style.width = pw + "px";
  const x = Math.max(12, Math.min(r.left + r.width / 2 - pw / 2, innerWidth - pw - 12));
  const below = r.bottom + 8 + p.offsetHeight < innerHeight;
  p.style.left = x + "px";
  p.style.top = (below ? r.bottom + 8 : r.top - 8 - p.offsetHeight) + "px";
}
const hoverable = () => matchMedia("(hover: hover)").matches;
document.addEventListener("click", (e) => {
  const g = e.target.closest(".gl");
  if (g) { e.preventDefault(); medPop(g); return; }
  if (!e.target.closest(".glpop")) medPop(null);
  // Recall mode hides the highlighted facts; a tap shows one
  const k = e.target.closest(".recall .k");
  if (k) k.classList.toggle("rev");
  // Slide pictures open full size
  const f = e.target.closest(".med .lfbtn");
  if (f) {
    const cap = (f.closest("figure") || f).querySelector("figcaption");
    const box = document.createElement("div");
    box.className = "lbox";
    box.innerHTML = `<figure><img src="${esc(f.dataset.full)}" alt=""><figcaption>${cap ? cap.innerHTML : ""}</figcaption></figure><button type="button" class="lbx" aria-label="Close">✕</button>`;
    medLayer().appendChild(box);
    document.documentElement.classList.add("menu-open");
    return;
  }
  const lb = e.target.closest(".lbox");
  if (lb && !e.target.closest(".lbox img")) medCloseBox();
});
function medCloseBox() {
  document.querySelectorAll(".lbox").forEach((x) => x.remove());
  document.documentElement.classList.remove("menu-open");
}
document.addEventListener("mouseover", (e) => { const b = e.target.closest(".gl"); if (b && hoverable()) medPop(b); });
document.addEventListener("mouseout", (e) => { const b = e.target.closest(".gl"); if (b && hoverable() && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest(".glpop"))) medPop(null); });
addEventListener("scroll", () => medPop(null), { passive: true });
let MED_KEY = null, MED_RO = null;
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && document.querySelector(".lbox")) return medCloseBox();
  if (MED_KEY) MED_KEY(e);
});

/* ---------- shared bits ---------- */
function figHTML(M, lid, t) {
  const fs = (M.BK.figs && M.BK.figs[lid] && M.BK.figs[lid][t]) || [];
  if (!fs.length) return "";
  return `<div class="lfigs n${Math.min(fs.length, 3)}"><div class="lfhd">From the lecture</div>${fs.map((g) => `<figure class="lfig"><button type="button" class="lfbtn" data-full="${esc(g.f)}" aria-label="Enlarge: ${esc(g.c)}"><img loading="lazy" src="${esc(g.f)}" alt="${esc(g.c)}"></button><figcaption>${esc(g.c)}<span>${esc(g.s)}</span></figcaption></figure>`).join("")}</div>`;
}
// Wide tables turn into stacked cards on a phone
function stackTable(t) {
  const rows = [...t.rows];
  if (!rows.length) return;
  const hd = [...rows[0].cells];
  if (!hd.every((c) => c.tagName === "TH") || hd.length < 3 || !hd[0].textContent.trim()) return;
  t.classList.add("stk");
  t.parentElement.classList.add("tws");
  const lab = hd.map((c) => c.textContent.trim());
  rows.slice(1).forEach((r) => [...r.cells].forEach((c, i) => { if (i > 0 && lab[i]) c.dataset.label = lab[i]; }));
}
const tog = (id, on, label) => `<button type="button" class="tog" id="${id}" aria-pressed="${on}"><i></i>${label}</button>`;

/* ---------- Notes ---------- */
function medNotes(M, l, el) {
  const S = medS(M.id), done = S.los[l.id] || [], vm = M.VM[l.id] || {}, e = l.exam, ok = (x) => x && x !== "—";
  const nd = done.filter(Boolean).length, hidden = l.secs.filter((s) => s.y !== "H").length;
  let h = `<div class="medtools">${tog("hyT", MEDSET.hy, "Must-know only")}${tog("rcT", MEDSET.rc, "Recall mode")}</div>
  <section class="lhd card"><p class="big"><span>The big idea</span>${esc(l.big)}</p>
  ${e ? `<p class="hw"><b>How it’s likely tested</b><span>${esc(e.ask)}</span></p>` : ""}
  ${e && ok(e.skip) ? `<p class="hs"><b>Don’t spend time on</b><span>${esc(e.skip)}</span></p>` : ""}${e && e.note ? `<p class="hn"><b>Heads-up</b><span>${esc(e.note)}</span></p>` : ""}
  <details class="lx"><summary><b>Learning objectives</b><span class="lxs" id="ndone">${nd} of ${l.los.length} ticked</span></summary><ol class="los">${l.los.map((o, k) => `<li><label><input type="checkbox" data-i="${k}" ${done[k] ? "checked" : ""}><span>${esc(o)}</span></label></li>`).join("")}</ol><p class="small">Tick an objective once you can explain it without looking.</p></details>
  ${l.story ? `<details class="lx"><summary><b>New to this? 2-minute primer</b><span class="lxs">the same ideas in plain English</span></summary><div class="stb">${l.story}</div></details>` : ""}
  <div class="lft"><span><span class="kd">Highlighted</span> key fact · <span class="gl-demo">dotted</span> tap to define</span><span><button type="button" class="lnk" data-ex="1">Expand all</button> · <button type="button" class="lnk" data-ex="0">Collapse all</button></span></div></section>`;
  if (MEDSET.hy && hidden) h += `<p class="note">Showing the <b>must-know</b> sections only (${hidden} hidden). Turn off Must-know only to see everything.</p>`;
  h += l.secs.map((s, k) => `<details class="sec y${s.y}" id="${l.id}-s${k}" ${s.y !== "L" ? "open" : ""}><summary><h3>${esc(s.t)}</h3><span class="yl y${s.y}">${YL[s.y]}</span></summary><div class="sb">${s.h}${(vm[s.t] || []).map((v) => `<div data-v="${esc(v)}"></div>`).join("")}${figHTML(M, l.id, s.t)}</div></details>`).join("");
  el.innerHTML = `<div class="medin${MEDSET.hy ? " hy-only" : ""}${MEDSET.rc ? " recall" : ""}">${h}</div>`;
  const p = el.firstElementChild;
  // Bold inside a sentence is MedNotes' old emphasis; the highlighter does that job now
  p.querySelectorAll(".sb b").forEach((b) => {
    if (b.closest("th,h5,.k,.exam,li>b:first-child")) return;
    let f = b.parentElement.firstChild;
    while (f && f.nodeType === 3 && !f.textContent.trim()) f = f.nextSibling;
    if (f !== b) b.replaceWith(...b.childNodes);
  });
  p.querySelectorAll("table.tbl").forEach((t) => { if (!t.parentElement.classList.contains("tw")) { const d = document.createElement("div"); d.className = "tw"; t.replaceWith(d); d.appendChild(t); } });
  p.querySelectorAll("table.tbl").forEach(stackTable);
  medImgs(M, p);
  try { M.stopAllViz(); M.mountViz(p); } catch (err) {}
  glossify(M, p, ".sb, .stb, .hw");
  p.querySelectorAll("[data-ex]").forEach((x) => (x.onclick = () => p.querySelectorAll(".sec").forEach((d) => (d.open = x.dataset.ex === "1"))));
  p.querySelectorAll(".los input").forEach((c) => (c.onchange = () => {
    const a = S.los[l.id] || Array(l.los.length).fill(false);
    a[+c.dataset.i] = c.checked;
    S.los[l.id] = a;
    medSave(M.id);
    p.querySelector("#ndone").textContent = `${a.filter(Boolean).length} of ${l.los.length} ticked`;
  }));
  p.querySelector("#hyT").onclick = () => { MEDSET.hy = !MEDSET.hy; medSetSave(); medNotes(M, l, el); };
  p.querySelector("#rcT").onclick = (ev) => { MEDSET.rc = !MEDSET.rc; medSetSave(); p.classList.toggle("recall", MEDSET.rc); ev.currentTarget.setAttribute("aria-pressed", MEDSET.rc); };
}

/* ---------- Rapid review ---------- */
const words = (s) => new Set(s.toLowerCase().replace(/<[^>]+>/g, " ").match(/[a-z0-9₂]{3,}/g) || []);
const overlap = (a, b) => { let n = 0; a.forEach((x) => { if (b.has(x)) n++; }); return n / Math.min(a.size, b.size || 1); };
function medReview(M, l, el, c, u) {
  const S = medS(M.id), know = (l.exam && l.exam.know) || [], K = know.map(words);
  const rest = l.rr.filter((r) => { const w = words(r); return !K.some((k) => overlap(w, k) > 0.55); });
  const sheet = u.sheet ? `For the whole week on one page, open the <a href="${unitHref(c, u)}/sheet">${esc(unitName(c, u))} study sheet</a>.` : "";
  el.innerHTML = `<div class="medin"><div class="card rrc">${know.length ? `<h3>Know cold <span class="small">from the objectives and summary slides</span></h3><ul class="rr rrk">${know.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>` : ""}${rest.length ? `<h3>${know.length ? "Also on the must-know list" : "Must-know list"}</h3><ul class="rr">${rest.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>` : ""}</div>
  <p class="small">Read it once, then cover each line and say it out loud. ${sheet}</p>
  <div class="row"><button type="button" class="btn${S.rr[l.id] ? " ghost" : ""}" id="rrd">${S.rr[l.id] ? "Reviewed ✓" : "Mark as reviewed"}</button></div></div>`;
  el.querySelector("#rrd").onclick = (e) => {
    S.rr[l.id] = !S.rr[l.id];
    medSave(M.id);
    e.currentTarget.textContent = S.rr[l.id] ? "Reviewed ✓" : "Mark as reviewed";
    e.currentTarget.classList.toggle("ghost", !!S.rr[l.id]);
  };
}

/* ---------- Flashcards ---------- */
function medCards(M, l, el, list) {
  list = (list || l.cards.map((x) => ({ q: x[0], a: x[1] }))).map((x) => Object.assign({}, x, { _miss: false }));
  const total = list.length;
  let deck = list.map((_, i) => i), known = 0, again = 0, flipped = false;
  const draw = () => {
    if (!deck.length) {
      const S = medS(M.id);
      S.cards[l.id] = Math.round((known / total) * 100);
      medSave(M.id);
      const lv = medLevel(S.cards[l.id]);
      el.innerHTML = `<div class="medin"><div class="card qz" style="text-align:center"><div class="score">${known}/${total}</div><p>known on the first try. ${again ? `You marked ${again} card${again > 1 ? "s" : ""} Again, and they came back until you got them.` : "A perfect run."}</p><p class="small"><i class="sq ${lv}" style="display:inline-block;vertical-align:-2px"></i> This lecture is now <b>${LEVEL[lv].toLowerCase()}</b>.</p><div class="row" style="justify-content:center"><button type="button" class="btn" id="re">Go again, shuffled</button></div></div></div>`;
      el.querySelector("#re").onclick = () => medCards(M, l, el, medShuffle(list));
      MED_KEY = null;
      return;
    }
    const x = list[deck[0]];
    flipped = false;
    el.innerHTML = `<div class="medin"><div class="prog"><span>Left: <b>${deck.length}</b></span><span>Known: <b>${known}</b></span><span>Again: <b>${again}</b></span></div>
    <div class="fc" id="fc"><div class="fci"><div class="face front">${x.t ? `<span class="tag">${esc(x.t)}</span>` : ""}<div class="q">${esc(x.q)}</div><span class="hint">Tap or press Space to flip</span></div><div class="face back"><div class="a">${esc(x.a)}</div><span class="hint">1 = Again · 2 = Got it</span></div></div></div>
    <div class="fcbar"><button type="button" class="btn ghost" id="fA">↺ Again</button><button type="button" class="btn ghost" id="fF">Flip</button><button type="button" class="btn" id="fK">✓ Got it</button><button type="button" class="btn ghost" id="fS" title="Shuffle the cards that are left">Shuffle</button></div></div>`;
    const fc = el.querySelector("#fc");
    const flip = () => { flipped = !flipped; fc.classList.toggle("fl", flipped); };
    const rate = (good) => {
      const i = deck.shift();
      if (good) { if (!list[i]._miss) known++; }
      else { again += list[i]._miss ? 0 : 1; list[i]._miss = true; deck.splice(Math.min(deck.length, 3), 0, i); }
      draw();
    };
    fc.onclick = flip;
    el.querySelector("#fF").onclick = flip;
    el.querySelector("#fA").onclick = () => rate(false);
    el.querySelector("#fK").onclick = () => rate(true);
    el.querySelector("#fS").onclick = () => { deck = medShuffle(deck); draw(); };
    MED_KEY = (e) => {
      if (e.target.closest && e.target.closest("input, textarea")) return;
      if (e.code === "Space") { e.preventDefault(); flip(); }
      else if (e.key === "1") rate(false);
      else if (e.key === "2") rate(true);
    };
  };
  if (!total) { el.innerHTML = `<div class="empty"><b>No flashcards for this lecture.</b></div>`; return; }
  draw();
}

/* ---------- Flowcharts: organised by clinical question, not by lecture ---------- */
function chartHTML(M, c, here) {
  return `<section class="ch" id="ch-${esc(c.id)}"><div class="chq"><span class="kick">The question</span><h2>${esc(c.q)}</h2><ul>${c.sum.map((s) => `<li>${s}</li>`).join("")}</ul></div>
  <div class="chfork" style="--n:${c.br.length}">${c.br.map((b, i) => `<a href="#" class="c${i}" data-br="${esc(c.id)}-${i}">${esc(b.n)}</a>`).join("")}</div>
  <div class="chb">${c.br.map((b, i) => `<details class="br c${i} ${here && b.l.includes(here) ? "here" : ""}" id="br-${esc(c.id)}-${i}" open><summary><span class="brn">${esc(b.n)}</span><span class="brt">${b.tell}</span></summary><div class="brb">${b.r.map(([k, t]) => `<div class="rw ${k}"><span class="rk">${KL[k] || k}</span><span class="rt">${t}</span></div>`).join("")}</div><p class="brl">${b.l.filter((x) => M.BY[x]).map((x) => `<a href="${medLessonHref(M.id, x)}" class="${x === here ? "cur" : ""}">${esc(M.BY[x].title)}</a>`).join(" · ")}</p></details>`).join("")}</div>
  ${c.foot ? `<p class="chft">${c.foot}</p>` : ""}</section>`;
}
function wireCharts(M, root) {
  glossify(M, root, ".chq li, .brt, .rt, .chft");
  if (matchMedia("(max-width: 700px)").matches) root.querySelectorAll(".br").forEach((d) => (d.open = d.classList.contains("here")));
  root.querySelectorAll("[data-br]").forEach((a) => (a.onclick = (e) => {
    e.preventDefault();
    const d = document.getElementById("br-" + a.dataset.br);
    if (!d) return;
    d.open = true;
    d.scrollIntoView({ behavior: "smooth", block: "start" });
    d.classList.remove("flash"); void d.offsetWidth; d.classList.add("flash");
  }));
}
function medLecCharts(M, l, el) {
  el.innerHTML = `<div class="medin"><p class="lead">The flowcharts are organised by clinical question, not by lecture. Branches that use <b>this lecture</b> are outlined.</p>${l.charts.map((c) => `<div class="chw"><div class="chth"><h2>${esc(c.title)}</h2><a class="btn ghost sm" href="#course/${M.id}/flowcharts/${esc(c.id)}">Open on its own page</a></div>${chartHTML(M, c, l.id)}</div>`).join("")}</div>`;
  wireCharts(M, el);
}

/* ---------- Week study sheet: a mind map of the week ---------- */
function medSheet(M, u, el) {
  const s = M.BK.sheets && M.BK.sheets[u.wk];
  if (!s) { el.innerHTML = `<div class="empty"><b>No study sheet for this week yet.</b></div>`; return; }
  const B = s.branches, top = Math.ceil(B.length / 2);
  el.innerHTML = `<div class="medin${MEDSET.rc ? " recall" : ""}"><div class="medtools">${tog("rcT", MEDSET.rc, "Hide the highlighted facts")}</div>
  <div class="mmw"><div class="mm" style="--cols:${top}"><svg class="mml" aria-hidden="true"></svg>
  ${B.map((b, i) => `<section class="mmb c${i} ${i < top ? "up" : "dn"}" style="grid-column:${(i % top) + 1};grid-row:${i < top ? 1 : 3}"><header><span class="mmi">${i + 1}</span><div><h2>${esc(b.t)}</h2><p>${esc(b.q)}</p></div></header>${b.img ? `<figure class="mmf"><button type="button" class="lfbtn" data-full="${esc(b.img)}" aria-label="Enlarge: ${esc(b.cap || "")}"><img loading="lazy" src="${esc(b.img)}" alt="${esc(b.cap || "")}"></button><figcaption>${esc(b.cap || "")}<span>From the lecture slides</span></figcaption></figure>` : ""}<ul class="mmn">${b.n.map(([a, t]) => `<li><b>${a}</b><span>${t}</span></li>`).join("")}</ul>${b.x ? `<p class="mmx">↔ ${esc(b.x)}</p>` : ""}</section>`).join("")}
  <div class="mmc" style="grid-row:2"><b>${esc(s.center)}</b><span>${esc(s.sub)}</span></div></div></div></div>`;
  const p = el.firstElementChild, mm = p.querySelector(".mm");
  p.querySelector("#rcT").onclick = (ev) => { MEDSET.rc = !MEDSET.rc; medSetSave(); p.classList.toggle("recall", MEDSET.rc); ev.currentTarget.setAttribute("aria-pressed", MEDSET.rc); };
  medImgs(M, p);
  glossify(M, p, ".mmn span");
  drawLinks(mm);
  if (typeof ResizeObserver === "function") { MED_RO = new ResizeObserver(() => drawLinks(mm)); MED_RO.observe(mm); }
  mm.querySelectorAll(".mmf img").forEach((im) => im.addEventListener("load", () => drawLinks(mm)));
}
// The curved lines from the week's centre out to each branch
function drawLinks(mm) {
  const svg = mm.querySelector(".mml"), c = mm.querySelector(".mmc");
  if (!svg || !c) return;
  if (getComputedStyle(svg).display === "none") { svg.innerHTML = ""; return; }
  const R = mm.getBoundingClientRect(), cr = c.getBoundingClientRect();
  svg.setAttribute("viewBox", `0 0 ${R.width} ${R.height}`);
  let p = "";
  mm.querySelectorAll(".mmb").forEach((b) => {
    const br = b.getBoundingClientRect(), up = b.classList.contains("up");
    const bx = br.left + br.width / 2 - R.left, by = (up ? br.bottom : br.top) - R.top;
    const cx = Math.max(cr.left + 24, Math.min(cr.right - 24, bx + R.left)) - R.left, cy = (up ? cr.top : cr.bottom) - R.top, m = (by + cy) / 2;
    const col = getComputedStyle(b).getPropertyValue("--bc").trim() || "var(--vio)";
    p += `<path d="M${cx},${cy} C${cx},${m} ${bx},${m} ${bx},${by}" stroke="${col}" /><circle cx="${bx}" cy="${by}" r="4" fill="${col}"/>`;
  });
  svg.innerHTML = p;
}

/* ---------- Glossary ---------- */
function medGlossary(M, el) {
  const items = [...new Map((M.BK.gloss || []).map((g) => [g[0], g])).values()].sort((a, b) => a[0].localeCompare(b[0], undefined, { sensitivity: "base" }));
  const letter = (t) => t[0].toUpperCase().replace(/[^A-Z]/, "#");
  const L = [...new Set(items.map((g) => letter(g[0])))];
  el.innerHTML = `<div class="medin"><input class="glf" id="glf" placeholder="Filter the terms" aria-label="Filter the glossary"><nav class="gll">${L.map((c) => `<a href="#" data-l="${c}">${c}</a>`).join("")}</nav>
  <dl class="gld">${items.map(([t, d, al]) => `<div data-k="${esc((t + " " + (al || []).join(" ") + " " + d).toLowerCase())}" data-l="${letter(t)}"><dt>${esc(t)}${al && al.length ? ` <span class="small">(${esc(al.slice(0, 3).join(", "))})</span>` : ""}</dt><dd>${esc(d)}</dd></div>`).join("")}</dl></div>`;
  el.querySelector("#glf").oninput = (e) => { const v = e.target.value.toLowerCase(); el.querySelectorAll(".gld>div").forEach((x) => (x.hidden = v && !x.dataset.k.includes(v))); };
  el.querySelectorAll("a[data-l]").forEach((a) => (a.onclick = (ev) => { ev.preventDefault(); const t = el.querySelector(`.gld>div[data-l="${a.dataset.l}"]`); if (t) t.scrollIntoView({ behavior: "smooth" }); }));
}

/* ---------- filling a lesson step ---------- */
function medStep(c, u, gl, kind, el) {
  medInto(el, c.id, (M) => {
    const l = M.BY[gl.id];
    if (!l) { el.innerHTML = `<div class="empty"><b>This lecture isn’t in the notes any more.</b></div>`; return; }
    if (kind === "notes") medNotes(M, l, el);
    else if (kind === "review") medReview(M, l, el, c, u);
    else if (kind === "flow") medLecCharts(M, l, el);
    else medCards(M, l, el);
  });
}
