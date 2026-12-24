---
name: teqani-course
description: Make a lesson film for «كورس كلود», the daily free Claude course on the تقني channel (@teqani.ly) — Libyan Gemini voice, real Claude-app phone screens built with the stageshow kit, ContentSkills look and sound mix, Woopicx 3D icons, the channel's own ending — then schedule it at 9:00 PM. Use for any «كورس كلود» lesson or a re-cut of one.
---

# «كورس كلود» lesson films

The course is a daily series of ~35–40 s vertical lessons on how to use Claude, told by the channel (never by Claude
in the first person), in Libyan dialect. Each lesson is one frame-exact React page (`engine/`) rendered one frame at a
time, a Gemini voice, ContentSkills' sound mix, and the channel's ending. Lessons 02 and 03 in `lessons/` are complete
worked examples you can rebuild byte for byte.

## Standing rules (from the channel owner)

- **Topics come from Anthropic Academy courses** (Claude Academy connector), told as something people don't already
  know, with a fresh everyday example each time. Rejected so far: basic prompting, "Claude is official in Libya"
  (old news), Projects (felt repetitive), and shop/business examples every time — vary them (students, employees,
  home, cars…). Lesson 03 opened the *Introduction to agent skills* course: define skills, then make one.
- **Open on the result**, visible and moving on frame 0, with the hook over it, never covering it. One shot per
  phrase (~1–1.5 s), something lands on every stressed word, step 1 within ~5 s.
- **Phone steps must match the real Claude phone app.** If unsure of a screen, say so and ask for a screenshot.
- **Nothing important below y ≈ 1470** (TikTok's caption and buttons cover the bottom 450 px). In particular, aim the
  camera so the composer and its typed text sit in the middle (`CMPF = onPh(PW/2, PH − 50)`, see Film23).
- **Words**: «الضي» (not الضو), «مكيف», never «خلص», times in 12-hour form. Voice: `voice_1nn9zk6feyri`, pauses cut
  to 0.15 s, normal pace.
- **Icons**: 3D icons from `assets/icons/woopicx/` (catalogue in `catalog.json`; the images are not in git, download them with `python3 scripts/woopicx_sync.py --restore <word>`; add more from the sync page). Never
  AI-generated images. Woopicx free plan asks for a credit line «Image from Woopicx.com».
- **Each lesson gets a fresh look** within the ContentSkills *minimal* family: lesson 02 charcoal → warm ivory
  (Film22), lesson 03 flat sky periwinkle (Film23). Captions are the *minimal* "top-line": one line at the top,
  revealed word by word out of a soft blur; key words bold, an Amiri serif accent, or a white highlight with a cursor.
- **Ending**: keep the channel's own ending (ت + TikTok handle + follow press + «الدرس الجاي NN ينزل قريب») —
  `Film21e`, with the next lesson's number and «للدرس …» in its captions.
- **Storyboard first** (ContentSkills rule): send stills of every beat and the voice, wait for approval, then render.
- **Publishing**: only with explicit approval, through Zernio, at 9:00 PM Tripoli (the channel's strongest slot:
  median ~31K views for 9:00–9:30 PM posts vs ~1.1K midday, 32 posts to 10 Dec 2026). 5 hashtags.

## Pipeline

```bash
cd skills/teqani-course/engine && npm install && npx playwright install chromium   # once
bash ../scripts/build.sh 23 21e            # bundle the lesson page and the ending page
python3 -m http.server 8791 &              # serve engine/ (keep it in the same shell as the renders)
```

1. **Script** (`lessons/NN/script.txt`): hook line → «الدرس NN من كورس كلود: …» → the idea → the steps → the payoff →
   «احفظ الفيديو، وتابع تقني للدرس …». About 75–85 words.
2. **Voice**: `GEMINI_API_KEY=… python3 scripts/gemini_tts.py takeN.wav voice_1nn9zk6feyri "<style>" "<script>"`
   (3 takes; style text in `lessons/03/tts.json`). Pick by `scripts/whisper_words.py` (which take is heard most
   accurately), then `python3 scripts/trim_silence.py take.wav voice.wav 0.15`. Keys stay in the environment.
3. **Cues**: `python3 scripts/whisper_words.py voice.wav` → word starts; copy them into the film's `V` table and its
   caption `WORDS` (written from the script, timed from Whisper — Whisper's spelling is often wrong).
4. **Film page**: copy the closest `engine/src/FilmNN.tsx` + `filmNN-main.tsx` + `filmNN.css` + `engine/filmNN.html`.
   Scenes are pure functions of `t` (helpers `p`, `sp`, `eOut`, `eIO`, `kick`); the phone is the stageshow `Phone`
   with the Claude-app parts (`TabBar`, `Composer`, thread bubbles), framed by the `cam()` keyframes.
5. **Storyboard**: `node scripts/render.mjs film23.html --stills shots 0.3 3.7 …`, tile the stills, send them with the
   voice, wait for approval.
6. **Render** (30 fps, parallel ranges, then concat):
   `node scripts/render.mjs film23.html part0.mp4 30 0 283` … up to the cut frame, and the ending from Film21e
   (`node scripts/render.mjs film21e.html end.mp4 30 <cut> <total>`); join with `ffmpeg -f concat -c copy`.
   For Film21e set `tabe`, `dars3`, `ehfz`, `video`, `end` in `engine/src/cues21e.json` to the new voice's times.
7. **Sound**: `bash scripts/mix.sh pic.mp4 lessons/NN/voice.wav lessons/NN/sfx_plan.json out.mp4` — ContentSkills'
   house mix (`vendor/contentskills`, MIT): voice to −14 LUFS, effects 14–21 dB under it, a whoosh 0.12 s before
   cuts, nothing two within 0.25 s, no music. Read the printed report (true peak ≤ −1.5 dBTP).
8. **Check** a contact sheet of the final file (1 fps) and the cut into the ending; say you can't hear it.
9. **Schedule** (with approval): Zernio `media_get_media_presigned_url` → `curl -T` → `call_tool posts_create_post`
   with the TikTok account, `scheduled_for` local time, `timezone: Africa/Tripoli`, `tiktok_settings`
   `{privacyLevel: PUBLIC_TO_EVERYONE, contentPreviewConfirmed: true, expressConsentGiven: true, videoCoverTimestampMs: 1500}`.
   To swap a scheduled video, `posts_update_post` with `media_items`, `platforms` and `tiktok_settings`.

## What is here

| Path | What |
|---|---|
| `engine/src/Film21.tsx` | Lesson 02, first cut (cream look, stick shopkeeper) — also the source of the channel ending |
| `engine/src/Film21e.tsx` | The channel ending only, retimed (`cues21e.json`), next lesson 04 |
| `engine/src/Film22.tsx` | Lesson 02 final: ContentSkills charcoal → ivory, Woopicx icons; tail = Film21 from 32.5 s |
| `engine/src/Film23.tsx` | Lesson 03 (skills): sky look, SKILL.md card, Capabilities › skill-creator, «لخّص» |
| `engine/assets/` | Logos (`m0/`), fonts; lesson icons (`wx/`, `wx3/`) are not in git, run `python3 engine/fetch_icons.py` once before rendering lessons 02 and 03 |
| `lessons/02`, `lessons/03` | Script, final voice, Whisper words, sound plan (03 also the TTS settings) |
| `scripts/` | `build.sh`, `render.mjs`, `gemini_tts.py`, `whisper_words.py`, `trim_silence.py`, `mix.sh` |
| `vendor/contentskills/` | ContentSkills' mixer and synthesized sound effects (pinned in `toolkit-lock.json`) |
| `tools/woopicx-sync-page/` | The icon library + one-button sync page and its scheduled-task prompt |

Related: `scripts/woopicx_sync.py` and `scripts/woopicx_page.py` (repo root) fill `assets/icons/woopicx/`;
`experiments/stickman-3d-mocap/` is the realistic stickman prototype (mocap + three.js), not yet approved.
