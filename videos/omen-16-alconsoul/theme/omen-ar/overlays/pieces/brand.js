import {specCard,stage2,ar,tile,cl,out,bk,RED} from '../../kit.js';
export const meta={duration:3,live:true};
export const defaults={aAt:.6,oAt:2.4};
export function mount(el,props){const p={...defaults,...props};const s=stage2(el,`<g data-k="t"><rect x="150" y="250" width="690" height="190" rx="46" fill="url(#$Ga)" fill-opacity=".95" stroke="#fff" stroke-opacity=".14" stroke-width="2"/>${ar('لمتابعين',495,318,40,{a:'middle',w:700,f:'#c9c9d2'})}<g data-k="q">${ar('محل القنصل',495,404,80,{a:'middle',w:900})}</g></g><g data-k="o"><rect x="150" y="470" width="690" height="200" rx="46" fill="url(#$Gr)"/>${tile('hp',186,506,128)}${ar('OMEN',575,614,128,{a:'middle',ltr:1,w:900})}</g>`);
return{seek(t){const o=p.life?out((t-p.life+.2)/.2):0;s.pop('t',bk(t/.35),495,345);s.slide('q',out((t-p.aAt)/.3));s.pop('o',bk((t-p.oAt)/.35),495,570);s.q('root').setAttribute('opacity',1-o);s.q('root').setAttribute('transform',`translate(0 ${-80*o})`)}}}
