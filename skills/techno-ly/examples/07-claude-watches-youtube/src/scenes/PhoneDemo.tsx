import React from 'react';
import {useTime,Words,Icon,Logo,C,lin,ease,travel,back,pop,Stamp,Touch} from '../ui';
import {Phone} from '../../kit/phone';
// 7.1–19.6 s (local 0–12.5). From the phone: paste a YouTube link into Claude, ask, get timed points back.
const Q='شن أهم قواعد الهوك؟';
const TX=[['00:34','المشاهد يقلّب على الطيار الآلي'],['01:22','افتح سؤال وخلّيه مفتوح'],['04:07','تحدّى فكرة شائعة'],['13:47','خاطب مشكلة المشاهد']];
const ANS=[['01:22','افتح سؤال وما تجاوبش بدري'],['04:07','تحدّى فكرة شائعة'],['13:47','خاطب مشكلة المشاهد']];
export const PhoneDemo=()=>{
 const t=useTime();
 const inP=ease(lin(t,0,.55));
 const typed=Math.floor(Q.length*lin(t,2.75,3.45));
 const sent=t>=3.6;
 const working=lin(t,4.05,4.25)*(1-lin(t,7.6,7.8));
 const ans=t>=7.75;
 const tap=10.45;
 const jump=back(lin(t,tap+.1,tap+.6));
 const pos=.686+(.205-.686)*jump;
 // Camera: a gentle push toward the conversation when the answer arrives, back out for the tap.
 const push=travel(lin(t,3.75,4.35));
 const head=t<4.0?0:t<7.7?1:2;
 const heads=['حتى من تليفونك','كلود يجيب الكلام بتوقيتاته','يرد عليك بالدقيقة والثانية'];
 const swap=(i:number,at:number)=>({position:'absolute' as const,left:16,right:16,top:0,opacity:head===i?lin(t,at,at+.15):0});
 return <div className="scene phone-w">
  <div className="phone-head">
   <div style={swap(0,.2)}><Words t={t} at={.2} text={heads[0]} size={31} highlight={['تليفونك']}/></div>
   <div style={swap(1,4.0)}><Words t={t} at={4.0} text={heads[1]} size={29} highlight={['بتوقيتاته']}/></div>
   <div style={swap(2,7.75)}><Words t={t} at={7.75} text={heads[2]} size={29} highlight={['والثانية']}/></div>
  </div>
  <div className="phone-stage" style={{transform:`translateY(${(1-inP)*260}px) scale(${.8+push*.27})`,opacity:lin(t,0,.2)}}>
   <Phone width={380} frame="silver" time="9:41"><div className="chat" dir="rtl">
    <div className="chat-nav"><Icon name="menu" size={22} color="#6b6b66"/><div className="chat-title"><Logo name="claude" size={22}/><b>Claude</b></div><Icon name="pencil" size={20} color="#6b6b66"/></div>
    <div className="chat-body">
     {t>1.35&&<div className="msg user" style={{opacity:lin(t,1.35,1.5),transform:`translateY(${(1-back(lin(t,1.35,1.75)))*20}px)`}}>
      <div className="link-card" dir="ltr"><div className="lc-thumb"><Logo name="youtube" size={30}/><span>20:06</span></div><div className="lc-meta"><b>youtube.com</b><small>youtu.be/Xqy9L…</small></div></div>
      {sent&&<div className="user-q">{Q}</div>}
     </div>}
     {working>0&&<div className="msg claude" style={{opacity:working}}>
      <div className="status"><Logo name="claude" size={18}/><span>يتفرّج على الفيديو</span>{[0,1,2].map(i=><i key={i} style={{opacity:.3+.7*Math.max(0,Math.sin(t*7-i*.9))}}/>)}</div>
      <div className="tx">{TX.map(([s,l],i)=>{const at=4.5+i*.55;return <div key={i} className="tx-line" style={{opacity:lin(t,at,at+.15),transform:`translateY(${(1-ease(lin(t,at,at+.3)))*10}px)`}}><Stamp>{s}</Stamp><span>{l}</span></div>})}</div>
     </div>}
     {ans&&<div className="msg claude" style={{opacity:lin(t,7.75,7.95)}}>
      <div className="ans-lead"><Logo name="claude" size={18}/><span>أهم 3 قواعد في الفيديو:</span></div>
      {ANS.map(([s,l],i)=>{const at=8.0+i*.3;const on=i===1&&t>tap;return <div key={i} className="ans-row" style={{opacity:lin(t,at,at+.15),transform:`translateY(${(1-ease(lin(t,at,at+.3)))*10}px)`}}><Stamp on={on} style={{transform:`scale(${on?1+.1*Math.sin(lin(t,tap,tap+.3)*Math.PI):1})`}}>{s}</Stamp><span>{l}</span>{i===1&&t>tap&&t<tap+.6&&<i className="ring tap" style={{opacity:1-lin(t,tap,tap+.6),transform:`scale(${.6+lin(t,tap,tap+.6)*1.3})`}}/>}</div>})}
      <div className="mini-player" dir="ltr" style={{opacity:lin(t,9.0,9.2)}}><Logo name="youtube" size={22}/><div className="mini-bar"><i style={{width:`${pos*100}%`}}/><b style={{left:`${pos*100}%`}}/></div><span>{t>tap+.3?'04:07':'13:47'}</span></div>
     </div>}
    </div>
    <div className="composer"><div className="field">{!sent&&typed>0?<span>{Q.slice(0,typed)}</span>:<em>اكتب رسالة…</em>}{!sent&&t>2.7&&<b className="caret" style={{opacity:Math.floor(t*4)%2?0:1}}/>}</div><div className="send" style={{background:t>2.75&&!sent?'#d97757':'#e6e2dc',transform:`scale(${t>=3.5&&t<3.62?.9:1})`}}><Icon name="arrow-up" size={20} color="#fff"/>{t>3.5&&t<4.1&&<i className="ring" style={{opacity:1-lin(t,3.5,4.1),transform:`scale(${1+lin(t,3.5,4.1)*1.2})`}}/>}</div></div>
   </div></Phone>
  </div>
  <div className="phone-fade"/>
 </div>;
};
