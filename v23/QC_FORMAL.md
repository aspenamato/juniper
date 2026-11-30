# Juniper Learn + Coloring Park — Formal QC (t114u), Nov 30 2026

Scope: the whole app at 1180x820 (iPad landscape), 390x844 (phone), 820x1180 (iPad portrait); fresh profile and a progressed profile; voice ON with
speechSynthesis instrumented (any robot-voice fallback is counted). Includes the t115u Rainbow Garden / Juniper Challenge / parent dashboard / Juniper Key
and the #tTrip removal from home. Tools in v23/ (qc_crawl, qc_pp, qc_acts, qc_bro, qc_pg, qc_lines, qc_items, qc_relic, qc_tripvo, qc_offline, qc_sheet).

## Pass / fail by area
| Area | Result | Evidence |
|---|---|---|
| Home / splash: Puerto Rico trip gone | PASS (live 7ab3e714) | shots/*/01_home.png |
| Home tile layout | FIXED (garden tile unreadable; phone hole; Coloring Park pushed below fold on iPad landscape) | sheets/home_before_after.jpg |
| Every screen (~170/size): no broken images, no page/console errors, no 4xx | PASS x3 sizes x fresh/prog | shots/{size}_{mode}/_report.json |
| Juniper never mirrored (computed transforms + SVG CTM on every visible Juniper image) | PASS, 0 detections | crawl reports |
| Aspen look (light-brown braids, helmet + riding gear on Marengo), Teri rave-mama, GiGi no earmuffs | PASS | sheets/characters_canon.jpg, sheets/garden_cast_zoom.jpg |
| Finance bro: only in GiGi math (trip + skate), beside the question, never over answers, auto-dismisses (3.9-8.6 s), recorded voice | PASS | qc/bro_1180x820.json, bro390.log, shots/bro_* |
| Voice lines recorded | PASS: 11,205 lines, 0 missing clips; 0 robot-voice fallbacks in the final crawls (all sizes) incl. Garden/Challenge | qc/lines.json, _vostats.json |
| Voice only (no text bubbles with voice on) | FIXED (stories in park/trip/pr/nyc/vail/sc showed a text bubble) | sheets/stories_*_prog.jpg |
| Marcus "Patience, Aspen." on every hint | FIXED (relic peek + passport trip-game hints skipped it) | src/qc23.js |
| Relics give hints, not answers | FIXED (relic peek read raw hints; 1,445 of 12,699 sampled hints contain the answer, e.g. 'The word is "first"') | qc/relic_leak.json |
| Math / English answers (51,092 generated items, 177 activities x 60 seeds) | FIXED -> 0 problems (237 "Make a ten first. 12 plus 0 is 10" hints) | qc/items.json |
| Names / canon text (Nicolò ò, no Pip/Moss/Bramble, no 'Aston', NYC-now, age-appropriate words) | PASS | qc/lines.json |
| Passport: 38 pages x 3 sizes, text fit | PASS; FIXED Dorado Beach photo (showed only empty sand) | sheets/passport_*_prog*.jpg |
| Stories (all worlds) | PASS after fix | sheets/stories_1180_prog.jpg, stories_390_prog.jpg |
| Activities + hints + bosses (3 sizes) | PASS | sheets/acts_{1180,390,820}.jpg |
| Skate world, Bro Math Academy, Arcade, Stickers, Trials, Vault, Trophies, Dress-up, Spin | PASS | sheets/fresh_1180_screens.jpg, prog_390_screens.jpg, prog_820_screens.jpg |
| Rainbow Garden, Juniper Challenge, grown-up gate, dashboard | PASS (tpg 35/35 x3); FIXED challenge score could read 11/10 | sheets/garden_*_fresh.jpg, shots/garden_data_1180.png, dash_data_1180.png |
| Coloring Park | PASS (col suite; screens) | shots/*/90_coloring_home.png |
| Progress persistence (real play -> reload -> offline reload -> online) | PASS, incl. ST.pg | qc_offline.py, qc_pg persist |
| PWA install (Android Chrome UA): 0 installability errors, SW active; offline boot to home | PASS | qc_offline.py |
| Label fit (tfit) | PASS 23 screens x 3 sizes | qc/final_suite.out |
| Full suite | see qc/final_suite.out |  |

## Fixes
Already live in 20261130123312-143fec (they were in shared src when the Rainbow Garden push was built):
1. src/content.js — make-a-ten hint only when both addends < 10.
2. src/qc23.js/.css (new) — story text bubble hidden when voice ON; shelf names never break inside hyphenated words; Marcus always opens hints with
   "Patience, Aspen."; relic peek scrubs answers (safeHint); passport tile "·" wrap; a line said by whoever is on screen falls back to Juniper's recorded
   voice instead of the robot voice; Dorado Beach passport photo framed on the ocean.
This push: home tile layout + Rainbow Garden contrast (qc23.css); challenge score clamp (pg23.js); tpass dismisses the garden celebration card.

## Open issues for the user (not changed)
1. Juniper's Worlds still lists "Travel Day: San Juan to NYC" and the Puerto Rico world, and Santa Clara unlocks "after you finish Puerto Rico". Should those
   move to the Passport only too?
2. Voice OFF: stories, the Garden celebration card ("Glow sticks up!") and passport show words. Voice ON shows none. Keep words for voice-off?
3. After a WRONG tap (not relics), Marcus' hint sometimes says the answer (e.g. 'The word is "first"', 'Look for the letter P'). Scrub those too?
4. juniper_wave / juniper_cheer base art: the crooked ear (viewer's right) is only slightly folded vs other poses.
5. Treasure-map chip overlaps the passport icon on phone home (cosmetic).
6. Sentence drill "We fly to New York." (Travel Day memory chapter, present tense) — change to "We flew to New York."?
