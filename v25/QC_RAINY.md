# Rainy Day — Puerto Rico recast QC (t130u / t131u)

Date: Saturday Dec 5, 2026, America/New_York. Local build `20261205111009-366e84`. Live before this push: Tribeca Slice 1 `882f4a0f` / `20261205091634-a5cd15`.

## Scope
Rework the live Rainy Day Slice 1 in place: San Juan setting, drop Drizzle / Ripple / Bolt / Charco / Nimbus / Iris, keep Grumble, add Isa la Iguana and Flor the flamboyán (Lucia), rain gear for Aspen and Juniper, Sam and Coquí as helpers. Flor sings the San Juan invite line. Magic Umbrella and merge-only `ST.rd25` kept. Fast Math, PR places, boss, relics, Sing-Along sticker: later slices.

## Pass / fail
| Area | Result | Evidence |
|---|---|---|
| Home tile “Rainy Day in San Juan”, Special badge, Aspen pink rain + Isa | PASS x3 | sheets/home_pr.jpg, `{1180,390,820}_pr_home.png` |
| Intro story title and San Juan home rain background | PASS | sheets/story_pr.jpg, 1180_pr_story_*.png |
| Cast: Isa, Flor, Grumble, rain-gear Juniper & Aspen, Sam, Coquí | PASS | sheets/cast_pr.jpg |
| Juniper rain gear full color (no pale dim); crooked LEFT ear on viewer’s right; never mirrored | PASS | sheets/raingear_pr.jpg; computed opacity 1, filter none; `.st-b.jun img { transform:none }` |
| Bubble tail points at the speaker (“Look at that sky, Aspen!” is Juniper, tail left) | PASS | 1180_pr_story_juniper_rain.png, 1180_voff_story_1.png; DOM `st-bub on l` |
| Story words hidden when voice is ON | PASS | sheets/voice_pr.jpg; `display:none`, class `vo23` |
| Hub: story + six starter games + Magic Umbrella only; no Fast Math / places / dropped guides | PASS | sheets/hub_pr.jpg; trd hub ids |
| Slice 2 `add()` gated (ripple / nimbus / bolt not in `CONTENT.BY` or `PG23.ACT`) | PASS | live check: rd_fast/trap/places all false in C.BY; PG23.ACT only the six starter ids |
| Spanish vocab «charco» (puddle) kept; character Charco removed | PASS | rd25c.js SPAN |
| trd 1180 (re-run after speaker/gate fix); 390/820 earlier on same recast | PASS, FAILS 0 | /tmp/trd_1180_fix.log; prior 390/820 |
| tfit 1180, 390, 820 | PASS 23/23, FAILS 0 | /tmp/tfit_*_pr.log |
| tstk 1180, trw 1180 | PASS, FAILS 0 | /tmp/tstk_pr.log, /tmp/trw_pr.log |
| tpass 1180 and 390 | PASS 90/90 and 90/90 | /tmp/tpass_1180_pr.log, tpass_390_pr.log |
| Voice harvest + render | PASS, 0 render fails | 163 recast clips + 10 speaker/Sam fixes; Flor sung clip installed |
| Whisper of new English / Flor song | PASS with noted acceptances | v25/whisper_rd25_pr.json; Flor song small+medium 1.0 |
| Progress: merge-only ST.rd25, umbrella if already earned | PASS | trd “progress kept”; no rewrite of other worlds |

## Voice-only note
Most character and layout sheets were taken with **voice OFF**, so the story bubble is visible for reading and for checking the tail. That is the intended voice-off behavior. A matching **voice ON** pair is in `sheets/voice_pr.jpg`: the same “Look at that sky, Aspen!” frame has class `vo23` and the bubble `display:none`.

## Flor’s song
Approach: edge-tts words + ffmpeg rubberband (pitch as a **frequency ratio**, not semitones) over a light cuatro-style accompaniment. First prototype was unintelligible (whisper “You”, 0.08) because pitch was applied as semitones. Fixed jingle is 6.58s, installed at `learn/vo/hvpztqv5v7.mp3`.

Whisper of the shipped file:
- small.en 1.0 — “Rain. Rain. Over. San Juan. Come. Sing. Along. Aspen.”
- medium.en 1.0 (recheck in the 163-clip pass) — same lyrics, Aspen present.

A 24 kb/s transcode hurt clarity; the 48 kHz / ~48 kb/s master is what ships. Other jingles (skip-count, phonics, Spanish rain, win cheers, lullaby) and the Sing-Along sticker wait until they meet the same bar.

## Whisper acceptances
Of 163 recast clips, live English lines scored well. Accepted mismatches, same as Slice 1: Isa / Iguana spelled as “I.S.A.” / “Guana”; Coquí as Koki / Cokie; «lluvia» as Juvia; digit “6” / “4” heard as words (and “six” sometimes as “sex” — source is the numeral, TTS is “six”); short Spanish number/color clips occasionally hallucinated by Whisper (doce, seis, trueno, etc.) while duration and level are normal. Unused Slice 2 titles that were rendered before those games were gated are not in the live hub. New Teri line “Let's put on our raincoats and have a cozy day.” is 2.59s; medium.en 1.0.

## Fixes in this pass
1. Juniper says “Look at that sky, Aspen! A big warm rain is falling over San Juan!” (was assigned to Teri, so the tail pointed at Teri and Juniper was dimmed). Teri now says she’s right here and they can put on raincoats.
2. Rainy-day story CSS: `.dim` no longer desaturates or fades painted rain-gear webps; listener is marked with a slight scale only. Juniper rain img is never mirrored and is scaled like her SVG poses.
3. Slice 2 `add()` for `rd_fast`, `rd_trap`, and the six place games is commented out. `PG23.ACT` only maps the six starter games. Lightning Math / Trap Spotter stickers and Ripple how-to text are not registered. Live Puddle Path prompts say Sam, not Bolt.

## Open, later slices
- Skip-count, phonics, Spanish rain, win, and lullaby songs; Sing-Along sticker.
- PR places (garage, Old San Juan, El Yunque, beach, Dorado golf, Baldwin rain-coat group, rink, seaside blades) recast with Isa / Coquí / Sam.
- Fast Math with Isa; Grumble boss; relics, trophy case, passport, coloring.
- A late coloring `infoCard` can still appear ~1.5s after the story sets `met` (pre-existing). Dismiss `#infoov` for clean hub shots. Not a ship blocker.

## 2026-12-05 12:01 ET — Songs + Fast Math slice

Build 20261205115543-af8a79. Sheets: `v25/qc/sheets/songs_fast.jpg`.

### Tests
- trd 1180x820, 390x844, 820x1180: FAILS 0.
- Generated Fast Math and Spot the Trap items: unique opts, one correct answer, "Patience, Aspen." hint prefix, no answer leaked in the hint.
- Place games stay unregistered. Magic Umbrella still only the original six starter games. Existing stars / stickers / passport progress kept.
- New sticker art (rd_lightning, rd_trapper, rd_sing) clean alpha at 390.

### Hub
- Sections "Sing with Flor" and "Fast Math" sit under the six starters. Four sticker slots: Magic Umbrella, Lightning Math, Trap Spotter, Sing-Along.
- On 390 the sticker row is below the fold; the panel scrolls and the stickers come fully into view.

### Flor songs (48 kHz / 48 kbps, 5–15s, hash-replaced at the `flo` clips)
Shipped all five after whisper (small.en + medium.en, padded). Honest notes:
- Skip-count: both models heard the 2s / 5s / 10s sequence and "sing along"; medium heard Aspen. Small sometimes wrote the numbers as digits and once missed the final Aspen.
- Phonics: "the vowels sing with you, sing along" is clear; medium heard Aspen. Sung vowels can blur (E/B, I/L).
- Spanish rain: lluvia / rain / umbrella / boots / sing along are clear; "paraguas" is close; "botas" is the weakest word (bodice / Fotis on English whisper). Small heard Aspen; medium once heard "Ospin".
- Win cheer: 1.0 both models after a lower-pitch re-render. "You did it, Aspen! Bravo, bravo! Sing along!"
- Thunder lullaby: 1.0 / 0.99. "Breathe in, breathe out, the thunder is just a friend. Rest now, Aspen."

Words show only when voice is off. No speechSynthesis. Relics/hints still clue-only (none added this slice). Juniper is never mirrored.

### Fix this slice
- playLines now hides the Rainy Day hub so it cannot sit `.on` under a story (the sing sticker award was racing that in tests).

## 2026-12-05 12:20 ET — PR places

Build 20261205121432-27a8e2. Sheet: `v25/qc/sheets/places_pr.jpg`.

### Tests
- trd 1180, 390, 820: FAILS 0.
- All seven place games registered to Sam / Coquí / Isa / Marcus. The old `rd_cafe` id is gone.
- Generated items: unique opts, one answer, "Patience, Aspen." hints, no answer leaks.
- Garage story uses the modern garage and leads into the game; pHome returns to the hub.
- Seaside blades and the rink: official helmet via juniperArt, strap in the line, Juniper not mirrored.
- Existing stars, Sam sticker, passport, and the Magic Umbrella stay intact.

### Hub
- New "Around Puerto Rico" section with scene thumbs.
- Sticker row moved above the game list and is `position: sticky`, so on a phone it stays on screen (390: about 175–248px from the top). Hero on phone is 12vh.

### Art
New 1280x720 (and _sm) rainy Puerto Rico plates: Old San Juan / El Morro, El Yunque with a gentle coquí, Dorado golf (no NYC skyline), seaside blade path with a rainbow, Baldwin indoor recess with friends in raincoats and boots, and a rink with palm rain at the windows. Sam's modern garage is the home place. Words show only when voice is off.

## Grumble boss addendum — 12:54 PM ET, Sat Dec 5, 2026
Looked at large crops at 1180×820, 390×844, and 820×1180. Question sits above Grumble, answers in a column, Hint under the answers. Thunder overlay shows Flor, a breath circle, and “I’m ready,” with no leftover empty question bar. Ending keeps all of Grumble on screen (listen pose, soft almost-smile) with a rainbow over the San Juan house, and the line “I was lonely, Aspen.” is fully readable. Hub shows a locked Grumble button before the umbrella, then Grumble’s Rainbow and the Rainbow Trophy after the win. Juniper is never mirrored. Not scary. Sheet: v25/qc/sheets/boss_pr.jpg. trd FAILS 0 at all three sizes.
