import React from 'react';
import {useTime,Words,Icon,Logo,C,lin,ease,travel,back,pop,Drop,Stamp,Flash} from '../ui';
// 0–7.1 s. Hook: a 20-minute video; Claude watches it and pulls the key moments with timestamps.
const MARKS=[{at:'01:22',x:.068},{at:'04:07',x:.205},{at:'13:47',x:.686}];
export const Opening=()=>{
 const t=useTime();
 const swap=ease(lin(t,2.5,2.8));            // first hook leaves before the second enters
 const scrub=travel(lin(t,4.6,5.75));           // playhead runs the whole 20:06
 const claudeIn=pop(t,2.85);
 const twenty=back(lin(t,1.45,1.8));
 return <div className="scene opening-w">
  {/* Hook line 1 drops from the top on frame ~9; weight contrast: small grey lead, heavy number */}
  <div className="hook-zone" style={{opacity:1-swap,transform:`translateY(${-swap*40}px)`}}>
   <Drop t={t} at={0} h={70}><div className="hook-lead">فيديو على يوتيوب طوله</div></Drop>
   <Flash t={t} at={0}><div className="hook-big"><span dir="ltr" style={{display:'inline-block',transform:`scale(${1+.12*Math.sin(twenty*Math.PI)})`}}>20</span> دقيقة؟</div></Flash>
  </div>
  <div className="hook-zone" style={{opacity:lin(t,2.8,2.95)}}>
   <div className="hook-claude" style={{transform:`translateY(${(1-claudeIn)*-90}px)`}}><Logo name="claude" size={44}/><span>خلّي كلود <b>يتفرّج بدالك</b></span></div>
  </div>
  <div className="yt-card" style={{transform:`translateY(${(1-ease(lin(t,0,.3)))*30}px)`}}>
   <div className="yt-thumb">
    <div className="yt-shapes"><i/><i/><i/></div>
    <div className="yt-play" style={{transform:`scale(${t<2.85?1:1-.08*Math.sin(lin(t,2.85,3.25)*Math.PI)})`}}><Logo name="youtube" size={86}/></div>
    <div className="yt-duration" dir="ltr">20:06</div>
    {t>2.85&&<div className="yt-watcher" style={{opacity:lin(t,2.85,3.05),transform:`scale(${claudeIn})`}}><Icon name="eye" size={17} color={C.textGreen}/><span>يتفرّج…</span></div>}
   </div>
   <div className="yt-bar"><i style={{width:`${scrub*100}%`}}/>
    {MARKS.map((m,i)=>{const hit=lin(t,4.6+m.x*1.15,4.6+m.x*1.15+.01);const p=pop(t,4.6+m.x*1.15,.38);return hit>0?<div key={i} className="yt-mark" style={{left:`${m.x*100}%`}}><b style={{transform:`scale(${p})`}}/><Stamp on style={{transform:`translate(-50%,${(1-p)*10}px) scale(${.6+.4*p})`,opacity:p}}>{m.at}</Stamp></div>:null})}
    <div className="yt-head" style={{left:`${scrub*100}%`}}/>
   </div>
   <div className="yt-meta" dir="rtl"><div className="yt-lines"><i/><i style={{width:'62%'}}/></div></div>
  </div>
  <div className="opening-foot"><Words t={t} at={4.65} text="ويطلّعلك أهم حاجة فيه بالتوقيت" size={30} highlight={['بالتوقيت']}/></div>
 </div>;
};
