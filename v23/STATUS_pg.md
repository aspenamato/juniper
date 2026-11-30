# Rainbow Garden / progress tracking (t115u) — slice 1

**Live intent:** first ship of the progress plan, plus a kid-facing Rainbow Garden.
**Worktree:** /workspace/wt-pg (branch pg23)
**Source (shared):** src/pg23.js, src/pg23.css, hook in build.py after qc23
**Backup key:** `juniperLearn.pre_pg23` (one-time, untouched copy of the save)
**New state:** merge-only `ST.pg` — never rewrites plays, stars, relics, or other existing keys

## What Aspen sees
- A **Rainbow Garden** tile on the home screen (after My Passport and Ice Skating World).
- A garden with Aspen riding Marengo (helmet and riding gear), Juniper, Toulouse, Teddy, and a unicorn.
- Every skill is a flower: a seed, a growing bloom, a glowing bloom, or a “Come visit!” flower. No grade labels, no “weak” or “failed” language.
- A rainbow that fills as flowers glow.
- A “Next adventure” card and a weekly **Juniper Challenge** (a 10-question rainbow quiz in Juniper’s voice).
- Friends (Valentina, Nikko, Landen, Olivia, Sofia) plus Toulouse, Teddy, and Teri can be tapped for cheers.
- Teri (rave-mama look) celebrates when the Challenge is finished.
- Toulouse or Teddy may cheer when a flower first glows; a unicorn visits at 3, 8, and 15 glowing flowers.
- All new lines are pre-recorded. Voice only; no dialogue bubbles.

## What a parent sees
- Long-press the star count, then answer a two-digit addition question.
- Dashboard: skills grid (Mastered / Learning / Needs review / Not started), weekly snapshot, recommended focus, worksheet score entry, printable weekly report.
- **Juniper Key:** Save / Load a backup file. Merges are union/max — stars and medals never go down. Family Cloud (Supabase) is designed, not built in this slice.

## Tests and QC
- `python3 v23/tpg.py W H URL` — 35/35 at 1180x820, 390x844, and 820x1180
- Large-crop QC: `v23/qc/pg/{1180x820,390x844,820x1180}/*.jpg`
- 313 new voice clips merged into `learn/vo` (nothing deleted)

## Not in this slice
- Automatic cross-device cloud sync (Key covers backup now)
- Adaptive everyday path steering beyond Challenge + next-adventure picker
- Academy/arcade items in the event log (path and shelf drills are logged)

## Coordination
- Did not edit qc23, shell.html tiles, #tTrip, pp21, or skate21.
- Home tile is inserted in JS after #tSkate or #tPass.
- Builds from current shared src (includes splash #tTrip removal and qc23 if present).
