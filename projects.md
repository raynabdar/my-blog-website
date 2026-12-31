# Projects

Add or edit projects below using `## Project Name` blocks.
The homepage `projects` section, popup modal, and `/projects` page read directly from this file.

- Add `live:` only if the project has a live website — otherwise omit it (no button is shown).
- Add `repo:` only if the project has a GitHub repository — otherwise omit it (no button is shown).
- Allowed `pattern:` values: `nodes`, `wave`, `grid`, `matrix`, `orbit`, `bars`.

---

## Keybird
- id: keybird
- pattern: nodes
- short: Built on one.js. In testing.
- long: Built on one.js. In testing.
- repo: https://github.com/raynabdar/keybird

## Splice
- id: splice
- pattern: wave

## Blayer
- id: blayer
- pattern: grid

## Blurp
- id: blurp
- pattern: matrix

## Bubble
- id: bubble
- pattern: orbit

## XO Blocker
- id: xo-blocker
- pattern: bars

---

## How to Upload a New Project

Copy an existing project block above the `---` separator and push to GitHub. Give it a unique heading and `id`, then fill in `badge`, `pattern`, `tags`, `short`, and `long`.

Leave out `live:` or `repo:` whenever a project does not have one — the popup automatically hides missing buttons.
