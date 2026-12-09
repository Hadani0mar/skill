/**
 * City: a street of six buildings on a plinth, a dashed lane running in front
 * of them. Each building faces the street with one door and, above it, a sign
 * of five dots. The pointer picks a building: its door swings open and its
 * sign lights up; the doors along the street follow, less and less, staggered
 * outwards from it, and their signs glow dimmer. At rest every door is shut and
 * only the tallest tower's sign is lit. The slider is the reach, in buildings.
 *
 * The pattern: discrete items, tweens, a stagger by distance, and a hit test on
 * each building's REST outline, nearest first, so a swinging door cannot flip it.
 */
const {
  Cam, clamp, facing, fit, hull, poly, prism, proj, ringAt, rings, seg,
  tdone, tset, tval, tween, disposer, mk, place, pointer, put, register, solid,
} = HL;

const H = [48, 72, 40, 96, 60, 36];
const N = H.length, FOOT = 24, PITCH = 31, DEEP = 24, ST = 26, PB = 6, M = 8;
const DW = 10, DH = 19, OPEN = 105, NS = 5;
const X1 = (N - 1) * PITCH + FOOT;

/** Whether screen point q is inside the convex polygon pts. */
function inside(pts, q) {
  let sign = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    const c = (b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0]);
    if (c !== 0) { if (sign === 0) sign = Math.sign(c); else if (Math.sign(c) !== sign) return false; }
  }
  return true;
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let reach = value;
  const C = Cam(45, 0.5, 1.5);
  fit(C, [[-M, -M, -PB], [X1 + M, -M, -PB], [-M, DEEP + ST, -PB], [X1 + M, DEEP + ST, -PB], [3 * PITCH, 0, 96], [3 * PITCH + FOOT, 0, 96]], 200, 168);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  const [pr, pi] = rings(-M, -M, X1 + M, DEEP + ST, 10, 2.2);
  put(solid(g), prism(P, front, pr, pi, -PB, 0));
  // the kerb and the street's lane, painted on the plinth before any building
  mk("path", { d: seg(P(-M + 3, DEEP + 6, 0), P(X1 + M - 3, DEEP + 6, 0)), class: "nf lo" }, g);
  mk("path", { d: seg(P(-M + 6, DEEP + 16, 0), P(X1 + M - 6, DEEP + 16, 0)), class: "nf dash" }, g);

  // Buildings from the far end (small x) to the near end, so appending paints back to front.
  const B = [];
  for (let i = 0; i < N; i++) {
    const x0 = i * PITCH, x1 = x0 + FOOT, y1 = DEEP, h = H[i];
    const [ring, inner] = rings(x0, 0, x1, y1, 3.4, 1.3);
    const grp = mk("g", {}, g);
    put(solid(grp), prism(P, front, ring, inner, 0, h));
    // the doorway on the street face (y = y1) and its leaf, hinged at the left jamb
    const xa = x0 + (FOOT - DW) / 2;
    const F = (x, z) => P(x, y1, z);
    mk("path", { d: poly([F(xa, 0), F(xa + DW, 0), F(xa + DW, DH), F(xa, DH)]), class: "nf lo" }, grp);
    mk("path", { d: seg(F(xa + 1.6, DH - 1.6), F(xa + DW - 1.6, DH - 1.6)), class: "nf lo" }, grp);
    const leaf = mk("path", { class: "sil" }, grp);
    // the sign above the door: a thin plate and its row of dots
    const sz = DH + 9, sx0 = x0 + 3.5, sx1 = x1 - 3.5;
    mk("path", { d: poly([F(sx0, sz - 3.6), F(sx1, sz - 3.6), F(sx1, sz + 3.6), F(sx0, sz + 3.6)]), class: "nf" }, grp);
    const dots = [];
    for (let k = 0; k < NS; k++) {
      const el = mk("circle", { r: 1.25, class: "dot off" }, grp);
      place(el, F(sx0 + 2.8 + (k * (sx1 - sx0 - 5.6)) / (NS - 1), sz));
      dots.push(el);
    }
    const outline = hull(ringAt(P, ring, 0).concat(ringAt(P, ring, h)));
    B.push({ i, h, xa, y1, leaf, dots, a: tween(0), drawn: NaN, outline });
  }
  const tallest = B.reduce((a, b) => (b.h > a.h ? b : a));

  function drawDoor(b, deg) {
    if (Math.abs(deg - b.drawn) < 0.05) return;
    b.drawn = deg;
    const t = (deg * Math.PI) / 180, c = Math.cos(t), s = Math.sin(t);
    const w = (u, z) => P(b.xa + u * c, b.y1 + u * s, z);
    b.leaf.setAttribute("d", poly([w(0, 0), w(DW, 0), w(DW, DH), w(0, DH)]) + seg(w(DW - 2.2, DH * 0.48), w(DW - 2.2, DH * 0.58)));
  }

  const L = register(stage, (_dt, now) => {
    let moving = false;
    B.forEach((b) => { drawDoor(b, tval(b.a, now)); if (!tdone(b.a, now)) moving = true; });
    return moving;
  });
  bag.add(L.unregister);

  /** The building whose rest outline holds the point; the nearer one (larger x) wins. */
  function hit(q) {
    for (let k = N - 1; k >= 0; k--) if (inside(B[k].outline, q)) return k;
    return -1;
  }

  let act = -2;
  function setActive(k, force) {
    if (k === act && !force) return;
    const was = act;
    act = k;
    const now = performance.now();
    B.forEach((b, i) => {
      const d = k >= 0 ? Math.abs(i - k) : Infinity;
      const f = d === 0 ? 1 : d <= reach ? clamp(0.85 - (d - 1) * 0.12, 0.58, 0.85) : 0;
      tset(b.a, OPEN * f, now, k >= 0 ? d * 55 : Math.abs(i - Math.max(was, 0)) * 40);
      const cls = k >= 0 ? (d === 0 ? "dot" : f > 0 ? "dot m" : "dot off") : b === tallest ? "dot" : "dot off";
      b.dots.forEach((el) => el.setAttribute("class", cls));
      b.leaf.classList.toggle("hi", d === 0);
    });
    read.textContent = k >= 0 ? "no. " + String(k + 1).padStart(2, "0") : "rest";
    L.wake();
  }
  setActive(-1, true);

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { reach = v; setActive(act, true); },
    destroy: bag.dispose,
  };
}

hairline({
  name: "city",
  means: "A street of six buildings: the one under the pointer opens its door and lights its sign, and the street follows, dimmer.",
  rules: [1, 2, 4, 5],
  range: [1, 2, 3],
  tour: [[150, 140], [215, 110], [270, 175], null],
  mount,
});
