"""Shared paths and helpers. A project is one folder that holds film.json, sources/, assets/, voice/, out/."""
import json,os,shutil,subprocess,sys
import numpy as np
for _s in(sys.stdout,sys.stderr):_s.reconfigure(encoding='utf8',errors='replace')  # Windows consoles default to cp1252
SKILL=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));R=48000;FPS=60
def ffmpeg():
    p=shutil.which('ffmpeg')
    if p:return p
    import imageio_ffmpeg;return imageio_ffmpeg.get_ffmpeg_exe()
def effectcraft():
    for p in(os.environ.get('EFFECTCRAFT_CLI'),shutil.which('effectcraft-cli'),os.path.expandvars(r'%LOCALAPPDATA%\Programs\ArtCraft\EffectCraft\effectcraft-cli.exe')):
        if p and os.path.isfile(p):return p
    sys.exit('EffectCraft CLI not found. Install EffectCraft or set EFFECTCRAFT_CLI.')
def run(c,**k):return subprocess.run(c,capture_output=True,**k)
def audio(path,ch=2,rate=R):
    r=run([ffmpeg(),'-v','error','-i',path,'-ac',str(ch),'-ar',str(rate),'-f','f32le','-'])
    if r.returncode:sys.exit(f'cannot read {path}: '+r.stderr.decode(errors='ignore')[:300])
    x=np.frombuffer(r.stdout,'<f4').astype(float);return x.reshape(-1,ch) if ch>1 else x
def project():
    if len(sys.argv)<2:sys.exit(f'usage: python {os.path.basename(sys.argv[0])} PROJECT_FOLDER [options]')
    p=os.path.abspath(sys.argv[1]).replace('\\','/')
    if not os.path.isfile(p+'/film.json'):sys.exit(p+'/film.json is missing')
    for d in('assets','voice','out','parts'):os.makedirs(f'{p}/{d}',exist_ok=True)
    return p,load(p+'/film.json')
def load(p):return json.load(open(p,encoding='utf8'))
def save(p,o):json.dump(o,open(p,'w',encoding='utf8'),ensure_ascii=False,indent=1)
def spoken(film):
    """Every line the narrator says, in order. Quran is never in this list: it is recited (see recite.py)."""
    L=[]
    for i,s in enumerate(film['scenes']):
        for j,it in enumerate(s['items']):
            if 'say' in it and it.get('voice',True):L.append(dict(key=f'{i}.{j}',text=it.get('speak') or it['say']))
            c=it.get('card')
            if c and not c.get('recite') and c.get('voice',True):L.append(dict(key=f'{i}.{j}',text=c.get('speak') or c['text']))
    return L
