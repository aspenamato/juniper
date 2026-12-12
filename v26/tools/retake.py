# re-record weak takes with phonetic spoken text, then Whisper-check them: python3 retake.py
import asyncio, json, os, subprocess, difflib, re, tempfile, shutil, sys
import edge_tts, numpy as np
from faster_whisper import WhisperModel
VO = json.load(open('/workspace/sk21/src/voices.json'))['V']
CACHE = '/workspace/juniper-learn/vo_cache/'; OUT = '/workspace/wt21/learn/vo/'
W = json.load(open('/workspace/wt21/v21/vo/whisper_2b.json'))
# (voice, display text) -> (spoken text, rate override or None)
FIX = {
 ('cel','Barths.'): ('Barts.', None), ('jun','Barths!'): ('Barts!', None),
 ('jun','Calm Conch!'): ('Calm Konk!', '-6%'), ('cel',"Céleste's If—."): ("Seh-lest's poem, If.", None),
 ('gig','Surprise, Aspen!'): ('Surprise, Aspen!', '-8%'), ('gig','Help me choose!'): ('Help me choose!', '-10%'),
 ('cel','Gustavia Lights.'): ('Goo-stah-vee-ah Lights.', None), ('mrg','Saint-Jean Ride.'): ('San Zhawn Ride.', None),
 ('jun','Help the yacht sail to the dock.'): ('Help the yot sail to the dock.', '-8%'),
 ('jun','Nine sail out, and then five sail in.'): ('Nine sail out, and then five sail in.', '-10%'),
 ("jun","The captain's program says: right two, up three."): ("The captain's program says: right two, then up three.", '-8%'),
 ('jun','Aspen has ridden fifteen minutes.'): ('Aspen has ridd-en fifteen minutes.', '-6%'),
 ('mrg','Aspen has ridden fifteen minutes.'): ('Aspen has ridd-en fifteen minutes.', None),
 ('jun','teasing'): ('teasing.', '-12%'), ('jun','sulking'): ('sulking.', '-12%'), ('jun','the sign'): ('the sign.', '-12%'),
 ('jun','Marengo walks twelve steps, then twelve more, then twelve more.'): ('Mah-reng-go walks twelve steps, then twelve more, then twelve more.', None),
 ('cel','The harbor tree has twenty-five red balls and twenty-five gold balls.'): ('The harbor tree has twenty-five red bawls and twenty-five gold bawls.', None),
 ('jun',"Céleste counts six stars, then six more, then six more."): ("Seh-lest counts six stars, then six more, then six more.", None),
 ('cel','Toulouse has fifty euros.'): ('Too-looz has fifty euros.', None),
}
AF = 'silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.06,areverse'
todo = [(x[0], x[1], x[2]) + FIX[(x[1], x[2])] for x in W if (x[1], x[2]) in FIX]
print('retakes', len(todo), flush=True)
async def one(k, v, s, say, rate):
    voice, r0, pitch = VO[v]
    for a in range(4):
        try:
            tmp = tempfile.mktemp(suffix='.mp3'); await edge_tts.Communicate(say, voice, rate=rate or r0, pitch=pitch).save(tmp)
            subprocess.run(['ffmpeg','-loglevel','error','-y','-i',tmp,'-af',AF,'-ac','1','-ar','24000','-c:a','libmp3lame','-b:a','24k',CACHE+k+'.mp3'],check=True); os.remove(tmp); return
        except Exception: await asyncio.sleep(2 + a * 2)
    print('FAIL', k, s)
async def main():
    for t in todo: await one(*t)
asyncio.run(main())
man = json.load(open(OUT + 'manifest.json'))
for k, *_ in todo:
    f = CACHE + k + '.mp3'; shutil.copyfile(f, OUT + k + '.mp3'); man[k] = round(os.path.getsize(f) * 8 / 32)
json.dump(man, open(OUT + 'manifest.json', 'w'), separators=(',', ':'))
def load(f): a = np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','s16le','-ac','1','-ar','16000','-'],capture_output=True).stdout,np.int16).astype(np.float32)/32768; return np.concatenate([np.zeros(8000,np.float32),a,np.zeros(16000,np.float32)])
norm = lambda t: ' '.join(re.sub(r'[^a-z0-9 ]',' ',t.lower().replace('-',' ')).split())
EN = WhisperModel('small.en',device='cpu',compute_type='float32',cpu_threads=8)
res = []
for k, v, s, say, rate in todo:
    t = ' '.join(x.text.strip() for x in EN.transcribe(load(OUT + k + '.mp3'), condition_on_previous_text=False)[0])
    sc = round(difflib.SequenceMatcher(None, norm(s), norm(t)).ratio(), 2); res.append([k, v, s, t, sc]); print(sc, v, s, '=>', t, flush=True)
json.dump(res, open('/workspace/wt21/v26/whisper_retake.json', 'w'), ensure_ascii=False, indent=0)
