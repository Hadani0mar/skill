"""Create (and store) a prompted Gemini TTS voice in the API key's own project.
Voices are per-project: a voice id made with one key returns 404 with another key.
usage: GEMINI_API_KEY=... python3 create_voice.py "Display name" "<voice description>" [ar-LY] [male]
Prints the new voice id (voice_xxxxxxxx) and saves sample.wav."""
import base64, json, os, sys, urllib.request
name, desc = sys.argv[1], sys.argv[2]
lang = sys.argv[3] if len(sys.argv) > 3 else 'ar-LY'
gender = sys.argv[4] if len(sys.argv) > 4 else 'male'
body = {'store': True, 'voice': {'model': os.environ.get('TTS_MODEL', 'gemini-3.8-flash-tts'), 'type': 'prompted',
        'display_name': name, 'gender': gender, 'language_code': lang, 'prompted': {'input': desc}}}
req = urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/voices', data=json.dumps(body).encode(),
                             headers={'Content-Type': 'application/json', 'x-goog-api-key': os.environ['GEMINI_API_KEY']})
try:
    d = json.loads(urllib.request.urlopen(req, timeout=180).read())
except urllib.error.HTTPError as e:
    print('ERR', e.code, e.read().decode()[:800]); sys.exit(1)
sa = d.pop('sample_audio', None)
if sa: open('sample.wav', 'wb').write(base64.b64decode(sa['data']))
print(json.dumps(d, ensure_ascii=False)[:600])
