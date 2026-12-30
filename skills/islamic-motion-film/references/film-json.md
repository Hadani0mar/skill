# film.json

Positions are fractions of the (cropped) picture: `[0,0]` top left, `[1,1]` bottom right. Read them from `pins.py --grid`. Times are seconds from the start of the scene. Everything except `items` is optional.

```json
{
 "name": "kalima", "voice": "Orus", "font": "Dubai-Bold", "pad": true,
 "scenes": [
  {"image": "sources/A-8.jpg",
   "cut": [[0.48,0.48],[0.52,0.48],[0.58,0.62],[0.53,0.74],[0.48,0.74],[0.42,0.6]], "motion": "walk",
   "camera": {"from": 101, "to": 116, "at": [0.5,0.55]},
   "lights": [{"at": [0.14,0.31], "w": 60}],
   "fx": [{"type": "dust", "near": true}],
   "items": [{"say": "كلمةٌ واحدة"}, {"say": "قلتَها ومضيت"}]},
  {"items": [{"say": "قال الله تعالى"},
    {"card": {"title": "سورة البقرة", "source": "الآية ٨٣", "credit": "تلاوة: مشاري راشد العفاسي",
              "recite": {"verse": "2:83", "from": 16, "to": 18, "reciter": 7}}}]},
  {"items": [{"say": "اكتب في التعليقات"}, {"comment": "كلمة طيبة لأخيك"}]}
 ]
}
```

## Scene
| Field | Meaning |
|---|---|
| `image` | Without it the scene is the blue stage (for cards and big text) |
| `crop` | `[x0,y0,x1,y1]`, to remove empty edges. Do not use it to cut away a signature |
| `focus` | Point kept in the frame, default the middle |
| `over` | How much larger than the frame the picture is, default 1.1 |
| `camera` | `from`, `to` in %, `at` the point it moves toward |
| `enter` | `flash` (default), `whip`, `cut`. The first scene always opens with the pull back |
| `dive` | `{"at": [x,y]}` go through this point at the end |
| `cut` | Outline of the person. Follow the body closely, legs included; a loose outline brings a halo |
| `motion` | `walk` for a person seen from behind; without it the person breathes |
| `night` | Blue darkness in %, or `[start, end]` to let night fall |
| `lights` | `at`, `w` size %, `h`, `color` warm/cold/white, `opacity`, `flicker` 0-0.5 |
| `hold` | Extra seconds at the end |

## `fx`
| Type | Fields | Use |
|---|---|---|
| `dust` | `near` | Air in the room |
| `rays` | `at`, `opacity`, `angle`, `delay` | Light from a window; with `delay` it arrives |
| `talk` | `at`, `count`, `delay` | Speech bubbles rising from people |
| `messages` | `at`, `count`, `delay` | Messages leaving a phone |
| `glint` | `at`, `delay` | Spark on metal |
| `feet` | `path` (list of points), `delay` | Shadow of feet under a door |
| `passer` | `delay`, `left` | Dark figure crossing close to the camera |

A new effect is a function added to `FXS` in `scripts/film.jsx`: `name:function(s,c,e,at){...}`. Read `effectcraft.md` first.

## Items
- `{"say": "...", "speak": "...", "style": "white|yellow", "size": 78, "voice": true}`. `speak` is what the narrator reads when it must differ from the screen (more tashkeel). Lines alternate white and yellow.
- `{"card": {"title","source","text","speak","credit"}}` for a hadith, read by the narrator.
- `{"card": {"title","source","credit","recite": {...}}}` for a verse. No `text`: it comes from the API.
- `{"comment": "..."}` on a stage scene, last.

A card scene needs a short `say` before it. Do not repeat that sentence as the card's title.
