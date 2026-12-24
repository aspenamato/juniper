import asyncio, json, os, re, difflib
from playwright.sync_api import sync_playwright
import edge_tts

MAN_PATH = '/workspace/wt21/learn/vo/manifest.json'
PRE_PATH = '/workspace/wt21/v29/vo_manifest_pre_v29.json'
VO_DIR = '/workspace/wt21/learn/vo'
VOICES = json.load(open('/workspace/juniper-learn/src/voices.json'))['V']

man = json.load(open(MAN_PATH))
pre_man = json.load(open(PRE_PATH))

with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--autoplay-policy=no-user-gesture-required'])
    pg = b.new_page()
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto('http://127.0.0.1:8821/learn/?nosw=1', wait_until='domcontentloaded')
    pg.wait_for_timeout(1000)
    lines = pg.evaluate('JLP.voLines(140)')
    b.close()

all_new = {}
to_render = []
for k, v, s in lines:
    if k not in pre_man:
        all_new[k] = (k, v, s)
        out = os.path.join(VO_DIR, k + '.mp3')
        if not (os.path.exists(out) and os.path.getsize(out) > 200):
            to_render.append((k, v, s))

print(f'Total new clips for v29: {len(all_new)}, still need rendering: {len(to_render)}')

async def render_one(sem, k, v, s):
    async with sem:
        vcfg = VOICES.get(v, ['en-US-EmmaNeural', '+0%', '+6Hz'])
        voice, rate, pitch = vcfg[0], vcfg[1], vcfg[2]
        out = os.path.join(VO_DIR, k + '.mp3')
        fallbacks = [
            (voice, rate, pitch),
            ('en-US-AndrewMultilingualNeural' if 'Andrew' in voice else voice, rate, '+0Hz'),
            ('en-US-AndrewMultilingualNeural' if v in ('mar', 'bro') else 'en-US-EmmaNeural', '+0%', '+0Hz'),
            ('en-US-GuyNeural' if v in ('mar', 'bro') else 'en-US-AriaNeural', '+0%', '+0Hz'),
        ]
        for uv, ur, up in fallbacks:
            try:
                comm = edge_tts.Communicate(s, uv, rate=ur, pitch=up)
                await comm.save(out)
                if os.path.exists(out) and os.path.getsize(out) > 200:
                    return (k, v, s, True, uv)
            except Exception as e:
                last_err = str(e)
                await asyncio.sleep(0.5)
        return (k, v, s, False, last_err)

async def render_all(items):
    sem = asyncio.Semaphore(4)
    return await asyncio.gather(*[render_one(sem, k, v, s) for k, v, s in items])

if to_render:
    res = asyncio.run(render_all(to_render))
    bad = [r for r in res if not r[3]]
    print(f'Retry rendered: {len(res) - len(bad)}/{len(res)} OK')
    if bad:
        print('STILL FAILED:', bad)
        raise RuntimeError('Some clips still failed')

for k in all_new:
    man[k] = 1
json.dump(man, open(MAN_PATH, 'w'), separators=(',', ':'))
print('Updated manifest.json, total keys:', len(man))

# Whisper check all new clips
def clean_txt(t):
    t = t.lower()
    t = re.sub(r'[^a-z0-9\s]', ' ', t)
    return re.sub(r'\s+', ' ', t).strip()

try:
    from faster_whisper import WhisperModel
    model = WhisperModel('base.en', device='cpu', compute_type='int8')
    def transcribe(path):
        segs, _ = model.transcribe(path, beam_size=1)
        return ' '.join(sg.text for sg in segs).strip()
except Exception:
    import whisper
    model = whisper.load_model('base.en')
    def transcribe(path):
        return model.transcribe(path)['text'].strip()

whisper_log = []
low = []
for k, v, s in all_new.values():
    path = os.path.join(VO_DIR, k + '.mp3')
    got = transcribe(path)
    a, b = clean_txt(s), clean_txt(got)
    sim = round(difflib.SequenceMatcher(None, a, b).ratio(), 3)
    rec = {'k': k, 'v': v, 'expected': s, 'heard': got, 'sim': sim}
    whisper_log.append(rec)
    if sim < 0.72:
        low.append(rec)

json.dump(whisper_log, open('/workspace/wt21/v29/whisper_v29.json', 'w'), indent=2, ensure_ascii=False)
avg = round(sum(r['sim'] for r in whisper_log) / max(1, len(whisper_log)), 3)
print(f'Whisper checked {len(whisper_log)} clips, avg sim={avg}, <0.72 count={len(low)}')
for r in low[:15]:
    print('  LOW:', r)
