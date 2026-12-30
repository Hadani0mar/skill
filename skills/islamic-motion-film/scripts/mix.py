"""Sound: pad, measured scene hits, effects, narration, recitation. python mix.py PROJECT -> out/mix.wav"""
import wave
from common import *
P,F=project();S=load(P+'/out/sound.json');D=S['dur'];N=int(D*R);t=np.arange(N)/R;bed=np.zeros((N,2));sfx=bed.copy();hit=bed.copy();rng=np.random.default_rng(4)
def add(b,x,at):
    i=int(at*R);k=max(0,-i);i=max(0,i);x=x[k:k+max(0,N-i)];b[i:i+len(x)]+=x
def ends(x,a,b):
    a,b=max(1,int(a*R)),max(1,int(b*R));x[:a]*=np.linspace(0,1,a).reshape(-1,*[1]*(x.ndim-1));x[-b:]*=np.linspace(1,0,b).reshape(-1,*[1]*(x.ndim-1));return x
fx={}
def clip(n):
    if n not in fx:fx[n]=audio(f'{SKILL}/assets/sfx/{n}.wav')
    return fx[n].copy()
# slow warm chords with a voice-like colour; no melody, no percussion
if F.get('pad',True):
    C=[[73.4,110,146.8,174.6],[58.3,116.5,146.8,174.6],[65.4,98,130.8,164.8],[73.4,110,146.8,220]];n=int(np.ceil(D/8.6))
    for c in range(n):
        a,b=c*8.6,(c+1)*8.6;e=np.clip((t-a+1)/2,0,1)*np.clip((b+1-t)/2,0,1);m=e>0
        for j,f in enumerate(C[c%4]):
            for h in range(1,7):
                w=np.exp(-((f*h-330)/190)**2)+.5*np.exp(-((f*h-820)/160)**2)+(.8 if h==1 else 0)
                for s,p in((0,.997),(1,1.003)):bed[m,s]+=e[m]*w*np.sin(2*np.pi*f*h*p*t[m]+.22*np.sin(2*np.pi*4.6*t[m]+j)+rng.uniform(0,6))*.022/(1+.25*j)
# scene change: short gap, then a 38-72 Hz thump and a breath of air (measured on the reference clips)
L=int(.62*R);z=np.arange(L)/R;th=np.sin(2*np.pi*np.cumsum(38+34*np.exp(-z*16))/R)*np.exp(-z*6.2)*np.clip(z/.004,0,1);air=np.diff(rng.normal(size=(L,2)),axis=0,prepend=0)*np.exp(-z*30)[:,None];gap=np.ones(N)
for f in S['flash']:
    add(hit,(th*.62)[:,None]+air*.03,f);i=int(f*R);a,b,q=int((f-.24)*R),int((f-.10)*R),int(.35*R);g=np.ones(N+q);g[a:b]=np.linspace(1,.03,b-a);g[b:i]=.03;g[i:i+q]=np.linspace(.25,1,q);gap*=g[:N]
for e in S['sfx']:
    n,at,db,pk=e[:4];x=clip(n);x=x[:int(e[4]*R)] if len(e)>4 else x;x=ends(x/abs(x).max()*10**(db/20),.004,.02);add(sfx,x,at-(abs(x).max(1).argmax()/R if pk else 0))
for a,b in S['marker']:
    x=clip('writing-highlighter');n=max(2000,int((b-a)*R));x=np.concatenate([x]*(n//len(x)+1))[:n];add(sfx,ends(x/abs(x).max()*10**(-25/20),.05,.05),a)
v=np.zeros(N);src={}
for c in S['voice']:
    x=src.setdefault(c['file'],audio(P+'/'+c['file'],1));p=min(c['start'],.05);y=x[int((c['start']-p)*R):int((c['end']+.12)*R)].copy();y/=np.sqrt((y[abs(y)>.02]**2).mean());add(v,ends(y,.012,.05),c['at']-p)
if v.any():
    h=480;e=np.sqrt(np.add.reduceat(v**2,np.arange(0,N,h))/h);act=np.repeat(e>e.max()*.06,h)[:N];k=10**(-15.5/20)/np.sqrt((v[act]**2).mean());v*=k;e*=k;o=np.zeros_like(e);c=0
    for i,q in enumerate(e):c+=(q-c)*(.35 if q>c else .045);o[i]=c
    d=np.interp(np.arange(N),np.arange(len(o))*h,np.clip(o/.05,0,1));ir=np.random.default_rng(1).normal(size=int(.8*R))*np.exp(-np.arange(int(.8*R))/R*8);ir/=np.sqrt((ir**2).sum());rv=np.fft.irfft(np.fft.rfft(v,2*N)*np.fft.rfft(ir,2*N),2*N)[:N]
else:d=rv=np.zeros(N)
bed*=(10**((5-6*d)/20)*gap)[:,None];sfx*=(10**(-3*d/20))[:,None]
qv=np.zeros(N)
for c in S['recite']:
    x=audio(P+'/'+c['file'],1)[int(c['start']*R):int(c['end']*R)].copy();f=int(.055*R);x[:f]*=np.linspace(0,1,f)**.7;f=int(.30*R);x[-f:]*=np.cos(np.linspace(0,np.pi/2,f));x*=10**(-16/20)/np.sqrt((x[abs(x)>.02]**2).mean());add(qv,x,c['at'])
for a,b in S['quiet']:g=np.interp(t,[a,a+.5,b,b+.4],[1,0,0,1])[:,None];bed*=g;rv*=g[:,0];sfx*=np.where((t>a+.5)&(t<b),0,1)[:,None]
m=bed+sfx+hit+qv[:,None]+np.tanh(v*1.05)[:,None]+rv[:,None]*.1;m*=np.minimum(1,np.minimum(t/.05,(D-t)/.7))[:,None];m*=min(1,.92/abs(m).max())
w=wave.open(P+'/out/mix.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((m*32767).astype('<i2').tobytes());w.close();print(f'mix {D:.1f}s, {len(S["voice"])} voice clips, {len(S["recite"])} recitation, {len(S["flash"])} hits')
