// Realistic 3D stickman driven by CMU motion capture (BVH). Deterministic: pose = f(t).
import * as THREE from 'three';
import { BVHLoader } from '../lib/BVHLoader.js';
const loader = new BVHLoader();
export const CLIPS = {};
export async function loadClips(names) {
  for (const n of names) { const txt = await (await fetch('../bvh/' + n + '.bvh')).text(); CLIPS[n] = loader.parse(txt); }
}
const SKIP = /Finger|Thumb|HandIndex|ToeBase/;
export class Stick3D {
  constructor(scene, { color = '#EDE7DC', rad = 0.045, head = 0.13, scale = 0.06, base = '16_35' } = {}) {
    const src = CLIPS[base];
    // clone the skeleton so each figure owns its bones
    this.root = src.skeleton.bones[0].clone(true);
    this.group = new THREE.Group(); this.inner = new THREE.Group(); this.group.add(this.inner); this.inner.add(this.root);
    this.inner.scale.setScalar(scale); this.scale = scale;
    scene.add(this.group);
    this.mixer = new THREE.AnimationMixer(this.root);
    this.bones = []; this.root.traverse(b => { if (b.isBone) this.bones.push(b); });
    this.byName = {}; for (const b of this.bones) this.byName[b.name] = b;
    this.mat = new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.0 });
    this.segs = [];
    const cyl = new THREE.CylinderGeometry(1, 1, 1, 14, 1, true); cyl.translate(0, 0.5, 0);
    const sph = new THREE.SphereGeometry(1, 18, 12);
    for (const b of this.bones) {
      const p = b.parent; if (!p || !p.isBone) continue;
      if (SKIP.test(b.name) || SKIP.test(p.name)) continue;
      if (b.position.length() < 1e-3) continue;
      const m = new THREE.Mesh(cyl, this.mat); m.castShadow = true; scene.add(m);
      const j = new THREE.Mesh(sph, this.mat); j.castShadow = true; scene.add(j);
      const r = /Spine|LowerBack|Neck/.test(b.name) ? rad * 1.35 : (/Hip|UpLeg/.test(b.name) ? rad * 1.15 : rad);
      this.segs.push({ a: p, b, m, j, r });
    }
    const hb = this.byName['Head'];
    this.headBone = hb; this.headMesh = new THREE.Mesh(sph, this.mat); this.headMesh.castShadow = true; scene.add(this.headMesh); this.headR = head;
    this.hand = { L: new THREE.Mesh(sph, this.mat), R: new THREE.Mesh(sph, this.mat) }; for (const k in this.hand) { this.hand[k].castShadow = true; scene.add(this.hand[k]); }
    this.tl = []; // segments
    this._v1 = new THREE.Vector3(); this._v2 = new THREE.Vector3(); this._q = new THREE.Quaternion(); this._up = new THREE.Vector3(0, 1, 0);
  }
  // seg: {at, dur, clip, from, speed=1, pos:[x,z], yaw, fade}
  add(seg) { seg.speed = seg.speed ?? 1; seg.fade = seg.fade ?? 0.18; this.tl.push(seg); this.tl.sort((a, b) => a.at - b.at); return this; }
  rootAt(clipName, ct) { // hips local position at clip time
    const tr = CLIPS[clipName].clip.tracks.find(t => t.name === 'Hips.position'); const fr = Math.max(0, Math.min(tr.times.length - 1, ct / (tr.times[1] - tr.times[0])));
    const i = Math.floor(fr), f = fr - i, v = tr.values, i2 = Math.min(i + 1, tr.times.length - 1);
    return [v[i * 3] + (v[i2 * 3] - v[i * 3]) * f, v[i * 3 + 1] + (v[i2 * 3 + 1] - v[i * 3 + 1]) * f, v[i * 3 + 2] + (v[i2 * 3 + 2] - v[i * 3 + 2]) * f];
  }
  pose(t) {
    // pick current and previous segment for a crossfade
    let cur = null, prev = null;
    for (const s of this.tl) { if (t >= s.at) { prev = cur; cur = s; } }
    if (!cur) cur = this.tl[0];
    this.mixer.stopAllAction();
    const use = [[cur, 1]];
    if (prev && t - cur.at < cur.fade) { const w = (t - cur.at) / cur.fade; use[0][1] = w; use.push([prev, 1 - w]); }
    let gx = 0, gz = 0, yaw = 0, wsum = 0, hipsAdj = [0, 0, 0];
    for (const [s, w] of use) {
      const clip = CLIPS[s.clip].clip; const a = this.mixer.clipAction(clip); a.reset(); a.enabled = true; a.setEffectiveWeight(w); a.play();
      const ct = Math.min(s.from + Math.max(0, t - s.at) * s.speed, clip.duration - 1e-3); a.time = ct;
    }
    this.mixer.update(0);
    // root alignment for the current segment: clip hips at `from` maps to seg.pos (xz), facing seg.yaw
    const s = cur, r0 = this.rootAt(s.clip, s.from);
    this.group.rotation.set(0, s.yaw || 0, 0);
    const k = this.scale, c = Math.cos(s.yaw || 0), sn = Math.sin(s.yaw || 0);
    const ox = -r0[0] * k, oz = -r0[2] * k; // local offset before rotation
    this.group.position.set(s.pos[0] + ox * c + oz * sn, s.y || 0, s.pos[1] - ox * sn + oz * c);
    if (s.lock) { // keep hips in place (no root travel), used for in-place clips
      this.root.position.x = r0[0]; this.root.position.z = r0[2];
    }
    this.group.updateMatrixWorld(true);
    this.draw();
  }
  draw() {
    const A = this._v1, B = this._v2;
    for (const g of this.segs) {
      g.a.getWorldPosition(A); g.b.getWorldPosition(B);
      const d = B.clone().sub(A), L = d.length();
      g.m.position.copy(A); g.m.scale.set(g.r, L, g.r); g.m.quaternion.setFromUnitVectors(this._up, d.normalize());
      g.j.position.copy(B); g.j.scale.setScalar(g.r * 1.02);
    }
    // head: sphere just past the head bone along neck->head
    const hb = this.headBone; hb.getWorldPosition(A); hb.parent.getWorldPosition(B);
    const dir = A.clone().sub(B).normalize(); this.headMesh.position.copy(A).addScaledVector(dir, this.headR * 0.85); this.headMesh.scale.setScalar(this.headR);
    for (const k of ['L', 'R']) { const hbn = this.byName[k === 'L' ? 'LeftHand' : 'RightHand']; hbn.getWorldPosition(A); this.hand[k].position.copy(A); this.hand[k].scale.setScalar(0.055); }
  }
  world(name, out = new THREE.Vector3()) { return this.byName[name].getWorldPosition(out); }
  setColor(c) { this.mat.color.set(c); }
}
