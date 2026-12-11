import { Stage, Phone, Spinner, Bar, Badge } from '../../../stageshow/kit'
import { Check, ArrowUp, Plus, MessageCircle, FolderOpen, Code2, Shapes, Menu, Search, SlidersHorizontal, Mic, ChevronLeft, AlertTriangle, LayoutGrid, Share, Bookmark } from 'lucide-react'
import './film16.css'
import './film19.css'
import './film20.css'
import './film22.css'
import CUES from './cues21.json'

/* ---------- time helpers: every frame is a pure function of t ---------- */
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))
const p = (t: number, t0: number, d: number) => clamp((t - t0) / d)
const eOut = (x: number) => 1 - Math.pow(1 - x, 3)
const eIO = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)
const spring = (x: number) => (x <= 0 ? 0 : 1 - Math.exp(-6 * x) * Math.cos(9 * x))
const sp = (t: number, t0: number, d = 0.55) => clamp(spring(p(t, t0, d)), 0, 1.08)
const lerp = (a: number, b: number, k: number) => a + (b - a) * k
const typed = (s: string, t: number, t0: number, d: number) => s.slice(0, Math.floor(clamp((t - t0) / d) * s.length))
const fmt = (n: number) => Math.round(n).toLocaleString('en')
const M = './assets/m0/', WX = './assets/wx/'

export const V: Record<string, number> = CUES as any
const SENT = V.mizaniya + 0.45
export const CUT = 32.5            // from here the channel's own ending (from the v3 film) takes over
export const LIGHT = V.eftah       // charcoal field → warm ivory field

/* ---------- captions: the minimal theme's "top-line", in Arabic ---------- */
type Wd = [string, number, number?]
const WORDS: Wd[][] = [
  [['جملة', 0, 1], ['وحدة…', 0.36, 1], ['وكلود', 0.82], ['يبنيلك', 1.18], ['أداة', 1.58, 3], ['تخدمك.', 1.94, 1]],
  [['الدرس', 2.56], ['الثاني', 3.04, 2], ['من', 3.32], ['كورس', 3.44, 1], ['كلود.', 3.66, 1]],
  [['مصاريف', 4.58], ['المحل', 5.22, 1], ['مكتوبة', 5.56], ['في', 5.94], ['كراسة:', 6.04, 2]],
  [['الإيجار،', 6.72, 1], ['الضي،', 7.78, 1], ['البضاعة،', 8.52, 1], ['والموظفين…', 9.54, 1]],
  [['تحسبهم', 10.46], ['بالآلة', 11.1, 2], ['كل', 11.52], ['شهر،', 11.76, 1]],
  [['ومش', 12.48], ['عارف', 12.82], ['إنك', 13.04], ['فتت', 13.22, 3], ['ميزانيتك', 13.36, 1]],
  [['إلا', 13.9], ['في', 14.04], ['الأخير.', 14.14, 2]],
  [['افتح', 15.04], ['Claude', 15.48, 3], ['واكتب:', 15.82]],
  [['«ديرلي', 16.44, 1], ['حاسبة', 16.98, 1], ['لمصاريف', 17.38, 1], ['المحل»', 17.82, 1]],
  [['بالدينار،', 18.14, 1], ['وتنبهني', 18.84], ['لو', 19.4], ['فتت', 19.5, 1], ['الميزانية.', 19.66, 1]],
  [['وشوف:', 20.48], ['يبنيهالك', 21.14, 3], ['قدامك،', 21.94, 1]],
  [['تكتب', 22.5], ['الأرقام', 23.26, 1]],
  [['والمجموع', 23.78, 1], ['ينحسب', 24.28], ['بروحه.', 24.66, 2]],
  [['تبي', 25.58], ['تزيد', 25.9], ['حاجة؟', 26.08, 1]],
  [['قوله:', 26.78], ['«زيد', 26.88, 1], ['خانة', 27.14, 1], ['للإنترنت»', 27.38, 3]],
  [['وتلقاها', 28.18], ['محفوظة', 28.82, 1], ['في', 29.26], ['Artifacts،', 29.38, 1]],
  [['حتى', 29.96], ['في', 30.34], ['المجاني.', 30.46, 3]],
  [['احفظ', 31.3, 3], ['الفيديو،', 31.64, 1]],
]
const INK = {
  dark: { plain: 'rgba(250,249,245,.62)', bold: '#faf9f5', serif: '#e08a6d', hl: 'rgba(217,119,87,.95)', hlb: '#d97757', hlc: '#ffffff' },
  light: { plain: '#6b6a64', bold: '#141413', serif: '#c6523a', hl: 'rgba(217,119,87,.30)', hlb: 'rgba(198,82,58,.75)', hlc: '#c6523a' },
}
function Captions({ t }: { t: number }) {
  const gi = WORDS.findIndex((g, i) => t >= g[0][1] - 0.08 && (i === WORDS.length - 1 || t < WORDS[i + 1][0][1] - 0.08))
  if (gi < 0) return null
  const g = WORDS[gi], next = WORDS[gi + 1]?.[0][1] ?? 99
  const out = p(t, next - 0.2, 0.12)
  const tone = t < LIGHT - 0.05 ? INK.dark : INK.light
  const active = g.reduce((a, w, i) => (t >= w[1] ? i : a), -1)
  return (
    <div className="cap22" style={{ opacity: 1 - out, filter: `blur(${out * 8}px)` }}>
      {g.map(([txt, s, lvl = 0], i) => {
        if (t < s - 0.03) return null
        const q = 1 - Math.pow(1 - clamp((t - s + 0.03) / 0.2), 3)
        const st: any = { opacity: Math.min(1, q * 1.6), filter: `blur(${((1 - q) * 0.14 * 62).toFixed(2)}px)`, transform: `translateY(${((1 - q) * 0.18 * 62).toFixed(2)}px)` }
        const ltr = /[A-Za-z]/.test(txt)
        const body = ltr ? <span dir="ltr">{txt.replace('،', '')}</span> : txt
        if (lvl === 3) {
          const hi = clamp((t - s) / 0.18)
          return (
            <span key={i} className="w hl" style={st}>
              <em style={{ background: tone.hl, boxShadow: `0 0 0 3px ${tone.hlb}`, transform: `scaleX(${0.2 + 0.8 * hi})`, opacity: hi }} />
              <b style={{ color: t < LIGHT - 0.05 ? '#fff' : tone.bold }}>{body}</b>{ltr && txt.includes('،') ? '،' : ''}
              {i === active && <u style={{ background: tone.hlc }} />}
            </span>
          )
        }
        if (lvl === 2) return <span key={i} className="w sf" style={{ ...st, color: tone.serif }}>{body}</span>
        if (lvl === 1) return <span key={i} className="w bd" style={{ ...st, color: tone.bold }}>{body}{ltr && txt.includes('،') ? '،' : ''}</span>
        return <span key={i} className="w" style={{ ...st, color: tone.plain }}>{body}</span>
      })}
    </div>
  )
}

/* ---------- camera: slow push plus a kick (zoom bump + decaying shake) on stressed words ---------- */
export const KICKS: [number, number][] = [
  [V.adat, 0.8], [V.dars + 0.48, 0.7], [V.karrasa, 0.5], [V.ijar, 0.45], [V.dhay, 0.45], [V.bdaa, 0.45], [V.khaddama, 0.45],
  [V.ala, 0.6], [V.fatit, 1], [V.akher + 0.24, 0.8], [LIGHT, 0.6], [SENT, 0.55], [V.bruha, 0.6], [V.internet, 0.8], [V.majani + 0.5, 0.8], [V.ehfz, 0.6],
]
function kick(t: number) {
  let z = 0, x = 0, y = 0
  KICKS.forEach(([s, a], i) => { const u = t - s; if (u > 0 && u < 0.5) { const d = Math.exp(-u * 9); z += 0.035 * a * d; x += Math.sin(u * 70 + i) * 9 * a * d; y += Math.cos(u * 61 + i) * 7 * a * d } })
  return { z, x, y }
}

/* ---------- the tool: shop-expenses calculator (same as in the app) ---------- */
const ROWS = [['الإيجار', 2000], ['الضي', 350], ['البضاعة', 2500], ['الموظفين', 900]] as const
const NET = 300, BUDGET = 6000
type CalcState = { build?: number; vals?: number[]; net?: number; netVal?: number; focus?: number; total?: number }
function Calc({ s }: { s: CalcState }) {
  const build = s.build ?? 1, vals = s.vals ?? ROWS.map((r) => r[1] as number), net = s.net ?? 0, netVal = s.netVal ?? 0
  const total = s.total ?? vals.reduce((a, b) => a + b, 0) + (net > 0.5 ? netVal : 0)
  const pct = total / BUDGET, over = total > BUDGET
  const row = (i: number) => clamp((build - 0.15 - i * 0.12) / 0.2)
  return (
    <div className="calc calc20">
      <div className="calc-h"><b>مصاريف الشهر</b><span className="calc-b">الميزانية <em>{fmt(BUDGET)}</em> د.ل</span></div>
      {ROWS.map(([n], i) => (
        <div key={n} className={'crow' + (s.focus === i ? ' focus' : '')} style={{ opacity: 0.2 + 0.8 * row(i) }}>
          {row(i) < 1 ? <><Bar w={60} h={9} r={4} tone={2} /><Bar w={96} h={24} r={7} tone={1} /></> : <><span className="cl">{n}</span><span className="cin" dir="ltr"><span className="cu">د.ل</span>{vals[i] ? fmt(vals[i]) : <span className="cph">0</span>}{s.focus === i && <i className="kc19" />}</span></>}
        </div>
      ))}
      <div className="crow-new" style={{ height: eOut(net) * 44, opacity: net }}>
        <div className={'crow' + (s.focus === 9 ? ' focus' : '')}><span className="cl">الإنترنت <Badge tone="accent">جديد</Badge></span><span className="cin" dir="ltr"><span className="cu">د.ل</span>{netVal ? fmt(netVal) : <span className="cph">0</span>}{s.focus === 9 && <i className="kc19" />}</span></div>
      </div>
      <div className="ctot" style={{ opacity: row(4) }}><span>المجموع</span><b>{fmt(total)} <small>د.ل</small></b></div>
      <div className="cbar" style={{ opacity: row(4) }}><i style={{ width: `${Math.min(100, pct * 100)}%`, background: over ? '#ef4444' : pct > 0.9 ? '#f59e0b' : '#16a34a' }} /></div>
      {over ? <div className="cwarn"><AlertTriangle size={14} /> فتت الميزانية بـ {fmt(total - BUDGET)} د.ل</div> : <div className="cok" style={{ opacity: row(4) }}>باقيلك {fmt(Math.max(0, BUDGET - total))} د.ل</div>}
    </div>
  )
}

/* ---------- Claude phone app (real Nov 2026 layout) ---------- */
const ArtHead = ({ title }: { title: string }) => (
  <div className="hdr19"><span className="ib"><ChevronLeft size={20} /></span><span className="grow" /><span className="ttl19">{title}</span><span className="grow" /><span className="ib"><Share size={17} /></span></div>
)
const TabBar = ({ on }: { on: number }) => (
  <div className="tabs19">
    {[['Chat', MessageCircle], ['Projects', FolderOpen], ['Code', Code2], ['Artifacts', Shapes]].map(([n, I]: any, i) => (
      <span key={n} className={'tb19' + (i === on ? ' on' : '')}>{i === on && <i className="pill" />}<I size={19} strokeWidth={2} />{n}</span>
    ))}
  </div>
)
const Star = ({ s = 18 }: { s?: number }) => <img className="star19" src={M + 'claude_color.svg'} style={{ width: s, height: s }} />
const Composer = ({ children, empty, sendOn, press }: { children?: any; empty?: boolean; sendOn?: boolean; press?: boolean }) => (
  <div className="cmp19">
    <div className="line">{empty ? <span className="ph">اكتب لكلود…</span> : children}</div>
    <div className="bar"><Plus size={17} /><SlidersHorizontal size={16} /><span className="grow" /><Mic size={16} /><span className={'send' + (sendOn ? '' : ' off')} style={{ transform: `scale(${press ? 0.84 : 1})` }}><ArrowUp size={15} color="#fff" strokeWidth={2.6} /></span></div>
  </div>
)
const P0 = 'ديرلي حاسبة لمصاريف المحل'
const CH: [string, string, number][] = [['بالدينار', 'g', V.dinar], ['⚠ تنبيه لو فتت الميزانية', 'r', V.tnabbih]]
const TYPE_STARTS = [V.tektib - 0.05, V.tektib + 0.3, V.tektib + 0.6, V.majmu - 0.05]

function Screen({ t }: { t: number }) {
  if (t < SENT + 0.55) {
    const txt = typed(P0, t, V.dirli - 0.05, 1.0), sent = t > SENT
    return (
      <>
        <div className="top19" />
        <div className="hdr19"><span className="ib"><Menu size={19} /></span><span className="grow" /><span className="ib"><Search size={18} /></span></div>
        <div className="body19">
          {!sent ? <div className="home19"><Star s={34} /></div> : (
            <div className="th19" style={{ inset: 0 }}><div className="msgs"><div className="ub19">{P0} بالدينار، وتنبهني لو فتت الميزانية</div><div className="thk19"><Star s={16} /><Spinner size={13} /> كلود يبني الأداة…</div></div></div>
          )}
        </div>
        <Composer empty={sent || (!txt && t < V.dirli - 0.1)} sendOn={!sent && txt.length > 0} press={t > SENT - 0.12 && t < SENT}>
          <span>{txt}</span>{!sent && t > V.dirli - 0.1 && txt.length < P0.length && <i className="kc19" />}
          {!sent && <div className="chips20">{CH.map(([n, c, c0]) => t > c0 - 0.1 && <span key={n} className={'chip20 ' + c} style={{ transform: `scale(${clamp(sp(t, c0 - 0.1, 0.45), 0, 1.06)})` }}>{n}</span>)}</div>}
        </Composer>
        <TabBar on={0} />
      </>
    )
  }
  if (t < V.mahfuza - 0.2) {
    const build = clamp((t - (SENT + 0.55)) / 0.8)
    const vals = ROWS.map((r, i) => (t > TYPE_STARTS[i] + 0.3 ? (r[1] as number) : Number(String(r[1]).slice(0, Math.floor(clamp((t - TYPE_STARTS[i]) / 0.3) * String(r[1]).length)) || 0)))
    const focus = TYPE_STARTS.findIndex((s0) => t > s0 && t < s0 + 0.36)
    const net = eOut(p(t, V.internet - 0.1, 0.35)), netVal = t > V.internet + 0.3 ? NET : t > V.internet + 0.15 ? 30 : 0
    const req = sp(t, V.qullah - 0.1, 0.5), reqOut = p(t, V.internet + 0.15, 0.3)
    return (
      <>
        <div className="top19" />
        <ArtHead title="حاسبة مصاريف المحل" />
        <div className="art20"><Calc s={{ build, vals, net, netVal, focus: focus >= 0 ? focus : t > V.internet + 0.1 && t < V.internet + 0.4 ? 9 : undefined }} /></div>
        {t > V.qullah - 0.2 && (
          <div className="req20" style={{ transform: `translateY(${(1 - clamp(req)) * 60}px)`, opacity: clamp(req * 2) * (1 - reqOut) }}>
            <Composer sendOn press={t > V.internet - 0.05 && t < V.internet + 0.08}><span>{typed('زيد خانة للإنترنت', t, V.zid - 0.1, 0.6)}</span></Composer>
          </div>
        )}
      </>
    )
  }
  const sv = sp(t, V.mahfuza - 0.05, 0.5)
  return (
    <>
      <div className="top19" />
      <div className="hdr19"><span className="ib"><Menu size={19} /></span><span className="grow" /><b style={{ font: '700 16px In' }}>Artifacts</b><span className="grow" /><span className="ib"><Search size={18} /></span></div>
      <div className="body19">
        <div className="list19">
          <div className="file19 on20" style={{ transform: `translateY(${(1 - clamp(sv)) * -30}px) scale(${lerp(0.92, 1, clamp(sv))})`, opacity: clamp(sv * 2) }}>
            <span className="fi a20"><LayoutGrid size={16} /></span><span className="fn">حاسبة مصاريف المحل</span>{t > V.mahfuza && <Badge tone="success" icon={<Check size={10} />}>محفوظة</Badge>}
          </div>
          {[110, 80, 130].map((w, i) => <div key={i} className="file19 ghost20"><span className="fi g20" /><Bar w={w} h={8} r={4} tone={2} /></div>)}
        </div>
      </div>
      <TabBar on={3} />
    </>
  )
}

/* phone camera on the ivory field (same framing as the real-app close-ups) */
const PW = 290, PZ = 2.15, PH = Math.round(PW * 852 / 393), PY = 560
const onPh = (x: number, y: number) => [540 - (PW * PZ) / 2 + x * PZ, PY + y * PZ]
const MID = [540, PY + (PH * PZ) / 2], TOPF = onPh(PW / 2, 230), CMPF = onPh(PW / 2, PH - 150), LISTF = onPh(PW / 2, 200)
type K = { t: number; s: number; f: number[] }
const KEYS: K[] = [
  { t: -1, s: 1.0, f: MID }, { t: V.ekteb + 0.2, s: 1.0, f: MID }, { t: V.dirli - 0.1, s: 1.7, f: CMPF },
  { t: SENT + 0.3, s: 1.7, f: CMPF }, { t: V.shuf + 0.1, s: 1.22, f: TOPF },
  { t: V.qullah - 0.3, s: 1.22, f: TOPF }, { t: V.qullah + 0.2, s: 1.12, f: MID },
  { t: V.mahfuza - 0.3, s: 1.12, f: MID }, { t: V.mahfuza + 0.3, s: 1.3, f: LISTF },
  { t: V.ehfz - 0.2, s: 1.3, f: LISTF }, { t: V.ehfz + 0.4, s: 1.0, f: MID }, { t: 99, s: 1.0, f: MID },
]
const AT = [540, 1240]
function cam(t: number) {
  let i = 0; while (i < KEYS.length - 2 && t >= KEYS[i + 1].t) i++
  const a = KEYS[i], b = KEYS[i + 1], k = eIO(p(t, a.t, b.t - a.t))
  return { s: lerp(a.s, b.s, k), f: [lerp(a.f[0], b.f[0], k), lerp(a.f[1], b.f[1], k)] }
}

/* ---------- dark part: the problem, told with icons ---------- */
const Ico = ({ n, x, y, w, k = 1, rot = 0, cls = '', style = {} }: any) => k <= 0.001 ? null : (
  <img className={'ico22 ' + cls} src={WX + n + '.webp'} style={{ left: x - w / 2, top: y - w / 2, width: w, height: w, transform: `scale(${k}) rotate(${rot}deg)`, opacity: clamp(k * 1.5), ...style }} />
)
const TILES: [string, string, number, string, number, number][] = [
  ['shop', 'الإيجار', 2000, 'ijar', 760, 900], ['power', 'الضي', 350, 'dhay', 320, 900],
  ['goods', 'البضاعة', 2500, 'bdaa', 760, 1290], ['staff', 'الموظفين', 900, 'khaddama', 320, 1290],
]
const ADDER = [540, 1080]

function Hook({ t }: { t: number }) {
  // the finished tool on screen from frame 0: one sentence above it, the numbers filling in, the total adding itself up
  const out = eIO(p(t, V.dars - 0.3, 0.3))
  const total = Math.round(lerp(2000, 5750, eOut(p(t, 0, 1.5))) / 10) * 10
  const tilt = Math.sin(t * 0.9) * 3 - 2, z = 2.3 + t * 0.03
  const badge = sp(t, V.tkhdm ?? 1.94, 0.45)
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: 1 - out, filter: `blur(${out * 14}px)`, transform: `translateY(${-out * 220}px)` }}>
      <div className="glow" style={{ left: 40, top: 560, width: 1000, height: 1000 }} />
      <div className="pill22" style={{ top: 560 }}>
        <img className="star" src={M + 'claude_color.svg'} style={{ transform: `rotate(${t * 140 + (t > V.wklod ? (t - V.wklod) * 200 : 0)}deg)` }} />
        <span>{P0}</span>
        <span className="snd" style={{ transform: `scale(${t > 0.7 && t < 0.84 ? 0.86 : 1})` }}><ArrowUp size={30} color="#fff" strokeWidth={2.8} /></span>
      </div>
      <div className="hero22" style={{ transform: `translateX(-50%) perspective(1600px) rotateY(${tilt}deg) rotateX(4deg) scale(${z})` }}>
        <div className="card22">
          <div className="ah"><LayoutGrid size={14} color="#d97757" />حاسبة مصاريف المحل<span className="tag">Artifact{t > 1.94 && <Check size={11} color="#16a34a" style={{ transform: `scale(${clamp(badge, 0, 1.1)})` }} />}</span></div>
          <Calc s={{ build: 1, total }} />
        </div>
      </div>
    </div>
  )
}

function Lesson({ t }: { t: number }) {
  const a = V.dars + 0.02, b = V.masarif - 0.42
  if (t < a - 0.05 || t > b + 0.35) return null
  const inK = eOut(p(t, a, 0.3)), out = eIO(p(t, b, 0.25))
  const roll = eIO(p(t, V.dars + 0.4, 0.3))          // 01 → 02 on «الثاني»
  const chip = sp(t, V.kors - 0.05, 0.5)
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: inK * (1 - out), filter: `blur(${(1 - inK) * 12 + out * 12}px)`, transform: `scale(${lerp(0.92, 1, inK) + out * 0.12})` }}>
      <div className="glow" style={{ left: 90, top: 470, width: 900, height: 900 }} />
      <div className="lbl22" style={{ top: 520 }}><span className="mono22" style={{ fontSize: 34, color: 'rgba(250,249,245,.5)' }}>LESSON</span></div>
      <div className="big02" style={{ top: 600 }}>
        <span className="slot"><span>0</span></span>
        <span className="slot"><span style={{ transform: `translateY(${-roll}em)` }}>1<br />2</span></span>
      </div>
      <div className="lbl22" style={{ top: 1180, transform: `scale(${clamp(chip, 0, 1.08)})`, opacity: clamp(chip * 2) }}>
        <span className="chip22 clay"><img src={M + 'claude_color.svg'} style={{ width: 46, height: 46, filter: 'brightness(0) invert(1)' }} />كورس كلود</span>
      </div>
      <div className="lbl22" style={{ top: 1330, opacity: clamp(chip * 2) }}>
        <span className="chip22 ink" style={{ font: '600 32px Kf', padding: '10px 24px', opacity: 0.85 }}><Check size={28} color="#16a34a" /> الدرس 01</span>
      </div>
    </div>
  )
}

function Problem({ t }: { t: number }) {
  const a = V.masarif - 0.08
  if (t < a - 0.05 || t > V.eftah + 0.5) return null
  const nb = sp(t, a, 0.6)
  // notebook: centre stage, then it becomes the header tag of the list
  const toTag = eIO(p(t, V.ijar - 0.35, 0.4))
  const nbX = lerp(540, 540, toTag), nbY = lerp(1000, 620, toTag), nbW = lerp(560, 170, toTag)
  const nbRot = lerp(-6, 0, toTag) + (t > V.karrasa ? Math.exp(-(t - V.karrasa) * 6) * 8 * Math.sin((t - V.karrasa) * 18) : 0)
  const collect = eIO(p(t, V.tehsib - 0.1, 0.45))           // the four tiles fly into the adding machine
  const adder = sp(t, V.tehsib + 0.12, 0.55)
  const meterOn = eOut(p(t, V.matadri - 0.2, 0.35))
  const machineOut = eIO(p(t, V.matadri - 0.3, 0.35))
  const gone = eIO(p(t, V.eftah - 0.25, 0.3))
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: 1 - gone }}>
      <div className="glow" style={{ left: 40, top: 560, width: 1000, height: 1000 }} />
      {/* notebook → tag */}
      <div style={{ opacity: 1 - collect }}>
        <Ico n="notebook" x={nbX} y={nbY} w={nbW} k={clamp(nb, 0, 1.08)} rot={nbRot} />
        {toTag > 0.05 && <div className="lbl22" style={{ top: 590, opacity: toTag, direction: 'rtl' }}><span style={{ display: 'inline-block', width: 220 }} /><span className="chip22 ink" style={{ font: '700 36px Kf', padding: '10px 26px', marginRight: 10 }}>مصاريف المحل</span></div>}
        {t < V.ijar && t > V.karrasa - 0.1 && <div className="lbl22" style={{ top: 1330, transform: `scale(${clamp(sp(t, V.karrasa - 0.1, 0.45), 0, 1.08)})` }}><span className="chip22 ivory">كراسة المحل</span></div>}
      </div>
      {/* four expense tiles, each on its word */}
      {TILES.map(([n, label, amt, cue, x, y], i) => {
        const k = sp(t, V[cue] - 0.12, 0.5)
        if (k <= 0) return null
        const tx = lerp(x, ADDER[0], collect), ty = lerp(y, ADDER[1] - 40, collect), sc = lerp(clamp(k, 0, 1.08), 0.08, collect)
        return (
          <div key={n} className="tile22" style={{ left: tx, top: ty, transform: `scale(${sc}) rotate(${(1 - clamp(k)) * (i % 2 ? 8 : -8)}deg)`, opacity: clamp(k * 2) * (1 - p(collect, 0.7, 0.3)) }}>
            <img src={WX + n + '.webp'} />
            <span className="tl">{label}</span>
            <span className="ta">{fmt(amt)} <span style={{ fontFamily: 'Kf' }}>د.ل</span></span>
          </div>
        )
      })}
      {/* the adding machine and its paper tape, then a calendar turning months */}
      <div style={{ opacity: 1 - machineOut, transform: `translateY(${-machineOut * 120}px)` }}>
        {adder > 0 && (() => {
          const tapeH = 40 + eOut(p(t, V.ala - 0.05, 0.9)) * 300
          const lines = ROWS.filter((_, i) => t > V.ala + i * 0.18)
          return (
            <>
              <div className="tape22" style={{ left: ADDER[0], top: ADDER[1] - 250 - tapeH, height: tapeH, opacity: clamp(adder) }}>
                {lines.map(([n, v]) => <div key={n} className="tr"><i>+</i>{fmt(v as number)}</div>)}
              </div>
              <Ico n="adder" x={ADDER[0]} y={ADDER[1]} w={560} k={clamp(adder, 0, 1.08)} rot={t > V.ala ? Math.sin((t - V.ala) * 40) * 1.2 * Math.exp(-(t - V.ala) * 3) : 0} />
            </>
          )
        })()}
        {t > V.kul - 0.1 && (() => {
          const k = sp(t, V.kul - 0.1, 0.5), m = ['نوفمبر', 'ديسمبر', 'يناير', 'فبراير'][Math.min(3, Math.floor(Math.max(0, t - V.kul) / 0.22))]
          return (
            <>
              <Ico n="calendar" x={850} y={1330} w={250} k={clamp(k, 0, 1.08)} rot={8} />
              <div style={{ position: 'absolute', left: 850, top: 1470, transform: `translateX(-50%) scale(${clamp(k, 0, 1)})` }}><span className="chip22 ink" style={{ font: '700 34px Kf', padding: '8px 22px' }}>{m}</span></div>
            </>
          )
        })()}
      </div>
      {/* the budget meter: it only shows red at the very end */}
      {meterOn > 0 && <Meter t={t} k={meterOn} />}
    </div>
  )
}

function Meter({ t, k }: { t: number; k: number }) {
  const grow = eIO(p(t, V.matadri, V.fatit - V.matadri + 0.15))
  const total = lerp(0, 6050, grow)
  const over = total > BUDGET
  const frac = total / 6400
  const lim = BUDGET / 6400
  const warn = sp(t, V.fatit + 0.05, 0.5), stamp = sp(t, V.akher + 0.2, 0.45)
  const W = 860
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: k, transform: `translateY(${(1 - k) * 80}px)` }}>
      <div className="num22" style={{ top: 700, color: over ? '#ff6b6b' : '#faf9f5' }}>{fmt(total)}<small>د.ل</small></div>
      <div className="meter22">
        <div className="fill" style={{ width: W * Math.min(1, frac), background: over ? '#e5484d' : frac > lim * 0.9 ? '#f59e0b' : '#22c55e' }} />
        <div className="lim" style={{ left: W * (1 - lim) }} />
        <div className="liml" style={{ left: W * (1 - lim) }}>الميزانية <span className="mono22" style={{ font: '700 32px In' }}>6,000</span></div>
      </div>
      <Ico n="warn" x={175} y={1285} w={240} k={clamp(warn, 0, 1.1)} rot={-8} />
      {stamp > 0 && <div className="lbl22" style={{ top: 1250, paddingLeft: 260, transform: `scale(${lerp(1.6, 1, clamp(stamp))}) rotate(-3deg)`, opacity: clamp(stamp * 2) }}><span className="chip22 red">فوق الميزانية بـ <span className="mono">50</span> د.ل</span></div>}
    </div>
  )
}

/* ---------- light part: the same tool, made in the Claude app ---------- */
function Light({ t }: { t: number }) {
  if (t < LIGHT - 0.2) return null
  const r = eIO(p(t, LIGHT - 0.06, 0.5)) * 1800
  const c = cam(t), kk = kick(t)
  const rise = eOut(p(t, LIGHT + 0.05, 0.6))
  const endFade = eIO(p(t, CUT - 0.42, 0.34))
  // satellites: icons that come from the world into the phone
  const coins = sp(t, V.majmu + 0.1, 0.5) * (1 - p(t, V.tbi - 0.3, 0.3))
  const router = p(t, V.internet - 0.75, 0.7), rIn = eIO(router), rOut = p(t, V.internet + 0.05, 0.3)
  const free = sp(t, V.majani + 0.45, 0.5) * (1 - p(t, V.ehfz - 0.25, 0.2))
  const sv = sp(t, V.ehfz - 0.1, 0.5), saved = t > V.video
  return (
    <div className="iris" style={{ clipPath: `circle(${r}px at 540px 1000px)` }}>
      <div className="dots lt" style={{ transform: `translate(${(t * 9) % 46}px, ${(t * 5) % 46}px)` }} />
      <div style={{ position: 'absolute', inset: 0, transform: `translate(${kk.x}px,${kk.y}px) scale(${1 + kk.z})`, transformOrigin: '540px 1100px', opacity: 1 - endFade }}>
        <div style={{ position: 'absolute', inset: 0, transformOrigin: '0 0', transform: `translate(${AT[0]}px,${AT[1]}px) scale(${c.s}) translate(${-c.f[0]}px,${-c.f[1]}px)` }}>
          <div className="ph19" style={{ top: PY, transform: `translateX(-50%) translateY(${(1 - rise) * 900 + Math.sin(t * 1.3) * 5}px) rotate(${Math.sin(t * 0.9) * 0.5}deg)` }}>
            <div style={{ zoom: PZ }}><Phone width={PW} time="9:41"><div className="app19"><Screen t={t} /></div></Phone></div>
          </div>
        </div>
        {coins > 0 && <Ico n="coins" cls="lt" x={150} y={1500} w={260} k={clamp(coins, 0, 1.08)} rot={-10} />}
        {router > 0 && rOut < 1 && <Ico n="router" cls="lt" x={lerp(-160, 170, rIn)} y={lerp(1600, 1120, rIn)} w={lerp(300, 200, rIn)} k={1 - rOut} rot={lerp(-25, -6, rIn)} />}
        {free > 0 && <div style={{ position: 'absolute', left: 120, top: 1440, transform: `scale(${clamp(free, 0, 1.08)}) rotate(-4deg)`, transformOrigin: '0 50%', opacity: clamp(free * 2) }}><span className="chip22 green" style={{ font: '800 58px Kf', padding: '18px 40px' }}><Check size={52} strokeWidth={3.2} /> حتى في المجاني</span></div>}
        {sv > 0 && <div className={'save22' + (saved ? ' on' : '')} style={{ transform: `translateX(-50%) scale(${clamp(sv, 0, 1.08) * (t > V.video - 0.12 && t < V.video ? 0.92 : 1)})` }}><Bookmark size={56} strokeWidth={2.6} fill={saved ? '#fff' : 'none'} />{saved ? 'محفوظ' : 'احفظ'}</div>}
      </div>
      <div className="topfade" style={{ opacity: 1 - endFade }} />
    </div>
  )
}

export function Film22({ t }: { t: number }) {
  const kk = kick(t)
  const dark = t < LIGHT + 0.6
  return (
    <Stage width={1080} height={1920} unframed fidelity="realistic" accent="#d97757" greys="warm">
      {() => (
        <div className="f22">
          {dark && (
            <div className="field dark">
              <div className="dots" style={{ transform: `translate(${(t * 9) % 46}px, ${(t * 5) % 46}px)` }} />
              <div style={{ position: 'absolute', inset: 0, transform: `translate(${kk.x}px,${kk.y}px) scale(${1 + kk.z + t * 0.002})`, transformOrigin: '540px 1000px' }}>
                {t < V.dars + 0.3 && <Hook t={t} />}
                <Lesson t={t} />
                <Problem t={t} />
                {t > LIGHT - 0.35 && t < LIGHT + 0.5 && (
                  <img src={M + 'claude_color.svg'} style={{ position: 'absolute', left: 540 - 90, top: 1000 - 90, width: 180, height: 180, transform: `scale(${sp(t, LIGHT - 0.35, 0.4) * (1 + eIO(p(t, LIGHT - 0.05, 0.45)) * 6)}) rotate(${(t - LIGHT) * 200}deg)`, opacity: 1 - p(t, LIGHT + 0.25, 0.2) }} />
                )}
              </div>
              <div className="vig" />
            </div>
          )}
          <Light t={t} />
          {t > CUT - 0.45 && <div className="field lite" style={{ opacity: eIO(p(t, CUT - 0.42, 0.34)) }} />}
          <Captions t={t} />
          <img className="bug22" src={M + 'taqni-mark-white.svg'} style={{ filter: t < LIGHT + 0.2 ? 'none' : 'invert(1)' }} />
        </div>
      )}
    </Stage>
  )
}
