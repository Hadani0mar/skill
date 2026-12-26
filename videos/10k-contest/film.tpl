<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=1080, height=1920">
<title>مسابقة 10 آلاف — تقني</title>
<script src="assets/gsap.min.js"></script>
<style>
@font-face{font-family:"Cairo";src:url("assets/fonts/Cairo.ttf") format("truetype");font-weight:200 1000}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;overflow:hidden;background:#ededed}
#root{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:"Cairo",sans-serif;color:#111;direction:rtl}
#root>div,#root img{position:absolute}
#canvas{inset:-128px;background-color:#ededed;background-image:linear-gradient(to right,rgba(0,0,0,.05) 2px,transparent 2px),linear-gradient(to bottom,rgba(0,0,0,.05) 2px,transparent 2px);background-size:128px 128px}
.cap{left:120px;width:700px;top:450px;text-align:center;font-size:70px;font-weight:800;line-height:1.3;white-space:nowrap;opacity:0}
.cap b{color:#c85f3d;font-weight:900}
#shapeWrap{inset:0;opacity:0;filter:drop-shadow(0 40px 50px rgba(0,0,0,.2)) drop-shadow(0 6px 14px rgba(0,0,0,.08))}
#shape{position:absolute;inset:0;background:#fff;clip-path:inset(850px 410px 830px 270px round 56px)}
.layer{opacity:0}.layer>*{position:absolute}
.ic{width:44px;height:44px}.inv{filter:invert(1)}
.ok{position:absolute;left:36px;width:64px;height:64px;border-radius:32px;background:#30c75e;display:flex;align-items:center;justify-content:center}
.ok svg{width:34px}
/* gift */
#gift{left:180px;top:760px;width:580px;height:580px}
#gift>*{position:absolute}#body,#lid,#front,#whole{left:0;top:0;width:580px;height:580px}
#pop{position:absolute;left:170px;top:-10px;width:210px;height:210px;border-radius:54px;background:#fff;box-shadow:0 20px 40px rgba(0,0,0,.22)}
#pop img{left:40px;top:40px;width:130px;height:130px}
.cf{left:280px;top:170px;width:24px;height:36px;border-radius:7px}
/* cards */
.gc{left:225px;top:640px;width:490px;height:347px;border-radius:32px;overflow:hidden;opacity:0}
.gcs{inset:0;filter:drop-shadow(0 24px 30px rgba(0,0,0,.24))}.gcs>.gc{position:absolute}
.gc>img:first-child{left:0;top:0;width:100%;height:100%}.gc .lg{left:307px;top:58px;width:58px;height:58px}
.gc .no{position:absolute;right:24px;bottom:20px;width:64px;height:64px;border-radius:32px;background:#d97757;color:#fff;font-size:36px;font-weight:900;text-align:center;line-height:62px}
/* ten */
#L-ten{left:160px;top:640px;width:620px;height:600px;border-radius:56px;overflow:hidden}
#ten{left:95px;top:14px;width:430px;height:430px;mix-blend-mode:multiply}
#cntw{left:0;right:0;top:440px;text-align:center;font-size:84px;font-weight:900;line-height:120px;direction:ltr}
#cntl{left:0;right:0;top:540px;text-align:center;font-size:30px;font-weight:700;color:#6e6e73;line-height:40px}
#mini{left:640px;top:560px;width:210px;height:210px;opacity:0}#mini img{left:0;top:0;width:100%}
/* invite */
#L-inv,#L-act,#L-req,#L-draw{left:160px;width:620px}
#L-inv{top:640px;height:600px}
.iv{left:34px;right:34px;height:150px;color:#fff}
.iv .sq{position:absolute;right:0;top:18px;width:110px;height:110px;border-radius:29px;background:#fff}.iv .sq img{left:20px;top:20px;width:70px;height:70px}
.iv .a{position:absolute;right:136px;top:14px;font-size:42px;font-weight:800;white-space:nowrap}.iv .b{position:absolute;right:136px;top:78px;font-size:28px;font-weight:600;color:#a1a1a8}
.iv .ok{left:0;top:42px}
#dw{left:0;right:0;top:372px;height:200px}#dw p{position:absolute;right:34px;top:0;font-size:32px;font-weight:800;color:#fff}
.dy{position:absolute;top:76px;width:70px;height:96px;border-radius:20px;background:#2c2c31;overflow:hidden}.dy i{position:absolute;inset:0;background:#30c75e;border-radius:20px}.dy span{position:absolute;inset:0;text-align:center;line-height:94px;font-size:36px;font-weight:900;color:#fff}
/* actions */
#L-act{top:730px;height:440px}
.ac{top:44px;width:176px;height:210px}.ac div{position:absolute;left:28px;top:0;width:120px;height:120px;border-radius:60px;background:#f0f0f3}.ac .on{background:#d97757;opacity:0}
.ac .ic{left:34px;top:34px;width:52px;height:52px}.ac p{position:absolute;left:0;right:0;top:130px;text-align:center;font-size:34px;font-weight:800}
#cm{left:34px;right:34px;top:296px;height:100px;border-radius:50px;background:#f0f0f3}
#ph,#ty{position:absolute;right:40px;line-height:98px;font-size:32px;white-space:nowrap}#ph{color:#8e8e93;font-weight:600}#ty{font-weight:800}
.cur{left:-38px;top:-38px;width:76px;height:76px;border-radius:38px;background:rgba(30,30,34,.28);border:4px solid rgba(255,255,255,.95);box-shadow:0 4px 14px rgba(0,0,0,.25);opacity:0}
/* rehook */
#stop{left:120px;width:700px;top:660px;height:520px;text-align:center;opacity:0}#stop img{left:250px;top:0;width:200px;height:200px}#stop p{position:absolute;left:0;right:0;top:220px;font-size:170px;font-weight:900;color:#fff;line-height:1.3}
#L-hg{inset:0}#hg{left:466px;top:362px;width:614px;height:1560px;transform-origin:100% 100%}#hg img{left:0;top:0;width:614px;height:1560px;-webkit-mask-image:linear-gradient(transparent,#000 12%);mask-image:linear-gradient(transparent,#000 12%)}
#hg .gr{position:absolute;left:458px;top:712px;width:7px;height:9px;border-radius:4px;background:#a98a6c}
#w1,#w2{right:570px;width:440px;font-weight:900;line-height:1.25;font-size:92px}#w1{top:700px}#w2{top:960px;color:#c85f3d}#w3{right:570px;top:1215px;width:330px;height:12px;border-radius:6px;background:#d97757;transform-origin:100% 50%}
/* req */
#L-req{top:680px;height:560px}
.rq{left:20px;right:20px;height:146px;border-radius:36px;background:#f4f4f7}
.rq .ri{position:absolute;right:22px;top:24px;width:98px;height:98px;border-radius:28px;background:#fff}.rq .ri .ic{left:25px;top:25px;width:48px;height:48px}
.rq .a{position:absolute;right:142px;top:18px;font-size:39px;font-weight:800;white-space:nowrap}.rq .b{position:absolute;right:142px;top:78px;font-size:27px;font-weight:600;color:#6e6e73;white-space:nowrap}.rq .ok{left:24px;top:41px}
#sw{position:absolute;left:20px;top:41px;width:116px;height:64px;border-radius:32px;background:#30c75e}#sw i{position:absolute;right:6px;top:6px;width:52px;height:52px;border-radius:26px;background:#fff;box-shadow:0 3px 8px rgba(0,0,0,.25)}
#offt{left:190px;top:1168px;height:0}#offt span{display:block}
/* calendar */
#cal{left:28px;top:560px;width:883px;height:844px;transform-origin:52% 52%;opacity:0}#cal>*{position:absolute}#cal img,#cal svg{left:0;top:0;width:883px;height:844px}
#cal svg{overflow:visible}
.tag{height:56px;padding:0 20px;border-radius:28px;color:#fff;font-size:30px;font-weight:900;line-height:54px;white-space:nowrap;box-shadow:0 8px 18px rgba(0,0,0,.25)}
#t26{left:694px;top:472px;background:#d92d20}#t29{left:290px;top:592px;background:#168752}
/* draw */
#L-draw{top:760px;height:380px}
.slot{top:44px;width:176px;height:180px;overflow:hidden;border-radius:36px;background:#2c2c31}.strip{position:absolute;left:0;right:0;top:0}
.av{position:relative;width:120px;height:120px;border-radius:60px;margin:30px 28px}.av .ic{left:32px;top:32px;width:56px;height:56px}
.wn{top:250px;width:176px;text-align:center;font-size:36px;font-weight:900;color:#fff}
/* end */
#L-end{inset:0;color:#fff}
#e1,#e2{left:100px;width:740px;text-align:center;font-weight:900;line-height:1.3}#e1{top:440px;font-size:74px}#e2{top:545px;font-size:74px;color:#e98b6b}
.tile{top:730px;width:190px;height:190px;border-radius:50px}#eT{left:490px;background:#22c55e;text-align:center;font-size:130px;font-weight:900;line-height:160px}#eK{left:260px;background:#fff}#eK img{left:43px;top:37px;width:104px;height:116px}
#eh{left:120px;width:700px;top:955px;text-align:center;font-size:58px;font-weight:800;direction:ltr}
#ef{left:270px;top:1100px;width:400px;height:112px;border-radius:56px;background:#fff;color:#111;text-align:center;font-size:44px;font-weight:900;line-height:108px}#ef span{position:absolute;inset:0}#f2{color:#0b2414}
#disc{left:120px;width:700px;top:320px;text-align:center;font-size:29px;font-weight:700;color:#77777c;opacity:0}
#c0{z-index:2}
</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="{{DUR}}" data-width="1080" data-height="1920">
<div id="canvas"></div>
{{CAPS}}
<div id="gift"><img id="body" src="assets/img/gift-body.png"><i class="cf" style="background:#d97757"></i><i class="cf" style="background:#e5333c"></i><i class="cf" style="background:#f2b01e"></i><i class="cf" style="background:#22c55e"></i><i class="cf" style="background:#d97757"></i><i class="cf" style="background:#f2b01e"></i><i class="cf" style="background:#e5333c"></i><i class="cf" style="background:#0a84ff"></i>
<div id="pop"><img src="assets/logos/claude.svg"></div><img id="front" src="assets/img/gift-front.png"><img id="lid" src="assets/img/gift-lid.png"><img id="whole" src="assets/img/gift.png"></div>
<div class="gcs">{{CARDS}}</div>
<div id="shapeWrap"><div id="shape"></div></div>
<div id="L-ten" class="layer"><img id="ten" src="assets/img/ten.png"><div id="cntw"><span id="cnt">0</span></div><div id="cntl">متابع على تقني</div></div>
<div id="mini"><img src="assets/img/gift.png"></div>
<div id="L-inv" class="layer">
<div class="iv" id="i1" style="top:26px"><div class="sq"><img src="assets/logos/claude.svg"></div><div class="a">كلود المدفوع</div><div class="b"><bdi>Claude Pro</bdi></div><div class="ok">{{CK}}</div></div>
<div class="iv" id="i2" style="top:192px"><div class="sq"><img src="assets/logos/claude-code.svg"></div><div class="a">كلود كود</div><div class="b"><bdi>Claude Code</bdi></div><div class="ok">{{CK}}</div></div>
<div id="dw"><p>سبعة أيام</p>{{DAYS}}</div></div>
<div id="L-act" class="layer">{{ACT}}<div id="cm"><span id="ph">أضف تعليقاً…</span><span id="ty">نبي أسبوع كلود!</span></div></div>
<div id="stop"><img class="inv" src="assets/icons/alert-triangle.svg"><p>استنى…</p></div>
<div id="L-hg" class="layer"><div id="hg"><img src="assets/img/hourglass.png">{{GRAINS}}</div><div id="w1">قبل ما تعلّق</div><div id="w2">لازم تعرف هذا</div><div id="w3"></div></div>
<div id="L-req" class="layer">{{ROWS}}</div>
<div id="offt"><span class="tag" style="background:#168752">موقوف ✓</span></div>
<div id="cal"><img src="assets/img/calendar.png"><svg viewBox="0 0 736 703"><rect id="d27" x="184" y="443" width="38" height="36" rx="10" fill="#f2b01e" fill-opacity=".45"/><rect id="d28" x="242" y="442" width="40" height="36" rx="10" fill="#f2b01e" fill-opacity=".45"/>
<path id="m26" pathLength="100" stroke-dasharray="100" d="M566 398C548 384 520 393 518 415C516 440 545 447 564 438C584 427 580 398 556 392" fill="none" stroke="#d92d20" stroke-width="5" stroke-linecap="round"/>
<path id="m29" pathLength="100" stroke-dasharray="100" d="M341 441C322 427 294 436 292 458C290 483 319 490 339 481C359 470 354 441 330 435" fill="none" stroke="#168752" stroke-width="5" stroke-linecap="round"/></svg>
<div id="t26" class="tag">اليوم</div><div id="t29" class="tag">نهاية المسابقة</div></div>
<div id="L-draw" class="layer">{{REEL}}</div>
<div id="cur" class="cur"></div>
<div id="L-end" class="layer"><div id="e1">جرّب كلود المدفوع</div><div id="e2">وبعدها قرّر</div><div id="eT" class="tile">ت</div><div id="eK" class="tile"><img src="assets/logos/tiktok.svg"></div><div id="eh">@teqani.ly</div><div id="ef"><span id="f1">متابعة</span><span id="f2">تمت المتابعة ✓</span></div></div>
<div id="cur2" class="cur"></div>
<div id="disc">مسابقة قناة تقني، ليست من <bdi>Anthropic</bdi></div>
<audio id="vo" class="clip" src="assets/vo.wav" data-start="0" data-duration="27.92" data-track-index="10" data-volume="1"></audio>
<audio id="bed" class="clip" src="assets/sfx/bed.wav" data-start="0" data-duration="{{DUR}}" data-track-index="11" data-volume="0.14" data-fade-out="1"></audio>
{{AUDIO}}</div>
<script>
const tl=gsap.timeline({paused:true}),SPRING="elastic.out(1, 0.75)";
const R=(x,y,w,h,r)=>`inset(${y}px ${1080-x-w}px ${1920-y-h}px ${x}px round ${r}px)`;
const morph=(to,at,color,d=.5,ease="expo.out")=>tl.to("#shape",{clipPath:to,backgroundColor:color,duration:d,ease},at);
const hide=(q,at,d=.12)=>tl.to(q,{opacity:0,duration:d,ease:"power2.in"},at);
const rise=(q,at)=>tl.fromTo(q,{opacity:0,y:26},{opacity:1,y:0,duration:.35,ease:"expo.out"},at);
const pop=(q,at)=>tl.fromTo(q,{opacity:0,scale:0},{opacity:1,scale:1,duration:.35,ease:"back.out(2)"},at);
const press=(q,at)=>{tl.to("#cur",{scale:.8,duration:.07},at);tl.to("#cur",{scale:1,duration:.2},at+.07);tl.to(q,{scale:.9,duration:.07},at);tl.to(q,{scale:1,duration:.28,ease:"back.out(2.6)"},at+.07);tl.to(q+" .on",{opacity:1,duration:.08},at+.05)};
const capIn=(q,at)=>tl.fromTo(q,{opacity:0,y:14,filter:"blur(8px)"},{opacity:1,y:0,filter:"blur(0px)",duration:.25,ease:"expo.out"},at);
const capOut=(q,at)=>tl.to(q,{opacity:0,filter:"blur(8px)",duration:.12,ease:"power2.in"},at);
tl.fromTo("#canvas",{x:0,y:0},{x:-64,y:-96,duration:{{DUR}},ease:"none"},0);
tl.fromTo("#disc",{opacity:0},{opacity:1,duration:.3},6);
{{JS}}
window.__timelines=window.__timelines||{};window.__timelines["main"]=tl;tl.seek(0);
</script></body></html>
