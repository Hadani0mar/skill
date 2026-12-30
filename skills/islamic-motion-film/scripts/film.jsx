// Scene engine for EffectCraft. build.py fills in @DATA@; every number about timing comes from there.
var X=@DATA@,W=1080,H=1920,FR=60,DUR=X.dur,cache={},WH=[1,1,1],YE=[1,.82,.20];
function item(n){if(!cache[n])cache[n]=app.project.importFile(new ImportOptions(new File(X.assets+n+'.png')));return cache[n];}
function P(l,n){return l.property('Transform').property(n);}
/* keys with real easing: o = how slowly it leaves, i = how softly it lands */
function K(p,ts,vs,o,i){p.setValuesAtTimes(ts,vs);var sp=/Position|Anchor/.test(p.name),n=(!sp&&vs[0].length)?vs[0].length:1;for(var k=1;k<=ts.length;k++){var a=[],b=[];for(var j=0;j<n;j++){a.push(new KeyframeEase(0,i));b.push(new KeyframeEase(0,o));}p.setTemporalEaseAtKey(k,a,b);if(sp)try{p.setSpatialTangentsAtKey(k,[0,0],[0,0]);}catch(e){}}return p;}
function fx(l,n,v){var e=l.property('Effects').addProperty(n);for(var k in v)e.property(k).setValue(v[k]);return e;}
var D=app.project.items.addComp('FILM',W,H,1,DUR,FR);D.bgColor=[0,0,0];D.motionBlur=true;D.shutterAngle=180;D.motionBlurSamplesPerFrame=10;D.motionBlurAdaptiveSampleLimit=18;
var ADD=BlendingMode.ADD,MUL=BlendingMode.MULTIPLY,FL='(Math.sin(time*13.1)*Math.sin(time*7.3)*.6+Math.sin(time*3.1)*.4)',WHIP=.46;
function span(l,a,b){l.inPoint=Math.max(0,a);l.outPoint=Math.min(DUR,b);return l;}
function put(s,l,x,y,sc){l.parent=s.n;P(l,'Position').setValue([x,y]);P(l,'Scale').setValue(sc.length?sc:[sc,sc]);P(l,'Rotation').setValue(0);l.motionBlur=true;span(l,s.a,s.b);return l;}
function spr(s,n,q,w,o,ex,m){var l=D.layers.add(item(n));l.name=n;put(s,l,q[0],q[1],w);P(l,'Opacity').setValue(o);if(ex)P(l,'Opacity').expression=ex;if(m)l.blendingMode=m;l.motionBlur=false;return l;}
function shape(col,w,h,r,px,py,l){l=l||D.layers.addShape();var v=l.property('Contents').addProperty('ADBE Vector Group').property('Contents'),q=v.addProperty(r==='o'?'ADBE Vector Shape - Ellipse':'ADBE Vector Shape - Rect');q.property('Size').setValue([w,h]);if(r!=='o')q.property('Roundness').setValue(r);if(px||py)q.property('Position').setValue([px,py]);v.addProperty('ADBE Vector Graphic - Fill').property('Color').setValue(col);return l;}
function stage(a,b){var l=D.layers.add(item('stage'));l.name='stage';P(l,'Scale').setValue([125,125]);P(l,'Position').expression='[540+Math.sin(time*.5)*90,960+Math.cos(time*.42)*110]';l.motionBlur=false;span(l,a,b);}

/* ================= picture scenes ================= */
function picture(c,i){var nx=X.scenes[i+1],s={a:c.t0-(c.enter==='whip'?.16:0),b:c.t1+(nx&&nx.enter==='whip'?.34:0)},n=D.layers.addNull();n.name='CAM '+i;P(n,'Anchor Point').setValue([540,960]);P(n,'Position').setValue([540,960]);s.n=n;
 var z=c.size,ov=c.over||1.1,k=Math.max(W/z[0],H/z[1])*ov,f=c.focus||[.5,.5],ox=540-(f[0]-.5)*(z[0]*k-W)*.92,oy=960-(f[1]-.5)*(z[1]*k-H)*.92;function at(q){return [ox+(q[0]-.5)*z[0]*k,oy+(q[1]-.5)*z[1]*k];}
 /* keep the frame covered: an anchor may only move as far as the picture reaches at that zoom */
 function safe(q,sc){var hw=540/(sc/100),hh=960/(sc/100),lx=ox-z[0]*k/2+hw,hx=ox+z[0]*k/2-hw,ly=oy-z[1]*k/2+hh,hy=oy+z[1]*k/2-hh;return [Math.max(Math.min(lx,hx),Math.min(Math.max(lx,hx),q[0])),Math.max(Math.min(ly,hy),Math.min(Math.max(ly,hy),q[1]))];}
 var pic=D.layers.add(item(c.img));put(s,pic,ox,oy,k*100);
 var cam=c.camera||{},z0=cam.from||101,z1=cam.to||113,to=cam.at?at(cam.at):[540,960],p1=safe([540+(to[0]-540)*.6,960+(to[1]-960)*.6],z1),p0=safe([540,960],z0),dv=c.dive?at(c.dive.at):null,ts=[c.t0,c.t1+(nx&&nx.enter==='whip'?.3:0)],sv=[[z0,z0],[z1,z1]],av=[p0,p1];
 if(c.dive){ts=[c.t0,c.t1-.6,c.t1];sv=[[z0,z0],[z1,z1],[720,720]];av=[p0,p1,dv];}
 if(c.enter==='opening'){ts.splice(0,1,0,.62);sv.splice(0,1,[620,620],[z0,z0]);av.splice(0,1,cam.at?at(cam.at):at([.6,.45]),p0);K(P(n,'Rotation'),[0,.62],[-14,0],45,82);}
 var hard=c.enter==='opening'||c.dive;K(P(n,'Scale'),ts,sv,hard?45:14,hard?72:42);K(P(n,'Anchor Point'),ts,av,hard?45:14,hard?72:42);
 if(c.enter==='whip')K(P(n,'Position'),[c.t0-.16,c.t0+.34],[[-900,960],[540,960]],35,82);
 if(nx&&nx.enter==='whip'){var w=nx.t0;K(P(n,'Position'),[w-.16,w+.3],[[540,960],[1900,960]],70,20);}
 if(c.fg){var g=c.fg,l=D.layers.add(item(c.img+'_fg')),o=at([(g[0]+g[2]/2)/z[0],(g[1]+g[3])/z[1]]);l.name='person';P(l,'Anchor Point').setValue([g[2]/2,g[3]]);put(s,l,o[0],o[1],k*100);
  /* the feet stay on the shadow painted in the picture: only the body shrinks and bobs */if(c.motion==='walk'){var T='(time-'+c.t0+')';K(P(l,'Scale'),[c.t0,c.t1],[[k*106,k*106],[k*94,k*94]],8,20);P(l,'Position').expression='['+o[0]+'+Math.sin('+T+'*5.2)*5,'+(o[1]+22)+'-'+T+'*'+(16/(c.t1-c.t0))+'-Math.abs(Math.sin('+T+'*5.2))*6]';P(l,'Rotation').expression='Math.sin('+T+'*5.2)*1.3';}
  else{K(P(l,'Scale'),[c.t0,c.t1],[[k*100,k*100],[k*103.5,k*103.5]],15,45);P(l,'Rotation').expression='Math.sin(time*1.2)*.5';}}
 if(c.night){var ng=spr(s,'night',[540,960],[300,300],c.night.length?c.night[0]:c.night,null,MUL);if(c.night.length)K(P(ng,'Opacity'),[c.t0,c.t1-.3],[c.night[0],c.night[1]],25,55);}
 var L=c.lights||[];for(var j=0;j<L.length;j++){var q=L[j],o2=q.opacity||55;spr(s,'glow_'+(q.color||'warm'),at(q.at),[q.w||100,q.h||q.w||100],o2,o2+'*(.92+'+FL+'*'+(q.flicker===undefined?.24:q.flicker)+')',ADD);}
 var E=c.fx||[];for(j=0;j<E.length;j++)FXS[E[j].type](s,c,E[j],at);
 if(dv){var b=spr(s,'glow_white',dv,[10,10],0,null,ADD);K(P(b,'Opacity'),[c.t1-.6,c.t1],[0,100],60,20);K(P(b,'Scale'),[c.t1-.6,c.t1],[[12,12],[160,200]],60,20);}}
var FXS={
 rays:function(s,c,e,at){var q=at(e.at||[.5,.4]),r=spr(s,'rays',[q[0],q[1]+380],[90,100],0,null,ADD),t=c.t0+(e.delay||0);if(e.angle)P(r,'Rotation').setValue(e.angle);K(P(r,'Opacity'),[t,t+1.5],[e.delay?0:(e.opacity||50),e.opacity||50],30,60);},
 dust:function(s,c,e){var ns=e.near?['dust_far','dust_near']:['dust_far'];for(var i=0;i<ns.length;i++){var l=D.layers.add(item(ns[i])),v=i?26:10;P(l,'Position').expression='[540+Math.sin(time*.5+'+(i+c.t0)+')*'+v*1.4+',1150-((time-'+c.t0+')*'+v+')%260]';l.blendingMode=ADD;l.motionBlur=false;K(P(l,'Opacity'),[c.t0,c.t0+.5],[0,i?26:38],30,50);span(l,c.t0,c.t1);}},
 talk:function(s,c,e,at){var m=at(e.at);for(var i=0;i<(e.count||4);i++){var t=c.t0+(e.delay||.55)+i*.36,r=i%2,x=m[0]+(r?70:-80),y=m[1],l=shape(r?[1,.82,.35]:[.93,.97,1],150,74,34);for(var k=0;k<3;k++)shape([.08,.16,.26],15,15,'o',(k-1)*32,0,l);l.property('Contents').property(1).moveTo(4);l.name='talk';pop(s,l,x,y,58,t,[x+(r?50:-60),y-190-i*14],1.5,c.t1);}},
 messages:function(s,c,e,at){var p=at(e.at),dx=[-40,60,-110,20,-20,90,-80],w=[210,150,240,170,220,140,190],ex=[-120,90,-200,30,-60,150,-150],ro=[-9,7,-6,10,-8,6,-10];for(var i=0;i<(e.count||7);i++){var j=i%7,t=c.t0+(e.delay||.45)+i*.33,x=p[0]+dx[j],y=p[1]-70,l=shape([.05,.2,.32],w[j]*.62,10,5);shape(i%3==1?[.55,.95,.80]:[.86,.96,1],w[j],62,28,0,0,l);l.name='message';pop(s,l,x,y,70,t,[x+ex[j],y-430-i*12],1.7,c.t1);K(P(l,'Rotation'),[t,t+1.7],[0,ro[j]],10,60);}},
 glint:function(s,c,e,at){var q=at(e.at),t=c.t0+(e.delay||1);for(var i=0;i<2;i++){var g=spr(s,'glow_white',q,[8,60],0,null,ADD);K(P(g,'Opacity'),[t,t+.2,t+.6],[0,100,0],30,60);K(P(g,'Scale'),[t,t+.2,t+.6],i?[[20,3],[95,9],[30,2]]:[[3,20],[9,95],[2,30]],30,60);}},
 feet:function(s,c,e,at){var ts=[],vs=[],n=e.path.length;for(var i=0;i<n;i++){ts.push(c.t0+(e.delay||.6)+(c.t1-c.t0-1.2)*i/(n-1));vs.push(at(e.path[i]));}var f=spr(s,'feet',vs[0],[100,100],96);f.motionBlur=true;K(P(f,'Position'),ts,vs,40,60);},
 passer:function(s,c,e,at){var l=D.layers.add(item('passer')),t=c.t0+(e.delay||1.5);l.name='someone passes';put(s,l,-500,1250,190);K(P(l,'Position'),[t,t+1.6],e.left?[[1650,1270],[-560,1290]]:[[-560,1290],[1650,1270]],25,25);P(l,'Rotation').expression='Math.sin(time*9)*1.6';}};
function pop(s,l,x,y,sc,t,to,d,end){put(s,l,x,y,sc);K(P(l,'Scale'),[t,t+.2,t+.34],[[0,0],[sc*1.14,sc*1.14],[sc,sc]],30,75);K(P(l,'Position'),[t,t+d],[[x,y],to],9,68);K(P(l,'Opacity'),[t,t+.1,t+d*.7,t+d],[0,95,95,0],30,50);span(l,t,end);}

/* ================= paper cards ================= */
function card(c){var l=D.layers.add(item(c.img)),e=c.out==='left'?c.t1+.28:c.t1;l.name=c.img;l.motionBlur=true;P(l,'Anchor Point').setValue([570,c.h/2]);var pt=[c.t,c.t+.5],pv=[[540,2500],[540,c.y]];if(c.out==='left'){pt.push(c.t1-.2,e);pv.push([540,c.y],[-900,c.y]);}
 K(P(l,'Position'),pt,pv,c.out==='left'?50:12,c.out==='left'?60:86);K(P(l,'Rotation'),[c.t,c.t+.62],[9,0],12,86);K(P(l,'Scale'),[c.t,c.t1],[[95,95],[101.5,101.5]],20,40);span(l,c.t,e);
 /* red marker: one bar per line of text, stretched word by word with the voice */
 var M=c.lines||[];for(var i=0;i<M.length;i++){var m=M[i],len=m.x1-m.x0,q=D.layers.addSolid([.93,.10,.11],'marker',Math.ceil(len),Math.round(c.font*.6),1),vs=[];q.parent=l;P(q,'Anchor Point').setValue([len,Math.round(c.font*.3)]);P(q,'Position').setValue([m.x1,m.y]);P(q,'Rotation').setValue(0);q.blendingMode=MUL;q.motionBlur=false;for(var k=0;k<m.p.length;k++)vs.push([m.p[k]*100,100]);P(q,'Scale').setValuesAtTimes(m.t,vs);P(q,'Opacity').setValue(78);span(q,m.t[0],e);}
 if(c.credit){var r=plain(c.credit,40,[.80,.90,1],ParagraphJustification.CENTER_JUSTIFY);r.name='credit';r.motionBlur=false;P(r,'Position').setValue([540,c.y+c.h/2+82]);K(P(r,'Opacity'),[c.t+.7,c.t+1.2,c.t1-.3,c.t1-.05],[0,85,85,0],30,60);span(r,c.t+.7,c.t1);}
 return l;}
function plain(s,z,col,just){var l=D.layers.addText(s),p=l.property('Source Text'),d=p.value;d.font=X.font;d.fontSize=z;d.fillColor=col;d.justification=just;p.setValue(d);return l;}

for(var i=0;i<X.scenes.length;i++){var c=X.scenes[i];if(c.img)picture(c,i);else if(!i||X.scenes[i-1].img){var j=i;while(j+1<X.scenes.length&&!X.scenes[j+1].img)j++;stage(c.t0,X.scenes[j].t1);}}
for(i=0;i<X.cards.length;i++)card(X.cards[i]);
for(i=0;i<X.comments.length;i++){var q=X.comments[i],cl=card(q),l=plain(q.text.charAt(0),74,[.07,.12,.18],ParagraphJustification.RIGHT_JUSTIFY),sp=l.property('Source Text');l.name='typed comment';l.parent=cl;P(l,'Position').setValue([1010,300]);P(l,'Scale').setValue([100,100]);P(l,'Rotation').setValue(0);for(var k=1;k<=q.text.length;k++){var d=sp.value;d.text=q.text.substr(0,k);sp.setValueAtTime(q.type+k*.075,d);}span(l,q.type+.075,q.t1);l.motionBlur=false;}
for(i=0;i<X.scenes.length;i++)if(X.scenes[i].img){var cs=D.layers.add(item('cap'));cs.name='caption shade';cs.motionBlur=false;span(cs,X.scenes[i].t0,X.scenes[i].t1);}
var vg=D.layers.add(item('vig'));vg.motionBlur=false;
/* captions: each word rises 40 px and straightens in 0.2 s, on the voice */
for(i=0;i<X.lines.length;i++){var c=X.lines[i],L=[],w=[],tot=0,z=c.size,col=c.style==='yellow'?YE:WH;for(k=0;k<c.words.length;k++){l=plain(c.words[k]+'\u200f',z,col,ParagraphJustification.LEFT_JUSTIFY);var r=l.sourceRectAtTime(0,false);L.push(l);w.push(r);tot+=r.width+(k?z*.27:0);}
 var fit=Math.min(1,960/tot),x=540+tot*fit/2;for(k=0;k<L.length;k++){l=L[k];r=w[k];x-=r.width*fit;var px=x-r.left*fit,t=c.t[k];x-=z*.27*fit;l.name='word';P(l,'Scale').setValue([fit*100,fit*100]);
  fx(l,'Drop Shadow',{'Shadow Color':col===YE?[1,.42,0]:[.80,.90,1],'Opacity':col===YE?95:60,'Distance':0,'Softness':34});if(col===YE)fx(l,'Drop Shadow',{'Shadow Color':[1,.35,0],'Opacity':60,'Distance':0,'Softness':64});
  K(P(l,'Position'),[t-.02,t+.2],[[px,c.y+40],[px,c.y]],12,80);K(P(l,'Rotation'),[t-.02,t+.24],[-5,0],12,82);K(P(l,'Opacity'),[t-.02,t+.12],[0,100],30,60);l.motionBlur=false;span(l,Math.max(0,t-.02),c.end);}}
/* white flash: 4 frames solid, gone by frame 14 (at 30 fps) */
for(i=0;i<X.flashes.length;i++){var t=X.flashes[i];l=D.layers.addSolid([1,1,1],'FLASH',W,H,1);l.motionBlur=false;P(l,'Opacity').setValuesAtTimes([t,t+.133,t+.2,t+.233,t+.3,t+.38,t+.47],[100,99,86,54,27,9,0]);span(l,t,t+.48);}
for(i=0;i<2;i++){var g=D.layers.add(item(['gr_l','gr_d'][i]));g.motionBlur=false;P(g,'Position').expression='var k=Math.floor(time*24);[540+(Math.sin(k*127.1+'+i*3+')*43758.5%1)*100,960+(Math.sin(k*311.7+'+i*5+')*24634.6%1)*130]';}
var bk=D.layers.addSolid([0,0,0],'fade',W,H,1);K(P(bk,'Opacity'),[DUR-.5,DUR-.04],[0,100],30,50);span(bk,DUR-.5,DUR);
writeLn('layers '+D.numLayers+' seconds '+DUR);
