# Agent Skills — shared motion toolkit

For channel work, read [MEMORY.md](MEMORY.md) before planning, then open the relevant entry in
[the feedback ledger](docs/channel/feedback-ledger.md). These record the owner's explicit feedback
through 18 Nov 2026. Apply each preference only within its documented scope. The current brief wins;
newer explicit feedback supplements the 13 Nov channel profile. Do not infer approval from delivery,
an upload request, or an internal review score. Keep investor commissions separate from channel defaults.

Read `skills/tuhfa/SKILL.md` completely for combined motion/design tasks. Read the chosen lead
SKILL.md and referenced source files before building. Load only what the film needs. Preserve existing
approved examples and templates. The current user brief takes precedence, followed by the current
Tuhfa channel profile, chosen lead workflow, and imported technique. Do not repeat resolved questions.

| Entry | Purpose |
|---|---|
| `skills/tuhfa/SKILL.md` | Conductor, routing, current channel profile, engines, word timing and quality checks. |
| `skills/techno-ly/SKILL.md` | تقني @teqani.ly; approved white/Kufam/MSA Gemini Voice/60 fps, real UI, follow ending. |
| `skills/studio-script/SKILL.md` | Short-form hooks, script quality and re-hooks; read the local `INTEGRATION.md` before applying. |
| `skills/tiktok-strategist/SKILL.md` | TikTok management: content pillars, 3-second hooks, trends, hashtags, comments and metrics; read `INTEGRATION.md` first. |
| `docs/contentskills/README.md` | ContentSkills by Blotato (16 skills): ContentSkills video app and its looks, post writing/grading/hooks/repurpose, weekly plan and Blotato scheduling; read it and each skill's `INTEGRATION.md` first. |
| `skills/watch/SKILL.md` | Watch a YouTube/local video (transcript + frames) to study techniques or hooks; read `INTEGRATION.md`; lessons go to `docs/learning/`. |
| `skills/instagram-reel-to-script/SKILL.md` | Turn a saved Reel/TikTok/Short into its script, beat sheet and why it worked, then an original remake; read `INTEGRATION.md` first. Other viral-research tools: `docs/viral-research/README.md`. |
| `skills/motion-storytelling/SKILL.md` | Nine Arabic video styles, React Bits, researched stories, product worlds. |
| `skills/motion-reel/SKILL.md` | In-product app ads and brand films. |
| `skills/mascot-explainer-video/SKILL.md` | Character presenter and animated UI B-roll. |
| `skills/stageshow/SKILL.md` | Source-based phones, windows, UI and cursor choreography. |
| `skills/teqani-video-bot-setup/SKILL.md` | After publishing a «تقني» video that asks for comments: add its context and link to the reply bot (see `docs/teqani-bot/README.md`). |
| `skills/apollo-ui-motion/SKILL.md` | تقني UI-motion videos in the @apollox_ae style: real UI components morphing on a light grid, real logos and UI sounds; five video types incl. «Candy 3D» (pastel field, glossy candy spheres, 3D camera fly-through; `references/candy-3d.md`). |
| `skills/teqani-course/SKILL.md` | «كورس كلود» daily lessons: Libyan Gemini voice, stageshow Claude-app phone, ContentSkills look + sound mix, Woopicx icons, channel ending, 9:00 PM schedule. |
| `skills/islamic-motion-film/SKILL.md` | Islamic or moral story films (reminders, verse and hadith videos): illustrated scenes from Pinterest, EffectCraft motion, real recitation, checked 1080p60 export. Has its own look; do not apply the تقني channel identity. Needs a Windows computer with EffectCraft. |
| `assets/icons/woopicx/` | Catalogue of 1,500+ transparent 3D icons (catalog.json). The image files are not in the repo: download what you need with `python3 scripts/woopicx_sync.py --restore <word>`; add more with `scripts/woopicx_sync.py` or the sync page in `skills/teqani-course/tools/`. |

The 50 imported modules are catalogued in `skills/tuhfa/references/toolkit-routing.md` and pinned in
`toolkit-lock.json`: Shotcraft, Anatomy, html-explainer-video, Lottie motion-design, design-motion-principles,
eight official GSAP guides, tiktok-strategist (TikTok management), 16 ContentSkills skills (Blotato), watch (YouTube/video study), instagram-reel-to-script and instagram-reel-mcp (viral research), hairline-create and hairline-adopt (isometric line figures), nine HyperFrames public skills and five optional upstream-internal seam/
cursor/caption techniques. Read each selected module's INTEGRATION.md and SKILL.md in full. Imported
default palettes/providers/music/approval gates never supersede the actual request or channel profile.

Use m0usasvg for real logos/UI icons. Inspect React Bits first for suitable components. Read animdiagram
on demand for verified ordered animated flows; do not vendor it. Use installed official Remotion guides
or inspect their pinned upstream source on demand; they are external routes, not redistributed files.
Resolve optional installed skills by their actual names; don't assume khaam-motion/video-making exists.

For changes to this toolkit, preserve copyright notices and source files, update the lock, run
`python3 scripts/validate_toolkit.py`, `python3 -m unittest discover -s tests` and
`python3 scripts/smoke_toolkit.py`. Distinguish static checks from a real rendered-film review. No automatic social posting,
gallery publishing, paid generation, broad dependency installation, or runtime upgrades on import.

