# Project Gamma: notes for Claude

Single-page static site, built by `python3 build.py` into `deploy/` (Netlify publishes that folder). No framework, no npm.

## Layout
- `src/template.html`: page shell. `{{CSS}}`, `{{JS}}`, `{{SITE}}`, `{{LOGO..}}` are filled by build.py.
- `css/base.css`: Infrared-derived frame (sidebar, buttons, cards, tabs, glow/sheen hover, dark mode, mobile drawer). Colour tokens live at the top (`--gm-*`).
- `css/gamma.css`: Khan-style page layouts (course menu, mastery grid, unit cards, lesson player, quizzes/tests).
- `js/data.js`: the course tree. Replace the `gmFrame(...)` placeholders with real courses to fill the site. Shape: subject → courses → units → lessons → items (`video` | `article` | `practice`), plus `quizzes` per unit.
- `js/core.js`: helpers, icons, sidebar, router (hash routes `#course/<id>/unit-<n>/lesson-<n>/<item>`), theme.
- `js/pages.js`: one renderer per page (home, explore, course, unit, item player, quiz/test/challenge, about, login).
- `js/tabs.js`: sliding tab indicator + swipe, same code as Infrared/UltraViolet.
- `tools/make_brand.py`: regenerates the Gm logo path and PNG icons (`python3 tools/make_brand.py [Archivo-800.ttf]`).

## Rules
- Keep the hierarchy Khan-like: Subject › Course › Unit › Lesson.
- Text on neon fills uses `--gm-on` (dark), never white.
- Hover and tap behaviour must match the sister sites (scale 1.04 buttons, gradient fill + glow on cards/nav, tap-to-raise on touch).
- Never commit secrets.
