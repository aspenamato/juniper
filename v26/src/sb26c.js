// ---------- v26 (t136u): Christmas in St. Barths special edition — content banks. Injected at //@@TRAVEL after rd25c.js. ----------
// Every spoken line comes from a fixed bank so every clip can be pre-recorded and Whisper-checked (no speechSynthesis).
IC.I.sbtree = '<path d="M50 8 L74 44 H62 L82 72 H58 V90 H42 V72 H18 L38 44 H26 Z" fill="#2f9e5a" stroke="#1d6b3b" stroke-width="3"/><circle cx="50" cy="10" r="7" fill="#ffd54a"/><circle cx="40" cy="54" r="4" fill="#e53950"/><circle cx="60" cy="62" r="4" fill="#ffd54a"/><circle cx="52" cy="38" r="3.5" fill="#e53950"/>';
const SB26 = {
  img: (who, p) => '<img class="rd25i sb26i" alt="" src="../art/chars/' + who + '_' + (p || 'idle') + '.webp">',
  word: vals => shuffle([...new Set(vals)]).map(v => ({ h: '<span class="wd">' + v + '</span>', v })),
  chips: arr => '<div class="rd25row">' + arr.map(w => '<span class="rd25chip">' + esc(String(w)) + '</span>').join('') + '</div>'
};
// bank row: [say, ans, opts, hint, visual]
SB26.B = {};
SB26.B.harbor = [
  ['Twenty-four yachts sit in Gustavia harbor. Nine sail out, and then five sail in. How many yachts are in the harbor now?', 20, [20, 10, 38], 'Do it in two steps. First take away the boats that left. Then add the boats that came in.', '24 − 9 + 5'],
  ['Teri hangs eighteen lights on the yacht, and GiGi hangs seventeen more. How many lights in all?', 35, [35, 25, 34], 'Add the tens first, then the ones. If the ones make more than ten, trade them for a new ten.', '18 + 17'],
  ['There are four rows of yacht lights, with five lights in each row. How many lights?', 20, [20, 9, 25], 'Count by fives, once for each row.', '4 rows of 5'],
  ['Toulouse has fifty euros. He buys a Christmas wreath for twenty-three euros. How much is left?', 27, [27, 33, 73], 'Count up from the price to fifty: first to the next ten, then by tens.', '€50 − €23'],
  ['A number has six tens and three ones. What is the number?', 63, [63, 36, 9], 'Tens are bundles of ten. Write the tens digit first, then the ones digit.', '6 tens + 3 ones'],
  ['Juniper counted thirty-seven shells. How many more does she need to make fifty?', 13, [13, 23, 87], 'Hop from her number to the next ten, then hop by tens to fifty, and add up your hops.', '37 + ? = 50'],
  ['Marengo walks twelve steps, then twelve more, then twelve more. How many steps?', 36, [36, 24, 312], 'Three groups of twelve. Add three tens, then three twos.', '12 + 12 + 12'],
  ['GiGi had thirty candy canes. She shared them fairly with three friends, and none were left. How many did each friend get?', 10, [10, 3, 27], 'Share them out fairly, one round at a time. Or ask: three times what makes thirty?', '30 ÷ 3'],
  ['The Christmas tree on the dock is nine meters tall. The yacht mast is fourteen meters tall. How much taller is the mast?', 5, [5, 23, 14], 'Compare the two heights. Count up from the shorter one to the taller one.', '14 − 9'],
  ['Teddy found forty-six shells. Aspen found thirty-eight. How many more did Teddy find?', 8, [8, 84, 12], 'Count up from the smaller number to the larger one. Hop to the next ten first.', '46 − 38'],
  ['Half of the sixteen ornaments are red. The rest are gold. How many are gold?', 8, [8, 16, 4], 'Half means two equal parts. The gold ones are the other part.', '16 ornaments'],
  ['There are three yachts with four people on each, and two more people on the dock. How many people in all?', 14, [14, 9, 12], 'First count the people on the yachts by groups. Then add the people on the dock.', '3 × 4 + 2'],
  ['Which number comes between fifty-nine and sixty-one?', 60, [60, 58, 62], 'Count forward from the first number, just one step.', '59, ?, 61']
];
SB26.B.lights = [
  ['The harbor lights blink one, three, five, seven. What comes next?', 9, [9, 8, 11], 'Find the jump between each number. Keep the same jump.', '1, 3, 5, 7, ?'],
  ['The lights double: two, four, eight, sixteen. What comes next?', 32, [32, 18, 20], 'Each number is the one before, added to itself.', '2, 4, 8, 16, ?'],
  ['Count back by tens: ninety, eighty, seventy. What comes next?', 60, [60, 69, 50], 'Take away one ten each time.', '90, 80, 70, ?'],
  ['The yacht flags go red, green, green, red, green, green. What comes next?', 'red', ['red', 'green', 'gold'], 'Find the chunk that repeats. How long is the chunk?', 'red, green, green, red, green, green, ?'],
  ['A number machine adds the same amount every time. Three goes in, seven comes out. Five goes in, nine comes out. Six goes in. What comes out?', 10, [10, 9, 12], 'Find the rule first. How much bigger is each out number?', '3 → 7   5 → 9   6 → ?'],
  ['Star, moon, moon, star, moon, moon, star. What comes next?', 'moon', ['moon', 'star', 'sun'], 'Say the pattern out loud in chunks. Where are you in the chunk?', '★ ☾ ☾ ★ ☾ ☾ ★ ?'],
  ['A growing tree has one light, then three lights, then six lights, then ten lights. What comes next?', 15, [15, 14, 20], 'Look at the jumps. They grow by one each time.', '1, 3, 6, 10, ?'],
  ['What is the missing number? Twelve, fifteen, blank, twenty-one, twenty-four.', 18, [18, 17, 19], 'Find the jump from one number to the next.', '12, 15, ?, 21, 24'],
  ['Which number breaks the pattern? Two, four, six, nine, ten.', 9, [9, 4, 10], 'Hop by the same jump, and see which number does not fit.', '2, 4, 6, 9, 10'],
  ['A machine doubles every number. Four goes in, eight comes out. Seven goes in. What comes out?', 14, [14, 11, 8], 'Doubling means adding a number to itself.', '4 → 8   7 → ?'],
  ['Twenty, seventeen, fourteen, eleven. What comes next?', 8, [8, 9, 7], 'The numbers go down by the same jump each time.', '20, 17, 14, 11, ?'],
  ['Five, ten, fifteen, twenty, twenty-five. What comes next?', 30, [30, 26, 35], 'Skip-count with the same jump.', '5, 10, 15, 20, 25, ?']
];
SB26.B.detect = [
  ['GiGi, Teri and Teddy each sleep in one cottage: blue, pink or white. Teddy is in the white cottage. GiGi is not in the blue one. Which cottage is GiGi in?', 'pink', ['pink', 'blue', 'white'], 'Cross out what you know for sure first. Then see what is left for her.', 'blue · pink · white'],
  ['Toulouse is taller than Teddy. Marengo is taller than Toulouse. Who is the shortest?', 'Teddy', ['Teddy', 'Toulouse', 'Marengo'], 'Line them up from tallest to shortest, one clue at a time.', '?'],
  ['If it is Christmas Eve, then the harbor tree is lit. Tonight the harbor tree is not lit. Is it Christmas Eve?', 'no', ['no', 'yes', 'maybe'], 'Think about the rule backwards. If the second part did not happen, what about the first part?', 'If… then…'],
  ["All of Aspen's shells are pink. This shell is white. Is it one of Aspen's shells?", 'no', ['no', 'yes', 'we cannot tell'], 'Every one of her shells has the same color. Does this one match?', 'all pink?'],
  ['Some of the yachts have red bows. Does that mean every yacht has a red bow?', 'no', ['no', 'yes'], 'Some means at least one, but maybe not all of them.', 'some · all'],
  ['Three friends ate breakfast at the hotel: pancakes, fruit, or eggs. Aspen did not have eggs, and she did not have fruit. What did Aspen have?', 'pancakes', ['pancakes', 'fruit', 'eggs'], 'Cross out the foods she did not have.', '🥞 🍓 🥚'],
  ['Toulouse says: I am not first in line, and I am not last. There are three in line. Where is Toulouse?', 'in the middle', ['in the middle', 'first', 'last'], 'Cross out the two places he said he is not.', '1 · 2 · 3'],
  ['The boxes are red, green and gold. The green box is under the tree. The candy cane is not in the red box, and it is not under the tree. Which box has the candy cane?', 'gold', ['gold', 'red', 'green'], 'Use each clue to cross out one box.', 'red · green · gold'],
  ['Marengo, Teddy and Toulouse each wear a hat: a Santa hat, a sun hat, or a captain hat. Teddy wears the sun hat. Marengo does not wear the captain hat. Who wears the captain hat?', 'Toulouse', ['Toulouse', 'Marengo', 'Teddy'], 'Start with the clue you know for sure, then cross out.', '🎅 ☀️ ⚓'],
  ['Teddy says the pool is cold. Toulouse says the pool is warm. Aspen dips her toe, and the water feels warm. Who told the truth?', 'Toulouse', ['Toulouse', 'Teddy', 'both of them'], 'Check what Aspen found out, then match it to what each friend said.', '?'],
  ['If you can trust yourself when all men doubt you... Two friends say eight plus five is twelve. You counted thirteen and checked it twice. What should you do?', 'kindly share your answer', ['kindly share your answer', 'change to their answer', 'never speak again'], 'Trusting yourself means checking your work, then speaking up with kind words.', '8 + 5'],
  ['Room twelve, room fourteen, room sixteen. The next room on the hall follows the pattern. Which room comes next?', 18, [18, 17, 20], 'The room numbers jump by the same amount.', '12 · 14 · 16 · ?']
];
SB26.B.shells = [
  ['Teddy sorts shells. Which shell is pink and spiral at the same time?', 'pink spiral', ['pink spiral', 'pink flat', 'white spiral'], 'Both things must be true at once. Check the color, then the shape.', 'pink · spiral'],
  ['Teddy makes three piles with five shells in each pile. How many shells?', 15, [15, 8, 35], 'Count by fives, once for each pile.', '3 piles of 5'],
  ['Teddy has twenty shells to share fairly with Aspen. How many does each one get?', 10, [10, 20, 5], 'Fair means both piles are equal. Split the tens.', '20 ÷ 2'],
  ['Which shape has a fold line down the middle, so both halves match: a heart, the number seven, or the letter F?', 'a heart', ['a heart', 'the number 7', 'the letter F'], 'Fold each one in your mind down the middle. Do both sides match?', '♡  7  F'],
  ['A starfish has five arms. How many arms do four starfish have?', 20, [20, 9, 45], 'Count by fives, once for each starfish.', '4 × 5'],
  ['Teddy had twelve shells, lost four in a wave, and then found seven more. How many shells now?', 15, [15, 23, 9], 'Two steps. First take away, then add.', '12 − 4 + 7'],
  ['A square has four sides. How many sides do three squares have in all?', 12, [12, 7, 10], 'Count by fours, once for each square.', '□ □ □'],
  ['A quarter of the eight shells are white. How many are white?', 2, [2, 4, 6], 'A quarter means four equal parts. Find one part.', '¼ of 8'],
  ['Teddy turns a triangle upside down. Is it still a triangle?', 'yes', ['yes', 'no'], 'Turning a shape does not change how many sides and corners it has.', '△ ▽'],
  ['Which number of shells can be split into two equal piles with none left over: seven, nine, or twelve?', 12, [12, 7, 9], 'Even numbers split into two equal groups. Odd numbers leave one extra.', '7 · 9 · 12'],
  ['The shell path is ten steps long. Teddy walks it three times. How many steps?', 30, [30, 13, 103], 'Each walk is ten steps. Count by tens.', '3 × 10']
];
SB26.B.fast = [
  ["GiGi's trick: to add nine, add ten and take away one. What is twenty-seven plus nine?", 36, [36, 37, 35], 'Add a ten, then step back by one.', '27 + 9'],
  ['Crossing zeros! What is ten percent of eighty?', 8, [8, 80, 10], 'Ten percent is one tenth. Cross off one zero.', '10% of 80'],
  ['Fifty percent means half. What is fifty percent of thirty?', 15, [15, 30, 50], 'Split the tens and the ones into halves.', '50% of 30'],
  ['Times ten! What is seven times ten?', 70, [70, 17, 710], 'Times ten writes a zero on the end.', '7 × 10'],
  ['Make a hundred! Sixty plus what makes one hundred?', 40, [40, 50, 30], 'Count by tens from the start number up to one hundred.', '60 + ? = 100'],
  ['Near doubles! What is eight plus nine?', 17, [17, 16, 18], 'Find the double you know, then add one more.', '8 + 9'],
  ['Times five is half of times ten. What is six times five?', 30, [30, 60, 11], 'Do times ten first, then cut it in half.', '6 × 5'],
  ['A gelato costs seven euros. GiGi pays with twenty. How much change does she get?', 13, [13, 27, 3], 'Count up from the price: to ten first, then to twenty.', '€20 − €7'],
  ['Twenty-five percent is half of half. What is twenty-five percent of forty?', 10, [10, 20, 25], 'Halve it, then halve again.', '25% of 40'],
  ['Spot the trap! What is one hundred take away one?', 99, [99, 90, 0], 'Taking away one is one small step back on the number line.', '100 − 1'],
  ['Compensation! What is thirty-nine plus six?', 45, [45, 44, 46], 'Push thirty-nine up to the next ten, and take that one from the six.', '39 + 6'],
  ['Doubles! What is double thirty-five?', 70, [70, 60, 65], 'Double the tens, double the ones, then put them together.', '35 + 35'],
  ['Round to estimate. Forty-eight plus thirty-one is close to which number?', 80, [80, 70, 90], 'Round each number to the nearest ten, then add.', '48 + 31 ≈ ?'],
  ['Times four is double, then double again. What is four times six?', 24, [24, 10, 46], 'Double the number, then double that answer.', '4 × 6'],
  ['Spot the trap! Is three tens and fourteen ones the same as forty-four?', 'yes', ['yes', 'no'], 'Fourteen ones make one ten and four ones. Add up all the tens.', '3 tens + 14 ones = 44?']
];
SB26.B.iff = [
  ['If you can keep your head when all about you are losing theirs... Everyone on the dock is rushing and shouting. What does keeping your head look like?', 'breathe and think', ['breathe and think', 'shout too', 'run away'], 'Keeping your head means your mind stays steady, even in a busy crowd.', 'Keep your head'],
  ['If you can trust yourself when all men doubt you, but make allowance for their doubting too... Friends doubt your shell count, and you checked it twice. What do you do?', 'trust it and listen kindly', ['trust it and listen kindly', 'get angry', 'change it to please them'], 'Believe your careful work, and still be gentle with people who wonder.', 'Trust yourself'],
  ['If you can wait and not be tired by waiting... The yacht is late. What is a wise way to wait?', 'play a counting game', ['play a counting game', 'stomp and whine', 'give up on the trip'], 'Waiting well means filling the time with something calm or useful.', 'Wait well'],
  ["Or being lied about, don't deal in lies... Someone says you broke the ornament, but you did not. What is the wise answer?", 'tell the truth calmly', ['tell the truth calmly', 'tell a fib back', 'hide the ornament'], 'Even when someone is unfair, honest words are still your choice.', 'Honest words'],
  ['If you can dream, and not make dreams your master... Aspen dreams of being a skating star. What keeps a dream helpful?', 'practice a little every day', ['practice a little every day', 'only daydream', 'skip school to sleep'], 'A dream is a lovely compass, but your daily steps do the sailing.', 'Dream and do'],
  ['If you can meet with Triumph and Disaster, and treat those two impostors just the same... You win a medal one day and fall the next. What stays the same?', 'you keep trying', ['you keep trying', 'you quit', 'you brag forever'], 'Winning and losing both pass. Your steady effort is what you keep.', 'Triumph · Disaster'],
  ['Or watch the things you gave your life to, broken, and stoop and build them up with worn-out tools... The shell tree falls in the wind. What do you do?', 'build it again', ['build it again', 'cry all day', 'blame Teddy'], 'Even with tired hands and old tools, a brave builder starts over.', 'Build again'],
  ['If you can lose, and start again at your beginnings, and never breathe a word about your loss... You lose a game. What is the graceful thing to do?', 'start over without complaining', ['start over without complaining', 'grumble all day', 'never play again'], 'Begin once more, and keep sour words to yourself.', 'Begin again'],
  ['And so hold on when there is nothing in you, except the Will which says to them: Hold on! The puzzle is hard, and you feel tired. What helps?', 'a breath, then one more try', ['a breath, then one more try', 'throw the puzzle', 'quit forever'], 'A tiny rest, and then a single step. Your will is stronger than tired feelings.', 'Hold on!'],
  ['If you can talk with crowds and keep your virtue, or walk with Kings, nor lose the common touch... You meet a princess and a fisherman. How do you treat them?', 'kindly, the same', ['kindly, the same', 'only the princess kindly', 'ignore them both'], 'Every person deserves the same good manners, fancy or not.', 'Kings · crowds'],
  ['If you can fill the unforgiving minute with sixty seconds worth of distance run... What does that line mean?', 'use your time well', ['use your time well', 'waste every minute', 'run without stopping forever'], 'Every minute is a little treasure. Fill it with something good.', '60 seconds'],
  ['If neither foes nor loving friends can hurt you... Someone teases you on the beach. What keeps your heart strong?', 'knowing who you are', ['knowing who you are', 'teasing back', 'hiding all day'], 'Your heart is your own. Unkind words do not decide your worth.', 'A strong heart']
];
// places
SB26.B.gus = [
  ['Gustavia has three streets with ten lanterns on each. How many lanterns?', 30, [30, 13, 10], 'Count by tens, once for each street.', '3 × 10'],
  ['The harbor tree has twenty-five red balls and twenty-five gold balls. How many balls?', 50, [50, 45, 52], 'Two of the same number. Add the tens, then the ones.', '25 + 25'],
  ['The church bell rings twelve times at noon and twelve times at midnight. How many rings?', 24, [24, 12, 22], 'Twelve and twelve: add the tens, then the ones.', '12 + 12'],
  ['There are forty-one yachts. Nineteen have Christmas lights. How many do not?', 22, [22, 60, 32], 'Count up from the smaller number to the larger one, or take it away in two hops.', '41 − 19'],
  ['Céleste counts six stars, then six more, then six more. How many stars?', 18, [18, 12, 24], 'Three groups of six. Double six first, then add one more six.', '6 + 6 + 6'],
  ['Which clock time is half past seven?', '7:30', ['7:30', '7:00', '6:30'], 'Half past means the long hand has gone halfway around the clock.', '🕢']
];
SB26.B.yacht = [
  ['GiGi has three Christmas tops and two skirts. How many different outfits can she make?', 6, [6, 5, 9], 'Try each top with each skirt. Count all the pairs.', '3 tops · 2 skirts'],
  ["The yacht leaves at three o'clock and sails for two hours. When does it arrive?", "5 o'clock", ["5 o'clock", "1 o'clock", "3 o'clock"], 'Move the hour hand forward, one hour at a time.', '3:00 + 2 hours'],
  ['A rope is twenty meters long. Teri cuts it into four equal pieces. How long is each piece?', 5, [5, 4, 16], 'Share the length fairly into four parts.', '20 ÷ 4'],
  ["The captain's program says: right two, up three. Then it runs again. How many steps in all?", 10, [10, 5, 6], 'Count the steps in one program, then double them.', '→→ ↑↑↑ ×2'],
  ['Four friends each shake hands once with every other friend. How many handshakes?', 6, [6, 4, 8], 'List them. Aspen shakes three hands, then the next friend has fewer new hands to shake.', '👋 👋 👋 👋'],
  ['Toulouse ties two knots on each of five ropes. How many knots?', 10, [10, 7, 25], 'Count by twos, once for each rope.', '5 × 2']
];
SB26.B.hotel = [
  ["Aspen's room is number forty-seven. How many tens are in forty-seven?", 4, [4, 7, 47], 'The tens digit is on the left.', '47'],
  ['The hotel has two floors, with nine rooms on each floor. How many rooms?', 18, [18, 11, 29], 'Two groups of nine. Double nine.', '2 × 9'],
  ["Breakfast is at eight o'clock. It is six o'clock now. How many hours until breakfast?", 2, [2, 14, 8], 'Count the hours forward from now to breakfast.', '6:00 → 8:00'],
  ['Which number is greater: seventy-four or forty-seven?', 74, [74, 47], 'Compare the tens digits first.', '74 · 47'],
  ['Toulouse says: My room number is even. It is between twenty and twenty-five. It has a two and a four in it. Which room is it?', 24, [24, 22, 25], 'Check each clue one by one: even, between the two numbers, and the digits.', '20 … 25'],
  ['The pool has five loungers. Three friends each take one. How many loungers are free?', 2, [2, 8, 15], 'Take the busy loungers away from all the loungers.', '5 − 3']
];
SB26.B.shell = [
  ['Teddy lines up shells: pink, white, pink, white. How many pink shells are in the first ten?', 5, [5, 10, 4], 'The colors take turns, so the line splits into two equal groups.', 'pink · white · pink · white …'],
  ['Which is the odd one out: starfish, conch, crab, or candy cane?', 'candy cane', ['candy cane', 'conch', 'crab'], 'Three of them live in the sea.', '⭐ 🐚 🦀 🍬'],
  ["Teddy's shell tree has four rows: one, two, three and four shells. How many shells?", 10, [10, 4, 9], 'Add the rows one at a time.', '1 + 2 + 3 + 4'],
  ['A shell is three centimeters long. Five shells end to end are how long?', 15, [15, 8, 35], 'Count by threes, five times.', '5 × 3 cm'],
  ["If you can meet with Triumph and Disaster, and treat those two impostors just the same... A wave knocks down Teddy's shell tree. What is the best thing to do?", 'smile and build again', ['smile and build again', 'kick the sand', 'never build again'], 'Good days and hard days both pass. Steady hearts start over.', '🌊'],
  ['Teddy has nine shells and wants fifteen. How many more must he find?', 6, [6, 24, 5], 'Count up from the number he has to the number he wants.', '9 + ? = 15']
];
SB26.B.ride = [
  ['If you can fill the unforgiving minute with sixty seconds worth of distance run... How many seconds are in one minute?', 60, [60, 100, 10], 'Watch the long, thin second hand go all the way around the clock.', '1 minute'],
  ['Marengo trots ten meters every second. How far does he go in five seconds?', 50, [50, 15, 105], 'Count by tens, once for each second.', '5 × 10'],
  ['The ride is thirty minutes long. Aspen has ridden fifteen minutes. How many minutes are left?', 15, [15, 45, 30], 'Take the time ridden away from the whole ride.', '30 − 15'],
  ['Before riding Marengo, what must Aspen put on, with the strap under her chin?', 'her riding helmet', ['her riding helmet', 'a sun hat', 'flip-flops'], 'Riders keep their heads safe with special gear.', '🐴'],
  ['Marengo eats two carrots every hour. How many carrots in four hours?', 8, [8, 6, 24], 'Count by twos, once for each hour.', '4 × 2'],
  ['Two minutes is how many seconds?', 120, [120, 60, 200], 'Each minute is sixty seconds. Add one more minute of seconds.', '2 minutes']
];
SB26.WHO = { harbor: 'celeste', lights: 'juniper', detect: 'toulouse', shells: 'teddy', fast: 'gigi', iff: 'celeste', gus: 'celeste', yacht: 'teri', hotel: 'toulouse', shell: 'teddy', ride: 'marengo' };
SB26.POSE = { celeste: ['idle', 'wave', 'think', 'cheer'], juniper: ['wave', 'point', 'think'], toulouse: ['idle', 'point', 'think'], teddy: ['wave', 'point', 'think'], gigi: ['point', 'wave'], teri: ['wave', 'point'], marengo: ['idle', 'wave', 'think'] };
SB26.gen = bank => () => {
  const row = pick(SB26.B[bank]); const [say, ans, opts, h, vis] = row; const who = SB26.WHO[bank];
  const art = bank === 'ride' ? '<img class="rd25i sb26i sbride" alt="" src="../art/chars/ride_aspen.webp">' : SB26.img(who, pick(SB26.POSE[who] || ['idle']));
  const o = typeof ans === 'number' ? valOpts(opts) : SB26.word(opts);
  return choice(say, art + big(vis), o, ans, h, { kind: 'sb26', bank });
};
// Yacht Code: fixed harbor maps (start ⛵ bottom-left, dock ⚓ top-right, ● buoys). Fixed spoken prompts.
SB26.MAPS = [[[1, 4], [1, 3], [3, 1]], [[2, 4], [2, 3], [2, 1], [4, 3]], [[0, 2], [1, 2], [3, 3], [3, 0]], [[1, 1], [2, 2], [3, 3]], [[4, 4], [3, 2], [1, 0], [0, 1]], [[2, 0], [2, 1], [2, 2]]];
SB26.SAY_CODE = {
  path: 'Help the yacht sail to the dock. Stay away from the buoys. Which program works?',
  debug: 'Teri wrote a program, but it bumps a buoy. Which program fixes it and reaches the dock?',
  loop: 'Programmers love loops. Which program with loops gets the yacht to the dock?'
};
SB26.HINT_CODE = 'Start at the yacht. Move one square at a time with your finger. Never touch a buoy or leave the harbor.';
SB26.grid = (n, start, goal, buoys) => {
  let cells = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const isS = x === start[0] && y === start[1], isG = x === goal[0] && y === goal[1], isB = buoys.some(([a, b]) => a === x && b === y);
    cells += '<i class="' + (isS ? 's' : isG ? 'g' : isB ? 'p' : '') + '">' + (isS ? '⛵' : isG ? '⚓' : isB ? '🔴' : '') + '</i>';
  }
  return '<div class="rd25grid sb26grid" style="--n:' + n + '">' + cells + '</div>';
};
SB26.solve = (n, start, goal, buoys) => {
  const dirs = ['U', 'R', 'D', 'L']; const q = [[start, []]]; const seen = new Set([start.join(',')]);
  while (q.length) { const [p, path] = q.shift(); if (p[0] === goal[0] && p[1] === goal[1]) return path;
    for (const d of dirs) { const nx = p[0] + (d === 'R' ? 1 : d === 'L' ? -1 : 0), ny = p[1] + (d === 'D' ? 1 : d === 'U' ? -1 : 0); const k = nx + ',' + ny;
      if (nx < 0 || ny < 0 || nx >= n || ny >= n || seen.has(k) || buoys.some(([a, b]) => a === nx && b === ny)) continue; seen.add(k); q.push([[nx, ny], path.concat(d)]); } }
  return null;
};
SB26.code = () => {
  const n = 5, start = [0, 4], goal = [4, 0]; const mi = int(0, SB26.MAPS.length - 1); const buoys = SB26.MAPS[mi];
  const good = SB26.solve(n, start, goal, buoys) || ['U', 'U', 'U', 'U', 'R', 'R', 'R', 'R'];
  const ans = RD25.label(good);
  const cand = [RD25.label(good.map(c => ({ R: 'U', U: 'R', L: 'D', D: 'L' }[c]))), RD25.label(good.slice().reverse()), RD25.label(good.slice(0, -1)), 'repeat 4: right, repeat 4: up', 'repeat 4: up, repeat 4: right', RD25.label(good.map(c => ({ R: 'L', L: 'R', U: 'D', D: 'U' }[c])))];
  const wrongs = [...new Set(cand)].filter(w => w !== ans && RD25.run(n, start, RD25.expand(w.replace(/repeat (\d+): (\w+)/g, (m, k, d) => Array(+k).fill(d).join(','))), buoys, goal) !== 'goal');
  const kind = pick(['path', 'debug', 'loop']);
  return choice(SB26.SAY_CODE[kind], SB26.img('teri', 'point') + SB26.grid(n, start, goal, buoys) + '<div class="rd25hintline">⛵ yacht · ⚓ dock · 🔴 buoy · up = toward the top</div>',
    SB26.word([ans, ...wrongs.slice(0, 2)]), ans, SB26.HINT_CODE, { kind: 'code', cmds: good.join(''), map: mi });
};
add('sb_if', 'logic', "Céleste's If—", 'celeste', 'Wise lines from a very old poem, and brave choices.', 'sbtree', SB26.gen('iff'));
add('sb_harbor', 'math', 'Harbor Math', 'celeste', 'Two-step problems, tens and ones, and sharing in Gustavia.', 'sbtree', SB26.gen('harbor'));
add('sb_lights', 'logic', 'Light Patterns', 'juniper', 'Number machines, growing patterns, and missing lights.', 'sbtree', SB26.gen('lights'));
add('sb_detect', 'logic', 'Hotel Detective', 'toulouse', 'Clues, cross-outs, and if-then logic at the Tropical Hotel.', 'sbtree', SB26.gen('detect'));
add('sb_shells', 'math', 'Shell Sorting', 'teddy', 'Sorting, sharing, shapes, and groups on the beach.', 'sbtree', SB26.gen('shells'));
add('sb_code', 'logic', 'Yacht Code', 'teri', 'Program the yacht to the dock with loops. Miss every buoy!', 'sbtree', SB26.code);
add('sb_fast', 'math', "GiGi's Starlight Math", 'gigi', 'Fast math tricks: crossing zeros, percents, doubles, and traps.', 'sbtree', SB26.gen('fast'), 6);
add('sb_p_gus', 'math', 'Gustavia Lights', 'celeste', 'Lanterns, bells, and stars over the harbor.', 'sbtree', SB26.gen('gus'));
add('sb_p_yacht', 'math', 'The Christmas Yacht', 'teri', 'Outfits, handshakes, knots and time on the yacht.', 'sbtree', SB26.gen('yacht'));
add('sb_p_hotel', 'math', 'Tropical Hotel', 'toulouse', 'Room numbers, clocks, and clues at the hotel.', 'sbtree', SB26.gen('hotel'));
add('sb_p_shell', 'math', 'Shell Beach', 'teddy', 'Pink shells, patterns, and building again.', 'sbtree', SB26.gen('shell'));
add('sb_p_ride', 'math', 'Saint-Jean Ride', 'marengo', 'Riding Marengo on the beach. The unforgiving minute.', 'sbtree', SB26.gen('ride'));
globalThis.SB26 = SB26;

SB26.HINTS = HINTS;
