# Design rules

Measured on five reference clips (30 fps) and confirmed by the user on the finished film.

## Story
1. Start inside a moment, not with a lesson. "You sat with them and laughed", not "Backbiting is forbidden".
2. One idea per film, and one object that carries it from beginning to end (keys, a door, a phone, a scale).
3. One line is 2-5 words. Two lines on screen at most, then the picture changes.
4. The verse or hadith comes at the turn, after the viewer recognises themselves. Quote the shortest complete part.
5. Speak to the viewer without accusing. End with something doable today and a question.
6. Last screen: «اكتب في التعليقات» and a comment card typed letter by letter, with a short phrase that is itself good to write.

## Picture
1. One sentence = one full place: room, market, mosque, road. Never a figure on an empty gradient.
2. New picture every 2.5-4 s. Alternate wide, medium, hands, over the shoulder, one object alone.
3. People do something: sit, lean, open, hide the face. Prefer backs, silhouettes and faceless drawing; it lets the viewer put themselves there, and keeps one person believable across pictures drawn by different hands.
4. Light has a cause in the scene (lamp, phone, door, sunrise) and follows the feeling: warm at the start, cold at the guilt, warm again at the turn.
5. No prophet, companion or angel is drawn, and no unseen thing (paradise, hell) is shown as a real place. Use light, a road, a door.
6. No women uncovered, no music instruments, no blood.

## Motion
| What | Values |
|---|---|
| Opening | Camera glued to a detail (x6, -14 degrees), pulls back in 0.62 s |
| Every scene | Slow move 101 to 113 %, toward the thing the sentence is about; alternate in and out |
| Scene change (default `flash`) | Hard cut to white: 4 frames solid, gone by frame 14 (0.47 s) |
| `whip` | Camera thrown sideways, 0.46 s, with motion blur. Once or twice per film |
| `dive` | Through a door or a light into the next scene, 0.6 s. Once per film |
| Person | Walks, or breathes: 3.5 % growth and half a degree of sway. Never frozen |
| Easing | Slow to leave, soft to land. Nothing linear, nothing bouncing except the small talk bubbles |

Do not use three different transitions in a row. The flash is the voice of the style; the others are accents.

## Text
- Dubai Bold. White 78 px at y 290, key phrase yellow (255, 209, 51) 88 px at y 402 with an orange glow.
- Each word rises 40 px with a 5 degree tilt and is straight in 0.2 s, on the voice.
- Yellow marks the phrase that hurts or heals, one per pair.
- On the blue stage with no card, text is larger and in the middle.
- Keep the lowest 380 px and the right 130 px free: TikTok covers them.

## Verse and hadith card
Paper card, ornament band with a title, dark ink, source under it, on a slowly moving blue stage. A red marker (multiply) follows the reading word by word.

## Sound
- Scene hit: about 0.15 s of near silence, then a 38-72 Hz thump and a breath of air. The gap is what makes it land.
- Effects are quiet and have a visible cause: paper, pop, keyboard, swipe.
- Pad: slow warm chords, no melody or drums, 6 dB lower under the voice. Set `"pad": false` for viewers who avoid anything like music.
- Under the Quran: nothing. No pad, no effect, no marker sound, no echo.
- Final level -14 LUFS, peak below -1 dB.

## Rejected by the user, do not return to
- People drawn by code on empty gradients ("bad editing, idea, scenes and pictures").
- Showing the whole result in the first shot of a promo.
- Generated pictures when they asked for Pinterest.
- Dialect narration for religious content; they chose Fusha.
- Generated voice for the Quran.
