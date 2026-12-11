# Stickman 3D mocap (prototype)

An 8-second test of a "realistic" stickman fight: real motion-capture clips driving capsule-limbed figures in a
three.js scene, rendered frame by frame with Playwright. Made after the 2D stickman versions were rejected
(Dec 2026); not yet approved as a style.

- `eng/stick3d.js`: loads BVH clips, clones their bones into a capsule figure (radius .045, head .13, scale .06),
  plays a timeline of segments `{at, clip, from, speed, pos:[x,z], yaw, y, fade}` with root alignment and crossfades;
  `world(name)` gives a bone's world position (for muzzle flashes, hits).
- `eng/world.js`: sky, fog, sun with shadows, ground, sandbags, a concrete wall, rubble, ruined buildings, a burnt car.
- `proto/`: the test film (`index.html`, `film.js`; cuts at 0, 2.4, 4.4, 6.0, 8.0 s). Render:
  `python3 -m http.server 8833` from this folder, then `python3 proto/rend.py still x 1 3 5` or
  `python3 proto/rend.py video x out.mp4`.
- `inspect/`: a page and script for checking which way each clip faces and moves.
- `bvh/`: CMU Graphics Lab Motion Capture clips (via github.com/Shriinivas/cmubvh). The CMU database may be used
  for any purpose. Clips: 127_23 run-dive-roll, 80_03 shooting a gun, 77_09 duck, 90_18 fall, 16_35 / 49_04 / 13_11
  runs, 79_96 shooting, 77_18 lying and getting up, 90_16 fall on face. 16_35, 49_04 and 13_11 run toward +z;
  127_23 and 77_09 face −z; 80_03 aims toward +z; 90_18 falls backward.
- `lib/`: three.js r170 module and its BVHLoader (MIT, Copyright 2010-2024 Three.js Authors).

Next steps if the style is approved: a stronger story, more clips (run under fire, leap, rocket, slow-motion fall),
real sound effects, and the ending where the winner writes «علّق ستك مان».
