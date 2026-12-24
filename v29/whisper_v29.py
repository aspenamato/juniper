import json, os, re, subprocess, difflib
import numpy as np
from faster_whisper import WhisperModel
from playwright.sync_api import sync_playwright

PRE_PATH = '/workspace/wt21/v29/vo_manifest_pre_v29.json'
VO_DIR = '/workspace/wt21/learn/vo'
pre_man = json.load(open(PRE_PATH))

with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--autoplay-policy=no-user-gesture-required'])
    pg = b.new_page()
    pg.goto('http://127.0.0.1:8821/learn/?nosw=1', wait_until='domcontentloaded')
    pg.wait_for_timeout(800)
    lines = pg.evaluate('JLP.voLines(140)')
    b.close()

all_new = {k: (k, v, s) for k, v, s in lines if k not in pre_man}
print('Whisper-checking clips:', len(all_new))

model = WhisperModel('base.en', device='cpu', compute_type='int8')

def decode_mp3(path):
    cmd = ['ffmpeg', '-nostdin', '-threads', '0', '-i', path, '-f', 's16le', '-ac', '1', '-acodec', 'pcm_s16le', '-ar', '16000', '-']
    out = subprocess.check_output(cmd, stderr=subprocess.DEVNULL)
    return np.frombuffer(out, np.int16).astype(np.float32) / 32768.0

NUMW = {'0':'zero','1':'one','2':'two','3':'three','4':'four','5':'five','6':'six','7':'seven','8':'eight','9':'nine','10':'ten','11':'eleven','12':'twelve','15':'fifteen','20':'twenty','24':'twenty four','25':'twenty five','30':'thirty','40':'forty','50':'fifty','60':'sixty'}
def clean_txt(t):
    t = t.lower()
    t = re.sub(r'[^a-z0-9\s]', ' ', t)
    toks = [NUMW.get(w, w) for w in t.split()]
    return ' '.join(toks)

whisper_log = []
low = []
for k, v, s in all_new.values():
    path = os.path.join(VO_DIR, k + '.mp3')
    arr = decode_mp3(path)
    segs, _ = model.transcribe(arr, beam_size=1)
    got = ' '.join(sg.text for sg in segs).strip()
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
