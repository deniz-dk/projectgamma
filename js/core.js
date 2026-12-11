/* ============================================================
   PROJECT GAMMA: core. Helpers, the sidebar, the router and the
   touches shared with Project Infrared and Project UltraViolet
   (tap-to-raise buttons, the phone menu, the sticky tab bar).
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

/* ---------- sidebar ----------
   Away from a course it lists every subject and course. Inside a course it turns into Khan Academy's course
   menu: the course card, every unit, and the course challenge. Inside a lesson it lists that lesson's items. */
function buildNav() {
  const nav = $("#nav"), [page, cid, unit, lesson, item] = hashParts();
  const q = ($("#q").value || "").trim().toLowerCase();
  const c = page === "course" && courseById(cid);
  let h = "";
  if (c && !q && lesson) h = lessonNav(c, +unit.slice(5), +lesson.slice(7), +item || 1);
  else if (c && !q) h = courseNav(c, unit ? +unit.slice(5) : 0, cid);
  else {
    const it = (href, label, sub, on) => `<a class="navitem" href="${href}"${on ? ' aria-current="true"' : ""}><span>${label}${sub ? `<span class="navsub">${sub}</span>` : ""}</span></a>`;
    if (!q) h += it("#home", "Home", "", page === "home") + it("#explore", "Explore all courses", "", page === "explore");
    GM_SUBJECTS.forEach((s) => {
      const list = s.courses.filter((x) => !q || (x.title + " " + s.title).toLowerCase().includes(q));
      if (!list.length) return;
      h += `<div class="navgroup">${esc(s.title)}</div>` + list.map((x) => it("#course/" + x.id, esc(x.title), `${x.units.length} units`)).join("");
    });
    if (!h) h = `<p class="note navnote">Nothing matches “${esc(q)}” yet. Courses show up here once they have content.</p>`;
  }
  nav.innerHTML = h;
  buildSelect();
}
function courseNav(c, cur) {
  const units = c.units.map((u) => `<a class="unitrow" href="${unitHref(c, u)}"${u.n === cur ? ' aria-current="true"' : ""}><span class="ulabel">Unit ${u.n}</span><span class="utitle">${esc(u.title)}</span></a>`).join("");
  return `<a class="navback" href="#explore">${ico("back")}All courses</a>
    <a class="coursecard" href="#course/${c.id}"${cur ? "" : ' aria-current="true"'}>${courseIcon(c)}<span><b>${esc(c.title)}</b><span>${c.units.length} units</span></span></a>
    <div class="unitlist">${units}</div>
    <div class="chalcard">${ico("challenge", "chalico")}<b>Course challenge</b><span>Test your knowledge of the skills in this course.</span><a class="btn sm" href="#course/${c.id}/challenge">Start course challenge</a></div>`;
}
function lessonNav(c, un, ln, k) {
  const u = c.units[un - 1], l = u && u.lessons[ln - 1];
  if (!l) return courseNav(c, un);
  const prev = u.lessons[ln - 2] || (c.units[un - 2] && c.units[un - 2].lessons.slice(-1)[0]);
  const next = u.lessons[ln] || (c.units[un] && c.units[un].lessons[0]);
  const pu = u.lessons[ln - 2] ? u : c.units[un - 2], nu = u.lessons[ln] ? u : c.units[un];
  return `<a class="coursecard slim" href="#course/${c.id}">${courseIcon(c)}<span><b>${esc(c.title)}</b></span></a>
    <div class="lessonhead">
      ${prev ? `<a class="lnav" href="${itemHref(c, pu, prev, 0)}" aria-label="Previous lesson">${ico("back")}</a>` : '<span class="lnav off"></span>'}
      <div><p class="crumbcap"><a href="#course/${c.id}">Course: ${esc(c.title)}</a> › <a href="${unitHref(c, u)}">Unit ${un}</a></p><p class="ltitle">Lesson ${ln}: ${esc(l.title)}</p></div>
      ${next ? `<a class="lnav" href="${itemHref(c, nu, next, 0)}" aria-label="Next lesson">${ico("chev")}</a>` : '<span class="lnav off"></span>'}
    </div>
    <div class="itemlist">${l.items.map((it, i) => `<a class="itemrow" href="${itemHref(c, u, l, i)}"${i + 1 === k ? ' aria-current="true"' : ""}>${ico(it.kind)}<span>${esc(it.title)}</span></a>`).join("")}</div>`;
}
function buildSelect() {
  const sel = $("#msel");
  const [page, cid] = hashParts();
  sel.innerHTML = `<option value="home">Home</option><option value="explore">Explore all courses</option>` +
    GM_SUBJECTS.map((s) => `<optgroup label="${esc(s.title)}">${s.courses.map((c) => `<option value="course/${c.id}">${esc(c.title)}</option>`).join("")}</optgroup>`).join("");
  const want = page === "course" ? "course/" + cid : page;
  if ([...sel.options].some((o) => o.value === want)) sel.value = want;
  else {
    const h1 = $("#main h1");
    sel.insertAdjacentHTML("afterbegin", `<option value="" disabled>${esc(h1 ? h1.textContent.trim() : "Project Gamma")}</option>`);
    sel.value = "";
  }
  sel.onchange = (e) => e.target.value && go(e.target.value);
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
  buildNav();
  afterRender();
  if (!samePage) window.scrollTo(0, 0);
}
window.addEventListener("hashchange", () => {
  render();
  document.documentElement.classList.remove("drawer");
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
  const m = $(".mobile-nav");
  return m && getComputedStyle(m).display !== "none" ? m.getBoundingClientRect().height : 0;
}
function setNavH() {
  const m = $(".mobile-nav");
  const extra = m && navH() ? Math.max(0, parseFloat(getComputedStyle(m).paddingTop) - 10) : 0;
  const h = navH() - extra;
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
const RAISABLE = ".btn, .gc, .brandrow, .homelink, .unitcard, .pcard";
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
  if (b) b.textContent = "Theme: " + t;
}
