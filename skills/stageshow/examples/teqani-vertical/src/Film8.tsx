import { Stage } from '../kit'
import { Check, Bookmark, Send, Heart, Paperclip, ArrowUp, Download, Settings, Lock, Crown, Copy } from 'lucide-react'
import './film8.css'
import { useLayoutEffect, useRef } from 'react'
import { drawPerson, HERO } from './stick'

// ---------- helpers ----------
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))
const p = (t: number, t0: number, d: number) => clamp((t - t0) / d)
const eOut = (x: number) => 1 - Math.pow(1 - x, 3)
const eIO = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)
const spring = (x: number) => (x <= 0 ? 0 : 1 - Math.exp(-6 * x) * Math.cos(9 * x))
const sp = (t: number, t0: number, d = 0.55) => clamp(spring(p(t, t0, d)), 0, 1.06)
const lerp = (a: number, b: number, k: number) => a + (b - a) * k
const L3 = (a: number[], b: number[], k: number) => [0, 1, 2].map((j) => lerp(a[j], b[j], k))
const add = (a: number[], b: number[]) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const M = './assets/m0/'
const Logo = ({ n, s, cls }: { n: string; s: number; cls?: string }) => <img className={cls} src={M + n + '.svg'} style={{ width: s, height: s, display: 'block', objectFit: 'contain' }} />
const fmt = (n: number) => Math.round(n).toLocaleString('en-US')

// ---------- voice cues (vo.wav) ----------
export const V = {
  fawda: 0.92, claude: 1.45, haki: 3.02, majan: 3.5,
  irfa: 4.6, chat: 5.3, qolo: 6.8, dash: 7.3,
  yqra: 8.2, sfof: 8.82, yslh: 9.5, mkrr: 10.12, fadi: 10.6, ytl3: 11.44, mohima: 12.56, rsomat: 13.1, ahsan: 13.84, shahr: 14.6,
  ehfz: 15.34, ekteb: 16.34, teqani: 16.7, ta3l: 17.44, nb3t: 18.0, harf: 19.02,
  milaf: 19.6, haqiqi: 21.5, mo3adalat: 22.08, rohha: 22.9,
  majani: 23.96, hd: 25.08, pro: 26.26, ykhdm: 26.84, jowa: 27.96,
  tabe3: 28.86, kol: 29.52,
}
export const DUR8 = 32.3

// ---------- data (one story everywhere) ----------
const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو']
const SALES = [62, 71, 98, 74, 85, 96]       // thousands of LYD
const BEST = 2

// ---------- world ----------
const DASH = [0, 0, 0]
const CHAT = [1700, 0, -200]
const FLOOR = [0, 4400, 0]
const XL = [1700, 2000, -200]
const PLANS = [-1700, 0, -200]

type K = { t: number; f: number[]; yaw: number; pitch: number; roll: number; d: number; hop?: number; bank?: number; drop?: boolean; cut?: boolean; ease?: 'in' }
const FL = (x: number, z: number) => [FLOOR[0] + x, FLOOR[1], FLOOR[2] + z]
const KEYS: K[] = [
  { t: 0, f: [0, 60, 0], yaw: -14, pitch: 10, roll: 3, d: 60 },
  { t: 2.9, f: [0, 40, 0], yaw: -4, pitch: 4, roll: 0, d: 120 },
  { t: 3.35, f: [0, -20, 0], yaw: 0, pitch: 0, roll: 0, d: 240, hop: 160 },
  { t: 4.25, f: [0, -20, 0], yaw: 6, pitch: 0, roll: 0, d: 260 },
  // whip to the chat
  { t: 4.85, f: CHAT, yaw: -6, pitch: 0, roll: 0, d: 120, bank: -10, hop: 380 },
  { t: 6.6, f: add(CHAT, [0, 40, 0]), yaw: -2, pitch: 0, roll: 0, d: 90 },
  { t: 7.7, f: add(CHAT, [0, 60, 0]), yaw: 4, pitch: 0, roll: 0, d: 40 },
  { t: 8.15, f: add(CHAT, [0, 120, 0]), yaw: 0, pitch: 0, roll: 0, d: -1300, ease: 'in' },
  // inside the file
  { t: 8.2, f: FL(0, 330), yaw: -20, pitch: -62, roll: 8, d: -250, cut: true },
  { t: 8.9, f: FL(0, 260), yaw: -10, pitch: -52, roll: 0, d: 250 },
  { t: 10.9, f: FL(0, 120), yaw: 6, pitch: -48, roll: 0, d: 300 },
  { t: 11.8, f: add(FL(0, -40), [0, -260, 0]), yaw: 0, pitch: -26, roll: 0, d: 420, bank: 4 },
  { t: 13.6, f: add(FL(0, -60), [0, -280, 0]), yaw: -6, pitch: -22, roll: 0, d: 380 },
  { t: 14.3, f: add(FL(-130, -40), [0, -300, 0]), yaw: 10, pitch: -18, roll: -2, d: 160 },
  { t: 15.15, f: add(FL(-130, -40), [0, -300, 0]), yaw: 12, pitch: -18, roll: -2, d: 130 },
  // out to the finished dashboard, ask
  { t: 15.2, f: [0, 0, 0], yaw: 0, pitch: 0, roll: 0, d: -1100, cut: true },
  { t: 15.85, f: [0, 440, 0], yaw: 6, pitch: 4, roll: -1, d: 700 },
  { t: 19.3, f: [0, 430, 0], yaw: 2, pitch: 2, roll: 0, d: 680 },
  // drop to the real Excel file
  { t: 20.1, f: XL, yaw: -4, pitch: 0, roll: 0, d: 150, drop: true, bank: 6 },
  { t: 21.9, f: add(XL, [0, 20, 0]), yaw: 0, pitch: 0, roll: 0, d: 110 },
  { t: 22.5, f: add(XL, [-120, 30, 0]), yaw: 6, pitch: 0, roll: 0, d: -60 },
  { t: 23.6, f: add(XL, [-120, 30, 0]), yaw: 8, pitch: 0, roll: 0, d: -80 },
  // whip to free vs pro
  { t: 24.3, f: PLANS, yaw: 4, pitch: 0, roll: 0, d: 220, bank: 12, hop: 420 },
  { t: 26.0, f: PLANS, yaw: 0, pitch: 0, roll: 0, d: 200 },
  { t: 26.9, f: add(PLANS, [-220, 30, 0]), yaw: 8, pitch: 0, roll: 0, d: -20 },
  { t: 28.6, f: add(PLANS, [-220, 30, 0]), yaw: 10, pitch: 0, roll: 0, d: -40 },
  { t: 29.3, f: add(PLANS, [0, 300, 0]), yaw: 0, pitch: 0, roll: 0, d: 420 },
  { t: 40, f: add(PLANS, [0, 300, 0]), yaw: 3, pitch: 0, roll: 0, d: 440 },
]
function cam(t: number) {
  let i = 0; while (i < KEYS.length - 2 && t >= KEYS[i + 1].t) i++
  const a = KEYS[i], b = KEYS[i + 1]
  if (b.cut) return { f: a.f, yaw: a.yaw, pitch: a.pitch, roll: a.roll, d: a.d }
  const raw = p(t, a.t, b.t - a.t), k = b.ease === 'in' ? raw * raw * raw : eIO(raw), s = Math.sin(Math.PI * k)
  return {
    f: L3(a.f, b.f, k), yaw: lerp(a.yaw, b.yaw, k), pitch: lerp(a.pitch, b.pitch, k) + (b.drop ? -34 * s : 0),
    roll: lerp(a.roll, b.roll, k) + s * (b.bank ?? 0), d: lerp(a.d, b.d, k) + s * (b.hop ?? 0),
  }
}
const Obj = ({ at, children, style, extra = '' }: { at: number[]; children: any; style?: any; extra?: string }) => (
  <div className="obj" style={{ transform: `translate3d(${at[0]}px,${at[1]}px,${at[2]}px) ${extra} translate(-50%,-50%)`, ...style }}>{children}</div>
)

// ---------- the guide: the hero from the stickman skill ----------
type Mood = 'happy' | 'focus' | 'wow' | 'wink'
const CW = 340, CH = 380, SC = 0.4
function Buddy({ t, mood = 'happy', look = [0, 0], arm = 'none', sq = 0 }: { t: number; mood?: Mood; look?: number[]; arm?: string; sq?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => {
    const c = ref.current!; const x = c.getContext('2d')!
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height)
    x.setTransform(2, 0, 0, 2, 0, 0)
    const blink = (Math.floor(t * 10) % 37) === 0 ? 1 : 0
    const wv = Math.sin(t * 16)
    const hands: any = {}, showH: any = {}
    if (arm === 'point') { hands.r = [230, 30]; showH.r = true }
    if (arm === 'cheer') { hands.l = [-150, -150]; hands.r = [150, -150]; showH.l = showH.r = true }
    if (arm === 'wave') { hands.r = [160 + wv * 30, -150]; showH.r = true }
    if (arm === 'snap') { hands.r = [170, -90]; showH.r = true }
    const p: any = {
      x: CW / 2, y: 100, s: SC, face: 1, breath: t * 2.6, look: look[0], lookY: look[1], blink,
      mouth: mood === 'happy' ? 1 : mood === 'wink' ? 0.8 : 0, open: mood === 'wow' ? 0.7 : 0, wide: mood === 'wow' ? 1 : 0,
      brow: mood === 'wow' ? 1.2 : mood === 'focus' ? -0.2 : 0.3, laugh: mood === 'wink', hands, showH,
    }
    drawPerson(x, HERO, p)
  })
  return <div className="buddy" style={{ transform: `scale(${1 + sq * 0.4},${1 - sq * 0.45})` }}><canvas ref={ref} width={CW * 2} height={CH * 2} style={{ width: CW, height: CH, display: 'block' }} /></div>
}
// where the buddy is, per scene (world points = his feet)
type W = { t: number; p: number[]; hop?: number; cut?: boolean; out?: boolean }
const WP: W[] = [
  { t: 1.3, p: [-300, -1300, 160], cut: true },
  { t: 1.75, p: [-300, 470, 160], out: true },
  { t: 4.3, p: [-300, 470, 160] },
  { t: 4.5, p: add(CHAT, [-300, 380, 160]), cut: true },
  { t: 7.75, p: add(CHAT, [-300, 380, 160]) },
  { t: 8.15, p: add(CHAT, [0, 200, 40]), hop: 200 },
  { t: 8.2, p: add(FL(60, 160), [0, -900, 0]), cut: true },
  { t: 8.6, p: add(FL(60, 160), [0, -40, 0]), out: true },
  { t: 9.45, p: add(FL(60, 160), [0, -40, 0]) },
  { t: 10.1, p: add(FL(-160, 60), [0, -40, 0]), hop: 160 },
  { t: 10.6, p: add(FL(180, -20), [0, -40, 0]), hop: 160 },
  { t: 11.4, p: add(FL(360, 160), [0, -40, 0]), hop: 140 },
  { t: 14.2, p: add(FL(360, 160), [0, -40, 0]) },
  { t: 14.75, p: add(FL(-130, 20), [0, -420, 0]), hop: 260 },
  { t: 15.2, p: add(FL(-130, 20), [0, -420, 0]) },
  { t: 15.2, p: [-420, 260, 160], cut: true },
  { t: 19.6, p: [-420, 260, 160] },
  { t: 19.65, p: add(XL, [-380, 330, 160]), cut: true },
  { t: 23.9, p: add(XL, [-380, 330, 160]) },
  { t: 23.95, p: add(PLANS, [0, 380, 220]), cut: true },
  { t: 40, p: add(PLANS, [0, 380, 220]) },
]
const SLAMS = [1.75, 8.6, 10.1, 10.6, 11.4, 14.75]
function buddyAt(t: number) {
  let i = 0; while (i < WP.length - 2 && t >= WP[i + 1].t) i++
  const a = WP[i], b = WP[i + 1]
  if (b.cut) return a.p
  const raw = p(t, a.t, b.t - a.t)
  if (b.hop) { const q = L3(a.p, b.p, raw); q[1] -= Math.sin(Math.PI * raw) * b.hop; return q }
  return L3(a.p, b.p, b.out ? eOut(raw) : eIO(raw))
}
function moodAt(t: number): { mood: Mood; arm: any; look: number[] } {
  if (t < 2.6) return { mood: 'wow', arm: 'none', look: [-0.6, 0.6] }
  if (t < 3.3) return { mood: 'focus', arm: 'snap', look: [-0.4, 0.2] }
  if (t < 4.4) return { mood: 'wink', arm: 'cheer', look: [0, 0] }
  if (t < 8.0) return { mood: 'happy', arm: t > 7.3 ? 'point' : 'none', look: [-0.7, 0.6] }
  if (t < 11.4) return { mood: 'focus', arm: 'none', look: [0, 1] }
  if (t < 14.6) return { mood: 'happy', arm: 'point', look: [-0.8, -0.2] }
  if (t < 15.3) return { mood: 'wow', arm: 'cheer', look: [-0.5, 0] }
  if (t < 19.6) return { mood: 'happy', arm: t > 16.6 && t < 18 ? 'point' : 'none', look: [-0.3, 0.8] }
  if (t < 23.9) return { mood: t > 22.9 ? 'wow' : 'happy', arm: t > 22.9 ? 'cheer' : 'point', look: [-0.8, 0.5] }
  if (t < 28.8) return { mood: 'happy', arm: 'none', look: [t > 26.2 ? 0.9 : -0.5, 0.3] }
  return { mood: 'happy', arm: 'wave', look: [0, 0] }
}
function Character({ t, c }: { t: number; c: ReturnType<typeof cam> }) {
  if (t < 1.3) return null
  const pos = buddyAt(t), { mood, arm, look } = moodAt(t)
  let sq = 0; SLAMS.forEach((s) => { const u = t - s; if (u > -0.05 && u < 0.4) sq = Math.max(sq, u < 0 ? (u + 0.05) / 0.05 * 0.3 : Math.exp(-u * 9) * Math.cos(u * 26) * 0.4) })
  const bill = `rotateY(${-c.yaw}deg) rotateX(${-c.pitch}deg)`
  return (
    <div className="obj" style={{ transform: `translate3d(${pos[0]}px,${pos[1]}px,${pos[2]}px) ${bill} translate(-50%,-100%)` }}>
      <Buddy t={t} mood={mood} arm={arm} look={look} sq={sq} />
    </div>
  )
}

// ---------- scene A: the messy sheet → the dashboard ----------
const MESS: string[][] = [
  ['التاريخ', 'الفرع', 'المنتج', 'المبلغ'],
  ['3/1', 'طرابلس', 'شاي', '1,200'], ['2026-03-01', 'طرابلس ', 'شاي', '1200 د.ل'], ['', 'بنغازي', 'قهوة', '#N/A'],
  ['03/02', 'مصراتة', '', '860'], ['3/2', 'مصراتة', 'سكر', '860'], ['2/3/26', 'طرابلس', 'قهوة', ''],
  ['3-3', 'بنغازي ', 'شاي', '2,40O'], ['3/4', '', 'سكر', '540'], ['3/4', 'طرابلس', 'سكر', '540'], ['', 'مصراتة', 'قهوة', '1.1k'],
]
const isDup = (r: number) => r === 2 || r === 5 || r === 9
const bad = (v: string) => v === '' || v === '#N/A' || v.includes('O') || v.includes('k')
function Mess({ t }: { t: number }) {
  const go = V.haki - 0.05
  return (
    <div className="mess">
      <div className="mess-h"><Logo n="excel" s={34} /><b>مبيعات_2026.xlsx</b><span>812 صف</span></div>
      {MESS.map((row, r) => {
        const k = p(t, go + ((r * 7) % 11) * 0.025, 0.4)
        const jitter = r > 0 ? Math.sin(t * 3 + r) * 4 : 0
        return (
          <div key={r} className={'mr' + (r === 0 ? ' hd' : '') + (isDup(r) ? ' dup' : '')} style={{ transform: `translate(${jitter + (r % 2 ? 1 : -1) * k * 500}px, ${-k * 900}px) rotate(${(r % 2 ? 1 : -1) * k * 40}deg)`, opacity: 1 - k }}>
            {row.map((v, c) => <span key={c} className={(r > 0 && bad(v) ? 'x' : '') + (c === 3 ? ' n' : '')}>{v || '—'}</span>)}
          </div>
        )
      })}
      <div className="mess-tags" style={{ opacity: 1 - p(t, go, 0.2) }}>
        <i className="y">37 مكرر</i><i className="r">54 فاضي</i><i className="r">12 غلط</i>
      </div>
    </div>
  )
}
function Dashboard({ t, t0, edit = 0, small = false }: { t: number; t0: number; edit?: number; small?: boolean }) {
  const k = (i: number) => sp(t, t0 + i * 0.07, 0.5)
  const sales = SALES.map((v, i) => (i === BEST ? lerp(v, 120, edit) : v))
  const total = sales.reduce((a, b) => a + b, 0) * 1000
  const mx = 124
  return (
    <div className={'dash' + (small ? ' small' : '')}>
      <div className="d-top" style={{ transform: `scale(${k(0)})` }}><b>داشبورد المبيعات</b><small>2026 · 3 فروع</small></div>
      <div className="kpis">
        {[['إجمالي المبيعات', fmt(total), 'د.ل'], ['صافي الربح', fmt(total * 0.232), 'د.ل'], ['هامش الربح', '23', '%']].map(([n, v, u], i) => (
          <div key={n} className={'kpi' + (edit > 0 && i < 2 ? ' live' : '')} style={{ transform: `scale(${k(1 + i)})` }}><small>{n}</small><b>{v}<em>{u}</em></b></div>
        ))}
      </div>
      <div className="chart" style={{ transform: `scale(${k(4)})` }}>
        <small>المبيعات الشهرية (ألف د.ل)</small>
        <div className="bars">
          {sales.map((v, i) => (
            <div key={i} className={'bar' + (i === BEST ? ' best' : '')}>
              <i style={{ height: `${(v / mx) * 100 * eOut(p(t, t0 + 0.25 + i * 0.05, 0.45))}%` }}><em>{Math.round(v)}</em></i><span>{MONTHS[i]}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="d-row" style={{ transform: `scale(${k(5)})` }}>
        <div className="donut"><svg viewBox="0 0 42 42"><circle cx="21" cy="21" r="15.9" fill="none" stroke="#e5e7eb" strokeWidth="6" /><circle cx="21" cy="21" r="15.9" fill="none" stroke="#22c55e" strokeWidth="6" strokeDasharray={`${48 * eOut(p(t, t0 + 0.4, 0.6))} 100`} transform="rotate(-90 21 21)" /><circle cx="21" cy="21" r="15.9" fill="none" stroke="#f59e0b" strokeWidth="6" strokeDasharray={`${31 * eOut(p(t, t0 + 0.5, 0.6))} 100`} strokeDashoffset={-48} transform="rotate(-90 21 21)" /></svg></div>
        <div className="legend"><span><i className="g" />طرابلس 48%</span><span><i className="o" />بنغازي 31%</span><span><i />مصراتة 21%</span></div>
      </div>
    </div>
  )
}
function SceneA({ t }: { t: number }) {
  return (
    <Obj at={DASH}>
      <div className="stage-a">
        {t < V.haki + 0.6 && <Mess t={t} />}
        {t > V.haki - 0.05 && <div className="dash-wrap"><Dashboard t={t} t0={V.haki} /></div>}
      </div>
    </Obj>
  )
}

// ---------- scene B: the chat ----------
function Chat({ t }: { t: number }) {
  const fileIn = sp(t, V.irfa - 0.1, 0.5)
  const q = 'ديرلي منه داشبورد'
  const typed = q.slice(0, Math.floor(clamp((t - V.qolo) / 0.75) * q.length))
  const sent = t > 7.75
  return (
    <Obj at={CHAT}>
      <div className="chat">
        <div className="ch-h"><Logo n="claude_color" s={46} /><b>Claude</b><span className="free">مجاني</span></div>
        <div className="ch-body">
          {sent && <div className="ub" style={{ transform: `translateY(${(1 - eOut(p(t, 7.75, 0.3))) * 60}px)` }}>
            <div className="fchip"><Logo n="excel" s={40} /><div><b>مبيعات_2026.xlsx</b><small>812 صف</small></div></div>
            <p>{q}</p>
          </div>}
          {sent && <div className="thinking" style={{ opacity: p(t, 7.95, 0.15) }}><Logo n="claude_color" s={34} /><span>يقرا في الملف</span><i /><i /><i /></div>}
        </div>
        <div className="composer">
          {!sent && t > V.irfa - 0.1 && <div className="fchip" style={{ transform: `translateY(${(1 - fileIn) * -260}px) scale(${fileIn})` }}><Logo n="excel" s={40} /><div><b>مبيعات_2026.xlsx</b><small>812 صف</small></div></div>}
          <div className="cin"><Paperclip size={34} /><p>{sent ? <em>اكتب رسالة…</em> : typed || <em>اكتب رسالة…</em>}{!sent && t > V.qolo && <i className="caret" />}</p><span className={'snd' + (typed.length === q.length ? ' on' : '')} style={{ transform: `scale(${t > 7.65 && t < 7.8 ? 0.88 : 1})` }}><ArrowUp size={34} strokeWidth={3} /></span></div>
        </div>
      </div>
    </Obj>
  )
}

// ---------- scene C: inside the file ----------
const FR = 9, FRH = 96, FW = 1000
function Floor({ t }: { t: number }) {
  const scan = clamp((t - V.yqra) / 1.3)
  const n = Math.round(eIO(scan) * 812)
  return (
    <Obj at={FLOOR} extra="rotateX(90deg)">
      <div className="ffloor" style={{ width: FW, height: FR * FRH + 80 }}>
        <div className="ff-h"><span>التاريخ</span><span>الفرع</span><span>المنتج</span><span>المبلغ</span></div>
        {Array.from({ length: FR }).map((_, r) => {
          const dup = r === 2 || r === 6, empty = r === 4 || r === 7
          const gone = dup ? eIO(p(t, V.mkrr - 0.1 + (r === 6 ? 0.12 : 0), 0.35)) : 0
          const fixed = empty && t > V.fadi + (r === 7 ? 0.12 : 0)
          const lit = scan > r / FR && scan < 1 ? 1 : 0
          return (
            <div key={r} className={'ff-r' + (dup ? ' dup' : '') + (empty ? (fixed ? ' ok' : ' bad') : '') + (lit ? ' lit' : '')} style={{ top: 80 + r * FRH, transform: `translateX(${gone * 1200}px)`, opacity: 1 - gone }}>
              <span>3/{r + 1}</span><span>{['طرابلس', 'بنغازي', 'مصراتة'][r % 3]}</span><span>{['شاي', 'قهوة', 'سكر'][r % 3]}</span>
              <span className="n">{empty && !fixed ? '—' : fmt([1200, 860, 2400, 540, 1100, 980, 760, 1320, 640][r])}</span>
            </div>
          )
        })}
        {t < V.yqra + 1.4 && <div className="beam" style={{ top: 80 + scan * FR * FRH }} />}
        <div className="ff-count" style={{ opacity: p(t, V.yqra, 0.2) }}>{n} / 812</div>
      </div>
    </Obj>
  )
}
// things that stand up on the floor: badges, KPI cards, bars, best-month crown
function Standing({ t, c }: { t: number; c: ReturnType<typeof cam> }) {
  const bill = `rotateY(${-c.yaw}deg) rotateX(${-c.pitch}deg)`
  const stand = (x: number, z: number, h: number) => add(FL(x, z), [0, -h, 0])
  const kpiK = (i: number) => sp(t, V.ytl3 + i * 0.16, 0.6)
  const kp: [string, string][] = [['إجمالي المبيعات', '486,000'], ['صافي الربح', '112,750'], ['هامش الربح', '23%']]
  return <>
    {t > V.mkrr - 0.1 && t < 11.6 && <div className="obj" style={{ transform: `translate3d(${stand(-250, -120, 300).join('px,')}px) ${bill} translate(-50%,-50%) scale(${sp(t, V.mkrr - 0.1)})` }}><div className="badge y">−37 مكرر</div></div>}
    {t > V.fadi && t < 11.6 && <div className="obj" style={{ transform: `translate3d(${stand(250, -120, 300).join('px,')}px) ${bill} translate(-50%,-50%) scale(${sp(t, V.fadi)})` }}><div className="badge g"><Check size={34} strokeWidth={3.5} /> 54 تعبّوا</div></div>}
    {t > V.ytl3 - 0.1 && kp.map(([n, v], i) => (
      <div key={n} className="obj" style={{ transform: `translate3d(${stand((i - 1) * 330, -160, 520).join('px,')}px) translate(-50%,-50%) translateY(${(1 - kpiK(i)) * 300}px) scale(${kpiK(i)})`, opacity: 1 - p(t, V.shahr - 0.2, 0.25) }}>
        <div className="kpi3"><small>{n}</small><b>{v}</b>{i < 2 && <em>د.ل</em>}</div>
      </div>
    ))}
    {t > V.rsomat - 0.15 && SALES.map((v, i) => {
      const h = v * 3.4 * eOut(p(t, V.rsomat - 0.1 + i * 0.07, 0.5))
      const best = i === BEST && t > V.ahsan
      return (
        <div key={i} className="obj" style={{ transform: `translate3d(${stand((i - 2.5) * 150, 40, 0).join('px,')}px) translate(-50%,-100%)` }}>
          <div className={'bar3' + (best ? ' best' : '')} style={{ height: h }}><em>{v}</em>{best && <Crown className="crown" size={64} strokeWidth={2.6} style={{ transform: `scale(${sp(t, V.ahsan)})` }} />}</div>
          <div className="bar3-l">{MONTHS[i]}</div>
        </div>
      )
    })}
    {t > V.shahr - 0.1 && <div className="obj" style={{ transform: `translate3d(${stand(-130, 40, 620).join('px,')}px) translate(-50%,-50%) scale(${sp(t, V.shahr - 0.1)})` }}><div className="best-tag">أحسن شهر: <b>مارس</b> · 98 ألف</div></div>}
  </>
}

// ---------- scene D overlay: save + comment + blurred prompt ----------
function Ask({ t }: { t: number }) {
  if (t < V.ehfz - 0.2 || t > 19.75) return null
  const saved = t > V.ehfz + 0.35
  const w = 'تقني', typed = w.slice(0, Math.floor(clamp((t - V.teqani) / 0.3) * w.length))
  const sent = t > 17.2
  const k1 = sp(t, V.ehfz - 0.15), k2 = sp(t, V.ekteb - 0.15), k3 = sp(t, V.nb3t - 0.1)
  return (
    <div className="ask" style={{ opacity: 1 - p(t, 19.5, 0.2) }}>
      <div className="ask-row" style={{ height: lerp(96, 0, eIO(p(t, V.ekteb - 0.25, 0.3))), opacity: 1 - p(t, V.ekteb - 0.25, 0.2) }}>
        <div className={'sv' + (saved ? ' on' : '')} style={{ transform: `scale(${k1})` }}>
          <span className="ic" style={{ transform: `scale(${saved && t < V.ehfz + 0.55 ? 1.25 : 1})` }}><Bookmark size={46} strokeWidth={2.6} fill={saved ? '#facc15' : 'none'} /></span><b>{saved ? 'محفوظ' : 'احفظ'}</b>
        </div>
      </div>
      {t > V.ekteb - 0.15 && <div className={'cm' + (sent ? ' sent' : '')} style={{ transform: `translateY(${(1 - k2) * 80}px)`, opacity: p(t, V.ekteb - 0.15, 0.12) }}>
        <span className="av">أ</span><div className="tx">{sent && <small>أنت · الآن</small>}<p>{typed}{!sent && <i className="caret" />}</p></div>
        {sent ? <Heart size={36} color="#ef4444" fill="#ef4444" /> : <span className="snd"><Send size={30} /></span>}
      </div>}
      {t > V.nb3t - 0.1 && <div className="prompt" style={{ transform: `scale(${k3})` }}>
        <div className="pr-h"><Copy size={28} /> الأمر بالحرف <span>في التعليقات</span></div>
        <p className="blurred">حلل الملف المرفوع، نظّف البيانات واحذف المكرر، واعمل داشبورد فيها مؤشرات ورسومات…</p>
        <Lock className="lk" size={44} />
      </div>}
    </div>
  )
}

// ---------- scene E: the real Excel file with live formulas ----------
function Excel({ t }: { t: number }) {
  const edit = eOut(p(t, V.rohha - 0.1, 0.5))
  const cellK = t > V.mo3adalat
  const typed = '120000'.slice(0, Math.floor(clamp((t - V.mo3adalat) / 0.4) * 6))
  return (
    <Obj at={XL}>
      <div className="xwin">
        <div className="xw-title"><Logo n="excel" s={30} /><span>داشبورد_المبيعات.xlsx</span><em>Excel</em></div>
        <div className="xw-fbar"><b>C4</b><i>fx</i><span>{cellK ? (typed || '98000') : '=SUM(Data!D:D)'}</span></div>
        <div className="xw-body">
          <div className="xw-data">
            {MONTHS.map((m, i) => (
              <div key={m} className={'xr' + (i === BEST && cellK ? ' sel' : '')}><span>{m}</span><span className="n">{i === BEST ? fmt(lerp(98000, 120000, edit)) : fmt(SALES[i] * 1000)}</span></div>
            ))}
            <div className="xr tot"><span>المجموع</span><span className="n">{fmt(486000 + 22000 * edit)}</span></div>
          </div>
          <div className="xw-dash"><Dashboard t={t} t0={19.75} edit={edit} small /></div>
        </div>
      </div>
      <div className="dl" style={{ transform: `translateY(${(1 - sp(t, V.milaf - 0.1)) * -200}px)`, opacity: p(t, V.milaf - 0.1, 0.1) * (1 - p(t, 21.3, 0.2)) }}><Download size={34} /><Logo n="excel" s={36} /> داشبورد_المبيعات.xlsx</div>
    </Obj>
  )
}

// ---------- scene F: free vs Pro ----------
function Plans({ t }: { t: number }) {
  const lim = eIO(p(t, V.hd - 0.2, 0.8))
  const proK = sp(t, V.pro - 0.15)
  const inX = eOut(p(t, V.ykhdm, 0.5))
  return (
    <Obj at={PLANS}>
      <div className="plans">
        <div className="pc free" style={{ transform: `scale(${sp(t, V.majani - 0.15)})` }}>
          <b>مجاني</b>
          <p>ترفع الملف للشات<br />وياخذلك الداشبورد</p>
          <div className="meter"><small>حد يومي</small><div><i style={{ width: `${lim * 82}%` }} /></div></div>
        </div>
        <div className="pc pro" style={{ transform: `scale(${proK})`, opacity: t > V.pro - 0.16 ? 1 : 0 }}>
          <b>Pro</b>
          <div className="mini" style={{ opacity: 0.4 + inX * 0.6 }}>
            <div className="mini-x"><Logo n="excel" s={26} /><i /><i /><i /></div>
            <div className="mini-b"><div className="mini-g">{Array.from({ length: 12 }).map((_, i) => <i key={i} />)}</div><div className="mini-p" style={{ width: `${inX * 42}%` }}><Logo n="claude_color" s={24} /></div></div>
          </div>
          <p>كلود <span>جوا إكسل</span> نفسه</p>
        </div>
      </div>
    </Obj>
  )
}

// ---------- captions ----------
const Hl = ({ t, t0, c = 'g', children }: { t: number; t0: number; c?: string; children: any }) => (
  <span className={'hl ' + c} style={{ backgroundSize: `${eOut(p(t, t0, 0.3)) * 100}% 78%`, opacity: p(t, t0 - 0.3, 0.15) }}>{children}</span>
)
const Words = ({ t, t0, text, step = 0.09 }: { t: number; t0: number; text: string; step?: number }) => (
  <>{text.split(' ').map((w, i) => { const k = eOut(p(t, t0 + i * step, 0.28)); return <span key={i} className="w" style={{ opacity: k, filter: `blur(${(1 - k) * 10}px)`, transform: `translateY(${(1 - k) * 22}px)` }}>{w}{' '}</span> })}</>
)
const Out = (t: number, t1: number) => { const k = p(t, t1, 0.18); return { opacity: 1 - k, filter: `blur(${k * 10}px)` } }
type Cap = [number, number, (t: number) => any, string?]
const CAPS: Cap[] = [
  [-1, 1.4, (t) => <><div className="l2">عندك ملف إكسل</div><div className="l2"><span className="hl r" style={{ backgroundSize: `${eOut(p(t, V.fawda - 0.1, 0.3)) * 100}% 78%` }}>فوضى؟</span></div></>],
  [1.4, 3.42, (t) => <div className="l2"><Words t={t} t0={V.claude - 0.05} text="كلود يرجعهولك" /> <Hl t={t} t0={V.haki}>هكي</Hl></div>],
  [3.42, 4.25, (t) => <div className="stamp" style={{ transform: `rotate(-4deg) scale(${lerp(1.8, 1, eOut(p(t, V.majan - 0.1, 0.18)))})`, opacity: p(t, V.majan - 0.1, 0.08) }}>ومجاناً!</div>],
  [4.3, 6.7, (t) => <div className="l2"><Words t={t} t0={V.irfa - 0.05} text="ارفع الملف في" /> <Hl t={t} t0={V.chat}>شات كلود</Hl></div>],
  [6.7, 8.15, (t) => <div className="l2"><Words t={t} t0={V.qolo - 0.05} text="وقوله:" /> <Hl t={t} t0={V.dash} c="y">ديرلي داشبورد</Hl></div>],
  [8.2, 9.45, (t) => <div className="l2"><Words t={t} t0={V.yqra} text="يقرا كل" /> <Hl t={t} t0={V.sfof}>الصفوف</Hl></div>, 'dark'],
  [9.45, 11.35, (t) => <div className="l2"><Words t={t} t0={V.yslh - 0.05} text="يصلح" /> <Hl t={t} t0={V.mkrr} c="y">المكرر</Hl> <Words t={t} t0={10.45} text="و" /><Hl t={t} t0={V.fadi} c="r">الفاضي</Hl></div>, 'dark'],
  [11.35, 13.75, (t) => <div className="l2"><Words t={t} t0={V.ytl3 - 0.05} text="أرقامك المهمة" /> <Words t={t} t0={V.rsomat - 0.1} text="والرسومات" /></div>, 'dark'],
  [13.75, 15.2, (t) => <div className="l2"><Words t={t} t0={V.ahsan - 0.05} text="وأحسن" /> <Hl t={t} t0={V.shahr} c="y">شهر عندك</Hl></div>, 'dark'],
  [15.25, 16.25, (t) => <div className="l2"><Hl t={t} t0={V.ehfz} c="y">احفظ</Hl> <Words t={t} t0={V.ehfz + 0.2} text="الفيديو" /></div>],
  [16.25, 17.95, (t) => <div className="l2"><Words t={t} t0={V.ekteb - 0.05} text="واكتب" /> <Hl t={t} t0={V.teqani}>«تقني»</Hl></div>],
  [17.95, 19.6, (t) => <div className="l2"><Words t={t} t0={V.nb3t - 0.05} text="ونبعتلك الأمر" /> <Hl t={t} t0={V.harf} c="y">بالحرف</Hl></div>],
  [19.6, 22.0, (t) => <div className="l2"><Words t={t} t0={V.milaf - 0.05} text="يرجعلك" /> <Hl t={t} t0={V.haqiqi - 0.3}>إكسل حقيقي</Hl></div>],
  [22.0, 23.9, (t) => <div className="l2"><Words t={t} t0={V.mo3adalat - 0.05} text="بمعادلات" /> <Hl t={t} t0={V.rohha}>تتحدث بروحها</Hl></div>],
  [23.95, 26.2, (t) => <div className="l2"><Words t={t} t0={V.majani - 0.05} text="المجاني فيه" /> <Hl t={t} t0={V.hd} c="r">حد يومي</Hl></div>],
  [26.2, 28.8, (t) => <div className="l2"><Words t={t} t0={V.pro - 0.1} text="وبـ Pro" /> <Hl t={t} t0={V.jowa - 0.2}>جوا إكسل</Hl></div>],
  [28.8, 99, (t) => <div className="l2"><Words t={t} t0={V.tabe3 - 0.05} text="تابع" /> <Hl t={t} t0={V.tabe3 + 0.4}>تقني</Hl></div>],
]
function Hud({ t }: { t: number }) {
  return <div className="hud">{CAPS.map(([a, b, f, cls], i) => t > a && t < b && <div key={i} className={'cap' + (cls ? ' ' + cls : '')} style={Out(t, b - 0.18)}>{f(t)}</div>)}</div>
}
// before/after preview in the hook so the result is on screen from frame 0
function Preview({ t }: { t: number }) {
  if (t > V.haki + 0.1) return null
  return (
    <div className="preview" style={{ opacity: 1 - p(t, V.haki - 0.1, 0.15), transform: `scale(${lerp(0.94, 1.04, (Math.sin(t * 6) + 1) / 2)})` }}>
      <span>بعد</span>
      <div className="pv"><div className="pv-k"><i /><i /><i /></div><div className="pv-b">{SALES.map((v, i) => <i key={i} style={{ height: v * 0.5, background: i === BEST ? '#f59e0b' : '#22c55e' }} />)}</div></div>
    </div>
  )
}
function SettingsTip({ t }: { t: number }) {
  if (t < 20.6 || t > 23.9) return null
  return <div className="tip" style={{ opacity: p(t, 20.6, 0.25) * (1 - p(t, 23.7, 0.2)), transform: `translateY(${(1 - eOut(p(t, 20.6, 0.3))) * 40}px)` }}><Settings size={32} /> ما طلعلكش ملف؟ فعّل <b>Settings › Capabilities › Code execution</b></div>
}
function End({ t }: { t: number }) {
  const lt = t - V.tabe3
  if (lt < 0) return null
  const pressed = lt > 1.1
  return (
    <div className="endc" style={{ opacity: eOut(p(lt, 0, 0.3)), transform: `translateY(${(1 - eOut(p(lt, 0, 0.4))) * 60}px)` }}>
      <div className="brand"><img src={M + 'taqni-mark-white.svg'} className="bm" /><Logo n="tiktok_light" s={56} /><span>@teqani.ly</span></div>
      <div className={'shimmer' + (pressed ? ' done' : '')} style={{ transform: `scale(${lt > 1.0 && lt < 1.15 ? 0.94 : 1})` }}>
        {!pressed && <i style={{ transform: `rotate(${lt * 360}deg)` }} />}
        <span>{pressed ? <><Check size={40} strokeWidth={3} /> تمت المتابعة</> : 'متابعة'}</span>
      </div>
      <div className="daily" style={{ opacity: p(lt, 0.7, 0.3) }}>كل يوم أداة تفيدك</div>
    </div>
  )
}

export function Film8({ t }: { t: number }) {
  const c = cam(t)
  let sx = 0, sy = 0
  SLAMS.concat([V.haki, V.majan]).forEach((s, i) => { const u = t - s; if (u > 0 && u < 0.3) { const a = (s === V.haki ? 14 : 8) * Math.exp(-u * 13); sx += Math.sin(u * 95 + i) * a; sy += Math.cos(u * 80 + i) * a * 0.8 } })
  const flash = Math.max(1 - Math.abs(t - 8.18) / 0.13, 1 - Math.abs(t - 15.2) / 0.15, 1 - Math.abs(t - V.haki) / 0.1, 0)
  const dark = t < V.haki || (t >= 8.2 && t < 15.2)
  const inFile = t >= 8.2 && t < 15.2
  return (
    <Stage width={1080} height={1920} unframed fidelity="realistic" accent="#22c55e" greys="cool">
      {() => (
        <div className={'f8' + (dark ? ' dark' : '')}>
          <div className="vp" style={{ transform: `translate(${sx}px,${sy}px)` }}>
            <div className="world" style={{ transform: `translateZ(${-c.d}px) rotateZ(${c.roll}deg) rotateX(${c.pitch}deg) rotateY(${c.yaw}deg) translate3d(${-c.f[0]}px,${-c.f[1]}px,${-c.f[2]}px)` }}>
              {!inFile && t < 4.9 && <SceneA t={t} />}
              {!inFile && t > 15.2 && t < 20.3 && <Obj at={DASH}><div className="stage-a"><div className="dash-wrap"><Dashboard t={t} t0={14.9} /></div></div></Obj>}
              {!inFile && t > 4.2 && t < 8.2 && <Chat t={t} />}
              {inFile && <><Floor t={t} /><Standing t={t} c={c} /></>}
              {t > 19.4 && t < 24.6 && <Excel t={t} />}
              {t > 23.6 && <Plans t={t} />}
              <Character t={t} c={c} />
            </div>
          </div>
          <Preview t={t} />
          <Hud t={t} />
          <Ask t={t} />
          <SettingsTip t={t} />
          <End t={t} />
          {flash > 0 && <div className="flash" style={{ opacity: flash }} />}
          <img className="bug" src={M + 'taqni-mark-white.svg'} />
        </div>
      )}
    </Stage>
  )
}
