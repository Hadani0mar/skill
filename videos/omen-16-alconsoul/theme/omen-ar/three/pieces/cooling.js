import {world,orbit,kicks,laptop,slab,fan,stick,face,canvasTex,iconTex,glowMat,rr,M,B,h1,mix,io,out,bk,cl} from '../../k3.js';
import {type,aperture} from '../../type.js';
export const meta={duration:4,live:true};
export const defaults={lines:[],hits:[],open:true,life:0};
export async function mount(el,props){const p={...defaults,...props},ap=aperture(el,p.open),w=world(ap.box,{accent:'#19b5ff',grid:false}),{t:T,scene,cam}=w;
const f=fan(1.72,13,'#3a4350','#19b5ff');scene.add(f);const bk1=new T.Mesh(new T.CircleGeometry(1.72,60),M({color:'#0b0d12',metalness:.4,roughness:.7}));bk1.position.z=-.35;scene.add(bk1);
const N=150,air=Array.from({length:N},(_,i)=>{const m=new T.Mesh(new T.BoxGeometry(.016,.016,.7),B('#58cbff',{transparent:true,blending:T.AdditiveBlending,depthWrite:false}));scene.add(m);return m});
const ty=type(ap.box,p.lines);
return{seek(t){ap.seek(t);const k=kicks(t,p.hits);f.rot.rotation.z=-t*t*7-t*9;air.forEach((m,i)=>{const u=(t*(1.1+h1(i,3)*.8)+h1(i,1))%1,a=h1(i,2)*6.283+u*1.2,r=(.45+h1(i,4)*1.2)*(1+u*.9);m.position.set(Math.cos(a)*r,Math.sin(a)*r,.3+u*6.5);m.material.opacity=Math.sin(u*Math.PI)*.85});const a=out(t/.9);orbit(cam,mix(-1.0,-.38,a)+t*.1,mix(-1.2,.5,a),mix(5.6,9.8,a),.75);w.draw(t,k);ty(t)}}}
