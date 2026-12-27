import {world,orbit,kicks,laptop,slab,fan,stick,face,canvasTex,iconTex,glowMat,rr,M,B,h1,mix,io,out,bk,cl} from '../../k3.js';
import {type,aperture} from '../../type.js';
export const meta={duration:4,live:true};
export const defaults={lines:[],hits:[],open:true,life:0};
export async function mount(el,props){const p={...defaults,...props},ap=aperture(el,p.open),w=world(ap.box,{}),{t:T,scene,cam}=w;
const L=laptop();scene.add(L);L.scale.setScalar(.82);const I=[];let n=0;for(const [s,G] of p.groups.entries())for(const [j,k] of G.icons.entries()){const m=new T.Mesh(new T.PlaneGeometry(1.12,1.12),new T.MeshBasicMaterial({map:await iconTex(k),transparent:true,toneMapped:false,side:T.DoubleSide}));m.g=s;m.j=j;m.n=G.icons.length;m.at=G.at+j*.09;scene.add(m);I.push(m)}
const ty=type(ap.box,p.lines);
return{seek(t){ap.seek(t);const k=kicks(t,p.hits);L.pose(0,108,t);L.position.y=-1.75;L.rotation.y=-.35+t*.16;I.forEach(m=>{const u=t-m.at,nx=p.groups[m.g+1]?.at??99,v=bk(u/.32),o=t>nx?out((t-nx)/.3):0;m.visible=u>0;const x=(m.j-(m.n-1)/2)*1.16,side=m.g%2?1:-1;m.position.set(mix(mix(0,x,v),side*(1.5+m.j*.1),o),mix(mix(-1.1,.62+Math.sin(t*2+m.j)*.05,v),1.0-m.j*1.0-(m.g>1?0:0),o),mix(mix(-1,1.3,v),-1.6,o));m.scale.setScalar(Math.max(.001,mix(v*.92,.55,o)));m.rotation.set(0,mix(3*(1-v),side*-.4,o),Math.sin(t*1.7+m.j)*.05)});orbit(cam,.05*Math.sin(t),1.4,10.6,.25);w.draw(t,k);ty(t)}}}
