"""Prepare the pictures: crop, enlarge, cut the person out, and draw the light sprites.
python pictures.py PROJECT      reads scenes[].image / crop / cut, writes assets/ and out/cuts.jpg to check the cut-outs"""
import cv2
from common import *
P,F=project();E=P+'/assets'
rd=lambda p:cv2.imdecode(np.fromfile(p,np.uint8),cv2.IMREAD_COLOR)
def wr(p,a):cv2.imencode('.png',a,[cv2.IMWRITE_PNG_COMPRESSION,5])[1].tofile(p)
def up(im,W):
    k=W/im.shape[1];a=cv2.resize(im,None,fx=k,fy=k,interpolation=cv2.INTER_LANCZOS4 if k>1 else cv2.INTER_AREA)
    if k>1.1:b=cv2.GaussianBlur(a,(0,0),1.5);a=np.clip(a*1.4-b*.4,0,255).astype(np.uint8)
    return a
LAY={};SHEET=[]
for i,s in enumerate(F['scenes']):
    if not s.get('image'):continue
    p=f"{P}/{s['image']}"
    if not os.path.isfile(p):sys.exit(f'scene {i}: {p} is missing')
    im=rd(p);h,w=im.shape[:2]
    if s.get('crop'):x0,y0,x1,y1=s['crop'];im=im[int(y0*h):int(y1*h),int(x0*w):int(x1*w)]
    if min(im.shape[:2])<600:print(f'scene {i}: only {im.shape[1]}x{im.shape[0]} pixels, it will look soft')
    # 1500 px is enough for 1080 wide with a camera move, and keeps the renderer's memory low
    big=up(im,1500);H=big.shape[0];n=f's{i}';fg=None
    if s.get('cut'):
        # outline of the person as fractions of the cropped picture; GrabCut then finds the exact edge near it
        m=np.zeros((H,1500),np.uint8);cv2.fillPoly(m,[(np.array(s['cut'],float)*[1500,H]).astype(np.int32)],255)
        t=cv2.resize(big,(700,int(H*700/1500)));ms=cv2.resize(m,(700,t.shape[0]));out=cv2.dilate(ms,np.ones((7,7),np.uint8));dt=cv2.distanceTransform((ms>127).astype(np.uint8),cv2.DIST_L2,5)
        g=np.zeros(ms.shape,np.uint8);g[out>127]=3;g[(out>127)&(dt<3)]=2;g[dt>dt.max()*.5]=1;cv2.grabCut(t,g,None,np.zeros((1,65)),np.zeros((1,65)),6,cv2.GC_INIT_WITH_MASK)
        a=cv2.medianBlur(np.where((g==1)|(g==3),255,0).astype(np.uint8),5);N,lb,st,_=cv2.connectedComponentsWithStats(a);a=np.where(lb==(1+st[1:,4].argmax()),255,0).astype(np.uint8);SHEET.append((i,np.where(a[...,None]>0,t,(t*.25+np.array([120,0,120])*.75).astype(np.uint8))))
        bg=cv2.inpaint(t,cv2.dilate(a,np.ones((21,21),np.uint8)),9,cv2.INPAINT_TELEA);d=cv2.resize(cv2.GaussianBlur(cv2.dilate(a,np.ones((15,15),np.uint8)),(0,0),4),(1500,H))[...,None]/255.
        bb=cv2.GaussianBlur(cv2.resize(bg,(1500,H),interpolation=cv2.INTER_CUBIC),(0,0),5);A=cv2.resize(cv2.GaussianBlur(cv2.erode(a,np.ones((3,3),np.uint8)),(0,0),1),(1500,H),interpolation=cv2.INTER_CUBIC);ys,xs=np.where(A>4)
        x0,x1,y0,y1=[int(v) for v in(xs.min(),xs.max()+1,ys.min(),ys.max()+1)];wr(f'{E}/{n}_fg.png',np.dstack([big,A])[y0:y1,x0:x1]);big=(big*(1-d)+bb*d).astype(np.uint8);fg=[x0,y0,x1-x0,y1-y0]
    wr(f'{E}/{n}.png',big);LAY[n]=dict(size=[1500,H],fg=fg);print(n,s['image'],LAY[n])
save(P+'/out/layout.json',LAY)
if SHEET:
    I=[cv2.resize(x,(400,int(400*x.shape[0]/x.shape[1])))[:720] for _,x in SHEET];S=np.zeros((720,404*len(I),3),np.uint8)
    for k,x in enumerate(I):S[:x.shape[0],k*404:k*404+400]=x
    cv2.imencode('.jpg',S)[1].tofile(P+'/out/cuts.jpg');print('look at out/cuts.jpg: purple is what was removed')
# ---- light and texture sprites: baked once, so nothing heavy is recomputed per frame
B=lambda a,s:cv2.GaussianBlur(a,(0,0),s)
def sp(n,rgb,a):
    o=np.zeros(a.shape+(4,),np.uint8);o[...,:3]=np.array(rgb[::-1],np.uint8);o[...,3]=np.clip(a,0,255).astype(np.uint8);wr(f'{E}/{n}.png',o)
rng=np.random.default_rng(8)
for n,z,s in(('dust_far',3,1.2),('dust_near',10,5)):
    a=np.zeros((2300,1300),np.float32)
    for _ in range(36):cv2.circle(a,(int(rng.uniform(40,1260)),int(rng.uniform(40,2260))),max(1,int(z*rng.uniform(.5,1.4))),float(rng.uniform(110,255)),-1,cv2.LINE_AA)
    sp(n,(255,226,170),B(a,s))
a=np.zeros((600,600),np.float32);cv2.circle(a,(300,300),95,255,-1);a=B(a,62)*1.5;sp('glow_warm',(255,176,64),a);sp('glow_cold',(90,205,255),a);sp('glow_white',(255,255,255),a)
yy,xx=np.mgrid[0:1920,0:1080].astype(np.float32);d=np.sqrt(((xx-540)/800)**2+((yy-1000)/1260)**2);sp('vig',(3,10,22),np.clip((d-.6)/.6,0,1)**1.4*225);sp('cap',(4,12,28),np.clip((760-yy)/620,0,1)**.8*225);sp('night',(10,26,66),np.full((1920,1080),255,np.float32))
g=np.clip(1-np.sqrt(((xx-760)/980)**2+((yy-620)/1250)**2),0,1)[...,None];lo,hi=F.get('stage',[[10,33,54],[42,124,178]]);c=np.array(lo[::-1],float)*(1-g)+np.array(hi[::-1],float)*g;c+=rng.normal(0,1.1,c.shape);wr(E+'/stage.png',np.clip(c,0,255).astype(np.uint8))
a=np.zeros((1900,1300),np.float32)
for x,w in((250,90),(470,150),(720,110),(930,170)):cv2.fillPoly(a,[np.array([[x+140,-50],[x+140+w*.5,-50],[x+w*1.6-120,1900],[x-120,1900]],np.int32)],150)
sp('rays',(255,222,150),B(a,26)*np.clip(1.15-np.mgrid[0:1900,0:1300][0]/1700,0,1))
a=np.zeros((120,420),np.float32);cv2.ellipse(a,(135,60),(46,22),0,0,360,255,-1);cv2.ellipse(a,(285,60),(46,22),0,0,360,255,-1);sp('feet',(6,8,12),B(a,11)*1.2)
a=np.zeros((1100,560),np.float32);cv2.ellipse(a,(280,150),(66,84),0,0,360,255,-1);cv2.fillPoly(a,[np.array([[250,220],[310,220],[400,270],[430,420],[450,650],[410,1060],[150,1060],[110,650],[130,420],[160,270]],np.int32)],255);sp('passer',(4,8,14),B(a,15))
g=B(rng.normal(0,1,(2200,1300)).astype(np.float32),.7);g/=g.std();sp('gr_l',(255,255,255),np.clip(g,0,3)*6);sp('gr_d',(0,0,0),np.clip(-g,0,3)*8);print('sprites ok')
