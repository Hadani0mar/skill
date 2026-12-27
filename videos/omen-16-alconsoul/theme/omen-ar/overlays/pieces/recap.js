import {specCard,stage2,ar,tile,cl,out,bk,RED} from '../../kit.js';
export const meta={duration:3,live:true};
export const defaults={cells:[],at:.2,step:.3};   // cells: [[label, value]]
export function mount(el,props){const p={...defaults,...props};const c=p.cells,pos=i=>[i%2?70:500,250+(i>>1)*150];
const s=stage2(el,c.map(([a,b],i)=>{const [x,y]=pos(i);return `<g data-k="k${i}"><rect x="${x}" y="${y}" width="420" height="136" rx="34" fill="url(#$Ga)" fill-opacity=".95" stroke="${RED}" stroke-opacity=".75" stroke-width="3"/>${ar(a,x+392,y+50,32,{w:700,f:'#c9c9d2'})}${ar(b,x+392,y+112,60,{a:'end',ltr:1,w:900})}</g>`}).join(''));
return{seek(t){const o=p.life?out((t-p.life+.2)/.2):0;c.forEach((_,i)=>{const [x,y]=pos(i);s.pop('k'+i,bk((t-p.at-i*p.step)/.32),x+210,y+68)});s.q('root').setAttribute('opacity',1-o)}}}
