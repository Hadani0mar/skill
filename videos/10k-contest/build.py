# Generates index.html. Every time is on vo.wav's clock.
DUR=30
sfx=[]
def s(f,t,v=.5): sfx.append((f,t,v))
CK='<svg width="34" height="28" viewBox="0 0 24 20"><path d="M2 10l7 7L22 3" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'
ic=lambda n,c='':f'<img class="ic {c}" src="assets/icons/{n}.svg">'
caps=[('c0',0,1.88,'أسبوع كلود <b>ببلاش</b>'),('c1',1.95,3.72,'لـ <b>3 منكم</b>'),('c2',3.8,5.8,'وصلنا <b>10 آلاف</b>'),('c3',5.9,9.98,'دعوة لـ <b>7 أيام</b>'),
('c4',10.05,12.7,'طريقة <b>المشاركة</b>'),('c5',15.4,22.0,'قبل ما <b>تعلّق</b>'),('c6',22.2,24.3,'عندك <b>3 أيام</b>'),('c7',24.4,25.72,'السحب من <b>التعليقات</b>')]
cards=''.join(f'<div class="gc" id="g{i}"><img src="assets/img/gift-card.png"><img class="lg" src="assets/logos/claude.svg"><div class="no">{i}</div></div>' for i in (1,2,3))
days=''.join(f'<div class="dy" style="right:{34+i*80}px"><i></i><span>{i+1}</span></div>' for i in range(7))
rows=''.join(f'<div class="rq" id="q{i}" style="top:{36+(i-1)*172}px"><div class="ri">{ic(n)}</div><div class="a">{a}</div><div class="b">{b}</div>{x}</div>' for i,n,a,b,x in [
 (1,'user','مشترك جديد','عمره ما اشترك في كلود',f'<div class="ok">{CK}</div>'),(2,'credit-card','فيزا افتراضية','لازمة للتفعيل',f'<div class="ok">{CK}</div>'),(3,'refresh-cw','التجديد التلقائي','وقّفه أول ما تفعّلها','<div id="sw"><i></i></div>')])
reel=''.join(f'<div class="slot" style="right:{34+i*188}px"><div class="strip" id="st{i}">'+''.join(f'<div class="av" style="background:{c}">{ic("user","inv")}<u></u></div>' for c in ['#d97757','#0a84ff','#30c75e','#8e5cf7','#ff9f0a','#e0457b','#8e5cf7',['#d97757','#0a84ff','#30c75e'][i]])+f'</div></div><div class="wn" id="wn{i}" style="right:{34+i*188}px">فايز {i+1}</div>' for i in range(3))
act=''.join(f'<div class="ac" id="a{i}" style="right:{34+i*188}px"><div class="off">{ic(n)}</div><div class="on">{ic(n,"inv")}</div><p>{t}</p></div>' for i,n,t in [(0,'bookmark','احفظ'),(1,'share-2','شارك'),(2,'message-circle','علّق')])
grains=''.join(f'<i class="gr" id="gr{i}"></i>' for i in range(9))

js=[]
A=js.append
for i,a,b,_ in caps:
    if a>0:A(f'capIn("#{i}",{a});')
    A(f'capOut("#{i}",{b-.12});')
# A gift opens
A('''tl.set("#whole",{opacity:0},.2);
tl.fromTo("#gift",{scale:.94,rotation:-3},{scale:1,rotation:0,duration:.5,ease:SPRING},0);
tl.to("#lid",{y:-120,x:285,rotation:30,duration:.5,ease:"back.out(1.5)"},.22);
tl.fromTo("#pop",{y:250,scale:.4},{y:0,scale:1,duration:.6,ease:"back.out(1.5)"},.3);
tl.fromTo(".cf",{x:0,y:0,scale:0},{x:i=>[-330,-250,-150,170,260,330,-60,90][i],y:i=>[-120,-300,-390,-400,-290,-90,-450,-470][i],rotation:i=>i*70,scale:1,duration:.7,ease:"expo.out"},.32);
tl.to(".cf",{y:i=>[40,-140,-230,-240,-130,70,-290,-310][i],opacity:0,duration:.7,ease:"power1.in"},1.05);
tl.to("#gift",{y:420,scale:.55,opacity:0,duration:.3,ease:"power3.in"},1.76);''')
s('select_001',.02,.6);s('whoosh',.15,.45);s('pluck_001',.42,.6);s('confirmation_001',.6,.35)
# B three cards
for i,(x,y,r) in enumerate([(-50,0,-7),(40,190,4),(-20,390,-4)]):
    t=1.98+i*.28
    A(f'tl.fromTo("#g{i+1}",{{opacity:0,x:0,y:620,scale:.4,rotation:{r*4}}},{{opacity:1,x:{x},y:{y},scale:1,rotation:{r},duration:.5,ease:"back.out(1.4)"}},{t});')
    A(f'tl.fromTo("#g{i+1} .no",{{scale:0}},{{scale:1,duration:.3,ease:"back.out(2.4)"}},{t+.3});'); s('click_002',t+.05,.5)
A('tl.to(".gc",{x:0,y:195,rotation:0,scale:.7,opacity:0,duration:.22,ease:"power3.in"},3.55);')
s('minimize_003',3.55,.4)
# C ten
A('''tl.set("#shape",{clipPath:R(270,850,400,240,56),backgroundColor:"#ffffff"},3.7);tl.fromTo("#shapeWrap",{opacity:0},{opacity:1,duration:.1},3.7);
morph(R(160,640,620,600,56),3.74,"#ffffff",.5);
tl.set("#L-ten",{opacity:1},3.8);
tl.fromTo("#ten",{x:-430,rotation:-7},{x:0,rotation:0,duration:.95,ease:"power2.out"},3.82);
tl.to("#ten",{y:-26,duration:.16,yoyo:true,repeat:5,ease:"sine.out"},3.82);
tl.to("#ten",{rotation:3,duration:.18,yoyo:true,repeat:1},4.9);
const cnt={v:0};tl.fromTo(cnt,{v:0},{v:10000,duration:1.0,ease:"power2.out",onUpdate:()=>{document.querySelector("#cnt").textContent=Math.round(cnt.v).toLocaleString("en-US")}},3.86);
tl.fromTo("#cntw",{scale:1},{scale:1.1,duration:.12,yoyo:true,repeat:1},4.88);
tl.fromTo("#mini",{opacity:0,scale:0,rotation:-30},{opacity:1,scale:1,rotation:10,duration:.45,ease:"back.out(2)"},4.95);
hide("#L-ten",5.78,.1);hide("#mini",5.78,.1);''')
s('maximize_003',3.72,.45)
for k in range(6): s('tick_001',3.9+k*.15,.35)
s('confirmation_002',4.88,.5);s('select_003',4.97,.5)
# D proof
A('''morph(R(160,640,620,192,56),5.84,"#1a1a1e",.45);morph(R(160,640,620,358,56),7.92,"#1a1a1e",.4);morph(R(160,640,620,600,56),8.92,"#1a1a1e",.4);tl.set("#L-inv",{opacity:1},5.9);
rise("#i1",5.98);pop("#i1 .ok",7.25);rise("#i2",8.0);pop("#i2 .ok",8.62);rise("#dw",9.0);
tl.fromTo(".dy i",{scale:0},{scale:1,duration:.25,stagger:.085,ease:"back.out(2)"},9.2);
tl.to("#dw",{scale:1.04,duration:.12,yoyo:true,repeat:1},9.8);
hide("#L-inv",9.93,.1);''')
s('maximize_006',5.84,.4);s('toggle_002',7.25,.6);s('toggle_002',8.62,.6);s('select_003',8.0,.35)
for k in range(7): s('tick_002',9.2+k*.085,.4)
# E actions
A('''morph(R(160,730,620,440,56),9.98,"#ffffff",.42,"back.out(1.4)");tl.set("#L-act",{opacity:1},10.03);
tl.fromTo(".ac",{opacity:0,y:24},{opacity:1,y:0,duration:.28,stagger:.05,ease:"power3.out"},10.03);
rise("#cm",10.2);
tl.fromTo("#cur",{opacity:0,x:560,y:1340},{opacity:1,x:671,y:850,duration:.3,ease:"power2.out"},10.05);
press("#a0",10.4);tl.to("#cur",{x:483,duration:.32,ease:"power2.inOut"},10.72);press("#a1",11.12);
tl.to("#cur",{x:295,duration:.32,ease:"power2.inOut"},11.42);press("#a2",11.8);
tl.to("#cur",{opacity:0,duration:.15},12.05);
tl.fromTo("#ty",{clipPath:"inset(-20px 0 -20px 100%)"},{clipPath:"inset(-20px 0% -20px 0%)",duration:.55,ease:"steps(11)"},11.98);tl.to("#ph",{opacity:0,duration:.05},11.98);
hide("#L-act",12.68,.08);''')
s('minimize_006',9.98,.4)
for t in (10.4,11.12,11.8): s('click_002',t,.7)
for k in range(6): s('tick_001',12.0+k*.09,.4)
# F re-hook : dark slam, then hourglass
A('''morph(R(0,0,1080,1920,0),12.72,"#121212",.3,"power3.inOut");
tl.fromTo("#stop",{opacity:0,scale:2.2},{opacity:1,scale:1,duration:.28,ease:"expo.out"},12.86);
tl.fromTo("#stop img",{rotation:-14},{rotation:0,duration:.5,ease:SPRING},12.92);
hide("#stop",13.42,.08);
tl.to("#shape",{backgroundColor:"#ffffff",duration:.12},13.46);
tl.fromTo("#L-hg",{opacity:0},{opacity:1,duration:.12},13.48);
tl.fromTo("#hg",{x:240,scale:1.08},{x:0,scale:1,duration:.55,ease:"expo.out"},13.48);
tl.to("#hg",{scale:1.04,duration:1.3,ease:"none"},14.03);
tl.fromTo("#w1",{opacity:0,y:40},{opacity:1,y:0,duration:.3,ease:"back.out(1.5)"},13.55);
tl.fromTo("#w2",{opacity:0,y:40},{opacity:1,y:0,duration:.25,ease:"back.out(1.5)"},14.3);
tl.fromTo("#w3",{scaleX:0},{scaleX:1,duration:.35,ease:"expo.out"},14.75);
for(let i=0;i<9;i++)tl.fromTo("#gr"+i,{y:0,opacity:1},{y:400,duration:.42,repeat:4,ease:"power1.in"},13.5+i*.047);
hide("#L-hg",15.2,.1);''')
s('riser',12.3,.35);s('subdrop',12.82,.6);s('error_004',12.88,.45);s('whoosh',13.42,.45)
for k in range(4): s('tick_002',13.7+k*.4,.45)
# G requirements
A('''morph(R(160,680,620,218,56),15.26,"#ffffff",.42);morph(R(160,680,620,390,56),17.6,"#ffffff",.4);morph(R(160,680,620,560,56),18.9,"#ffffff",.4);tl.set("#L-req",{opacity:1},15.35);
rise("#q1",15.45);pop("#q1 .ok",16.95);rise("#q2",17.68);pop("#q2 .ok",18.7);rise("#q3",18.98);
tl.to(["#q1","#q2"],{opacity:.28,duration:.3},19.9);tl.to("#q3",{scale:1.05,duration:.35,ease:"back.out(2)"},19.95);
tl.fromTo("#cur",{opacity:0,x:420,y:1350},{opacity:1,x:232,y:1112,duration:.4,ease:"power2.inOut",immediateRender:false},19.95);
tl.to("#cur",{scale:.8,duration:.07},20.36);tl.to("#cur",{scale:1,duration:.25,ease:"back.out(2.6)"},20.43);
tl.to("#sw",{backgroundColor:"#d1d1d6",duration:.2},20.4);tl.to("#sw i",{x:-52,duration:.25,ease:"back.out(1.6)"},20.4);
tl.fromTo("#offt",{opacity:0,y:-16,scale:.8},{opacity:1,y:0,scale:1,duration:.35,ease:"back.out(1.8)"},20.62);
tl.to("#cur",{opacity:0,duration:.2},20.9);
hide("#L-req",22.0,.1);hide("#offt",22.0,.1);''')
s('minimize_003',15.24,.4)
for t in (15.45,17.68,18.98): s('select_003',t,.45)
s('tick_001',16.95,.6);s('tick_001',18.7,.6);s('click_004',20.36,.7);s('toggle_002',20.42,.7);s('glass_002',20.64,.35)
# H calendar
A('''tl.to("#shapeWrap",{opacity:0,duration:.12},22.02);
tl.fromTo("#cal",{opacity:0,y:260,rotation:-9,scale:.85},{opacity:1,y:0,rotation:0,scale:1,duration:.45,ease:"back.out(1.3)"},22.04);
tl.fromTo("#m26",{strokeDashoffset:100},{strokeDashoffset:0,duration:.28,ease:"power2.out"},22.42);pop("#t26",22.6);
tl.fromTo("#d27",{opacity:0},{opacity:1,duration:.12},22.9);tl.fromTo("#d28",{opacity:0},{opacity:1,duration:.12},23.08);
tl.fromTo("#m29",{strokeDashoffset:100},{strokeDashoffset:0,duration:.28,ease:"power2.out"},23.26);pop("#t29",23.46);
tl.to("#cal",{scale:1.07,duration:1.7,ease:"power1.inOut"},22.6);
tl.to("#cal",{opacity:0,y:-120,duration:.16,ease:"power2.in"},24.24);''')
s('drop_002',22.1,.5);s('scroll_002',22.42,.6);s('select_001',22.6,.5);s('tick_001',22.9,.6);s('tick_001',23.08,.6);s('scroll_002',23.26,.6);s('confirmation_001',23.46,.5)
# I draw
A('''tl.set("#shape",{clipPath:R(270,860,400,160,56),backgroundColor:"#1a1a1e"},24.3);tl.to("#shapeWrap",{opacity:1,duration:.08},24.32);
morph(R(160,760,620,380,56),24.34,"#1a1a1e",.4);tl.set("#L-draw",{opacity:1},24.4);
for(let i=0;i<3;i++){tl.fromTo("#st"+i,{y:0},{y:-1050,duration:.6+i*.2,ease:"power2.out"},24.4);pop("#wn"+i,24.95+i*.2);}
hide("#L-draw",25.74,.08);''')
for k in range(7): s('scroll_002',24.4+k*.09,.35)
for k in range(3): s('glass_002',24.95+k*.2,.45)
# J end
A('''morph(R(0,0,1080,1920,0),25.76,"#121212",.42,"power3.inOut");tl.set("#L-end",{opacity:1},25.85);
rise("#e1",25.95);rise("#e2",27.0);
tl.fromTo("#eT",{opacity:0,scale:.5,x:60},{opacity:1,scale:1,x:0,duration:.6,ease:SPRING},26.15);
tl.fromTo("#eK",{opacity:0,scale:.5,x:-60},{opacity:1,scale:1,x:0,duration:.6,ease:SPRING},26.27);
rise("#eh",26.45);
tl.fromTo("#ef",{opacity:0,scale:.6},{opacity:1,scale:1,duration:.45,ease:"back.out(2)"},26.7);
tl.fromTo("#cur2",{opacity:0,x:640,y:1420},{opacity:1,x:470,y:1160,duration:.45,ease:"power2.inOut"},27.35);
tl.to(["#ef","#cur2"],{scale:.9,duration:.07},27.85);tl.to(["#ef","#cur2"],{scale:1,duration:.28,ease:"back.out(2.6)"},27.92);
tl.to("#ef",{backgroundColor:"#22c55e",duration:.15},27.9);tl.to("#f1",{opacity:0,duration:.08},27.9);tl.fromTo("#f2",{opacity:0},{opacity:1,duration:.12},27.96);
tl.to("#cur2",{opacity:0,duration:.2},28.2);''')
s('whoosh',25.7,.5);s('subdrop',25.95,.45);s('drop_002',26.2,.5);s('bong_001',26.7,.4);s('click_004',27.85,.8);s('confirmation_002',27.95,.55)

aud=''.join(f'<audio id="x{i}" class="clip" src="assets/sfx/{f}.wav" data-start="{t:.3f}" data-track-index="{12+i%6}" data-volume="{v}"></audio>\n' for i,(f,t,v) in enumerate(sorted(sfx,key=lambda z:z[1])))
capsh=''.join(f'<div id="{i}" class="cap"{" style=opacity:1" if a==0 else ""}>{h}</div>' for i,a,b,h in caps)
html=open('film.tpl').read()
for k,v in dict(CAPS=capsh,CARDS=cards,DAYS=days,ROWS=rows,REEL=reel,ACT=act,GRAINS=grains,AUDIO=aud,JS='\n'.join(js),DUR=str(DUR),CK=CK).items(): html=html.replace('{{'+k+'}}',v)
open('index.html','w').write(html)
