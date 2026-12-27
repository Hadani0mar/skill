import {world,orbit,kicks,laptop,slab,fan,stick,face,canvasTex,iconTex,glowMat,rr,M,B,h1,mix,io,out,bk,cl} from '../../k3.js';
import {type,aperture} from '../../type.js';
export const meta={duration:4,live:true};
export const defaults={lines:[],hits:[],open:true,life:0};
export async function mount(el,props){const p={...defaults,...props},ap=aperture(el,p.open),w=world(ap.box,{}),{t:T,scene,cam}=w;
const L=laptop();scene.add(L);
const ty=type(ap.box,p.lines);
return{seek(t){ap.seek(t);const k=kicks(t,p.hits);const a=io((t+.12)/.62);L.pose(1.25*(1-a),108,t);L.rotation.y=mix(1.0,.3,a);L.position.y=-.4;orbit(cam,.1,mix(5.2,2.2,a),mix(14.5,11.6,a),.1,0,.08*(1-a));w.draw(t,k);ty(t)}}}
