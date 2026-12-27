import {specCard,stage2,ar,tile,cl,out,bk,RED} from '../../kit.js';
export const meta={duration:3,live:true};
export const defaults={label:"التخزين",value:"1TB",sub:"SSD",icon:null,vAt:.3,sAt:.6};
const ART=`<rect x="96" y="410" width="312" height="112" rx="14" fill="#14532d"/><rect x="96" y="426" width="20" height="80" fill="#e7b93c"/><rect x="138" y="430" width="74" height="72" rx="8" fill="#101014"/><rect x="226" y="430" width="74" height="72" rx="8" fill="#101014"/><rect x="316" y="430" width="50" height="72" rx="8" fill="#101014"/><circle cx="398" cy="466" r="14" fill="#0a0a0e"/><rect x="96" y="556" width="312" height="22" rx="11" fill="#2c2c36"/><rect data-k="pr" x="96" y="556" width="312" height="22" rx="11" fill="url(#$Gr)"/>`;
export function mount(el,props){const p={...defaults,...props};return specCard(el,p,ART,(s,t)=>s.q('pr').setAttribute('width',Math.max(1,312*out((t-.2)/1.1))))}
