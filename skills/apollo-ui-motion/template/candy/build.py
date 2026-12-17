import json, subprocess, sys
DUR=19.5
body=open('body.html').read(); js=open('film.js').read()
C=[(0.0,'whoosh',.7),(0.1,'riser',.35),(2.85,'whoosh',.8),(3.05,'scroll_002',.5)]
C+=[(4.05+i*1.0/14,'tick_002',.28) for i in range(14)]
C+=[(6.0+i*.04,'select_001',.45) for i in range(0,6,2)]+[(6.85,'error_004',.45),(7.55,'select_003',.5),(8.1,'minimize_006',.6)]
C+=[(8.55,'drop_002',.9),(8.6,'subdrop',.6),(8.75,'pluck_001',.6),(8.83,'pluck_001',.55),(8.91,'pluck_001',.5),(8.99,'pluck_001',.45)]
C+=[(9.6,'whoosh',.5),(9.75,'glass_002',.6),(10.15,'click_004',.7)]
C+=[(10.3+i*1.0/17,'tick_001',.3) for i in range(17)]+[(11.4,'click_002',1),(11.45,'switch_002',.6)]
C+=[(11.95,'maximize_003',.7)]+[(12.25+i*.22,'confirmation_001',.55) for i in range(4)]
C+=[(12.35+i*.1,'tick_002',.25) for i in range(14)]+[(13.95,'maximize_006',.6),(14.35,'click_002',1),(14.65,'whoosh',.8)]
for i,d in enumerate([0,.18,.1,.3,.22,.06,.14]):
    for k,(o,v) in enumerate([(.36,.55),(.73,.3)]): C.append((14.95+d+o,'drop_002' if k==0 else 'tick_001',v))
C+=[(15.66,'drop_002',.9),(16.03,'tick_001',.5),(16.45,'whoosh',.5),(16.75,'glass_002',.7),(17.25,'bong_001',.6),(17.9,'pluck_001',.4)]
def dur(n): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'assets/sfx/{n}.wav']).strip())
C.sort(); lanes=[]; tags=[]
for i,(t,n,v) in enumerate(C):
  d=min(dur(n),DUR-t)
  for li,end in enumerate(lanes):
    if end<=t+1e-3: lanes[li]=t+d; break
  else: lanes.append(t+d); li=len(lanes)-1
  tags.append(f'<audio id="s{i:02d}" class="clip" src="assets/sfx/{n}.wav" data-start="{t:.3f}" data-duration="{d:.3f}" data-track-index="{11+li}" data-volume="{v}"></audio>')
html=f'''<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="UTF-8"/><meta name="viewport" content="width=1080, height=1920"/>
<script src="assets/gsap.min.js"></script>
</head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="{DUR}" data-width="1080" data-height="1920">
{body}
{chr(10).join(tags)}
</div>
<script>window.DUR={DUR};</script>
<script>{js}</script>
</body></html>'''
open('index.html','w').write(html); print(len(C),'cues',len(lanes),'lanes')
