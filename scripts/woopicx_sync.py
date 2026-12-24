#!/usr/bin/env python3
"""Sync 3D icons from Woopicx (woopicx.com) into assets/icons/woopicx/.

  python3 scripts/woopicx_sync.py <request.json> [--size 512]   add new icons to the catalogue
  python3 scripts/woopicx_sync.py --restore [word]              download catalogued icons missing on this machine

The image files are ignored by git (the Woopicx licence forbids redistributing them); only catalog.json is committed.

Searches go through the public search pages of woopicx.com (no key needed). If WOOPICX_API_KEY is set in the
environment, the official API is used instead.

request.json:
  {"queries": [{"q": "wifi router", "category": "tech", "limit": 12, "collection": "basic3d"}, ...]}
  - q          what to search for (English works best)
  - category   folder the icons go in (lowercase letters, digits, dashes, underscores)
  - limit      how many results to take for this search (1-50, default 12)
  - collection basic3d | base | mobile-phone-mockup | saas-mockups | certificates | tattoo (default basic3d)

Each new icon is saved as a transparent WebP (cropped to the object, longest side --size px) under
assets/icons/woopicx/<category>/<slug>.webp and recorded in assets/icons/woopicx/catalog.json.
Icons already in the catalog (same uid) are skipped, so running a request twice adds nothing.
For the basic3d collection only icons with a transparent background are kept (photos in the same search are skipped).
A key, if used, is read from the environment only and never written anywhere.
"""
import io, json, os, re, sys, time, urllib.error, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent / 'assets' / 'icons' / 'woopicx'
API = 'https://api.woopicx.com/v1/search'
CDN = 'https://images.woopicx.com/assets/{uid}/{name}'
UA = {'User-Agent': 'Mozilla/5.0 (teqani icon sync)'}
COLLECTIONS = {'basic3d', 'base', 'mobile-phone-mockup', 'saas-mockups', 'certificates', 'tattoo'}

def search(key, q, collection, limit):
    body = json.dumps({'query': q, 'collection': collection, 'limit': limit, 'is_free': True}).encode()
    for attempt in range(8):
        req = urllib.request.Request(API, data=body, headers={'Content-Type': 'application/json', 'X-API-Key': key, **UA})
        try:
            return json.load(urllib.request.urlopen(req, timeout=60)).get('results', [])
        except urllib.error.HTTPError as e:
            if e.code == 429: time.sleep(int(e.headers.get('Retry-After') or 10)); continue
            if e.code == 401: sys.exit('Woopicx refused the key (401). Check the WOOPICX_API_KEY secret.')
            print(f'  search "{q}" failed: HTTP {e.code}'); return []
    print(f'  search "{q}" gave up after rate limits'); return []

def search_site(q, limit):
    """The public search page lists up to 50 results as JSON-LD (name + asset URL)."""
    url = 'https://woopicx.com/search/' + urllib.parse.quote(q)
    for attempt in range(4):
        try:
            html = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read().decode('utf-8', 'replace')
            break
        except Exception as e:
            print(f'  search "{q}": {e}'); time.sleep(5)
    else:
        return []
    out = []
    for block in re.findall(r'<script type="application/ld\+json">(.*?)</script>', html, re.S):
        try: data = json.loads(block)
        except Exception: continue
        if data.get('@type') != 'ItemList': continue
        for it in data.get('itemListElement', []):
            m = re.search(r'/asset/([0-9a-f-]{36})', it.get('url', ''))
            if m: out.append({'uid': m.group(1), 'title': it.get('name') or q})
    return out

def transparent(im):
    a = im.getchannel('A')
    return sum(a.histogram()[:16]) / (im.width * im.height) > 0.05

def slug(title, uid):
    s = re.sub(r'[^a-z0-9]+', '-', (title or 'icon').lower()).strip('-')
    s = re.sub(r'^(stylized|stylish|colorful|modern)-|(-in-isometric-view|-with-volumetric-design|-icon-design)$', '', s)
    return f"{s[:48].strip('-') or 'icon'}-{uid[:8]}"

def fetch(uid, size, need_alpha=False):
    for name in ('main.png', 'thumb.png', 'thumb.jpg'):
        try:
            data = urllib.request.urlopen(urllib.request.Request(CDN.format(uid=uid, name=name), headers=UA), timeout=90).read()
            im = Image.open(io.BytesIO(data)).convert('RGBA')
            if need_alpha and not transparent(im): return None, 'opaque'
            box = im.getchannel('A').point(lambda a: 255 if a > 8 else 0).getbbox()
            if box: im = im.crop(box)
            im.thumbnail((size, size), Image.LANCZOS)
            return im, name
        except Exception:
            continue
    return None, None

def restore(word='', size=512):
    """Download catalogued icons that are missing locally; word filters by title, search term or category."""
    word = word.lower()
    todo = [c for c in json.loads((ROOT / 'catalog.json').read_text())
            if not (ROOT / c['file']).exists() and word in f"{c['title']} {c['query']} {c['category']}".lower()]
    def one(c):
        im, _ = fetch(c['uid'], size)
        if im is None: return c['file']
        (ROOT / c['file']).parent.mkdir(parents=True, exist_ok=True)
        im.save(ROOT / c['file'], 'WEBP', quality=86, method=5)
    with ThreadPoolExecutor(8) as ex: failed = [f for f in ex.map(one, todo) if f]
    print(f'Restored {len(todo) - len(failed)} of {len(todo)} missing icons.')
    for f in failed: print(f'  could not download {f}')
    return failed

def main():
    args = sys.argv[1:]
    if args and args[0] == '--restore':
        sys.exit(1 if restore(' '.join(args[1:])) else 0)
    size = int(args[args.index('--size') + 1]) if '--size' in args else 512
    paths = [a for a in args if a.endswith('.json')]
    if not paths: sys.exit(__doc__)
    key = os.environ.get('WOOPICX_API_KEY', '').strip()
    catalog_path = ROOT / 'catalog.json'
    catalog = json.loads(catalog_path.read_text()) if catalog_path.exists() else []
    seen = {c['uid'] for c in catalog}
    todo = []
    for path in paths:
        for item in json.loads(Path(path).read_text()).get('queries', []):
            q = str(item.get('q', '')).strip()
            cat = str(item.get('category') or 'misc').strip().lower()
            col = item.get('collection') or 'basic3d'
            lim = max(1, min(50, int(item.get('limit') or 12)))
            if not q or not re.fullmatch(r'[a-z0-9_-]{1,40}', cat) or col not in COLLECTIONS:
                print(f'  skipped bad entry: {item}'); continue
            found = search(key, q, col, lim) if key else search_site(q, lim); time.sleep(1.2)
            fresh = [r for r in found if r['uid'] not in seen]
            for r in fresh[: lim if key else lim * 3]:
                seen.add(r['uid'])
                todo.append({'uid': r['uid'], 'title': r.get('title') or q, 'category': cat, 'query': q, 'collection': col, 'limit': lim, 'alpha': not key and col == 'basic3d'})
            print(f'  "{q}" → {len(found)} found, {len(fresh)} new')
    def work(c):
        im, src = fetch(c['uid'], size, c.pop('alpha'))
        if im is None: return None
        rel = Path(c['category']) / (slug(c['title'], c['uid']) + '.webp')
        (ROOT / rel).parent.mkdir(parents=True, exist_ok=True)
        im.save(ROOT / rel, 'WEBP', quality=86, method=5)
        return {**c, 'file': rel.as_posix(), 'width': im.width, 'height': im.height,
                'source': f"https://woopicx.com/asset/{c['uid']}", 'added': time.strftime('%Y-%m-%d')}
    added, taken = [], {}
    with ThreadPoolExecutor(8) as ex:
        for r in ex.map(work, todo):
            if not r or r['uid'] in {a['uid'] for a in added}: continue
            k = (r['query'], r['category'])
            if taken.get(k, 0) >= r.pop('limit'): (ROOT / r['file']).unlink(missing_ok=True); continue
            taken[k] = taken.get(k, 0) + 1; added.append(r)
    catalog += added
    catalog.sort(key=lambda c: (c['category'], c['title']))
    catalog_path.write_text(json.dumps(catalog, ensure_ascii=False, indent=1) + '\n')
    for (q, cat), n in taken.items(): print(f'  {q} → {n} into {cat}/')
    print(f'Added {len(added)} new icons. Catalog: {len(catalog)} icons.')

if __name__ == '__main__': main()
