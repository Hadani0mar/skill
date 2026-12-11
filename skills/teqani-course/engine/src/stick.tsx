// Stickman rig ported from the stickman skill's engine (engine/chars.js + core.js): one rig, fixed proportions.
import { useLayoutEffect, useRef } from 'react'
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))
function limb(x: any, p0: number[], p1: number[], w0: number, w1: number, col: string) {
  const dx = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l
  x.fillStyle = col; x.beginPath(); x.moveTo(p0[0] + nx * w0 / 2, p0[1] + ny * w0 / 2); x.lineTo(p1[0] + nx * w1 / 2, p1[1] + ny * w1 / 2)
  x.arc(p1[0], p1[1], w1 / 2, Math.atan2(ny, nx), Math.atan2(ny, nx) + Math.PI, true); x.lineTo(p0[0] - nx * w0 / 2, p0[1] - ny * w0 / 2)
  x.arc(p0[0], p0[1], w0 / 2, Math.atan2(-ny, -nx), Math.atan2(-ny, -nx) + Math.PI, true); x.closePath(); x.fill()
}
function ik(s: number[], t: number[], a: number, b: number, dir: number) {
  let dx = t[0] - s[0], dy = t[1] - s[1], d = Math.hypot(dx, dy); const reach = a + b - .5; let tt = t
  if (d > reach) { dx *= reach / d; dy *= reach / d; d = reach; tt = [s[0] + dx, s[1] + dy] }
  d = Math.max(d, Math.abs(a - b) + 1); const ca = clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1), ang = Math.atan2(dy, dx) + dir * Math.acos(ca)
  return { e: [s[0] + Math.cos(ang) * a, s[1] + Math.sin(ang) * a], h: tt }
}
const INK = '#1c1a2b'
export const HERO = { skin: '#F8E9CC', cloth: '#FF6B5E', hood: '#E4493F', hand: '#F8E9CC', face: INK, leg: '#2C2A49', shoe: '#17141F' }
// the sweets-shop owner: cream apron over a terracotta shirt
export const SHOP = { skin: '#E9C7A2', cloth: '#F3ECE2', hood: '#C8663F', hand: '#E9C7A2', face: INK, leg: '#3A2F55', shoe: '#17141F', apron: true }
const UA = 102, FA = 98, HR = 96, TH = 235, THIGH = 130, SHIN = 130, STANDY = TH + 250, TW = 215
export type Pose = { breath?: number; face?: number; look?: number; lookY?: number; blink?: number; brow?: number; sad?: number; mouth?: number; open?: number; laugh?: boolean; tilt?: number; headY?: number;
  hands?: { l?: number[]; r?: number[] }; showH?: { l?: boolean; r?: boolean }; bend?: number; feet?: { l: number[]; r: number[] } }
function draw(x: any, ch: any, p: Pose) {
  const br = Math.sin(p.breath || 0) * 3, face = p.face || 1
  const ft = p.feet || { l: [-48, STANDY], r: [48, STANDY] }
  for (const k of (face < 0 ? ['r', 'l'] : ['l', 'r']) as ('l' | 'r')[]) {
    const hip = [k == 'l' ? -46 : 46, TH - 14], f = ft[k], r = ik(hip, f, THIGH, SHIN, face < 0 ? 1 : -1)
    limb(x, hip, r.e, 62, 50, ch.leg); limb(x, r.e, r.h, 50, 38, ch.leg)
    x.fillStyle = ch.shoe; x.beginPath(); x.roundRect(r.h[0] - (face < 0 ? 58 : 20), r.h[1] + 6, 78, 28, 13); x.fill()
  }
  if (p.bend) { x.translate(0, TH - 14); x.rotate(p.bend); x.translate(0, -(TH - 14)) }
  x.fillStyle = ch.hood; x.beginPath(); x.ellipse(-8, -30 + br, 98, 70, 0, 0, 7); x.fill()
  x.fillStyle = ch.apron ? ch.hood : ch.cloth; x.beginPath(); x.moveTo(-TW / 2, TH); x.lineTo(-TW / 2, 60); x.quadraticCurveTo(-TW / 2, -5, -TW / 2 + 60, -8 + br); x.lineTo(TW / 2 - 60, -8 + br); x.quadraticCurveTo(TW / 2, -5, TW / 2, 60); x.lineTo(TW / 2, TH); x.quadraticCurveTo(0, TH + 14, -TW / 2, TH); x.closePath(); x.fill()
  if (ch.apron) {
    x.fillStyle = ch.cloth; x.beginPath(); x.moveTo(-62, 40 + br); x.lineTo(62, 40 + br); x.lineTo(78, TH + 40); x.quadraticCurveTo(0, TH + 54, -78, TH + 40); x.closePath(); x.fill()
    x.strokeStyle = ch.cloth; x.lineWidth = 10; x.lineCap = 'round'; x.beginPath(); x.moveTo(-58, 42 + br); x.lineTo(-34, -6 + br); x.moveTo(58, 42 + br); x.lineTo(34, -6 + br); x.stroke()
    x.fillStyle = '#d9cfc2'; x.beginPath(); x.roundRect(-36, 120, 72, 46, 10); x.fill()
  } else {
    x.strokeStyle = ch.hood; x.lineWidth = 14; x.lineCap = 'round'; x.beginPath(); x.arc(0, -8 + br, 52, .15 * Math.PI, .85 * Math.PI); x.stroke()
    x.lineWidth = 6; x.globalAlpha = .55; x.beginPath(); x.moveTo(-60, TH - 90); x.lineTo(60, TH - 90); x.stroke(); x.globalAlpha = 1
  }
  const sh: any = { l: [-TW / 2 + 34, 34 + br], r: [TW / 2 - 34, 34 + br] }, hd: any = p.hands || {}
  for (const k of ['l', 'r']) {
    const s = sh[k], tgt = hd[k] || [s[0] + (k == 'l' ? -24 : 24), s[1] + UA + FA - 14], side = k == 'l' ? 1 : -1
    const r = ik(s, tgt, UA, FA, side), armC = ch.apron ? ch.hood : ch.cloth
    limb(x, s, r.e, 66, 54, ch.hood); limb(x, r.e, r.h, 54, 44, ch.hood); limb(x, s, r.e, 58, 48, armC); limb(x, r.e, r.h, 46, 38, armC)
    if (p.showH && (p.showH as any)[k]) { const a = Math.atan2(r.h[1] - r.e[1], r.h[0] - r.e[0]); x.save(); x.translate(r.h[0], r.h[1]); x.rotate(a); x.fillStyle = ch.hand; x.beginPath(); x.roundRect(-4, -12, 32, 24, 12); x.fill(); x.restore() }
  }
  x.save(); x.translate(0, -HR - 20 + br + (p.headY || 0)); x.rotate(p.tilt || 0)
  x.fillStyle = ch.skin; x.beginPath(); x.arc(0, 0, HR, 0, 7); x.fill()
  const lk = p.look || 0, ly = p.lookY || 0, fx = lk * 46, fy = ly * 18 + 6; x.strokeStyle = ch.face; x.fillStyle = ch.face; x.lineCap = 'round'; const bl = p.blink || 0
  for (let i = 0; i < 2; i++) {
    const e = (i ? 30 : -30) + fx * (i ? 1.1 : .9); x.lineWidth = 8
    if (p.laugh) { x.beginPath(); x.arc(e, fy + 6, 13, Math.PI * 1.1, Math.PI * 1.9); x.stroke() }
    else if (bl > .5) { x.beginPath(); x.moveTo(e - 12, fy); x.lineTo(e + 12, fy); x.stroke() }
    else { x.beginPath(); x.ellipse(e, fy, 7, 13 * (1 - bl * 1.6) + 2, 0, 0, 7); x.fill() }
    const by = fy - 30 - (p.brow || 0) * 7, sl = (p.sad || 0) * 8 * (i ? -1 : 1); x.lineWidth = 6; x.beginPath(); x.moveTo(e - 14, by + sl); x.lineTo(e + 14, by - sl); x.stroke()
  }
  const m = p.mouth || 0, my = fy + 44, mx = fx * .95, mw = 26; x.lineWidth = 7; x.beginPath()
  if ((p.open || 0) > .02) { x.ellipse(mx, my + 6, 14 + (p.open || 0) * 7, 5 + (p.open || 0) * 17, 0, 0, 7); x.fill() } else { x.moveTo(mx - mw, my - m * 5); x.quadraticCurveTo(mx, my + m * 22, mx + mw, my - m * 5); x.stroke() }
  x.restore()
}
/** A stickman on its own canvas. Rig space: feet at y≈515, head top at y≈-212; width ≈ ±300 with arms out. */
export function Stick({ ch, pose, h = 300, flip = false }: { ch: any; pose: Pose; h?: number; flip?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const S = 2, rigW = 760, rigTop = -260, rigBot = 560, sc = h / (rigBot - rigTop), w = rigW * sc
  useLayoutEffect(() => {
    const c = ref.current; if (!c) return
    const x = c.getContext('2d') as any; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height)
    // contact shadow
    x.setTransform(S * sc, 0, 0, S * sc, (w / 2) * S, -rigTop * sc * S)
    x.fillStyle = 'rgba(60,40,20,.16)'; x.beginPath(); x.ellipse(0, STANDY + 40, 170, 22, 0, 0, 7); x.fill()
    if (flip) { x.scale(-1, 1) }
    draw(x, ch, pose)
  })
  return <canvas ref={ref} width={Math.round(w * S)} height={Math.round(h * S)} style={{ width: w, height: h, display: 'block' }} />
}
