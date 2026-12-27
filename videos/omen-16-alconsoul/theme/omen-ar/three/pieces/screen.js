import {world,orbit,kicks,laptop,slab,fan,stick,face,canvasTex,iconTex,glowMat,rr,M,B,h1,mix,io,out,bk,cl} from '../../k3.js';
import {type,aperture} from '../../type.js';
export const meta={duration:4,live:true};
export const defaults={lines:[],hits:[],open:true,life:0};
export async function mount(el,props){const p={...defaults,...props},ap=aperture(el,p.open),w=world(ap.box,{}),{t:T,scene,cam}=w;
const L=laptop();scene.add(L);const A=new T.Vector3(-1.75,-1.1,.02),Z=new T.Vector3(1.75,1.1,.02);const bar=new T.Mesh(new T.CylinderGeometry(.022,.022,1,10),B('#ffffff')),gl=[0,1].map(()=>{const s=new T.Sprite(glowMat('#ff2146'));s.scale.set(.9,.9,1);return s});L.add(bar,...gl);
const ty=type(ap.box,p.lines);
return{seek(t){ap.seek(t);const k=kicks(t,p.hits);const o=108*out(t/.3);L.pose(0,o,t);L.position.y=-.95;L.rotation.y=mix(-.75,-.2,out(t/.7))+t*.06;const v=out((t-.16)/.35),r=o*Math.PI/180,P=(x,h)=>new T.Vector3(x,.09+Math.sin(r)*h,-1.28+Math.cos(r)*h+.09);const a=P(-1.72,.16),z=P(1.72,2.32),e=a.clone().lerp(z,Math.max(.001,v));bar.position.copy(a).lerp(e,.5);bar.scale.y=a.distanceTo(e);bar.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),e.clone().sub(a).normalize());gl[0].position.copy(a);gl[1].position.copy(e);orbit(cam,.1,1.9,12.2-t*.4,.75);w.draw(t,k);ty(t)}}}
