import React from 'react';
import {useTime,Words,Icon,Logo,C,lin,ease,travel,back,pop,Stamp} from '../ui';
// 24.35–29.8 s (local). Each card performs the rule it names. Times are from the Envato lesson transcript.
const cyc=(t:number,at:number,period=2.2)=>t<at?0:((t-at)%period)/period;
function Hierarchy({t,at}:{t:number,at:number}){return <div className="demo hier">{[1,.62,.4].map((w,i)=>{const p=back(lin(t,at+.2+i*.22,at+.55+i*.22));return <i key={i} style={{width:`${w*100}%`,height:[18,11,8][i],opacity:lin(t,at+.2+i*.22,at+.3+i*.22),transform:`scaleX(${p})`}}/>})}</div>}
function Timing({t,at}:{t:number,at:number}){const c=cyc(t,at+.3);const x=c<.5?ease(c*2)*50:50+ease((c-.5)*2)*50;return <div className="demo timing"><div className="track"/>{[0,50,100].map(k=><b key={k} style={{left:`${k}%`}}/>)}<span className="dot" style={{left:`${x}%`}}/></div>}
function Anticipation({t,at}:{t:number,at:number}){const c=cyc(t,at+.3);const back1=Math.sin(lin(c,0,.3)*Math.PI/2)*(1-lin(c,.3,.36));const go=travel(lin(c,.34,.62));const x=12+back1*-9+go*72;const sq=1-.22*back1;return <div className="demo anticip" dir="ltr"><div className="floor"/><span className="ball" style={{left:`${x}%`,transform:`translateX(-50%) scale(${2-sq},${sq})`}}/></div>}
function Follow({t,at}:{t:number,at:number}){const c=cyc(t,at+.3);const p=back(lin(c,0,.45));const x=10+p*74;const tail=Math.max(0,1-lin(c,.18,.55));return <div className="demo follow" dir="ltr"><div className="floor"/><span className="ghost" style={{left:`${x-9*tail}%`,opacity:.25*tail}}/><span className="ball" style={{left:`${x}%`,transform:'translateX(-50%)'}}/><i className="target" style={{left:'84%'}}/></div>}
const CARDS=[{n:'التسلسل',s:'02:30',at:.23,D:Hierarchy},{n:'التوقيت',s:'04:35',at:1.02,D:Timing},{n:'الاستباق',s:'06:51',at:1.6,D:Anticipation},{n:'المتابعة',s:'07:28',at:2.16,D:Follow}];
export const Rules=()=>{
 const t=useTime();
 return <div className="scene rules-w">
  <div className="rules-grid">{CARDS.map(({n,s,at,D},i)=>{const p=back(lin(t,at,at+.42));return <div key={i} className="rule-card" style={{opacity:lin(t,at,at+.12),transform:`translateY(${(1-p)*36}px) scale(${.92+.08*p})`}}>
   <div className="rule-top"><b>{n}</b><Stamp>{s}</Stamp></div><D t={t} at={at}/></div>})}</div>
  <div className="rules-source" style={{opacity:lin(t,3.15,3.35),transform:`translateY(${(1-ease(lin(t,3.15,3.6)))*24}px)`}}><Logo name="youtube" size={30}/><span>درس واحد</span><Stamp>10:25</Stamp></div>
  <div className="rules-foot"><Words t={t} at={3.25} text="كلهم من درس واحد، بتوقيتاته" size={29} highlight={['بتوقيتاته']}/></div>
 </div>;
};
