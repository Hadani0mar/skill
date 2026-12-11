import sys,subprocess
import os
from playwright.sync_api import sync_playwright
mode=sys.argv[1]; url=sys.argv[2] if len(sys.argv)>2 and sys.argv[2].startswith("http") else "http://127.0.0.1:8833/proto/index.html"
ARGS=["--use-angle=swiftshader","--use-gl=angle","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);g=b.new_page(viewport={"width":1080,"height":1920})
    g.on("pageerror",lambda e:print("ERR",e));g.goto(url);g.wait_for_function("window.READY",timeout=90000)
    if mode=="still":
        ts=[float(x) for x in sys.argv[3:]]
        for i,t in enumerate(ts):
            g.evaluate(f"seek({t})");g.locator("#c").screenshot(path=f"/tmp/st_{i:02d}.jpg",type="jpeg",quality=80)
        n=len(ts);subprocess.run(["ffmpeg","-y","-v","error","-i","/tmp/st_%02d.jpg","-vf",f"scale=270:-1,tile={min(n,6)}x{(n+5)//6}","-frames:v","1",os.path.join(os.path.dirname(os.path.abspath(__file__)),"sheet.jpg")])
    else:
        out=sys.argv[3];fps=30;dur=g.evaluate("DUR");n=int(dur*fps)
        ff=subprocess.Popen(["ffmpeg","-y","-v","error","-f","image2pipe","-framerate",str(fps),"-c:v","mjpeg","-i","-","-c:v","libx264","-crf","16","-preset","medium","-pix_fmt","yuv420p",out],stdin=subprocess.PIPE)
        for i in range(n):
            g.evaluate(f"seek({i/fps})");ff.stdin.write(g.locator("#c").screenshot(type="jpeg",quality=92))
            if i%30==0:print("frame",i,flush=True)
        ff.stdin.close();ff.wait()
    b.close()
