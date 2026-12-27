import {world,orbit,kicks,laptop,slab,fan,stick,face,canvasTex,iconTex,glowMat,rr,M,B,h1,mix,io,out,bk,cl} from '../../k3.js';
import {type,aperture} from '../../type.js';
export const meta={duration:4,live:true};
export const defaults={lines:[],hits:[],open:true,life:0};
export async function mount(el,props){const p={...defaults,...props},ap=aperture(el,p.open),w=world(ap.box,{accent:'#76b900'}),{t:T,scene,cam}=w;
const g=new T.Group();scene.add(g);const b=slab(4.3,.5,1.95,.16,M({color:'#1d1d24',metalness:.85,roughness:.32}),.05);b.rotation.x=Math.PI/2;g.add(b);
const F=[-1.06,1.06].map(x=>{const f=fan(.86,9,'#3b3b46','#76b900');f.position.set(x,0,.32);g.add(f);return f});
const st=new T.Mesh(new T.BoxGeometry(4.1,.05,.06),B('#9bf000'));st.position.set(0,1.0,.18);g.add(st);const con=new T.Mesh(new T.BoxGeometry(2.2,.2,.05),M({color:'#ffc94d',metalness:1,roughness:.25}));con.position.set(-.4,-1.07,0);g.add(con);
const br=new T.Mesh(new T.BoxGeometry(.06,2.5,.75),M({color:'#c9ccd3',metalness:1,roughness:.3}));br.position.x=-2.24;g.add(br);
const ty=type(ap.box,p.lines);
return{seek(t){ap.seek(t);const k=kicks(t,p.hits);F.forEach((f,i)=>f.rot.rotation.z=-t*17*(i?1:-1));const a=out(t/.6);g.rotation.set(-.12,mix(2.2,-.42,a)+t*.16,.08);g.position.z=mix(-6,0,a);orbit(cam,0,.9,13-t*.4,.95);w.draw(t,k);ty(t)}}}
