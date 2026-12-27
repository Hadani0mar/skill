import {specCard,stage2,ar,tile,cl,out,bk,RED} from '../../kit.js';
export const meta={duration:3,live:true};
export const defaults={label:"الرامات",value:"16GB",sub:"DDR5",icon:null,vAt:.3,sAt:.6};
const stick=(k,y)=>`<g data-k="${k}"><rect x="112" y="${y}" width="276" height="100" rx="14" fill="#1f7a4a"/><rect x="112" y="${y+82}" width="276" height="18" fill="#e7b93c"/><path d="M${Array.from({length:17},(_,i)=>`${126+i*16} ${y+82}v18`).join('M')}" stroke="#1a1a20" stroke-width="3"/>${[0,1,2,3].map(i=>`<rect x="${130+i*62}" y="${y+18}" width="50" height="46" rx="6" fill="#101014"/>`).join('')}</g>`;
const ART=stick('r1',356)+stick('r2',478);
export function mount(el,props){const p={...defaults,...props};return specCard(el,p,ART,(s,t)=>{const a=out((t-.12)/.4),b=out((t-.28)/.4);s.q('r1').setAttribute('transform',`translate(${-120*(1-a)} 0)`);s.q('r1').setAttribute('opacity',a);s.q('r2').setAttribute('transform',`translate(${-120*(1-b)} 0)`);s.q('r2').setAttribute('opacity',b)})}
