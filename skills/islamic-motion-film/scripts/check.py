"""python check.py     what is installed and what is missing. Changes nothing."""
import importlib.util,re
from common import *
def say(ok,n,how=''):print('OK     ' if ok else 'MISSING',n,'' if ok else '-> '+how)
try:say(True,'EffectCraft CLI: '+effectcraft())
except SystemExit:say(False,'EffectCraft CLI','install EffectCraft (ArtCraft), or set EFFECTCRAFT_CLI')
try:say(True,'ffmpeg: '+ffmpeg())
except Exception:say(False,'ffmpeg','pip install imageio-ffmpeg')
for m,p in(('cv2','opencv-python'),('PIL','pillow'),('playwright','playwright  then  playwright install chromium')):say(bool(importlib.util.find_spec(m)),m,'pip install '+p)
v=run(['node','--version']).stdout.decode().strip() if shutil.which('node') else '';say(bool(v) and int(re.search(r'\d+',v)[0])>=20,'Node '+v,'install Node 20.18 or newer')
C=[os.environ.get('PINTEREST_MCP_DIR') or '',SKILL+'/mcp/pinterest',os.path.join(SKILL,'..','..','mcp','pinterest')];say(any(c and os.path.isdir(c+'/node_modules') for c in C),'Pinterest MCP packages','cd mcp/pinterest && npm ci --ignore-scripts --omit=dev')
c=shutil.which('claude')
if c:
    t=run([c,'mcp','list'],timeout=90).stdout.decode('utf8','ignore').lower()
    for n in('effectcraft','pinterest'):say(re.search(rf'^{n}:',t,re.M) is not None,f'{n} MCP registered','see references/setup.md')
else:print('?       MCP registration: the claude command is not on PATH, look at the tools in the session')
say(bool(shutil.which('curl')),'curl','needed for the Quran text and audio');say(bool(os.environ.get('GEMINI_API_KEY')),'GEMINI_API_KEY (only for the generated voice)','set it as an environment variable, or use voice.py --from with a recording')
