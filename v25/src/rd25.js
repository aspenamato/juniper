// ---------- v25 (t127u): Rainy Day special edition, Slice 1. A rainy Saturday in Tribeca:
// golf, skating and roller-blading are rained out, so Aspen gears up with Juniper, Teri, Toulouse, Sam and Marcus,
// Puerto Rico rework (t130u/t131u): Isa la Iguana, Flor the flamboyán, Grumble, Sam, Coquí; rain gear; San Juan. Merge-only ST.rd25.
// One-time backup: juniperLearn.pre_rd25. Nothing else in the save is rewritten. ----------
(() => {
  try { if (localStorage.getItem('juniperLearn') && !localStorage.getItem('juniperLearn.pre_rd25')) localStorage.setItem('juniperLearn.pre_rd25', localStorage.getItem('juniperLearn')); } catch (e) {}
  const SZ25 = {"grumble_idle":[520,442],"grumble_listen":[505,442],"grumble_cheer":[459,442],"isa_idle":[316,520],"isa_wave":[363,520],"isa_cheer":[392,520],"flor_idle":[419,520],"flor_wave":[419,520],"flor_cheer":[410,520],"juniper_rain":[330,520],"aspen_rain":[262,520]};
  try { Object.assign(SART.SZ, SZ25); } catch (e) {}
  try { const _has = CHARS.has; CHARS.has = n => n === 'isa' || n === 'flor' || n === 'grumble' || _has(n); } catch (e) {}
  const S25 = () => { const d = { met: 0, seen: 0, plays: {}, umbrella: 0, lightning: 0, trapper: 0, sung: 0, sungWin: 0, places: {}, boss: 0, trophy: 0 }; ST.rd25 = Object.assign(d, ST.rd25 && typeof ST.rd25 === 'object' && !Array.isArray(ST.rd25) ? ST.rd25 : {}); if (!ST.rd25.plays || typeof ST.rd25.plays !== 'object') ST.rd25.plays = {}; return ST.rd25; };
  const GAMES = [
    ['rd_words', 'Rain Words', 'isa'],
    ['rd_lluvia', '«Lluvia»', 'coqui'],
    ['rd_drops', 'Raindrops', 'isa'],
    ['rd_logic', 'Puzzles', 'marcus'],
    ['rd_path', 'Puddle Path', 'sam'],
    ['rd_calm', 'Calm Breath', 'marcus']
  ];
  // Fast Math (Isa + Marcus) is live. PR place stories ship this slice with Isa / Coquí / Sam.
  const FAST = [
    ['rd_fast', 'Lightning Math', 'isa'],
    ['rd_trap', 'Spot the Trap', 'marcus']
  ];
  const PLACES = [
    { id: 'gar', act: 'rd_gar', title: "Sam's Garage", bg: 'rd25/garage.webp', who: 'sam',
      lines: [
        ['juniper', "The rain is really coming down, Aspen! Let's dry off in Sam's garage."],
        ['sam', 'Come in, come in! This is my cozy nook. You can watch the rain from the window!', 'wave'],
        ['isa', 'Count the boots and skates with me if you like, Aspen. Soft and slow.', 'wave'],
        ['sam', 'A little garage friend just needs a kind hello. We are always gentle here.']
      ]},
    { id: 'osj', act: 'rd_osj', title: 'Old San Juan', bg: 'rd25/osj.webp', who: 'coqui',
      lines: [
        ['juniper', 'Old San Juan is shining in the rain, Aspen! Look at the blue streets!'],
        ['coqui', '«Buenos días», Aspen! The cobblestones look like a blue river.', 'wave'],
        ['nicolo', 'A rainy cocoa tastes even better here, Aspen! «Por favor», come sit.'],
        ['isa', 'Colorful houses, a warm café, and a little Spanish practice. Poco a poco.', 'wave']
      ]},
    { id: 'yunque', act: 'rd_yunque', title: 'El Yunque', bg: 'rd25/yunque.webp', who: 'coqui',
      lines: [
        ['juniper', 'El Yunque is a rainforest, Aspen. Listen — the trees are singing in the rain!'],
        ['coqui', 'That song is my family! «Coquí», «coquí». We are gentle in their forest.', 'wave'],
        ['flor', 'The forest is a choir today, Aspen. Sing with the rain!', 'wave'],
        ['isa', 'Step gently, Aspen. Every little frog and leaf is a friend.', 'wave']
      ]},
    { id: 'golf', act: 'rd_golf', title: 'Dorado Golf', bg: 'rd25/golf.webp', who: 'isa',
      lines: [
        ['juniper', 'Golf at Dorado can still be wonderful, Aspen. Those puddles are just water hazards!', 'golf'],
        ['isa', 'Par is the number on the card. Count your strokes with patience.', 'wave'],
        ['marcus', 'Patience, Aspen. We cannot stop the rain. We can still play the hole we are on.'],
        ['isa', 'Add the scores, and we will see how the card looks.', 'cheer']
      ]},
    { id: 'bald', act: 'rd_bald', title: 'Baldwin Recess', bg: 'rd25/baldwin.webp', who: 'marcus',
      lines: [
        ['juniper', 'Indoor recess at Baldwin, Aspen! Your friends came in from the rain, raincoats and all.'],
        ['valentina', "We're in, Aspen! Rain boots on, and we can still play together!"],
        ['sofia', 'I like the yellow raincoat, Aspen. The rain can stay outside!'],
        ['marcus', 'Patience, Aspen. If the field is wet, then we play inside.']
      ]},
    { id: 'blades', act: 'rd_blade', title: 'Seaside Blades', bg: 'rd25/blades.webp', who: 'sam',
      lines: [
        ['juniper', 'The seaside path is drying, Aspen! Helmets on, strap under the chin.', 'blades'],
        ['sam', "I'll watch for puddles, Aspen. Go around the wet squares!", 'wave'],
        ['isa', 'Ready when you are. Safety first, then we glide.', 'wave'],
        ['juniper', 'The helmet stays on the whole time, Aspen. Here we go!', 'blades']
      ]},
    { id: 'rink', act: 'rd_rink', title: 'The Rink', bg: 'rd25/rink.webp', who: 'isa',
      lines: [
        ['juniper', 'A rainy day is a perfect rink day, Aspen! Helmet on, strap under the chin.', 'skate'],
        ['isa', 'Skip-count the laps by fives, and glide, stop, glide.', 'wave'],
        ['marcus', 'Patience, Aspen. One safe step at a time.'],
        ['juniper', 'The strap stays under my chin too, Aspen. See you on the ice!', 'skate']
      ]}
  ];
  try {
    if (!STK_PAGES.some(p => p.id === 'rain')) STK_PAGES.splice(STK_PAGES.findIndex(p => p.id === 'friends'), 0, { id: 'rain', name: 'Rainy Day', short: 'Rain', c1: '#e4f4ff', c2: '#8ec8f0', ic: 'rd_umbrella' });
    STK_DEF.rd_umbrella = ['rain', 'holo', 'Magic Umbrella'];
    STK_DEF.rd_lightning = ['rain', 'holo', 'Lightning Math'];
    STK_DEF.rd_trapper = ['rain', 'holo', 'Trap Spotter'];
    STK_DEF.rd_sing = ['rain', 'holo', 'Sing-Along'];
    STK_DEF.rd_trophy = ['rain', 'gold', 'Rainbow Trophy'];
    ['rd_umbrella','rd_lightning','rd_trapper','rd_sing','rd_trophy'].forEach(id => { if (!STK_IDS.includes(id)) STK_IDS.push(id); STK_EARN[id] = { t: 'rain' }; });
  } catch (e) {}
  const HOWU = 'Finish all six Rainy Day starter games to earn the Magic Umbrella!';
  const HOWL = "Finish Isa's Lightning Math to earn the Lightning Math sticker!";
  const HOWT = 'Finish Spot the Trap with Marcus to earn the Trap Spotter sticker!';
  const HOWS = 'Sing along with Flor to earn the Sing-Along sticker!';
  const HOWB = 'Help Grumble feel less lonely to earn the Rainbow Trophy!';
  try { const _sh = stkHow; const HOW = { rd_umbrella: HOWU, rd_lightning: HOWL, rd_trapper: HOWT, rd_sing: HOWS, rd_trophy: HOWB }; stkHow = function (id) { return HOW[id] || _sh(id); }; } catch (e) {}
  try { if (window.PG23 && PG23.ACT) Object.assign(PG23.ACT, { rd_words: 'sight1', rd_lluvia: 'span1', rd_drops: 'add20', rd_logic: 'odd', rd_path: 'seq', rd_calm: 'ifthen', rd_fast: 'add20', rd_trap: 'ifthen', rd_gar: 'add20', rd_osj: 'span1', rd_yunque: 'span1', rd_golf: 'add20', rd_bald: 'ifthen', rd_blade: 'seq', rd_rink: 'seq' }); } catch (e) {}

  const STORY = [
    ['juniper', 'Aspen! Today we were going to golf, skate, and roller-blade!'],
    ['juniper', 'Look at that sky, Aspen! A big warm rain is falling over San Juan!'],
    ['teri', "I'm right here, Aspen! Let's put on our raincoats and have a cozy day."],
    ['toulouse', 'Oh dear. The yard is all puddles. What a soaking Saturday in Puerto Rico.'],
    ['sam', 'You can dry off in my garage any time, Aspen! I love rainy window-watching!', 'wave'],
    ['marcus', 'Patience, Aspen. We cannot stop the rain. We can still put on our boots, and have a wonderful day.'],
    ['juniper', "Rain hats on! I've got my little coat, and you've got your pink one. Let's meet our rainy-day friends."],
    ['isa', "«¡Hola, Aspen!» I'm Isa la Iguana. I'll be your guide today, poco a poco, through the rain.", 'wave'],
    ['coqui', "Co-quí! «¡Hola, Aspen!» I'll help with Spanish words, like lluvia and botas!", 'wave'],
    ['flor', "I'm Flor the flamboyán! Rain, rain, over San Juan — come sing along, Aspen!", 'cheer'],
    ['grumble', 'Hmm. So much noise down there…', 'idle'],
    ['juniper', "That soft rumble is just a cloudy friend over the hills. We'll say hello when we're ready. Let's play!"]
  ];
  const L25 = {
    tile: 'A rainy day in San Juan!',
    hub: 'Welcome to our rainy day in Puerto Rico, Aspen! Pick a game, or hear our story.',
    story: 'A Rainy Day in San Juan',
    done: 'You did it, Aspen! You earned the Magic Umbrella!',
    more: 'A few games are still waiting, Aspen! Come finish the set!',
    umb: 'Your Magic Umbrella is ready, Aspen. It keeps you cozy, and it only shines on clues, never on answers.',
    lit: 'You did it, Aspen! You earned the Lightning Math sticker!',
    trp: 'You did it, Aspen! You earned the Trap Spotter sticker!',
    singInvite: 'Come sing with me, Aspen! I have five little songs for us.',
    singDone: 'You sang with me, Aspen! You earned the Sing-Along sticker!',
    lock: 'The Magic Umbrella comes first, Aspen! Finish all six Rainy Day starter games, then we can visit Grumble.',
    trophy: 'You did it, Aspen! You earned the Rainbow Trophy! Grumble is our friend now.',
    tileWin: 'A rainbow over San Juan!'
  };
  const SONG_COUNT = 'Two, four, six, eight, ten, five, ten, fifteen, ten, twenty, thirty, sing along, Aspen!';
  const SONG_PHONICS = 'A, E, I, O, U, the vowels sing with you, sing along, Aspen!';
  const SONG_SPANISH = 'Lluvia, paraguas, botas, rain, umbrella, boots, sing along, Aspen!';
  const SONG_WIN = 'You did it, Aspen, bravo, bravo, sing along!';
  const SONG_LULLABY = 'Breathe in, breathe out, the thunder is just a friend, rest now, Aspen.';
  const SING_LINES = [
    ['flor', L25.singInvite, 'wave'],
    ['flor', SONG_COUNT, 'cheer'],
    ['flor', SONG_PHONICS, 'wave'],
    ['flor', SONG_SPANISH, 'cheer'],
    ['flor', SONG_WIN, 'cheer'],
    ['flor', SONG_LULLABY, 'idle']
  ];

  let storyGen = 0;
  function hushFx() {
    try { const r = $('reveal'); if (r) r.className = 'reveal'; } catch (e) {}
    try { ['cele','pgCele','infoov','intro'].forEach(id => { const el = $(id); if (el) el.classList.remove('on'); }); } catch (e) {}
    try { document.querySelectorAll('.stkrev').forEach(e => e.remove()); } catch (e) {}
    try { const h = $('fxHost'); if (h) h.innerHTML = ''; } catch (e) {}
  }
  function storyArt(c, pose) {
    pose = pose || 'idle';
    if (c === 'juniper') {
      if (pose === 'skate') return juniperArt({ head: 'helmet', feet: 'skates' }, 'pose-wave');
      if (pose === 'blades') return juniperArt({ head: 'helmet', feet: 'blades' }, 'pose-wave');
      if (pose === 'golf') return `<img class="artui" alt="" src="${SART.base}chars/juniper_golf.webp">`;
      return `<img class="artui" alt="" src="${SART.base}chars/juniper_rain.webp">`;
    }
    if (c === 'aspen') return `<img class="artui" alt="" src="${SART.base}chars/aspen_rain.webp">`;
    if (c === 'grumble') {
      const gp = (pose === 'listen' || pose === 'cheer') ? pose : 'idle';
      return `<img class="artui" alt="" src="${SART.base}chars/grumble_${gp}.webp">`;
    }
    return CHARS.svg(c, { pose: pose });
  }
  function playLines(title, bg, lines, then) {
    hushFx();
    try { const H = $('rdhub'); if (H) H.classList.remove('on'); } catch (e) {}
    try { const B = $('rdboss'); if (B) B.classList.remove('on'); } catch (e) {}
    const L = $('story'); if (!L) return; let i = 0; const gen = ++storyGen;
    L.className = 'story on w-rd25' + (ST.voice !== false ? ' vo23' : '');
    L.style.backgroundImage = `linear-gradient(180deg,rgba(255,255,255,.12),rgba(255,255,255,0) 45%,rgba(20,40,70,.28)),url(${SART.base}${bg})`;
    L.style.backgroundSize = 'cover'; L.style.backgroundPosition = 'center';
    L.innerHTML = `<div class="st-card"><div class="st-title">${title}</div><div class="st-stage"><div class="st-a alive" id="stA"></div><div class="st-b alive" id="stB"></div></div><div class="st-bub" id="stBub"></div><div class="st-dots">${lines.map((_, k) => `<i data-k="${k}"></i>`).join('')}</div><button class="st-next" id="stNext" aria-label="Next">${ICON.next}</button></div>`;
    const cur = { a: lines[0][0], b: (lines[1] && lines[1][0] !== lines[0][0]) ? lines[1][0] : (lines[2] ? lines[2][0] : 'juniper'), last: '' };
    const put = (el, c, pose) => { el.innerHTML = storyArt(c, pose); el.classList.toggle('jun', c === 'juniper'); el.dataset.c = c; };
    put($('stA'), cur.a, 'wave'); put($('stB'), cur.b, 'idle');
    const step = () => { if (gen !== storyGen) return; if (i >= lines.length) { hush(); L.className = 'story'; L.style.backgroundImage = ''; if (then) then(); return; }
      const [c, t, pose] = lines[i]; let el = c === cur.a ? $('stA') : c === cur.b ? $('stB') : null;
      if (!el) { const useA = cur.last === 'b'; el = useA ? $('stA') : $('stB'); cur[useA ? 'a' : 'b'] = c; }
      put(el, c, pose); cur.last = el === $('stA') ? 'a' : 'b';
      try { const stg = L.querySelector('.st-stage'); if (stg) stg.classList.toggle('grumble-on', c === 'grumble'); } catch (e) {}
      [$('stA'), $('stB')].forEach(x => x.classList.toggle('dim', x !== el));
      L.querySelectorAll('.st-dots i').forEach((d, k) => d.classList.toggle('on', k <= i));
      $('stBub').innerHTML = shown(t); $('stBub').className = 'st-bub on ' + (el === $('stA') ? 'l' : 'r'); bounceChr(el); const my = ++i;
      speak(t, { who: el, ch: c, onend: () => { if (gen !== storyGen) return; if (i === my && L.classList.contains('on')) setTimeout(() => { if (i === my && gen === storyGen) step(); }, 700); } }); };
    $('stNext').onclick = e => { e.stopPropagation(); SND.tick(); if (gen === storyGen) step(); }; step();
  }
  function rdStory(then) { S25().seen = 1; save(); playLines(L25.story, 'rd25/pr_home.webp', STORY, () => storyDone(then)); }
  function openPlace(pl) {
    const s = S25(); s.places = s.places || {};
    const go = () => { s.places[pl.id] = 1; save(); startActivity(pl.act, 'free'); };
    playLines(pl.title, pl.bg, pl.lines, go);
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
    const ic = $('tRainIc'); if (ic) ic.innerHTML = `<img class="artui rd-a" src="${SART.base}chars/aspen_rain.webp" alt=""><img class="artui rd-d" src="${SART.base}chars/isa_wave.webp" alt="">`;
    const n = doneCount(), t = GAMES.length, sub = $('tRainSub');
    if (sub) { const s2 = S25(); sub.textContent = (s2.trophy || (typeof stkHas === 'function' && stkHas('rd_trophy'))) ? L25.tileWin : n >= t ? 'Magic Umbrella earned!' : n ? `${n} of ${t} rainy games` : 'Rainy Day in San Juan'; }
  }
  function doneCount() { const s = S25(); return GAMES.filter(([id]) => s.plays[id] || (ST.plays && ST.plays[id])).length; }

  function hubScreen() {
    let H = $('rdhub'); if (H) return H;
    H = h('div', 'screen rdhub'); H.id = 'rdhub';
    H.innerHTML = `<div class="topbar"><button class="tb" id="rdHome" aria-label="Home">${ICON.home}</button><div class="hdr">Rainy Day</div><div class="starcount" id="rdStars"></div></div>
      <div class="rd-wrap"><div class="rd-hero" id="rdHero"></div><div class="rd-panel">
        <div class="rd-h">Rainy Day</div><div class="rd-sub" id="rdSub"></div>
        <div class="rd-umb" id="rdUmb"></div>
        <div class="rd-btns" id="rdBtns"></div>
      </div></div>`;
    document.body.appendChild(H);
    $('rdHome').onclick = () => { SND.tap(); goHome(); };
    return H;
  }
  function openSing() {
    playLines('Sing with Flor', 'rd25/pr_home.webp', SING_LINES, () => {
      const s = S25();
      const first = !s.sung;
      s.sung = 1; save();
      try { stkAward('rd_sing'); } catch (e) {}
      openHub({ quiet: true });
      if (first) {
        try { setTimeout(() => { try { stkReveal(); } catch (e) {} speak(L25.singDone, { ch: 'flor' }); }, 700); } catch (e) {}
      } else {
        try { speak(L25.hub, { ch: 'isa' }); } catch (e) {}
      }
    });
  }
  function openHub(opts) {
    storyGen++; try { const L = $('story'); if (L) { L.className = 'story'; L.style.backgroundImage = ''; } hush(); } catch (e) {}
    hushFx(); S25(); hubScreen(); setStars(); show('rdhub');
    $('rdHero').style.backgroundImage = `url(${SART.base}rd25/pr_home.webp)`;
    const s = S25(), n = doneCount();
    $('rdSub').textContent = n >= GAMES.length ? 'You earned the Magic Umbrella!' : n ? `${n} of ${GAMES.length} games done. Keep going!` : 'A rainy Saturday in San Juan. Pick a game, or hear our story.';
    const btn = (id, name, who) => `<button class="rd-b${s.plays[id] ? ' got' : ''}" data-k="${id}"><img alt="" src="${SART.base}chars/${who}_${s.plays[id] ? 'cheer' : 'wave'}.webp"><b>${name}</b>${s.plays[id] ? '<i>★</i>' : ''}</button>`;
    const gotSing = s.sung || stkHas('rd_sing');
    const gotTrophy = !!(s.trophy || stkHas('rd_trophy'));
    const lockedBoss = !bossUnlocked();
    $('rdBtns').innerHTML =
      `<button class="rd-b story" data-k="story"><img alt="" src="${SART.base}chars/juniper_rain.webp"><b>Our Story</b></button>` +
      GAMES.map(([id, name, who]) => btn(id, name, who)).join('') +
      `<div class="rd-sec">Sing with Flor</div>` +
      `<button class="rd-b${gotSing ? ' got' : ''}" data-k="sing"><img alt="" src="${SART.base}chars/flor_${gotSing ? 'cheer' : 'wave'}.webp"><b>Sing with Flor</b>${gotSing ? '<i>★</i>' : ''}</button>` +
      `<div class="rd-sec">Fast Math</div>` +
      FAST.map(([id, name, who]) => btn(id, name, who)).join('') +
      `<div class="rd-sec">Around Puerto Rico</div>` +
      `<div class="rd-places">` +
      PLACES.map(pl => {
        const got = !!(s.plays[pl.act] || (s.places && s.places[pl.id]));
        return `<button class="rd-b place${got ? ' got' : ''}" data-k="${pl.act}"><img class="scene" alt="" src="${SART.base}${pl.bg}"><b>${pl.title}</b>${got ? '<i>★</i>' : ''}</button>`;
      }).join('') +
      `</div>` +
      `<div class="rd-sec">Grumble the Cloud</div>` +
      `<button class="rd-b boss${gotTrophy ? ' got' : ''}${lockedBoss ? ' locked' : ''}" data-k="boss"><img alt="" src="${SART.base}chars/grumble_${gotTrophy ? 'cheer' : 'idle'}.webp"><b>${gotTrophy ? "Grumble's Rainbow" : (lockedBoss ? 'Grumble (locked)' : 'Visit Grumble')}</b>${gotTrophy ? '<i>★</i>' : ''}</button>`;
    const stk = (id, key, on, off) => {
      const got = (key === 'umb' ? s.umbrella : s[key]) || stkHas(id);
      return `<div class="rd-umb${got ? ' got' : ''}" data-s="${key}"><img alt="" src="${SART.base}stickers/${id}.webp"><b>${got ? on : off}</b></div>`;
    };
    $('rdUmb').innerHTML = `<div class="rd-stks">` +
      stk('rd_umbrella', 'umb', 'Magic Umbrella', 'Finish all six games') +
      stk('rd_lightning', 'lightning', 'Lightning Math', 'Lightning Math') +
      stk('rd_trapper', 'trapper', 'Trap Spotter', 'Trap Spotter') +
      stk('rd_sing', 'sung', 'Sing-Along', 'Sing-Along') +
      stk('rd_trophy', 'trophy', 'Rainbow Trophy', 'Rainbow Trophy') +
      `</div>`;
    $('rdUmb').className = 'rd-umb-wrap';
    $('rdBtns').querySelectorAll('.rd-b').forEach(b => b.onclick = () => {
      SND.tap(); const k = b.dataset.k;
      if (k === 'story') rdStory();
      else if (k === 'sing') openSing();
      else if (k === 'boss') { if (bossUnlocked()) openBoss(); else speak(L25.lock, { ch: 'isa' }); }
      else {
        const pl = PLACES.find(p => p.act === k);
        if (pl) openPlace(pl);
        else startActivity(k, 'free');
      }
    });
    const sayStk = {
      umb: () => speak((s.umbrella || stkHas('rd_umbrella')) ? L25.umb : L25.more, { ch: 'isa' }),
      lightning: () => speak((s.lightning || stkHas('rd_lightning')) ? L25.lit : HOWL, { ch: 'isa' }),
      trapper: () => speak((s.trapper || stkHas('rd_trapper')) ? L25.trp : HOWT, { ch: 'marcus' }),
      sung: () => speak((s.sung || stkHas('rd_sing')) ? L25.singDone : HOWS, { ch: 'flor' }),
      trophy: () => speak((s.trophy || stkHas('rd_trophy')) ? L25.trophy : HOWB, { ch: 'juniper' })
    };
    $('rdUmb').onclick = e => {
      SND.tap();
      const el = e.target.closest ? e.target.closest('[data-s]') : null;
      const fn = sayStk[(el && el.dataset.s) || 'umb'];
      if (fn) fn();
    };
    if (!(opts && opts.quiet)) speak(L25.hub, { ch: 'isa' });
  }

  const _fi25 = finish; finish = function (...a) {
    let id = null; try { if (RUN && RUN.id) id = RUN.id; } catch (e) {}
    const r = _fi25.apply(this, a);
    try {
      if (id && /^rd_/.test(id)) {
        const s = S25(); s.plays[id] = 1; save();
        let awarded = false;
        if (!s.umbrella && GAMES.every(([g]) => s.plays[g])) {
          s.umbrella = 1; save(); awarded = true;
          if (stkAward('rd_umbrella')) { try { setTimeout(() => { try { stkReveal(); } catch (e) {} speak(L25.done, { ch: 'isa' }); }, 600); } catch (e) {} }
        }
        if (id === 'rd_fast' && !s.lightning) {
          s.lightning = 1; save(); awarded = true;
          if (stkAward('rd_lightning')) { try { setTimeout(() => { try { stkReveal(); } catch (e) {} speak(L25.lit, { ch: 'isa' }); }, 600); } catch (e) {} }
        }
        if (id === 'rd_trap' && !s.trapper) {
          s.trapper = 1; save(); awarded = true;
          if (stkAward('rd_trapper')) { try { setTimeout(() => { try { stkReveal(); } catch (e) {} speak(L25.trp, { ch: 'marcus' }); }, 600); } catch (e) {} }
        }
        if (!awarded && !s.sungWin && GAMES.some(([g]) => g === id)) {
          s.sungWin = 1; save();
          try { setTimeout(() => { try { speak(SONG_WIN, { ch: 'flor' }); } catch (e) {} }, 900); } catch (e) {}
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
  goBack = function (...a) { if ($('rdboss') && $('rdboss').classList.contains('on')) { closeBoss(); openHub(); return; } if (backTo === 'rdhub') { openHub(); return; } return _gb25.apply(this, a); };
  const _gh25 = goHome; goHome = function (...a) { try { closeBoss(); } catch (e) {} const r = _gh25.apply(this, a); try { tile(); } catch (e) {} return r; };
  const _sh25 = show; show = function (id, ...rest) { const r = _sh25.call(this, id, ...rest); if (id === 'home') try { tile(); } catch (e) {} return r; };


  const BOSS_INTRO = [
    ['juniper', 'That rumble is Grumble the cloud, Aspen. He sounds loud, but I think he needs a friend.', 'rain'],
    ['isa', 'Poco a poco. We will go together. He is a cloudy friend, not a monster.', 'wave'],
    ['marcus', 'Patience, Aspen. If the thunder is loud, then we can take a calm breath.'],
    ['grumble', 'Hmm. So much noise down there… I just wanted someone to listen.', 'idle'],
    ['juniper', 'We can listen, Aspen. Let\'s help him, one kind step at a time.', 'rain']
  ];
  const BOSS_END = [
    ['grumble', 'I was lonely, Aspen.', 'listen'],
    ['grumble', 'The thunder was just my big sad voice.', 'listen'],
    ['marcus', 'Patience, and kindness, made a friend.'],
    ['flor', 'The rain is over, Aspen. Here comes the colors!', 'cheer'],
    ['isa', 'Look, Aspen! A rainbow over San Juan!', 'cheer'],
    ['juniper', 'You did it, Aspen! Grumble is our friend now.', 'rain']
  ];
  const BOSS_PHASES = [
    { id: 'rain', title: 'Rain', pose: 'idle', fx: 'rain', qs: [
      { who: 'isa', say: 'A soft rain is falling. Which word means a little pool on the path?', opts: ['puddle', 'desert', 'kite'], ans: 'puddle', hint: 'Think of water that gathers on the ground after the rain.' },
      { who: 'coqui', say: 'Coquí says «lluvia». What is falling from Grumble?', opts: ['rain', 'sand', 'leaves'], ans: 'rain', hint: 'It is wet, and it falls from a cloud.' }
    ]},
    { id: 'thunder', title: 'Thunder', pose: 'idle', fx: 'thunder', breath: true, qs: [
      { who: 'marcus', say: 'The thunder is loud. What is a calm first step?', opts: ['take a slow breath', 'shout at the sky', 'run without looking'], ans: 'take a slow breath', hint: 'Give your body a quiet moment.' },
      { who: 'marcus', say: 'Grumble sounds grumpy. What is a kind first step?', opts: ['ask if he is okay', 'yell back', 'ignore him'], ans: 'ask if he is okay', hint: 'Kindness starts with a gentle question, not a fight.' }
    ]},
    { id: 'lightning', title: 'Lightning', pose: 'listen', fx: 'lightning', qs: [
      { who: 'isa', say: 'Times ten writes a zero on the end. What is 4 × 10?', opts: ['40', '14', '4'], ans: '40', hint: 'Times ten writes a zero on the end.' },
      { who: 'isa', say: '10% off a $20 raincoat is how many dollars?', opts: ['2', '10', '20'], ans: '2', hint: 'Crossing off a zero finds ten percent.' }
    ]},
    { id: 'flood', title: 'Flood', pose: 'listen', fx: 'flood', qs: [
      { who: 'sam', say: 'The path is blocked by a puddle. What should we do?', opts: ['go around it', 'splash straight through', 'take the helmet off'], ans: 'go around it', hint: 'A puddle is a block. A good path finds another way.' },
      { who: 'sam', say: 'The path is hop, around, hop, around. What comes next?', opts: ['hop', 'sit', 'swim'], ans: 'hop', hint: 'Look at what repeats. Name the next step in the same pattern.' }
    ]}
  ];
  let bossPhase = 0, bossQ = 0, bossLive = false, bossCur = null, bossBusy = false;
  function bossUnlocked() {
    const s = S25();
    return !!(s.umbrella || (typeof stkHas === 'function' && stkHas('rd_umbrella')));
  }
  function closeBoss() {
    bossLive = false; bossBusy = false; bossCur = null;
    try { document.body.classList.remove('rd-bossing'); } catch (e) {}
    try { const el = $('rdboss'); if (el) el.classList.remove('on'); } catch (e) {}
    try { const br = $('rdBreath'); if (br) br.classList.remove('on'); } catch (e) {}
  }
  function esc25(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  function shuffle25(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function bossScreen() {
    let el = $('rdboss');
    if (el) return el;
    el = h('div', 'screen rdboss'); el.id = 'rdboss';
    el.innerHTML = `<div class="topbar"><button class="tb" id="rdBossHome" aria-label="Back">${ICON.home}</button><div class="hdr" id="rdBossHdr">Rain</div><div class="starcount" id="rdBossStars"></div></div>
      <div class="rdb-wrap">
        <div class="rdb-phase" id="rdBossPhase" aria-hidden="true"></div>
        <div class="rdb-q" id="rdBossQ"></div>
        <div class="rdb-cloud" id="rdBossCloud"></div>
        <div class="rdb-opts" id="rdBossOpts"></div>
        <button type="button" class="rdb-hint" id="rdBossHint">Hint</button>
      </div>
      <div class="rdb-breath" id="rdBreath">
        <img class="rdb-flor" alt="" id="rdBreathFlor">
        <div class="rdb-circle" id="rdBreathCircle"></div>
        <p id="rdBreathTxt">Breathe in, breathe out.</p>
        <button type="button" id="rdBreathGo">I'm ready</button>
      </div>`;
    document.body.appendChild(el);
    $('rdBossHome').onclick = () => { SND.tap(); closeBoss(); openHub(); };
    $('rdBossHint').onclick = () => {
      SND.tap();
      if (bossCur && bossCur.hint) speak('Patience, Aspen. ' + bossCur.hint, { ch: 'marcus' });
    };
    $('rdBreathGo').onclick = () => { SND.tap(); finishBreath(); };
    return el;
  }
  function setBossCloud(pose) {
    const src = SART.base + 'chars/grumble_' + (pose || 'idle') + '.webp';
    $('rdBossCloud').innerHTML = `<img alt="Grumble" src="${src}">`;
    $('rdBossCloud').dataset.pose = pose || 'idle';
  }
  function openBoss() {
    if (!bossUnlocked()) { speak(L25.lock, { ch: 'isa' }); return; }
    playLines('Grumble the Cloud', 'rd25/storm.webp', BOSS_INTRO, () => startBossPlay());
  }
  function startBossPlay() {
    bossPhase = 0; bossQ = 0; bossLive = true; bossBusy = false; bossCur = null;
    try { backTo = 'rdhub'; } catch (e) {}
    hushFx();
    const el = bossScreen();
    try { setStars(); } catch (e) {}
    try { $('rdBossStars').textContent = $('rdStars') ? $('rdStars').textContent : ''; } catch (e) {}
    el.style.backgroundImage = `linear-gradient(180deg,rgba(20,30,50,.12),rgba(20,30,50,.2) 70%),url(${SART.base}rd25/storm.webp)`;
    el.style.backgroundSize = 'cover';
    el.style.backgroundPosition = 'center';
    try { document.body.classList.add('rd-bossing'); const fx=$('fxHost'); if(fx) fx.innerHTML=''; } catch (e) {}
    try { show('rdboss'); } catch (e) { el.classList.add('on'); }
    try { const st = $('story'); if (st) st.classList.remove('on'); } catch (e) {}
    enterPhase();
  }
  function enterPhase() {
    try { hushFx(); } catch (e) {}
    const ph = BOSS_PHASES[bossPhase];
    if (!ph) return winBoss();
    $('rdBossHdr').textContent = ph.title;
    $('rdBossPhase').innerHTML = BOSS_PHASES.map((p, i) => `<span class="rdb-dot${i === bossPhase ? ' on' : ''}${i < bossPhase ? ' did' : ''}"></span>`).join('');
    setBossCloud(ph.pose);
    const el = $('rdboss');
    el.className = 'screen rdboss on fx-' + ph.fx;
    $('rdBossQ').textContent = '';
    $('rdBossOpts').innerHTML = '';
    if (ph.breath && bossQ === 0) startBreath();
    else showBossQ();
  }
  function startBreath() {
    const ov = $('rdBreath');
    const flor = $('rdBreathFlor');
    if (flor) flor.src = SART.base + 'chars/flor_idle.webp';
    $('rdBreathTxt').textContent = 'Breathe in, breathe out.';
    ov.classList.add('on');
    ['rdBossQ','rdBossOpts','rdBossHint'].forEach(id => { const n=$(id); if(n) n.style.visibility='hidden'; });
    try { speak(SONG_LULLABY, { ch: 'flor' }); } catch (e) {}
  }
  function finishBreath() {
    const ov = $('rdBreath');
    if (ov) ov.classList.remove('on');
    ['rdBossQ','rdBossOpts','rdBossHint'].forEach(id => { const n=$(id); if(n) n.style.visibility=''; });
    showBossQ();
  }
  function showBossQ() {
    const ph = BOSS_PHASES[bossPhase];
    const it = ph.qs[bossQ];
    bossCur = it; bossBusy = false;
    $('rdBossQ').textContent = it.say;
    try { speak(it.say, { ch: it.who }); } catch (e) {}
    const opts = shuffle25(it.opts);
    $('rdBossOpts').innerHTML = opts.map(o => `<button type="button" class="rdb-opt" data-ok="${o === it.ans ? '1' : '0'}">${esc25(o)}</button>`).join('');
    $('rdBossOpts').querySelectorAll('.rdb-opt').forEach(btn => {
      btn.onclick = () => onBossOpt(btn);
    });
    $('rdBossHint').style.visibility = '';
  }
  function onBossOpt(btn) {
    if (bossBusy) return;
    const ok = btn.getAttribute('data-ok') === '1';
    if (ok) {
      bossBusy = true;
      btn.classList.add('ok');
      try { SND.ding(); } catch (e) {}
      setTimeout(advanceBoss, 380);
    } else {
      btn.classList.add('no');
      try { SND.boop(); } catch (e) {}
      const c = $('rdBossCloud');
      if (c) { c.classList.remove('shake'); void c.offsetWidth; c.classList.add('shake'); }
      if (bossCur && bossCur.hint) speak('Patience, Aspen. ' + bossCur.hint, { ch: 'marcus' });
      setTimeout(() => btn.classList.remove('no'), 700);
    }
  }
  function advanceBoss() {
    bossQ += 1;
    const ph = BOSS_PHASES[bossPhase];
    if (ph && bossQ < ph.qs.length) { showBossQ(); return; }
    bossPhase += 1; bossQ = 0;
    if (bossPhase >= BOSS_PHASES.length) winBoss();
    else enterPhase();
  }
  function winBoss() {
    bossLive = false; bossBusy = false;
    const s = S25(); s.boss = 1; s.trophy = 1; save();
    const first = typeof stkAward === 'function' && stkAward('rd_trophy');
    closeBoss();
    playLines("Grumble's Rainbow", 'rd25/rainbow.webp', BOSS_END, () => {
      try { tile(); } catch (e) {}
      if (first) {
        try { stkReveal(() => { openHub(); speak(L25.trophy, { ch: 'juniper' }); }); } catch (e) { openHub(); speak(L25.trophy, { ch: 'juniper' }); }
      } else {
        openHub();
        speak(L25.trophy, { ch: 'juniper' });
      }
    });
  }

  const lines25 = add => {
    STORY.forEach(([c, t]) => add(t, c));
    ['tile','hub','story','done','more','umb','lit'].forEach(k => add(L25[k], 'isa'));
    add(L25.trp, 'marcus');
    add(L25.singInvite, 'flor');
    add(L25.singDone, 'flor');
    add(L25.lock, 'isa');
    add(L25.trophy, 'juniper');
    add(L25.tileWin, 'isa');
    SING_LINES.forEach(([c, t]) => add(t, c));
    add(HOWU); add(HOWL, 'isa'); add(HOWT, 'marcus'); add(HOWS, 'flor'); add(HOWB, 'juniper');
    add('Rainy Day!');
    add("I'm ready");
    BOSS_INTRO.forEach(([c, t]) => add(t, c));
    BOSS_END.forEach(([c, t]) => add(t, c));
    BOSS_PHASES.forEach(ph => {
      add(ph.title);
      ph.qs.forEach(it => {
        add(it.say, it.who);
        add('Patience, Aspen. ' + it.hint, 'marcus');
        (it.opts || []).forEach(o => add(o));
      });
    });
    try {
      const Z = window.RD25; if (!Z) return;
      PLACES.forEach(pl => pl.lines.forEach(([c, t]) => add(t, c)));
      const ids = ['rd_words', 'rd_lluvia', 'rd_drops', 'rd_logic', 'rd_path', 'rd_calm', 'rd_fast', 'rd_trap', 'rd_gar', 'rd_osj', 'rd_yunque', 'rd_golf', 'rd_bald', 'rd_blade', 'rd_rink'];
      ids.forEach(id => { const a = CONTENT.BY[id]; if (!a) return; for (let s = 1; s <= 40; s++) { try { CONTENT.setSeed(s * 97 + id.length); (CONTENT.makeItems(a) || []).forEach(it => { if (it.say) add(it.say, a.who); if (it.hint) { add(it.hint, 'marcus'); } }); } catch (e) {} } });
    } catch (e) {}
  };
  { const _x = typeof extraVoLines === 'function' ? extraVoLines : function () {}; extraVoLines = function (add, gen) { _x(add, gen); lines25(add); }; }

  window.RD25W = { state: S25, story: rdStory, openHub, openSing, tile, GAMES, FAST, PLACES, STORY, L25, SING_LINES, openPlace, openBoss, bossUnlocked, BOSS_PHASES, BOSS_INTRO, BOSS_END };
  try { if ($('home') && $('home').classList.contains('on')) tile(); } catch (e) {}
})();
