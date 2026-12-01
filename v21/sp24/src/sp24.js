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
  const IMG = p => `${SART.base}chars/sam_${p}.webp`;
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
  function spStory(then) {
    const L = $('story'); if (!L) return; const lines = STORY; let i = 0; S24().seen = 1; save();
    L.className = 'story on w-sp24' + (ST.voice !== false ? ' vo23' : '');
    L.style.backgroundImage = `linear-gradient(180deg,rgba(255,255,255,.10),rgba(255,255,255,0) 40%,rgba(255,255,255,.45)),url(${SART.base}sp24/garage.webp)`;
    L.style.backgroundSize = 'cover'; L.style.backgroundPosition = 'center';
    L.innerHTML = `<div class="st-card"><div class="st-title">The Shy Friend in the Garage</div><div class="st-stage"><div class="st-a alive" id="stA"></div><div class="st-b alive" id="stB"></div></div><div class="st-bub" id="stBub"></div><div class="st-dots">${lines.map((_, k) => `<i data-k="${k}"></i>`).join('')}</div><button class="bigbtn go st-next" id="stNext">${ICON.next}</button></div>`;
    const cur = { a: 'juniper', b: 'scramble', last: '' };
    const put = (el, c, pose) => { el.innerHTML = storyArt(c, pose); el.classList.toggle('jun', c === 'juniper'); el.classList.toggle('sp-sock', c === 'sam'); };
    put($('stA'), 'juniper'); put($('stB'), 'scramble');
    const step = () => { if (i >= lines.length) { hush(); L.className = 'story'; L.style.backgroundImage = ''; finish(then); return; }
      const [c, t, pose] = lines[i]; let el = c === cur.a ? $('stA') : c === cur.b ? $('stB') : null;
      if (!el) { const useA = cur.last === 'b'; el = useA ? $('stA') : $('stB'); cur[useA ? 'a' : 'b'] = c; }
      if (c === 'sam' || !el.innerHTML) put(el, c, pose); else if (el.dataset.c !== c) put(el, c, pose); el.dataset.c = c;
      cur.last = el === $('stA') ? 'a' : 'b'; [$('stA'), $('stB')].forEach(x => x.classList.toggle('dim', x !== el));
      L.querySelectorAll('.st-dots i').forEach((d, k) => d.classList.toggle('on', k <= i));
      $('stBub').innerHTML = shown(t); $('stBub').className = 'st-bub on ' + (el === $('stA') ? 'l' : 'r'); bounceChr(el); const my = ++i;
      speak(t, { who: el, ch: c, onend: () => { if (i === my && L.classList.contains('on')) setTimeout(() => { if (i === my) step(); }, 700); } }); };
    $('stA').dataset.c = 'juniper'; $('stB').dataset.c = 'scramble';
    $('stNext').onclick = e => { e.stopPropagation(); SND.tick(); step(); }; step(); }
  function finish(then) { const s = S24(); const first = !s.met; s.met = 1; save();
    if (first && stkAward('c_sam')) { try { stkReveal(() => { homePeek(); if (then) then(); }); } catch (e) { if (then) then(); } } else { homePeek(); if (then) then(); } }
  // ---------- home: Sam peeks out of the corner ----------
  function homePeek() { const H = $('home'); if (!H) return; let b = $('spHome'); const s = S24();
    if (!b) { b = h('div', 'sp-home'); b.id = 'spHome'; b.innerHTML = `<button class="sp-hb" id="spHomeB" aria-label="Sam the spider"><img alt="" src="${IMG('think')}"></button><button class="sp-book" id="spBook" aria-label="Sam's story"><svg viewBox="0 0 24 24"><path d="M3 5c3-1.4 6-1.4 9 .6 3-2 6-2 9-.6v14c-3-1.4-6-1.4-9 .6-3-2-6-2-9-.6z" fill="#fff" stroke="#7a5cc4" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 5.6v14" stroke="#7a5cc4" stroke-width="1.8"/></svg></button>`; (H.querySelector('.homefoxwrap') || H).appendChild(b);
      $('spHomeB').onclick = () => { SND.pop(); const s2 = S24(); if (!s2.met) { spStory(); return; } bounceChr($('spHomeB')); const t = FACTS[(s2.tip++) % FACTS.length]; save(); speak(t, { who: $('spHomeB'), ch: 'sam' }); };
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
  const _sa24 = startActivity; startActivity = function (...a) { const r = _sa24.apply(this, a); try { helpBtn(); const b = $('spHelp'); if (b) b.style.display = S24().met && RUN && RUN.mode !== 'boss' ? '' : 'none'; const k = $('spPeek'); if (k) k.classList.remove('on'); } catch (e) {} return r; };
  // a little wiggle after a second miss, so she knows Sam can help (he never says the answer)
  const _wr24 = wrong; wrong = function (...a) { const r = _wr24.apply(this, a); try { if (RUN && RUN.mode !== 'boss' && S24().met) { RUN.sp24m = (RUN.sp24m || 0) + 1; if (RUN.sp24m === 2) { const b = $('spHelp'); if (b) { b.classList.remove('wig'); void b.offsetWidth; b.classList.add('wig'); } } } } catch (e) {} return r; };
  // ---------- voice lines ----------
  const lines24 = add => { STORY.forEach(([c, t]) => add(t, c)); FACTS.forEach(t => add(t, 'sam')); add(HOW24); Object.values(CLUE).forEach(L => L.forEach(t => add(t, 'sam'))); };
  { const _x = typeof extraVoLines === 'function' ? extraVoLines : function () {}; extraVoLines = function (add, gen) { _x(add, gen); lines24(add); }; }
  window.SP24 = { state: S24, story: spStory, peek, homePeek, STORY, FACTS, CLUE };
  try { if ($('home') && $('home').classList.contains('on')) homePeek(); } catch (e) {}
})();
