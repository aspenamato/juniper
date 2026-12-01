# t116u Socks voice audition: render test lines per candidate config, Whisper (small.en + medium.en), score 'Aspen' clarity
import asyncio, json, re, subprocess, difflib, numpy as np, edge_tts
from faster_whisper import WhisperModel
C = {'A': ['en-US-BrianMultilingualNeural', '-6%', '+14Hz'], 'E': ['en-US-BrianMultilingualNeural', '-8%', '+24Hz'], 'C': ['en-US-ChristopherNeural', '-6%', '+24Hz'], 'D': ['en-US-EricNeural', '-8%', '+22Hz'], 'F': ['en-US-BrianNeural', '-8%', '+26Hz'], 'H': ['en-US-ChristopherNeural', '-10%', '+34Hz']}
T = ["Hi, Aspen! I'm Socks.", "Aspen, I spotted a tiny clue!", "Um, hello Aspen. I'm a little shy.", "Thank you, Aspen. You are so kind.", "Eight legs, eight socks, Aspen!", "Look closely, Aspen. Count each dot."]
D = '/workspace/wt21/v21/sp24/aud/'
async def main():
    for k, (v, r, p) in C.items():
        for i, t in enumerate(T):
            for at in range(5):
                try: await edge_tts.Communicate(t, v, rate=r, pitch=p).save(f'{D}{k}{i}.mp3'); break
                except Exception as e: print('retry', k, i, e); await asyncio.sleep(2 + at * 3)
asyncio.run(main())
norm = lambda t: ' '.join(re.sub(r'[^a-z0-9 ]', ' ', t.lower()).split())
def load(f): a = np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','s16le','-ac','1','-ar','16000','-'],capture_output=True).stdout,np.int16).astype(np.float32)/32768; return np.concatenate([np.zeros(8000,np.float32),a,np.zeros(16000,np.float32)])
M = [WhisperModel(m, device='cpu', compute_type='float32', cpu_threads=8) for m in ('small.en', 'medium.en')]
res = {}
for k in C:
    import os
    if not all(os.path.exists(f'{D}{k}{i}.mp3') and os.path.getsize(f'{D}{k}{i}.mp3')>500 for i in range(len(T))): print('skip',k); continue
    asp = 0; sc = []
    for i, t in enumerate(T):
        a = load(f'{D}{k}{i}.mp3'); ts = [' '.join(x.text for x in m.transcribe(a, beam_size=5, condition_on_previous_text=False)[0]) for m in M]
        asp += sum('aspen' in x.lower() for x in ts); sc += [difflib.SequenceMatcher(None, norm(t), norm(x)).ratio() for x in ts]
        print(k, i, ts, flush=True)
    res[k] = [C[k], asp, round(sum(sc) / len(sc), 3)]
print(json.dumps(res, indent=1)); json.dump(res, open(D + 'result.json', 'w'))
