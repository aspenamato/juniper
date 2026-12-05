#!/usr/bin/env python3
"""Render Flor jingles: word TTS + rubberband pitch ratio + light cuatro. 5–15s."""
import asyncio, os, subprocess, shutil
import edge_tts
import numpy as np
import wave

VOICE = 'en-US-AvaNeural'
OUTDIR = '/workspace/wt21/v25/qc/songs'
SR = 24000
# G3=55 A3=57 B3=59 C4=60 D4=62 E4=64 — stay near Ava ~200Hz
SONGS = {
  'count': {
    'beat': 0.42,
    'acc': 0.26,
    'notes': [
      ('Two', 55, 0.9), ('four', 57, 0.9), ('six', 60, 0.9), ('eight', 62, 0.9), ('ten', 60, 1.4),
      ('Five', 55, 1.0), ('ten', 57, 1.0), ('fifteen', 60, 1.6),
      ('Ten', 55, 1.0), ('twenty', 57, 1.1), ('thirty', 60, 1.6),
      ('sing', 57, 1.0), ('along', 60, 1.2), ('Aspen', 55, 2.0),
    ],
  },
  'phonics': {
    'beat': 0.46,
    'acc': 0.26,
    'notes': [
      ('A', 55, 1.0), ('E', 57, 1.0), ('I', 60, 1.0), ('O', 62, 1.0), ('U', 60, 1.6),
      ('The', 55, 0.7), ('vowels', 57, 1.2), ('sing', 60, 1.0), ('with', 57, 0.8), ('you', 55, 1.4),
      ('sing', 57, 1.0), ('along', 60, 1.2), ('Aspen', 55, 2.0),
    ],
  },
  'spanish': {
    'beat': 0.50,
    'acc': 0.24,
    'notes': [
      ('Lluvia', 57, 1.8), ('paraguas', 60, 2.0), ('botas', 55, 1.6),
      ('rain', 57, 1.2), ('umbrella', 60, 1.5), ('boots', 55, 1.4),
      ('sing', 57, 1.0), ('along', 60, 1.2), ('Aspen', 55, 2.0),
    ],
  },
  'win': {
    'beat': 0.40,
    'acc': 0.28,
    'notes': [
      ('You', 60, 0.9), ('did', 62, 0.9), ('it', 64, 1.2),
      ('Aspen', 60, 1.8),
      ('Bravo', 62, 1.3), ('bravo', 60, 1.5),
      ('sing', 57, 1.0), ('along', 55, 1.8),
    ],
  },
  'lullaby': {
    'beat': 0.58,
    'acc': 0.16,
    'notes': [
      ('Breathe', 55, 1.3), ('in', 53, 1.4),
      ('breathe', 55, 1.3), ('out', 52, 1.8),
      ('The', 53, 0.7), ('thunder', 55, 1.4), ('is', 53, 0.7), ('just', 52, 0.8), ('a', 52, 0.5), ('friend', 55, 2.0),
      ('Rest', 53, 1.2), ('now', 52, 1.2), ('Aspen', 55, 2.4),
    ],
  },
}

def run(cmd):
    r = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    if r.returncode:
        raise SystemExit('fail ' + ' '.join(cmd) + '\n' + r.stderr.decode()[-400:])
    return r

async def tts(text, path):
    tmp = path + '.raw.mp3'
    comm = edge_tts.Communicate(text + '.', VOICE, rate='-10%', pitch='+16Hz')
    await comm.save(tmp)
    af = 'silenceremove=start_periods=1:start_threshold=-40dB:start_silence=0.02,areverse,silenceremove=start_periods=1:start_threshold=-40dB:start_silence=0.04,areverse'
    run(['ffmpeg','-loglevel','error','-y','-i',tmp,'-af',af,'-ac','1','-ar',str(SR),path])
    os.remove(tmp)

def hz_of(midi):
    return 440.0 * (2 ** ((midi - 69) / 12.0))

def estimate_f0(wav_path):
    raw = subprocess.check_output(['ffmpeg','-v','error','-i',wav_path,'-f','f32le','-ac','1','-ar',str(SR),'-'])
    x = np.frombuffer(raw, np.float32)
    if len(x) < 800: return 220.0
    mid = x[len(x)//4: 3*len(x)//4]
    w = mid * np.hanning(len(mid))
    minp, maxp = int(SR/400), int(SR/150)
    c = np.correlate(w, w, 'full')
    c = c[len(c)//2:]
    lag = int(np.argmax(c[minp:maxp])) + minp
    return float(SR / lag)

def pitch_to(src, dest, target_hz, dur):
    f0 = estimate_f0(src)
    ratio = target_hz / max(f0, 80)
    ratio = min(max(ratio, 0.5), 2.0)
    src_dur = float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src]).decode().strip() or 0.2)
    tempo = src_dur / max(dur, 0.18)
    tempo = min(max(tempo, 0.5), 1.8)
    filt = f'rubberband=tempo={tempo:.4f}:pitch={ratio:.4f}:transients=crisp'
    run(['ffmpeg','-loglevel','error','-y','-i',src,'-af',filt,'-ac','1','-ar',str(SR),dest])
    return f0, ratio

def karplus(freq, dur, decay=0.988):
    n = int(SR * dur)
    p = max(2, int(SR / freq))
    buf = (np.random.rng if False else np.random.rand)(p).astype(np.float32) * 2 - 1
    buf = buf * 0.5
    out = np.zeros(n, np.float32)
    j = 0
    for i in range(n):
        out[i] = buf[j]
        nxt = decay * 0.5 * (buf[j] + buf[(j+1) % p])
        buf[j] = nxt
        j = (j+1) % p
    env = np.linspace(1, 0.15, n)
    return out * env * 0.22

async def render(name, spec):
    work = f'/tmp/flor-sing-{name}'
    os.makedirs(work, exist_ok=True)
    beat = spec['beat']
    notes = spec['notes']
    pieces = []
    for i, (ly, midi, beats) in enumerate(notes):
        safe = ''.join(ch if ch.isalnum() else '_' for ch in ly)[:20]
        raw = f'{work}/{i}_{safe}.wav'
        if not os.path.exists(raw) or os.path.getsize(raw) < 500:
            await tts(ly, raw)
        pitched = f'{work}/{i}_{safe}_p.wav'
        f0, ratio = pitch_to(raw, pitched, hz_of(midi), beats * beat)
        print(f'  {name} {ly!r} f0={f0:.1f} -> {hz_of(midi):.1f} ratio={ratio:.3f}', flush=True)
        pieces.append(pitched)
    lst = f'{work}/list.txt'
    with open(lst,'w') as f:
        for pth in pieces:
            f.write(f"file '{pth}'\n")
    vocal_wav = f'{work}/vocal.wav'
    run(['ffmpeg','-loglevel','error','-y','-f','concat','-safe','0','-i',lst,'-ac','1','-ar',str(SR),vocal_wav])
    vocal = np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',vocal_wav,'-f','f32le','-ac','1','-ar',str(SR),'-']), np.float32)
    acc = np.zeros(len(vocal)+SR, np.float32)
    t = 0
    for ly, midi, beats in notes:
        start = int(t * SR)
        root = hz_of(midi - 12)  # octave below the sung note
        pl = karplus(root, 0.5 + beats*beat*0.3)
        end = start+len(pl)
        if end > len(acc):
            acc = np.pad(acc, (0, end-len(acc)))
        acc[start:end] += pl
        pl5 = karplus(root*1.5, 0.4 + beats*beat*0.2) * 0.6
        acc[start:start+len(pl5)] += pl5
        t += beats * beat
    n = max(len(vocal), len(acc))
    vocal = np.pad(vocal, (0, n-len(vocal)))
    acc = np.pad(acc, (0, n-len(acc)))
    mix = np.clip(vocal * 1.25 + acc * spec.get('acc', 0.26), -0.98, 0.98)
    os.makedirs(OUTDIR, exist_ok=True)
    wav = f'{OUTDIR}/{name}.wav'
    mp3 = f'{OUTDIR}/{name}.mp3'
    with wave.open(wav,'w') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((mix * 32767).astype(np.int16).tobytes())
    run(['ffmpeg','-loglevel','error','-y','-i',wav,'-ac','1','-ar',str(SR),'-c:a','libmp3lame','-b:a','48k',mp3])
    dur = len(mix)/SR
    print('wrote', mp3, 'dur', round(dur,2), 's', flush=True)
    return mp3, dur

async def main():
    names = list(SONGS)
    out = {}
    for name in names:
        out[name] = await render(name, SONGS[name])
    print('ALL', out)

asyncio.run(main())
