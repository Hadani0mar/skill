import {specCard,stage2,ar,tile,cl,out,bk,RED} from '../../kit.js';
export const meta={duration:3,live:true};
export const defaults={label:"حجم الشاشة",value:"16",sub:"إنش",icon:null,vAt:.3,sAt:.6,size:150};
const ART=`<rect x="104" y="342" width="292" height="196" rx="16" fill="#0d0d12" stroke="#8a8a98" stroke-width="7"/><path d="M76 556H424L404 582H96Z" fill="#8a8a98"/><path data-k="dg" d="M124 520L376 360" stroke="${RED}" stroke-width="9" stroke-linecap="round" stroke-dasharray="300"/><circle data-k="d1" cx="124" cy="520" r="13" fill="${RED}"/><circle data-k="d2" cx="376" cy="360" r="13" fill="${RED}"/>`;
export function mount(el,props){const p={...defaults,...props};return specCard(el,p,ART,(s,t)=>{const v=out((t-.35)/.6);s.q('dg').setAttribute('stroke-dashoffset',300*(1-v));s.pop('d1',bk((t-.3)/.25),124,520);s.pop('d2',bk((t-.85)/.25),376,360)})}
