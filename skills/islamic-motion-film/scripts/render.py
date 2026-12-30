"""python render.py PROJECT sheet [t1,t2,...]   contact sheet of still frames, for approval
python render.py PROJECT full                 render in short parts (resumes after a stop), join, add sound, check
python render.py PROJECT small [MB]           copy under a size limit (default 95) for WhatsApp, plus a .zip"""
import hashlib,re,zipfile
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageDraw
from common import *
P,F=project();mode=sys.argv[2] if len(sys.argv)>2 else 'sheet';EC=effectcraft();FF=ffmpeg();PR=P+'/out/film.ecproj';NAME=F.get('name','film');OUT=f'{P}/out/{NAME}-1080p60.mp4'
s=open(P+'/build.jsx',encoding='utf8').read();X=json.JSONDecoder().raw_decode(s[s.index('var X=')+6:])[0];D=X['dur'];HS=hashlib.md5(s.encode()).hexdigest()[:8]
def join(parts,frames,sound,out,extra):
    # the renderer writes a 1/60 clock; joining those rounds some starts to the wrong frame, so give each part a finer clock first
    q=[f'{P}/parts/_j{i:03d}.mp4' for i in range(len(parts))]
    for a,b in zip(parts,q):run([FF,'-v','error','-y','-i',a,'-map','0:v','-c','copy','-video_track_timescale','15360',b])
    l=P+'/parts/_list.txt';open(l,'w',encoding='utf8').write(''.join(f"file '{p}'\nduration {n/60:.6f}\n" for p,n in zip(q,frames)))
    r=run([FF,'-v','error','-y','-f','concat','-safe','0','-i',l,'-i',sound,'-map','0:v','-map','1:a','-c:v','copy',*extra,'-t',f'{sum(frames)/60+.004:.4f}','-movflags','+faststart',out]);r.returncode and sys.exit(r.stderr.decode(errors='ignore')[-400:])
def count(f):return sum(l[:1]=='0' for l in run([FF,'-v','error','-i',f,'-map','0:v','-c','copy','-f','framecrc','-']).stdout.decode().splitlines())
def check(f):
    r=run([FF,'-v','error','-i',f,'-map','0:v','-c','copy','-f','framecrc','-']).stdout.decode();p=sorted(int(l.split(',')[2]) for l in r.splitlines() if l and l[0]!='#');tb=int(re.search(r'#tb 0: 1/(\d+)',r)[1]);bad=sum(abs((b-a)/tb-1/60)>.002 for a,b in zip(p,p[1:]))
    e=run([FF,'-hide_banner','-i',f,'-af','ebur128=peak=true','-vf','scale=54:96,blackdetect=d=0.3:pix_th=0.05','-f','null','-']).stderr.decode(errors='ignore');L=re.findall(r'I:\s+(-?[\d.]+) LUFS',e);K=re.findall(r'Peak:\s+(-?[\d.]+) dBFS',e);S=re.search(r'Video: (\w+).*?(\d{3,4}x\d{3,4}).*?([\d.]+) fps',e)
    ok=len(p)==round(D*60) and not bad and S[2]=='1080x1920' and float(S[3])==60 and abs(float(L[-1])+14)<=1.5 and float(K[-1])<=-1
    print('PASS' if ok else 'PROBLEM',f'{len(p)} frames (want {round(D*60)}), {bad} timing errors, {S[2]} {S[3]} fps, {L[-1]} LUFS, peak {K[-1]} dB, black: {re.findall("black_start:([0-9.]+)",e) or "none"}, {os.path.getsize(f)/1e6:.0f} MB');return ok
def sheet(T,out,grab):
    I=[grab(t) for t in T];c=min(8,len(I));r=-(-len(I)//c);S=Image.new('RGB',(c*272,r*496),'white');d=ImageDraw.Draw(S)
    for i,x in enumerate(I):S.paste(x.resize((270,480)),(i%c*272,i//c*496+13));d.text((i%c*272+3,i//c*496),f'{T[i]:.2f}',fill='red')
    S.save(out,quality=88);print('look at',out)
if mode=='sheet':
    if len(sys.argv)>3:T=[float(v) for v in sys.argv[3].split(',')]
    else:T=[.25]+[round(v,2) for c in X['scenes'] for v in((c['t0']+c['t1'])/2,c['t1']-.45)]
    def g(t):
        f=f'{P}/parts/_f.png';r=run([EC,'render-frame','--project',PR,'--comp','FILM','--time',str(t),'--max-side','760','--out',f]);r.returncode and sys.exit(r.stderr.decode(errors='ignore')[-300:]);return Image.open(f).convert('RGB').copy()
    sheet(T[:32],P+'/out/sheet.jpg',g)
elif mode=='full':
    import time;t0=time.time();cuts=sorted({0,round(D*60)}|{round(c['t0']*60) for c in X['scenes']});seg=[]
    for a,b in zip(cuts,cuts[1:]):
        n=max(1,-(-(b-a)//110));e=[a+(b-a)*k//n for k in range(n+1)];seg+=list(zip(e,e[1:]))
    at=lambda f:max(0,(f-.02)/60)   # the renderer rounds times up to the next frame, so ask a hair earlier
    # short parts on purpose: the renderer keeps every changed layer in memory; one render at a time, two at once hang it
    done=[]
    for a,b in seg:
        o=f'{P}/parts/{HS}_{a:05d}.mp4';tmp=o[:-4]+'_tmp.mp4'
        for g in(['--gpu'],['--gpu'],[]):
            if os.path.isfile(o):break
            r=run([EC,'render','--project',PR,'--comp','FILM','--start',f'{at(a):.6f}','--end',f'{at(b):.6f}','--out',tmp,'--format','h264','--resolution','full','--bitrate','24000','--audio','off',*g])
            if r.returncode==0 and count(tmp)==b-a:os.replace(tmp,o)
            else:print('retry',a,'' if r.returncode else f'{count(tmp)} frames instead of {b-a}',r.stderr.decode(errors='ignore')[-160:],flush=True)
        if not os.path.isfile(o):sys.exit(f'part {a/60:.2f}s failed three times; simplify that scene')
        done.append(o);print(f'{b/60:6.1f} / {D:.1f}s   {time.time()-t0:.0f}s',flush=True)
    join(done,[b-a for a,b in seg],P+'/out/mix.wav',OUT,['-af','loudnorm=I=-14.3:TP=-2:LRA=11,aresample=48000,alimiter=limit=0.76:level=false','-c:a','aac','-b:a','256k']);check(OUT)
    def g(t):
        f=P+'/parts/_f.png';run([FF,'-v','error','-y','-ss',str(t),'-i',OUT,'-frames:v','1','-s','540x960',f]);return Image.open(f).convert('RGB').copy()
    sheet([round(D*(i+.5)/24,2) for i in range(24)],P+'/out/final_sheet.jpg',g);print(OUT)
elif mode=='small':
    lim=float(sys.argv[3]) if len(sys.argv)>3 else 95;br=int((lim*8e6/D-270e3)/1000*.985);n=round(D*60);h=n//2;print('bitrate',br,'k')
    def enc(k,vf):
        o=f'{P}/parts/small_{k}.mp4';c=[FF,'-v','error','-y','-i',OUT,'-vf',vf+',setpts=PTS-STARTPTS','-an','-c:v','libx264','-preset','medium','-b:v',f'{br}k','-maxrate',f'{br*2}k','-bufsize',f'{br*3}k','-pix_fmt','yuv420p','-threads','5','-passlogfile',f'{P}/parts/pass{k}'];run(c+['-pass','1','-f','null','-']);run(c+['-pass','2',o]);return o
    with ThreadPoolExecutor(2) as ex:o=list(ex.map(enc,(1,2),(f'trim=end_frame={h}',f'trim=start_frame={h}')))
    f=f'{P}/out/{NAME}-small.mp4';join(o,[h,n-h],OUT,f,['-c:a','copy']);check(f)
    with zipfile.ZipFile(f'{P}/out/{NAME}.zip','w',zipfile.ZIP_DEFLATED) as z:z.write(f,f'{NAME}-1080p60.mp4')
    print('zip',os.path.getsize(f'{P}/out/{NAME}.zip')/1e6,'MB')
