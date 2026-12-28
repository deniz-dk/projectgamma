/* ============================================================
   PROJECT GAMMA: core. Helpers, the top bar, the course map, the router and the
   touches shared with Project Infrared and Project UltraViolet
   (tap-to-raise buttons, the sticky tab bar).
   ============================================================ */
const $ = (s) => document.querySelector(s);
let TABPEEK = null; // the tab bar's swipe uses this to draw the next tab before it opens
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/* ---------- the Ga logo (each copy needs its own gradient id) ---------- */
let LOGO_N = 0;
const LOGO = (sz, n = ++LOGO_N) =>
  `<svg class="logo" width="${sz}" height="${sz}" viewBox="0 0 64 64" role="img" aria-label="Project Gamma"><defs><linearGradient id="gmlg${n}" x1="0" y1="0" x2="1" y2="1">${GM_GRAD.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient></defs><circle cx="32" cy="32" r="28" fill="none" stroke="url(#gmlg${n})" stroke-width="5"/><path d="${GM_PATH}" fill="url(#gmlg${n})"/></svg>`;

/* ---------- icons ---------- */
const ICO = {
  video: '<rect x="3.5" y="3.5" width="17" height="17" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10 8.5v7l5.5-3.5z" fill="currentColor"/>',
  article: '<path d="M6 3.5h8l4 4v13H6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M14 3.5v4h4M9 12h6M9 15.5h6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  practice: '<path d="M4 20h4L19 9l-4-4L4 16v4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M13.5 6.5l4 4" stroke="currentColor" stroke-width="1.8"/>',
  quiz: '<path d="M13 2.5 5 13.5h6l-1 8 8-11h-6z" fill="currentColor"/>',
  test: '<path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z" fill="currentColor"/>',
  challenge: '<path d="M7 4h10v4a5 5 0 0 1-10 0zM7 6H4v1.5A3 3 0 0 0 7 10.4M17 6h3v1.5a3 3 0 0 1-3 2.9M12 13v4M8.5 20.5h7M10 17h4v3.5h-4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>',
  home: '<path d="M4 11.5 12 4.5l8 7M6.5 9.8V19.5h11V9.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>',
  user: '<circle cx="12" cy="8.5" r="3.8" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4.8 20c1-3.6 3.8-5.5 7.2-5.5s6.2 1.9 7.2 5.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  caret: '<path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
  key: '<circle cx="8" cy="15" r="3.8" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10.8 12.3 19 4.5M15.5 8l2.5 2.5M17.5 6l2 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  logout: '<path d="M14 4.5H6.5v15H14M10 12h10M16.5 8.5 20 12l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  chev: '<path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  back: '<path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  info: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 11v5.5M12 7.6v.2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  play: '<path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/>',
  notes: '<path d="M6 3.5h8l4 4v13H6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 11h6M9 14.5h6M9 18h3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  pin: '<path d="M7 3.8h10v16.4l-5-3.7-5 3.7z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>',
  check: '<path d="M5.5 12.5l4 4 9-9" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
  sheet: '<circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="5" cy="5.5" r="2" fill="currentColor"/><circle cx="19" cy="5.5" r="2" fill="currentColor"/><circle cx="5" cy="18.5" r="2" fill="currentColor"/><circle cx="19" cy="18.5" r="2" fill="currentColor"/><path d="M6.5 7l3.4 3M17.5 7l-3.4 3M6.5 17l3.4-3M17.5 17l-3.4-3" stroke="currentColor" stroke-width="1.6"/>',
  flow: '<rect x="8" y="2.8" width="8" height="5.4" rx="1.4" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="2.8" y="15.8" width="7.4" height="5.4" rx="1.4" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="13.8" y="15.8" width="7.4" height="5.4" rx="1.4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 8.2v3.6M6.5 15.8v-4h11v4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  gloss: '<path d="M3 19.5 8 5.5l5 14M4.9 14.5h6.2M15.5 12.2c.6-1 1.6-1.5 2.8-1.5 1.7 0 2.7 1 2.7 2.7v6.1M21 15.6c-3.4-.2-5.8.6-5.8 2.3 0 1.1.9 1.8 2.2 1.8 1.9 0 3.6-1.3 3.6-3.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  close: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  list: '<path d="M9 6.5h11M9 12h11M9 17.5h11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="4.5" cy="6.5" r="1.4" fill="currentColor"/><circle cx="4.5" cy="12" r="1.4" fill="currentColor"/><circle cx="4.5" cy="17.5" r="1.4" fill="currentColor"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  book: '<path d="M4 5.5c3-1.3 5.7-1.3 8 .5 2.3-1.8 5-1.8 8-.5v13c-3-1.3-5.7-1.3-8 .5-2.3-1.8-5-1.8-8-.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 6v13" stroke="currentColor" stroke-width="1.8"/>',
};
const ico = (k, cls = "") => `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICO[k] || ""}</svg>`;
const KIND = { video: "Video", article: "Article", practice: "Practice", notes: "Notes", flow: "Flowcharts" };

/* ---------- skeleton lines: grey bars where text will go ---------- */
const sk = (w = 100, cls = "") => `<span class="sk ${cls}" style="width:${w}%"></span>`;
const skp = (...ws) => `<div class="skp">${ws.map((w) => sk(w)).join("")}</div>`;

/* ---------- catalogue lookups ---------- */
const ALL_COURSES = () => GM_SUBJECTS.flatMap((s) => s.courses);
const courseById = (id) => ALL_COURSES().find((c) => c.id === id);
const subjectById = (id) => GM_SUBJECTS.find((s) => s.id === id);
const PRACTICE = (i) => i.kind === "practice"; // the step that sets a lesson's mastery (courses without notes)
const skillsIn = (unit) => unit.lessons.filter((l) => l.items.some(PRACTICE)).length;
const isMed = (c) => c && c.kind === "med";
// "Week 9" for the notes, "Unit 2" otherwise
const unitName = (c, u) => u.label || `Unit ${u.n}`;
const lessonName = (c, l) => (isMed(c) ? l.title : `Lesson ${l.n}: ${l.title}`);
const lectureCount = (c) => c.units.reduce((n, u) => n + u.lessons.length, 0);
// One line under a course's name in menus and lists
const courseLine = (c) => (isMed(c) ? `${c.sub} · ${c.units.length} weeks · ${lectureCount(c)} lectures` : `${c.units.length} units · ${courseSkills(c)} skills`);
const courseSkills = (c) => c.units.reduce((a, u) => a + skillsIn(u), 0);
const unitHref = (c, u) => `#course/${c.id}/unit-${u.n}`;
const itemHref = (c, u, l, k) => `#course/${c.id}/unit-${u.n}/lesson-${l.n}/${k + 1}`;
// A course's badge: a book on a gradient square, each course tinted a little differently along the logo's colours
const courseIcon = (c) => `<span class="cicon" style="--h:${(c.icon * 37) % 100}" aria-hidden="true">${ico("book")}</span>`;

/* ---------- address: #page/part/part ---------- */
function hashParts() {
  let h = location.hash.slice(1);
  try { h = decodeURIComponent(h); } catch (e) {}
  const p = h.split("/").filter(Boolean);
  return p.length ? p : ["home"];
}
function go(h) {
  location.hash = h;
}

/* ---------- getting around ----------
   There is no always-on sidebar. Three things move you through the site:
   1. the top bar: Explore opens a two-pane menu (subjects on the left, that subject's courses on the right),
      Search opens a finder over every course, unit and lesson, and Resume jumps back to the last lesson you opened;
   2. subject pages (#subject/<id>) that list each course with its units, the way Khan Academy's subject pages do;
   3. inside a course only, a course map: the units drawn as a track you move down, the unit you're in opened up
      to its lessons. Inside a lesson the map turns into that lesson's steps. On a phone the map becomes a strip of
      stops you swipe along under the top bar. */
const SIDE_ICON = { lesson: "book", quiz: "quiz", test: "test" };
function buildSide() {
  const side = $("#side"), [page, cid, unit, lesson, item] = hashParts();
  const c = page === "course" && courseById(cid);
  document.body.classList.toggle("has-side", !!c);
  side.hidden = !c;
  if (!c) { document.body.classList.remove("in-block", "outline-open"); return (side.innerHTML = ""); }
  const un = unit && unit.startsWith("unit-") ? +unit.slice(5) : 0;
  document.body.classList.toggle("in-block", isMed(c));
  if (isMed(c)) {
    // A block's own page already lists every week and lecture, so it gets no side panel. Everywhere else in
    // the block the side panel is that same outline, kept to hand (a drawer on phones, opened from the lecture bar).
    const inBlock = unit && (unit.startsWith("unit-") ? lesson : true);
    document.body.classList.toggle("has-side", !!inBlock);
    side.hidden = !inBlock;
    document.body.classList.remove("outline-open");
    if (!inBlock) return (side.innerHTML = "");
    side.innerHTML = blockOutline(c, un, lesson && lesson.startsWith("lesson-") ? +lesson.slice(7) : 0, un ? lesson : unit, un ? "" : unit);
    const cur = side.querySelector('.olec[aria-current="true"], .oend[aria-current="true"]');
    if (cur && cur.scrollIntoView) setTimeout(() => { const r = cur.getBoundingClientRect(), sr = side.getBoundingClientRect(); if (r.top < sr.top || r.bottom > sr.bottom) side.scrollTop += r.top - sr.top - 120; }, 0);
    return;
  }
  side.innerHTML = lesson && lesson.startsWith("lesson-") ? lessonMap(c, un, +lesson.slice(7), +item || 1) : courseMap(c, un, unit, lesson);
  const cur = side.querySelector('[aria-current="true"]');
  if (cur && cur.scrollIntoView) {
    const strip = side.querySelector(".track, .steps");
    if (strip && strip.scrollWidth > strip.clientWidth) strip.scrollLeft = Math.max(0, cur.offsetLeft - 24);
  }
}
/* ---------- inside a block: one outline of every week and lecture ----------
   Used for the side panel on every page in a block except the block page itself. The week you're in is
   open; the lecture you're on is highlighted and opens to its sections, which tick as you review them. */
const ring = (v) => `<span class="ring${v >= 100 ? " full" : v ? " part" : ""}" style="--p:${v}" aria-hidden="true">${v >= 100 ? ico("check") : ""}</span>`;
function medSeq(c) {
  // Every stop in a block in reading order: each week's lectures, then that week's study sheet.
  const out = [];
  c.units.forEach((u) => {
    u.lessons.forEach((l, i) => out.push({ h: itemHref(c, u, l, 0), t: l.title, cap: `${unitName(c, u)} · ${i + 1} of ${u.lessons.length}`, u, l }));
    if (u.sheet) out.push({ h: unitHref(c, u) + "/sheet", t: `${unitName(c, u)} study sheet`, cap: `${unitName(c, u)} · the whole week`, u, l: null });
  });
  return out;
}
function blockOutline(c, un, ln, sub, end) {
  const s = subjectById(c.subject), pc = medCoursePct(c);
  const wk = c.units.map((u) => {
    const open = u.n === un || (!un && !end && u.n === 1);
    const lecs = u.lessons.map((l) => {
      const here = u.n === un && l.n === ln, v = medPct(c.id, l);
      return `<li><a class="olec${here ? " here" : ""}" href="${itemHref(c, u, l, 0)}"${here ? ' aria-current="true"' : ""}>${ring(v)}<span>${esc(l.title)}</span></a>${here ? `<div class="lsecs"><ol>${Array.from({ length: l.nsecs || 0 }, () => `<li class="lsec">${sk(70)}</li>`).join("")}</ol></div>` : ""}</li>`;
    }).join("");
    const sh = u.sheet ? `<li><a class="olec osheet" href="${unitHref(c, u)}/sheet"${u.n === un && sub === "sheet" ? ' aria-current="true"' : ""}>${ico("sheet")}<span>Study sheet</span></a></li>` : "";
    const up = medUnitPct(c, u);
    return `<details class="owk"${open ? " open" : ""} data-wi="${((u.n - 1) % 4) + 1}"><summary><span class="owkb">${u.wk}</span><span class="owkn">${esc(unitName(c, u))}</span><span class="owkt">${esc(u.title)}</span><em>${up}%</em><span class="meter" aria-hidden="true"><i style="width:${up}%"></i></span></summary><ol>${lecs}${sh}</ol></details>`;
  }).join("");
  return `<div class="ohead"><a class="obk" href="#course/${c.id}">${ico("back")}<span><b>${esc(c.title)}</b><span>${esc(c.sub)}</span></span></a><button type="button" class="oclose" aria-label="Close the outline">${ico("close")}</button>
      <span class="opc"><b>${pc}%</b> of the block reviewed</span><span class="meter" aria-hidden="true"><i style="width:${pc}%"></i></span></div>
    <div class="owks">${wk}</div>
    <p class="oends"><a class="oend" href="#course/${c.id}/flowcharts"${end === "flowcharts" ? ' aria-current="true"' : ""}>${ico("flow")}Flowcharts</a><a class="oend" href="#course/${c.id}/glossary"${end === "glossary" ? ' aria-current="true"' : ""}>${ico("gloss")}Glossary</a></p>`;
}
function openOutline(on) {
  document.body.classList.toggle("outline-open", on);
  const b = document.querySelector(".lbar .obtn");
  if (b) b.setAttribute("aria-expanded", on);
}
function courseMap(c, cur, where, sub) {
  const s = subjectById(c.subject), med = isMed(c);
  const end = med ? (where === "flowcharts" || where === "glossary" ? where : "") : where === "challenge" ? "challenge" : "";
  const stops = c.units.map((u) => {
    const open = u.n === cur;
    let inner = "";
    if (open) {
      inner = `<ol class="tlessons">${u.lessons.map((l) => {
        let r = `<li><a href="${itemHref(c, u, l, 0)}">${ico(med ? "notes" : "book")}<span>${esc(lessonName(c, l))}</span></a></li>`;
        u.quizzes.filter((q) => q.after === l.n).forEach((q) => (r += `<li class="tq"><a href="${unitHref(c, u)}/quiz-${q.n}">${ico("quiz")}<span>Quiz ${q.n}</span></a></li>`));
        return r;
      }).join("")}${med ? (u.sheet ? `<li class="tq tt"><a href="${unitHref(c, u)}/sheet"${sub === "sheet" ? ' aria-current="true"' : ""}>${ico("sheet")}<span>Study sheet</span></a></li>` : "") : `<li class="tq tt"><a href="${unitHref(c, u)}/test">${ico("test")}<span>Unit test</span></a></li>`}</ol>`;
    }
    return `<li class="tstop${open ? " open" : ""}"><a class="tnode" href="${unitHref(c, u)}"${open && sub !== "sheet" ? ' aria-current="true"' : ""}><span class="tnum">${med ? u.wk : u.n}</span><span class="ttxt"><span class="tlab">${esc(unitName(c, u))}</span><span class="ttl">${esc(u.title)}</span></span></a>${inner}</li>`;
  }).join("");
  const finish = med
    ? `<li class="tstop tend"><a class="tnode" href="#course/${c.id}/flowcharts"${end === "flowcharts" ? ' aria-current="true"' : ""}><span class="tnum">${ico("flow")}</span><span class="ttxt"><span class="tlab">The whole block</span><span class="ttl">Flowcharts</span></span></a></li>
       <li class="tstop tend"><a class="tnode" href="#course/${c.id}/glossary"${end === "glossary" ? ' aria-current="true"' : ""}><span class="tnum">${ico("gloss")}</span><span class="ttxt"><span class="tlab">Every term</span><span class="ttl">Glossary</span></span></a></li>`
    : `<li class="tstop tend"><a class="tnode" href="#course/${c.id}/challenge"${end ? ' aria-current="true"' : ""}><span class="tnum">${ico("challenge")}</span><span class="ttxt"><span class="tlab">Finish line</span><span class="ttl">Course challenge</span></span></a></li>`;
  return `<div class="maphead"><a class="mapsub" href="#subject/${s.id}">${ico("back")}${esc(s.title)}</a>
      <a class="mapcourse" href="#course/${c.id}"${!cur && !end ? ' aria-current="true"' : ""}>${courseIcon(c)}<span><b>${esc(c.title)}</b><span>${esc(med ? c.sub : courseLine(c))}</span></span></a></div>
    <p class="maplab">Block map</p>
    <ol class="track">${stops}${finish}</ol>`;
}
function lessonMap(c, un, ln, k) {
  const u = c.units[un - 1], l = u && u.lessons[ln - 1];
  if (!l) return courseMap(c, un);
  const prev = u.lessons[ln - 2] || (c.units[un - 2] && c.units[un - 2].lessons.slice(-1)[0]);
  const next = u.lessons[ln] || (c.units[un] && c.units[un].lessons[0]);
  const pu = u.lessons[ln - 2] ? u : c.units[un - 2], nu = u.lessons[ln] ? u : c.units[un];
  return `<div class="maphead"><a class="mapsub" href="${unitHref(c, u)}">${ico("back")}${esc(c.title)} · ${esc(unitName(c, u))}</a></div>
    <div class="lessonhead">
      ${prev ? `<a class="lnav" href="${itemHref(c, pu, prev, 0)}" aria-label="Previous ${isMed(c) ? "lecture" : "lesson"}">${ico("back")}</a>` : '<span class="lnav off"></span>'}
      <div><p class="crumbcap">${isMed(c) ? `Lecture ${ln} of ${u.lessons.length}${l.group ? " · " + esc(l.group.replace(/^\d+\s*·\s*/, "")) : ""}` : `Lesson ${ln} of ${u.lessons.length}`}</p><p class="ltitle">${esc(l.title)}</p></div>
      ${next ? `<a class="lnav" href="${itemHref(c, nu, next, 0)}" aria-label="Next ${isMed(c) ? "lecture" : "lesson"}">${ico("chev")}</a>` : '<span class="lnav off"></span>'}
    </div>
    ${isMed(c) ? `<div class="lsecs"><p class="maplab">In this lecture <span class="small">tick each section as you review it</span></p><span class="meter" aria-hidden="true"><i style="width:${medPct(c.id, l)}%"></i></span><ol>${Array.from({ length: l.nsecs || 0 }, () => `<li class="lsec">${sk(70)}</li>`).join("")}</ol></div>` : `<ol class="steps">${l.items.map((it, i) => `<li${i + 1 < k ? ' class="done"' : ""}><a href="${itemHref(c, u, l, i)}"${i + 1 === k ? ' aria-current="true"' : ""}><span class="sdot">${ico(it.kind)}</span><span class="stxt"><span class="skind">${KIND[it.kind]}</span><span>${esc(it.title)}</span></span></a></li>`).join("")}</ol>`}`;
}

/* ---------- Explore menu: subjects on the left, the chosen subject's courses on the right ----------
   The menu is drawn once when it opens. Moving between subjects only swaps the right-hand pane, and a
   move that is heading for the courses (down and to the right) waits a moment, so sliding the mouse
   across other subjects on the way does not flip the pane. */
function megaCourses(s) {
  return `<button type="button" class="mback">${ico("back")}Courses</button>
      <a class="mhead" href="#subject/${s.id}"><b>${esc(s.title)}</b><span>See the course page ${ico("chev")}</span></a>
      <div class="mlist">${s.courses.length ? s.courses.map((c) => `<a class="mcourse" href="#course/${c.id}">${courseIcon(c)}<span class="mtx"><b>${esc(c.title)}</b>${isMed(c) ? `<span class="msub">${esc(c.sub)}</span><span class="mmeta">${c.units.length} weeks · ${lectureCount(c)} lectures</span>` : `<span class="mmeta">${esc(courseLine(c))}</span>`}</span></a>`).join("") : `<p class="mnone">No blocks here yet.</p>`}</div>`;
}
/* On phones the menu is one scrolling list, as on Infrared: every course with its blocks under it, and a row of
   course chips at the top that jumps down the list. One tap on Explore shows all of it. */
const megaRow = (c) => `<a class="mcourse" href="#course/${c.id}">${courseIcon(c)}<span class="mtx"><b>${esc(c.title)}</b>${isMed(c) ? `<span class="msub">${esc(c.sub)}</span><span class="mmeta">${c.units.length} weeks · ${lectureCount(c)} lectures</span>` : `<span class="mmeta">${esc(courseLine(c))}</span>`}</span></a>`;
function megaPhone(sid) {
  return `<div class="mphone">
    <nav class="mpjump" aria-label="Courses">${GM_SUBJECTS.map((x) => `<button type="button" data-sid="${x.id}"${x.id === sid ? ' aria-current="true"' : ""}>${esc(x.title)}</button>`).join("")}</nav>
    <div class="mpscroll">${GM_SUBJECTS.map((x) => `<section class="mpsec" data-sid="${x.id}">
      <a class="mphead" href="#subject/${x.id}"><b>${esc(x.title)}</b><span>${x.courses.length ? `${x.courses.length} block${x.courses.length === 1 ? "" : "s"} · See the course` : "Coming soon"} ${ico("chev")}</span></a>
      ${x.courses.length ? `<div class="mplist">${x.courses.map(megaRow).join("")}</div>` : ""}</section>`).join("")}</div>
  </div>`;
}
function megaPhoneWire(m) {
  const sc = m.querySelector(".mpscroll"), chips = [...m.querySelectorAll(".mpjump button")];
  if (!sc) return;
  const mark = (sid) => chips.forEach((b) => { const on = b.dataset.sid === sid; b.setAttribute("aria-current", on ? "true" : "false"); if (on) b.parentElement.scrollLeft = Math.max(0, b.offsetLeft - 12); });
  let jumping = false;
  chips.forEach((b) => (b.onclick = () => {
    const sec = sc.querySelector(`.mpsec[data-sid="${b.dataset.sid}"]`);
    if (!sec) return;
    mark(b.dataset.sid); jumping = true;
    sc.scrollTo({ top: sec.offsetTop - sc.offsetTop, behavior: "smooth" });
    setTimeout(() => (jumping = false), 500);
  }));
  sc.onscroll = () => {
    if (jumping) return;
    const secs = [...sc.querySelectorAll(".mpsec")], top = sc.scrollTop + 24;
    let cur = secs[0];
    secs.forEach((x) => { if (x.offsetTop - sc.offsetTop <= top) cur = x; });
    if (sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 4) cur = secs[secs.length - 1];
    if (cur) mark(cur.dataset.sid);
  };
  const first = m.querySelector('.mpjump [aria-current="true"]');
  if (first && first !== chips[0]) { const sec = sc.querySelector(`.mpsec[data-sid="${first.dataset.sid}"]`); if (sec) sc.scrollTop = sec.offsetTop - sc.offsetTop; }
}
function megaHTML(sid) {
  const s = subjectById(sid) || GM_SUBJECTS[0];
  return `<div class="megain">${megaPhone(s.id)}
    <div class="mcats" role="menu" aria-label="Courses">${GM_SUBJECTS.map((x) => `<button type="button" role="menuitem" data-sid="${x.id}"${x.id === s.id ? ' aria-current="true"' : ""}><span>${esc(x.title)}</span><small>${x.courses.length ? x.courses.length + " block" + (x.courses.length === 1 ? "" : "s") : "Coming soon"}</small>${ico("chev")}</button>`).join("")}</div>
    <div class="mcourses">${megaCourses(s)}</div>
  </div>`;
}
function megaShow(sid) {
  const m = $("#mega"), s = subjectById(sid);
  if (!s) return;
  m.querySelectorAll(".mcats button").forEach((x) => x.setAttribute("aria-current", x.dataset.sid === sid ? "true" : "false"));
  const pane = m.querySelector(".mcourses");
  if (pane.dataset.sid === sid) return;
  pane.dataset.sid = sid;
  pane.innerHTML = megaCourses(s);
  pane.querySelector(".mback").onclick = () => m.classList.remove("drill");
}
let megaTrail = [], megaWait = null;
function headingForCourses(m) {
  // True while the pointer is travelling toward the courses pane: it moved right since the last few points,
  // and more right than up or down. Then a subject it crosses on the way is not a choice.
  const pane = m.querySelector(".mcourses");
  if (megaTrail.length < 2 || !pane) return false;
  const a = megaTrail[0], z = megaTrail[megaTrail.length - 1], r = pane.getBoundingClientRect();
  const dx = z.x - a.x, dy = z.y - a.y;
  return dx > 2 && Math.abs(dy) < dx * 1.8 && z.x < r.left && z.y > r.top - 20 && z.y < r.bottom + 20;
}
function openMega(sid) {
  const m = $("#mega"), b = $("#explorebtn");
  m.innerHTML = megaHTML(sid || (hashParts()[0] === "subject" && hashParts()[1]) || (courseById(hashParts()[1]) || {}).subject);
  m.querySelector(".mcourses").dataset.sid = (m.querySelector('.mcats [aria-current="true"]') || {}).dataset?.sid || "";
  m.hidden = false;
  b.setAttribute("aria-expanded", "true");
  document.documentElement.classList.add("menu-open");
  megaTrail = [];
  m.onmousemove = (e) => { megaTrail.push({ x: e.clientX, y: e.clientY }); if (megaTrail.length > 4) megaTrail.shift(); };
  m.querySelectorAll(".mcats button").forEach((x) => {
    const pick = () => { clearTimeout(megaWait); megaShow(x.dataset.sid); };
    x.onmouseenter = () => {
      if (!matchMedia("(hover: hover)").matches) return;
      clearTimeout(megaWait);
      const settle = () => { if (x.matches(":hover")) { if (headingForCourses(m)) megaWait = setTimeout(settle, 120); else pick(); } };
      megaWait = setTimeout(settle, headingForCourses(m) ? 160 : 40);
    };
    x.onfocus = pick;
    x.onclick = () => { pick(); m.classList.add("drill"); };
  });
  m.querySelector(".mcats").onmouseleave = () => clearTimeout(megaWait);
  m.querySelector(".mback").onclick = () => m.classList.remove("drill");
  megaPhoneWire(m);
}
function closeMega() {
  const m = $("#mega");
  clearTimeout(megaWait);
  if (m.hidden) return;
  m.hidden = true;
  m.classList.remove("drill");
  $("#explorebtn").setAttribute("aria-expanded", "false");
  document.documentElement.classList.remove("menu-open");
}

/* ---------- Resume: the last lesson you opened, one tap away from anywhere ---------- */
function rememberPlace() {
  const [page, cid, unit, lesson] = hashParts();
  if (page !== "course" || !lesson || !lesson.startsWith("lesson-")) return;
  const c = courseById(cid), u = c && c.units[+unit.slice(5) - 1], l = u && u.lessons[+lesson.slice(7) - 1];
  if (!l) return;
  try { localStorage.setItem("gm-last", JSON.stringify({ h: location.hash, t: isMed(c) ? `${c.title} · ${unitName(c, u)}: ${l.title}` : `${c.title} · Unit ${u.n}, lesson ${l.n}` })); } catch (e) {}
}
function lastPlace() {
  try { return JSON.parse(localStorage.getItem("gm-last") || "null"); } catch (e) { return null; }
}
function showResume() {
  const r = $("#resume"), p = lastPlace();
  if (!r) return;
  r.hidden = !p || location.hash === p.h;
  // Just a play button; pointing at it (or focusing it) shows where it goes
  if (p) { r.href = p.h; r.setAttribute("aria-label", "Resume: " + p.t); const b = r.querySelector(".tbtip b"); if (b) b.textContent = p.t; }
}

/* ---------- router ---------- */
const PAGES = {};
let LAST = "";
function render() {
  TABPEEK = null;
  if (typeof medStop === "function") medStop();
  const parts = hashParts(), key = parts.join("/");
  const page = Object.prototype.hasOwnProperty.call(PAGES, parts[0]) ? parts[0] : "missing";
  const samePage = LAST.split("/").slice(0, 2).join("/") === parts.slice(0, 2).join("/") && false;
  LAST = key;
  document.body.classList.toggle("is-home", page === "home");
  document.body.dataset.page = page;
  PAGES[page](...parts.slice(1));
  buildSide();
  rememberPlace();
  showResume();
  afterRender();
  if (!samePage) window.scrollTo(0, 0);
}
window.addEventListener("hashchange", () => {
  closeMega();
  closeSearch();
  render();
});
function afterRender() {
  document.querySelectorAll("#main .path").forEach((p) => {
    const w = p.parentElement,
      f = () => {
        w.classList.toggle("more", p.scrollLeft + p.clientWidth < p.scrollWidth - 4);
        w.classList.toggle("less", p.scrollLeft > 4);
      };
    f();
    p.onscroll = f;
  });
  setNavH();
  markStuck();
  const anim = typeof TABANIM !== "undefined" && TABANIM;
  if (typeof runTabAnim === "function") runTabAnim();
  if (!anim) document.querySelectorAll("#main .path").forEach((p) => { const b = p.querySelector('button[aria-selected="true"]'); if (b) p.scrollLeft = Math.max(0, b.offsetLeft - (p.clientWidth - b.offsetWidth) / 2); if (p.onscroll) p.onscroll(); });
  addSiteFoot();
}
function addSiteFoot() {
  const m = $("#main");
  if (!m || m.querySelector(".sitefoot") || document.body.dataset.page === "item") return;
  m.insertAdjacentHTML("beforeend",
    `<footer class="sitefoot"><span>© ${new Date().getFullYear()} Project Gamma</span><a href="#about">About</a><a href="https://projectinfrared.org" target="_blank" rel="noopener">Sister site: Project Infrared ↗</a><a href="https://projectuv.com" target="_blank" rel="noopener">Sister site: Project UltraViolet ↗</a></footer>`);
}

/* ---------- phone menu bar and the sticky tab bar ---------- */
function navH() {
  const m = $(".topbar");
  return m ? m.getBoundingClientRect().height : 0;
}
function setNavH() {
  const h = navH();
  document.documentElement.style.setProperty("--navh", (h > 0 ? h - 1 : 0) + "px");
}
function tabsStuck() {
  const a = $("#main .pathanchor"), p = $("#main .pathwrap");
  if (!a || !p) return false;
  return a.getBoundingClientRect().top + 26 <= (parseFloat(getComputedStyle(p).top) || 0) + 0.5;
}
function markStuck() {
  const p = $("#main .pathwrap");
  if (p) p.classList.toggle("stuck", tabsStuck());
}
window.addEventListener("scroll", markStuck, { passive: true });
window.addEventListener("resize", setNavH);

/* ---------- touch screens have no hover: a tap raises a button or card, the next tap lowers it ---------- */
const RAISABLE = ".btn, .bcourse, .rslh, .gc, .tbbrand, .unitcard, .pcard, .subjtile, .mcourse, .chc, .chip, .lec, .wksheet, .wkjump a";
document.addEventListener("click", (e) => {
  if (!matchMedia("(hover: none)").matches) return;
  const el = e.target.closest && e.target.closest(RAISABLE);
  document.querySelectorAll(".raised").forEach((x) => x !== el && x.classList.remove("raised"));
  if (el) el.classList.toggle("raised");
}, true);
window.addEventListener("hashchange", () => document.querySelectorAll(".raised").forEach((x) => x.classList.remove("raised")));

/* ---------- colour theme: auto (follows the device), light or dark ---------- */
function setTheme(t) {
  if (t === "light" || t === "dark") document.documentElement.dataset.theme = t;
  else delete document.documentElement.dataset.theme;
  try { t === "auto" ? localStorage.removeItem("gm-theme") : localStorage.setItem("gm-theme", t); } catch (e) {}
  const b = $("#themebtn");
  if (b) {
    b.dataset.t = t;
    const name = { auto: "matches your device", light: "light", dark: "dark" }[t] || t;
    b.setAttribute("aria-label", "Colour theme: " + name + ". Change it");
    b.title = "Theme: " + name;
    b.innerHTML = THEME_ICO[t] || THEME_ICO.auto;
  }
}
// The button shows the setting it's on: a sun for light, a moon for dark, a half circle for the device's own setting
const THEME_ICO = {
  light: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="4.2" fill="currentColor"/><g stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></g></svg>',
  dark: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M20 14.6A8.2 8.2 0 0 1 9.4 4a8.2 8.2 0 1 0 10.6 10.6z" fill="currentColor"/></svg>',
  auto: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg>',
};

/* ---------- long titles: scroll them back and forth when they don't fit ---------- */
// Applies to the lecture bar's one-line titles, which would otherwise end in "…".
const MQ_SEL = ".obtn small, .obtn b"; // the outline shows its titles in full (wrapped); only the one-line lecture bar scrolls
const mqRO = typeof ResizeObserver === "function" ? new ResizeObserver((es) => es.forEach((e) => mqFit(e.target))) : null;
function mqFit(el) {
  const inner = el.firstElementChild && el.firstElementChild.classList.contains("mqi") ? el.firstElementChild : null;
  if (!inner || !el.clientWidth) return;
  const over = inner.scrollWidth - el.clientWidth;
  const on = over > 2;
  el.classList.toggle("mqon", on);
  if (on) {
    el.style.setProperty("--mqd", `-${over + 4}px`);
    el.style.setProperty("--mqt", `${Math.max(6, 4 + over / 18).toFixed(1)}s`);
    if (!el.title) el.title = inner.textContent.trim();
  }
}
function mqScan() {
  document.querySelectorAll(MQ_SEL).forEach((el) => {
    let inner = el.firstElementChild && el.firstElementChild.classList.contains("mqi") ? el.firstElementChild : null;
    if (!inner) {
      inner = document.createElement("span");
      inner.className = "mqi"; // not "mq": that class is the small quiz and sheet squares on unit pages
      while (el.firstChild) inner.appendChild(el.firstChild);
      el.appendChild(inner);
      if (mqRO) mqRO.observe(el);
    }
    mqFit(el);
  });
}
let mqT = 0;
const mqMO = new MutationObserver(() => { clearTimeout(mqT); mqT = setTimeout(mqScan, 60); });
const mqStart = () => { mqMO.observe(document.body, { childList: true, subtree: true }); mqScan(); };
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mqStart); else mqStart();
document.addEventListener("toggle", (e) => { if (e.target.matches && e.target.matches("details")) setTimeout(mqScan, 30); }, true);
