# Woopicx 3D icons

**The image files are not in this repo.** The Woopicx licence forbids redistributing them, so only the catalogue is
committed and git ignores the images. Download them from Woopicx with `python3 scripts/woopicx_sync.py --restore`
(all) or `--restore rocket` (matching icons only).

The catalogue covers 1,500+ transparent 3D icons from [Woopicx](https://woopicx.com), cropped to the object, longest side 512 px, WebP.
`catalog.json` lists every icon: `uid`, `title`, `category`, `query`, `file` (path in this folder), `width`, `height`,
`source` (its page on Woopicx) and `added`.

Folders: `tech`, `ai_code`, `office`, `money`, `security`, `social`, `home_life`, `media`, plus any category a request adds.

## Credit and terms

Images from Woopicx.com. On the free plan Woopicx asks for a credit line («Image from Woopicx.com») wherever an icon
is used; subscribers don't need one. Woopicx's licence (woopicx.com/license) allows commercial use and editing, and
forbids selling or redistributing the images as they are. Use them inside designs and videos, not as a resale pack.

## Adding icons

- From the «مزامنة أيقونات Woopicx» page: add search terms, pick a folder, press «زامن توا». It fires the Claude
  scheduled task «مزامنة أيقونات Woopicx», which runs the sync below, commits the updated catalogue straight to main and refreshes the page.
- Locally: `python3 scripts/woopicx_sync.py <request.json>` (searches the public woopicx.com search pages; set
  `WOOPICX_API_KEY` to use the official API instead), then `python3 scripts/woopicx_page.py <outdir>` for the page's data.

```json
{"queries": [{"q": "rocket", "category": "tech", "limit": 12, "collection": "basic3d"}]}
```

For the 3D collection only icons with a transparent background are kept. Icons already in the catalog are skipped.
