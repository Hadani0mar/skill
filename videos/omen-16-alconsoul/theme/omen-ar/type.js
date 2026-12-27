// Giant type and the diamond opening, laid over a 3D scene or the footage.
import {stage2, ar, cl, out, bk, RED} from './kit.js';
/** lines: [{s, y, size, at, f, ltr, k:'slam'|'rise'|'stamp', x, o}] */
export function type(el, lines) {
  const s = stage2(el, `<defs><linearGradient id="$Gt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#08070b" stop-opacity=".78"/><stop offset="1" stop-color="#08070b" stop-opacity="0"/></linearGradient></defs>` + lines.map((l, i) => { const x = l.x ?? 540, a = {a: 'middle', ltr: l.ltr, w: 900};
    return l.k === 'stamp' ? `<g data-k="l${i}"><rect x="${x - l.w / 2}" y="${l.y - l.size * 1.02}" width="${l.w}" height="${l.size * 1.45}" rx="${l.size * .28}" fill="${l.bg ?? RED}"/>${ar(l.s, x, l.y, l.size, {...a, f: l.f ?? '#fff'})}</g>`
      : `<g data-k="l${i}">${l.k === 'slam' ? `<g data-k="e${i}">${ar(l.s, x, l.y, l.size, {...a, f: RED})}</g>` : ''}${ar(l.s, x, l.y, l.size, {...a, f: l.f ?? '#fff'})}</g>`; }).join(''));
  return t => lines.forEach((l, i) => { const u = t - l.at, g = s.q('l' + i), x = l.x ?? 540, cy = l.y - l.size * .35; if (u < 0 || (l.to && t >= l.to)) { g.setAttribute('opacity', 0); return; }
    const k = l.k === 'slam' ? 1 + 1.1 * Math.pow(1 - cl(u / .16), 2) + .05 * Math.exp(-6 * u) * Math.cos(u * 34) : l.k === 'stamp' ? 1 + 1.4 * Math.pow(1 - cl(u / .14), 2) : 1, rot = l.rot ?? 0;
    g.setAttribute('opacity', cl(u / .08)); g.setAttribute('transform', `translate(${x} ${cy + (l.k === 'rise' ? 40 * (1 - out(u / .3)) : 0)}) rotate(${rot}) scale(${k}) translate(${-x} ${-cy})`);
    if (l.k === 'slam') { const d = 9 + 46 * Math.exp(-7 * u); s.q('e' + i).setAttribute('transform', `translate(${-d} ${d * .75})`); } });
}
/** opens el through a diamond in the first .24 s, with a red edge running ahead */
export function aperture(el, on = true) {
  const box = document.createElement('div'); box.style.cssText = 'position:absolute;inset:0;overflow:hidden'; const edge = document.createElement('div'); edge.style.cssText = `position:absolute;inset:0;background:linear-gradient(135deg,#ff7a1a,${RED} 40%,#a00a2c)`;
  if (on) el.append(edge); el.append(box);
  const poly = r => `polygon(50% ${50 - r * .5625}%, ${50 + r}% 50%, 50% ${50 + r * .5625}%, ${50 - r}% 50%)`;
  return {box, seek(t) { if (!on) return; const a = 150 * Math.pow(cl((t + .034) / .2), 1.6), b = 150 * Math.pow(cl((t - .045) / .2), 1.6); edge.style.clipPath = poly(a); edge.style.display = b >= 149 ? 'none' : ''; box.style.clipPath = b >= 149 ? 'none' : poly(b); }};
}
