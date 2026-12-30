---
name: islamic-motion-film
description: Make a complete vertical (1080x1920, 60 fps) Islamic or moral story film for TikTok, Reels or Shorts in the approved illustrated style, from a topic to a checked MP4. Covers the script in Fusha, pictures from Pinterest through its MCP, moving cut-outs and camera in EffectCraft (After Effects style), white-flash transitions, word-by-word Arabic captions, verse and hadith cards with a red marker, real Quran recitation, narration, sound design, rendering and delivery. Use it whenever the user asks for religious or dawah content, a reminder, a hadith or ayah video, a story about a sin or a virtue, "محتوى ديني", "فيديو ديني", "مقطع عن الغيبة / الصبر / الصلاة", "تذكير", "آية بتلاوة", "نفس أسلوب المفاتيح", or wants an earlier film of this kind changed, even when they do not name the style, EffectCraft or this skill.
---

# Islamic motion film

The style is approved by the user (film «المفاتيح», about backbiting). Every sentence is a full illustrated place that moves; the words are few, high and small; the verse is recited by a real reciter. Your job is the idea, the pictures and the judgement. The scripts do the mechanics, so do not rewrite the engine for each film.

Reply in the user's own dialect, short and plain. The narration itself is Fusha with tashkeel unless they ask otherwise.

## Read when needed

| File | When |
|---|---|
| `references/design-rules.md` | Before writing the story. The design laws and what the user rejected |
| `references/film-json.md` | Before writing `film.json`. Every field, with an example |
| `references/quran-hadith.md` | Any film that quotes a verse or a hadith |
| `references/effectcraft.md` | Changing the look, adding an effect, or a render that fails |
| `references/setup.md` | First use on a computer, or a tool or MCP is missing |

## Steps

`SK` is this skill's folder and `P` is the film's folder (new, one per film). Run `python SK/scripts/check.py` once at the start.

1. **Story.** One moment everyone has lived, then the turn, then the verse or hadith, then one small thing to do, then a question to the viewer. 10-16 scenes, 45-70 s. Show the script and get a yes: everything later depends on it.
2. **Pictures.** `node SK/scripts/pins.mjs P/sources "query" ...`, then `python SK/scripts/pins.py P/sources`, look at the sheet, and download the chosen ones with their codes (`A-3 B-7`). The `mcp__pinterest__*` tools do the same by hand and also give related pins and boards. Search in English and Arabic, one query per scene. Choose one family of light and drawing for the whole film.
3. **`P/film.json`.** `python SK/scripts/pins.py P/sources --grid` shows positions as fractions; use it for `at`, `focus` and `cut`.
4. **Assets**, which do not depend on each other, so run them at the same time:
   - `python SK/scripts/pictures.py P`, then look at `out/cuts.jpg`
   - `python SK/scripts/voice.py P`
   - `python SK/scripts/recite.py P`, and only after it `python SK/scripts/cards.py P`
5. **Build.** `python SK/scripts/build.py P`. The length of every scene comes from the voice, so there are no times to type. Read its NOTE lines.
6. **Stills for approval.** `python SK/scripts/render.py P sheet`. Look at the sheet yourself first, fix what is wrong, then show it. This is the cheap moment to change things; a full render is not. For close inspection use the EffectCraft MCP (`open_project`, `render_frame`).
7. **Render.** `python SK/scripts/mix.py P`, then `python SK/scripts/render.py P full` in the background. It continues where it stopped if interrupted. It ends with PASS or PROBLEM and `out/final_sheet.jpg`; look at both.
8. **Deliver.** Send the file. For WhatsApp or another limit: `python SK/scripts/render.py P small 95` gives a smaller film and a zip. Ask before sending it to anyone or publishing it, and name the recipient or account.

## What to look at on the sheet

- Is each picture clear with no text? Is something happening in it, or is a person only standing?
- Does the caption cover a face or a hand? Move the picture with `focus`.
- Cut-outs: no bright halo, no missing foot, no doubled person behind.
- Two neighbouring scenes should not have the same shot size or the same camera direction.
- Verse card: every word there, the pause sign in place, source line right, reciter credited.

## Tell the user plainly

- Pictures from Pinterest belong to someone. `sources.json` keeps the owners. For a published film, permission or own pictures are safer. Never remove a signature or watermark.
- The voice is generated; TikTok asks for the AI label on realistic AI content.
- What was not checked by ear or by eye.
