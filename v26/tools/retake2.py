# pass 2: Marcus clips AndrewNeural refused (NoAudioReceived) -> AndrewMultilingual (same speaker); plus 2nd-try weak takes
import asyncio, json, os, subprocess, difflib, re, tempfile, shutil
import edge_tts, numpy as np
from faster_whisper import WhisperModel
VO = json.load(open('/workspace/sk21/src/voices.json'))['V']
CACHE = '/workspace/juniper-learn/vo_cache/'; OUT = '/workspace/wt21/learn/vo/'
L = json.load(open('/workspace/wt21/v21/vo/lines_all.json')); man = json.load(open(OUT + 'manifest.json'))
it = list(L.items()) if isinstance(L, dict) else [(x[0], x) for x in L]
todo = []
for k, r in it:
    v, s = r[1], r[2]
    if k not in man and v == 'mar': todo.append((k, v, s, s, None, 'en-US-AndrewMultilingualNeural'))
FIX = {('gig','Surprise, Aspen!'): ('Surprise! Aspen!', None), ('jun','Calm Conch!'): ('Calm Conk.', None),
 ('jun','sulking'): ('Sulking.', None), ('cel','The harbor tree has twenty-five red balls and twenty-five gold balls.'): ('The harbor tree has twenty-five red bauls, and twenty-five gold bauls.', '-12%'),
 ('jun','Nine sail out, and then five sail in.'): ('Nine sayl out, and then five sayl in.', None), ('mrg','Aspen has ridden fifteen minutes.'): ('Aspen has riddin fifteen minutes.', '-12%'),
 ('cel','Gustavia Lights.'): ('Gus-tah-vee-ah Lights.', '-14%')}
for k, r in it:
    if (r[1], r[2]) in FIX: todo.append((k, r[1], r[2]) + FIX[(r[1], r[2])] + (None,))
print('todo', len(todo), flush=True)
AF = 'silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.06,areverse'
async def one(k, v, s, say, rate, vname):
    voice, r0, pitch = VO[v]
    for a in range(4):
        try:
            tmp = tempfile.mktemp(suffix='.mp3'); await edge_tts.Communicate(say, vname or voice, rate=rate or r0, pitch=pitch).save(tmp)
            subprocess.run(['ffmpeg','-loglevel','error','-y','-i',tmp,'-af',AF,'-ac','1','-ar','24000','-c:a','libmp3lame','-b:a','24k',CACHE+k+'.mp3'],check=True); os.remove(tmp); return True
        except Exception: await asyncio.sleep(2 + a * 2)
    print('FAIL', k, s); return False
async def main(): return [await one(*t) for t in todo]
okl = asyncio.run(main())
todo = [t for t, o in zip(todo, okl) if o]
for t in todo:
    k = t[0]; f = CACHE + k + '.mp3'; shutil.copyfile(f, OUT + k + '.mp3'); man[k] = round(os.path.getsize(f) * 8 / 32)
json.dump(man, open(OUT + 'manifest.json', 'w'), separators=(',', ':'))
def load(f): a = np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','s16le','-ac','1','-ar','16000','-'],capture_output=True).stdout,np.int16).astype(np.float32)/32768; return np.concatenate([np.zeros(8000,np.float32),a,np.zeros(16000,np.float32)])
norm = lambda t: ' '.join(re.sub(r'[^a-z0-9 ]',' ',t.lower().replace('-',' ')).split())
EN = WhisperModel('small.en',device='cpu',compute_type='float32',cpu_threads=8); res = []
for t in todo:
    k, v, s = t[0], t[1], t[2]
    tx = ' '.join(x.text.strip() for x in EN.transcribe(load(OUT + k + '.mp3'), condition_on_previous_text=False)[0])
    sc = round(difflib.SequenceMatcher(None, norm(s), norm(tx)).ratio(), 2); res.append([k, v, s, tx, sc]); print(sc, v, s, '=>', tx, flush=True)
json.dump(res, open('/workspace/wt21/v26/whisper_retake2.json', 'w'), ensure_ascii=False, indent=0)
