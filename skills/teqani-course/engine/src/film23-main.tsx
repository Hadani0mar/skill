import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import { createElement } from 'react'
import { Film23 as Film } from './Film23'
const root = createRoot(document.getElementById('root')!)
;(window as any).seek = (t: number) => { flushSync(() => root.render(createElement(Film, { t }))) }
const go = async () => {
  await Promise.all(['700 60px Kf', '600 60px Kf', '500 20px Kf', '400 20px Kf', '700 60px Am', '900 100px In', '700 40px In', '600 30px "JetBrains Mono"'].map((f) => document.fonts.load(f, 'ابت abc 0123')))
  const srcs = ['claude_color', 'tiktok_light', 'taqni-mark-white'].map((n) => `./assets/m0/${n}.svg`).concat(['cap','manual','stack','page','bubble','toolbox','gear','exam','folder'].map((n) => `./assets/wx3/${n}.webp`))
  await Promise.all(srcs.map((s) => new Promise((r) => { const i = new Image(); i.onload = i.onerror = r; i.src = s })))
  ;(window as any).seek(0)
  await new Promise((r) => setTimeout(r, 300))
  ;(window as any).__ready = true
}
go()
