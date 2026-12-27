import {world,orbit,kicks,laptop,slab,fan,stick,face,canvasTex,iconTex,glowMat,rr,M,B,h1,mix,io,out,bk,cl} from '../../k3.js';
import {type,aperture} from '../../type.js';
export const meta={duration:4,live:true};
export const defaults={lines:[],hits:[],open:true,life:0};
export async function mount(el,props){const p={...defaults,...props},ap=aperture(el,p.open),w=world(ap.box,{accent:'#ff7a1a'}),{t:T,scene,cam}=w;
const g=new T.Group();scene.add(g);const s=stick('SSD',3);s.scale.setScalar(1.08);g.add(s);const N=90,Z=Array.from({length:N},(_,i)=>{const m=new T.Mesh(new T.BoxGeometry(1.1,.018,.018),B(h1(i,7)>.5?'#ff7a1a':'#ff2146',{transparent:true,blending:T.AdditiveBlending,depthWrite:false}));g.add(m);return m});
const ty=type(ap.box,p.lines);
return{seek(t){ap.seek(t);const k=kicks(t,p.hits);Z.forEach((m,i)=>{const u=(t*(1.8+h1(i,3)*1.6)+h1(i,1))%1;m.position.set(mix(-7,7,u),(h1(i,2)-.5)*3.6,(h1(i,4)-.5)*4);m.material.opacity=Math.sin(u*Math.PI)*.9});const a=out(t/.5);s.position.x=mix(-9,0,a);s.rotation.set(.62,-.25+t*.14,.1);g.rotation.y=mix(-.6,.12,a);orbit(cam,0,1.6,10.8-t*.3,.85);w.draw(t,k);ty(t)}}}
