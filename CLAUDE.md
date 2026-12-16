# Project Gamma: notes for Claude

Single-page static site, built by `python3 build.py` into `deploy/`. No framework, no npm.
Live on GitHub Pages (public repo, deniz-dk.github.io/projectgamma), published by .github/workflows/pages.yml on every push to main. Not on Netlify.

## Layout
- `src/template.html`: page shell. `{{CSS}}`, `{{JS}}`, `{{SITE}}`, `{{LOGO..}}` are filled by build.py.
- `css/base.css`: Infrared-derived base (buttons, cards, tabs, glow/sheen hover, dark mode). Colour tokens live at the top (`--gm-*`).
- `css/nav.css`: getting around: the dark top bar, the Explore two-pane menu (a drill-down sheet on phones), the search finder, the in-course map (a swipe strip on phones), subject pages and home subject tiles.
- `css/gamma.css`: Khan-style page layouts (course menu, mastery grid, unit cards, lesson player, quizzes/tests).
- `css/med.css`: MedNotes' own stylesheet for the notes, scoped under `.med`, with a token block at the top that maps its colours to Gamma's.
- `js/data.js`: the course tree, built from `GM_MED_CATALOG`. Mapping: subject = MedNotes course (Foundations of Medicine), course = block, unit = week, lesson = lecture, and a lecture is just its `notes` for now (flashcards and rapid review were taken out; more can come later). Each week ends in its study sheet; each block has flowcharts (in place of Khan's course challenge) and a glossary.
- `js/med.js`: loads a block's notes on demand (`med/<block>/bundle.js`), and draws notes, flowcharts, study sheets, glossary popovers and the picture viewer. Every section ends in two buttons (`secHTML`): Mark reviewed, and Add to review sheet. The review-sheet picks live beside the ticks in the same block state (`pin`, times in `pt`), set through `medMark`, and `medSheetList` gathers them for the course review sheet (`#subject/<id>/review`, drawn by `medSheetBody`; its card sits on the course page). Each section's Review tick: progress is the share of sections ticked (lecture, week and block), kept in localStorage (`gm-med-<block>`, `{rev: {lectureId: [bool...]}}`).
- `content/med/`: written by `node tools/import_mednotes.js /path/to/mednotes` from the MedNotes repo (every live block). Re-run it when MedNotes changes; never edit these files by hand. build.py copies each block folder to `deploy/med/`.
- `overlay/med/<block>/`: Gamma's own changes on top of the imported notes, which survive a re-import. `picks.json` (hand-written) lists slide pictures to add to sections (lecture id, section title, slide PDF, page, crop, caption), sections whose old figures to replace, and visual ids to hide. `python3 tools/overlay_figs.py /path/to/slides fom-block-3` renders the pictures into `img/` and writes `overlay.json`. build.py checks every lecture, section and visual id with `tools/check_overlay.js` (the build stops on a bad name), copies `img/` into the block and puts the overlay in front of its bundle.js; js/med.js `medOverlay` applies it.
- `js/core.js`: helpers, icons, top bar (Explore menu, search finder, Resume), course map, router (hash routes `#course/<id>/unit-<n>/lesson-<n>/<item>`), theme.
- `js/pages.js`: one renderer per page (home, subject and its review sheet, course, unit, item player, study sheet, flowcharts, glossary, about, login). The home page pitches it as Schulich MD notes.. Courses that aren't MedNotes blocks still get Khan's quiz/test/challenge pages.
- `js/acct.js`: accounts, shared with Project Infrared and Project UltraViolet (one Supabase project, Infrared's). `#login` and its steps (`#login/signup`, `/forgot`, `/join` for an account made on a sister site, `/password`), and `#account`. Signed in, each block's ticks and the notes settings are also saved to `gamma.progress` (one row per block, `set` for settings); `medSave` and `medSetSave` call `gaQueue`. Each tick carries when it changed (`t[lectureId][i]`, ms; settings carry `MEDSET.t`), and `gaMerge` keeps the newer change section by section (ticks and review-sheet picks alike), so an open tab on another device can't wipe newer ticks. Saves read, merge, then write; pending keys stay in `gm-dirty` until saved, so a refresh never drops them; an open tab pulls again on focus and every minute while visible.
- `js/tabs.js`: sliding tab indicator + swipe, same code as Infrared/UltraViolet.
- `tools/make_brand.py`: regenerates the Ga logo path and PNG icons (`python3 tools/make_brand.py [Archivo-SemiExpanded-800.ttf]`).

## Rules
- There is no all-courses Explore page any more (`#explore` forwards to the course page or home), and nothing links to it. The top bar's Explore menu stays. A block page opens with a big Course button back to its course page (`.bcourse`).
- No always-on sidebar. Site-wide navigation lives in the top bar; the side panel appears only inside a course and changes with where you are.
- For the notes, reading speed comes first. A block is one compact page: every week and lecture in order, with week chips that jump down the page (a week's own address opens the same page at that week). Inside a block the side panel is the block outline (current lecture opens to its sections); on phones it is a drawer opened from the lecture bar. The lecture bar's previous/next run straight through the whole block, lectures then each week's study sheet (`medSeq` in core.js). Keep extras off these pages.
- Keep the hierarchy Khan-like: Subject › Course › Unit › Lesson (for the notes: Subject › Block › Week › Lecture).
- The Explore menu is drawn once per open; hovering a subject only swaps the courses pane, and keeps a fixed height. Don't re-render the whole menu on hover.
- Text on neon fills uses `--gm-on` (dark), never white. The one exception is the book icon on course tiles (`.cicon`), which is white with a soft shadow at Nali's request.
- Hover and tap behaviour must match the sister sites (scale 1.04 buttons, gradient fill + glow on cards/nav, tap-to-raise on touch).
- Never commit secrets.
