import React from 'react';
import {useTime,Logo,Icon,lin,ease,UiButton,Pointer} from '../ui';
// Approved channel ending (13 Nov 2026): ت + TikTok + @teqani.ly, one press → تمت المتابعة.
export const Outro=()=>{
 const t=useTime();
 const inP=ease(lin(t,0,.5));
 const followIn=ease(lin(t,.55,1.1));
 const P=1.95;
 const pressed=t>=P&&t<P+.18;
 const done=ease(lin(t,P+.18,P+.48));
 const cursorIn=ease(lin(t,1.3,1.83));
 return <div className="scene closing">
  <div className="outro-identity" style={{opacity:lin(t,0,.4),transform:`translateY(${(1-inP)*60}px)`}}>
   <Logo name="taqni" size={168}/>
   <div className="outro-handle"><Logo name="tiktok" size={29}/><span>@teqani.ly</span></div>
   <div className="follow-wrap" style={{opacity:lin(t,.55,.8),transform:`translateY(${(1-followIn)*18}px)`}}>
    <UiButton className="follow-cta" style={{transform:`scale(${pressed?.96:1})`,background:done>.5?'#168752':'#fe2c55'}}>
     <span className="follow-state" style={{opacity:1-lin(t,P+.18,P+.28),transform:`translateY(${-lin(t,P+.18,P+.32)*15}px)`}}><Icon name="user-plus" size={21}/><b>متابعة</b></span>
     <span className="follow-state follow-done" style={{opacity:lin(t,P+.32,P+.49),transform:`translateY(${(1-ease(lin(t,P+.32,P+.49)))*15}px)`}}><Icon name="check" size={21}/><b>تمت المتابعة</b></span>
    </UiButton>
   </div>
  </div>
  {t>1.3&&t<3.1&&<div style={{position:'absolute',left:0,top:0,opacity:lin(t,1.3,1.55)*(1-lin(t,2.7,3.1))}}><Pointer x={390-39*cursorIn} y={656-85*cursorIn} t={t} press={P}/></div>}
 </div>;
};
