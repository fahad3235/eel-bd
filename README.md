# Eel BD — বাইম

An offline, bilingual (English / বাংলা) field guide to the eels of Bangladesh:
the spiny eels called **baim** (বাইম), the mud eels (**kuchia**, কুচিয়া), and
the one true eel, the mottled eel (**bamosh**, বামোশ).

**Live:** https://fahad3235.github.io/eel-bd/
**Run:** Muse Project Factory Ω, run #661, 2026-12-17 (12:00 slot, Asia/Dhaka)

## Problem

"ঈল" in Bangladesh covers three very different families, and conservation
status inside Bangladesh often differs sharply from the global listing — the
shal baim is Endangered in Bangladesh while Least Concern worldwide. Market
and haor fishers, students and buyers rarely see both pictures side by side,
in Bangla, with sources.

## Features

- **Overview** — 6 source-labelled facts (family split, Dekhar Haor's 5 eel
  species, published maxima, kuchia air-breathing, Gajner Beel sampling).
- **Species guide** — 7 species (4 spiny + 2 mud + 1 true eel), EN/বাংলা/
  scientific search, group filter, published maximum length on every card.
- **Identify** — 13-clue checker ranking likely matches (learning aid, not a
  scientific identification).
- **Length tools** — compare a measured fish against its species' published
  maximum (over-maximum warning), plus cm → inches/feet conversion.
- **Sighting log** — private localStorage log with date/place/species/count
  validation, JSON export/import (validated), typed-DELETE erase.
- **Quiz** — 8 bilingual questions from the verified facts, persisted best score.
- EN/বাংলা toggle persisted, Bengali digits in Bangla mode, 390px mobile
  layout, zero network requests.

## Stack

Vanilla HTML/CSS/JS, no dependencies, no build step. Works from `file://`
or any static host.

## Prerequisites

Any modern browser. Node.js only for running the tests.

## Install / run

```bash
git clone https://github.com/fahad3235/eel-bd.git
cd eel-bd
# open index.html in a browser, or serve statically:
python3 -m http.server 8000
```

## Environment

No environment variables, no API keys, no secrets. All data ships in
`js/app.js`; user data stays in localStorage on the device.

## Testing

```bash
node tests/run-tests.js   # 26/26 unit checks
node tests/smoke.mjs      # 40/40 headless-Chromium smoke (1280px + 390px, CDP, file://)
```

See `TEST_RESULTS.md` for the real recorded results.

## Deployment

GitHub Pages from `main` branch root. Any static host works unchanged.

## Sources (checked 2026-12-17)

- FishBase species summaries & Bangladesh checklist (fishbase.se) — maxima:
  armatus 90 cm, pancalus 18.9 cm, aculeatus 38 cm, aral 63.5 cm,
  bengalensis 200 cm (common ~80), bengalense 100 cm (common ~20).
- IUCN Red List, *Anguilla bengalensis* assessment 2019 (amended 2020) —
  Near Threatened, catadromous/semelparous.
- *Conservation* 2021 Dhanu River checklist — Bangladesh vs global status
  (armatus EN/LC, bengalensis VU/NT, aral DD/LC, aculeatus NT, pancalus LC/LC).
- *World J. Fish & Marine Sci.* 2015, Dekhar Haor — 5 eel species recorded.
- WorldFish, *Fish Species Diversity of Sunamganj Haor Area* 2013 — kuchia 60–70 cm.
- Gajner Beel barred spiny eel stock assessment (2018 sampling, 1,218 fish).

Where sources disagree (e.g. tara baim BD status NT vs older VU), the app
shows both. No prices, no population counts, no medical claims are invented.

## Limitations

- Identification is a clue-ranking learning aid, not a taxonomic key.
- Published maxima are global records; a local fish near the maximum is
  exceptional, and over-maximum usually means mis-identification.
- Sighting log is single-device localStorage; export JSON to move it.

## Status

PUBLISHED_AND_VERIFIED — see the factory ledger for the run record.
