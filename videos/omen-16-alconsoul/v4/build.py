# HP OMEN 16: full-screen original clip, liquid-glass cards, brand icons, word captions. 1080x1920, 60 fps.
import json
DUR=36.5; sfx=[]
def s(f,t,v=.4): sfx.append((f,max(0,t),v))
CK='<svg width="34" height="28" viewBox="0 0 24 20"><path d="M2 10l7 7L22 3" stroke="#fff" stroke-width="4.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'
tl=lambda k,c='',i='':f'<div class="tl {c}" {f"id={i}" if i else ""}><img src="assets/logos/{k}.svg"></div>'
js=[];A=js.append;H=[]
def glass(id,x,y,w,h,html,cls='',r=54): H.append(f'<div class="gl {cls}" id="{id}" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px;border-radius:{r}px"><div class="sh"></div>{html}</div>')
IN={'flip':'{opacity:0,rotationX:-70,y:-120,scale:.8}','left':'{opacity:0,x:-620,rotationY:55,scale:.85}','right':'{opacity:0,x:620,rotationY:-55,scale:.85}','up':'{opacity:0,y:260,rotationX:45,scale:.8}','zoom':'{opacity:0,scale:1.9,rotationZ:-7}','pop':'{opacity:0,scale:.2,rotationZ:12}'}
OUT={'flip':'{opacity:0,rotationX:60,y:-160,scale:.85}','left':'{opacity:0,x:-560,rotationY:40}','right':'{opacity:0,x:560,rotationY:-40}','up':'{opacity:0,y:-220,scale:.8}'}
def card(id,a,b,how,out='up',rz=0):
    A(f'tl.fromTo("#{id}",{IN[how]},{{opacity:1,x:0,y:0,rotationX:0,rotationY:0,rotationZ:{rz},scale:1,duration:.5,ease:"back.out(1.5)"}},{a});')
    A(f'tl.fromTo("#{id} .sh",{{xPercent:-130}},{{xPercent:230,duration:.75,ease:"power2.inOut"}},{a+.22});')
    if b<90:
        A(f'tl.to("#{id}",{{rotationY:5,rotationX:-3,duration:{max(.1,b-a-.7):.2f},ease:"sine.inOut"}},{a+.52});tl.to("#{id}",{{...{OUT[out]},duration:.2,ease:"power3.in"}},{b-.18});')
    s('whoosh',a-.05,.28); s('maximize_003',a+.02,.3)
val=lambda q,t:(A(f'slam("{q}",{t});'),s('drop_002',t,.55),s('select_001',t,.4))
pop=lambda q,t,f='tick_001':(A(f'pop("{q}",{t});'),s(f,t,.4))
ok=lambda q,t:(A(f'pop("{q}",{t});'),s('confirmation_001',t,.3))
bump=[]
# 1 price
glass('price',120,240,840,390,'<div class="t1">السعر</div><div class="pr l" id="pv">1325</div>','red',70); H.append('<div class="bd" id="pb">بس!</div>')
A('tl.set("#price",{opacity:1,rotationZ:-3},0);tl.fromTo("#price",{scale:1.25},{scale:1,duration:.5,ease:"back.out(1.6)"},0);tl.fromTo("#price .sh",{xPercent:-130},{xPercent:230,duration:.8,ease:"power2.inOut"},.75);tl.fromTo("#pv",{scale:1},{scale:1.12,duration:.09,yoyo:true,repeat:1},.8);tl.to("#price",{opacity:0,rotationX:60,y:-160,scale:.85,duration:.2,ease:"power3.in"},2.44);tl.to("#pb",{opacity:0,scale:.4,duration:.14},2.44);')
s('drop_002',.8,.7);s('confirmation_002',.84,.35);A('slam("#pb",2.16);');s('pluck_001',2.16,.6);s('drop_002',2.16,.6);bump+=[.8,2.16]
# 2 shop, brand
glass('shop',150,270,780,190,tl('tiktok')+'<div class="v" style="top:26px">محل القنصل</div><div class="u l">@alconsoul</div>','',95); card('shop',2.66,4.55,'right','left')
glass('brand',130,250,820,280,tl('hp','big')+'<div class="v l" style="right:276px;top:22px;font-size:128px;line-height:150px">OMEN</div><div class="u" style="right:280px;top:176px">لابتوب ألعاب واحترافي</div>'.replace('لابتوب ألعاب واحترافي','<bdi>HP OMEN 16</bdi>')); card('brand',4.7,6.02,'flip','up'); bump+=[5.2]; s('drop_002',5.2,.5)
# 3 cpu
glass('cpu',90,250,900,290,tl('intel','big')+'<div class="t2">المعالج</div><div class="v l vv" id="cv">Core i9</div>'); H.append('<div class="gl ch" id="c1" style="left:560px;top:566px;width:300px;height:104px;border-radius:52px"><div class="sh"></div><b>الجيل 13</b></div><div class="gl ch rd" id="c2" style="left:340px;top:566px;width:196px;height:104px;border-radius:52px"><div class="sh"></div><b class="l">HX</b></div>')
card('cpu',6.1,10.38,'left','right'); val('#cv',7.82); pop('#c1',9.0,'select_003'); pop('#c2',9.9,'select_003'); A('tl.to(["#c1","#c2"],{opacity:0,x:300,duration:.18,ease:"power3.in"},10.2);')
# 4 ram
glass('ram',110,250,560,400,'<div class="t2" style="right:44px">الرامات</div><div class="v l" id="rv" style="right:44px;top:96px;font-size:170px;line-height:200px">16<small>GB</small></div>','',64); H.append('<div class="gl ch rd" id="r2" style="left:420px;top:610px;width:300px;height:116px;border-radius:58px"><div class="sh"></div><b class="l">DDR5</b></div>')
glass('sticks',700,250,270,400,''.join(f'<div class="stk" id="k{i}" style="left:{46+i*98}px"><i></i><i></i><i></i><i></i></div>' for i in (0,1)),'',64)
card('ram',10.45,12.58,'left','left'); card('sticks',10.55,12.58,'right','right'); val('#rv',10.98); pop('#r2',11.56,'select_003'); A('tl.to("#r2",{opacity:0,y:120,duration:.16,ease:"power3.in"},12.42);')
A('tl.fromTo(".stk",{y:-330},{y:0,duration:.34,stagger:.16,ease:"back.out(1.5)"},11.0);');s('click_002',11.2,.6);s('click_002',11.36,.6)
# 5 gpu
glass('gpu',90,250,900,300,tl('nvidia','big')+'<div class="t2">كرت الشاشة</div><div class="v l vv" id="gv" style="font-size:122px">RTX <b class="gn">4060</b></div>','gr'); card('gpu',12.66,14.66,'zoom','up'); val('#gv',13.4)
# 6 screen
glass('scr',100,250,880,320,'<svg class="lap" viewBox="0 0 400 270"><rect x="50" y="16" width="300" height="188" rx="16" fill="rgba(10,10,16,.55)" stroke="#fff" stroke-width="9"/><path d="M14 236H386" stroke="#fff" stroke-width="20" stroke-linecap="round"/><path id="dg" pathLength="100" stroke-dasharray="100" d="M74 184L326 36" stroke="#ff2d55" stroke-width="10" stroke-linecap="round"/></svg><div class="v" id="sv" style="right:56px;top:98px;font-size:150px;line-height:170px">16<small> إنش</small></div><div class="t2" style="right:56px;top:34px">حجم الشاشة</div>','',70); card('scr',14.72,16.8,'flip','up'); val('#sv',15.85); A('tl.fromTo("#dg",{strokeDashoffset:100},{strokeDashoffset:0,duration:.4,ease:"power2.out"},15.2);')
# 7 cooling
fan='<svg class="fan" viewBox="-50 -50 100 100"><circle r="46" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="3"/><g id="fr">'+''.join(f'<path transform="rotate({i*40})" d="M0 0C8 -22 24 -28 23 -36C8 -47 -6 -34 0 0" fill="#5fd8ff"/>' for i in range(9))+'</g><circle r="8" fill="#fff"/></svg>'
glass('fan',100,240,350,350,fan,'',175); glass('cool',476,270,500,290,'<div class="t2" style="right:44px;top:26px">نظام تبريد</div><div class="v" id="ov" style="right:44px;top:92px;font-size:100px;line-height:116px">ممتاز</div><div class="bar" style="left:44px;right:44px;top:224px"><i id="cb"></i></div>')
card('fan',16.88,19.96,'pop','left'); card('cool',16.98,19.96,'right','right'); val('#ov',17.96)
A('tl.fromTo("#fr",{rotation:0},{rotation:2100,duration:3.1,ease:"power1.in",svgOrigin:"0 0"},16.88);tl.fromTo("#cb",{width:"100%",backgroundColor:"#ff453a"},{width:"28%",backgroundColor:"#5fd8ff",duration:1.2,ease:"power2.inOut"},17.96);')
# 8 vram
glass('vram',90,250,900,330,tl('nvidia')+'<div class="t2" style="right:206px;top:52px">ذاكرة الكرت</div><div class="v l" id="mv" style="right:auto;left:48px;top:26px;font-size:140px;line-height:160px">8<small>GB</small></div><div class="cells">'+''.join(f'<i id="vm{i}"></i>' for i in range(8))+'</div>','gr'); card('vram',20.04,22.34,'up','up'); val('#mv',21.78)
for i in range(8): A(f'pop("#vm{i}",{20.7+i*.13:.2f});'); s('tick_002',20.7+i*.13,.35)
# 9 ssd
glass('ssd',90,270,900,290,'<svg class="nv" viewBox="0 0 220 70"><rect x="3" y="3" width="214" height="64" rx="10" fill="#1f8a4c"/><rect x="34" y="14" width="46" height="42" rx="6" fill="#0c0c10"/><rect x="90" y="14" width="46" height="42" rx="6" fill="#0c0c10"/><rect x="146" y="14" width="36" height="42" rx="6" fill="#0c0c10"/><path d="M14 10v50" stroke="#ffd60a" stroke-width="10" stroke-dasharray="6 3"/><circle cx="203" cy="35" r="7" fill="#0c0c10"/></svg><div class="t2 l" style="right:48px;top:36px">SSD</div><div class="v l" id="dv" style="right:48px;top:66px;font-size:132px;line-height:150px">1TB</div><div class="bar" style="left:48px;right:48px;top:234px"><i id="sb"></i></div>','or'); card('ssd',22.42,24.36,'right','left'); val('#dv',23.58); A('tl.fromTo("#sb",{width:"0%"},{width:"100%",duration:1.1,ease:"power3.out"},22.9);')
# 10 apps
for id,a,y,lab,ks,how in [('a1',25.2,235,'المونتاج',['premiere','davinci','ae'],'right'),('a2',26.04,401,'الرندر',['blender','c4d'],'left'),('a3',27.02,567,'3D ديزاين',['maya','autocad'],'right')]:
    glass(id,110,y,860,150,f'<div class="v" style="right:44px;top:12px;font-size:60px"><bdi dir=rtl>{lab}</bdi></div>'+''.join(tl(k,'ic',f'{id}{j}').replace('class="tl ic"',f'class="tl ic" style="left:{26+j*136}px"') for j,k in enumerate(ks)),'',50)
    card(id,a,28.1,how,'left' if how=='right' else 'right')
    for j in range(len(ks)): pop(f'#{id}{j}',a+.18+j*.1,'select_003')
# 11 summary
for i,(a,b,k) in enumerate([('المعالج','Core i9','intel'),('كرت الشاشة','RTX 4060','nvidia'),('الرامات','16GB',''),('التخزين','1TB',''),('الشاشة','16"',''),('ذاكرة الكرت','8GB','')]):
    t=29.5+i*.2; glass(f'q{i}',(554 if i%2==0 else 100),240+(i//2)*164,426,146,f'<div class="t3">{a}</div><div class="v l" style="right:34px;top:54px;font-size:62px;line-height:76px">{b}</div>','',42); card(f'q{i}',t,31.42,'right' if i%2==0 else 'left','up')
# 12 work and study
for id,a,x,lab,ks,how in [('w1',31.44,554,'الشغل',['excel','word'],'right'),('w2',32.06,100,'القراية',['ppt','vscode'],'left')]:
    glass(id,x,260,426,320,f'<div class="v" style="left:0;right:0;text-align:center;top:20px;font-size:72px">{lab}</div>'+''.join(tl(k,'ic',f'{id}{j}').replace('class="tl ic"',f'class="tl ic" style="left:{66+j*160}px;top:158px"') for j,k in enumerate(ks)),'',58); card(id,a,32.78,how,how)
    for j in range(2): pop(f'#{id}{j}',a+.14+j*.09,'select_003')
# 13 end
glass('end',90,230,900,640,tl('hp')+'<div class="v l" style="right:204px;top:36px;font-size:78px">OMEN 16</div><div class="pr l" id="ev" style="top:150px;font-size:230px;line-height:260px">1325</div><div id="fb"><span id="f1">تابع القنصل</span><span id="f2">تمت المتابعة ✓</span></div><div class="u l" style="left:0;right:0;text-align:center;top:560px">@alconsoul</div>','red',72); card('end',32.84,99,'flip'); val('#ev',33.3); bump+=[33.3]
A('''tl.fromTo("#fb",{opacity:0,y:40},{opacity:1,y:0,duration:.35,ease:"back.out(1.6)"},33.7);tl.fromTo("#cur",{opacity:0,x:820,y:1120},{opacity:1,x:560,y:726,duration:.5,ease:"power2.inOut"},34.1);tl.to(["#fb","#cur"],{scale:.92,duration:.07},34.65);tl.to(["#fb","#cur"],{scale:1,duration:.3,ease:"back.out(2.6)"},34.72);tl.to("#fb",{backgroundColor:"#30c75e",duration:.15},34.7);tl.to("#f1",{opacity:0,duration:.06},34.7);tl.fromTo("#f2",{opacity:0},{opacity:1,duration:.12},34.75);tl.to("#cur",{opacity:0,duration:.2},35.05);''');s('click_002',34.66,.8);s('confirmation_002',34.76,.45)
# checks on corners
for id,t in dict(cpu=9.45,gpu=14.0,vram=21.92,ssd=23.76).items(): H.append(f'<div class="ok" id="ok-{id}" style="left:{58}px;top:{222 if id!="ssd" else 242}px">{CK}</div>'); ok(f'#ok-{id}',t); e=dict(cpu=10.2,gpu=14.46,vram=22.3,ssd=24.2)[id]; A(f'tl.to("#ok-{id}",{{opacity:0,duration:.1}},{e});')
# the clip: punch on every cut, push in on the real sticker, ring and a leader line up to the card
cuts=[5.3,6.567,8.767,9.9,11.6,16.233,19.467,22.1,23.867,24.9,26.867,28.533,31.767]
def z(sel,frm,to,d,e,t): A(f'tl.fromTo("{sel}",{{scale:{frm}}},{{scale:{to},duration:{d},ease:"{e}",immediateRender:false}},{t});')
for c in cuts: z('#pn',1.09,1.0,.45,'expo.out',c)
for t in bump+[7.82,10.98,13.4,15.85,17.96,21.78,23.58]: A(f'tl.fromTo("#sk",{{x:0,y:0}},{{keyframes:[{{x:-13,y:9}},{{x:11,y:-8}},{{x:-6,y:4}},{{x:0,y:0}}],duration:.24,ease:"none",immediateRender:false}},{t});')
def focus(u,v,zz,tx,ty,a,b,id,t0,t1,r,cy):
    x=1080*u;y=1920*v;A(f'tl.to("#vw",{{x:{tx-x*zz:.1f},y:{ty-y*zz:.1f},scale:{zz},duration:.5,ease:"expo.inOut"}},{a});tl.to("#vw",{{x:0,y:0,scale:1,duration:.4,ease:"expo.inOut"}},{b});')
    H.append(f'<svg class="ld" id="{id}" viewBox="0 0 1080 1920"><path class="p" pathLength="100" stroke-dasharray="100" d="M{tx} {ty-r}V{(ty-r+cy)//2+40}L540 {(ty-r+cy)//2-40}V{cy}" /><circle class="c" cx="{tx}" cy="{ty}" r="{r}"/><circle class="w" cx="{tx}" cy="{ty}" r="{r}"/></svg>')
    A(f'tl.set("#{id}",{{opacity:1}},{t0});tl.fromTo("#{id} .c",{{scale:2.4,opacity:0,svgOrigin:"{tx} {ty}"}},{{scale:1,opacity:1,duration:.28,ease:"back.out(1.7)"}},{t0});tl.fromTo("#{id} .w",{{scale:1,opacity:.9,svgOrigin:"{tx} {ty}"}},{{scale:2,opacity:0,duration:.6,ease:"power2.out"}},{t0+.2});tl.fromTo("#{id} .p",{{strokeDashoffset:100}},{{strokeDashoffset:0,duration:.3,ease:"power2.out"}},{t0+.12});tl.to("#{id}",{{opacity:0,duration:.1}},{t1});')
focus(.638,.632,1.25,640,1085,7.2,8.7,'l1',7.6,8.66,66,540)
focus(.668,.702,1.25,650,1205,13.3,14.66,'l2',13.9,14.46,62,550)
# captions, word by word
W=json.load(open('../words.json'))['words'];brk={'بأقوى','حجمها','اللي','وليه','من','وكرت','وجينا','وأيضاً','فتخدم','وبالنسبة','بهارد','الجهاز','وبرامج','أقوى','للشغل','لمتابعين','جينا','وبرامات'}
P=[];cur=[]
for w in W:
    if cur and (w['text'] in brk and not(w['text']=='من' and cur[-1]['text']=='جينا') or len(cur)>=4 or sum(len(x['text'])+1 for x in cur)+len(w['text'])>23 or cur[-1]['text'].endswith('.')): P.append(cur);cur=[]
    cur.append(w)
P.append(cur)
caps=''
for i,p in enumerate(P):
    a=p[0]['start']-.04; b=min(P[i+1][0]['start']-.05 if i+1<len(P) else 32.78,p[-1]['end']+.6)
    if i==0:a=0
    caps+=f'<div class="cp" id="p{i}"><div class="gp">'+''.join(f'<span id="w{i}_{j}"><i></i><bdi>{w["text"].rstrip(".")}</bdi></span>' for j,w in enumerate(p))+'</div></div>'
    A(f'tl.fromTo("#p{i} .gp",{{opacity:0,y:34,scale:.86}},{{opacity:1,y:0,scale:1,duration:.22,ease:"back.out(1.7)"}},{a:.3f});tl.to("#p{i} .gp",{{opacity:0,duration:.05}},{b-.05:.3f});')
    for j,w in enumerate(p):
        t0=w['start'];t1=p[j+1]['start'] if j+1<len(p) else b
        A(f'tl.fromTo("#w{i}_{j} i",{{opacity:0,scale:.6}},{{opacity:1,scale:1,duration:.12,ease:"back.out(2)"}},{t0:.3f});tl.fromTo("#w{i}_{j}",{{scale:1}},{{scale:1.09,duration:.09,yoyo:true,repeat:1}},{t0:.3f});tl.set("#w{i}_{j} i",{{opacity:0}},{t1-.01:.3f});')
aud=''.join(f'<audio id="x{i}" class="clip" src="assets/sfx/{f}.wav" data-start="{t:.3f}" data-track-index="{12+i%8}" data-volume="{v}"></audio>\n' for i,(f,t,v) in enumerate(sorted(sfx,key=lambda q:q[1])))
t=open('film.tpl').read()
for k,v in dict(CARDS=''.join(H),CAPS=caps,AUDIO=aud,JS='\n'.join(js),DUR=str(DUR)).items(): t=t.replace('{{'+k+'}}',v)
open('index.html','w').write(t)
