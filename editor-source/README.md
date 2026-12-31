# Reasonate map editor: source code

A modified version of [Because](https://github.com/symonh/because) by Simon Cullen
(MIT License, see `LICENSE` and `THIRD-PARTY-NOTICES.md`) for playing
[Reasonate](https://donawarren-netizen.github.io/reasonate/). It's based on Because as of
December 30, 2026 (commit `33290da`). Because's own website, tests and hosting files are left out.

The website doesn't use this folder directly. It uses `editor/index.html`, a single file built from here.

- Three kinds of box, Question / Pro / Con, told apart by letter and color.
- One neutral link. Below a claim: same team supports, other team objects. To
  the right of a support or objection: same team builds the bridge, other team breaks it.
- The rules are in `app/js/reasonate.js`, the look is in `app/css/reasonate.css`, the welcome box is in
  `app/js/intro.js`, and the cats example is in `app/js/example.js`.
- No analytics, Google Drive or OneDrive.

## Making a change

1. Edit the files in `app/`.
2. In this folder, run `npm install --no-save esbuild`, then `node build-single.mjs`.
3. Copy the new `reasonate-site.html` over `../editor/index.html`, and commit.

`reasonate.html`, also made in step 2, is the same editor for use without the website (it has no Home button).
