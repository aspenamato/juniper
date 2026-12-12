// ---------- v26 (t136u): Christmas in St. Barths special edition. A mini world in the Game Center:
// Gustavia harbor lights, a Christmas yacht, the Tropical Hotel, Shell Beach, a Saint-Jean ride on Marengo, and Céleste the
// red-billed tropicbird, who weaves Rudyard Kipling's poem If— (public domain, 1910) through every puzzle.
// Merge-only ST.sb26. One-time backup: juniperLearn.pre_sb26. Aspen's St. Barths dresses + jewelry plug into Dress Up Aspen
// (ST.asp.on: jewelry in the normal slots, the dress as on.look). Nothing else in the save is rewritten. ----------
(() => {
  try { if (localStorage.getItem('juniperLearn') && !localStorage.getItem('juniperLearn.pre_sb26')) localStorage.setItem('juniperLearn.pre_sb26', localStorage.getItem('juniperLearn')); } catch (e) {}
  const SZ26 = {"celeste_idle":[428,520],"celeste_wave":[490,520],"celeste_cheer":[497,520],"celeste_think":[425,520]};
  try { Object.assign(SART.SZ, SZ26); } catch (e) {}
  try { const _has = CHARS.has; CHARS.has = n => n === 'celeste' || _has(n); } catch (e) {}
  const S26 = () => { const d = { met: 0, seen: 0, plays: {}, wreath: 0, fast: 0, captain: 0, poem: 0, trial: 0, trophy: 0, places: {}, relics: {}, looks: {}, jw: {}, fresh: [] };
    ST.sb26 = Object.assign(d, ST.sb26 && typeof ST.sb26 === 'object' && !Array.isArray(ST.sb26) ? ST.sb26 : {});
    ['plays', 'places', 'relics', 'looks', 'jw'].forEach(k => { if (!ST.sb26[k] || typeof ST.sb26[k] !== 'object' || Array.isArray(ST.sb26[k])) ST.sb26[k] = {}; });
    if (!Array.isArray(ST.sb26.fresh)) ST.sb26.fresh = [];
    return ST.sb26; };
  const GAMES = [
    ['sb_if', "Céleste's If—", 'celeste'],
    ['sb_harbor', 'Harbor Math', 'celeste'],
    ['sb_lights', 'Light Patterns', 'juniper'],
    ['sb_detect', 'Hotel Detective', 'toulouse'],
    ['sb_shells', 'Shell Sorting', 'teddy'],
    ['sb_code', 'Yacht Code', 'teri']
  ];
  const FAST = [['sb_fast', "GiGi's Starlight Math", 'gigi']];
  const PLACES = [
    { id: 'gus', act: 'sb_p_gus', title: 'Gustavia Lights', bg: 'sb26/home.webp', lines: [
      ['juniper', 'Gustavia harbor is glowing, Aspen! Every yacht has Christmas lights!', 'wave'],
      ['celeste', 'Bonsoir, Aspen. From my cliff I count the lanterns every Christmas. Shall we count together?', 'wave'],
      ['gigi', 'Look at that giant tree on the dock, Aspen! It is so sparkly!', 'wave'],
      ['marcus', 'Patience, Aspen. Count slowly, and every light will be counted.']]},
    { id: 'yacht', act: 'sb_p_yacht', title: 'The Christmas Yacht', bg: 'sb26/yacht.webp', lines: [
      ['teri', 'All aboard, Aspen! Our Christmas yacht has garlands, lights, and a wreath on the wheel!', 'wave'],
      ['gigi', 'Captain Aspen! I brought three Christmas tops and two skirts. Help me choose!', 'point'],
      ['toulouse', 'I shall supervise the knots. A proper sailor ties them twice.', 'point'],
      ['juniper', 'Life jackets on, Aspen. Then we can code our way across the harbor!', 'wave']]},
    { id: 'hotel', act: 'sb_p_hotel', title: 'Tropical Hotel', bg: 'sb26/hotel.webp', lines: [
      ['teri', 'Welcome home, Aspen! The Tropical Hotel has palm trees with Christmas bows!', 'wave'],
      ['toulouse', 'Our cottage has turquoise shutters. I have already inspected the pillows. Excellent.', 'idle'],
      ['teddy', 'The pool! The garden! The breakfast! I love this hotel, Aspen!', 'wave'],
      ['celeste', 'Hotels are full of numbers, Aspen. Rooms, floors and clocks. Let us read them like clues.', 'think']]},
    { id: 'shell', act: 'sb_p_shell', title: 'Shell Beach', bg: 'sb26/shell.webp', lines: [
      ['teddy', 'Shell Beach, Aspen! The sand is made of tiny pink shells!', 'wave'],
      ['juniper', 'Someone built a Christmas tree out of shells and starfish!', 'wave'],
      ['celeste', 'If a wave knocks it down, we smile, and build it up again. That is a line from my poem.', 'think'],
      ['teddy', "Let's sort the shells and count them, Aspen!", 'point']]},
    { id: 'ride', act: 'sb_p_ride', title: 'Saint-Jean Ride', bg: 'sb26/stjean.webp', lines: [
      ['marengo', 'Ready for a beach ride, Aspen? Riding helmet on, strap under your chin.', 'wave'],
      ['aspenride', 'Helmet on, boots on, and my riding jacket! Here I come, Marengo!'],
      ['celeste', 'Fill the unforgiving minute with sixty seconds worth of distance run. Let us count the seconds as we ride.', 'wave'],
      ['marengo', 'Hold the reins gently, Aspen. Here we go along Saint-Jean beach!', 'idle']]}
  ];
  const STORY = [
    ['juniper', 'Aspen! Merry Christmas! We are spending Christmas on the island of St. Barths!', 'wave'],
    ['teri', "We're staying at the Tropical Hotel, Aspen! Palm trees with Christmas bows!", 'wave'],
    ['gigi', 'Surprise, Aspen! I came all the way to St. Barths to spend Christmas with you!', 'wave'],
    ['toulouse', 'Christmas in the tropics. How splendid. I shall need a much smaller sweater.', 'idle'],
    ['teddy', 'Sand between my paws on Christmas! This is the best day ever!', 'wave'],
    ['marengo', "I'll take you riding on Saint-Jean beach, Aspen. Riding helmet on!", 'wave'],
    ['juniper', 'And look! A yacht with Christmas lights is waiting for us in Gustavia harbor!', 'point'],
    ['celeste', 'Bonsoir, Aspen. I am Céleste, the tropicbird. I have nested on these cliffs for a hundred Christmases.', 'wave'],
    ['celeste', 'I carry a very old poem called If. Rudyard Kipling wrote it, long ago. It holds a secret for being brave and good.', 'think'],
    ['celeste', 'Every puzzle you solve opens one more line of it. And every one earns a treasure.', 'idle'],
    ['marcus', 'Patience, Aspen. A poem, like a puzzle, opens one step at a time.'],
    ['juniper', "Let's explore St. Barths together, Aspen!", 'wave']
  ];
  const POEM = [
    ['celeste', 'If, by Rudyard Kipling. If you can keep your head when all about you are losing theirs and blaming it on you; if you can trust yourself when all men doubt you, but make allowance for their doubting too;', 'think'],
    ['celeste', "If you can wait and not be tired by waiting, or being lied about, don't deal in lies, or being hated, don't give way to hating, and yet don't look too good, nor talk too wise:", 'idle'],
    ['celeste', 'If you can dream, and not make dreams your master; if you can think, and not make thoughts your aim; if you can meet with Triumph and Disaster, and treat those two impostors just the same;', 'think'],
    ['celeste', "If you can bear to hear the truth you've spoken twisted by knaves to make a trap for fools, or watch the things you gave your life to, broken, and stoop and build them up with worn-out tools:", 'idle'],
    ['celeste', 'If you can make one heap of all your winnings and risk it on one turn of pitch-and-toss, and lose, and start again at your beginnings and never breathe a word about your loss;', 'think'],
    ['celeste', "If you can force your heart and nerve and sinew to serve your turn long after they are gone, and so hold on when there is nothing in you except the Will which says to them: Hold on!", 'idle'],
    ['celeste', 'If you can talk with crowds and keep your virtue, or walk with Kings, nor lose the common touch, if neither foes nor loving friends can hurt you, if all men count with you, but none too much;', 'think'],
    ['celeste', "If you can fill the unforgiving minute with sixty seconds' worth of distance run, yours is the Earth and everything that's in it, and, which is more, you'll be a Man, my son!", 'wave'],
    ['celeste', 'Kipling wrote it for his son. Tonight I say it for you, Aspen. Calm, brave, honest and kind. That is the whole secret.', 'cheer']
  ];
  const L26 = {
    tile: 'Christmas in St. Barths!',
    hub: 'Joyeux Noël, Aspen! Welcome to Christmas in St. Barths. Pick a game, a place, or hear our story.',
    story: 'Christmas in St. Barths',
    done: 'You did it, Aspen! You earned the Shell Wreath!',
    more: 'A few Christmas games are still waiting, Aspen! Finish all six to earn the Shell Wreath.',
    wreath: 'Your Shell Wreath is ready, Aspen. Now the Starlight Trial is open on my cliff.',
    fast: "You did it, Aspen! You earned GiGi's Starlight Math sticker!",
    captain: 'You did it, Aspen! You earned the Captain sticker!',
    poemInvite: 'Come sit by my cliff, Aspen. I will read you the whole poem, If.',
    poemDone: 'You listened to the whole poem, Aspen! You earned the If Star!',
    lock: 'The Starlight Trial opens after the Shell Wreath, Aspen. Finish all six Christmas games first.',
    trophy: 'You did it, Aspen! You earned the Kipling Star! Calm, brave, honest and kind.',
    tileWin: 'You earned the Kipling Star!',
    caseHi: 'Welcome to your St. Barths treasure chest, Aspen! Tap a treasure to hear its secret. It only shares a clue, never the answer.',
    caseLock: 'This treasure is still waiting, Aspen!',
    closetHi: "Welcome to Aspen's St. Barths closet! Tap a dress or a jewel to try it on.",
    closetLock: 'This one is still locked, Aspen. Solve more puzzles to earn it!',
    newOne: 'A new treasure for Aspen!',
    newMany: 'So many new treasures, Aspen! Come and see your closet.',
    passHi: 'Welcome to Christmas in St. Barths, Aspen!',
    passLock: 'Open Christmas in St. Barths, and this passport page unlocks!',
    off: 'The pink princess dress is back on. Beautiful, Aspen!'
  };
  const HOW = {
    sb_wreath: 'Finish all six Christmas games in St. Barths to earn the Shell Wreath!',
    sb_fast: "Finish GiGi's Starlight Math to earn the Starlight Math sticker!",
    sb_captain: 'Play the Christmas Yacht game to earn the Captain sticker!',
    sb_ifstar: 'Listen to the whole poem with Céleste to earn the If Star!',
    sb_trophy: "Pass Céleste's Starlight Trial to earn the Kipling Star!"
  };
  try {
    if (!STK_PAGES.some(p => p.id === 'xmas')) { const at = STK_PAGES.findIndex(p => p.id === 'friends'); STK_PAGES.splice(at < 0 ? STK_PAGES.length : at, 0, { id: 'xmas', name: 'St. Barths', short: 'Noël', c1: '#fff4e0', c2: '#f3a3a3', ic: 'sb_wreath' }); }
    STK_DEF.sb_wreath = ['xmas', 'holo', 'Shell Wreath'];
    STK_DEF.sb_fast = ['xmas', 'holo', 'Starlight Math'];
    STK_DEF.sb_captain = ['xmas', 'holo', 'Captain'];
    STK_DEF.sb_ifstar = ['xmas', 'holo', 'If Star'];
    STK_DEF.sb_trophy = ['xmas', 'gold', 'Kipling Star'];
    Object.keys(HOW).forEach(id => { if (!STK_IDS.includes(id)) STK_IDS.push(id); STK_EARN[id] = { t: 'xmas' }; });
  } catch (e) {}
  try { const _sh = stkHow; stkHow = function (id) { return HOW[id] || _sh(id); }; } catch (e) {}
  try { if (window.PG23 && PG23.ACT) Object.assign(PG23.ACT, { sb_if: 'ifthen', sb_harbor: 'add20', sb_lights: 'seq', sb_detect: 'ifthen', sb_shells: 'add20', sb_code: 'seq', sb_fast: 'add20', sb_p_gus: 'add20', sb_p_yacht: 'add20', sb_p_hotel: 'add20', sb_p_shell: 'odd', sb_p_ride: 'add20' }); } catch (e) {}

  // ---- rewards: relics, dresses, jewelry (clues, never answers) ----
  const RELICS = [
    { id: 'conch', name: 'Calm Conch', how: "Finish Céleste's If game to earn the Calm Conch.", power: 'The Calm Conch whispers: breathe first, then look again. It will not tell you the answer.' },
    { id: 'compass', name: 'True-Star Compass', how: 'Solve the Hotel Detective clues to earn the True-Star Compass.', power: 'The True-Star Compass says: check each clue yourself, one at a time. It will not tell you the answer.' },
    { id: 'minute', name: 'Golden Minute', how: "Finish GiGi's Starlight Math or the Saint-Jean ride to earn the Golden Minute.", power: 'The Golden Minute says: use every second well, and count with care. It will not tell you the answer.' },
    { id: 'feather', name: 'Dream Feather', how: 'Listen to the whole poem with Céleste to earn the Dream Feather.', power: 'The Dream Feather says: dream big, then take one small step. It will not tell you the answer.' },
    { id: 'twinpearl', name: 'Twin Pearls', how: "Pass Céleste's Starlight Trial to earn the Twin Pearls.", power: 'The Twin Pearls say: a win and a miss are both just visitors. Keep going. They will not tell you the answer.' }
  ];
  const LOOKS = [
    { id: 'velvet', name: 'Red Velvet Christmas Dress', w: 246, how: 'Earn the Shell Wreath to unlock the Red Velvet Christmas Dress.' },
    { id: 'sundress', name: 'St. Barths Sundress', w: 246, how: 'Visit three places around St. Barths to unlock the St. Barths Sundress.' },
    { id: 'captain', name: 'Yacht Captain Dress', w: 246, how: 'Play the Christmas Yacht game to unlock the Yacht Captain Dress.' },
    { id: 'gala', name: 'Starlight Gala Gown', w: 302, how: "Pass Céleste's Starlight Trial to unlock the Starlight Gala Gown." }
  ];
  const LOOK_W = {}; LOOKS.forEach(l => { LOOK_W[l.id] = l.w; });
  const JEWELS = [
    { id: 'sb_pearls', short: 'pearls', name: 'Island Pearl Necklace', slot: 'neck', x: 123, y: 252, w: 100, how: 'Play the Shell Beach game to earn the Island Pearl Necklace.' },
    { id: 'sb_locket', short: 'locket', name: 'Starfish Locket', slot: 'neck', x: 123, y: 256, w: 92, how: "Finish GiGi's Starlight Math to earn the Starfish Locket." },
    { id: 'sb_cane', short: 'cane', name: 'Candy-Cane Bracelet', slot: 'hand', x: 214, y: 348, w: 32, how: 'Finish Harbor Math to earn the Candy-Cane Bracelet.' },
    { id: 'sb_seaglass', short: 'seaglass', name: 'Sea-Glass Bangle', slot: 'hand', x: 214, y: 348, w: 32, how: 'Visit all five places around St. Barths to earn the Sea-Glass Bangle.' },
    { id: 'sb_startiara', short: 'startiara', name: 'Christmas Star Tiara', slot: 'head', x: 123, y: 30, w: 132, how: 'Listen to the whole poem with Céleste to earn the Christmas Star Tiara.' }
  ];
  const JOF = Object.fromEntries(JEWELS.map(j => [j.id, j]));
  // Dress Up Aspen: the St. Barths dress swaps her base art (all copies, incl. the fit17 chin layer; every dress is
  // aligned to aspen_idle's 246x581 frame) and the jewelry is drawn in front, after any shared fit17/fit18 layers.
  try {
    const _aa26 = aspenArt;
    aspenArt = function (on, cls) {
      const o = (on === undefined ? aspState().on : on) || {};
      const lk = LOOK_W[o.look] ? o.look : '';
      const rest = {}, mine = [];
      Object.keys(o).forEach(k => { if (k === 'look') return; if (JOF[o[k]]) mine.push(JOF[o[k]]); else rest[k] = o[k]; });
      let s = _aa26.call(this, rest, cls === undefined ? '' : cls);
      try {
        if (lk) { const w = LOOK_W[lk]; s = s.replace(/<image href="([^"]*)chars\/aspen_idle\.webp" width="246" height="581"/g, '<image href="$1chars/aspen_sb_' + lk + '.webp" x="' + (-(w - 246) / 2) + '" width="' + w + '" height="581"'); }
        if (mine.length) {
          const ord = { neck: 0, hand: 1, head: 2 };
          const front = mine.sort((a, b) => ord[a.slot] - ord[b.slot]).map(j => { const dx = j.slot === 'hand' && !lk ? -10 : 0, dy = j.slot === 'hand' && !lk ? -8 : 0;
            return '<image class="sbjw" data-jw="' + j.id + '" href="' + WEARP(j.id) + '" x="' + (j.x + dx - j.w / 2) + '" y="' + (j.y + dy - j.w / 2) + '" width="' + j.w + '" height="' + j.w + '" pointer-events="none"/>'; }).join('');
          s = s.replace(/<\/g><\/svg>$/, front + '</g></svg>');
        }
      } catch (e) {}
      return s;
    };
    try { JLPDRESS.aspenArt = aspenArt; } catch (e) {}
  } catch (e) {}
  const lookOpen = id => !!S26().looks[id];
  const jwOpen = id => !!S26().jw[id];

  let storyGen = 0;
  function hushFx() {
    try { const r = $('reveal'); if (r) r.className = 'reveal'; } catch (e) {}
    try { ['cele', 'pgCele', 'infoov', 'intro'].forEach(id => { const el = $(id); if (el) el.classList.remove('on'); }); } catch (e) {}
    try { document.querySelectorAll('.stkrev').forEach(e => e.remove()); } catch (e) {}
    try { const hh = $('fxHost'); if (hh) hh.innerHTML = ''; } catch (e) {}
  }
  function storyArt(c, pose) {
    pose = pose || 'idle';
    if (c === 'celeste') { const p = ['idle', 'wave', 'cheer', 'think'].includes(pose) ? pose : 'idle'; return '<img class="artui sbcel" alt="" src="' + SART.base + 'chars/celeste_' + p + '.webp">'; }
    if (c === 'aspen') { try { return aspenArt(aspState().on, 'sbasp'); } catch (e) { return '<img class="artui" alt="" src="' + SART.base + 'chars/aspen_wave.webp">'; } }
    if (c === 'aspenride') return '<img class="artui sbride" alt="" src="' + SART.base + 'chars/ride_aspen.webp">';
    if (c === 'juniper') return '<img class="artui" alt="" src="' + SART.base + 'chars/juniper_' + (['wave', 'cheer', 'point', 'think', 'idle'].includes(pose) ? pose : 'wave') + '.webp">';
    if (c === 'gigi' || c === 'teri') return '<img class="artui" alt="" src="' + SART.base + 'chars/' + c + '_' + (pose === 'point' ? 'point' : 'wave') + '.webp">';
    return CHARS.svg(c, { pose: pose });
  }
  const chOf = c => c === 'aspenride' ? 'juniper' : c;
  function closeAll26() {
    ['sbhub', 'sbtrial', 'sbcase', 'sbcloset'].forEach(id => { try { const el = $(id); if (el) el.classList.remove('on'); } catch (e) {} });
    try { document.body.classList.remove('sb-trialing'); } catch (e) {}
  }
  function playLines(title, bg, lines, then) {
    hushFx(); closeAll26(); trialLive = false;
    const L = $('story'); if (!L) return; let i = 0; const gen = ++storyGen;
    L.className = 'story on w-rd25 w-sb26' + (ST.voice !== false ? ' vo23' : '');
    L.style.backgroundImage = 'linear-gradient(180deg,rgba(255,255,255,.10),rgba(255,255,255,0) 45%,rgba(40,20,30,.26)),url(' + SART.base + bg + ')';
    L.style.backgroundSize = 'cover'; L.style.backgroundPosition = 'center';
    L.innerHTML = '<div class="st-card"><div class="st-title">' + title + '</div><div class="st-stage"><div class="st-a alive" id="stA"></div><div class="st-b alive" id="stB"></div></div><div class="st-bub" id="stBub"></div><div class="st-dots">' + lines.map((_, k) => '<i data-k="' + k + '"></i>').join('') + '</div><button class="st-next" id="stNext" aria-label="Next">' + ICON.next + '</button></div>';
    const cur = { a: lines[0][0], b: (lines[1] && lines[1][0] !== lines[0][0]) ? lines[1][0] : (lines[2] && lines[2][0] !== lines[0][0] ? lines[2][0] : (lines[0][0] === 'aspen' ? 'juniper' : 'aspen')), last: '' };
    const put = (el, c, pose) => { el.innerHTML = storyArt(c, pose); el.classList.toggle('jun', c === 'juniper'); el.dataset.c = c; };
    put($('stA'), cur.a, lines[0][2] || 'wave'); put($('stB'), cur.b, 'idle');
    const step = () => { if (gen !== storyGen) return; if (i >= lines.length) { hush(); L.className = 'story'; L.style.backgroundImage = ''; if (then) then(); return; }
      const [c, t, pose] = lines[i]; let el = c === cur.a ? $('stA') : c === cur.b ? $('stB') : null;
      if (!el) { const useA = cur.last === 'b'; el = useA ? $('stA') : $('stB'); cur[useA ? 'a' : 'b'] = c; }
      put(el, c, pose); cur.last = el === $('stA') ? 'a' : 'b';
      [$('stA'), $('stB')].forEach(x => x.classList.toggle('dim', x !== el));
      L.querySelectorAll('.st-dots i').forEach((d, k) => d.classList.toggle('on', k <= i));
      $('stBub').innerHTML = shown(t); $('stBub').className = 'st-bub on ' + (el === $('stA') ? 'l' : 'r'); bounceChr(el); const my = ++i;
      speak(t, { who: el, ch: chOf(c), onend: () => { if (gen !== storyGen) return; if (i === my && L.classList.contains('on')) setTimeout(() => { if (i === my && gen === storyGen) step(); }, 700); } }); };
    $('stNext').onclick = e => { e.stopPropagation(); SND.tick(); if (gen === storyGen) step(); }; step();
  }
  function sbStory(then) { S26().seen = 1; save(); playLines(L26.story, 'sb26/home.webp', STORY, () => { const s = S26(); s.met = 1; save(); openHub(); if (then) then(); }); }
  function openPlace(pl) { const s = S26(); playLines(pl.title, pl.bg, pl.lines, () => { s.places[pl.id] = 1; save(); try { checkRewards(); } catch (e) {} startActivity(pl.act, 'free'); }); }
  function openPoem() {
    playLines('If— by Rudyard Kipling', 'sb26/cliff.webp', [['celeste', L26.poemInvite, 'wave']].concat(POEM), () => {
      const s = S26(); const first = !s.poem; s.poem = 1; save();
      try { stkAward('sb_ifstar'); } catch (e) {}
      try { checkRewards(); } catch (e) {}
      openHub({ quiet: true });
      if (first) { try { setTimeout(() => { try { stkReveal(); } catch (e) {} speak(L26.poemDone, { ch: 'celeste' }); }, 700); } catch (e) {} }
      else speak(L26.hub, { ch: 'celeste' });
    });
  }

  function doneCount() { const s = S26(); return GAMES.filter(([id]) => s.plays[id]).length; }
  function tile() {
    const tiles = document.querySelector('#home .tiles'); if (!tiles) return;
    let b = $('tXmas');
    if (!b) {
      b = h('button', 'tile t-xmas', '<span class="sbbadge">Christmas</span><span class="tic" id="tXmasIc"></span><b>St. Barths</b><small id="tXmasSub"></small>');
      b.id = 'tXmas'; b.setAttribute('aria-label', 'Christmas in St. Barths special edition');
      const after = $('tRain') || $('tGarden') || $('tSkate') || $('tPass');
      tiles.insertBefore(b, after ? after.nextSibling : tiles.firstChild);
      b.onclick = () => { SND.tap(); const s = S26(); if (!s.met) sbStory(); else openHub(); };
    }
    const ic = $('tXmasIc'); if (ic) ic.innerHTML = '<img class="artui sb-a" src="' + SART.base + 'chars/aspen_sb_velvet.webp" alt=""><img class="artui sb-d" src="' + SART.base + 'chars/celeste_wave.webp" alt="">';
    const n = doneCount(), t = GAMES.length, sub = $('tXmasSub'), s2 = S26();
    if (sub) sub.textContent = (s2.trophy || stkHas('sb_trophy')) ? L26.tileWin : n >= t ? 'Shell Wreath earned!' : n ? n + ' of ' + t + ' Christmas games' : 'Christmas in St. Barths';
  }
  function hubScreen() {
    let H = $('sbhub'); if (H) return H;
    H = h('div', 'screen rdhub sbhub'); H.id = 'sbhub';
    H.innerHTML = '<div class="topbar"><button class="tb" id="sbHome" aria-label="Home">' + ICON.home + '</button><div class="hdr">St. Barths</div><div class="starcount" id="sbStars"></div></div>' +
      '<div class="rd-wrap"><div class="rd-hero" id="sbHero"></div><div class="rd-panel"><div class="rd-h">Christmas in St. Barths</div><div class="rd-sub" id="sbSub"></div><div class="rd-umb-wrap" id="sbStk"></div><div class="rd-btns" id="sbBtns"></div></div></div><div class="sbnew" id="sbNew"></div>';
    document.body.appendChild(H);
    $('sbHome').onclick = () => { SND.tap(); goHome(); };
    return H;
  }
  function openHub(opts) {
    storyGen++; try { const L = $('story'); if (L) { L.className = 'story'; L.style.backgroundImage = ''; } hush(); } catch (e) {}
    hushFx(); closeAll26(); trialLive = false; S26(); try { checkRewards(); } catch (e) {} hubScreen(); setStars(); show('sbhub');
    try { $('sbStars').textContent = $('stars') ? $('stars').textContent : ''; } catch (e) {}
    $('sbHero').style.backgroundImage = 'url(' + SART.base + ((S26().trophy) ? 'sb26/star.webp' : 'sb26/home.webp') + ')';
    const s = S26(), n = doneCount();
    $('sbSub').textContent = n >= GAMES.length ? 'You earned the Shell Wreath! The Starlight Trial is open.' : n ? n + ' of ' + GAMES.length + ' games done. Keep going!' : 'Christmas week in Gustavia. Pick a game, or hear our story.';
    const img = (who, got) => who === 'celeste' ? 'chars/celeste_' + (got ? 'cheer' : 'wave') + '.webp' : (who === 'gigi' || who === 'teri') ? 'chars/' + who + '_' + (got ? 'point' : 'wave') + '.webp' : 'chars/' + who + '_' + (got ? 'cheer' : 'wave') + '.webp';
    const btn = (id, name, who) => '<button class="rd-b' + (s.plays[id] ? ' got' : '') + '" data-k="' + id + '"><img alt="" src="' + SART.base + img(who, s.plays[id]) + '"><b>' + name + '</b>' + (s.plays[id] ? '<i>★</i>' : '') + '</button>';
    const gotTrophy = !!(s.trophy || stkHas('sb_trophy')); const locked = !trialUnlocked();
    $('sbBtns').innerHTML =
      '<button class="rd-b story" data-k="story"><img alt="" src="' + SART.base + 'chars/juniper_wave.webp"><b>Our Story</b></button>' +
      GAMES.map(([id, name, who]) => btn(id, name, who)).join('') +
      '<div class="rd-sec">Fast Math with GiGi</div>' + FAST.map(([id, name, who]) => btn(id, name, who)).join('') +
      '<div class="rd-sec">Around St. Barths</div><div class="rd-places">' +
      PLACES.map(pl => { const got = !!(s.plays[pl.act] || s.places[pl.id]); return '<button class="rd-b place' + (got ? ' got' : '') + '" data-k="' + pl.act + '"><img class="scene" alt="" src="' + SART.base + pl.bg + '"><b>' + pl.title + '</b>' + (got ? '<i>★</i>' : '') + '</button>'; }).join('') + '</div>' +
      '<div class="rd-sec">Céleste and the Poem</div>' +
      '<button class="rd-b' + (s.poem ? ' got' : '') + '" data-k="poem"><img alt="" src="' + SART.base + 'chars/celeste_think.webp"><b>Hear the Poem</b>' + (s.poem ? '<i>★</i>' : '') + '</button>' +
      '<button class="rd-b boss' + (gotTrophy ? ' got' : '') + (locked ? ' locked' : '') + '" data-k="trial"><img alt="" src="' + SART.base + 'chars/celeste_' + (gotTrophy ? 'cheer' : 'idle') + '.webp"><b>' + (gotTrophy ? 'Starlight Trial ★' : locked ? 'Starlight Trial (locked)' : 'Starlight Trial') + '</b></button>' +
      '<div class="rd-sec">Rewards</div>' +
      '<button class="rd-b" data-k="closet"><img alt="" src="' + SART.base + 'chars/aspen_sb_velvet.webp"><b>Aspen\'s Closet</b></button>' +
      '<button class="rd-b" data-k="case"><img alt="" src="' + SART.base + 'sb26/sb_conch.webp"><b>Treasure Chest</b></button>';
    const stk = (id, nm) => '<div class="rd-umb' + (stkHas(id) ? ' got' : '') + '" data-s="' + id + '"><img alt="" src="' + SART.base + 'stickers/' + id + '.webp"><b>' + nm + '</b></div>';
    $('sbStk').innerHTML = '<div class="rd-stks">' + stk('sb_wreath', 'Shell Wreath') + stk('sb_fast', 'Starlight Math') + stk('sb_captain', 'Captain') + stk('sb_ifstar', 'If Star') + stk('sb_trophy', 'Kipling Star') + '</div>';
    $('sbBtns').querySelectorAll('.rd-b').forEach(b => b.onclick = () => {
      SND.tap(); const k = b.dataset.k;
      if (k === 'story') sbStory();
      else if (k === 'poem') openPoem();
      else if (k === 'trial') { if (trialUnlocked()) openTrial(); else speak(L26.lock, { ch: 'celeste' }); }
      else if (k === 'case') openCase();
      else if (k === 'closet') openCloset();
      else { const pl = PLACES.find(p => p.act === k); if (pl) openPlace(pl); else startActivity(k, 'free'); }
    });
    const SAYS = { sb_wreath: [L26.done, 'celeste'], sb_fast: [L26.fast, 'gigi'], sb_captain: [L26.captain, 'teri'], sb_ifstar: [L26.poemDone, 'celeste'], sb_trophy: [L26.trophy, 'celeste'] };
    $('sbStk').onclick = e => { SND.tap(); const el = e.target.closest ? e.target.closest('[data-s]') : null; const id = el && el.dataset.s; if (!id) return; if (stkHas(id)) speak(SAYS[id][0], { ch: SAYS[id][1] }); else speak(HOW[id], { ch: SAYS[id][1] }); };
    const fresh = showFresh();
    if (!(opts && opts.quiet) && !fresh) speak(L26.hub, { ch: 'celeste' });
  }
  function showFresh() {
    const s = S26(); const f = s.fresh.slice(0, 6); const box = $('sbNew'); if (!box) return false;
    if (!f.length) { box.className = 'sbnew'; return false; }
    s.fresh = []; save();
    box.innerHTML = '<div class="sbnew-c"><small>New for Aspen!</small><div class="sbnew-r">' + f.map(x => '<span><img alt="" src="' + x.src + '"><b>' + x.name + '</b></span>').join('') + '</div><button type="button" id="sbNewGo">Try it on</button></div>';
    box.className = 'sbnew on';
    try { SND.star(); } catch (e) {}
    speak(f.length > 1 ? L26.newMany : L26.newOne, { ch: 'celeste' });
    box.onclick = e => { SND.tap(); box.className = 'sbnew'; if (e.target && e.target.id === 'sbNewGo') openCloset(); };
    setTimeout(() => { try { box.className = 'sbnew'; } catch (e) {} }, 9000);
    return true;
  }

  // ---- finish / navigation wrappers ----
  const _fi26 = finish; finish = function (...a) {
    let id = null; try { if (RUN && RUN.id) id = RUN.id; } catch (e) {}
    const r = _fi26.apply(this, a);
    try {
      if (id && /^sb_/.test(id)) {
        const s = S26(); s.plays[id] = 1; save();
        const award = (stk, flag, line, ch) => { if (s[flag]) return; s[flag] = 1; save(); if (stkAward(stk)) { try { setTimeout(() => { try { stkReveal(); } catch (e) {} speak(line, { ch }); }, 600); } catch (e) {} } };
        if (GAMES.every(([g]) => s.plays[g])) award('sb_wreath', 'wreath', L26.done, 'celeste');
        if (id === 'sb_fast') award('sb_fast', 'fast', L26.fast, 'gigi');
        if (id === 'sb_p_yacht') award('sb_captain', 'captain', L26.captain, 'teri');
        try { checkRewards(); } catch (e) {}
      }
    } catch (e) {}
    return r;
  };
  const _sa26 = startActivity;
  startActivity = function (id, mode = 'free', ctx = {}) { const r = _sa26.apply(this, arguments); try { if (id && /^sb_/.test(id) && (!mode || mode === 'free')) backTo = 'sbhub'; } catch (e) {} return r; };
  const _gb26 = goBack;
  goBack = function (...a) {
    for (const id of ['sbcase', 'sbtrial', 'sbcloset']) { const el = $(id); if (el && el.classList.contains('on')) { closeAll26(); openHub({ quiet: true }); return; } }
    if (backTo === 'sbhub') { openHub(); return; }
    return _gb26.apply(this, a);
  };
  const _gh26 = goHome; goHome = function (...a) { try { closeAll26(); trialLive = false; } catch (e) {} const r = _gh26.apply(this, a); try { tile(); } catch (e) {} return r; };
  const _sh26 = show; show = function (id, ...rest) { const r = _sh26.call(this, id, ...rest); if (id === 'home') try { tile(); } catch (e) {} return r; };

  // ---- rewards logic ----
  function placeGot(pl) { const s = S26(); return !!(s.plays[pl.act] || s.places[pl.id]); }
  const nPlaces = () => PLACES.filter(placeGot).length;
  function settle() {
    const s = S26(); let ch = false;
    [['wreath', 'sb_wreath'], ['fast', 'sb_fast'], ['captain', 'sb_captain'], ['poem', 'sb_ifstar'], ['trophy', 'sb_trophy']].forEach(([f, id]) => { if (!s[f] && stkHas(id)) { s[f] = 1; ch = true; } });
    if (!s.wreath && GAMES.every(([g]) => s.plays[g])) { s.wreath = 1; ch = true; }
    if (s.trophy && !s.trial) { s.trial = 1; ch = true; }
    if (ch) save(); return s;
  }
  const RELIC_OK = { conch: s => !!s.plays.sb_if, compass: s => !!s.plays.sb_detect, minute: s => !!(s.plays.sb_fast || s.plays.sb_p_ride), feather: s => !!s.poem, twinpearl: s => !!s.trophy };
  const LOOK_OK = { velvet: s => !!s.wreath, sundress: s => nPlaces() >= 3, captain: s => !!s.plays.sb_p_yacht, gala: s => !!s.trophy };
  const JW_OK = { sb_pearls: s => !!s.plays.sb_p_shell, sb_locket: s => !!s.plays.sb_fast, sb_cane: s => !!s.plays.sb_harbor, sb_seaglass: s => nPlaces() >= PLACES.length, sb_startiara: s => !!s.poem };
  function checkRewards() {
    const s = settle(); let n = 0;
    RELICS.forEach(r => { if (!s.relics[r.id] && RELIC_OK[r.id](s)) { s.relics[r.id] = 1; n++; s.fresh.push({ name: r.name, src: SART.base + 'sb26/sb_' + r.id + '.webp' }); } });
    LOOKS.forEach(l => { if (!s.looks[l.id] && LOOK_OK[l.id](s)) { s.looks[l.id] = 1; n++; s.fresh.push({ name: l.name, src: SART.base + 'chars/aspen_sb_' + l.id + '.webp' }); } });
    JEWELS.forEach(j => { if (!s.jw[j.id] && JW_OK[j.id](s)) { s.jw[j.id] = 1; n++; s.fresh.push({ name: j.name, src: WEARP(j.id) }); } });
    if (n) save();
    try { if (typeof syncRewards === 'function') syncRewards(); } catch (e) {}
    return n;
  }

  // ---- Aspen's closet (also shown inside Dress Up Aspen) ----
  function wearHtml(prefix) {
    const A = aspState(), on = A.on || {};
    const lk = '<button class="aspit sbit' + (!on.look ? ' on' : '') + '" data-look=""><img src="' + SART.base + 'chars/aspen_idle.webp" alt=""><span>Pink Princess Dress</span></button>' +
      LOOKS.map(l => { const open = lookOpen(l.id); return '<button class="aspit sbit' + (open ? '' : ' locked') + (on.look === l.id ? ' on' : '') + '" data-look="' + l.id + '"><img src="' + SART.base + 'chars/aspen_sb_' + l.id + '.webp" alt="">' + (open ? '<span>' + l.name + '</span>' : '<small>?</small>') + '</button>'; }).join('');
    const jw = JEWELS.map(j => { const open = jwOpen(j.id); return '<button class="aspit sbit' + (open ? '' : ' locked') + (on[j.slot] === j.id ? ' on' : '') + '" data-jw="' + j.id + '"><img src="' + WEARP(j.id) + '" alt="">' + (open ? '<span>' + j.name + '</span>' : '<small>?</small>') + '</button>'; }).join('');
    return '<div class="asprow sbrow"><div class="asprow-h">' + prefix + 'Christmas Dresses</div><div class="asprow-i">' + lk + '</div></div><div class="asprow sbrow"><div class="asprow-h">' + prefix + 'Christmas Jewelry</div><div class="asprow-i">' + jw + '</div></div>';
  }
  function bindWear(root, rerender) {
    root.querySelectorAll('.sbit').forEach(b => b.onclick = () => {
      const A = aspState(); if (!A.on) A.on = {};
      if (b.dataset.look !== undefined) {
        const id = b.dataset.look;
        if (id && !lookOpen(id)) { SND.boop(); wiggle(b); const l = LOOKS.find(x => x.id === id); speak(l ? l.how : L26.closetLock, { ch: 'celeste' }); return; }
        if (id) A.on.look = id; else delete A.on.look;
        save(); SND.pop(); rerender();
        const l = LOOKS.find(x => x.id === id); speak(l ? l.name + '! Looking great, Aspen!' : L26.off);
        return;
      }
      const j = JOF[b.dataset.jw]; if (!j) return;
      if (!jwOpen(j.id)) { SND.boop(); wiggle(b); speak(j.how, { ch: 'celeste' }); return; }
      if (A.on[j.slot] === j.id) delete A.on[j.slot]; else A.on[j.slot] = j.id;
      save(); SND.pop(); rerender(); if (A.on[j.slot] === j.id) speak(j.name + '! Looking great, Aspen!');
    });
  }
  function closetScreen() {
    let C = $('sbcloset'); if (C) return C;
    C = h('div', 'screen sbcloset'); C.id = 'sbcloset';
    C.innerHTML = '<div class="topbar"><button class="tb" id="sbClBack" aria-label="Back">' + ICON.back + '</button><div class="hdr">Aspen\'s Closet</div><div class="aspcnt" id="sbClCnt"></div></div><div class="aspwrap sbclwrap"><div class="aspstage sbclstage" id="sbClStage"></div><div class="aspcl sbclcl" id="sbClList"></div></div>';
    document.body.appendChild(C);
    $('sbClBack').onclick = () => { SND.tap(); closeAll26(); openHub({ quiet: true }); };
    return C;
  }
  function renderCloset() {
    const A = aspState(); $('sbClStage').innerHTML = aspenArt(A.on);
    const nOpen = LOOKS.filter(l => lookOpen(l.id)).length + JEWELS.filter(j => jwOpen(j.id)).length;
    $('sbClCnt').textContent = nOpen + ' of ' + (LOOKS.length + JEWELS.length);
    $('sbClList').innerHTML = wearHtml('');
    bindWear($('sbClList'), () => { renderCloset(); const st = $('sbClStage'); st.classList.remove('hop'); void st.offsetWidth; st.classList.add('hop'); });
  }
  function openCloset() { checkRewards(); closeAll26(); closetScreen(); show('sbcloset'); try { backTo = 'sbhub'; } catch (e) {} renderCloset(); speak(L26.closetHi, { ch: 'celeste' }); }
  try {
    const _ra26 = renderAspen;
    renderAspen = function (...a) {
      const r = _ra26.apply(this, a);
      try {
        checkRewards();
        const cl = $('aspCl'); if (cl) { const d = h('div', 'sbwrap26', wearHtml('St. Barths ')); cl.appendChild(d); bindWear(d, () => renderAspen()); }
        const base = AI; const nOpen = base.filter(aiOpen).length + LOOKS.filter(l => lookOpen(l.id)).length + JEWELS.filter(j => jwOpen(j.id)).length;
        if ($('aspCnt')) $('aspCnt').textContent = nOpen + ' of ' + (base.length + LOOKS.length + JEWELS.length);
      } catch (e) {}
      return r;
    };
  } catch (e) {}

  // ---- treasure chest ----
  function caseScreen() {
    let H = $('sbcase'); if (H) return H;
    H = h('div', 'screen rdcase sbcase'); H.id = 'sbcase';
    H.innerHTML = '<div class="topbar"><button class="tb" id="sbCaseHome" aria-label="Back">' + ICON.home + '</button><div class="hdr">Treasure Chest</div><div class="starcount" id="sbCaseStars"></div></div>' +
      '<div class="rdc-wrap"><div class="rdc-h">St. Barths Treasures</div><p class="rdc-sub">Tap a treasure. It only shares a clue, never the answer.</p>' +
      '<div class="rdc-sec">Relics</div><div class="rdc-grid" id="sbCaseRelics"></div><div class="rdc-sec">Christmas Dresses</div><div class="rdc-grid" id="sbCaseLooks"></div><div class="rdc-sec">Christmas Jewelry</div><div class="rdc-grid" id="sbCaseJw"></div>' +
      '<button type="button" class="rdc-color" id="sbCaseCloset">Open Aspen\'s Closet</button></div>';
    document.body.appendChild(H);
    $('sbCaseHome').onclick = () => { SND.tap(); closeAll26(); openHub({ quiet: true }); };
    $('sbCaseCloset').onclick = () => { SND.tap(); openCloset(); };
    return H;
  }
  const slot = (src, name, got, kind, id) => '<button type="button" class="rdc-slot' + (got ? ' got' : '') + '" data-kind="' + kind + '" data-id="' + id + '" aria-label="' + (got ? name : 'Locked treasure') + '"><img alt="" src="' + src + '"><b>' + (got ? name : '?') + '</b></button>';
  function openCase() {
    storyGen++; try { const L = $('story'); if (L) { L.className = 'story'; L.style.backgroundImage = ''; } hush(); } catch (e) {}
    checkRewards(); const s = S26(); closeAll26(); caseScreen(); setStars();
    try { backTo = 'sbhub'; } catch (e) {} show('sbcase');
    $('sbCaseRelics').innerHTML = RELICS.map(r => slot(SART.base + 'sb26/sb_' + r.id + '.webp', r.name, !!s.relics[r.id], 'relic', r.id)).join('');
    $('sbCaseLooks').innerHTML = LOOKS.map(l => slot(SART.base + 'chars/aspen_sb_' + l.id + '.webp', l.name, lookOpen(l.id), 'look', l.id)).join('');
    $('sbCaseJw').innerHTML = JEWELS.map(j => slot(WEARP(j.id), j.name, jwOpen(j.id), 'jw', j.id)).join('');
    document.querySelectorAll('#sbcase .rdc-slot').forEach(b => b.onclick = () => {
      SND.tap(); const k = b.dataset.kind, id = b.dataset.id;
      if (k === 'relic') { const r = RELICS.find(x => x.id === id); speak(s.relics[id] ? r.power : r.how, { ch: 'celeste' }); }
      else if (k === 'look') { const l = LOOKS.find(x => x.id === id); speak(lookOpen(id) ? l.name + '! Looking great, Aspen!' : l.how, lookOpen(id) ? {} : { ch: 'celeste' }); }
      else { const j = JOF[id]; speak(jwOpen(id) ? j.name + '! Looking great, Aspen!' : j.how, jwOpen(id) ? {} : { ch: 'celeste' }); }
    });
    speak(L26.caseHi, { ch: 'celeste' });
  }

  // ---- Céleste's Starlight Trial (final) ----
  const TRIAL_INTRO = [
    ['celeste', 'The Christmas star is rising over my cliff, Aspen. Tonight is the Starlight Trial.', 'wave'],
    ['celeste', 'Five lines of the poem. Five brave puzzles. Answer from a calm heart.', 'think'],
    ['marcus', 'Patience, Aspen. Slow is smooth, and smooth is strong.'],
    ['juniper', "I'm right here with you, Aspen. Let's begin!", 'wave']
  ];
  const TRIAL_END = [
    ['celeste', 'You kept your head, you trusted yourself, and you started again when it was hard.', 'think'],
    ['celeste', 'Yours is the Earth and everything that is in it, Aspen. Merry Christmas.', 'cheer'],
    ['gigi', 'Bravissima, Aspen! The whole harbor is glowing for you!', 'wave'],
    ['teri', 'I am so proud of you, Aspen!', 'wave'],
    ['juniper', 'You did it, Aspen! The Kipling Star is yours!', 'cheer']
  ];
  const TRIAL = [
    { id: 'head', title: 'Keep Your Head', line: 'If you can keep your head when all about you are losing theirs...', qs: [
      { who: 'celeste', say: 'Keep your head! The lights are flashing and everyone is shouting numbers. Quietly now: what is forty-six plus twenty-seven?', vis: '46 + 27', opts: ['73', '63', '613'], ans: '73', hint: 'Add the tens, then the ones, then trade ten ones for one more ten.' },
      { who: 'toulouse', say: 'Everyone on the dock says the boat leaves at five. The sign on the boat says six. What should we trust?', vis: '5? 6?', opts: ['the sign', 'the loudest voice', 'nobody at all'], ans: 'the sign', hint: 'Check the facts yourself, calmly, instead of following the noise.' }]},
    { id: 'trust', title: 'Trust Yourself', line: 'If you can trust yourself when all men doubt you...', qs: [
      { who: 'celeste', say: 'Three cottages: blue, pink and white. Teri is in the blue one. Teddy is not in the white one. GiGi is not in the pink one. Where is GiGi?', vis: 'blue · pink · white', opts: ['white', 'pink', 'blue'], ans: 'white', hint: 'Place the friend you know for sure first. Then cross out, one clue at a time.' },
      { who: 'gigi', say: 'A friend says nine plus nine is nineteen. Check it with doubles. What is it really?', vis: '9 + 9', opts: ['18', '19', '99'], ans: '18', hint: 'Double ten, then take away two.' }]},
    { id: 'triumph', title: 'Triumph and Disaster', line: 'If you can meet with Triumph and Disaster, and treat those two impostors just the same...', qs: [
      { who: 'celeste', say: 'You win one golf hole by two strokes, then lose the next hole by two strokes. Altogether, are you ahead, behind, or even?', vis: '+2   −2', opts: ['even', 'ahead', 'behind'], ans: 'even', hint: 'Two up and two down. Where does that leave you?' },
      { who: 'celeste', say: 'Treat them just the same. What is the wise thought after a big win?', vis: '🏆', opts: ['be kind and keep practicing', 'brag to everyone', 'stop practicing'], ans: 'be kind and keep practicing', hint: 'A win is a happy visitor. It does not change how hard you try.' }]},
    { id: 'tools', title: 'Worn-Out Tools', line: 'And stoop and build them up with worn-out tools...', qs: [
      { who: 'juniper', say: 'The string of lights is broken. Two, four, six, blank, ten, twelve. Which light is missing?', vis: '2, 4, 6, ?, 10, 12', opts: ['8', '7', '9'], ans: '8', hint: 'The lights hop by the same amount each time.' },
      { who: 'teddy', say: "A wave took nine of Teddy's twenty-five shells. Build it up again! How many shells are left?", vis: '25 − 9', opts: ['16', '14', '34'], ans: '16', hint: 'Take away ten, then give one back.' }]},
    { id: 'minute', title: 'The Unforgiving Minute', line: "If you can fill the unforgiving minute with sixty seconds' worth of distance run...", qs: [
      { who: 'celeste', say: 'One minute is sixty seconds. How many seconds are in three minutes?', vis: '3 minutes', opts: ['180', '90', '603'], ans: '180', hint: 'Six tens, three times. Count the tens, then write a zero.' },
      { who: 'celeste', say: "Then yours is the Earth and everything that's in it. What is the best way to spend one minute?", vis: '⏳', opts: ['helping a friend', 'sulking', 'teasing'], ans: 'helping a friend', hint: 'A good minute leaves the world a little kinder.' }]}
  ];
  let trialPhase = 0, trialQ = 0, trialLive = false, trialCur = null, trialBusy = false;
  function trialUnlocked() { const s = S26(); return !!(s.wreath || stkHas('sb_wreath')); }
  function esc26(x) { return String(x).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  function shuffle26(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function trialScreen() {
    let el = $('sbtrial'); if (el) return el;
    el = h('div', 'screen rdboss sbtrial'); el.id = 'sbtrial';
    el.innerHTML = '<div class="topbar"><button class="tb" id="sbTrHome" aria-label="Back">' + ICON.home + '</button><div class="hdr" id="sbTrHdr">Starlight Trial</div><div class="starcount"></div></div>' +
      '<div class="rdb-wrap"><div class="rdb-phase" id="sbTrPhase" aria-hidden="true"></div><div class="rdb-q sbtr-q" id="sbTrQ"></div><div class="rdb-cloud sbtr-cel" id="sbTrCel"></div><div class="rdb-opts" id="sbTrOpts"></div><button type="button" class="rdb-hint" id="sbTrHint">Hint</button></div>';
    document.body.appendChild(el);
    $('sbTrHome').onclick = () => { SND.tap(); closeAll26(); trialLive = false; openHub({ quiet: true }); };
    $('sbTrHint').onclick = () => { SND.tap(); if (trialCur) speak('Patience, Aspen. ' + trialCur.hint, { ch: 'marcus' }); };
    return el;
  }
  function openTrial() { if (!trialUnlocked()) { speak(L26.lock, { ch: 'celeste' }); return; } playLines('Starlight Trial', 'sb26/cliff.webp', TRIAL_INTRO, startTrial); }
  function startTrial() {
    trialPhase = 0; trialQ = 0; trialLive = true; trialBusy = false; trialCur = null;
    try { backTo = 'sbhub'; } catch (e) {} hushFx();
    const el = trialScreen();
    el.style.backgroundImage = 'linear-gradient(180deg,rgba(40,20,60,.10),rgba(40,20,60,.22) 70%),url(' + SART.base + 'sb26/cliff.webp)'; el.style.backgroundSize = 'cover'; el.style.backgroundPosition = 'center';
    try { document.body.classList.add('sb-trialing'); } catch (e) {}
    show('sbtrial'); try { const st = $('story'); if (st) st.classList.remove('on'); } catch (e) {}
    enterPhase();
  }
  function enterPhase() {
    hushFx(); const ph = TRIAL[trialPhase]; if (!ph) return winTrial();
    $('sbTrHdr').textContent = ph.title;
    $('sbTrPhase').innerHTML = TRIAL.map((p, i) => '<span class="rdb-dot' + (i === trialPhase ? ' on' : '') + (i < trialPhase ? ' did' : '') + '"></span>').join('');
    $('sbTrCel').innerHTML = '<img alt="Céleste" src="' + SART.base + 'chars/celeste_think.webp">';
    $('sbTrOpts').innerHTML = ''; $('sbTrHint').style.visibility = 'hidden';
    $('sbTrQ').textContent = ST.voice === false ? ph.line : ph.title;
    const my = trialPhase;
    speak(ph.line, { ch: 'celeste', onend: () => { if (trialLive && my === trialPhase && trialQ === 0 && !trialCur) showQ(); } });
    setTimeout(() => { if (trialLive && my === trialPhase && trialQ === 0 && !trialCur) showQ(); }, ST.voice === false ? 600 : 12000);
  }
  function showQ() {
    const it = TRIAL[trialPhase].qs[trialQ]; trialCur = it; trialBusy = false;
    $('sbTrQ').innerHTML = (ST.voice === false ? '<span>' + esc26(it.say) + '</span>' : '') + '<b class="sbtr-vis">' + esc26(it.vis) + '</b>';
    $('sbTrCel').innerHTML = '<img alt="" src="' + SART.base + (it.who === 'celeste' ? 'chars/celeste_wave.webp' : (it.who === 'gigi' ? 'chars/gigi_point.webp' : 'chars/' + it.who + '_wave.webp')) + '">';
    speak(it.say, { ch: it.who });
    $('sbTrOpts').innerHTML = shuffle26(it.opts).map(o => '<button type="button" class="rdb-opt" data-ok="' + (o === it.ans ? '1' : '0') + '">' + esc26(o) + '</button>').join('');
    $('sbTrOpts').querySelectorAll('.rdb-opt').forEach(b => b.onclick = () => onOpt(b));
    $('sbTrHint').style.visibility = '';
  }
  function onOpt(btn) {
    if (trialBusy || !trialCur) return;
    if (btn.dataset.ok === '1') { trialBusy = true; btn.classList.add('ok'); try { SND.ding(); } catch (e) {} setTimeout(advance, 420); }
    else { btn.classList.add('no'); try { SND.boop(); } catch (e) {} speak('Patience, Aspen. ' + trialCur.hint, { ch: 'marcus' }); setTimeout(() => btn.classList.remove('no'), 700); }
  }
  function advance() {
    trialQ += 1; const ph = TRIAL[trialPhase];
    if (ph && trialQ < ph.qs.length) { showQ(); return; }
    trialPhase += 1; trialQ = 0; trialCur = null;
    if (trialPhase >= TRIAL.length) winTrial(); else enterPhase();
  }
  function winTrial() {
    trialLive = false; trialBusy = false; trialCur = null;
    const s = S26(); s.trial = 1; s.trophy = 1; save();
    const first = stkAward('sb_trophy');
    try { checkRewards(); } catch (e) {}
    closeAll26();
    playLines('The Kipling Star', 'sb26/star.webp', TRIAL_END, () => {
      try { tile(); } catch (e) {}
      if (first) { try { stkReveal(() => { openHub({ quiet: true }); speak(L26.trophy, { ch: 'celeste' }); }); } catch (e) { openHub({ quiet: true }); speak(L26.trophy, { ch: 'celeste' }); } }
      else { openHub({ quiet: true }); speak(L26.trophy, { ch: 'celeste' }); }
    });
  }

  // ---- passport page ----
  try {
    const _pb26 = ppBuild;
    ppBuild = function (...a) { const out = _pb26.apply(this, a); if (!out.some(p => p.t === 'xmas')) out.push({ t: 'xmas', w: 'xmas', key: 'xmas:sbh', i: out.length, name: 'Christmas in St. Barths' }); return out; };
    const _ph26 = ppPageHtml;
    ppPageHtml = function (p, num) {
      if (!p || p.t !== 'xmas') return _ph26.call(this, p, num);
      const s = S26(); const open = !!(s.met || s.wreath || stkHas('sb_wreath')); const won = !!(s.trophy || stkHas('sb_trophy'));
      const st = [['sb_wreath', 'Wreath'], ['sb_fast', 'Math'], ['sb_captain', 'Captain'], ['sb_ifstar', 'If'], ['sb_trophy', 'Star']].map(([id, n]) => '<button class="pp25-g' + (stkHas(id) ? ' got' : '') + '" data-s="' + id + '"' + (open ? '' : ' disabled') + '><img alt="" src="' + SART.base + 'stickers/' + id + '.webp"><b>' + n + '</b></button>').join('');
      return '<div class="pp-pg pp25 pp26' + (open ? '' : ' lock') + '" data-k="xmas:sbh"><div class="pp-hd"><b>Christmas in St. Barths</b><small>Gustavia · Christmas week</small></div>' +
        '<div class="pp25-ph"><img alt="" src="' + SART.base + (won ? 'sb26/star.webp' : 'sb26/home.webp') + '"><button class="pp25-who" id="pp26Who" aria-label="Céleste"><img alt="" src="' + SART.base + 'chars/celeste_' + (won ? 'cheer' : 'wave') + '.webp"></button>' + (open ? '<span class="pp25-stamp">ST. BARTHS</span>' : '<span class="pp25-lk">?</span>') + '</div>' +
        '<div class="pp25-gs">' + st + '</div><div class="pp25-row"><button class="pp26-b pp25-b" data-a="hub"' + (open ? '' : ' disabled') + '>St. Barths</button><button class="pp26-b pp25-b" data-a="closet"' + (open ? '' : ' disabled') + '>Closet</button><button class="pp26-b pp25-b c" data-a="case"' + (open ? '' : ' disabled') + '>Treasures</button></div><div class="pp-foot"><span>' + num + '</span></div></div>';
    };
    const _rp26 = renderPP;
    renderPP = function (...a) {
      const r = _rp26.apply(this, a);
      try { const pg = document.querySelector('#ppBook .pp26'); if (pg) { const s = S26(); const open = !!(s.met || s.wreath || stkHas('sb_wreath')); const sb = $('pp26Who');
        if (sb) sb.onclick = () => { SND.pop(); try { bounceChr(sb); } catch (e) {} speak(open ? L26.passHi : L26.passLock, open ? { ch: 'celeste', who: sb } : { ch: 'juniper' }); };
        pg.querySelectorAll('.pp26-b').forEach(b => b.onclick = () => { SND.tap(); hush(); if (!open) { speak(L26.passLock, { ch: 'juniper' }); return; } if (b.dataset.a === 'hub') openHub(); else if (b.dataset.a === 'closet') openCloset(); else openCase(); }); } } catch (e) {}
      return r;
    };
    const _ps26 = ppSay;
    ppSay = function (...a) {
      try { const P = ppBuild(); const i = PPV.pg + (ppSingle() ? 0 : 1); const p = P[i] || P[PPV.pg];
        if ((p && p.t === 'xmas') || (P[PPV.pg] && P[PPV.pg].t === 'xmas')) { const s = S26(); if (s.met || s.wreath || stkHas('sb_wreath')) speak(L26.passHi, { ch: 'celeste', who: $('pp26Who') }); else speak(L26.passLock, { ch: 'juniper' }); return; } } catch (e) {}
      return _ps26.apply(this, a);
    };
  } catch (e) {}

  // ---- every line, for the pre-recorded voice harvest ----
  const lines26 = add => {
    STORY.forEach(([c, t]) => add(t, chOf(c)));
    POEM.forEach(([c, t]) => add(t, c));
    PLACES.forEach(pl => pl.lines.forEach(([c, t]) => add(t, chOf(c))));
    Object.entries(L26).forEach(([k, t]) => add(t, ['passLock'].includes(k) ? 'juniper' : k === 'fast' ? 'gigi' : k === 'captain' ? 'teri' : k === 'off' ? undefined : 'celeste'));
    Object.entries(HOW).forEach(([id, t]) => add(t, id === 'sb_fast' ? 'gigi' : id === 'sb_captain' ? 'teri' : 'celeste'));
    RELICS.forEach(r => { add(r.how, 'celeste'); add(r.power, 'celeste'); add(r.name + '! Looking great, Aspen!'); });
    LOOKS.forEach(l => { add(l.how, 'celeste'); add(l.name + '! Looking great, Aspen!'); });
    JEWELS.forEach(j => { add(j.how, 'celeste'); add(j.name + '! Looking great, Aspen!'); });
    TRIAL_INTRO.forEach(([c, t]) => add(t, c)); TRIAL_END.forEach(([c, t]) => add(t, c));
    TRIAL.forEach(ph => { add(ph.title); add(ph.line, 'celeste'); ph.qs.forEach(it => { add(it.say, it.who); add('Patience, Aspen. ' + it.hint, 'marcus'); it.opts.forEach(o => add(o)); }); });
    add('Starlight Trial'); add('Hint');
    try {
      const Z = window.SB26; if (!Z) return;
      const HS = Z.HINTS || (window.RD25 && RD25.HINTS) || [];
      Object.entries(Z.B).forEach(([bank, rows]) => rows.forEach(r => { add(r[0], Z.WHO[bank]); HS.forEach(p => add('Patience, Aspen. ' + p + ' ' + r[3], 'marcus')); }));
      Object.values(Z.SAY_CODE).forEach(t => add(t, 'teri')); HS.forEach(p => add('Patience, Aspen. ' + p + ' ' + Z.HINT_CODE, 'marcus'));
    } catch (e) {}
  };
  { const _x = typeof extraVoLines === 'function' ? extraVoLines : function () {}; extraVoLines = function (add, gen) { _x(add, gen); lines26(add); }; }

  window.SB26W = { state: S26, story: sbStory, openHub, openPoem, openCase, openCloset, openTrial, openPlace, tile, checkRewards, GAMES, FAST, PLACES, STORY, POEM, L26, RELICS, LOOKS, JEWELS, TRIAL, TRIAL_INTRO, TRIAL_END, HOW, lines26, trialUnlocked, wearHtml };
  try { if ($('home') && $('home').classList.contains('on')) tile(); } catch (e) {}
})();
