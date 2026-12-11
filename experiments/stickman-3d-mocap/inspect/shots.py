import sys,subprocess
from playwright.sync_api import sync_playwright
name=sys.argv[1]; n=int(sys.argv[2]) if len(sys.argv)>2 else 18
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-angle=swiftshader","--use-gl=angle","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]);g=b.new_page(viewport={"width":1080,"height":1920})
    g.on("pageerror",lambda e:print("ERR",e))
    g.goto(f"http://127.0.0.1:8833/inspect/index.html?clip={name}");g.wait_for_function("window.READY",timeout=60000)
    dur=g.evaluate("dur");print(name,"dur",round(dur,2))
    for i in range(n):
        t=dur*i/n;h=g.evaluate(f"seek({t})");g.locator("#c").screenshot(path=f"/tmp/ins_{i:02d}.jpg",type="jpeg",quality=70);print(round(t,2),h)
    b.close()
subprocess.run(["ffmpeg","-y","-v","error","-i","/tmp/ins_%02d.jpg","-vf","scale=180:-1,tile=9x2","-frames:v","1",f"/home/claude/m3d/inspect/{name}.jpg"])
