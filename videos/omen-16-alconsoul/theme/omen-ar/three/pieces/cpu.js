import {world,orbit,kicks,laptop,slab,fan,stick,face,canvasTex,iconTex,glowMat,rr,M,B,h1,mix,io,out,bk,cl} from '../../k3.js';
import {type,aperture} from '../../type.js';
export const meta={duration:4,live:true};
export const defaults={lines:[],hits:[],open:true,life:0};
export async function mount(el,props){const p={...defaults,...props},ap=aperture(el,p.open),w=world(ap.box,{accent:'#1f7bff'}),{t:T,scene,cam}=w;

const g=new T.Group();scene.add(g);
const tr=canvasTex(1400,1400,(c)=>{c.fillStyle='#071017';c.fillRect(0,0,1400,1400);c.lineWidth=5;for(let i=0;i<96;i++){const s=i%4,o=440+((i/4|0)+.5)*21.6,e=60+h1(i,2)*250,b=(h1(i,3)-.5)*220;c.strokeStyle=h1(i,5)>.6?'#1f7bff':'#174a75';c.beginPath();const P=(u,v)=>s===0?[v,u]:s===1?[v,1400-u]:s===2?[u,v]:[1400-u,v];c.moveTo(...P(400,o));c.lineTo(...P(330,o));c.lineTo(...P(270-Math.abs(b)*.2,o+b*.6));c.lineTo(...P(e*.5,o+b*.6));c.stroke();c.fillStyle=c.strokeStyle;const q=P(e*.5,o+b*.6);c.beginPath();c.arc(q[0],q[1],9,0,7);c.fill()}});
const bd=slab(7,.1,7,.2,M({color:'#0a1820',metalness:.4,roughness:.5}));g.add(bd);g.add(face(7,7,tr,.056));
const sub=slab(2.5,.16,2.5,.06,M({color:'#0f3b2c',metalness:.35,roughness:.4}));sub.position.y=.14;g.add(sub);
const chip=new T.Group();g.add(chip);const ihs=slab(1.95,.26,1.95,.12,M({color:'#d3d6dd',metalness:1,roughness:.24}),.04);chip.add(ihs);
chip.add(face(1.8,1.8,canvasTex(900,900,c=>{c.fillStyle='#23262c';c.textAlign='center';c.font='900 210px Cairo';c.fillText('i9',450,520);c.font='700 88px Cairo';c.fillText('CORE',450,300);c.font='600 46px Cairo';c.fillText('13TH GEN · HX',450,650);c.lineWidth=7;c.strokeStyle='#23262c';rr(c,110,110,680,680,60);c.stroke()}),.135));
const gl=new T.Sprite(glowMat('#1f7bff',.9));gl.scale.set(6,6,1);gl.position.y=.3;g.add(gl);
const pul=Array.from({length:44},(_,i)=>{const s=new T.Sprite(glowMat('#7fc0ff'));s.scale.set(.34,.34,1);g.add(s);return s});
const ty=type(ap.box,p.lines);
return{seek(t){ap.seek(t);const k=kicks(t,p.hits);chip.position.y=.36+2.6*(1-out(t/.2));gl.material.opacity=.3+.7*k;pul.forEach((s,i)=>{const u=(t*1.5+h1(i,1))%1,a=(i%4)*Math.PI/2,r=1.2+u*2.3,o=(h1(i,2)-.5)*2;s.position.set(Math.sin(a)*r+Math.cos(a)*o,.12,Math.cos(a)*r-Math.sin(a)*o);s.material.opacity=Math.sin(u*Math.PI)});const a=out(t/1.1);orbit(cam,mix(1.5,.55,a)-t*.12,mix(1.8,4.9,a),mix(4.6,7.6,a)-t*.12,.55);w.draw(t,k);ty(t)}}}
