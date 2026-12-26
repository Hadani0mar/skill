/* apollo-fx.js — seekable motion effects for HyperFrames (GSAP paused timeline).
   Written from scratch; patterns inspired by common web UI effects (blur text, count up,
   meteors, beams, marquee, card stack, moving border, dock magnify…).
   Every effect = build DOM once (synchronously, before registering the timeline) + add tweens at `at`.
   Deterministic: no Math.random (seeded RNG), no timers, every visual is a function of timeline time.
   Arabic: text is split BY WORD only (letters must stay joined). */
(function (global) {
  const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const $ = (s) => (typeof s === "string" ? document.querySelector(s) : s);
  const el = (tag, cls, css, parent) => { const e = document.createElement(tag); if (cls) e.className = cls; if (css) Object.assign(e.style, css); if (parent) parent.appendChild(e); return e; };
  const splitWords = (node) => {
    node = $(node); if (node.dataset.fxSplit) return [...node.querySelectorAll(".fx-w")];
    const words = node.textContent.trim().split(/\s+/); node.textContent = "";
    words.forEach((w, i) => { const s = el("span", "fx-w", { display: "inline-block", whiteSpace: "pre" }, node); s.textContent = w; if (i < words.length - 1) node.appendChild(document.createTextNode(" ")); });
    node.dataset.fxSplit = 1; return [...node.querySelectorAll(".fx-w")];
  };
  const FX = {};

  /* ───────────── TEXT ───────────── */
  // words sharpen from blur, one after another (blur text / text generate)
  FX.blurText = (tl, node, at, o = {}) => {
    const ws = splitWords(node), d = o.dur ?? 0.32, st = o.stagger ?? 0.08;
    tl.fromTo(ws, { opacity: 0, filter: `blur(${o.blur ?? 12}px)`, y: o.y ?? 18 }, { opacity: 1, filter: "blur(0px)", y: 0, duration: d, stagger: st, ease: o.ease ?? "expo.out" }, at);
    return at + d + st * ws.length;
  };
  // words rise out of a mask (split text)
  FX.riseText = (tl, node, at, o = {}) => {
    const ws = splitWords(node);
    ws.forEach((w) => { if (!w.parentNode.classList.contains("fx-mask")) { const m = el("span", "fx-mask", { display: "inline-block", overflow: "hidden", verticalAlign: "bottom", paddingBottom: "0.12em" }); w.parentNode.insertBefore(m, w); m.appendChild(w); } });
    tl.fromTo(ws, { yPercent: 110, rotation: o.rot ?? 6 }, { yPercent: 0, rotation: 0, duration: o.dur ?? 0.55, stagger: o.stagger ?? 0.07, ease: "expo.out" }, at);
  };
  // typewriter with caret
  FX.typewriter = (tl, node, at, o = {}) => {
    node = $(node); const text = o.text ?? node.textContent; node.textContent = "";
    const t = el("span", "fx-tw", null, node), c = el("span", "fx-caret", { display: "inline-block", width: "0.08em", height: "1em", background: o.caret ?? "currentColor", marginInline: "0.08em", verticalAlign: "-0.12em" }, node);
    const p = { n: 0 }, dur = o.dur ?? text.length / (o.cps ?? 22);
    tl.to(p, { n: text.length, duration: dur, ease: "none", onUpdate: () => { t.textContent = text.slice(0, Math.round(p.n)); } }, at);
    tl.fromTo(c, { opacity: 1 }, { opacity: 0, duration: 0.06, repeat: Math.ceil((dur + 1.5) / 0.5), yoyo: true, repeatDelay: 0.19, ease: "steps(1)" }, at);
    return at + dur;
  };
  // cycle words in place (flip words / rotating text)
  FX.flipWords = (tl, node, at, o) => {
    node = $(node); const words = o.words, hold = o.hold ?? 0.9; node.textContent = "";
    Object.assign(node.style, { display: "inline-grid", verticalAlign: "bottom" });
    const spans = words.map((w) => { const s = el("span", "fx-fw", { gridArea: "1/1", opacity: 0, display: "inline-block", color: o.color ?? "" }, node); s.textContent = w; return s; });
    spans.forEach((s, i) => {
      const t0 = at + i * hold;
      tl.fromTo(s, { opacity: 0, yPercent: 60, filter: "blur(8px)" }, { opacity: 1, yPercent: 0, filter: "blur(0px)", duration: 0.28, ease: "back.out(1.8)" }, t0);
      if (i < spans.length - 1 || o.loopOut) tl.to(s, { opacity: 0, yPercent: -60, filter: "blur(8px)", duration: 0.2, ease: "power2.in" }, t0 + hold - 0.2);
    });
  };
  // decrypt / scramble — glyph noise resolves left→right (whole string swapped, so Arabic stays joined)
  FX.scramble = (tl, node, at, o = {}) => {
    node = $(node); const target = o.text ?? node.textContent, chars = o.chars ?? (/[؀-ۿ]/.test(target) ? "ابتثجحخدذرزسشصضطظعغفقكلمنهوي" : "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*"); const p = { v: 0 }, dur = o.dur ?? 0.9;
    tl.to(p, { v: 1, duration: dur, ease: "none", onUpdate: () => {
      const f = Math.floor(p.v * dur * 30), r = rng(f * 7919 + 13), done = Math.floor(p.v * target.length);
      node.textContent = target.split("").map((ch, i) => (i < done || ch === " " ? ch : chars[Math.floor(r() * chars.length)])).join("");
    } }, at);
    tl.set(node, { textContent: target }, at + dur);
  };
  // number counter
  FX.countUp = (tl, node, at, o) => {
    node = $(node); const p = { v: o.from ?? 0 }, fmt = o.format ?? ((v) => Math.round(v).toLocaleString("en-US"));
    tl.fromTo(p, { v: o.from ?? 0 }, { v: o.to, duration: o.dur ?? 1.2, ease: o.ease ?? "power3.out", onUpdate: () => { node.textContent = (o.prefix ?? "") + fmt(p.v) + (o.suffix ?? ""); } }, at);
  };
  // light sweep across text (shiny text)
  FX.shine = (tl, node, at, o = {}) => {
    node = $(node); const base = o.base ?? "#111", hi = o.hi ?? "#ffffff";
    Object.assign(node.style, { backgroundImage: `linear-gradient(110deg, ${base} 40%, ${hi} 50%, ${base} 60%)`, backgroundSize: "250% 100%", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" });
    tl.fromTo(node, { backgroundPosition: "120% 0" }, { backgroundPosition: "-120% 0", duration: o.dur ?? 1.1, ease: "power2.inOut", repeat: o.repeat ?? 0, repeatDelay: o.gap ?? 0.6 }, at);
  };
  // animated multicolor gradient text
  FX.gradientText = (tl, node, at, o = {}) => {
    node = $(node); const cols = (o.colors ?? ["#ff7a1a", "#ff2d55", "#bf5af2", "#0a84ff", "#ff7a1a"]).join(",");
    Object.assign(node.style, { backgroundImage: `linear-gradient(90deg, ${cols})`, backgroundSize: "300% 100%", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" });
    tl.fromTo(node, { backgroundPosition: "0% 0" }, { backgroundPosition: "100% 0", duration: o.dur ?? 3, ease: "none" }, at);
  };
  // marker highlight growing behind a word (hero highlight)
  FX.highlight = (tl, node, at, o = {}) => {
    node = $(node); Object.assign(node.style, { position: "relative", zIndex: 0, padding: "0 0.15em" });
    const bar = el("span", "fx-hl", { position: "absolute", left: 0, right: 0, bottom: "0.08em", height: o.height ?? "0.42em", background: o.color ?? "#ffd60a", borderRadius: "0.12em", zIndex: -1, transformOrigin: "100% 50%" }, node);
    tl.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: o.dur ?? 0.45, ease: "expo.out" }, at);
  };
  // split-flap board (Latin/digits)
  FX.splitFlap = (tl, node, at, o = {}) => {
    node = $(node); const target = (o.text ?? node.textContent).toUpperCase(); node.textContent = ""; node.style.direction = "ltr";
    const set = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:.";
    [...target].forEach((ch, i) => {
      const cell = el("span", "fx-flap", { display: "inline-block", minWidth: "0.72em", textAlign: "center", margin: "0 0.04em", padding: "0.06em 0.04em", borderRadius: "0.12em", background: o.bg ?? "#111", color: o.fg ?? "#fff" }, node);
      const p = { v: 0 }, end = Math.max(0, set.indexOf(ch)), steps = 6 + i * 2, dur = steps * 0.045;
      cell.textContent = " ";
      tl.to(p, { v: 1, duration: dur, ease: "none", onUpdate: () => { const k = Math.floor(p.v * steps); cell.textContent = k >= steps ? ch : set[(end + set.length - steps + k) % set.length]; } }, at);
    });
  };

  /* ───────────── BACKGROUNDS (pass a full-size container) ───────────── */
  // dot grid with a radial pulse wave
  FX.dotGrid = (tl, box, at, o = {}) => {
    box = $(box); const gap = o.gap ?? 54, W = o.w ?? 1080, H = o.h ?? 1920, cx = o.cx ?? W / 2, cy = o.cy ?? H / 2, dots = [];
    for (let y = gap / 2; y < H; y += gap) for (let x = gap / 2; x < W; x += gap) { const d = el("i", null, { position: "absolute", left: x - 3 + "px", top: y - 3 + "px", width: "6px", height: "6px", borderRadius: "3px", background: o.color ?? "rgba(0,0,0,0.18)" }, box); d.dataset.d = Math.hypot(x - cx, y - cy); dots.push(d); }
    if (o.pulse !== false) dots.forEach((d) => tl.fromTo(d, { scale: 1, backgroundColor: o.color ?? "rgba(0,0,0,0.18)" }, { keyframes: { scale: [1, 2.2, 1] }, backgroundColor: o.pulseColor ?? "#0a84ff", duration: 0.5, ease: "sine.inOut", immediateRender: false }, at + d.dataset.d / (o.speed ?? 1400)));
    return dots;
  };
  // drifting aurora blobs
  FX.aurora = (tl, box, at, o = {}) => {
    box = $(box); const cols = o.colors ?? ["#ff9f0a", "#ff2d55", "#bf5af2", "#40c8e0"], r = rng(o.seed ?? 3), dur = o.dur ?? 8;
    Object.assign(box.style, { overflow: "hidden", filter: "blur(70px) saturate(140%)" });
    cols.forEach((c, i) => { const b = el("div", null, { position: "absolute", width: "760px", height: "760px", borderRadius: "50%", background: c, opacity: o.opacity ?? 0.55, left: r() * 500 - 200 + "px", top: r() * 1300 + "px" }, box);
      tl.fromTo(b, { x: 0, y: 0, scale: 1 }, { x: (r() - 0.5) * 600, y: (r() - 0.5) * 500, scale: 0.8 + r() * 0.6, duration: dur, ease: "sine.inOut" }, at); });
  };
  // meteors falling diagonally
  FX.meteors = (tl, box, at, o = {}) => {
    box = $(box); const r = rng(o.seed ?? 11), n = o.count ?? 18, dur = o.dur ?? 3;
    for (let i = 0; i < n; i++) {
      const m = el("i", null, { position: "absolute", left: r() * 1300 - 100 + "px", top: r() * 900 - 300 + "px", width: (o.len ?? 220) + "px", height: "2px", borderRadius: "2px", transform: "rotate(215deg)", transformOrigin: "0 0", background: `linear-gradient(90deg, ${o.color ?? "#ff7a1a"}, transparent)` }, box);
      const t0 = at + r() * dur, d = 0.8 + r() * 0.8;
      tl.fromTo(m, { x: 0, y: 0, opacity: 0 }, { x: -900, y: 1100, opacity: 1, duration: d, ease: "none" }, t0);
      tl.to(m, { opacity: 0, duration: 0.2 }, t0 + d - 0.2);
    }
  };
  // light beams travelling along curved SVG paths
  FX.beams = (tl, box, at, o = {}) => {
    box = $(box); const W = o.w ?? 1080, H = o.h ?? 1920, n = o.count ?? 10, r = rng(o.seed ?? 5), ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg"); svg.setAttribute("width", W); svg.setAttribute("height", H); svg.style.position = "absolute"; svg.style.inset = 0; box.appendChild(svg);
    for (let i = 0; i < n; i++) {
      const x0 = -200 + i * (W + 400) / n, p = document.createElementNS(ns, "path");
      p.setAttribute("d", `M${x0} ${H + 50} C ${x0 + 300} ${H * 0.6}, ${x0 - 200} ${H * 0.35}, ${x0 + 260} -50`);
      p.setAttribute("fill", "none"); p.setAttribute("stroke", o.color ?? "#ff7a1a"); p.setAttribute("stroke-width", o.stroke ?? 4); p.setAttribute("stroke-linecap", "round"); svg.appendChild(p); const L = p.getTotalLength(), seg = o.seg ?? Math.max(80, L * 0.18); p.setAttribute("stroke-dasharray", `${seg} ${L + seg}`); p.style.opacity = 0.95;
      const guide = p.cloneNode(); guide.setAttribute("stroke", "rgba(0,0,0,0.06)"); guide.removeAttribute("stroke-dasharray"); svg.insertBefore(guide, p);
      tl.fromTo(p, { attr: { "stroke-dashoffset": seg } }, { attr: { "stroke-dashoffset": -L }, duration: 1.2 + r() * 1.2, ease: "power1.inOut", repeat: o.repeat ?? 2, delay: r() * 1.0 }, at);
    }
  };
  // spotlight cone sweeping in
  FX.spotlight = (tl, box, at, o = {}) => {
    box = $(box); const s = el("div", null, { position: "absolute", left: "-300px", top: "-500px", width: "1500px", height: "1600px", background: `radial-gradient(ellipse at 50% 0%, ${o.color ?? "rgba(255,255,255,0.85)"}, rgba(255,255,255,0) 60%)`, transformOrigin: "50% 0%", filter: "blur(10px)" }, box);
    tl.fromTo(s, { opacity: 0, rotation: o.from ?? -35, scaleX: 0.6 }, { opacity: 1, rotation: o.to ?? -12, scaleX: 1, duration: o.dur ?? 1.4, ease: "power3.out" }, at);
  };
  // twinkling sparkles
  FX.sparkles = (tl, box, at, o = {}) => {
    box = $(box); const r = rng(o.seed ?? 9), n = o.count ?? 60, W = o.w ?? 1080, H = o.h ?? 1920, dur = o.dur ?? 3;
    for (let i = 0; i < n; i++) {
      const s = 4 + r() * 10, d = el("i", null, { position: "absolute", left: r() * W + "px", top: r() * H + "px", width: s + "px", height: s + "px", background: o.color ?? "#ffd60a", clipPath: "polygon(50% 0,61% 39%,100% 50%,61% 61%,50% 100%,39% 61%,0 50%,39% 39%)", opacity: 0 }, box);
      const t0 = at + r() * dur;
      tl.fromTo(d, { opacity: 0, scale: 0.2, rotation: 0 }, { keyframes: { opacity: [0, 1, 0], scale: [0.2, 1.2, 0.2] }, rotation: 90, duration: 0.8 + r() * 0.6, ease: "sine.inOut" }, t0);
    }
  };
  // grid of cells rippling from an origin (background ripple / boxes)
  FX.gridRipple = (tl, box, at, o = {}) => {
    box = $(box); const cell = o.cell ?? 90, cols = Math.ceil((o.w ?? 1080) / cell), rows = Math.ceil((o.h ?? 1920) / cell), ox = o.ox ?? cols / 2, oy = o.oy ?? rows / 2;
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const c = el("i", null, { position: "absolute", left: x * cell + "px", top: y * cell + "px", width: cell - 2 + "px", height: cell - 2 + "px", border: "1px solid rgba(0,0,0,0.06)", borderRadius: "10px" }, box);
      tl.fromTo(c, { backgroundColor: "rgba(0,0,0,0)" }, { keyframes: { backgroundColor: ["rgba(0,0,0,0)", o.color ?? "rgba(10,132,255,0.35)", "rgba(0,0,0,0)"] }, duration: 0.6, ease: "sine.inOut", immediateRender: false }, at + Math.hypot(x - ox, y - oy) * (o.step ?? 0.05));
    }
  };

  /* ───────────── COMPONENT MOTIONS ───────────── */
  // infinite marquee: pass a track whose content is duplicated twice; moves left by half its width
  FX.marquee = (tl, track, at, o = {}) => { track = $(track); tl.fromTo(track, { xPercent: o.reverse ? -50 : 0 }, { xPercent: o.reverse ? 0 : -50, duration: o.dur ?? 8, ease: "none" }, at); };
  // card stack: top card flies to back every `interval`
  FX.cardStack = (tl, cards, at, o = {}) => {
    cards = [...document.querySelectorAll(cards)]; const n = cards.length, gap = o.gap ?? 26, iv = o.interval ?? 0.9, cycles = o.cycles ?? n - 1;
    const place = (order, t, d) => order.forEach((c, k) => tl.to(c, { y: -k * gap, scale: 1 - k * 0.06, zIndex: n - k, opacity: k > 3 ? 0 : 1, duration: d, ease: "back.out(1.6)" }, t));
    let order = cards.slice(); place(order, at, 0.01);
    for (let i = 0; i < cycles; i++) { const t = at + (i + 1) * iv, top = order[0];
      tl.to(top, { y: 260, rotation: -6, duration: 0.22, ease: "power2.in" }, t - 0.25);
      order = order.slice(1).concat(top); place(order, t, 0.4); tl.to(top, { rotation: 0, duration: 0.3 }, t); }
  };
  // moving glowing border (conic gradient spinning behind the element)
  FX.movingBorder = (tl, node, at, o = {}) => {
    node = $(node); const cs = getComputedStyle(node); if (cs.position === "static") node.style.position = "relative"; node.style.isolation = "isolate";
    const w = o.width ?? 4, r = parseFloat(cs.borderTopLeftRadius) || 0;
    const wrap = el("div", "fx-mb", { position: "absolute", inset: `-${w}px`, borderRadius: r + w + "px", overflow: "hidden", zIndex: -1, pointerEvents: "none" }, node);
    const NW = node.offsetWidth + 2 * w, NH = node.offsetHeight + 2 * w, S = Math.hypot(NW, NH) + 4;
    const spin = el("div", null, { position: "absolute", left: (NW - S) / 2 + "px", top: (NH - S) / 2 + "px", width: S + "px", height: S + "px", background: `conic-gradient(from 0deg, transparent 0 65%, ${o.color ?? "#ff7a1a"} 85%, transparent 100%)` }, wrap);
    el("div", null, { position: "absolute", inset: w + "px", borderRadius: r + "px", background: o.fill ?? cs.backgroundColor }, wrap);
    tl.fromTo(spin, { rotation: 0 }, { rotation: 360 * (o.turns ?? 2), duration: o.dur ?? 3, ease: "none" }, at);
  };
  // dock magnification driven by a fake cursor x path
  FX.dockMagnify = (tl, icons, at, o) => {
    icons = [...document.querySelectorAll(icons)]; const centers = icons.map((i) => +i.dataset.cx), p = { x: o.from };
    tl.to(p, { x: o.to, duration: o.dur ?? 1.4, ease: "sine.inOut", onUpdate: () => icons.forEach((ic, k) => { const d = Math.abs(p.x - centers[k]), s = 1 + (o.max ?? 0.6) * Math.max(0, 1 - d / (o.range ?? 220)); ic.style.transform = `translateY(${-(s - 1) * 60}px) scale(${s})`; }) }, at);
  };
  // stateful button: label → spinner → success
  FX.statefulButton = (tl, btn, at, o = {}) => {
    btn = $(btn); const label = btn.textContent; btn.textContent = ""; if (getComputedStyle(btn).position === "static") btn.style.position = "relative";
    const a = el("span", null, { display: "inline-block" }, btn); a.textContent = label;
    const sp = el("span", null, { position: "absolute", left: "50%", top: "50%", width: "44px", height: "44px", margin: "-22px", borderRadius: "50%", border: "5px solid rgba(255,255,255,0.35)", borderTopColor: "#fff", opacity: 0 }, btn);
    const ok = el("span", null, { position: "absolute", inset: 0, display: "grid", placeItems: "center", opacity: 0 }, btn); ok.textContent = o.done ?? "✓ تم";
    tl.to(btn, { scale: 0.92, duration: 0.07 }, at).to(btn, { scale: 1, duration: 0.25, ease: "back.out(3)" }, at + 0.07);
    tl.to(a, { opacity: 0, duration: 0.1 }, at + 0.05).to(sp, { opacity: 1, duration: 0.1 }, at + 0.1);
    tl.fromTo(sp, { rotation: 0 }, { rotation: 720, duration: o.wait ?? 1, ease: "none" }, at + 0.1);
    tl.to(sp, { opacity: 0, duration: 0.1 }, at + 0.1 + (o.wait ?? 1)).to(btn, { backgroundColor: o.okColor ?? "#30c75e", duration: 0.2 }, at + 0.1 + (o.wait ?? 1));
    tl.fromTo(ok, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2.4)" }, at + 0.15 + (o.wait ?? 1));
  };
  // multi-step loader: rows check one by one
  FX.steps = (tl, rows, at, o = {}) => {
    rows = [...document.querySelectorAll(rows)];
    rows.forEach((r, i) => { const t = at + i * (o.interval ?? 0.45);
      tl.fromTo(r, { opacity: 0.35 }, { opacity: 1, duration: 0.2 }, t);
      const dot = r.querySelector(".fx-dot"); if (dot) tl.fromTo(dot, { scale: 0.6, backgroundColor: "#d1d1d6" }, { scale: 1, backgroundColor: o.color ?? "#30c75e", duration: 0.3, ease: "back.out(2.4)" }, t + 0.2); });
  };
  // 3D tilt sweep with glare (3d card / comet card)
  FX.tilt = (tl, node, at, o = {}) => {
    node = $(node); node.style.transformPerspective = 1200;
    const glare = el("div", null, { position: "absolute", inset: 0, borderRadius: "inherit", pointerEvents: "none", background: "linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.65) 48%, transparent 62%)", backgroundSize: "250% 100%", mixBlendMode: "overlay" }, node);
    tl.fromTo(node, { rotationY: o.from ?? -18, rotationX: 10 }, { rotationY: o.to ?? 14, rotationX: -6, duration: o.dur ?? 1.6, ease: "sine.inOut", transformPerspective: 1200 }, at);
    tl.fromTo(glare, { backgroundPosition: "120% 0" }, { backgroundPosition: "-60% 0", duration: o.dur ?? 1.6, ease: "sine.inOut" }, at);
  };
  // focus one card, blur the rest
  FX.focus = (tl, cards, at, index, o = {}) => {
    [...document.querySelectorAll(cards)].forEach((c, i) => tl.to(c, i === index ? { filter: "blur(0px)", scale: 1.06, opacity: 1, duration: 0.35, ease: "power3.out" } : { filter: `blur(${o.blur ?? 6}px)`, scale: 0.96, opacity: 0.55, duration: 0.35, ease: "power3.out" }, at));
  };
  // terminal: lines typed one after another (LTR)
  FX.terminal = (tl, node, at, lines, o = {}) => {
    node = $(node); node.style.direction = "ltr"; let t = at;
    lines.forEach((ln) => { const row = el("div", "fx-term-line", { whiteSpace: "pre", opacity: 0 }, node); tl.set(row, { opacity: 1 }, t); t = FX.typewriter(tl, row, t, { text: ln, cps: o.cps ?? 40, caret: o.caret }) + (o.pause ?? 0.15); });
    return t;
  };

  FX.rng = rng; FX.splitWords = splitWords;
  global.FX = FX;
})(window);
