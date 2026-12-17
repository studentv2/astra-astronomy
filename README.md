# Astra — Interactive 3D Astronomy for Anki

[![Latest Release](https://img.shields.io/github/v/release/studentv2/astra-astronomy?style=flat-square&color=3b82f6)](https://github.com/studentv2/astra-astronomy/releases)
[![Build & Validate](https://img.shields.io/github/actions/workflow/status/studentv2/astra-astronomy/build-release.yml?style=flat-square&label=CI)](https://github.com/studentv2/astra-astronomy/actions)
[![Languages](https://img.shields.io/badge/Languages-6%20(EN%20%C2%B7%20RU%20%C2%B7%20ES%20%C2%B7%20DE%20%C2%B7%20FR%20%C2%B7%20CS)-10b981?style=flat-square)](#available-languages-v11)
[![License: CC BY-NC-SA 4.0](https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-lightgrey.svg?style=flat-square)](LICENSE)

**Astra** turns **Anki Desktop** and **AnkiDroid** into a pocket 3D planetarium — 100% offline, ~18 MB, with real-time WebGL shaders, an interactive 3D Solar System Orrery, a J2000 Night-Sky Dome, 112 bespoke Atlas badges, 18 tiered Achievements, and **6 built-in languages**.

> *Tip: Record a 20-second demo GIF (`docs/demo.gif`) from Anki and embed it here — visual decks convert dramatically better on GitHub & Reddit!*

---

## What's Inside (v1.2.2 Standard — 128 Notes · 216 Cards)

| Chapter | Contents & Interactive Modes | Cards |
|---|---|---:|
| **01 Solar System** | Sun, 8 planets, 5 dwarf planets (incl. ringed triaxial Haumea) — 3D Orrery locate + Close-Up 3D Globe | 28 |
| **02 Moons & Surface** | 10 major moons (incl. 3D cratered Phobos) + 14 Moon & Mars landmarks + 3D Surface Pinpoint game | 48 |
| **03 Night Sky — Essential** | 12 essential guidepost constellations — Horizon view, Connect-the-Stars drawing & 360° Sky Pinpoint | 36 |
| **04 Night Sky — Extended** | 12 Zodiac constellations + Ophiuchus + 13 major Northern & Southern sky figures | 52 |
| **05 Bright Stars & Deep Sky** | Top 25 brightest stars + Polaris (26) & 10 naked-eye/binocular galaxies, nebulae & star clusters | 36 |
| **06 Practical Stargazing** | Celestial navigation, Moon phases (with native local mnemonics!), eclipses, meteor showers & magnitudes | 16 |
| **Total** | **24 2K WebGL Maps · 87 NASA/ESA/NOIRLab Photos · 112 Atlas Badges · 18 Achievements** | **216** |

---

## Available Languages (v1.2.2)

Every language build includes 100% translated cards (128/128), localized 3D Orrery, Night-Sky HUD, Ranks & Achievements, native lunar phase mnemonics, **Unicode diacritic-insensitive typing & search** (e.g. `Velka medvedice` matches `Velká medvědice`, `Grosser Bar` matches `Großer Bär`), and **native multi-language TTS pronunciation**:

| Language | Build File | Notes |
|---|---|---|
| **English + Russian (Auto)** | `Astra_3D_Astronomy_v1.2.2_EN.apkg` | Flagship AnkiWeb edition (auto-detects system locale, toggleable in ⚙) |
| **English (Pure EN)** | `Astra_3D_Astronomy_v1.2.2_EN.apkg` | Clean English-only interface & typing |
| **Русский (Russian)** | `Astra_3D_Astronomy_v1.2.2_RU.apkg` | Russian enabled by default (EN toggleable) |
| **Español (Spanish)** | `Astra_3D_Astronomy_v1.2.2_ES.apkg` | Full Spanish (`la Luna es mentirosa` mnemonic, native ES audio) |
| **Deutsch (German)** | `Astra_3D_Astronomy_v1.2.2_DE.apkg` | Full German (`Klammer auf/zu` mnemonic, `ß`/`äöü`-forgiving typing, native DE audio) |
| **Français (French)** | `Astra_3D_Astronomy_v1.2.2_FR.apkg` | Full French (`Lune menteuse p/d` mnemonic, native FR audio) |
| **Čeština (Czech)** | `Astra_3D_Astronomy_v1.2.2_CS.apkg` | Full Czech (`D = dorůstá, C = couvá` mnemonic, háčky/čárky-forgiving typing, native CS audio) |

*Want to add Polish, Portuguese, Italian, Chinese, Ukrainian, or Dutch? See [CONTRIBUTING.md](CONTRIBUTING.md) — adding a new language takes ~15 minutes!*

---

## Key Features

- **Living WebGL 3D Shaders (100% Offline):** Boiling solar plasma & corona, Earth drifting clouds & night city lights, Jupiter wind bands, glowing Io volcanoes, Venus cloud super-rotation, Enceladus ice geysers, and automatic **2D Canvas fallback** if WebGL is unavailable.
- **Fast Review Mode (3-Second Daily Reviews):** Toggle `Fast Review Mode` in Settings (`⚙`) to hide the typing bar, pause 3D auto-spin, and mute SFX during rapid review sessions.
- **Observer Latitude Switch:** Switch sky orientation between **45°N**, **0° Equator**, and **35°S** so constellations appear accurately for your hemisphere.
- **Filtered Decks & Tags:** Every note is tagged (`Astra::SolarSystem`, `Astra::Zodiac`, `Astra::Hemisphere::North/South/Both`, `Astra::Season::Winter/Spring/Summer/Autumn/Circumpolar`) for effortless custom study.

---

## Building From Source (Python 3.8+, Zero Dependencies)

```bash
# Validate all JSON data, GUIDs, 6 locales & JS engine syntax
python scripts/validate_data.py

# Build a specific language or ALL 7 release variants into dist/
python scripts/build_deck.py --lang en-ru
python scripts/build_deck.py --lang cs
python scripts/build_deck.py --all
```

*(Note IDs, Model IDs, and Note GUIDs are permanently pinned in `src/data/*.json`, so future updates upgrade seamlessly without losing your FSRS / SM-2 scheduling history.)*

## License & Credits

Deck architecture, WebGL shaders, night-sky renderer, icon art, and curated text are licensed under **CC BY-NC-SA 4.0**. See [CREDITS_AND_LICENSES.txt](CREDITS_AND_LICENSES.txt) for full NASA, ESA, ESO, NOIRLab, Solar System Scope, and IBM Plex Sans attributions.
