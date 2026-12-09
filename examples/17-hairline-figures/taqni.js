/**
 * Taqni: the channel's ت mark built as solids lying on the ground. The smile is
 * a run of seven rounded tiles along its curve, rising gently towards its
 * middle; the two dots float above it, one higher than the other, each with a
 * dashed footprint on the ground where it belongs. The pointer picks the dot
 * nearest it on screen; that dot drops and lands in its place on the 700ms
 * curve, while the other lifts a little. At rest the green dot of the real mark
 * carries the bright stroke. The slider is how high the dots float.
 *
 * The pattern: discrete items (two dots), tweens, a hit test on the dots' rest
 * screen positions, so a dot moving away cannot change the choice.
 */
const {
  Cam, facing, fit, poly, prism, proj, ringAt, rrect, seg,
  tdone, tset, tval, tween, disposer, mk, pointer, put, register, solid,
} = HL;

const K = 4, R2 = Math.SQRT1_2;
// Logo pixels (1080 grid) to world: logo-right runs to screen-right, logo-down towards the viewer.
const W = (X, Y) => { const u = (X - 540) / K, v = (Y - 500) / K; return [(u + v) * R2, (v - u) * R2]; };
const AX = -Math.PI / 4; // the logo frame's rotation on the ground

/** A rounded rectangle w × h centred on (cx, cy), turned by ang: a ring the kernel can stand up. */
function tile(cx, cy, w, h, r, ang) {
  const c = Math.cos(ang), s = Math.sin(ang);
  return rrect(-w / 2, -h / 2, w / 2, h / 2, r, 5).map((q) => ({
    u: cx + q.u * c - q.v * s, v: cy + q.u * s + q.v * c, nu: q.nu * c - q.nv * s, nv: q.nu * s + q.nv * c,
  }));
}

// The smile: the logo's cubic, M300 470 C300 700 780 700 780 440, sampled by arc length.
const B = (t) => {
  const m = 1 - t, a = m * m * m, b = 3 * m * m * t, c = 3 * m * t * t, d = t * t * t;
  return [a * 300 + b * 300 + c * 780 + d * 780, a * 470 + b * 700 + c * 700 + d * 440];
};
const ARC = [];
for (let i = 0, L = 0, p = B(0); i <= 400; i++) { const q = B(i / 400); L += Math.hypot(q[0] - p[0], q[1] - p[1]); ARC.push([L, q]); p = q; }
const at = (s) => { const L = ARC[ARC.length - 1][0] * s; return (ARC.find((e) => e[0] >= L) || ARC[ARC.length - 1])[1]; };

const NT = 7, TW = 118 / K, GAP = 0.13;
const SMILE = [];
for (let k = 0; k < NT; k++) {
  const s = (k + 0.5) / NT, a = at(s - 0.004), b = at(s + 0.004), m = at(s);
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]) + AX;
  const len = (ARC[ARC.length - 1][0] / NT) * (1 - GAP) / K;
  const [x, y] = W(m[0], m[1] + 45), h = 7 + 7 * Math.sin((Math.PI * (k + 0.5)) / NT);
  SMILE.push({ x, y, ang, len, h });
}
// The dots: 112-pixel squares at (456, 401) and (624, 401) after the logo's 45px shift.
const DS = 112 / K, DH = 20;
const DOTS = [[456, 401], [624, 401]].map(([X, Y], i) => ({ i, c: W(X, Y), rest: i === 0 ? 1 : 1.45 }));

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let hov = value;
  const C = Cam(45, 0.5, 1.72);
  const ext = [];
  SMILE.forEach((t) => ext.push([t.x, t.y, 0], [t.x, t.y, t.h]));
  DOTS.forEach((d) => ext.push([d.c[0], d.c[1], 0], [d.c[0], d.c[1], 64 * 1.45 + DH + 12]));
  fit(C, ext, 200, 158);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  // far to near: the dots' footprints and the dots sit behind the smile (smaller x + y)
  const items = [];
  DOTS.forEach((d) => {
    const ring = tile(d.c[0], d.c[1], DS, DS, 1.6, AX), inner = tile(d.c[0], d.c[1], DS - 2.4, DS - 2.4, 1, AX);
    items.push({ kind: "dot", d, ring, inner, key: d.c[0] + d.c[1] });
  });
  SMILE.forEach((t, k) => {
    const ring = tile(t.x, t.y, t.len, TW, 6, t.ang), inner = tile(t.x, t.y, t.len - 3, TW - 3, 4.5, t.ang);
    items.push({ kind: "tile", t, k, ring, inner, key: t.x + t.y });
  });
  items.sort((a, b) => a.key - b.key);

  const dots = [];
  for (const it of items) {
    if (it.kind === "tile") { put(solid(g), prism(P, front, it.ring, it.inner, 0, it.t.h)); continue; }
    const grp = mk("g", {}, g);
    const foot = mk("path", { class: "nf dash", d: poly(ringAt(P, it.ring, 0)) }, grp);
    const drop = mk("path", { class: "nf dash" }, grp);
    const el = solid(grp);
    dots.push({ ...it.d, ring: it.ring, inner: it.inner, foot, drop, el, z: tween(hov * it.d.rest), drawn: NaN });
  }
  dots.sort((a, b) => a.i - b.i);

  function draw(d, z) {
    if (Math.abs(z - d.drawn) < 0.01) return;
    d.drawn = z;
    put(d.el, prism(P, front, d.ring, d.inner, z, z + DH));
    // dashed drops from the dot's two outer corners to the ground, behind the dot itself
    const ex = ringAt(P, d.ring, 0), top = ringAt(P, d.ring, z);
    const L = ex.reduce((a, p, i) => (p[0] < ex[a][0] ? i : a), 0), Rr = ex.reduce((a, p, i) => (p[0] > ex[a][0] ? i : a), 0);
    d.drop.setAttribute("d", z > 1.5 ? seg(ex[L], top[L]) + seg(ex[Rr], top[Rr]) : "");
    d.foot.classList.toggle("lo", z > 1.5);
  }

  const L = register(stage, (_dt, now) => {
    let moving = false;
    dots.forEach((d) => { draw(d, tval(d.z, now)); if (!tdone(d.z, now)) moving = true; });
    return moving;
  });
  bag.add(L.unregister);

  // Hit test: the dots' REST screen x, and the figure's ground box; neither moves.
  const restX = dots.map((d) => P(d.c[0], d.c[1], 0)[0]);
  /** The screen box of the rest pose (dots at their float height): it never follows a dot that moves. */
  function box() {
    const pts = [];
    SMILE.forEach((t) => pts.push(P(t.x, t.y, 0)));
    dots.forEach((d) => pts.push(P(d.c[0], d.c[1], 0), P(d.c[0], d.c[1], hov * d.rest + DH)));
    const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]);
    return [Math.min(...xs) - 24, Math.max(...xs) + 24, Math.min(...ys) - 24, Math.max(...ys) + 24];
  }
  let bb = box();
  function hit([sx, sy]) {
    if (sx < bb[0] || sx > bb[1] || sy < bb[2] || sy > bb[3]) return -1;
    return Math.abs(sx - restX[0]) <= Math.abs(sx - restX[1]) ? 0 : 1;
  }

  let act = -1;
  function setActive(a, force) {
    if (a === act && !force) return;
    act = a;
    const now = performance.now();
    dots.forEach((d, i) => {
      const to = a < 0 ? hov * d.rest : i === a ? 0 : hov * d.rest + 8;
      tset(d.z, to, now, a >= 0 && i !== a ? 60 : 0);
      d.el.sil.classList.toggle("hi", a < 0 ? i === 1 : i === a);
    });
    read.textContent = a < 0 ? "rest" : a === 0 ? "dot 1 · in" : "dot 2 · in";
    L.wake();
  }
  setActive(-1, true);

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { hov = v; bb = box(); setActive(act, true); },
    destroy: bag.dispose,
  };
}

hairline({
  name: "taqni",
  means: "The ت mark of تقني: its two dots float over the smile, and the one under the pointer drops into its place.",
  rules: [1, 4, 5, 8],
  range: [24, 40, 60],
  tour: [[150, 120], [250, 120], [150, 120], null],
  mount,
});
