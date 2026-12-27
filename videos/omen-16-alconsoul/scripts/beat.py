import numpy as np,wave
sr=48000;D=36.6;n=int(sr*D);rng=np.random.default_rng(4);o=np.zeros(n);bpm=140;b=60/bpm
def add(x,t,g):
    i=int(t*sr)
    if i<n: x=x[:n-i];o[i:i+len(x)]+=x*g
def env(L,k): t=np.arange(int(L*sr))/sr; return t,np.exp(-k*t)
def kick(): t,e=env(.35,11); return np.tanh(2.2*np.sin(2*np.pi*(48*t+ 95/28*(1-np.exp(-28*t))))*e)
def bass(f,L): t,e=env(L,1.6); return np.tanh(1.8*(np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)))*e*np.minimum(1,t*200)*np.minimum(1,(L-t)*60)
def noise(L,k,hp):
    t,e=env(L,k); x=rng.standard_normal(len(t)); X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/sr);X*=1/(1+(hp/np.maximum(f,1))**6);return np.fft.irfft(X,len(x))*e
def bell(f,L=.5): t,e=env(L,7); return (np.sin(2*np.pi*f*t+2.2*np.sin(2*np.pi*f*2.01*t)*e))*e
K=kick();S=noise(.2,20,1400);H=noise(.05,90,7500);root=[36.71,36.71,43.65,32.70]
bars=int(D/(4*b))+1; t0=.74-0*b      # the first downbeat is the price slam
for k in range(bars):
    T=t0+k*4*b; f=root[k%4]
    for x in (0,1.5,2.75): add(K,T+x*b,.9)
    add(S,T+2*b,.55)
    for x in np.arange(0,4,.5): add(H,T+x*b,.22 if x%1 else .3)
    if k%2: [add(H,T+(3.5+j/6)*b,.2) for j in range(3)]
    add(bass(f,2.6*b),T,.55); add(bass(f,1.1*b),T+2.75*b,.5)
    for j,m in enumerate((0,3,7,3,10,7,3,7)): add(bell(f*8*2**(m/12)),T+j*.5*b,.10)
t=np.arange(n)/sr
fade=np.minimum(1,np.maximum(0,(D-t)/.9)); o*=fade; o/=np.abs(o).max()/.8
w=wave.open('/tmp/claude-0/s/001038199948/scratchpad/v2/beat.wav','wb');w.setparams((1,2,sr,0,'NONE',''));w.writeframes((o*32767).astype('<i2').tobytes())
