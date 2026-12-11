/* ============================================================
   PROJECT GAMMA: core. Helpers, the top bar, the course map, the router and the
   touches shared with Project Infrared and Project UltraViolet
   (tap-to-raise buttons, the sticky tab bar).
   ============================================================ */
const $ = (s) => document.querySelector(s);
let TABPEEK = null; // the tab bar's swipe uses this to draw the next tab before it opens
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/* ---------- the Gm logo (each copy needs its own gradient id) ---------- */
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
  chev: '<path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  back: '<path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  info: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 11v5.5M12 7.6v.2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  play: '<path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/>',
  book: '<path d="M4 5.5c3-1.3 5.7-1.3 8 .5 2.3-1.8 5-1.8 8-.5v13c-3-1.3-5.7-1.3-8 .5-2.3-1.8-5-1.8-8-.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 6v13" stroke="currentColor" stroke-width="1.8"/>',
};
const ico = (k, cls = "") => `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICO[k] || ""}</svg>`;
const KIND = { video: "Video", article: "Article", practice: "Practice" };

/* ---------- skeleton lines: grey bars where text will go ---------- */
const sk = (w = 100, cls = "") => `<span class="sk ${cls}" style="width:${w}%"></span>`;
const skp = (...ws) => `<div class="skp">${ws.map((w) => sk(w)).join("")}</div>`;

/* ---------- catalogue lookups ---------- */
const ALL_COURSES = () => GM_SUBJECTS.flatMap((s) => s.courses);
const courseById = (id) => ALL_COURSES().find((c) => c.id === id);
const subjectById = (id) => GM_SUBJECTS.find((s) => s.id === id);
const skillsIn = (unit) => unit.lessons.filter((l) => l.items.some((i) => i.kind === "practice")).length;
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
  if (!c) return (side.innerHTML = "");
  const un = unit && unit.startsWith("unit-") ? +unit.slice(5) : 0;
  side.innerHTML = lesson && lesson.startsWith("lesson-") ? lessonMap(c, un, +lesson.slice(7), +item || 1) : courseMap(c, un, unit === "challenge");
  const cur = side.querySelector('[aria-current="true"]');
  if (cur && cur.scrollIntoView) {
    const strip = side.querySelector(".track, .steps");
    if (strip && strip.scrollWidth > strip.clientWidth) strip.scrollLeft = Math.max(0, cur.offsetLeft - 24);
  }
}
function courseMap(c, cur, onChal) {
  const s = subjectById(c.subject);
  const stops = c.units.map((u) => {
    const open = u.n === cur;
    const inner = open ? `<ol class="tlessons">${u.lessons.map((l) => {
      let r = `<li><a href="${itemHref(c, u, l, 0)}">${ico("book")}<span>Lesson ${l.n}: ${esc(l.title)}</span></a></li>`;
      u.quizzes.filter((q) => q.after === l.n).forEach((q) => (r += `<li class="tq"><a href="${unitHref(c, u)}/quiz-${q.n}">${ico("quiz")}<span>Quiz ${q.n}</span></a></li>`));
      return r;
    }).join("")}<li class="tq tt"><a href="${unitHref(c, u)}/test">${ico("test")}<span>Unit test</span></a></li></ol>` : "";
    return `<li class="tstop${open ? " open" : ""}"><a class="tnode" href="${unitHref(c, u)}"${open ? ' aria-current="true"' : ""}><span class="tnum">${u.n}</span><span class="ttxt"><span class="tlab">Unit ${u.n}</span><span class="ttl">${esc(u.title)}</span></span></a>${inner}</li>`;
  }).join("");
  return `<div class="maphead"><a class="mapsub" href="#subject/${s.id}">${ico("back")}${esc(s.title)}</a>
      <a class="mapcourse" href="#course/${c.id}"${!cur && !onChal ? ' aria-current="true"' : ""}>${courseIcon(c)}<span><b>${esc(c.title)}</b><span>${c.units.length} units · ${courseSkills(c)} skills</span></span></a></div>
    <p class="maplab">Course map</p>
    <ol class="track">${stops}<li class="tstop tend"><a class="tnode" href="#course/${c.id}/challenge"${onChal ? ' aria-current="true"' : ""}><span class="tnum">${ico("challenge")}</span><span class="ttxt"><span class="tlab">Finish line</span><span class="ttl">Course challenge</span></span></a></li></ol>`;
}
function lessonMap(c, un, ln, k) {
  const u = c.units[un - 1], l = u && u.lessons[ln - 1];
  if (!l) return courseMap(c, un);
  const prev = u.lessons[ln - 2] || (c.units[un - 2] && c.units[un - 2].lessons.slice(-1)[0]);
  const next = u.lessons[ln] || (c.units[un] && c.units[un].lessons[0]);
  const pu = u.lessons[ln - 2] ? u : c.units[un - 2], nu = u.lessons[ln] ? u : c.units[un];
  return `<div class="maphead"><a class="mapsub" href="${unitHref(c, u)}">${ico("back")}${esc(c.title)} · Unit ${un}</a></div>
    <div class="lessonhead">
      ${prev ? `<a class="lnav" href="${itemHref(c, pu, prev, 0)}" aria-label="Previous lesson">${ico("back")}</a>` : '<span class="lnav off"></span>'}
      <div><p class="crumbcap">Lesson ${ln} of ${u.lessons.length}</p><p class="ltitle">${esc(l.title)}</p></div>
      ${next ? `<a class="lnav" href="${itemHref(c, nu, next, 0)}" aria-label="Next lesson">${ico("chev")}</a>` : '<span class="lnav off"></span>'}
    </div>
    <ol class="steps">${l.items.map((it, i) => `<li${i + 1 < k ? ' class="done"' : ""}><a href="${itemHref(c, u, l, i)}"${i + 1 === k ? ' aria-current="true"' : ""}><span class="sdot">${ico(it.kind)}</span><span class="stxt"><span class="skind">${KIND[it.kind]}</span><span>${esc(it.title)}</span></span></a></li>`).join("")}</ol>`;
}

/* ---------- Explore menu: subjects on the left, the chosen subject's courses on the right ---------- */
function megaHTML(sid) {
  const s = subjectById(sid) || GM_SUBJECTS[0];
  return `<div class="megain">
    <div class="mcats" role="menu" aria-label="Subjects">${GM_SUBJECTS.map((x) => `<button type="button" role="menuitem" data-sid="${x.id}"${x.id === s.id ? ' aria-current="true"' : ""}><span>${esc(x.title)}</span><small>${x.courses.length} courses</small>${ico("chev")}</button>`).join("")}
      <a class="mall" href="#explore">Every subject and course ${ico("chev")}</a></div>
    <div class="mcourses"><button type="button" class="mback">${ico("back")}Subjects</button>
      <a class="mhead" href="#subject/${s.id}"><b>${esc(s.title)}</b><span>See the subject page ${ico("chev")}</span></a>
      <div class="mlist">${s.courses.map((c) => `<a class="mcourse" href="#course/${c.id}">${courseIcon(c)}<span><b>${esc(c.title)}</b><span>${c.units.length} units · ${courseSkills(c)} skills</span></span></a>`).join("")}</div></div>
  </div>`;
}
function openMega(sid) {
  const m = $("#mega"), b = $("#explorebtn");
  m.innerHTML = megaHTML(sid || (hashParts()[0] === "subject" && hashParts()[1]) || (courseById(hashParts()[1]) || {}).subject);
  m.hidden = false;
  b.setAttribute("aria-expanded", "true");
  document.documentElement.classList.add("menu-open");
  m.querySelectorAll(".mcats button").forEach((x) => {
    const pick = () => { if (x.getAttribute("aria-current") !== "true") { const keep = m.classList.contains("drill"); openMega(x.dataset.sid); if (keep) m.classList.add("drill"); } };
    x.onmouseenter = () => matchMedia("(hover: hover)").matches && pick();
    x.onfocus = pick;
    x.onclick = () => { openMega(x.dataset.sid); $("#mega").classList.add("drill"); };
  });
  m.querySelector(".mback").onclick = () => m.classList.remove("drill");
}
function closeMega() {
  const m = $("#mega");
  if (m.hidden) return;
  m.hidden = true;
  m.classList.remove("drill");
  $("#explorebtn").setAttribute("aria-expanded", "false");
  document.documentElement.classList.remove("menu-open");
}

/* ---------- Search: a finder over every course, unit and lesson ---------- */
function searchIndex() {
  const out = [];
  GM_SUBJECTS.forEach((s) => {
    out.push({ k: "Subject", t: s.title, ctx: `${s.courses.length} courses`, h: "#subject/" + s.id });
    s.courses.forEach((c) => {
      out.push({ k: "Course", t: c.title, ctx: s.title, h: "#course/" + c.id });
      c.units.forEach((u) => {
        out.push({ k: "Unit", t: `Unit ${u.n}: ${u.title}`, ctx: `${c.title}`, h: unitHref(c, u) });
        u.lessons.forEach((l) => out.push({ k: "Lesson", t: `Lesson ${l.n}: ${l.title}`, ctx: `${c.title} › Unit ${u.n}`, h: itemHref(c, u, l, 0) }));
      });
    });
  });
  return out;
}
let PSEL = 0;
function runSearch() {
  const q = $("#pq").value.trim().toLowerCase();
  const all = searchIndex();
  const hits = q ? all.filter((x) => (x.t + " " + x.ctx + " " + x.k).toLowerCase().includes(q)) : all.filter((x) => x.k === "Subject" || x.k === "Course");
  PSEL = 0;
  $("#pres").innerHTML = hits.length
    ? `<p class="plab">${q ? `${hits.length} match${hits.length === 1 ? "" : "es"}` : "Jump to"}</p>` + hits.slice(0, 40).map((x, i) => `<a class="pitem" href="${x.h}"${i === 0 ? ' aria-selected="true"' : ""}><span class="pk">${x.k}</span><span class="pt">${esc(x.t)}</span><span class="pc">${esc(x.ctx)}</span></a>`).join("")
    : `<p class="pnone">Nothing matches “${esc(q)}” yet. Courses show up here once they have content.</p>`;
}
function openSearch() {
  closeMega();
  const p = $("#palette");
  p.hidden = false;
  document.documentElement.classList.add("menu-open");
  $("#pq").value = "";
  runSearch();
  setTimeout(() => $("#pq").focus(), 20);
}
function closeSearch() {
  const p = $("#palette");
  if (p.hidden) return;
  p.hidden = true;
  document.documentElement.classList.remove("menu-open");
}
function moveSel(d) {
  const items = [...document.querySelectorAll("#pres .pitem")];
  if (!items.length) return;
  PSEL = (PSEL + d + items.length) % items.length;
  items.forEach((x, i) => x.setAttribute("aria-selected", i === PSEL ? "true" : "false"));
  items[PSEL].scrollIntoView({ block: "nearest" });
}

/* ---------- Resume: the last lesson you opened, one tap away from anywhere ---------- */
function rememberPlace() {
  const [page, cid, unit, lesson] = hashParts();
  if (page !== "course" || !lesson || !lesson.startsWith("lesson-")) return;
  const c = courseById(cid);
  if (!c) return;
  try { localStorage.setItem("gm-last", JSON.stringify({ h: location.hash, t: `${c.title} · Unit ${unit.slice(5)}, lesson ${lesson.slice(7)}` })); } catch (e) {}
}
function lastPlace() {
  try { return JSON.parse(localStorage.getItem("gm-last") || "null"); } catch (e) { return null; }
}
function showResume() {
  const r = $("#resume"), p = lastPlace();
  if (!r) return;
  r.hidden = !p || location.hash === p.h;
  if (p) { r.href = p.h; r.title = "Resume: " + p.t; }
}

/* ---------- router ---------- */
const PAGES = {};
let LAST = "";
function render() {
  TABPEEK = null;
  const parts = hashParts(), key = parts.join("/");
  const page = Object.prototype.hasOwnProperty.call(PAGES, parts[0]) ? parts[0] : "missing";
  const samePage = LAST.split("/").slice(0, 2).join("/") === parts.slice(0, 2).join("/") && parts[0] === "explore";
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
    const f = () => p.classList.toggle("more", p.scrollLeft + p.clientWidth < p.scrollWidth - 4);
    f();
    p.onscroll = f;
  });
  setNavH();
  markStuck();
  const anim = typeof TABANIM !== "undefined" && TABANIM;
  if (typeof runTabAnim === "function") runTabAnim();
  if (!anim) document.querySelectorAll("#main .path").forEach((p) => { const b = p.querySelector('button[aria-selected="true"]'); if (b) p.scrollLeft = Math.max(0, b.offsetLeft - (p.clientWidth - b.offsetWidth) / 2); });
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
const RAISABLE = ".btn, .gc, .tbbrand, .unitcard, .pcard, .subjtile, .mcourse";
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
  if (b) { b.dataset.t = t; b.setAttribute("aria-label", "Colour theme: " + t + ". Change it"); b.title = "Theme: " + t; }
}
