import { Stage, Phone, Spinner, Bar, Badge } from '../../../stageshow/kit'
import { Bookmark, Check, ArrowUp, Plus, Lock, MessageCircle, FolderOpen, Code2, Shapes, Menu, Search, SlidersHorizontal, Mic, ChevronLeft, AlertTriangle, LayoutGrid, Share } from 'lucide-react'
import { Stick, SHOP, Pose } from './stick'
import './film11.css'
import './film14.css'
import './film16.css'
import './film19.css'
import './film20.css'
import './film21.css'

const HL = (window as any).HL
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))
const p = (t: number, t0: number, d: number) => clamp((t - t0) / d)
const eOut = (x: number) => 1 - Math.pow(1 - x, 3)
const eIO = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)
const spring = (x: number) => (x <= 0 ? 0 : 1 - Math.exp(-6 * x) * Math.cos(9 * x))
const sp = (t: number, t0: number, d = 0.55) => clamp(spring(p(t, t0, d)), 0, 1.06)
const bounce = (x: number) => { if (x <= 0) return 0; if (x >= 1) return 1; const n = 7.5625, d = 2.75; if (x < 1 / d) return n * x * x; if (x < 2 / d) return n * (x -= 1.5 / d) * x + 0.75; if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + 0.9375; return n * (x -= 2.625 / d) * x + 0.984375 }
const lerp = (a: number, b: number, k: number) => a + (b - a) * k
const typed = (s: string, t: number, t0: number, d: number) => s.slice(0, Math.floor(clamp((t - t0) / d) * s.length))
const fmt = (n: number) => Math.round(n).toLocaleString('en')
const M = './assets/m0/'

/* ---------- voice cues: word starts measured with Whisper (cues21.json) ---------- */
import CUES from './cues24e.json'
export const V: Record<string, number> = CUES as any
export const DUR21 = V.end + 1.3
const SENT = V.mizaniya + 0.45

/* ---------- phone + camera ---------- */
const PW = 290, PZ = 2.15, PH = Math.round(PW * 852 / 393), PY = 560
const onPh = (x: number, y: number) => [540 - (PW * PZ) / 2 + x * PZ, PY + y * PZ]
const MID = [540, PY + (PH * PZ) / 2], TOPF = onPh(PW / 2, 230), CMPF = onPh(PW / 2, PH - 150), LISTF = onPh(PW / 2, 200)
type K = { t: number; s: number; f: number[] }
const KEYS: K[] = [
  { t: -1, s: 1.25, f: TOPF }, { t: V.dars - 0.2, s: 1.25, f: TOPF }, { t: V.masarif - 0.3, s: 1.0, f: MID },
  { t: V.eftah - 0.3, s: 1.0, f: MID }, { t: V.ekteb + 0.2, s: 1.7, f: CMPF },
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

/* ---------- stickman: the shop owner ---------- */
const blinkAt = (t: number, seed = 0) => { const u = (t + seed) % 3.1; return u < 0.12 ? 1 - Math.abs(u - 0.06) / 0.06 : 0 }
const DL = [-131, 220], DR = [131, 220]
const mixH = (a: number[] | undefined, b: number[] | undefined, k: number, def: number[]) => { const A = a || def, B = b || def; return [lerp(A[0], B[0], k), lerp(A[1], B[1], k)] }
type Beat = [number, any]
function act(t: number, beats: Beat[], seed = 0): Pose {
  let i = 0; while (i < beats.length - 1 && t >= beats[i + 1][0]) i++
  const [t0, B] = beats[i], A = i > 0 ? beats[i - 1][1] : B, k = i > 0 ? eOut(p(t, t0, 0.35)) : 1
  const num = (key: string) => lerp(A[key] ?? 0, B[key] ?? 0, k)
  return { breath: t * 2.4 + seed, blink: blinkAt(t, seed), face: B.face ?? 1, look: num('look'), lookY: num('lookY'), brow: num('brow'), sad: num('sad'), mouth: num('mouth'), open: num('open'), tilt: num('tilt'),
    headY: num('headY') + (B.nod ? Math.sin(t * 14) * 6 : 0), laugh: !!B.laugh && k > 0.5, hands: { l: mixH(A.hands?.l, B.hands?.l, k, DL), r: mixH(A.hands?.r, B.hands?.r, k, DR) }, showH: B.showH } as Pose
}
const POINT = { r: [300, -170] }, BOTH = { l: [-230, 60], r: [240, 60] }
const BEATS: Beat[] = [
  [-1, { look: 0.8, lookY: -0.5, laugh: true, mouth: 1, hands: POINT, showH: { r: true } }],
  [V.masarif - 0.1, { look: 0.95, lookY: -0.2, mouth: 0.2, brow: 0.6, hands: { r: [250, -20] }, showH: { r: true } }],
  [V.tehsib - 0.1, { look: 0.95, lookY: -0.1, mouth: -0.3, brow: 0.9, tilt: -0.06, hands: { l: [-150, 40], r: [250, 10] }, showH: { l: true, r: true } }],
  [V.fatit - 0.1, { look: 0.6, lookY: -0.5, sad: 1, open: 0.8, brow: 1.3, tilt: -0.1, hands: BOTH, showH: { l: true, r: true } }],
  [V.eftah - 0.1, { look: 0.9, lookY: -0.6, mouth: 0.6, hands: POINT, showH: { r: true } }],
  [V.dinar - 0.1, { look: 0.9, lookY: -0.6, mouth: 1, hands: BOTH, showH: { l: true, r: true } }],
  [V.tnabbih - 0.1, { look: 0.9, lookY: -0.6, mouth: 0.6, brow: 0.9, hands: POINT, showH: { r: true } }],
  [V.bruha - 0.1, { look: 0.8, lookY: -0.6, laugh: true, mouth: 1.1, hands: BOTH, showH: { l: true, r: true } }],
  [V.qullah - 0.15, { look: 0.9, lookY: -0.6, mouth: 0.4, hands: POINT, showH: { r: true } }],
  [V.internet + 0.6, { look: 0.8, lookY: -0.6, sad: 0.6, open: 0.5, brow: 1, tilt: -0.08 }],
  [V.talgaha, { look: 0.9, lookY: -0.4, laugh: true, mouth: 1, nod: true, hands: POINT, showH: { r: true } }],
]

/* ---------- the tool: shop expenses calculator, as a full-screen artifact ---------- */
const ROWS = [['الإيجار', 2000], ['الضي', 350], ['البضاعة', 2500], ['الموظفين', 900]] as const
const NET = 300, BUDGET = 6000
type CalcState = { build?: number; vals?: number[]; net?: number; netVal?: number; focus?: number }
function Calc({ s }: { s: CalcState }) {
  const build = s.build ?? 1, vals = s.vals ?? ROWS.map((r) => r[1] as number), net = s.net ?? 0, netVal = s.netVal ?? 0
  const total = vals.reduce((a, b) => a + b, 0) + (net > 0.5 ? netVal : 0)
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
const ArtHead = ({ title }: { title: string }) => (
  <div className="hdr19"><span className="ib"><ChevronLeft size={20} /></span><span className="grow" /><span className="ttl19">{title}</span><span className="grow" /><span className="ib"><Share size={17} /></span></div>
)

/* ---------- app chrome ---------- */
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

function Screen({ t }: { t: number }) {
  // 1. hook: the finished tool, already over budget
  if (t < V.masarif - 0.35) return <><div className="top19" /><ArtHead title="حاسبة مصاريف المحل" /><div className="art20"><Calc s={{ net: 1, netVal: NET }} /></div></>
  // 2. the prompt on the chat home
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
  // 3. the tool builds, numbers typed, total by itself; 4. "add a row for the internet" → budget warning
  if (t < V.mahfuza - 0.2) {
    const build = clamp((t - (SENT + 0.55)) / 0.8)
    const tStarts = [V.tektib - 0.05, V.tektib + 0.3, V.tektib + 0.6, V.majmu - 0.05]
    const vals = ROWS.map((r, i) => (t > tStarts[i] + 0.3 ? (r[1] as number) : Number(String(r[1]).slice(0, Math.floor(clamp((t - tStarts[i]) / 0.3) * String(r[1]).length)) || 0)))
    const focus = tStarts.findIndex((s0) => t > s0 && t < s0 + 0.36)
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
  // 5. saved in the Artifacts tab, even on the free plan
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

/* ---------- Hairline: the calculator builds itself ---------- */
const HC = HL.Cam(45, 0.5, 1.6)
const BW = 44, BD = 60, BZ = 7
HL.fit(HC, [[-3, -3, 0], [BW + 3, -3, 0], [-3, BD + 3, 0], [BW + 3, BD + 3, 0], [BW / 2, BD / 2, 34]], 200, 190)
const HP = HL.proj(HC), HF = HL.facing(HC)
const BODY = HL.rings(0, 0, BW, BD, 6, 2), SCR = HL.rings(5, 5, BW - 5, 20, 2.5, 1)
const KEY = (x: number, y: number) => HL.rings(x, y, x + 8, y + 7, 1.8, 0.8)
const KEYS4 = [0, 1, 2, 3].flatMap((r) => [0, 1, 2].map((c) => ({ r, c, ring: KEY(6 + c * 11.5, 25 + r * 8.6) })))
const BPTS = [[0, 0, 0], [BW, 0, 0], [0, BD, 0], [BW, BD, 0], [0, 0, BZ + 6], [BW, BD, BZ + 6]].map(([x, y, z]) => HP(x, y, z))
const BX0 = Math.min(...BPTS.map((q: number[]) => q[0])) - 8, BX1 = Math.max(...BPTS.map((q: number[]) => q[0])) + 8, BY0 = Math.min(...BPTS.map((q: number[]) => q[1])) - 40, BY1 = Math.max(...BPTS.map((q: number[]) => q[1])) + 8
const BVW = BX1 - BX0, BVH = BY1 - BY0
const segD = (a: number[], b: number[]) => `M${a[0].toFixed(2)} ${a[1].toFixed(2)}L${b[0].toFixed(2)} ${b[1].toFixed(2)}`
const NOTE: [string, number, string][] = [['الإيجار', 2000, 'ijar'], ['الضي', 350, 'dhay'], ['البضاعة', 2500, 'bdaa'], ['الموظفين', 900, 'khaddama']]
function Problem({ t }: { t: number }) {
  const t0 = V.masarif - 0.2
  const draw = eIO(p(t, V.tehsib - 0.3, 0.5))
  const body = HL.prism(HP, HF, BODY[0], BODY[1], 0, BZ)
  const scr = HL.prism(HP, HF, SCR[0], SCR[1], BZ, BZ + 1.2)
  const nb = sp(t, t0, 0.6)
  // the calculator: keys pressed one after another while he adds up by hand
  const press = (i: number) => { const u = (t - V.ala) * 7 - i * 0.9; return u > 0 && u < 0.6 && t < V.matadri ? 1 : 0 }
  const wrong = t > V.kul + 0.2, strike = eOut(p(t, V.fatit - 0.1, 0.3)), real = t > V.fatit + 0.15
  return (
    <>
      <div className="nb21" style={{ transform: `translateY(${(1 - clamp(nb)) * 120}px) rotate(${lerp(-10, -4, clamp(nb))}deg)`, opacity: clamp(nb * 2) }}>
        <div className="nb21-h">مصاريف المحل · ديسمبر</div>
        {NOTE.map(([n, v, k], i) => { const on = t > V[k] - 0.1; return (
          <div key={n} className="nb21-r" style={{ opacity: on ? 1 : 0.0 }}><span>{n}</span><b>{on ? fmt(v) : ''}</b></div>
        ) })}
        <div className="nb21-t"><span>المجموع</span><b style={{ position: 'relative' }}>{wrong ? '5,450' : ''}{wrong && <i className="nb21-x" style={{ transform: `scaleX(${strike})` }} />}</b></div>
        {real && <div className="nb21-real" style={{ transform: `scale(${clamp(sp(t, V.fatit + 0.15, 0.4), 0, 1.05)})` }}>⚠ 6,050 د.ل</div>}
      </div>
      <svg className="hl19" viewBox={`${BX0} ${BY0} ${BVW} ${BVH}`} width={640} height={640 * BVH / BVW} style={{ left: 430, top: 1150, opacity: draw }}>
        <path className="sil" d={body.sil} /><path className="nf lo" d={body.crease} />
        <path className="sil" d={scr.sil} /><path className="nf lo" d={scr.crease} />
        {KEYS4.map((kk, i) => { const z = BZ - press(i) * 1.4, pr = HL.prism(HP, HF, kk.ring[0], kk.ring[1], z, z + 2); return <g key={i}><path className={'sil' + (press(i) ? ' acc' : '')} d={pr.sil} /><path className="nf lo" d={pr.crease} /></g> })}
      </svg>
    </>
  )
}

/* ---------- captions + HUD ---------- */
const Hl = ({ t, t0, children }: { t: number; t0: number; c?: string; children: any }) => { const k = eOut(p(t, t0, 0.25)); return (
  <span className="w" style={{ opacity: k, filter: `blur(${(1 - k) * 10}px)`, transform: `translateY(${(1 - k) * 22}px)` }}>{children}</span>
) }
const Words = ({ t, t0, text, step = 0.09 }: { t: number; t0: number; text: string; step?: number }) => (
  <>{text.split(' ').map((w, i) => { const k = eOut(p(t, t0 + i * step, 0.25)); return <span key={i} className="w" style={{ opacity: k, filter: `blur(${(1 - k) * 10}px)`, transform: `translateY(${(1 - k) * 22}px)` }}>{w}{' '}</span> })}</>
)
const Out = (t: number, t1: number) => { const k = p(t, t1, 0.16); return { opacity: 1 - k, filter: `blur(${k * 10}px)` } }
type Cap = [number, number, (t: number) => any]
const CAPS: Cap[] = [
  [-1, V.dars - 0.1, (t) => <div className="l2"><Words t={t} t0={V.jumla - 0.2} text="جملة وحدة…" step={0.2} /><br /><Words t={t} t0={V.wklod} text="وكلود يبنيلك" step={0.2} /> <Hl t={t} t0={V.adat} c="g">أداة تخدمك</Hl></div>],
  [V.dars - 0.1, V.masarif - 0.1, (t) => <div className="l2"><Words t={t} t0={V.dars} text="الدرس الثاني" step={0.2} /><br /><Words t={t} t0={V.kors - 0.2} text="من" /> <Hl t={t} t0={V.kors} c="o">كورس كلود</Hl></div>],
  [V.masarif - 0.1, V.ijar - 0.1, (t) => <div className="l2"><Words t={t} t0={V.masarif} text="مصاريف المحل مكتوبة" step={0.25} /><br /><Hl t={t} t0={V.karrasa} c="y">في كراسة</Hl></div>],
  [V.ijar - 0.1, V.tehsib - 0.1, (t) => <div className="l2"><Words t={t} t0={V.ijar} text="الإيجار، الضي،" step={0.6} /><br /><Words t={t} t0={V.bdaa} text="البضاعة، والموظفين…" step={0.7} /></div>],
  [V.tehsib - 0.1, V.matadri - 0.1, (t) => <div className="l2"><Words t={t} t0={V.tehsib} text="تحسبهم" /> <Hl t={t} t0={V.ala} c="o">بالآلة</Hl><br /><Words t={t} t0={V.kul} text="كل شهر" step={0.2} /></div>],
  [V.matadri - 0.1, V.akher - 0.1, (t) => <div className="l2"><Words t={t} t0={V.matadri} text="ومش عارف إنك" step={0.2} /><br /><Hl t={t} t0={V.fatit}>فتت ميزانيتك</Hl></div>],
  [V.akher - 0.1, V.eftah - 0.1, (t) => <div className="l2"><Words t={t} t0={V.akher} text="إلا في الأخير" step={0.2} /></div>],
  [V.eftah - 0.1, V.dirli - 0.1, (t) => <div className="l2"><Words t={t} t0={V.eftah} text="افتح" /> <Hl t={t} t0={V.eftah + 0.2} c="b"><span dir="ltr">Claude</span></Hl><br /><Words t={t} t0={V.ekteb} text="واكتب:" /></div>],
  [V.dirli - 0.1, V.dinar - 0.1, (t) => <div className="l2"><Words t={t} t0={V.dirli} text="«ديرلي حاسبة" step={0.2} /><br /><Words t={t} t0={V.dirli + 0.45} text="لمصاريف المحل»" step={0.25} /></div>],
  [V.dinar - 0.1, V.shuf - 0.1, (t) => <div className="l2"><Words t={t} t0={V.dinar} text="بالدينار، وتنبهني" step={0.5} /><br /><Words t={t} t0={V.tnabbih + 0.5} text="لو فتت الميزانية" step={0.25} /></div>],
  [V.shuf - 0.1, V.tektib - 0.1, (t) => <div className="l2"><Words t={t} t0={V.shuf} text="وشوف:" /><br /><Hl t={t} t0={V.ybni} c="g">يبنيهالك قدامك</Hl></div>],
  [V.tektib - 0.1, V.majmu - 0.1, (t) => <div className="l2"><Words t={t} t0={V.tektib} text="تكتب الأرقام" step={0.2} /></div>],
  [V.majmu - 0.1, V.tbi - 0.1, (t) => <div className="l2"><Words t={t} t0={V.majmu} text="والمجموع" /><br /><Words t={t} t0={V.majmu + 0.3} text="ينحسب بروحه" step={0.35} /></div>],
  [V.tbi - 0.1, V.talgaha - 0.1, (t) => <div className="l2"><Words t={t} t0={V.tbi} text="تبي تزيد حاجة؟ قوله:" step={0.18} /><br /><Hl t={t} t0={V.zid} c="b">«زيد خانة للإنترنت»</Hl></div>],
  [V.talgaha - 0.1, V.majani - 0.1, (t) => <div className="l2"><Words t={t} t0={V.talgaha} text="وتلقاها" /> <Hl t={t} t0={V.mahfuza} c="g">محفوظة</Hl><br /><Words t={t} t0={V.artifacts - 0.1} text="في" /> <Hl t={t} t0={V.artifacts} c="b"><span dir="ltr">Artifacts</span></Hl></div>],
  [V.majani - 0.1, V.ehfz - 0.1, (t) => <div className="l2"><Hl t={t} t0={V.majani} c="y">حتى في المجاني</Hl></div>],
  [V.ehfz - 0.1, V.tabe - 0.05, (t) => <div className="l2"><Hl t={t} t0={V.ehfz} c="y">احفظ</Hl> <Words t={t} t0={V.video} text="الفيديو" /></div>],
  [V.tabe - 0.05, 99, (t) => <div className="l2"><Words t={t} t0={V.tabe} text="وتابع" /> <Hl t={t} t0={V.tabe + 0.3}>تقني</Hl><br /><Words t={t} t0={V.dars3 - 0.05} text="للدرس الخامس" /></div>],
]
function Hud({ t }: { t: number }) {
  return <div className="hud">{CAPS.map(([a, b, f], i) => t > a && t < b && <div key={i} className="cap" style={Out(t, b - 0.16)}>{f(t)}</div>)}</div>
}
function Course({ t }: { t: number }) {
  const k = eOut(p(t, 0, 0.3)), fill = clamp(t / V.ehfz)
  return (
    <div className="crs" style={{ opacity: k * (1 - p(t, V.tabe - 0.1, 0.2)) }}>
      <span className="crs-t">كورس كلود · <b>الدرس 02</b></span>
      <span className="crs-bar">{[0, 1, 2, 3, 4].map((i) => <i key={i} style={{ ['--f' as any]: i === 0 ? 1 : i === 1 ? fill : 0 }} />)}</span>
    </div>
  )
}
const Stamp = ({ t, t0, t1 = 99, c, rot = -6, children, style }: any) => t > t0 - 0.1 && t < t1 ? (
  <div className={'stamp14 ' + c} style={{ ...style, transform: `rotate(${rot}deg) scale(${lerp(1.8, 1, clamp(sp(t, t0 - 0.1)))})`, opacity: p(t, t0 - 0.1, 0.08) * (1 - p(t, t1 - 0.18, 0.18)) }}>{children}</div>
) : null
function Save({ t }: { t: number }) {
  if (t < V.ehfz - 0.2 || t > V.tabe + 0.1) return null
  const saved = t > V.ehfz + 0.3, k = sp(t, V.ehfz - 0.15)
  return (
    <div className="ask" style={{ opacity: 1 - p(t, V.tabe - 0.1, 0.2) }}>
      <div className={'sv' + (saved ? ' on' : '')} style={{ transform: `scale(${k})` }}><span className="ic"><Bookmark size={46} strokeWidth={2.6} fill={saved ? '#facc15' : 'none'} /></span><b>{saved ? 'محفوظ' : 'احفظ'}</b></div>
    </div>
  )
}
function End({ t }: { t: number }) {
  const lt = t - V.tabe
  if (lt < 0) return null
  const pressed = lt > 0.9, nx = sp(t, V.dars3 - 0.3)
  return (
    <div className="endc e14" style={{ opacity: eOut(p(lt, 0, 0.3)), transform: `translateY(${(1 - eOut(p(lt, 0, 0.4))) * 60}px)` }}>
      <div className="st14 endst" style={{ opacity: clamp(nx * 2), transform: `translateX(${(1 - nx) * 80}px)` }}>
        <Stick ch={SHOP} h={360} pose={act(t, [[-1, { face: -1, look: -0.8, lookY: -0.5, laugh: true, mouth: 1, hands: { l: [-300, -60] }, showH: { l: true } }]], 2.1)} />
      </div>
      <div className="nxt" style={{ transform: `scale(${lerp(0.8, 1, nx)})`, opacity: clamp(nx * 2) }}>
        <span className="nxt-l">الدرس الجاي</span>
        <span className="nxt-r"><b dir="ltr">05</b><span>ينزل قريب</span><Lock size={30} color="#d97757" /></span>
      </div>
      <div className="brand"><img src={M + 'taqni-mark-white.svg'} className="bm" /><img src={M + 'tiktok_light.svg'} style={{ width: 56, height: 56 }} /><span>@teqani.ly</span></div>
      <div className={'shimmer' + (pressed ? ' done' : '')} style={{ transform: `scale(${lt > 0.8 && lt < 0.95 ? 0.94 : 1})` }}>
        {!pressed && <i style={{ transform: `rotate(${lt * 360}deg)` }} />}
        <span>{pressed ? <><Check size={40} strokeWidth={3} /> تمت المتابعة</> : 'متابعة'}</span>
      </div>
    </div>
  )
}

export const HITS21 = [V.adat, V.fatit, SENT, V.bruha, V.internet + 0.4, V.majani]
export function Film24e({ t }: { t: number }) {
  const c = cam(t)
  // the phone steps aside while the calculator builds itself (Hairline), then comes back for the example
  const away = eIO(p(t, V.masarif - 0.4, 0.45)) * (1 - eIO(p(t, V.eftah - 0.45, 0.5)))
  const bIn = eOut(p(t, V.masarif - 0.25, 0.45)) * (1 - eIO(p(t, V.eftah - 0.45, 0.4)))
  let sx = 0, sy = 0
  HITS21.forEach((s, i) => { const u = t - s; if (u > 0 && u < 0.28) { const a = 5 * Math.exp(-u * 14); sx += Math.sin(u * 95 + i) * a; sy += Math.cos(u * 80 + i) * a * 0.8 } })
  const stOn = 1 - p(t, V.tabe - 0.2, 0.3)
  return (
    <Stage width={1080} height={1920} unframed fidelity="realistic" accent="#d97757" greys="warm">
      {() => (
        <div className="f11 f14 f19">
          <div className="grid14" />
          <div style={{ position: 'absolute', inset: 0, transform: `translate(${sx}px,${sy}px)` }}>
            <div style={{ position: 'absolute', inset: 0, transformOrigin: '0 0', transform: `translate(${AT[0]}px,${AT[1]}px) scale(${c.s}) translate(${-c.f[0]}px,${-c.f[1]}px)` }}>
              <div className="ph19" style={{ top: PY, transform: `translateX(-50%) translateX(${away * 1150}px) translateY(${Math.sin(t * 1.3) * 6}px) rotate(${away * 8 + Math.sin(t * 0.9) * 0.6}deg)` }}>
                <div style={{ zoom: PZ }}><Phone width={PW} time="9:41"><div className="app19"><Screen t={t} /></div></Phone></div>
              </div>
            </div>
            {bIn > 0 && <div style={{ position: 'absolute', inset: 0, opacity: clamp(bIn * 1.5), transform: `translateX(${(1 - bIn) * -600}px)` }}><Problem t={t} /></div>}
          </div>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 640, background: 'linear-gradient(rgba(250,246,240,.97) 72%, rgba(250,246,240,0))', pointerEvents: 'none' }} />
          <div className="st14" style={{ left: -60, top: 1440, opacity: stOn }}>
            <Stick ch={SHOP} h={420} pose={act(t, BEATS, 0.4)} />
          </div>
          <div className="shade14" style={{ opacity: p(t, V.tabe - 0.15, 0.35) * 0.9 }} />
          <Course t={t} />
          <Hud t={t} />
          <Save t={t} />
          <End t={t} />
          <img className="bug" src={M + 'taqni-mark-white.svg'} />
        </div>
      )}
    </Stage>
  )
}
