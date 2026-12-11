import * as THREE from 'three';
import {loadClips,Stick3D,CLIPS} from '../eng/stick3d.js';
import {buildWorld,softTex,smokeTex,rng,clamp,lerp,seg,ease,eio} from '../eng/world.js';
await loadClips(['127_23','80_03','77_09','90_18','16_35']);
const R=new THREE.WebGLRenderer({canvas:document.getElementById('c'),antialias:true,preserveDrawingBuffer:true});R.setSize(1080,1920,false);
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.outputColorSpace=THREE.SRGBColorSpace;
const scene=new THREE.Scene();const W=buildWorld(scene);
const cam=new THREE.PerspectiveCamera(38,1080/1920,.05,400);scene.add(cam);
// vignette in front of camera
const vig=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.MeshBasicMaterial({map:softTex('rgba(10,4,20,0)','rgba(10,4,20,.85)'),transparent:true,depthTest:false,depthWrite:false}));vig.renderOrder=999;vig.position.z=-.3;vig.scale.set(.25,.4,1);cam.add(vig);
const flashM=new THREE.MeshBasicMaterial({color:'#fff2d8',transparent:true,opacity:0,depthTest:false,depthWrite:false});const flash=new THREE.Mesh(new THREE.PlaneGeometry(2,2),flashM);flash.renderOrder=1000;flash.position.z=-.29;flash.scale.set(.3,.5,1);cam.add(flash);
const PI=Math.PI;
// ---- characters ----
const hero=new Stick3D(scene,{color:'#EFE9DE',base:'127_23'});
hero.add({at:0,clip:'127_23',from:.15,pos:[-9.5,0],yaw:-PI/2});
hero.add({at:4.4,clip:'77_09',from:2.0,pos:[-3.55,0],yaw:-PI/2,fade:0});
const rival=new Stick3D(scene,{color:'#F0A22E',base:'80_03'});
rival.add({at:0,clip:'80_03',from:1.0,pos:[7.0,0],yaw:-PI/2});
rival.add({at:6.0,clip:'90_18',from:.45,pos:[7.0,0],yaw:-PI/2,speed:.55,y:-.2,fade:.1});
// helmets
function helmet(st,col){const m=new THREE.Mesh(new THREE.SphereGeometry(.142,20,12,0,PI*2,0,PI*.55),new THREE.MeshStandardMaterial({color:col,roughness:.7}));m.castShadow=true;scene.add(m);st.helmet=m}
helmet(hero,'#4f5a38');helmet(rival,'#3d3a2a');
const up=new THREE.Vector3(0,1,0),tv=new THREE.Vector3(),tv2=new THREE.Vector3();
function placeHelmet(st){const h=st.headMesh.position,n=st.byName['Neck'].getWorldPosition(tv2);const d=h.clone().sub(n).normalize();st.helmet.position.copy(h).addScaledVector(d,.02);st.helmet.quaternion.setFromUnitVectors(up,d)}
// pistol for rival
const gunM=new THREE.MeshStandardMaterial({color:'#1d1a22',roughness:.5,metalness:.3});
const gun=new THREE.Group();const gb=new THREE.Mesh(new THREE.BoxGeometry(.05,.07,.26),gunM);gb.position.z=.08;gun.add(gb);const gg=new THREE.Mesh(new THREE.BoxGeometry(.045,.13,.06),gunM);gg.position.set(0,-.07,-.01);gg.rotation.x=.25;gun.add(gg);gun.traverse(o=>o.castShadow=true);scene.add(gun);
function placeGun(st){const a=st.byName['RightForeArm'].getWorldPosition(new THREE.Vector3()),h=st.byName['RightHand'].getWorldPosition(new THREE.Vector3());const d=h.clone().sub(a).normalize();gun.position.copy(h).addScaledVector(d,.04);gun.lookAt(h.clone().add(d));return {muz:h.clone().addScaledVector(d,.36),dir:d}}
// ---- FX ----
const add=(map,col,blend=THREE.AdditiveBlending)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map,color:col,transparent:true,blending:blend,depthWrite:false}));scene.add(s);return s};
const glow=softTex();const smk=[smokeTex(1),smokeTex(2),smokeTex(3)];
const muzz=add(glow,'#ffd27a');const muzL=new THREE.PointLight('#ffb050',0,6,2);scene.add(muzL);
const TR=[];for(let i=0;i<14;i++){const m=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,1,6),new THREE.MeshBasicMaterial({color:'#fff3c8',transparent:true,blending:THREE.AdditiveBlending}));m.visible=false;scene.add(m);TR.push(m)}
const SHOTS=[];{const r=rng(3);for(let t=.2;t<6.1;t+=.22+r()*.18)SHOTS.push({t,dy:(r()-.5)*.5,dz:(r()-.5)*.8})}
const BOOM=6.0,BP=new THREE.Vector3(6.1,.4,.5);
const fire=[],smoke=[],debris=[];{const r=rng(9);for(let i=0;i<10;i++)fire.push({s:add(glow,'#ffae4a'),o:new THREE.Vector3((r()-.5)*1.2,r()*1.0,(r()-.5)*1.2),k:.8+r()*.8});
 for(let i=0;i<16;i++)smoke.push({s:add(smk[i%3],'#3a2c40',THREE.NormalBlending),o:new THREE.Vector3((r()-.5)*2,r()*1.4,(r()-.5)*2),k:.4+r()*.5,rise:.4+r()*.6});
 const dm=new THREE.MeshStandardMaterial({color:'#5a4a55',roughness:1});for(let i=0;i<40;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),dm);m.castShadow=true;const s=.04+r()*.12;m.scale.set(s,s*.7,s);scene.add(m);debris.push({m,v:new THREE.Vector3((r()-.5)*9,3+r()*8,(r()-.5)*9),w:r()*12})}}
const boomL=new THREE.PointLight('#ff9a40',0,30,1.6);boomL.position.copy(BP).add(new THREE.Vector3(0,1,0));scene.add(boomL);
function fx(t){
 // rival gunfire
 const g=placeGun(rival);const sh=SHOTS.find(s=>t>=s.t&&t<s.t+.05);const firing=!!sh&&t<BOOM;muzz.visible=firing;muzL.intensity=firing?6:0;
 if(firing){muzz.position.copy(g.muz);muzz.scale.setScalar(.45);muzL.position.copy(g.muz)}
 let k=0;for(const s of SHOTS){const age=t-s.t;if(age<0||age>.5||s.t>BOOM){continue}const from=g.muz.clone(),to=new THREE.Vector3(-14,1.0+s.dy,s.dz);const p=from.clone().lerp(to,clamp(age/.45));const q=from.clone().lerp(to,clamp((age-.03)/.45));const m=TR[k++%TR.length];m.visible=true;m.position.copy(p).add(q).multiplyScalar(.5);m.scale.set(1,p.distanceTo(q)+.01,1);m.quaternion.setFromUnitVectors(up,p.clone().sub(q).normalize())}
 for(;k<TR.length;k++)TR[k].visible=false;
 // explosion
 const a=t-BOOM;for(const f of fire){f.s.visible=a>0&&a<1.1;if(f.s.visible){const e=1-Math.pow(1-clamp(a/.35),3);f.s.position.copy(BP).addScaledVector(f.o,e*1.4).add(new THREE.Vector3(0,a*.8,0));f.s.scale.setScalar(f.k*(.5+1.5*e));f.s.material.opacity=clamp(1.2-a/1.0)}}
 for(const s of smoke){s.s.visible=a>.05;if(s.s.visible){const e=1-Math.pow(1-clamp(a/1.2),2);s.s.position.copy(BP).addScaledVector(s.o,e*1.6).add(new THREE.Vector3(0,a*s.rise,0));s.s.scale.setScalar(s.k*(1+e*1.8));s.s.material.opacity=.55*clamp(a/.25)*clamp(1-(a-1.5)/3)}}
 for(const d of debris){d.m.visible=a>0;if(a>0){const p=BP.clone().addScaledVector(d.v,a);p.y=Math.max(.05,BP.y+d.v.y*a-9.8*a*a/2);d.m.position.copy(p);d.m.rotation.set(d.w*a,d.w*a*.7,0)}}
 boomL.intensity=a>0?60*Math.exp(-a*3):0;flashM.opacity=a>0?.7*Math.exp(-a*9):0;
}
// ---- cameras ----
const CUTS=[0,2.4,4.4,6.0,8.0];
function shake(t){let a=0;const e=t-BOOM;if(e>0)a+=Math.exp(-e*2.5)*.12;return [Math.sin(t*61)*a+Math.sin(t*2.3)*.01,Math.cos(t*53)*a+Math.cos(t*1.9)*.01]}
function camAt(t){const sh=CUTS.findIndex((c,i)=>t>=c&&t<CUTS[i+1]);const u=seg(t,CUTS[sh],CUTS[sh+1]);let p,l,fov=38,roll=0;
 const hh=hero.world('Hips',new THREE.Vector3()),rh=rival.world('Hips',new THREE.Vector3());
 if(sh===0){p=new THREE.Vector3(hh.x+lerp(-.4,.3,u),.4,3.6);l=new THREE.Vector3(hh.x+.15,.7,0);fov=40;roll=-.06}
 else if(sh===1){p=new THREE.Vector3(lerp(8.3,8.0,u),.45,lerp(2.4,2.1,u));l=new THREE.Vector3(6.6,1.25,0);fov=lerp(40,33,ease(u));roll=.05}
 else if(sh===2){p=new THREE.Vector3(lerp(-5.6,-5.3,u),1.0,lerp(1.9,1.6,u));l=new THREE.Vector3(-3.2,.8,0);fov=lerp(42,34,ease(u))}
 else {p=new THREE.Vector3(lerp(9.8,9.2,u),lerp(5.2,6.2,u),lerp(4.6,3.8,u));l=new THREE.Vector3(7.4,.3,0);fov=46;roll=lerp(0,.12,u)}
 const s=shake(t);p.x+=s[0];p.y+=s[1];cam.position.copy(p);cam.fov=fov;cam.updateProjectionMatrix();cam.up.set(Math.sin(roll),Math.cos(roll),0);cam.lookAt(l)}
window.DUR=8;window.CUTS=CUTS;
window.seek=(t)=>{hero.pose(t);rival.pose(t);placeHelmet(hero);placeHelmet(rival);fx(t);camAt(t);R.render(scene,cam)};
window.READY=true;
