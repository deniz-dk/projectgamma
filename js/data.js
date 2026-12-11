/* ============================================================
   PROJECT GAMMA: the course catalogue.
   Organised the way Khan Academy organises its classes:
     subject  >  course  >  unit  >  lesson  >  items (video, article, practice)
   plus a quiz after every few lessons, a unit test at the end of each unit,
   and a course challenge that covers the whole course.

   Right now every course is an empty frame: titles are placeholders and nothing has
   content yet. To fill a course in, replace its frame with real titles and add `body`
   text to its items; the pages already know how to show them.
   ============================================================ */

// Builds one empty course: `units` units, each with `lessons` lessons of a few items each.
function gmFrame(id, subject, n, units = 4, lessons = 3) {
  const course = { id, subject, title: `Course ${n}`, icon: n, units: [] };
  for (let u = 1; u <= units; u++) {
    const unit = { n: u, title: "Unit title", lessons: [], quizzes: [] };
    for (let l = 1; l <= lessons; l++) {
      unit.lessons.push({
        n: l,
        title: "Lesson title",
        items: [
          { kind: "video", title: "Video title" },
          { kind: "article", title: "Article title" },
          { kind: "video", title: "Video title" },
          { kind: "article", title: "Lesson summary" },
          { kind: "practice", title: "Practice title" },
        ],
      });
      if (l % 2 === 0) unit.quizzes.push({ n: unit.quizzes.length + 1, after: l }); // a quiz after every two lessons
    }
    course.units.push(unit);
  }
  return course;
}

const GM_SUBJECTS = [
  { id: "subject-1", title: "Subject one", courses: [gmFrame("course-1", "subject-1", 1, 5, 3), gmFrame("course-2", "subject-1", 2, 4, 3), gmFrame("course-3", "subject-1", 3, 3, 2)] },
  { id: "subject-2", title: "Subject two", courses: [gmFrame("course-4", "subject-2", 4, 4, 3), gmFrame("course-5", "subject-2", 5, 6, 2)] },
  { id: "subject-3", title: "Subject three", courses: [gmFrame("course-6", "subject-3", 6, 4, 3), gmFrame("course-7", "subject-3", 7, 3, 3), gmFrame("course-8", "subject-3", 8, 5, 2)] },
];
