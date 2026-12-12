# Project Gamma

Project Gamma, a sister site to Project Infrared and Project UltraViolet.

- **Layout:** organised the way Khan Academy organises classes: Subject › Course › Unit › Lesson › items (video, article, practice), with quizzes after lessons, a unit test per unit and a course challenge per course.
- **Look:** Project Infrared's design and button animations, in a neon yellow-green → green → teal scheme, with the "Ga" ring logo.
- **Content:** MedNotes' Foundations of Medicine Blocks 1 to 4 (subject = Foundations of Medicine, course = block, unit = week, lesson = lecture). Copied in with `node tools/import_mednotes.js /path/to/mednotes`. Slide pictures added on top of those notes, and visuals hidden from them, live in `overlay/med/` (see CLAUDE.md).

## Build

```
python3 build.py        # writes deploy/
```

For now the site lives on GitHub only. `netlify.toml` is ready for when it's linked to Netlify.
