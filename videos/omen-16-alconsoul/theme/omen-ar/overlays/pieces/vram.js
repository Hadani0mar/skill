import {specCard,stage2,ar,tile,cl,out,bk,RED} from '../../kit.js';
export const meta={duration:3,live:true};
export const defaults={label:"ذاكرة كرت الشاشة",value:"8GB",sub:"RTX 4060",icon:"nvidia",vAt:.3,sAt:.6};
const ART=Array.from({length:8},(_,i)=>`<g data-k="b${i}"><rect x="${112+(i%4)*72}" y="${372+(i>>2)*104}" width="60" height="88" rx="14" fill="#76b900"/><rect x="${126+(i%4)*72}" y="${390+(i>>2)*104}" width="32" height="8" rx="4" fill="#fff" opacity=".6"/></g>`).join('');
export function mount(el,props){const p={...defaults,...props};return specCard(el,p,ART,(s,t)=>{for(let i=0;i<8;i++)s.pop('b'+i,bk((t-.25-i*.17)/.25),142+(i%4)*72,416+(i>>2)*104)})}
