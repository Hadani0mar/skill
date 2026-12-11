# Distortion Waves — optional screen-to-screen transition

External route, not vendored. Saved on 11 Dec 2026 at the owner's request as a candidate technique;
it has **not yet been tested in a rendered film**. Treat it as an experiment until one render passes.

- Source: <https://libraries.dev/waves> · npm `distortion-waves` · MIT · free.
- What it does: a colourful wave opens from a button, a screen edge or an avatar and carries one view
  into the next. Types: `vertical`, `horizontal`, `center`.
- Platforms: React 18+ (web, WebGL2) and SwiftUI (Metal). The page read on 11 Dec listed React Native
  as "coming soon"; the author's announcement claims React Native, light mode and tap-pressure support.
  Check the live page before relying on any of those.

## When it fits a Taqni film

Use it for one meaningful moment, not as a transition pack: a cursor or finger presses a real button
and the next real screen arrives through the wave (app walk-throughs, "tap → result" beats). Keep the
channel profile: white stage, real UI, one transition of this kind per film at most.

## Remotion recipe (to verify on first use)

1. Install inside the film project only: `npm install distortion-waves`. Never add it to this repository.
2. Drive it from the film clock, not real time: map the current frame to `scrub` (0 → 1) over the
   transition window, so every frame renders deterministically.
3. Use `live: false` (or a single pre-captured view) so the captured screens do not change between frames;
   `live: "animations"` recaptures every frame and is costly.
4. Both views need opaque backgrounds.
5. Rendering needs WebGL2. Cloud renders have no GPU: try Remotion's `--gl=angle` or `swangle` and check
   the stills. Without WebGL2 the library falls back to a crossfade — if the stills show a crossfade, the
   wave did not render; say so instead of shipping it as the wave.
6. Check three stills (start, middle, end of the wave) and the 360 px phone view before the final render.

## Options worth knowing

`type`, `revealed`, `revealedContent`, `source`, `focus`, `palette`, `waveStyle` (timing, amplitude, blur,
aberration, particles), `cornerRadius`, `scrub`, `live`, `resolution`, `prewarm`, `reducedMotion`; ref
methods `play`, `reverse`, `reset`, `prepare`.
