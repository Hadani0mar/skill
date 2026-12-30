"""Paper cards for a verse or a hadith and the comment card; also measures every word for the marker.
python cards.py PROJECT"""
import html as H
from playwright.sync_api import sync_playwright
from common import *
P,F=project();RC=load(P+'/voice/recite.json') if os.path.isfile(P+'/voice/recite.json') else {}
CSS="""@font-face{font-family:Q;src:local("Arabic Typesetting"),url(file:///C:/Windows/Fonts/arabtype.ttf)}@font-face{font-family:D;font-weight:700;src:local("Dubai Bold"),local("Sakkal Majalla Bold"),local("Cairo Bold")}*{margin:0;box-sizing:border-box}body{background:transparent;padding:60px;width:1140px}#c{direction:rtl;width:1020px;background:linear-gradient(100deg,#f3ead8,#fffaf0 40%,#efe4cf);border-radius:8px;box-shadow:0 20px 34px #0009;padding:34px 40px 46px;text-align:center;font:SZpx/1.72 Q,Amiri,serif;color:#1d1710}.h{height:86px;border:3px solid #b9935a;border-radius:10px;background:repeating-linear-gradient(90deg,#e6d3ad 0 14px,#f2e5c9 14px 28px);display:grid;place-items:center;margin-bottom:22px}.h b{font:700 40px/60px D;color:#3b2a14;background:#fff8ea;border:2px solid #b9935a;border-radius:40px;padding:0 60px}small{display:block;font:700 30px D;color:#8b6b3c;margin-top:14px}"""
JS="[...document.querySelectorAll('i')].map(e=>{const o=document.createRange();o.selectNodeContents(e);const q=o.getBoundingClientRect();return [q.left,q.right,q.top,q.height]})"
OUT={}
with sync_playwright() as pw:
    b=pw.chromium.launch();g=b.new_page(viewport=dict(width=1140,height=1500))
    def shot(n,body,sz):
        t=f'{P}/out/_card.html';open(t,'w',encoding='utf8').write(f'<meta charset=utf-8><style>{CSS.replace("SZ",str(sz))}i{{font-style:normal}}</style>{body}');g.goto('file://'+t);g.evaluate('document.fonts.ready.then(()=>1)');g.wait_for_timeout(200)
        h=g.evaluate('document.getElementById("c").getBoundingClientRect().height+120');g.screenshot(path=f'{P}/assets/{n}.png',omit_background=True,clip=dict(x=0,y=0,width=1140,height=h));return h,g.evaluate(JS)
    for i,s in enumerate(F['scenes']):
        for j,it in enumerate(s['items']):
            k=f'{i}.{j}';n=f'card_{i}_{j}'
            if it.get('card'):
                c=it['card'];W=RC[k]['words'] if c.get('recite') else c['text'].split();sz=128 if len(W)<=5 else 94 if len(W)<=14 else 80 if len(W)<=24 else 66
                h,w=shot(n,f'<div id=c><div class=h><b>{H.escape(c["title"])}</b></div>'+' '.join(f'<i>{H.escape(x)}</i>' for x in W)+f'<small>{H.escape(c["source"])}</small></div>',sz);OUT[k]=dict(img=n,h=h,w=w,font=sz);print(k,len(W),'words, card height',round(h))
                if h>1250:print('  the card is too tall: quote a shorter part')
            if it.get('comment'):
                h,_=shot(n,'<div id=c style="font:700 46px/1.6 D;border-radius:26px;background:#fff;text-align:right;height:330px;padding:38px 44px"><div style="display:flex;gap:22px;align-items:center"><div style="width:84px;height:84px;border-radius:50%;background:linear-gradient(#1c5876,#0b2f47)"></div><div style="font-size:38px">أنت</div></div></div>',60);OUT[k]=dict(img=n,h=h,w=[])
os.remove(P+'/out/_card.html') if OUT else None;save(P+'/out/cards.json',OUT)
