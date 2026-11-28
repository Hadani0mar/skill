import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import { createElement } from 'react'
import { Film8 as Film } from './Film8'
const root = createRoot(document.getElementById('root')!)
;(window as any).seek = (t: number) => { flushSync(() => root.render(createElement(Film, { t }))) }
const go = async () => {
  await Promise.all(['900 100px Kf', '800 100px Kf', '700 40px Kf', '900 40px In', '800 40px In', '600 40px In', '500 40px Jb'].map((f) => document.fonts.load(f, 'ابت abc')))
  const ims = ["claude_color","claude-code_color","tiktok_light","taqni-mark-white","excel","windows","apple","android"].map((n) => new Promise((r) => { const i = new Image(); i.onload = i.onerror = r; i.src = `./assets/m0/${n}.svg` }))
  await Promise.all(ims)
  ;(window as any).seek(0)
  await new Promise((r) => setTimeout(r, 300))
  ;(window as any).__ready = true
}
go()
