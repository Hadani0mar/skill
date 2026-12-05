---
name: teqani-video-bot-setup
description: "Use after publishing any «تقني» video that asks viewers to comment for a file, link, or details. Adds its context and link to the bot site so the auto-reply works."
---

# Add a new video to the «تقني» auto-reply bot

**Rule:** every video we publish that tells viewers to comment (or DM) to get a file, link, or details MUST be added to the bot site, with its context and link, BEFORE or right when it goes live. If it isn't added, the bot can't answer correctly: on TikTok it falls back to a generic reply, and it must never guess a link from another video.

Bot site: https://teqani-instagram.vercel.app (login page: /login; ask the owner for the password, never store it). It manages both platforms, in separate sections, on one Supabase project. Full architecture: [docs/teqani-bot/README.md](../../docs/teqani-bot/README.md).

## Steps

1. **Get the video ID.** TikTok: the post ID in the video URL (~19 digits). Instagram: the post ID on the video page in the site (sync first with «مزامنة»).
2. **Open the video page** in the site (TikTok section: /tiktok → the video; Instagram section: /instagram → the video).
3. **Fill in these fields:**
   - **Title and topic:** one line on what the video teaches.
   - **Context:** the real content of the video (steps, commands, what it does and doesn't do). The bot answers questions ONLY from this, so write what a viewer might ask. Don't promise features the video doesn't show.
   - **Link and its label:** the exact link or file and a short name for it. One link per video.
   - **Keywords** (TikTok): the specific word(s) people write in the comment (a TypeSafe model, Jev, also reads the title/topic/keywords to pick the video, so keep the title and topic specific). Use words unique to THIS video. Never use generic words like «رابط», «ابعت», «ملف», «مهارة», «كيف», «تقني»: they match every video and cause wrong links.
   - **Limits:** what the bot must not say (other videos, unsupported features).
   - **DM note:** text the viewer will read, appended word for word to the DM after the greeting (TikTok replies are templates, no model rewrites it). Write steps, exact commands on their own line and prerequisites in Libyan dialect. Never write instructions to a model («رد باسلوب…»); leave it empty if there is nothing to add.
   - Instagram: put the main link in the tool link field. If the DM needs steps or a second link, set the video's `dm_note` (column `igbot.videos.dm_note`, via SQL for now); it is sent verbatim before the link. The Instagram bot no longer uses the context/instructions fields to write replies.
4. **Turn the bot on for the video.** TikTok: enable on the video page or in the automation page (or "all videos"). Instagram: bot enabled on the video.
5. **Test before relying on it.** Use the test page (Instagram), or check the first real comments and DMs in the log. Confirm the DM carries THIS video's link and the public comment has no link. Never test by messaging real people; use a dry run.

## Reply rules the bot follows (don't contradict them in the fields)

- Link goes only in the DM, on its own line at the end. The public comment says it was sent in the DMs and never contains a link.
- On TikTok the account can't DM first: the comment reply asks the person to message us first, then the DM sends the file.
- Libyan dialect only. Say «مكيف» (never «كونديشن»), «الضي» (never «الضو»), never «خلص». Future with «بـ» or «توا», not «حـ».
- On both TikTok and Instagram the replies are fixed templates and the link is added by the server; the bot never joins a conversation and stays silent once the owner has replied by hand.
- If a video has no file or link, leave the link empty: the bot then tells people the video has no file instead of inventing one.
