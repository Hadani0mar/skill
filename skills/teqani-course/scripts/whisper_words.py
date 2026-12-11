"""Word timings for an Arabic voice-over with faster-whisper medium (small mangles Arabic).
usage: python3 whisper_words.py a.wav [b.wav ...]  -> a_w.json: [[start, end, word], ...]
Audio is decoded with ffmpeg and passed as an array (avoids a PyAV/faster-whisper version clash)."""
import sys, json, subprocess, numpy as np
from faster_whisper import WhisperModel
m = WhisperModel('medium', device='cpu', compute_type='int8')
for f in sys.argv[1:]:
    a = np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout, np.float32)
    segs, info = m.transcribe(a, language='ar', word_timestamps=True, vad_filter=False)
    words = [[round(w.start, 2), round(w.end, 2), w.word.strip()] for s in segs for w in s.words]
    json.dump(words, open(f.replace('.wav', '_w.json'), 'w'), ensure_ascii=False)
    print(f, len(words), ' '.join(w[2] for w in words))
