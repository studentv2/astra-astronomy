# Contributing to Astra — 3D Astronomy

Thank you for helping improve **Astra**! Inspired by *Ultimate Geography*, all cards, translations, photo captions, templates, and engine code live in clean, human-readable text files so anyone can contribute without ever touching Anki's SQLite database.

## Table of contents

- [Reporting an issue](#reporting-an-issue)
- [Repository layout](#repository-layout)
- [Getting started (local workflow)](#getting-started-local-workflow)
- [How-to's](#how-tos)
  - [Fixing a typo or astronomical fact](#fixing-a-typo-or-astronomical-fact)
  - [Adding a new language translation](#adding-a-new-language-translation)
  - [Adding a new note (object)](#adding-a-new-note-object)
- [Content inclusion rules](#content-inclusion-rules)
- [Content & writing style guidelines](#content--writing-style-guidelines)
- [Media & 3D texture guidelines](#media--3d-texture-guidelines)
- [Maintainer's guide](#maintainers-guide)
  - [Versioning](#versioning)
  - [Release process](#release-process)
  - [Release notes guidelines](#release-notes-guidelines)

---

## Reporting an issue

Seen something outdated, unclear, or factually wrong? Spotted a rendering glitch on AnkiDroid or AnkiMobile?

Open a [new issue](https://github.com/studentv2/astra-astronomy/issues/new/choose) and include:
- The **language edition** (`EN`, `RU`, `ES`, `DE`, `FR`, `CS`) and **deck version** (e.g. `v1.2.3`);
- The **card/object name** and **template** (e.g. `Orion` / `03 Sky Pinpoint`);
- Your **platform** (Anki Desktop OS / AnkiDroid / AnkiMobile) and a screenshot if it is a visual bug;
- For factual corrections, a brief authoritative reference (NASA, IAU, ESA, SIMBAD, or Wikipedia).

---

## Repository layout

```text
astra-astronomy/
├── src/
│   ├── data/
│   │   ├── decks.json                  # Deck tree & root description
│   │   ├── models.json                 # 4 Anki note types & 10 base HTML templates
│   │   ├── col_meta.json               # Anki collection config & presets
│   │   ├── media_manifest.json         # Complete indexed media manifest
│   │   ├── notes_solar_system.json     # 24 Solar System worlds (pinned IDs & GUIDs)
│   │   ├── notes_surface.json          # 14 Moon & Mars surface landmarks
│   │   ├── notes_night_sky.json        # 38 constellations, 26 bright stars, 10 deep-sky objects
│   │   └── notes_practical.json        # 16 practical stargazing Q&A cards
│   ├── locales/
│   │   ├── en.json, ru.json, es.json,  # Per-language note translations + ranks & achievements
│   │   │   de.json, fr.json, cs.json
│   │   ├── _template.json              # Blank starter template for new languages
│   │   ├── ui_strings.json             # Deck names, model names, template labels, metadata & 136 JS UI keys
│   │   └── photo_captions.json         # All 128 astrophotography captions per language
│   ├── engine/
│   │   ├── astra-engine.js             # WebGL planet/orrery renderer, J2000 sky engine, Astra Studio UI
│   │   └── card.css                    # Shared card & modal stylesheet
│   └── media/                          # 24 2K planetary maps, 87 astrophotographs, 3 ring PNGs, IBM Plex Sans
├── scripts/
│   ├── validate_data.py                # Automated QA linter (data, GUIDs, locales, JS syntax & IIFE scopes)
│   └── build_deck.py                   # Zero-dependency reproducible .apkg builder
├── docs/
│   ├── ANKIWEB_DESCRIPTION.html        # AnkiWeb listing description
│   └── LAUNCH_PLAYBOOK.md              # Launch & community announcement guide
└── .github/workflows/build-release.yml # CI validation & automated GitHub Release publishing
```

---

## Getting started (local workflow)

Astra requires **Python 3.8+** only — no virtual environments or third-party `pip` packages are needed:

1. Fork and clone this repository:
   ```bash
   git clone https://github.com/<your-username>/astra-astronomy.git
   cd astra-astronomy
   ```
2. Run the automated validator to verify your environment:
   ```bash
   python scripts/validate_data.py
   ```
3. Build one or all native `.apkg` editions into `dist/`:
   ```bash
   python scripts/build_deck.py --lang en
   python scripts/build_deck.py --all
   ```
4. Test the generated `.apkg` inside a separate test Anki profile before opening a Pull Request.

---

## How-to's

### Fixing a typo or astronomical fact

- **Text in one language:** edit `src/locales/<code>.json` (or `src/locales/photo_captions.json` for a photo caption, or `src/locales/ui_strings.json` for a UI label).
  - If you edit `en.json` or `ru.json`, keep the matching fields in `src/data/notes_*.json` in sync.
- **Physical telemetry (distance, temperature, magnitude, coordinates):** edit the corresponding entry in `src/data/notes_*.json` (and update coordinates in `src/engine/astra-engine.js` if it affects 3D/sky placement).
- Run `python scripts/validate_data.py` and confirm `ALL CHECKS PASSED!`.

### Adding a new language translation

Adding a new 100% native edition (e.g. Polish `pl`, Portuguese `pt`, Italian `it`, Dutch `nl`, Chinese `zh`, Ukrainian `uk`) touches **three JSON files**:

1. **Card content, ranks & achievements (`src/locales/<code>.json`):**
   - Copy `src/locales/_template.json` to `src/locales/<code>.json` (ISO 639-1 lowercase code, e.g. `pl.json`).
   - Fill `_meta` (`code`, `bcp47`, `name`, `native_name`, `search_placeholder`, `auto_detect_regex`, `translators`).
   - Translate `ui` (`whole_solar_system`, all 6 `ranks`, all 18 `achievements`).
   - Translate every entry in `notes` (128/128) and add helpful `accepted` typing aliases (including accent-free forms if appropriate, though the engine already normalizes Unicode NFD diacritics automatically).
2. **UI strings, deck names, template labels & metadata (`src/locales/ui_strings.json`):**
   - Copy the `"en"` block under a new `"<code>"` key.
   - Assign the next unused integer `lang_offset` (e.g. `7` for the 7th language — **never reuse an existing offset**).
   - Translate `deck_root`, `decks`, `models`, `tmpl`, `js` (136 keys), and `meta` (113 category/season/type strings).
3. **Astrophotography captions (`src/locales/photo_captions.json`):**
   - Add a `"<code>"` object translating all 128 captions (keep agency credits such as NASA/ESA/NOIRLab intact — they are stored separately in the engine).
4. **Validate and build:**
   ```bash
   python scripts/validate_data.py
   python scripts/build_deck.py --lang <code>
   ```
5. Import `dist/Astra_3D_Astronomy_v*_<code>.apkg` into Anki, spot-check one card from each of the 6 subdecks + Settings + Atlas, and open a Pull Request!

### Adding a new note (object)

- **NEVER change existing `id`, `mid`, `did`, or `guid` values** — doing so breaks upgrade compatibility and resets users' review history.
- For new notes, choose the next unused integer ID in the series, assign a stable readable `guid`, add matching translations to **all** language files in `src/locales/`, add a photo caption in `src/locales/photo_captions.json`, and run `python scripts/validate_data.py`.

---

## Content inclusion rules

To keep **Astra Standard** cohesive, accurate, and beginner-friendly (while reserving exhaustive catalogs for *Astra Extended*):

- **Solar System worlds (24):** The Sun, all 8 IAU planets, all 5 IAU-recognized dwarf planets (`Ceres`, `Pluto`, `Haumea`, `Makemake`, `Eris`), and the 10 most scientifically notable moons (`Moon`, `Phobos`, `Io`, `Europa`, `Ganymede`, `Callisto`, `Titan`, `Enceladus`, `Triton`, `Charon`).
- **Surface landmarks (14):** 8 prominent lunar maria/craters/basins + 6 prominent Martian volcanoes/canyons/basins/landing sites clearly visible on 2K global maps.
- **Constellations (38 in Standard):**
  - *Level 1 (12 Essential):* universal northern/equatorial/southern sky guideposts suitable for Connect-the-Stars drawing.
  - *Level 2 (26 Extended):* all remaining Zodiac constellations + Ophiuchus + major recognizable Northern & Southern constellations.
  - *Full 88 IAU constellations* are scoped for **Astra Extended**.
- **Bright stars (26):** Top 25 brightest stars by apparent visual magnitude (excluding the Sun) + Polaris.
- **Deep-sky objects (10 in Standard):** Brightest naked-eye and small-binocular showcase objects across both hemispheres. Messier 1–110 is scoped for **Astra Extended**.
- **Practical stargazing (16):** Fundamental, evergreen observational rules (navigation, phases, eclipses, annual showers, coordinate/magnitude literacy).

---

## Content & writing style guidelines

- **Atomic & direct:** Each card tests one clear concept or object. Avoid compound questions ("What is X, and why does Y happen?").
- **Handbook tone:** Write crisp, factual, calm prose. Avoid hype, ALL CAPS emphasis, clickbait parentheticals, and unnecessary exclamation marks.
- **Consistent scientific conventions:**
  - Earth axial tilt: `23.4°` (accept both `23.4` and `23.5` in typing aliases).
  - Astronomical coordinates: J2000.0 epoch.
  - Use proper typography: real minus signs (`−1.5`, `−180 °C`), en-dashes for ranges (`11–13`), and localized decimal/thousands separators (`1,500` in EN; `1 500` and `,` in RU/ES/DE/FR/CS).
- **Native mnemonics:** When translating mnemonics (e.g. waxing/waning Moon `pr_moon_waxing`), use the established local mnemonic of the target language (`DOC` in EN, `Р / С` in RU, `la Luna es mentirosa` in ES, `Klammer auf/zu` in DE, `p / d` in FR, `D / C` in CS) rather than translating an English acronym literally.
- **Template safety:** Never rename or translate Anki Mustache field tags (`{{Distance}}`, `{{Constellation}}`, etc.) — `scripts/build_deck.py` automatically masks and validates them.
- **JS engine safety:** Keep UI text inside `A4_UI` and call `T('key', 'fallback')`. Inside `astra-engine.js`, IIFEs 1–2 (3D & Sky) use `escHtml()`, while IIFE 4 (Studio UI) uses `esc()`. Always run `scripts/validate_data.py` to verify scope boundaries.

---

## Media & 3D texture guidelines

To keep every `.apkg` under **20 MB** for fast AnkiWeb and mobile sync:

- **3D planetary/moon textures (`_astra4-tex-*.jpg`):** Equirectangular 2:1 projection, `2048×1024`, JPEG quality `74–76`, progressive/optimized, sRGB.
- **Astrophotographs (`_astra4-photo-*.jpg`):** Max longest side `840–960 px`, JPEG quality `74–78`, optimized.
- **Planetary ring textures (`_astra4-ring-*.png`):** Transparent PNG, minimal footprint.
- **Licensing:** Every image must be Public Domain (NASA/JPL/USGS) or CC-compatible (ESA/ESO/NOIRLab/Solar System Scope) and documented in `CREDITS_AND_LICENSES.txt`.

---

## Maintainer's guide

### Versioning

Astra uses `MAJOR.MINOR.PATCH` (`vX.Y.Z`):
- **MAJOR (`v2.0.0`):** Breaking structural changes (e.g. new Astra Extended edition or note-type schema overhaul).
- **MINOR (`v1.3.0`):** New language editions, new notes/cards, or significant engine features (non-breaking upgrades).
- **PATCH (`v1.2.3`):** Factual corrections, wording/translation polish, or bug fixes (non-breaking upgrades).

### Release process

1. Update `VERSION` and `JS_TAG` in `scripts/build_deck.py`, plus version strings in `src/locales/ui_strings.json`, `src/engine/astra-engine.js`, `README.md`, `CHANGELOG.md`, `src/data/decks.json`, and `docs/ANKIWEB_DESCRIPTION.html`.
2. Run local validation and full build:
   ```bash
   python scripts/validate_data.py
   python scripts/build_deck.py --all
   ```
3. Spot-check the built `.apkg` in Anki Desktop (and AnkiDroid if JS/CSS changed), including testing an in-place upgrade over the previous release with **Update notetypes** enabled.
4. Commit, push to `main`, and push the version tag:
   ```bash
   git add -A
   git commit -m "Release vX.Y.Z: <concise summary>"
   git push
   git tag vX.Y.Z
   git push origin vX.Y.Z
   ```
5. Verify that `.github/workflows/build-release.yml` passes and automatically publishes the GitHub Release with all `.apkg` assets and `CREDITS_AND_LICENSES.txt`.
6. Update the primary AnkiWeb listing with the latest `.apkg` and `docs/ANKIWEB_DESCRIPTION.html`.

### Release notes guidelines

Write release notes from a **learner's point of view** (one bullet per meaningful change, grouped by Added / Improved / Fixed), specify affected language codes (`[EN]`, `[RU]`, `[DE, FR]`) when a change is language-specific, link relevant issues/PRs (`#12`), credit community contributors, and include explicit upgrade instructions whenever *Update notetypes* is required.
