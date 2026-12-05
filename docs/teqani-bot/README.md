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

## Instagram bot: Edge Function `igbot-webhook` (Deno)
Zernio `comment.received` → store comment → wait 60 s (`EdgeRuntime.waitUntil`) → agent reads video context, DMs every commenter (Private Reply), then replies publicly. Fallback: `pg_cron` job `igbot-sweep` every 2 minutes calls `?action=sweep`. Model via OpenRouter (key is set in the site's settings).

## TikTok bot: Edge Function `tiktok-webhook`
Current webhook target in Zernio (`teqani-tiktok-bot`). The old Vercel engine `teqani-tiktok` is kept but disconnected; its webhook URL was saved so it can be restored.

**The model never chooses the link; the server does.** Video choice for DMs, in order:
1. A video shared in the DM (TikTok sends `attachments[].payload.videoId`).
2. A skill/tool named in the text, even misspelled («سيتكمان»): unique keyword match, then a small model classification. Generic words never count.
3. The video the person commented on (`fan/<id>.posts`).
4. Otherwise ask the person to share the video or name the skill. Never guess.

The server appends the chosen video's link on its own line and strips any link the model wrote. TikTok cannot DM first, so the public reply asks the person to message us, then the DM sends the file. A video without a link gets a "no file" reply. If a newer message arrives in the same conversation, the older task is skipped (`skip:newer_message_exists`).

Zernio quirks: in the message list the text is in `message` (not `text`), and webhook message IDs differ from list IDs, so compare by time.

## Zernio API (`https://zernio.com/api/v1`)
`/inbox/comments`, `/inbox/comments/{postId}` (read and reply), `/inbox/comments/{postId}/{commentId}/private-reply`, `/inbox/conversations/{id}/messages` (read and send), `PUT /webhooks/settings` (update with `webhookId`).

## Dialect and safety
Libyan only: «مكيف», «الضي», never «خلص»; future with «بـ»/«توا»; «يدير». No Egyptian, Tunisian, Syrian, Moroccan or Gulf wording. Don't message real people as a test; use a dry run (real reads, captured sends).

## Open items
A `pg_cron` job `tiktok-sweep` (every 2 minutes, `?action=sweep`) to catch stuck TikTok tasks is not yet added; it needs the owner's approval.
