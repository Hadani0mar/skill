import { Stage, Phone, Spinner, Window } from '../../../stageshow/kit'
import { Check, ArrowUp, Plus, MessageCircle, FolderOpen, Code2, Shapes, Menu, Search, SlidersHorizontal, Mic, Bookmark, PhoneOff, Mail, CalendarDays } from 'lucide-react'
import './film16.css'
import './film19.css'
import './film24.css'

/* Lesson 04: Claude + Google Sheets (a shared shortages list: the storeroom keeper writes, the buyer abroad asks Claude).
   Look: ContentSkills "minimal", flat mint field (fresh after 02 ivory and 03 sky). Same engine and phone parts as Film23. */

/* ---------- time helpers: every frame is a pure function of t ---------- */
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))
const p = (t: number, t0: number, d: number) => clamp((t - t0) / d)
const eOut = (x: number) => 1 - Math.pow(1 - x, 3)
const eIO = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)
const spring = (x: number) => (x <= 0 ? 0 : 1 - Math.exp(-6 * x) * Math.cos(9 * x))
const sp = (t: number, t0: number, d = 0.55) => clamp(spring(p(t, t0, d)), 0, 1.08)
const lerp = (a: number, b: number, k: number) => a + (b - a) * k
const typed = (s: string, t: number, t0: number, d: number) => s.slice(0, Math.floor(clamp((t - t0) / d) * s.length))
const M = './assets/m0/', WX = './assets/wx4/'

/* ---------- word starts: ESTIMATED from the script (no voice yet). Replace with Whisper times of the final voice. ---------- */
export const V = {
  muraqib: 0, makhzan: 0.45, yaktib: 0.95, naqis: 1.33, wally: 2.08, yashri: 2.53, barra: 3.2, yasal: 3.54, klod: 3.93, yaaref: 4.44,
  kul: 4.88, bidun: 5.44, mukalma: 6.17, dars: 6.92, rabi: 7.36, kors: 8.14, klod2: 9.04, sheet: 9.43, fikra: 10.46, sheet2: 11.08,
  wahid: 11.86, mushtarak: 12.37, binathom: 12.82, kulma: 13.62, tanqus: 14.18, makhzan2: 15.24, yzidha: 15.86, satr: 16.36,
  wally2: 16.95, awwal: 17.9, yiftah: 18.97, kombyutar: 20.03, connectors: 20.82, ywassil: 21.66, google: 22.1, drive: 22.6,
  wmin: 23.3, tawa: 23.63, tilifonu: 24.37, barra2: 25.26, yiktib: 25.71, shin: 26.22, rattib: 28.42, awlawiya: 29.2,
  klod3: 30.06, yaqra: 30.45, tawa2: 32.18, yatih: 32.64, qaima: 33.14, jahza: 33.69, ajil: 34.26, awwal2: 35.04,
  ehfz: 35.73, video: 36.12, tabe: 36.8, dars5: 37.63, end: 38.6,
}
export const CUT = V.tabe + 0.14          // the channel's own ending takes over here (film24e)
const PH_IN = V.wmin - 0.05, PH_OUT = V.ehfz - 0.3

/* ---------- captions: minimal "top-line", mint tone ---------- */
type Wd = [string, number, number?]
const WORDS: Wd[][] = [
  [['مراقب', 0, 1], ['المخزن', 0.45, 1], ['يكتب', 0.95], ['الناقص…', 1.33, 2]],
  [['واللي', 2.08], ['يشري', 2.53, 1], ['من', 2.92], ['برا', 3.2, 1], ['يسأل', 3.54], ['كلود،', 3.93, 1]],
  [['ويعرف', 4.44], ['كل', 4.88], ['شي', 5.16], ['بدون', 5.44, 1], ['ولا', 5.83], ['مكالمة.', 6.17, 3]],
  [['الدرس', 6.92], ['الرابع', 7.36, 2], ['من', 7.86], ['كورس', 8.14, 1], ['كلود:', 8.53, 1]],
  [['كلود', 9.04, 1], ['وقوقل', 9.43, 3], ['شيت.', 9.88, 3]],
  [['الفكرة:', 10.46, 2], ['شيت', 11.08, 1], ['نواقص', 11.42, 1], ['واحد،', 11.86]],
  [['مشترك', 12.37, 3], ['بيناتهم.', 12.82, 1]],
  [['كل', 13.62], ['ما', 13.9], ['تنقص', 14.18, 1], ['حاجة', 14.57], ['في', 14.96], ['المخزن،', 15.24, 1]],
  [['يزيدها', 15.86], ['سطر.', 16.36, 3]],
  [['واللي', 16.95], ['يشري،', 17.39, 1], ['أول', 17.9, 2], ['مرة', 18.24, 2], ['بس،', 18.57, 2]],
  [['يفتح', 18.97], ['كلود', 19.36, 1], ['من', 19.75], ['الكمبيوتر،', 20.03, 1]],
  [['Connectors،', 20.82, 3]],
  [['ويوصّل', 21.66], ['Google Drive.', 22.1, 3]],
  [['ومن', 23.3], ['توا،', 23.63, 1], ['من', 24.09], ['تليفونه', 24.37, 1], ['وهو', 24.92], ['برا،', 25.26, 2]],
  [['يكتب:', 25.71], ['«شن', 26.22, 1], ['الناقص', 26.5, 1], ['في', 27.0], ['شيت', 27.28], ['النواقص؟', 27.62, 1]],
  [['رتّبهم', 28.42, 1], ['حسب', 28.87], ['الأولوية»', 29.2, 2]],
  [['كلود', 30.06, 1], ['يقرا', 30.45], ['الشيت', 30.84, 1], ['كيف', 31.29], ['ما', 31.62], ['هو', 31.9], ['توا،', 32.18, 3]],
  [['ويعطيه', 32.64], ['القائمة', 33.14, 1], ['جاهزة،', 33.69, 1]],
  [['العاجل', 34.26, 3], ['في', 34.76], ['الأول.', 35.04, 1]],
  [['احفظ', 35.73, 3], ['الفيديو،', 36.12, 1]],
]
function Captions({ t }: { t: number }) {
  const gi = WORDS.findIndex((g, i) => t >= g[0][1] - 0.08 && (i === WORDS.length - 1 || t < WORDS[i + 1][0][1] - 0.08))
  if (gi < 0 || t > CUT) return null
  const g = WORDS[gi], next = WORDS[gi + 1]?.[0][1] ?? 99
  const out = p(t, next - 0.2, 0.12)
  const active = g.reduce((a, w, i) => (t >= w[1] ? i : a), -1)
  return (
    <div className="cap24" style={{ opacity: 1 - out, filter: `blur(${out * 8}px)` }}>
      {g.map(([txt, s, lvl = 0], i) => {
        if (t < s - 0.03) return null
        const q = 1 - Math.pow(1 - clamp((t - s + 0.03) / 0.2), 3)
        const st: any = { opacity: Math.min(1, q * 1.6), filter: `blur(${((1 - q) * 9).toFixed(2)}px)`, transform: `translateY(${((1 - q) * 11).toFixed(2)}px)` }
        const body = /[A-Za-z]/.test(txt) ? <span dir="ltr">{txt}</span> : txt
        if (lvl === 3) {
          const hi = clamp((t - s) / 0.18)
          return <span key={i} className="w hl" style={st}><em style={{ transform: `scaleX(${0.2 + 0.8 * hi})`, opacity: hi }} /><b>{body}</b>{i === active && <u />}</span>
        }
        if (lvl === 2) return <span key={i} className="w sf" style={{ ...st, color: '#b4570f' }}>{body}</span>
        if (lvl === 1) return <span key={i} className="w bd" style={{ ...st, color: '#0d2b1e' }}>{body}</span>
        return <span key={i} className="w" style={{ ...st, color: 'rgba(13,43,30,.6)' }}>{body}</span>
      })}
    </div>
  )
}

/* ---------- camera kicks on stressed words ---------- */
const KICKS: [number, number][] = [
  [V.naqis, 0.5], [V.klod, 0.5], [V.mukalma, 0.8], [V.rabi, 0.7], [V.sheet, 0.8], [V.mushtarak, 0.6], [V.satr, 0.7],
  [V.awwal, 0.4], [V.connectors, 0.5], [V.drive, 0.7], [V.tawa2, 0.5], [V.jahza, 0.5], [V.ajil, 0.7], [V.ehfz, 0.6],
]
function kick(t: number) {
  let z = 0, x = 0, y = 0
  KICKS.forEach(([s, a], i) => { const u = t - s; if (u > 0 && u < 0.5) { const d = Math.exp(-u * 9); z += 0.03 * a * d; x += Math.sin(u * 70 + i) * 8 * a * d; y += Math.cos(u * 61 + i) * 6 * a * d } })
  return { z, x, y }
}

const Ico = ({ n, x, y, w, k = 1, rot = 0, style = {} }: any) => k <= 0.001 ? null : (
  <img className="ico24" src={WX + n + '.webp'} style={{ left: x - w / 2, top: y - w / 2, width: w, height: w, transform: `scale(${k}) rotate(${rot}deg)`, opacity: clamp(k * 1.5), ...style }} />
)
const Star = ({ s = 18, rot = 0 }: { s?: number; rot?: number }) => <img src={M + 'claude_color.svg'} style={{ width: s, height: s, transform: `rotate(${rot}deg)` }} />

/* product marks drawn in code (no generated images): a Sheets file and the Drive triangle */
const SheetsMark = ({ s = 40 }: { s?: number }) => (
  <svg width={s * 0.78} height={s} viewBox="0 0 39 50"><path d="M4 0h22l13 13v33a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4z" fill="#0f9d58" /><path d="M26 0l13 13H30a4 4 0 0 1-4-4z" fill="#87ceac" /><path d="M9 22h21v17H9z" fill="#fff" /><path d="M11 24h7.5v3.5H11zm9.5 0H28v3.5h-7.5zM11 29.5h7.5V33H11zm9.5 0H28V33h-7.5zM11 35h7.5v2H11zm9.5 0H28v2h-7.5z" fill="#0f9d58" /></svg>
)
const DriveMark = ({ s = 22 }: { s?: number }) => (
  <svg width={s} height={s * 0.87} viewBox="0 0 87 75"><path d="M6.6 66.9l3.9 6.7c.8 1.4 1.9 2.5 3.2 3.3L28 52.5H0c0 1.5.4 3.1 1.2 4.5z" fill="#0066da" transform="translate(0 -3)" /><path d="M43.6 25 29.3 0c-1.3.8-2.4 1.9-3.2 3.3L1.2 46.5A9 9 0 0 0 0 51h28.6z" fill="#00ac47" /><path d="M73.5 76.9c1.3-.8 2.4-1.9 3.2-3.3l1.6-2.8 7.6-13.2c.8-1.4 1.2-3 1.2-4.5H58.6L64.7 64.8z" fill="#ea4335" transform="translate(0 -3)" /><path d="M43.6 25 57.9 0c-1.4-.8-3-1.2-4.6-1.2H33.9c-1.6 0-3.2.5-4.6 1.2z" fill="#00832d" transform="translate(0 1.2)" /><path d="M58.6 51H28.6L13.7 76.9c1.4.8 3 1.2 4.6 1.2h50.6c1.6 0 3.2-.5 4.6-1.2z" fill="#2684fc" transform="translate(0 -3)" /><path d="M73.4 26.5 59.7 3.3c-.8-1.4-1.9-2.5-3.2-3.3L43.6 25l15 26h28.6c0-1.6-.4-3.1-1.2-4.5z" fill="#ffba00" /></svg>
)

/* ---------- the shared shortages sheet ---------- */
type Row = [string, string, 'عاجل' | 'عادي']
const ROWS: Row[] = [['زيت 1 لتر', '40 كرتونة', 'عاجل'], ['مناديل', '25 ربطة', 'عادي'], ['صابون غسيل', '18 كرتونة', 'عادي']]
const NEW: Row = ['حليب بودرة', '30 كرتونة', 'عاجل']
function Sheet({ t, newAt, newD = 0.9, hi = 0 }: { t: number; newAt: number; newD?: number; hi?: number }) {
  const nk = p(t, newAt, 0.25)
  const cell = (s: string, i: number) => typed(s, t, newAt + 0.15 + i * newD * 0.33, newD * 0.3)
  return (
    <div className="sh24">
      <div className="bar"><SheetsMark s={40} /><b>النواقص</b><span className="grow" /><span className="av k">م</span><span className="av b">ش</span></div>
      <div className="row hd"><span className="n" /><span>الصنف</span><span>الكمية</span><span>الأولوية</span></div>
      {ROWS.map((r, i) => (
        <div key={i} className="row"><span className="n">{i + 2}</span><span>{r[0]}</span><span>{r[1]}</span><span><i className={r[2] === 'عاجل' ? 'pr u' : 'pr'}>{r[2]}</i></span></div>
      ))}
      <div className={'row nw' + (hi > 0.5 ? ' hi' : '')} style={{ opacity: nk, transform: `translateY(${(1 - eOut(nk)) * 14}px)` }}>
        <span className="n">5</span><span>{cell(NEW[0], 0)}</span><span>{cell(NEW[1], 1)}</span>
        <span>{cell(NEW[2], 2) && <i className="pr u">{cell(NEW[2], 2)}</i>}</span>
      </div>
    </div>
  )
}
/* the answer the buyer gets */
const URG = [['حليب بودرة', '30 كرتونة'], ['زيت 1 لتر', '40 كرتونة']], NORM = [['مناديل', '25 ربطة'], ['صابون غسيل', '18 كرتونة']]
function Answer({ k = 1, hi = 0, small = false }: { k?: number; hi?: number; small?: boolean }) {
  return (
    <div className={'an24' + (small ? ' sm' : '')}>
      <div className="g u" style={{ opacity: clamp(k * 3), boxShadow: hi > 0 ? `0 0 0 ${hi * 3}px #e8a317` : undefined }}><b>عاجل</b>{URG.map(([a, q], i) => <div key={i} className="l" style={{ opacity: clamp(k * 5 - i - 0.5) }}><i />{a}<span>{q}</span></div>)}</div>
      <div className="g" style={{ opacity: clamp(k * 3 - 1.5) }}><b>عادي</b>{NORM.map(([a, q], i) => <div key={i} className="l" style={{ opacity: clamp(k * 5 - i - 3) }}><i />{a}<span>{q}</span></div>)}</div>
    </div>
  )
}

/* ---------- hook: the result, moving on frame 0 ---------- */
function Hook({ t }: { t: number }) {
  if (t > V.dars + 0.2) return null
  const out = eIO(p(t, V.dars - 0.28, 0.3))
  const ask = sp(t, V.yasal - 0.1, 0.5), ans = eOut(p(t, V.yaaref - 0.1, 0.8))
  const fly = eIO(p(t, V.klod - 0.3, 0.9))
  const stamp = sp(t, V.mukalma - 0.08, 0.45)
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: 1 - out, filter: `blur(${out * 14}px)`, transform: `translateY(${-out * 200}px)` }}>
      <Ico n="box" x={850} y={560} w={230} rot={8 + Math.sin(t * 2) * 2} />
      <div className="card24" style={{ left: 120, top: 560, transformOrigin: '0 0', transform: `scale(1.1) rotate(${-3 + Math.sin(t * 0.8) * 0.6}deg)` }}>
        <Sheet t={t} newAt={0.1} newD={1.4} hi={ask} />
      </div>
      {/* the row travels to the buyer: a dashed arc with the Claude mark */}
      <svg style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, overflow: 'visible' }}>
        <path d="M540 1050 C 300 1150, 300 1250, 470 1300" fill="none" stroke="#188038" strokeWidth="8" strokeLinecap="round" strokeDasharray="14 18" strokeDashoffset={-t * 60} opacity={clamp(fly * 3)} />
      </svg>
      {fly > 0 && fly < 1 && <div style={{ position: 'absolute', left: lerp(510, 440, fly), top: lerp(1020, 1270, fly), transform: `rotate(${fly * 240}deg)` }}><Star s={64} /></div>}
      <div className="bub24" style={{ left: 330, top: 1150, transform: `scale(${clamp(ask, 0, 1.06)})`, transformOrigin: '100% 100%', opacity: clamp(ask * 2) }}>شن الناقص؟</div>
      <div className="card24" style={{ left: 330, top: 1260, padding: 22, transform: `translateY(${(1 - ans) * 60}px) rotate(2deg)`, opacity: clamp(ans * 2) }}>
        <div className="anh"><Star s={30} /> كلود</div>
        <Answer k={ans} hi={t > V.yaaref + 0.4 ? 1 : 0} />
      </div>
      <Ico n="jet" x={200} y={1240} w={260} k={clamp(sp(t, V.barra - 0.15, 0.55), 0, 1.08)} rot={-10 + Math.sin(t * 1.6) * 3} />
      {stamp > 0 && <div style={{ position: 'absolute', left: 560, top: 1080, transform: `scale(${lerp(1.7, 1, clamp(stamp))}) rotate(-7deg)`, opacity: clamp(stamp * 2) }}><span className="chip24 amber"><PhoneOff size={40} strokeWidth={2.6} /> بدون مكالمة</span></div>}
    </div>
  )
}

function Lesson({ t }: { t: number }) {
  const a = V.dars - 0.05, b = V.fikra - 0.3
  if (t < a - 0.05 || t > b + 0.3) return null
  const inK = eOut(p(t, a, 0.3)), out = eIO(p(t, b, 0.25))
  const roll = eIO(p(t, V.rabi - 0.05, 0.3))
  const chip = sp(t, V.kors - 0.05, 0.5), pair = sp(t, V.klod2 - 0.08, 0.55), sh = sp(t, V.sheet - 0.05, 0.5)
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: inK * (1 - out), filter: `blur(${(1 - inK) * 12 + out * 12}px)`, transform: `scale(${lerp(0.92, 1, inK) + out * 0.1})` }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 560, textAlign: 'center', font: '900 470px/1 In', color: '#0d2b1e', letterSpacing: '-.04em', transform: `translateY(${-pair * 120}px) scale(${1 - pair * 0.35})` }}>
        <span style={{ display: 'inline-block', height: '1em', overflow: 'hidden', verticalAlign: 'top' }}><span style={{ display: 'block' }}>0</span></span>
        <span style={{ display: 'inline-block', height: '1em', overflow: 'hidden', verticalAlign: 'top' }}><span style={{ display: 'block', transform: `translateY(${-roll}em)` }}>3<br />4</span></span>
      </div>
      <div className="lbl24" style={{ top: 1100 - pair * 160, transform: `scale(${clamp(chip, 0, 1.08)})`, opacity: clamp(chip * 2) }}>
        <span className="chip24 clay"><img src={M + 'claude_color.svg'} style={{ width: 44, height: 44, filter: 'brightness(0) invert(1)' }} />كورس كلود</span>
      </div>
      {pair > 0 && (
        <div style={{ position: 'absolute', left: 0, right: 0, top: 1130, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 50 }}>
          <div className="tile24" style={{ transform: `scale(${clamp(pair, 0, 1.08)}) rotate(-6deg)` }}><Star s={150} /></div>
          <span style={{ font: '800 110px In', color: '#188038', opacity: clamp(sh * 2) }}>+</span>
          <div className="tile24" style={{ transform: `scale(${clamp(sh, 0, 1.08)}) rotate(6deg)` }}><SheetsMark s={170} /></div>
        </div>
      )}
      {sh > 0 && <div className="lbl24" style={{ top: 1440, transform: `scale(${clamp(sh, 0, 1.06)})` }}><span className="chip24 green" style={{ font: '700 56px Kf', padding: '14px 40px' }}>قوقل شيت</span></div>}
    </div>
  )
}

/* the idea: one shortages sheet, shared by the storeroom and the buyer */
function Idea({ t }: { t: number }) {
  const a = V.fikra - 0.12, b = V.wally2 - 0.3
  if (t < a - 0.05 || t > b + 0.35) return null
  const out = eIO(p(t, b, 0.3))
  const card = sp(t, V.sheet2 - 0.1, 0.55)
  const keep = sp(t, V.mushtarak - 0.1, 0.5), buy = sp(t, V.binathom - 0.1, 0.5)
  const stamp = sp(t, V.satr - 0.08, 0.45), miss = sp(t, V.tanqus - 0.1, 0.5) * (1 - p(t, V.yzidha, 0.25))
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: 1 - out, filter: `blur(${out * 12}px)` }}>
      <div className="card24" style={{ left: 170, top: 640, transformOrigin: '50% 0', transform: `scale(${clamp(card, 0, 1.06) * 1.18}) rotate(-1deg)` }}>
        <Sheet t={t} newAt={V.yzidha - 0.1} newD={0.8} hi={stamp} />
      </div>
      <svg style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, overflow: 'visible' }}>
        <path d="M860 1330 C 860 1200, 820 1150, 760 1120" fill="none" stroke="#188038" strokeWidth="7" strokeDasharray="12 14" strokeDashoffset={-t * 50} opacity={keep} />
        <path d="M220 1330 C 220 1200, 260 1150, 320 1120" fill="none" stroke="#188038" strokeWidth="7" strokeDasharray="12 14" strokeDashoffset={t * 50} opacity={buy} />
      </svg>
      <Ico n="keeper" x={860} y={1420} w={250} k={clamp(keep, 0, 1.08)} rot={4} />
      {keep > 0 && <div style={{ position: 'absolute', left: 760, top: 1550, width: 200, textAlign: 'center', opacity: clamp(keep * 2) }}><span className="chip24" style={{ font: '700 32px Kf', padding: '8px 20px' }}>المخزن</span></div>}
      <Ico n="globe" x={220} y={1420} w={240} k={clamp(buy, 0, 1.08)} rot={-4 + Math.sin(t * 1.4) * 2} />
      {buy > 0 && <div style={{ position: 'absolute', left: 120, top: 1550, width: 200, textAlign: 'center', opacity: clamp(buy * 2) }}><span className="chip24" style={{ font: '700 32px Kf', padding: '8px 20px' }}>برا</span></div>}
      {t > V.mushtarak - 0.1 && <div className="lbl24" style={{ top: 560, transform: `scale(${clamp(sp(t, V.mushtarak - 0.1, 0.45), 0, 1.06)})` }}><span className="chip24 green">مشترك</span></div>}
      <Ico n="missing" x={540} y={1420} w={200} k={clamp(miss, 0, 1.08)} rot={-6} />
      {stamp > 0 && <div style={{ position: 'absolute', left: 600, top: 1170, transform: `scale(${lerp(1.7, 1, clamp(stamp))}) rotate(-6deg)`, opacity: clamp(stamp * 2) }}><span className="chip24 clay" style={{ font: '800 54px Kf' }}>+ سطر</span></div>}
    </div>
  )
}

/* once, on the computer: claude.ai › Customize › Connectors › Google Drive › Connect */
function Connect({ t }: { t: number }) {
  const a = V.wally2 - 0.15, b = PH_IN - 0.3
  if (t < a - 0.05 || t > b + 0.35) return null
  const out = eIO(p(t, b, 0.3)), win = sp(t, V.yiftah - 0.15, 0.6)
  const once = sp(t, V.awwal - 0.1, 0.45) * (1 - p(t, V.yiftah, 0.25))
  const on = t > V.drive + 0.05, focus = eIO(p(t, V.google - 0.2, 0.35))
  const tick = sp(t, V.drive + 0.1, 0.45)
  const rows: [any, string, string][] = [[<Mail size={20} color="#ea4335" />, 'Gmail', 'Search and read email'], [<CalendarDays size={20} color="#2684fc" />, 'Google Calendar', 'Events and availability'], [<DriveMark s={22} />, 'Google Drive', 'Search and read Docs, Sheets and files']]
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: 1 - out, filter: `blur(${out * 12}px)` }}>
      {once > 0 && <div className="lbl24" style={{ top: 860, transform: `scale(${clamp(once, 0, 1.06)}) rotate(-3deg)` }}><span className="chip24 ink" style={{ font: '800 76px Kf', padding: '18px 50px' }}>أول مرة بس</span></div>}
      {win > 0 && (
        <div style={{ position: 'absolute', left: 60, top: 620, width: 960, transformOrigin: '50% 30%', transform: `translateY(${(1 - clamp(win)) * 500}px) scale(${lerp(1, 1.18, focus)}) translateY(${-focus * 60}px)` }}>
          <Window chrome="card" url="claude.ai/customize/connectors" style={{ width: 960, height: 760 }}>
            <div className="cn24">
              <div className="h"><b>Connectors</b><span>Customize</span></div>
              {rows.map(([I, n, d]) => {
                const drive = n === 'Google Drive'
                return (
                  <div key={n} className={'r' + (drive && t > V.google - 0.15 ? ' hi' : '')}>
                    <span className="i">{I}</span><span className="tx"><b>{n}</b><span>{d}</span></span>
                    {drive ? <span className={'btn' + (on ? ' off' : '')} style={{ transform: `scale(${t > V.drive - 0.12 && t < V.drive + 0.05 ? 0.9 : 1})` }}>{on ? 'Disconnect' : 'Connect'}</span> : <span className="btn ghost">Connect</span>}
                  </div>
                )
              })}
            </div>
          </Window>
          {tick > 0 && <div style={{ position: 'absolute', right: -10, top: 520, transform: `scale(${lerp(1.6, 1, clamp(tick))}) rotate(-6deg)`, opacity: clamp(tick * 2) }}><span className="chip24 green"><Check size={40} strokeWidth={3} /> متصل</span></div>}
        </div>
      )}
      <Ico n="sync" x={180} y={1480} w={230} k={clamp(sp(t, V.ywassil - 0.1, 0.5), 0, 1.08)} rot={-8} />
    </div>
  )
}

/* ---------- the Claude phone app (same parts as Film23) ---------- */
const TabBar = ({ on }: { on: number }) => (
  <div className="tabs19">
    {[['Chat', MessageCircle], ['Projects', FolderOpen], ['Code', Code2], ['Artifacts', Shapes]].map(([n, I]: any, i) => (
      <span key={n} className={'tb19' + (i === on ? ' on' : '')}>{i === on && <i className="pill" />}<I size={19} strokeWidth={2} />{n}</span>
    ))}
  </div>
)
const Composer = ({ children, empty, sendOn, press }: { children?: any; empty?: boolean; sendOn?: boolean; press?: boolean }) => (
  <div className="cmp19">
    <div className="line">{empty ? <span className="ph">اكتب لكلود…</span> : children}</div>
    <div className="bar"><Plus size={17} /><SlidersHorizontal size={16} /><span className="grow" /><Mic size={16} /><span className={'send' + (sendOn ? '' : ' off')} style={{ transform: `scale(${press ? 0.84 : 1})` }}><ArrowUp size={15} color="#fff" strokeWidth={2.6} /></span></div>
  </div>
)
const ASK = 'شن الناقص في شيت النواقص؟ رتّبهم حسب الأولوية'
const SENT = V.awlawiya + 0.55

function Screen({ t }: { t: number }) {
  if (t < SENT) {
    const txt = typed(ASK, t, V.shin - 0.1, V.awlawiya + 0.4 - V.shin)
    return (
      <>
        <div className="top19" />
        <div className="hdr19"><span className="ib"><Menu size={19} /></span><span className="grow" /><span className="ib"><Search size={18} /></span></div>
        <div className="body19"><div className="home19"><Star s={34} /></div></div>
        <Composer empty={!txt} sendOn={txt.length > 0} press={t > SENT - 0.12}>
          <span>{txt}</span>{txt.length < ASK.length && <i className="kc19" />}
        </Composer>
        <TabBar on={0} />
      </>
    )
  }
  const read = t > V.yaqra - 0.1, ans = eOut(p(t, V.yatih - 0.05, 1.0))
  return (
    <>
      <div className="top19" />
      <div className="hdr19"><span className="ib"><Menu size={19} /></span><span className="grow" /><b style={{ font: '650 13px Kf' }}>شيت النواقص</b><span className="grow" /><span className="ib"><Search size={18} /></span></div>
      <div className="body19"><div className="th19" style={{ inset: 0 }}><div className="msgs">
        <div className="ub19">{ASK}</div>
        {!read && <div className="thk19"><Star s={16} /><Spinner size={13} /></div>}
        {read && <div className="src24"><DriveMark s={13} /><SheetsMark s={14} /> النواقص</div>}
        {ans > 0 && <div className="ph24" style={{ opacity: clamp(ans * 2) }}><Answer k={ans} hi={t > V.ajil - 0.05 ? eOut(p(t, V.ajil - 0.05, 0.25)) : 0} small /></div>}
      </div></div></div>
      <Composer empty />
      <TabBar on={0} />
    </>
  )
}

/* phone camera */
const PW = 290, PZ = 2.15, PH = Math.round(PW * 852 / 393), PY = 560
const onPh = (x: number, y: number) => [540 - (PW * PZ) / 2 + x * PZ, PY + y * PZ]
const MID = [540, PY + (PH * PZ) / 2], CMPF = onPh(PW / 2, PH - 50), THF = onPh(PW / 2, 280)
type K = { t: number; s: number; f: number[] }
const KEYS: K[] = [
  { t: -1, s: 1.0, f: MID }, { t: V.tilifonu, s: 1.0, f: MID }, { t: V.shin - 0.2, s: 1.7, f: CMPF }, { t: SENT + 0.15, s: 1.7, f: CMPF },
  { t: V.yaqra, s: 1.35, f: THF }, { t: V.awwal2 + 0.2, s: 1.35, f: THF }, { t: V.awwal2 + 0.6, s: 1.0, f: MID }, { t: 99, s: 1.0, f: MID },
]
const AT = [540, 1240]
function cam(t: number) {
  let i = 0; while (i < KEYS.length - 2 && t >= KEYS[i + 1].t) i++
  const a = KEYS[i], b = KEYS[i + 1], k = eIO(p(t, a.t, b.t - a.t))
  return { s: lerp(a.s, b.s, k), f: [lerp(a.f[0], b.f[0], k), lerp(a.f[1], b.f[1], k)] }
}

function PhonePart({ t }: { t: number }) {
  if (t < PH_IN - 0.05 || t > PH_OUT + 0.6) return null
  const c = cam(t), rise = eOut(p(t, PH_IN, 0.55)), out = eIO(p(t, PH_OUT, 0.3))
  const jet = sp(t, V.barra2 - 0.1, 0.5) * (1 - p(t, V.shin - 0.2, 0.25))
  const alert = sp(t, V.ajil - 0.05, 0.5)
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: 1 - out }}>
      <div style={{ position: 'absolute', inset: 0, transformOrigin: '0 0', transform: `translate(${AT[0]}px,${AT[1]}px) scale(${c.s}) translate(${-c.f[0]}px,${-c.f[1]}px)` }}>
        <div className="ph19" style={{ top: PY, transform: `translateX(-50%) translateY(${(1 - rise) * 1100 + Math.sin(t * 1.3) * 5}px) rotate(${Math.sin(t * 0.9) * 0.5}deg)` }}>
          <div style={{ zoom: PZ }}><Phone width={PW} time="9:41"><div className="app19"><Screen t={t} /></div></Phone></div>
        </div>
      </div>
      {jet > 0 && <Ico n="jet" x={190} y={1480} w={260} k={clamp(jet, 0, 1.08)} rot={-10} />}
      {alert > 0 && <Ico n="alert" x={180} y={1460} w={220} k={clamp(alert, 0, 1.08)} rot={-8} />}
    </div>
  )
}

function Save({ t }: { t: number }) {
  if (t < V.ehfz - 0.2) return null
  const k = sp(t, V.ehfz - 0.12, 0.5), saved = t > V.video + 0.05, fade = eIO(p(t, CUT - 0.4, 0.3))
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: 1 - fade }}>
      <Ico n="missing" x={540} y={900} w={340} k={clamp(sp(t, V.ehfz - 0.05, 0.55), 0, 1.08)} rot={-6} />
      <div className={'save24' + (saved ? ' on' : '')} style={{ transform: `translateX(-50%) scale(${clamp(k, 0, 1.08) * (t > V.video - 0.12 && t < V.video + 0.05 ? 0.92 : 1)})` }}><Bookmark size={56} strokeWidth={2.6} fill={saved ? '#fff' : 'none'} />{saved ? 'محفوظ' : 'احفظ'}</div>
    </div>
  )
}

export function Film24({ t }: { t: number }) {
  const kk = kick(t)
  const cream = eIO(p(t, CUT - 0.42, 0.36))
  return (
    <Stage width={1080} height={1920} unframed fidelity="realistic" accent="#d97757" greys="warm">
      {() => (
        <div className="f24">
          <div className="dots24" style={{ transform: `translate(${(t * 9) % 48}px, ${(t * 5) % 48}px)` }} />
          <div style={{ position: 'absolute', inset: 0, transform: `translate(${kk.x}px,${kk.y}px) scale(${1 + kk.z})`, transformOrigin: '540px 1100px' }}>
            <Hook t={t} />
            <Lesson t={t} />
            <Idea t={t} />
            <Connect t={t} />
            <PhonePart t={t} />
            <Save t={t} />
          </div>
          {t > PH_IN && t < PH_OUT + 0.6 && <div className="topfade24" style={{ opacity: 1 - eIO(p(t, PH_OUT, 0.5)) }} />}
          {cream > 0 && <div style={{ position: 'absolute', inset: 0, background: '#f8f1ea', opacity: cream }} />}
          <Captions t={t} />
          <img className="bug24" src={M + 'taqni-mark-white.svg'} />
        </div>
      )}
    </Stage>
  )
}
