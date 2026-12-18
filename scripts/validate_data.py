#!/usr/bin/env python3
"""
Astra — 3D Astronomy v1.2: Data, Engine & Multi-Language QA Validator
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
    "notes_extended.json",
]

def check_js_balance(path):
    code = open(path, "r", encoding="utf-8").read()
    for needle in ("var A4_LOC =", "var A4_UI =", "function T(", "function a4NormSearch(", "normalize('NFD')", "function resolveTtsLang("):
        if needle not in code:
            raise ValueError(f"JS engine missing required symbol: {needle}")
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
    # Strict per-IIFE scope safety checks (prevents ReferenceError in Anki WebView!)
    iife_starts = [idx for idx, l in enumerate(code.splitlines(), 1) if "(function (root)" in l]
    if len(iife_starts) >= 4:
        lines_list = code.splitlines()
        ui_start = iife_starts[3]
        ui_end = iife_starts[4] if len(iife_starts) > 4 else len(lines_list) + 1
        for ln, l in enumerate(lines_list, 1):
            if ln < ui_start:
                if re.search(r"\besc\s*\(", l):
                    raise SyntaxError(f"Scope bug: esc() called outside UI IIFE at line {ln}")
                if re.search(r"\bisFastMode\s*\(", l):
                    raise SyntaxError(f"Scope bug: isFastMode() called outside UI IIFE at line {ln}")
            elif ln < ui_end:
                if re.search(r"\bescHtml\s*\(", l):
                    raise SyntaxError(f"Scope bug: escHtml() called inside UI IIFE at line {ln}")
    if "var fastOn = isFastMode();" not in code[code.find("function openSettingsModal"):code.find("function openDashboardModal")]:
        raise SyntaxError("Scope bug: fastOn not declared inside openSettingsModal()")
    return line

def main():
    errors = []
    decks = json.load(open(os.path.join(DATA_DIR, "decks.json"), encoding="utf-8"))
    models = json.load(open(os.path.join(DATA_DIR, "models.json"), encoding="utf-8"))
    manifest = json.load(open(os.path.join(DATA_DIR, "media_manifest.json"), encoding="utf-8"))
    ui_pack = json.load(open(os.path.join(LOC_DIR, "ui_strings.json"), encoding="utf-8"))
    en_full = json.load(open(os.path.join(LOC_DIR, "en.json"), encoding="utf-8"))
    en_notes, en_ach = en_full.get("notes", {}), en_full.get("ui", {}).get("achievements", {})

    seen_ids, seen_guids, seen_keys, seen_cids = set(), set(), set(), set()
    base_keys, ext_keys = set(), set()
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
            if nf == "notes_extended.json": ext_keys.add(key)
            else: base_keys.add(key)
            for c in it.get("cards", []):
                total_cards += 1
                if c["id"] in seen_cids: errors.append(f"Duplicate card id: {c['id']}")
                seen_cids.add(c["id"])

    js_path = os.path.join(ENG_DIR, manifest["js_bundle"])
    try:
        lines = check_js_balance(js_path)
        print(f"[OK] JS engine syntax & i18n valid ({manifest['js_bundle']}, {lines} lines)")
    except Exception as e:
        errors.append(str(e))

    missing_media = [e["filename"] for e in manifest["files"]
                     if e["filename"] != manifest["js_bundle"] and not os.path.isfile(os.path.join(MED_DIR, e["filename"]))]
    if missing_media:
        errors.append(f"Missing media: {missing_media[:5]}")
    else:
        print(f"[OK] All {len(manifest['files'])} media & engine assets present")

    for code in sorted(ui_pack.keys()):
        fn = f"{code}.json"
        loc = json.load(open(os.path.join(LOC_DIR, fn), encoding="utf-8"))
        meta, ui, lnotes, enotes = loc.get("_meta", {}), loc.get("ui", {}), loc.get("notes", {}), loc.get("extended_notes", {})
        missing_base = [k for k in base_keys if k not in lnotes]
        missing_ext = [k for k in ext_keys if k not in enotes]
        if missing_base: errors.append(f"{fn} missing base keys: {missing_base[:5]}")
        if missing_ext: errors.append(f"{fn} missing extended keys: {missing_ext[:5]}")
        if len(ui.get("ranks", [])) != 6: errors.append(f"{fn} missing 6 ranks")
        if len(ui.get("achievements", {})) != len(en_ach): errors.append(f"{fn} missing achievements")
        print(f"[OK] Native edition {code.upper()} ({meta.get('native_name','?'):<9}): {len(lnotes)+len(enotes)}/277 notes (128+149), {len(ui_pack[code]['js'])} JS UI strings, {len(ui_pack[code]['tmpl'])} template strings")

    ph_caps = json.load(open(os.path.join(LOC_DIR, "photo_captions.json"), encoding="utf-8"))
    js_src = open(js_path, encoding="utf-8").read()
    used_t_keys = set(re.findall(r"\bT\('([^']+)'", js_src))
    for code in sorted(ui_pack.keys()):
        pc = ph_caps.get(code, {})
        miss_pc = [k for k in base_keys if not str(pc.get(k, "")).strip()]
        if miss_pc:
            errors.append(f"photo_captions.json [{code}] missing {len(miss_pc)} captions: {miss_pc[:5]}")
        miss_t = sorted(used_t_keys - set(ui_pack[code]["js"].keys()))
        if miss_t:
            errors.append(f"ui_strings.json [{code}].js missing T() keys: {miss_t[:8]}")
    print(f"[OK] Photo captions: {len(ui_pack)} languages x {len(base_keys)} captions (100%), {len(used_t_keys)} T() keys verified")
    # Guard against accidental empty/truncated documentation files
    for req_doc in ("README.md", "CONTRIBUTING.md", "CHANGELOG.md", "ROADMAP.md", os.path.join("docs", "ANKIWEB_DESCRIPTION.html")):
        dp = os.path.join(ROOT, req_doc)
        if not os.path.isfile(dp) or os.path.getsize(dp) < 500:
            errors.append(f"Documentation file missing or truncated (<500 bytes): {req_doc}")
    print(f"[OK] Dataset: {total_notes} notes, {total_cards} cards, {len(ui_pack)} native languages")
    if errors:
        print("\nVALIDATION FAILED:")
        for e in errors: print("  [ERR]", e)
        sys.exit(1)
    print("\nALL CHECKS PASSED!")

if __name__ == "__main__":
    main()
