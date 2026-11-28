# Vertical TikTok explainers («تقني» house system)

How the «تقني» (@teqani.ly) channel builds its 1080×1920 explainer videos with stageshow + m0usasvg logos + brag sounds + the Wyzowl SFX kit. A working film that follows every rule here is in `examples/teqani-vertical/` (Film8: "messy Excel → dashboard"). Copy it, don't start blank.

Channel identity: practical AI and tech-tool explainers, Libyan dialect, the ت mark (black bowl + green dot), green `#22c55e`, Kufam for Arabic, Inter for numbers, JetBrains Mono for code. No games, no entertainment trends, no off-topic videos.

## 1. Hook and retention rules (from research + the channel's own retention curves)

The opening decides the video. In every channel video the biggest leak is seconds 0–3; the middle (practical steps) almost never loses people.

1. **Frame 0 shows the result, big and colourful, filling the screen.** Not a dark or small "before" state that turns into the result later. (Measured: a dark, small messy-table opening kept only 35% at 3 s even though the dashboard appeared at 3 s.) If you show a before→after, the *after* must be visible from frame 0.
2. **The topic is clear within 1 second**, in the first 5 words, spoken and written at the same moment. One big word mid-screen beats a headline line.
3. **Payoff starts right after the hook.** No intro sentence, no "today I'll show you". At most one short context line, then step 1 by ~4–5 s.
4. **Visual alignment:** every visual shows exactly what is being said at that moment. One idea per scene, one visual change per sentence, scenes 3–5 s.
5. **Muted test:** ~68% start muted. The animated text alone must carry the idea.
6. **No empty screens, ever.** A big white card with nothing in it yet is an exit point (measured drop 3→7 s on a mostly empty chat card). Put content in it from the first frame of the shot.
7. **A pattern interrupt in the middle** (ground change light→dark, camera dive into the object, a reveal). Mid-video re-hooks keep viewers; they rarely lose them.
8. **Save CTA early (≤ 10 s), comment CTA after the first payoff, with exclusive value** ("اكتب «X» ونبعتلك الأمر بالحرف" — something that is NOT already in the video). Show the promised thing blurred/locked on screen.
9. **Big words beside or under the result, never on top of it.**
10. **Length ~30 s. Ending ≤ 3 s** (brand pill + follow + one line). Long teasers at the end lose everyone left.
11. **Honesty:** state real limits (paid plan needed, daily limits, platforms not supported). Verify every product claim with a fresh search before writing it.

## 2. TikTok safe zone (1080×1920)

UI covers top ~220, bottom ~480, left ~60, right ~140. Work inside **top 240, bottom 500 (y ≤ 1420), left 90, right 160**. Everything that must be read lives there. Captions: `left:90px; right:160px; top:330px`. Channel bug: `right:175px; top:245px; 64px`. Perspective origin = centre of the safe area: `505px 1010px`.

Type sizes that read on a phone: caption line 72 px Kufam 900; secondary 52 px; card numbers ≥ 40 px; nothing important under 26 px.

## 3. The 3D camera world (camera spins, dives, drops, flies)

```css
.vp    { position:absolute; inset:0; perspective:1400px; perspective-origin:505px 1010px; }
.world { position:absolute; left:505px; top:1010px; width:0; height:0; transform-style:preserve-3d; }
.obj   { position:absolute; left:0; top:0; transform-style:preserve-3d; transform-origin:0 0; } /* origin 0 0 is required */
```

World transform: `translateZ(-d) rotateZ(roll) rotateX(pitch) rotateY(yaw) translate3d(-f)`. Scale at the focus = 1400 / (1400 + d): `d=0` → 1:1, negative `d` dives in (−1300 fills the screen), positive pulls back.

- Objects (cards, windows, laptop, charts) sit at fixed world positions far apart; each shot is only a camera key on that world.
- Camera keys `{t, f, yaw, pitch, roll, d, hop, bank, drop, cut, ease}` interpolated with ease-in-out. `hop`/`bank` add `sin(πk)` to `d`/`roll` (a flying whip between objects); `drop` dips pitch −34…−40° mid-move; `cut` holds the previous key then jumps (hide it with a 0.15 s white flash); `ease:'in'` for dives into a screen.
- A floor (sheet, grid) is an `.obj` with `rotateX(90deg)`; local +z then points up. Things standing on it use world points.
- **Billboard** (character, notes that must face camera): `translate3d(p) rotateY(-yaw) rotateX(-pitch) translate(-50%,-100%)`.
- Screen shake on impacts: translate `.vp` by a decaying sine (~8–16 px, 0.3 s).
- Captions, CTAs and end cards are screen-space overlays above the world.

## 4. Captions

Screen-space HUD synced to the voice's word timings (faster-whisper "small", `scripts/whisper_words.py`). Words blur-in one by one (`opacity`, `blur(10px)`, `translateY(22px)` over 0.28 s, 0.09 s stagger). Key word gets a highlighter sweep (green / yellow / red `background-size` 0→100% at the word's time; `white-space:nowrap`). Each caption fades out with blur 0.18 s before the next. On dark scenes captions turn white, highlighted words stay dark on the marker.

## 5. Voice (Gemini TTS, Libyan dialect)

- `scripts/gemini_tts.py out.wav <voice_id> "<style>" "<text>"` with `GEMINI_API_KEY` in the environment only. Never write a key into a file, a commit or a log.
- Designed voices belong to the key's project. A new key cannot use an old voice id (404): recreate it with `scripts/create_voice.py` using the same description (e.g. "A man in his late twenties from Tripoli speaking Libyan Arabic, warm, clear, slightly deep voice, relaxed friendly delivery").
- Free keys allow ~10 TTS requests/day: generate 2 takes in one go, let the user pick.
- Style: "Confident, warm tech TikTok narrator, energetic but natural pace (not rushed), short pauses only". Then `scripts/trim_silence.py` (every pause ≤ 0.15 s).
- Narrator is the channel («تقني») talking about the tool. Never make the AI narrate in first person ("أنا كلود").
- Dialect: «الضي» not «الضو», «مكيف» not «كونديشن», never «خلص». Write numbers as words for TTS ("ثلاثمية وخمسة وستين").

## 6. Sound (the channel's signature mix — always use it)

- **SFX:** Wyzowl SFX Kit (github.com/wyzowl/sfx-kit, CC0): `impacts/impact-heavy-hard` for landings and stamps, `booms-and-bass/boom-hit-medium` for the biggest hit / dive, `writing-and-drawing/writing-marker-draw` for lines, `pops/*` for items appearing, `shimmers/*` for a reveal, `keyboard/*` for typing.
- **UI sounds** from brag: `sfx/interface/*` clicks/switches, `sfx/casino/card-*` for cards sliding/placing.
- **Music:** brag "Happy Beats / Business Moves vol-10" (ende.app), ducked −24 dB under the voice, −15 dB in gaps, 1.5 s fade out.
- Mix: voice + SFX×0.5 + ducked music, normalise, then `loudnorm=I=-14:TP=-1.5`. No buzzy chiptune, no swoosh/drag sounds. `scripts/mix.py` is a full cue sheet example.

## 7. Characters

- Use the hero rig from the **stickman** skill (cream face, coral hoodie) drawn on a canvas inside a billboard `.obj` (`src/stick.ts` wraps the skill's MIT `drawPerson`). Map moods to pose params (wow: `open, wide, brow`; happy: `mouth:1`; point/cheer/wave: `hands`+`showH`).
- Place the character beside the hero object at its lower edge, never on the caption band or over the result.
- Do not draw known characters, mascots or brand figures (e.g. Clawd) — use logos from m0usasvg only as logos.

## 8. Logos and assets

Logos from m0usasvg (`git show origin/HEAD:public/icons/<name>/<variant>.svg`). White-on-transparent logos (Qwen, Kimi, Apple default) go on dark tiles or get `filter: invert(1)`. No stock/Pinterest photo slideshows, no photos of public figures.

## 9. Render pipeline

1. `esbuild src/film8-main.tsx --bundle --format=esm --outdir=dist --loader:.ttf=file --loader:.svg=file --jsx=automatic`
2. Serve the folder (`python3 -m http.server 8791`), the page exposes `window.seek(t)` (flushSync) and `window.__ready`.
3. `node scripts/shots.mjs still 0 1 3.4 …` → contact sheet, check every scene at phone size (360 px wide) before rendering.
4. `node scripts/shots.mjs video silent.mp4 30 <dur>` then `python3 scripts/mix.py` and mux with loudnorm.
5. Review as a viewer: would you scroll at 0.5 s, 2 s, 3 s? Fix the largest leak first.

## 10. Research and publishing

- Topic research: TikTok Manager `discovery_search_recommend_get` (real search terms) beats generic trend lists; Apify `clockworks/tiktok-scraper` search is unreliable for Arabic queries. The channel's own winners: "Claude does X by itself with a connector/skill" (Zernio publishing, stickman films).
- Caption: question hook + benefit + «احفظ الفيديو ✅» + comment keyword + exactly 5 hashtags (researched with `account_user_hashtag_suggestion_get`).
- Publish/schedule with Zernio `posts_create_post` (`scheduled_for` + `timezone: Africa/Tripoli`, `videoCoverTimestampMs` on the result frame). Evening 21:00 Tripoli has the channel's best engagement so far. Don't post after midnight.
- Judge a post at ~1 h on the 1 s / 3 s / 5 s retention, saves and For You share; say plainly whether it is spreading or stopping, without comparing to older videos.
