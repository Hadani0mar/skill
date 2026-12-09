# Integrating Hairline into «تقني» / Tuhfa

Source: [lucasmarkes/hairline](https://github.com/lucasmarkes/hairline/tree/034f4bf9902c6adcf3cf39d82f85e6010cb4e094/skills/hairline-create).
Copyright (c) 2026 Lucas Marques; MIT (`LICENSE.upstream`). `SKILL.md`, `kernel.js`, `bench.html`,
the build/validate/look/read scripts, the guides and the two examples are unmodified and pinned in
root `toolkit-lock.json`. The npm package, registry, fixtures and CI are not included. This file
adds local rules only.

## What it makes

One isometric line figure (rounded solids, one stroke in four weights) that answers the pointer,
as a single self-contained HTML file. Its sibling `hairline-adopt` rebuilds an SVG (an icon or a
logo) as such a figure by handing it to this skill. It needs only Node; `look.mjs` installs
`playwright-core` once into a cache folder outside the repo to take its check sheet.

## When to use it for the channel

- A calm, technical B-roll scene or cover: a product idea drawn as an object (a street of
  buildings for "deployments", a tray of cards for "files"), recorded from the page's play lap.
- The channel mark as a living object: `examples/17-hairline-figures/taqni.js` builds the ت mark
  from `skills/techno-ly/brand/taqni-mark-black.svg` (smile = seven tiles, the dots drop in).
- A hero or end card on a web page.

Not for a full explainer by itself: it is one figure, one idea, monochrome. The channel's voice,
captions and ending still come from Tuhfa and `techno-ly`.

## Local rules

- Never edit `kernel.js` or `bench.html`: a figure that needs it is wrong. Write only `<name>.js`
  in the project folder and run the scripts there by their path in this folder.
- Run `node look.mjs <name>.js --answer x,y,z` and fix every failed line before handing over.
  Negative coordinates need the `--answer=-x,y,z` form.
- The style has no colour or glow: "lit" means dots switching `dot off → dot m → dot`, and one
  bright place at a time (rule 04). Tell the owner this when they ask for colour or glowing signs.
- Rule 10 forbids words in the drawing; Arabic text belongs in the video's captions, not the figure.
- To use a figure in a video, record its `?play=1` lap (Playwright screen recording or frames),
  then add it as a clip in the chosen engine. Keep the recording silent; sound comes from the film.
- Publish a finished page as an artifact (add a `<title>` and the search meta to a copy, never to
  the bench). Keep the `.js` source in `examples/17-hairline-figures/`.
