import {world,orbit,kicks,laptop,slab,fan,stick,face,canvasTex,iconTex,glowMat,rr,M,B,h1,mix,io,out,bk,cl} from '../../k3.js';
import {type,aperture} from '../../type.js';
export const meta={duration:4,live:true};
export const defaults={lines:[],hits:[],open:true,life:0};
export async function mount(el,props){const p={...defaults,...props},ap=aperture(el,p.open),w=world(ap.box,{accent:'#19c37d'}),{t:T,scene,cam}=w;
const g=new T.Group();scene.add(g);const S=[0,1].map(i=>{const s=stick('DDR5',4);g.add(s);return s});
const slots=[0,1].map(i=>{const s=slab(3.6,.22,.3,.04,M({color:'#1b1b22',metalness:.5,roughness:.45}));s.position.set(0,-1.02+(i?0:0),i?-.55:.45);g.add(s);const l=new T.Mesh(new T.BoxGeometry(3.5,.02,.03),B('#19c37d'));l.position.set(0,-.9,(i?-.55:.45)+.16);g.add(l);return s});
const ty=type(ap.box,p.lines);
return{seek(t){ap.seek(t);const k=kicks(t,p.hits);S.forEach((s,i)=>{const u=out((t-i*.16)/.24);s.rotation.x=Math.PI/2;s.scale.setScalar(1.12);s.position.set(0,-.42+3.4*(1-u),i?-.55:.45)});g.rotation.y=mix(-1.1,-.42,out(t/.9))+t*.1;orbit(cam,0,mix(.4,1.7,out(t/.8)),mix(6.4,9.6,out(t/.8)),.45);w.draw(t,k);ty(t)}}}
