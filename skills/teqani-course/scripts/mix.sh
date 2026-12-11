#!/bin/bash
# Put the voice under a silent picture, then lay the sound effects with ContentSkills' house mix
# (vendor/contentskills/pipeline/sounds.py: voice normalised to -14 LUFS, effects set against the voice, peaks kept
# under -1.5 dBTP). The voice itself is never edited.
#   bash mix.sh <picture.mp4> <voice.wav> <sfx_plan.json> <out.mp4>
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"; VEND="$HERE/../vendor/contentskills"
pic="$1"; voice="$2"; plan="$3"; out="$4"; tmp="$(mktemp -d)"
ffmpeg -v error -y -i "$pic" -i "$voice" -map 0:v -map 1:a -c:v copy -af apad -c:a pcm_s24le -shortest "$tmp/with_voice.mov"
python3 - "$plan" "$VEND/library/_shared/sfx" "$tmp/plan.json" <<'PY'
import json, sys
p = json.load(open(sys.argv[1])); p['sfxDir'] = sys.argv[2]; p.setdefault('voiceLufs', -14)
p['report'] = sys.argv[3].replace('plan.json', 'sound-report.json'); json.dump(p, open(sys.argv[3], 'w'))
PY
python3 "$VEND/pipeline/sounds.py" "$tmp/with_voice.mov" "$out" "$tmp/plan.json"
cat "$tmp/sound-report.json"; rm -rf "$tmp"
