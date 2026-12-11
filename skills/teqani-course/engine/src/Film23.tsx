import { Stage, Phone, Spinner, Bar } from '../../../stageshow/kit'
import { Check, ArrowUp, Plus, MessageCircle, FolderOpen, Code2, Shapes, Menu, Search, SlidersHorizontal, Mic, ChevronLeft, Bookmark, FileText, Sparkles, FileSpreadsheet, Presentation, FileType, Download, Wand2 } from 'lucide-react'
import './film16.css'
import './film19.css'
import './film20.css'
import './film23.css'

/* ---------- time helpers: every frame is a pure function of t ---------- */
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))
const p = (t: number, t0: number, d: number) => clamp((t - t0) / d)
const eOut = (x: number) => 1 - Math.pow(1 - x, 3)
const eIO = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)
const spring = (x: number) => (x <= 0 ? 0 : 1 - Math.exp(-6 * x) * Math.cos(9 * x))
const sp = (t: number, t0: number, d = 0.55) => clamp(spring(p(t, t0, d)), 0, 1.08)
const lerp = (a: number, b: number, k: number) => a + (b - a) * k
const typed = (s: string, t: number, t0: number, d: number) => s.slice(0, Math.floor(clamp((t - t0) / d) * s.length))
const M = './assets/m0/', WX = './assets/wx3/'

/* ---------- word starts measured with Whisper (t1.wav) ---------- */
export const V = {
  allam: 0, haja: 0.68, ydirha: 2.42, kul: 3.06, dars: 4.14, thalith: 4.52, kors: 5.40, maharat: 6.20,
  mahara: 7.48, kutayyib: 8.24, taalimat: 8.64, taatih: 9.32, liklod: 9.82, marra: 10.18, wahu: 10.82, yarja: 11.28, wahdu: 11.98, yahtaj: 12.48,
  takhdim: 13.34, majani: 14.06, qaida: 14.94, ay: 16.14, haja2: 16.42, tawd: 16.94, tashrah: 17.32, kulmarra: 18.18, dirha: 18.88, mahara2: 19.32,
  kif: 19.90, shaghel: 20.62, skill: 21.02, creator: 21.44, idadat: 22.00, qolah: 22.82, kulma: 23.64, muhadra: 24.46, tall: 25.04, mulakhas: 25.60,
  khamsa: 26.94, imtihan: 28.12, yabni: 28.74, mahara3: 29.28, tahfadh: 30.02, wmin: 30.84, tawa: 31.22, tabat: 31.62, muhadra2: 32.32, tiktib: 32.82,
  lakhis: 33.38, ytla: 34.06, binafs: 34.82, kulmarra3: 35.66, ehfz: 36.46, video: 36.90, tabe: 37.58, dars4: 38.50, end: 39.43,
}
export const CUT = 37.72                 // the channel's own ending takes over here (film21e)
const PH_IN = V.kif - 0.05, PH_OUT = V.ehfz - 0.3

/* ---------- captions: minimal "top-line", sky tone ---------- */
type Wd = [string, number, number?]
const WORDS: Wd[][] = [
  [['علّم', 0, 1], ['كلود', 0.40, 1], ['حاجة', 0.68], ['مرة', 1.42], ['وحدة…', 1.70, 1]],
  [['ويديرها', 2.42], ['كل', 3.06, 3], ['مرة', 3.30, 3], ['بروحه.', 3.60, 1]],
  [['الدرس', 4.14], ['الثالث', 4.52, 2], ['من', 5.12], ['كورس', 5.40, 1], ['كلود:', 5.72, 1]],
  [['المهارات.', 6.20, 3]],
  [['المهارة', 7.48, 1], ['كتيّب', 8.24, 2], ['تعليمات،', 8.64]],
  [['تعطيه', 9.32], ['لكلود', 9.82, 1], ['مرة،', 10.18, 1]],
  [['وهو', 10.82], ['يرجعله', 11.28], ['وحده', 11.98, 1], ['كل', 12.22], ['ما', 12.40], ['يحتاجه،', 12.48]],
  [['وتخدم', 13.34], ['حتى', 13.68], ['في', 13.94], ['المجاني.', 14.06, 3]],
  [['والقاعدة', 14.94, 1], ['بسيطة:', 15.54]],
  [['أي', 16.14], ['حاجة', 16.42], ['تعاود', 16.94, 2], ['تشرحها', 17.32], ['لكلود', 17.80], ['كل', 18.18, 1], ['مرة…', 18.46, 1]],
  [['ديرها', 18.88, 1], ['مهارة.', 19.32, 3]],
  [['كيف؟', 19.90, 1], ['شغّل', 20.62], ['skill-creator', 21.02, 3], ['من', 21.86], ['الإعدادات،', 22.00, 1]],
  [['وقوله:', 22.82], ['«كل', 23.64], ['ما', 23.92], ['نبعتلك', 24.02], ['محاضرة،', 24.46, 1]],
  [['طلّعلي', 25.04], ['ملخص', 25.60, 1], ['في', 26.08], ['صفحة', 26.24, 1], ['وحدة،', 26.56, 1]],
  [['وخمس', 26.94, 1], ['أسئلة', 27.58, 1], ['زي', 27.94], ['الامتحان»', 28.12, 2]],
  [['يبنيلك', 28.74], ['المهارة،', 29.28, 1], ['وتحفظها.', 30.02, 3]],
  [['ومن', 30.84], ['توا؟', 31.22, 1], ['تبعت', 31.62], ['أي', 32.06], ['محاضرة', 32.32, 1]],
  [['وتكتب:', 32.82], ['«لخّص»…', 33.38, 3]],
  [['ويطلعلك', 34.06], ['بنفس', 34.82, 1], ['الشكل،', 35.20, 1], ['كل', 35.66, 2], ['مرة.', 35.98, 2]],
  [['احفظ', 36.46, 3], ['الفيديو،', 36.90, 1]],
]
function Captions({ t }: { t: number }) {
  const gi = WORDS.findIndex((g, i) => t >= g[0][1] - 0.08 && (i === WORDS.length - 1 || t < WORDS[i + 1][0][1] - 0.08))
  if (gi < 0 || t > CUT) return null
  const g = WORDS[gi], next = WORDS[gi + 1]?.[0][1] ?? 99
  const out = p(t, next - 0.2, 0.12)
  const active = g.reduce((a, w, i) => (t >= w[1] ? i : a), -1)
  return (
    <div className="cap23" style={{ opacity: 1 - out, filter: `blur(${out * 8}px)` }}>
      {g.map(([txt, s, lvl = 0], i) => {
        if (t < s - 0.03) return null
        const q = 1 - Math.pow(1 - clamp((t - s + 0.03) / 0.2), 3)
        const st: any = { opacity: Math.min(1, q * 1.6), filter: `blur(${((1 - q) * 9).toFixed(2)}px)`, transform: `translateY(${((1 - q) * 11).toFixed(2)}px)` }
        const ltr = /[A-Za-z]/.test(txt)
        const body = ltr ? <span dir="ltr">{txt}</span> : txt
        if (lvl === 3) {
          const hi = clamp((t - s) / 0.18)
          return <span key={i} className="w hl" style={st}><em style={{ transform: `scaleX(${0.2 + 0.8 * hi})`, opacity: hi }} /><b>{body}</b>{i === active && <u />}</span>
        }
        if (lvl === 2) return <span key={i} className="w sf" style={{ ...st, color: '#c4461c' }}>{body}</span>
        if (lvl === 1) return <span key={i} className="w bd" style={{ ...st, color: '#10132a' }}>{body}</span>
        return <span key={i} className="w" style={{ ...st, color: 'rgba(16,19,42,.6)' }}>{body}</span>
      })}
    </div>
  )
}

/* ---------- camera kicks on stressed words ---------- */
const KICKS: [number, number][] = [
  [V.ydirha, 0.6], [V.kul, 0.5], [V.thalith, 0.7], [V.maharat, 0.8], [V.kutayyib, 0.4], [V.marra, 0.5], [V.wahdu, 0.5], [V.majani, 0.7],
  [V.tawd, 0.4], [V.mahara2, 0.9], [V.creator, 0.5], [V.yabni, 0.4], [V.tahfadh, 0.6], [V.lakhis, 0.6], [V.kulmarra3, 0.6], [V.ehfz, 0.6],
]
function kick(t: number) {
  let z = 0, x = 0, y = 0
  KICKS.forEach(([s, a], i) => { const u = t - s; if (u > 0 && u < 0.5) { const d = Math.exp(-u * 9); z += 0.03 * a * d; x += Math.sin(u * 70 + i) * 8 * a * d; y += Math.cos(u * 61 + i) * 6 * a * d } })
  return { z, x, y }
}

const Ico = ({ n, x, y, w, k = 1, rot = 0, style = {} }: any) => k <= 0.001 ? null : (
  <img className="ico23" src={WX + n + '.webp'} style={{ left: x - w / 2, top: y - w / 2, width: w, height: w, transform: `scale(${k}) rotate(${rot}deg)`, opacity: clamp(k * 1.5), ...style }} />
)
const Star = ({ s = 18, rot = 0 }: { s?: number; rot?: number }) => <img src={M + 'claude_color.svg'} style={{ width: s, height: s, transform: `rotate(${rot}deg)` }} />

/* the result: a one-page summary with exam questions */
const BUL = ['الخلية هي وحدة الحياة', 'النواة تتحكم في الخلية', 'الميتوكوندريا تنتج الطاقة', 'الغشاء ينظم الدخول والخروج']
const QS = ['شن وظيفة النواة؟', 'علّل: الميتوكوندريا مصنع الطاقة', 'قارن بين الخلية النباتية والحيوانية']
function Summary({ title, fill = 1, qfill = 1 }: { title: string; fill?: number; qfill?: number }) {
  return (
    <div className="sum23">
      <div className="hd"><Star s={34} />{title}</div>
      <div className="sub">ملخص في صفحة وحدة</div>
      {BUL.map((b, i) => <div key={i} className="bl" style={{ opacity: clamp(fill * 4 - i) }}><i />{b}</div>)}
      <div className="qh" style={{ opacity: clamp(qfill * 2) }}>5 أسئلة زي الامتحان</div>
      {QS.map((q, i) => <div key={i} className="q" style={{ opacity: clamp(qfill * 3 - i) }}><b>{i + 1}</b>{q}</div>)}
    </div>
  )
}

function Hook({ t }: { t: number }) {
  if (t > V.dars + 0.2) return null
  const out = eIO(p(t, V.dars - 0.28, 0.3))
  const fill = lerp(0.55, 1, eOut(p(t, 0, 1.2))), qfill = lerp(0.35, 1, eOut(p(t, 0.3, 1.4)))
  const stamp = sp(t, V.ydirha - 0.05, 0.45)
  const more = (i: number) => eOut(p(t, V.kul + i * 0.28, 0.35))
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: 1 - out, filter: `blur(${out * 14}px)`, transform: `translateY(${-out * 200}px)` }}>
      <Ico n="stack" x={230} y={820} w={400} rot={-8 + Math.sin(t * 2) * 2} />
      <div className="lbl23" style={{ top: 1020, left: -700 }}><span className="chip23" style={{ font: '700 32px Kf', padding: '10px 22px' }}>محاضرة · 24 صفحة</span></div>
      {/* later lectures, same format */}
      {[2, 1].map((i) => more(i) > 0 && (
        <div key={i} className="card23" style={{ left: 460 + i * 26, top: 610 - i * 30, transformOrigin: '100% 0', transform: `scale(1.22) rotate(${3 + i * 3}deg) translateX(${(1 - more(i)) * 200}px)`, opacity: more(i) * 0.9 }}>
          <Summary title={`محاضرة ${7 + i}`} />
        </div>
      ))}
      <div className="card23" style={{ left: 440, top: 640, transformOrigin: '100% 0', transform: `scale(1.22) rotate(${-2 + Math.sin(t * 0.8)}deg)` }}>
        <Summary title="محاضرة 7" fill={fill} qfill={qfill} />
        {stamp > 0 && <div style={{ position: 'absolute', left: -40, top: -36, transform: `scale(${lerp(1.7, 1, clamp(stamp))}) rotate(-8deg)`, opacity: clamp(stamp * 2) }}><span className="chip23 clay" style={{ font: '700 34px Kf' }}><Check size={34} strokeWidth={3} /> بروحه</span></div>}
      </div>
      <Ico n="exam" x={300} y={1420} w={240} rot={-10} k={clamp(sp(t, 1.0, 0.5), 0, 1.08)} />
      <svg style={{ position: 'absolute', left: 250, top: 1090, width: 220, height: 160, overflow: 'visible' }}>
        <path d="M10 20 C 90 130, 150 120, 200 70" fill="none" stroke="#e0652f" strokeWidth="9" strokeLinecap="round" strokeDasharray="320" strokeDashoffset={320 * (1 - eOut(p(t, 0.1, 0.6)))} />
        <path d="M172 54 L 204 66 L 190 98" fill="none" stroke="#e0652f" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" opacity={p(t, 0.6, 0.1)} />
      </svg>
    </div>
  )
}

function Lesson({ t }: { t: number }) {
  const a = V.dars - 0.05, b = V.mahara - 0.32
  if (t < a - 0.05 || t > b + 0.3) return null
  const inK = eOut(p(t, a, 0.3)), out = eIO(p(t, b, 0.25))
  const roll = eIO(p(t, V.thalith - 0.05, 0.3))
  const chip = sp(t, V.kors - 0.05, 0.5), tb = sp(t, V.maharat - 0.08, 0.55)
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: inK * (1 - out), filter: `blur(${(1 - inK) * 12 + out * 12}px)`, transform: `scale(${lerp(0.92, 1, inK) + out * 0.1})` }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 560, textAlign: 'center', font: '900 470px/1 In', color: '#10132a', letterSpacing: '-.04em', transform: `translateY(${-tb * 120}px) scale(${1 - tb * 0.35})` }}>
        <span style={{ display: 'inline-block', height: '1em', overflow: 'hidden', verticalAlign: 'top' }}><span style={{ display: 'block' }}>0</span></span>
        <span style={{ display: 'inline-block', height: '1em', overflow: 'hidden', verticalAlign: 'top' }}><span style={{ display: 'block', transform: `translateY(${-roll}em)` }}>2<br />3</span></span>
      </div>
      <div className="lbl23" style={{ top: 1100 - tb * 160, transform: `scale(${clamp(chip, 0, 1.08)})`, opacity: clamp(chip * 2) }}>
        <span className="chip23 clay"><img src={M + 'claude_color.svg'} style={{ width: 44, height: 44, filter: 'brightness(0) invert(1)' }} />كورس كلود</span>
      </div>
      {tb > 0 && (
        <>
          <Ico n="toolbox" x={540} y={1250} w={420} k={clamp(tb, 0, 1.08)} rot={-4} />
          <div className="lbl23" style={{ top: 1470, transform: `scale(${clamp(tb, 0, 1.06)})` }}><span className="chip23 ink" style={{ font: '700 56px Kf', padding: '14px 40px' }}>المهارات</span></div>
        </>
      )}
    </div>
  )
}

/* what a skill is: a booklet of instructions Claude keeps and opens when needed */
function WhatIs({ t }: { t: number }) {
  const a = V.mahara - 0.12, b = V.qaida - 0.3
  if (t < a - 0.05 || t > b + 0.35) return null
  const out = eIO(p(t, b, 0.3))
  const book = sp(t, a, 0.55), md = sp(t, V.kutayyib - 0.05, 0.55)
  const give = eIO(p(t, V.taatih, 0.55))            // book + card fly into Claude
  const claude = sp(t, V.taatih + 0.1, 0.55)
  const shelf = eOut(p(t, V.wahu - 0.1, 0.45))
  const pull = eIO(p(t, V.wahdu - 0.1, 0.4)), req = sp(t, V.yarja - 0.1, 0.5)
  const free = sp(t, V.majani - 0.08, 0.5)
  const line = (s: string, i: number) => typed(s, t, V.taalimat + i * 0.25, 0.35)
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: 1 - out, filter: `blur(${out * 12}px)` }}>
      {give < 1 && (
        <div style={{ position: 'absolute', inset: 0, transform: `translate(${give * 0}px, ${give * 140}px) scale(${1 - give * 0.75})`, transformOrigin: '540px 1080px', opacity: 1 - p(give, 0.7, 0.3) }}>
          <Ico n="manual" x={540} y={760} w={400} k={clamp(book, 0, 1.08)} rot={-6} />
          {md > 0 && (
            <div className="card23 md23" style={{ left: 220, top: 990, transform: `scale(${clamp(md, 0, 1.05)}) rotate(2deg)`, opacity: clamp(md * 2) }}>
              <div className="fn"><i />SKILL.md</div>
              <div><span className="dash">---</span></div>
              <div><span className="k">name:</span> {line('lecture-summary', 0)}</div>
              <div><span className="k">description:</span> <span className="v">{line('لما يبعتلك محاضرة', 1)}</span></div>
              <div><span className="dash">---</span></div>
              <div className="v" style={{ display: 'block', textAlign: 'right' }}>{line('ملخص في صفحة + 5 أسئلة امتحان', 2)}</div>
            </div>
          )}
        </div>
      )}
      {claude > 0 && (
        <div style={{ position: 'absolute', left: 540 - 150, top: 900 - 150, width: 300, height: 300, borderRadius: 80, background: '#fff', boxShadow: '0 34px 80px rgba(20,30,90,.3)', display: 'grid', placeItems: 'center', transform: `scale(${clamp(claude, 0, 1.08)}) translateY(${-shelf * 120}px)` }}>
          <Star s={170} rot={(t - V.taatih) * 30} />
        </div>
      )}
      {t > V.marra - 0.1 && t < V.wahu && <div className="lbl23" style={{ top: 1140, transform: `scale(${clamp(sp(t, V.marra - 0.1, 0.45), 0, 1.06)})` }}><span className="chip23 clay">مرة وحدة</span></div>}
      {shelf > 0 && (
        <>
          {req > 0 && <div className="bub23" style={{ top: 1010, right: 140, transform: `scale(${clamp(req, 0, 1.06)})`, transformOrigin: '100% 100%', opacity: clamp(req * 2) }}>«لخّص المحاضرة»</div>}
          {[['ملخص', 0], ['إيميلات', 1], ['جداول', 2]].map(([n, i]: any) => {
            const on = i === 0, k = shelf, lift = on ? pull : 0
            const x = 270 + i * 270, y = 1330 - lift * 120
            return (
              <div key={n} style={{ position: 'absolute', left: x - 120, top: y - 120, width: 240, textAlign: 'center', opacity: k * (on ? 1 : lerp(1, 0.45, pull)), transform: `translateY(${(1 - k) * 80}px) scale(${on ? 1 + lift * 0.15 : 1})` }}>
                <img className="ico23" src={WX + 'manual.webp'} style={{ position: 'static', width: 190, height: 190 }} />
                <div><span className={'chip23' + (on && pull > 0.5 ? ' clay' : '')} style={{ font: '700 30px Kf', padding: '8px 20px' }}>{n}</span></div>
              </div>
            )
          })}
        </>
      )}
      {free > 0 && <div className="lbl23" style={{ top: 1560, transform: `scale(${clamp(free, 0, 1.08)}) rotate(-2deg)` }}><span className="chip23 green" style={{ font: '800 52px Kf', padding: '16px 38px' }}><Check size={46} strokeWidth={3.2} /> حتى في المجاني</span></div>}
    </div>
  )
}

/* the rule: anything you keep re-explaining → make it a skill */
const ASK = 'لخّصلي المحاضرة في صفحة و5 أسئلة…'
function Rule({ t }: { t: number }) {
  const a = V.qaida - 0.15, b = PH_IN - 0.25
  if (t < a - 0.05 || t > b + 0.35) return null
  const out = eIO(p(t, b, 0.3))
  const tag = sp(t, a, 0.5)
  const merge = eIO(p(t, V.dirha - 0.05, 0.4)), stamp = sp(t, V.mahara2 - 0.08, 0.45)
  const bub = (i: number) => sp(t, [V.haja2, V.tashrah, V.kulmarra][i] - 0.12, 0.5)
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: 1 - out, filter: `blur(${out * 12}px)` }}>
      <div className="lbl23" style={{ top: 560, transform: `scale(${clamp(tag, 0, 1.06)})`, opacity: 1 - merge }}><span className="chip23 ink">القاعدة</span></div>
      <Ico n="bubble" x={190} y={900} w={220} k={clamp(sp(t, V.ay - 0.1, 0.5), 0, 1.08) * (1 - merge)} rot={-10} />
      {[0, 1, 2].map((i) => {
        const k = bub(i)
        if (k <= 0) return null
        const y = lerp(800 + i * 190, 1080, merge)
        return (
          <div key={i} className="bub23" style={{ top: y, transform: `scale(${clamp(k, 0, 1.06) * (1 - merge * 0.7)})`, transformOrigin: '100% 100%', opacity: clamp(k * 2) * (1 - p(merge, 0.6, 0.4)) }}>
            {ASK}<span className="n">مرة {i + 1}</span>
          </div>
        )
      })}
      {merge > 0 && (
        <>
          <Ico n="manual" x={540} y={1080} w={420} k={clamp(sp(t, V.dirha + 0.1, 0.5), 0, 1.08)} rot={-6} />
          {stamp > 0 && <div className="lbl23" style={{ top: 1330, transform: `scale(${lerp(1.7, 1, clamp(stamp))}) rotate(-4deg)`, opacity: clamp(stamp * 2) }}><span className="chip23 clay" style={{ font: '800 60px Kf', padding: '16px 44px' }}>مهارة</span></div>}
        </>
      )}
    </div>
  )
}

/* ---------- the Claude phone app ---------- */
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
const Tg = ({ on }: { on: number }) => (
  <span className="tg23" style={{ background: on > 0.5 ? '#d97757' : '#dcd6c9' }}><i style={{ transform: `translateX(${on * 15}px)` }} /></span>
)
const P1 = 'كل ما نبعتلك محاضرة، طلّعلي ملخص في صفحة وحدة، وخمس أسئلة زي الامتحان'
const SENT1 = V.yabni - 0.25, SENT2 = V.lakhis + 0.32

function Screen({ t }: { t: number }) {
  // 1. Settings › Capabilities › Skills: switch on skill-creator
  if (t < V.qolah - 0.1) {
    const on = eIO(p(t, V.creator - 0.1, 0.25))
    const rows: [any, string, string, number][] = [[FileType, 'docx', 'Create and edit Word documents', 1], [FileSpreadsheet, 'xlsx', 'Create and edit spreadsheets', 1], [Presentation, 'pptx', 'Create and edit presentations', 1], [Wand2, 'skill-creator', 'Create skills through conversation', on]]
    return (
      <>
        <div className="top19" />
        <div className="hdr19"><span className="ib"><ChevronLeft size={20} /></span><span className="grow" /><b style={{ font: '700 16px In' }}>Capabilities</b><span className="grow" /><span className="ib" /></div>
        <div className="body19"><div className="set23">
          <div className="sec">SKILLS</div>
          {rows.map(([I, n, d, o]) => (
            <div key={n} className={'row' + (n === 'skill-creator' && t > V.skill - 0.2 ? ' hi' : '')}>
              <span className="ri"><I size={16} /></span><span className="rt"><b>{n}</b><span>{d}</span></span><Tg on={o} />
            </div>
          ))}
          <div className="row" style={{ opacity: 0.55 }}><span className="ri"><Plus size={16} /></span><span className="rt"><b>Add skill</b><span>Upload a skill</span></span></div>
        </div></div>
      </>
    )
  }
  // 2. tell Claude what you want, once
  if (t < SENT1 + 0.4) {
    const txt = typed(P1, t, V.kulma - 0.15, 4.35), sent = t > SENT1
    return (
      <>
        <div className="top19" />
        <div className="hdr19"><span className="ib"><Menu size={19} /></span><span className="grow" /><span className="ib"><Search size={18} /></span></div>
        <div className="body19">{!sent ? <div className="home19"><Star s={34} /></div> : (
          <div className="th19" style={{ inset: 0 }}><div className="msgs"><div className="ub19">{P1}</div><div className="thk19"><Star s={16} /><Spinner size={13} /> Reading skill-creator…</div></div></div>
        )}</div>
        <Composer empty={sent || !txt} sendOn={!sent && txt.length > 0} press={t > SENT1 - 0.12 && t < SENT1}>
          <span>{txt}</span>{!sent && txt.length < P1.length && <i className="kc19" />}
        </Composer>
        <TabBar on={0} />
      </>
    )
  }
  // 3. Claude builds the skill; save it
  if (t < V.wmin + 0.3) {
    const prog = eOut(p(t, V.yabni, 1.0)), saved = t > V.tahfadh + 0.12
    return (
      <>
        <div className="top19" />
        <div className="hdr19"><span className="ib"><Menu size={19} /></span><span className="grow" /><b style={{ font: '650 13px In' }}>Lecture summary skill</b><span className="grow" /><span className="ib"><Search size={18} /></span></div>
        <div className="body19"><div className="th19" style={{ inset: 0 }}><div className="msgs">
          <div className="ub19">{P1}</div>
          <div className="use23"><Sparkles size={11} /> Used skill-creator</div>
          <div className="skc23" style={{ transform: `translateY(${(1 - eOut(p(t, V.yabni - 0.1, 0.35))) * 20}px)`, opacity: p(t, V.yabni - 0.1, 0.2) }}>
            <div className="top"><span className="fi"><FileText size={16} /></span><span className="nm"><b>lecture-summary</b><span>SKILL.md · {prog < 1 ? 'building…' : 'ready'}</span></span></div>
            <div className="pb"><i style={{ width: `${prog * 100}%` }} /></div>
            {prog >= 1 && <span className={'btn' + (saved ? ' ok' : '')} style={{ transform: `scale(${t > V.tahfadh - 0.05 && t < V.tahfadh + 0.1 ? 0.92 : 1})` }}>{saved ? <><Check size={12} /> Saved</> : <><Download size={12} /> Save skill</>}</span>}
          </div>
        </div></div></div>
        <Composer empty />
        <TabBar on={0} />
      </>
    )
  }
  // 4. any lecture + one word
  const att = eOut(p(t, V.tabat - 0.05, 0.35)), word = typed('لخّص', t, V.tiktib + 0.15, 0.3), sent = t > SENT2
  if (!sent) {
    return (
      <>
        <div className="top19" />
        <div className="hdr19"><span className="ib"><Menu size={19} /></span><span className="grow" /><span className="ib"><Search size={18} /></span></div>
        <div className="body19"><div className="home19"><Star s={34} /></div></div>
        <Composer sendOn={att > 0.5} press={t > SENT2 - 0.12}>
          {att > 0 && <div style={{ opacity: att, transform: `translateY(${(1 - att) * 10}px)`, marginBottom: 6, textAlign: 'left' }}><span className="att23"><span className="pdf">PDF</span><span><b>محاضرة-8.pdf</b><span>31 pages</span></span></span></div>}
          <span>{word}</span>{t > V.tiktib && word.length < 4 && <i className="kc19" />}
        </Composer>
        <TabBar on={0} />
      </>
    )
  }
  const ans = eOut(p(t, V.ytla - 0.05, 0.9))
  return (
    <>
      <div className="top19" />
      <div className="hdr19"><span className="ib"><Menu size={19} /></span><span className="grow" /><b style={{ font: '650 13px In' }}>محاضرة 8</b><span className="grow" /><span className="ib"><Search size={18} /></span></div>
      <div className="body19"><div className="th19" style={{ inset: 0 }}><div className="msgs">
        <div className="ub19" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}><span className="att23" style={{ alignSelf: 'flex-start' }}><span className="pdf">PDF</span><span><b>محاضرة-8.pdf</b><span>31 pages</span></span></span>لخّص</div>
        {t > V.ytla - 0.3 && <div className="use23"><Sparkles size={11} /> Used lecture-summary</div>}
        {ans > 0 && (
          <div className="ans23" style={{ opacity: clamp(ans * 2) }}>
            <h4>ملخص محاضرة 8 · في صفحة وحدة</h4>
            {BUL.map((b, i) => <div key={i} className="l" style={{ opacity: clamp(ans * 5 - i) }}><i />{b}</div>)}
            <div className="qh" style={{ opacity: clamp(ans * 5 - 4) }}>5 أسئلة زي الامتحان</div>
            {QS.slice(0, 2).map((q, i) => <div key={i} className="l" style={{ opacity: clamp(ans * 5 - 4) }}><b style={{ color: '#2f55c9', font: '700 11px In' }}>{i + 1}</b>{q}</div>)}
          </div>
        )}
      </div></div></div>
      <Composer empty />
      <TabBar on={0} />
    </>
  )
}

/* phone camera */
const PW = 290, PZ = 2.15, PH = Math.round(PW * 852 / 393), PY = 560
const onPh = (x: number, y: number) => [540 - (PW * PZ) / 2 + x * PZ, PY + y * PZ]
const MID = [540, PY + (PH * PZ) / 2], SETF = onPh(PW / 2, 250), CMPF = onPh(PW / 2, PH - 50), THF = onPh(PW / 2, 260)
type K = { t: number; s: number; f: number[] }
const KEYS: K[] = [
  { t: -1, s: 1.0, f: MID }, { t: V.shaghel, s: 1.0, f: MID }, { t: V.skill, s: 1.45, f: SETF },
  { t: V.qolah - 0.15, s: 1.45, f: SETF }, { t: V.kulma - 0.2, s: 1.7, f: CMPF }, { t: SENT1 + 0.2, s: 1.7, f: CMPF },
  { t: V.yabni + 0.2, s: 1.3, f: THF }, { t: V.wmin + 0.2, s: 1.3, f: THF }, { t: V.tabat - 0.1, s: 1.6, f: CMPF },
  { t: SENT2 + 0.1, s: 1.6, f: CMPF }, { t: V.ytla + 0.1, s: 1.3, f: THF }, { t: V.kulmarra3 - 0.1, s: 1.3, f: THF }, { t: V.kulmarra3 + 0.4, s: 1.0, f: MID }, { t: 99, s: 1.0, f: MID },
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
  // satellites from the icon library
  const gear = sp(t, V.shaghel - 0.1, 0.5) * (1 - p(t, V.qolah - 0.3, 0.25))
  const lect = p(t, V.tabat - 0.6, 0.55), lIn = eIO(lect), lOut = p(t, V.tabat - 0.05, 0.25)
  const folder = sp(t, V.kulmarra3 - 0.05, 0.5)
  const manual = sp(t, V.tahfadh + 0.05, 0.5) * (1 - p(t, V.wmin + 0.2, 0.25))
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: 1 - out }}>
      <div style={{ position: 'absolute', inset: 0, transformOrigin: '0 0', transform: `translate(${AT[0]}px,${AT[1]}px) scale(${c.s}) translate(${-c.f[0]}px,${-c.f[1]}px)` }}>
        <div className="ph19" style={{ top: PY, transform: `translateX(-50%) translateY(${(1 - rise) * 1100 + Math.sin(t * 1.3) * 5}px) rotate(${Math.sin(t * 0.9) * 0.5}deg)` }}>
          <div style={{ zoom: PZ }}><Phone width={PW} time="9:41"><div className="app19"><Screen t={t} /></div></Phone></div>
        </div>
      </div>
      {gear > 0 && <Ico n="gear" x={160} y={1500} w={240} k={clamp(gear, 0, 1.08)} rot={-8} />}
      {manual > 0 && <Ico n="manual" x={160} y={1480} w={250} k={clamp(manual, 0, 1.08)} rot={-8} />}
      {lect > 0 && lOut < 1 && <Ico n="stack" x={lerp(-180, 300, lIn)} y={lerp(1700, 1500, lIn)} w={lerp(300, 160, lIn)} k={1 - lOut} rot={lerp(-25, -6, lIn)} />}
      {folder > 0 && (
        <>
          <Ico n="folder" x={170} y={1470} w={250} k={clamp(folder, 0, 1.08)} rot={-6} />
          {[0, 1, 2].map((i) => { const k = eOut(p(t, V.kulmarra3 + 0.1 + i * 0.12, 0.3)); return k > 0 && <div key={i} style={{ position: 'absolute', left: 120 + i * 40, top: 1280 - i * 36, transform: `rotate(${-10 + i * 6}deg) scale(${k})`, opacity: k }}><span className="chip23" style={{ font: '700 26px Kf', padding: '8px 18px' }}>ملخص {8 + i}</span></div> })}
        </>
      )}
    </div>
  )
}

function Save({ t }: { t: number }) {
  if (t < V.ehfz - 0.2) return null
  const k = sp(t, V.ehfz - 0.12, 0.5), saved = t > V.video + 0.05, fade = eIO(p(t, CUT - 0.4, 0.3))
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: 1 - fade }}>
      <Ico n="cap" x={540} y={900} w={360} k={clamp(sp(t, V.ehfz - 0.05, 0.55), 0, 1.08)} rot={-6} />
      <div className={'save23' + (saved ? ' on' : '')} style={{ transform: `translateX(-50%) scale(${clamp(k, 0, 1.08) * (t > V.video - 0.12 && t < V.video + 0.05 ? 0.92 : 1)})` }}><Bookmark size={56} strokeWidth={2.6} fill={saved ? '#fff' : 'none'} />{saved ? 'محفوظ' : 'احفظ'}</div>
    </div>
  )
}

export function Film23({ t }: { t: number }) {
  const kk = kick(t)
  const cream = eIO(p(t, CUT - 0.42, 0.36))
  return (
    <Stage width={1080} height={1920} unframed fidelity="realistic" accent="#d97757" greys="warm">
      {() => (
        <div className="f23">
          <div className="dots23" style={{ transform: `translate(${(t * 9) % 48}px, ${(t * 5) % 48}px)` }} />
          <div style={{ position: 'absolute', inset: 0, transform: `translate(${kk.x}px,${kk.y}px) scale(${1 + kk.z})`, transformOrigin: '540px 1100px' }}>
            <Hook t={t} />
            <Lesson t={t} />
            <WhatIs t={t} />
            <Rule t={t} />
            <PhonePart t={t} />
            <Save t={t} />
          </div>
          {t > PH_IN && t < PH_OUT + 0.6 && <div className="topfade23" style={{ opacity: 1 - eIO(p(t, PH_OUT, 0.5)) }} />}
          {cream > 0 && <div style={{ position: 'absolute', inset: 0, background: '#f8f1ea', opacity: cream }} />}
          <Captions t={t} />
          <img className="bug23" src={M + 'taqni-mark-white.svg'} />
        </div>
      )}
    </Stage>
  )
}
