# Changelog

All notable changes to **Astra — 3D Astronomy** will be documented in this file.

## [v1.1.0] — 2026-12-17
### Added
- **4 complete new localizations (128/128 notes + 6 Ranks + 18 Achievements each):** Spanish (`es`), German (`de`), French (`fr`), and Czech (`cs`) — complete with native lunar phase mnemonics, localized 3D Orrery & Night Sky HUD labels, and localized typing aliases.
- **Full Multi-Language TTS Pronunciation Engine:** Both HD Neural TTS and Offline OS speech synthesis natively pronounce cards in `EN`, `RU`, `ES`, `DE`, `FR`, `CS`, and any future community ISO language code.
- **Unicode NFD Diacritic-Insensitive Typing & Search (`normAns` & `a4NormSearch`):** Properly normalizes accents and special characters (`ß`→`ss`, `ё`→`е`, Spanish/French/German/Czech diacritics) across answer checking, Orrery jump-search, and Atlas filtering.
- **Dynamic `A4_LOC` Engine Config:** Automatically adapts Settings toggle label, Atlas search placeholder, Orrery "Whole Solar System" label, 6 Ranks, 18 Achievements, and typing placeholders (`(EN or ES)`, `(EN or DE)`, `(EN or FR)`, `(EN or CS)`) per language build with zero cross-language string leakage.

### Fixed & Improved
- Cleaned Cyrillic leak out of English `pr_moon_waxing` answer & explanation (pure `DOC` mnemonic in EN; native `Р/С` kept in RU).
- Fixed `b_europa` Russian typing alias (`Европа` now accepted without requiring `(спутник)`), plus enriched EN & RU accepted aliases across Moon/Mars landmarks, bright stars, deep-sky objects, and practical stargazing.
- Unified Earth's axial tilt across all cards to `23.4°` (accepting both `23.4` and `23.5`), unified Ophiuchus ratio (`>2.5×`), fixed minus sign typography (`−1.5`) and Russian thin number spacing (`2 100`).

## [v1.0.0] — 2026-12-17
### Added
- Initial public release of **Astra — Interactive 3D Astronomy** (128 notes, 216 cards, ~18.2 MB offline `.apkg`).
