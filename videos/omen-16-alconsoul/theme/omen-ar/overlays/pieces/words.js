import {type} from '../../type.js';
export const meta={duration:4,live:true};export const defaults={lines:[]};
export function mount(el,props){const p={...defaults,...props},g=document.createElement('div');g.style.cssText='position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,7,11,.82),rgba(8,7,11,0) 52%)';el.append(g);const ty=type(el,p.lines);return{seek(t){g.style.opacity=Math.min(1,t/.1);ty(t)}}}
