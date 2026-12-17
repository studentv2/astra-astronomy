#!/usr/bin/env python3
"""
Astra — 3D Astronomy v1.1: Data, Engine & Multi-Language Locale QA Validator
Run before opening a Pull Request:
    python scripts/validate_data.py
"""
import os, re, sys, json

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(ROOT, "src", "data")
LOC_DIR = os.path.join(ROOT, "src", "locales")
ENG_DIR = os.path.join(ROOT, "src", "engine")
MED_DIR = os.path.join(ROOT, "src", "media")

NOTE_FILES = [
    "notes_solar_system.json",
    "notes_surface.json",
    "notes_night_sky.json",
    "notes_practical.json",
]

def check_js_balance(path):
    code = open(path, "r", encoding="utf-8").read()
    for needle in ("var A4_LOC =", "function a4NormSearch(", "normalize('NFD')", "function resolveTtsLang("):
        if needle not in code:
            raise ValueError(f"JS bundle missing required i18n symbol: {needle}")
    i, n, stack, line, last_nonws = 0, len(code), [], 1, ""
    pairs = {")": "(", "]": "[", "}": "{"}
    while i < n:
        ch = code[i]
        if ch == "\n": line += 1; i += 1; continue
        if ch in " \t\r": i += 1; continue
        if ch == "/" and i + 1 < n and code[i+1] == "/":
            while i < n and code[i] != "\n": i += 1
            continue
        if ch == "/" and i + 1 < n and code[i+1] == "*":
            i += 2
            while i + 1 < n and not (code[i] == "*" and code[i+1] == "/"):
                if code[i] == "\n": line += 1
                i += 1
            i += 2; continue
        if ch in ("'", '"'):
            q = ch; sl = line; i += 1
            while i < n and code[i] != q:
                if code[i] == "\\": i += 2; continue
                if code[i] == "\n":
                    raise SyntaxError(f"Unterminated string in {os.path.basename(path)} at line {sl}")
                i += 1
            i += 1; last_nonws = "S"; continue
        if ch == "/" and last_nonws in ("", "(", ",", "=", ":", "[", "!", "&", "|", "?", "{", ";"):
            j = i + 1; in_cls = False
            while j < n and code[j] != "\n":
                if code[j] == "\\": j += 2; continue
                if code[j] == "[": in_cls = True
                elif code[j] == "]": in_cls = False
                elif code[j] == "/" and not in_cls:
                    j += 1
                    while j < n and code[j].isalpha(): j += 1
                    break
                j += 1
            i = j; last_nonws = "R"; continue
        if ch in "([{": stack.append((ch, line))
        elif ch in ")]}":
            if not stack or stack[-1][0] != pairs[ch]:
                raise SyntaxError(f"Mismatched {ch} in {os.path.basename(path)} at line {line}")
            stack.pop()
        last_nonws = ch; i += 1
    if stack:
        raise SyntaxError(f"Unclosed {stack} in {os.path.basename(path)}")
    return line

def main():
    errors = []
    decks = json.load(open(os.path.join(DATA_DIR, "decks.json"), encoding="utf-8"))
    models = json.load(open(os.path.join(DATA_DIR, "models.json"), encoding="utf-8"))
    manifest = json.load(open(os.path.join(DATA_DIR, "media_manifest.json"), encoding="utf-8"))
    en_full = json.load(open(os.path.join(LOC_DIR, "en.json"), encoding="utf-8"))
    en_notes, en_ach = en_full.get("notes", {}), en_full.get("ui", {}).get("achievements", {})

    seen_ids, seen_guids, seen_keys, seen_cids = set(), set(), set(), set()
    total_notes, total_cards = 0, 0
    for nf in NOTE_FILES:
        items = json.load(open(os.path.join(DATA_DIR, nf), encoding="utf-8"))
        for it in items:
            total_notes += 1
            nid, guid, mid, key = it["id"], it["guid"], str(it["mid"]), it["key"]
            if nid in seen_ids: errors.append(f"Duplicate note id: {nid}")
            if guid in seen_guids: errors.append(f"Duplicate GUID: {guid}")
            if key in seen_keys: errors.append(f"Duplicate item key: {key}")
            seen_ids.add(nid); seen_guids.add(guid); seen_keys.add(key)
            if mid not in models:
                errors.append(f"Note {key} references unknown model {mid}")
                continue
            for ef in [f["name"] for f in models[mid]["flds"]]:
                if ef not in it["fields"]:
                    errors.append(f"Note {key} missing field {ef}")
            if not it.get("cards"):
                errors.append(f"Note {key} has 0 cards")
            for c in it.get("cards", []):
                total_cards += 1
                if c["id"] in seen_cids: errors.append(f"Duplicate card id: {c['id']}")
                seen_cids.add(c["id"])
                if str(c["did"]) not in decks:
                    errors.append(f"Card {c['id']} ({key}) references unknown deck {c['did']}")

    js_path = os.path.join(ENG_DIR, manifest["js_bundle"])
    if not os.path.isfile(js_path):
        errors.append(f"Missing JS engine: {js_path}")
    else:
        try:
            lines = check_js_balance(js_path)
            print(f"[OK] JS engine syntax & i18n hooks valid ({manifest['js_bundle']}, {lines} lines)")
        except Exception as e:
            errors.append(str(e))

    if not os.path.isfile(os.path.join(ENG_DIR, "card.css")):
        errors.append("Missing src/engine/card.css")

    missing_media = [e["filename"] for e in manifest["files"]
                     if e["filename"] != manifest["js_bundle"] and not os.path.isfile(os.path.join(MED_DIR, e["filename"]))]
    if missing_media:
        errors.append(f"Missing {len(missing_media)} media files: {missing_media[:5]}")
    else:
        print(f"[OK] All {len(manifest['files'])} media & engine assets present")

    loc_files = sorted(fn for fn in os.listdir(LOC_DIR) if fn.endswith(".json") and not fn.startswith("_"))
    for fn in loc_files:
        loc = json.load(open(os.path.join(LOC_DIR, fn), encoding="utf-8"))
        meta = loc.get("_meta", {})
        ui = loc.get("ui", {})
        for req_m in ("code", "bcp47", "name", "native_name", "search_placeholder"):
            if not meta.get(req_m):
                errors.append(f"Locale {fn} missing _meta.{req_m}")
        if not ui.get("whole_solar_system"):
            errors.append(f"Locale {fn} missing ui.whole_solar_system")
        if len(ui.get("ranks", [])) != 6 or not all(ui.get("ranks", [])):
            errors.append(f"Locale {fn} must define 6 non-empty ui.ranks")
        for ak in en_ach:
            pair = ui.get("achievements", {}).get(ak)
            if not isinstance(pair, list) or len(pair) != 2 or not pair[0] or not pair[1]:
                errors.append(f"Locale {fn} missing ui.achievements.{ak}")
        lnotes = loc.get("notes", {})
        missing_keys = [k for k in seen_keys if k not in lnotes]
        empty_flds = []
        for k in seen_keys:
            if k not in lnotes: continue
            ev, lv = en_notes.get(k, {}), lnotes[k]
            for fld in ("name", "hook", "hop", "question", "answer", "fact", "explain"):
                if fld in ev and not str(lv.get(fld, "")).strip():
                    empty_flds.append(f"{k}.{fld}")
        filled = len(seen_keys) - len(missing_keys)
        pct = 100.0 * filled / max(1, len(seen_keys))
        print(f"[OK] Locale {fn:<8} ({meta.get('name','?'):<7} / {meta.get('native_name','?'):<9}): {filled}/{len(seen_keys)} notes ({pct:.1f}%), 6 ranks, 18 achievements")
        if missing_keys: errors.append(f"Locale {fn} missing {len(missing_keys)} keys: {missing_keys[:5]}")
        if empty_flds: errors.append(f"Locale {fn} has {len(empty_flds)} empty fields: {empty_flds[:5]}")

    print(f"[OK] Dataset: {total_notes} notes, {total_cards} cards, {len(decks)-1} decks, {len(models)} note types, {len(loc_files)} languages")
    if errors:
        print("\nVALIDATION FAILED:")
        for e in errors:
            print("  [ERR]", e)
        sys.exit(1)
    print("\nALL CHECKS PASSED!")

if __name__ == "__main__":
    main()
