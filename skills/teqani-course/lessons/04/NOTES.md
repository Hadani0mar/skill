# Lesson 04 — Claude + Google Sheets (shortages list)

Status (11 Dec 2026): script, caption and film page (Film24 + ending Film24e, next lesson 05) written and bundled.
NOT rendered and NOT voiced: the session that wrote it had no GEMINI_API_KEY and no Chromium (cdn.playwright.dev blocked).
`V` in Film24.tsx holds ESTIMATED word starts (est_words.json); after recording, replace them and WORDS with Whisper times,
and set ehfz/video/tabe/dars3/end in cues24e.json.

Academy source: Claude 101 › Connecting your tools (https://academy.claude.com/courses/claude-101/connecting-your-tools).

Facts checked (11 Dec 2026):
- Google Drive connector reads Google Sheets (as CSV, every tab) and Claude reads the file's current content each message.
  Connect at claude.ai › Customize › Connectors › Google Drive › Connect (button then reads Disconnect).
  https://claude.com/docs/connectors/google/drive
- A connected connector is available on web, desktop and mobile; the mobile app supports remote connectors.
  https://claude.com/docs/connectors/getting-started.md
- Help Center: Google Workspace connectors "available for all users"; live editing of Sheets is a separate connector,
  web (Chrome) / desktop only; the Sheets add-on is paid plans (beta, 6 Oct 2026).
  https://support.claude.com/en/articles/10166901-use-google-workspace-connectors
Not confirmed: whether connecting can be done from the phone app; whether the Drive connector must be switched on per chat
on the phone (+ menu); the exact wording of the phone's tool/source line (Film24 shows only Drive + Sheets marks and the
file name, no verb); whether Free plans get Drive (the script makes no plan claim).

Icons (Woopicx, "Image from Woopicx.com"): engine/assets/wx4 — box, jet, missing, keeper, globe, sync, alert, share.
