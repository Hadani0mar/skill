import React,{useEffect,useState} from 'react';
import {registerRoot,Composition,Sequence,Audio,staticFile,AbsoluteFill,delayRender,continueRender,useCurrentFrame,useVideoConfig,Folder} from 'remotion';
import {Opening} from './scenes/Opening';
import {PhoneDemo} from './scenes/PhoneDemo';
import {Rehook} from './scenes/Rehook';
import {Rules} from './scenes/Rules';
import {Wrap} from './scenes/Wrap';
import {Comment} from './scenes/Comment';
import {Outro} from './scenes/Outro';
import {Logo,useTime,lin,ease} from './ui';
import '../kit/stage.css';
import './style.css';
const Frame=({children}:{children:React.ReactNode})=>{const [h]=useState(()=>delayRender('Load Arabic and UI fonts'));useEffect(()=>{Promise.all(['Kufam','Inter','JetBrains'].map(x=>document.fonts.load(`600 24px ${x}`))).then(()=>continueRender(h));},[h]);return <AbsoluteFill style={{background:'white'}}><style>{`@font-face{font-family:Kufam;src:url("${staticFile("fonts/Kufam.ttf")}")}@font-face{font-family:Inter;src:url("${staticFile("fonts/Inter.ttf")}")}@font-face{font-family:JetBrains;src:url("${staticFile("fonts/JetBrainsMono.ttf")}")}`}</style><div className="film ss-stage" data-theme="light">{children}</div></AbsoluteFill>};
const Transition=({children,duration,kind='rise'}:any)=>{let t=useTime();let out=lin(t,duration-.24,duration);let inP=ease(lin(t,0,.45));return <AbsoluteFill style={{opacity:1-out,filter:`blur(${out*5}px)`,transform:kind==='wipe'?undefined:`translateY(${kind==='none'?0:(1-inP)*24-out*14}px)`,clipPath:kind==='wipe'?`inset(0 ${(1-inP)*100}% 0 0)`:undefined}}>{children}</AbsoluteFill>};
export const Film=()=>{const f=useCurrentFrame();const {fps}=useVideoConfig();return <Frame>
 <Sequence name="Opening" from={0} durationInFrames={426} premountFor={fps}><Transition duration={7.100} kind="none"><Opening/></Transition></Sequence>
 <Sequence name="PhoneDemo" from={426} durationInFrames={750} premountFor={fps}><Transition duration={12.500} kind="rise"><PhoneDemo/></Transition></Sequence>
 <Sequence name="Rehook" from={1176} durationInFrames={285} premountFor={fps}><Transition duration={4.750} kind="none"><Rehook/></Transition></Sequence>
 <Sequence name="Rules" from={1461} durationInFrames={327} premountFor={fps}><Transition duration={5.450} kind="rise"><Rules/></Transition></Sequence>
 <Sequence name="Wrap" from={1788} durationInFrames={276} premountFor={fps}><Transition duration={4.600} kind="rise"><Wrap/></Transition></Sequence>
 <Sequence name="Comment" from={2064} durationInFrames={216} premountFor={fps}><Transition duration={3.600} kind="rise"><Comment/></Transition></Sequence>
 <Sequence name="Outro" from={2280} durationInFrames={252} premountFor={fps}><Transition duration={4.200} kind="rise"><Outro/></Transition></Sequence>
 <div className="watermark"><Logo name="taqni" size={34}/><span>@teqani.ly</span></div>
 <div className="progress-track"><i style={{width:`${f/2532*100}%`}}/></div>
 <Audio src={staticFile('mix.flac')} volume={1}/>
 </Frame>};
export const Root=()=> <><Composition id="Watch" component={Film} width={1080} height={1920} fps={60} durationInFrames={2532}/><Folder name="Scenes"><Composition id="Opening" component={()=> <Frame><Opening/></Frame>} width={1080} height={1920} fps={60} durationInFrames={426}/><Composition id="PhoneDemo" component={()=> <Frame><PhoneDemo/></Frame>} width={1080} height={1920} fps={60} durationInFrames={750}/><Composition id="Rehook" component={()=> <Frame><Rehook/></Frame>} width={1080} height={1920} fps={60} durationInFrames={285}/><Composition id="Rules" component={()=> <Frame><Rules/></Frame>} width={1080} height={1920} fps={60} durationInFrames={327}/><Composition id="Wrap" component={()=> <Frame><Wrap/></Frame>} width={1080} height={1920} fps={60} durationInFrames={276}/><Composition id="Comment" component={()=> <Frame><Comment/></Frame>} width={1080} height={1920} fps={60} durationInFrames={216}/><Composition id="Outro" component={()=> <Frame><Outro/></Frame>} width={1080} height={1920} fps={60} durationInFrames={252}/></Folder></>;
registerRoot(Root);
