import { Stage, Phone, Window } from '../../../stageshow/kit'
import rough from 'roughjs'
import { Check, ChevronRight, Share2, Link2, MoreHorizontal, Bookmark, Download, Printer, FileText, Image as ImgIc } from 'lucide-react'
import './film16.css'
import './film19.css'
import './film23.css'
import './film25.css'

/* Lesson 05 — the e-menu. Look: ContentSkills COLLAGE (cream/kraft/white torn paper, tape, ransom tiles, hand marks,
   tomato/sun/sky/pink, never green; overshoot landings, falling exits, 12 fps boil). Scenes from stageshow:
   phone hero with a paper satellite (hook), torn chat bubble (prompt), stop-motion page build, price edit,
   claude.ai Share popover (window, bottom bleed), paid/free versus + Export menu, comment CTA. */
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))
const p = (t: number, t0: number, d: number) => clamp((t - t0) / d)
const eOut = (x: number) => 1 - Math.pow(1 - x, 3)
const eIO = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)
/* collage spring: e = exp(-5.5u) cos(3.3 pi u), lands in about .3 s */
const spr = (t: number, t0: number, d = 0.32) => { if (t < t0) return 0; const u = clamp((t - t0) / d, 0, 3); return 1 - Math.exp(-5.5 * u) * Math.cos(3.3 * Math.PI * u) }
const lerp = (a: number, b: number, k: number) => a + (b - a) * k
const typed = (s: string, t: number, t0: number, d: number) => s.slice(0, Math.floor(clamp((t - t0) / d) * s.length))
const q12 = (t: number) => Math.floor(t * 12)
const boil = (t: number, seed: number, a = 0.6) => Math.sin(q12(t) * 2.7 + seed * 1.9) * a
/* exits fall: drop with gravity and a spin */
const fall = (t: number, t0: number, dir = 1) => { const u = Math.max(0, t - t0); return { y: 600 * u + 2600 * u * u, r: dir * 40 * u, o: 1 - clamp(u / 0.32) } }
const M = './assets/m0/', W5 = './assets/wx5/'
const C = { cream: '#f3eada', kraft: '#c8a878', sand: '#e6d6b8', card: '#fffdf8', ink: '#2b2118', tomato: '#f2452d', sun: '#f6c23e', sky: '#3b6bf5', pink: '#ff9db8' }

/* faster-whisper word starts on lessons/05/voice.wav (take 2; Gemini check: Libyan 10/10, every word as scripted) */
export const V = {
  batal: 0.0, tatba: 0.46, menu: 0.86, kul: 1.34, yatbaddal: 1.7, siar: 2.12, klod: 2.44, ydirlk: 2.86, menu2: 3.3, elec: 3.64, wtghayyir: 4.28, siar2: 4.72, bkelma: 5.0,
  dars: 5.46, khamis: 5.8, min: 6.26, kors: 6.4, klod2: 6.66, menu3: 7.08, matamk: 7.4,
  tqul: 7.9, dirli: 8.46, menu4: 8.86, lmatami: 9.1, aqsam: 9.72, asaar: 10.24, dinar: 10.66, ybni: 11.12, safha: 11.66, jahza: 11.96,
  wsiar: 12.32, tbaddal: 12.72, tktb: 13.2, shawarma: 13.7, wallat: 14.3, ashra: 14.58, dinar2: 14.84, ytaadal: 15.26,
  wmin: 15.82, tlf: 16.06, tdght: 16.72, musharaka: 17.04, wtati: 17.68, rabet: 17.96, zbayn: 18.2,
  rabet2: 18.76, hatha: 19.18, ishtirak: 19.32, madfua: 19.76, wfi: 20.32, majani: 20.52, nafs: 21.12, tasmim: 21.32, tnazzl: 22.0, pdf: 22.42, wla: 22.88, sura: 23.02, ttbaa: 23.48, wla2: 24.14, tbaat: 24.24, whatsapp: 24.64,
  ehfz: 25.08, video: 25.44, uktub: 25.94, menuw: 26.26, taliqat: 26.6, nbat: 27.2, prompt: 27.72, jahiz: 28.04, tabe: 28.42, dars6: 29.1, end: 29.92,
}
export const CUT = V.tabe - 0.05

type Wd = [string, number, number?]
const WORDS: Wd[][] = [
  [['بطّل', 0.0, 2], ['تطبع', 0.46], ['المنيو', 0.86], ['كل', 1.34], ['ما', 1.58], ['يتبدل', 1.7], ['سعر.', 2.12, 2]],
  [['كلود', 2.44], ['يديرلك', 2.86], ['منيو', 3.3, 2], ['إلكتروني،', 3.64]],
  [['وتغيّر', 4.28], ['السعر', 4.72], ['بكلمة.', 5.0, 2]],
  [['الدرس', 5.46], ['الخامس', 5.8, 2], ['من', 6.26], ['كورس', 6.4], ['كلود:', 6.66]],
  [['منيو', 7.08, 2], ['مطعمك.', 7.4]],
  [['تقوله:', 7.9], ['«ديرلي', 8.46], ['منيو', 8.86], ['لمطعمي،', 9.1]],
  [['الأقسام', 9.72], ['والأسعار', 10.24], ['بالدينار»', 10.66, 2]],
  [['يبنيهولك', 11.12], ['صفحة', 11.66], ['جاهزة.', 11.96, 2]],
  [['والسعر', 12.32], ['تبدّل؟', 12.72, 2]],
  [['تكتب:', 13.2], ['«الشاورما', 13.7], ['ولّت', 14.3], ['10', 14.58, 2], ['دينار»', 14.84]],
  [['ويتعدل.', 15.26, 2]],
  [['ومن', 15.82], ['التليفون،', 16.06], ['تضغط', 16.72], ['مشاركة،', 17.04, 2]],
  [['وتعطي', 17.68], ['الرابط', 17.96], ['للزباين.', 18.2]],
  [['الرابط', 18.76], ['هذا', 19.18], ['للاشتراك', 19.32], ['المدفوع.', 19.76, 2]],
  [['وفي', 20.32], ['المجاني؟', 20.52, 2]],
  [['نفس', 21.12], ['التصميم،', 21.32]],
  [['تنزّله', 22.0], ['PDF', 22.42, 2], ['ولا', 22.88], ['صورة،', 23.02, 2]],
  [['وتطبعه', 23.48], ['ولا', 24.14], ['تبعته', 24.24], ['في', 24.54], ['الواتساب.', 24.64]],
  [['احفظ', 25.08, 2], ['الفيديو،', 25.44]],
  [['واكتب', 25.94], ['«منيو»', 26.26, 2], ['في', 26.54], ['التعليقات،', 26.6]],
  [['ونبعتلك', 27.2], ['البرومبت', 27.72], ['جاهز.', 28.04, 2]],
]
const PAPERS = [C.card, C.sand, C.card, C.cream]
function Captions({ t }: { t: number }) {
  const gi = WORDS.findIndex((g, i) => t >= g[0][1] - 0.06 && (i === WORDS.length - 1 || t < WORDS[i + 1][0][1] - 0.06))
  if (gi < 0 || t > CUT) return null
  const g = WORDS[gi], next = WORDS[gi + 1]?.[0][1] ?? CUT
  const out = fall(t, next - 0.14, gi % 2 ? 1 : -1)
  const active = g.reduce((a, w, i) => (t >= w[1] ? i : a), -1)
  return (
    <div className="cap25" style={{ transform: `translateY(${Math.min(out.y, 400)}px)`, opacity: out.o }}>
      {g.map(([txt, s, lvl = 0], i) => {
        if (t < s - 0.04) return null
        const k = spr(t, s - 0.04, 0.28), on = i === active
        const bg = on ? C.tomato : lvl === 2 ? C.sun : PAPERS[(i + gi) % 4]
        const rot = ((i * 37 + gi * 11) % 7 - 3) * 0.9 + boil(t, i + gi, 0.5)
        const body = /[A-Za-z0-9]/.test(txt) ? <span dir="ltr">{txt}</span> : txt
        return (
          <span key={i} className={'w' + (on ? ' on' : '') + (lvl === 2 ? ' k' : '')} style={{ transform: `translateY(${(1 - k) * -70}px) scale(${0.6 + 0.4 * k}) rotate(${rot}deg)`, opacity: clamp(k * 3) }}>
            <i style={{ background: bg, clipPath: torn(220, 90, i * 13 + gi * 7, 3) }} />{body}
          </span>
        )
      })}
    </div>
  )
}

/* deterministic torn edge as a clip-path in percent */
function rnd(seed: number) { let s = (seed * 9301 + 49297) % 233280; return () => ((s = (s * 9301 + 49297) % 233280) / 233280) }
const TORN = new Map<string, string>()
function torn(w: number, h: number, seed: number, amp = 5) {
  const key = [w, h, seed, amp].join(':')
  if (TORN.has(key)) return TORN.get(key)!
  const r = rnd(seed + 3), pts: string[] = [], step = 16
  const P = (x: number, y: number) => pts.push(`${((x / w) * 100).toFixed(2)}% ${((y / h) * 100).toFixed(2)}%`)
  for (let x = 0; x <= w; x += step) P(x, r() * amp)
  for (let y = step; y <= h; y += step) P(w - r() * amp, y)
  for (let x = w - step; x >= 0; x -= step) P(x, h - r() * amp)
  for (let y = h - step; y > 0; y -= step) P(r() * amp, y)
  const s = `polygon(${pts.join(',')})`; TORN.set(key, s); return s
}
/* a torn sheet with a white fibre rim and a paper shadow */
const Torn = ({ x, y, w, h, bg = C.card, seed = 1, rot = 0, style, children, amp = 7 }: any) => (
  <div className="tp" style={{ left: x, top: y, width: w, height: h, transform: `rotate(${rot}deg)`, ...style }}>
    <div className="rim" style={{ clipPath: torn(w + 10, h + 10, seed + 50, amp + 2) }} />
    <div className="pp" style={{ background: bg, clipPath: torn(w, h, seed, amp) }}>{children}</div>
  </div>
)
const Tape = ({ x, y, w = 150, rot = -8 }: any) => <div className="tape" style={{ left: x, top: y, width: w, transform: `rotate(${rot}deg)` }} />

/* hand-drawn marks: rough.js (MIT), seeded so every frame draws the same strokes; drawn on with pathLength */
const RG = rough.generator()
const RC = new Map<string, string[]>()
type RK = 'ellipse' | 'underline' | 'strike' | 'cross' | 'arrow'
function rpaths(kind: RK, w: number, h: number, seed: number, sw: number, col: string) {
  const key = [kind, w, h, seed, sw, col].join(':')
  if (!RC.has(key)) {
    const o = { stroke: col, strokeWidth: sw, roughness: 1.7, bowing: 1.3, seed }, P = 16
    const ds = kind === 'ellipse' ? [RG.ellipse(w / 2 + P, h / 2 + P, w, h, { ...o, curveFitting: 0.9 })]
      : kind === 'strike' ? [RG.line(P, h / 2 + P + 6, w + P, h / 2 + P - 6, o)]
      : kind === 'cross' ? [RG.line(P, P, w + P, h + P, o), RG.line(w + P, P, P, h + P, { ...o, seed: seed + 7 })]
      : kind === 'arrow' ? [RG.curve([[P, P], [w * 0.4 + P, h * 0.15 + P], [w * 0.8 + P, h * 0.6 + P], [w + P, h + P]], o), RG.line(w + P, h + P, w + P - 34, h + P - 6, o), RG.line(w + P, h + P, w + P - 8, h + P - 34, { ...o, seed: seed + 3 })]
      : [RG.curve([[P, h + P], [w * 0.3 + P, h + P - 5], [w * 0.65 + P, h + P + 4], [w + P, h + P - 3]], o)]
    RC.set(key, ds.flatMap((d) => RG.toPaths(d).map((q) => q.d)))
  }
  return RC.get(key)!
}
const Mark = ({ t, at, kind, x, y, w, h, d = 0.35, seed = 3, sw = 8, col = C.tomato, out = 99, flip = false }: any) => {
  if (t < at || t > out + 0.3) return null
  const ps = rpaths(kind, w, h, seed, sw, col), n = ps.length, k = clamp((t - at) / d), f = fall(t, out)
  return <svg style={{ position: 'absolute', left: x - 16, top: y - 16, width: w + 32, height: h + 32, overflow: 'visible', zIndex: 9, transform: `translateY(${f.y}px)${flip ? ' scale(-1,-1)' : ''}`, opacity: f.o }}>
    {ps.map((dd, i) => { const ki = clamp(k * n - i); return ki <= 0 ? null : <path key={i} d={dd} pathLength={1} fill="none" stroke={col} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 1" strokeDashoffset={1 - eOut(ki)} /> })}
  </svg>
}
const Ico = ({ n, x, y, w, k = 1, rot = 0 }: any) => k <= 0.001 ? null : <img src={W5 + n + '.webp'} style={{ position: 'absolute', left: x - w / 2, top: y - w / 2, width: w, height: w, transform: `scale(${k}) rotate(${rot}deg)`, opacity: clamp(k * 2), zIndex: 8, filter: 'drop-shadow(0 18px 22px rgba(60,40,20,.28))' }} />
const Pop = (t: number, at: number, out = 99) => { const f = fall(t, out); return t > out + 0.5 ? 0 : clamp(spr(t, at, 0.3), 0, 1.15) * (t > out ? f.o : 1) }
const Star = ({ s = 18 }: { s?: number }) => <img src={M + 'claude_color.svg'} style={{ width: s, height: s }} />

/* ---------- the e-menu itself (the artifact): one data set everywhere ---------- */
const DISHES: [string, string, number, string][] = [
  ['شاورما لحم', 'خبز صاج وثومية', 8, C.tomato], ['مبكبكة', 'بالعلوش، طبق كامل', 18, C.sun], ['كسكسي', 'بالخضرة واللحم', 35, C.kraft], ['بيتزا مارقريتا', 'وسط', 20, C.pink], ['عصير برتقال', 'طبيعي', 5, C.sky],
]
const NEW_SHAWARMA = 10
function Price({ v, nv, k }: { v: number; nv?: number; k?: number }) {
  if (nv === undefined || !k) return <span className="pr"><span>{v}<em>د.ل</em></span></span>
  return <span className="pr"><span style={{ opacity: 1 - k, transform: `translateY(${k * 14}px)` }}>{v}<em>د.ل</em></span><span style={{ opacity: k, transform: `translateY(${(1 - k) * -14}px)`, color: C.tomato }}>{nv}<em>د.ل</em></span></span>
}
function Menu({ shaw = 0, rows = 5, build = 1 }: { shaw?: number; rows?: number; build?: number }) {
  return (
    <div className="mn">
      <div className="hero" style={{ opacity: clamp(build * 4) }}><b>مطعم الحوش</b><small>طرابلس · مفتوح لين نص الليل</small></div>
      <div className="tabs" style={{ opacity: clamp(build * 4 - 1) }}><span className="on">الأطباق</span><span>السندويتشات</span><span>المشروبات</span></div>
      <h6 style={{ opacity: clamp(build * 4 - 1.5) }}>الأكثر طلبًا</h6>
      {DISHES.slice(0, rows).map(([n, d, v, c], i) => (
        <div key={i} className="row" style={{ opacity: clamp(build * 4 - 2 - i * 0.4) }}>
          <span className="th" style={{ background: c }} />
          <b>{n}<small>{d}</small></b>
          <Price v={v} nv={i === 0 ? NEW_SHAWARMA : undefined} k={i === 0 ? shaw : 0} />
        </div>
      ))}
    </div>
  )
}
const PW = 290
/* ---------- Claude mobile, drawn from the owner's screenshots; nothing of the owner's own chats ---------- */
const Dots = ({ v = false }: any) => <svg width="14" height="14" viewBox="0 0 14 14">{(v ? [[7, 2], [7, 7], [7, 12]] : [[2, 7], [7, 7], [12, 7]]).map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.5" fill="#1f1e1d" />)}</svg>
const Bubble = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1f1e1d" strokeWidth="2"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" /></svg>
const XIc = () => <svg width="14" height="14" viewBox="0 0 14 14" stroke="#1f1e1d" strokeWidth="1.6"><path d="M2 2l10 10M12 2 2 12" /></svg>
const Palette = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5b4bd6" strokeWidth="2"><path d="M12 3a9 9 0 1 0 0 18c1.2 0 1.6-1 1.2-2-.5-1 .1-2 1.3-2H17a4 4 0 0 0 4-4c0-5.5-4-10-9-10Z" /><circle cx="7.5" cy="11" r="1" fill="#5b4bd6" /><circle cx="10" cy="7" r="1" fill="#5b4bd6" /><circle cx="15" cy="7.5" r="1" fill="#5b4bd6" /></svg>
const Lock = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#1f1e1d" strokeWidth="1.8"><rect x="4" y="10" width="16" height="11" rx="3" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /><circle cx="12" cy="15.5" r="1.2" fill="#1f1e1d" /></svg>
const Globe = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#1f1e1d" strokeWidth="1.8"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" /></svg>
const ASKP = 'ديرلي منيو لمطعمي، الأقسام والأسعار بالدينار'
function ChatUI({ typing = '', sent = false, plan = 0, card = 0, tapCard = false }: any) {
  return (
    <div className="ph25">
      <div className="chatbar"><span className="pill"><span><Dots v /></span><span><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#1f1e1d" strokeWidth="2"><path d="M4 20h4L19 9l-4-4L4 16v4Z" /></svg></span><span><svg width="12" height="13" viewBox="0 0 24 24" fill="none" stroke="#1f1e1d" strokeWidth="2"><path d="M6 3h8l4 4v14H6Z" /></svg></span></span><span className="ttl">منيو مطعم</span><span className="ham"><svg width="14" height="10" viewBox="0 0 14 10" stroke="#1f1e1d" strokeWidth="1.6"><path d="M1 2h12M5 8h8" /></svg></span></div>
      <div className="chatbody">
        {sent && <div className="ub">{ASKP}</div>}
        {plan > 0 && <div className="plan" style={{ opacity: clamp(plan * 3) }}>‹ Planning the menu. <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#8a877e" strokeWidth="2"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg></div>}
        {plan > 0.5 && <div className="txt" style={{ opacity: clamp(plan * 2 - 1) }}>نصمملك منيو لمطعمك، بالأقسام والأسعار بالدينار.</div>}
        {card > 0 && <div className="card" style={{ transform: `scale(${clamp(card, 0, 1.06) * (tapCard ? 0.96 : 1)})`, opacity: clamp(card * 3) }}><span className="th"><Palette /></span><div><b>منيو مطعم الحوش</b><small>Design</small></div></div>}
      </div>
      <div className="composer"><span className="vo"><svg width="14" height="14" viewBox="0 0 14 14" stroke="#fff" strokeWidth="1.6" strokeLinecap="round"><path d="M2 5v4M5 3v8M8 1.5v11M11 4v6" /></svg></span>
        {typing && !sent ? <span className="send"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3"><path d="M12 19V5M5 12l7-7 7 7" /></svg></span> : <span className="mic"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#1f1e1d" strokeWidth="2"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></svg></span>}
        <span className={'in' + (typing && !sent ? ' on' : '')}>{typing && !sent ? typing : 'Ask Claude'}</span>
        <span className="plus"><svg width="14" height="14" viewBox="0 0 14 14" stroke="#1f1e1d" strokeWidth="1.6"><path d="M7 1v12M1 7h12" /></svg></span></div>
      <div className="home" />
    </div>
  )
}
/* the viewer: a sheet over the chat (X, title, chat icon, ⋮; Design toolbar: Page 1, play, adjust, …) */
function ViewerUI({ build = 1, shaw = 0, pop = 0, popSel = '', sheet = 0, anyone = false, rise = 1 }: any) {
  return (
    <div className="ph25" style={{ background: '#a7a6a3' }}>
      <div className="vw25" style={{ transform: `translateY(${(1 - rise) * 640}px)` }}>
        <div className="hd"><Dots v /><Bubble /><span className="ttl">منيو مطعم الحوش</span><XIc /></div>
        <div className="tb">Page 1 <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="#1f1e1d" strokeWidth="1.4"><path d="M2 4l3 3 3-3" /></svg><span className="grow" /><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#1f1e1d" strokeWidth="2"><path d="M7 4v16l13-8Z" /></svg><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#1f1e1d" strokeWidth="2"><path d="M4 8h16M4 16h16" /><circle cx="15" cy="8" r="2.5" fill="#fff" /><circle cx="9" cy="16" r="2.5" fill="#fff" /></svg><Dots /></div>
        <div className="canvas"><Menu build={build} shaw={shaw} /></div>
        {sheet > 0 && <div className="dim" style={{ opacity: clamp(sheet) }} />}
        {pop > 0 && (
          <div className="pop25" style={{ transform: `scale(${clamp(pop, 0, 1.05)})`, transformOrigin: '0 0', opacity: clamp(pop * 3) }}>
            <div className={popSel === 'browser' ? 'on' : ''}>Open in browser <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#1f1e1d" strokeWidth="2"><path d="M9 4H4v5M4 4l7 7M15 20h5v-5M20 20l-7-7" /></svg></div>
            <div className={popSel === 'copy' ? 'on' : ''}>Copy link <Link2 size={12} /></div>
            <hr />
            <div className={popSel === 'share' ? 'on' : ''}>Share <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#1f1e1d" strokeWidth="2"><path d="M12 15V3M7 8l5-5 5 5M4 15v5h16v-5" /></svg></div>
          </div>
        )}
      </div>
      {sheet > 0 && (
        <div className="sh25" style={{ transform: `translateY(${(1 - Math.min(sheet, 1)) * 100}%)` }}>
          <div className="hdl" />
          <div className={'op' + (anyone ? '' : ' on')}><Lock />Only people invited{!anyone && <span className="ck"><Check size={15} color="#2f7ae5" /></span>}</div>
          <div className={'op' + (anyone ? ' on' : '')}><Globe />Anyone with the link{anyone && <span className="ck"><Check size={15} color="#2f7ae5" /></span>}</div>
        </div>
      )}
      <div className="home" />
    </div>
  )
}
const PhoneBox = ({ z, children }: any) => <div style={{ zoom: z }}><Phone width={PW} time="9:41"><div style={{ position: 'absolute', inset: 0 }}>{children}</div></Phone></div>
/* a tap: a small ring that grows and fades where the finger lands (screen px) */
const Tap = ({ t, at, x, y }: any) => { const u = (t - at) / 0.4; return u < 0 || u > 1 ? null : <div className="tap25" style={{ left: x - 20 - u * 30, top: y - 20 - u * 30, width: 40 + u * 60, height: 40 + u * 60, opacity: 1 - u }} /> }
const MenuPhone = ({ z, shaw = 0 }: any) => <PhoneBox z={z}><ViewerUI shaw={shaw} /></PhoneBox>

/* 1 — HOOK: the phone menu is the result on frame 0; the printed paper menu with its scribbled prices is struck and falls */
function Hook({ t }: { t: number }) {
  const b = V.dars - 0.16
  if (t > b + 0.5) return null
  const ex = fall(t, b, -1)
  const shaw = eIO(p(t, V.wtghayyir + 0.05, 0.3))
  const paperOut = fall(t, V.klod - 0.15, 1)
  return (
    <div style={{ position: 'absolute', inset: 0, transform: `translateY(${ex.y}px) rotate(${ex.r * 0.2}deg)`, opacity: ex.o }}>
      <div style={{ position: 'absolute', left: (1080 - 290 * 2.25) / 2, top: 600, filter: 'drop-shadow(0 30px 40px rgba(60,40,20,.3))' }}><MenuPhone z={2.25} shaw={shaw} /></div>
      {paperOut.o > 0 && (
        <div style={{ position: 'absolute', inset: 0, transform: `translateY(${paperOut.y}px) rotate(${paperOut.r * 0.3}deg)`, opacity: paperOut.o, transformOrigin: '780px 900px' }}>
          <Torn x={690} y={660} w={370} h={520} bg={C.card} seed={11} rot={3 + boil(t, 2, 0.4)}>
            <div style={{ padding: '52px 38px', direction: 'rtl' }}>
              <div style={{ font: '400 56px/1 Lz', color: C.ink }}>المنيو</div>
              <div style={{ font: '600 24px Kf', color: '#8a7a66', margin: '6px 0 26px' }}>مطبوع · الأسعار القديمة</div>
              {[['شاورما', '7', '8'], ['مبكبكة', '15', '18'], ['كسكسي', '30', '35'], ['عصير', '4', '5']].map(([n, a2, b2], i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 18, margin: '20px 0', font: '700 38px Kf' }}>
                  <span style={{ flex: 1 }}>{n}</span>
                  <span style={{ font: '800 36px In', color: '#9a8a76', textDecoration: 'line-through', textDecorationColor: C.ink, textDecorationThickness: 4 }}>{a2}</span>
                  <span style={{ font: '400 44px Rk', color: C.sky, transform: 'rotate(-6deg)' }}>{b2}</span>
                </div>
              ))}
            </div>
          </Torn>
          <Tape x={790} y={632} w={150} rot={-6} />
          <Mark t={t} at={V.batal + 0.02} kind="cross" x={730} y={740} w={280} h={340} d={0.32} seed={5} sw={12} />
        </div>
      )}
      <Ico n="printer" x={860} y={1390} w={260} k={Pop(t, V.tatba - 0.1, V.klod - 0.2)} />
      <Torn x={700} y={1250} w={300} h={130} bg={C.sun} seed={21} rot={-4} style={{ opacity: clamp(spr(t, V.bkelma - 0.08) * 3), transform: `rotate(-4deg) scale(${clamp(spr(t, V.bkelma - 0.08), 0, 1.12)})` }}>
        <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', gap: 10, font: '800 62px In', color: C.ink, direction: 'rtl' }}>10<span style={{ font: '700 34px Kf' }}>د.ل</span></div>
      </Torn>
      <Mark t={t} at={V.bkelma + 0.1} kind="arrow" x={HOOKP[0]} y={HOOKP[1]} w={600 - HOOKP[0]} h={1250 - HOOKP[1]} seed={9} sw={7} col={C.ink} flip />
    </div>
  )
}
/* the shawarma price on the hook phone (measured) */
const HOOKP = [306, 1053]

/* 2 — TITLE: ransom tiles, each word on its own paper and font */
function Title({ t }: { t: number }) {
  const a = V.dars - 0.12, b = V.tqul - 0.2
  if (t < a - 0.05 || t > b + 0.5) return null
  const ex = fall(t, b, 1)
  const T = (at: number, x: number, y: number, w: number, h: number, bg: string, seed: number, rot: number, body: any, dir = 1) => {
    const k = spr(t, at, 0.3)
    return k <= 0 ? null : <Torn x={x} y={y} w={w} h={h} bg={bg} seed={seed} rot={rot + boil(t, seed, 0.5)} style={{ transform: `translate(${(1 - Math.min(k, 1)) * dir * 600}px, 0) rotate(${rot}deg) scale(${0.7 + 0.3 * k})`, opacity: clamp(k * 3) }}>{body}</Torn>
  }
  const center = { display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }
  return (
    <div style={{ position: 'absolute', inset: 0, transform: `translateY(${ex.y}px) rotate(${ex.r * 0.15}deg)`, opacity: ex.o, transformOrigin: '540px 1000px' }}>
      {T(V.dars - 0.08, 520, 560, 380, 150, C.kraft, 3, -4, <div style={{ ...center, font: '400 92px Lz', color: C.ink }}>الدرس</div>, 1)}
      {T(V.khamis - 0.06, 170, 640, 380, 400, C.sun, 7, 5, <div style={{ ...center, font: '900 300px/1 In', color: C.ink, letterSpacing: -12 }} dir="ltr">05</div>, -1)}
      {T(V.kors - 0.06, 560, 740, 400, 130, C.card, 13, 3, <div style={{ ...center, font: '700 64px Rq', color: C.ink, gap: 16 }}><Star s={58} />كورس كلود</div>, 1)}
      {T(V.menu3 - 0.06, 120, 1080, 420, 190, C.tomato, 17, -3, <div style={{ ...center, font: '400 130px/1 Rk', color: C.card }}>منيو</div>, -1)}
      {T(V.matamk - 0.06, 500, 1120, 460, 170, C.card, 23, 4, <div style={{ ...center, font: '800 104px/1 Cg', color: C.ink }}>مطعمك</div>, 1)}
      {t > V.khamis && <Tape x={300} y={612} w={160} rot={-10} />}
      {t > V.matamk && <Tape x={760} y={1094} w={150} rot={8} />}
      <Ico n="delivery" x={890} y={1420} w={250} k={Pop(t, V.matamk + 0.05)} />
      <Mark t={t} at={V.matamk + 0.2} kind="underline" x={520} y={1270} w={420} h={30} seed={4} sw={9} />
    </div>
  )
}

/* 3..6 — ONE PHONE from the prompt to the shared link (chat → viewer → share), collage scraps as satellites */
const EDIT = 'الشاورما ولّت 10 دينار'
function Flow({ t }: { t: number }) {
  const a = V.tqul - 0.2, b = V.rabet2 - 0.14
  if (t < a - 0.05 || t > b + 0.5) return null
  const ex = fall(t, b, -1), rise = spr(t, a, 0.36)
  /* chat */
  const typing = typed(ASKP, t, V.dirli - 0.1, V.dinar - V.dirli + 0.3), sent = t > V.dinar + 0.32
  const plan = p(t, V.ybni - 0.15, 0.3), card = spr(t, V.safha - 0.1, 0.3), tapCard = t > V.jahza - 0.05 && t < V.jahza + 0.1
  /* viewer */
  const vOn = t > V.jahza + 0.05, vRise = eOut(p(t, V.jahza + 0.05, 0.35))
  const build = clamp(Math.floor(p(t, V.jahza + 0.25, 0.9) * 12) / 12)
  const zoom = eIO(p(t, V.wsiar - 0.1, 0.5))
  const shaw = eIO(p(t, V.ytaadal - 0.02, 0.3))
  const bub = spr(t, V.tktb - 0.08, 0.32), btxt = typed(EDIT, t, V.shawarma - 0.12, V.dinar2 - V.shawarma + 0.4), bubOut = fall(t, V.wmin - 0.15, 1)
  /* share on the phone: ⋮ → Share → Anyone with the link → ⋮ → Copy link */
  const T1 = V.wmin + 0.02, T2 = V.tdght - 0.05, T3 = V.musharaka + 0.2, T4 = V.wtati - 0.08, T5 = V.rabet - 0.02
  const pop1 = t > T1 && t < T2 + 0.12 ? spr(t, T1 + 0.04, 0.22) : 0
  const sheet = t > T2 + 0.1 && t < T4 ? eOut(p(t, T2 + 0.1, 0.22)) * (1 - eIO(p(t, T4 - 0.2, 0.18))) : 0
  const anyone = t > T3
  const pop2 = t > T4 && t < T5 + 0.2 ? spr(t, T4 + 0.04, 0.2) : 0
  const popSel = t > T5 - 0.05 && pop2 ? 'copy' : t > T2 - 0.05 && pop1 ? 'share' : ''
  const copied = t > T5 + 0.1, chip = spr(t, T5 + 0.12, 0.3)
  const sh = eIO(p(t, V.wmin - 0.2, 0.4))
  const z = lerp(lerp(2.2, 3.4, zoom), 3.0, sh)
  const left = lerp(lerp((1080 - 290 * 2.2) / 2, 190, zoom), 40, sh), top = lerp(lerp(560, 400, zoom), 420, sh)
  const secs: [string, string, number, number, number, number][] = [['الأطباق', C.tomato, V.aqsam - 0.05, 760, 1040, -5], ['السندويتشات', C.sky, V.aqsam + 0.2, 20, 1180, 3], ['المشروبات', C.pink, V.aqsam + 0.45, 760, 1320, -2]]
  return (
    <div style={{ position: 'absolute', inset: 0, transform: `translateY(${ex.y}px) rotate(${ex.r * 0.15}deg)`, opacity: ex.o, transformOrigin: '540px 1000px' }}>
      <div style={{ position: 'absolute', left, top, transform: `translateY(${(1 - Math.min(rise, 1)) * 1300}px)`, filter: 'drop-shadow(0 30px 40px rgba(60,40,20,.3))' }}>
        <PhoneBox z={z}>{vOn ? <ViewerUI rise={vRise} build={build} shaw={shaw} pop={pop1 || pop2} popSel={popSel} sheet={sheet} anyone={anyone} /> : <ChatUI typing={typing} sent={sent} plan={plan} card={card} tapCard={tapCard} />}</PhoneBox>
      </div>
      {/* taps on the phone (screen px, measured) */}
      <Tap t={t} at={V.jahza - 0.05} x={CARD[0]} y={CARD[1]} />
      <Tap t={t} at={T1} x={DOTS[0]} y={DOTS[1]} /><Tap t={t} at={T2 - 0.05} x={SHAREI[0]} y={SHAREI[1]} /><Tap t={t} at={T3 - 0.05} x={ANY[0]} y={ANY[1]} />
      <Tap t={t} at={T4} x={DOTS[0]} y={DOTS[1]} /><Tap t={t} at={T5 - 0.05} x={COPYI[0]} y={COPYI[1]} />
      {/* section scraps straddling the phone's edges while the prompt is typed */}
      {t < V.ybni + 0.2 && secs.map(([n, c, at, x, y, r], i) => {
        const s = spr(t, at, 0.3), f = fall(t, V.ybni - 0.1, i % 2 ? 1 : -1)
        return s <= 0 ? null : <Torn key={i} x={x} y={y + f.y} w={300} h={110} bg={c} seed={41 + i} rot={r} style={{ transform: `translateY(${(1 - Math.min(s, 1)) * -400}px) rotate(${r}deg) scale(${0.7 + 0.3 * s})`, opacity: clamp(s * 3) * f.o }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', font: '800 44px Kf', color: c === C.pink ? C.ink : C.card }}>{n}</div>
        </Torn>
      })}
      {t > V.dinar - 0.1 && t < V.ybni + 0.3 && <Ico n="tag" x={170} y={1460} w={220} k={Pop(t, V.dinar - 0.05, V.ybni - 0.05)} rot={-8} />}
      {t > V.jahza + 0.4 && t < V.wsiar + 0.2 && <Ico n="lunch" x={900} y={1420} w={230} k={Pop(t, V.jahza + 0.5, V.wsiar - 0.1)} />}
      {/* the edit request, torn and taped, straddling the phone's top edge */}
      {bub > 0 && bubOut.o > 0 && (
        <div style={{ position: 'absolute', inset: 0, transform: `translateY(${bubOut.y}px)`, opacity: bubOut.o }}>
          <Torn x={330} y={460} w={680} h={170} bg={C.sky} seed={61} rot={2} style={{ transform: `translateX(${(1 - Math.min(bub, 1)) * 700}px) rotate(2deg)` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, height: '100%', padding: '0 34px', direction: 'rtl', font: '800 50px Kf', color: C.card }}>{btxt}</div>
          </Torn>
          <Tape x={860} y={440} w={130} rot={10} />
        </div>
      )}
      <Mark t={t} at={V.ytaadal + 0.15} kind="ellipse" x={SHAW[0]} y={SHAW[1]} w={SHAW[2]} h={SHAW[3]} seed={13} sw={9} out={V.wmin - 0.25} />
      <Ico n="tag" x={930} y={1330} w={230} k={Pop(t, V.ytaadal + 0.2, V.wmin - 0.2)} rot={10} />
      {/* the copied link, torn and taped, straddling the phone's bottom-left */}
      {chip > 0 && (
        <Torn x={60} y={1250} w={640} h={130} bg={copied ? C.sun : C.card} seed={71} rot={-3} style={{ transform: `scale(${clamp(chip, 0, 1.1)}) rotate(-3deg)`, opacity: clamp(chip * 3) }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, height: '100%', padding: '0 30px', font: '800 40px In', color: C.ink }} dir="ltr"><Link2 size={44} />claude.ai/…/menu</div>
        </Torn>
      )}
      <Ico n="tent" x={880} y={1400} w={270} k={Pop(t, V.zbayn - 0.08)} />
    </div>
  )
}
/* tap targets and the edited price on screen (px), measured from the rendered page */
const CARD = [540, 961], DOTS = [109, 570], SHAREI = [261, 918], ANY = [474, 1250], COPYI = [261, 821]
const SHAW = [236, 1146, 152, 84]

/* 7 — PAID vs FREE, then the Export menu: PDF or image, print it or send it */
function PaidFree({ t }: { t: number }) {
  const a = V.rabet2 - 0.14, b = V.ehfz - 0.14
  if (t < a - 0.05 || t > b + 0.5) return null
  const ex = fall(t, b, 1)
  const kp = spr(t, a, 0.32), kf = spr(t, V.majani - 0.1, 0.32)
  const exm = spr(t, V.nafs - 0.05, 0.34)
  const sel = t > V.sura - 0.05 ? 1 : t > V.pdf - 0.05 ? 0 : -1
  const pr = eOut(p(t, V.ttbaa - 0.05, 0.6))
  const send = eIO(p(t, V.whatsapp - 0.25, 0.5))
  return (
    <div style={{ position: 'absolute', inset: 0, transform: `translateY(${ex.y}px) rotate(${ex.r * 0.15}deg)`, opacity: ex.o, transformOrigin: '540px 1000px' }}>
      {/* the versus: two torn cards */}
      <Torn x={560} y={520} w={440} h={300} bg={C.tomato} seed={81} rot={-3} style={{ transform: `translateX(${(1 - Math.min(kp, 1)) * 600}px) rotate(-3deg)`, opacity: clamp(kp * 3) }}>
        <div style={{ padding: '34px 34px', direction: 'rtl', color: C.card }}>
          <div style={{ font: '400 64px/1.1 Lz' }}>المدفوع</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, font: '700 38px Kf', marginTop: 14 }}><Link2 size={42} />رابط للزباين</div>
        </div>
      </Torn>
      <Torn x={80} y={560} w={440} h={300} bg={C.sky} seed={83} rot={3} style={{ transform: `translateX(${(1 - Math.min(kf, 1)) * -600}px) rotate(3deg)`, opacity: clamp(kf * 3) }}>
        <div style={{ padding: '34px 34px', direction: 'rtl', color: C.card }}>
          <div style={{ font: '400 64px/1.1 Lz' }}>المجاني</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, font: '700 38px Kf', marginTop: 14 }}><FileText size={42} />PDF · صورة</div>
        </div>
      </Torn>
      {kp > 0.5 && <Tape x={700} y={500} w={140} rot={8} />}
      {kf > 0.5 && <Tape x={220} y={540} w={140} rot={-8} />}
      <Mark t={t} at={V.madfua + 0.05} kind="underline" x={600} y={770} w={360} h={24} seed={6} sw={8} col={C.ink} />
      {t < V.nafs + 0.2 && <Torn x={330} y={940} w={620} h={130} bg={C.sun} seed={71} rot={-3} style={{ transform: `scale(${clamp(spr(t, V.hatha - 0.05), 0, 1.1)}) rotate(-3deg) translateY(${fall(t, V.nafs - 0.1).y}px)`, opacity: clamp(spr(t, V.hatha - 0.05) * 3) * fall(t, V.nafs - 0.1).o }}><div style={{ display: 'flex', alignItems: 'center', gap: 14, height: '100%', padding: '0 30px', font: '800 40px In', color: C.ink }} dir="ltr"><Link2 size={44} />claude.ai/…/menu</div></Torn>}
      <Ico n="tent" x={260} y={1250} w={240} k={Pop(t, V.ishtirak - 0.05, V.nafs - 0.1)} />
      {/* the Export menu of the same design */}
      {exm > 0 && (
        <div className="ex25" style={{ left: 60, right: 60, top: 820, transform: `translateY(${(1 - Math.min(exm, 1)) * 500}px)`, opacity: clamp(exm * 3) }}>
          <h6>Export</h6>
          <div className={'it' + (sel === 0 ? ' on' : '')}><FileText size={38} color={C.tomato} />PDF (.pdf)<span>ملف</span></div>
          <div className={'it' + (sel === 1 ? ' on' : '')}><ImgIc size={38} color={C.sky} />PNG (.png)<span>صورة</span></div>
        </div>
      )}
      <Mark t={t} at={V.pdf + 0.05} kind="ellipse" x={EXR[0]} y={EXR[1]} w={430} h={70} seed={15} sw={7} out={V.sura - 0.1} />
      <Mark t={t} at={V.sura + 0.05} kind="ellipse" x={EXR[0]} y={EXR[2]} w={430} h={70} seed={16} sw={7} />
      {/* print it */}
      <Ico n="printer" x={230} y={1420} w={260} k={Pop(t, V.ttbaa - 0.15)} />
      {pr > 0 && <Torn x={150} y={1320 + pr * 70} w={170} h={110} bg={C.card} seed={91} rot={-6}><div style={{ font: '400 30px Lz', color: C.tomato, padding: '18px 20px' }}>المنيو</div></Torn>}
      {/* or send it */}
      <Ico n="plane" x={lerp(700, 980, send)} y={lerp(1450, 1250, send)} w={230} k={Pop(t, V.whatsapp - 0.3)} rot={-10 * send} />
    </div>
  )
}

/* export rows on screen (measured): left, PDF top, PNG top */
const EXR = [92, 880, 951]

/* 8 — CTA: save, comment «منيو», the ready prompt (a real gift) */
function Cta({ t }: { t: number }) {
  if (t < V.ehfz - 0.2 || t > CUT + 0.1) return null
  const out = eIO(p(t, CUT - 0.22, 0.22))
  const sv = spr(t, V.ehfz - 0.12, 0.32), saved = t > V.video
  const cm = spr(t, V.uktub - 0.12, 0.32), word = typed('منيو', t, V.menuw - 0.04, 0.3), posted = t > V.taliqat + 0.1
  const gp = spr(t, V.nbat - 0.1, 0.34)
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: 1 - out }}>
      <Ico n="gift" x={0} y={0} w={0} k={0} />
      <Torn x={540} y={540} w={450} h={150} bg={C.sun} seed={101} rot={-3} style={{ transform: `translate(${lerp(-330, 0, eIO(p(t, V.uktub - 0.2, 0.3))) + (1 - Math.min(sv, 1)) * 700}px, ${lerp(320, 0, eIO(p(t, V.uktub - 0.2, 0.3)))}px) scale(${lerp(1.5, 1, eIO(p(t, V.uktub - 0.2, 0.3)))}) rotate(-3deg)`, opacity: clamp(sv * 3) }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, height: '100%', font: '800 56px Kf', color: C.ink }}><Bookmark size={56} strokeWidth={2.6} fill={saved ? C.ink : 'none'} />{saved ? 'محفوظ' : 'احفظ'}</div>
      </Torn>
      <Torn x={70} y={740} w={940} h={220} bg={C.card} seed={103} rot={1.5} style={{ transform: `translateX(${(1 - Math.min(cm, 1)) * -900}px) rotate(1.5deg)`, opacity: clamp(cm * 3) }}>
        <div className="cmt25"><span className="av">انت</span><span style={{ flex: 1 }}><small>@انت · توا</small><b>{word || <span style={{ color: '#c9b9a2', font: '600 44px Kf' }}>أضف تعليق…</span>}{!posted && <i className="kc" />}</b></span></div>
      </Torn>
      <Tape x={470} y={722} w={140} rot={-6} />
      <Mark t={t} at={V.taliqat + 0.12} kind="ellipse" x={CM[0]} y={CM[1]} w={CM[2]} h={CM[3]} seed={17} sw={9} />
      {gp > 0 && (
        <>
          <Torn x={140} y={1020} w={800} h={360} bg={C.card} seed={107} rot={-2} style={{ transform: `translateY(${(1 - Math.min(gp, 1)) * 700}px) rotate(-2deg)` }}>
            <div style={{ padding: '36px 40px', direction: 'rtl' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, font: '400 54px Lz', color: C.tomato }}><Star s={46} />البرومبت جاهز</div>
              {[88, 70, 82, 54].map((w, i) => <div key={i} style={{ height: 22, width: `${w}%`, borderRadius: 11, background: '#e8dcc6', margin: '22px 0', filter: 'blur(1.5px)' }} />)}
            </div>
          </Torn>
          <Tape x={460} y={1000} w={170} rot={5} />
          <Ico n="gift" x={880} y={1350} w={250} k={Pop(t, V.jahiz - 0.1)} />
        </>
      )}
    </div>
  )
}
const CM = [712, 800, 175, 118]

const KICKS: [number, number][] = [[V.batal + 0.02, 0.9], [V.bkelma, 0.7], [V.khamis, 0.9], [V.menu3, 0.6], [V.dinar, 0.6], [V.jahza, 0.7], [V.ytaadal, 0.9], [V.tdght, 0.6], [V.wtati, 0.6], [V.madfua, 0.7], [V.majani, 0.7], [V.ttbaa, 0.6], [V.video, 0.6], [V.menuw, 0.7], [V.jahiz, 0.8]]
function kick(t: number) {
  let z = 0, x = 0, y = 0
  KICKS.forEach(([s, a], i) => { const u = t - s; if (u > 0 && u < 0.4) { const d = Math.exp(-u * 10); z += 0.022 * a * d; x += Math.sin(u * 70 + i) * 6 * a * d; y += Math.cos(u * 61 + i) * 5 * a * d } })
  return { z, x, y }
}

/* corner scraps: decor at the edges, fixed for the whole film */
const Scraps = () => (
  <>
    <Torn x={-60} y={1660} w={360} h={300} bg={C.kraft} seed={201} rot={12} />
    <Torn x={830} y={1700} w={320} h={280} bg={C.pink} seed={203} rot={-9} />
    <Torn x={-80} y={180} w={260} h={120} bg={C.sand} seed={205} rot={-8} />
  </>
)

export function Film25({ t }: { t: number }) {
  const kk = kick(t)
  return (
    <Stage width={1080} height={1920} unframed fidelity="standard" accent="#d97757" greys="warm">
      {() => (
        <div className="f25">
          <div className="fibre" />
          <Scraps />
          <div style={{ position: 'absolute', inset: 0, transform: `translate(${kk.x}px,${kk.y}px) scale(${1 + kk.z})`, transformOrigin: '540px 1000px' }}>
            <Hook t={t} /><Title t={t} /><Flow t={t} /><PaidFree t={t} /><Cta t={t} />
          </div>
          <Captions t={t} />
          <img className="bug23" src={M + 'taqni-mark-white.svg'} style={{ filter: 'invert(1)' }} />
          <div className="grain" />
        </div>
      )}
    </Stage>
  )
}
