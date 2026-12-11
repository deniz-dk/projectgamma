/* ============================================================
   PROJECT GAMMA: the pages. Each page is laid out the way Khan Academy
   lays out the same page, and styled like Project Infrared.
   Getting around: the top bar's Explore menu (subject, then course), search, and
   Resume. The side panel only appears inside a course, as that course's map.
     #home                                    home: hero, pick up where you left off, subject tiles
     #subject/<id>                            subject: dark band, then each course (block) with its units (weeks)
     #explore[/subject]                       every subject and course, one tab per subject
     #course/<id>                             course: mastery grid, flowcharts band, week cards
     #course/<id>/unit-<n>                    week: about, each lecture with how much of it you've reviewed, the study sheet
     #course/<id>/unit-<n>/lesson-<n>/<k>     lesson player: one step of a lecture at a time
     #course/<id>/unit-<n>/sheet              the week's study sheet (a mind map)
     #course/<id>/flowcharts[/<chart>]        the block's flowcharts, and one flowchart
     #course/<id>/glossary                    every term in the block
   Courses without MedNotes content (kind not "med") still get Khan's quizzes, unit test and course challenge.
   ============================================================ */

/* ---------- pieces shared by several pages ---------- */
const crumbs = (list) => `<nav class="crumbs" aria-label="Breadcrumbs"><a href="#home" aria-label="Home">${ico("home")}</a>${list.map(([h, t]) => `${ico("chev", "sep")}<a href="${h}">${esc(t)}</a>`).join("")}</nav>`;
const LEGEND = [["mastered", "Mastered"], ["proficient", "Proficient"], ["familiar", "Familiar"], ["attempted", "Attempted"], ["notstarted", "Not started"], ["quiz", "Quiz"], ["test", "Unit test"]];
const MLEGEND = [["mastered", "Reviewed"], ["familiar", "In progress"], ["notstarted", "Not started"], ["sheet", "Study sheet"]];
const legend = (c) => `<div class="legend">${(isMed(c) ? MLEGEND : LEGEND).map(([k, t]) => `<span>${k === "quiz" ? ico("quiz", "lq") : k === "test" ? ico("test", "lt") : k === "sheet" ? ico("sheet", "lt") : `<i class="sq ${k}"></i>`}${t}</span>`).join("")}</div>`;
// One square per skill (a lesson's practice), a lightning bolt where each quiz falls and a star for the unit test
function squares(c, u) {
  if (isMed(c)) {
    // One square per lecture: empty, part-filled once you start ticking its sections, full when all are ticked
    return u.lessons.map((l) => {
      const v = medPct(c.id, l), lv = medLevel(v);
      return `<a class="sq ${lv}" href="${itemHref(c, u, l, 0)}" aria-label="${esc(l.title)}: ${LEVEL[lv].toLowerCase()}" title="${esc(l.title)}${v && v < 100 ? ` (${v}% reviewed)` : ""}"></a>`;
    }).join("") + (u.sheet ? `<a class="mq" href="${unitHref(c, u)}/sheet" aria-label="${esc(unitName(c, u))} study sheet">${ico("sheet")}</a>` : "");
  }
  let h = "";
  u.lessons.forEach((l) => {
    const p = l.items.findIndex((i) => i.kind === "practice");
    if (p >= 0) h += `<a class="sq notstarted" href="${itemHref(c, u, l, p)}" aria-label="${esc(l.items[p].title)}: not started"></a>`;
    u.quizzes.filter((q) => q.after === l.n).forEach((q) => (h += `<a class="mq" href="${unitHref(c, u)}/quiz-${q.n}" aria-label="Quiz ${q.n}">${ico("quiz")}</a>`));
  });
  return h + `<a class="mq" href="${unitHref(c, u)}/test" aria-label="Unit test">${ico("test")}</a>`;
}
const skillsLine = (n, c) => (isMed(c)
  ? `<p class="skillcount">${n} lectures <span class="tipdot" title="Tick each section of a lecture's notes as you review it. Its square fills in once every section is ticked.">${ico("info")}</span></p>`
  : `<p class="skillcount">${n} skills <span class="tipdot" title="Each skill is one practice set. Practise it to raise its mastery level.">${ico("info")}</span></p>`);
const itemList = (c, u, l) => `<ul class="items">${l.items.map((it, k) => `<li><a href="${itemHref(c, u, l, k)}">${ico(it.kind)}<span>${esc(it.title)}</span></a></li>`).join("")}</ul>`;
function courseCard(c) {
  const pc = isMed(c) ? medCoursePct(c) : 0;
  return `<a class="gc course" href="#course/${c.id}">${courseIcon(c)}<b>${esc(c.title)}</b><span>${esc(courseLine(c))}</span><span class="meter wide" aria-label="${pc}% ${isMed(c) ? "reviewed" : "mastered"}"><i style="width:${pc}%"></i></span><em>${pc >= 100 ? "All reviewed" : pc ? "Keep going" : "Start course"}</em></a>`;
}

/* ---------- Home ---------- */
PAGES.home = () => {
  $("#main").innerHTML = `<section class="gmhero" aria-label="Project Gamma">
    <svg class="radar" viewBox="0 0 64 64" aria-hidden="true">${radar()}</svg>
    <div class="herotitle">${LOGO(44)}<h1>Project Gamma</h1><span class="ver">beta</span></div>
    <div class="herohead">
      <div><p class="gmtag">Learn it <span class="shine">once, properly</span></p>
      <p class="lede dark">Foundations of Medicine, block by block. Learn from the notes, lecture by lecture, and tick off each section as you review it. Each week ends with a one-page study sheet, and every block has flowcharts that tie it together.</p></div>
      <div class="heroacts"><a class="btn big" href="#explore">Explore courses</a><a class="nvmore" href="#about">How it works</a></div>
    </div>
  </section>
  <h2 class="sech">Pick up where you left off</h2>
  ${resumeBlock()}
  <h2 class="sech">Subjects</h2>
  <div class="subjtiles">${GM_SUBJECTS.map((x) => `<a class="subjtile${x.courses.length ? "" : " soon"}" href="#subject/${x.id}"><span class="snum">${esc(x.short || "Subject")}</span><b>${esc(x.title)}</b><em>${x.courses.length ? `${x.courses.length} ${x.courses.length === 1 ? "block" : "blocks"} · ${x.courses.reduce((n, c) => n + c.units.length, 0)} weeks · ${x.courses.reduce((n, c) => n + lectureCount(c), 0)} lectures` : "Coming soon"}</em><span class="sclist">${x.courses.slice(0, 4).map((c) => `<span>${esc(c.title)}</span>`).join("")}</span></a>`).join("")}</div>`;
};
function resumeBlock() {
  const p = lastPlace();
  if (!p) return `<div class="empty"><b>You haven’t started a course yet.</b><span>Pick a subject below, or open Explore at the top. The last lesson you open waits here, and behind Resume in the top bar.</span></div>`;
  return `<div class="resumecard">${ico("notes")}<div><b>${esc(p.t)}</b><span>Your last lesson</span></div><a class="btn" href="${esc(p.h)}">Resume</a></div>`;
}

/* ---------- Subject: a dark band, then every course with its units in columns (Khan's subject page) ---------- */
PAGES.subject = (sid) => {
  const s = subjectById(sid);
  if (!s) return PAGES.missing();
  const nl = s.courses.reduce((n, c) => n + lectureCount(c), 0);
  $("#main").innerHTML = `<section class="subjband">${crumbs([["#subject/" + s.id, s.title]])}<h1>${esc(s.title)}</h1><p>${s.courses.length ? `${s.courses.length} ${s.courses.length === 1 ? "block" : "blocks"} · ${s.courses.reduce((n, c) => n + c.units.length, 0)} weeks · ${nl} lectures` : "Coming soon"}</p>${s.blurb ? `<p>${esc(s.blurb)}</p>` : ""}</section>
  ${s.courses.length ? "" : `<div class="empty" style="margin-top:24px"><b>Nothing here yet.</b><span>Blocks show up here as they’re written.</span></div>`}
  ${s.courses.map((c) => `<section class="subjcourse"><h2>${courseIcon(c)}<a href="#course/${c.id}">${esc(c.title)}${c.sub ? `: ${esc(c.sub)}` : ""}</a><small>${esc(isMed(c) ? `${c.weeks} · ${lectureCount(c)} lectures` : courseLine(c))}</small></h2>
    <ul class="ucols">${c.units.map((u) => `<li><a href="${unitHref(c, u)}"><b>${esc(unitName(c, u))}</b>${esc(u.title)}</a></li>`).join("")}${isMed(c)
      ? `<li><a href="#course/${c.id}/flowcharts"><b>${ico("flow")}</b>Flowcharts</a></li><li><a href="#course/${c.id}/glossary"><b>${ico("gloss")}</b>Glossary</a></li>`
      : `<li><a href="#course/${c.id}/challenge"><b>${ico("challenge")}</b>Course challenge</a></li>`}</ul></section>`).join("")}`;
};
// The faint radar rings behind the home hero, the same instrument look as Project Infrared's neon logo
function radar() {
  let g = "";
  const c = "var(--gm-line)";
  g += `<circle cx="32" cy="32" r="29.5" fill="none" stroke="${c}" stroke-width=".35"/>`;
  [8, 15.5, 22.5].forEach((r) => (g += `<circle cx="32" cy="32" r="${r}" fill="none" stroke="${c}" stroke-width=".2" opacity=".6"/>`));
  g += `<line x1="32" y1="2.5" x2="32" y2="61.5" stroke="${c}" stroke-width=".18" opacity=".6"/><line x1="2.5" y1="32" x2="61.5" y2="32" stroke="${c}" stroke-width=".18" opacity=".6"/>`;
  for (let a = 0; a < 360; a += 5) {
    const R = 29.5, L = a % 30 ? 0.9 : 2, t = (a * Math.PI) / 180;
    g += `<line x1="${(32 + R * Math.sin(t)).toFixed(2)}" y1="${(32 - R * Math.cos(t)).toFixed(2)}" x2="${(32 + (R - L) * Math.sin(t)).toFixed(2)}" y2="${(32 - (R - L) * Math.cos(t)).toFixed(2)}" stroke="${c}" stroke-width="${a % 30 ? 0.18 : 0.3}"/>`;
  }
  [[44, 16, 0.9], [18, 46, 0.6], [50, 41, 0.5]].forEach(([x, y, o]) => (g += `<circle class="blip" cx="${x}" cy="${y}" r=".55" fill="var(--gm-green)" opacity="${o}"/>`));
  return g;
}

/* ---------- Explore: one tab per subject ---------- */
PAGES.explore = (sid) => {
  const tabs = [["", "All subjects"], ...GM_SUBJECTS.map((s) => [s.id, s.title])];
  let cur = Math.max(0, tabs.findIndex(([id]) => id === (sid || "")));
  const panel = (k) => {
    const list = k ? [GM_SUBJECTS[k - 1]] : GM_SUBJECTS;
    return list.map((s) => `<h2 class="sech">${esc(s.title)}</h2><div class="explist">${s.courses.map((c) => `<section class="expcourse"><a class="exphead" href="#course/${c.id}">${courseIcon(c)}<b>${esc(c.title)}${c.sub ? `: ${esc(c.sub)}` : ""}</b><span>${esc(isMed(c) ? c.weeks : c.units.length + " units")}</span></a><ul>${c.units.slice(0, 4).map((u) => `<li><a href="${unitHref(c, u)}">${esc(unitName(c, u))}: ${esc(u.title)}</a></li>`).join("")}${c.units.length > 4 ? `<li><a class="more" href="#course/${c.id}">See all ${c.units.length} units</a></li>` : ""}</ul></section>`).join("") || `<div class="empty"><b>Coming soon.</b></div>`}</div>`).join("");
  };
  TABPEEK = (k) => panel(k);
  $("#main").innerHTML = `${crumbs([["#explore", "Explore"]])}<h1>Explore</h1><p class="lede">Every subject and the blocks in it.</p>
    <div class="pathanchor"></div><div class="pathwrap"><div class="path" role="tablist">${tabs.map(([id, t], i) => `<button role="tab" aria-selected="${i === cur}" data-sid="${id}">${esc(t)}</button>`).join("")}</div></div>
    <div class="panel" role="tabpanel">${panel(cur)}</div>`;
  document.querySelectorAll("#main .path button").forEach((b) => (b.onclick = () => go("explore" + (b.dataset.sid ? "/" + b.dataset.sid : ""))));
};

/* ---------- Course ---------- */
PAGES.course = (cid, part, sub, item) => {
  const c = courseById(cid);
  if (!c) return PAGES.missing();
  if (!part) return coursePage(c);
  if (isMed(c) && part === "flowcharts") return chartsPage(c, sub);
  if (isMed(c) && part === "glossary") return glossPage(c);
  if (part === "challenge" && !isMed(c)) return testPage(c, null, "challenge");
  const u = c.units[+String(part).replace("unit-", "") - 1];
  if (!u) return PAGES.missing();
  if (!sub) return unitPage(c, u);
  if (isMed(c)) { if (sub === "sheet" && u.sheet) return sheetPage(c, u); }
  else if (sub === "test") return testPage(c, u, "test");
  if (!isMed(c) && /^quiz-\d+$/.test(sub)) return testPage(c, u, "quiz", +sub.slice(5));
  const l = /^lesson-\d+$/.test(sub) && u.lessons[+sub.slice(7) - 1];
  if (!l) return PAGES.missing();
  return itemPage(c, u, l, Math.min(l.items.length, Math.max(1, +item || 1)) - 1);
};
function coursePage(c) {
  if (isMed(c)) return medCoursePage(c);
  const s = subjectById(c.subject);
  $("#main").innerHTML = `${crumbs([["#subject/" + s.id, s.title]])}
    <h1>${esc(c.title)}</h1>${skillsLine(courseSkills(c), c)}
    <section class="mastery">${legend(c)}
      <div class="mgrid">${c.units.map((u, i) => `<div class="mrow${i ? "" : " next"}">${i ? "" : '<span class="nexttag">Up next for you</span>'}<a class="mlabel" href="${unitHref(c, u)}">Unit ${u.n}</a><span class="sqs">${squares(c, u)}</span></div>`).join("")}</div>
    </section>
    <section class="chalband">${ico("challenge", "chalico")}<div><b>Course challenge</b><span>Test your knowledge of the skills in this course.</span></div><a class="btn" href="#course/${c.id}/challenge">Start course challenge</a></section>
    <section class="welcome"><h2>Welcome to ${esc(c.title)}!</h2>${skp(96, 88, 60)}</section>
    ${c.units.map((u, i) => `<section class="unitcard">
      ${i ? "" : '<p class="upnext">Up next for you:</p>'}
      <h2><a href="${unitHref(c, u)}">Unit ${u.n}: ${esc(u.title)}</a></h2>
      <p class="umast">Unit mastery: 0%</p>
      <div class="lgroups">${u.lessons.map((l) => `<div><h3><a href="${itemHref(c, u, l, 0)}">${esc(l.title)}</a></h3>${itemList(c, u, l)}</div>`).join("")}</div>
    </section>`).join("")}`;
}
function unitPage(c, u) {
  if (isMed(c)) return medUnitPage(c, u);
  const s = subjectById(c.subject);
  let body = "";
  u.lessons.forEach((l, i) => {
    const p = l.items.findIndex((x) => x.kind === "practice");
    body += `<section class="lesson">
      <h2><a href="${itemHref(c, u, l, 0)}">${esc(l.title)}</a></h2>${skp(94, 62)}
      <div class="lcols">
        <div><h3>Learn</h3><ul class="items">${l.items.map((it, k) => (it.kind === "practice" ? "" : `<li><a href="${itemHref(c, u, l, k)}">${ico(it.kind)}<span>${esc(it.title)}</span></a></li>`)).join("")}</ul></div>
        ${p < 0 ? "" : `<div><h3>Practice</h3><div class="pcard">${i ? "" : '<span class="upnext">Up next for you:</span>'}<a class="ptitle" href="${itemHref(c, u, l, p)}">${esc(l.items[p].title)}</a><span class="pnote">Get 3 of 4 questions to level up!</span><span class="pfoot"><span class="pstat"><i class="sq notstarted"></i>Not started</span><a class="btn sm" href="${itemHref(c, u, l, p)}">${i ? "Practice" : "Start"}</a></span></div></div>`}
      </div></section>`;
    u.quizzes.filter((q) => q.after === l.n).forEach((q) => (body += testCard(c, u, "quiz", q.n)));
  });
  body += testCard(c, u, "test");
  $("#main").innerHTML = `${crumbs([["#subject/" + s.id, s.title], ["#course/" + c.id, c.title]])}
    <h1>Unit ${u.n}: ${esc(u.title)}</h1>${skillsLine(skillsIn(u), c)}
    <section class="mastery">${legend(c)}<div class="mgrid"><div class="mrow solo"><span class="sqs">${squares(c, u)}</span></div></div></section>
    <section class="about"><h2>About this unit</h2>${skp(98, 95, 70)}</section>${body}`;
}
function testCard(c, u, kind, n) {
  const href = kind === "quiz" ? `${unitHref(c, u)}/quiz-${n}` : `${unitHref(c, u)}/test`;
  const name = kind === "quiz" ? `Quiz ${n}` : "Unit test";
  return `<section class="testcard ${kind}">${ico(kind, "tico")}<div><h4><a href="${href}">${name}</a></h4><span>${kind === "quiz" ? "Level up on the above skills and collect mastery points." : "Level up on all the skills in this unit and collect mastery points."}</span></div><a class="btn" href="${href}">Start ${kind === "quiz" ? "quiz" : "unit test"}</a></section>`;
}

/* ---------- Lesson player: one item at a time, with Up next at the bottom ---------- */
let ITEM_TAB = 0;
function itemPage(c, u, l, k) {
  document.body.dataset.page = "item";
  const it = l.items[k];
  const flat = [];
  c.units.forEach((uu) => uu.lessons.forEach((ll) => ll.items.forEach((_, kk) => flat.push([uu, ll, kk]))));
  const at = flat.findIndex(([uu, ll, kk]) => uu === u && ll === l && kk === k);
  const prev = flat[at - 1], next = flat[at + 1];
  const nextKind = next && next[1].items[next[2]].kind;
  let body = "";
  if (isMed(c)) return medItemPage(c, u, l, k, prev, next);
  if (it.kind === "video") {
    const tabs = ["About", "Transcript", "Questions"];
    const panel = (t) => (t === 1 ? `<div class="skp tight">${[90, 96, 84, 92, 70].map((w) => sk(w)).join("")}</div>` : t === 2 ? `<div class="empty small"><b>No questions yet.</b><span>Questions about this video will show up here.</span></div>` : skp(94, 80));
    TABPEEK = (t) => panel(t);
    body = `<div class="vframe" role="img" aria-label="Video goes here"><span class="vplay">${ico("play")}</span><span class="vbar"><i></i></span></div>
      <div class="pathanchor"></div><div class="pathwrap"><div class="path" role="tablist">${tabs.map((t, i) => `<button role="tab" aria-selected="${i === ITEM_TAB}" data-t="${i}">${t}</button>`).join("")}</div></div>
      <div class="panel" role="tabpanel">${panel(ITEM_TAB)}</div>`;
  } else if (it.kind === "article") {
    body = `<article class="artbody">${sk(46, "h")}${skp(98, 96, 92, 40)}${sk(36, "h")}${skp(97, 93, 88, 95, 60)}<div class="figph">Figure</div>${skp(96, 90, 72)}</article>`;
  } else {
    body = `<div class="qcard"><div class="qtop"><span>Question 1 of 4</span><span class="qdots">${[0, 1, 2, 3].map((i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</span></div>
      ${skp(92, 70)}<div class="choices">${["A", "B", "C", "D"].map((x) => `<label class="choice"><input type="radio" name="q1"><b>${x}</b>${sk(60 + ((x.charCodeAt(0) * 7) % 30))}</label>`).join("")}</div>
      <div class="qacts"><button type="button" class="btn ghost">Get help</button><button type="button" class="btn">Check</button></div></div>`;
  }
  $("#main").innerHTML = `<div class="player">
    <header class="phead"><h1>${esc(it.title)}</h1>
      <div class="pmeta"><span>${KIND[it.kind]} · Unit ${u.n} · Lesson ${l.n}</span><button type="button" class="ptool" id="sharebtn">${ico("link")}Share link</button></div></header>
    <p class="psum">${skp(70, 52)}</p>
    ${body}
    <div class="nextbar">${prev ? `<a class="btn ghost" href="${itemHref(c, prev[0], prev[1], prev[2])}">${ico("back")}Previous</a>` : "<span></span>"}${next ? `<a class="btn" href="${itemHref(c, next[0], next[1], next[2])}">Up next: ${KIND[nextKind].toLowerCase()}${ico("chev")}</a>` : `<a class="btn" href="#course/${c.id}">Back to the course</a>`}</div>
  </div>`;
  document.querySelectorAll("#main .path button").forEach((b) => (b.onclick = () => { ITEM_TAB = +b.dataset.t; render(); }));
  $("#sharebtn").onclick = (e) => {
    const b = e.currentTarget;
    (navigator.clipboard ? navigator.clipboard.writeText(location.href) : Promise.reject()).then(() => (b.lastChild.textContent = "Link copied"), () => (b.lastChild.textContent = "Copy the address bar"));
  };
}
window.addEventListener("hashchange", () => (ITEM_TAB = 0));

/* ---------- Quiz, unit test and course challenge ---------- */
function testPage(c, u, kind, n) {
  const s = subjectById(c.subject);
  const name = kind === "quiz" ? `Quiz ${n}` : kind === "test" ? "Unit test" : "Course challenge";
  const where = kind === "challenge" ? c.title : `Unit ${u.n}: ${u.title}`;
  const trail = [["#subject/" + s.id, s.title], ["#course/" + c.id, c.title]];
  if (u) trail.push([unitHref(c, u), `Unit ${u.n}`]);
  $("#main").innerHTML = `${crumbs(trail)}
    <section class="testhero ${kind}">${ico(kind === "challenge" ? "challenge" : kind, "tico big")}
      <p class="kicker">${esc(where)}</p><h1>${name}</h1>
      <div class="statrow"><div class="stat"><b>—</b><span>Questions</span></div><div class="stat"><b>—</b><span>Minutes</span></div><div class="stat"><b>—</b><span>Mastery points</span></div></div>
      <p class="note">${kind === "challenge" ? "Questions from every unit in this course." : kind === "test" ? "Questions from every lesson in this unit." : "Questions from the lessons just before this quiz."} They’ll appear here once the ${kind === "challenge" ? "course" : "unit"} has content.</p>
      <button type="button" class="btn big" disabled>Let’s go</button>
    </section>`;
}

/* ---------- Small pages ---------- */
PAGES.about = () => {
  $("#main").innerHTML = `${crumbs([["#about", "About"]])}<h1>About Project Gamma</h1><div class="lede">${skp(90, 76)}</div>
    <h2 class="sech">How it works</h2>
    <div class="grid three">${[["Blocks", "Each subject is split into blocks, and each block into weeks."], ["Lectures", "Each week is a run of lectures, and each lecture is its notes."], ["Progress", "Tick each section of the notes as you review it. Everything ticked is 100%."]].map(([t, d]) => `<div class="gc static"><b>${t}</b><span>${d}</span></div>`).join("")}</div>`;
};
PAGES.login = () => {
  $("#main").innerHTML = `<section class="logincard">${LOGO(52)}<h1>Log in</h1><p class="note">Accounts aren’t set up on Project Gamma yet. Once they are, you’ll sign in here to save your progress.</p><button type="button" class="btn big" disabled>Log in</button></section>`;
};
PAGES.missing = () => {
  $("#main").innerHTML = `<h1>That page isn’t here</h1><p class="lede">The link may be from an older version of the site.</p><a class="btn" href="#home">Go home</a>`;
};

/* ============================================================
   The notes (MedNotes blocks). Same page shapes as above, filled from the catalogue;
   the heavy parts load from the block's bundle (see med.js).
   ============================================================ */
const wi = (u) => ((u.n - 1) % 4) + 1; // each week takes the next colour along the logo's gradient
const groupName = (g) => String(g || "").replace(/^\d+\s*·\s*/, "");
function medCoursePage(c) {
  const s = subjectById(c.subject), up = c.units.find((u) => medUnitPct(c, u) < 100) || c.units[0];
  $("#main").innerHTML = `${crumbs([["#subject/" + s.id, s.title]])}
    <p class="kicker">${esc(c.weeks)}</p><h1>${esc(c.title)}: ${esc(c.sub)}</h1>${skillsLine(lectureCount(c), c)}
    <section class="mastery">${legend(c)}
      <div class="mgrid">${c.units.map((u) => `<div class="mrow${u === up ? " next" : ""}">${u === up ? '<span class="nexttag">Up next for you</span>' : ""}<a class="mlabel" href="${unitHref(c, u)}">${esc(unitName(c, u))}</a><span class="sqs">${squares(c, u)}</span></div>`).join("")}</div>
    </section>
    <section class="chalband">${ico("flow", "chalico")}<div><b>Flowcharts</b><span>${c.charts.length} charts that tie the whole block together, organised by the question you’d ask about a patient.</span></div><a class="btn" href="#course/${c.id}/flowcharts">Open the flowcharts</a></section>
    <section class="welcome"><h2>Welcome to ${esc(c.title)}!</h2><p>Each week is a unit, and each lecture is its notes. Tick each section as you review it: a lecture's square above fills in once every section is ticked, and the week and the block reach 100% once everything is. Start a week with its study sheet for the big picture. Dotted words open a plain-English definition, and the <a href="#course/${c.id}/glossary">glossary</a> has all ${c.gloss} of them.</p></section>
    ${c.units.map((u) => `<section class="unitcard">
      ${u === up ? '<p class="upnext">Up next for you:</p>' : ""}
      <h2><a href="${unitHref(c, u)}">${esc(unitName(c, u))}: ${esc(u.title)}</a></h2>
      <p class="umast">Week reviewed: ${medUnitPct(c, u)}%</p>
      <div class="lgroups">${u.groups.map((g) => `<div><h3>${esc(groupName(g))}</h3><ul class="items">${u.lessons.filter((l) => l.group === g).map((l) => `<li><a href="${itemHref(c, u, l, 0)}">${ico("notes")}<span>${esc(l.title)}</span></a></li>`).join("")}</ul></div>`).join("")}
      ${u.sheet ? `<div><h3>The whole week</h3><ul class="items"><li><a href="${unitHref(c, u)}/sheet">${ico("sheet")}<span>Study sheet</span></a></li></ul></div>` : ""}</div>
    </section>`).join("")}`;
}
function medUnitPage(c, u) {
  const s = subjectById(c.subject);
  let body = "";
  u.groups.forEach((g) => {
    body += `<h2 class="sech grouph">${esc(groupName(g))}</h2>`;
    u.lessons.filter((l) => l.group === g).forEach((l) => {
      const d = medDone(c.id, l), v = medPct(c.id, l), lv = medLevel(v);
      body += `<section class="lesson">
      <h2><a href="${itemHref(c, u, l, 0)}">${esc(l.title)}</a></h2><p class="lmeta">${esc(l.who)} · about ${l.mins} min · exam priority ${["", "low", "medium", "high"][l.y] || "medium"}</p><p class="lbig">${esc(l.big)}</p>
      <div class="lcols">
        <div><h3>Learn</h3><ul class="items"><li><a href="${itemHref(c, u, l, 0)}">${ico("notes")}<span>Notes · ${l.nsecs} sections</span></a></li></ul></div>
        <div><h3>Your progress</h3><div class="pcard"><a class="ptitle" href="${itemHref(c, u, l, 0)}">${d} of ${l.nsecs} sections reviewed</a><span class="meter wide" aria-hidden="true"><i style="width:${v}%"></i></span><span class="pfoot"><span class="pstat"><i class="sq ${lv}"></i>${LEVEL[lv]}</span><a class="btn sm" href="${itemHref(c, u, l, 0)}">${!d ? "Start" : v < 100 ? "Continue" : "Read again"}</a></span></div></div>
      </div></section>`;
    });
  });
  if (u.sheet) body += `<section class="testcard test">${ico("sheet", "tico")}<div><h4><a href="${unitHref(c, u)}/sheet">${esc(unitName(c, u))} study sheet</a></h4><span>The whole week on one page, organised by idea.</span></div><a class="btn" href="${unitHref(c, u)}/sheet">Open the sheet</a></section>`;
  $("#main").innerHTML = `${crumbs([["#subject/" + s.id, s.title], ["#course/" + c.id, c.title]])}
    <h1>${esc(unitName(c, u))}: ${esc(u.title)}</h1>${skillsLine(u.lessons.length, c)}
    <section class="mastery">${legend(c)}<div class="mgrid"><div class="mrow solo"><span class="sqs">${squares(c, u)}</span></div></div></section>
    <section class="about"><h2>About this week</h2><p>${esc(u.blurb)}</p></section>${body}`;
}
function medItemPage(c, u, l, k, prev, next) {
  const it = l.items[k], nextIt = next && next[1].items[next[2]];
  $("#main").innerHTML = `<div class="player">
    <header class="phead"><h1>${esc(l.title)}</h1>
      <div class="pmeta"><span>${KIND[it.kind]} · ${esc(unitName(c, u))} · ${esc(l.who)}</span><button type="button" class="ptool" id="sharebtn">${ico("link")}Share link</button></div></header>
    ${l.items.length < 2 ? "" : `<nav class="steptabs" aria-label="Steps">${l.items.map((x, j) => `<a href="${itemHref(c, u, l, j)}"${j === k ? ' aria-current="true"' : ""}>${ico(x.kind)}${esc(x.title)}</a>`).join("")}</nav>`}
    <div class="med" data-cid="${c.id}" data-wi="${wi(u)}" id="medbody"></div>
    <div class="nextbar">${prev ? `<a class="btn ghost" href="${itemHref(c, prev[0], prev[1], prev[2])}">${ico("back")}Previous</a>` : "<span></span>"}${next ? `<a class="btn" href="${itemHref(c, next[0], next[1], next[2])}">Up next: ${next[1] === l ? KIND[nextIt.kind].toLowerCase() : "next lecture"}${ico("chev")}</a>` : `<a class="btn" href="#course/${c.id}">Back to the block</a>`}</div>
  </div>`;
  medStep(c, u, l, it.kind, $("#medbody"));
  $("#sharebtn").onclick = (e) => {
    const b = e.currentTarget;
    (navigator.clipboard ? navigator.clipboard.writeText(location.href) : Promise.reject()).then(() => (b.lastChild.textContent = "Link copied"), () => (b.lastChild.textContent = "Copy the address bar"));
  };
}
function sheetPage(c, u) {
  const s = subjectById(c.subject), i = c.units.indexOf(u), pu = c.units[i - 1], nu = c.units[i + 1];
  $("#main").innerHTML = `${crumbs([["#subject/" + s.id, s.title], ["#course/" + c.id, c.title], [unitHref(c, u), unitName(c, u)]])}
    <h1>${esc(unitName(c, u))} study sheet</h1><p class="lede">The week on one page, organised by idea. Highlighted text is what the objectives and summary slides call key.</p>
    <div class="med" data-cid="${c.id}" data-wi="${wi(u)}" id="medbody"></div>
    <div class="nextbar">${pu && pu.sheet ? `<a class="btn ghost" href="${unitHref(c, pu)}/sheet">${ico("back")}${esc(unitName(c, pu))} sheet</a>` : "<span></span>"}${nu && nu.sheet ? `<a class="btn" href="${unitHref(c, nu)}/sheet">${esc(unitName(c, nu))} sheet${ico("chev")}</a>` : `<a class="btn" href="#course/${c.id}/flowcharts">The block’s flowcharts${ico("chev")}</a>`}</div>`;
  document.body.dataset.page = "wide";
  medInto($("#medbody"), c.id, (M) => medSheet(M, u, $("#medbody")));
}
function chartsPage(c, chartId) {
  const s = subjectById(c.subject), trail = [["#subject/" + s.id, s.title], ["#course/" + c.id, c.title]];
  if (!chartId) {
    $("#main").innerHTML = `${crumbs(trail)}<h1>Flowcharts</h1><p class="lede">${c.charts.length} charts that organise ${esc(c.title)} by how you’d think about a patient. Each branch links back to the lectures it uses.</p>
      <div class="med" data-cid="${c.id}"><div class="medin"><div class="chgrid">${c.charts.map((x, i) => `<a class="card chc" href="#course/${c.id}/flowcharts/${esc(x.id)}"><span class="kick">${i + 1} · ${x.n} branches</span><h3>${esc(x.title)}</h3><p>${esc(x.q)}</p></a>`).join("")}</div>
      <p class="small">How to read them: the dark box is the question and the rules for every branch. Each branch is one answer to it, with <span class="rkd tell">clues</span>, <span class="rkd bug">bugs</span>, <span class="rkd test">tests</span>, <span class="rkd do">what to do</span>, <span class="rkd watch">red flags</span> and <span class="rkd trap">traps</span>.</p></div></div>`;
    return;
  }
  const i = c.charts.findIndex((x) => x.id === chartId), ch = c.charts[i];
  if (!ch) return PAGES.missing();
  const prev = c.charts[i - 1], next = c.charts[i + 1];
  $("#main").innerHTML = `${crumbs([...trail, ["#course/" + c.id + "/flowcharts", "Flowcharts"]])}<h1>${esc(ch.title)}</h1>
    <div class="med" data-cid="${c.id}" id="medbody"></div>
    <div class="nextbar">${prev ? `<a class="btn ghost" href="#course/${c.id}/flowcharts/${esc(prev.id)}">${ico("back")}${esc(prev.title)}</a>` : "<span></span>"}${next ? `<a class="btn" href="#course/${c.id}/flowcharts/${esc(next.id)}">${esc(next.title)}${ico("chev")}</a>` : `<a class="btn" href="#course/${c.id}/flowcharts">All flowcharts</a>`}</div>`;
  document.body.dataset.page = "wide";
  medInto($("#medbody"), c.id, (M) => {
    const x = M.CH.find((y) => y.id === chartId);
    if (!x) return;
    $("#medbody").innerHTML = `<div class="medin">${chartHTML(M, x, null)}</div>`;
    wireCharts(M, $("#medbody"));
  });
}
function glossPage(c) {
  const s = subjectById(c.subject);
  $("#main").innerHTML = `${crumbs([["#subject/" + s.id, s.title], ["#course/" + c.id, c.title]])}<h1>Glossary</h1><p class="lede">${c.gloss} terms from ${esc(c.title)}, in plain English.</p><div class="med" data-cid="${c.id}" id="medbody"></div>`;
  medInto($("#medbody"), c.id, (M) => medGlossary(M, $("#medbody")));
}
