/* ============================================================
   PROJECT GAMMA: the course catalogue.
   Organised the way Khan Academy organises its classes:
     subject  >  course  >  unit  >  lesson  >  steps
   The courses so far are MedNotes' Foundations of Medicine blocks, mapped like this:
     subject = a MedNotes course (Foundations of Medicine)
     course  = a block (Blocks 1 to 4)
     unit    = a week (Week 9), ending in that week's study sheet
     lesson  = a lecture, with its steps: Notes, Flowcharts (if any), Rapid review, Flashcards
   and each course has its flowcharts (in place of Khan's course challenge) and a glossary.

   GM_MED_CATALOG is written into the page by build.py from content/med/catalog.json,
   which tools/import_mednotes.js makes. The notes themselves load per block (see med.js).
   ============================================================ */
const GM_SUBJECTS = (typeof GM_MED_CATALOG !== "undefined" ? GM_MED_CATALOG.subjects : []).map((s) => ({
  id: s.id,
  title: s.title,
  short: s.short,
  blurb: s.courses.length ? s.blurb : "",
  courses: s.courses.map((c) => ({
    id: c.id,
    subject: s.id,
    kind: "med",
    title: c.title,
    sub: c.sub,
    weeks: c.weeks,
    icon: c.icon,
    charts: c.charts || [],
    gloss: c.gloss || 0,
    units: c.units.map((u) => ({
      n: u.n,
      wk: u.wk,
      label: `Week ${u.wk}`,
      title: u.title,
      blurb: u.blurb,
      sheet: !!u.sheet,
      groups: u.groups.map((g) => g.name),
      quizzes: [],
      lessons: u.groups.flatMap((g) => g.lessons.map((l) => ({
        ...l,
        group: g.name,
        items: [
          { kind: "notes", title: "Notes" },
          ...(l.charts.length ? [{ kind: "flow", title: l.charts.length === 1 ? "Flowchart" : `Flowcharts (${l.charts.length})` }] : []),
          { kind: "review", title: "Rapid review" },
          { kind: "cards", title: `Flashcards (${l.ncards})` },
        ],
      }))).map((l, i) => ({ ...l, n: i + 1 })),
    })),
  })),
}));
