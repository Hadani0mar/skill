# Setup

`python scripts/check.py` lists what is missing. Installing software and registering an MCP changes the user's computer: show the command and get a yes first.

## EffectCraft
Installed by the ArtCraft launcher. The CLI is looked for in `EFFECTCRAFT_CLI`, on PATH, then in `%LOCALAPPDATA%\Programs\ArtCraft\EffectCraft\`. Register its MCP with access to the films folder only:

```powershell
claude mcp add effectcraft -- "$env:LOCALAPPDATA\Programs\ArtCraft\EffectCraft\effectcraft-cli.exe" mcp --automation-read-root "FILMS_FOLDER" --automation-write-root "FILMS_FOLDER"
```

## Pinterest MCP
Included in `mcp/pinterest` (sunkimk/pinterest-mcp 1.2.0, MIT, no login, no key). Its packages are not included:

```powershell
npm ci --ignore-scripts --omit=dev --prefix "SKILL_FOLDER\mcp\pinterest"
```
```powershell
claude mcp add pinterest -e MCP_PINTEREST_DOWNLOAD_DIR="FILMS_FOLDER\pinterest" -- node "SKILL_FOLDER\mcp\pinterest\src\server.js"
```

New MCP tools appear in the next session. `pins.mjs` works at once, because it uses the same module without the server. If the packages are installed elsewhere, set `PINTEREST_MCP_DIR`.

It reads public Pinterest pages without an account, so it can stop working when Pinterest changes. Search a few queries, not hundreds.

## Python
```powershell
pip install numpy opencv-python pillow playwright imageio-ffmpeg
```
```powershell
playwright install chromium
```

## Voice
`GEMINI_API_KEY` as an environment variable. Never print it or write it in a file. The free tier allows about 10 requests a day per model; `voice.py` sends five lines per request. When it is used up: `voice.py P --script` prints the text, the user records it or makes it in Google AI Studio (voice Orus), and `voice.py P --from file.wav` cuts it into lines. Do not add acting instructions to the text, they get read aloud.

## Sending (optional)
With the Zernio connector: `list_accounts`, `create_media_upload`, upload with curl from inside the file's folder (curl fails on Arabic paths), `complete_media_upload`, then `send_message` (WhatsApp: as a file, up to 100 MB, within 24 h of the other side's last message) or `create_post`. Each needs the user's yes on recipient or account, text and time.
