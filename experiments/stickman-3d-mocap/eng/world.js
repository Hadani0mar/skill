import * as THREE from 'three';
export function rng(seed){let s=seed>>>0;return()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,seg=(t,a,b)=>clamp((t-a)/(b-a)),ease=t=>{t=clamp(t);return t*t*(3-2*t)},eio=t=>{t=clamp(t);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
export function softTex(inner='rgba(255,255,255,1)',outer='rgba(255,255,255,0)'){return canvasTex(128,128,(x,w)=>{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,inner);g.addColorStop(1,outer);x.fillStyle=g;x.fillRect(0,0,128,128)})}
export function smokeTex(seed){return canvasTex(256,256,(x)=>{const r=rng(seed);for(let i=0;i<26;i++){const cx=128+(r()-.5)*110,cy=128+(r()-.5)*110,rr=30+r()*60;const g=x.createRadialGradient(cx,cy,0,cx,cy,rr);g.addColorStop(0,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,256,256)}})}
export function buildWorld(scene){
 // sky gradient + fog
 scene.background=canvasTex(8,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1f1838');g.addColorStop(.45,'#5a3470');g.addColorStop(.7,'#c25a6a');g.addColorStop(.86,'#f2915e');g.addColorStop(1,'#ffc27a');x.fillStyle=g;x.fillRect(0,0,w,h)});
 scene.fog=new THREE.Fog('#b0607a',18,95);
 const hemi=new THREE.HemisphereLight('#ffb38a','#2a1a3a',1.1);scene.add(hemi);
 const sun=new THREE.DirectionalLight('#ffc080',3.2);sun.position.set(-20,9,-14);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);const sc=sun.shadow.camera;sc.left=-22;sc.right=22;sc.top=22;sc.bottom=-22;sc.near=1;sc.far=80;sun.shadow.bias=-0.0006;sun.shadow.radius=3;scene.add(sun);scene.add(sun.target);
 const rim=new THREE.DirectionalLight('#8fa8ff',.7);rim.position.set(15,6,18);scene.add(rim);
 // ground
 const gt=canvasTex(1024,1024,(x,w,h)=>{x.fillStyle='#8a6258';x.fillRect(0,0,w,h);const r=rng(4);for(let i=0;i<9000;i++){const v=r();x.fillStyle=v<.5?`rgba(60,35,45,${.05+r()*.12})`:`rgba(255,200,170,${.03+r()*.08})`;const s=1+r()*5;x.fillRect(r()*w,r()*h,s,s)}for(let i=0;i<140;i++){x.fillStyle=`rgba(50,30,40,${.08+r()*.1})`;x.beginPath();x.ellipse(r()*w,r()*h,8+r()*40,4+r()*18,r()*3,0,7);x.fill()}});
 gt.wrapS=gt.wrapT=THREE.RepeatWrapping;gt.repeat.set(14,14);gt.anisotropy=8;
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(300,300),new THREE.MeshStandardMaterial({map:gt,roughness:1}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
 const r=rng(11);const conc=new THREE.MeshStandardMaterial({color:'#9a8890',roughness:.95}),dark=new THREE.MeshStandardMaterial({color:'#4a3a48',roughness:1}),bagM=new THREE.MeshStandardMaterial({color:'#b59a70',roughness:1});
 const box=(w,h,d,x,y,z,m=conc,ry=0)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);b.rotation.y=ry;b.castShadow=b.receiveShadow=true;scene.add(b);return b};
 // sandbag wall (hero cover)
 const bagG=new THREE.CapsuleGeometry(.16,.42,4,10);bagG.rotateZ(Math.PI/2);
 const bags=(cx,cz,n,rows,ry=0)=>{for(let j=0;j<rows;j++)for(let i=0;i<n;i++){const b=new THREE.Mesh(bagG,bagM);const off=(j%2)*.36;b.position.set(cx+(i*.72+off-n*.36)*Math.cos(ry),.16+j*.27,cz+(i*.72+off-n*.36)*Math.sin(ry));b.rotation.y=-ry+(r()-.5)*.1;b.scale.set(1,1,1.25);b.castShadow=b.receiveShadow=true;scene.add(b)}};
 bags(-2.85,0.0,4,4,Math.PI/2);
 // rival cover: broken concrete wall
 box(.35,1.1,3,6.2,.55,0,conc);box(.35,.5,1.0,6.2,1.35,-.9,conc);
 // rubble + blocks around
 for(let i=0;i<70;i++){const s=.08+r()*.35,x=(r()-.5)*40,z=(r()-.5)*30,c=r()<.5?conc:dark,ry=r()*3;if(Math.abs(z)<4.5&&x>-13&&x<10)continue;box(s,s*.7,s,x,s*.3,z,c,ry)}
 // ruined buildings far
 for(let i=0;i<26;i++){const w=3+r()*6,h=4+r()*12,d=3+r()*5,x=(r()-.5)*110,z=-25-r()*40;const b=box(w,h,d,x,h/2,z,dark,r()*.4);if(r()<.6)box(w*.6,h*.3,d*1.02,x,h-h*.15,z,new THREE.MeshStandardMaterial({color:'#2a1e30'}))}
 for(let i=0;i<14;i++){const w=3+r()*6,h=4+r()*10,d=3+r()*5,x=(r()-.5)*110,z=25+r()*30;box(w,h,d,x,h/2,z,dark,r()*.4)}
 // burnt car
 box(1.8,.6,4,1.2,.5,-3.4,dark,.4);box(1.6,.5,2,1.15,1.0,-3.5,dark,.4);
 return {sun,hemi}
}
