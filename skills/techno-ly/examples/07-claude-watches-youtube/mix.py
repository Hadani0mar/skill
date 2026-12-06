import numpy as np,subprocess,json,pathlib,wave
P=pathlib.Path(__file__).parent;sr=48000;DUR=42.2
out=np.zeros((int(DUR*sr),2))
def load(path):
 raw=subprocess.check_output(['ffmpeg','-v','error','-i',str(path),'-f','f32le','-ar',str(sr),'-ac','2','-'])
 return np.frombuffer(raw,dtype=np.float32).reshape(-1,2).copy()
v=load(P/'public/voice.flac');out[:len(v)]+=v*.9
events=[]
def add(name,t,g):
 x=load(P/'public/sfx'/name);pk=np.abs(x).max();x=x/pk*g if pk else x
 n=int(t*sr);e=min(len(out),n+len(x));out[n:e]+=x[:e-n];events.append({'time':round(t,3),'asset':name,'gain':g})
for t in [7.1,10.85,14.85,20.56,24.35,27.5,29.8,34.4,38.0]:add('slide.ogg',t,.055)
for i in range(3):add('key1.wav' if i%2==0 else 'key2.wav',34.95+i*.16,.055)
add('click.ogg',35.52,.14);add('switch.ogg',35.6,.045);add('impact.ogg',36.3,.07)
for t in [0.0,19.75,33.55]:add('impact.ogg',t,.08)
for t in [2.85,4.68,4.84,5.39,8.45,17.65,21.85,22.6,23.3,24.58,25.37,25.95,26.51,30.98,31.35,31.75,32.55,40.13]:add('switch.ogg',t,.045)
for t in [11.6,12.15,12.7,13.25,15.1,15.4,15.7]:add('switch.ogg',t,.03)
for t in [10.6,17.55,39.95]:add('click.ogg',t,.15)
for i in range(8):add('key1.wav' if i%2==0 else 'key2.wav',9.85+i*.095,.055)
pk=np.abs(out).max();out*=min(1,.96/pk)
raw=P/'public/mix_raw.wav'
with wave.open(str(raw),'wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((out*32767).astype('<i2').tobytes())
(P/'sound-events.json').write_text(json.dumps(events,indent=1))
subprocess.run(['ffmpeg','-y','-v','error','-i',str(raw),'-af','loudnorm=I=-14:TP=-1.5:LRA=9','-ar','48000',str(P/'public/mix.wav')],check=True)
subprocess.run(['ffmpeg','-y','-v','error','-i',str(P/'public/mix.wav'),'-c:a','flac',str(P/'public/mix.flac')],check=True);(P/'public/mix.wav').unlink();raw.unlink();print('events',len(events))
