"""Turn film.json + voice timings into an EffectCraft project.
python build.py PROJECT     writes build.jsx, out/film.ecproj, out/sound.json and prints the timeline"""
import hashlib
from common import *
P,F=project();opt=lambda f,d:load(P+f) if os.path.isfile(P+f) else d
VO=opt('/voice/lines.json',{});RC=opt('/voice/recite.json',{});LAY=opt('/out/layout.json',{});CD=opt('/out/cards.json',{})
GAP,warn=.32,[];X=dict(assets=P+'/assets/',font=F.get('font','Dubai-Bold'),scenes=[],cards=[],comments=[],lines=[],flashes=[]);S=dict(voice=[],recite=[],flash=[],sfx=[],marker=[],quiet=[])
def spread(words,segs):
    """word start times inside the speech, by length of word, skipping the silences"""
    n=[max(2,sum(c.isalpha() for c in w)) for w in words];T=sum(b-a for a,b in segs);o=[];c=0
    for k in n+[0]:
        q=c/sum(n)*T;t=segs[-1][1]
        for a,b in segs:
            if q<=b-a+1e-6:t=a+q;break
            q-=b-a
        o.append(t);c+=k
    return [v-segs[0][0] for v in o]
def speak(key,at,text):
    v=VO.get(key)
    if not v:warn.append(f'{key}: no voice yet, timing is a guess');return .42*len(text.split()),[[0,.42*len(text.split())]]
    if v['text']!=text:warn.append(f'{key}: the text changed after the voice was made')
    s=v['segs'];S['voice'].append(dict(file=v['file'],start=s[0][0],end=s[-1][1],at=round(at,3)));return s[-1][1]-s[0][0],s
def marks(box,times,t):
    L=[]
    for i,b in enumerate(box):
        if not L or abs(b[2]-L[-1][0][1][2])>20:L.append([])
        L[-1].append((i,b))
    o=[]
    for l in L:
        x1=l[0][1][1]+9;x0=l[-1][1][0]-9;ts=[t+times[l[0][0]][0]];ps=[0.]
        for k,(i,b) in enumerate(l):
            e=x0 if k==len(l)-1 else (b[0]+l[k+1][1][1])/2;ts.append(max(ts[-1]+.03,t+times[i][1]-.02));ps.append(round((x1-e)/(x1-x0),4))
        o.append(dict(x0=x0,x1=x1,y=l[0][1][2]+l[0][1][3]*.58,t=[round(v,3) for v in ts],p=ps));S['marker'].append([ts[0],ts[-1]])
    return o
t=0.
for i,s in enumerate(F['scenes']):
    pic=bool(s.get('image'));enter='opening' if i==0 and pic else s.get('enter','flash' if pic else 'cut');cur=t+(.75 if i==0 else .42);n=0;has=any('card' in x or 'comment' in x for x in s['items']);block=[]
    if enter=='flash' and i:X['flashes'].append(round(t,3));S['flash'].append(round(t,3))
    if enter=='whip':S['sfx'].append(['swipe-medium-firm',t+.06,-11,1])
    if enter=='opening':S['sfx'].append(['whoosh-medium-soft',.42,-13,1])
    prev=F['scenes'][i-1] if i else {}
    if pic and f's{i}' not in LAY:sys.exit(f'scene {i} has no prepared picture: run pictures.py')
    st=len(X['cards']);sc=len(X['comments'])
    for j,it in enumerate(s['items']):
        k=f'{i}.{j}'
        if 'say' in it:
            w=it['say'].split();sp=it.get('speak') or it['say'];d,sg=speak(k,cur,sp) if it.get('voice',True) else (.9+.18*len(w),[[0,.18*len(w)]]);y=it.get('style','white' if n%2==0 else 'yellow')=='yellow'
            if len(w)>6:warn.append(f'{k}: {len(w)} words on one line; 5 or fewer read better')
            if n%2==0:
                for b in block:b['end']=round(cur-.08,3)
                block=[]
            big=not pic and not has;l=dict(words=w,t=[round(cur+q,3) for q in spread(w,sg)[:len(w)]],style='yellow' if y else 'white',size=it.get('size') or ((126 if y else 104) if big else (88 if y else 78)),y=(1020 if n%2 else 860) if big else (402 if n%2 else 290),end=None,_c=has and not pic);X['lines'].append(l);block.append(l);n+=1;cur+=d+GAP
        if it.get('card'):
            c=it['card'];b=CD.get(k) or sys.exit(f'{k}: run cards.py');r=c.get('recite');a=cur+.7;t0c=cur
            if r:
                q=RC.get(k) or sys.exit(f'{k}: run recite.py');tm=q['times'];q.get('pauses',True) or warn.append(f'{k}: the recitation is cut where the reciter does not pause; choose another reciter');d=q['end']-q['start'];S['recite'].append(dict(file=q['file'],start=q['start'],end=q['end'],at=round(a,3)));S['quiet'].append([a-.55,a+d+.1])
            else:
                d,sg=speak(k,a,c.get('speak') or c['text']);ws=c['text'].split();o=spread(ws,sg);tm=[[o[z],o[z+1]] for z in range(len(ws))]
            m=len(S['marker']);X['cards'].append(dict(img=b['img'],h=b['h'],font=b['font'],y=1010,t=round(cur,3),lines=marks(b['w'],tm,a),credit=c.get('credit')));S['sfx']+=[['foley-paper-touch',cur+.15,-13,0],['whoosh-medium-soft',cur+.2,-17,1]]
            if r:del S['marker'][m:]     # nothing at all sounds under the Quran
            for l in block:l['y']=round(1010-b['h']/2-60)
            cur=a+d+(.5 if r else .35)
        if it.get('comment'):
            b=CD.get(k) or sys.exit(f'{k}: run cards.py');tx=it['comment'];ty=cur+.75;X['comments'].append(dict(img=b['img'],h=b['h'],font=60,y=1030,t=round(cur,3),text=tx,type=round(ty,3)));S['sfx']+=[['foley-paper-touch',cur+.1,-14,0],['keyboard-typing-steady-medium',ty+.05,-21,0,len(tx)*.075],['notification-success-chime',ty+len(tx)*.075+.2,-20,0]]
            for l in block:l['y']=640;l['size']=92
            cur=ty+len(tx)*.075+1.7
    t1=max(t+2.2,cur+.16)+s.get('hold',0)+(.45 if s.get('dive') else 0)
    t1=round(t1*30)/30;nx=F['scenes'][i+1] if i+1<len(F['scenes']) else {}
    for l in X['lines']:
        if l['end'] is None:l['end']=round(t1-(.35 if s.get('dive') else .12 if nx.get('enter')=='whip' else 0),3)
    for c in X['cards'][st:]:c['t1']=t1;c['out']='left' if nx and not nx.get('image') else 'cut'
    for c in X['comments'][sc:]:c['t1']=t1;c['out']='cut'
    if X['cards'][st:] and nx and not nx.get('image'):S['sfx'].append(['swipe-medium-firm',t1-.08,-14,1])
    o=dict(t0=round(t,4),t1=t1,enter=enter)
    if pic:
        L=LAY[f's{i}'];o.update(img=f's{i}',size=L['size'],fg=L['fg'],**{q:s[q] for q in('focus','over','camera','dive','night','motion','lights','fx') if q in s})
        for e in s.get('fx',[]):
            d=e.get('delay')
            if e['type']=='talk':S['sfx']+=[['pop-small-in',t+(d or .55)+z*.36,-27,0] for z in range(e.get('count',4))]
            if e['type']=='messages':S['sfx']+=[['pop-medium-in',t+(d or .45)+z*.33,-28,0] for z in range(e.get('count',7))]
            if e['type']=='glint':S['sfx'].append(['shimmer-short-bright',t+(d or 1),-20,0])
            if e['type']=='passer':S['sfx'].append(['whoosh-slow-soft',t+(d or 1.5)+.8,-17,1])
        if s.get('dive'):S['sfx'].append(['riser-1s-soft',t1-.12,-15,1])
    X['scenes'].append(o);print(f'{i:2d} {t:6.2f} - {t1:6.2f}  {enter:8s}',s.get('image') or 'stage','|',' / '.join(q.get('say') or (q.get('card') or {}).get('source') or q.get('comment','') for q in s['items'])[:80]);t=t1
X['dur']=S['dur']=round(t,3)
for l in X['lines']:l.pop('_c')
save(P+'/out/sound.json',S);s=open(SKILL+'/scripts/film.jsx',encoding='utf8').read().replace('@DATA@',json.dumps(X,ensure_ascii=False));open(P+'/build.jsx','w',encoding='utf8').write(s)
r=run([effectcraft(),'script',P+'/build.jsx','--save-as',P+'/out/film.ecproj']);m=(r.stdout+r.stderr).decode('utf8','ignore').strip()
print(m[-400:]);print(f'length {t:.1f}s');[print('NOTE',w) for w in warn]
if r.returncode:sys.exit(1)
