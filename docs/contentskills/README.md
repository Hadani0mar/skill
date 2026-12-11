# ContentSkills (Blotato) — shared rules for «تقني»

Source: [blotato/contentskills](https://github.com/blotato/contentskills/tree/c89ce124c32571e0011061659efc2fafd7a8e024)
at `c89ce124c325` (11 Dec 2026). Copyright (c) 2026 Blotato; MIT. All 16 skills in its `skills/` folder are copied
verbatim into `skills/<name>/` with `LICENSE.upstream` and a local `INTEGRATION.md`, and pinned in
`toolkit-lock.json` under `contentskills_skills`. This file is a local addition.

| Group | Skills |
|---|---|
| Video in the ContentSkills app | `make-video`, `quality-check`, `reverse-engineer`, looks `collage`, `newsprint`, `phosphor` |
| Writing | `brand-brief`, `content-coach`, `post-writer`, `post-grader`, `viral-hooks`, `repurpose` |
| Planning and publishing | `personal-brand-os`, `post-scheduler` |
| Running the app / paid footage | `setup`, `generate` |

## What is and isn't here

- The skills call the ContentSkills app through its `contentskills_…` MCP tools (local server at
  `http://localhost:4100/mcp`, or a hosted copy). The app itself (pipeline, themes, effects, fonts, models,
  packages, dashboard, templates, example videos; about 150 MB) is not copied. `skills/setup/SKILL.md` installs it
  from upstream when the owner asks.
- The writing skills (`post-writer`, `post-grader`, `viral-hooks`, `repurpose`, `content-coach`) are usable as
  guidance without the app; their brand-brief tool calls need it.
- `skills/teqani-course/vendor/contentskills/` (sound mixer and synthesized sound effects, revision
  `5a5e1319f68d`) is a separate, earlier import used by `skills/teqani-course/scripts/mix.sh`. It is unchanged.

## Local rules (override upstream)

1. The current owner brief, `../../MEMORY.md`, the feedback ledger and the Tuhfa channel profile come first. The
   channel's voice and Libyan-dialect rules apply to every Arabic line these skills write.
2. Vary examples in scripts and posts (students, employees, daily life), not only shops or businesses.
3. Nothing is posted, scheduled or sent automatically. `post-scheduler`, `personal-brand-os` scheduling and any
   Comment-to-DM automation need the owner's yes for that post. Keyword-comment links go in a private DM, and the
   public reply only says it was sent (`../../skills/teqani-video-bot-setup/SKILL.md`).
4. `generate` spends money on kie.ai with the owner's key: only on the owner's request in that brief, and never for
   posters or designs (real images from Pinterest, design built in code).
5. `setup` installs tools and downloads about 2.5 GB: only when the owner asks, asking before each install.
6. Times are written in 12-hour format (9:00 PM / 9:00 م).
7. A score from `post-grader` or a pass from `quality-check` is a check, not owner approval.

## Updating

Review the new upstream revision, copy the `skills/` folder verbatim, refresh the hashes in `toolkit-lock.json`,
keep the local `INTEGRATION.md` files, then run `python3 scripts/validate_toolkit.py`,
`python3 -m unittest discover -s tests` and `python3 scripts/smoke_toolkit.py`.
