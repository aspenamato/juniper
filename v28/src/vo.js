// ---------- v3: recorded voices (pre-rendered clips, played with WebAudio; device speech only as a last resort) ----------
const VO = (() => {
  const CFG = /*VOICES*/{};
  const CH = CFG.CH || {};
  let MAN = null; const BUF = new Map(), PEND = new Map();
  const stats = { units: 0, clip: 0, tts: 0, missing: [] };
  function cyrb53(str, seed = 0) { let h1 = 0xdeadbeef ^ seed, h2 = 0x41c6ce57 ^ seed;
    for (let i = 0, ch; i < str.length; i++) { ch = str.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507); h1 ^= Math.imul(h2 ^ (h2 >>> 13), 3266489909); h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507); h2 ^= Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36); }
  const norm = s => String(s).replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/＿＿＿/g, ' blank ').replace(/\s*_{2,}\s*([.,!?])/g, ' blank$1').replace(/_{2,}/g, ' blank ').replace(/\bDr\. /g, 'Doctor ').replace(/\bSt\.\s*Barth?s\b/gi, 'Saint Barts').replace(/[“”]/g, '"').replace(/[‘’]/g, "'")
    .replace(/\s\+\s/g, ' plus ').replace(/\s[−–-]\s/g, ' minus ').replace(/\s=\s/g, ' equals ').replace(/\s+/g, ' ').trim();
  const key = (v, s) => cyrb53(JSON.stringify((CFG.V || {})[v] || v) + '|' + norm(s).toLowerCase());
  const hasL = s => /[A-Za-z0-9À-ÿ¡¿]/.test(s);
  // letters: names are said as names (P = "Pee"), sounds ‹p› are short clips cut from the start of a keyword
  const LNAME = { a: 'Ay', b: 'Bee', c: 'See', d: 'Dee', e: 'Ee', f: 'Eff', g: 'Jee', h: 'Aitch', i: 'Eye', j: 'Jay', k: 'Kay', l: 'Ell', m: 'Em', n: 'En', o: 'Oh', p: 'Pee', q: 'Cue', r: 'Ar', s: 'Ess', t: 'Tee', u: 'You', v: 'Vee', w: 'Double-you', x: 'Ex', y: 'Why', z: 'Zee' };
  const LKW = { a: 'apple', b: 'bus', c: 'cat', d: 'dog', e: 'egg', f: 'fan', g: 'goat', h: 'hat', i: 'itch', j: 'jump', k: 'kite', l: 'log', m: 'moon', n: 'net', o: 'octopus', p: 'pig', q: 'queen', r: 'rug', s: 'sun', t: 'top', u: 'up', v: 'van', w: 'web', x: 'box', y: 'yes', z: 'zoo' };
  const names = t => String(t).replace(/\b(letter|letters|Letter) ([A-Z])\b/g, (m, w, L) => w + ' ' + LNAME[L.toLowerCase()]).replace(/\b([A-Z]) and ([a-z])\b(?=[^a-z])/g, (m, A, b) => LNAME[A.toLowerCase()] + ' and ' + LNAME[b]);
  const sndKey = (v, l) => 'snd-' + v + '-' + l + '-3';
  function sentences(t) { return (norm(t).match(/[^.!?]+(?:[.!?]+["')]*|$)/g) || []).map(s => s.trim()).filter(hasL); }
  const ESP = ['Amiga del Español', 'Once, doce, trece', 'Uno, dos, tres', 'Rojo, azul, verde', 'Para y revisa', 'Poco a poco', 'Me llamo Aspen', 'Buenos días', 'Buenas noches', 'De nada', 'Por favor', 'Muy bien', 'Hola, Aspen', 'Gracias, Aspen', 'el caballo', 'Ay, bendito', 'Qué bueno', 'Qué grande', 'Cómo estás', 'Bienvenida', 'Excelente', 'Gracias', 'Números', 'Colores', 'Animales', 'Cosas', 'Frases', 'Adiós', 'Vamos', 'Wepa', 'Mira', 'Hola', 'poco'];
  const ESRE = new RegExp('(^|[^A-Za-zÀ-ÿ¡¿])([¡¿]?(?:' + ESP.map(p => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?![A-Za-zÀ-ÿ])[!?]?)', 'gi');
  const esTag = t => String(t).split(/(«[^»]*»)/).map(p => p[0] === '«' ? p : p.replace(ESRE, (m, a, b) => a + '«' + b + '»')).join('');
  function segments(text) { const out = []; names(esTag(text)).split(/(«[^»]*»|‹[a-z]+›)/).forEach(p => { if (!p) return; if (p[0] === '«') out.push({ t: p.slice(1, -1), es: true }); else if (p[0] === '‹') out.push({ t: p, snd: p.slice(1, -1) }); else out.push({ t: p, es: false }); }); return out.filter(s => s.snd || hasL(s.t)); }
  // a sentence with numbers in it can be said in pieces: the words around the numbers, then each number
  function frags(s) { const out = []; const ps = s.split(/(\d+)/);
    for (let i = 0; i < ps.length; i++) { let p = ps[i];
      if (i % 2) { const m = (ps[i + 1] || '').match(/^([.?!])/); out.push({ t: p + (m ? m[1] : ''), num: 1 }); if (m) ps[i + 1] = ps[i + 1].slice(1); }
      else { p = p.replace(/^[\s,:;)]+|[\s,:;(]+$/g, ''); if (hasL(p)) out.push({ t: p }); } }
    return out; }
  const vOf = (ch, es) => { const c = CH[ch] || CH.juniper || ['jun', 'jes']; return c[es ? 1 : 0]; };
  const has = k => !!(MAN && MAN[k]);
  // make a playlist for some text said by a character
  function plan(text, ch = 'juniper', esOnly = false) { const units = [];
    const segs = esOnly ? [{ t: text, es: true }] : segments(text);
    segs.forEach(seg => { const vs = [vOf(ch, seg.es)]; // each character only ever uses their own voice
      if (seg.snd) { const k = sndKey(vs[0], seg.snd); units.push(has(k) ? { k, s: seg.t, gap: 260 } : { tts: (LNAME[seg.snd] || seg.snd) + ', as in ' + (LKW[seg.snd] || ''), gap: 200 }); return; }
      sentences(seg.t).forEach((s, si) => { let done = false;
        for (const v of vs) { const k = key(v, s); if (has(k)) { units.push({ k, s, gap: 170 }); done = true; break; } }
        if (!done && /\d/.test(s)) for (const v of vs) { const fr = frags(s).map(f => ({ k: key(v, f.t), s: f.t, gap: 40 })); if (fr.length && fr.every(f => has(f.k))) { fr[0].gap = 170; units.push(...fr); done = true; break; } }
        if (!done) for (const v of vs) { const cu = compose(v, s); if (cu) { units.push(...cu); done = true; break; } }
        if (!done) units.push({ tts: s, es: seg.es, gap: 100, v: vs[0] }); }); });
    return units; }
  // name + predicate fallback for generated clue lines ("Stop and check this clue: Teddy does not have the kite.")
  const CNAMES = new Set(['Aspen', 'Valentina', 'Nikko', 'Landen', 'Olivia', 'Sofia', 'Teddy', 'Toulouse', 'Marengo', 'Juniper', 'Marcus', 'Pearl', 'Scramble', 'Winnie', 'Oscar']);
  function compose(v, s) { const parts = []; let r = s; const pre = 'Stop and check this clue:';
    if (r.startsWith(pre)) { parts.push(pre); r = r.slice(pre.length).trim(); }
    if (has(key(v, r))) parts.push(r); else { const m = r.match(/^(\S+) (.+)$/); if (!m || !CNAMES.has(m[1])) return null; parts.push(m[1], m[2]); }
    if (parts.length < 2 || !parts.every(t => has(key(v, t)))) return null;
    return parts.map((t, i) => ({ k: key(v, t), s: t, gap: i === parts.length - 1 ? 170 : 60 })); }
  // every clip a line could need (used by the build to know what to record)
  function need(text, ch = 'juniper', o = {}) { const out = [];
    const segs = o.es ? [{ t: text, es: true }] : segments(text);
    segs.forEach(seg => { const v = vOf(ch, seg.es); if (seg.snd) { out.push([sndKey(v, seg.snd), v, seg.t]); return; } sentences(seg.t).forEach(s => {
      if (!/\d/.test(s) || o.full) out.push([key(v, s), v, s]);
      if (/\d/.test(s) && !o.full) frags(s).forEach(f => out.push([key(v, f.t), v, f.t])); }); });
    return out; }
  // the clip list; a failed or slow load is retried later instead of silently switching every line to device speech
  function load() { if (MAN) return Promise.resolve(MAN); if (loading) return loading;
    const tmo = new Promise(r => setTimeout(r, 6000, null));
    loading = Promise.race([fetch('vo/manifest.json?b=' + (window.JBUILD || '')).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }), tmo])
      .then(m => { if (m && typeof m === 'object') { MAN = m; alog('manifest ok'); } else throw new Error('timeout'); return MAN; })
      .catch(e => { alog('manifest fail ' + e); setTimeout(() => { loading = null; }, 1500); return null; });
    return loading; }
  let loading = null;
  function buf(k) { if (BUF.has(k)) { const b = BUF.get(k); BUF.delete(k); BUF.set(k, b); return Promise.resolve(b); } if (PEND.has(k)) return PEND.get(k);
    const a = ac(); if (!a) return Promise.resolve(null);
    const get = (n) => fetch('vo/' + k + '.mp3' + (n ? '?r=' + n : ''), n ? { cache: 'reload' } : undefined).then(r => { if (!r.ok || r.status === 206) throw new Error('http ' + r.status); return r.arrayBuffer(); })
      .then(ab => { if (!ab || ab.byteLength < 200) throw new Error('short'); return new Promise((res, rej) => { let d = false; const ok = b => { if (!d) { d = true; res(b); } }, no = e => { if (!d) { d = true; rej(e || new Error('decode')); } };
        try { const pr = a.decodeAudioData(ab, ok, no); if (pr && pr.then) pr.then(ok, no); } catch (e) { no(e); } setTimeout(() => no(new Error('decode timeout')), 5000); }); });
    const p = get(0).catch(e => { alog('clip retry ' + k + ' ' + e); return new Promise(r => setTimeout(r, 250)).then(() => get(1)); })
      .then(b => { BUF.set(k, b); PEND.delete(k); while (BUF.size > 140) BUF.delete(BUF.keys().next().value); return b; })
      .catch(e => { alog('clip fail ' + k + ' ' + e); PEND.delete(k); return null; });
    PEND.set(k, p); return p; }
  function prefetch(text, ch, esOnly) { if (!MAN) return; plan(text, ch, esOnly).forEach(u => { if (u.k) buf(u.k); }); }
  let tok = 0, src = null, an = null, raf = 0, pending = null, wd = 0, curLine = null;
  function stop() { if (curLine && !curLine.st) stats.cut = (stats.cut || 0) + 1; curLine = null; tok++; pending = null; clearTimeout(wd); if (window.MUSIC) MUSIC.duck(false); if (src) { try { src.onended = null; src.stop(); } catch (e) {} src = null; } cancelAnimationFrame(raf); try { speechSynthesis.cancel(); } catch (e) {} }
  function ttsSay(s, es, cb) { if (!JVOICE.ok) { setTimeout(cb, 60 * s.length); return; } try { const u = JVOICE.utter(s, es); let fired = false; const fin = () => { if (!fired) { fired = true; cb(); } }; u.onend = fin; u.onerror = fin; speechSynthesis.speak(u); setTimeout(fin, 900 + 110 * s.length); } catch (e) { cb(); } }
  // play a playlist; hooks.onstart / onflap / onend drive the talking mouth
  function play(units, hooks = {}, from = 0) { stop(); const my = tok; let a = ac(); let i = from, started = false;
    const out = () => { a = ac(); if (a && (!an || an.context !== a)) { an = a.createAnalyser(); an.fftSize = 512; an.connect(a.destination); } return an; };
    out(); stats.lines = (stats.lines || 0) + 1; const line = curLine = { st: 0 }; if (window.MUSIC) MUSIC.duck(true);
    const data = an ? new Uint8Array(an.fftSize) : null; let lastOpen = false;
    const meter = () => { if (my !== tok) return; if (an && src) { an.getByteTimeDomainData(data); let s = 0; for (let j = 0; j < data.length; j += 4) { const d = (data[j] - 128) / 128; s += d * d; } const rms = Math.sqrt(s / (data.length / 4)); const open = rms > 0.035; if (open !== lastOpen) { lastOpen = open; hooks.onmouth && hooks.onmouth(open); } } raf = requestAnimationFrame(meter); };
    const next = () => { if (my !== tok) return; if (i >= units.length) { src = null; stats.done = (stats.done || 0) + 1; if (window.MUSIC) MUSIC.duck(false); cancelAnimationFrame(raf); hooks.onmouth && hooks.onmouth(false); hooks.onend && hooks.onend(); return; }
      const u = units[i++]; stats.units++;
      const go = () => { if (my !== tok) return;
        if (u.tts) { stats.tts++; if (stats.missing.length < 600) stats.missing.push(u.tts); (stats.miss2 = stats.miss2 || []).push([u.v || '', u.tts]); if (!started) { started = true; line.st = 1; stats.heardTts = (stats.heardTts || 0) + 1; hooks.onstart && hooks.onstart(); } hooks.onfake && hooks.onfake(u.tts); ttsSay(u.tts, u.es, next); return; }
        Promise.all([buf(u.k), acReady(900)]).then(([b, live]) => { if (my !== tok) return; if (!b) { stats.tts++; if (stats.missing.length < 300) stats.missing.push('[load] ' + u.s); ttsSay(u.s, false, next); return; }
          // audio still asleep (iOS wants a tap first): keep this line and say it on the very next tap instead of losing it
          if (!live) { stats.held = (stats.held || 0) + 1; alog('held: ' + u.s.slice(0, 40)); pending = { units, hooks, from: i - 1, t: Date.now(), my }; return; }
          out(); stats.clip++; const s = a.createBufferSource(); s.buffer = b; s.connect(an); src = s; let ended = false;
          const fin = () => { if (ended) return; ended = true; clearTimeout(wd); if (src === s) src = null; next(); };
          s.onended = fin; clearTimeout(wd); wd = setTimeout(() => { if (ended || my !== tok) return; alog('watchdog ' + a.state + ' ' + u.s.slice(0, 30)); stats.stall = (stats.stall || 0) + 1;
            if (a.state !== 'running') { ended = true; try { s.onended = null; s.stop(); } catch (e) {} pending = { units, hooks, from: i - 1, t: Date.now(), my }; } else fin(); }, b.duration * 1000 + 1500);
          if (!started) { started = true; line.st = 1; stats.heard = (stats.heard || 0) + 1; hooks.onstart && hooks.onstart(); cancelAnimationFrame(raf); raf = requestAnimationFrame(meter); }
          try { s.start(); stats.started = (stats.started || 0) + 1; } catch (e) { alog('start err ' + e); fin(); } }); };
      if (i > 1 && u.gap) setTimeout(go, u.gap); else go(); };
    load().then(() => { if (my === tok) next(); }); return my; }
  // replay a line that was held because audio was asleep, as long as it is still fresh
  function resumeHeld() { const p = pending; if (!p) return; pending = null; if (Date.now() - p.t > 12000) { p.hooks.onend && p.hooks.onend(); return; } alog('replay held'); stats.replayed = (stats.replayed || 0) + 1; play(p.units, p.hooks, p.from); }
  // iOS: the first tap unlocks audio; also let it play with the ring switch on silent (iOS 17+)
  function unlock() { try { if (navigator.audioSession && navigator.audioSession.type !== 'playback') navigator.audioSession.type = 'playback'; } catch (e) {} acGesture();
    if (pending) acReady(900).then(ok => { if (ok) resumeHeld(); }); }
  ['touchstart', 'touchend', 'pointerdown', 'pointerup', 'click', 'keydown'].forEach(ev => document.addEventListener(ev, unlock, { capture: true, passive: true }));
  load();
  return { esTag, resumeHeld, get pending() { return pending; }, LNAME, LKW, sndKey, names, plan, need, play, stop, prefetch, load, key, norm, sentences, segments, frags, vOf, CH, stats, get MAN() { return MAN; } };
})();
