"""Narration with Gemini TTS, split into one clip per line. Needs GEMINI_API_KEY (never print it).
python voice.py PROJECT [--voice Orus] [--only 0.1,2.0]   writes voice/*.wav and voice/lines.json
python voice.py PROJECT --script            print the text to record or paste into Google AI Studio
python voice.py PROJECT --from my.wav       use a ready recording of that text instead (one pause between lines)"""
import base64,re,urllib.request,urllib.error,wave,argparse
from concurrent.futures import ThreadPoolExecutor
from common import *
P,F=project();a=argparse.ArgumentParser();a.add_argument('p');a.add_argument('--voice',default=F.get('voice','Orus'));a.add_argument('--model',default='gemini-3.8-flash-tts');a.add_argument('--only');a.add_argument('--from',dest='src');a.add_argument('--script',action='store_true');a=a.parse_args()
KEY=os.environ.get('GEMINI_API_KEY')
if not(KEY or a.src or a.script):sys.exit('GEMINI_API_KEY is not set')
def tts(text):
    b=json.dumps(dict(contents=[dict(role='user',parts=[dict(text=text)])],generationConfig=dict(responseModalities=['AUDIO'],speechConfig=dict(voiceConfig=dict(prebuiltVoiceConfig=dict(voiceName=a.voice)))))).encode()
    q=urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{a.model}:generateContent',b,{'Content-Type':'application/json','x-goog-api-key':KEY})
    try:r=json.load(urllib.request.urlopen(q,timeout=100))
    except urllib.error.HTTPError as e:
        m=e.read().decode(errors='ignore')
        if e.code==429:sys.exit('TTS quota is used up: '+' '.join(re.findall(r'"(?:quotaId|quotaValue|retryDelay)": "([^"]+)"',m))+'. Wait, or record the text and use --from.')
        sys.exit(f'TTS failed: HTTP {e.code} '+re.sub(r'AIza[\w-]+|AQ\.[\w.-]+','[key]',m)[:300])
    d=r['candidates'][0]['content']['parts'][0]['inlineData'];rate=int((re.search(r'rate=(\d+)',d['mimeType']) or [0,24000])[1]);return rate,np.frombuffer(base64.b64decode(d['data']),'<i2')
def segs(x,r):
    h=int(.01*r);y=x.astype(float)/32768;e=np.array([np.sqrt((y[i:i+h]**2).mean()) for i in range(0,len(y)-h,h)]);v=e>max(.006,e.max()*.035);S=[];s=None;g=0
    for i,k in enumerate(v):
        if k:
            if s is None:s=i
            g=0;l=i
        elif s is not None:
            g+=1
            if g>=12:S.append([s/100,(l+1)/100]);s=None
    if s is not None:S.append([s/100,(l+1)/100])
    return S
# one paragraph per line; no style instructions in the text, because the model reads them aloud
L=spoken(F);old=load(P+'/voice/lines.json') if os.path.isfile(P+'/voice/lines.json') else {}
if a.only:L=[l for l in L if l['key'] in a.only.split(',')]
if a.script:print('\n\n'.join(l['text'] for l in L));sys.exit()
B=[L] if a.src else [L[i:i+5] for i in range(0,len(L),5)]
def go(n):
    b=B[n];tag=f"{b[0]['key'].replace('.','_')}";r,x=(24000,(audio(a.src,1,24000)*32767).astype('<i2')) if a.src else tts('\n\n'.join(l['text'] for l in b));S=segs(x,r);f=f'voice/{tag}.wav'
    w=wave.open(f'{P}/{f}','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(r);w.writeframes(x.tobytes());w.close()
    if len(S)<len(b):return n,None,f'{f}: {len(S)} pieces of speech for {len(b)} lines'
    gaps=sorted(range(1,len(S)),key=lambda i:S[i][0]-S[i-1][1],reverse=True)[:len(b)-1];c=[0]+sorted(gaps)+[len(S)]
    return n,{l['key']:dict(text=l['text'],file=f,segs=S[c[i]:c[i+1]]) for i,l in enumerate(b)},None
with ThreadPoolExecutor(3) as ex:
    for n,o,e in ex.map(go,range(len(B))):
        if e:print('PROBLEM',e,'- run again with --only for these lines')
        else:old.update(o)
save(P+'/voice/lines.json',old)
for l in L:
    o=old.get(l['key'])
    if o:d=o['segs'][-1][1]-o['segs'][0][0];w=len(l['text'].split());print(l['key'],f'{d:.2f}s',f'{d/w:.2f}s/word','CHECK THE SPLIT' if not .18<d/w<1.1 else '',l['text'][:50])
print('Listen to the clips, or have them transcribed, before building.')
