# «تقني» auto-reply bot (Instagram + TikTok): architecture for agents

Read this before changing anything. Never put keys, passwords or webhook tokens in this repo.

## What it does
One platform answers comments and DMs for the «تقني» account on Instagram and TikTok: catches each comment immediately, waits (60 s for comments, 20 s for DMs), then replies with a DM and a public comment. **The link goes only in the DM**; public comments never contain a link. Libyan dialect only.

## Rule for every new video
Any video that asks viewers to comment for a file/link/details must be added to the bot site with its context and link before or when it goes live. See `skills/teqani-video-bot-setup/SKILL.md`.

## Site
- https://teqani-instagram.vercel.app (`/login`). Next.js 16 (App Router, Cache Components), Tailwind v4, shadcn, Tool UI. Instagram and TikTok are separate sections.
- Vercel project `teqani-instagram`. It is NOT connected to a GitHub repo: the source is bundled (tar.gz, base64) into `igbot.source_bundle` via `igbot_bundle_put`, and the Vercel build fetches it (`scripts/fetch-source.mjs`), runs `scripts/setup-ui.sh`, then `next build`.
- Do not push to `Hadani0mar/tiqani-replay` (linked to the old `teqani-tiktok` Vercel project) without an explicit request. Do not change Vercel deployment protection without permission.

## Database (Supabase project `ydqebzfgsewgmmjemqzt`)
- Schema `igbot` (Instagram): settings, videos, comments, commenters, secret, source_bundle. RLS on; all access via `public.igbot_*` SECURITY DEFINER functions gated by a secret.
- Schema `teqani` (TikTok): `teqani.videos` (post_id, title, topic, keywords, link, link_label, context, limits, dm_note, active) and `teqani.kv` with keys `automation`, `tasks/*`, `fan/*`, `ledger/*`. Functions: `teqani_video_all/upsert`, `teqani_kv_get/set/list` (list prunes by `p_max_age_sec`; pass 2592000 for a month).
- When editing `automation`, bump `rev` and keep the other fields.

## Instagram bot: Edge Function `igbot-webhook` (version 2)
Zernio `comment.received` → store comment → wait 60 s (`EdgeRuntime.waitUntil`) → plan → DM every real commenter (Private Reply) → public reply. Fallback: `pg_cron` job `igbot-sweep` every 2 minutes calls `?action=sweep`.

**Same design as TikTok: fixed Libyan-dialect templates, no model writes anything, so OpenRouter credits no longer matter.** The server owns the link.
- **Jev (TypeSafe)** gets the video (title, keyword, whether it has a link), the comment and the commenter's earlier comments, and makes one typed choice: `send` or `skip` (spam, ads, promo links, abuse). The bot skips only at confidence >= 0.75. If Jev is down, only a comment containing a link is skipped.
- **The code** decides the rest: video without link → thank-you public reply only (`no_link`); the same person already received the link on this video → public reply that it was sent before (`already`); otherwise the DM is `greeting + dm_note + tool_link` (link on its own line) and the public reply says it was sent (no link). If the Private Reply fails, the public reply asks them to message us first.
- `igbot.videos.dm_note` is the user-facing text added to the DM before the link (steps, extra links). It is sent verbatim; never write model instructions in it. Videos with two links: put the first in `dm_note`, the main one in `tool_link`. The site UI has no field for it yet: set it with SQL. `instructions` and `context` are no longer used by the bot.
- Each comment row records `model = 'template+jev'` and `tool_log` (Jev's choice and the plan). Dry run: `?action=decide-test&post_id=…&text=…` shows Jev's decision and the DM that would be sent, without sending anything (needs the webhook token; never write it here).

## TikTok bot: Edge Function `tiktok-webhook`
Current webhook target in Zernio (`teqani-tiktok-bot`). The old Vercel engine `teqani-tiktok` is kept but disconnected; its webhook URL was saved so it can be restored.

**Replies are fixed templates; no model writes them.** The code picks a Libyan-dialect template at random and fills in the video's link label. OpenRouter credits therefore cannot break replies (it is only a fallback for choosing a video when Jev is down). **The server, never a model, chooses and appends the link.**

### Who decides what
- **Jev (TypeSafe model `jev-latest`)** only makes typed choices, it never writes text. For each DM it receives the context: the last 10 messages of the conversation, the new messages, the videos the person commented on, the videos whose link we already sent, and a keyword hint. It answers two questions: `video` (which catalog video, or `none`; accepted only at confidence >= 0.6) and `action` (`send` / `ask` / `silent`; `silent` only stops the bot at confidence >= 0.75). Its API key lives in `teqani.kv` key `secrets/typesafe` (never in the repo, docs or memory). If Jev fails, a unique keyword match is used, then OpenRouter as the last resort, then the bot asks.
- **The code** applies the guards, builds the message from a template, appends `\n\n<link>` on its own line, and strips any other link.

### Video choice for DMs, in order
1. A video shared in the DM (`attachments[].payload.videoId`), or shared in the last 6 hours.
2. Jev with the full context (or a unique keyword if Jev has no answer). Generic words never count.
3. The video the person commented on (`fan/<id>.posts`), else a scan of recent comments.
4. Otherwise ask the person to share the video or name the skill. Never guess; ask at most once per 6 hours (`skip:already_asked`).

### Modes
`send` (first link), `chat` (link already sent: stay silent unless they say it failed or ask again, `skip:chat_no_intervene`), `ask`, `no_file` (video has no link).

### Owner takeover (the bot never talks over the owner)
Every bot DM time is stored in `fan.botOut`. If an outgoing message in the last 6 hours does not match a bot timestamp (+-120 s), the owner replied by hand and the bot stays silent for that conversation (`skip:owner_replied`). The bot only sends a link or asks which video; it never joins a conversation.

### Comments
Skipped if under 2 letters, praise-only without a request or keyword, or the video is not in the catalog. Otherwise a template: with a link, it asks the person to DM us first (TikTok forbids first DM) and never contains a link; without a link, it says the video has no file.

### Other
- `dm_note` (field of `teqani.videos`) is appended **verbatim** to the DM after the greeting. Write it as text the viewer reads (steps, commands on their own line, prerequisites), never as instructions to a model. Leave it empty if there is nothing to add.
- If a newer message arrives in the same conversation, the older task is skipped (`skip:newer_message_exists`).
- Debug: task log is `teqani.kv` keys `tasks/*` (`result` shows `dm:200 send|ask`, `skip:*`; `tools` shows `jev:<video>:<conf>`, `act:<action>:<conf>`). A dry run `?action=resolve-test&text=...` calls Jev without sending anything (needs the webhook token; never write it in the repo).
- Zernio quirks: in the message list the text is in `message` (not `text`), and webhook message IDs differ from list IDs, so compare by time.

## Zernio API (`https://zernio.com/api/v1`)
`/inbox/comments`, `/inbox/comments/{postId}` (read and reply), `/inbox/comments/{postId}/{commentId}/private-reply`, `/inbox/conversations/{id}/messages` (read and send), `PUT /webhooks/settings` (update with `webhookId`).

## Dialect and safety
Libyan only: «مكيف», «الضي», never «خلص»; future with «بـ»/«توا»; «يدير». No Egyptian, Tunisian, Syrian, Moroccan or Gulf wording. Don't message real people as a test; use a dry run (real reads, captured sends) or `resolve-test`. Don't re-send or re-queue replies to real people without the owner's approval.

## Open items
A `pg_cron` job `tiktok-sweep` (every 2 minutes, `?action=sweep`) to catch stuck TikTok tasks is not yet added; it needs the owner's approval.
