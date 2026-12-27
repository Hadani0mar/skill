import {specCard,stage2,ar,tile,cl,out,bk,RED} from '../../kit.js';
export const meta={duration:3,live:true};
export const defaults={label:"المعالج",value:"Core i9",sub:"الجيل 13 · HX",icon:"intel",vAt:.3,sAt:.6};
const pins=Array.from({length:7},(_,i)=>{const o=166+i*28;return [`M${o} 350V326`,`M${o} 582V606`,`M134 ${o+216}H110`,`M366 ${o+216}H390`]}).flat().join('');
const ART=`<path d="${pins}" stroke="#7a7a88" stroke-width="9" stroke-linecap="round"/><rect x="134" y="350" width="232" height="232" rx="28" fill="#23232c" stroke="#4a4a58" stroke-width="4"/>${Array.from({length:16},(_,i)=>`<rect data-k="c${i}" x="${158+(i%4)*48}" y="${374+(i>>2)*48}" width="40" height="40" rx="9" fill="#0a84ff"/>`).join('')}`;
export function mount(el,props){const p={...defaults,...props};return specCard(el,p,ART,(s,t)=>{for(let i=0;i<16;i++){const k=(i*7)%16;s.q('c'+i).setAttribute('opacity',.16+.84*cl((t-.25-k*.05)/.12)*(.72+.28*Math.sin(t*9+i*2.1)))}})}
