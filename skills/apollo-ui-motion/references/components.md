# مكتبة المكونات (مقاسات إطار 1080×1920)

كل المكونات تحاكي UI kit حقيقي (iOS/macOS/Spotify/Apple Store). الحجم المرجعي: المرجع الأصلي بُني على عرض ~390px، فاضرب ×2.6 تقريباً، ثم قيّد العرض بـ 620px لمنطقة تيك توك الآمنة.

## الأساسيات
```css
:root { --canvas:#EDEDED; --dark:#1A1A1E; --dark2:#26262B; --ink:#111111; --sub:#6E6E73; --mute:#8E8E93; --blue:#0A84FF; --ok:#30C75E; }
#canvas { position:absolute; inset:-128px; background-color:var(--canvas);
  background-image:linear-gradient(to right,rgba(0,0,0,.05) 2px,transparent 2px),linear-gradient(to bottom,rgba(0,0,0,.05) 2px,transparent 2px);
  background-size:128px 128px; }
/* الظل يوضع على الأب لأن clip-path يقص ظل العنصر نفسه */
#shapeWrap { position:absolute; inset:0; filter:drop-shadow(0 40px 50px rgba(0,0,0,.20)) drop-shadow(0 6px 14px rgba(0,0,0,.08)); }
#shape { position:absolute; inset:0; background:var(--dark); clip-path:inset(...round 60px); }
```
بطاقة بيضاء مستقلة (بدون morph): `background:#fff; border-radius:48px; border:1px solid rgba(0,0,0,.06); box-shadow:0 32px 80px -16px rgba(0,0,0,.14);`

## المكونات
| المكون | المقاس | الشكل | المحتوى |
|---|---|---|---|
| أيقونة تطبيق (Squircle) | 230×230، r=60 (26%) | داكن أو أبيض + ظل | شعار 70% من المساحة، الاسم تحتها 34px `#6E6E73` |
| درج تطبيقات (Tray) | 620×300، r=64، داكن | شبكة 3×2 أيقونات 104px بزوايا 26% داخل `perspective:900px` و `rotateY 18° rotateX 10°` | نص صغير 30px أبيض 72% في الزاوية |
| شريط بحث/كتابة (Pill) | 620×120، r=60، `#121214`، حد 1px أبيض 12% | زر إرسال دائري 84px بلون التطبيق | نص 30px يتكتب حرفاً حرفاً (placeholder بلون `#8E8E93`) |
| قائمة داكنة (List card) | 620×520، r=56 | رأس 34px + شارة وقت زرقاء شفافة | صفوف 112px: أيقونة 84px، رقم رمادي، عنوان 30px أبيض، شارة `OPEN/DONE` 22px وزن 900 `letter-spacing:.04em` زرقاء ثم خضراء، فاصل 2px أبيض 6% |
| ويدجت أبيض | 620×300، r=56 | عنوان 30px + رقم كبير 44px | خلايا أيام 92×132 r=26 `#F2F2F5`، دائرة تتعبى `#30C75E` مع ✓ |
| رسالة (Slack/Chat) | 620×560، r=56، أبيض | شريط علوي 96px بحد سفلي `#eee` + شعار القناة | صورة مرسل 72px r=18، اسم 28px + شارة APP، نقاط 84px r=22 `#F6F6F8` بدائرة لون 24px |
| إشعار | 620×170، r=34، أبيض | أيقونة 84px يمين | سطر تطبيق 22px رمادي، عنوان 30px، سطر 24px رمادي |
| بطاقة منتج | 760×580، r=48، أبيض | صورة منتج أعلى النصف، زر ثلاث نقاط | عنوان 44px وزن 700، فرعي 32px `#86868B`، سهم ▾ |
| Sheet ألوان داكن | 800×940، r=56، تدرج `#2C2C2E→#1C1C1E` | صورة كبيرة | Swatches دائرية 64px بفاصل 28px، المختار بحلقة `3px #0071E3` بإزاحة 4px |
| لوحة مواصفات | 920×640، r=52 (قيّدها بـ 620 في تيك توك) | عمودان 55/45 | صفوف أيقونة 48px + نص 26px وزن 600 + زر شراء |
| زر CTA | 200×72، pill، `#0071E3` | ظل `0 8px 24px rgba(0,113,227,.35)` | نص 28px وزن 600 أبيض |
| موافقة (Approval) | 620×300، r=56، داكن | سؤال 34px أبيض + سطر 25px رمادي | زرين 260×96: أساسي أبيض (يتحول أخضر «✓») وثانوي `#26262B` |
| مؤشر نقرة | دائرة 70px أبيض 55% + حد 3px | — | يتحرك `power2.inOut` 0.5ث ثم ضغط 0.9 |
| Progress | ارتفاع 26px r=13 | تعبئة بـ scaleX من اليمين | نسبة مئوية 32px |
| لوك أب الختام | أيقونتان 200px + «+» 72px | خلفية `#121212` | اسم 84px أبيض LTR، سطر 32px رمادي، زر أبيض «تابع تقني» 300×84، @handle 28px |

## قواعد
- مكون واحد بطل في كل لحظة. العناصر الثانوية (نص هادئ، مؤشر) فقط.
- الزوايا تكبر مع الحجم: 34 (إشعار) → 48–56 (بطاقات) → 60–64 (pill/tray).
- الألوان على الشاشة ≤ 5–7، كلها من الأيقونات الحقيقية + الأزرق/الأخضر النظاميين.
- المكون داكن؟ النص أبيض والثانوي `#8E8E93`. أبيض؟ النص `#111` والثانوي `#6E6E73`.

---

# مكتبة الكلاسات الجاهزة: `template/assets/apollo-ui.css`

اربطها في أي تكوين: `<link rel="stylesheet" href="assets/apollo-ui.css">` وضع `class="a"` على الجذر. كل مكوّن فاتح افتراضياً، وأضف `is-dark` للنسخة الداكنة. المعاينة: `template/gallery.html` (وصورتها `references/gallery-preview.jpg`).

| المجموعة | الكلاسات |
|---|---|
| خلفية | `a-canvas` (رمادي + شبكة)، `a-canvas--apple` (تدرج Apple) |
| أسطح | `a-card` (+`is-dark`)، `a-card__head`، `a-card__sub`، `a-material` (زجاج مُصنفر) |
| أيقونات | `a-icon` بأحجام `--s` 84 / افتراضي 120 / `--l` 200 / `--xl` 230، `a-icon__badge` (عداد أحمر)، `a-glyph` (أيقونة واجهة Lucide) |
| مجموعات أيقونات | `a-dock` (رصيف زجاجي/داكن)، `a-grid` (شبكة 3 أعمدة) |
| إدخال | `a-search` (+`is-dark`)، `a-search__text` (+`is-typed`)، `a-caret`، `a-send` |
| أزرار | `a-btn` + `--filled / --tinted / --gray / --white / --success / --danger`، أحجام `--s`، `--icon` |
| شارات | `a-badge` (+`--done`، `--new`)، `a-chip` (+`is-on`) |
| قوائم | `a-list`، `a-row`، `a-row__num`، `a-row__body`، `a-row__t`، `a-row__s`، `a-chev` |
| تحكم | `a-toggle` (+`is-on`)، `a-seg` + `a-seg__opt` + `a-seg__thumb`، `a-slider` + `__fill` + `__thumb`، `a-stepper` |
| تقدم | `a-progress` + `a-progress__fill` (حرّك `scaleX`)، `a-ring` (SVG dashoffset) |
| تنبيهات | `a-notif` (+`is-dark`)، `a-island` (+`--expanded`)، `a-toast` (+`--ok`) |
| حوارات | `a-alert` + `__t/__b/__btns`، `a-sheet` + `__grab`، `a-menu` + `a-menu__item` (+`is-hover`، `is-danger`) |
| محادثة | `a-chat`، `a-bubble--me` / `--them`، `a-typing` |
| ميديا | `a-player` (+`is-dark`)، `__art`، `__ctrls`، `a-swatches` + `a-swatch` (+`is-on`) |
| بيانات | `a-stat` + `a-stat__delta`، `a-bars` (عناصر `i`، `is-dim`)، `a-days` + `a-day` + `a-day__dot`، `a-upload` |
| أشخاص | `a-avatar`، `a-avatars` (متراكبة) |
| تنقل | `a-tabbar` + `a-tab` (+`is-on`)، `a-dots` |
| تجارة | `a-price`، `a-plan` (+`is-on`) |
| تفاعل | `a-tap` (مؤشر نقرة، `--dark` على الخلفيات الفاتحة) |

قاعدة الحركة مع هذه الكلاسات: GSAP يحرّك `x/y/scale/opacity/clipPath/backgroundColor` فقط، ولا تضع `transform` في CSS على عنصر يحركه GSAP (استثناء: `fromTo`). لتغيير حالة (toggle، chip، swatch) استخدم `tl.set(el, {className: "+=is-on"}, t)` أو حرّك اللون مباشرة.

# Liquid Glass (مكونات Apple الزجاجية الحقيقية)

`vendor/liqui/kit/liqui.css` + `liqui-glass.js` (MIT، مشروع liqUI9): زجاج بانكسار حقيقي (SVG displacement + chromatic dispersion) وأزرار `.btn--glass`، `.seg`، `.slider`، `.toggle`، `.tabbar`، `.toolbar`. المعرض: `vendor/liqui/demo/index.html` و7 شاشات في `demo/screens/`. القواعد: الزجاج للعناصر الوظيفية فقط (أزرار، أشرطة) وليس للبطاقات، ويحتاج محتوى خلفه لينكسر (صورة/تدرج متحرك)، وزر واحد ملوّن (tinted) في كل مشهد. التفاصيل: `references/apple-hig/liquid-glass-web/GUIDE.md`.
