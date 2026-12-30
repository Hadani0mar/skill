"""python pins.py FOLDER            contact sheet of the last search (FOLDER/sheet.jpg)
python pins.py FOLDER A-3 B-7    download those originals and note who owns them (FOLDER/sources.json)
python pins.py FOLDER --grid     the pictures with a 0.1 grid, to read positions for at / focus / cut (FOLDER/_grid.jpg)"""
import glob,io,re,urllib.request
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageDraw
from common import *
O=sys.argv[1]
if '--grid' in sys.argv:
    f=sorted(x for x in glob.glob(O+'/*.*') if x.lower().endswith(('.jpg','.png','.webp')) and os.path.basename(x) not in('_grid.jpg','sheet.jpg'))[:8];S=Image.new('RGB',(500*len(f),900))
    for k,p in enumerate(f):
        x=Image.open(p).convert('RGB').resize((490,870));D=ImageDraw.Draw(x)
        for i in range(1,10):c=(255,0,0) if i==5 else (130,130,130);D.line([(49*i,0),(49*i,870)],fill=c);D.line([(0,87*i),(490,87*i)],fill=c)
        S.paste(x,(k*500,28));ImageDraw.Draw(S).text((k*500+4,8),os.path.basename(p),fill='white')
    S.save(O+'/_grid.jpg');print('look at',O+'/_grid.jpg');sys.exit()
d=load(O+'/search.json');ks=sorted(d)
def get(u):
    try:return Image.open(io.BytesIO(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=20).read())).convert('RGB')
    except Exception:return None
sz=lambda u,s:re.sub(r'pinimg\.com/[^/]+/',f'pinimg.com/{s}/',u)
if len(sys.argv)==2:
    S=Image.new('RGB',(16*132,len(ks)*206),'white');D=ImageDraw.Draw(S)
    with ThreadPoolExecutor(12) as ex:
        for r,k in enumerate(ks):
            for i,x in enumerate(ex.map(lambda p:get(sz(p['image_url'],'236x')) or get(p['image_url']),d[k][:16])):
                if x:x.thumbnail((130,190));S.paste(x,(i*132,r*206+14));D.text((i*132+2,r*206+1),f"{k}-{i} {d[k][i]['width']}x{d[k][i]['height']}",fill='red')
    S.save(O+'/sheet.jpg',quality=88);print('look at',O+'/sheet.jpg')
else:
    f=O+'/sources.json';L=load(f) if os.path.isfile(f) else {}
    for w in sys.argv[2:]:
        k,i=w.split('-');p=d[k][int(i)];x=get(p['image_url']) or get(sz(p['image_url'],'736x'))
        if x:n=f"{w}_{p['image_url'].split('/')[-1][:8]}.jpg";x.save(f'{O}/{n}',quality=95);L[n]=dict(size=x.size,image=p['image_url'],pinner=p.get('pinner'),source=p.get('source_link'),title=p.get('title') or p.get('alt_text'));print(n,x.size,p.get('pinner'),p.get('source_domain') or '')
    save(f,L)
