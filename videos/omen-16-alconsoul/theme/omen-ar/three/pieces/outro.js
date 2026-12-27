import {world,orbit,kicks,laptop,slab,fan,stick,face,canvasTex,iconTex,glowMat,rr,M,B,h1,mix,io,out,bk,cl} from '../../k3.js';
import {type,aperture} from '../../type.js';
export const meta={duration:4,live:true};
export const defaults={lines:[],hits:[],open:true,life:0};
export async function mount(el,props){const p={...defaults,...props},ap=aperture(el,p.open),w=world(ap.box,{}),{t:T,scene,cam}=w;
const L=laptop();scene.add(L);
const ty=type(ap.box,p.lines);
return{seek(t){ap.seek(t);const k=kicks(t,p.hits);L.pose(0,108*out(t/.4),t);L.scale.setScalar(.78);L.position.y=-.55;L.rotation.y=mix(-2.6,-.3,out(t/1.0))+Math.sin(t*.8)*.12;orbit(cam,0,1.7,11.2-t*.15,.5);w.draw(t,k);ty(t)}}}
