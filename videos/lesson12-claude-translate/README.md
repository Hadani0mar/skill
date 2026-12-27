# الدرس 12 من كورس كلود: كلود يترجملك ويعلمك 50 لغة

فيديو عمودي لقناة [@teqani.ly](https://www.tiktok.com/@teqani.ly): ‏1080×1920، ‏60 فريم، ‏29.5 ثانية.

- **الفيديو الجاهز:** [`teqani-lesson12.mp4`](teqani-lesson12.mp4)
- **صورة خطوات الرد على «لغة»:** [`steps.jpg`](steps.jpg)
- **الكود:** [`src/index.tsx`](src/index.tsx) (Remotion)
- **نص الصوت:** [`script.txt`](script.txt)

## التشغيل

يحتاج Node 20 أو أحدث، وFFmpeg.

```bash
npm install
node render.mjs still 0 6.9 11.3 15.7   # صور للفحص السريع
node render.mjs                          # الفيديو كامل في out/lesson12.mp4
```

الرندر الكامل ياخذ حوالي 15 دقيقة على معالج بنواتين، لأن كل فريم يترسم 3 مرات لضبابية الحركة.

## وين تعدّل

| تبي تبدّل | المكان في `src/index.tsx` |
|---|---|
| حركة الكاميرا بين المشاهد | `W` و`MOVES` |
| الدخول في زر Start | `Z0`، `Z1`، `Z2` |
| السطور فوق المشاهد | عناصر `Cap` في آخر الملف |
| مؤثرات الصوت وتوقيتها | `FX` |

`src/amp.json` قوة الصوت لكل فريم، وهي اللي تحرك الهالة والموجة. لو بدّلت الصوت، لازم تحسبها من جديد وتضبط التوقيتات. و`src/dots.json` نقاط الكرة الأرضية، وتتولد بالأمر `npm run dots`.

## الحقوق

- مؤثرات الصوت: Kenney Interface Sounds، ‏CC0 (الترخيص في `public/sfx`).
- خط Kufam: ‏SIL Open Font License 1.1.
- خريطة العالم: Natural Earth عن طريق `world-atlas`.
- Remotion عنده ترخيص خاص للشركات: https://remotion.dev/license
- شعار Claude وواجهته ملك Anthropic، ومستعملين هنا للشرح فقط.
