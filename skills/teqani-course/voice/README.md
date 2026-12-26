# صوت قناة «تقني»

- **المعرّف:** `voice_1nn9zk6feyri` (صوت مصمَّم في Gemini TTS)
- **الموديل:** `gemini-3.8-flash-tts`
- **الإعدادات وأسلوب الإلقاء:** `voice.json`
- **المفتاح:** من متغير البيئة `GEMINI_API_KEY` فقط. ممنوع كتابته في المستودع.
- **مهم:** الصوت مربوط بمشروع المفتاح اللي صممه، ومفتاح مشروع ثاني ما يقدرش يستعمله.

## الاستعمال

```bash
GEMINI_API_KEY=... python3 ../scripts/gemini_tts.py out.wav voice_1nn9zk6feyri "<style>" "<النص>"
python3 ../scripts/trim_silence.py out.wav voice.wav 0.15
```
