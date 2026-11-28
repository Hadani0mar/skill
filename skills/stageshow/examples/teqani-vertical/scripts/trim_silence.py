"""Shorten every inner silence longer than 0.18 s to 0.15 s (keeps 70 ms before, 80 ms after).
usage: python3 trim_silence.py in.wav out.wav"""
import subprocess, numpy as np, re, wave, sys
f, o = sys.argv[1], sys.argv[2]
log = subprocess.run(['ffmpeg', '-i', f, '-af', 'silencedetect=n=-38dB:d=0.18', '-f', 'null', '-'], capture_output=True, text=True).stderr
st = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', log)]; en = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', log)]
b = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 's16le', '-ac', '1', '-ar', '24000', '-'], capture_output=True).stdout
a = np.frombuffer(b, np.int16); sr = 24000; out = []; pos = 0
for s, e in zip(st, en):
    if e >= len(a) / sr - 0.01: continue
    out.append(a[pos:int(s * sr) + int(0.07 * sr)]); pos = int(e * sr) - int(0.08 * sr)
out.append(a[pos:]); r = np.concatenate(out)
w = wave.open(o, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(r.tobytes()); w.close()
print(o, round(len(a) / sr, 2), '->', round(len(r) / sr, 2), 's')
