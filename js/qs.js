/* ============================================================
   QUESTION SUITE: practice questions, behind the Gamma login.
   The questions come from classmates' question banks, so they never ship with the site: they load from
   gamma.questions (readable only by signed-in accounts that joined Gamma), and answers, saved sets and flags
   go to gamma.attempts, gamma.qsets and gamma.qmarks (each person's own rows). See supabase/question_suite.sql.
   A preview build can embed a small sample (GM_QS_DEMO) and keep answers in this browser instead.

   Pages (#qs/...): home, build, exams, library, stats, run/<id> (answering), result/<id> (review).
   Every question links to its notes section (lec + secI); each notes section with questions gets a Quiz me button.
   ============================================================ */
const QS_DEMO = typeof GM_QS_DEMO !== "undefined" ? GM_QS_DEMO : null;
const QS = { state: "idle", bank: [], byId: {}, att: [], sets: [], marks: {}, err: "", uid: null, tab: "home" };
const QS_SKILL = { recall: "Recall", mech: "Mechanism", dx: "Clinical case", next: "Next best step", data: "Data or image", pharm: "Pharmacology", ethics: "Ethics and communication" };
// Where a question came from, grouped the way you'd pick them
const QS_SRC = [
  ["module", "Module questions", (q) => q.sec === "module"],
  ["assess", "Readiness and self-assessment", (q) => q.sec === "readiness" || q.sec === "self"],
  ["quiz", "Weekly quizzes", (q) => q.sec === "quiz"],
  ["new", "New questions", (q) => q.sec === "new"],
  ["c24", "Class of 2024, instructor-reviewed", (q) => q.sec === "practice" || q.sec === "meds2024"],
  ["c24u", "Class of 2024, not reviewed", (q) => q.sec === "practice-unrev"],
];
const QS_BANKNAME = { fom1: "FoM QBank", fom2: "FoM QBank", fom3: "FoM QBank", fom4: "FoM QBank", cardio: "Cardiology QBank", resp: "Respiratory QBank", gi: "GI QBank", gu: "GU QBank", fom2024: "Class of 2024 practice questions", pom2024: "Class of 2024 PoM practice questions" };
const QS_SECNAME = { module: "module questions", readiness: "readiness assessment", self: "self-assessment", quiz: "weekly quiz", meds2024: "Meds2024 bank", new: "new questions", practice: "instructor-reviewed", "practice-unrev": "not reviewed by instructors" };
const QS_STEPS = [1, 3, 7, 16, 35]; // days until a question comes back for review, by how many times in a row you've got it right
const DAY = 86400000;

/* ---------- courses and blocks: Gamma's notes, plus blocks that have questions but no notes yet ---------- */
// Blocks with questions but (maybe) no notes in Gamma yet. When a block's notes go live under the same id, its real entry is used instead.
const QS_EXTRA = [
  { course: "principles-of-medicine-1", ctitle: "Principles of Medicine 1", id: "pom-cardiology", title: "Cardiology", sub: "Principles of Medicine 1", weeks: [1, 2, 3, 4, 5] },
  { course: "principles-of-medicine-1", ctitle: "Principles of Medicine 1", id: "pom-respiratory", title: "Respiratory", sub: "Including head and neck", weeks: [6, 7, 8, 9] },
  { course: "principles-of-medicine-1", ctitle: "Principles of Medicine 1", id: "pom-gi", title: "Gastrointestinal", sub: "GI and liver", weeks: [10, 11, 12, 13] },
  { course: "principles-of-medicine-1", ctitle: "Principles of Medicine 1", id: "pom-gu", title: "Genitourinary", sub: "Kidney and urology", weeks: [14, 15, 16, 17] },
];
function qsCourses() {
  const out = [];
  for (const s of GM_SUBJECTS) {
    if (!s.courses.length) continue;
    out.push({ id: s.id, title: s.title, blocks: s.courses.map((c) => ({ id: c.id, title: c.title, sub: c.sub || "", c, weeks: c.units.map((u) => u.wk || u.n) })) });
  }
  for (const x of QS_EXTRA) {
    let co = out.find((c) => c.id === x.course);
    if (!co) out.push((co = { id: x.course, title: x.ctitle, blocks: [] }));
    if (!co.blocks.some((b) => b.id === x.id)) co.blocks.push({ id: x.id, title: x.title, sub: x.sub, c: courseById(x.id) || null, weeks: x.weeks });
  }
  return out;
}
const qsBlock = (id) => qsCourses().flatMap((c) => c.blocks).find((b) => b.id === id);
const qsBlockName = (id) => { const b = qsBlock(id); return b ? (b.c ? b.title : b.title) : id; };
// lecture id -> {c, u, l}
let QS_LEC = null;
function qsLec(id) {
  if (!QS_LEC) {
    QS_LEC = {};
    for (const c of ALL_COURSES()) for (const u of c.units) for (const l of u.lessons) QS_LEC[l.id] = { c, u, l };
  }
  return QS_LEC[id] || null;
}
const qsWeek = (q) => q.wk || 0;
/* One course at a time: every page of the suite works inside the course picked at the top, so a set never mixes
   Foundations of Medicine with Principles of Medicine. The pick is remembered in this browser. */
function qsCo() {
  const have = qsCourses().filter((c) => QS.bank.some((q) => q.course === c.id)).map((c) => c.id);
  if (!QS.course) { try { QS.course = localStorage.getItem("gm-qs-course"); } catch (e) {} }
  if (!have.includes(QS.course)) QS.course = have[0] || null;
  return QS.course;
}
function qsSetCo(id) {
  QS.course = id;
  try { localStorage.setItem("gm-qs-course", id); } catch (e) {}
  QS_F = null;
  QS.statB = null;
}
let QS_CB = null;
/* ---------- hidden weeks: left out of every set, exam, review, count and chart in that course (kept on this device) ---------- */
let QS_HIDMEM = {};
const qsHidKey = (q) => q.block + ":" + qsWeek(q);
function qsHidden(co = qsCo()) {
  try { const all = JSON.parse(localStorage.getItem("gm-qs-hide") || "null"); if (all) return all[co] || []; } catch (e) {}
  return QS_HIDMEM[co] || [];
}
function qsSetHidden(list, co = qsCo()) {
  QS_HIDMEM[co] = list;
  try { const all = JSON.parse(localStorage.getItem("gm-qs-hide") || "{}"); all[co] = list; localStorage.setItem("gm-qs-hide", JSON.stringify(all)); } catch (e) {}
  QS_CB = null;
}
const qsCB = () => {
  const co = qsCo(), hid = qsHidden(co), h = hid.join("|");
  if (QS_CB && QS_CB.c === co && QS_CB.n === QS.bank.length && QS_CB.h === h) return QS_CB.list;
  const hs = new Set(hid);
  return (QS_CB = { c: co, n: QS.bank.length, h, list: QS.bank.filter((q) => q.course === co && !hs.has(qsHidKey(q))) }).list;
};
const qsCourseOf = (ids) => { for (const id of ids || []) if (QS.byId[id]) return QS.byId[id].course; return null; };

/* ---------- loading ---------- */
// A question's course is the Gamma course its block sits in (so the suite and the notes agree)
const qsSubjOf = (block) => { const s = GM_SUBJECTS.find((x) => x.courses.some((c) => c.id === block)); if (s) return s.id; const x = QS_EXTRA.find((e) => e.id === block); return x ? x.course : null; };
function qsNorm(r) {
  const b = r.body || r;
  return { id: r.id, course: qsSubjOf(r.block) || r.course, block: r.block, wk: b.lwk || r.wk || b.wk || 0, lec: r.lec || null,
    secI: r.sec_i != null ? r.sec_i : r.secI != null ? r.secI : null, src: r.src, skill: r.skill, kind: r.kind,
    secT: b.secT || "", lead: b.lead || "", stem: b.stem || "", opts: b.opts || [], ans: b.ans || [], key: b.key || "", exp: b.exp || "", sec: b.sec || "", n: b.n, also: b.also || [] };
}
const qsSignedIn = () => !!(typeof Acct !== "undefined" && Acct.user && !Acct.guest);
let qsLoading = null;
function qsEnsure() {
  if (QS.state === "ready" || QS.state === "loading") return qsLoading;
  if (QS_DEMO) {
    QS.bank = QS_DEMO.filter((q) => !q.hide).map(qsNorm);
    QS.byId = Object.fromEntries(QS.bank.map((q) => [q.id, q]));
    const d = qsDemoStore();
    QS.att = d.att; QS.sets = d.sets; QS.marks = d.marks;
    QS.state = "ready";
    return (qsLoading = Promise.resolve());
  }
  if (!qsSignedIn()) { QS.state = Acct && Acct.known === false ? "idle" : "locked"; return Promise.resolve(); }
  if (!Acct.ready) { QS.state = "idle"; return Promise.resolve(); }
  QS.state = "loading";
  QS.uid = Acct.user.id;
  qsLoading = (async () => {
    try {
      const g = Acct.sb.schema("gamma"), rows = [];
      for (let i = 0; ; i += 1000) {
        const { data, error } = await g.from("questions").select("id,course,block,wk,lec,sec_i,src,skill,kind,body").order("id").range(i, i + 999);
        if (error) throw error;
        rows.push(...data);
        if (data.length < 1000) break;
      }
      const att = [];
      for (let i = 0; ; i += 1000) {
        const { data, error } = await g.from("attempts").select("qid,picked,correct,ms,mode,set_id,at").order("at").range(i, i + 999);
        if (error) throw error;
        att.push(...data);
        if (data.length < 1000) break;
      }
      const [sets, marks] = await Promise.all([g.from("qsets").select("*").order("updated_at", { ascending: false }).limit(300), g.from("qmarks").select("qid,flag,note")]);
      if (sets.error) throw sets.error;
      if (marks.error) throw marks.error;
      if (!Acct.user || Acct.user.id !== QS.uid) return;
      QS.bank = rows.map(qsNorm);
      QS.byId = Object.fromEntries(QS.bank.map((q) => [q.id, q]));
      QS.att = att.map((a) => ({ qid: a.qid, picked: a.picked, correct: a.correct, ms: a.ms, mode: a.mode, set: a.set_id, at: +new Date(a.at) }));
      QS.sets = sets.data.map(qsSetIn);
      QS.marks = Object.fromEntries(marks.data.map((m) => [m.qid, { flag: m.flag, note: m.note || "" }]));
      QS.state = "ready";
      qsFlush();
    } catch (e) {
      QS.state = "error";
      QS.err = (e && e.message) || String(e);
    }
    qsRefresh();
  })();
  return qsLoading;
}
// Signed in, out, or switched account (acct.js calls this)
function qsOnAcct() {
  if (QS_DEMO) return;
  if (!qsSignedIn() || (QS.uid && Acct.user.id !== QS.uid)) {
    Object.assign(QS, { state: "idle", bank: [], byId: {}, att: [], sets: [], marks: {}, uid: null });
    QS_COUNTS = null;
  }
  qsEnsure();
  qsRefresh();
}
function qsRefresh() {
  QS_COUNTS = null;
  if (hashParts()[0] === "qs") render();
  else qsDecorate();
}

/* ---------- saving: straight to the account, with a queue in this browser if the network drops ---------- */
const qsSetIn = (r) => ({ id: r.id, name: r.name, kind: r.kind, spec: r.spec || {}, qids: r.qids || [], state: r.state || {}, at: +new Date(r.updated_at || r.at || Date.now()), made: +new Date(r.created_at || Date.now()) });
function qsDemoStore() {
  try { return Object.assign({ att: [], sets: [], marks: {} }, JSON.parse(localStorage.getItem("gm-qs-demo") || "{}")); } catch (e) { return { att: [], sets: [], marks: {} }; }
}
function qsDemoSave() {
  try { localStorage.setItem("gm-qs-demo", JSON.stringify({ att: QS.att.slice(-5000), sets: QS.sets.slice(0, 200), marks: QS.marks })); } catch (e) {}
}
const qsQ = () => { try { return JSON.parse(localStorage.getItem("gm-qs-q") || "[]"); } catch (e) { return []; } };
const qsQput = (x) => { try { localStorage.setItem("gm-qs-q", JSON.stringify(x.slice(-2000))); } catch (e) {} };
function qsSend(op) {
  if (QS_DEMO) return qsDemoSave();
  if (!qsSignedIn()) return;
  qsQput([...qsQ(), Object.assign({ uid: Acct.user.id, oid: Date.now().toString(36) + Math.random().toString(36).slice(2, 8) }, op)]);
  qsFlush();
}
let qsFlushing = false;
async function qsFlush() {
  if (qsFlushing || QS_DEMO || !qsSignedIn() || QS.state !== "ready") return;
  qsFlushing = true;
  try {
    let q = qsQ();
    while (q.length) {
      const op = q[0];
      if (op.uid !== Acct.user.id) { q.shift(); qsQput(q); continue; }
      const g = Acct.sb.schema("gamma");
      let r;
      if (op.t === "att") {
        const batch = q.filter((x) => x.t === "att" && x.uid === op.uid).slice(0, 200), ids = new Set(batch.map((x) => x.oid));
        r = await g.from("attempts").insert(batch.map((x) => ({ qid: x.qid, picked: x.picked, correct: x.correct, ms: x.ms, mode: x.mode, set_id: x.set || null, at: new Date(x.at).toISOString() })));
        if (!r.error) { q = qsQ().filter((x) => !ids.has(x.oid)); qsQput(q); continue; }
      } else if (op.t === "set") {
        r = await g.from("qsets").upsert({ id: op.s.id, name: op.s.name, kind: op.s.kind, spec: op.s.spec, qids: op.s.qids, state: op.s.state, updated_at: new Date(op.s.at).toISOString() });
      } else if (op.t === "delset") {
        r = await g.from("qsets").delete().eq("id", op.id);
      } else if (op.t === "mark") {
        r = await g.from("qmarks").upsert({ qid: op.qid, flag: op.flag, note: op.note || null, updated_at: new Date().toISOString() });
      } else r = {};
      if (r.error) { console.warn("Question Suite: couldn't save yet:", r.error.message); break; }
      q = qsQ().filter((x) => x.oid !== op.oid); qsQput(q);
    }
  } finally { qsFlushing = false; }
}
window.addEventListener("online", () => qsFlush());
const qsUUID = () => (crypto.randomUUID ? crypto.randomUUID() : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) => (c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))).toString(16)));
function qsSaveSet(s) {
  s.at = Date.now();
  const i = QS.sets.findIndex((x) => x.id === s.id);
  i < 0 ? QS.sets.unshift(s) : (QS.sets[i] = s);
  qsSend({ t: "set", s });
}
function qsDelSet(id) {
  QS.sets = QS.sets.filter((x) => x.id !== id);
  qsSend({ t: "delset", id });
}
function qsMark(qid, flag) {
  const m = QS.marks[qid] || { flag: false, note: "" };
  m.flag = flag;
  QS.marks[qid] = m;
  qsSend({ t: "mark", qid, flag, note: m.note });
}

/* ---------- what you know: last answer, streak, next review, familiarity ---------- */
let QS_COUNTS = null;
function qsStats() {
  if (QS_COUNTS) return QS_COUNTS;
  const per = {};
  for (const a of QS.att) {
    if (!QS.byId[a.qid]) continue;
    const p = per[a.qid] || (per[a.qid] = { n: 0, ok: 0, last: null, box: 0, due: 0, missed: false, ms: 0 });
    p.n++; if (a.correct) p.ok++;
    p.ms += a.ms || 0;
    p.last = a;
    if (a.correct) { p.due = a.at + QS_STEPS[Math.min(p.box, QS_STEPS.length - 1)] * DAY; p.box = Math.min(p.box + 1, QS_STEPS.length); }
    else { p.missed = true; p.box = 0; p.due = a.at + DAY / 2; }
  }
  QS_COUNTS = per;
  return per;
}
const qsSeen = (id) => !!qsStats()[id];
const qsLastOk = (id) => { const p = qsStats()[id]; return p ? !!p.last.correct : null; };
const qsDue = (now = Date.now()) => qsCB().filter((q) => { const p = qsStats()[q.id]; return p && p.missed && p.box < QS_STEPS.length && p.due <= now; });
const qsMissedNow = () => qsCB().filter((q) => qsLastOk(q.id) === false);
// One summary over a list of questions: how many tried, right on the latest try, time
function qsSum(list) {
  const S = qsStats();
  let seen = 0, ok = 0, n = 0, ms = 0, tries = 0;
  for (const q of list) { n++; const p = S[q.id]; if (!p) continue; seen++; if (p.last.correct) ok++; ms += p.ms; tries += p.n; }
  return { n, seen, ok, acc: seen ? ok / seen : 0, cover: n ? seen / n : 0, ms: tries ? ms / tries : 0 };
}
// Readiness blends how much of a block you've tried with how often your latest answer is right
const qsReady = (s) => Math.round(100 * s.acc * (0.35 + 0.65 * s.cover));
// Khan-style levels for a lecture (or any group): Not started, Attempted, Familiar, Proficient, Mastered
function qsLevel(s) {
  if (!s.seen) return ["notstarted", "Not started"];
  if (s.acc >= 0.9 && s.cover >= 0.9) return ["mastered", "Mastered"];
  if (s.acc >= 0.8 && s.cover >= 0.5) return ["proficient", "Proficient"];
  if (s.acc >= 0.6 && (s.seen >= 3 || s.cover >= 0.5)) return ["familiar", "Familiar"];
  return ["attempted", "Attempted"];
}
const pct = (x) => Math.round(100 * x) + "%";
const qsSecs = (ms) => { const s = Math.round(ms / 1000); return s < 60 ? s + " s" : Math.floor(s / 60) + " min " + (s % 60 ? (s % 60) + " s" : ""); };

/* ---------- picking questions ---------- */
function qsMatch(f) {
  const S = qsStats(), now = Date.now(), srcOk = (q) => !f.src || !f.src.length || QS_SRC.some(([k, , t]) => f.src.includes(k) && t(q));
  const course = f.course || qsCo(), hid = f.sec ? new Set() : new Set(qsHidden(course));
  return QS.bank.filter((q) => {
    if (q.course !== course) return false;
    if (hid.size && hid.has(qsHidKey(q))) return false;
    if (f.blocks && f.blocks.length && !f.blocks.includes(q.block)) return false;
    if (f.weeks && f.weeks.length && !f.weeks.includes(q.block + ":" + qsWeek(q))) return false;
    if (f.lecs && f.lecs.length && !f.lecs.includes(q.lec)) return false;
    if (f.sec && !(q.lec === f.sec[0] && q.secI === f.sec[1])) return false;
    if (f.skills && f.skills.length && !f.skills.includes(q.skill)) return false;
    if (f.auto && q.kind === "self") return false; // exams use only questions the suite can mark
    if (!srcOk(q)) return false;
    const p = S[q.id];
    if (f.status === "new" && p) return false;
    if (f.status === "wrong" && !(p && !p.last.correct)) return false;
    if (f.status === "flagged" && !(QS.marks[q.id] && QS.marks[q.id].flag)) return false;
    if (f.status === "due" && !(p && p.missed && p.box < QS_STEPS.length && p.due <= now)) return false;
    return true;
  });
}
function shuffle(a) {
  const x = a.slice();
  for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; }
  return x;
}
// Spread a pick across lectures (an exam should touch every lecture, not 20 questions on one)
function qsSpread(list, n) {
  const by = {};
  for (const q of shuffle(list)) (by[q.lec || q.block + ":" + qsWeek(q)] = by[q.lec || q.block + ":" + qsWeek(q)] || []).push(q);
  const groups = shuffle(Object.values(by)), out = [];
  while (out.length < n && groups.some((g) => g.length)) for (const g of groups) { if (g.length && out.length < n) out.push(g.pop()); }
  return out;
}
const qsOrder = (list) => list.slice().sort((a, b) => (a.block > b.block ? 1 : a.block < b.block ? -1 : qsWeek(a) - qsWeek(b) || String(a.lec).localeCompare(String(b.lec)) || (a.secI || 0) - (b.secI || 0)));

/* ---------- runs: one sitting through a set of questions, kept in this browser until it's finished ---------- */
let QS_RUNMEM = {}; // used when this browser won't keep anything (private windows)
const qsRuns = () => { try { return Object.assign({}, QS_RUNMEM, JSON.parse(localStorage.getItem("gm-qs-runs") || "{}")); } catch (e) { return Object.assign({}, QS_RUNMEM); } };
const qsRunsPut = (r) => { QS_RUNMEM = r; try { localStorage.setItem("gm-qs-runs", JSON.stringify(r)); } catch (e) {} };
const qsRun = (id) => qsRuns()[id] || (QS.sets.find((s) => s.id === id && s.kind === "session") || {}).state || null;
function qsRunSave(run) {
  const r = qsRuns();
  r[run.id] = run;
  // keep the ten newest unfinished runs and the five newest finished ones in this browser
  const all = Object.values(r).sort((a, b) => b.at - a.at), keep = new Set([...all.filter((x) => !x.done).slice(0, 10), ...all.filter((x) => x.done).slice(0, 5)].map((x) => x.id));
  for (const k of Object.keys(r)) if (!keep.has(k)) delete r[k];
  qsRunsPut(r);
}
function qsStart(name, qs, opt = {}) {
  qs = qs.filter((q) => q && QS.byId[q.id]);
  const had = qs.length;
  if (!(opt.spec && opt.spec.quiz) && qs.length) { const hid = new Set(qsHidden(qs[0].course)); if (hid.size) qs = qs.filter((q) => !hid.has(qsHidKey(q))); }
  if (!qs.length) return qsToast(had ? "Those questions are all in weeks you've hidden." : "No questions match that yet.");
  if (qs[0].course !== qsCo()) qsSetCo(qs[0].course);
  const run = { id: qsUUID(), name, qids: qs.map((q) => q.id), mode: opt.mode || "tutor", per: opt.per || 0, i: 0, ans: {}, flags: {}, at: Date.now(), made: Date.now(), done: false,
    set: opt.set || null, exam: opt.exam || null, spec: opt.spec || {}, el: 0 };
  qsRunSave(run);
  go("#qs/run/" + run.id);
}
function qsFinish(run) {
  run.done = true;
  run.at = Date.now();
  const qs = run.qids.map((id) => QS.byId[id]).filter(Boolean);
  let ok = 0, ans = 0;
  for (const q of qs) {
    const a = run.ans[q.id];
    if (!a || a.c == null) continue;
    ans++; if (a.c) ok++;
    if (run.mode === "test") qsLog(q, a, run); // tutor mode logs as you go
  }
  run.score = { ok, ans, n: qs.length };
  qsRunSave(run);
  // every finished sitting is kept with the account, so Library can offer Review, Retake and Retake missed
  qsSaveSet({ id: run.id, name: run.name, kind: "session", spec: Object.assign({}, run.spec, { mode: run.mode, per: run.per, exam: run.exam, set: run.set }), qids: run.qids, state: run, made: run.made });
  if (run.set) { const s = QS.sets.find((x) => x.id === run.set); if (s) { s.state = Object.assign({}, s.state, { last: run.score, lastAt: run.at, runs: (s.state.runs || 0) + 1 }); qsSaveSet(s); } }
}
function qsLog(q, a, run) {
  const rec = { qid: q.id, picked: a.p || [], correct: !!a.c, ms: Math.min(a.ms || 0, 3600000), mode: run.mode === "test" ? "test" : run.exam === "review" ? "review" : run.spec && run.spec.quiz ? "quiz" : "tutor", set: run.set || null, at: Date.now() };
  QS.att.push(rec);
  QS_COUNTS = null;
  qsSend(Object.assign({ t: "att" }, rec));
}
function qsGrade(q, picked) {
  if (q.kind === "self") return null;
  const want = (q.ans || []).slice().sort().join(","), got = picked.slice().sort().join(",");
  return want === got;
}

/* ---------- small pieces ---------- */
function qsToast(t) {
  let el = $("#qstoast");
  if (!el) { el = document.createElement("div"); el.id = "qstoast"; el.className = "qstoast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
  el.textContent = t;
  el.classList.add("on");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("on"), 2600);
}
const qsRing = (v, label, cls = "") => {
  const r = 15.5, c = 2 * Math.PI * r, d = Math.max(0, Math.min(1, v));
  return `<span class="qring ${cls}" role="img" aria-label="${esc(label)}"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="${r}" class="qrbg"/>${d > 0 ? `<circle cx="18" cy="18" r="${r}" class="qrfg" stroke-dasharray="${(d * c).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 18 18)"/>` : ""}</svg><b>${Math.round(d * 100)}</b></span>`;
};
const QS_ICO = {
  suite: '<rect x="3.5" y="3.5" width="17" height="17" rx="3.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M9.3 9.4a2.8 2.8 0 1 1 3.9 2.6c-.8.4-1.2 1-1.2 1.8v.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="17.2" r="1.1" fill="currentColor"/>',
  tools: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.9"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.9"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M16.75 13.5v6.5M13.5 16.75h6.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
  flag: '<path d="M6 21V4M6 4.5h10.5l-2 4 2 4H6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"/>',
  clock: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  redo: '<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 4.5v3.7h3.7" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>',
  target: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/>',
  spark: '<path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9z" fill="currentColor"/>',
  stats: '<path d="M4.5 19.5h15M7 16.5V11M11 16.5V6.5M15 16.5v-4M19 16.5V8.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  lib: '<path d="M5 4.5h3.5v15H5zM10.5 4.5H14v15h-3.5zM16 5.3l3.3-.8 3 14.6-3.3.8z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/>',
  eyeoff: '<path d="M4 4l16 16M9.9 5.8A9.9 9.9 0 0 1 12 5.5C18 5.5 21.5 12 21.5 12a17 17 0 0 1-3.1 3.9M6.2 7.6A16.6 16.6 0 0 0 2.5 12S6 18.5 12 18.5a9.6 9.6 0 0 0 4.3-1M9.9 9.9a3 3 0 0 0 4.2 4.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  strike: '<path d="M4 12h16M8 7.5c.6-1.5 2.1-2.5 4.1-2.5 2.4 0 4 1.3 4.4 3M16 15.5c0 2-1.8 3.5-4.2 3.5-2.3 0-4-1.1-4.6-2.8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
  build: '<path d="M4 7h10M18 7h2M4 12h4M12 12h8M4 17h12M20 17h0" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="16" cy="7" r="2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="10" cy="12" r="2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="18" cy="17" r="2" fill="none" stroke="currentColor" stroke-width="1.8"/>',
};
const qico = (k, cls = "") => `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${QS_ICO[k] || ICO[k] || ""}</svg>`;

/* ---------- Tools button in the top bar (like the sister sites' Tools menu) ---------- */
function qsToolsMenu(open) {
  const b = $("#toolsbtn"), m = $("#toolsmenu");
  if (!b || !m) return;
  const on = open == null ? m.hidden : open;
  m.hidden = !on;
  b.setAttribute("aria-expanded", on);
  if (!on) return;
  // The full suite is the lit main item; the things you do in it sit underneath for one-tap access.
  // Counts show once your questions have loaded (signed in); until then each link opens the suite, which asks you to log in.
  const ready = QS.state === "ready" && QS.bank.length, co = ready && qsCourses().find((c) => c.id === qsCo());
  const due = ready ? qsDue().length : 0, missed = ready ? qsMissedNow().length : 0;
  const runs = ready ? Object.values(qsRuns()).filter((r) => !r.done && qsCourseOf(r.qids) === qsCo()).sort((x, y) => y.at - x.at) : [];
  const items = [
    runs[0] ? [`#qs/run/${runs[0].id}`, "play", "Carry on", esc(runs[0].name)] : null,
    ["#qs/build", "build", "Build a set", "Pick blocks, weeks, lectures and skills"],
    ["#qs/exams", "challenge", "Exams", "Timed block tests and finals"],
    ["#qs", "redo", "Review what's due", ready ? (due ? `${due} ready to try again` : "Nothing due right now") : "Missed questions, spaced out", ready && due ? "due" : ""],
    ["#qs", "target", "Redo mistakes", ready ? (missed ? `${missed} wrong last time` : "No mistakes to redo") : "Questions you got wrong", ready && missed ? "missed" : ""],
    ["#qs/library", "lib", "Library", "Saved sets and past sittings"],
    ["#qs/stats", "stats", "Stats", "Accuracy, trends and weak spots"],
  ].filter(Boolean);
  m.innerHTML = `<div class="tmin"><p class="tmh">Tools</p>
    <a class="tmmain" href="#qs">${qico("suite")}<span><b>Open the Question Suite</b><em>${co ? `${esc(co.title)} · ${qsCB().length.toLocaleString()} questions` : "Practice questions for every block, with exams, saved sets and stats"}</em></span>${ico("chev", "tmgo")}</a>
    <div class="tmgrid">${items.map(([h, ic, t, d, q]) => `<a class="tmitem" href="${h}"${q ? ` data-quick="${q}"` : ""}>${qico(ic)}<span><b>${t}</b><em>${d}</em></span></a>`).join("")}</div></div>`;
  m.querySelectorAll("[data-quick]").forEach((a) => (a.onclick = (e) => { e.preventDefault(); qsToolsMenu(false); qsQuick(a.dataset.quick); }));
}
document.addEventListener("click", (e) => {
  const m = $("#toolsmenu");
  if (!m) return;
  if (e.target.closest("#toolsbtn")) { e.preventDefault(); qsToolsMenu(); return; }
  if (!m.hidden && (!e.target.closest("#toolsmenu") || e.target.closest("a"))) qsToolsMenu(false);
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") qsToolsMenu(false); });
window.addEventListener("hashchange", () => qsToolsMenu(false));

/* ---------- the pages ---------- */
const QS_TABS = [["home", "Dashboard", "home"], ["build", "Build a set", "build"], ["exams", "Exams", "challenge"], ["library", "Library", "lib"], ["stats", "Stats", "stats"]];
const QS_HEAD = {
  home: ["Dashboard", "Where you stand in this course and what to do next."],
  build: ["Build a set", "Pick what to practise, then start it or save it for later."],
  exams: ["Exams", "Timed block tests and course finals, with the answers at the end."],
  library: ["Library", "Your saved sets and every sitting you've finished."],
  stats: ["Stats", "Accuracy, coverage and weak spots across the course."],
};
const qsCourseRuns = () => Object.values(qsRuns()).filter((r) => !r.done && qsCourseOf(r.qids) === qsCo()).sort((a, b) => b.at - a.at);
const qsCourseSess = () => QS.sets.filter((s) => s.kind === "session" && qsCourseOf(s.qids) === qsCo()).sort((a, b) => b.at - a.at);
const qsCourseAtt = () => QS.att.filter((a) => QS.byId[a.qid] && QS.byId[a.qid].course === qsCo());
function qsDay0() { const d = new Date(); d.setHours(0, 0, 0, 0); return d; }
function qsStreak(att) {
  const dayset = new Set(att.map((a) => new Date(a.at).toDateString()));
  let d = qsDay0(), n = 0;
  if (!dayset.has(d.toDateString())) d = new Date(+d - DAY); // today not started yet still keeps yesterday's streak
  for (; dayset.has(d.toDateString()); d = new Date(+d - DAY)) n++;
  return n;
}
// Answers per day, right and wrong stacked, with a date under every few bars
function qsBars(att, days, label) {
  const d0 = qsDay0(), bins = Array.from({ length: days }, (_, i) => ({ t: +d0 - (days - 1 - i) * DAY, n: 0, ok: 0 }));
  for (const a of att) { const k = Math.floor((a.at - bins[0].t) / DAY); if (k >= 0 && k < days) { bins[k].n++; if (a.correct) bins[k].ok++; } }
  const max = Math.max(4, ...bins.map((b) => b.n)), W = 100 / days, H = 120, step = days > 20 ? 7 : days > 10 ? 3 : 1;
  const fmt = (t) => new Date(t).toLocaleDateString(undefined, { month: "short", day: "numeric" });
  const bars = bins.map((b, i) => {
    const hOk = (b.ok / max) * H, hNo = ((b.n - b.ok) / max) * H, x = i * W + W * 0.18, w = W * 0.64;
    return `<g><title>${fmt(b.t)}: ${b.n} answered${b.n ? `, ${b.ok} right` : ""}</title>${b.n ? `<rect x="${x}" y="${H - hOk - hNo}" width="${w}" height="${hNo}" rx="0.6" class="no"/><rect x="${x}" y="${H - hOk}" width="${w}" height="${hOk}" rx="0.6" class="ok"/>` : `<rect x="${x}" y="${H - 1.2}" width="${w}" height="1.2" class="nil"/>`}</g>`;
  }).join("");
  const grid = [0.5, 1].map((f) => `<line x1="0" x2="100" y1="${H - f * H}" y2="${H - f * H}" class="gl"/>`).join("");
  const ticks = bins.map((b, i) => ((days - 1 - i) % step === 0 ? `<span style="left:${(i + 0.5) * W}%">${i === days - 1 ? "Today" : fmt(b.t)}</span>` : "")).join("");
  const total = bins.reduce((t, b) => t + b.n, 0);
  return `<div class="qsbars"><span class="qsbmax">${max}</span><svg viewBox="0 0 100 ${H}" preserveAspectRatio="none" role="img" aria-label="${esc(label)}: ${total} answered">${grid}${bars}</svg><div class="qsbx">${ticks}</div></div>`;
}
const qsBar = (v, cls = "") => `<span class="qbar ${cls}"><i style="width:${Math.round(Math.max(0, Math.min(1, v)) * 100)}%"></i></span>`;
const qsPanel = (cls, title, body, more = "") => `<section class="qp ${cls}">${title ? `<header class="qph"><h2>${title}</h2>${more}</header>` : ""}${body}</section>`;

function qsShell(tab, body, acts = "") {
  const demo = QS_DEMO ? `<p class="qsdemo">${ico("info")}<span>Preview with ${QS.bank.length} sample questions. Answers stay in this browser.</span></p>` : "";
  const C = qsCourses().filter((c) => QS.bank.some((q) => q.course === c.id)), co = C.find((c) => c.id === qsCo()) || C[0];
  const due = qsDue().length, nsets = QS.sets.filter((s) => s.kind !== "session" && qsCourseOf(s.qids) === qsCo()).length;
  const badge = { home: due ? `<i class="due" title="${due} due for review">${due}</i>` : "", library: nsets ? `<i>${nsets}</i>` : "" };
  const [h, sub] = QS_HEAD[tab] || QS_HEAD.home;
  return `<div class="qs qsd">
    <aside class="qsside" aria-label="Question Suite">
      <a class="qsbrand" href="#qs">${qico("suite")}<span><b>Question Suite</b><em>${qsCB().length.toLocaleString()} questions</em></span></a>
      <div class="qsco" role="group" aria-label="Course"><span class="qscol">Course</span>${C.map((c) => `<button type="button" class="qscob${c.id === co.id ? " on" : ""}" aria-pressed="${c.id === co.id}" data-qco="${c.id}"><b>${esc(c.title)}</b><span>${c.blocks.filter((b) => QS.bank.some((q) => q.block === b.id)).map((b) => esc(b.title)).join(", ")}</span></button>`).join("")}</div>
      <nav class="qsnav" role="tablist" aria-label="Suite pages">${QS_TABS.map(([k, t, ic]) => `<button type="button" role="tab" class="qsnb" aria-selected="${k === tab}" data-qtab="${k}">${qico(ic)}<span>${t}</span>${badge[k] || ""}</button>`).join("")}</nav>
      <div class="qssfoot"><button type="button" class="btn qsgo" data-quick="new">${qico("spark")}20 new questions</button><p>Everything here stays inside ${co ? esc(co.title) : "this course"}.${qsHidden().length ? ` <a class="lnk" href="#qs/build" data-hidelink>${qsHidden().length} ${qsHidden().length === 1 ? "week" : "weeks"} hidden</a>` : ""}</p></div>
    </aside>
    <section class="qsmain">${demo}
      <header class="qstop"><div><p class="qskick">${co ? esc(co.title) : ""}</p><h1>${h}</h1><p class="qssub">${sub}</p></div>${acts ? `<div class="qstopacts">${acts}</div>` : ""}</header>
      <div class="qsbody">${body}</div>
    </section></div>`;
}
function qsWireTabs() {
  document.querySelectorAll("#main [data-qtab]").forEach((b) => (b.onclick = () => go("#qs" + (b.dataset.qtab === "home" ? "" : "/" + b.dataset.qtab))));
  document.querySelectorAll("#main [data-qco]").forEach((b) => (b.onclick = () => { if (b.dataset.qco !== qsCo()) { QS_F = null; qsSetCo(b.dataset.qco); render(); } }));
  document.querySelectorAll("#main [data-hidelink]").forEach((a) => (a.onclick = () => { QS.toHide = true; }));
  if (QS.toHide && $("#qbhide")) { QS.toHide = false; setTimeout(() => { const el = $("#qbhide"); if (el && el.scrollIntoView) el.scrollIntoView({ block: "start", behavior: "smooth" }); }, 60); }
  document.querySelectorAll("#main .qsside [data-quick], #main .qstop [data-quick]").forEach((a) => (a.onclick = (e) => { e.preventDefault(); qsQuick(a.dataset.quick, a); }));
}
function qsGate() {
  if (QS_DEMO) return false;
  const known = typeof Acct !== "undefined" && (Acct.known || !Acct.on);
  if (!known || (qsSignedIn() && (!Acct.ready || QS.state === "idle" || QS.state === "loading"))) {
    $("#main").innerHTML = `<div class="qs"><header class="qshead"><div><p class="qskick">${qico("suite")}Tools</p><h1>Question Suite</h1></div></header><div class="qsload">${skp(80, 60)}${skp(90, 70, 40)}<p class="note">Loading your questions…</p></div></div>`;
    return true;
  }
  if (!qsSignedIn()) {
    $("#main").innerHTML = `<div class="qs"><header class="qshead"><div><p class="qskick">${qico("suite")}Tools</p><h1>Question Suite</h1></div></header>
      <section class="qslock">${qico("suite", "big")}<div><h2>Log in to practise</h2>
      <p>The questions come from classmates' question banks, so they stay behind your Gamma login. Your answers, saved sets and stats follow you to any device.</p>
      <p class="qsacts"><a class="btn big" href="#login">Log in</a><a class="btn ghost big" href="#login/signup">Create an account</a></p></div></section></div>`;
    return true;
  }
  if (QS.state === "error") {
    $("#main").innerHTML = `<div class="qs"><header class="qshead"><div><p class="qskick">${qico("suite")}Tools</p><h1>Question Suite</h1></div></header><section class="qslock"><div><h2>The questions didn’t load</h2><p>${esc(QS.err)}</p><p class="qsacts"><button class="btn" id="qsretry">Try again</button></p></div></section></div>`;
    $("#qsretry").onclick = () => { QS.state = "idle"; qsEnsure(); render(); };
    return true;
  }
  if (!QS.bank.length) {
    $("#main").innerHTML = `<div class="qs"><header class="qshead"><div><p class="qskick">${qico("suite")}Tools</p><h1>Question Suite</h1></div></header><section class="qslock"><div><h2>No questions here yet</h2><p>Your account can open the Question Suite, but no questions have been added to it.</p></div></section></div>`;
    return true;
  }
  return false;
}
PAGES.qs = (part, id) => {
  qsEnsure();
  if (qsGate()) return;
  if (part === "run") return qsRunPage(id);
  if (part === "result") return qsResultPage(id);
  const tab = QS_TABS.some(([k]) => k === part) ? part : "home";
  QS.tab = tab;
  ({ home: qsHome, build: qsBuild, exams: qsExams, library: qsLibrary, stats: qsStatsPage })[tab]();
  qsWireTabs();
};

/* ---------- Home: the dashboard ---------- */
function qsUnits() {
  // A course with several blocks is read block by block; a one-block course (Cardiology) week by week
  const co = qsCourses().find((c) => c.id === qsCo());
  const blocks = co ? co.blocks.filter((b) => qsCB().some((q) => q.block === b.id)) : [];
  if (blocks.length > 1) return blocks.map((b) => ({ id: b.id, key: "block", t: b.title, sub: b.sub || "", list: qsCB().filter((q) => q.block === b.id) }));
  const b = blocks[0], list = qsCB();
  return [...new Set(list.map(qsWeek))].sort((x, y) => x - y).map((w) => ({ id: (b ? b.id : "") + ":" + w, key: "week", t: w ? "Week " + w : "Not dated", sub: "", list: list.filter((q) => qsWeek(q) === w) }));
}
function qsLecRank() {
  const lecs = {};
  for (const q of qsCB()) if (q.lec) (lecs[q.lec] = lecs[q.lec] || []).push(q);
  return Object.entries(lecs).map(([id, list]) => ({ id, list, s: qsSum(list), t: (qsLec(id) || { l: { title: id } }).l.title }));
}
function qsHome() {
  const co = qsCourses().find((c) => c.id === qsCo()), list = qsCB(), tot = qsSum(list), ready = qsReady(tot);
  const att = qsCourseAtt(), d0 = +qsDay0(), today = att.filter((a) => a.at >= d0), streak = qsStreak(att);
  const due = qsDue(), missed = qsMissedNow(), runs = qsCourseRuns(), fresh = !att.length;
  const units = qsUnits(), lecs = qsLecRank();
  const weak = lecs.filter((l) => l.s.seen >= 2).sort((a, b) => a.s.acc - b.s.acc || b.s.seen - a.s.seen).slice(0, 5);
  const untouched = lecs.filter((l) => !l.s.seen).sort((a, b) => b.list.length - a.list.length).slice(0, Math.max(0, 5 - weak.length));
  const sess = qsCourseSess().slice(0, 5), exams = qsExamDefs().slice(0, 6);
  const run = runs[0];
  const lvl = ready >= 80 ? "Exam ready" : ready >= 55 ? "Getting there" : ready >= 25 ? "Building up" : tot.seen ? "Just started" : "Not started";

  const hero = `<section class="qp qhero">
    <div class="qhl">${qsRing(ready / 100, `Readiness ${ready} out of 100`, "big")}<div><p class="qhk">Readiness</p><b class="qhv">${lvl}</b>
      <p class="qht">${fresh ? `Answer a few questions and this fills in with how much of ${esc(co.title)} you've covered and how often you get it right.` : `You've tried ${tot.seen.toLocaleString()} of ${tot.n.toLocaleString()} questions and get ${pct(tot.acc)} right on your latest try.`}</p></div></div>
    <div class="qhacts">${run ? `<a class="btn big" href="#qs/run/${run.id}">${qico("play")}Carry on: ${esc(run.name.length > 34 ? run.name.slice(0, 33) + "…" : run.name)}</a>` : `<button type="button" class="btn big" data-quick="new">${qico("spark")}Start 20 new questions</button>`}
      ${due.length ? `<button type="button" class="btn ghost" data-quick="due">${qico("redo")}Review ${due.length} due</button>` : ""}
      ${missed.length ? `<button type="button" class="btn ghost" data-quick="missed">${qico("target")}Redo ${missed.length} ${missed.length === 1 ? "mistake" : "mistakes"}</button>` : ""}
      ${run ? `<button type="button" class="btn ghost" data-quick="new">${qico("spark")}20 new</button>` : ""}
      <a class="btn ghost" href="#qs/build">${qico("build")}Build a set</a></div>
  </section>`;

  const tiles = [
    ["Answered", att.length.toLocaleString(), today.length ? `${today.length} today` : "None yet today", null],
    ["Right on latest try", tot.seen ? pct(tot.acc) : "–", tot.seen ? `${tot.ok.toLocaleString()} of ${tot.seen.toLocaleString()}` : "Nothing tried yet", tot.seen ? tot.acc : null],
    ["Covered", pct(tot.cover), `${tot.seen.toLocaleString()} of ${tot.n.toLocaleString()} questions`, tot.cover],
    ["Streak", streak + (streak === 1 ? " day" : " days"), streak ? "Answer one today to keep it" : "Answer one to start a streak", null],
    ["Due for review", due.length.toLocaleString(), due.length ? "Missed ones, ready again" : "Nothing due right now", null],
  ];
  const kpis = `<div class="qkpis">${tiles.map(([k, v, s, bar]) => `<div class="qp qkpi"><span class="qkk">${k}</span><b>${v}</b><span class="qks">${s}</span>${bar != null ? qsBar(bar) : ""}</div>`).join("")}</div>`;

  const activity = qsPanel("qact", "Last 14 days", fresh ? `<div class="qsempty">${qico("stats")}<span>Your daily answers show up here once you start.</span></div>` : qsBars(att, 14, "Answers each day for the last 14 days") + `<p class="legend"><span><i class="sq ok"></i>Right</span><span><i class="sq no"></i>Wrong</span></p>`, `<a class="lnk" href="#qs/stats">All stats</a>`);

  const skills = Object.entries(QS_SKILL).map(([k, t]) => [t, list.filter((q) => q.skill === k)]).filter((x) => x[1].length);
  const skillP = qsPanel("qskill", "By kind of question", `<ul class="qrows">${skills.map(([t, l]) => { const s = qsSum(l); return `<li><span class="qrl">${t}</span>${qsBar(s.seen ? s.acc : 0, s.seen ? "" : "zero")}<em>${s.seen ? `${pct(s.acc)} · ${s.seen} tried` : `${l.length} to try`}</em></li>`; }).join("")}</ul>`);

  const unitP = qsPanel("qunits", units[0] && units[0].key === "block" ? "Blocks" : "Weeks", `<ul class="qul">${units.map((u) => { const s = qsSum(u.list), r = qsReady(s); return `<li>${qsRing(r / 100, `${u.t} readiness ${r}`)}<div class="qut"><b>${esc(u.t)}</b>${u.sub ? `<span>${esc(u.sub)}</span>` : ""}<span class="qum"><span>Covered ${pct(s.cover)}</span>${qsBar(s.cover, "cov")}<span>Right ${s.seen ? pct(s.acc) : "–"}</span>${qsBar(s.acc, s.seen ? "" : "zero")}</span></div><button type="button" class="btn sm ghost" data-quick="${u.key}" data-b="${u.id}">Quick 10</button></li>`; }).join("")}</ul>`);

  const lecRow = (l, why) => `<li><div><b>${esc(l.t)}</b><span>${why}</span></div><button type="button" class="btn sm ghost" data-quick="lec" data-l="${esc(l.id)}">Practise</button></li>`;
  const weakP = qsPanel("qweak", weak.length ? "Weakest lectures" : "Start with these lectures", weak.length || untouched.length ? `<ul class="qll">${weak.map((l) => lecRow(l, `${pct(l.s.acc)} right · ${l.s.seen} of ${l.s.n} tried`)).join("")}${untouched.map((l) => lecRow(l, `${l.list.length} ${l.list.length === 1 ? "question" : "questions"} · not started`)).join("")}</ul>` : `<div class="qsempty"><span>These questions aren't linked to lectures yet.</span></div>`);

  const examP = qsPanel("qexp", "Exams", `<ul class="qll">${exams.map((d) => { const n = Math.min(d.n, qsMatch(d.f).length), l = qsCourseSess().find((s) => s.spec && s.spec.exam === d.id); return `<li><div><b>${esc(d.name)}</b><span>${n} questions · about ${Math.round((n * 72) / 60)} min${l && l.state && l.state.score ? ` · last ${Math.round((100 * l.state.score.ok) / Math.max(1, l.state.score.n))}%` : ""}</span></div><button type="button" class="btn sm" data-exam="${d.id}" data-m="test">Start</button></li>`; }).join("")}</ul>`, `<a class="lnk" href="#qs/exams">All exams</a>`);

  const sessP = qsPanel("qsess", "Recent sittings", sess.length ? `<ul class="qll">${sess.map((s) => { const sc = (s.state && s.state.score) || { ok: 0, n: s.qids.length }, p = sc.n ? sc.ok / sc.n : 0; return `<li><span class="qpill ${p >= 0.7 ? "hi" : p >= 0.5 ? "mid" : "lo"}">${Math.round(p * 100)}%</span><div><b>${esc(s.name)}</b><span>${new Date(s.at).toLocaleDateString(undefined, { month: "short", day: "numeric" })} · ${sc.ok} of ${sc.n} right</span></div><a class="btn sm ghost" href="#qs/result/${s.id}">Review</a></li>`; }).join("")}</ul>` : `<div class="qsempty">${qico("lib")}<span>Each set you finish is kept here to review or retake.</span></div>`, sess.length ? `<a class="lnk" href="#qs/library">Library</a>` : "");

  $("#main").innerHTML = qsShell("home", `${hero}${kpis}
    <div class="qgrid">
      <div class="g8">${activity}</div><div class="g4">${skillP}</div>
      <div class="g7">${unitP}</div><div class="g5">${weakP}</div>
      <div class="g6">${examP}</div><div class="g6">${sessP}</div>
    </div>
    <p class="note qsfoot">Questions are student-made from the 2020 to 2022 classes (the Class of 2024 set was reviewed by instructors). Some may not match this year's lectures.</p>`, `<a class="btn ghost" href="#qs/exams">${qico("challenge")}Exams</a>`);
  qsWireQuick();
  qsWireExams(exams);
}
function qsQuick(k, el) {
  if (k === "due") return qsStart("Review what's due", shuffle(qsDue()).slice(0, 30), { mode: "tutor", exam: "review" });
  if (k === "missed") return qsStart("Redo mistakes", shuffle(qsMissedNow()).slice(0, 25), { mode: "tutor" });
  if (k === "new") return qsStart("20 new questions", qsSpread(qsMatch({ status: "new" }), 20), { mode: "tutor" });
  if (k === "week") return qsStart(`${el.closest("li").querySelector("b").textContent}: quick 10`, qsSpread(qsMatch({ weeks: [el.dataset.b] }), 10), { mode: "tutor" });
  if (k === "lec") return qsStart((qsLec(el.dataset.l) || { l: { title: "Lecture" } }).l.title, shuffle(qsCB().filter((q) => q.lec === el.dataset.l)).slice(0, 15), { mode: "tutor" });
  if (k === "block") return qsStart(`${qsBlockName(el.dataset.b)}: quick 10`, qsSpread(qsMatch({ blocks: [el.dataset.b] }), 10), { mode: "tutor" });
  if (k === "weak") {
    const lecs = {};
    for (const q of qsCB()) if (q.lec) (lecs[q.lec] = lecs[q.lec] || []).push(q);
    let w = null;
    for (const [id, list] of Object.entries(lecs)) { const s = qsSum(list); if (s.seen >= 3 && (!w || s.acc < w.acc)) w = { id, acc: s.acc, list }; }
    if (w) return qsStart((qsLec(w.id) || { l: { title: "Weakest lecture" } }).l.title, shuffle(w.list).slice(0, 15), { mode: "tutor" });
  }
}
function qsWireQuick() {
  document.querySelectorAll("#main [data-quick]").forEach((a) => (a.onclick = (e) => { e.preventDefault(); qsQuick(a.dataset.quick, a); }));
}

/* ---------- Build ---------- */
let QS_F = null;
function qsFdef() { return { course: qsCo(), blocks: [], weeks: [], lecs: [], skills: [], src: [], status: "all", n: 20, mode: "tutor", per: 72, order: "mix", open: "" }; }
function qsBuild() {
  if (!QS_F) { try { QS_F = Object.assign(qsFdef(), JSON.parse(localStorage.getItem("gm-qs-f-" + qsCo()) || "{}")); } catch (e) { QS_F = qsFdef(); } }
  const f = QS_F, C = qsCourses(), co = C.find((c) => c.id === qsCo()) || C[0];
  f.course = co.id;
  const allCourse = QS.bank.filter((q) => q.course === co.id), inCourse = qsCB(), hidden = qsHidden(co.id);
  f.weeks = f.weeks.filter((w) => !hidden.includes(w));
  const blocks = co.blocks.filter((b) => inCourse.some((q) => q.block === b.id));
  const selB = f.blocks.length ? blocks.filter((b) => f.blocks.includes(b.id)) : blocks;
  const weeks = selB.flatMap((b) => [...new Set(inCourse.filter((q) => q.block === b.id).map(qsWeek))].sort((x, y) => x - y).map((w) => [b, w]));
  const chip = (on, attrs, label, n) => `<button type="button" class="chip${on ? " on" : ""}" aria-pressed="${on}" ${attrs}>${label}${n != null ? `<i>${n}</i>` : ""}</button>`;
  const lecOpts = [];
  for (const b of selB) if (b.c) for (const u of b.c.units) {
    if (f.weeks.length && !f.weeks.includes(b.id + ":" + (u.wk || u.n))) continue;
    for (const l of u.lessons) { const n = inCourse.filter((q) => q.lec === l.id).length; if (n) lecOpts.push([b, u, l, n]); }
  }
  const pool = qsMatch(Object.assign({}, f, { course: co.id }));
  const nMax = Math.min(pool.length, 200), nPick = Math.min(f.n === "all" ? nMax : f.n, nMax);
  const count = (fn) => inCourse.filter(fn).length;
  $("#main").innerHTML = qsShell("build", `
  <div class="qsbuild"><div class="qbcol">
    ${blocks.length < 2 ? "" : `<section class="qp qbs"><h3>Blocks <span>none picked means all</span></h3><div class="chips">${blocks.map((b) => chip(f.blocks.includes(b.id), `data-bl="${b.id}"`, esc(b.title) + (b.sub ? `<small>${esc(b.sub)}</small>` : ""), count((q) => q.block === b.id))).join("")}</div></section>`}
    <section class="qp qbs"><h3>Weeks</h3><div class="chips">${weeks.map(([b, w]) => chip(f.weeks.includes(b.id + ":" + w), `data-wk="${b.id}:${w}"`, (selB.length > 1 ? esc(b.title) + " · " : "") + "Week " + w, count((q) => q.block === b.id && qsWeek(q) === w))).join("")}</div></section>
    ${lecOpts.length ? `<section class="qp qbs"><details ${f.open === "lec" || f.lecs.length ? "open" : ""} data-open="lec"><summary><h3>Lectures <span>${f.lecs.length ? f.lecs.length + " picked" : "optional"}</span></h3></summary>
      <div class="qblecs">${lecOpts.map(([b, u, l, n]) => `<label class="qbl"><input type="checkbox" data-lec="${l.id}" ${f.lecs.includes(l.id) ? "checked" : ""}><span>${esc(l.title)}</span><em>Week ${u.wk || u.n} · ${n}</em></label>`).join("")}</div></details></section>` : (selB.some((b) => !b.c) ? `<p class="note">${esc(selB.filter((b) => !b.c).map((b) => b.title).join(", "))} has no notes in Gamma yet, so its questions aren't linked to lectures. Pick by week instead.</p>` : "")}
    <section class="qp qbs"><h3>Questions</h3><div class="chips">${[["all", "All"], ["new", "New"], ["wrong", "Got wrong"], ["flagged", "Flagged"], ["due", "Due for review"]].map(([k, t]) => chip(f.status === k, `data-st="${k}"`, t)).join("")}</div></section>
    <section class="qp qbs"><h3>Skill</h3><div class="chips">${Object.entries(QS_SKILL).map(([k, t]) => chip(f.skills.includes(k), `data-sk="${k}"`, t, count((q) => q.skill === k))).join("")}</div></section>
    <section class="qp qbs"><h3>Source</h3><div class="chips">${QS_SRC.map(([k, t, fn]) => [k, t, count(fn)]).filter((x) => x[2]).map(([k, t, n]) => chip(f.src.includes(k), `data-src="${k}"`, t, n)).join("")}</div></section>
    <section class="qp qbs qbhide" id="qbhide"><h3>${qico("eyeoff")}Hide weeks <span>${hidden.length ? `${hidden.length} hidden` : "none hidden"}</span></h3>
      <p class="note">Tap a week you don't want to see yet. Its questions stay out of every set, exam, review and your dashboard until you tap it again. This is saved on this device.</p>
      <div class="chips">${co.blocks.filter((b) => allCourse.some((q) => q.block === b.id)).flatMap((b) => [...new Set(allCourse.filter((q) => q.block === b.id).map(qsWeek))].sort((x, y) => x - y).map((w) => { const k = b.id + ":" + w, on = hidden.includes(k); return `<button type="button" class="chip qhide${on ? " hid" : ""}" aria-pressed="${on}" data-hide="${k}">${qico(on ? "eyeoff" : "eye")}${co.blocks.length > 1 ? esc(b.title) + " · " : ""}${w ? "Week " + w : "No week"}<i>${allCourse.filter((q) => q.block === b.id && qsWeek(q) === w).length}</i></button>`; })).join("")}</div>
      ${hidden.length ? `<p class="qsacts"><button type="button" class="btn sm ghost" data-hide="*">Show all weeks</button></p>` : ""}</section>
  </div>
  <aside class="qp qbaside"><p class="qbk">Your set</p><p class="qbcount"><b>${pool.length.toLocaleString()}</b><span>${pool.length === 1 ? "question matches" : "questions match"}</span></p>
    ${qsBar(pool.length / Math.max(1, inCourse.length), "cov")}<p class="qsmini">${pct(pool.length / Math.max(1, inCourse.length))} of ${esc(co.title)}</p>
    <div class="qbopts"><div><h3>How many</h3><div class="qbn"><input type="range" id="qbn" min="${Math.min(5, nMax || 5)}" max="${Math.max(5, nMax)}" step="1" value="${nPick}" ${nMax ? "" : "disabled"}><output id="qbno">${nPick}</output></div></div>
      <div><h3>Mode</h3><div class="chips">${chip(f.mode === "tutor", 'data-md="tutor"', "Tutor")}${chip(f.mode === "test", 'data-md="test"', "Test")}</div><p class="note">${f.mode === "tutor" ? "See the answer and explanation after each question." : "Timed, with answers at the end."}</p></div>
      ${f.mode === "test" ? `<div><h3>Time per question</h3><div class="chips">${[[0, "No timer"], [60, "60 s"], [72, "72 s"], [90, "90 s"]].map(([k, t]) => chip(f.per === k, `data-per="${k}"`, t)).join("")}</div></div>` : ""}
      <div><h3>Order</h3><div class="chips">${chip(f.order === "mix", 'data-or="mix"', "Shuffled")}${chip(f.order === "seq", 'data-or="seq"', "By lecture")}</div></div></div>
    <div class="qbgo"><button type="button" class="btn big" id="qbgo" ${pool.length ? "" : "disabled"}>Start ${nPick || ""}</button><div class="qbgo2"><button type="button" class="btn ghost" id="qbsave" ${pool.length ? "" : "disabled"}>Save as set</button><button type="button" class="btn ghost" id="qbreset">Reset</button></div></div>
  </aside></div>`);
  const save = () => { try { localStorage.setItem("gm-qs-f-" + qsCo(), JSON.stringify(QS_F)); } catch (e) {} qsBuild(); qsWireTabs(); };
  const tog = (arr, v) => (arr.includes(v) ? arr.splice(arr.indexOf(v), 1) : arr.push(v));
  const M = $("#main");
  M.querySelectorAll("[data-bl]").forEach((b) => (b.onclick = () => { tog(f.blocks, b.dataset.bl); f.weeks = f.weeks.filter((w) => !f.blocks.length || f.blocks.includes(w.split(":")[0])); f.lecs = []; save(); }));
  M.querySelectorAll("[data-wk]").forEach((b) => (b.onclick = () => { tog(f.weeks, b.dataset.wk); f.lecs = []; save(); }));
  M.querySelectorAll("[data-lec]").forEach((b) => (b.onchange = () => { tog(f.lecs, b.dataset.lec); f.open = "lec"; save(); }));
  M.querySelectorAll("[data-st]").forEach((b) => (b.onclick = () => { f.status = b.dataset.st; save(); }));
  M.querySelectorAll("[data-sk]").forEach((b) => (b.onclick = () => { tog(f.skills, b.dataset.sk); save(); }));
  M.querySelectorAll("[data-src]").forEach((b) => (b.onclick = () => { tog(f.src, b.dataset.src); save(); }));
  M.querySelectorAll("[data-md]").forEach((b) => (b.onclick = () => { f.mode = b.dataset.md; save(); }));
  M.querySelectorAll("[data-per]").forEach((b) => (b.onclick = () => { f.per = +b.dataset.per; save(); }));
  M.querySelectorAll("[data-or]").forEach((b) => (b.onclick = () => { f.order = b.dataset.or; save(); }));
  M.querySelectorAll("[data-hide]").forEach((b) => (b.onclick = () => {
    const k = b.dataset.hide, h = qsHidden(co.id);
    qsSetHidden(k === "*" ? [] : h.includes(k) ? h.filter((x) => x !== k) : [...h, k], co.id);
    f.open = "hide"; save();
    const el = $("#qbhide"); if (el && el.scrollIntoView) el.scrollIntoView({ block: "nearest" });
  }));
  const r = $("#qbn");
  if (r) { r.oninput = () => { $("#qbno").textContent = r.value; $("#qbgo").textContent = "Start " + r.value; }; r.onchange = () => { f.n = +r.value; try { localStorage.setItem("gm-qs-f-" + qsCo(), JSON.stringify(QS_F)); } catch (e) {} }; }
  $("#qbreset").onclick = () => { QS_F = qsFdef(); save(); };
  const pick = () => { const n = +($("#qbn") || { value: nPick }).value; const list = f.order === "seq" ? qsOrder(qsSpread(pool, n)) : qsSpread(pool, n); return list; };
  const spec = () => ({ f: JSON.parse(JSON.stringify(f)), course: co.id });
  $("#qbgo").onclick = () => qsStart(qsAutoName(f, co), pick(), { mode: f.mode, per: f.mode === "test" ? f.per : 0, spec: spec() });
  $("#qbsave").onclick = () => qsNameSet(qsAutoName(f, co), (name) => { const qs = pick(); qsSaveSet({ id: qsUUID(), name, kind: "set", spec: Object.assign(spec(), { mode: f.mode, per: f.per }), qids: qs.map((q) => q.id), state: {}, made: Date.now() }); qsToast(`Saved “${name}” to your Library.`); });
}
function qsAutoName(f, co) {
  const parts = [];
  if (f.lecs.length === 1) parts.push((qsLec(f.lecs[0]) || { l: { title: "Lecture" } }).l.title);
  else if (f.lecs.length) parts.push(f.lecs.length + " lectures");
  else if (f.weeks.length) parts.push(f.weeks.map((w) => "Week " + w.split(":")[1]).join(", "));
  else if (f.blocks.length) parts.push(f.blocks.map(qsBlockName).join(", "));
  else parts.push(co.title);
  if (f.status !== "all") parts.push({ new: "new", wrong: "got wrong", flagged: "flagged", due: "due" }[f.status]);
  if (f.skills.length === 1) parts.push(QS_SKILL[f.skills[0]].toLowerCase());
  return parts.join(" · ").slice(0, 80);
}
function qsNameSet(def, cb) {
  const box = document.createElement("div");
  box.className = "qsmodal";
  box.innerHTML = `<form class="qsmbox" role="dialog" aria-label="Name this set"><h3>Save as a set</h3><label class="gaf"><span>Name</span><input id="qsnm" maxlength="80" required value="${esc(def)}"></label><p class="qsacts"><button type="button" class="btn ghost" data-x>Cancel</button><button class="btn" type="submit">Save</button></p></form>`;
  document.body.appendChild(box);
  const i = box.querySelector("#qsnm");
  i.focus(); i.select();
  box.onclick = (e) => { if (e.target === box || e.target.closest("[data-x]")) box.remove(); };
  box.querySelector("form").onsubmit = (e) => { e.preventDefault(); const v = i.value.trim(); if (!v) return; box.remove(); cb(v); };
}

/* ---------- Exams: block tests and course finals ---------- */
function qsExamDefs() {
  const out = [];
  for (const co of qsCourses().filter((c) => c.id === qsCo())) {
    const blocks = co.blocks.filter((b) => qsCB().some((q) => q.block === b.id));
    for (const b of blocks) out.push({ id: "blk-" + b.id, kind: "Block test", name: `${b.title} test`, sub: b.sub, f: { blocks: [b.id], auto: true }, n: 40, course: co });
    if (blocks.length > 1) out.push({ id: "fin-" + co.id, kind: "Course final", name: `${co.title} final`, sub: blocks.map((b) => b.title).join(", "), f: { course: co.id, auto: true }, n: 100, course: co });
  }
  return out;
}
function qsExamGo(d, test) {
  qsStart(d.name, qsSpread(qsMatch(d.f), d.n), { mode: test ? "test" : "tutor", per: test ? 72 : 0, exam: d.id, spec: { exam: d.id } });
}
function qsWireExams(defs) {
  document.querySelectorAll("#main [data-exam]").forEach((b) => (b.onclick = () => { const d = defs.find((x) => x.id === b.dataset.exam); if (d) qsExamGo(d, b.dataset.m === "test"); }));
}
function qsExams() {
  const defs = qsExamDefs(), sessions = qsCourseSess();
  const hist = (id) => sessions.filter((s) => s.spec && s.spec.exam === id && s.state && s.state.score);
  const card = (d) => {
    const pool = qsMatch(d.f), n = Math.min(d.n, pool.length), h = hist(d.id), l = h[0], s = qsSum(pool);
    const best = h.length ? Math.max(...h.map((x) => Math.round((100 * x.state.score.ok) / Math.max(1, x.state.score.n)))) : null;
    return `<div class="qp qsex${d.kind === "Course final" ? " fin" : ""}"><div class="qsexh">${qico(d.kind === "Course final" ? "target" : "challenge", "qsexi")}<span class="qsextag">${d.kind}</span></div>
      <b class="qsexn">${esc(d.name)}</b><span class="qsexs">${esc(d.sub || "")}</span>
      <dl class="qsexd"><div><dt>Questions</dt><dd>${n}</dd></div><div><dt>Time</dt><dd>${Math.round((n * 72) / 60)} min</dd></div><div><dt>Last</dt><dd>${l ? Math.round((100 * l.state.score.ok) / Math.max(1, l.state.score.n)) + "%" : "–"}</dd></div><div><dt>Best</dt><dd>${best != null ? best + "%" : "–"}</dd></div></dl>
      <span class="qsmini">Pool of ${pool.length} · ${s.seen ? pct(s.acc) + " right so far" : "none tried yet"}</span>
      <span class="qsexacts"><button type="button" class="btn" data-exam="${d.id}" data-m="test">Start exam</button><button type="button" class="btn ghost" data-exam="${d.id}" data-m="tutor">Tutor mode</button></span></div>`;
  };
  const past = sessions.filter((s) => s.spec && s.spec.exam && s.state && s.state.score).slice(0, 8);
  $("#main").innerHTML = qsShell("exams", `
    <div class="qsexams">${defs.map(card).join("")}</div>
    <div class="qgrid"><div class="g7">${qsPanel("", "Past exams", past.length ? `<ul class="qll">${past.map((s) => { const sc = s.state.score, p = sc.ok / Math.max(1, sc.n); return `<li><span class="qpill ${p >= 0.7 ? "hi" : p >= 0.5 ? "mid" : "lo"}">${Math.round(p * 100)}%</span><div><b>${esc(s.name)}</b><span>${new Date(s.at).toLocaleDateString(undefined, { month: "short", day: "numeric" })} · ${sc.ok} of ${sc.n} right · ${s.state.mode === "test" ? "Test" : "Tutor"}</span></div><a class="btn sm ghost" href="#qs/result/${s.id}">Review</a></li>`; }).join("")}</ul>` : `<div class="qsempty">${qico("challenge")}<span>Exams you finish show up here with your score.</span></div>`)}</div>
    <div class="g5">${qsPanel("qhow", "How exams work", `<ul class="qhowl"><li>${qico("clock")}<span>72 seconds a question, the same pace as the real exams.</span></li><li>${qico("spark")}<span>Each sitting draws a fresh mix spread across every lecture.</span></li><li>${qico("check")}<span>Answers and explanations come at the end, with links to the notes.</span></li><li>${qico("flag")}<span>Questions you'd have to mark yourself are left out.</span></li></ul>`)}</div></div>`);
  qsWireExams(defs);
}

/* ---------- Library: saved sets and recent sittings ---------- */
function qsSetRow(s) {
  const last = s.state && s.state.last, n = s.qids.length;
  return `<div class="qsrow" data-set="${s.id}"><div><b>${esc(s.name)}</b><span>${n} ${n === 1 ? "question" : "questions"}${last ? ` · last ${Math.round((100 * last.ok) / Math.max(1, last.n))}%` : " · not taken yet"}</span></div>
    <span class="qsracts"><button type="button" class="btn sm" data-sa="take">${last ? "Retake" : "Start"}</button>${last ? '<button type="button" class="btn sm ghost" data-sa="missed">Retake missed</button>' : ""}<button type="button" class="ptool" data-sa="del" aria-label="Delete ${esc(s.name)}">Delete</button></span></div>`;
}
function qsSessionRow(s) {
  const r = s.state || {}, sc = r.score || { ok: 0, n: s.qids.length };
  return `<div class="qsrow" data-sess="${s.id}"><div><b>${esc(s.name)}</b><span>${new Date(s.at).toLocaleDateString(undefined, { month: "short", day: "numeric" })} · ${r.mode === "test" ? "Test" : "Tutor"} · ${sc.ok} of ${sc.n} right</span></div>
    <span class="qsracts"><a class="btn sm ghost" href="#qs/result/${s.id}">Review</a><button type="button" class="btn sm" data-sa="retake">Retake</button>${sc.ok < sc.n ? '<button type="button" class="btn sm ghost" data-sa="missed">Retake missed</button>' : ""}</span></div>`;
}
function qsLibrary() {
  const mine = QS.sets.filter((s) => qsCourseOf(s.qids) === qsCo());
  const sets = mine.filter((s) => s.kind !== "session"), sess = mine.filter((s) => s.kind === "session").sort((a, b) => b.at - a.at).slice(0, 30);
  $("#main").innerHTML = qsShell("library", `<div class="qgrid">
    <div class="g6">${qsPanel("", `Saved sets <span class="qcount">${sets.length}</span>`, sets.length ? `<div class="qslist">${sets.map(qsSetRow).join("")}</div>` : `<div class="qsempty">${qico("build")}<span>On Build a set, pick what you want and tap Save as set.</span><a class="btn sm" href="#qs/build">Build a set</a></div>`)}</div>
    <div class="g6">${qsPanel("", `Recent sittings <span class="qcount">${sess.length}</span>`, sess.length ? `<div class="qslist">${sess.map(qsSessionRow).join("")}</div>` : `<div class="qsempty">${qico("lib")}<span>Each set you finish is kept here, so you can review it or take it again.</span></div>`)}</div></div>`, `<a class="btn ghost" href="#qs/build">${qico("build")}New set</a>`);
  qsWireSets();
}
function qsWireSets() {
  document.querySelectorAll("#main [data-set] [data-sa], #main [data-sess] [data-sa]").forEach((b) => (b.onclick = () => {
    const row = b.closest("[data-set], [data-sess]"), id = row.dataset.set || row.dataset.sess, s = QS.sets.find((x) => x.id === id);
    if (!s) return;
    const qs = s.qids.map((q) => QS.byId[q]).filter(Boolean), mode = (s.spec && s.spec.mode) || "tutor", per = (s.spec && s.spec.per) || 0;
    const missedIn = () => {
      if (s.kind === "session") return qs.filter((q) => { const a = s.state.ans && s.state.ans[q.id]; return !a || a.c !== true; });
      return qs.filter((q) => qsLastOk(q.id) !== true);
    };
    if (b.dataset.sa === "take" || b.dataset.sa === "retake") qsStart(s.name, mode === "test" ? qs : qs, { mode, per, set: s.kind === "session" ? s.spec.set : s.id, exam: s.spec && s.spec.exam, spec: s.spec });
    else if (b.dataset.sa === "missed") qsStart(s.name + " · missed", missedIn(), { mode: "tutor", set: s.kind === "session" ? null : s.id });
    else if (b.dataset.sa === "del") { if (confirmDel(b)) { qsDelSet(id); render(); } }
  }));
}
// Two taps to delete: the first turns the button into "Tap again to delete"
function confirmDel(b) {
  if (b.dataset.armed) return true;
  b.dataset.armed = "1";
  b.textContent = "Tap again to delete";
  setTimeout(() => { if (b.isConnected) { delete b.dataset.armed; b.textContent = "Delete"; } }, 3000);
  return false;
}

/* ---------- Stats ---------- */
function qsStatsPage() {
  const S = qsStats(), att = QS.att.filter((a) => QS.byId[a.qid] && QS.byId[a.qid].course === qsCo());
  const total = qsSum(qsCB()), days = 30, now = Date.now(), day0 = new Date(); day0.setHours(0, 0, 0, 0);
  const bins = Array.from({ length: days }, (_, i) => ({ t: +day0 - (days - 1 - i) * DAY, n: 0, ok: 0 }));
  for (const a of att) { const k = Math.floor((a.at - bins[0].t) / DAY); if (k >= 0 && k < days) { bins[k].n++; if (a.correct) bins[k].ok++; } }
  const maxN = Math.max(1, ...bins.map((b) => b.n));
  const dayset = new Set(att.map((a) => new Date(a.at).toDateString()));
  let streak = 0; for (let d = new Date(day0); dayset.has(d.toDateString()); d = new Date(+d - DAY)) streak++;
  const trend0 = `<svg class="qstrend" viewBox="0 0 ${days * 10} 64" preserveAspectRatio="none" role="img" aria-label="Questions answered each day for the last 30 days">${bins.map((b, i) => { const h = (b.n / maxN) * 52; return `<rect x="${i * 10 + 1.5}" y="${60 - h}" width="7" height="${Math.max(h, b.n ? 2 : 0.8)}" rx="1.6" class="${b.n ? (b.ok / b.n >= 0.7 ? "hi" : "lo") : "no"}"><title>${new Date(b.t).toLocaleDateString(undefined, { month: "short", day: "numeric" })}: ${b.n} answered${b.n ? ", " + pct(b.ok / b.n) + " right" : ""}</title></rect>`; }).join("")}</svg>`;
  const row = (label, list, extra = "") => { const s = qsSum(list); const [lv, lt] = qsLevel(s); return `<tr><th scope="row">${label}</th><td>${s.seen}<span>/${s.n}</span></td><td>${s.seen ? pct(s.acc) : "–"}</td><td><span class="qbar"><i style="width:${Math.round(s.acc * 100)}%"></i></span></td><td><i class="sq ${lv}"></i>${lt}</td>${extra}</tr>`; };
  const table = (head, rows) => `<div class="qstable"><table><thead><tr><th scope="col">${head}</th><th scope="col">Tried</th><th scope="col">Right</th><th scope="col"><span class="vh">Accuracy bar</span></th><th scope="col">Level</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  const blocks = qsCourses().filter((c) => c.id === qsCo()).flatMap((c) => c.blocks).filter((b) => qsCB().some((q) => q.block === b.id));
  const bSel = QS.statB && blocks.some((b) => b.id === QS.statB) ? QS.statB : (blocks[0] || {}).id;
  const inB = qsCB().filter((q) => q.block === bSel), bb = qsBlock(bSel);
  const weeks = [...new Set(inB.map(qsWeek))].sort((a, b) => a - b);
  const lecRows = [];
  if (bb && bb.c) for (const u of bb.c.units) for (const l of u.lessons) { const list = inB.filter((q) => q.lec === l.id); if (list.length) lecRows.push([u, l, list]); }
  $("#main").innerHTML = qsShell("stats", `
    <div class="qkpis six">${[[att.length.toLocaleString(), "Answered"], [total.seen ? pct(total.acc) : "–", "Right on latest try"], [total.seen + " of " + total.n, "Questions tried"], [qsSecs(total.ms || 0), "Average per question"], [streak + (streak === 1 ? " day" : " days"), "Streak"], [qsDue().length, "Due for review"]].map(([v, t]) => `<div class="qp qkpi"><span class="qkk">${t}</span><b>${v}</b></div>`).join("")}</div>
    ${qsPanel("", "Last 30 days", qsBars(att, 30, "Answers each day for the last 30 days") + `<p class="legend"><span><i class="sq ok"></i>Right</span><span><i class="sq no"></i>Wrong</span></p>`)}<div class="qgrid">
    ${blocks.length < 2 ? "" : `<div class="g12">${qsPanel("", "By block", table("Block", blocks.map((b) => row(esc(b.title) + (b.sub ? `<small>${esc(b.sub)}</small>` : ""), qsCB().filter((q) => q.block === b.id))).join("")))}</div>`}
    <div class="g6">${qsPanel("", "By kind of question", table("Skill", Object.entries(QS_SKILL).map(([k, t]) => [t, qsCB().filter((q) => q.skill === k)]).filter((x) => x[1].length).map(([t, l]) => row(t, l)).join("")))}</div>
    <div class="g6">${qsPanel("", "By source", table("Source", QS_SRC.map(([k, t, fn]) => [t, qsCB().filter(fn)]).filter((x) => x[1].length).map(([t, l]) => row(t, l)).join("")))}</div>
    <div class="g12">${qsPanel("", blocks.length > 1 ? "Inside a block" : "By week", `
    ${blocks.length > 1 ? `<div class="chips">${blocks.map((b) => `<button type="button" class="chip${b.id === bSel ? " on" : ""}" data-sb="${b.id}">${esc(b.title)}</button>`).join("")}</div>` : ""}
    ${table("Week", weeks.map((w) => row("Week " + w, inB.filter((q) => qsWeek(q) === w))).join(""))}
    ${lecRows.length ? `<h3 class="qsh3">Familiarity by lecture</h3><p class="legend">${[["mastered", "Mastered"], ["proficient", "Proficient"], ["familiar", "Familiar"], ["attempted", "Attempted"], ["notstarted", "Not started"]].map(([k, t]) => `<span><i class="sq ${k}"></i>${t}</span>`).join("")}</p>
      <div class="qsfam">${lecRows.map(([u, l, list]) => { const s = qsSum(list), [lv, lt] = qsLevel(s); return `<button type="button" class="qsfl" data-fl="${l.id}" title="${esc(l.title)}: ${lt}, ${s.seen} of ${s.n} tried"><i class="sq ${lv}"></i><span>${esc(l.title)}</span><em>${s.seen ? pct(s.acc) : s.n + " q"}</em></button>`; }).join("")}</div>` : `<p class="note">These questions aren't linked to lectures yet${bb && !bb.c ? `, because ${esc(bb.title)} has no notes in Gamma` : ""}.</p>`}`)}</div></div>`);
  document.querySelectorAll("#main [data-sb]").forEach((b) => (b.onclick = () => { QS.statB = b.dataset.sb; qsStatsPage(); qsWireTabs(); }));
  document.querySelectorAll("#main [data-fl]").forEach((b) => (b.onclick = () => { const list = QS.bank.filter((q) => q.lec === b.dataset.fl); qsStart((qsLec(b.dataset.fl) || { l: { title: "Lecture" } }).l.title, shuffle(list).slice(0, 15), { mode: "tutor" }); }));
}

/* ---------- Answering ---------- */
let QS_TIMER = null, QS_T0 = 0;
function qsRunPage(id) {
  const run = qsRun(id);
  if (!run) { $("#main").innerHTML = `<div class="qs"><section class="qslock"><div><h2>That set isn't here</h2><p>It may have been started on another device or browser.</p><p class="qsacts"><a class="btn" href="#qs">Back to the Question Suite</a></p></div></section></div>`; return; }
  if (run.done) return go("#qs/result/" + run.id);
  const qs = run.qids.map((x) => QS.byId[x]).filter(Boolean);
  if (!qs.length) { $("#main").innerHTML = `<div class="qs"><section class="qslock"><div><h2>These questions aren't available</h2><p class="qsacts"><a class="btn" href="#qs">Back to the Question Suite</a></p></div></section></div>`; return; }
  run.i = Math.max(0, Math.min(run.i, qs.length - 1));
  const q = qs[run.i], a = run.ans[q.id] || (run.ans[q.id] = { p: [], c: null, ms: 0, shown: false }), test = run.mode === "test";
  const locked = !test && (a.shown || a.c != null);
  const many = q.kind === "many", self = q.kind === "self";
  const flagged = !!(QS.marks[q.id] && QS.marks[q.id].flag);
  const answered = (x) => { const r = run.ans[x.id]; return r && (r.p.length || r.c != null); };
  const nav = qs.map((x, i) => { const r = run.ans[x.id]; const st = i === run.i ? "on" : !test && r && r.c === true ? "ok" : !test && r && r.c === false ? "bad" : answered(x) ? "done" : ""; return `<button type="button" class="qn ${st}${run.flags[x.id] ? " fl" : ""}" data-go="${i}" aria-label="Question ${i + 1}${answered(x) ? ", answered" : ""}">${i + 1}</button>`; }).join("");
  const optHTML = q.opts.map((o) => {
    const on = a.p.includes(o.k), right = (q.ans || []).includes(o.k);
    const cls = locked && !self ? (right ? " right" : on ? " wrong" : " dim") : on ? " on" : "";
    const x = (a.x || []).includes(o.k) && !(locked && right);
    return `<div class="qorow${x ? " struck" : ""}"><button type="button" class="qopt${cls}${x ? " struck" : ""}" data-o="${esc(o.k)}" aria-pressed="${on}" ${locked || self ? "disabled" : ""}><b>${esc(o.k)}</b><span>${esc(o.t)}</span>${locked && !self && right ? ico("check", "qok") : ""}</button>${self || locked ? "" : `<button type="button" class="qx" data-x="${esc(o.k)}" aria-pressed="${x}" aria-label="${x ? "Put back" : "Rule out"} ${esc(o.k)}" title="${x ? "Put it back" : "Rule it out (or right-click, or long-press the answer)"}">${qico("strike")}</button>`}</div>`;
  }).join("");
  const L = q.lec && qsLec(q.lec), secT = L && q.secI != null && L.l ? qsSecTitle(q) : "";
  const fb = (locked || (self && a.shown)) ? `<div class="qfb ${self ? "self" : a.c ? "ok" : "bad"}">
      ${self ? `<p class="qfbh">Answer</p><p>${esc(q.key)}</p>${a.c == null ? `<p class="qsacts"><button type="button" class="btn" data-self="1">I got it right</button><button type="button" class="btn ghost" data-self="0">I got it wrong</button></p>` : `<p class="qfbh">${a.c ? "You marked it right" : "You marked it wrong"}</p>`}`
        : `<p class="qfbh">${a.c ? "Correct" : `Not quite. The answer is ${esc((q.ans || []).join(", "))}.`}</p>${q.exp ? `<p>${esc(q.exp)}</p>` : `<p class="note">No explanation came with this question.</p>`}`}
      ${qsNotesLink(q)}<p class="qsrc">${esc(qsSrcName(q))}</p></div>` : "";
  const timeLeft = test && run.per ? Math.max(0, run.per * qs.length * 1000 - run.el) : 0;
  $("#main").innerHTML = `<div class="qs qrun">
    <header class="qrhead"><a class="ptool" href="#qs">${ico("back")}Suite</a><div class="qrt"><b>${esc(run.name)}</b><span>${test ? "Test" : "Tutor"} mode · question ${run.i + 1} of ${qs.length}</span></div>
      ${test && run.per ? `<span class="qtimer${timeLeft < 60000 ? " low" : ""}" id="qtimer">${qico("clock")}<span>${qsClock(timeLeft)}</span></span>` : ""}</header>
    <div class="qrmeter"><i style="width:${Math.round((100 * qs.filter(answered).length) / qs.length)}%"></i></div>
    <article class="qcard2">
      <p class="qmeta"><span>${esc(qsBlockName(q.block))}${qsWeek(q) ? " · Week " + qsWeek(q) : ""}</span><span>${esc(QS_SKILL[q.skill] || "")}</span>
        <button type="button" class="ptool qflag${flagged ? " on" : ""}" id="qflag" aria-pressed="${flagged}">${qico("flag")}${flagged ? "Flagged" : "Flag"}</button></p>
      ${q.lead ? `<p class="qlead">${esc(q.lead)}</p>` : ""}
      <p class="qstem">${esc(q.stem)}</p>
      ${many ? `<p class="qhint">Select all that apply${(q.ans || []).length ? ` (${q.ans.length})` : ""}.</p>` : self ? `<p class="qhint">Work out your answer, then show it and mark yourself.</p>` : ""}
      <div class="qopts">${optHTML}</div>
      ${fb}
    </article>
    <div class="qrbar">
      <button type="button" class="btn ghost" id="qprev" ${run.i ? "" : "disabled"}>${ico("back")}Previous</button>
      ${self && !a.shown ? `<button type="button" class="btn" id="qshow">Show answer</button>` : !test && !locked && !self ? `<button type="button" class="btn" id="qcheck" ${a.p.length ? "" : "disabled"}>Check</button>` : run.i < qs.length - 1 ? `<button type="button" class="btn" id="qnext">Next${ico("chev")}</button>` : `<button type="button" class="btn" id="qdone">${test ? "Finish test" : "See results"}</button>`}
      ${test && run.i < qs.length - 1 ? `<button type="button" class="btn ghost" id="qend">Finish test</button>` : ""}
    </div>
    <details class="qnav"><summary>All ${qs.length} questions</summary><div class="qngrid">${nav}</div></details>
  </div>`;
  const save = () => { run.at = Date.now(); qsRunSave(run); };
  const tick = () => { const now = Date.now(); a.ms += now - QS_T0; run.el += now - QS_T0; QS_T0 = now; };
  const goI = (i) => { tick(); run.i = i; save(); qsRunPage(run.id); };
  clearInterval(QS_TIMER);
  QS_T0 = Date.now();
  if (test && run.per) QS_TIMER = setInterval(() => {
    const el = $("#qtimer");
    if (!el || hashParts()[1] !== "run") return clearInterval(QS_TIMER);
    tick(); save();
    const left = Math.max(0, run.per * qs.length * 1000 - run.el);
    el.lastChild.textContent = qsClock(left);
    el.classList.toggle("low", left < 60000);
    if (!left) { clearInterval(QS_TIMER); qsToast("Time's up."); qsFinish(run); go("#qs/result/" + run.id); }
  }, 1000);
  // Rule out an answer: the strike button beside it, a right-click, or a long press on it. Picking a ruled-out answer puts it back.
  const strike = (k) => { a.x = a.x || []; a.x = a.x.includes(k) ? a.x.filter((y) => y !== k) : [...a.x, k]; if (a.x.includes(k) && a.p.includes(k) && !locked) { a.p = a.p.filter((y) => y !== k); if (test) a.c = a.p.length ? qsGrade(q, a.p) : null; } tick(); save(); qsRunPage(run.id); };
  document.querySelectorAll("#main .qopt").forEach((b) => {
    let lp = 0, fired = false;
    b.onclick = (e) => {
      if (fired) { fired = false; e.preventDefault(); return; }
      const k = b.dataset.o;
      if (a.x && a.x.includes(k)) a.x = a.x.filter((y) => y !== k);
      if (many) a.p = a.p.includes(k) ? a.p.filter((x) => x !== k) : [...a.p, k];
      else a.p = [k];
      if (test) a.c = qsGrade(q, a.p);
      tick(); save(); qsRunPage(run.id);
    };
    if (locked || self) return;
    b.oncontextmenu = (e) => { e.preventDefault(); strike(b.dataset.o); };
    b.addEventListener("touchstart", () => { fired = false; clearTimeout(lp); lp = setTimeout(() => { fired = true; if (navigator.vibrate) navigator.vibrate(12); strike(b.dataset.o); }, 480); }, { passive: true });
    ["touchend", "touchmove", "touchcancel"].forEach((t) => b.addEventListener(t, () => clearTimeout(lp), { passive: true }));
  });
  document.querySelectorAll("#main .qx").forEach((b) => (b.onclick = () => strike(b.dataset.x)));
  const check = $("#qcheck");
  if (check) check.onclick = () => { tick(); a.c = qsGrade(q, a.p); a.shown = true; qsLog(q, a, run); save(); qsRunPage(run.id); };
  const show = $("#qshow");
  if (show) show.onclick = () => { tick(); a.shown = true; save(); qsRunPage(run.id); };
  document.querySelectorAll("#main [data-self]").forEach((b) => (b.onclick = () => { a.c = b.dataset.self === "1"; if (!test) qsLog(q, a, run); save(); qsRunPage(run.id); }));
  if ($("#qprev")) $("#qprev").onclick = () => goI(run.i - 1);
  if ($("#qnext")) $("#qnext").onclick = () => goI(run.i + 1);
  const done = () => {
    tick();
    const left = qs.filter((x) => !answered(x)).length;
    if (test && left && !$("#qdone").dataset.armed && !($("#qend") && $("#qend").dataset.armed)) {
      const b = $("#qend") || $("#qdone");
      b.dataset.armed = "1"; b.textContent = `${left} unanswered. Tap again to finish`;
      return;
    }
    clearInterval(QS_TIMER);
    qsFinish(run);
    go("#qs/result/" + run.id);
  };
  if ($("#qdone")) $("#qdone").onclick = done;
  if ($("#qend")) $("#qend").onclick = () => { const b = $("#qend"); const left = qs.filter((x) => !answered(x)).length; if (left && !b.dataset.armed) { b.dataset.armed = "1"; b.textContent = `${left} unanswered. Tap again to finish`; return; } clearInterval(QS_TIMER); tick(); qsFinish(run); go("#qs/result/" + run.id); };
  document.querySelectorAll("#main [data-go]").forEach((b) => (b.onclick = () => goI(+b.dataset.go)));
  $("#qflag").onclick = () => { const f = !(QS.marks[q.id] && QS.marks[q.id].flag); qsMark(q.id, f); run.flags[q.id] = f; save(); qsRunPage(run.id); };
}
const qsClock = (ms) => { const s = Math.ceil(ms / 1000); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
document.addEventListener("keydown", (e) => {
  if (hashParts()[0] !== "qs" || hashParts()[1] !== "run" || (e.target.closest && e.target.closest("input, textarea, select"))) return;
  const k = e.key.toUpperCase();
  const o = document.querySelector(`#main .qopt[data-o="${/^[1-9]$/.test(k) ? String.fromCharCode(64 + +k) : k}"]:not([disabled])`);
  if (o && /^[A-J1-9]$/.test(k)) { e.preventDefault(); return o.click(); }
  if (e.key === "Enter") { const b = $("#qcheck:not([disabled])") || $("#qshow") || $("#qnext") || $("#qdone"); if (b) { e.preventDefault(); b.click(); } }
  else if (e.key === "ArrowRight" && $("#qnext")) $("#qnext").click();
  else if (e.key === "ArrowLeft" && $("#qprev") && !$("#qprev").disabled) $("#qprev").click();
});
function qsSecTitle(q) {
  if (q.secT) return q.secT;
  const L = qsLec(q.lec);
  if (!L) return "";
  const M = typeof MED !== "undefined" && MED[L.c.id];
  const s = M && M.BK ? (M.BK.weeks.flatMap((w) => w.groups.flatMap((g) => g.lectures)).find((l) => l.id === q.lec) || { secs: [] }).secs[q.secI] : null;
  return s ? s.t : "";
}
function qsNotesLink(q) {
  const L = q.lec && qsLec(q.lec);
  if (!L) return "";
  const st = qsSecTitle(q);
  return `<p class="qnotes"><a href="${itemHref(L.c, L.u, L.l, 0)}" data-jl="${esc(q.lec)}" data-jk="${q.secI == null ? "" : q.secI}">${ico("notes")}<span>In the notes: <b>${esc(L.l.title)}</b>${st ? " › " + esc(st) : ""}</span></a></p>`;
}
document.addEventListener("click", (e) => {
  const a = e.target.closest && e.target.closest("a[data-jl]");
  if (a && a.dataset.jk !== "") window.GM_JUMP = { l: a.dataset.jl, k: +a.dataset.jk };
});
const qsSrcName = (q) => [QS_BANKNAME[q.src] || q.src, QS_SECNAME[q.sec] || ""].filter(Boolean).join(", ") + (q.also && q.also.length ? " (also in " + q.also.map((x) => QS_BANKNAME[x] || x).join(", ") + ")" : "");

/* ---------- Results and review ---------- */
function qsResultPage(id) {
  const run = qsRun(id);
  if (!run) return qsRunPage(id);
  const qs = run.qids.map((x) => QS.byId[x]).filter(Boolean);
  const sc = run.score || { ok: 0, n: qs.length };
  const p = sc.n ? sc.ok / sc.n : 0, ms = qs.reduce((t, q) => t + ((run.ans[q.id] || {}).ms || 0), 0);
  const filt = QS.resF || "all";
  const show = qs.filter((q) => { const a = run.ans[q.id]; return filt === "all" || (filt === "missed" ? !(a && a.c) : !!(run.flags[q.id])); });
  $("#main").innerHTML = `<div class="qs qres">
    <header class="qrhead"><a class="ptool" href="#qs">${ico("back")}Suite</a><div class="qrt"><b>${esc(run.name)}</b><span>${run.mode === "test" ? "Test" : "Tutor"} mode · ${new Date(run.at).toLocaleDateString(undefined, { month: "short", day: "numeric" })}</span></div></header>
    <section class="qscore">${qsRing(p, `${Math.round(p * 100)}% right`, "big")}<div><b>${sc.ok} of ${sc.n} right</b><span>${qsSecs(sc.n ? ms / sc.n : 0)} a question on average${sc.n - (sc.ans || 0) > 0 ? ` · ${sc.n - (sc.ans || 0)} left blank` : ""}</span>
      <p class="qsacts"><button type="button" class="btn" data-ra="again">Take it again</button>${sc.ok < sc.n ? '<button type="button" class="btn ghost" data-ra="missed">Retake missed</button>' : ""}${run.set ? "" : '<button type="button" class="btn ghost" data-ra="save">Save as set</button>'}</p></div></section>
    <div class="chips">${[["all", "All " + qs.length], ["missed", "Missed " + (sc.n - sc.ok)], ["flagged", "Flagged " + Object.values(run.flags).filter(Boolean).length]].map(([k, t]) => `<button type="button" class="chip${filt === k ? " on" : ""}" data-rf="${k}">${t}</button>`).join("")}</div>
    <ol class="qrev">${show.map((q) => { const a = run.ans[q.id] || { p: [] }, i = qs.indexOf(q); return `<li class="${a.c ? "ok" : "bad"}"><details><summary><span class="qrn">${i + 1}</span><span class="qrs">${esc(q.stem)}</span>${a.c ? ico("check", "qok") : ico("close", "qno")}</summary>
      <div class="qrb">${q.lead ? `<p class="qlead">${esc(q.lead)}</p>` : ""}<p class="qstem">${esc(q.stem)}</p>
      <ul class="qrol">${q.opts.map((o) => `<li class="${(q.ans || []).includes(o.k) ? "right" : a.p.includes(o.k) ? "wrong" : ""}"><b>${esc(o.k)}</b> ${esc(o.t)}${a.p.includes(o.k) ? ' <em>your answer</em>' : ""}</li>`).join("")}</ul>
      ${q.kind === "self" ? `<p class="qfbh">Answer</p><p>${esc(q.key)}</p>` : `<p class="qfbh">Answer: ${esc((q.ans || []).join(", "))}</p>${q.exp ? `<p>${esc(q.exp)}</p>` : ""}`}${qsNotesLink(q)}<p class="qsrc">${esc(qsSrcName(q))}</p></div></details></li>`; }).join("")}</ol></div>`;
  document.querySelectorAll("#main [data-rf]").forEach((b) => (b.onclick = () => { QS.resF = b.dataset.rf; qsResultPage(id); }));
  document.querySelectorAll("#main [data-ra]").forEach((b) => (b.onclick = () => {
    if (b.dataset.ra === "again") qsStart(run.name, run.mode === "test" ? shuffle(qs) : qs, { mode: run.mode, per: run.per, set: run.set, exam: run.exam, spec: run.spec });
    else if (b.dataset.ra === "missed") qsStart(run.name + " · missed", qs.filter((q) => !(run.ans[q.id] && run.ans[q.id].c)), { mode: "tutor", set: run.set });
    else qsNameSet(run.name, (name) => { qsSaveSet({ id: qsUUID(), name, kind: "set", spec: Object.assign({}, run.spec, { mode: run.mode, per: run.per }), qids: run.qids, state: { last: sc, lastAt: run.at, runs: 1 }, made: Date.now() }); qsToast(`Saved “${name}” to your Library.`); });
  }));
}
window.addEventListener("hashchange", () => { QS.resF = "all"; if (!(hashParts()[0] === "qs" && hashParts()[1] === "run")) clearInterval(QS_TIMER); });

/* ---------- Quiz me: a button on every notes section that has questions ---------- */
function qsSecIndex() {
  if (QS.secIdx && QS.secIdx.n === QS.bank.length) return QS.secIdx;
  const m = { n: QS.bank.length };
  for (const q of QS.bank) if (q.lec && q.secI != null) { const k = q.lec + "|" + q.secI; m[k] = (m[k] || 0) + 1; }
  return (QS.secIdx = m);
}
function qsDecorate() {
  if (QS.state !== "ready") return;
  const idx = qsSecIndex();
  document.querySelectorAll("#main .sec[data-lid][data-k] .secft").forEach((ft) => {
    if (ft.querySelector(".qzb")) return;
    const sec = ft.closest(".sec"), n = idx[sec.dataset.lid + "|" + sec.dataset.k];
    if (!n) return;
    ft.insertAdjacentHTML("beforeend", `<button type="button" class="qzb" data-qz="${esc(sec.dataset.lid)}|${sec.dataset.k}" title="Practise the ${n} ${n === 1 ? "question" : "questions"} on this section">${qico("suite")}<span>Quiz me</span><i>${n}</i></button>`);
  });
}
document.addEventListener("click", (e) => {
  const b = e.target.closest && e.target.closest("[data-qz]");
  if (!b) return;
  e.preventDefault();
  e.stopPropagation();
  const [lec, k] = b.dataset.qz.split("|"), sec = b.closest(".sec"), t = sec && sec.querySelector("h3") ? sec.querySelector("h3").textContent : "";
  qsStart(t || "Quiz", shuffle(qsMatch({ sec: [lec, +k] })), { mode: "tutor", spec: { quiz: true } });
}, true);
// The notes draw themselves after the page (each block loads on demand), so watch for sections appearing
(() => {
  let t = 0;
  const mo = new MutationObserver(() => { clearTimeout(t); t = setTimeout(qsDecorate, 60); });
  const start = () => { const m = $("#main"); if (m) mo.observe(m, { childList: true, subtree: true }); };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", start) : start();
})();
// A preview build has its sample to hand; the live site loads questions once the account is ready (qsOnAcct)
if (QS_DEMO) qsEnsure();
