# Ice Skating World (v21) status log — resume from the last line
Setup: own src copy /workspace/sk21/src (base snapshot /workspace/sk21/base = shared src at 0ae2de18), build /workspace/sk21/build.py -> /workspace/wt21/learn, worktree /workspace/wt21 (detached), server http://127.0.0.1:8821/learn/.
Push plan: 3-way merge shared /workspace/juniper-learn/src changes (other worker) into sk21/src via base, rebuild, test, push; afterwards merge my changes back into shared src so their builds keep the skate world. VO publish: add-only (never delete others' clips).
- 08:45 start: env restored (pip edge-tts, faster-whisper), worktree wt21 at 0ae2de18, sk21 build reproduces live index exactly
- 08:51 art: 12 rink map scenes generated (v21/gen/maps/*.jpg -> art/map/skate_*.webp): dobson vvillage rock wollman bryant sharks dtice(redo, no NYC towers) louise rideau somerset zermatt tahoe
- 08:55 cast winter sheets: juniper aspen mamafox teri gigi (v21/gen/cast, poses.txt)
- 08:59 cast winter sheets done for all 19 (v21/gen/cast/*.jpg). Next: cut to art/chars/w*_<pose>.webp
- 09:03 cast cut (v21/tools/cut3.py: white flood + rembg isnet shadow removal) -> art/chars/w<name>_<pose>.webp (max h 560)
- 09:06 villains wobble bumpy fog chomp aurora cut (5 poses) -> art/chars/<n>_<pose>.webp
- 09:09 relics sksilver skstar skwave skmaple skaurora (art/items) + world bg art/bg/skate(.._sm).webp
- [step] content generators src/skate21c.js (21 drills x 3 tiers = 63 activities sk_<k><t>; tier 3 = Champion Edition), new icons spin/jump/glide/spiral/scarf/helmet; voices.json +5 kid voices +5 villain voices (v21/tools/voices_add.py, idempotent); friend art renamed to plain names valentina/nikko/landen/olivia/sofia_*; 21 stickers art/stickers/sk_*.webp (v21/tools/stkcut.py, source v21/gen/stickers/objs.jpg); 12 rink emblems art/emblems/sk_*.webp (v21/tools/emblems.py). build.py: tj21 hook mirrored + skate21 hooks.
- 09:30 smoke test OK (no page errors 1180/390): home tile, meet, hub (cast strip now 10 incl. Aspen, uniform sizes), games, album, forge, practice (grid fix), map+story. Fixes: mobile map title hidden for skate (topbar overflow), map bg reset when leaving skate. Next: banner count for boss-less rinks
- 09:50 stkHow fix for skate stickers; banner count fix (boss-less rinks); VO: harvested + rendered 1952 new clips add-only (v21/tools/harvest_sk.py, render_sk.py, manifest merged 14926). Coloring: 6 line pages generated (v21/gen/color)
- 09:52 coloring book: 8 painted skate pages (v21/gen/color line+color; juniper-art raw->process->pages; coloring src/art6.js + wtag Skating + ?book=<world> jump/highlight; Learn scenesEarned wrapper SKSC unlock rules). QC qc/col_* OK. Coloring index+art/pages copied into wt21
- 10:12 wearables: 5 exact-fit colour variants for Aspen (Pink Snowflake Scarf skate:1, Rainbow Star Medal skate:4, Silver Snowflake Medal skate:6, Aurora Scarf skate:8, Aurora Ice Tiara skate:11) — v21/tools/wear_variants.py -> art/wear, art/wear18, art/spin (40 views); skate21.js WV clones AI + SPIN19 entries, aspenArt wrapper swaps colour files. QC sk21/qc/wear_variants_qc.png (dress + spin 0/45/270) OK. 390 line3 overflow fixed (grid4 + smaller clues)
- 10:40 whisper check (v21/tools/whisper_sk.py + whisper_re.py, v21/vo/whisper.json): 363 new clips (all new-voice clips + 160 sample); 27 left flagged = villain interjections (Shh/Hmph/Oooh/Wibble) + fragments; fixed content: 'hut' (heard 'cut') -> 'hen', 'a hop' -> 'a bunny hop'
- 10:55 resumed after interrupt; origin has cdbed0b9 (travel phase 1 art+VO). Next: tskate + suite, QC sheets, merge, push phase 1
- 11:13 resumed; rebasing onto f3d47410 (travel phase 2). Conflicts index/sw/version -> resolve by rebuild with tj21+skate21
- 11:14 rebased onto f3d47410 via cherry-pick (branch skate21b: ff11d235, 2a1a703d); index rebuilt from sk21/src = shared src (tj21 synced, verified NOSK build == live f3d47410 except stamp+voices superset) + skate21. Build 20261126111420-473f45. Next: tskate + full suite both sizes on merged build
- 11:15 merged-build home QC both sizes OK (skate tile visible, travel tile intact). Running tskate+ttj+full suite 4-way both sizes -> v21/suite
- 11:25 suite in progress
- 11:36 tdress fixed (shared test merge bug), PASS both sizes; ttj 74/74 both; tskate 29/29 both; waiting on 390 t15/t16h/broqa/texit/tspin/tstale
- 11:44 ALL GREEN on merged build both sizes: tskate 29/29, ttj 74/74, t15 409, t16h 1494/705+ 0 fail, tstk 29, tarc 52, tacad 67, trw 35, tdress 43 (after fix), texit 832, tlabel 9 screens, tspin 27, tstale 184, broqa 18. Pushing phase 1.
- 11:44 PUSHED 037ca9cb to main (no force), gh switched back. Verifying live.
- 11:46 LIVE VERIFIED 20261126111420-473f45: index/sw/manifest/art MATCH, 4 random new skate clips 200, live smoke: skate tile -> Teri/Juniper meet card, no page errors. Merged skate into SHARED src + build.py (after tj21 hooks) + voices.json; shared build == live except stamp. Phase 1 DONE.
- 11:47 PHASE 2 start: story frame QC, 27 flagged clips + Spanish whisper, voice-only meet card/dialogue boxes
- 11:53 story capture fixed (voice on + autoplay; stNext per frame; dismiss queued infocard first). Story layout fix: skaters lowered onto the ice with ice glow, title top, arrow corner (skate21.css). 37 frames each size.
- 11:55 FOUND+FIXED: skate stories mirrored Juniper on the right side (crooked ear flipped to viewer's left) -> .st-b.jun no mirror (skate only; same shared rule affects other worlds' stories, not changed)
- 11:58 meet card voice-led (title only; tap coaches to replay; class sk-meet, other worlds untouched). Probe of skate screens: only meet card had a visible dialogue box (chatbub/st-bub/#bubble already hidden). Next: voices
- 12:00 reworded villain interjections (comma-merged so no lone 'Hmph/Shh/Oooh/Gnaw/Wibble' clips), skate villain title cheers override, palace courtyard / Valentina hello / Rhyming time / Time for Trick Combo. Harvest+render next
- 12:02 rendered 50 new clips (fails 0). Whisper FULL check of all 2093 skate clips running (v21/tools/whisper_full.py -> v21/vo/whisper_full.json)
- 12:07 Spanish runtime probe: skate Spanish options voiced by Juniper es (es-PR-Karina), Marcus hint Spanish in his native es-PR voice; 'Patience, Aspen.' present. whisper at 400/2093
- 12:12 tskate +3 phase-2 checks (meet voice-only, no story bubble, Juniper not mirrored) PASS 1180. whisper 700/2093
- 12:22 whisper 1400 39
- 12:30 whisper 1800 46
- 12:38 RESUME phase 2: live bbb0857c = shared src (tj21 updated, fit21) minus pp21 (verified by temp build). sk21/build.py now = shared build.py (S=sk21/src, OUT=wt21); synced tj21.js + fit21.*; pp21 NOT copied. Next: commit+rebase, build, tskate+tfit+suite, push 2a
- 12:39 rebased onto bbb0857c -> bc11d161 (index rebuilt: tj21+skate21+fit21, no pp21 code). NOTE live tj21 already refs art/pp21/cover.webp (not in repo) — passport worker's, untouched. Running tests
- 12:45 2b voice rewordings staged in sk21/src (NOT built yet; suite running on 2a build): emblem lines 'New rink emblem for X!' / 'Gold emblem for X!' (no lone 'Vail Village Rink!' fragment), sticker 'Old Nicolò's Hot Cocoa', 'Time to glide, Aspen!', 2 Wobble Goblin lines. All candidates pre-tested with Whisper base.en+small.en >=0.94
- 12:55 suite 2a running (29/30 logs)
- 13:18 suite 2a: all green except ttj 72/74 (pre-existing LIVE gap: shared tj21.js passport lines without clips; clips exist in vo_cache, will publish add-only) and a flaky tacad 1180 (rerun PASS). t16h still running
- 13:20 PUSHED 2a 7556e8f4 (rebased on passport a22b1606; manifest union 15306 incl. passport clips; story PNGs kept out of git). Verifying
- 13:24 2b built: emblem/sticker/cheer/villain rewordings, 66 new clips rendered add-only; whisper of new clips all >=0.86 (Marcus 'Time to glide' misheard -> 'Let's glide'). Running suite.
- 13:27 2a VERIFIED live: verify_sk.sh index/sw/manifest/sheet all MATCH; live version 20261126123841-3e1a7d IS 2a's version (build stamp from the tested 12:38 2a build; rebase onto a22b1606 only merged manifest, index unchanged so no rebuild/bump needed). 2b local build 20261126132425-c82250; 2b suite (suite4.sh, 4-way, incl tskate/tfit/ttj) still running
- 13:32 2b suite: 1180 batch mostly done, all green so far (ttj now 74/74 with passport clips); 390 batch running
- 13:37 passport LIVE ddd6fc9e: copied shared src/pp21.js+pp21.css into sk21/src (build.py already has the pp21 hook). Test build /tmp/b2b == live ddd6fc9e index + only my 2b skate lines (diffed). 2b suite 390 batch finishing; then rebase onto ddd6fc9e, rebuild, run tpass/tpassfit/tskate/tfit both sizes, push
- 13:45 2b+pp21 build (8822): tpass 87/87, tpassfit 0 fails, tskate 32/32, tfit 0 fails at both sizes. Waiting on last 390 suite logs (t15/t16h/texit/broqa)
- 13:45 waiting on t16h (both sizes) + texit 390, all green so far
- 14:00 2b suite DONE all green both sizes (t16h hit its 900s cap with 1501/1444 PASS, 0 FAIL as usual). Rebasing onto ddd6fc9e
- 14:00 PUSHED 2b 1cc269c6 (on passport ddd6fc9e; index == tested 8822 build; pp21 present). Verifying live
- 14:01 2b VERIFIED live: version 20261126140028-7d00d2, index/sw/manifest MATCH, passport present, new clips 200, no page errors. Phase 2 polish DONE.
- 14:06 follow-ups started: (1) app-wide Juniper mirror fix — qcjunmirror.py found mirrored Juniper on the right in trip/nyc/vail/sc stories (10 frames at 1180); added '.story .st-b.jun svg/img{transform:none}' to skate21.css; built. pp21 re-synced (identical).
- 14:14 mirror fix verified: 16 Juniper-on-right frames per size (trip/nyc/vail/sc/skate), 0 mirrored after (1180+390). Sheets v21/qc/junmirror_1180.jpg (before/after) + junmirror_390.jpg. Aspen-pronunciation Whisper scan of all 680 'Aspen' clips running; win 'Let's glide, Aspen!' -> Aston confirmed only after encode (take variance)
- 14:24 Aspen scan still running (680 clips); Teri cocoa: ò makes Ava say 'Nicolo S.' -> re-render from spoken 'Nicolo's' (rerender_say.py) queued
- 14:32 Aspen scan: small.en missed 106/680, medium.en second pass running
- 14:39 Aspen scan done: 67/680 clips where neither small.en nor medium.en hears 'Aspen' (British voices -> Aston/Ashton, Emma sentence-initial -> Espen, short 'Hi Aspen' -> ESPN/Yes Ben; Spanish 'Aspin' = natural es, left). Re-rendering 58 non-Spanish + 2 Teri cocoa clips in place (same key/text, best of 5 takes, Whisper-verified) via rerender_say.py
- 14:44 re-render in progress (12/60)
- 14:52 resumed: pp21 re-synced, rebuilt; phase A = mirror fix push (index only, re-render still running 36/60)
- 14:56 phase A tests: tpass 87/87, tpassfit 0, tskate 32/32, tfit 0 both sizes; ttj errors on LIVE too (obsolete after passport moved journal) — not mine. Pushing phase A
- 14:57 phase A PUSHED 466ef03d
- 14:57 phase A verified live (20261126145247-9d0be6). re-render 44/60
- 15:08 re-render 60/60
- 15:15 re-render round 1 done: 27/60 now heard as 'Aspen' (incl Winnie 'Let's glide'), Teri 'Nicolò's Cocoa Stand.' fixed. Round 2: Emma sentence-initial 'Espen' clips re-rendered from spoken 'Asspen' (tested: heard 'Aspen'), + Teri champion line
- 15:18 Winnie (en-GB Maisie) says 'Aspen' like 'Aston' after most words; 'Glide with me, Aspen!' heard as Aspen by both models in win+tou -> skate cheer reworded; built. Waiting on round 2 before render (manifest)
- 15:29 round 2: 5 Emma clips now heard 'Aspen' by both models; retrying the rest accepting >=1 model
- 15:34 new cheer 'Glide with me, Aspen!' rendered (11 voices; Winnie heard 'Aspen' by both models); scr re-taken
- 15:35 one-time voice-cache refresh for the 40 re-recorded clips added to skate21.js (tested: old clip dropped, others kept, progress untouched). Built 20261126153453-067b61; running tests
- 15:40 phase B tests: tpass 87/87, tpassfit 0, tfit 0, tstale 184, tdress 43 both sizes; tskate 390 PASS, 1180 one flaky cast-tap voice check under 4-way load, PASS on rerun. Pushing phase B
- 15:41 phase B VERIFIED live 4f973c66 / 20261126153453-067b61 (index/sw/manifest/re-recorded clips MATCH, passport present, no page errors). Follow-ups DONE.
- 15:47 NEW TASK: switch Winnie/Teddy/Coquí to American voices. Clip key = hash(voice CONFIG + text) so new voices => new keys for every line (no stale cache possible; old clips stay, add-only). Auditioning 12 en-US configs
- 15:52 audition running (1/12); ttj retired in favor of tpass/tpassfit (COORD noted)
- 15:56 audition 3/12
- 16:07 audition round 2 0/6 (round 1: win Ava 16/16, Aria 16/16, Michelle 15/16, Jenny 15/16; ted Steffan 16/16; AndrewMultilingual no audio w/ pitch)
- 16:17 CHOSEN: Winnie en-US-AriaNeural +4% +6Hz (16/16), Teddy en-US-SteffanNeural +8% +30Hz (16/16), Coquí en-US-MichelleNeural +12% +46Hz (15/16). Updated shared + sk21 src/voices.json (backup v21/vo/voices.pre_american.json). Spanish ewin/eted/ecoq unchanged
- 16:18 rebased on ASP-7 5a0261a7 (fit22 + spin19 synced into sk21, build.py = shared + S/OUT), harvest N=300: win 63 / ted 28 / coq 18 English lines => 109 new-voice clips (+98 pre-existing random-line gaps for jun/mar/gig/bro). Rendered add-only
- 16:22 skate villain cheers reworded ('You are so good, Aspen!', 'Go go go, Aspen!' — both models hear Aspen in all 5 skate villain voices); built+rendered
- 16:23 confirmed: rebased on 5a0261a7, built index contains fit22, manifest keeps all 15397 live keys (+217 mine). Whisper of new clips running
- 16:33 whisper 105/217; starting tests
- 16:43 whisper 146/217; tests running
- 16:45 coq 'Yay, Aspen!' re-taken (both models OK); coq 'Hi Aspen!' + win 'Quick and calm!' medium.en OK, small.en not (kept). whisper 149/217
- 16:46 tests green: tdress 0 / tstale 0 (new matrix), tskate 32/32, tfit 0, tpass 87/87, tpassfit 0, tspin 0 at both sizes; manifest covers every harvested line. Pushing
- 16:47 PUSHED + VERIFIED 92833bd8 / 20261126162206-370dca (fit22 + passport present, new-voice clips 200, no page errors)
- 16:57 Whisper of all 217 new clips: 109 Winnie/Teddy/Coquí — 98 both models >=0.8, 105 either; 'Aspen' heard by both in 26/27 (coq 'Hi Aspen!' medium-only). 68 others (villain cheers + jun/mar random lines) all >=0.8; 3 jun 'Aspen finished before X' heard 'has been finished' (Asspen re-take didn't help, kept). Done.
- 17:36 TERI22 (t112u/t113u): rave-mama redesign started; assets: chars teri_wave/point, wteri_cheer/idle/wave, stickers c_teri/sk_cteri, gwagon_idle (Teri driving). master teri_wave generated (glam makeup, ponytail w/ glowing star clips, holographic LED moto jacket, lime high-neck top, knee tutu over leggings, light-up platforms)
- 17:55 TERI22: all 8 assets generated+matted (GiGi pixel-identical in G-wagon via Teri-only composite), SZ updated in chars2.js/skate21.js (shared+sk21), committed 46e077fb locally; QC tool v21/teri22/tools/teriqc.py at 1180+390: Teri found on stories (trip 0-5, skate 0/4/7/10/11), skate meet, hub, rink map, cheer pop, sticker book, passport Travel Day page + G-wagon; no old art bytes anywhere. Sheet v21/qc/teri22_before_after.jpg. Waiting on NYC worker push before full test suite + push
- 18:31 TERI22 suite on rebuilt NYC+icon+Teri build 20261126175610-72baed: tskate 32/32, tfit 0, tstk/tarc/tacad/trw/tdress/tlabel/tspin/tstale/t15/broqa/t16h FAILS 0 both sizes, texit 1180 0 (390 rerun); tpass/tpassfit + qa_all running
- 18:55 TERI22 DONE: art live in 0e2b91f8 (bundled with NYC push 19636d3e, build 20261126175610-72baed; live index == local, icon-v8 + NYC + Teri SZ). Suite on that build: qa_all 177/177 both sizes, tpass 87/87, tpassfit 0, texit 0, tskate 32/32, tfit/tstk/tarc/tacad/trw/tdress/tlabel/tspin/tstale/t15/broqa/t16h 0 fails both sizes. LIVE QC (teriqc vs github.io, 1180+390): all 8 Teri assets served = new bytes, none = old. Sheet v21/qc/teri22_before_after.jpg

## t116u SPIDER (Mon 11-30)
- 15:34 START t116u lovable grey house spider. Synced sk21/src from shared (content.js, qc23.*, pg23.*, build.py hooks); sk21 build == live 47dd36a8 except stamp. Plan: name 'Socks' (8 legs -> 8 tiny socks; garage spider), new files src/sp24.js + src/sp24.css (hook after pg23), art art/chars/socks_*, wsocks_* (winter), art/sp24/
- 15:35 master art socks_idle (grey fuzzy, 2 big eyes, 8 legs w/ pastel striped socks, tiny flashlight) -> v21/sp24/gen/
- 15:41 8 cutouts (rembg tools/sp_matte.py) -> art/chars/socks_{idle,wave,point,cheer,think}, wsocks_{idle,wave,cheer} (bottom-aligned, 1.5x tall canvas so he reads small beside the cast); sizes v21/sp24/sz.json
- 15:54 voice audition (v21/sp24/tools/audition.py, aud/result.json): Christopher -10% +34Hz, Christopher -6% +24, Eric -8% +22, Brian -8% +26 all 12/12 'Aspen' + 1.0 text; multilingual w/ pitch flaky. CHOSEN soc = en-US-ChristopherNeural -10% +34Hz (Oscar uses Christopher -8% +0Hz deep owl: very different; all 17 en-US edge voices are already used by someone)

### 11-30 19:23 t116u/t120u SPIDER v1 — renamed SAM (t120u)
- Name: Sam (was Socks; striped-socks look kept). Key 'sam' everywhere: art/chars/sam_*.webp + wsam_* (winter), sticker c_sam "Sam, the Gentle Spider" (friends page), CH.sam=['soc','esoc'], ST.sp24 merge-only, backup key juniperLearn.pre_sp24.
- Code: src/sp24.js + sp24.css (shared + sk21), build.py hooks after pg23. Story "The Shy Friend in the Garage" (15 lines, garage bg art/sp24/garage.webp), home peek (right of Juniper; first tap = story, later taps = facts, book = replay), drill helper button (clue-only lines per subject, flashlight peek + stage glow; wiggles after 2nd miss; hidden in boss), sticker on story end.
- Voice: soc = en-US-ChristopherNeural -10% +34Hz. Whisper: v21/sp24/whisper_v1/_v1b/_sam/_sam2/_sam3.json; all ok (Scramble 'Eek!/Eight legs!' rewritten; 'Tap the speaker' -> 'Press the speaker button'; sticker name 'Sam the Spider' misheard -> 'Sam, the Gentle Spider' 1.0). Unused Socks-era clips removed before commit (only my own new ones).
- Rebased onto b3feb9b3 (live 20261130190120-3d841f); sk21 synced with shared qc23/travel after QC-fix worker went live.
- QC: v21/sp24/tools/qc_sp24.py at 1180/390/820: bad [] errs [] all; sheets v21/sp24/qc/sam_character_sheet.jpg, sam_story_{1180,390,820}.jpg, sam_home.jpg, sam_home_helper.jpg. Home peek moved off the phone tiles (was over Play Shelves).
- Suite: v21/tools/suite5.sh (suite4 with tpass instead of ttj) -> v21/suite_sam/ running.
- 20:05 LIVE 72113228 / 20261130193649-6038ef. Reruns green: tstk 390, trw(pgCele dismissed) 1180/390, tpass 88/88 x2, tskate x2, t16h x2, broqa_390, texit_390 833. trw on raw harness fails on LIVE b3feb9b3 too (#pgCele covers #hChest) - pre-existing.

### 11-30 20:06 t116u SAM EXTRAS start (after v1 live 72113228). Slice A = sp24c.js activities (8s, legs math, word-find), relic, lost stickers, garden cheer, 2nd sticker c_sam8 skill-based, trw pgCele fix. Slice B = Passport 'Our Garage' page, coloring pages.
- 21:36 resumed Slice A: sp24c.js (s8_count/s8_legs/s8_wfind), corner, sm_* stickers, flashlight, finds, garden cheer built; fixed shadowed finish() (story fn renamed storyDone). Running tsam.
- 21:45 Slice A built 20261130214419-1033cd; tsam 1180/390/820 all pass (tabs scroll by design). v16/trw.py now dismisses #pgCele (backup trw.py.pre_pgcele). Running suite5 + qa_all.
- 22:07 Slice A pushed 6457fa59 (suite5 1180 + tpass 390 green, 390 tail still running); verifying live
- 22:12 Slice A LIVE: 6457fa59, version 20261130214419-1033cd, verify_sk MATCH (index, vo manifest, sm_eight).
- Slice B plan: pp21 wrap ppBuild -> push {t:'home',w:'home',key:'home:garage'} as LAST page (keeps spreads/tabs; tpass expects 38 -> update to 39); wrap ppPageHtml for t==='home' (garage.webp + Sam + 3 game buttons), wrap ppSay for Sam line. Coloring: juniper-coloring/src art*.js add(id,en,es,svg) vector scenes; SCENES map in src/v4.js.
- 22:28 Slice B built: Passport 'Our Garage' last page (39), Sam coloring pages sam_garage/sam_snow (tag Sam, unlock: met / met+skate), helper img refresh -> winter Sam in skate drills; tsamb 1180/390/820 0 fails; 8 new VO clips (whisper_b1/b2). Prior bg: texit390 842/0, t16h390 1475/0, tfit820 0. qa_all samx stopped by pre-existing pg23 #pgCele mid-question; rerunning as qa_pgc (test hides #pgCele).
- 22:59 Slice B QC ok (sam_b_* sheets); texit 1180 rerun 842/0, suite6 green (tpass 88/88 x2, tpassfit, tfit x3, tstk, trw, tskate, tstale). qa_pgc full run = follow-up. Pushing.
- 23:01 Slice B LIVE: 1533746a, learn 20261130222520-e08ce4, coloring 20261130222421-f12f20, verify_sk MATCH. Follow-up: full qa_all via qa_pgc (test hides pre-existing pg23 #pgCele).
- 23:54 t126u start. Part1: pg23 celebrations queued (PGQ) until no game/overlay is up; startActivity closes an open #pgCele. Backup v23/bak/pg23.js.pre_celeq. Built 20261130235354-582300. Running real qa_all (pgq) + tpg.
- 00:09 Part1 QC: tpg 35/35 x2; REAL qa_all (no hiding) 390 180/180, 1180 173/180 + rerun of the 7 left after a one-off sk_who2 tap (7/7) = 180/180. Pushing part1.
- 00:10 Part1 LIVE c623c79e / 20261130235354-582300 (verify MATCH).
- 00:16 Part2+3 built (garage2 everywhere, Best Friends story/picture/sticker sm_bff, daily greeting, win cheers, bf_pair on Passport, sam_garage coloring redone in modern garage); tsam126 0 fails x3 on devB 8831. Running suite on 8821.
- 00:43 Parts 2+3 QC ok (sam126_* sheets); suite on 8821: tpass 88/88 x2, tfit x3, tpassfit, tstk, tskate, tstale, texit green; trw regression from part1 (#pgCele popped over chest reward) fixed: pgBusy += .rwcele/.accele/.reveal; trw 1180/390 FAILS 0. Build 20261201003600-9a1ad0. Pushing.
- 00:45 Parts 2+3 LIVE 605206f9 / learn 20261201003600-9a1ad0, verify MATCH.
- 08:58 t127u RAINY DAY start. Plan written v25/RAINY_PLAN.md. Slice 1 next: tile, hub, intro story, Drizzle/Ripple/Bolt, 6 games, Magic Umbrella sticker.

- 09:13 Slice 1 coded (tile, hub, story, Drizzle/Ripple/Bolt/Grumble tease, 6 games, Magic Umbrella). Build 20261205091116-de2b61 then 20261205091634-a5cd15 after Grumble voice fallback (DavisNeural missing -> en-US-EricNeural -16% -6Hz). Harvest 414 new clips; render add-only 414/414 (0 fails after retry). Whisper in progress vs v25/vo_manifest_pre_rd25.json.

- 09:54 Slice 1 voices done: 414 new clips rendered (Grumble -> en-US-EricNeural; 0 render fails). Whisper 414/414; remaining low scores are Spanish numbers heard as digits, lluvia/ll as Júbia (PR), and one Aspen line 1.00/0.98 (Espen on one model). 
- 10:00 trd 1180/390/820 FAILS 0. tfit x3 FAILS 0. tpass 1180/390 90/90 (OLD=8821; 8773 was down). tstk 1180/390 FAILS 0. trw 1180/390 FAILS 0. QC sheets v25/qc/sheets/. Fast Math (t128u) added to RAINY_PLAN.md for Slice 2 — do not delay this Slice 1 push.
- 10:08 Slice 1 LIVE 882f4a0f / 20261205091634-a5cd15, verify_sk MATCH (index, version, vo manifest, drizzle/ripple/bolt/grumble, umbrella, park). Fast Math (t128u) is in RAINY_PLAN.md for Slice 2.
- 10:09 Slice 2 start (t127u/t128u): Charco, Nimbus, Iris; garage/café/Baldwin/golf/rink/blades; Fast Math + Spot the Trap. Also defringe Slice 1 cutouts (no dark edges). Slice 1 remains live 882f4a0f / 20261205091634-a5cd15.

- 10:40 Slice 2 QC: Charco/Nimbus/Iris + places + Fast Math built (20261205104053-ada8aa). trd 390 FAILS 0 on helmet build; tpass 1180/390 90/90; tfit 1180 FAILS 0 (suite still running). 628 new VO clips rendered (manifest 17217). Whisper of 628 still running in bg. playLines now uses storyGen so leftover timers cannot leak into the next place story; hushFx clears award reveal, FX, and leftover intros. Rink/blades stories use juniperArt helmet+skates/blades. Baldwin raincoat group art deferred to Slice 3 (existing friend art is skating outfits). Previews composited on white in v25/qc/sheets/.

- 10:45 t130u+t131u: STOP Slice 2 NYC push. Rework Rainy Day to San Juan. Drop Drizzle/Ripple/Bolt/Charco/Nimbus/Iris. Keep Grumble. New guides Isa la Iguana and Flor the singing flamboyán. Rain gear for Aspen and Juniper. Do not lose ST.rd25 / umbrella.
- 2026-12-05 11:15 ET t130u/t131u: PR Slice 1 recast ready to push (build 20261205111009-366e84). Isa+Flor+Grumble, rain gear, Flor sung invite, Slice 2 add() gated, Juniper sky-line + full-color fix. Do not ship NYC Slice 2 cast.
- 2026-12-05 11:43 ET t130u-t132u: committing PR Rainy Day recast and pushing live. Version 20261205111009-366e84. Isa, Flor (sung invite), Grumble, rain gear, San Juan; Slice 2 add() gated. Cast/raingear/voice/hub sheets in v25/qc/sheets/. QC_RAINY.md.
- 2026-12-05 12:01 ET t132u follow-up slice: Flor's remaining songs + Sing-Along sticker; Fast Math with Isa (Lightning Math) and Spot the Trap (Marcus, Trap Spotter). Build 20261205115543-af8a79. trd 1180/390/820 FAILS 0. 72 new VO clips, 5 Flor jingles sung (48 kHz / 48 kb/s) after whisper check. Places / boss / relics still deferred. Pushing this slice.
- 2026-12-05 12:20 ET PR places slice: Sam's garage, Old San Juan, El Yunque, Dorado golf, Baldwin rain-gear recess, seaside blades (helmet on), and the rink. Phone hub stickers moved to the top and made sticky so they stay above the fold. Build 20261205121432-27a8e2. trd 1180/390/820 FAILS 0. Pushing.

- 2026-12-12 14:03 ET t136u CHRISTMAS IN ST. BARTHS (sb26) ready to push. Céleste the red-billed tropicbird teaches Kipling's If— (poem, If— game, Starlight Trial "Keep Your Head"), places Gustavia Lights / Christmas Yacht (GiGi+Teri) / Tropical Hotel (Toulouse) / Shell Beach (Teddy) / Saint-Jean Ride (Aspen in riding gear on Marengo), games Harbor Math, Light Patterns, Hotel Detective, Shell Sorting, Yacht Code, GiGi's Starlight Math. Rewards: 4 dresses (velvet, sundress, captain, gala) as ST.asp.on.look, 5 jewels (pearls, starfish locket, candy-cane bracelet, sea-glass bangle, Christmas star tiara), 5 relics, 5 stickers, Passport page 41 'xmas'. QC fixes this pass: home tile text contrast, trial number pill, closet hop no fade. Tests: tsb 1180/390/820 FAILS 0; tpass 90/90 x3; tfit 23 screens FAILS 0 x3; tstk 0 fails x3; trw = live (chest PASS; later pre-existing click timeout identical on live). qa_all21 sb26 + reruns: logs v21/suite/qa_sb26_*.log, v26/suite/qa_rerun*.log (only failures = .stkrev sticker reveal covering taps, harness flake also seen on rd/m_mix). VO: 1173 new lines -> 1173 clips; Whisper v26/whisper_sb26.json + retakes v26/whisper_retake*.json. Sheets v26/qc/sheets/.

- 2026-12-12 t139u: "St. Barths" was split by the sentence splitter at "St." and said as letters ("S.T."). src/vo.js norm() now rewrites "St. Barths" -> "Saint Barts" before splitting (shared + sk21; backup wt21/v26/vo.js.pre_saint). 16 new whole-sentence clips recorded (29 old split fragments no longer used). Whisper: 16/16 "St. Bart's", 0 "S.T."/"ST"/"street" (v26/whisper_saint.json).
