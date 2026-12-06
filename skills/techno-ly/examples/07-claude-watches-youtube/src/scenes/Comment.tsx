import React from 'react';
import {useTime,Words,Icon,Logo,C,lin,ease,back,pop} from '../ui';
// 34.4–38.0 s (local 0–3.6). «علّق بكلمة «تفرّج»، ونبعتولك رابط المهارة في الخاص.»
const W='تفرّج';
export const Comment=()=>{
 const t=useTime();
 const typed=Math.floor(W.length*lin(t,.55,1.05));
 const sent=t>=1.2;
 const dm=back(lin(t,1.9,2.35));
 return <div className="scene comment-w">
  <div className="cm-head"><Words t={t} at={.1} text="علّق بكلمة" size={30}/><div className="cm-word" style={{transform:`scale(${pop(t,.95,.4)})`,opacity:lin(t,.95,1.05)}}>«تفرّج»</div></div>
  <div className="cm-sheet" style={{opacity:lin(t,.15,.3),transform:`translateY(${(1-ease(lin(t,.15,.6)))*40}px)`}}>
   <div className="cm-title"><b>تعليقات</b><Icon name="x" size={18} color="#8a8a8a"/></div>
   {sent&&<div className="cm-item" style={{opacity:lin(t,1.2,1.35),transform:`translateY(${(1-back(lin(t,1.2,1.55)))*14}px)`}}><span className="cm-avatar"><Icon name="user" size={18} color="#fff"/></span><div><small>أنت · توا</small><p>{W}</p></div><Icon name="heart" size={16} color="#b9b9b9"/></div>}
   <div className="cm-input"><div className="cm-field">{!sent&&typed>0?<span>{W.slice(0,typed)}</span>:<em>أضف تعليقًا…</em>}{!sent&&t>.5&&<b className="caret" style={{opacity:Math.floor(t*4)%2?0:1}}/>}</div><span className="cm-send" style={{background:typed>0&&!sent?'#fe2c55':'#f0f0f0',transform:`scale(${t>=1.12&&t<1.24?.88:1})`}}><Icon name="arrow-up" size={18} color="#fff"/></span></div>
  </div>
  <div className="dm-card" style={{opacity:lin(t,1.9,2.05),transform:`translateY(${(1-dm)*-30}px)`}}>
   <Logo name="taqni" size={40}/>
   <div className="dm-text"><b>تقني <span dir="ltr">@teqani.ly</span></b><span><Icon name="link" size={15} color={C.textGreen}/> رابط المهارة في الخاص</span></div>
   <Icon name="send" size={20} color={C.textGreen}/>
  </div>
 </div>;
};
