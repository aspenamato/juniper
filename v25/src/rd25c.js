// ---------- v25 (t127u): Rainy Day starter games. Injected at //@@TRAVEL in content.js. ----------
IC.I.puddle = `<ellipse cx="50" cy="62" rx="36" ry="16" fill="#5eb3e8" stroke="#2a6fa0" stroke-width="3"/><ellipse cx="40" cy="58" rx="10" ry="5" fill="#fff" opacity=".45"/>`;
const RD25 = {
  img: (who, p) => `<img class="rd25i" alt="" src="../art/chars/${who}_${p || 'idle'}.webp">`,
  drops: n => `<div class="rd25drops">${Array.from({ length: n }, () => `<svg viewBox="0 0 40 56"><path d="M20 4 C20 4 6 24 6 34 a14 14 0 0 0 28 0 C34 24 20 4 20 4Z" fill="#4aa7e0" stroke="#1f5f8a" stroke-width="2"/></svg>`).join('')}</div>`,
  word: (vals) => shuffle([...new Set(vals)]).map(v => ({ h: `<span class="wd">${v}</span>`, v }))
};

// English: CVC, digraphs, rain vocabulary, short sentences
RD25.words = () => {
  const kinds = ['cvc', 'dig', 'vocab', 'sent'];
  const k = pick(kinds);
  if (k === 'cvc') {
    const sets = [['wet', 'net', 'pet'], ['mud', 'bud', 'cup'], ['hat', 'cap', 'cat'], ['pan', 'pen', 'pin'], ['top', 'tap', 'tip']];
    const g = pick(sets); const ans = g[0];
    return choice(`Drizzle hears a rainy word. Which word is ${ans}?`, RD25.img('drizzle', 'wave') + big(ans[0].toUpperCase() + ans.slice(1).replace(/./g, ' _')), RD25.word(g), ans,
      'Say each sound slowly, then blend them together. Look at the first letter.', { kind: 'word', k });
  }
  if (k === 'dig') {
    const qs = [
      ['rain', 'The long A sound can be the letters A I together. Which word is a weather word with A I?', ['rain', 'ran', 'run']],
      ['coat', 'The letters O A can make a long O. Which word is something you wear in the rain?', ['coat', 'cot', 'cat']],
      ['boot', 'Two O letters can make a long U sound. Which word is something you wear on a wet day?', ['boot', 'bat', 'bet']],
      ['shop', 'S H together make one sound. Which word starts with that sound?', ['shop', 'sop', 'top']],
      ['chip', 'C H together make one sound. Which word starts with that sound?', ['chip', 'cap', 'sip']],
      ['when', 'W H together make one sound. Which word starts with that sound?', ['when', 'win', 'hen']]
    ];
    const [ans, say, opts] = pick(qs);
    return choice(say, RD25.img('drizzle', 'idle') + big(ans[0].toUpperCase() + '_'.repeat(ans.length - 1)), RD25.word(opts), ans,
      'Listen for the special letter team. Two letters can make one sound.', { kind: 'word', k });
  }
  if (k === 'vocab') {
    const qs = [
      ['puddle', 'A little pool of water on the path is a…', ['puddle', 'pillow', 'pebble']],
      ['cloud', 'The gray fluff in the sky that holds the rain is a…', ['cloud', 'clown', 'crown']],
      ['storm', 'A very wild, noisy rain is called a…', ['storm', 'story', 'store']],
      ['splash', 'The sound your boot makes in a puddle is…', ['splash', 'hush', 'snap']]
    ];
    const [ans, say, opts] = pick(qs);
    return choice(say, RD25.img('drizzle', 'point' in {} ? 'wave' : 'wave') + big('?'), RD25.word(opts), ans,
      'Picture the park in the rain. Which word fits the picture in your mind?', { kind: 'word', k });
  }
  const sents = [
    ['The rain is wet.', 'wet', 'Read the sentence. What is the rain like?', ['wet', 'red', 'hot']],
    ['I hop in a puddle.', 'puddle', 'Read the sentence. Where do I hop?', ['puddle', 'bed', 'box']],
    ['My coat keeps me warm.', 'coat', 'Read the sentence. What keeps me warm?', ['coat', 'kite', 'cake']]
  ];
  const [sent, ans, say, opts] = pick(sents);
  return choice(say, RD25.img('drizzle', 'idle') + `<div class="sent rd25sent">${esc(sent)}</div>`, RD25.word(opts), ans,
    'Read the whole sentence slowly. Then look for the word that answers the question.', { kind: 'word', k: 'sent' });
};

// Spanish rain words, numbers, colors — Spanish in «guillemets» so it uses the Spanish voice
RD25.SPAN = [
  ['lluvia', 'rain', 'Think of drops falling from the sky.'],
  ['paraguas', 'umbrella', 'Think of the thing you hold over your head.'],
  ['botas', 'boots', 'Think of what you put on your feet in a puddle.'],
  ['nube', 'cloud', 'Think of the soft gray shape in the sky.'],
  ['trueno', 'thunder', 'Think of the deep rumble after a flash.'],
  ['relámpago', 'lightning', 'Think of a quick bright zigzag in the sky.'],
  ['charco', 'puddle', 'Think of a little pool on the path.'],
  ['arcoíris', 'rainbow', 'Think of the colors that can come after the storm.']
];
RD25.NUMES = 'cero,uno,dos,tres,cuatro,cinco,seis,siete,ocho,nueve,diez,once,doce,trece,catorce,quince,dieciséis,diecisiete,dieciocho,diecinueve,veinte'.split(',');
RD25.COLRES = [['rojo', 'red'], ['azul', 'blue'], ['amarillo', 'yellow'], ['verde', 'green'], ['naranja', 'orange'], ['morado', 'purple']];
RD25.lluvia = () => {
  const k = pick(['vocab', 'num', 'color']);
  if (k === 'num') {
    const n = int(1, 20); const ans = n;
    const wrong = [n + 1, n - 1, n + 2, n + 5].filter(v => v >= 1 && v <= 20 && v !== n).slice(0, 2);
    return choice(`Lola counts in the rain. «${RD25.NUMES[n]}». What number is that?`, RD25.img('lola', 'wave') + big(`«${RD25.NUMES[n]}»`), valOpts([ans, ...wrong]), ans,
      'Listen to the Spanish number. Count up from one if you need to.', { kind: 'numes', n });
  }
  if (k === 'color') {
    const [es, en] = pick(RD25.COLRES);
    const opts = [en, ...sample(RD25.COLRES.map(x => x[1]).filter(x => x !== en), 2)];
    return choice(`What color is «${es}»?`, RD25.img('lola', 'idle') + big(`«${es}»`), RD25.word(opts), en,
      'Say the Spanish color out loud. Which English color matches it?', { kind: 'color' });
  }
  const [es, en, h] = pick(RD25.SPAN);
  const opts = [en, ...sample(RD25.SPAN.map(x => x[1]).filter(x => x !== en), 2)];
  return choice(`Lola says «${es}». What does that mean?`, RD25.img('lola', 'wave') + big(`«${es}»`), RD25.word(opts), en, h, { kind: 'span', es });
};

// Math: add/sub within 20, make-ten, skip count, compare, word problems
RD25.dropsQ = () => {
  const k = pick(['add', 'sub', 'ten', 'skip', 'cmp', 'wp']);
  if (k === 'add' || k === 'sub') {
    let a, b, ans, say, expr;
    if (k === 'add') { a = int(2, 12); b = int(1, Math.min(9, 20 - a)); ans = a + b; expr = `${a}+${b}`; say = `Ripple sees ${a} raindrops, then ${b} more. How many in all?`; }
    else { a = int(8, 18); b = int(1, Math.min(8, a - 1)); ans = a - b; expr = `${a}-${b}`; say = `Ripple had ${a} raindrops. ${b} slipped away. How many are left?`; }
    const show = k === 'add' ? RD25.drops(a) + `<span class="rd25plus">+</span>` + RD25.drops(b) : RD25.drops(a) + `<span class="rd25plus">− ${b}</span>`;
    return choice(say, RD25.img('ripple', 'wave') + show, valOpts([ans, ans + 1, ans > 1 ? ans - 1 : ans + 2, ans + 2].slice(0, 3)), ans,
      k === 'add' ? 'Start at the first number. Count on by ones for the second number.' : 'Start at the first number. Count back by ones.', { kind: 'arith', expr });
  }
  if (k === 'ten') {
    const a = int(1, 9); const ans = 10 - a; const expr = `10-${a}`;
    return choice(`Make ten with Ripple! ${a} and what make ten?`, RD25.img('ripple', 'idle') + big(`${a} + ? = 10`), valOpts([ans, ans + 1, ans > 1 ? ans - 1 : ans + 2]), ans,
      'Ten is a full ten-frame. How many empty spaces are left?', { kind: 'arith', expr });
  }
  if (k === 'skip') {
    const step = pick([2, 5, 10]); const start = step; const seq = [0, 1, 2, 3].map(i => start + step * i); const b = pick([1, 2, 3]); const ans = seq[b];
    return choice(`Count by ${step === 2 ? 'twos' : step === 5 ? 'fives' : 'tens'} with the raindrops. What number is missing?`, RD25.img('ripple', 'cheer') + big(seq.map((v, i) => i === b ? '?' : v).join(', ')),
      valOpts([ans, ans + step, ans > step ? ans - step : ans + step * 2]), ans,
      `Hop by ${step === 2 ? 'twos' : step === 5 ? 'fives' : 'tens'}. Add that many to the number before the blank.`, { kind: 'skip', step, seq, blank: b });
  }
  if (k === 'cmp') {
    let a = int(3, 12), b = int(3, 12); if (a === b) b = a + pick([1, 2, -1].filter(d => a + d >= 1));
    const ans = a > b ? a : b;
    const third = [Math.abs(a - b), a + b, a + 1, b + 1].find(v => v && v !== a && v !== b) || a + 2;
    return choice('Which puddle has more raindrops?', `<div class="rd25cmp">${RD25.drops(a)}<span class="rd25or">or</span>${RD25.drops(b)}</div>`, valOpts([a, b, third]), ans,
      'Count the drops in each puddle. The bigger count has more.', { kind: 'cmp', a, b });
  }
  const a = int(4, 9), b = int(2, 8), ans = a + b, expr = `${a}+${b}`;
  return choice(`A puddle holds ${a} drops. Then ${b} more drops fall in. How many drops now?`, RD25.img('ripple', 'wave') + big(`${a} + ${b}`), valOpts([ans, a, b, ans + 1].slice(0, 3)), ans,
    'This is a putting-together story. Add the two numbers.', { kind: 'arith', expr });
};

// Logic: odd one out, sequences, if-then
RD25.logic = () => {
  const k = pick(['odd', 'seq', 'if']);
  if (k === 'odd') {
    const qs = [
      [['boot', 'boot', 'boot', 'hat'], 'hat', 'Three things match. Which one does not belong?'],
      [['rain', 'cloud', 'storm', 'toast'], 'toast', 'Three words go with weather. Which one does not belong?'],
      [['2', '4', '6', '9'], '9', 'Three numbers hop by twos. Which one does not belong?'],
      [['blue', 'yellow', 'red', 'boot'], 'boot', 'Three are colors. Which one does not belong?']
    ];
    const [arr, ans, say] = pick(qs);
    return choice(say, RD25.img('marcus', 'idle') + `<div class="rd25row">${arr.map(w => `<span class="rd25chip">${esc(w)}</span>`).join('')}</div>`, RD25.word(arr), ans,
      'Find the group that belongs together. The leftover one is the odd one.', { kind: 'odd' });
  }
  if (k === 'seq') {
    const qs = [
      [['rain', 'boot', 'rain', 'boot', '?'], 'rain', ['rain', 'sun', 'hat'], 'What comes next in the pattern?'],
      [['1', '2', '3', '?'], '4', ['4', '5', '2'], 'What number comes next?'],
      [['drop', 'drop', 'puddle', 'drop', 'drop', '?'], 'puddle', ['puddle', 'drop', 'cloud'], 'What comes next in the pattern?']
    ];
    const [seq, ans, opts, say] = pick(qs);
    return choice(say, big(seq.join('  ·  ')), RD25.word(opts), ans,
      'Look at the pattern. What repeats, and what should come next?', { kind: 'seq' });
  }
  const qs = [
    ['If it is raining, what do we take?', 'umbrella', ['umbrella', 'sled', 'kite'], 'Think of the if. Then think of the then. What belongs with rain?'],
    ['If the path is full of puddles, what do we put on our feet?', 'boots', ['boots', 'slippers', 'skates'], 'Think of staying dry and safe on a wet path.'],
    ['If we hear thunder, what is a calm first step?', 'count to three', ['count to three', 'shout', 'run'], 'Marcus would go slowly. What helps a busy feeling settle?']
  ];
  const [say, ans, opts, h] = pick(qs);
  return choice(say, RD25.img('marcus', 'idle') + big('If… then…'), RD25.word(opts), ans, h, { kind: 'if' });
};

// Coding: Bee-Bot-style 4x4 grid, pick the command list (Slice 1 uses choice, not a free editor)
RD25.gridHtml = (n, start, goal, puddles) => {
  let cells = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const isS = x === start[0] && y === start[1], isG = x === goal[0] && y === goal[1], isP = puddles.some(([px, py]) => px === x && py === y);
    cells += `<i class="${isS ? 's' : isG ? 'g' : isP ? 'p' : ''}">${isS ? '★' : isG ? '✿' : isP ? '💧' : ''}</i>`;
  }
  return `<div class="rd25grid" style="--n:${n}">${cells}</div>`;
};
RD25.run = (n, start, cmds, puddles, goal) => {
  let x = start[0], y = start[1];
  for (const c of cmds) {
    if (c === 'R') x++; else if (c === 'L') x--; else if (c === 'U') y--; else if (c === 'D') y++;
    if (x < 0 || y < 0 || x >= n || y >= n) return 'out';
    if (puddles.some(([px, py]) => px === x && py === y)) return 'puddle';
  }
  return (x === goal[0] && y === goal[1]) ? 'goal' : 'miss';
};
RD25.expand = s => { // "R3U" or "RRU" or "repeat 3: right"
  if (/repeat/i.test(s)) { const m = s.match(/repeat\s+(\d+):\s*(\w+)/i); if (m) return Array(+m[1]).fill({ right: 'R', left: 'L', up: 'U', down: 'D' }[m[2]] || m[2][0].toUpperCase()); }
  return s.replace(/\s+/g, '').replace(/right/ig, 'R').replace(/left/ig, 'L').replace(/up/ig, 'U').replace(/down/ig, 'D').split('');
};
RD25.label = cmds => {
  const N = { R: 'right', L: 'left', U: 'up', D: 'down' };
  // compress runs into "repeat k: dir" when k>=3
  const out = []; let i = 0;
  while (i < cmds.length) { let j = i; while (j < cmds.length && cmds[j] === cmds[i]) j++; const k = j - i; if (k >= 3) out.push(`repeat ${k}: ${N[cmds[i]]}`); else for (let t = 0; t < k; t++) out.push(N[cmds[i]]); i = j; }
  return out.join(', ');
};
RD25.path = () => {
  const n = 4, start = [0, 3], goal = [3, 0];
  const puddles = pick([[[1, 2], [2, 2], [1, 1]], [[2, 3], [2, 1], [1, 0]], [[0, 1], [1, 1], [2, 2]], [[1, 3], [1, 1], [3, 2]]]);
  const goods = [['R', 'R', 'R', 'U', 'U', 'U'], ['U', 'U', 'R', 'R', 'U', 'R'], ['R', 'U', 'R', 'U', 'R', 'U']].filter(c => RD25.run(n, start, c, puddles, goal) === 'goal');
  const good = goods.length ? pick(goods) : (() => { // search a simple path
    const dirs = ['R', 'U', 'L', 'D']; const q = [[start, []]]; const seen = new Set(['0,3']);
    while (q.length) { const [p, path] = q.shift(); if (p[0] === goal[0] && p[1] === goal[1]) return path; for (const d of dirs) { const r = RD25.run(n, p, [d], puddles, goal); const nx = p[0] + (d === 'R' ? 1 : d === 'L' ? -1 : 0), ny = p[1] + (d === 'D' ? 1 : d === 'U' ? -1 : 0); const k = nx + ',' + ny; if (r !== 'out' && r !== 'puddle' && !seen.has(k) && path.length < 8) { seen.add(k); q.push([[nx, ny], path.concat(d)]); } } }
    return ['R', 'R', 'R', 'U', 'U', 'U'];
  })();
  const ans = RD25.label(good);
  const wrongs = [
    RD25.label(good.slice().reverse()),
    RD25.label(good.map(c => ({ R: 'L', L: 'R', U: 'D', D: 'U' }[c]))),
    'right, down, right'
  ].filter(w => w !== ans && RD25.run(n, start, RD25.expand(w), puddles, goal) !== 'goal');
  const opts = RD25.word([ans, ...wrongs.slice(0, 2)]);
  const kind = pick(['path', 'debug', 'ifrain']);
  if (kind === 'ifrain') {
    return choice('Bolt wants a rule. If the next square is a puddle, what should Bolt do?', RD25.img('bolt', 'wave') + RD25.gridHtml(n, start, goal, puddles) + `<div class="rd25hintline">★ is Bolt. ✿ is the flower. 💧 is a puddle.</div>`,
      RD25.word(['go around it', 'jump in', 'turn off']), 'go around it',
      'A puddle is a block. A good program stays out of blocks and finds another way.', { kind: 'code', rule: 1 });
  }
  const say = kind === 'debug'
    ? 'Bolt wrote a path, but it steps in a puddle. Which path gets Bolt to the flower and stays dry?'
    : 'Help Bolt walk to the flower. Stay out of the puddles. Which commands work?';
  return choice(say, RD25.img('bolt', 'idle') + RD25.gridHtml(n, start, goal, puddles) + `<div class="rd25hintline">★ start. ✿ flower. 💧 puddle. Up means toward the top of the grid.</div>`,
    opts, ans, 'Start at the star. Move one square at a time. Do not step on a puddle or leave the grid.', { kind: 'code', cmds: good.join('') });
};

// Kid-sized stoicism with Marcus
RD25.calm = () => {
  const qs = [
    ['We cannot stop the rain. What CAN we choose?', 'our boots', ['our boots', 'the clouds', 'the thunder'], 'Some things are up to us, and some things are not. Clothes and kind choices are up to us.'],
    ['The thunder is loud. What is a calm first step?', 'count to three', ['count to three', 'a big shout', 'covering both ears and hiding all day'], 'Give your body a quiet moment to feel safe again.'],
    ['Marcus cares more about how we try than about a perfect score. What matters most?', 'trying our best', ['trying our best', 'never missing', 'being first'], 'Effort is the part we can choose, every time.'],
    ['A cloudy friend sounds grumpy. What is a kind first step?', 'ask if he is okay', ['ask if he is okay', 'yell back', 'ignore him'], 'Kindness starts with a gentle question, not a fight.'],
    ['Aspen wanted to golf, skate and blade, but it rained. What is a brave thought?', 'we can still have a good day', ['we can still have a good day', 'the day is ruined', 'we should be angry at the sky'], 'Plans can change. We can still choose a good next step.']
  ];
  const [say, ans, opts, h] = pick(qs);
  return choice(say, RD25.img('marcus', 'idle') + big('A calm thought'), RD25.word(opts), ans, h, { kind: 'stoic' });
};

add('rd_words', 'read', 'Rain Words with Drizzle', 'drizzle', 'Rainy words, letter teams, and little sentences.', 'rain', RD25.words);
add('rd_lluvia', 'spanish', '«Lluvia» Words', 'lola', 'Spanish rain words, numbers and colors.', 'rain', RD25.lluvia);
add('rd_drops', 'math', "Ripple's Raindrops", 'ripple', 'Add, subtract, make ten, and count the drops.', 'rain', RD25.dropsQ);
add('rd_logic', 'logic', 'Rainy Puzzles', 'marcus', 'Patterns, odd one out, and if-then thinking.', 'rain', RD25.logic);
add('rd_path', 'logic', "Bolt's Puddle Path", 'bolt', 'Give Bolt commands. Stay out of the puddles!', 'rain', RD25.path);
add('rd_calm', 'logic', "Marcus's Calm Breath", 'marcus', 'We cannot stop the rain. We can choose our boots.', 'rain', RD25.calm, 4);

RD25.hint = hint; RD25.HINTS = HINTS;
globalThis.RD25 = RD25;
