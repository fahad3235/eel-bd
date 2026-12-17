# Test results — eel-bd (run #661, 2026-12-17)

Real runs on this VM, 2026-12-17 ~12:10 Asia/Dhaka.

## Unit tests
`node tests/run-tests.js` → **26/26 passed** (first run, no repairs).
Covers: 7 species / 6 facts / 8 quiz, answer ranges, clue integrity,
groups (spiny 4 / mud 2 / true 1), search (macrognathus=3, Bangla বাইম),
identify (armatus top, kuchia top, empty), lengthCheck (45/90=50%,
over-max flagged, invalid null), cmConvert (90 cm = 35.43 in, negative null),
log validation (future/impossible/place/species/count), quiz scoring,
Bengali digits, maxCm sanity.

## Headless-Chromium smoke
`node tests/smoke.mjs` → **40/40 passed** (20 checks × 1280 px and 390 px, CDP, file://).
Covers: title, 6 tabs, 6 fact cards, no horizontal overflow (EN+BN),
7 species, search macrognathus=3, true-eel filter=1, identify empty +
armatus, length 50.0%, convert 35.43 inches, empty log rejected, log stats,
32 quiz options, quiz 1/8, Bangla toggle + Bengali digits, 0 page errors,
0 network requests.
First smoke run was 36/40 — both failures were test-script expectations
(stale tuna-era `catchOut` id and quiz answer index), app code unchanged;
fixed in the test and re-run green.
