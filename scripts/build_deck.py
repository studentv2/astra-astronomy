#!/usr/bin/env python3
"""
Astra — 3D Astronomy v1.1: Reproducible Multi-Language Anki Deck Builder (Zero External Dependencies!)

Examples:
    python scripts/build_deck.py --lang en-ru   # Flagship bilingual EN+RU (auto-detects system locale)
    python scripts/build_deck.py --lang en      # Pure English edition
    python scripts/build_deck.py --lang ru      # Russian-first edition
    python scripts/build_deck.py --lang es      # Spanish edition (Español)
    python scripts/build_deck.py --lang de      # German edition (Deutsch)
    python scripts/build_deck.py --lang fr      # French edition (Français)
    python scripts/build_deck.py --lang cs      # Czech edition (Čeština)
    python scripts/build_deck.py --all          # Build flagship + EN + every locale in src/locales/
"""
import os, re, sys, json, time, shutil, zipfile, sqlite3, hashlib, tempfile, argparse

VERSION = "1.1"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(ROOT, "src", "data")
LOC_DIR = os.path.join(ROOT, "src", "locales")
ENG_DIR = os.path.join(ROOT, "src", "engine")
MED_DIR = os.path.join(ROOT, "src", "media")
DIST_DIR = os.path.join(ROOT, "dist")

NOTE_FILES = [
    "notes_solar_system.json",
    "notes_surface.json",
    "notes_night_sky.json",
    "notes_practical.json",
]

TRANS_FIELD_MAP = {
    "Astra — Solar System & Moons": [("Name", "NameRU", "name"), ("HookEN", "HookRU", "hook"), ("FactEN", "FactRU", "fact")],
    "Astra — Surface Landmarks": [("Name", "NameRU", "name"), ("FactEN", "FactRU", "fact")],
    "Astra — Night Sky": [("Name", "NameRU", "name"), ("HopEN", "HopRU", "hop"), ("FactEN", "FactRU", "fact")],
    "Astra — Practical Stargazing": [("QuestionEN", "QuestionRU", "question"), ("AnswerEN", "AnswerRU", "answer"), ("ExplainEN", "ExplainRU", "explain")],
}

ANKI_SCHEMA_SQL = """
CREATE TABLE col (
    id integer primary key, crt integer not null, mod integer not null,
    scm integer not null, ver integer not null, dty integer not null,
    usn integer not null, ls integer not null, conf text not null,
    models text not null, decks text not null, dconf text not null, tags text not null
);
CREATE TABLE notes (
    id integer primary key, guid text not null, mid integer not null,
    mod integer not null, usn integer not null, tags text not null,
    flds text not null, sfld integer not null, csum integer not null,
    flags integer not null, data text not null
);
CREATE TABLE cards (
    id integer primary key, nid integer not null, did integer not null,
    ord integer not null, mod integer not null, usn integer not null,
    type integer not null, queue integer not null, due integer not null,
    ivl integer not null, factor integer not null, reps integer not null,
    lapses integer not null, left integer not null, odue integer not null,
    odid integer not null, flags integer not null, data text not null
);
CREATE TABLE revlog (
    id integer primary key, cid integer not null, usn integer not null,
    ease integer not null, ivl integer not null, lastIvl integer not null,
    factor integer not null, time integer not null, type integer not null
);
CREATE TABLE graves (usn integer not null, oid integer not null, type integer not null);
CREATE INDEX ix_notes_usn on notes (usn);
CREATE INDEX ix_cards_usn on cards (usn);
CREATE INDEX ix_revlog_usn on revlog (usn);
CREATE INDEX ix_cards_nid on cards (nid);
CREATE INDEX ix_cards_sched on cards (did, queue, due);
CREATE INDEX ix_revlog_cid on revlog (cid);
CREATE INDEX ix_notes_csum on notes (csum);
"""

def anki_csum(s):
    clean = re.sub(r"<[^>]+>", "", s or "").strip()
    return int(hashlib.sha1(clean.encode("utf-8")).hexdigest()[:8], 16)

def patch_js_locale(js_code, lang_mode, loc_obj):
    meta = loc_obj.get("_meta", {})
    ui = loc_obj.get("ui", {})
    lcode = meta.get("code", "en").lower()
    lcode_up = lcode.upper()
    native = meta.get("native_name", meta.get("name", "English"))

    if lang_mode == "en":
        loc_cfg = {
            "code": "en", "bcp47": "en-US",
            "label": "Secondary Language", "searchPh": "Filter by name...",
            "autoRe": "^$", "defaultOn": "off",
            "wholeSys": "", "ranks": [], "ach": {}
        }
    elif lang_mode == "en-ru":
        loc_cfg = {
            "code": "ru", "bcp47": "ru-RU",
            "label": "Русский / Russian (RU)", "searchPh": "Поиск...",
            "autoRe": meta.get("auto_detect_regex", "^(ru|uk|be|kk)"),
            "defaultOn": "auto",
            "wholeSys": ui.get("whole_solar_system", ""),
            "ranks": ui.get("ranks", []),
            "ach": ui.get("achievements", {})
        }
    else:
        loc_cfg = {
            "code": lcode,
            "bcp47": meta.get("bcp47", f"{lcode}-{lcode_up}"),
            "label": f"{native} ({lcode_up})",
            "searchPh": meta.get("search_placeholder", "Search..."),
            "autoRe": meta.get("auto_detect_regex", f"^{lcode}"),
            "defaultOn": "on",
            "wholeSys": ui.get("whole_solar_system", ""),
            "ranks": ui.get("ranks", []),
            "ach": ui.get("achievements", {})
        }

    js_code = re.sub(
        r"var A4_LOC = \{[^\n]*\};",
        "var A4_LOC = " + json.dumps(loc_cfg, ensure_ascii=False, separators=(",", ":")) + ";",
        js_code, count=1
    )

    # Patch embedded JS astronomical catalogs cleanly for every build (including clearing RU on pure EN!)
    lnotes = loc_obj.get("notes", {})
    if lang_mode not in ("en-ru", "ru"):
        for var in ("A4_BODIES", "A4_SURFACE", "A4_CONS", "A4_STARS", "A4_DEEPSKY"):
            m = re.search(rf"(var {var} = )(\{{.*?\}})(;)", js_code)
            if not m:
                continue
            cat = json.loads(m.group(2))
            for k, obj in cat.items():
                if lang_mode == "en":
                    if "ru" in obj: obj["ru"] = ""
                    if "hookRu" in obj: obj["hookRu"] = ""
                    if isinstance(obj.get("hop"), dict) and "ru" in obj["hop"]: obj["hop"]["ru"] = ""
                else:
                    tr = lnotes.get(k, {})
                    if "ru" in obj: obj["ru"] = tr.get("name", "")
                    if "hookRu" in obj: obj["hookRu"] = tr.get("hook", "")
                    if isinstance(obj.get("hop"), dict) and "ru" in obj["hop"]: obj["hop"]["ru"] = tr.get("hop", "")
            js_code = js_code[:m.start(2)] + json.dumps(cat, ensure_ascii=False, separators=(",", ":")) + js_code[m.end(2):]
    return js_code

def patch_models_locale(models, lang_mode, loc_obj, card_css):
    meta = loc_obj.get("_meta", {})
    lcode = meta.get("code", "ru").lower()
    lcode_up = lcode.upper()

    for m in models.values():
        m["css"] = card_css
        for t in m["tmpls"]:
            for k in ("qfmt", "afmt"):
                h = t[k]
                if lang_mode == "en":
                    h = re.sub(r"\s*\(EN or RU\)", "", h)
                elif lang_mode not in ("en-ru", "ru"):
                    h = h.replace('data-lang="ru"', f'data-lang="{lcode}"')
                    h = h.replace("(EN or RU)", f"(EN or {lcode_up})")
                    h = h.replace("(RU)", f"({lcode_up})")
                t[k] = h
    return models

def build_variant(lang_mode, out_path=None):
    os.makedirs(DIST_DIR, exist_ok=True)
    col_meta = json.load(open(os.path.join(DATA_DIR, "col_meta.json"), encoding="utf-8"))
    decks = json.load(open(os.path.join(DATA_DIR, "decks.json"), encoding="utf-8"))
    models = json.load(open(os.path.join(DATA_DIR, "models.json"), encoding="utf-8"))
    manifest = json.load(open(os.path.join(DATA_DIR, "media_manifest.json"), encoding="utf-8"))
    en_notes = json.load(open(os.path.join(LOC_DIR, "en.json"), encoding="utf-8"))["notes"]
    card_css = open(os.path.join(ENG_DIR, "card.css"), encoding="utf-8").read()
    js_code = open(os.path.join(ENG_DIR, manifest["js_bundle"]), encoding="utf-8").read()

    if lang_mode == "en":
        loc_obj = {"_meta": {"code": "en", "bcp47": "en-US", "name": "English", "native_name": "English"}, "ui": {}, "notes": {}}
        suffix = "_EN"
    elif lang_mode == "en-ru":
        loc_obj = json.load(open(os.path.join(LOC_DIR, "ru.json"), encoding="utf-8"))
        suffix = ""
    else:
        loc_file = os.path.join(LOC_DIR, f"{lang_mode}.json")
        if not os.path.isfile(loc_file):
            raise FileNotFoundError(f"Locale file not found: {loc_file}")
        loc_obj = json.load(open(loc_file, encoding="utf-8"))
        suffix = f"_{lang_mode.upper()}"

    js_built = patch_js_locale(js_code, lang_mode, loc_obj)
    models = patch_models_locale(models, lang_mode, loc_obj, card_css)

    now_ts = int(time.time())
    work = tempfile.mkdtemp(prefix="astra_bld_")
    dbp = os.path.join(work, "collection.anki21")
    conn = sqlite3.connect(dbp)
    cur = conn.cursor()
    cur.executescript(ANKI_SCHEMA_SQL)

    cur.execute(
        "INSERT INTO col VALUES (1,?,?,?,?,0,-1,0,?,?,?,?,?)",
        (
            col_meta["crt"], now_ts, col_meta["scm"], col_meta["ver"],
            json.dumps(col_meta["conf"], ensure_ascii=False),
            json.dumps(models, ensure_ascii=False),
            json.dumps(decks, ensure_ascii=False),
            json.dumps(col_meta["dconf"], ensure_ascii=False),
            "{}",
        ),
    )

    lnotes = loc_obj.get("notes", {})
    n_cnt, c_cnt = 0, 0
    for nf in NOTE_FILES:
        items = json.load(open(os.path.join(DATA_DIR, nf), encoding="utf-8"))
        for it in items:
            mid = str(it["mid"])
            m = models[mid]
            mname = m["name"]
            flds = [f["name"] for f in m["flds"]]
            fvals = dict(it["fields"])
            ek = en_notes.get(it["key"], {})
            tr = lnotes.get(it["key"], {})

            for en_f, ru_f, lkey in TRANS_FIELD_MAP[mname]:
                if ek.get(lkey):
                    fvals[en_f] = ek[lkey]
                fvals[ru_f] = "" if lang_mode == "en" else tr.get(lkey, "")

            if "Accepted" in fvals:
                base_en = list(ek.get("accepted", []))
                if lang_mode == "en":
                    fvals["Accepted"] = "|".join(base_en)
                else:
                    loc_al = list(tr.get("accepted", []))
                    merged = base_en + [a for a in loc_al if a not in base_en]
                    fvals["Accepted"] = "|".join(merged)

            ordered_vals = [fvals.get(fn, "") for fn in flds]
            fstr = "\x1f".join(ordered_vals)
            sfld = ordered_vals[m["sortf"]].strip()
            csum = anki_csum(sfld)
            tags_str = " " + " ".join(it["tags"]) + " "

            cur.execute(
                "INSERT INTO notes VALUES (?,?,?,?,?,?,?,?,?,0,'')",
                (it["id"], it["guid"], int(mid), now_ts, -1, tags_str, fstr, sfld, csum),
            )
            n_cnt += 1
            for c in it["cards"]:
                cur.execute(
                    "INSERT INTO cards VALUES (?,?,?,?,?,-1,0,0,?,0,0,0,0,0,0,0,0,'')",
                    (c["id"], it["id"], c["did"], c["ord"], now_ts, c["due"]),
                )
                c_cnt += 1

    conn.commit()
    cur.execute("VACUUM")
    conn.close()
    db_bytes = open(dbp, "rb").read()
    shutil.rmtree(work, ignore_errors=True)

    if not out_path:
        out_path = os.path.join(DIST_DIR, f"Astra_3D_Astronomy_v{VERSION}{suffix}.apkg")

    media_map = {}
    with zipfile.ZipFile(out_path, "w", compression=zipfile.ZIP_DEFLATED) as zout:
        zout.writestr("collection.anki21", db_bytes)
        zout.writestr("collection.anki2", db_bytes)
        for entry in manifest["files"]:
            idx, fn = entry["index"], entry["filename"]
            media_map[idx] = fn
            if fn == manifest["js_bundle"]:
                zout.writestr(idx, js_built.encode("utf-8"), compress_type=zipfile.ZIP_DEFLATED)
            else:
                src_p = os.path.join(MED_DIR, fn)
                comp = zipfile.ZIP_STORED if fn.endswith(".jpg") else zipfile.ZIP_DEFLATED
                zout.write(src_p, idx, compress_type=comp)
        zout.writestr("media", json.dumps(media_map, ensure_ascii=False).encode("utf-8"))

    sz_mb = os.path.getsize(out_path) / (1024 * 1024)
    print(f"[BUILT] {os.path.relpath(out_path, ROOT):<42} ({sz_mb:.2f} MB) — {n_cnt} notes, {c_cnt} cards [lang={lang_mode}]")
    return out_path

def main():
    p = argparse.ArgumentParser(description="Build Astra — 3D Astronomy Anki decks from open JSON sources.")
    p.add_argument("--lang", default="en-ru", help="Locale code: en-ru (default), en, ru, es, de, fr, cs, or any src/locales/<code>.json")
    p.add_argument("--all", action="store_true", help="Build flagship en-ru, en, and every locale in src/locales/")
    p.add_argument("--out", default=None, help="Optional custom output .apkg path")
    args = p.parse_args()

    if args.all:
        build_variant("en-ru")
        build_variant("en")
        for fn in sorted(os.listdir(LOC_DIR)):
            if fn.endswith(".json") and not fn.startswith("_") and fn != "en.json":
                build_variant(fn[:-5])
    else:
        build_variant(args.lang, args.out)

if __name__ == "__main__":
    main()
