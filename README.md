# Astra — 3D Astronomy Extended (v1.4.3)

[![Latest Release](https://img.shields.io/github/v/release/studentv2/astra-astronomy?style=flat-square&color=38bdf8)](https://github.com/studentv2/astra-astronomy/releases)
[![Build & Validate](https://img.shields.io/github/actions/workflow/status/studentv2/astra-astronomy/build-release.yml?style=flat-square&label=CI)](https://github.com/studentv2/astra-astronomy/actions)
[![Languages](https://img.shields.io/badge/Languages-6%20(EN%20%C2%B7%20RU%20%C2%B7%20ES%20%C2%B7%20DE%20%C2%B7%20FR%20%C2%B7%20CS)-10b981?style=flat-square)](#available-languages)
[![License: CC BY-NC-SA 4.0](https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-lightgrey.svg?style=flat-square)](LICENSE)

Interactive **WebGL 3D planetarium and astronomy flashcard deck** for **Anki Desktop**, **AnkiDroid**, and **AnkiMobile** — **100% offline** (~20.8 MB), zero add-ons required.

<p align="center">
  <img src="assets/Astra_3D_Astronomy_Extended_v1.4.3_Showcase.webp" alt="Astra 3D Astronomy Extended v1.4.3 Animated Showcase" width="860">
</p>

## Highlights

- **514 interactive cards · 277 unique notes · 11 structured subdecks**
- **39 real-time 3D WebGL worlds** — the Sun, 8 planets, 5 dwarf planets (including ringed triaxial Haumea), 10 major moons (including 3D Phobos), plus 15 exoplanets, stellar classes, and Planck CMB with **15 physical GLSL shaders** and an interactive **3D Solar System Orrery**
- **Relativity & Black Hole Lab** — adaptive-step geodesic raytracer (Sagittarius A*, Event Horizon, photon ring, Doppler-beamed accretion disk, AGN/Quasar/Blazar jets, Einstein lensing) with Keplerian S-star orbits and true 3D shadow occlusion
- **Complete 88/88 IAU Constellations** — standing-on-Earth Horizon & 360° Celestial Sphere views (`45°N / 0° / 35°S`), Connect-the-Stars drawing game, 26 brightest stars, and **87 verified astrophotographs**
- **50 Deep-Sky & Messier Objects + Galaxies** — 3D Model / Sky Map toggle, 52-step volumetric nebulae (Ring, Owl, Crab, Eagle), triaxial galaxies, Local Group, Galaxy Clusters, and Cosmic Web
- **Exoplanets & Surface Pinpoint** — 3D TRAPPIST-1 Habitable Zone, Transit & Transmission Spectroscopy, Coronagraph Direct Imaging, O–B–A–F–G–K–M spectral lab, and **14 Moon & Mars 3D Surface Pinpoint challenges**
- **Astra Studio** — **261-object Cosmic Atlas** (6 tabs), **24 tiered Achievements** (Bronze / Silver / Gold / Mythic), XP ranks, **Fast Review Mode**, fuzzy typo-tolerant typing, built-in TTS + Web Audio SFX, and automatic 2D Canvas fallback.

## Full Feature Overview

<p align="center">
  <img src="assets/Astra_3D_Astronomy_Extended_v1.4.3_Poster.webp" alt="Astra 3D Astronomy Extended v1.4.3 Feature Overview Poster" width="760">
</p>

## Deck Structure (11 Subdecks · 514 Cards)

| # | Subdeck | Cards | Focus |
|---|---|---:|---|
| 01 | `Solar System` | 28 | Sun, 8 planets, 5 dwarf planets (3D Globe + 3D Orrery) |
| 02 | `Moons & Surface` | 48 | 10 major moons + 14 Moon & Mars 3D Surface Pinpoint landmarks |
| 03 | `Night Sky — Essential` | 36 | 12 guidepost constellations (Horizon, Connect-the-Stars, 360° Sky) |
| 04 | `Night Sky — Extended` | 52 | 12 Zodiac + Ophiuchus + 13 major Northern/Southern constellations |
| 05 | `Bright Stars & Deep Sky` | 36 | Top 25 brightest stars + Polaris + 10 iconic deep-sky objects |
| 06 | `Practical Stargazing` | 16 | Navigation, Moon phases, eclipses, meteor showers, magnitudes |
| 07 | `Messier Catalogue` | 80 | 40 additional Messier nebulae, clusters & galaxies (3D Model / Sky Map) |
| 08 | `Constellations — Complete 88` | 100 | Remaining 50 official IAU constellations & 3-letter codes |
| 09 | `Astrophysics` | 50 | 25 stellar evolution, relativity, parallax & cosmology topics |
| 10 | `Galaxies` | 32 | 16 Milky Way, Local Group, AGN/Quasar/Blazar & Cosmic Web topics |
| 11 | `Exoplanets` | 36 | 18 detection methods, habitable zone, TRAPPIST-1 & benchmark worlds |

## Available Languages

Every release ships **6 native standalone `.apkg` editions** — with localized cards, subdecks, 3D HUD, compass, tooltips, photo captions, 261 Atlas items, and 24 Achievements (plus isolated Anki IDs so editions never overwrite each other):

| Code | Language | Output Package |
|---|---|---|
| `EN` | English | `Astra_3D_Astronomy_Extended_v1.4.3_EN.apkg` |
| `RU` | Русский | `Astra_3D_Astronomy_Extended_v1.4.3_RU.apkg` |
| `ES` | Español | `Astra_3D_Astronomy_Extended_v1.4.3_ES.apkg` |
| `DE` | Deutsch | `Astra_3D_Astronomy_Extended_v1.4.3_DE.apkg` |
| `FR` | Français | `Astra_3D_Astronomy_Extended_v1.4.3_FR.apkg` |
| `CS` | Čeština | `Astra_3D_Astronomy_Extended_v1.4.3_CS.apkg` |

## Build Locally (Zero External Dependencies)

Requires only **Python 3.8+** (standard library only):

```bash
# 1. Validate data integrity, GUIDs, JS engine syntax & all 6 locales
python scripts/validate_data.py

# 2. Build a single language edition into dist/
python scripts/build_deck.py --lang ru

# 3. Build all 6 native editions into dist/
python scripts/build_deck.py --all
```

## Contributing a New Language

Copy `src/locales/_template.json` to `src/locales/<lang>.json`, add UI labels to `src/locales/ui_strings.json` (with a unique `lang_offset`), run `python scripts/validate_data.py`, and open a Pull Request. See [CONTRIBUTING.md](CONTRIBUTING.md) for details.

## Credits & License

See [CREDITS_AND_LICENSES.txt](CREDITS_AND_LICENSES.txt) and [LICENSE](LICENSE).
