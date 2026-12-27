import {specCard,stage2,ar,tile,cl,out,bk,RED} from '../../kit.js';
export const meta={duration:3,live:true};
export const defaults={label:"كرت الشاشة",value:"RTX 4060",sub:"NVIDIA GeForce",icon:"nvidia",vAt:.3,sAt:.6,size:98};
const fan=(k,cx,cy,r)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#101015" stroke="#4a4a58" stroke-width="5"/><g data-k="${k}">${Array.from({length:7},(_,i)=>`<path transform="rotate(${i*360/7} ${cx} ${cy})" d="M${cx} ${cy}C${cx+r*.18} ${cy-r*.5} ${cx+r*.55} ${cy-r*.6} ${cx+r*.52} ${cy-r*.72}C${cx+r*.2} ${cy-r*.95} ${cx-r*.1} ${cy-r*.7} ${cx} ${cy}" fill="#76b900"/>`).join('')}</g><circle cx="${cx}" cy="${cy}" r="${r*.2}" fill="#2c2c36"/>`;
const ART=`<rect x="96" y="368" width="310" height="186" rx="24" fill="#23232c" stroke="#4a4a58" stroke-width="4"/><rect x="84" y="352" width="12" height="236" rx="4" fill="#9a9aa6"/>${fan('f1',178,461,68)}${fan('f2',326,461,68)}<rect x="150" y="554" width="180" height="18" fill="#e7b93c"/>`;
export function mount(el,props){const p={...defaults,...props};return specCard(el,p,ART,(s,t)=>{s.q('f1').setAttribute('transform',`rotate(${t*640} 178 461)`);s.q('f2').setAttribute('transform',`rotate(${-t*640} 326 461)`)})}
