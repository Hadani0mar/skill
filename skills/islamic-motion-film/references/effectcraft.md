# EffectCraft notes

An After Effects style compositor. Scripts are ExtendScript-like `.jsx`. `build.py` writes `P/build.jsx` from `scripts/film.jsx`; edit the template, not the output.

```
effectcraft-cli script build.jsx --save-as film.ecproj
effectcraft-cli render-frame --project film.ecproj --comp FILM --time 3.2 --max-side 1200 --out f.png
effectcraft-cli render --project film.ecproj --comp FILM --start 0 --end 1.5 --out a.mp4 --format h264 --resolution full --bitrate 24000 --audio off --gpu
```

## MCP
`open_project`, then `render_frame` (accepts several times, gives a contact sheet), `get_comp`, `get_layer`, `list_effects`, `list_fonts`, `set_property`, `add_keyframe`. It may only open files under its allowed folder: `agent_folders` names it. Before a render, open a new empty project to free its memory.

## Script facts
- Live Arabic text shapes correctly. `list_fonts` gives the PostScript names (`Dubai-Bold`, `SakkalMajalla-Bold`, `ArabicTypesetting`).
- There is no `ParagraphDirection`. A word on its own layer with punctuation needs `\u200f` after it.
- The pause sign of the mushaf disappears after a space, one reason cards are drawn in the browser.
- `setValuesAtTimes`, `setTemporalEaseAtKey`, expressions, `BlendingMode.ADD/MULTIPLY` and parenting work. After parenting, set position, scale and rotation again.
- Popup values count from 1. `Linear Wipe` at 90 degrees reveals from right to left.

## Memory: why renders die
On a 4 GB card the renderer keeps every changed layer. These killed renders:
- an animated blur, glow or colour effect on a full-screen layer;
- a large drop shadow or glow together with motion blur (each sample is a full copy);
- pictures larger than needed, or cut-outs with large transparent borders;
- scaling a layer above about 9 times.

So blur, glow, dust, grain and vignette are baked into PNG sprites (`pictures.py`) and only moved. Motion blur is on where something moves fast and off for light, stage, captions and grain. Follow the same rule for anything new.

`render.py full` renders parts under 2 seconds, one at a time, retries, and falls back to the processor. Two renders at once hang the card. If a part fails three times, simplify that scene: fewer `lights`, no `dive`, smaller `over`.
