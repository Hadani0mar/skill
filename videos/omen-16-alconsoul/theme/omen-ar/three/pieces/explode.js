import {world,orbit,kicks,laptop,slab,fan,stick,face,canvasTex,iconTex,glowMat,rr,M,B,h1,mix,io,out,bk,cl} from '../../k3.js';
import {type,aperture} from '../../type.js';
export const meta={duration:4,live:true};
export const defaults={lines:[],hits:[],open:true,life:0};
export async function mount(el,props){const p={...defaults,...props},ap=aperture(el,p.open),w=world(ap.box,{}),{t:T,scene,cam}=w;
const L=laptop();scene.add(L);
const ty=type(ap.box,p.lines);
return{seek(t){ap.seek(t);const k=kicks(t,p.hits);const a=io((t-.05)/.55);L.pose(1.12*a,mix(0,96,a),t);L.rotation.y=mix(-.9,.5,out(t/1.2))+t*.2;L.position.y=-.35;L.scale.setScalar(.76);orbit(cam,0,mix(1.4,2.7,a),mix(8,12,a),1.2);w.draw(t,k);ty(t)}}}
