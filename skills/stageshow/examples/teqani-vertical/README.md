# teqani-vertical — 1080×1920 explainer template

A complete channel film ("messy Excel file → dashboard with Claude", 32 s) built with the rules in `../../references/teqani-vertical.md`: 3D camera world, safe-zone HUD captions synced to the voice, stickman guide, Wyzowl + brag sound mix.

```
src/Film8.tsx       the film: voice cues V, world positions, camera KEYS, character waypoints WP, scenes, captions CAPS
src/film8.css       house style + safe-zone sizes
src/stick.ts        stickman hero rig (from the stickman skill, MIT)
src/film8-main.tsx  font/logo preload, window.seek(t), window.__ready
film8.html          page that loads dist/
scripts/gemini_tts.py      Libyan voice-over (GEMINI_API_KEY from env only)
scripts/create_voice.py    recreate the designed voice in a new key's project
scripts/trim_silence.py    pauses ≤ 0.15 s
scripts/whisper_words.py   word timings for captions
scripts/shots.mjs          stills / silent MP4 via Playwright
scripts/mix.py             voice + SFX cue sheet + ducked music (BRAG_AUDIO, SFX_KIT env paths)
```

Setup: put the stageshow `kit/` one level above `src/` (Film8 imports `../kit`), copy fonts to `assets/` (Kufam.ttf, Inter.ttf, JetBrainsMono.ttf) and logos to `assets/m0/` from m0usasvg.

To make a new video: write the script, generate + trim the voice, get word times, then replace `V`, the world objects, `KEYS`, `WP` and `CAPS`. Keep the structure.
