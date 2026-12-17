# Astra — 3D Astronomy

[![Latest Release](https://img.shields.io/github/v/release/studentv2/astra-astronomy?style=flat-square&color=3b82f6)](https://github.com/studentv2/astra-astronomy/releases)
[![Build & Validate](https://img.shields.io/github/actions/workflow/status/studentv2/astra-astronomy/build-release.yml?style=flat-square&label=CI)](https://github.com/studentv2/astra-astronomy/actions)
[![Languages](https://img.shields.io/badge/Languages-6%20(EN%20%C2%B7%20RU%20%C2%B7%20ES%20%C2%B7%20DE%20%C2%B7%20FR%20%C2%B7%20CS)-10b981?style=flat-square)](#available-languages)
[![License: CC BY-NC-SA 4.0](https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-lightgrey.svg?style=flat-square)](LICENSE)

Interactive 3D astronomy flashcard deck for **Anki Desktop** and **AnkiDroid** (100% offline, ~18 MB), featuring:

- **24 Solar System worlds** — the Sun, all 8 planets, 5 dwarf planets (including ringed triaxial Haumea), and 10 major moons (including 3D Phobos) with real-time WebGL shaders and an interactive 3D Solar System Orrery (48 cards)
- **14 Moon & Mars surface landmarks** — iconic craters, maria, volcanoes, canyons, and Apollo/rover landing sites with a 3D Surface Pinpoint game (28 cards)
- **38 major constellations** — 12 Essential guidepost constellations (with Connect-the-Stars drawing) + all 12 Zodiac constellations, Ophiuchus, and 13 major Northern & Southern sky figures (88 cards)
- **26 brightest stars & 10 deep-sky objects** — the Top 25 brightest stars + Polaris, and 10 naked-eye/binocular galaxies, nebulae, and star clusters (36 cards)
- **16 practical stargazing essentials** — celestial navigation, Moon phases, eclipses, annual meteor showers, star temperatures, and apparent magnitudes (16 cards)
- for a total of **128 unique notes**, **216 cards**, **24 2K WebGL surface maps**, **87 NASA/ESA/ESO/NOIRLab astrophotographs** (with 128 localized captions), **112 bespoke Atlas badges**, and **18 tiered Achievements**.

The deck is available as **100% native standalone editions** in **English (`EN`)**, **Russian (`RU`)**, **Spanish (`ES`)**, **German (`DE`)**, **French (`FR`)**, and **Czech (`CS`)** — every card, 3D canvas HUD, compass, tooltip, photo caption, and settings screen is fully translated with zero bilingual clutter.

---

## Table of contents

- [Features](#features)
  - [Interactive card modes](#interactive-card-modes)
  - [Supplementary information & Astra Studio](#supplementary-information--astra-studio)
  - [Custom study](#custom-study)
- [Available languages](#available-languages)
- [Getting started](#getting-started)
  - [Upgrading](#upgrading)
  - [Installing two languages in parallel](#installing-two-languages-in-parallel)
  - [Clean import (major versions)](#clean-import-major-versions)
- [Deck structure](#deck-structure)
  - [Note types & fields](#note-types--fields)
  - [Tags](#tags)
- [Customising the deck](#customising-the-deck)
  - [Changes that are or can be preserved](#changes-that-are-or-can-be-preserved)
  - [Changes that get reverted](#changes-that-get-reverted)
- [Building from source](#building-from-source)
- [Contributing & roadmap](#contributing--roadmap)
- [License & credits](#license--credits)

---

## Features

### Interactive card modes

Astra comes with **10 card templates** across 4 note types, organized into 6 clean top-level subdecks:

| Subdeck | Card template | Cards | What you practice |
|---|---|---:|---|
| **01 Solar System** | `01 Find in 3D Solar System` | 14 | Locate the Sun, planets, and dwarf planets in the live 3D Orrery |
| **01 Solar System** | `02 Close-Up 3D Globe → Name` | 14 | Recognize each world from its live 3D WebGL globe + typing check |
| **02 Moons & Surface** | `01 Find in 3D Solar System` | 10 | Zoom into parent planets in the 3D Orrery to locate all 10 major moons |
| **02 Moons & Surface** | `02 Close-Up 3D Globe → Name` | 10 | Recognize moons from their 3D surface globes |
| **02 Moons & Surface** | `01 Surface Pin → Landmark` | 14 | Identify a highlighted crater, mare, canyon, or landing site on the 3D Moon/Mars |
| **02 Moons & Surface** | `02 Surface Pinpoint (3D Globe)` | 14 | Drop a pin on the 3D Moon/Mars globe (0–1000 score, km/compass error, 2 radar hints) |
| **03 Night Sky — Essential** | `01 View from Earth → Constellation` | 12 | Recognize the 12 essential guidepost constellations in upright **Horizon** or **360° Sky** view |
| **03 Night Sky — Essential** | `02 Connect the Stars (Draw)` | 12 | Tap pairs of stars to draw the constellation stick figure from memory |
| **03 Night Sky — Essential** | `03 Sky Pinpoint (3D Sky)` | 12 | Rotate the 360° celestial sphere and pinpoint where the constellation lies |
| **04 Night Sky — Extended** | `01 View from Earth → Constellation` | 26 | Recognize all 12 Zodiac constellations, Ophiuchus, and 13 major N/S constellations |
| **04 Night Sky — Extended** | `03 Sky Pinpoint (3D Sky)` | 26 | Pinpoint each extended constellation on the 360° sky sphere |
| **05 Bright Stars & Deep Sky** | `04 Sky → Bright Star` | 26 | Identify the Top 25 brightest stars + Polaris in context (without label spoilers) |
| **05 Bright Stars & Deep Sky** | `05 Sky → Deep Sky Object` | 10 | Identify 10 naked-eye and binocular galaxies, nebulae, and clusters |
| **06 Practical Stargazing** | `01 Practical Q → A` | 16 | Crisp conceptual Q&A cards (no typing bar) for stargazing rules & sky mechanics |

### Supplementary information & Astra Studio

To support genuine long-term retention rather than rote guessing, cards include rich visual and contextual tools:

- **Real-time WebGL 3D shaders (with automatic 2D Canvas fallback):** boiling solar granulation and corona, Earth drifting clouds and night city lights, Jupiter storm bands, glowing Io volcanoes, Enceladus ice geysers, Saturn/Uranus/Haumea rings, and non-spherical 3D Phobos & Haumea. If a device lacks WebGL, cards render cleanly in 2D Canvas instead of a blank frame.
- **Horizon + 360° Sky + Real Photo switcher:** every night-sky card lets you flip between an upright **Horizon** view (with ground silhouette, localized 8-point compass, and `10°` angular scale bar), a **360° Celestial Sphere** with ecliptic/equator grid, animated **Star-Hop** pointers, and a **Real Astrophotography** plate with a fullscreen zoomable lightbox.
- **Physical & observational telemetry:** orbital distance, surface/cloud temperature, day & year length, moon count & surface gravity, best viewing season, brightest star, apparent magnitude, and visibility notes.
- **Forgiving Unicode typing check:** accepts native aliases and international scientific names, forgives 1–2 typos on longer names, and normalizes diacritics (`ё → е`, `ß → ss`, Spanish/French/German/Czech accents).
- **Native pronunciation engine:** HD online neural voice with automatic fallback to your OS offline speech synthesizer, localized per deck edition.
- **Astra Studio (`⚙` Settings & Dashboard):**
  - **Fast Review Mode (3-sec cards):** hides the typing bar, pauses 3D planet auto-rotation, and mutes SFX for rapid daily reviews.
  - **Observer Latitude (`45°N` / `0° Eq` / `35°S`):** tilts the Horizon night sky accurately for your hemisphere.
  - **Cosmic Atlas & Awards:** unlock 112 custom illustrated badges and 18 tiered Achievements as you review, plus track difficult cards and pinpoint accuracy.

### Custom study

Anki's search feature, combined with Astra's tag hierarchy and distinct card templates, lets you build **Filtered Decks** for any goal:

- `tag:Astra::SolarSystem` — study only the 24 Solar System worlds;
- `tag:Astra::Zodiac` — focus on all 13 ecliptic constellations (12 Zodiac + Ophiuchus);
- `tag:Astra::Hemisphere::North` or `tag:Astra::Hemisphere::South` — focus on constellations, stars, and deep-sky objects visible from your hemisphere;
- `tag:Astra::Season::Winter` (or `Spring`, `Summer`, `Autumn`, `Circumpolar`) — study constellations currently visible this season;
- `card:"02 Connect the Stars (Draw)"` — practice only constellation drawing puzzles;
- `card:"02 Surface Pinpoint (3D Globe)" or card:"03 Sky Pinpoint (3D Sky)"` — practice only 3D Pinpoint challenges;
- `tag:Astra::Sky::Level1 -card:"03 Sky Pinpoint (3D Sky)"` — learn the 12 essential constellations without 3D Sky Pinpoint.

Alternatively, instead of creating a filtered deck, you can **suspend** modes you prefer to skip (this keeps Anki's regular daily new-card limits intact). For example, to skip all drawing and pinpoint cards inside the English deck, open **Browse (`B`)**, search:

```text
deck:"Astra — 3D Astronomy" (card:"02 Connect the Stars (Draw)" or card:"02 Surface Pinpoint (3D Globe)" or card:"03 Sky Pinpoint (3D Sky)")
```

Select all (`Ctrl+A`) and press **Suspend (`Ctrl+J`)**.

---

## Available languages

Every edition is built as a **100% native standalone `.apkg`** (localized deck names, note fields, 3D labels, compass, tooltips, settings, Atlas ranks/achievements, and all 128 photo captions):

| Language | File | Localized Root Deck |
|---|---|---|
| **English** | `Astra_3D_Astronomy_v1.2.3_EN.apkg` | `Astra — 3D Astronomy` |
| **Русский (Russian)** | `Astra_3D_Astronomy_v1.2.3_RU.apkg` | `Astra — 3D Астрономия` |
| **Español (Spanish)** | `Astra_3D_Astronomy_v1.2.3_ES.apkg` | `Astra — Astronomía 3D` |
| **Deutsch (German)** | `Astra_3D_Astronomy_v1.2.3_DE.apkg` | `Astra — 3D-Astronomie` |
| **Français (French)** | `Astra_3D_Astronomy_v1.2.3_FR.apkg` | `Astra — Astronomie 3D` |
| **Čeština (Czech)** | `Astra_3D_Astronomy_v1.2.3_CS.apkg` | `Astra — 3D Astronomie` |

---

## Getting started

No add-ons or scripts are required — everything works offline from a single `.apkg` file:

1. Go to the [Releases page](https://github.com/studentv2/astra-astronomy/releases) (or [AnkiWeb](https://ankiweb.net/shared/decks)).
2. Download the `.apkg` file for your language — for example, `Astra_3D_Astronomy_v1.2.3_EN.apkg` or `Astra_3D_Astronomy_v1.2.3_RU.apkg`.
3. Open **Anki Desktop** (2.1.50+ / 24.x / 25.x) or **AnkiDroid** (2.16+), make sure your devices are synced, and create a quick backup (`File → Create Backup`).
4. Double-click the `.apkg` file (or use `File → Import...`) and confirm the import.
5. Start with **01 Solar System** or **03 Night Sky — Essential**!

> Watch this repository's **Releases** (top-right **Watch → Custom → Releases**) to get notified about new languages and Astra Extended updates.

### Upgrading

Note IDs, Model IDs, and Note GUIDs are permanently pinned per language in `src/data/*.json`, and each release ships with a versioned engine file (`_astra-v123-<lang>.js`) so Anki never serves stale cached scripts.

To upgrade an existing v1.2+ deck **without losing your FSRS / SM-2 review history**:

1. Sync all devices and create a manual backup (`File → Create Backup`).
2. Download the new `.apkg` for the same language from [Releases](https://github.com/studentv2/astra-astronomy/releases).
3. In Anki Desktop, click `File → Import...` and select the `.apkg`.
4. In the import options dialog, make sure:
   - **Update existing notes:** `Always` (or `If newer`)
   - **Update notetypes:** **Checked** (so updated templates and the new JS bundle apply automatically)
5. Click **Import** and sync your devices.

### Installing two languages in parallel

Unlike many shared decks, Astra assigns **unique, deterministic Deck IDs, Model IDs, Note GUIDs, and JS bundle filenames** to every language (`EN`, `RU`, `ES`, `DE`, `FR`, `CS`).

You can import two or more language editions into the **same Anki profile** directly — they appear as separate decks (`Astra — 3D Astronomy`, `Astra — 3D Астрономия`, `Astra — 3D Astronomie`, etc.), share the same image media cleanly without duplicating disk space, and will never overwrite each other's templates or scheduling history.

### Clean import (major versions)

If you are upgrading from an early `v1.0`/`v1.1` prototype or want to start fresh:

1. Sync all devices.
2. Delete the old `Astra — 3D Astronomy` deck.
3. Open `Tools → Manage Note Types` and delete the old `Astra — ...` note types.
4. Run `Tools → Check Database`, then sync.
5. Import the new `.apkg` following [Getting started](#getting-started).

---

## Deck structure

### Note types & fields

Each language edition creates 4 dedicated note types (prefixed with the language code, e.g. `Astra (EN) — ...`):

1. **Solar System & Moons** (24 notes · 48 cards)
   - Templates: `01 Find in 3D Solar System`, `02 Close-Up 3D Globe → Name`
   - Fields: `BodyId`, `Name`, `NameRU`, `Accepted`, `Category`, `TypeEN`, `Parent`, `HookEN`, `HookRU`, `FactEN`, `FactRU`, `Distance`, `TempC`, `DayLen`, `YearLen`, `AtmoEN`, `Moons`, `TiltDeg`, `GravityG`, `HasSurface`, `Photo`
2. **Surface Landmarks** (14 notes · 28 cards)
   - Templates: `01 Surface Pin → Landmark`, `02 Surface Pinpoint (3D Globe)`
   - Fields: `FeatureId`, `BodyId`, `BodyName`, `Name`, `NameRU`, `Accepted`, `Kind`, `Coords`, `FactEN`, `FactRU`, `Photo`
3. **Night Sky** (74 notes · 124 cards)
   - Templates: `01 View from Earth → Constellation`, `02 Connect the Stars (Draw)`, `03 Sky Pinpoint (3D Sky)`, `04 Sky → Bright Star`, `05 Sky → Deep Sky Object`
   - Fields: `TargetId`, `Name`, `NameRU`, `Accepted`, `Code`, `SubType`, `Constellation`, `SeasonEN`, `BestMonth`, `BrightestOrMag`, `DistOrDS`, `HopFrom`, `HopEN`, `HopRU`, `FactEN`, `FactRU`, `IsCon`, `IsTier1`, `IsStar`, `IsDS`, `Photo`
4. **Practical Stargazing** (16 notes · 16 cards)
   - Templates: `01 Practical Q → A`
   - Fields: `ItemId`, `Category`, `QuestionEN`, `QuestionRU`, `AnswerEN`, `AnswerRU`, `Accepted`, `ExplainEN`, `ExplainRU`, `Photo`

> **Tip:** Every note includes an editable **`Photo`** field. If you paste your own custom photograph into `Photo`, Astra automatically displays it instead of the built-in NASA/ESA/NOIRLab photo!

### Tags

Every note is tagged with the `Astra::` prefix so tags never collide with other decks:

- **Domain:** `Astra::SolarSystem`, `Astra::Star`, `Astra::Planet`, `Astra::Dwarf`, `Astra::Moon`, `Astra::Surface::Moon`, `Astra::Surface::Mars`, `Astra::Sky::Level1`, `Astra::Sky::Level2`, `Astra::Zodiac`, `Astra::BrightStars`, `Astra::DeepSky`, `Astra::Practical`
- **Hemisphere (J2000 declination):** `Astra::Hemisphere::North` ($\delta \ge +15^\circ$), `Astra::Hemisphere::South` ($\delta \le -15^\circ$), `Astra::Hemisphere::Both` ($-15^\circ < \delta < +15^\circ$)
- **Best Viewing Season:** `Astra::Season::Winter`, `Astra::Season::Spring`, `Astra::Season::Summer`, `Astra::Season::Autumn`, `Astra::Season::Circumpolar`

---

## Customising the deck

### Changes that are or can be preserved

- **Deck options (FSRS, daily limits, learning steps):** Create your own Anki deck options preset (e.g. `Astronomy`) and assign it to the root deck. Future `.apkg` imports do not overwrite custom option presets.
- **Suspending or burying unwanted modes:** Suspended states and review intervals are stored on your local cards and are fully preserved on upgrade.
- **Adding your own notes or custom decks:** Importing an update never touches notes you created yourself.
- **In-app Settings (`⚙`), Atlas badges & Achievements:** Stored in `localStorage` under the isolated `a4_*` namespace and persist across card reviews and upgrades.

### Changes that get reverted

- **Editing built-in note text or tags:** Updating notes on import overwrites edits to built-in fields and tags. If you fix a typo or astronomical fact, please [open an issue or PR](CONTRIBUTING.md) so the fix becomes permanent for everyone.
- **Editing built-in templates or CSS:** Checking *Update notetypes* during an upgrade restores the official templates and `card.css` (required to load the new versioned JS engine).
- **Deleting individual built-in cards:** Re-importing restores deleted built-in cards. Suspend them instead.

---

## Building from source

Requires **Python 3.8+** only — **zero external packages** (`pip install` is not needed):

```bash
# 1. Validate all JSON data, GUIDs, 6 locales, 768 photo captions & JS engine scopes
python scripts/validate_data.py

# 2. Build a single native language deck into dist/
python scripts/build_deck.py --lang en
python scripts/build_deck.py --lang ru

# 3. Or build all 6 native language decks at once
python scripts/build_deck.py --all
```

---

## Contributing & roadmap

- Spotted a typo, rendering bug, or factual issue? [Open an Issue](https://github.com/studentv2/astra-astronomy/issues).
- Want to translate Astra into Polish, Portuguese, Italian, Dutch, Chinese, Ukrainian, or another language? See [CONTRIBUTING.md](CONTRIBUTING.md).
- Curious about **Astra Extended** (all 88 IAU constellations, Messier 110, space missions)? See [ROADMAP.md](ROADMAP.md).

## License & credits

Deck architecture, WebGL shaders, night-sky renderer, bespoke icon artwork, and curated text are licensed under **CC BY-NC-SA 4.0** (see [LICENSE](LICENSE)). Third-party planetary maps, astrophotographs, and fonts remain under their respective original licenses — see [CREDITS_AND_LICENSES.txt](CREDITS_AND_LICENSES.txt) for full NASA, ESA, ESO, NOIRLab, Solar System Scope, and IBM Plex Sans attributions.
