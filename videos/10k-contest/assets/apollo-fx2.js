/* apollo-fx2.js — more seekable effects: text transitions, simulated hover/cursor events, laser & energy shapes.
   Load after apollo-fx.js. Same contract: FX.name(tl, target, at, opts). Original code, deterministic, Arabic split by word. */
(function (global) {
  const FX = global.FX; const rng = FX.rng, splitWords = FX.splitWords;
  const $ = (s) => (typeof s === "string" ? document.querySelector(s) : s);
  const $$ = (s) => (typeof s === "string" ? [...document.querySelectorAll(s)] : [...s]);
  const el = (tag, cls, css, parent) => { const e = document.createElement(tag); if (cls) e.className = cls; if (css) Object.assign(e.style, css); if (parent) parent.appendChild(e); return e; };
  const NS = "http://www.w3.org/2000/svg";
  const svgEl = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };
  const center = (node, root) => { const r = node.getBoundingClientRect(), b = (root || document.querySelector("[data-composition-id]") || document.body).getBoundingClientRect(); return { x: r.left - b.left + r.width / 2, y: r.top - b.top + r.height / 2, w: r.width, h: r.height, l: r.left - b.left, t: r.top - b.top }; };
  let uid = 0;

  /* ═════════════ TEXT TRANSITIONS ═════════════ */
  // each word fades from transparent ink (text generate)
  FX.textGenerate = (tl, node, at, o = {}) => { const ws = splitWords(node); tl.fromTo(ws, { opacity: 0.08 }, { opacity: 1, duration: 0.25, stagger: o.stagger ?? 0.09, ease: "power1.out" }, at); };
  // glitch: RGB-split shake bursts
  FX.glitchText = (tl, node, at, o = {}) => {
    node = $(node); const dur = o.dur ?? 0.8, r = rng(o.seed ?? 21), p = { v: 0 };
    tl.to(p, { v: 1, duration: dur, ease: "none", onUpdate: () => { const f = Math.floor(p.v * dur * 30), q = rng(f * 131 + 7), on = p.v < 1 && q() < 0.7, a = on ? (q() - 0.5) * 16 : 0, b = on ? (q() - 0.5) * 16 : 0;
      node.style.textShadow = on ? `${a}px 0 ${o.c1 ?? "#ff2d55"}, ${b}px 0 ${o.c2 ?? "#00e5ff"}` : "none"; node.style.transform = on ? `translateX(${(q() - 0.5) * 10}px) skewX(${(q() - 0.5) * 8}deg)` : ""; node.style.clipPath = on && q() < 0.4 ? `inset(${q() * 60}% 0 ${q() * 30}% 0)` : "none"; } }, at);
  };
  // fuzzy: horizontal jitter blur that settles
  FX.fuzzyText = (tl, node, at, o = {}) => { node = $(node); tl.fromTo(node, { filter: "blur(6px)", x: 0 }, { keyframes: { x: [-14, 12, -9, 7, -4, 2, 0], filter: ["blur(6px)", "blur(5px)", "blur(4px)", "blur(3px)", "blur(2px)", "blur(1px)", "blur(0px)"] }, duration: o.dur ?? 0.7, ease: "none" }, at); };
  // echo: trailing ghost copies converge
  FX.echoText = (tl, node, at, o = {}) => {
    node = $(node); if (getComputedStyle(node).position === "static") node.style.position = "relative";
    const n = o.count ?? 4; for (let i = 1; i <= n; i++) { const g = el("span", "fx-echo", { position: "absolute", inset: 0, color: o.color ?? "currentColor", opacity: 0.5 / i, pointerEvents: "none" }, node); g.textContent = node.firstChild?.textContent ?? node.textContent;
      tl.fromTo(g, { y: i * (o.dy ?? 26), opacity: 0.5 / i }, { y: 0, opacity: 0, duration: 0.6 + i * 0.08, ease: "expo.out" }, at); }
    tl.fromTo(node, { opacity: 0.2 }, { opacity: 1, duration: 0.3 }, at);
  };
  // stroke draw: outline traced then filled (SVG text)
  FX.strokeText = (tl, node, at, o = {}) => {
    node = $(node); const text = node.textContent, cs = getComputedStyle(node), fs = parseFloat(cs.fontSize), w = node.offsetWidth || 900, h = fs * 1.4; node.textContent = "";
    const svg = svgEl("svg", { width: w, height: h, viewBox: `0 0 ${w} ${h}` }, node); svg.style.overflow = "visible";
    const t = svgEl("text", { x: w / 2, y: fs * 1.05, "text-anchor": "middle", "font-family": cs.fontFamily, "font-weight": cs.fontWeight, "font-size": fs, fill: o.fill ?? cs.color, "fill-opacity": 0, stroke: o.stroke ?? cs.color, "stroke-width": o.width ?? 2.5, "stroke-dasharray": 2400, "stroke-dashoffset": 2400, direction: cs.direction }, svg); t.textContent = text;
    tl.to(t, { attr: { "stroke-dashoffset": 0 }, duration: o.dur ?? 1.4, ease: "power2.inOut" }, at).to(t, { attr: { "fill-opacity": 1 }, duration: 0.4 }, at + (o.dur ?? 1.4) - 0.3);
  };
  // depth: stacked 3D extrusion pops forward
  FX.depthText = (tl, node, at, o = {}) => {
    node = $(node); const layers = o.layers ?? 10, col = o.shadow ?? "#ff7a1a"; const p = { d: 0 };
    tl.to(p, { d: 1, duration: o.dur ?? 0.6, ease: "back.out(2)", onUpdate: () => { node.style.textShadow = Array.from({ length: layers }, (_, i) => `${(i + 1) * p.d}px ${(i + 1) * p.d}px 0 ${col}`).join(","); node.style.transform = `translate(${-layers * p.d / 2}px, ${-layers * p.d / 2}px)`; } }, at);
  };
  // circular rotating text ring (Latin reads best; Arabic ok as a whole string on path)
  FX.circularText = (tl, node, at, o = {}) => {
    node = $(node); const text = o.text ?? node.textContent, R = o.r ?? 140, id = "fxc" + uid++; node.textContent = "";
    const svg = svgEl("svg", { width: R * 2 + 40, height: R * 2 + 40, viewBox: `${-R - 20} ${-R - 20} ${R * 2 + 40} ${R * 2 + 40}` }, node);
    svgEl("path", { id, d: `M ${-R} 0 A ${R} ${R} 0 1 1 ${R} 0 A ${R} ${R} 0 1 1 ${-R} 0`, fill: "none" }, svg);
    const t = svgEl("text", { "font-size": o.size ?? 30, "font-weight": 800, fill: o.color ?? "currentColor", "letter-spacing": o.spacing ?? 4 }, svg); const tp = svgEl("textPath", { href: "#" + id }, t); tp.textContent = text;
    tl.fromTo(svg, { rotation: 0 }, { rotation: 360 * (o.turns ?? 1), duration: o.dur ?? 6, ease: "none", transformOrigin: "50% 50%" }, at);
  };
  // text running along a curve forever (curved loop)
  FX.curvedLoop = (tl, node, at, o = {}) => {
    node = $(node); const W = o.w ?? 1080, H = o.h ?? 260, id = "fxl" + uid++, text = (o.text ?? node.textContent) + "   •   "; node.textContent = "";
    const svg = svgEl("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}` }, node);
    svgEl("path", { id, d: `M -200 ${H * 0.7} Q ${W / 2} ${H * (o.bend ?? -0.2)} ${W + 200} ${H * 0.7}`, fill: "none" }, svg);
    const t = svgEl("text", { "font-size": o.size ?? 64, "font-weight": 900, fill: o.color ?? "currentColor" }, svg); const tp = svgEl("textPath", { href: "#" + id, startOffset: "0" }, t); tp.textContent = text.repeat(o.repeat ?? 4);
    tl.fromTo(tp, { attr: { startOffset: "0%" } }, { attr: { startOffset: "-50%" }, duration: o.dur ?? 8, ease: "none" }, at);
  };
  // true focus: a bracket box jumps word to word, others blurred
  FX.trueFocus = (tl, node, at, o = {}) => {
    node = $(node); const ws = splitWords(node); if (getComputedStyle(node).position === "static") node.style.position = "relative";
    const box = el("div", "fx-focus", { position: "absolute", left: 0, top: 0, border: `4px solid ${o.color ?? "#ff7a1a"}`, borderRadius: "12px", pointerEvents: "none", opacity: 0 }, node);
    const rects = ws.map((w) => ({ x: w.offsetLeft - 10, y: w.offsetTop - 6, w: w.offsetWidth + 20, h: w.offsetHeight + 12 })), hold = o.hold ?? 0.6;
    ws.forEach((w, i) => { const t = at + i * hold;
      tl.to(box, { opacity: 1, x: rects[i].x, y: rects[i].y, width: rects[i].w, height: rects[i].h, duration: 0.3, ease: "power3.inOut" }, t);
      ws.forEach((v, k) => tl.to(v, { filter: k === i ? "blur(0px)" : `blur(${o.blur ?? 5}px)`, duration: 0.3 }, t)); });
  };
  // weight / scale wave across words (variable proximity / text pressure)
  FX.pressureWave = (tl, node, at, o = {}) => { const ws = splitWords(node); tl.fromTo(ws, { scaleY: 1, scaleX: 1 }, { keyframes: { scaleY: [1, o.amp ?? 1.35, 1], scaleX: [1, 0.92, 1] }, transformOrigin: "50% 100%", duration: 0.5, stagger: { each: o.stagger ?? 0.1, repeat: o.repeat ?? 0 }, ease: "sine.inOut" }, at); };
  // masked heading: clip-path wipe reveal (direction l|r|u|d)
  FX.maskReveal = (tl, node, at, o = {}) => { node = $(node); const dir = o.dir ?? "r", from = { r: "inset(0 0 0 100%)", l: "inset(0 100% 0 0)", u: "inset(100% 0 0 0)", d: "inset(0 0 100% 0)" }[dir];
    tl.fromTo(node, { clipPath: from }, { clipPath: "inset(0 0 0 0)", duration: o.dur ?? 0.6, ease: "expo.out" }, at); };
  // falling words with gravity bounce (seeded)
  FX.fallingText = (tl, node, at, o = {}) => { const ws = splitWords(node), r = rng(o.seed ?? 4);
    ws.forEach((w, i) => { const d = 0.5 + r() * 0.3; tl.to(w, { y: o.floor ?? 420, rotation: (r() - 0.5) * 50, duration: d, ease: "bounce.out" }, at + r() * 0.3); }); };
  // container width flips between words
  FX.containerFlip = (tl, node, at, o) => {
    node = $(node); Object.assign(node.style, { display: "inline-block", overflow: "hidden", whiteSpace: "nowrap", verticalAlign: "bottom", padding: "0 0.3em", borderRadius: "0.25em", background: o.bg ?? "#111", color: o.fg ?? "#fff", textAlign: "center" });
    const meas = el("span", null, { position: "absolute", visibility: "hidden", whiteSpace: "nowrap", font: getComputedStyle(node).font }, document.body);
    const widths = o.words.map((w) => { meas.textContent = w; return meas.offsetWidth; }); meas.remove();
    const pad = parseFloat(getComputedStyle(node).fontSize) * 0.6; node.textContent = o.words[0]; node.style.width = widths[0] + pad + "px";
    o.words.forEach((w, i) => { if (!i) return; const t = at + i * (o.hold ?? 0.9);
      tl.to(node, { width: widths[i] + pad, duration: 0.35, ease: "power3.inOut" }, t); tl.set(node, { textContent: w }, t + 0.12);
      tl.fromTo(node, { filter: "blur(6px)" }, { filter: "blur(0px)", duration: 0.25, immediateRender: false }, t + 0.12); });
  };
  // squiggly: animated SVG turbulence on text
  FX.squiggly = (tl, node, at, o = {}) => {
    node = $(node); const id = "fxsq" + uid++, svg = svgEl("svg", { width: 0, height: 0 }, document.body); svg.style.position = "absolute";
    const f = svgEl("filter", { id }, svgEl("defs", {}, svg)); const turb = svgEl("feTurbulence", { type: "fractalNoise", baseFrequency: o.freq ?? 0.02, numOctaves: 2, seed: 1, result: "n" }, f);
    svgEl("feDisplacementMap", { in: "SourceGraphic", in2: "n", scale: o.scale ?? 8 }, f); node.style.filter = `url(#${id})`;
    const p = { v: 0 }; tl.to(p, { v: 1, duration: o.dur ?? 2, ease: "none", onUpdate: () => turb.setAttribute("seed", 1 + Math.floor(p.v * (o.dur ?? 2) * 12)) }, at);
  };
  // multicolor per word (colourful text)
  FX.colorWords = (tl, node, at, o = {}) => { const ws = splitWords(node), cols = o.colors ?? ["#ff2d55", "#ff9f0a", "#30c75e", "#0a84ff", "#bf5af2"];
    ws.forEach((w, i) => tl.fromTo(w, { color: "#111", scale: 1 }, { color: cols[i % cols.length], keyframes: { scale: [1, 1.15, 1] }, duration: 0.35, ease: "back.out(2)" }, at + i * (o.stagger ?? 0.08))); };

  /* ═════════════ CURSOR & HOVER EVENTS (simulated) ═════════════ */
  // fake cursor: FX.cursor(tl, root, [{x,y,at,click}...], {style:'arrow'|'dot'})
  FX.cursor = (tl, root, path, o = {}) => {
    root = $(root); const c = el("div", "fx-cursor", { position: "absolute", left: 0, top: 0, width: "64px", height: "64px", zIndex: 999, pointerEvents: "none", opacity: 0 }, root);
    c.innerHTML = o.style === "dot" ? `<div style="width:60px;height:60px;border-radius:30px;background:rgba(255,255,255,.6);border:3px solid #fff;box-shadow:0 8px 24px rgba(0,0,0,.3)"></div>`
      : `<svg width="64" height="64" viewBox="0 0 24 24"><path d="M4 2l16 9-7 2-3 7z" fill="${o.fill ?? "#111"}" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
    path.forEach((p, i) => { if (i === 0) { tl.set(c, { x: p.x, y: p.y, opacity: 1 }, p.at); tl.fromTo(c, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.2 }, p.at); }
      else tl.to(c, { x: p.x, y: p.y, duration: p.dur ?? 0.5, ease: p.ease ?? "power2.inOut" }, p.at - (p.dur ?? 0.5));
      if (p.click) { tl.to(c, { scale: 0.82, duration: 0.07 }, p.at).to(c, { scale: 1, duration: 0.2, ease: "back.out(3)" }, p.at + 0.07); if (o.spark !== false) FX.clickSpark(tl, root, p.at, { x: p.x + 8, y: p.y + 8, color: o.sparkColor }); } });
    return c;
  };
  // hover presets on an element at time `at` for `dur`
  FX.hover = (tl, node, at, o = {}) => {
    node = $(node); const d = o.dur ?? 0.8, kind = o.kind ?? "lift";
    if (kind === "lift") { tl.to(node, { y: -14, scale: 1.03, boxShadow: "0 40px 80px -20px rgba(0,0,0,0.35)", duration: 0.25, ease: "power2.out" }, at); tl.to(node, { y: 0, scale: 1, boxShadow: "0 24px 60px -18px rgba(0,0,0,0.18)", duration: 0.3 }, at + d); }
    if (kind === "glow") { tl.to(node, { boxShadow: `0 0 0 4px ${o.color ?? "#ff7a1a"}, 0 0 60px ${o.color ?? "#ff7a1a"}`, duration: 0.25 }, at); tl.to(node, { boxShadow: "0 0 0 0 rgba(0,0,0,0)", duration: 0.3 }, at + d); }
    if (kind === "magnet") { tl.to(node, { x: o.dx ?? 18, y: o.dy ?? -10, duration: 0.3, ease: "power2.out" }, at); tl.to(node, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1,0.4)" }, at + d); }
    if (kind === "tilt") { node.style.transformPerspective = 1000; tl.to(node, { rotationX: o.rx ?? 10, rotationY: o.ry ?? -14, duration: 0.35, ease: "power2.out", transformPerspective: 1000 }, at); tl.to(node, { rotationX: 0, rotationY: 0, duration: 0.5, ease: "power2.out" }, at + d); }
    if (kind === "dim") { tl.to(node, { opacity: 0.55, scale: 0.97, duration: 0.25 }, at); tl.to(node, { opacity: 1, scale: 1, duration: 0.3 }, at + d); }
  };
  // radial spotlight following a path inside a card (card spotlight / spotlight card)
  FX.spotlightFollow = (tl, card, at, o) => {
    card = $(card); if (getComputedStyle(card).position === "static") card.style.position = "relative"; card.style.overflow = "hidden";
    const s = el("div", "fx-sf", { position: "absolute", left: 0, top: 0, width: "460px", height: "460px", marginLeft: "-230px", marginTop: "-230px", borderRadius: "50%", background: `radial-gradient(circle, ${o.color ?? "rgba(255,122,26,0.45)"}, transparent 65%)`, pointerEvents: "none", opacity: 0, mixBlendMode: o.blend ?? "normal" }, card);
    tl.set(s, { x: o.path[0].x, y: o.path[0].y }, at); tl.to(s, { opacity: 1, duration: 0.25 }, at);
    o.path.slice(1).forEach((p, i) => tl.to(s, { x: p.x, y: p.y, duration: o.step ?? 0.5, ease: "sine.inOut" }, at + i * (o.step ?? 0.5)));
    tl.to(s, { opacity: 0, duration: 0.3 }, at + (o.path.length - 1) * (o.step ?? 0.5) + 0.2);
  };
  // highlight block sliding between cards (card hover effect)
  FX.hoverSlide = (tl, cards, at, o = {}) => {
    cards = $$(cards); const parent = cards[0].parentElement; if (getComputedStyle(parent).position === "static") parent.style.position = "relative";
    const hl = el("div", "fx-hs", { position: "absolute", left: 0, top: 0, borderRadius: o.radius ?? "36px", background: o.color ?? "rgba(10,132,255,0.14)", zIndex: 0, opacity: 0, pointerEvents: "none" }, parent);
    cards.forEach((c) => (c.style.zIndex = 1)); const seq = o.order ?? cards.map((_, i) => i);
    seq.forEach((k, i) => { const c = cards[k], t = at + i * (o.hold ?? 0.55);
      tl.to(hl, { opacity: 1, x: c.offsetLeft - 12, y: c.offsetTop - 12, width: c.offsetWidth + 24, height: c.offsetHeight + 24, duration: i ? 0.35 : 0.01, ease: "power3.inOut" }, t); });
    tl.to(hl, { opacity: 0, duration: 0.25 }, at + seq.length * (o.hold ?? 0.55));
  };
  // tooltip pops over an element (animated tooltip / link preview)
  FX.tooltip = (tl, node, at, o) => {
    node = $(node); if (getComputedStyle(node).position === "static") node.style.position = "relative";
    const tip = el("div", "fx-tip", { position: "absolute", left: "50%", bottom: "calc(100% + 18px)", transform: "translateX(-50%)", whiteSpace: "nowrap", padding: "14px 24px", borderRadius: "18px", background: o.bg ?? "#111", color: o.fg ?? "#fff", fontSize: (o.size ?? 26) + "px", fontWeight: 800, boxShadow: "0 16px 40px rgba(0,0,0,0.25)", opacity: 0, zIndex: 20 }, node); tip.innerHTML = o.html ?? o.text;
    tl.fromTo(tip, { opacity: 0, y: 14, scale: 0.6, rotation: -8, xPercent: -50, x: 0 }, { opacity: 1, y: 0, scale: 1, rotation: 0, xPercent: -50, duration: 0.4, ease: "back.out(2.2)" }, at);
    tl.to(tip, { opacity: 0, y: 8, scale: 0.9, duration: 0.2 }, at + (o.dur ?? 1.2));
  };
  // direction-aware overlay sliding in from a side
  FX.directionHover = (tl, card, at, o = {}) => {
    card = $(card); card.style.overflow = "hidden"; if (getComputedStyle(card).position === "static") card.style.position = "relative";
    const ov = el("div", "fx-dh", { position: "absolute", inset: 0, background: o.bg ?? "rgba(17,17,17,0.72)", color: "#fff", display: "grid", placeItems: "center", fontSize: (o.size ?? 34) + "px", fontWeight: 900, borderRadius: "inherit" }, card); ov.textContent = o.text ?? "";
    const from = { left: { xPercent: -100 }, right: { xPercent: 100 }, top: { yPercent: -100 }, bottom: { yPercent: 100 } }[o.from ?? "left"];
    tl.fromTo(ov, { ...from, opacity: 1 }, { xPercent: 0, yPercent: 0, duration: 0.35, ease: "power3.out" }, at); tl.to(ov, { ...from, duration: 0.3, ease: "power3.in" }, at + (o.dur ?? 1));
  };
  // magnifier lens moving over content
  FX.lens = (tl, card, at, o) => {
    card = $(card); if (getComputedStyle(card).position === "static") card.style.position = "relative"; card.style.overflow = "hidden";
    const D = o.size ?? 200, lens = el("div", "fx-lens", { position: "absolute", left: 0, top: 0, width: D + "px", height: D + "px", marginLeft: -D / 2 + "px", marginTop: -D / 2 + "px", borderRadius: "50%", overflow: "hidden", boxShadow: "0 0 0 4px #fff, 0 20px 40px rgba(0,0,0,0.3)", opacity: 0, zIndex: 10 }, card);
    const clone = card.cloneNode(true); clone.querySelectorAll(".fx-lens").forEach((n) => n.remove()); Object.assign(clone.style, { position: "absolute", left: 0, top: 0, margin: 0, width: card.offsetWidth + "px", height: card.offsetHeight + "px", transformOrigin: "0 0" }); lens.appendChild(clone);
    const z = o.zoom ?? 1.8; tl.set(lens, { x: o.path[0].x, y: o.path[0].y }, at); tl.to(lens, { opacity: 1, scale: 1, duration: 0.25 }, at);
    const p = { x: o.path[0].x, y: o.path[0].y }, upd = () => { lens.style.transform = `translate(${p.x}px, ${p.y}px)`; clone.style.transform = `translate(${-p.x * z + D / 2}px, ${-p.y * z + D / 2}px) scale(${z})`; };
    o.path.slice(1).forEach((q, i) => tl.to(p, { x: q.x, y: q.y, duration: o.step ?? 0.6, ease: "sine.inOut", onUpdate: upd }, at + i * (o.step ?? 0.6)));
    tl.call(upd, null, at); tl.to(lens, { opacity: 0, duration: 0.25 }, at + (o.path.length - 1) * (o.step ?? 0.6) + 0.2);
  };
  // circular mask reveal following cursor (svg mask effect)
  FX.maskFollow = (tl, top, at, o) => { top = $(top); const p = { x: o.path[0].x, y: o.path[0].y, r: 0 }, upd = () => (top.style.clipPath = `circle(${p.r}px at ${p.x}px ${p.y}px)`);
    tl.to(p, { r: o.r ?? 140, duration: 0.3, ease: "back.out(2)", onUpdate: upd }, at);
    o.path.slice(1).forEach((q, i) => tl.to(p, { x: q.x, y: q.y, duration: o.step ?? 0.5, ease: "sine.inOut", onUpdate: upd }, at + 0.3 + i * (o.step ?? 0.5)));
    tl.to(p, { r: o.end ?? 0, duration: 0.4, ease: "power3.inOut", onUpdate: upd }, at + 0.3 + (o.path.length - 1) * (o.step ?? 0.5)); tl.call(upd, null, at); };
  // pixel transition: grid of squares covers then reveals second content
  FX.pixelSwap = (tl, card, at, o = {}) => {
    card = $(card); if (getComputedStyle(card).position === "static") card.style.position = "relative"; card.style.overflow = "hidden";
    const n = o.grid ?? 10, W = card.offsetWidth, H = card.offsetHeight, r = rng(o.seed ?? 2), cells = [];
    const g = el("div", null, { position: "absolute", inset: 0, zIndex: 9, pointerEvents: "none" }, card);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) cells.push(el("i", null, { position: "absolute", left: (x * W) / n + "px", top: (y * H) / n + "px", width: W / n + 1 + "px", height: H / n + 1 + "px", background: o.color ?? "#ff7a1a", opacity: 0 }, g));
    const order = cells.map((c) => [r(), c]).sort((a, b) => a[0] - b[0]).map((a) => a[1]), sp = (o.dur ?? 0.5) / cells.length;
    order.forEach((c, i) => tl.set(c, { opacity: 1 }, at + i * sp)); if (o.swap) tl.call(o.swap, null, at + (o.dur ?? 0.5)); if (o.swapIn) tl.set(o.swapIn, { opacity: 1 }, at + (o.dur ?? 0.5));
    order.forEach((c, i) => tl.set(c, { opacity: 0 }, at + (o.dur ?? 0.5) + 0.08 + i * sp));
  };
  // image/emoji trail along a path
  FX.trail = (tl, root, at, o) => { root = $(root); const items = o.items ?? ["✨", "🎬", "🔥", "⚡", "🎧"];
    o.path.forEach((p, i) => { const e = el("div", "fx-trail", { position: "absolute", left: p.x - 40 + "px", top: p.y - 40 + "px", fontSize: (o.size ?? 64) + "px", opacity: 0, zIndex: 50 }, root); if (o.src) { e.innerHTML = `<img src="${o.src[i % o.src.length]}" style="width:${o.size ?? 120}px">`; } else e.textContent = items[i % items.length];
      const t = at + i * (o.step ?? 0.08); tl.fromTo(e, { opacity: 0, scale: 0.3, rotation: -20 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.2, ease: "back.out(2)" }, t); tl.to(e, { opacity: 0, scale: 0.6, y: 30, duration: 0.35 }, t + (o.life ?? 0.5)); }); };
  // click spark burst
  FX.clickSpark = (tl, root, at, o = {}) => { root = $(root); const n = o.count ?? 8;
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, s = el("i", null, { position: "absolute", left: o.x + "px", top: o.y + "px", width: "16px", height: "4px", borderRadius: "2px", background: o.color ?? "#ff7a1a", transformOrigin: "0 50%", zIndex: 1000, opacity: 0 }, root);
      tl.fromTo(s, { rotation: (a * 180) / Math.PI, x: 0, y: 0, opacity: 1, scaleX: 1 }, { x: Math.cos(a) * (o.r ?? 46), y: Math.sin(a) * (o.r ?? 46), opacity: 0, scaleX: 0.2, duration: 0.4, ease: "power3.out" }, at); } };
  // ripple ring on click
  FX.ripple = (tl, root, at, o) => { root = $(root); const r = el("i", null, { position: "absolute", left: o.x - 20 + "px", top: o.y - 20 + "px", width: "40px", height: "40px", borderRadius: "50%", border: `4px solid ${o.color ?? "#0a84ff"}`, opacity: 0, zIndex: 100 }, root);
    tl.fromTo(r, { scale: 0.2, opacity: 1 }, { scale: o.scale ?? 5, opacity: 0, duration: 0.6, ease: "power2.out" }, at); };
  // target cursor: corner brackets lock onto an element
  FX.targetLock = (tl, node, at, o = {}) => { node = $(node); const root = $(o.root) ?? node.parentElement, c = center(node, root), g = 14;
    const corners = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy]) => el("i", null, { position: "absolute", left: c.x + "px", top: c.y + "px", width: "34px", height: "34px", marginLeft: "-17px", marginTop: "-17px", borderTop: sy < 0 ? `5px solid ${o.color ?? "#ff7a1a"}` : "none", borderBottom: sy > 0 ? `5px solid ${o.color ?? "#ff7a1a"}` : "none", borderLeft: sx < 0 ? `5px solid ${o.color ?? "#ff7a1a"}` : "none", borderRight: sx > 0 ? `5px solid ${o.color ?? "#ff7a1a"}` : "none", opacity: 0, zIndex: 60 }, root));
    corners.forEach((k, i) => { const [sx, sy] = [[-1, -1], [1, -1], [-1, 1], [1, 1]][i]; tl.fromTo(k, { x: sx * 140, y: sy * 140, opacity: 0, rotation: 45 }, { x: sx * (c.w / 2 + g - 17), y: sy * (c.h / 2 + g - 17), opacity: 1, rotation: 0, duration: 0.45, ease: "expo.out" }, at); tl.to(k, { opacity: 0, duration: 0.2 }, at + (o.dur ?? 1.2)); }); };

  /* ═════════════ LASERS, BEAMS & ENERGY ═════════════ */
  // laser beam shooting down onto a surface with glow + floor splash
  FX.laser = (tl, root, at, o = {}) => { root = $(root); const x = o.x ?? 540, y0 = o.y0 ?? 0, y1 = o.y1 ?? 1100, col = o.color ?? "#ff4d2e";
    const beam = el("div", "fx-laser", { position: "absolute", left: x - 3 + "px", top: y0 + "px", width: "6px", height: y1 - y0 + "px", background: `linear-gradient(${col}, #fff 70%, ${col})`, boxShadow: `0 0 18px 6px ${col}, 0 0 60px 18px ${col}88`, transformOrigin: "50% 0", borderRadius: "3px", zIndex: 30 }, root);
    const glow = el("div", null, { position: "absolute", left: x - 260 + "px", top: y1 - 60 + "px", width: "520px", height: "120px", borderRadius: "50%", background: `radial-gradient(ellipse, #fff, ${col} 30%, transparent 70%)`, filter: "blur(6px)", opacity: 0, zIndex: 29 }, root);
    tl.fromTo(beam, { scaleY: 0, opacity: 1 }, { scaleY: 1, duration: o.shoot ?? 0.25, ease: "power4.in" }, at);
    tl.fromTo(glow, { opacity: 0, scaleX: 0.2 }, { opacity: 1, scaleX: 1, duration: 0.3, ease: "expo.out" }, at + (o.shoot ?? 0.25));
    const p = { v: 0 }, d = o.dur ?? 1.4; tl.to(p, { v: 1, duration: d, ease: "none", onUpdate: () => { const q = rng(Math.floor(p.v * d * 30) + 3)(); beam.style.width = 4 + q * 6 + "px"; beam.style.opacity = 0.75 + q * 0.25; } }, at + 0.25);
    tl.to([beam, glow], { opacity: 0, duration: 0.25 }, at + 0.25 + d); if (o.sparks !== false) FX.clickSpark(tl, root, at + (o.shoot ?? 0.25), { x, y: y1, color: col, count: 12, r: 110 }); };
  // electric border: SVG turbulence-displaced glowing outline around an element
  FX.electricBorder = (tl, node, at, o = {}) => { node = $(node); if (getComputedStyle(node).position === "static") node.style.position = "relative";
    const id = "fxe" + uid++, W = node.offsetWidth, H = node.offsetHeight, pad = 20, r = parseFloat(getComputedStyle(node).borderTopLeftRadius) || 20;
    const svg = svgEl("svg", { width: W + pad * 2, height: H + pad * 2 }, node); Object.assign(svg.style, { position: "absolute", left: -pad + "px", top: -pad + "px", overflow: "visible", pointerEvents: "none", zIndex: 5 });
    const f = svgEl("filter", { id, x: "-20%", y: "-20%", width: "140%", height: "140%" }, svgEl("defs", {}, svg)); const turb = svgEl("feTurbulence", { type: "turbulence", baseFrequency: 0.03, numOctaves: 3, seed: 1, result: "n" }, f);
    svgEl("feDisplacementMap", { in: "SourceGraphic", in2: "n", scale: o.amp ?? 10 }, f);
    const col = o.color ?? "#5ab8ff"; svgEl("rect", { x: pad, y: pad, width: W, height: H, rx: r, fill: "none", stroke: col, "stroke-width": 3, filter: `url(#${id})`, style: `filter:url(#${id}) drop-shadow(0 0 8px ${col})` }, svg);
    tl.fromTo(svg, { opacity: 0 }, { opacity: 1, duration: 0.2 }, at); const p = { v: 0 }, d = o.dur ?? 2; tl.to(p, { v: 1, duration: d, ease: "none", onUpdate: () => turb.setAttribute("seed", 1 + Math.floor(p.v * d * 24)) }, at); if (!o.hold) tl.to(svg, { opacity: 0, duration: 0.25 }, at + d); };
  // lightning bolt: procedural jagged path with flicker (seeded)
  FX.lightning = (tl, root, at, o = {}) => { root = $(root); const W = o.w ?? 1080, H = o.h ?? 1920, svg = svgEl("svg", { width: W, height: H }, root); Object.assign(svg.style, { position: "absolute", left: 0, top: 0, pointerEvents: "none", zIndex: 40 });
    const col = o.color ?? "#b9e2ff", strikes = o.strikes ?? 3;
    for (let s = 0; s < strikes; s++) { const r = rng((o.seed ?? 8) + s * 17); let x = o.x ?? W / 2, y = 0, d = `M${x} ${y}`; while (y < (o.y1 ?? H * 0.6)) { y += 30 + r() * 50; x += (r() - 0.5) * 110; d += ` L${x.toFixed(0)} ${y.toFixed(0)}`; }
      const path = svgEl("path", { d, fill: "none", stroke: col, "stroke-width": 5, "stroke-linejoin": "round", style: `filter:drop-shadow(0 0 10px ${col}) drop-shadow(0 0 30px ${col})` }, svg);
      const t = at + s * (o.gap ?? 0.35); tl.fromTo(path, { opacity: 0 }, { keyframes: { opacity: [0, 1, 0.3, 1, 0] }, duration: 0.3, ease: "none" }, t); }
    const flash = el("div", null, { position: "absolute", inset: 0, background: "#fff", opacity: 0, zIndex: 39, pointerEvents: "none" }, root);
    for (let s = 0; s < strikes; s++) tl.fromTo(flash, { opacity: 0 }, { keyframes: { opacity: [0, 0.35, 0] }, duration: 0.15, immediateRender: false }, at + s * (o.gap ?? 0.35)); };
  // god rays rotating from a point (light rays / sun rays)
  FX.lightRays = (tl, root, at, o = {}) => { root = $(root); const r = el("div", "fx-rays", { position: "absolute", left: (o.x ?? 540) - 1100 + "px", top: (o.y ?? -200) - 1100 + "px", width: "2200px", height: "2200px", borderRadius: "50%",
      background: `repeating-conic-gradient(from 0deg, ${o.color ?? "rgba(255,210,140,0.35)"} 0deg 4deg, transparent 4deg 14deg)`, WebkitMaskImage: "radial-gradient(circle, #000 0%, transparent 60%)", maskImage: "radial-gradient(circle, #000 0%, transparent 60%)", opacity: 0, pointerEvents: "none" }, root);
    tl.to(r, { opacity: 1, duration: 0.6 }, at); tl.fromTo(r, { rotation: 0 }, { rotation: o.turn ?? 25, duration: o.dur ?? 6, ease: "none" }, at); };
  // beams falling and exploding at the floor (beams with collision)
  FX.beamsCollision = (tl, root, at, o = {}) => { root = $(root); const r = rng(o.seed ?? 6), n = o.count ?? 7, W = o.w ?? 1080, floor = o.floor ?? 1500, col = o.color ?? "#bf5af2";
    for (let i = 0; i < n; i++) { const x = 80 + r() * (W - 160), len = 140 + r() * 160, t = at + r() * (o.dur ?? 2.5);
      const b = el("i", null, { position: "absolute", left: x + "px", top: -len + "px", width: "3px", height: len + "px", background: `linear-gradient(transparent, ${col}, #fff)`, borderRadius: "2px", zIndex: 20 }, root);
      tl.fromTo(b, { y: 0, opacity: 1 }, { y: floor, duration: 0.7 + r() * 0.4, ease: "power1.in" }, t); const hit = t + 0.7 + 0; tl.to(b, { opacity: 0, duration: 0.05 }, hit + 0.4);
      FX.clickSpark(tl, root, hit + 0.4, { x, y: floor, color: col, count: 10, r: 70 }); } };
  // tracing beam: gradient line drawing down a vertical path with a glowing head
  FX.tracingBeam = (tl, root, at, o = {}) => { root = $(root); const x = o.x ?? 120, y0 = o.y0 ?? 300, y1 = o.y1 ?? 1500, col = o.color ?? "#0a84ff";
    const track = el("i", null, { position: "absolute", left: x + "px", top: y0 + "px", width: "4px", height: y1 - y0 + "px", background: "rgba(0,0,0,0.08)", borderRadius: "2px" }, root);
    const fill = el("i", null, { position: "absolute", left: x + "px", top: y0 + "px", width: "4px", height: y1 - y0 + "px", background: `linear-gradient(${col}00, ${col}, #bf5af2)`, borderRadius: "2px", transformOrigin: "50% 0" }, root);
    const head = el("i", null, { position: "absolute", left: x - 10 + "px", top: y0 - 12 + "px", width: "24px", height: "24px", borderRadius: "50%", background: "#fff", boxShadow: `0 0 0 4px ${col}, 0 0 24px ${col}` }, root);
    tl.fromTo(fill, { scaleY: 0 }, { scaleY: 1, duration: o.dur ?? 2, ease: "power1.inOut" }, at); tl.fromTo(head, { y: 0 }, { y: y1 - y0, duration: o.dur ?? 2, ease: "power1.inOut" }, at); };
  // star border: two glows travelling along top & bottom edges
  FX.starBorder = (tl, node, at, o = {}) => { node = $(node); if (getComputedStyle(node).position === "static") node.style.position = "relative"; node.style.overflow = "hidden";
    const col = o.color ?? "#ffd60a", mk = (top) => el("i", null, { position: "absolute", [top ? "top" : "bottom"]: "-30px", left: 0, width: "60%", height: "60px", borderRadius: "50%", background: `radial-gradient(closest-side, ${col}, transparent)`, opacity: 0.9 }, node);
    const a = mk(true), b = mk(false); tl.fromTo(a, { xPercent: -100 }, { xPercent: 180, duration: o.dur ?? 2, ease: "none", repeat: o.repeat ?? 1 }, at); tl.fromTo(b, { xPercent: 180 }, { xPercent: -100, duration: o.dur ?? 2, ease: "none", repeat: o.repeat ?? 1 }, at); };
  // neon outline text flicker-on
  FX.neon = (tl, node, at, o = {}) => { node = $(node); const col = o.color ?? "#ff2d95"; Object.assign(node.style, { color: "#fff", textShadow: `0 0 6px #fff, 0 0 14px ${col}, 0 0 32px ${col}, 0 0 64px ${col}` });
    tl.fromTo(node, { opacity: 0 }, { keyframes: { opacity: [0, 1, 0.2, 1, 0.5, 1] }, duration: o.dur ?? 0.7, ease: "none" }, at); };
  // radar / scanner sweep
  FX.scanner = (tl, root, at, o = {}) => { root = $(root); const R = o.r ?? 300, cx = o.x ?? 540, cy = o.y ?? 960, col = o.color ?? "#30c75e";
    const disc = el("div", "fx-radar", { position: "absolute", left: cx - R + "px", top: cy - R + "px", width: R * 2 + "px", height: R * 2 + "px", borderRadius: "50%", background: `repeating-radial-gradient(circle, transparent 0 ${R / 4 - 2}px, ${col}33 ${R / 4 - 2}px ${R / 4}px)`, boxShadow: `inset 0 0 0 3px ${col}66` }, root);
    const sweep = el("div", null, { position: "absolute", inset: 0, borderRadius: "50%", background: `conic-gradient(from 0deg, ${col}aa, transparent 25%)` }, disc);
    tl.fromTo(disc, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.6)" }, at); tl.fromTo(sweep, { rotation: 0 }, { rotation: 360 * (o.turns ?? 2), duration: o.dur ?? 3, ease: "none" }, at); };
  // hyperspeed: star streaks rushing from the centre
  FX.hyperspeed = (tl, root, at, o = {}) => { root = $(root); const r = rng(o.seed ?? 12), n = o.count ?? 80, cx = o.x ?? 540, cy = o.y ?? 960, col = o.color ?? "#ffffff";
    for (let i = 0; i < n; i++) { const a = r() * Math.PI * 2, len = 60 + r() * 140, s = el("i", null, { position: "absolute", left: cx + "px", top: cy + "px", width: len + "px", height: "3px", background: `linear-gradient(90deg, transparent, ${col})`, transformOrigin: "0 50%", transform: `rotate(${(a * 180) / Math.PI}deg)`, opacity: 0 }, root);
      const t = at + r() * (o.dur ?? 2), d = 0.5 + r() * 0.5; tl.fromTo(s, { x: Math.cos(a) * 40, y: Math.sin(a) * 40, opacity: 0, scaleX: 0.2 }, { x: Math.cos(a) * 1100, y: Math.sin(a) * 1100, opacity: 1, scaleX: 1.6, duration: d, ease: "power2.in" }, t); } };
  // light pillar rising behind content
  FX.lightPillar = (tl, root, at, o = {}) => { root = $(root); const x = o.x ?? 540, col = o.color ?? "#7a5cff";
    const p = el("div", null, { position: "absolute", left: x - 160 + "px", top: 0, width: "320px", height: (o.h ?? 1920) + "px", background: `linear-gradient(90deg, transparent, ${col}88, #fff, ${col}88, transparent)`, filter: "blur(30px)", transformOrigin: "50% 100%", opacity: 0 }, root);
    tl.fromTo(p, { scaleY: 0, opacity: 0 }, { scaleY: 1, opacity: 0.9, duration: o.dur ?? 0.9, ease: "expo.out" }, at); tl.to(p, { scaleX: 1.3, opacity: 0.6, duration: 1.4, ease: "sine.inOut", yoyo: true, repeat: 1 }, at + 0.9); };

  // LaserFlow: a flowing beam drops onto a surface; core + glow + streaks flowing down, impact flare, spreading fog, rising embers.
  // Colour lives in CSS var --lc on the returned group (tween it: tl.to(h.g, {"--lc": "#ff7a1a"})). Move h.g's x to sweep the beam.
  FX.laserFlow = (tl, root, at, o = {}) => {
    root = $(root); const x = o.x ?? 540, y1 = o.y1 ?? 1000, dur = o.dur ?? 8, r = rng(o.seed ?? 9);
    const g = el("div", "fx-lf", { position: "absolute", left: x + "px", top: 0, width: 0, height: 0, zIndex: o.z ?? 5, pointerEvents: "none" }, root);
    g.style.setProperty("--lc", o.color ?? "#c77dff");
    const beam = el("div", null, { position: "absolute", left: "-90px", top: 0, width: "180px", height: y1 + "px", transformOrigin: "50% 0" }, g);
    const lay = (w, css) => el("div", null, Object.assign({ position: "absolute", top: 0, height: "100%", left: 90 - w / 2 + "px", width: w + "px" }, css), beam);
    const haze = lay(180, { background: "linear-gradient(90deg, transparent, var(--lc), transparent)", opacity: 0.28, filter: "blur(14px)" });
    const mid = lay(34, { background: "linear-gradient(90deg, transparent, var(--lc), transparent)", opacity: 0.85 });
    const flow = lay(16, { backgroundImage: "repeating-linear-gradient(180deg, transparent 0 70px, rgba(255,255,255,0.95) 70px 110px, transparent 110px 230px)", WebkitMaskImage: "linear-gradient(transparent, #000 25%)", maskImage: "linear-gradient(transparent, #000 25%)", mixBlendMode: "screen" });
    const core = lay(4, { background: "#fff", boxShadow: "0 0 10px 3px var(--lc), 0 0 30px 6px var(--lc)" });
    const ell = (w, h, css) => el("div", null, Object.assign({ position: "absolute", left: -w / 2 + "px", top: y1 - h / 2 + "px", width: w + "px", height: h + "px", borderRadius: "50%" }, css), g);
    const fog = [ell(1000, 260, { background: "radial-gradient(closest-side, var(--lc), transparent)", opacity: 0, filter: "blur(18px)" }), ell(620, 150, { background: "radial-gradient(closest-side, var(--lc), transparent)", opacity: 0 })];
    const spill = el("div", null, { position: "absolute", left: "-500px", top: y1 - 2 + "px", width: "1000px", height: "4px", background: "linear-gradient(90deg, transparent, var(--lc), #fff, var(--lc), transparent)", opacity: 0 }, g);
    const flare = ell(260, 90, { background: "radial-gradient(closest-side, #fff, var(--lc) 45%, transparent)", opacity: 0 });
    const d0 = o.drop ?? 0.35, hit = at + d0;
    tl.fromTo(beam, { scaleY: 0 }, { scaleY: 1, duration: d0, ease: "power4.in" }, at);
    tl.fromTo(flow, { backgroundPositionY: "0px" }, { backgroundPositionY: Math.round(dur * (o.speed ?? 1300)) + "px", duration: dur, ease: "none" }, at);
    tl.fromTo(flare, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(2)" }, hit);
    tl.fromTo(spill, { scaleX: 0, opacity: 1 }, { scaleX: 1, opacity: 0.9, duration: 0.6, ease: "expo.out" }, hit);
    fog.forEach((f, i) => { tl.fromTo(f, { scaleX: 0.2, opacity: 0 }, { scaleX: 1, opacity: i ? 0.55 : 0.45, duration: 1.1, ease: "power2.out" }, hit);
      tl.to(f, { scaleX: 1.15, opacity: i ? 0.4 : 0.3, duration: 1.4, ease: "sine.inOut", yoyo: true, repeat: Math.max(0, Math.floor((dur - 1.2) / 1.4) - 1) }, hit + 1.1); });
    const p = { v: 0 }; tl.to(p, { v: 1, duration: dur, ease: "none", onUpdate: () => { const q = rng(Math.floor(p.v * dur * 24) + 5)(); core.style.width = 3 + q * 3 + "px"; core.style.left = 90 - (3 + q * 3) / 2 + "px"; haze.style.opacity = 0.22 + q * 0.12; flare.style.transform = `scale(${0.92 + q * 0.16})`; } }, hit);
    for (let i = 0, n = o.embers ?? 28; i < n; i++) { const s = 3 + r() * 6, d = el("i", null, { position: "absolute", left: (r() - 0.5) * 380 + "px", top: y1 + "px", width: s + "px", height: s + "px", borderRadius: "50%", background: r() < 0.5 ? "#fff" : "var(--lc)", boxShadow: "0 0 8px var(--lc)", opacity: 0 }, g);
      const t = hit + r() * (dur - 1.2), life = 0.9 + r() * 0.9; tl.fromTo(d, { y: 0, x: 0, opacity: 0 }, { keyframes: { opacity: [0, 1, 0] }, y: -(120 + r() * 380), x: (r() - 0.5) * 120, duration: life, ease: "power1.out" }, t); }
    return { g, beam, hit, off: (t, d = 0.35) => { tl.set(beam, { transformOrigin: "50% 100%" }, t); tl.to(beam, { scaleY: 0, duration: d, ease: "power3.in" }, t); tl.to([...fog, flare, spill], { opacity: 0, duration: 0.45 }, t + d * 0.6); } };
  };

  // drifting particles (particles background)
  FX.particles = (tl, root, at, o = {}) => { root = $(root); const r = rng(o.seed ?? 31), n = o.count ?? 50, W = o.w ?? 1080, H = o.h ?? 1920;
    for (let i = 0; i < n; i++) { const s = 3 + r() * 8, d = el("i", null, { position: "absolute", left: r() * W + "px", top: r() * H + "px", width: s + "px", height: s + "px", borderRadius: "50%", background: o.color ?? "rgba(255,122,26,0.7)", opacity: 0 }, root);
      tl.fromTo(d, { opacity: 0, x: 0, y: 0 }, { opacity: 0.4 + r() * 0.6, x: (r() - 0.5) * 120, y: -60 - r() * 160, duration: o.dur ?? 4, ease: "sine.inOut" }, at); } };

  global.FX = FX;
})(window);
