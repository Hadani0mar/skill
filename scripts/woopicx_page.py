#!/usr/bin/env python3
"""Build the «مزامنة أيقونات Woopicx» page's data from assets/icons/woopicx/catalog.json.
  python3 scripts/woopicx_page.py <outdir>
Writes <outdir>/icons.json ([title, category, query, file, uid, sheet, cell] per icon) and
<outdir>/sprites/s<N>.webp (12 x 12 cells of 96 px each), the files the page shows its thumbnails from.
Icons missing on this machine are downloaded first."""
import json, sys
from pathlib import Path
from PIL import Image
from woopicx_sync import restore

ROOT = Path(__file__).resolve().parent.parent / 'assets' / 'icons' / 'woopicx'
C, N = 96, 12
out = Path(sys.argv[1] if len(sys.argv) > 1 else 'wxpage'); (out / 'sprites').mkdir(parents=True, exist_ok=True)
cat = json.loads((ROOT / 'catalog.json').read_text())
if any(not (ROOT / x['file']).exists() for x in cat) and restore():
    sys.exit('Some icons could not be downloaded; the page was not built.')
per = N * N
for s in range(0, len(cat), per):
    sheet = Image.new('RGBA', (N * C, N * C), (0, 0, 0, 0))
    for j, x in enumerate(cat[s:s + per]):
        im = Image.open(ROOT / x['file']).convert('RGBA'); im.thumbnail((C - 6, C - 6), Image.LANCZOS)
        sheet.alpha_composite(im, ((j % N) * C + (C - im.width) // 2, (j // N) * C + (C - im.height) // 2))
    sheet.save(out / 'sprites' / f's{s // per}.webp', 'WEBP', quality=82, method=6)
rows = [[x['title'], x['category'], x['query'], x['file'], x['uid'], i // per, i % per] for i, x in enumerate(cat)]
(out / 'icons.json').write_text(json.dumps(rows, ensure_ascii=False, separators=(',', ':')))
print(f'{len(rows)} icons, {(len(rows) + per - 1) // per} sprite sheets in {out}')
