# 60 fps master: real frames on even slots; the slot between is interpolated only where nothing moves fast
import cv2,subprocess,numpy as np,sys
V='/root/.claude/uploads/8ba5dec2-0695-534c-b018-83abae747318/eb156b66-1000314240.mp4'
def rd(p):
    c=cv2.VideoCapture(p)
    while True:
        k,f=c.read()
        if not k:return
        yield f
src=list(rd(V))[:981]; mid=[]
for i in range(4): mid.append(list(rd(f'm{i}.mp4')))
out=[];interp=0
for n in range(981):
    a=src[n];b=src[min(n+1,980)];out.append(a)
    d=cv2.blur(cv2.absdiff(a,b).max(2),(24,24)).max()
    seg=min(3,int(n//246)); k=(n-seg*246)*2+1; f=mid[seg][k] if k<len(mid[seg]) else None
    ok=d<46 and f is not None
    if ok:   # it must sit between its neighbours, not invent anything
        lo=np.minimum(a,b).astype(int)-28;hi=np.maximum(a,b).astype(int)+28
        ok=(((f<lo)|(f>hi)).any(2)).mean()<.012
    out.append(f if ok else a);interp+=ok
print('interpolated',interp,'of 981')
tail=out[int(5.4*60):int(8.7*60)]; idx=np.linspace(0,len(tail)-1,232).astype(int); out+= [tail[i] for i in idx]
p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s','576x1024','-r','60','-i','-','-vf','scale=1080:1920:flags=lanczos,unsharp=5:5:0.45,format=yuv420p','-c:v','libx264','-crf','14','-preset','veryfast','-g','30','footage60.mp4'],stdin=subprocess.PIPE)
for f in out:p.stdin.write(f.tobytes())
p.stdin.close();p.wait();print(len(out)/60)
