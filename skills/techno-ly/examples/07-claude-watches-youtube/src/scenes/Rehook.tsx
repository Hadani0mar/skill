import React from 'react';
import {useTime,Words,Icon,Logo,C,lin,ease,travel,back,pop} from '../ui';
// 19.6–24.35 s (local). Pattern break: this very video, nested inside itself, then where its rules came from.
const Nest=({depth}:{depth:number})=><div className="nest" style={{transform:`scale(${depth?0.62:1})`}}>
 <div className="nest-mark"><Logo name="taqni" size={14}/></div>
 <div className="nest-text">والغريبة؟</div>
 {depth<3&&<div className="nest-inner"><Nest depth={depth+1}/></div>}
</div>;
export const Rehook=()=>{
 const t=useTime();
 const snap=back(lin(t,.15,.35));
 const shrink=travel(lin(t,.9,1.45));
 const phoneUp=ease(lin(t,.96,1.5));
 const park=travel(lin(t,2.1,2.6));
 const draw=(a:number,b:number)=>lin(t,a,b);
 return <div className="scene rehook-w">
  <div className="rehook-word" style={{opacity:lin(t,.15,.19)*(1-lin(t,.85,1.0)),transform:`scale(${(.6+.4*snap)*(1-shrink*.5)}) translateY(${-shrink*60}px)`}}>والغريبة؟</div>
  <div className="rehook-title" style={{opacity:lin(t,.96,1.1)}}><Words t={t} at={.96} text="الفيديو هادا نفسه" size={30} highlight={['نفسه']}/></div>
  <div className="self-phone" style={{opacity:lin(t,.96,1.1),transform:`translateY(${(1-phoneUp)*220+park*10}px) scale(${1-park*.2})`}}>
   <div className="self-screen"><Nest depth={0}/></div>
  </div>
  <div className="origin-chain" style={{opacity:lin(t,2.2,2.35)}}>
   <div className="origin-node" style={{transform:`scale(${pop(t,2.25)})`}}><Logo name="youtube" size={40}/><span>درس على يوتيوب</span></div>
   <div className="origin-line"><i style={{transform:`scaleX(${draw(2.6,3.0)})`}}/></div>
   <div className="origin-node" style={{transform:`scale(${pop(t,3.0)})`}}><Logo name="claude" size={40}/><span>طلّع القواعد</span></div>
   <div className="origin-line"><i style={{transform:`scaleX(${draw(3.3,3.7)})`}}/></div>
   <div className="origin-node" style={{transform:`scale(${pop(t,3.7)})`}}><Logo name="taqni" size={40}/><span>صمّمنا بيها</span></div>
  </div>
 </div>;
};
