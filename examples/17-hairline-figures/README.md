# 17 — Hairline figures

Two figures made with `skills/hairline-create` on 9 Dec 2026. Each `.js` file is the only thing
written by hand; the `.html` next to it is the built page (kernel + bench + figure), and the PNG is
the check sheet's answering picture. Both passed `look.mjs` (frame, read-out, console, no flicker).

| Figure | What it is | Pointer | Slider |
|---|---|---|---|
| `taqni.js` | The channel's ت mark from `skills/techno-ly/brand/taqni-mark-black.svg`: the smile is seven rounded tiles, the two dots float above with dashed footprints; the green dot is the rest highlight. | The dot nearest the pointer drops into its place; the other lifts a little. | How high the dots float. |
| `city.js` | A street of six buildings on a plinth with a kerb and a dashed lane; each has a door and a five-dot sign above it. | The building under the pointer opens its door and lights its sign; neighbours follow, staggered and dimmer. | How many neighbours follow. |

Rebuild or check one from the repo root:

```bash
cd examples/17-hairline-figures
node ../../skills/hairline-create/build.mjs city.js
node ../../skills/hairline-create/look.mjs city.js --answer 105,24,50
node ../../skills/hairline-create/look.mjs taqni.js --answer=-32.35,-2.65,60 --source ../../skills/techno-ly/brand/taqni-mark-black.svg
```

Open a page with `?play=1` to watch its tour lap, the part to record for a video clip. Neither lap
has been judged by the owner yet.
