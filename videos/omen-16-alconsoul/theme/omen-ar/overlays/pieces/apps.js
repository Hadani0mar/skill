import {specCard,stage2,ar,tile,cl,out,bk,RED} from '../../kit.js';
export const meta={duration:3,live:true};
export const defaults={title:'مناسب لـ',groups:[]};   // groups: [{label, at, icons:[...]}]
export function mount(el,props){const p={...defaults,...props};const G=p.groups,h=170,top=250,W=850,H0=100+G.length*h+10;
const s=stage2(el,`<rect x="70" y="${top}" width="${W}" height="${H0}" rx="46" fill="url(#$Ga)" fill-opacity=".95" stroke="#fff" stroke-opacity=".14" stroke-width="2"/>${ar(p.title,872,top+74,44,{w:700,f:'#c9c9d2'})}${G.map((g,i)=>{const y=top+100+i*h;return `<g data-k="g${i}"><rect x="94" y="${y}" width="802" height="${h-18}" rx="32" fill="#fff" fill-opacity=".07"/>${ar(g.label,868,y+94,g.size??56,{w:900})}</g>${g.icons.map((k,j)=>`<g data-k="i${i}_${j}">${tile(k,118+j*130,y+20,112)}</g>`).join('')}`}).join('')}`);
return{seek(t){const o=p.life?out((t-p.life+.2)/.2):0,i=out(t/.25);s.q('root').setAttribute('opacity',i*(1-o));s.q('root').setAttribute('transform',`translate(0 ${40*(1-i)-80*o})`);G.forEach((g,a)=>{s.slide('g'+a,.22+.78*out((t-g.at)/.25),10);g.icons.forEach((k,j)=>s.pop(`i${a}_${j}`,bk((t-g.at-.08-j*.09)/.3),174+j*130,top+100+a*h+76))})}}}
