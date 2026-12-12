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
    return choice(`Isa hears a rainy word. Which word is ${ans}?`, RD25.img('isa', 'wave') + big(ans[0].toUpperCase() + ans.slice(1).replace(/./g, ' _')), RD25.word(g), ans,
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
    return choice(say, RD25.img('isa', 'idle') + big(ans[0].toUpperCase() + '_'.repeat(ans.length - 1)), RD25.word(opts), ans,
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
    return choice(say, RD25.img('isa', 'point' in {} ? 'wave' : 'wave') + big('?'), RD25.word(opts), ans,
      'Picture the park in the rain. Which word fits the picture in your mind?', { kind: 'word', k });
  }
  const sents = [
    ['The rain is wet.', 'wet', 'Read the sentence. What is the rain like?', ['wet', 'red', 'hot']],
    ['I hop in a puddle.', 'puddle', 'Read the sentence. Where do I hop?', ['puddle', 'bed', 'box']],
    ['My coat keeps me warm.', 'coat', 'Read the sentence. What keeps me warm?', ['coat', 'kite', 'cake']]
  ];
  const [sent, ans, say, opts] = pick(sents);
  return choice(say, RD25.img('isa', 'idle') + `<div class="sent rd25sent">${esc(sent)}</div>`, RD25.word(opts), ans,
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
    return choice(`Coquí counts in the rain. «${RD25.NUMES[n]}». What number is that?`, RD25.img('coqui', 'wave') + big(`«${RD25.NUMES[n]}»`), valOpts([ans, ...wrong]), ans,
      'Listen to the Spanish number. Count up from one if you need to.', { kind: 'numes', n });
  }
  if (k === 'color') {
    const [es, en] = pick(RD25.COLRES);
    const opts = [en, ...sample(RD25.COLRES.map(x => x[1]).filter(x => x !== en), 2)];
    return choice(`What color is «${es}»?`, RD25.img('coqui', 'idle') + big(`«${es}»`), RD25.word(opts), en,
      'Say the Spanish color out loud. Which English color matches it?', { kind: 'color' });
  }
  const [es, en, h] = pick(RD25.SPAN);
  const opts = [en, ...sample(RD25.SPAN.map(x => x[1]).filter(x => x !== en), 2)];
  return choice(`Coquí says «${es}». What does that mean?`, RD25.img('coqui', 'wave') + big(`«${es}»`), RD25.word(opts), en, h, { kind: 'span', es });
};

// Math: add/sub within 20, make-ten, skip count, compare, word problems
RD25.dropsQ = () => {
  const k = pick(['add', 'sub', 'ten', 'skip', 'cmp', 'wp']);
  if (k === 'add' || k === 'sub') {
    let a, b, ans, say, expr;
    if (k === 'add') { a = int(2, 12); b = int(1, Math.min(9, 20 - a)); ans = a + b; expr = `${a}+${b}`; say = `Isa sees ${a} raindrops, then ${b} more. How many in all?`; }
    else { a = int(8, 18); b = int(1, Math.min(8, a - 1)); ans = a - b; expr = `${a}-${b}`; say = `Isa had ${a} raindrops. ${b} slipped away. How many are left?`; }
    const show = k === 'add' ? RD25.drops(a) + `<span class="rd25plus">+</span>` + RD25.drops(b) : RD25.drops(a) + `<span class="rd25plus">− ${b}</span>`;
    return choice(say, RD25.img('isa', 'wave') + show, valOpts([ans, ans + 1, ans > 1 ? ans - 1 : ans + 2, ans + 2].slice(0, 3)), ans,
      k === 'add' ? 'Start at the first number. Count on by ones for the second number.' : 'Start at the first number. Count back by ones.', { kind: 'arith', expr });
  }
  if (k === 'ten') {
    const a = int(1, 9); const ans = 10 - a; const expr = `10-${a}`;
    return choice(`Make ten with Isa! ${a} and what make ten?`, RD25.img('isa', 'idle') + big(`${a} + ? = 10`), valOpts([ans, ans + 1, ans > 1 ? ans - 1 : ans + 2]), ans,
      'Ten is a full ten-frame. How many empty spaces are left?', { kind: 'arith', expr });
  }
  if (k === 'skip') {
    const step = pick([2, 5, 10]); const start = step; const seq = [0, 1, 2, 3].map(i => start + step * i); const b = pick([1, 2, 3]); const ans = seq[b];
    return choice(`Count by ${step === 2 ? 'twos' : step === 5 ? 'fives' : 'tens'} with the raindrops. What number is missing?`, RD25.img('isa', 'cheer') + big(seq.map((v, i) => i === b ? '?' : v).join(', ')),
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
  return choice(`A puddle holds ${a} drops. Then ${b} more drops fall in. How many drops now?`, RD25.img('isa', 'wave') + big(`${a} + ${b}`), valOpts([ans, a, b, ans + 1].slice(0, 3)), ans,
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
    return choice('Sam wants a rule. If the next square is a puddle, what should Sam do?', RD25.img('sam', 'wave') + RD25.gridHtml(n, start, goal, puddles) + `<div class="rd25hintline">★ is Sam. ✿ is the flower. 💧 is a puddle.</div>`,
      RD25.word(['go around it', 'jump in', 'turn off']), 'go around it',
      'A puddle is a block. A good program stays out of blocks and finds another way.', { kind: 'code', rule: 1 });
  }
  const say = kind === 'debug'
    ? 'Sam wrote a path, but it steps in a puddle. Which path gets Sam to the flower and stays dry?'
    : 'Help Sam walk to the flower. Stay out of the puddles. Which commands work?';
  return choice(say, RD25.img('sam', 'idle') + RD25.gridHtml(n, start, goal, puddles) + `<div class="rd25hintline">★ start. ✿ flower. 💧 puddle. Up means toward the top of the grid.</div>`,
    opts, ans, 'Start at the star. Move one square at a time. Do not step on a puddle or leave the grid.', { kind: 'code', cmds: good.join('') });
};

// Kid-sized stoicism with Marcus
RD25.calm = () => { /* marcus images restored below */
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

add('rd_words', 'read', 'Rain Words with Isa', 'isa', 'Rainy words, letter teams, and little sentences.', 'rain', RD25.words);
add('rd_lluvia', 'spanish', '«Lluvia» Words', 'coqui', 'Spanish rain words, numbers and colors.', 'rain', RD25.lluvia);
add('rd_drops', 'math', "Isa's Raindrops", 'isa', 'Add, subtract, make ten, and count the drops.', 'rain', RD25.dropsQ);
add('rd_logic', 'logic', 'Rainy Puzzles', 'marcus', 'Patterns, odd one out, and if-then thinking.', 'rain', RD25.logic);
add('rd_path', 'logic', "Sam's Puddle Path", 'sam', 'Give Sam commands. Stay out of the puddles!', 'rain', RD25.path);
add('rd_calm', 'logic', "Marcus's Calm Breath", 'marcus', 'We cannot stop the rain. We can choose our boots.', 'rain', RD25.calm, 4);


// ----- Slice 2: Fast Math (Isa) and Spot the Trap (Marcus), plus place games -----
RD25.coins = n => `<div class="rd25row">${Array.from({length:n},()=>'<span class="rd25chip">¢</span>').join('')}</div>`;
RD25.fast = () => {
  const k = pick(['ten','dbl','nine','tens','turn','fam','zero','pct','half','money','round','comp','clock','golf','laps']);
  if (k === 'ten') {
    const a = pick([8,7,9,6]); const b = pick([5,4,6,3].filter(x => a+x<=20 && a+x>=10)); const ans = a+b;
    return choice('Isa uses a make-ten trick. What is the total?', RD25.img('isa','wave')+big(`${a} + ${b}`), valOpts([ans, a+b-1, 10]), ans,
      'Split the smaller number so the first number can fill a ten. Then add what is left.', {kind:'arith', expr:`${a}+${b}`});
  }
  if (k === 'dbl') {
    const d = pick([4,5,6,7,8]); const ans = d+d+1;
    return choice('Near-doubles! What is this sum?', RD25.img('isa','cheer')+big(`${d} + ${d+1}`), valOpts([ans, d+d, ans+1]), ans,
      'Think of the double first. Then add one more.', {kind:'arith', expr:`${d}+${d+1}`});
  }
  if (k === 'nine') {
    const a = pick([6,7,8,12,15]); const add = pick([true,false]);
    const ans = add ? a+9 : a-9; const expr = add ? `${a}+9` : `${a}-9`;
    return choice(add ? 'A plus-nine trick. What is the answer?' : 'A minus-nine trick. What is the answer?', RD25.img('isa','idle')+big(expr),
      valOpts([ans, add?a+10:a-10, add?a+8:a-8]), ans,
      add ? 'Add ten, then take away one.' : 'Take away ten, then add one back.', {kind:'arith', expr});
  }
  if (k === 'tens') {
    const a = pick([20,30,40,50]); const b = pick([10,20,30]); const ans = a+b;
    return choice('Adding tens. What is the new number?', RD25.img('isa','wave')+big(`${a} + ${b}`), valOpts([ans, a+b-10, a+b+10]), ans,
      'Only the tens digit changes. Count the tens, then write the same ones digit.', {kind:'arith', expr:`${a}+${b}`});
  }
  if (k === 'turn') {
    const a = pick([3,4,2,5]); const b = pick([8,9,7]); const ans = a+b;
    return choice('Turn-around facts! What is the sum?', RD25.img('isa','wave')+big(`${a} + ${b}`), valOpts([ans, a, b]), ans,
      'You can start with the bigger number and count on the smaller one. The order of addends does not change the sum.', {kind:'arith', expr:`${a}+${b}`});
  }
  if (k === 'fam') {
    const a = pick([3,4,5,6]); const b = pick([7,8,9]); const s = a+b;
    return choice('This is a fact family. What number completes it?', RD25.img('isa','idle')+big(`${a} + ${b} = ${s}    ${s} − ${a} = ?`), valOpts([b, a, s]), b,
      'Subtraction can be thought of as addition. The same three numbers belong together.', {kind:'arith', expr:`${s}-${a}`});
  }
  if (k === 'zero') {
    const a = pick([4,6,7,9]); const times = pick([true,false]);
    const ans = times ? a*10 : a; const show = times ? `${a} × 10` : `${a}0 ÷ 10`;
    return choice(times ? 'Times ten. What happens to the number?' : 'Divide by ten. What is left?', RD25.img('isa','cheer')+big(show),
      valOpts([ans, times?a:a*10, times?a+10:a-1]), ans,
      times ? 'Times ten writes a zero on the end.' : 'Dividing by ten crosses off a zero.', {kind:'arith', expr: times?`${a}*10`:`${a*10}/10`});
  }
  return RD25.fast2(k);
};
RD25.fast2 = (k) => {
  if (k === 'pct') {
    const kind = pick(['10','50','25','sale','t10']);
    if (kind==='10') {
      const p = pick([30,50,70,200,40]); const ans = p/10;
      return choice('Cross off a zero to find ten percent. What is ten percent of this number?', RD25.img('isa','wave')+big(`10% of ${p}`),
        valOpts([ans, 0, p/5]), ans,
        'Ten percent is one tenth. For a number that ends in zero, crossing off a zero finds that tenth.', {kind:'arith', expr:`${p}/10`});
    }
    if (kind==='50') {
      const p = pick([8,10,12,20,40]); const ans = p/2;
      return choice('Fifty percent is a special shortcut. What is fifty percent of this number?', RD25.img('isa','idle')+big(`50% of ${p}`),
        valOpts([ans, p, p-1]), ans, 'Fifty percent means half.', {kind:'arith', expr:`${p}/2`});
    }
    if (kind==='25') {
      const p = pick([8,12,16,20,40]); const ans = p/4;
      return choice('Twenty-five percent is half of half. What is twenty-five percent of this number?', RD25.img('isa','wave')+big(`25% of ${p}`),
        valOpts([ans, p/2, p/10]), ans, 'Find half, then find half of that.', {kind:'arith', expr:`${p}/4`});
    }
    if (kind==='t10') {
      return choice('Careful with this one. What is ten percent of ten?', RD25.img('isa','idle')+big('10% of 10'),
        valOpts([1, 0, 10]), 1, 'Ten percent is one tenth, even when the number is ten. Crossing off a zero from ten leaves one.', {kind:'arith', expr:'10/10'});
    }
    const price = pick([40,30,50,20]); const off = price/10; const ans = price-off;
    return choice('A rain-gear shop sale! This umbrella is ten percent off. What is the new price in dollars?', RD25.img('isa','cheer')+big(`$${price}  ·  10% off`),
      valOpts([ans, off, price]), ans,
      'First find ten percent by crossing off a zero. Then take that amount off the price.', {kind:'arith', expr:`${price}-${off}`});
  }
  if (k === 'half') {
    const a = pick([8,10,12,16,7,9]); const ans = a%2? (a-1)/2 : a/2; // half of odd: we ask "how many whole pairs" or "half then leftover"
    if (a%2) {
      return choice('Half of an odd number. How many whole items are in each half if we share fairly and one is left over?', RD25.img('isa','idle')+big(`half of ${a}`),
        valOpts([ans, ans+1, a]), ans,
        'An odd number cannot split into two equal whole numbers. Make the nearest even number under it, then halve.', {kind:'arith', expr:`(${a}-1)/2`});
    }
    return choice('Double or half. What is half of this number?', RD25.img('isa','wave')+big(`half of ${a}`), valOpts([ans, a*2, ans+1]), ans,
      'Halving splits a number into two equal parts.', {kind:'arith', expr:`${a}/2`});
  }
  if (k === 'money') {
    const kind = pick(['n5','d10','q4']);
    if (kind==='n5') {
      const n = pick([2,3,4,6]); const ans = n*5;
      return choice('Nickels count by fives. How many cents are these nickels?', RD25.img('isa','wave')+big(`${n} nickels`), valOpts([ans, n, n*10]), ans,
        'Each nickel is five cents. Skip-count by fives.', {kind:'arith', expr:`${n}*5`});
    }
    if (kind==='d10') {
      const n = pick([2,3,4,5]); const ans = n*10;
      return choice('Dimes count by tens. How many cents are these dimes?', RD25.img('isa','idle')+big(`${n} dimes`), valOpts([ans, n*5, n]), ans,
        'Each dime is ten cents. Skip-count by tens.', {kind:'arith', expr:`${n}*10`});
    }
    return choice('How many quarters make one dollar?', RD25.img('isa','cheer')+big('$1  =  ? quarters'), valOpts([4, 2, 10]), 4,
      'A dollar is one hundred cents. A quarter is twenty-five cents. Count twenty-five, fifty, seventy-five, one hundred.', {kind:'arith', expr:'100/25'});
  }
  if (k === 'round') {
    const n = pick([17,23,28,34,41,45]); const ans = n%10>=5 ? n+(10-n%10) : n-(n%10);
    const other = ans === 20 ? 30 : 20;
    return choice('Round to the nearest ten to estimate. What is the nearest ten?', RD25.img('isa','idle')+big(String(n)), valOpts([ans, n, other]), ans,
      'Look at the ones digit. Five or more goes up to the next ten. Four or less stays at the ten you are on.', {kind:'arith', expr: String(ans)});
  }
  if (k === 'comp') {
    const a = pick([19,29,18]); const b = pick([6,7,5]); const ans = a+b;
    return choice('A compensation trick. What is the sum?', RD25.img('isa','wave')+big(`${a} + ${b}`), valOpts([ans, a+b-1, a+1]), ans,
      'Push the first number up to the next ten, and take that same one off the second number. Then add.', {kind:'arith', expr:`${a}+${b}`});
  }
  if (k === 'clock') {
    const n = pick([2,3,4,6]); const ans = n*5;
    return choice('The clock trick for times five. If the short hand is at this number, how many minutes?', RD25.img('isa','idle')+big(`× 5    ${n}`), valOpts([ans, n, n*10]), ans,
      'Each number on the clock is a jump of five minutes.', {kind:'arith', expr:`${n}*5`});
  }
  if (k === 'golf') {
    const par = pick([3,4,5]); const strokes = par + pick([-1,0,1,2]);
    const ans = strokes < par ? 'under par' : strokes > par ? 'over par' : 'par';
    return choice(`Aspen's hole is par ${par}. She took ${strokes} strokes. How did she score?`, RD25.img('isa','cheer')+big(`par ${par}  ·  ${strokes} strokes`),
      RD25.word(['under par','par','over par']), ans,
      'Compare her strokes with the number on the card. Fewer means she did better than the card. More means she needed extra strokes. Matching the card means she is even.', {kind:'golf', par, strokes});
  }
  const laps = pick([2,3,4,5]); const each = 10; const ans = laps*each;
  return choice('Skating laps of ten steps. How many steps in all?', RD25.img('isa','wave')+big(`${laps} laps of ${each}`), valOpts([ans, laps, each]), ans,
    'Each lap is ten. Times ten writes a zero on the end of the lap count.', {kind:'arith', expr:`${laps}*10`});
};

RD25.trap = () => {
  const qs = [
    ['A number line starts at 5, then hops 3 spaces forward. What number do we land on?', 8, [8, 7, 9],
      'Do not count the starting box as a hop. The hops are the jumps, not the place you begin.'],
    ['Four puddles sit in a line. How many gaps are between them?', 3, [3, 4, 5],
      'Fence-post thinking: the gaps are one less than the puddles in a single line.'],
    ['Juniper has 9 golf balls. Aspen has 6. How many more does Juniper have?', 3, [3, 15, 9],
      'How many more means you compare. Take the smaller from the larger.'],
    ['There were 8 cocoa cups. 3 were left on the table. How many were taken?', 5, [5, 11, 3],
      'The word left can mean what remains, but the question asks how many were taken. Think about the story, not just the keyword.'],
    ['Which subtraction is the same as 8 take away 3?', '8 − 3', ['8 − 3', '3 − 8', '8 + 3'],
      'Order matters in subtraction. The first number is the start amount.'],
    ['Which number is forty-two?', 42, [42, 402, 420],
      'Forty-two is four tens and two ones, not a four, a zero, and a two.'],
    ['Which number is bigger, 19 or 91?', 91, [91, 19, 90],
      'Look at the tens place first. A bigger digit in the ones place does not always make a bigger number.'],
    ['What is ten percent of ten?', 1, [1, 0, 10],
      'Ten percent is one tenth. One tenth of ten is one, not zero.'],
    ['A 6 can look like a 9 if it is flipped. Which number is really sixty-nine?', 69, [69, 96, 66],
      'Slow down and check the tens and ones. Do not let a flipped digit trick you.'],
    ['Half of 9 whole cookies, if we only share whole cookies and one is left over. How many whole cookies does each friend get?', 4, [4, 5, 9],
      'Nine is odd, so it does not split into two equal whole numbers. Four and four, with one left over.'],
    ['19 + 21 is close to which estimate?', 40, [40, 30, 50],
      'Round each number to the nearest ten, then add. Estimating is a way to check if an answer is sensible.']
  ];
  const [say, ans, opts, h] = pick(qs);
  const o = typeof ans === 'number' ? valOpts(opts) : RD25.word(opts);
  return choice('Spot the trap! ' + say, RD25.img('marcus','idle') + big('?'), o, ans, h, {kind:'trap'});
};

RD25.gar = () => {
  const k = pick(['cnt','kind']);
  if (k==='cnt') {
    const a = pick([4,5,6,8]); const b = pick([2,3,4]); const ans=a+b;
    return choice('In Sam\'s dry garage, Aspen sees these rain boots, then these skates. How many things in all?', RD25.img('sam','wave')+big(`${a} + ${b}`), valOpts([ans,a,b]), ans,
      'Put the two groups together. Count on from the first number.', {kind:'arith', expr:`${a}+${b}`});
  }
  return choice('A little garage friend looks shy. What is a kind first step?', RD25.img('sam','idle'), RD25.word(['ask if he is okay','yell','chase him']), 'ask if he is okay',
    'Kindness is gentle. We never hurt a living thing. We can say hello, and help him feel safe.', {kind:'kind'});
};

RD25.osj = () => {
  const k = pick(['coin','span','add']);
  if (k==='span') {
    const qs = [
      ['cocoa', 'Coquí says «cacao». In the Old San Juan café, what are we sipping?', ['cocoa','water','soup']],
      ['please', 'Coquí says «por favor». What does that mean?', ['please','goodbye','thank you']],
      ['thank you', 'Coquí says «gracias». What does that mean?', ['thank you','hello','please']],
      ['good morning', 'Coquí says «buenos días». What does that mean?', ['good morning','good night','please']]
    ];
    const [ans,say,opts]=pick(qs);
    return choice(say, RD25.img('coqui','wave')+RD25.img('nicolo','idle'), RD25.word(opts), ans,
      'Listen to the Spanish phrase. Think of a kind word you might use on a blue-stone street.', {kind:'span'});
  }
  if (k==='coin') {
    const d = pick([1,2,3]); const n = pick([1,2]); const ans = d*10+n*5;
    return choice("Old Nicolò's café coins in Old San Juan. These dimes and nickels make how many cents?", RD25.img('nicolo','wave')+big(`${d} dimes and ${n} nickels`), valOpts([ans, ans+5, ans>15?ans-10:ans+10]), ans,
      'Dimes are ten cents. Nickels are five cents. Add the two amounts.', {kind:'arith', expr:`${d}*10+${n}*5`});
  }
  const a=pick([4,5,6]), b=pick([3,4,5]), ans=a+b;
  return choice('A cocoa is this many dollars, and a pastry is this many more. What is the total?', RD25.img('nicolo','idle')+big(`$${a} + $${b}`), valOpts([ans,a,b]), ans,
    'Add the two prices. Start with the bigger one if you like.', {kind:'arith', expr:`${a}+${b}`});
};

RD25.yunque = () => {
  const k = pick(['span','cnt','kind']);
  if (k==='span') {
    const qs = [
      ['forest', 'Coquí says «selva». What is the rainforest?', ['forest','desert','city']],
      ['waterfall', 'Coquí says «cascada». What is the falling water?', ['waterfall','puddle','cloud']],
      ['a little frog', 'A little «coquí» sings in El Yunque. What kind of friend is he?', ['a little frog','a truck','a kite']]
    ];
    const [ans,say,opts]=pick(qs);
    return choice(say, RD25.img('coqui','wave'), RD25.word(opts), ans,
      'Listen to the Spanish word. Think of the wet green mountain, the falling water, or the tiny singer on a leaf.', {kind:'span'});
  }
  if (k==='cnt') {
    const a = pick([3,4,5,6]); const b = pick([2,3,4]); const ans=a+b;
    return choice('These little singers sit on this leaf, and these sit on that leaf. How many in all?', RD25.img('coqui','cheer')+big(`${a} + ${b}`), valOpts([ans,a,b]), ans,
      'Put the two groups together. Count on from the first number.', {kind:'arith', expr:`${a}+${b}`});
  }
  return choice('A tiny singer is sitting on the path in El Yunque. What is a kind first step?', RD25.img('coqui','idle'),
    RD25.word(['step around him','shoo him away','pick him up roughly']), 'step around him',
    'Every little living thing is a friend. We make a gentle space, and we never hurt him.', {kind:'kind'});
};

RD25.bald = () => {
  const qs = [
    ['Valentina, Nikko, Landen, and Olivia are playing. Who is the odd one out if the next friend is a dog?', 'Toulouse', ['Toulouse','Sofia','Valentina'], 'The first names are Aspen\'s school friends. Which one is not a Baldwin classmate?'],
    ['If indoor recess starts, what do we do first?', 'come inside', ['come inside','run into the rain','stay on the wet field'], 'The rain is outside. A safe then follows the if.'],
    ['Isa sees the pattern red, blue, red, blue. What comes next?', 'red', ['red','green','yellow'], 'Look at what repeats. Name the next color in the same pattern.']
  ];
  const [say,ans,opts,h]=pick(qs);
  return choice(say, RD25.img('marcus','wave')+RD25.img('valentina','idle'), RD25.word(opts), ans, h, {kind:'bald'});
};

RD25.golfQ = () => {
  const k = pick(['par','haz','add']);
  if (k==='par') {
    const par=pick([3,4,5]); const s=par+pick([-1,0,1]); const ans=s<par?'under par':s>par?'over par':'par';
    return choice(`This hole is par ${par}. Aspen took ${s} strokes. How did she score?`, RD25.img('isa','wave')+big(`par ${par}  ·  ${s}`),
      RD25.word(['under par','par','over par']), ans, 'Compare her strokes with the number on the card. Fewer means she did better than the card. More means she needed extra strokes. Matching the card means she is even.', {kind:'golf'});
  }
  if (k==='haz') {
    return choice('A puddle sits in front of the hole at Dorado. In golf, that puddle is a…', RD25.img('isa','idle')+big('💧'),
      RD25.word(['water hazard','tee','medal']), 'water hazard',
      'Think of a watery trouble on the course. It is not the starting tee, and it is not a prize.', {kind:'golf'});
  }
  const a=pick([3,4,5]), b=pick([4,5,3]), ans=a+b;
  return choice('Two holes, two scores. How many strokes in all?', RD25.img('isa','cheer')+big(`${a} + ${b}`), valOpts([ans,a,b]), ans,
    'Add the two hole scores. That is her total for those holes.', {kind:'arith', expr:`${a}+${b}`});
};

RD25.rinkQ = () => {
  const k = pick(['helm','laps','pat']);
  if (k==='helm') {
    return choice('Before Aspen steps on the ice, what must be on, with the strap under her chin?', RD25.img('isa','wave'),
      RD25.word(['her helmet','a raincoat','golf shoes']), 'her helmet',
      'Ice skating is safer with a helmet. The strap stays under her chin.', {kind:'gear'});
  }
  if (k==='laps') {
    const n=pick([2,3,4,5]); const ans=n*5;
    return choice('Each skating lap is counted by fives. How many counts after these laps?', RD25.img('isa','wave')+big(`${n} laps × 5`), valOpts([ans,n,n*10]), ans,
      'Skip-count by fives once for each lap. The clock trick is the same jump.', {kind:'arith', expr:`${n}*5`});
  }
  return choice('The pattern on the ice is glide, stop, glide, stop. What comes next?', RD25.img('isa','idle'),
      RD25.word(['glide','spin','sit']), 'glide',
      'Look at what repeats. Name the next move in the same pattern.', {kind:'seq'});
};

RD25.bladeQ = () => {
  const k = pick(['helm','path','ten']);
  if (k==='helm') {
    return choice('After the storm we roller-blade on the seaside path. What must stay on the whole time?', RD25.img('sam','wave'),
      RD25.word(['her helmet','an umbrella in both hands','bare feet']), 'her helmet',
      'The helmet stays on for roller blading, with the strap under her chin, even when the path is drying.', {kind:'gear'});
  }
  if (k==='ten') {
    const n=pick([2,3,4,6]); const ans=n*10;
    return choice('The drying path is marked in tens. How many steps are these marks?', RD25.img('sam','wave')+big(`${n} × 10`), valOpts([ans,n,n*5]), ans,
      'Times ten writes a zero on the end.', {kind:'arith', expr:`${n}*10`});
  }
  return choice('The path is still a little wet. If the next square is a puddle, what should we do?', RD25.img('sam','idle'),
    RD25.word(['go around it','skate straight through','take the helmet off']), 'go around it',
    'A puddle is a block. A good path stays out of the block and finds another way. The helmet stays on.', {kind:'code'});
};

add('rd_fast', 'math', "Isa's Lightning Math", 'isa', 'Fast math tricks, crossing zeros, and quick thinking with Isa.', 'rain', RD25.fast);
add('rd_trap', 'logic', 'Spot the Trap', 'marcus', 'Find the trick that tries to trip you up. Patience, Aspen.', 'rain', RD25.trap);
add('rd_gar', 'math', "Sam's Garage", 'sam', 'Dry off in Sam\'s modern garage. Count, and be kind.', 'rain', RD25.gar);
add('rd_osj', 'spanish', 'Old San Juan', 'coqui', 'Blue streets, a warm café, and a little Spanish.', 'rain', RD25.osj);
add('rd_yunque', 'spanish', 'El Yunque', 'coqui', 'The rainforest sings. Step gently, and listen.', 'rain', RD25.yunque);
add('rd_golf', 'math', 'Dorado Golf', 'isa', 'Puddle hazards, par, and scorecard math at Dorado.', 'rain', RD25.golfQ);
add('rd_bald', 'logic', 'Baldwin Recess', 'marcus', 'Indoor recess with friends in rain gear.', 'rain', RD25.bald);
add('rd_blade', 'logic', 'Seaside Blades', 'sam', 'Helmets on. Watch the puddles on the drying path.', 'rain', RD25.bladeQ);
add('rd_rink', 'math', 'The Rink', 'isa', 'A rainy rink day. Helmet on, skip-count the laps.', 'rain', RD25.rinkQ);


RD25.hint = hint; RD25.HINTS = HINTS;
globalThis.RD25 = RD25;
