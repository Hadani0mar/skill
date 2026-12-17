# كتالوج React Bits الكامل (239 مكوّن)

المصدر: github.com/DavidHDev/react-bits (رخصة MIT + Commons Clause: مسموح استعمالها داخل منتجك/فيديوك حتى تجارياً، **ممنوع** بيعها أو إعادة توزيع المكونات نفسها أو نسخة منقولة منها كحزمة). لذلك المهارة ما تحتوي كودها؛ تجيبه وقت الحاجة:
```bash
git clone --depth 1 https://github.com/DavidHDev/react-bits /tmp/react-bits
ls /tmp/react-bits/src/content/<Category>/<Name>/        # العرض التوضيحي
ls /tmp/react-bits/src/ts-default/<Category>/<Name>/     # كود المكوّن (CSS عادي) — أو src/ts-tailwind/
```
**كيف تستعمله في فيديو HyperFrames:** المكونات React مبنية على `motion` أو `gsap` أو WebGL وتتحرك بالوقت الحقيقي، والفيديو يحتاج حركة قابلة للتقديم والترجيع (seekable). فانقل **الشكل والحركة** لـ HTML/CSS + خط زمني GSAP متوقف (paused): كل `animate`/`transition` يولّي `tl.fromTo(..., at)`، وكل `requestAnimationFrame` يولّي `onUpdate` يحسب من وقت الخط الزمني، وكل عشوائية تولّي مولّد ثابت بـ seed. لا تنسخ الملف كما هو في مشروع عام.

| الرمز | المعنى |
|---|---|
| ✅ | ينتقل بسهولة لـ GSAP/CSS (motion أو gsap أو CSS فقط) |
| 🧊 | WebGL (ogl/three): ممكن عبر Three/canvas في HyperFrames (`references/runtimes.md` في مهارة hyperframes) لكنه أثقل في الرندر — اربط `uTime` بوقت الخط الزمني |
| ⚛️ | فيزياء (matter-js): يحتاج محاكاة بخطوة ثابتة ومحسوبة مسبقاً |
| 🖱️ | يعتمد على الماوس/المرور: حاكي المؤشر بمسار محسوب (`a-tap` يتحرك) أو استعمل الشكل النهائي فقط |

تأثيرات جاهزة مكتوبة من الصفر ومتوافقة مع الفيديو في `template/assets/apollo-fx.js` (انظر `references/fx.md`) تغطي أشهر هذه الأنماط.

## حركات النصوص — TextAnimations (33)

| المكوّن | الوصف | الاعتماديات | للفيديو |
|---|---|---|---|
| [ASCIIText](https://reactbits.dev/text-animations/ascii-text) | Waving ASCII text that tilts toward the pointer, scrambles on hover and ripples on click. | CSS | ✅ |
| [BlurText](https://reactbits.dev/text-animations/blur-text) | Text starts blurred then crisply resolves for a soft-focus reveal effect. | motion | ✅ |
| [CircularText](https://reactbits.dev/text-animations/circular-text) | Layouts characters around a circle with optional rotation animation. | motion | ✅ |
| [CountUp](https://reactbits.dev/text-animations/count-up) | Animated number counter supporting formatting and decimals. | motion | ✅ |
| [CurvedLoop](https://reactbits.dev/text-animations/curved-loop) | Flowing looping text path along a customizable curve with drag interaction. | CSS | ✅ |
| [DecryptedText](https://reactbits.dev/text-animations/decrypted-text) | Hacker-style decryption cycling random glyphs until resolving to real text. | motion | ✅ |
| [DepthText](https://reactbits.dev/text-animations/depth-text) | Layered extruded type with parallax that shifts against the pointer. | CSS | ✅ |
| [EchoText](https://reactbits.dev/text-animations/echo-text) | Ghosted copies trail behind the text and settle into a single word. | CSS | ✅ |
| [FallingText](https://reactbits.dev/text-animations/falling-text) | Text that breaks apart and tumbles into a pile you can drag, throw and swipe, then flies back into place. | matter-js | ⚛️ |
| [FoldText](https://reactbits.dev/text-animations/fold-text) | Lines unfold into place like creased paper opening flat. | gsap | ✅ |
| [FuzzyText](https://reactbits.dev/text-animations/fuzzy-text) | Vibrating fuzzy text with controllable hover intensity. | CSS | ✅ |
| [GlitchText](https://reactbits.dev/text-animations/glitch-text) | RGB split and distortion glitch effect with jitter effects. | CSS | ✅ |
| [GradientText](https://reactbits.dev/text-animations/gradient-text) | Living gradients inside your text: a sliding sweep, a drifting mesh or a swinging conic fan. | CSS | ✅ |
| [MaskedHeading](https://reactbits.dev/text-animations/masked-heading) | A headline with a drifting colour mesh or image showing through, revealed word by word. | gsap | ✅ |
| [ParticleText](https://reactbits.dev/text-animations/particle-text) | Text assembles from drifting particles that scatter and reform on demand. | CSS | ✅ |
| [RotatingText](https://reactbits.dev/text-animations/rotating-text) | Cycles through multiple phrases with 3D rotate / flip transitions. | motion | ✅ |
| [ScrambledText](https://reactbits.dev/text-animations/scrambled-text) | Detects cursor position and applies a distortion effect to text. | gsap | ✅ |
| [ScrollFloat](https://reactbits.dev/text-animations/scroll-float) | Text gently floats / parallax shifts on scroll. | gsap | ✅ |
| [ScrollReveal](https://reactbits.dev/text-animations/scroll-reveal) | Text gently unblurs and reveals on scroll. | gsap | ✅ |
| [ScrollVelocity](https://reactbits.dev/text-animations/scroll-velocity) | Text marquee animatio - speed and distortion scale with user's scroll velocity. | motion | ✅ |
| [ShinyText](https://reactbits.dev/text-animations/shiny-text) | A sheen of light that sweeps across text, from soft bands to chrome-like reflections. | CSS | ✅ |
| [Shuffle](https://reactbits.dev/text-animations/shuffle) | Animated text reveal where characters shuffle before settling. | gsap, @gsap/react | ✅ |
| [SplitFlapText](https://reactbits.dev/text-animations/split-flap-text) | Mechanical split-flap departure board that clacks through to each new phrase. | CSS | ✅ |
| [SplitText](https://reactbits.dev/text-animations/split-text) | Splits text into characters / words for staggered entrance animation. | gsap, @gsap/react | ✅ |
| [StrokeText](https://reactbits.dev/text-animations/stroke-text) | Outlined letterforms draw themselves on, then flood with fill. | gsap | ✅ |
| [TechText](https://reactbits.dev/text-animations/tech-text) | A wordmark whose letters turn into dashed vector paths under the cursor. | CSS | ✅ |
| [TextCursor](https://reactbits.dev/text-animations/text-cursor) | Text or emoji that trails your cursor as stamped copies, a following chain or a ribbon of letters. | CSS | 🖱️ |
| [TextLoop](https://reactbits.dev/text-animations/text-loop) | A seamless text marquee that flows along curved SVG paths. | gsap | ✅ |
| [TextPressure](https://reactbits.dev/text-animations/text-pressure) | Characters scale / warp interactively based on pointer pressure zone. | CSS | 🖱️ |
| [TextType](https://reactbits.dev/text-animations/text-type) | Typewriter effect with blinking cursor and adjustable typing cadence. | gsap | ✅ |
| [TrueFocus](https://reactbits.dev/text-animations/true-focus) | Applies dynamic blur / clarity based over a series of words in order. | motion | ✅ |
| [VariableProximity](https://reactbits.dev/text-animations/variable-proximity) | Letter styling changes continuously with pointer distance mapping. | CSS | 🖱️ |
| [WarpText](https://reactbits.dev/text-animations/warp-text) | WebGL warp that bends and refracts the text around the pointer. | ogl | 🧊 |

## تأثيرات وحركات — Animations (39)

| المكوّن | الوصف | الاعتماديات | للفيديو |
|---|---|---|---|
| [AnimatedContent](https://reactbits.dev/animations/animated-content) | Wrapper that reveals its content on scroll with slides, blur, 3D tilts, soft wipes and staggered children. | gsap | ✅ |
| [BlobCursor](https://reactbits.dev/animations/blob-cursor) | Liquid metal blob cursor that stretches, sloshes and bursts into droplets, in chrome, jelly, pearl or ink. | three | 🖱️ |
| [ClickSpark](https://reactbits.dev/animations/click-spark) | Bursts of sparks at every click, as dashes, comets, dots or stars, that can spill around buttons. | CSS | ✅ |
| [Crosshair](https://reactbits.dev/animations/crosshair) | Crosshair cursor with live coordinates that locks onto links and buttons and measures them. | CSS | 🖱️ |
| [CrystalizedBall](https://reactbits.dev/animations/crystalized-ball) | A glass ball with a crackling electric rim and glowing dust that swirls with the cursor. | ogl | 🧊 |
| [Cubes](https://reactbits.dev/animations/cubes) | A grid of outlined 3D cubes that turn to face the cursor, spin when swept and ripple on click. | CSS | ✅ |
| [CursorGrid](https://reactbits.dev/animations/cursor-grid) | A crisp grid whose cells light up and fade behind the cursor, with grid styles, tiles and click pulses. | CSS | 🖱️ |
| [DitherVeil](https://reactbits.dev/animations/dither-veil) | A 1-bit dithered photo the cursor burns through to full colour, knitting back cell by cell. | ogl | 🧊 |
| [ElasticMesh](https://reactbits.dev/animations/elastic-mesh) | Turns text or any logo into a puffy inflated shape you can press, poke and stretch like jelly. | CSS | ✅ |
| [ElectricBorder](https://reactbits.dev/animations/electric-border) | Wraps any element in crackling strands of current that surge near the cursor and leap off in sparks. | CSS | ✅ |
| [ElectricLogo](https://reactbits.dev/animations/electric-logo) | Turns any logo into a living lightning outline, with arcs that leap off its edges. | ogl | 🧊 |
| [FadeContent](https://reactbits.dev/animations/fade-content) | Wrapper that fades content in on scroll, plain or out of focus, from washed-out gray, or through grain, mist and pixel blocks. | gsap | ✅ |
| [GhostCursor](https://reactbits.dev/animations/ghost-cursor) | A ghost of glowing smoke that floats after the cursor and curls away as it rises. | CSS | 🖱️ |
| [GlareHover](https://reactbits.dev/animations/glare-hover) | A glossy light streak that sweeps across any element in the direction the cursor moves. | CSS | 🖱️ |
| [GlowCursor](https://reactbits.dev/animations/glow-cursor) | Light that pours from the cursor, drifts softly through the air and cools as it fades. | CSS | 🖱️ |
| [GradualBlur](https://reactbits.dev/animations/gradual-blur) | Progressive edge blur for headers, footers, captions and carousels, with an optional fade to color that hides at the ends of a scroll. | CSS | ✅ |
| [HalftoneReveal](https://reactbits.dev/animations/halftone-reveal) | A halftone print of an image whose dots swell into the real photo under the cursor. | CSS | ✅ |
| [ImageTrail](https://reactbits.dev/animations/image-trail) | Cursor-based image trail with several built-in variants. | gsap | 🖱️ |
| [LaserFlow](https://reactbits.dev/animations/laser-flow) | A beam of light that splashes onto your content and pours over its corners. | CSS | ✅ |
| [LogoLoop](https://reactbits.dev/animations/logo-loop) | Continuously looping marquee of brand or tech logos with seamless repeat and hover pause. | CSS | ✅ |
| [Magnet](https://reactbits.dev/animations/magnet) | Elements magnetically ease toward the cursor then settle back with spring physics. | CSS | 🖱️ |
| [MetaBalls](https://reactbits.dev/animations/meta-balls) | Liquid metaballs that merge, stretch and pinch apart, with a cursor blob that pushes through them. | CSS | ✅ |
| [MetallicPaint](https://reactbits.dev/animations/metallic-paint) | Liquid chrome that flows over your logo or text, adapted from Paper's Liquid Metal shader. | CSS | ✅ |
| [NeonLogo](https://reactbits.dev/animations/neon-logo) | Turns any logo or word into a neon heat map that melts open under the cursor. | CSS | ✅ |
| [Noise](https://reactbits.dev/animations/noise) | Film grain overlay for photos and pages, from fine 35mm grain to dust, paper and TV static. | CSS | ✅ |
| [OrbitImages](https://reactbits.dev/animations/orbit-images) | SVG Path customizable orbiting images effect | CSS | ✅ |
| [PixelSwap](https://reactbits.dev/animations/pixel-swap) | New content builds in pixel by pixel in a springy wave that starts wherever the cursor enters. | CSS | ✅ |
| [PixelTrail](https://reactbits.dev/animations/pixel-trail) | Glossy pixels melt into a fluid goo trail behind the cursor, with color shifts and drips. | CSS | 🖱️ |
| [PixelTransition](https://reactbits.dev/animations/pixel-transition) | Retro pixel dissolve that covers a card in solid pixels, swaps the content underneath and clears again. | CSS | ✅ |
| [Ribbons](https://reactbits.dev/animations/ribbons) | Springy ribbons that trail the cursor, in lens, comet or even shapes with an optional wave. | CSS | ✅ |
| [RippleDistortion](https://reactbits.dev/animations/ripple-distortion) | Pointer-driven water displacement that warps content and leaves a decaying wake. | ogl | 🧊 |
| [ScrollExpand](https://reactbits.dev/animations/scroll-expand) | A rounded media frame that grows to full bleed as it scrolls through the viewport. | CSS | ✅ |
| [ShapeBlur](https://reactbits.dev/animations/shape-blur) | A crisp logo or shape that drifts out of focus under the pointer like a camera lens. | CSS | ✅ |
| [SplashCursor](https://reactbits.dev/animations/splash-cursor) | A fluid simulation that trails the cursor in swirling ink and bursts into a splash on click. | CSS | 🖱️ |
| [StarBorder](https://reactbits.dev/animations/star-border) | A twinkling star that travels the exact outline of any button, pill or card, trailing light and stardust. | CSS | ✅ |
| [StickerPeel](https://reactbits.dev/animations/sticker-peel) | A die-cut sticker you can peel at any edge, drag, throw and swing, in gloss, matte or holographic finishes. | CSS | ✅ |
| [Strands](https://reactbits.dev/animations/strands) | Spectral strands that twist inside a frosted glass orb and swell into a smooth bulge where they come together, like the new Siri. | CSS | ✅ |
| [SwarmCursor](https://reactbits.dev/animations/swarm-cursor) | A liquid swarm of particles that flows after the cursor, curls into eddies and pours around hovered buttons. | CSS | 🖱️ |
| [TargetCursor](https://reactbits.dev/animations/target-cursor) | A reticle cursor whose corner brackets snap around targets, matching their shape. | CSS | 🖱️ |

## مكونات — Components (48)

| المكوّن | الوصف | الاعتماديات | للفيديو |
|---|---|---|---|
| [AccordionGallery](https://reactbits.dev/components/accordion-gallery) | Panels expand on hover or focus, revealing parallax imagery and captions. | gsap | ✅ |
| [AnimatedList](https://reactbits.dev/components/animated-list) | A scrolling list whose rows spring into view, with a gliding selection and arrow keys. | CSS | ✅ |
| [BorderGlow](https://reactbits.dev/components/border-glow) | Glowing mesh-gradient border that follows cursor direction and intensifies near edges. | CSS | ✅ |
| [BounceCards](https://reactbits.dev/components/bounce-cards) | A fan of photo cards that bounce in, then spread apart and straighten the one you hover. | CSS | ✅ |
| [BubbleMenu](https://reactbits.dev/components/bubble-menu) | Floating circular expanding menu with staggered item reveal. | gsap | ✅ |
| [CardNav](https://reactbits.dev/components/card-nav) | A navigation bar that springs open into a row of cards, each with its own links. | CSS | ✅ |
| [CardSwap](https://reactbits.dev/components/card-swap) | A 3D stack of cards that sends the front card to the back on a timer, or when you fling it. | CSS | ✅ |
| [Carousel](https://reactbits.dev/components/carousel) | Swipeable cards for feature tours, stories and galleries, with five transitions and an autoplay timer. | CSS | ✅ |
| [ChromaGrid](https://reactbits.dev/components/chroma-grid) | A grid of grayscale photo cards where a spotlight follows the cursor and brings back color. | CSS | ✅ |
| [CircularCarousel](https://reactbits.dev/components/circular-carousel) | A 3D ring of images with bendable cards, momentum drag, snapping and click to focus. | CSS | ✅ |
| [CircularGallery](https://reactbits.dev/components/circular-gallery) | A curved image gallery you can drag, scroll or tab through, with cards that open to the full image. | CSS | ✅ |
| [Counter](https://reactbits.dev/components/counter) | An odometer-style number whose digits roll to every new value, with currency, separators and locales. | CSS | ✅ |
| [CurvedInput](https://reactbits.dev/components/curved-input) | Arc-bent input bar with text, caret and submit button all following the curve. | CSS | ✅ |
| [DecayCard](https://reactbits.dev/components/decay-card) | An image card that tears and melts as the pointer moves, then pulls itself back together. | CSS | ✅ |
| [DepthCarousel](https://reactbits.dev/components/depth-carousel) | Cards recede into depth on a 3D rail, with drag, keyboard and auto-advance. | gsap | ✅ |
| [Dock](https://reactbits.dev/components/dock) | macOS style dock with smooth magnification, launch bounce, badges and context menus. | CSS | ✅ |
| [DomeGallery](https://reactbits.dev/components/dome-gallery) | Immersive 3D dome gallery projecting images on a hemispheric surface. | @use-gesture/react | ✅ |
| [DriftWall](https://reactbits.dev/components/drift-wall) | An endless perspective wall of tiles drifting past, lifting on hover. | CSS | ✅ |
| [ElasticSlider](https://reactbits.dev/components/elastic-slider) | A slider that grows under your cursor and stretches like rubber when pulled past either end, then springs back. | CSS | ✅ |
| [FlexCarousel](https://reactbits.dev/components/flex-carousel) | An infinite image row that flows through invisible liquid glass at its edges. | ogl | 🧊 |
| [FlowingMenu](https://reactbits.dev/components/flowing-menu) | A full-height menu with a liquid band that glides between rows and reveals a scrolling marquee of each item. | CSS | ✅ |
| [FluidGlass](https://reactbits.dev/components/fluid-glass) | A 3D glass object that refracts your headline, image or video, follows the cursor and melts between shapes. | CSS | ✅ |
| [FlyingPosters](https://reactbits.dev/components/flying-posters) | 3D posters that twist and flip as you scroll or drag through an endless column. | CSS | ✅ |
| [Folder](https://reactbits.dev/components/folder) | Folder that drops its flap open or swings open like a book, with pages you can pick. | CSS | ✅ |
| [GlassIcons](https://reactbits.dev/components/glass-icons) | Liquid glass icons that bend the color behind them, for app grids, docks and social links. | CSS | ✅ |
| [GlassSurface](https://reactbits.dev/components/glass-surface) | Apple-style liquid glass that bends what is behind it, in a rounded panel or any logo shape. | CSS | ✅ |
| [GooeyNav](https://reactbits.dev/components/gooey-nav) | A navigation bar whose active pill breaks into goo that flows over to the item you pick. | CSS | ✅ |
| [HoloCard](https://reactbits.dev/components/holo-card) | Collectible trading card with a real holographic foil and glitter that sparkles as it tilts. | CSS | ✅ |
| [InfiniteMenu](https://reactbits.dev/components/infinite-menu) | A draggable sphere of image tiles that snaps the nearest one forward and shows its title. | CSS | ✅ |
| [InfiniteSpiral](https://reactbits.dev/components/infinite-spiral) | An endlessly looping 3D helix of images with adjustable motion, depth and spacing. | CSS | ✅ |
| [Lanyard](https://reactbits.dev/components/lanyard) | Swinging 3D badge on a stretchy woven band that you can drag, throw or click to flip. | three | 🧊 |
| [LineSidebar](https://reactbits.dev/components/line-sidebar) | Static list navigation with a cursor-proximity effect that shifts and highlights nearby items. | CSS | ✅ |
| [MagicBento](https://reactbits.dev/components/magic-bento) | A bento grid of feature cards with live artwork, edge light that follows the cursor and a click wave. | CSS | ✅ |
| [Masonry](https://reactbits.dev/components/masonry) | A masonry gallery that springs into place, reflows as it resizes and opens images in a lightbox. | CSS | ✅ |
| [ModelViewer](https://reactbits.dev/components/model-viewer) | A product-style 3D model viewer that frames itself and floats over a soft shadow. | @react-three/fiber, @react-three/drei, three | 🧊 |
| [MorphSlider](https://reactbits.dev/components/morph-slider) | WebGL slider that melts between images with a displacement transition. | ogl, gsap | 🧊 |
| [OptionWheel](https://reactbits.dev/components/option-wheel) | Curved option picker that spins with scroll, drag or arrow keys, tilting items away. | CSS | ✅ |
| [PillNav](https://reactbits.dev/components/pill-nav) | A pill navigation bar where a fill rises through each link as its label rolls over, with a sliding active dot. | CSS | ✅ |
| [PixelCard](https://reactbits.dev/components/pixel-card) | A card that fills with twinkling pixels on hover, rippling out from the center or the cursor. | CSS | ✅ |
| [ProfileCard](https://reactbits.dev/components/profile-card) | A framed profile card that tilts toward the cursor, with holographic foil shining through a tiled pattern. | CSS | ✅ |
| [ReflectiveCard](https://reactbits.dev/components/reflective-card) | A metal ID card that reflects your camera or a looping video and catches the light as it tilts. | CSS | ✅ |
| [ScrollStack](https://reactbits.dev/components/scroll-stack) | Cards pin and stack as you scroll, settling back into a dimmed deck with smooth, jitter-free motion. | CSS | ✅ |
| [SpecularButton](https://reactbits.dev/components/specular-button) | Glass button whose edge catches the light, with a highlight that glides toward the cursor. | CSS | ✅ |
| [SpotlightCard](https://reactbits.dev/components/spotlight-card) | Card lit by a soft spotlight that follows the pointer, catches its edge and reaches nearby cards. | CSS | ✅ |
| [Stack](https://reactbits.dev/components/stack) | Pile of cards you can drag, flick or click through, with thrown cards tucking underneath. | motion | ✅ |
| [StaggeredMenu](https://reactbits.dev/components/staggered-menu) | Menu with staggered item animations and smooth transitions on open/close. | gsap | ✅ |
| [Stepper](https://reactbits.dev/components/stepper) | A multi-step flow with a gliding step indicator, spring transitions and horizontal or vertical layouts. | CSS | ✅ |
| [TiltedCard](https://reactbits.dev/components/tilted-card) | A 3D card that tilts toward the cursor, with glare, a soft shadow, floating layers and a flip side. | CSS | ✅ |

## تفاعلات دقيقة (Micro) — Micro (51)

| المكوّن | الوصف | الاعتماديات | للفيديو |
|---|---|---|---|
| [ActivityRibbon](https://reactbits.dev/micro/activity-ribbon) | Scrub a line chart to read the value at each timestamp and compare it with the previous sample. | CSS | ✅ |
| [AgentGate](https://reactbits.dev/micro/agent-gate) | Review an agent’s request, choose its scope and allow or deny the action. | motion | ✅ |
| [AgentRelay](https://reactbits.dev/micro/agent-relay) | A routing diagram for handing work to a specialist. Select an agent to send a pulse along its path. | CSS | ✅ |
| [BellToggle](https://reactbits.dev/micro/bell-toggle) | Pill toggle where a press rings the bell, crossfades the label and unfurls the pill. | motion | ✅ |
| [BranchedMenu](https://reactbits.dev/micro/branched-menu) | Collapsible menu that branches each section from a trunk and traces a line to your pick. | CSS | ✅ |
| [CallChip](https://reactbits.dev/micro/call-chip) | Tool-call chip whose fill wipes across as a live timer ticks, ending green or shaking red. | CSS | ✅ |
| [ChapterRail](https://reactbits.dev/micro/chapter-rail) | A chapter timeline with thumbnail previews that follow the playhead as you scrub. | motion | ✅ |
| [CodeSlots](https://reactbits.dev/micro/code-slots) | One-time code input whose digits spring into their slots, with paste and SMS autofill. | motion | ✅ |
| [CometDial](https://reactbits.dev/micro/comet-dial) | Tick-ring dial you flick by angle, with a comet that streaks behind the lit head. | motion | ✅ |
| [ContextMeter](https://reactbits.dev/micro/context-meter) | Explore how a conversation uses its token budget with an interactive context breakdown. | motion | ✅ |
| [DodgeField](https://reactbits.dev/micro/dodge-field) | Wrapper that makes any child dodge the pointer until it relents and glides home. | motion | 🖱️ |
| [FlipCard](https://reactbits.dev/micro/flip-card) | Two-faced card that flips in 3D on a click, drag or flick and settles on a spring. | motion | ✅ |
| [FlyingButton](https://reactbits.dev/micro/flying-button) | Button that fires its thrusters on hover, lifts off on a WebGL smoke plume and lands back in its own cloud. | CSS | ✅ |
| [FocusLens](https://reactbits.dev/micro/focus-lens) | Inspect fine detail with a movable magnifier that bends the image near its rim. | CSS | ✅ |
| [FoldSend](https://reactbits.dev/micro/fold-send) | A send button that folds a paper plane, takes off on success and offers a retry if delivery fails. | motion | ✅ |
| [FolderFloat](https://reactbits.dev/micro/folder-float) | Folder whose notes spring out into a floating cloud when it opens on hover or press. | matter-js | ⚛️ |
| [FuseButton](https://reactbits.dev/micro/fuse-button) | Action button whose done state carries an undo on a burning fuse. | CSS | ✅ |
| [GhostComplete](https://reactbits.dev/micro/ghost-complete) | A reply composer with inline suggestions. Accept the next word or finish the draft with Tab. | motion | ✅ |
| [GlideSelect](https://reactbits.dev/micro/glide-select) | Select chip whose menu pops from its corner and whose highlight glides between rows. | CSS | ✅ |
| [HoldButton](https://reactbits.dev/micro/hold-button) | Hold-to-confirm button whose liquid fill rises while pressed and snaps back if you let go. | CSS | ✅ |
| [JellyRadio](https://reactbits.dev/micro/jelly-radio) | Radio group of chips where the chosen one swells and barges its neighbours outward. | motion | ✅ |
| [KeyReveal](https://reactbits.dev/micro/key-reveal) | A masked value with a character-by-character reveal and a copy action. | motion | ✅ |
| [LatticeLoader](https://reactbits.dev/micro/lattice-loader) | Agent status row with a lattice of cells that brighten in a wave beside a live stopwatch. | CSS | ✅ |
| [MentionDeck](https://reactbits.dev/micro/mention-deck) | An inline mention picker for adding people, files and agents to a prompt. | motion | ✅ |
| [PaperCrumple](https://reactbits.dev/micro/paper-crumple) | An image that crumples into a textured 3D sheet while you hold and drag it. | three | 🧊 |
| [PeekRating](https://reactbits.dev/micro/peek-rating) | Star rating that lifts a wave of stars up to the pointer, then commits with a pop on click. | CSS | ✅ |
| [PinCluster](https://reactbits.dev/micro/pin-cluster) | Explore a group of map pins and select a location to see its details. | motion | ✅ |
| [PromptBar](https://reactbits.dev/micro/prompt-bar) | Chat composer with @ sources, / commands, a model picker, dictation and attachments. | motion | ✅ |
| [PulseHeart](https://reactbits.dev/micro/pulse-heart) | Like button that contracts to a dot, flips colour and pulses back as the count ticks over. | CSS | ✅ |
| [RefineFrame](https://reactbits.dev/micro/refine-frame) | Media frame that steps an image through generation stages without any layout shift. | CSS | ✅ |
| [RewriteDiff](https://reactbits.dev/micro/rewrite-diff) | Review an AI rewrite word by word, accept or reject the changes and undo a decision. | motion | ✅ |
| [RubberSegment](https://reactbits.dev/micro/rubber-segment) | Segmented control whose rubber thumb stretches across the gap and squashes into place. | motion | ✅ |
| [ScrubField](https://reactbits.dev/micro/scrub-field) | Number chip you drag to scrub, with rubber-band limits and click to type. | motion | ✅ |
| [Shredder](https://reactbits.dev/micro/shredder) | A list with a paper shredder at the bottom that cuts dragged rows into curling strips. | CSS | ✅ |
| [SignalOrb](https://reactbits.dev/micro/signal-orb) | A voice indicator with drifting clouds that swirl while thinking and rise with speech. Connect an audio level or use the built-in rhythm. | CSS | ✅ |
| [SlideCommit](https://reactbits.dev/micro/slide-commit) | Slide-to-confirm handle that spins while your action runs and unfurls into a done pill. | motion | ✅ |
| [SlingButton](https://reactbits.dev/micro/sling-button) | Send button you pull back like a slingshot and release to fire. | motion | ✅ |
| [SloshGauge](https://reactbits.dev/micro/slosh-gauge) | A vertical level meter with a calibrated scale and a liquid surface that settles as you drag. | CSS | ✅ |
| [SourceStack](https://reactbits.dev/micro/source-stack) | A compact stack of citations that opens into source previews and links. | motion | ✅ |
| [SpringCheck](https://reactbits.dev/micro/spring-check) | Checkbox row where one spring fills the box, draws the tick and strikes through the label. | motion | ✅ |
| [SquishSwitch](https://reactbits.dev/micro/squish-switch) | Switch whose thumb stretches with speed and squashes against the end when you flick it. | motion | ✅ |
| [StatusMark](https://reactbits.dev/micro/status-mark) | Agent task status glyph that morphs from an idle ring to a progress arc, then a check. | motion | ✅ |
| [SwipeRow](https://reactbits.dev/micro/swipe-row) | List row that swipes open to reveal actions and deletes on a full swipe. | motion | ✅ |
| [SwipeToast](https://reactbits.dev/micro/swipe-toast) | Toast that swipes down to dismiss and burns a thin fuse for its remaining time. | motion | ✅ |
| [TearTicket](https://reactbits.dev/micro/tear-ticket) | Ticket whose perforated stub tears off by hand, fibre by fibre, and drops away. | motion | ✅ |
| [ThoughtLine](https://reactbits.dev/micro/thought-line) | Reasoning trace header with a live clock that folds its steps into one line when done. | motion | ✅ |
| [TimeWheel](https://reactbits.dev/micro/time-wheel) | An inertial time picker with independently scrolling wheels and snap-to-row selection. | motion | ✅ |
| [TrimRange](https://reactbits.dev/micro/trim-range) | Trim a waveform, slide the selection, then cue and play the cut. | motion | ✅ |
| [VoicePill](https://reactbits.dev/micro/voice-pill) | Mic button that swells into a capsule of live equalizer bars and a timer while recording. | CSS | ✅ |
| [WakeSlider](https://reactbits.dev/micro/wake-slider) | Thumbless range slider of thin bars where drag speed raises a wake behind the handle. | motion | ✅ |
| [WarmTooltip](https://reactbits.dev/micro/warm-tooltip) | Tooltip group where the first label waits, then its siblings open instantly while warm. | motion | ✅ |

## خلفيات — Backgrounds (68)

| المكوّن | الوصف | الاعتماديات | للفيديو |
|---|---|---|---|
| [AcidSquares](https://reactbits.dev/backgrounds/acid-squares) | A rolling field of glossy squares that ripples under two drifting colored lights. | CSS | ✅ |
| [AeroShards](https://reactbits.dev/backgrounds/aero-shards) | Silk ribbons of thick glass shards streaming on layered depths among survey markers, catching light along their edges. | vgpu | 🧊 |
| [Antigravity](https://reactbits.dev/backgrounds/antigravity) | A field of particles that lifts into a glowing ring around the cursor and bursts outward on click. | CSS | ✅ |
| [Aurora](https://reactbits.dev/backgrounds/aurora) | A soft, calm aurora that flows across the top of the page and drifts toward the cursor. | CSS | ✅ |
| [Balatro](https://reactbits.dev/backgrounds/balatro) | The swirling Balatro paint shader, with crisp pixels, a cursor that stirs the paint and click whirlpools. | CSS | ✅ |
| [Ballpit](https://reactbits.dev/backgrounds/ballpit) | A soft-lit pit of physics balls you can shove with the cursor, grab, throw and blast apart. | CSS | ✅ |
| [Beams](https://reactbits.dev/backgrounds/beams) | Glossy ribbons that ripple in the dark and catch the light, which follows your cursor. | CSS | ✅ |
| [CRTWarp](https://reactbits.dev/backgrounds/crt-warp) | A blocky plasma glowing on a curved CRT, with real scanlines, a phosphor mask, afterglow and a power-on intro. | CSS | ✅ |
| [ColorBends](https://reactbits.dev/backgrounds/color-bends) | Vibrant color bends with smooth flowing animation. | three | 🧊 |
| [DarkVeil](https://reactbits.dev/backgrounds/dark-veil) | A silky veil of light that drifts in the dark and bends around the cursor. | CSS | ✅ |
| [Dither](https://reactbits.dev/backgrounds/dither) | Retro dithered waves with Bayer, halftone, line and noise patterns, palettes and cursor trails. | CSS | ✅ |
| [DotField](https://reactbits.dev/backgrounds/dot-field) | A gradient dot field seen through a lens that follows the cursor, magnifying, pinching or swirling the dots. | CSS | ✅ |
| [DotGrid](https://reactbits.dev/backgrounds/dot-grid) | A springy dot grid that the cursor flicks and drags through like jelly, with click shockwaves. | CSS | ✅ |
| [EvilEye](https://reactbits.dev/backgrounds/evil-eye) | Procedural evil eye shader with animated iris, slit pupil, and fiery outer glow. | ogl | 🧊 |
| [FaultyTerminal](https://reactbits.dev/backgrounds/faulty-terminal) | A flickering CRT terminal of glowing glyphs, with phosphor trails under the cursor and glitches on click. | CSS | ✅ |
| [Ferrofluid](https://reactbits.dev/backgrounds/ferrofluid) | A glossy sea of magnetic fluid where swells of spikes roll in and the cursor raises a crown. | CSS | ✅ |
| [FloatingLines](https://reactbits.dev/backgrounds/floating-lines) | Ribbons of fine glowing lines that drift in waves, part around the cursor and curl when clicked. | CSS | ✅ |
| [FluxLines](https://reactbits.dev/backgrounds/flux-lines) | Glowing flux lines tracing a churning magnetic fluid. The cursor magnet reveals and curls them. | CSS | ✅ |
| [Galaxy](https://reactbits.dev/backgrounds/galaxy) | Endless flight through a twinkling starfield with warp jumps, cursor repulsion and star palettes. | CSS | ✅ |
| [GhostFibers](https://reactbits.dev/backgrounds/ghost-fibers) | Layered ribbons of fine glowing fibers that twist, fold and drift through soft depth of field. | CSS | ✅ |
| [GradientASCII](https://reactbits.dev/backgrounds/gradient-ascii) | Soft gradient glows drawn in ASCII characters that scramble under the cursor. | CSS | ✅ |
| [GradientBlinds](https://reactbits.dev/backgrounds/gradient-blinds) | Satin gradient blinds lit by a spotlight that follows the cursor, swaying and turning toward the light. | CSS | ✅ |
| [GradientWaves](https://reactbits.dev/backgrounds/gradient-waves) | Lit satin waves rolling in from a hazy horizon, with a light that follows the cursor and swells on click. | CSS | ✅ |
| [Grainient](https://reactbits.dev/backgrounds/grainient) | Flowing grainy gradients you can stir with the cursor. | CSS | ✅ |
| [GridDistortion](https://reactbits.dev/backgrounds/grid-distortion) | Image background that breaks into a grid of blocks under the cursor and settles back into place. | CSS | ✅ |
| [GridMotion](https://reactbits.dev/backgrounds/grid-motion) | A tilted wall of drifting tiles that slides with the pointer and lights up where it rests. | CSS | ✅ |
| [GridScan](https://reactbits.dev/backgrounds/grid-scan) | A 3D grid room swept by a scanning light that follows your view. | CSS | ✅ |
| [Heatwave](https://reactbits.dev/backgrounds/heatwave) | Arcs of heat that rise from a single point, warm up around the cursor and send a heat wave out on click. | CSS | ✅ |
| [HoloMosaic](https://reactbits.dev/backgrounds/holo-mosaic) | Holographic tiles that split light into sweeping color as it moves, with glitter, a flip-in intro and click waves. | CSS | ✅ |
| [Hyperspeed](https://reactbits.dev/backgrounds/hyperspeed) | Night highway of glowing light trails on a winding road that warps into hyperspace while you hold. | three | 🧊 |
| [Iridescence](https://reactbits.dev/backgrounds/iridescence) | Liquid iridescent surface with shifting folds that you can stir with the cursor. | CSS | ✅ |
| [LetterGlitch](https://reactbits.dev/backgrounds/letter-glitch) | A calm field of letters that flicker, scramble and glitch in color, stirred by the cursor and torn by clicks. | CSS | ✅ |
| [LightPillar](https://reactbits.dev/backgrounds/light-pillar) | A swirling pillar of light that ignites on load, leans toward the cursor and surges on click. | CSS | ✅ |
| [LightRays](https://reactbits.dev/backgrounds/light-rays) | Volumetric light rays from any edge, with source glow and haze. The cursor steers the beam and casts a shadow. | CSS | ✅ |
| [LightTunnel](https://reactbits.dev/backgrounds/light-tunnel) | A swirling fibre-optic tunnel where comets of light race into depth, steered by the cursor. | CSS | ✅ |
| [Lightfall](https://reactbits.dev/backgrounds/lightfall) | Streaks of light falling down a curved tunnel, bending around the cursor and stretching into warp trails on hold. | CSS | ✅ |
| [Lightning](https://reactbits.dev/backgrounds/lightning) | Crackling, branching lightning that bends toward the cursor and strikes wherever you click. | CSS | ✅ |
| [LineSpiral](https://reactbits.dev/backgrounds/line-spiral) | Glowing lines that spiral down an endless 3D tunnel, brighten around the cursor and send a wave of light on click. | CSS | ✅ |
| [LineWaves](https://reactbits.dev/backgrounds/line-waves) | Fine lines that flow in silky waves while a band of light drifts through them. | CSS | ✅ |
| [LiquidChrome](https://reactbits.dev/backgrounds/liquid-chrome) | Soft ribbons of liquid chrome that swirl through a dark pool, ripple under the cursor and catch the light as it moves. | CSS | ✅ |
| [LiquidEther](https://reactbits.dev/backgrounds/liquid-ether) | A glowing liquid that swirls under the cursor, colored by how fast it flows. | CSS | ✅ |
| [MagicRings](https://reactbits.dev/backgrounds/magic-rings) | Glowing rings that pulse outward in a wave, swell toward the cursor and flare on click. | CSS | ✅ |
| [MagnetLines](https://reactbits.dev/backgrounds/magnet-lines) | A field of magnetic lines that swing toward the cursor, ripple outward and spin with every click. | CSS | 🖱️ |
| [MicroSlats](https://reactbits.dev/backgrounds/micro-slats) | A wall of tiny slats that becomes a rolling sea in perspective, with glinting crests. | ogl | 🧊 |
| [MoltenMetal](https://reactbits.dev/backgrounds/molten-metal) | Swirling caustic filaments with white-hot cores that heat up under the cursor and flare on click. | CSS | ✅ |
| [NeonGlyphs](https://reactbits.dev/backgrounds/neon-glyphs) | A deep field of glowing neon glyphs floating through a 3D plane, with bloom and a color-split edge fade. | CSS | ✅ |
| [Orb](https://reactbits.dev/backgrounds/orb) | A glowing ring of swirling color that breathes, trails an orbiting light and reaches toward the cursor. | CSS | ✅ |
| [Particles](https://reactbits.dev/backgrounds/particles) | A drifting 3D field of particles with glow, twinkle, constellation lines and cursor interaction. | CSS | ✅ |
| [PatternWaves](https://reactbits.dev/backgrounds/pattern-waves) | A lit halftone surface of dots, lines or glyphs that moves like draped silk. | ogl | 🧊 |
| [PixelBlast](https://reactbits.dev/backgrounds/pixel-blast) | Dithered pixel clouds that drift, shimmer and light up under the cursor, with ripples, shapes and a perspective floor. | CSS | ✅ |
| [PixelSnow](https://reactbits.dev/backgrounds/pixel-snow) | Pixel-art snowflakes drifting down in layers of depth, brushed aside by the cursor. | CSS | ✅ |
| [Plasma](https://reactbits.dev/backgrounds/plasma) | Folds of satin light twisting slowly through the dark, turning to follow the cursor. | CSS | ✅ |
| [PlasmaWave](https://reactbits.dev/backgrounds/plasma-wave) | Two ribbons of plasma curling through each other, with soft glow and white-hot cores. | CSS | ✅ |
| [Prism](https://reactbits.dev/backgrounds/prism) | Rotating prism of glowing spectral light with configurable shape, colors and motion. | CSS | ✅ |
| [PrismaticBurst](https://reactbits.dev/backgrounds/prismatic-burst) | A burst of prismatic light rays that leans toward the cursor and sends a wave of light outward on click. | CSS | ✅ |
| [Radar](https://reactbits.dev/backgrounds/radar) | A radar scope whose sweep leaves a phosphor afterglow and picks up moving contacts. | CSS | ✅ |
| [RippleGrid](https://reactbits.dev/backgrounds/ripple-grid) | A crisp grid that ripples like water, bending and lighting up as waves pass through it. | CSS | ✅ |
| [Scanner](https://reactbits.dev/backgrounds/scanner) | Glowing interference lines swept by a scan beam, with a CRT finish, cursor lensing and click pings. | CSS | ✅ |
| [ShapeGrid](https://reactbits.dev/backgrounds/shape-grid) | A drifting grid of shapes that lights up under the cursor, with perspective tilt and rainbow trails. | CSS | ✅ |
| [ShapeWaves](https://reactbits.dev/backgrounds/shape-waves) | A field of triangles, circles and squares that brighten and grow along rolling waves. | vgpu | 🧊 |
| [SideRays](https://reactbits.dev/backgrounds/side-rays) | Shafts of light that fan in from a corner or side, shimmer slowly and lean toward the cursor. | CSS | ✅ |
| [Silk](https://reactbits.dev/backgrounds/silk) | Flowing satin folds with glossy highlights that turn toward the cursor and ripple on click. | CSS | ✅ |
| [SlicedWaves](https://reactbits.dev/backgrounds/sliced-waves) | Waves of colored light sliced into glowing bars, seen in depth with a focus that follows the cursor. | CSS | ✅ |
| [SoftAurora](https://reactbits.dev/backgrounds/soft-aurora) | Soft aurora borealis shader with 3D Perlin noise and cosine gradient palettes. | CSS | ✅ |
| [Threads](https://reactbits.dev/backgrounds/threads) | Flowing threads that fray apart and part around the cursor, from fine silk to contour lines. | CSS | ✅ |
| [Topography](https://reactbits.dev/backgrounds/topography) | A 3D landscape drawn in glowing contour lines that rises under the cursor, with light pulses on click. | CSS | ✅ |
| [Waves](https://reactbits.dev/backgrounds/waves) | Dense flowing lines that sway like silk, bend around the cursor and spring back into place. | CSS | ✅ |
| [WebThreads](https://reactbits.dev/backgrounds/web-threads) | Glowing threads woven through luminous pinch points that light up under the cursor and carry light on click. | CSS | ✅ |
