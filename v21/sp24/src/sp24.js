// ---------- v24 (t116u; renamed from Socks to Sam in t120u): Sam, the shy grey house spider who lives in the family garage. Eight legs, eight cozy socks,
// a tiny flashlight for tiny details. Intro story (everyone jumps, he is scared too, Aspen learns he is gentle and helpful,
// cup-and-paper catch-and-release), a home-screen peek, a "Sam spotted a clue" helper in every drill (clues, never answers)
// and a Brave & Kind sticker. Merge-only state in ST.sp24; nothing else in the save is touched. ----------
(() => {
  try { if (localStorage.getItem('juniperLearn') && !localStorage.getItem('juniperLearn.pre_sp24')) localStorage.setItem('juniperLearn.pre_sp24', localStorage.getItem('juniperLearn')); } catch (e) {}
  const SZ24 = {"sam_cheer":[520,609],"sam_idle":[520,602],"sam_point":[520,608],"sam_think":[520,574],"sam_wave":[520,616],"wsam_cheer":[520,724],"wsam_idle":[520,678],"wsam_wave":[520,728]};
  try { Object.assign(SART.SZ, SZ24); } catch (e) {}
  try { STK_DEF.c_sam = ['friends', 'puffy', 'Sam, the Gentle Spider']; if (!STK_IDS.includes('c_sam')) STK_IDS.push('c_sam'); } catch (e) {}
  const HOW24 = 'Meet the shy friend in the garage to earn this sticker! Tap the little spider on the home screen.';
  try { STK_EARN.c_sam = { t: 'story', k: 'sp24' }; const _sh24 = stkHow; stkHow = function (id) { return id === 'c_sam' ? HOW24 : _sh24(id); }; } catch (e) {}
  const S24 = () => { const d = { met: 0, seen: 0, help: 0, tip: 0 }; ST.sp24 = Object.assign(d, ST.sp24 && typeof ST.sp24 === 'object' && !Array.isArray(ST.sp24) ? ST.sp24 : {}); return ST.sp24; };
  const inSkate = () => { try { return !!(document.querySelector('#skhub.on') || (RUN && RUN.id && /^sk_/.test(RUN.id) && document.querySelector('#play.on, #intro.on, #cele.on')) || (($('story') || {}).className || '').includes('w-skate')); } catch (e) { return false; } };
  const WP = { idle: 'idle', wave: 'wave', cheer: 'cheer', point: 'idle', think: 'idle' };
  const IMG = p => inSkate() ? `${SART.base}chars/wsam_${WP[p] || 'idle'}.webp` : `${SART.base}chars/sam_${p}.webp`;
  try { const _has = CHARS.has; CHARS.has = n => n === 'sam' || _has(n); } catch (e) {}
  // ---------- the intro story: "The Shy Friend in the Garage" ----------
  const STORY = [
    ['juniper', "Aspen! Let's get your pink scooter from the garage."],
    ['scramble', 'Oh my! Something moved by the boxes! It has eight legs! I am jumping up high!'],
    ['pearl', 'Coo! Coo! A spider! Should we be scared?'],
    ['marcus', "Patience, Aspen. Let's look slowly and quietly."],
    ['sam', "Please don't be scared. I'm scared too! I'm just a little house spider.", 'think'],
    ['juniper', "Oh! He's hiding because he's shy. Hi, little friend. What's your name?"],
    ['sam', "I'm Sam! I have eight legs and eight cozy socks. I live here in your garage, Aspen.", 'wave'],
    ['teri', 'Sam lives right by my purple car! He is our garage buddy.'],
    ['marcus', 'House spiders are helpers. They eat pesky bugs like flies and mosquitoes, so our home stays nice.'],
    ['sam', "And I'm more scared of you than you are of me. I'm so tiny, and you are so big!", 'idle'],
    ['juniper', 'If a spider is in the wrong spot, we never squish. We use a cup and a piece of paper.'],
    ['juniper', 'Put the cup over him gently. Slide the paper under. Then carry him to a safe, cozy corner.'],
    ['sam', 'Thank you, Aspen! That was so gentle. You are brave and kind.', 'cheer'],
    ['sam', "I have sharp eyes for tiny details. Can I be your helper? I'll find clues with my flashlight!", 'point'],
    ['juniper', 'Yay! Sam is on our team! Tap him any time to say hi.']];
  const FACTS = ['Hi, Aspen! Eight legs, eight cozy socks!', 'Spiders have eight legs. Count them with me, Aspen!', 'I eat pesky bugs, so your home stays nice.',
    "If you see a spider, Aspen, just be gentle. Use a cup and a paper.", "I'm a little shy, but I'm always ready to help you, Aspen!", "I love quiet corners. That's where I find lost treasures!"];
  function storyArt(c, pose) {
    if (c === 'juniper') return juniperSvg(ST.outfit, 'wave');
    if (c === 'sam') return CHARS.svg('sam', { pose: pose || 'idle' });
    return CHARS.svg(c, pose ? { pose } : {}); }
  function spStory(then, opt) { opt = opt || {};
    const L = $('story'); if (!L) return; const lines = opt.lines || STORY; let i = 0; S24().seen = 1; save();
    L.className = 'story on w-sp24' + (ST.voice !== false ? ' vo23' : '');
    L.style.backgroundImage = `linear-gradient(180deg,rgba(255,255,255,.10),rgba(255,255,255,0) 40%,rgba(255,255,255,.45)),url(${SART.base}sp24/garage2.webp)`;
    L.style.backgroundSize = 'cover'; L.style.backgroundPosition = 'center';
    L.innerHTML = `<div class="st-card"><div class="st-title">${opt.title || 'The Shy Friend in the Garage'}</div><div class="st-stage"><div class="st-a alive" id="stA"></div><div class="st-b alive" id="stB"></div></div><div class="st-bub" id="stBub"></div><div class="st-dots">${lines.map((_, k) => `<i data-k="${k}"></i>`).join('')}</div><button class="bigbtn go st-next" id="stNext">${ICON.next}</button></div>`;
    const B0 = opt.b || 'scramble'; const cur = { a: 'juniper', b: B0, last: '' };
    const put = (el, c, pose) => { el.innerHTML = storyArt(c, pose); el.classList.toggle('jun', c === 'juniper'); el.classList.toggle('sp-sock', c === 'sam'); };
    put($('stA'), 'juniper'); put($('stB'), B0, opt.bPose);
    const step = () => { if (i >= lines.length) { hush(); L.className = 'story'; L.style.backgroundImage = ''; if (opt.done) opt.done(then); else storyDone(then); return; }
      const [c, t, pose] = lines[i]; let el = c === cur.a ? $('stA') : c === cur.b ? $('stB') : null;
      if (!el) { const useA = cur.last === 'b'; el = useA ? $('stA') : $('stB'); cur[useA ? 'a' : 'b'] = c; }
      if (c === 'sam' || !el.innerHTML) put(el, c, pose); else if (el.dataset.c !== c) put(el, c, pose); el.dataset.c = c;
      cur.last = el === $('stA') ? 'a' : 'b'; [$('stA'), $('stB')].forEach(x => x.classList.toggle('dim', x !== el));
      L.querySelectorAll('.st-dots i').forEach((d, k) => d.classList.toggle('on', k <= i));
      $('stBub').innerHTML = shown(t); $('stBub').className = 'st-bub on ' + (el === $('stA') ? 'l' : 'r'); bounceChr(el); const my = ++i;
      speak(t, { who: el, ch: c, onend: () => { if (i === my && L.classList.contains('on')) setTimeout(() => { if (i === my) step(); }, 700); } }); };
    $('stA').dataset.c = 'juniper'; $('stB').dataset.c = B0;
    $('stNext').onclick = e => { e.stopPropagation(); SND.tick(); step(); }; step(); }
  function storyDone(then) { const s = S24(); const first = !s.met; s.met = 1; save();
    if (first && stkAward('c_sam')) { try { stkReveal(() => { homePeek(); if (then) then(); }); } catch (e) { if (then) then(); } } else { homePeek(); if (then) then(); } }
  // ---------- home: Sam peeks out of the corner ----------
  function homePeek() { const H = $('home'); if (!H) return; let b = $('spHome'); const s = S24();
    if (!b) { b = h('div', 'sp-home'); b.id = 'spHome'; b.innerHTML = `<button class="sp-hb" id="spHomeB" aria-label="Sam the spider"><img alt="" src="${IMG('think')}"></button><button class="sp-book" id="spBook" aria-label="Sam's story"><svg viewBox="0 0 24 24"><path d="M3 5c3-1.4 6-1.4 9 .6 3-2 6-2 9-.6v14c-3-1.4-6-1.4-9 .6-3-2-6-2-9-.6z" fill="#fff" stroke="#7a5cc4" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 5.6v14" stroke="#7a5cc4" stroke-width="1.8"/></svg></button>`; (H.querySelector('.homefoxwrap') || H).appendChild(b);
      $('spHomeB').onclick = () => { SND.pop(); const s2 = S24(); if (!s2.met) { spStory(); return; } openCorner(); };
      $('spBook').onclick = () => { SND.tap(); spStory(); }; }
    b.classList.toggle('met', !!s.met); b.querySelector('img').src = IMG(s.met ? 'wave' : 'think'); }
  const _gh24 = goHome; goHome = function (...a) { const r = _gh24.apply(this, a); try { homePeek(); } catch (e) {} return r; };
  // ---------- the helper: Sam spots a tiny clue (never the answer) ----------
  const CLUE = {
    math: ['Sam here, Aspen! Count slowly. Touch each one as you count.', 'Tiny clue, Aspen! Look at the little sign. Is it plus, or is it minus?', 'Look closely, Aspen. Say the numbers out loud, one at a time.'],
    read: ['Sam here, Aspen! Look at the first letter. What sound does it make?', 'Tiny clue, Aspen! Say each sound slowly. Then put the sounds together.', 'Look closely, Aspen. Check every letter, from the first to the last.'],
    logic: ['Sam here, Aspen! Look for the part that repeats.', 'Tiny clue, Aspen! Use one clue at a time.', 'Look closely, Aspen. What is the same? What is different?'],
    spanish: ['Sam here, Aspen! Press the speaker button and listen one more time.', 'Tiny clue, Aspen! Look at the picture first. Then listen.'],
    skate: ['Sam here, Aspen! Go slowly and look at the whole picture.', 'Tiny clue, Aspen! Look at each part, one at a time.'] };
  const clueFor = subj => { const L = CLUE[subj] || CLUE.skate; const s = S24(); const t = L[(s.help++) % L.length]; save(); return t; };
  function helpBtn() { const tb = document.querySelector('#play .topbar'); if (!tb || $('spHelp')) return; const b = h('button', 'tb sp-help'); b.id = 'spHelp'; b.setAttribute('aria-label', 'Sam spots a clue'); b.innerHTML = `<img alt="" src="${IMG('point')}">`; tb.insertBefore(b, $('pSpeak'));
    b.onclick = e => { e.stopPropagation(); if (!RUN || !RUN.a) return; SND.pop(); peek(clueFor(RUN.a.subj)); }; }
  function peek(t) { const P = $('play'); if (!P) return; let k = $('spPeek'); if (!k) { k = h('div', 'sp-peek'); k.id = 'spPeek'; k.innerHTML = `<div class="sp-beam"></div><img alt="" class="chr chr-sam" src="${IMG('point')}">`; P.appendChild(k); }
    k.classList.remove('on'); void k.offsetWidth; k.classList.add('on'); const st = $('stage'); if (st) { st.classList.remove('sp-lit'); void st.offsetWidth; st.classList.add('sp-lit'); }
    clearTimeout(peek.tm); speak(t, { who: k, ch: 'sam', onend: () => { peek.tm = setTimeout(() => { k.classList.remove('on'); st && st.classList.remove('sp-lit'); }, 900); } });
    peek.tm = setTimeout(() => { k.classList.remove('on'); st && st.classList.remove('sp-lit'); }, 9000); }
  const _sa24 = startActivity; startActivity = function (...a) { const r = _sa24.apply(this, a); try { helpBtn(); const b = $('spHelp'); if (b) { const im = b.querySelector('img'), nu = IMG('point'); if (im && !im.src.endsWith(nu.replace(/^\.\.\//, ''))) im.src = nu; } if (b) b.style.display = S24().met && RUN && RUN.mode !== 'boss' ? '' : 'none'; const k = $('spPeek'); if (k) k.classList.remove('on'); } catch (e) {} return r; };
  // a little wiggle after a second miss, so she knows Sam can help (he never says the answer)
  const _wr24 = wrong; wrong = function (...a) { const r = _wr24.apply(this, a); try { if (RUN && RUN.mode !== 'boss' && S24().met) { RUN.sp24m = (RUN.sp24m || 0) + 1; if (RUN.sp24m === 2) { const b = $('spHelp'); if (b) { b.classList.remove('wig'); void b.offsetWidth; b.classList.add('wig'); } } } } catch (e) {} return r; };
  // ---------- t116u extras: Sam's Corner (games + story), skill stickers, lost stickers in corners, the Golden Flashlight (hints only), garden cheers ----------
  try { if (!STK_PAGES.some(p => p.id === 'garage')) STK_PAGES.splice(STK_PAGES.findIndex(p => p.id === 'friends'), 0, { id: 'garage', name: "Sam's Garage", short: 'Garage', c1: '#eceaf4', c2: '#c9c3de', ic: 'sm_eight' });
    const NEWS = { sm_eight: ['garage', 'gold', 'Eight Legs Sam'], sm_legs: ['garage', 'puffy', 'Sock Counter Sam'], sm_words: ['garage', 'holo', 'Word Finder Sam'], sm_found1: ['garage', 'puffy', 'Peekaboo Sam'], sm_found2: ['garage', 'holo', 'Cozy Sam'], sm_snow: ['garage', 'gold', 'Snowy Sam'], sm_bff: ['garage', 'holo', 'Best Friends'] };
    Object.entries(NEWS).forEach(([k, v]) => { STK_DEF[k] = v; if (!STK_IDS.includes(k)) STK_IDS.push(k); });
    STK_EARN.sm_eight = { t: 'sam', g: 's8_count' }; STK_EARN.sm_legs = { t: 'sam', g: 's8_legs' }; STK_EARN.sm_words = { t: 'sam', g: 's8_wfind' };
    STK_EARN.sm_found1 = { t: 'samfind' }; STK_EARN.sm_found2 = { t: 'samfind' }; STK_EARN.sm_snow = { t: 'samfind', w: 'skate' }; STK_EARN.sm_bff = { t: 'story' }; } catch (e) {}
  const SPI = () => (window.SAM24 && SAM24.spider) || '';
  const GAMES = [['s8_count', 'Count by 8s'], ['s8_legs', 'Leg Math'], ['s8_wfind', 'Word Find']];
  const SKST = { s8_count: 'sm_eight', s8_legs: 'sm_legs', s8_wfind: 'sm_words' };
  const HOWS = { sm_eight: 'Play Count by 8s with Sam with no mistakes to earn this sticker!', sm_legs: "Play Sam's Leg Math with no mistakes to earn this sticker!", sm_words: 'Find every word in the Spider Word Find with no mistakes to earn this sticker!',
    sm_found1: 'Sam finds lost stickers in quiet corners. Play a game, then look for a sparkle in a corner!', sm_found2: 'Sam finds lost stickers in quiet corners. Play a game, then look for a sparkle in a corner!', sm_snow: 'Sam lost a sticker at the ice rink! Play a skating game, then look for a sparkle in a corner.', sm_bff: 'Listen to the Best Friends story with Sam to earn this sticker!' };
  try { const _sh2 = stkHow; stkHow = function (id) { return HOWS[id] || _sh2(id); }; } catch (e) {}
  try { if (window.PG23 && PG23.ACT) Object.assign(PG23.ACT, { s8_count: 'skip', s8_legs: 'add30', s8_wfind: 'sight1' }); } catch (e) {}
  const L24 = { corner: "Welcome to my corner, Aspen! Let's play a game, or hear our story.", found: 'Look, Aspen! I found a lost sticker in the corner!', foundSk: 'Look, Aspen! I found a lost sticker by the ice rink!',
    flash: 'Wow, Aspen! You earned my Golden Flashlight! It shines on clues, never on answers.', flashUse: 'Golden Flashlight! Here is a clue.', flashNeed: 'Earn all three garage stickers with no mistakes, and I will give you my Golden Flashlight!',
    garden: ['Your garden is growing, Aspen! It makes my eight legs dance!', 'So many flowers! You are brave and kind, and so smart!'], clean: 'No mistakes! My eight legs are clapping for you, Aspen!' };
  function openCorner() { let o = $('spCorner'); const s = S24();
    if (!o) { o = h('div', 'sp-corner'); o.id = 'spCorner'; document.body.appendChild(o); o.addEventListener('click', e => { if (e.target === o) { o.classList.remove('on'); hush(); } }); }
    o.innerHTML = `<div class="spc-card"><button class="spc-x" aria-label="Close">${ICON.home}</button><div class="spc-sam"><img alt="" src="${IMG('wave')}"></div><div class="spc-h">Sam's Corner</div>
      <div class="spc-btns"><button class="spc-b story" data-k="story"><span><svg viewBox="0 0 100 100">${SPI()}</svg></span><b>Our Story</b></button><button class="spc-b bf${stkHas('sm_bff') ? ' got' : ''}" data-k="bf"><span><svg viewBox="0 0 100 100"><path d="M50 84 C20 62 10 46 10 32 a20 20 0 0 1 40 -6 a20 20 0 0 1 40 6 c0 14 -10 30 -40 52z" fill="#ff6fae" stroke="#fff" stroke-width="5"/></svg></span><b>Best Friends</b></button>${GAMES.map(([id, n]) => `<button class="spc-b${stkHas(SKST[id]) ? ' got' : ''}" data-k="${id}"><span><svg viewBox="0 0 100 100">${SPI()}</svg></span><b>${n}</b>${stkHas(SKST[id]) ? '<i>★</i>' : ''}</button>`).join('')}</div>
      <div class="spc-flash${s.flash ? ' got' : ''}"><svg viewBox="0 0 60 40"><path d="M4 14 H34 L44 6 V34 L34 26 H4 Z" fill="${s.flash ? '#ffc21a' : '#c9c3de'}" stroke="#6a5a9a" stroke-width="3" stroke-linejoin="round"/><path d="M46 12 L58 6 M46 20 H60 M46 28 L58 34" stroke="${s.flash ? '#ffc21a' : '#c9c3de'}" stroke-width="3" stroke-linecap="round"/></svg><b>Golden Flashlight</b></div></div>`;
    o.classList.add('on'); SND.pop();
    o.querySelector('.spc-x').onclick = () => { SND.tap(); hush(); o.classList.remove('on'); };
    o.querySelector('.spc-flash').onclick = () => { SND.tap(); speak(s.flash ? L24.flash : L24.flashNeed, { ch: 'sam', who: o.querySelector('.spc-sam') }); };
    o.querySelectorAll('.spc-b').forEach(b => b.onclick = () => { SND.tap(); hush(); o.classList.remove('on'); const k = b.dataset.k; if (k === 'story') spStory(); else if (k === 'bf') spFriends(); else startActivity(k, 'free'); });
    speak(L24.corner, { ch: 'sam', who: o.querySelector('.spc-sam') }); }
  // skill stickers: a clean run of each Sam game; all three earn the Golden Flashlight
  const _fi24 = finish; finish = function (...a) { let id = null, clean = false; try { if (RUN && RUN.mode !== 'boss') { id = RUN.id; clean = !RUN.miss; } } catch (e) {}
    const r = _fi24.apply(this, a);
    try { const s = S24(); if (id) { s.plays = (s.plays || 0) + 1; s.winPend = 1; s.day = today(); if (/^sk_/.test(id)) s.skday = today(); save(); }
      if (id && SKST[id] && clean) { stkAward(SKST[id]); if (!s.flash && Object.values(SKST).every(stkHas)) { s.flash = 1; s.flashNew = 1; save(); } } } catch (e) {}
    return r; };
  // lost stickers: once a day, after a game, Sam leaves a sparkle in a corner (home, or the skating hub)
  function cornerFind() { try { const s = S24(); if (!s.met) return; const onHome = document.querySelector('#home.on'), onHub = document.querySelector('#skhub.on'); let k = $('spFind');
      const want = onHub ? (s.skday === today() && !stkHas('sm_snow') ? 'sm_snow' : null) : onHome && s.day === today() && s.found !== today() ? ['sm_found1', 'sm_found2'].find(x => !stkHas(x)) : null;
      if (!want) { if (k) k.remove(); return; }
      const host = onHub || (onHome.querySelector('.homefoxwrap') || onHome); if (!k || k.parentElement !== host) { if (k) k.remove(); k = h('button', 'sp-find'); k.id = 'spFind'; k.setAttribute('aria-label', 'A sparkle in the corner'); host.appendChild(k); }
      k.dataset.want = want; k.innerHTML = `<img alt="" src="${IMG('point')}"><i></i>`;
      k.onclick = e => { e.stopPropagation(); const w = k.dataset.want; SND.pop(); sparkEl(k, 18); k.classList.add('go'); const s2 = S24(); s2.found = today(); save();
        speak(w === 'sm_snow' ? L24.foundSk : L24.found, { ch: 'sam', who: k, onend: () => { k.remove(); if (stkAward(w)) stkReveal(); } }); }; } catch (e) {} }
  // the Golden Flashlight: Sam's helper also brings Marcus's way to solve it. Hints only, never the answer.
  function flashHint() { const it = RUN && RUN.items && RUN.items[RUN.i]; if (!it || !it.hint) return false; let t = String(it.hint); if (typeof safeHint === 'function') t = safeHint(it, /^Patience, Aspen/.test(t) ? t : 'Patience, Aspen. ' + t); if (!/^Patience, Aspen/.test(t)) t = 'Patience, Aspen. ' + t;
    const ht = t.replace(/^Patience, Aspen\.\s*/, ''); $('hintIc').innerHTML = CHARS.svg('marcus'); $('hintTxt').innerHTML = shown(ht); $('hintBox').classList.add('on');
    speak(L24.flashUse, { ch: 'sam', who: $('spPeek'), onend: () => speak(t, { ch: 'marcus', who: $('hintIc') }) }); return true; }
  const _peek0 = peek;
  const helpTap = () => { if (!RUN || !RUN.a) return; SND.pop(); const s = S24(); if (s.flash && !RUN.flashUsed && RUN.mode !== 'boss') { _peek0(''); hush(); if (flashHint()) { RUN.flashUsed = 1; return; } } _peek0(clueFor(RUN.a.subj)); };
  const _sa24b = startActivity; startActivity = function (...a) { const r = _sa24b.apply(this, a); try { const b = $('spHelp'); if (b) { b.onclick = e => { e.stopPropagation(); helpTap(); }; b.classList.toggle('gold', !!S24().flash); b.querySelector('img').src = IMG('point'); } } catch (e) {} return r; };
  const _gh24b = goHome; goHome = function (...a) { const r = _gh24b.apply(this, a); try { const s = S24(); if (s.flashNew && s.met) { s.flashNew = 0; save(); setTimeout(() => speak(L24.flash, { ch: 'sam', who: $('spHomeB') }), 1200); } setTimeout(cornerFind, 600); const im = document.querySelector('#spHomeB img'); if (im && s.met) im.src = IMG('wave'); } catch (e) {} return r; };
  try { const _oh = window.JLPSK && JLPSK.openHub; if (_oh) JLPSK.openHub = function (...a) { const r = _oh.apply(this, a); setTimeout(cornerFind, 600); return r; }; } catch (e) {}
  { const _sh24 = show; show = function (id, ...rest) { const r = _sh24.call(this, id, ...rest); if (id === 'skhub' || id === 'home') setTimeout(cornerFind, 700); return r; }; }
  // Rainbow Garden: Sam cheers with the friends
  try { new MutationObserver(() => { const F = $('pgFriends'); if (!F || !S24().met || F.querySelector('[data-id="sam"]')) return; const b = h('button', ''); b.dataset.id = 'sam'; b.innerHTML = `<img src="${SART.base}chars/sam_cheer.webp" alt=""><span>Sam</span>`;
      b.onclick = e => { e.stopPropagation(); SND.tap(); const s = S24(); speak(L24.garden[(s.gc = (s.gc || 0) + 1) % 2], { ch: 'sam', who: b }); save(); try { sparkAt(e.clientX, e.clientY, 8); } catch (x) {} }; F.appendChild(b); }).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  const linesX = add => { add(L24.corner, 'sam'); add(L24.found, 'sam'); add(L24.foundSk, 'sam'); add(L24.flash, 'sam'); add(L24.flashUse, 'sam'); add(L24.flashNeed, 'sam'); L24.garden.forEach(t => add(t, 'sam')); Object.values(HOWS).forEach(t => add(t));
    try { const Z = window.SAM24; if (Z) { Z.seqs().forEach(([q, b]) => add(Z.say8(q, b), 'sam')); const hs = [...Z.HS, ...Z.legsQs().map(q => q.h)]; Z.legsQs().forEach(q => add(q.say, 'sam'));
      hs.forEach(t => { add(t, 'marcus'); add('Patience, Aspen. ' + t, 'marcus'); Z.HINTS.forEach(p => add(`Patience, Aspen. ${p} ${t}`, 'marcus')); }); Z.WORDS.forEach(w => add(w)); } add("Sam's Garage!"); Object.values(LPP).forEach(t => add(t, t === LPP.lock ? 'juniper' : 'sam')); BF.forEach(([c, t]) => add(t, c)); GREET.forEach(t => add(t, 'sam')); WINL.forEach(t => add(t, 'sam')); add(BFT.pic, 'sam'); add('You did it, Aspen! You earned 3 stars.'); } catch (e) {} };
  // ---------- voice lines ----------
  const lines24 = add => { linesX(add); STORY.forEach(([c, t]) => add(t, c)); FACTS.forEach(t => add(t, 'sam')); add(HOW24); Object.values(CLUE).forEach(L => L.forEach(t => add(t, 'sam'))); };
  { const _x = typeof extraVoLines === 'function' ? extraVoLines : function () {}; extraVoLines = function (add, gen) { _x(add, gen); lines24(add); }; }
  // ---------- t126u: Sam and Aspen are best friends ----------
  const BF = [
    ['sam', 'Aspen! Guess what? You are my best friend!', 'wave'],
    ['juniper', 'Sam waves hello to you every single day.'],
    ['sam', "Let's do our secret high-eight! Hold up your hand, Aspen!", 'cheer'],
    ['sam', 'One, two, three, four, five, six, seven, eight! High-eight!', 'cheer'],
    ['juniper', 'Best friends are kind to each other, and to every little creature.'],
    ['sam', 'When you play, I cheer for you. Best friends forever, Aspen!', 'wave']];
  const GREET = ['Good morning, Aspen! My eight legs are waving hello!', 'Hi, best friend! I saved a cozy spot for you.', 'Hello, Aspen! I missed you! Ready to play?', 'Hi, Aspen! Your buddy is here! Let\'s have a happy day!', 'Yay, you are back, Aspen! High-eight!'];
  const WINL = ['Great job, Aspen! Best friends cheer for each other!', 'You did it, Aspen! I am so proud of my best friend!', 'Wow, Aspen! My eight legs are dancing for you!'];
  const BFT = { title: 'Best Friends', pic: 'Best friends forever!' };
  function spFriends(then) { const s = S24(); s.bfAuto = 1; save();
    spStory(then, { lines: BF, title: BFT.title, b: 'sam', bPose: 'wave', done: th => {
      let o = $('spBF'); if (!o) { o = h('div', 'sp-bf'); o.id = 'spBF'; document.body.appendChild(o); }
      o.innerHTML = `<div class="spbf-card"><img alt="" src="${SART.base}sp24/bf.webp"><b>${shown(BFT.pic)}</b><button class="spbf-go" aria-label="Done">${ICON.home}</button></div>`; o.classList.add('on'); SND.pop();
      speak(BFT.pic, { ch: 'sam', who: o.querySelector('img') });
      o.querySelector('.spbf-go').onclick = () => { SND.tap(); hush(); o.classList.remove('on'); const s2 = S24(); const first = !s2.bf; s2.bf = 1; save();
        if (first && stkAward('sm_bff')) { try { stkReveal(() => { homePeek(); if (th) th(); }); } catch (e) { if (th) th(); } } else { homePeek(); if (th) th(); } }; } }); }
  // when Sam talks on home he waits his turn: never over another voice line, a game or an overlay
  const SPK = { on: 0, t: 0, n: 0 };
  { const _spk = speak; speak = function (t, o) { o = o || {}; const my = ++SPK.n; SPK.on = 1; SPK.t = Date.now(); const oe = o.onend; return _spk.call(this, t, Object.assign({}, o, { onend: (...x) => { if (my === SPK.n) SPK.on = 0; if (oe) oe(...x); } })); }; }
  const quiet = () => !SPK.on || Date.now() - SPK.t > 9000;
  const calmHome = () => !!document.querySelector('#home.on') && !document.querySelector('#play.on, #intro.on, #cele.on, #reveal.on, #story.on, #infoov.on, #pgCele.on, #spCorner.on, #spBF.on, .stkrev, #meet.on, #chest.on, #bossIntro.on, #rideov');
  let idleT = 0;
  function homeIdle() { clearInterval(idleT); let n = 0, calm = 0; idleT = setInterval(() => { n++; if (n > 40) { clearInterval(idleT); return; }
      if (!calmHome() || !quiet()) { calm = 0; return; } if (++calm < 3) return; clearInterval(idleT);
      try { const s = S24(); if (!s.met) return; const sb = $('spHomeB'); const say = t => { try { bounceChr(sb); } catch (e) {} speak(t, { ch: 'sam', who: sb }); };
        if ((s.plays || 0) >= 1 && !s.bf && !s.bfAuto) { spFriends(); return; }
        if (s.winPend) { s.winPend = 0; s.wc = (s.wc || 0) + 1; save(); if (s.wc % 2 === 1) { say(WINL[Math.floor(s.wc / 2) % WINL.length]); return; } }
        if (s.gd !== today()) { s.gd = today(); s.gn = (s.gn || 0) + 1; save(); say(GREET[s.gn % GREET.length]); } } catch (e) {} }, 700); }
  { const _gh126 = goHome; goHome = function (...a) { const r = _gh126.apply(this, a); try { homeIdle(); } catch (e) {} return r; }; }
  { const _sh126 = show; show = function (id, ...rest) { const r = _sh126.call(this, id, ...rest); if (id === 'home') try { homeIdle(); } catch (e) {} return r; }; }
  // ---------- Slice B: Sam coloring pages (Coloring Park, tag "Sam") ----------
  const SAMSC = [['sam_garage', 'Sam the Spider at Home', () => !!S24().met], ['sam_snow', 'Sam the Spider on Ice', () => !!S24().met && !!(ST.met && ST.met.skate)]];
  try { SAMSC.forEach(([id, nm]) => { SCENE_NAME[id] = nm; }); const _se24 = scenesEarned; scenesEarned = function (...a) { const out = _se24.apply(this, a); try { SAMSC.forEach(([id, , ok]) => { if (ok() && !out.includes(id)) out.push(id); }); } catch (e) {} return out; }; } catch (e) {}
  const colorSam = () => { try { syncRewards(); } catch (e) {} setTimeout(() => { location.href = '../?book=sam'; }, 1400); };
  // ---------- Slice B: Passport "Our Garage" page (the last page, after the rinks) ----------
  const LPP = { hi: 'Welcome to our garage, Aspen! This is my cozy home.', lock: 'Meet Sam in the garage, and this page opens!', color: "Let's color pictures of me, Aspen!" };
  try {
    const _pb24 = ppBuild; ppBuild = function (...a) { const out = _pb24.apply(this, a); if (!out.some(p => p.t === 'home')) out.push({ t: 'home', w: 'home', key: 'home:garage', i: out.length, name: 'Our Garage' }); return out; };
    const _ph24 = ppPageHtml; ppPageHtml = function (p, num) { if (!p || p.t !== 'home') return _ph24.call(this, p, num); const s = S24(), met = !!s.met;
      const st = GAMES.map(([id, n]) => `<button class="pp24-g${stkHas(SKST[id]) ? ' got' : ''}" data-g="${id}"${met ? '' : ' disabled'}><img alt="" src="${SART.base}stickers/${SKST[id]}.webp"><b>${n}</b></button>`).join('');
      return `<div class="pp-pg pp24${met ? '' : ' lock'}" data-k="home:garage"><div class="pp-hd"><b>Our Garage</b><small>Home · Sam's cozy corner</small></div>
        <div class="pp24-ph"><img alt="" src="${SART.base}sp24/garage2_sm.webp"><button class="pp24-sam" id="pp24Sam" aria-label="Sam"><img alt="" src="${met && s.bf ? SART.base + 'sp24/bf_pair.webp' : SART.base + 'chars/sam_' + (met ? 'wave' : 'idle') + '.webp'}"></button>${met ? `<span class="pp24-stamp">HOME</span>` : '<span class="pp24-lk">?</span>'}</div>
        <div class="pp24-gs">${st}</div>
        <div class="pp24-row"><button class="pp24-b" data-a="story"${met ? '' : ' disabled'}>Our Story</button><button class="pp24-b c" data-a="color"${met ? '' : ' disabled'}>Color Sam</button><span class="pp24-fl${s.flash ? ' got' : ''}" title="Golden Flashlight"><svg viewBox="0 0 60 40"><path d="M4 14 H34 L44 6 V34 L34 26 H4 Z" fill="${s.flash ? '#ffc21a' : '#c9c3de'}" stroke="#6a5a9a" stroke-width="3" stroke-linejoin="round"/></svg></span></div>
        <div class="pp-foot"><span>${num}</span></div></div>`; };
    const _rp24 = renderPP; renderPP = function (...a) { const r = _rp24.apply(this, a); try { const pg = document.querySelector('#ppBook .pp24'); if (pg) { const met = !!S24().met, sb = $('pp24Sam');
      if (sb) sb.onclick = () => { SND.pop(); try { bounceChr(sb); } catch (e) {} if (!met) { speak(LPP.lock, { ch: 'juniper' }); return; } const s = S24(); speak(FACTS[(s.ppf = ((s.ppf || 0) + 1)) % FACTS.length], { ch: 'sam', who: sb }); save(); };
      pg.querySelectorAll('.pp24-g').forEach(b => b.onclick = () => { SND.tap(); hush(); startActivity(b.dataset.g, 'free'); });
      pg.querySelectorAll('.pp24-b').forEach(b => b.onclick = () => { SND.tap(); hush(); if (b.dataset.a === 'story') spStory(); else { speak(LPP.color, { ch: 'sam', who: sb }); colorSam(); } });
      const fl = pg.querySelector('.pp24-fl'); if (fl) fl.onclick = () => { SND.tap(); speak(S24().flash ? L24.flash : L24.flashNeed, { ch: 'sam', who: sb }); }; } } catch (e) {} return r; };
    const _ps24 = ppSay; ppSay = function (...a) { try { const P = ppBuild(); const i = PPV.pg + (ppSingle() ? 0 : 1); const p = P[i] || P[PPV.pg]; if ((p && p.t === 'home') || (P[PPV.pg] && P[PPV.pg].t === 'home')) { if (S24().met) speak(LPP.hi, { ch: 'sam', who: $('pp24Sam') }); else speak(LPP.lock, { ch: 'juniper' }); return; } } catch (e) {} return _ps24.apply(this, a); };
  } catch (e) {}
  window.SP24 = { state: S24, story: spStory, friends: spFriends, homeIdle, BF, GREET, WINL, peek, homePeek, STORY, FACTS, CLUE };
  try { if ($('home') && $('home').classList.contains('on')) homePeek(); } catch (e) {}
})();
