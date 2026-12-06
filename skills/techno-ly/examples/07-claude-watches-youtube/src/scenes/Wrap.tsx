import React from 'react';
import {useTime,Words,Icon,Logo,C,lin,ease,pop,Rise,Stamp} from '../ui';
// 29.8–34.4 s. «الفكرة بسيطة: رابط وسؤال من تليفونك، وكلود يتفرّج ويتعلّم بدالك.»
export const Wrap=()=>{
 const t=useTime();
 return <div className="scene wrap-w">
  <div className="wrap-head"><Words t={t} at={.18} text="الفكرة بسيطة" size={38}/></div>
  <div className="wrap-chain">
   <div className="wrap-inputs">
    <Rise t={t} at={1.18}><div className="wrap-pill"><Icon name="link" size={24} color={C.textGreen}/><b>رابط</b></div></Rise>
    <span className="wrap-plus" style={{opacity:lin(t,1.45,1.6)}}>+</span>
    <Rise t={t} at={1.55}><div className="wrap-pill"><Icon name="message-square" size={24} color={C.textGreen}/><b>سؤال</b></div></Rise>
   </div>
   <Rise t={t} at={1.95}><div className="wrap-phone"><Icon name="smartphone" size={20} color={C.textGreen}/><span>من تليفونك</span></div></Rise>
   <div className="chain-line" style={{transform:`scaleY(${lin(t,2.35,2.75)})`}}/>
   <Rise t={t} at={2.75}><div className="wrap-claude"><Logo name="claude" size={46}/><b>يتفرّج ويتعلّم بدالك</b></div></Rise>
   <div className="chain-line" style={{transform:`scaleY(${lin(t,3.35,3.7)})`}}/>
   <Rise t={t} at={3.75}><div className="wrap-result"><Icon name="circle-check" size={30} color={C.textGreen}/><b>إجابة بالتوقيت</b><Stamp on>04:07</Stamp></div></Rise>
  </div>
 </div>;
};
