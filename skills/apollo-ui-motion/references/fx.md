# مكتبة التأثيرات القابلة للفيديو: `template/assets/apollo-fx.js`

تأثيرات مكتوبة من الصفر على GSAP، كلها تشتغل على خط زمني متوقف (paused) وتتحسب من الوقت، فتطلع نفس النتيجة في المعاينة والرندر. تغطي أشهر الأنماط اللي في React Bits وAceternity بدون نسخ كودهم. المعاينة الحية: `template/fx-demo.html` (انسخه كـ `index.html` في مشروع وشغّل `npx hyperframes snapshot`).

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<script src="assets/apollo-fx.js"></script>
<script>
  const tl = gsap.timeline({ paused: true });
  FX.blurText(tl, "#title", 0.2);                 // (tl, target, at, options)
  window.__timelines = { main: tl }; tl.seek(0);
</script>
```
القاعدة: استدعِ كل التأثيرات **قبل** تسجيل الخط الزمني (كلها تبني عناصرها مرة وحدة بشكل متزامن). النص العربي يتقسم بالكلمة فقط.

## نصوص
| الدالة | يقابل | الخيارات المهمة |
|---|---|---|
| `FX.blurText(tl, el, at, {stagger, blur, y, dur})` | BlurText / Text Generate | كلمات تتوضح من ضباب واحدة ورا وحدة |
| `FX.riseText(tl, el, at, {stagger, rot})` | SplitText | كلمات تطلع من تحت قناع |
| `FX.typewriter(tl, el, at, {text, cps, caret})` | TextType / Typewriter | يرجع وقت النهاية |
| `FX.flipWords(tl, el, at, {words, hold, color})` | FlipWords / RotatingText | كلمة تتبدل في مكانها |
| `FX.scramble(tl, el, at, {text, dur, chars})` | DecryptedText / Encrypted / Scrambled | حروف عشوائية ثابتة البذرة (عربي أو لاتيني تلقائياً) |
| `FX.countUp(tl, el, at, {from, to, dur, prefix, suffix, format})` | CountUp | عدّاد |
| `FX.shine(tl, el, at, {base, hi, repeat})` | ShinyText | لمعة تعدّي على النص |
| `FX.gradientText(tl, el, at, {colors, dur})` | GradientText / Colourful Text | تدرج ألوان يتحرك |
| `FX.highlight(tl, el, at, {color, height})` | Hero Highlight / Pointer Highlight | خط ماركر ينمو تحت كلمة |
| `FX.splitFlap(tl, el, at, {bg, fg})` | SplitFlapText / Text Flipping Board | لوحة مطار (لاتيني وأرقام) |

## خلفيات (مرّر حاوية بحجم الإطار أو `{w,h}`)
| الدالة | يقابل |
|---|---|
| `FX.dotGrid(tl, box, at, {gap, color, pulseColor, speed, cx, cy})` | DotGrid / Dotted Glow — موجة نبض من نقطة |
| `FX.aurora(tl, box, at, {colors, dur, opacity})` | Aurora / Background Gradient Animation |
| `FX.meteors(tl, box, at, {count, dur, len, color})` | Meteors / Shooting Stars |
| `FX.beams(tl, box, at, {count, color, stroke, repeat})` | Background Beams / Tracing Beam |
| `FX.spotlight(tl, box, at, {color, from, to})` | Spotlight / Lamp |
| `FX.sparkles(tl, box, at, {count, color})` | Sparkles / Glowing Stars |
| `FX.gridRipple(tl, box, at, {cell, ox, oy, color, step})` | Background Ripple / Background Boxes |

## حركات مكونات
| الدالة | يقابل |
|---|---|
| `FX.marquee(tl, track, at, {dur, reverse})` | Infinite Moving Cards / LogoLoop (كرر محتوى المسار مرتين) |
| `FX.cardStack(tl, ".card", at, {interval, gap, cycles})` | Card Stack / Stack / CardSwap |
| `FX.movingBorder(tl, el, at, {color, width, dur, turns})` | Moving Border / StarBorder / BorderGlow |
| `FX.dockMagnify(tl, ".icon", at, {from, to, max, range})` | Floating Dock / Dock (حط `data-cx` لكل أيقونة) |
| `FX.statefulButton(tl, btn, at, {wait, done, okColor})` | Stateful Button |
| `FX.steps(tl, ".row", at, {interval, color})` | Multi Step Loader / Stepper (عنصر `.fx-dot` داخل الصف) |
| `FX.tilt(tl, el, at, {from, to, dur})` | 3D Card / Comet Card / TiltedCard مع لمعة |
| `FX.focus(tl, ".card", at, index, {blur})` | Focus Cards |
| `FX.terminal(tl, el, at, lines, {cps})` | Terminal |

أي مكوّن ثاني من الكتالوجات (`react-bits.md`، `aceternity.md`): افتح كوده من المصدر، وانقل الشكل لـ HTML/CSS والحركة لـ `tl` بنفس نمط الدوال فوق.

---

# الدفعة الثانية: `template/assets/apollo-fx2.js` (حمّله بعد apollo-fx.js)

المعاينة: `template/fx2-demo.html`.

## حركات وانتقالات النص
| الدالة | يقابل |
|---|---|
| `FX.textGenerate(tl, el, at, {stagger})` | Text Generate Effect |
| `FX.glitchText(tl, el, at, {dur, c1, c2})` | GlitchText (انقسام ألوان + اهتزاز + قص) |
| `FX.fuzzyText(tl, el, at, {dur})` | FuzzyText |
| `FX.echoText(tl, el, at, {count, dy})` | EchoText (نسخ شبحية تتجمع) |
| `FX.strokeText(tl, el, at, {dur, stroke, fill})` | StrokeText / Text Hover outline (رسم الحد ثم التعبئة) |
| `FX.depthText(tl, el, at, {layers, shadow})` | DepthText (بروز ثلاثي الأبعاد) |
| `FX.circularText(tl, el, at, {text, r, size, dur})` | CircularText |
| `FX.curvedLoop(tl, el, at, {text, bend, dur})` | CurvedLoop / ScrollVelocity |
| `FX.trueFocus(tl, el, at, {hold, blur, color})` | TrueFocus (إطار يتنقل بين الكلمات) |
| `FX.pressureWave(tl, el, at, {amp, stagger})` | TextPressure / VariableProximity |
| `FX.maskReveal(tl, el, at, {dir})` | MaskedHeading |
| `FX.fallingText(tl, el, at, {floor})` | FallingText |
| `FX.containerFlip(tl, el, at, {words, hold, bg})` | Container Text Flip / Layout Text Flip |
| `FX.squiggly(tl, el, at, {scale, freq})` | Squiggly Text |
| `FX.colorWords(tl, el, at, {colors})` | Colourful Text |

## أحداث المرور والمؤشر (محاكاة)
الفيديو ما فيه ماوس، فكل تأثير hover يتشغل بوقت، والمؤشر نفسه عنصر متحرك:
| الدالة | يقابل |
|---|---|
| `FX.cursor(tl, root, [{x,y,at,click}], {style:'arrow'|'dot'})` | Ghost/Target/Blob cursors — مؤشر وهمي بمسار ونقرات (مع شرارة) |
| `FX.hover(tl, el, at, {kind:'lift'|'glow'|'magnet'|'tilt'|'dim', dur})` | Magnet، TiltedCard، Wobble، hover states |
| `FX.spotlightFollow(tl, card, at, {path, step, color})` | SpotlightCard / Card Spotlight |
| `FX.hoverSlide(tl, ".card", at, {hold, order})` | Card Hover Effect (خلفية تنزلق بين البطاقات) |
| `FX.tooltip(tl, el, at, {text|html, dur})` | Animated Tooltip / Link Preview / Tooltip Card |
| `FX.directionHover(tl, card, at, {from, text})` | Direction Aware Hover |
| `FX.lens(tl, card, at, {path, size, zoom})` | Lens |
| `FX.maskFollow(tl, topLayer, at, {path, r})` | SVG Mask Effect |
| `FX.pixelSwap(tl, card, at, {grid, swapIn})` | PixelTransition / PixelCard |
| `FX.trail(tl, root, at, {path, items|src})` | ImageTrail / PixelTrail / Text Cursor |
| `FX.clickSpark(tl, root, at, {x, y})` · `FX.ripple(...)` | ClickSpark / Ripple |
| `FX.targetLock(tl, el, at, {root})` | TargetCursor (أقواس تقفل على عنصر) |

## الليزر والأشعة والطاقة
| الدالة | يقابل |
|---|---|
| `FX.laserFlow(tl, root, at, {x, y1, dur, color, speed, embers})` → `{g, off(t)}` | **LaserFlow** كامل: شعاع ينزل على سطح، خطوط تتدفق، وهج، ضباب ينتشر، شرر طالع. لونه في `--lc` (تقدر تغيره بتوين)، وتحرك `g` عشان الشعاع يمسح
| `FX.laser(tl, root, at, {x, y0, y1, dur, color})` | ليزر سريع (ضربة) |
| `FX.electricBorder(tl, el, at, {amp, color, dur})` | ElectricBorder |
| `FX.lightning(tl, root, at, {x, y1, strikes, gap})` | Lightning (برق إجرائي + وميض) |
| `FX.lightRays(tl, root, at, {x, y, color})` | LightRays / SideRays |
| `FX.beamsCollision(tl, root, at, {count, floor})` | Background Beams With Collision |
| `FX.tracingBeam(tl, root, at, {x, y0, y1})` | Tracing Beam / Timeline beam |
| `FX.starBorder(tl, el, at, {color, dur})` | StarBorder |
| `FX.neon(tl, el, at, {color})` | NeonLogo / neon text |
| `FX.scanner(tl, root, at, {r, x, y})` | Radar / Scanner |
| `FX.hyperspeed(tl, root, at, {x, y, count})` | Hyperspeed / Warp |
| `FX.lightPillar(tl, root, at, {x, color})` | LightPillar |
| `FX.particles(tl, root, at, {count, color})` | Particles |
