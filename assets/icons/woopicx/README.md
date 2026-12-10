# Woopicx 3D icons

1,400+ transparent 3D icons from [Woopicx](https://woopicx.com), cropped to the object, longest side 512 px, WebP.
`catalog.json` lists every icon: `uid`, `title`, `category`, `query`, `file` (path in this folder), `width`, `height`,
`source` (its page on Woopicx) and `added`.

Folders: `tech`, `ai_code`, `office`, `money`, `security`, `social`, `home_life`, `media`, plus any category a request adds.

## Credit and terms

Images from Woopicx.com. On the free plan Woopicx asks for a credit line («Image from Woopicx.com») wherever an icon
is used; subscribers don't need one. Woopicx's licence (woopicx.com/license) allows commercial use and editing, and
forbids selling or redistributing the images as they are. Use them inside designs and videos, not as a resale pack.

## Adding icons

- From the «مزامنة أيقونات Woopicx» page: pick searches and a folder, press sync. A Claude scheduled task writes a
  request file here and the `Woopicx icon sync` workflow downloads and commits the icons.
- By hand: put a request file in `requests/` and push, or run the workflow with a request, or locally:
  `WOOPICX_API_KEY=… python3 scripts/woopicx_sync.py assets/icons/woopicx/requests/<file>.json`

```json
{"queries": [{"q": "rocket", "category": "tech", "limit": 12, "collection": "basic3d"}]}
```

The workflow needs the repository secret `WOOPICX_API_KEY` (Settings → Secrets and variables → Actions).
Icons already in the catalog are skipped.
