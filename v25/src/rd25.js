// ---------- v25 (t127u): Rainy Day special edition, Slice 1. A rainy Saturday in Tribeca:
// golf, skating and roller-blading are rained out, so Aspen gears up with Juniper, Teri, Toulouse, Sam and Marcus,
// meets Drizzle, Ripple and Bolt, and plays six early-1st-grade games. Merge-only ST.rd25.
// One-time backup: juniperLearn.pre_rd25. Nothing else in the save is rewritten. ----------
(() => {
  try { if (localStorage.getItem('juniperLearn') && !localStorage.getItem('juniperLearn.pre_rd25')) localStorage.setItem('juniperLearn.pre_rd25', localStorage.getItem('juniperLearn')); } catch (e) {}
  const SZ25 = {"drizzle_idle":[400,520],"drizzle_wave":[400,520],"drizzle_cheer":[397,520],"ripple_idle":[308,520],"ripple_wave":[380,520],"ripple_cheer":[409,520],"bolt_idle":[476,520],"bolt_wave":[520,517],"bolt_cheer":[507,520],"grumble_idle":[520,442]};
  try { Object.assign(SART.SZ, SZ25); } catch (e) {}
  try { const _has = CHARS.has; CHARS.has = n => n === 'drizzle' || n === 'ripple' || n === 'bolt' || n === 'grumble' || _has(n); } catch (e) {}
  const S25 = () => { const d = { met: 0, seen: 0, plays: {}, umbrella: 0 }; ST.rd25 = Object.assign(d, ST.rd25 && typeof ST.rd25 === 'object' && !Array.isArray(ST.rd25) ? ST.rd25 : {}); if (!ST.rd25.plays || typeof ST.rd25.plays !== 'object') ST.rd25.plays = {}; return ST.rd25; };
  const GAMES = [
    ['rd_words', 'Rain Words', 'drizzle'],
    ['rd_lluvia', '«Lluvia»', 'lola'],
    ['rd_drops', 'Raindrops', 'ripple'],
    ['rd_logic', 'Puzzles', 'marcus'],
    ['rd_path', 'Puddle Path', 'bolt'],
    ['rd_calm', 'Calm Breath', 'marcus']
  ];
  try {
    if (!STK_PAGES.some(p => p.id === 'rain')) STK_PAGES.splice(STK_PAGES.findIndex(p => p.id === 'friends'), 0, { id: 'rain', name: 'Rainy Day', short: 'Rain', c1: '#e4f4ff', c2: '#8ec8f0', ic: 'rd_umbrella' });
    STK_DEF.rd_umbrella = ['rain', 'holo', 'Magic Umbrella'];
    if (!STK_IDS.includes('rd_umbrella')) STK_IDS.push('rd_umbrella');
    STK_EARN.rd_umbrella = { t: 'rain' };
  } catch (e) {}
  const HOWU = 'Finish all six Rainy Day starter games to earn the Magic Umbrella!';
  try { const _sh = stkHow; stkHow = function (id) { return id === 'rd_umbrella' ? HOWU : _sh(id); }; } catch (e) {}
  try { if (window.PG23 && PG23.ACT) Object.assign(PG23.ACT, { rd_words: 'sight1', rd_lluvia: 'span1', rd_drops: 'add20', rd_logic: 'odd', rd_path: 'seq', rd_calm: 'ifthen' }); } catch (e) {}

  const STORY = [
    ['juniper', 'Aspen! Today we were going to golf, skate, and roller-blade!'],
    ['teri', 'Look at that sky, Aspen! It is a rainy day in Tribeca!'],
    ['toulouse', 'Oh dear. The park is all puddles. What a soaking Saturday.'],
    ['sam', 'You can dry off in my garage any time, Aspen! I like rainy window-watching!', 'wave'],
    ['marcus', 'Patience, Aspen. We cannot stop the rain. We can still choose our boots, and have a wonderful day.'],
    ['juniper', 'Yes! Meet our rainy-day friends. They have games and kind ideas for us.'],
    ['drizzle', "Hi, Aspen! I'm Drizzle. I help with letters, words, and rainy stories.", 'wave'],
    ['ripple', "I'm Ripple the otter! Let's count the raindrops together!", 'cheer'],
    ['bolt', "Beep! I'm Bolt. I can show you how to give a little robot a path around the puddles!", 'wave'],
    ['grumble', 'Hmm. So much noise down there…', 'idle'],
    ['juniper', "That soft rumble is just a cloudy friend. We'll say hello when we're ready. Let's play!"]
  ];
  const L25 = {
    tile: 'A rainy day in the park!',
    hub: 'Welcome to our rainy day, Aspen! Pick a game, or hear our story.',
    story: 'The Day the Sky Went Gray',
    done: 'You did it, Aspen! You earned the Magic Umbrella!',
    more: 'A few games are still waiting, Aspen! Come finish the set!',
    umb: 'Your Magic Umbrella is ready, Aspen. It keeps you cozy, and it only shines on clues, never on answers.'
  };

  function storyArt(c, pose) {
    if (c === 'juniper') return juniperSvg(ST.outfit, 'wave');
    return CHARS.svg(c, { pose: pose || 'idle' });
  }
  function rdStory(then) {
    const L = $('story'); if (!L) return; const lines = STORY; let i = 0; S25().seen = 1; save();
    L.className = 'story on w-rd25' + (ST.voice !== false ? ' vo23' : '');
    L.style.backgroundImage = `linear-gradient(180deg,rgba(255,255,255,.12),rgba(255,255,255,0) 45%,rgba(20,40,70,.28)),url(${SART.base}rd25/park.webp)`;
    L.style.backgroundSize = 'cover'; L.style.backgroundPosition = 'center';
    L.innerHTML = `<div class="st-card"><div class="st-title">${L25.story}</div><div class="st-stage"><div class="st-a alive" id="stA"></div><div class="st-b alive" id="stB"></div></div><div class="st-bub" id="stBub"></div><div class="st-dots">${lines.map((_, k) => `<i data-k="${k}"></i>`).join('')}</div><button class="st-next" id="stNext" aria-label="Next">${ICON.next}</button></div>`;
    const cur = { a: 'juniper', b: 'teri', last: '' };
    const put = (el, c, pose) => { el.innerHTML = storyArt(c, pose); el.classList.toggle('jun', c === 'juniper'); };
    put($('stA'), 'juniper'); put($('stB'), 'teri');
    const step = () => { if (i >= lines.length) { hush(); L.className = 'story'; L.style.backgroundImage = ''; storyDone(then); return; }
      const [c, t, pose] = lines[i]; let el = c === cur.a ? $('stA') : c === cur.b ? $('stB') : null;
      if (!el) { const useA = cur.last === 'b'; el = useA ? $('stA') : $('stB'); cur[useA ? 'a' : 'b'] = c; }
      put(el, c, pose); el.dataset.c = c; cur.last = el === $('stA') ? 'a' : 'b';
      [$('stA'), $('stB')].forEach(x => x.classList.toggle('dim', x !== el));
      L.querySelectorAll('.st-dots i').forEach((d, k) => d.classList.toggle('on', k <= i));
      $('stBub').innerHTML = shown(t); $('stBub').className = 'st-bub on ' + (el === $('stA') ? 'l' : 'r'); bounceChr(el); const my = ++i;
      speak(t, { who: el, ch: c, onend: () => { if (i === my && L.classList.contains('on')) setTimeout(() => { if (i === my) step(); }, 700); } }); };
    $('stA').dataset.c = 'juniper'; $('stB').dataset.c = 'teri';
    $('stNext').onclick = e => { e.stopPropagation(); SND.tick(); step(); }; step();
  }
  function storyDone(then) { const s = S25(); s.met = 1; save(); openHub(); if (then) then(); }

  function tile() {
    const tiles = document.querySelector('#home .tiles'); if (!tiles) return;
    let b = $('tRain');
    if (!b) {
      b = h('button', 'tile t-rain', `<span class="rdbadge">Special</span><span class="tic" id="tRainIc"></span><b>Rainy Day</b><small id="tRainSub"></small>`);
      b.id = 'tRain'; b.setAttribute('aria-label', 'Rainy Day special edition');
      const after = $('tGarden') || $('tSkate') || $('tPass');
      tiles.insertBefore(b, after ? after.nextSibling : tiles.firstChild);
      b.onclick = () => { SND.tap(); const s = S25(); if (!s.met) rdStory(); else openHub(); };
    }
    const ic = $('tRainIc'); if (ic) ic.innerHTML = `<img class="artui rd-a" src="${SART.base}chars/aspen_wave.webp" alt=""><img class="artui rd-d" src="${SART.base}chars/drizzle_wave.webp" alt="">`;
    const n = doneCount(), t = GAMES.length, sub = $('tRainSub');
    if (sub) sub.textContent = n >= t ? 'Magic Umbrella earned!' : n ? `${n} of ${t} rainy games` : 'Puddles in the Park';
  }
  function doneCount() { const s = S25(); return GAMES.filter(([id]) => s.plays[id] || (ST.plays && ST.plays[id])).length; }

  function hubScreen() {
    let H = $('rdhub'); if (H) return H;
    H = h('div', 'screen rdhub'); H.id = 'rdhub';
    H.innerHTML = `<div class="topbar"><button class="tb" id="rdHome" aria-label="Home">${ICON.home}</button><div class="hdr">Rainy Day</div><div class="starcount" id="rdStars"></div></div>
      <div class="rd-wrap"><div class="rd-hero" id="rdHero"></div><div class="rd-panel">
        <div class="rd-h">Rainy Day</div><div class="rd-sub" id="rdSub"></div>
        <div class="rd-btns" id="rdBtns"></div>
        <div class="rd-umb" id="rdUmb"></div>
      </div></div>`;
    document.body.appendChild(H);
    $('rdHome').onclick = () => { SND.tap(); goHome(); };
    return H;
  }
  function openHub() {
    S25(); hubScreen(); setStars(); show('rdhub');
    $('rdHero').style.backgroundImage = `url(${SART.base}rd25/park.webp)`;
    const s = S25(), n = doneCount();
    $('rdSub').textContent = n >= GAMES.length ? 'You earned the Magic Umbrella!' : n ? `${n} of ${GAMES.length} games done. Keep going!` : 'A rainy Saturday in Tribeca. Pick a game, or hear our story.';
    $('rdBtns').innerHTML = `<button class="rd-b story" data-k="story"><img alt="" src="${SART.base}chars/juniper_wave.webp"><b>Our Story</b></button>` +
      GAMES.map(([id, name, who]) => `<button class="rd-b${s.plays[id] ? ' got' : ''}" data-k="${id}"><img alt="" src="${SART.base}chars/${who}_${s.plays[id] ? 'cheer' : 'wave'}.webp"><b>${name}</b>${s.plays[id] ? '<i>★</i>' : ''}</button>`).join('');
    $('rdUmb').innerHTML = `<img alt="" src="${SART.base}stickers/rd_umbrella.webp"><b>${s.umbrella || stkHas('rd_umbrella') ? 'Magic Umbrella' : 'Finish all six games'}</b>`;
    $('rdUmb').className = 'rd-umb' + (s.umbrella || stkHas('rd_umbrella') ? ' got' : '');
    $('rdBtns').querySelectorAll('.rd-b').forEach(b => b.onclick = () => { SND.tap(); const k = b.dataset.k; if (k === 'story') rdStory(); else startActivity(k, 'free'); });
    $('rdUmb').onclick = () => { SND.tap(); speak(s.umbrella || stkHas('rd_umbrella') ? L25.umb : L25.more, { ch: 'drizzle' }); };
    speak(L25.hub, { ch: 'drizzle' });
  }

  const _fi25 = finish; finish = function (...a) {
    let id = null; try { if (RUN && RUN.id) id = RUN.id; } catch (e) {}
    const r = _fi25.apply(this, a);
    try {
      if (id && /^rd_/.test(id)) {
        const s = S25(); s.plays[id] = 1; save();
        if (!s.umbrella && GAMES.every(([g]) => s.plays[g])) {
          s.umbrella = 1; save();
          if (stkAward('rd_umbrella')) { try { setTimeout(() => { try { stkReveal(); } catch (e) {} speak(L25.done, { ch: 'drizzle' }); }, 600); } catch (e) {} }
        }
      }
    } catch (e) {}
    return r;
  };
  const _sa25 = startActivity;
  startActivity = function (id, mode = 'free', ctx = {}) {
    const r = _sa25.apply(this, arguments);
    try { if (id && /^rd_/.test(id) && (!mode || mode === 'free')) backTo = 'rdhub'; } catch (e) {}
    return r;
  };
  const _gb25 = goBack;
  goBack = function (...a) { if (backTo === 'rdhub') { openHub(); return; } return _gb25.apply(this, a); };
  const _gh25 = goHome; goHome = function (...a) { const r = _gh25.apply(this, a); try { tile(); } catch (e) {} return r; };
  const _sh25 = show; show = function (id, ...rest) { const r = _sh25.call(this, id, ...rest); if (id === 'home') try { tile(); } catch (e) {} return r; };

  const lines25 = add => {
    STORY.forEach(([c, t]) => add(t, c));
    Object.values(L25).forEach(t => add(t, 'drizzle'));
    add(HOWU);
    add('Rainy Day!');
    try {
      const Z = window.RD25; if (!Z) return;
      // harvest a generous set of generated lines
      const ids = ['rd_words', 'rd_lluvia', 'rd_drops', 'rd_logic', 'rd_path', 'rd_calm'];
      ids.forEach(id => { const a = CONTENT.BY[id]; if (!a) return; for (let s = 1; s <= 80; s++) { try { CONTENT.setSeed(s * 97 + id.length); (CONTENT.makeItems(a) || []).forEach(it => { if (it.say) add(it.say, a.who); if (it.hint) { add(it.hint, 'marcus'); } }); } catch (e) {} } });
    } catch (e) {}
  };
  { const _x = typeof extraVoLines === 'function' ? extraVoLines : function () {}; extraVoLines = function (add, gen) { _x(add, gen); lines25(add); }; }

  window.RD25W = { state: S25, story: rdStory, openHub, tile, GAMES, STORY, L25 };
  try { if ($('home') && $('home').classList.contains('on')) tile(); } catch (e) {}
})();
