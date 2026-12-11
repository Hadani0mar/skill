"""Shorten every pause in a voice-over to KEEP seconds (default 0.15: the channel rule), with 8 ms fades.
usage: python3 trim_silence.py in.wav out.wav [keep]"""
import sys, re, subprocess
src, out, keep = sys.argv[1], sys.argv[2], float(sys.argv[3]) if len(sys.argv) > 3 else 0.15
log = subprocess.run(['ffmpeg','-i',src,'-af','silencedetect=noise=-38dB:d=0.18','-f','null','-'],capture_output=True,text=True).stderr
st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',log)]; en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',log)]
dur=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src],capture_output=True,text=True).stdout)
segs=[]; cur=0.0
for a,b in zip(st,en):
    if a<0.05: cur=max(cur,b-0.04); continue
    segs.append((cur,a+keep/2)); cur=b-keep/2
if cur<dur: segs.append((cur,min(dur,(st[-1]+0.12) if len(st)>len(en) else dur)))
f=''.join(f"[0:a]atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.008,afade=t=out:st={max(0,b-a-0.008):.3f}:d=0.008[s{i}];" for i,(a,b) in enumerate(segs))
f+=''.join(f"[s{i}]" for i in range(len(segs)))+f"concat=n={len(segs)}:v=0:a=1[o]"
subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-filter_complex',f,'-map','[o]',out],check=True)
print(out, len(segs), 'segments', sum(b-a for a,b in segs))
