import numpy as np, subprocess, wave, os
SR=48000; DUR=32.3; N=int(SR*DUR)
A=''+os.environ.get('BRAG_AUDIO','./brag-audio/')+''
K=''+os.environ.get('SFX_KIT','./sfx-kit/sounds/')+''
def load(path):
    raw=subprocess.run(['ffmpeg','-v','error','-i',path,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout
    return np.frombuffer(raw,np.float32).reshape(-1,2).copy()
fx=np.zeros((N,2),np.float32); cache={}
def put(path,at,db=0):
    if path not in cache: cache[path]=load(path)
    s=cache[path]*(10**(db/20)); i=int(at*SR)
    if i<0 or i>=N: return
    s=s[:N-i]; fx[i:i+len(s)]+=s
kit=lambda n,at,db=0: put(K+n,at,db)
sfx=lambda n,at,db=0: put(A+'sfx/'+n,at,db)
# hook: messy sheet ticks, guide lands, snap -> dashboard
for a in (0.1,0.5,0.9): sfx('interface/error_006.ogg',a,-14)
kit('impacts/impact-light-firm.wav',1.74,-5)
kit('booms-and-bass/boom-hit-medium.wav',3.0,-3)
for i in range(5): kit('pops/pop-small-in.wav',3.05+i*0.07,-10)
kit('impacts/impact-heavy-hard.wav',3.42,-3)                     # stamp «ومجاناً»
# chat
kit('booms-and-bass/boom-hit-soft.wav',4.5,-10)
sfx('casino/card-place-2.ogg',4.55,-6)                           # file drops in
kit('keyboard/keyboard-typing-quick-short.wav',6.8,-9)
kit('interface/click-button-medium.wav',7.72,-5)
kit('booms-and-bass/boom-hit-medium.wav',8.15,-4)                 # dive into the file
# inside the file
kit('impacts/impact-light-firm.wav',8.6,-5)
kit('writing-and-drawing/writing-marker-draw.wav',8.25,-8)
for h in (10.1,10.6,11.4,14.75): kit('impacts/impact-light-hard.wav',h,-6)
sfx('casino/card-shove-1.ogg',10.05,-6); kit('pops/pop-medium-in.wav',10.6,-6)
for i in range(3): sfx('casino/card-place-%d.ogg'%(i+1),11.44+i*0.16,-6)
for i in range(6): kit('pops/pop-small-in.wav',13.0+i*0.07,-10)
kit('shimmers/shimmer-short-bright.wav',13.84,-6); kit('impacts/impact-heavy-hard.wav',14.5,-4)
kit('booms-and-bass/boom-hit-medium.wav',15.2,-5)                 # back out
# ask
kit('pops/pop-medium-in.wav',15.2,-6); kit('pops/pop-large-bubble.wav',15.7,-6)
for j in range(4): kit('keyboard/keyboard-letter-medium.wav',16.7+j*0.08,-9)
kit('interface/click-button-medium.wav',17.2,-6); kit('pops/pop-small-bubble.wav',17.25,-8)
sfx('casino/card-slide-2.ogg',17.9,-6)
# real excel
kit('booms-and-bass/boom-hit-soft.wav',19.6,-8); sfx('casino/card-place-1.ogg',19.55,-6)
sfx('interface/switch_002.ogg',20.6,-10)
for j in range(6): kit('keyboard/keyboard-letter-soft.wav',22.08+j*0.07,-9)
kit('keyboard/keyboard-return-firm.wav',22.55,-6); kit('shimmers/shimmer-short-sparkle.wav',22.85,-8)
# free vs pro
kit('booms-and-bass/boom-hit-soft.wav',23.95,-8); kit('pops/pop-medium-in.wav',23.85,-6)
kit('writing-and-drawing/writing-marker-draw.wav',24.9,-9)
kit('pops/pop-medium-in.wav',26.1,-6); sfx('casino/card-slide-3.ogg',26.85,-6)
# end
sfx('casino/card-slide-4.ogg',28.86,-8)
kit('interface/click-button-firm.wav',29.96,-4); kit('shimmers/shimmer-short-sparkle.wav',30.0,-10)
vo=load('vo.wav'); vo=np.pad(vo[:N],((0,max(0,N-len(vo))),(0,0)))
m=load(A+'music/happy-beats-business-moves-vol-10-by-ende-dot-app.mp3')[:N]; m=np.pad(m,((0,N-len(m)),(0,0)))
env=np.abs(vo[:,0]); k=int(0.15*SR); env=np.convolve(env,np.ones(k)/k,'same')
duck=np.where(env>0.01,10**(-24/20),10**(-15/20)); duck=np.convolve(duck,np.ones(k)/k,'same')
m=m*duck[:,None]; fo=int(1.5*SR); m[-fo:]*=np.linspace(1,0,fo)[:,None]
mix=vo+fx*0.5+m; mix=mix/np.abs(mix).max()*0.9
with wave.open('mix9.wav','wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes())
print('ok')
