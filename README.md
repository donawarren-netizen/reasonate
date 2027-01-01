# Reasonate website (Quarto)

- `index.qmd` is the home page; each lesson is one file in `moves/`.
- A map is a plain list inside `::: {.board}`. Start each line with `Q:`, `PRO:` or `CON:`.
  The colors, pillars and speech bubbles follow automatically.
- `|` puts the next note to the right (a bridge); `below right` hangs a row under the right-hand note.
  All the options are listed at the top of `assets/reasonate.lua`.
- `::: {.ask answer="support"}` makes a guess-first question. `::: {.puzzle}` makes a puzzle:
  list the answer top to bottom, then decoys as `- extra PRO: ...`.
- The four-box chart on the home page and in Combining Moves is one file, `assets/_four-moves.qmd`.
- `summary.qmd` is "Reasonate at a glance." The complete book is built from it and the lessons by
  `tools/make-book.ts`; to add a lesson, add it there, in `_quarto.yml` (the side list) and in `index.qmd`.
- `reminder-cards.qmd` makes the printable reminder cards. Edit the words at the top of the file.
- "Why Reasonate?" is in two places, `index.qmd` (as cards) and `summary.qmd`. Change the wording in both.
- On the at-a-glance page, `{.fold}` after a `##` heading makes that section open and close on the website
  (the PDFs always show everything).
- `quarto preview` shows the site; `quarto render` builds it into `_site/`, including a PDF of each lesson.
- `editor/` is the Reasonate map editor, a modified version of Because by Simon Cullen (MIT License).
  It's one file, built from the source code in `editor-source/` (see the README there).

## Publishing

Every commit to `main` rebuilds the site and publishes it at <https://letsreasonate.org/>
(see `.github/workflows/build.yml`). To change a lesson, edit its file in `moves/` and commit.
