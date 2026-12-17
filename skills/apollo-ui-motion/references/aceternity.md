# كتالوج Aceternity UI المجاني الكامل (114 مكوّن)

المصدر: ui.aceternity.com (React + Tailwind + Motion). مجانية للاستعمال الشخصي والتجاري داخل مشاريعك؛ لا تعيد نشر المكونات نفسها كمكتبة. الكود ما هو داخل المهارة — اجلبه وقت الحاجة:
- صفحة المكوّن: `https://ui.aceternity.com/components/<name>` (اقرأها بـ WebFetch).
- السجل (shadcn registry): `https://ui.aceternity.com/registry/<name>.json` أو `npx shadcn@latest add @aceternity/<name>`.
- الكتالوج الكامل لأي نسخة أحدث: `https://ui.aceternity.com/ai-recommendations` و `https://ui.aceternity.com/api/components`.

**النقل للفيديو:** نفس قاعدة React Bits — انقل الشكل والحركة لـ HTML/CSS + GSAP متوقف ومحسوب بالوقت. تأثيرات المرور (hover) حوّلها لحدث في الخط الزمني يقوده مؤشر `a-tap` متحرك.

| الرمز | المعنى |
|---|---|
| ✅ | ينتقل مباشرة | 
| 🧊 | WebGL/three أو كاميرا: أثقل | 
| 🖱️ | يعتمد على المرور/السحب/التمرير: حاكيه بمؤشر ومسار محسوب |

## نصوص (14)

| المكوّن | الوصف | الاعتماديات | للفيديو |
|---|---|---|---|
| [canvas-text](https://ui.aceternity.com/components/canvas-text) | text with colorful curved canvas lines | none | ✅ |
| [colourful-text](https://ui.aceternity.com/components/colourful-text) | multicolor text with filter and scale effects | none | ✅ |
| [container-text-flip](https://ui.aceternity.com/components/container-text-flip) | container flips words, animating width | none | ✅ |
| [encrypted-text](https://ui.aceternity.com/components/encrypted-text) | text revealed gradually with gibberish effect | motion | ✅ |
| [flip-words](https://ui.aceternity.com/components/flip-words) | cycles through a list of words | motion | ✅ |
| [hero-highlight](https://ui.aceternity.com/components/hero-highlight) | text highlight background for heroes | mini-svg-data-uri, motion | ✅ |
| [layout-text-flip](https://ui.aceternity.com/components/layout-text-flip) | text flip that reflows surrounding text | motion | ✅ |
| [link-preview](https://ui.aceternity.com/components/link-preview) | previews for anchor-tag links | @radix-ui/react-hover-card, qss, motion | ✅ |
| [pointer-highlight](https://ui.aceternity.com/components/pointer-highlight) | highlights text in view with pointer | none | 🖱️ |
| [squiggly-text](https://ui.aceternity.com/components/squiggly-text) | squiggly SVG-filter text | none | ✅ |
| [text-flipping-board](https://ui.aceternity.com/components/text-flipping-board) | split-flap display text animation | motion | ✅ |
| [text-generate-effect](https://ui.aceternity.com/components/text-generate-effect) | words fade in one by one | motion | ✅ |
| [text-hover-effect](https://ui.aceternity.com/components/text-hover-effect) | gradient outline animation on hover | motion | 🖱️ |
| [typewriter-effect](https://ui.aceternity.com/components/typewriter-effect) | text typed onto the screen | motion | ✅ |

## خلفيات (26)

| المكوّن | الوصف | الاعتماديات | للفيديو |
|---|---|---|---|
| [aurora-background](https://ui.aceternity.com/components/aurora-background) | aurora-style background | none | ✅ |
| [background-beams](https://ui.aceternity.com/components/background-beams) | beams following SVG paths | motion | ✅ |
| [background-beams-with-collision](https://ui.aceternity.com/components/background-beams-with-collision) | exploding beams in background | motion | ✅ |
| [background-boxes](https://ui.aceternity.com/components/background-boxes) | full-width boxes that highlight on hover | mini-svg-data-uri, motion | 🖱️ |
| [background-cubes-grid](https://ui.aceternity.com/components/background-cubes-grid) | 3D cube grid that ripples under cursor | three, motion | 🧊 |
| [background-gradient](https://ui.aceternity.com/components/background-gradient) | animated gradient behind any element | motion | ✅ |
| [background-gradient-animation](https://ui.aceternity.com/components/background-gradient-animation) | gradient position animates over time | none | ✅ |
| [background-lines](https://ui.aceternity.com/components/background-lines) | SVG lines animating in a wave | motion | ✅ |
| [background-ripple-effect](https://ui.aceternity.com/components/background-ripple-effect) | grid of cells that ripple on click | motion | ✅ |
| [card-spotlight](https://ui.aceternity.com/components/card-spotlight) | card with radial spotlight | motion | ✅ |
| [cloud-shader](https://ui.aceternity.com/components/cloud-shader) | drifting procedural clouds | none | ✅ |
| [dither-shader](https://ui.aceternity.com/components/dither-shader) | real-time ordered dithering for images | none | ✅ |
| [dotted-glow-background](https://ui.aceternity.com/components/dotted-glow-background) | dot background with glow and opacity animation | none | ✅ |
| [glowing-stars](https://ui.aceternity.com/components/glowing-stars) | glowing stars effect | motion | ✅ |
| [hover-border-gradient](https://ui.aceternity.com/components/hover-border-gradient) | hover expands a gradient border | motion | 🖱️ |
| [lamp](https://ui.aceternity.com/components/lamp) | lamp effect | motion | ✅ |
| [meteors](https://ui.aceternity.com/components/meteors) | background beams like meteors | none | ✅ |
| [noise-background](https://ui.aceternity.com/components/noise-background) | animated gradient with noise texture | none | ✅ |
| [scales](https://ui.aceternity.com/components/scales) | repeating line-pattern background | none | ✅ |
| [shooting-stars](https://ui.aceternity.com/components/shooting-stars) | shooting stars background | none | ✅ |
| [sparkles](https://ui.aceternity.com/components/sparkles) | configurable sparkles background | @tsparticles/react, @tsparticles/engine, @tsparticles/slim, motion | ✅ |
| [spotlight](https://ui.aceternity.com/components/spotlight) | spotlight effect to draw attention | none | ✅ |
| [spotlight-new](https://ui.aceternity.com/components/spotlight-new) | left and right spotlight effect | none | ✅ |
| [stars-background](https://ui.aceternity.com/components/stars-background) | stars background | none | ✅ |
| [vortex](https://ui.aceternity.com/components/vortex) | swirling vortex background | simplex-noise, motion | ✅ |
| [wavy-background](https://ui.aceternity.com/components/wavy-background) | moving wave background | simplex-noise | ✅ |

## بطاقات وشبكات (27)

| المكوّن | الوصف | الاعتماديات | للفيديو |
|---|---|---|---|
| [3d-card](https://ui.aceternity.com/components/3d-card) | 3D card | none | ✅ |
| [3d-marquee](https://ui.aceternity.com/components/3d-marquee) | 3D marquee grid | none | ✅ |
| [animated-testimonials](https://ui.aceternity.com/components/animated-testimonials) | testimonial section with image and quote | @tabler/icons-react, motion | ✅ |
| [apple-cards-carousel](https://ui.aceternity.com/components/apple-cards-carousel) | card carousel with expanding cards | @tabler/icons-react, motion | ✅ |
| [bento-grid](https://ui.aceternity.com/components/bento-grid) | skewed grid with title, description, header | @tabler/icons-react | ✅ |
| [card-hover-effect](https://ui.aceternity.com/components/card-hover-effect) | hover highlight slides between cards | motion | 🖱️ |
| [card-stack](https://ui.aceternity.com/components/card-stack) | cards stack after an interval | motion | ✅ |
| [carousel](https://ui.aceternity.com/components/carousel) | customizable carousel with slider | @tabler/icons-react | ✅ |
| [comet-card](https://ui.aceternity.com/components/comet-card) | 3D tilt card | none | ✅ |
| [compare](https://ui.aceternity.com/components/compare) | image comparison slider | @tabler/icons-react, motion | ✅ |
| [draggable-card](https://ui.aceternity.com/components/draggable-card) | tiltable, draggable card | none | 🖱️ |
| [evervault-card](https://ui.aceternity.com/components/evervault-card) | card with encrypted-text hover effect | motion | 🖱️ |
| [focus-cards](https://ui.aceternity.com/components/focus-cards) | hovered card focused, others blurred | none | 🖱️ |
| [glare-card](https://ui.aceternity.com/components/glare-card) | glare effect on hover | none | 🖱️ |
| [grid](https://ui.aceternity.com/components/grid) | grid layout component | none | ✅ |
| [hero-parallax](https://ui.aceternity.com/components/hero-parallax) | scroll effect with rotation, translation, opacity | motion | 🖱️ |
| [infinite-moving-cards](https://ui.aceternity.com/components/infinite-moving-cards) | looping group of moving cards | none | ✅ |
| [layout-grid](https://ui.aceternity.com/components/layout-grid) | grid items animate on click | motion | ✅ |
| [lens](https://ui.aceternity.com/components/lens) | zoom lens for images, videos, etc. | motion | ✅ |
| [parallax-hero-images](https://ui.aceternity.com/components/parallax-hero-images) | mouse-driven parallax hero images | motion | ✅ |
| [parallax-scroll](https://ui.aceternity.com/components/parallax-scroll) | two columns scrolling in opposite directions | motion | 🖱️ |
| [parallax-scroll-2](https://ui.aceternity.com/components/parallax-scroll-2) | parallax scroll | motion | 🖱️ |
| [text-reveal-card](https://ui.aceternity.com/components/text-reveal-card) | hover reveals text at card bottom | motion | 🖱️ |
| [timeline](https://ui.aceternity.com/components/timeline) | timeline with sticky header and scroll beam | motion | 🖱️ |
| [tooltip-card](https://ui.aceternity.com/components/tooltip-card) | tooltip card following the pointer | none | 🖱️ |
| [webcam-pixel-grid](https://ui.aceternity.com/components/webcam-pixel-grid) | real-time webcam pixel grid | none | 🧊 |
| [wobble-card](https://ui.aceternity.com/components/wobble-card) | card translates and scales on mousemove | motion | 🖱️ |

## أزرار ومدخلات (16)

| المكوّن | الوصف | الاعتماديات | للفيديو |
|---|---|---|---|
| [animated-modal](https://ui.aceternity.com/components/animated-modal) | compound modal with animated transitions | motion | ✅ |
| [animated-tooltip](https://ui.aceternity.com/components/animated-tooltip) | tooltip that follows the pointer | motion | 🖱️ |
| [code-block](https://ui.aceternity.com/components/code-block) | code block built on react-syntax-highlighter | @tabler/icons-react, react-syntax-highlighter | ✅ |
| [file-upload](https://ui.aceternity.com/components/file-upload) | minimal drag-and-drop file upload | @tabler/icons-react, react-dropzone, motion | 🖱️ |
| [gooey-input](https://ui.aceternity.com/components/gooey-input) | search input that expands with gooey filter | motion | ✅ |
| [image-generation-loader](https://ui.aceternity.com/components/image-generation-loader) | canvas loader scanning an image | none | ✅ |
| [input](https://ui.aceternity.com/components/input) | styled input field | motion | ✅ |
| [keyboard](https://ui.aceternity.com/components/keyboard) | macOS-style keyboard with key sounds | @tabler/icons-react, motion | ✅ |
| [label](https://ui.aceternity.com/components/label) | styled label | @radix-ui/react-label | ✅ |
| [loader](https://ui.aceternity.com/components/loader) | minimal loaders | none | ✅ |
| [magnetic-button](https://ui.aceternity.com/components/magnetic-button) | button drifts toward cursor | motion | 🖱️ |
| [multi-step-loader](https://ui.aceternity.com/components/multi-step-loader) | step-by-step loader for slow screens | @tabler/icons-react, motion | ✅ |
| [placeholders-and-vanish-input](https://ui.aceternity.com/components/placeholders-and-vanish-input) | sliding placeholders, vanish on submit | motion | ✅ |
| [stateful-button](https://ui.aceternity.com/components/stateful-button) | loading and success button states | none | ✅ |
| [tailwindcss-buttons](https://ui.aceternity.com/components/tailwindcss-buttons) | collection of Tailwind buttons | @tabler/icons-react | ✅ |
| [terminal](https://ui.aceternity.com/components/terminal) | macOS-style terminal with typewriter effect | none | ✅ |

## تنقل وقوائم (8)

| المكوّن | الوصف | الاعتماديات | للفيديو |
|---|---|---|---|
| [floating-dock](https://ui.aceternity.com/components/floating-dock) | macOS-style floating dock navigation | @tabler/icons-react, motion | ✅ |
| [floating-navbar](https://ui.aceternity.com/components/floating-navbar) | navbar hides on scroll down, shows on scroll up | motion | 🖱️ |
| [navbar-menu](https://ui.aceternity.com/components/navbar-menu) | navbar with hover-animated children | motion | 🖱️ |
| [notch](https://ui.aceternity.com/components/notch) | floating notch with animated active state | motion | ✅ |
| [resizable-navbar](https://ui.aceternity.com/components/resizable-navbar) | navbar changes width on scroll | none | 🖱️ |
| [sidebar](https://ui.aceternity.com/components/sidebar) | expandable sidebar, responsive, dark mode | @tabler/icons-react, motion | ✅ |
| [sticky-banner](https://ui.aceternity.com/components/sticky-banner) | banner sticks to top, hides on scroll down | none | 🖱️ |
| [tabs](https://ui.aceternity.com/components/tabs) | tabs with animated background | @radix-ui/react-tabs | ✅ |

## ميديا وأخرى (23)

| المكوّن | الوصف | الاعتماديات | للفيديو |
|---|---|---|---|
| [3d-globe](https://ui.aceternity.com/components/3d-globe) | 3D globe with tooltips and avatars | three, @react-three/fiber, @react-three/drei | 🧊 |
| [3d-pin](https://ui.aceternity.com/components/3d-pin) | gradient pin animating on hover | motion | 🖱️ |
| [ascii-art](https://ui.aceternity.com/components/ascii-art) | converts images to ASCII art | motion | ✅ |
| [canvas-reveal-effect](https://ui.aceternity.com/components/canvas-reveal-effect) | dot background expands on hover | three, @react-three/fiber | 🧊 |
| [chromatic-image](https://ui.aceternity.com/components/chromatic-image) | image with color separation and tilt | none | ✅ |
| [container-scroll-animation](https://ui.aceternity.com/components/container-scroll-animation) | 3D rotation on scroll | motion | 🖱️ |
| [cover](https://ui.aceternity.com/components/cover) | cover component with sparkles | motion | ✅ |
| [direction-aware-hover](https://ui.aceternity.com/components/direction-aware-hover) | hover effect aware of entry direction | motion | 🖱️ |
| [following-pointer](https://ui.aceternity.com/components/following-pointer) | custom pointer that follows the cursor | motion | 🖱️ |
| [globe](https://ui.aceternity.com/components/globe) | 3D globe | three, three-globe, @react-three/fiber, @react-three/drei | 🧊 |
| [glowing-effect](https://ui.aceternity.com/components/glowing-effect) | glowing border that adapts to containers | lucide-react | ✅ |
| [google-gemini-effect](https://ui.aceternity.com/components/google-gemini-effect) | SVG effect like Google Gemini's site | motion | ✅ |
| [images-badge](https://ui.aceternity.com/components/images-badge) | badge with images revealed on hover | none | 🖱️ |
| [images-slider](https://ui.aceternity.com/components/images-slider) | full-page image slider, keyboard navigable | motion | ✅ |
| [liquid-glass](https://ui.aceternity.com/components/liquid-glass) | glass surface refracting content behind it | none | ✅ |
| [macbook-scroll](https://ui.aceternity.com/components/macbook-scroll) | image emerges from a laptop screen on scroll | @tabler/icons-react, motion | 🖱️ |
| [moving-border](https://ui.aceternity.com/components/moving-border) | border that moves around a container | motion | ✅ |
| [moving-line](https://ui.aceternity.com/components/moving-line) | moving line animation | motion | ✅ |
| [pixelated-canvas](https://ui.aceternity.com/components/pixelated-canvas) | image rendered as pixelated canvas | none | ✅ |
| [sticky-scroll-reveal](https://ui.aceternity.com/components/sticky-scroll-reveal) | sticky container with scroll-revealed text | motion | 🖱️ |
| [svg-mask-effect](https://ui.aceternity.com/components/svg-mask-effect) | hover reveals content underneath | motion | 🖱️ |
| [tracing-beam](https://ui.aceternity.com/components/tracing-beam) | beam follows an SVG path on scroll | motion | 🖱️ |
| [world-map](https://ui.aceternity.com/components/world-map) | animated world map with lines and dots | dotted-map, motion | ✅ |
