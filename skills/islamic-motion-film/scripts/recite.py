"""Real recitation, cut to an exact phrase, with word timings. Text and audio come from quran.com, nothing is typed by hand.
python recite.py --words 49:12              list the words with their numbers
python recite.py --reciters 49:12 8 23      reciters with word timings, and whether each one really pauses around words 8-23
python recite.py PROJECT                    prepare every card that has "recite": {"verse","from","to","reciter"}"""
from common import *
import unicodedata
def get(u):  # curl: the API refuses Python's default client
    r=run(['curl','-s','-m','30',u]);return json.loads(r.stdout)
def words(v):
    t=get(f'https://api.quran.com/api/v4/quran/verses/uthmani?verse_key={v}')['verses'][0]['text_uthmani'].split(' ');o=[]
    for w in t:
        if any(unicodedata.category(c)=='Lo' for c in w):o.append(w)
        elif o:o[-1]+=' '+w   # a pause sign belongs to the word before it
    return o
def rec(r,v):return get(f'https://api.quran.com/api/v4/recitations/{r}/by_ayah/{v}?fields=segments,url')['audio_files'][0]
def fetch(q,f):
    u=q['url'];u=('https:'+u) if u.startswith('//') else u if u.startswith('http') else 'https://verses.quran.com/'+u
    if not os.path.isfile(f):run(['curl','-s','-m','60','-o',f,u])
    return u
def seams(f,q,a,b,last):
    """The quietest moment next to each cut, and how far below the reading it is. Joined words stay loud."""
    S={int(z[1]):(int(z[2])/1000,int(z[3])/1000) for z in q['segments']};miss=[k for k in range(a,b+1) if k not in S]
    if miss:return None
    x=audio(f,1);h=480;e=np.sqrt(np.add.reduceat(x**2,np.arange(0,len(x),h))/h)+1e-7;ref=np.sqrt((x[int(S[a][0]*R):int(S[b][1]*R)]**2).mean());o=[]
    for t,edge,lo,hi in((S[a][0],a==1,.45,.12),(S[b][1],b>=last,.12,.7)):
        if edge:o+=[max(0,t-.15) if t==S[a][0] and a==1 else min(len(x)/R,t+.4),-99.];continue
        i,j=max(0,int((t-lo)*100)),int((t+hi)*100);w=np.convolve(e[i:j],np.ones(4)/4,'valid');k=int(w.argmin());o+=[(i+k+2)/100,round(float(20*np.log10(w[k]/ref)),1)]
    return S,o
if len(sys.argv)>2 and sys.argv[1]=='--words':
    for i,w in enumerate(words(sys.argv[2]),1):print(i,w)
elif len(sys.argv)>2 and sys.argv[1]=='--reciters':
    import tempfile;from concurrent.futures import ThreadPoolExecutor
    v=sys.argv[2];n=len(words(v));a,b=(int(sys.argv[3]),int(sys.argv[4])) if len(sys.argv)>4 else (1,n);d=tempfile.mkdtemp()
    def one(x):
        try:q=rec(x['id'],v);f=f"{d}/{x['id']}.mp3";fetch(q,f);r=seams(f,q,a,b,n)
        except Exception:return
        if r:
            S,(t0,p0,t1,p1)=r;return p0<=-24 and p1<=-24,f"{x['id']:3d} {x['reciter_name']} {x.get('style') or ''}  {t1-t0:.1f}s  before {p0} dB, after {p1} dB"
    with ThreadPoolExecutor(4) as ex:L=[r for r in ex.map(one,get('https://api.quran.com/api/v4/resources/recitations?language=en')['recitations']) if r]
    for ok,t in sorted(L,key=lambda r:not r[0]):print('PAUSES ' if ok else 'joined ',t)
    shutil.rmtree(d)
else:
    P,F=project();out={}
    for i,s in enumerate(F['scenes']):
        for j,it in enumerate(s['items']):
            c=(it.get('card') or {}).get('recite')
            if not c:continue
            W=words(c['verse']);a,b=c.get('from',1),c.get('to',len(W));q=rec(c.get('reciter',7),c['verse']);f=f'voice/recite_{c["verse"].replace(":","_")}_{c.get("reciter",7)}.mp3';u=fetch(q,f'{P}/{f}');r=seams(f'{P}/{f}',q,a,b,len(W))
            if not r:sys.exit(f'{c["verse"]}: this reciter has no timing for all of these words; choose another')
            S,(t0,p0,t1,p1)=r;ok=p0<=-24 and p1<=-24;out[f'{i}.{j}']=dict(file=f,start=t0,end=t1,words=W[a-1:b],times=[[round(S[k][0]-t0,3),round(S[k][1]-t0,3)] for k in range(a,b+1)],verse=c['verse'],url=u,pauses=ok);print(f'{i}.{j}',c['verse'],f'{t1-t0:.1f}s',' '.join(W[a-1:b]),f'(before {p0} dB, after {p1} dB)')
            if not ok:print('  STOP: the reciter joins these words to the rest, so this cut breaks the recitation. Run --reciters',c['verse'],a,b,'and take one that PAUSES, or quote to a place where he stops.')
    save(P+'/voice/recite.json',out);print('Listen to the first and last half second of each cut: reciters often join words.')
