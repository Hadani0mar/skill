# توليد الصوت (ما تولدش بعد)
```bash
cd docs/channel/briefs/2026-12-26-10k-contest
GEMINI_API_KEY='...' python3 ../../../../skills/teqani-course/scripts/gemini_tts.py vo.wav \
  "$(jq -r .voice tts.json)" "$(jq -r .style tts.json)" "$(jq -r .text tts.json)"
```
ثم قص السكتات إلى 0.15ث بـ `trim_silence.py`. المفتاح من البيئة فقط.

قبل النشر: تأكد إن عندك 3 دعوات متاحة، وعطّل الرد بالرابط في البوت لهذا الفيديو.
