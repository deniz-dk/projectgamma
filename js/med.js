/* ============================================================
   PROJECT GAMMA: the study notes, copied in from MedNotes (Foundations of Medicine, every live block).
   The menus come from GM_MED_CATALOG (built into the page). The notes themselves are heavy, so each
   block's notes, study sheets, flowcharts and visuals sit in med/<block>/bundle.js and are
   fetched the first time someone opens that block. tools/import_mednotes.js writes both.

   For now each lecture is one thing: its notes (the big idea, how it's tested, objectives, primer, then
   the sections). Every section has a "Reviewed" check. A lecture's progress is the share of its sections
   ticked, and a week's or a block's is the share of all their sections, so it reaches 100% once
   everything has been reviewed. Each week ends with its study sheet, and each block has its flowcharts
   and a glossary. Progress is kept in this browser (localStorage "gm-med-<block>"), and in the account when signed in (js/acct.js).
   ============================================================ */
const MED = {}, MED_Q = {};
const YL = { H: "Must know", M: "Good to know", L: "Background" };
const KL = { tell: "Clue", bug: "Bugs", test: "Test", do: "Do", watch: "Watch", trap: "Trap" };
const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/* ---------- loading a block ---------- */
// Each bundle calls this when it has loaded.
function GM_MED_REGISTER(id, o) {
  MED[id] = medPrep(id, o);
  (MED_Q[id] || []).forEach(([ok]) => ok(MED[id]));
  delete MED_Q[id];
}
function medPrep(id, o) {
  const BK = o.BK, LEC = [], BY = {};
  medOverlay(BK, o, (self.GM_MED_OV || {})[id]);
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
// Gamma's own additions to a block (overlay/med/<block>/, written in by build.py): more slide pictures for a section,
// sections whose imported pictures they replace, and visuals not to show (e.g. the slider widgets)
function medOverlay(BK, o, ov) {
  if (!ov) return;
  const F = (BK.figs = BK.figs || {});
  (ov.replace || []).forEach(([l, t]) => { if (F[l]) delete F[l][t]; });
  Object.entries(ov.figs || {}).forEach(([l, secs]) => Object.entries(secs).forEach(([t, fs]) => {
    F[l] = F[l] || {};
    F[l][t] = (F[l][t] || []).concat(fs);
  }));
  const hide = new Set(ov.hide || []);
  if (hide.size && o.VM) {
    const VM = {};
    Object.entries(o.VM).forEach(([l, secs]) => {
      VM[l] = {};
      Object.entries(secs).forEach(([t, vs]) => { const k = vs.filter((v) => !hide.has(v)); if (k.length) VM[l][t] = k; });
    });
    o.VM = VM;
  }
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
    if (typeof searchJump === "function") searchJump(el);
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
  return (MEDS[cid] = Object.assign({ rev: {} }, s || {}));
}
// Ticks and review-sheet picks for one section, with when each changed (merged by time across devices: js/acct.js).
// field "rev" (reviewed, times in t) or "pin" (on the course review sheet, times in pt); k < 0 sets every section.
function medMark(cid, lid, n, field, k, on) {
  const S = medS(cid), tf = field === "rev" ? "t" : "pt";
  S[field] = S[field] || {};
  const old = S[field][lid] || [], r = Array.from({ length: n }, (_, i) => !!old[i]);
  if (k < 0) r.fill(on); else r[k] = on;
  const now = Date.now(), T = (S[tf] = S[tf] || {}), t0 = T[lid] || [];
  T[lid] = r.map((v, i) => (v !== !!old[i] ? now : +t0[i] || 0));
  S[field][lid] = r;
  medSave(cid);
}
const medPinned = (cid, lid, k) => !!((medS(cid).pin || {})[lid] || [])[k];
// Every section on a course's review sheet, in course order: [{c, u, l, ks: [section indexes]}]
function medSheetList(s) {
  const out = [];
  s.courses.filter(isMed).forEach((c) => c.units.forEach((u) => u.lessons.forEach((l) => {
    const ks = ((medS(c.id).pin || {})[l.id] || []).slice(0, l.nsecs).map((v, i) => (v ? i : -1)).filter((i) => i >= 0);
    if (ks.length) out.push({ c, u, l, ks });
  })));
  return out;
}
function medSave(cid) { try { localStorage.setItem("gm-med-" + cid, JSON.stringify(MEDS[cid])); } catch (e) {} if (typeof gaQueue === "function") gaQueue(cid); }
let MEDSET = { hy: false, rc: false };
try { MEDSET = Object.assign(MEDSET, JSON.parse(localStorage.getItem("gm-med-set") || "{}")); } catch (e) {}
const medSetSave = () => { MEDSET.t = Date.now(); try { localStorage.setItem("gm-med-set", JSON.stringify(MEDSET)); } catch (e) {} if (typeof gaQueue === "function") gaQueue("set"); };
// Progress is what you've ticked as reviewed: one check per section of a lecture's notes.
// nsecs comes from the catalogue, so the menus can show progress without loading the notes.
const medDone = (cid, l) => (medS(cid).rev[l.id] || []).slice(0, l.nsecs).filter(Boolean).length;
const medPct = (cid, l) => (l.nsecs ? Math.round((medDone(cid, l) / l.nsecs) * 100) : 0);
function medLevel(v) { return !v ? "notstarted" : v < 100 ? "familiar" : "mastered"; }
const LEVEL = { notstarted: "Not started", familiar: "In progress", mastered: "Reviewed" };
const medSum = (cid, ls) => { const t = ls.reduce((n, l) => n + (l.nsecs || 0), 0); return t ? Math.floor((ls.reduce((n, l) => n + medDone(cid, l), 0) / t) * 100) : 0; };
const medUnitPct = (c, u) => medSum(c.id, u.lessons);
const medCoursePct = (c) => medSum(c.id, c.units.flatMap((u) => u.lessons));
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
  return `<div class="lfigs n${Math.min(fs.length, 3)}${fs.length > 3 ? " grid" : ""}"><div class="lfhd">From the lecture</div>${fs.map((g) => `<figure class="lfig"><button type="button" class="lfbtn" data-full="${esc(g.f)}" aria-label="Enlarge: ${esc(g.c)}"><img loading="lazy" src="${esc(g.f)}" alt="${esc(g.c)}"></button><figcaption>${esc(g.c)}<span>${esc(g.s)}</span></figcaption></figure>`).join("")}</div>`;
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

// After notes are drawn: plain bold, tables that fit a phone, slide pictures, the visuals and the glossary terms
function medTidy(M, p) {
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
}

/* ---------- the course review sheet ----------
   Every section you've added with "Add to review sheet", from every block of the course, in course order, on one page.
   Taking a section off leaves it in place (dimmed, with its button back to "Add") until you leave, so a slip is easy to undo. */
function medSheetBody(el, s, onChange) {
  const list = medSheetList(s), byC = [];
  list.forEach((x) => { const g = byC.find((y) => y.c === x.c); g ? g.items.push(x) : byC.push({ c: x.c, items: [x] }); });
  el.innerHTML = byC.map(({ c, items }) => `<section class="rsblock" data-wi="1">
    <h2 class="rsbh">${courseIcon(c)}<a href="#course/${c.id}">${esc(c.title)}${c.sub ? `<small>${esc(c.sub)}</small>` : ""}</a><em>${items.reduce((n, x) => n + x.ks.length, 0)} sections</em></h2>
    <div class="med" data-cid="${c.id}"></div></section>`).join("");
  byC.forEach(({ c, items }, i) => {
    const box = el.querySelectorAll(".rsblock .med")[i];
    medInto(box, c.id, (M) => {
      box.innerHTML = `<div class="medin">${items.map(({ u, l, ks }) => {
        const L = M.BY[l.id];
        if (!L) return "";
        const rv = (medS(c.id).rev || {})[l.id] || [];
        return `<div class="rslec" data-wi="${wi(u)}"><a class="rslh" href="${itemHref(c, u, l, 0)}"><small>${esc(unitName(c, u))}</small><b>${esc(l.title)}</b>${ico("chev")}</a>
          ${ks.filter((k) => L.secs[k]).map((k) => secHTML(M, L, L.secs[k], k, !!rv[k], true, true)).join("")}</div>`;
      }).join("")}</div>`;
      const p = box.firstElementChild;
      medTidy(M, p);
      p.querySelectorAll(".rvw, .pinb").forEach((b) => (b.onclick = () => {
        const x = b.closest(".sec"), k = +x.dataset.k, L = M.BY[x.dataset.lid], f = b.classList.contains("rvw") ? "rev" : "pin";
        const cur = !!((medS(c.id)[f] || {})[L.id] || [])[k];
        medMark(c.id, L.id, L.secs.length, f, k, !cur);
        secPaint(x, !!(medS(c.id).rev[L.id] || [])[k], medPinned(c.id, L.id, k));
        if (onChange) onChange();
      }));
      if (onChange) onChange();
    });
  });
}

/* ---------- Notes ---------- */
const revBtn = (on, t) => `<button type="button" class="rvw" aria-pressed="${on}" aria-label="${on ? "Reviewed" : "Mark as reviewed"}: ${esc(t)}" title="${on ? "Reviewed. Tap to untick." : "Tick once you've reviewed this section"}">${ico("check")}<span>${on ? "Reviewed" : "Mark reviewed"}</span></button>`;
const pinBtn = (on, t) => `<button type="button" class="pinb" aria-pressed="${on}" aria-label="${on ? "On your review sheet" : "Add to your review sheet"}: ${esc(t)}" title="${on ? "On the course review sheet. Tap to take it off." : "Add this section to the course review sheet"}">${ico("pin")}<span>${on ? "On review sheet" : "Add to review sheet"}</span></button>`;
// One section of a lecture's notes. Its two buttons sit at the bottom, once you've read it; the title row only shows
// small marks for what's been done.
function secHTML(M, l, s, k, rv, pn, open) {
  const vm = M.VM[l.id] || {};
  return `<details class="sec y${s.y}${rv ? " rvd" : ""}${pn ? " pnd" : ""}" id="${l.id}-s${k}" data-k="${k}" data-cid="${M.id}" data-lid="${l.id}" ${open ? "open" : ""}><summary><h3>${esc(s.t)}</h3><span class="yl y${s.y}">${YL[s.y]}</span><span class="smk" aria-hidden="true">${ico("pin", "smp")}${ico("check", "smc")}</span></summary><div class="sb">${s.h}${(vm[s.t] || []).map((v) => `<div data-v="${esc(v)}"></div>`).join("")}${figHTML(M, l.id, s.t)}</div><div class="secft">${revBtn(rv, s.t)}${pinBtn(pn, s.t)}</div></details>`;
}
// A section's buttons show its state; used by the notes and the review sheet
function secPaint(x, rv, pn) {
  const t = x.querySelector("h3").textContent, b = x.querySelector(".rvw"), q = x.querySelector(".pinb");
  x.classList.toggle("rvd", rv);
  x.classList.toggle("pnd", pn);
  if (b) {
    b.setAttribute("aria-pressed", rv);
    b.setAttribute("aria-label", `${rv ? "Reviewed" : "Mark as reviewed"}: ${t}`);
    b.title = rv ? "Reviewed. Tap to untick." : "Tick once you've reviewed this section";
    b.lastChild.textContent = rv ? "Reviewed" : "Mark reviewed";
  }
  if (q) {
    q.setAttribute("aria-pressed", pn);
    q.setAttribute("aria-label", `${pn ? "On your review sheet" : "Add to your review sheet"}: ${t}`);
    q.title = pn ? "On the course review sheet. Tap to take it off." : "Add this section to the course review sheet";
    q.lastChild.textContent = pn ? "On review sheet" : "Add to review sheet";
  }
}
function medNotes(M, l, el) {
  const S = medS(M.id), e = l.exam, ok = (x) => x && x !== "—";
  const hidden = l.secs.filter((s) => s.y !== "H").length, rev = () => S.rev[l.id] || [];
  let h = `<div class="medtools">${tog("hyT", MEDSET.hy, "Must-know only")}${tog("rcT", MEDSET.rc, "Recall mode")}<span class="mtx"><button type="button" class="lnk" data-ex="1">Expand all</button><button type="button" class="lnk" data-ex="0">Collapse all</button></span></div>
  <section class="lhd card"><p class="big"><span>The big idea</span>${esc(l.big)}</p>
  ${e ? `<p class="hw"><b>How it’s likely tested</b><span>${esc(e.ask)}</span></p>` : ""}
  ${e && ok(e.skip) ? `<p class="hs"><b>Don’t spend time on</b><span>${esc(e.skip)}</span></p>` : ""}${e && e.note ? `<p class="hn"><b>Heads-up</b><span>${esc(e.note)}</span></p>` : ""}
  <details class="lx"><summary><b>Learning objectives</b><span class="lxs">${l.los.length} for this lecture</span></summary><ol class="los plain">${l.los.map((o) => `<li>${esc(o)}</li>`).join("")}</ol></details>
  ${l.story ? `<details class="lx"><summary><b>New to this? 2-minute primer</b><span class="lxs">the same ideas in plain English</span></summary><div class="stb">${l.story}</div></details>` : ""}
</section>`;
  if (MEDSET.hy && hidden) h += `<p class="note">Showing the <b>must-know</b> sections only (${hidden} hidden). Turn off Must-know only to see everything.</p>`;
  h += l.secs.map((s, k) => secHTML(M, l, s, k, !!rev()[k], medPinned(M.id, l.id, k), s.y !== "L")).join("");
  h += `<div class="revbar"><span class="revtxt" id="revtxt"></span><button type="button" class="btn ghost sm" id="revall"></button></div>`;
  if (l.charts && l.charts.length) h += `<section class="lchs"><h3>${ico("flow")}In the block's flowcharts</h3><p>${l.charts.map((c) => `<a href="#course/${M.id}/flowcharts/${esc(c.id)}">${esc(c.title)}</a>`).join("")}</p></section>`;
  el.innerHTML = `<div class="medin${MEDSET.hy ? " hy-only" : ""}${MEDSET.rc ? " recall" : ""}">${h}</div>`;
  const p = el.firstElementChild;
  medTidy(M, p);
  p.querySelectorAll("[data-ex]").forEach((x) => (x.onclick = () => p.querySelectorAll(".sec").forEach((d) => (d.open = x.dataset.ex === "1"))));
  // Ticking a section: the count, the meter, the side panel and the page's progress all follow
  const n = l.secs.length;
  const paint = () => {
    const r = rev(), d = r.slice(0, n).filter(Boolean).length, all = d === n;
    const pc = Math.round((d / (n || 1)) * 100);
    p.querySelector("#revtxt").innerHTML = all ? `<b>All ${n} sections reviewed</b>` : `<b>${d} of ${n}</b> sections reviewed`;
    // The lecture bar at the top carries the same count and a thin meter, so progress shows while you read
    const lm = document.querySelector("#lbarm"), lt = document.querySelector("#lbart");
    if (lm) lm.style.width = pc + "%";
    if (lt) lt.textContent = all ? "all reviewed" : `${d}/${n} reviewed`;
    p.querySelector("#revall").textContent = all ? "Untick all" : "Mark all reviewed";
    p.querySelectorAll(".sec").forEach((x) => secPaint(x, !!r[+x.dataset.k], medPinned(M.id, l.id, +x.dataset.k)));
    document.querySelectorAll("#side .lsec").forEach((x) => x.classList.toggle("done", !!r[+x.dataset.k]));
    const hr = document.querySelector("#side .olec.here .ring");
    if (hr) hr.outerHTML = ring(pc);
    const ow = document.querySelector("#side .owk[open] em"), u = typeof courseById === "function" && courseById(M.id);
    if (ow && u) { const uu = u.units.find((x) => x.lessons.some((y) => y.id === l.id)); if (uu) { const v = medUnitPct(u, uu), m = ow.parentElement.querySelector(".meter i"); ow.textContent = v + "%"; if (m) m.style.width = v + "%"; } }
  };
  const set = (k, on) => { medMark(M.id, l.id, n, "rev", k, on); paint(); };
  p.querySelectorAll(".rvw").forEach((b) => (b.onclick = () => {
    const k = +b.closest(".sec").dataset.k;
    set(k, !rev()[k]);
  }));
  p.querySelectorAll(".pinb").forEach((b) => (b.onclick = () => {
    const k = +b.closest(".sec").dataset.k;
    medMark(M.id, l.id, n, "pin", k, !medPinned(M.id, l.id, k));
    paint();
  }));
  p.querySelector("#revall").onclick = () => set(-1, rev().slice(0, n).filter(Boolean).length !== n);
  // The side panel lists this lecture's sections, so you can jump to one and see what's left
  const side = document.querySelector("#side .lsecs ol");
  if (side) {
    side.innerHTML = l.secs.map((s, k) => `<li class="lsec y${s.y}" data-k="${k}"><a href="#" data-go="${k}">${ico("check", "lchk")}<span>${esc(s.t)}</span></a></li>`).join("");
    side.querySelectorAll("[data-go]").forEach((a) => (a.onclick = (ev) => {
      ev.preventDefault();
      const d = p.querySelector(`.sec[data-k="${a.dataset.go}"]`);
      if (!d) return;
      d.open = true;
      if (typeof openOutline === "function") openOutline(false);
      d.scrollIntoView({ behavior: "smooth", block: "start" });
    }));
  }
  paint();
  p.querySelector("#hyT").onclick = () => { MEDSET.hy = !MEDSET.hy; medSetSave(); medNotes(M, l, el); };
  p.querySelector("#rcT").onclick = (ev) => { MEDSET.rc = !MEDSET.rc; medSetSave(); p.classList.toggle("recall", MEDSET.rc); ev.currentTarget.setAttribute("aria-pressed", MEDSET.rc); };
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
    medNotes(M, l, el);
  });
}
