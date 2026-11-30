# t114u — remove the Puerto Rico / Travel Day tile from splash and home

Checked live before the edit (then 20261126175610-72baed) at 1180×820 and 390×844, fresh profile and with saved progress.

The title/splash had no Puerto Rico or Travel Day copy or spoken line. Home already hid #tTrip with display:none, but the tile was still in the DOM with “Special Edition / Travel Day: your trip to NYC” and, with progress, “Next: San Juan Airport …”.

## Removed from shared source
- src/shell.html: the #tTrip button (not just hidden).
- src/app.js: goHome no longer writes tTripIc/tTripSub; tTrip onclick removed. Locked tWorldSub fallback no longer names Puerto Rico.
- src/pp21.js: #tPass is inserted as the first home tile; a leftover #tTrip is removed if present.
- src/skate21.js: #tSkate is inserted after #tPass (was tTrip.nextSibling). Same edits in sk21/src.

Puerto Rico and Travel Day remain in My Passport as past trips. No splash voice lines mentioned the trip, so no re-record. NYC home greeting unchanged.

## Already on live

t115u (96668f59, build 20261130123312-143fec) was built from this same shared src, so live already has #tTrip removed. A rebuild here produced the same HTML hash (143fec). This commit keeps that live app stamp and adds the before/after QC sheet.

QC sheet: v21/qc/t114_before_after.jpg

Tests against the t114 build (8844), before the t115u rebase:
- tpass 1180 and 390: 87/87
- tpassfit 1180 / 390: 0 fails
- tstale 1180 / 390: 0 fails
- texit 390: PASS 832, 0 fails; texit 1180 first run had a 34×34 intro-exit flake under load, isolated rerun PASS 832, 0 fails
- qa_all: 177/177 ok at both sizes
