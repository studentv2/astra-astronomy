# Contributing to Astra — 3D Astronomy

Thank you for helping make **Astra** the best open-source astronomy deck for Anki! Inspired by *Ultimate Geography*, all cards, translations, and templates live in clean text files so anyone can contribute without touching Anki's SQLite database.

---

## 1. Reporting a Mistake or Suggestion
- Open a [Bug Report](https://github.com/studentv2/astra-astronomy/issues/new?template=bug_report.md) with the **card name**, **subdeck**, and **platform** (Anki Desktop OS / AnkiDroid / AnkiMobile).
- For astronomical facts, please include a brief reference (NASA, IAU, ESA, or Wikipedia).

---

## 2. Adding a New Language Translation (~15 minutes!)

Astra's builder automatically injects your language into **both** Anki note fields **and** the interactive 3D Orrery / Night Sky HUD + Settings menu!

1. Fork this repository and copy `src/locales/_template.json` to `src/locales/<lang_code>.json` (using ISO 639-1 codes like `es.json`, `de.json`, `fr.json`, `cs.json`, `pl.json`, `zh.json`).
2. Fill in `_meta`:
   ```json
   "_meta": {
     "code": "es",
     "name": "Spanish",
     "native_name": "Español",
     "direction": "ltr",
     "translators": ["your-github-handle"]
   }
   ```
3. Translate the `name`, `hook`, `fact`, `hop`, `question`, `answer`, `explain`, and optional `accepted` typing aliases inside `"notes"`. *(Leave fields starting with `_` like `_name_en` as reference — the builder ignores them.)*
4. Validate & build your localized `.apkg` locally (zero pip packages needed!):
   ```bash
   python scripts/validate_data.py
   python scripts/build_deck.py --lang es
   ```
5. Import `dist/Astra_3D_Astronomy_v1.0_ES.apkg` into a test Anki profile to preview your translation, then open a **Pull Request**!

---

## 3. Rules for Editing `src/data/*.json`
- **NEVER change `id` or `guid`** of existing notes/cards/models — these keep users' FSRS/SM-2 scheduling history intact across upgrades.
- Keep images optimized (`<= 960px` JPEG quality 74–78 for photos, `2048x1024` 2:1 equirectangular for planet/moon maps) so the full `.apkg` stays under 20 MB.
- Always run `python scripts/validate_data.py` before pushing; GitHub Actions will also verify your PR automatically.
