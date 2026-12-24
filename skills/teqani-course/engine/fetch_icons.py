#!/usr/bin/env python3
"""Download the 3D icons used by lessons 02 (assets/wx) and 03 (assets/wx3) from Woopicx.

  python3 skills/teqani-course/engine/fetch_icons.py

They are not in git because the Woopicx licence forbids redistributing them. Needs Pillow."""
import sys
from pathlib import Path
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[2] / 'scripts'))
from woopicx_sync import fetch

# (folder, longest side in px): name -> Woopicx asset id
ICONS = {
    ('wx', 640): {
        'adder': 'ea9f2ad3-0100-4b19-93d9-7014c0029a3e',
        'calendar': '904790bf-e0ab-4cb0-9f1c-a6456dbc80c7',
        'coins': '110cccfe-6eec-4f44-bb27-aac8ccaf432a',
        'goods': '7ff74b09-d367-4fcc-bc64-94fec2e98e09',
        'notebook': 'afb7ce79-abd9-4660-8273-99d04b1b7062',
        'power': 'e2e39d19-0437-4c05-8311-92ded45f2fe3',
        'router': 'c73378a8-d5f3-410d-a803-30103969c8ed',
        'shop': '40ab58d7-e40a-4bfb-a700-92009f0c604d',
        'staff': 'ff091a59-1d70-4276-b0a5-2bb8c4e38704',
        'warn': 'cbd836a9-2d50-41b6-9252-46d57ae7816d',
    },
    ('wx3', 512): {
        'bubble': 'aec13902-145f-43a8-aea9-51e0a52249ce',
        'cap': '18df7cbc-3872-4935-b4a1-0dc89d1f2386',
        'exam': 'bba6fa7c-5121-4057-bd13-bf06ed44ff4c',
        'folder': '026d20b4-deed-4b08-b06d-efd9392d0440',
        'gear': 'c5783341-4856-4a5f-8434-7e7038406abc',
        'manual': '5d142a0c-e767-4615-852e-8acc8cee224a',
        'page': '1e31ea88-7414-4dc8-a5b3-b5cc341cfaa7',
        'stack': '58665e5c-0c47-4d97-9bc2-24561605638e',
        'toolbox': '8aea813e-45ca-4fef-aa35-f593c58d1083',
    },
}

failed = []
for (folder, size), names in ICONS.items():
    (HERE / 'assets' / folder).mkdir(parents=True, exist_ok=True)
    for name, uid in names.items():
        path = HERE / 'assets' / folder / f'{name}.webp'
        if path.exists(): continue
        im, _ = fetch(uid, size)
        if im is None: failed.append(f'{folder}/{name}'); continue
        im.save(path, 'WEBP', quality=86, method=5)
print('Failed: ' + ', '.join(failed) if failed else 'All lesson icons are ready.')
sys.exit(bool(failed))
