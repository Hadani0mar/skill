import sys, json
from faster_whisper import WhisperModel
import subprocess, numpy as np
def load(f):
    b=subprocess.run(["ffmpeg","-v","error","-i",f,"-f","s16le","-ac","1","-ar","16000","-"],capture_output=True).stdout
    return np.frombuffer(b,np.int16).astype(np.float32)/32768
m = WhisperModel("small", compute_type="int8")
for f in sys.argv[1:]:
    segs, _ = m.transcribe(load(f), language="ar", word_timestamps=True)
    ws=[]
    for s in segs:
        for w in s.words: ws.append([round(w.start,2), round(w.end,2), w.word.strip()])
    json.dump(ws, open(f.replace('.wav','.json'),'w'), ensure_ascii=False)
    print(f, ' '.join(f"{w[2]}@{w[0]}" for w in ws))
    gaps=[(ws[i][1],ws[i+1][0]) for i in range(len(ws)-1) if ws[i+1][0]-ws[i][1]>0.25]
    print('gaps', [(a,round(b-a,2)) for a,b in gaps])
