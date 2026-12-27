import {world,orbit,kicks,laptop,slab,fan,stick,face,canvasTex,iconTex,glowMat,rr,M,B,h1,mix,io,out,bk,cl} from '../../k3.js';
import {type,aperture} from '../../type.js';
export const meta={duration:4,live:true};
export const defaults={lines:[],hits:[],open:true,life:0};
export async function mount(el,props){const p={...defaults,...props},ap=aperture(el,p.open),w=world(ap.box,{accent:'#76b900'}),{t:T,scene,cam}=w;
const g=new T.Group();scene.add(g);g.add(slab(5.6,.1,5.6,.2,M({color:'#0c1f12',metalness:.35,roughness:.5})));const die=slab(1.5,.22,1.5,.06,M({color:'#d3d6dd',metalness:1,roughness:.2}));die.position.y=.16;g.add(die);g.add(face(1.3,1.3,canvasTex(600,600,c=>{c.fillStyle='#23262c';c.textAlign='center';c.font='900 170px Cairo';c.fillText('RTX',300,300);c.font='900 150px Cairo';c.fillText('4060',300,440)}),.275));
const tx=canvasTex(256,256,c=>{c.fillStyle='#101015';c.fillRect(0,0,256,256);c.fillStyle='#a6f03a';c.textAlign='center';c.font='900 92px Cairo';c.fillText('1GB',128,160)});
const C=Array.from({length:8},(_,i)=>{const q=new T.Group(),a=[[-1,-1],[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0]][i];const m=slab(.92,.16,.92,.05,M({color:'#101015',metalness:.4,roughness:.35}));q.add(m,face(.8,.8,tx,.086));const s=new T.Sprite(glowMat('#9bf000'));s.scale.set(2.4,2.4,1);q.add(s);q.s=s;q.position.set(a[0]*1.75,.13,a[1]*1.75);g.add(q);return q});
const ty=type(ap.box,p.lines);
return{seek(t){ap.seek(t);const k=kicks(t,p.hits);C.forEach((q,i)=>{const u=t-.04-i*.05,v=out(u/.16);q.position.y=.13+2.2*(1-v);q.visible=u>0;q.s.material.opacity=u>0?.75*Math.exp(-5*u)+.12:0});const a=out(t/.8);orbit(cam,mix(1.4,.6,a)+t*.12,mix(2.8,5.6,a),mix(6,10.6,a),.6);w.draw(t,k);ty(t)}}}
