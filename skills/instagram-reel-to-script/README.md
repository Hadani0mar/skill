# Instagram Reel to Script: free AI that extracts, analyzes and remakes any viral Reel

**Instagram Reel to Script** is a free, open-source AI skill that turns any Instagram Reel,
TikTok or YouTube Short into its full script: a timestamped transcript, the on-screen text from
every shot, and a shot-by-shot breakdown of the hook, pacing and payoff. Then it tells you
**why the Reel went viral** and rewrites it as **your own original script**, with a shot list,
caption and cover, ready to film and post.

It runs inside the AI agent you already use (Claude Code, Claude, OpenClaw, Codex, Cursor,
Hermes). Free, no login, no API keys, and the video never leaves your machine.

```bash
npx skills add social-media-skills/instagram-reel-to-script -a claude-code -y
```

## Reel to script converter

Give your agent a saved Reel and ask "turn this reel into a script." You get:

- **The transcript**, word-timed, split per shot.
- **The on-screen text** from every shot (read from the frames, so captions burned into the
  video are included).
- **A beat sheet**: hook, setup, payoffs, proof, twist, call to action, each with its timestamp.
- **A contact sheet** of every shot, so you can see the edit at a glance.

It works for Instagram Reels, TikToks, YouTube Shorts and Facebook Reels: any short vertical
video file.

## Reel script extractor and transcript, without login

Most "Instagram reel transcript" sites want your login or upload the video to their servers.
This skill doesn't. You save the Reel with Instagram's own **Share > Download** button (or a
screen recording), and the bundled `video-eyes.py` script processes it locally with ffmpeg and
an optional local Whisper model. Nothing is uploaded, and nobody gets your Instagram password.

## Reel analyzer: why did it go viral?

The script tells you what was said. The analysis tells you why it worked:

- **Was it a real hit?** Views compared with the creator's usual views and follower count. A big
  account's normal post isn't worth copying; a small account's 20x outlier is.
- **The driver.** The one or two things the Reel couldn't lose without flopping, usually the
  hook plus one emotional or practical lever.
- **The share trigger.** Why people sent it to someone, read from the top comments.
- **Pacing.** Cuts per 10 seconds, when the first word lands, what happens in the first 3 seconds.

## Turn a viral Reel into your own script

Say "remake this for my niche" and it rewrites the Reel for you:

- A **beat-matched script** in your voice: each beat lands at the same second as the original,
  so the pacing that held attention survives.
- **3 alternative hooks** to film as separate takes.
- A **shot list** you can film on your phone in about 20 minutes.
- **On-screen text**, an **Instagram caption** with search keywords, and a **cover** brief.
- An **originality check**: no reused footage, audio, faces or sentences.

Then it can post for you, always after you confirm: an Instagram Reel, a TikTok draft (so you can
add a trending sound in the app), or a YouTube Short. A few days later it reads the results back
and notes what worked.

## How to copy trending Reels on Instagram (without reposting)

Reposting a trending Reel doesn't work anymore. Since April 30, 2026, Instagram only recommends
the **original** when it finds duplicate content, and a credit tag doesn't make a repost
original. A repost hands the reach to the original creator and risks a copyright strike.

What works is copying the **format**: the hook, the structure, the timing. That's what this
skill extracts. The words, footage and story in your version are your own, so it counts as
original content.

## Viral Reel templates

Every breakdown is a reusable template: the beat sheet shows what happens at each second and
why. Keep the ones that work for your niche and you have your own library of proven viral Reel
templates, built from real outliers instead of generic CapCut presets.

## How to use it

1. **Save the Reel.** On Instagram, tap **Share > Download** (or screen-record it). TikTok and
   YouTube Shorts links work directly if you have `yt-dlp` installed.
2. **Ask your agent.** "Turn this reel into a script: ~/Downloads/reel.mp4". Add the view count
   and the creator's follower count if you want the why-it-went-viral analysis.
3. **Want your own version?** Say "now remake it for my account."

## Works with

| Agent | How it watches the video |
|---|---|
| Claude Code, OpenClaw, Codex, Cursor, Hermes | Runs `video-eyes.py` locally (ffmpeg + Python) |
| Claude (claude.ai) | Runs the script in its code sandbox on the uploaded video |
| Any chat AI without code | Works from 4 to 6 screenshots of the Reel |

Optional extras: `faster-whisper` for the transcript, `yt-dlp` for TikTok and YouTube links,
`tesseract` for on-screen text hints.

## Install

**Claude Code**

```bash
npx skills add social-media-skills/instagram-reel-to-script -g -a claude-code -y
```

**OpenClaw, Codex, Cursor and other agents:** run `npx skills add
social-media-skills/instagram-reel-to-script` and pick your agent, or copy this folder into your
agent's skills directory.

**Claude (claude.ai):** download `instagram-reel-to-script.zip` from the
[latest release](https://github.com/social-media-skills/instagram-reel-to-script/releases/latest)
and upload it under Customize > Skills.

## FAQ

**Can Claude analyze Instagram Reels?**
Usually not from a link: AI tools generally can't load the video behind an Instagram URL. With this skill, Claude (or any agent) analyzes the saved video file instead: it
reads the frames, the cuts and the transcript, so it actually sees the Reel.

**Which AI can analyze Instagram Reels?**
Any AI that can run code on an uploaded file can, with this skill: Claude Code, Claude,
OpenClaw, Codex, Cursor, and ChatGPT with its code tool. An AI without code can still work from
screenshots of the Reel, and the skill covers that path too.

**Is this a free Instagram reel to script converter?**
Yes. It's open source (MIT) and runs on your own machine. No account, no credits, no
subscription.

**Can it extract the script from an Instagram Reel link?**
Not from Instagram links, because Instagram blocks downloads without a logged-in session and
the skill never asks for your login. Use Share > Download in the app. TikTok and YouTube Shorts
links work with `yt-dlp`.

**What if the Reel has no speech?**
The on-screen text and the shot sequence are the script. The skill reads them from the frames.

**Is it legal to copy a viral Reel's format?**
Formats, structures and hook patterns aren't owned by anyone. Footage, audio and exact wording
are. The skill only reuses the structure and checks originality before anything is posted.
(General information, not legal advice.)

**Free alternative to paid tools?**
Paid tools like Revid, Rehit and Content Copilot analyze a viral Reel and generate a new
version on a subscription. This skill does the extraction, the analysis and the rewrite with
the AI agent you already use, and keeps the video on your machine.

## What's inside

| File | What it does |
|---|---|
| `SKILL.md` | The step-by-step workflow the agent follows |
| `scripts/video-eyes.py` | Turns a video into shots, frames, a contact sheet and a transcript |
| `references/` | The remake framework, templates, hook and caption rules, posting settings, 2026 platform rules |
| `evals/evals.json` | Test scenarios for the skill |

## More free social media skills

[social-media-skills.com](https://social-media-skills.com)

## License

MIT
