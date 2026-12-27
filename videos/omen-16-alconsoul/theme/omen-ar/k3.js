// 3D world for the OMEN film. Everything is a pure function of t.
import {ICONS} from './icons.js';
import {cl, out, bk} from './kit.js';
export {cl, out, bk};
export const io = x => { x = cl(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
export const mix = (a, b, k) => a + (b - a) * k;
export const h1 = (i, s = 1) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
const T = () => window.THREE;
export const M = (o) => new (T().MeshStandardMaterial)({metalness: .6, roughness: .4, envMapIntensity: 1.7, ...o});
export const B = (color, o = {}) => new (T().MeshBasicMaterial)({color, toneMapped: false, ...o});
export const glowMat = (color, op = 1) => { const t = canvasTex(128, 128, g => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.3, 'rgba(255,255,255,.35)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); }); return new (T().SpriteMaterial)({map: t, color, opacity: op, transparent: true, depthWrite: false, depthTest: false, blending: T().AdditiveBlending, toneMapped: false}); };
export function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new (T().CanvasTexture)(c); t.colorSpace = T().SRGBColorSpace; t.anisotropy = 4; return t; }
export function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
/** rounded slab: w along x, h thickness (y), d along z, sitting centred */
export function slab(w, h, d, r, mat, bevel = .015) {
  const t = T(), s = new t.Shape(), x = -w / 2, y = -d / 2; r = Math.min(r, w / 2, d / 2);
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + d - r); s.quadraticCurveTo(x + w, y + d, x + w - r, y + d); s.lineTo(x + r, y + d); s.quadraticCurveTo(x, y + d, x, y + d - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  const g = new t.ExtrudeGeometry(s, {depth: Math.max(.001, h - bevel * 2), bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2, curveSegments: 6});
  g.rotateX(-Math.PI / 2); g.translate(0, -h / 2 + bevel, 0); return new t.Mesh(g, mat);
}
export const face = (w, d, map, y, o = {}) => { const t = T(), m = new t.Mesh(new t.PlaneGeometry(w, d), new t.MeshBasicMaterial({map, transparent: true, toneMapped: false, ...o})); m.rotation.x = -Math.PI / 2; m.position.y = y; return m; };
export function world(el, {accent = '#e8173f', fov = 36, dust = 160, grid = true} = {}) {
  const t = T(), r = new t.WebGLRenderer({antialias: true, preserveDrawingBuffer: true}); r.setPixelRatio(window.devicePixelRatio || 1); r.setSize(1080, 1920, false);
  r.toneMapping = t.ACESFilmicToneMapping; r.toneMappingExposure = 1.75; r.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%'; el.append(r.domElement);
  const scene = new t.Scene(), cam = new t.PerspectiveCamera(fov, 1080 / 1920, .05, 60); scene.background = new t.Color('#08070b'); scene.fog = new t.Fog('#08070b', 9, 24);
  // studio: softboxes baked to an environment map
  const room = new t.Scene(); room.background = new t.Color('#0b0b10');
  const lamp = (c, k, x, y, z, w, h) => { const m = new t.Mesh(new t.PlaneGeometry(w, h), new t.MeshBasicMaterial({color: new t.Color(c).multiplyScalar(k), side: t.DoubleSide})); m.position.set(x, y, z); m.lookAt(0, 0, 0); room.add(m); };
  lamp('#ffffff', 9, 0, 7, 1, 6, 2.2); lamp('#ffffff', 5, -7, 3, 3, 1.4, 6); lamp(accent, 11, 7, 2, -2, 2, 7); lamp(accent, 6, -5, 1, -7, 6, 2); lamp('#8fb4ff', 3, 5, 4, 7, 2, 3);
  const pm = new t.PMREMGenerator(r); scene.environment = pm.fromScene(room, .03).texture; pm.dispose();
  const key = new t.DirectionalLight('#ffffff', 2.2); key.position.set(-3, 6, 4); scene.add(key); const rim = new t.PointLight(accent, 60, 20); rim.position.set(4, 2.5, -3.5); scene.add(rim);
  const halo = new t.Sprite(glowMat(accent, .5)); halo.scale.set(13, 13, 1); halo.position.set(0, .5, -7); scene.add(halo);
  if (grid) { const g = new t.GridHelper(40, 50, accent, accent); g.position.y = -2.2; g.material.transparent = true; g.material.opacity = .26; scene.add(g); }
  const pos = new Float32Array(dust * 3), pts = new t.Points(new t.BufferGeometry(), new t.PointsMaterial({size: .05, map: glowMat('#fff').map, color: accent, transparent: true, depthWrite: false, blending: t.AdditiveBlending, toneMapped: false}));
  pts.geometry.setAttribute('position', new t.BufferAttribute(pos, 3)); pts.frustumCulled = false; scene.add(pts);
  return {t, scene, cam, r, halo, rim, draw(time, kick = 0) {
    for (let i = 0; i < dust; i++) { pos[i * 3] = (h1(i, 1) - .5) * 9; pos[i * 3 + 1] = ((h1(i, 2) * 9 + time * (.3 + h1(i, 4) * .6)) % 9) - 4; pos[i * 3 + 2] = (h1(i, 3) - .5) * 9; }
    pts.geometry.attributes.position.needsUpdate = true; cam.fov = fov * (1 - .1 * kick); cam.updateProjectionMatrix();
    halo.material.opacity = .62 + .45 * kick; rim.intensity = 60 + 160 * kick; r.render(scene, cam);
  }};
}
export const orbit = (cam, a, y, d, ly = 0, sx = 0, roll = 0) => { cam.position.set(Math.sin(a) * d, y, Math.cos(a) * d); cam.up.set(Math.sin(roll), Math.cos(roll), 0); cam.lookAt(sx, ly, 0); };
/** decaying kick on each hit time */
export const kicks = (t, hits) => hits.reduce((s, h) => t >= h ? Math.max(s, Math.exp(-9 * (t - h))) : s, 0);
export async function iconTex(k, bg = '#fff') {
  const i = ICONS[k], svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="300" height="300" ${i.vb} ${i.fill}>${i.body}</svg>`;
  const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); await img.decode();
  return canvasTex(400, 400, g => { if (bg) { g.fillStyle = bg; rr(g, 6, 6, 388, 388, 96); g.fill(); } g.drawImage(img, 70, 70, 260, 260); });
}
export const omenTex = () => canvasTex(1280, 800, (g, w, h) => { const b = g.createLinearGradient(0, 0, w, h); b.addColorStop(0, '#160309'); b.addColorStop(1, '#030306'); g.fillStyle = b; g.fillRect(0, 0, w, h);
  g.save(); g.translate(w / 2, h / 2); g.rotate(Math.PI / 4); const d = g.createLinearGradient(-230, -230, 230, 230); d.addColorStop(0, '#ff7a1a'); d.addColorStop(.35, '#ff2146'); d.addColorStop(1, '#a00a2c'); g.shadowColor = '#ff2146'; g.shadowBlur = 90; g.fillStyle = d; g.fillRect(-225, -225, 450, 450); g.restore();
  g.fillStyle = '#fff'; g.font = '800 128px Cairo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.letterSpacing = '14px'; g.fillText('OMEN', w / 2 + 7, h / 2 + 8); });
export function fan(r, blades, color, glow) {
  const t = T(), g = new t.Group(), rot = new t.Group(), s = new t.Shape(); s.moveTo(r * .16, -r * .07); s.bezierCurveTo(r * .45, -r * .3, r * .8, -r * .22, r * .93, r * .1); s.bezierCurveTo(r * .75, r * .16, r * .45, r * .1, r * .18, r * .13);
  const geo = new t.ExtrudeGeometry(s, {depth: r * .025, bevelEnabled: false, curveSegments: 8}), mat = M({color, metalness: .5, roughness: .35, side: t.DoubleSide});
  for (let i = 0; i < blades; i++) { const p = new t.Group(), m = new t.Mesh(geo, mat); m.rotation.x = .5; p.add(m); p.rotation.z = i / blades * Math.PI * 2; rot.add(p); }
  const hub = new t.Mesh(new t.CylinderGeometry(r * .22, r * .24, r * .2, 40), M({color: '#1b1b22', metalness: .9, roughness: .25})); hub.rotation.x = Math.PI / 2; rot.add(hub);
  const cap = new t.Mesh(new t.CircleGeometry(r * .1, 4), B(glow)); cap.position.z = r * .11; rot.add(cap);
  g.add(rot, new t.Mesh(new t.TorusGeometry(r, r * .05, 14, 80), M({color: '#24242c', metalness: .9, roughness: .3})), new t.Mesh(new t.TorusGeometry(r * 1.05, r * .014, 8, 80), B(glow))); g.rot = rot; return g;
}
export function stick(label, chips = 4) {      // a memory module / M.2 board, lying flat, contacts toward +z
  const t = T(), g = new t.Group(); g.add(slab(3.3, .07, 1.05, .05, M({color: '#0d3a26', metalness: .2, roughness: .6, envMapIntensity: .6})));
  const tex = canvasTex(256, 256, c => { c.fillStyle = '#121217'; c.fillRect(0, 0, 256, 256); c.fillStyle = '#b9b9c4'; c.font = '700 40px Cairo'; c.textAlign = 'center'; c.fillText(label, 128, 128); c.fillRect(70, 160, 116, 5); });
  for (let i = 0; i < chips; i++) { const x = (i - (chips - 1) / 2) * (2.9 / chips), c = slab(2.9 / chips * .82, .1, .56, .03, M({color: '#121217', metalness: .3, roughness: .35})); c.position.set(x, .08, -.12); g.add(c); const f = face(2.9 / chips * .74, .5, tex, .136); f.position.x = x; f.position.z = -.12; g.add(f); }
  const gold = new t.InstancedMesh(new t.BoxGeometry(.055, .085, .17), M({color: '#ffc94d', metalness: 1, roughness: .22}), 36), m = new t.Matrix4(); for (let i = 0; i < 36; i++) { m.setPosition((i - 17.5) * .087, 0, .45); gold.setMatrixAt(i, m); } g.add(gold); return g;
}
export function laptop() {
  const t = T(), g = new t.Group(), shell = M({color: '#3a3a44', metalness: .8, roughness: .36}), dark = M({color: '#121217', metalness: .6, roughness: .5});
  const bottom = new t.Group(); bottom.add(slab(3.7, .1, 2.6, .12, shell)); const vent = new t.InstancedMesh(new t.BoxGeometry(.09, .03, .3), dark, 60), m4 = new t.Matrix4(); for (let i = 0; i < 60; i++) { m4.setPosition((i % 20 - 9.5) * .16, .055, -.9 + (i / 20 | 0) * .36); vent.setMatrixAt(i, m4); } bottom.add(vent);
  const board = new t.Group(); const pcb = slab(3.3, .05, 1.25, .06, M({color: '#0d3326', metalness: .3, roughness: .5})); pcb.position.z = -.5; board.add(pcb);
  const bat = slab(3.1, .14, .85, .06, M({color: '#1a1a20', metalness: .4, roughness: .5})); bat.position.z = .72; board.add(bat);
  const chip = slab(.5, .08, .5, .03, M({color: '#cfd2d8', metalness: 1, roughness: .22})); chip.position.set(-.35, .07, -.5); const chip2 = slab(.62, .08, .5, .03, M({color: '#cfd2d8', metalness: 1, roughness: .22})); chip2.position.set(.42, .07, -.5); board.add(chip, chip2);
  const pipe = new t.Mesh(new t.BoxGeometry(2.6, .05, .1), M({color: '#d9824a', metalness: 1, roughness: .25})); pipe.position.set(0, .13, -.5); board.add(pipe);
  const fans = [-1.28, 1.28].map(x => { const f = fan(.42, 11, '#3a3a45', '#ff2146'); f.rotation.x = -Math.PI / 2; f.position.set(x, .1, -.5); board.add(f); return f; });
  const deck = new t.Group(); deck.add(slab(3.7, .09, 2.6, .12, shell)); const N = 15 * 6, keys = new t.InstancedMesh(new t.BoxGeometry(.185, .05, .17), dark, N), lit = new t.InstancedMesh(new t.PlaneGeometry(.215, .2), B('#ffffff'), N), c = new t.Color(), q = new t.Matrix4();
  for (let i = 0; i < N; i++) { const x = (i % 15 - 7) * .222, z = -.92 + (i / 15 | 0) * .215; q.identity().setPosition(x, .07, z); keys.setMatrixAt(i, q); q.makeRotationX(-Math.PI / 2).setPosition(x, .0475, z); lit.setMatrixAt(i, q); const u = (i % 15) / 14; c.setHSL(u < .5 ? .97 + u * .06 : .62 - (u - .5) * .14, 1, .55); lit.setColorAt(i, c); }
  deck.add(lit, keys); const pad = slab(1.25, .02, .72, .05, M({color: '#33333c', metalness: .7, roughness: .3})); pad.position.set(-.1, .05, .8); deck.add(pad);
  [['#0a6cff', 1.25], ['#76b900', 1.55]].forEach(([k, x]) => { const s = new t.Mesh(new t.PlaneGeometry(.22, .17), B(k)); s.rotation.x = -Math.PI / 2; s.position.set(x, .052, .8); deck.add(s); });
  const lid = new t.Group(), hinge = new t.Group(); const back = slab(3.7, .07, 2.45, .1, shell); back.position.z = 1.225; hinge.add(back);
  const scr = new t.Mesh(new t.PlaneGeometry(3.5, 2.2), new t.MeshBasicMaterial({map: omenTex(), toneMapped: false})); scr.rotation.x = Math.PI / 2; scr.rotation.z = 0; scr.position.set(0, -.052, 1.24);  scr.material.side = t.DoubleSide; hinge.add(scr);
  const logo = face(1.1, .69, omenTex(), .037); logo.position.z = 1.25; hinge.add(logo); lid.add(hinge); lid.position.z = -1.28;
  g.add(bottom, board, deck, lid);
  /** e: 0 together .. 1 exploded; open: lid angle in degrees */
  g.pose = (e, open, time = 0) => { bottom.position.y = -.14 - 1.35 * e; board.position.y = -.05 - .55 * e; deck.position.y = .02 + .42 * e; lid.position.y = .09 + 1.0 * e; board.visible = e > .02; hinge.rotation.x = -open * Math.PI / 180; fans.forEach((f, i) => f.rot.rotation.z = time * 14 * (i ? 1 : -1)); };
  g.scr = scr; g.parts = {bottom, board, deck, lid}; return g;
}
