# Rainy Day Special Edition — Plan (t127u)

A special-edition world in Juniper Learn. Early 1st-grade work that steps up quickly for a gifted 5-year-old. Rainy day in Tribeca and Washington Market Park: golf, ice skating and roller-blading get rained out, so Aspen gears up, explores, and befriends a lonely thundercloud.

Live base at start: `605206f9` / `20261201003600-9a1ad0` (Sam Best Friends).

## Files and safety

- **New source only:** `src/rd25.js`, `src/rd25.css`, `src/rd25c.js` (content generators inside `CONTENT`).
- **Hooks in `build.py`:** after the existing `sp24` hooks (JS before `buildTitle(); bootWait();`, CSS last, `rd25c.js` after `sp24c.js` in the CONTENT replace). Keep every earlier hook.
- **State:** merge-only `ST.rd25`. Before the first write, copy `localStorage.juniperLearn` to `juniperLearn.pre_rd25` (once). Never rewrite stars, plays, stickers, relics, or other world progress.
- **Wrappers, not edits:** wrap `goHome`, `show`, `finish`, `extraVoLines`, `startActivity`, `ppBuild` / passport later, `scenesEarned` later. Do not edit `pg23`, `pp21`, `skate21`, `content.js`, or `worlds.js` in place.
- **Worktrees:** edit shared `/workspace/juniper-learn/src`, copy to `/workspace/sk21/src`, build with the sk21 `build.py` that already points Learn output at `wt21/learn`.
- **COORD.md:** note the new world and the backup key as soon as files exist.
- **Log:** `v21/STATUS_skate.md` and `v25/STATUS_rain.md`.
- **Tests:** each slice: focused `trd.py` at 1180, 390, 820, plus tpass, tfit, tstk, trw. Before a push that could affect other worlds, also tskate, texit, tpg, and a real `qa_all` (no hiding `#pgCele`).
- **Push:** `git pull --rebase`, `gh auth switch -u aspenamato`, `git push origin HEAD:main` (never force), switch back to `archimedesrazorblade18`, then `verify_sk.sh`.
- Leave `STATUS_nyc.md` and raw PNG shots out of commits.

## Characters

### Already in the story (always appear)

Juniper (never mirrored; crooked LEFT ear on the viewer's right), Aspen (braids, hazel eyes, pink dress and tiara; black sparkle KEP helmet with the strap under the chin when skating or blading; riding gear on Marengo), Marcus (stoic teacher; every hint starts "Patience, Aspen."), Sam (gentle grey house spider, catch-and-release only), Toulouse (boy, he/him, British voice), Teddy, Marengo, Teri (glam rave mama, holographic jacket and tutu over leggings, never revealing), GiGi, Old Nicolò (always ò), Valentina, Nicco, Landen, Olivia, Sofia, and Baldwin School. Winnie may appear at the rainy golf lesson.

### New guides (6) plus the boss

| Name | Who | Role | Voice (planned) |
|---|---|---|---|
| **Drizzle** | Gentle rain-sprite, soft silver-blue droplets for hair, kind eyes, a tiny translucent umbrella | English / reading | Soft American girl, slightly slower (`en-US-JennyNeural`, gentle rate/pitch) |
| **Charco** | Cheerful puddle duck in a yellow rain hat (Spanish *charco* = puddle) | Spanish | Native Caribbean Spanish (`es-PR-KarinaNeural` or close) plus a warm English with a light lilt |
| **Ripple** | Playful river otter with a leaf-boat and counting pebbles | Math | Bright, bouncy American (`en-US-AnaNeural`) |
| **Bolt** | Tiny friendly lightning-bug robot, soft glow, round eyes, never scary | Coding | Light, clear, a little sparkly (`en-US-ChristopherNeural` is Sam — use `en-US-GuyNeural` slightly faster and higher instead) |
| **Nimbus** | Wise, fluffy cloud owl with raindrop spectacles | Logic | Warm, unhurried (`en-GB-RyanNeural` or a gentle low American) |
| **Iris** | Rainbow-sash fairy who appears when the storm calms | Rewards and encouragement | Bright, musical (`en-US-AriaNeural`, slight lift) |
| **Grumble** | A grumpy thundercloud with a rain-droplet face. He is lonely, not mean. After the last phase he softens, makes a rainbow, and becomes a friend. | Boss | Deep but soft rumble (`en-US-DavisNeural`, slower, slightly lower). Never shouts at her. |

All new friends are kind and never scary. Glossy soft-3D Pixar art, with an idle / wave / cheer (and think where needed) sheet per guide, plus Grumble in grumpy, listening, and calm-rainbow looks.

## Scenario (the day)

A rainy Saturday in Tribeca. Aspen's golf lesson, rink time and roller-blade plans get rained out. Juniper says they can still have a wonderful day. Teri helps her into rain-gear magic. They:

1. Puddle-jump in **Washington Market Park** (home, with Toulouse and Teddy).
2. Visit **Sam's modern garage** to stay dry and count drops on the window.
3. Warm up at the **Franklin & Hudson café** with Old Nicolò.
4. Have indoor recess at **Baldwin School** with Valentina, Nicco, Landen, Olivia and Sofia.
5. Take a **rainy golf** lesson: putting around puddle "water hazards," a rain golf umbrella.
6. Skate at the **indoor rink** while it pours outside (helmet on).
7. After the storm, **roller-blade** on paths that go from wet to dry (helmet always on).
8. Face **Grumble**, take a calm breath during thunder, and help him feel less lonely. A rainbow appears. Iris arrives with rewards.

## Curriculum (early 1st grade, stepping up)

Hints and relics give **clues only**, never answers. Marcus: **"Patience, Aspen."** on every hint.

- **English (Drizzle):** CVC into blends and digraphs (`sh`, `ch`, `th`, `wh`, `ck`); rain sight words and vocabulary (rain, cloud, storm, puddle, boot, coat, drip, splash, thunder); short sentence reading; one-question comprehension.
- **Spanish (Charco):** lluvia, paraguas, botas, nube, trueno, relámpago, charco, arcoíris; colors; numbers 1–20; short phrases («Hace lluvia», «Tengo un paraguas», «Salta el charco»). Native Spanish voice on Spanish words. Words on screen only when voice is off.
- **Math (Ripple):** add and subtract within 20; make-ten; count raindrops by 2s, 5s and 10s; puddle measurement and comparing (longer / shorter, more / fewer); simple word problems; patterns (rain, boot, rain, boot…). From Slice 2, a **Fast Math** track (tricks + Spot the Trap land mines) — see below. Stickers: Lightning Math and Trap Spotter.
- **Logic (Nimbus):** sequences, odd-one-out, if-then, simple grids, "what happens next."
- **Coding (Bolt):** a tiny Bee-Bot-style grid (start 4×4, later 5×5). Arrow-command sequencing around puddles; `repeat 3`; debug a wrong path; `if rain then umbrella` conditionals.
- **Stoicism, kid-sized (Marcus, with Juniper):** we can't control the rain, but we can choose our boots; patience; courage; kindness; effort over outcome; a calm breath during thunder. Never heavy or preachy — short, warm, and practical.

Difficulty climbs across sections (park → café/school → sports → boss).

## World shape

- Home tile `#tRain` ("Rainy Day"), inserted in JS after `#tGarden` (else `#tSkate`, else `#tPass`). Special edition, opens once she has met Juniper (same spirit as Skating / Garden — do not hide it behind a high star wall).
- Hub `#rdhub` with a rainy-park backdrop: Story, the day's places as a short path, subject games, Rewards, later the boss door.
- `WORLDS.rain` is registered from `rd25.js` (like skate), with named sections and activity ids `rd_*`.
- Progress in `ST.rd25` (`met`, `seen`, `sec`, `plays`, relics, gear). `wPos('rain')` if we hook the shared path counter carefully; otherwise keep a private counter and still write medals through the existing `finish` flow so stars and medals stay compatible.

### Sections (full edition)

1. **Puddles in the Park** — intro story, English + Spanish + easy math.
2. **Sam's Dry Garage** — counting drops, patterns, kindness to small creatures.
3. **Café and Cocoa** — Nicolò, sentence reading, make-ten, Spanish phrases.
4. **Baldwin Indoor Recess** — friends, logic grids, if-then, a first coding path.
5. **Rainy Golf** — puddle hazards, measuring, word problems, rain-golf umbrella.
6. **Indoor Rink** — while it pours; patterns, skips of 2/5/10, courage.
7. **After the Storm, We Blade** — wet-to-dry path coding, helmet always on.
8. **Grumble the Thundercloud** (boss, three phases) — mixed subjects; calm-breath in the thunder phase; he becomes a friend; rainbow; Iris.

## Boss

**Grumble the Thundercloud**, three phases, mixed-subject questions, scary-light only:

1. **Rain** — he sprinkles the park; reading and Spanish weather words; Ripple math with raindrops.
2. **Puddle Flood** — paths get blocked; Bolt coding (debug the path around water); Nimbus if-then.
3. **Lightning & Thunder** — the screen rumbles softly (no sudden jumpscares). **Calm-breath mechanic:** Aspen (with Marcus) takes a slow breath before the next question. Kindness / effort questions. When she finishes, Grumble listens, says he was lonely, and paints a rainbow with Iris. Stoic calm and friendship, never violence. He can later visit the Friends / Garden page.

## Rewards

Special-edition only (new sticker page "Rainy Day", trophy shelf in the Rain hub, later a Passport page). Do **not** add rain relics to the shared `RELICS` closet in Slice 1 (that needs item art and would affect `tdress`). Mirror Sam's Golden Flashlight: rain relics live under `ST.rd25` and power **hints only**.

**Gear (stickers / wearables-to-be):** Magic Umbrella, Sparkle Rain Boots, Glow Raincoat, Puddle-Jump Boots, Rain Golf Umbrella, Rain Helmet (for rink and blades).

**Relics (clue-only):** Raindrop Crystal, Lightning Feather, Thunder Drum, Rainbow Prism, Cloud Pearl.

**Also:** a Rainy Day trophy cup, a Passport "Rainy Day" stamp or last-page spread (update `tpass` when added), and 1–2 Coloring Park pages (tag `rain`).

## Voice

Voice only. Words show only when voice is off. Every line is pre-recorded (edge-tts, add-only manifest merge) and whisper-checked. No `speechSynthesis`. Spanish words use the Spanish voice. Harvest / render / whisper with the existing skate tools, pointed at the local build.

## Slices (ship each as soon as it passes QC)

### Slice 1 — playable end to end (this first push)

A complete rainy morning the child can finish in one sitting:

- Home tile, Rain hub, intro story ("The Day the Sky Went Gray") with Juniper, Aspen, Teri, Toulouse, Sam peeking, and a distant rumble from Grumble.
- Meet **Drizzle, Ripple and Bolt** (art + recorded lines).
- Six starter games, all early 1st grade: English rain words/CVC, Spanish lluvia set, raindrop math, Nimbus-style odd-one-out (Nimbus can speak even if his portrait lands in Slice 2), Bolt's 4×4 puddle path, Marcus's calm-breath / "choose our boots" story-questions.
- One "Magic Umbrella" sticker for finishing the set. Marcus hints only, with the Patience prefix.
- Rainy park backdrop, hub UI, `ST.rd25` + backup key.
- QC at 1180 / 390 / 820, focused suite, then push.

### Slice 2 — the rest of the day + Fast Math (t128u)

Charco, Nimbus and Iris art and voices. Garage, café, Baldwin, rainy golf, indoor rink, and after-the-storm blade sections, with the existing cast in each. More activities and a short map.

**Fast Math with Ripple** (and Marcus on traps): two new hub games, `rd_fast` (Lightning Math / tricks) and `rd_trap` (Spot the Trap). Practical, visual, clue-only, escalating. Scenarios: Old Nicolò's café prices, rain-gear shop sales, golf scorecards, skating laps, blading distances, puddle counting. Awards **Lightning Math** and **Trap Spotter** stickers (Rainy Day sticker page). See Fast Math section below. Ship after Slice 1 is live; do not delay Slice 1.

### Slice 3 — Grumble

Full three-phase boss, calm-breath UI, lonely-to-friend ending, rainbow, Iris rewards.

### Slice 4 — treasures

Gear stickers, five relics (hint only), trophy case, Passport page (and tpass update), 1–2 coloring pages.

### Slice 5 — harden

Escalate later questions, Garden cheers from the new friends, full suite + real qa_all at 1180 and 390, leftover QC.


## Fast Math (t128u) — Slice 2, after Slice 1 is live

Ripple teaches practical mental math; Marcus leads **Spot the Trap** with "Patience, Aspen." Hints and relics stay clue-only. Every line pre-recorded. Games: `rd_fast` and `rd_trap`. Stickers: `rd_lightning` (Lightning Math), `rd_trapper` (Trap Spotter).

### Tricks (simple, visual, escalating)

- Make-ten and bridging through 10 (8+5 = 8+2+3).
- Doubles and near-doubles (6+7 = 6+6+1).
- +9 is +10−1, and −9 is −10+1.
- Adding 10s and 100s (just change the tens / hundreds digit).
- Counting on from the bigger number, and turn-around facts (3+8 = 8+3).
- Fact families, and subtracting by thinking addition.
- ×10 adds a zero, ÷10 crosses off a zero.
- "Crossing zeros" for percent, kid-sized: 10% of 50 means cross off a zero, so 5. 50% is half. 25% is half of half. Practice 10% of 30, 70 and 200. Use pennies, dimes and dollars and rain-gear store prices ("a $40 umbrella is 10% off, so take off $4").
- Doubling and halving.
- Money mental math (nickels by 5s, dimes by 10s, quarters to $1).
- Rounding to the nearest 10 to estimate.
- Compensation (19+6 = 20+5).
- Skip-counting patterns, and the ×5 clock trick.
- Golf scorecard math (par, over and under).
- Skating laps, and blading distances in 10s.

### Traps and land mines (Spot the Trap)

Taught calmly, never as a gotcha. Marcus: "Patience, Aspen."

- Counting the starting number on a number line (off-by-one).
- Fence-post counting (puddles vs gaps between them).
- "How many more" means subtract, not add.
- Keyword traps ("left" doesn't always mean subtract).
- Order matters in subtraction (8−3 is not 3−8).
- Forgetting to regroup and carry.
- 6/9 and 2/5 digit reversals.
- Place value mixups (writing "forty-two" as 402).
- Bigger digits don't always mean a bigger number (19 vs 91).
- 10% of 10 is 1, not 0.
- "Half" of an odd number.
- Rushing (check your answer by estimating).

## Art and QC

Glossy soft-3D Pixar. Save sources under `v25/art/` and `art/rd25/`, `art/chars/drizzle_*` and so on. Sheets: `v25/qc/rain_s<n>_{1180,390,820}.jpg` plus crop sheets. Check Juniper is never mirrored, Teri stays non-revealing, GiGi has no earmuffs, Sam is never scary, Grumble is grumpy-cute not frightening, and helmets stay on for skate and blade scenes.


---

## t130u / t131u — Puerto Rico rework (do not ship the NYC Slice 2 as built)

Setting moves to the family's San Juan area. Live Slice 1 is replaced in place. `ST.rd25` stays merge-only; a Magic Umbrella already earned is kept.

### Setting (Puerto Rico)

Tropical downpour at home (Sam in the modern garage); Old San Juan blue cobblestones, colorful houses, El Morro; El Yunque waterfalls and the coquí chorus; Condado / the beach after the storm with a rainbow; Dorado Beach golf in the rain (puddle hazards); Baldwin School indoor recess with Valentina, Nikko, Landen, Olivia and Sofia (black curly hair); roller blading on a seaside path once it dries (helmets on); indoor ice as a rink visit. Spanish with Puerto Rican flavor.

### Cast changes

**Drop entirely** (art, voices, copy, stickers, hub art): Drizzle, Ripple, Bolt, Charco, Nimbus, Iris.

**Keep and grow:** Grumble the cloud (more central; optional puffy baby-cloud helpers, one per subject later). Sam the spider as a main helper. Existing Coquí (American `coq` / `ecoq`) as the Spanish guide. Juniper (never mirrored), Marcus ("Patience, Aspen." on every hint), Toulouse, Teddy, Marengo (riding gear), Teri (glam, non-revealing), Baldwin friends.

**New lead guide — Isa la Iguana.** Glossy Pixar-cute green Puerto Rican iguana, big friendly eyes, tiny yellow rain hat and a little raincoat. Voice: bright warm American girl (plan: `en-US-JennyNeural`, distinct rate/pitch; Spanish `es-PR-KarinaNeural`). She/her.

**New singing guide — Flor (Lucia la Flamboyán).** Glossy Pixar-cute red-orange flamboyán flower, sweet face, petal hair, tiny leaf rain hat. She *sings* short 5–15s jingles (story intro, skip-counting 2s/5s/10s, vowels/phonics, a Spanish rain song, win cheers, a calm-breath lullaby) and invites Aspen to sing along. Sticker: Sing-Along (`rd_sing`). Voice: bright young female. Songs must be pitched to a real melody (not spoken TTS). If a jingle is off-key, do not ship it.

### Rain gear

Aspen: light-brown braided pigtails, hazel eyes, shiny pink raincoat over the princess look, pink boots, pink rain hat; black sparkle KEP helmet (strap under the chin) when skating or blading; riding gear on Marengo.
Juniper: little raincoat, hat and boots; crooked LEFT ear always on the viewer's right; never mirrored.
Clouds in the scenery. Optional tiny rain hat for Sam.

### Push order

1. **PR Slice 1 (first live push):** rewrite the live tile, hub, intro story, six starter games, Magic Umbrella; new Isa + Flor + rain-gear art; San Juan home-rain backdrop; drop the old new-cast from the UI; keep `ST.rd25` / umbrella. Formal QC + whisper, then push.
2. Places (garage, Old San Juan, El Yunque, beach, Dorado golf, Baldwin raincoat group, rink, seaside blades) + Fast Math.
3. Grumble boss.
4. Relics, trophy case, passport, coloring.
5. Full suite + real qa_all.

