import json, subprocess, re, numpy as np
from faster_whisper import WhisperModel
L = json.load(open('/workspace/wt21/v21/vo/lines_all.json')); it = list(L.values()) if isinstance(L, dict) else L
todo = [r for r in it if re.search(r'saint barts', r[2], re.I)]
def load(f): a = np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','s16le','-ac','1','-ar','16000','-'],capture_output=True).stdout,np.int16).astype(np.float32)/32768; return np.concatenate([np.zeros(8000,np.float32),a,np.zeros(16000,np.float32)])
EN = WhisperModel('small.en', device='cpu', compute_type='float32', cpu_threads=8)
out = []
for k, v, s in todo:
    t = ' '.join(x.text.strip() for x in EN.transcribe(load(f'/workspace/wt21/learn/vo/{k}.mp3'), condition_on_previous_text=False)[0])
    bad = bool(re.search(r'\bs\.?\s*t\.?\b', t, re.I)) or bool(re.search(r'street', t, re.I))
    good = bool(re.search(r"saint bart'?s?\b", t, re.I)) or bool(re.search(r"\bst\. bart'?s?\b", t, re.I))
    out.append([k, v, s, t, good, bad]); print('OK ' if good and not bad else 'BAD', v, '|', s, '=>', t, flush=True)
json.dump(out, open('/workspace/wt21/v26/whisper_saint.json', 'w'), ensure_ascii=False, indent=0)
print('clips', len(out), 'pass', sum(1 for x in out if x[4] and not x[5]), 'ST/street', sum(1 for x in out if x[5]))
