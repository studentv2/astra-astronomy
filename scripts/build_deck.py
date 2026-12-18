#!/usr/bin/env python3
"""
Astra — 3D Astronomy v1.2: Reproducible Native Multi-Language Anki Deck Builder
(Zero External Dependencies — Python 3.8+ Standard Library Only!)

Builds 100% NATIVE monolingual editions (zero English UI leftovers, zero stale JS cache,
unique per-language IDs so languages never collide in Anki!):
    python scripts/build_deck.py --lang en     # 100% English
    python scripts/build_deck.py --lang ru     # 100% Русский
    python scripts/build_deck.py --lang es     # 100% Español
    python scripts/build_deck.py --lang de     # 100% Deutsch
    python scripts/build_deck.py --lang fr     # 100% Français
    python scripts/build_deck.py --lang cs     # 100% Čeština
    python scripts/build_deck.py --all         # Build ALL 6 native editions into dist/
"""
import os, re, sys, json, time, shutil, zipfile, sqlite3, hashlib, tempfile, argparse

VERSION = "1.4.3"
JS_TAG = "v143"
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
    "notes_extended.json",
]

TRANS_FIELD_MAP = {
    "Astra — Solar System & Moons": [("Name", "NameRU", "name"), ("HookEN", "HookRU", "hook"), ("FactEN", "FactRU", "fact")],
    "Astra — Surface Landmarks": [("Name", "NameRU", "name"), ("FactEN", "FactRU", "fact")],
    "Astra — Night Sky": [("Name", "NameRU", "name"), ("HopEN", "HopRU", "hop"), ("FactEN", "FactRU", "fact")],
    "Astra — Practical Stargazing": [("QuestionEN", "QuestionRU", "question"), ("AnswerEN", "AnswerRU", "answer"), ("ExplainEN", "ExplainRU", "explain")],
}

META_FIELDS_BY_MODEL = {
    "Astra — Solar System & Moons": ["TypeEN", "Category", "Parent"],
    "Astra — Surface Landmarks": ["Kind", "BodyName"],
    "Astra — Night Sky": ["SubType", "SeasonEN", "BestMonth"],
    "Astra — Practical Stargazing": ["Category"],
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

def shift_id(base_id, offset):
    if int(base_id) == 1:
        return 1
    return int(base_id) + offset * 1000000

def strip_secondary_ru_blocks(html):
    """Remove secondary .a4-ru duplicate blocks from monolingual templates."""
    # Remove multi-line <div class="a4-ru-row a4-ru">...</div>
    html = re.sub(r'\s*<div class="a4-ru-row a4-ru">.*?</div>', '', html, flags=re.S)
    # Remove single-line <div class="a4-ru">...</div> or <div class="a4-ru" ...>...</div>
    html = re.sub(r'\s*<div class="a4-ru"[^>]*>[^<]*</div>', '', html)
    # Remove conditional {{#HopRU}}<div class="a4-ru">...</div>{{/HopRU}} etc.
    html = re.sub(r'\s*\{\{#\w+RU\}\}.*?\{\{/\w+RU\}\}', '', html, flags=re.S)
    # Clear data-item-ru="{{NameRU}}"
    html = html.replace('data-item-ru="{{NameRU}}"', 'data-item-ru=""')
    return html

def localize_template_html(html, lang_code, tmpl_map, js_filename, valid_fields):
    html = strip_secondary_ru_blocks(html)
    # 1. PROTECT all Anki Mustache tags {{...}} so text translation NEVER corrupts field names!
    saved_tags = []
    def _save_tag(m):
        saved_tags.append(m.group(0))
        return f"__ASTRA_MTAG_{len(saved_tags)-1}__"
    html = re.sub(r"\{\{[^}]+\}\}", _save_tag, html)

    # 2. Switch JS loader to versioned + language-specific filename (prevents Anki stale media cache!)
    html = html.replace("_astra-bundle-10.js", js_filename)
    # 3. Switch primary TTS button language to target language!
    html = html.replace('data-lang="en"', f'data-lang="{lang_code}"')
    # 4. Translate template labels, prompts, placeholders & titles (longest keys first!)
    for src_txt, dst_txt in sorted(tmpl_map.items(), key=lambda x: -len(x[0])):
        html = html.replace(src_txt, dst_txt)

    # 5. Restore Mustache tags and ASSERT every single {{Field}} exists in model fields!
    for idx, orig_tag in enumerate(saved_tags):
        html = html.replace(f"__ASTRA_MTAG_{idx}__", orig_tag)
    for m in re.finditer(r"\{\{[#/^]?([^}]+)\}\}", html):
        fld = m.group(1).strip()
        if fld not in valid_fields:
            raise ValueError(f"Corrupted Mustache tag {{{{{fld}}}}} in lang={lang_code}!")
    return html

def build_localized_js(js_code, lang_code, loc_obj, ui_cfg):
    meta = loc_obj.get("_meta", {})
    ui = loc_obj.get("ui", {})
    lnotes = loc_obj.get("notes", {})
    bcp47 = meta.get("bcp47", f"{lang_code}-{lang_code.upper()}")

    # Monolingual config: defaultOn='off' hides the redundant secondary-language toggle in Settings!
    loc_cfg = {
        "code": lang_code,
        "bcp47": bcp47,
        "label": "",
        "searchPh": ui_cfg["js"]["search_ph"],
        "autoRe": "^$",
        "defaultOn": "off",
        "wholeSys": "",
        "ranks": [],
        "ach": {},
    }
    js_code = re.sub(
        r"var A4_LOC = \{[^\n]*\};",
        "var A4_LOC = " + json.dumps(loc_cfg, ensure_ascii=False, separators=(",", ":")) + ";",
        js_code, count=1
    )
    js_code = re.sub(
        r"var A4_UI = \{[^\n]*\};",
        "var A4_UI = " + json.dumps(ui_cfg["js"], ensure_ascii=False, separators=(",", ":")) + ";",
        js_code, count=1
    )

    # Replace primary .en / .hookEn / .hop.en + kind/con/tp + ALL 128 A4_PHOTO_META captions!
    meta_dict = ui_cfg.get("meta", {})
    ph_caps_all = json.load(open(os.path.join(LOC_DIR, "photo_captions.json"), encoding="utf-8"))
    ph_caps_lang = ph_caps_all.get(lang_code, {})

    for var in ("A4_BODIES", "A4_SURFACE", "A4_CONS", "A4_STARS", "A4_DEEPSKY"):
        m = re.search(rf"^(var {var}\s*=\s*)(\{{.*\}})(;)$", js_code, flags=re.M)
        if not m:
            continue
        cat = json.loads(m.group(2))
        for k, obj in cat.items():
            tr = lnotes.get(k, {})
            if tr.get("name"): obj["en"] = tr["name"]
            if "ru" in obj: obj["ru"] = ""
            if tr.get("hook") and "hookEn" in obj: obj["hookEn"] = tr["hook"]
            if "hookRu" in obj: obj["hookRu"] = ""
            if isinstance(obj.get("hop"), dict):
                if tr.get("hop"): obj["hop"]["en"] = tr["hop"]
                if "ru" in obj["hop"]: obj["hop"]["ru"] = ""
            if var == "A4_SURFACE" and obj.get("kind") in meta_dict:
                obj["kind"] = meta_dict[obj["kind"]]
            if var in ("A4_STARS", "A4_DEEPSKY"):
                cid = obj.get("cid")
                if cid and cid in lnotes and lnotes[cid].get("name"):
                    obj["con"] = lnotes[cid]["name"]
            if var == "A4_DEEPSKY" and obj.get("tp") in meta_dict:
                obj["tp"] = meta_dict[obj["tp"]]
        js_code = js_code[:m.start(2)] + json.dumps(cat, ensure_ascii=False, separators=(",", ":")) + js_code[m.end(2):]

    # Localize all 128 astrophotography captions in A4_PHOTO_META!
    m_pm = re.search(r"^(var A4_PHOTO_META\s*=\s*)(\{.*\})(;)$", js_code, flags=re.M)
    if m_pm and ph_caps_lang:
        pm_cat = json.loads(m_pm.group(2))
        for pk, pobj in pm_cat.items():
            if pk in ph_caps_lang and ph_caps_lang[pk]:
                pobj["cap"] = ph_caps_lang[pk]
        js_code = js_code[:m_pm.start(2)] + json.dumps(pm_cat, ensure_ascii=False, separators=(",", ":")) + js_code[m_pm.end(2):]

    # Replace primary RANKS & A4.ACHIEVEMENTS names/descriptions with target language!
    ranks_loc = ui.get("ranks", [])
    if len(ranks_loc) == 6:
        rank_mins = [0, 150, 400, 850, 1500, 2500]
        rank_objs = [{"min": rank_mins[i], "name": ranks_loc[i], "ru": ""} for i in range(6)]
        js_code = re.sub(
            r"var RANKS = \[.*?\];",
            "var RANKS = " + json.dumps(rank_objs, ensure_ascii=False) + ";",
            js_code, count=1, flags=re.S
        )

    ach_loc = ui.get("achievements", {})
    if ach_loc:
        ach_m = re.search(r"(A4\.ACHIEVEMENTS = \[)(.*?)(\];)", js_code, flags=re.S)
        if ach_m:
            body = ach_m.group(2)
            for aid, pair in ach_loc.items():
                # Update en & descEn for this achievement ID, keep ru/descRu empty
                pat = rf"(\{{\s*id:\s*'{re.escape(aid)}'.*?en:\s*')([^']*)('.*?descEn:\s*')([^']*)(')"
                t_name = pair[0].replace("\\", "\\\\").replace("'", "\\'")
                t_desc = pair[1].replace("\\", "\\\\").replace("'", "\\'")
                body = re.sub(pat, lambda mm, tn=t_name, td=t_desc: mm.group(1) + tn + mm.group(3) + td + mm.group(5), body, count=1)
            js_code = js_code[:ach_m.start(2)] + body + js_code[ach_m.end(2):]

    # Localize extended 15 bodies (exoplanets, stellar types, CMB)
    ext_bods = loc_obj.get("ext_bodies", {})
    if ext_bods:
        mb = re.search(r"^(var A4_BODIES\s*=\s*)(\{.*\})(;)$", js_code, flags=re.M)
        if mb:
            bcat = json.loads(mb.group(2))
            for bk, bname in ext_bods.items():
                if bk in bcat:
                    bcat[bk]["en"] = bname
                    if "ru" in bcat[bk]: bcat[bk]["ru"] = ""
            js_code = js_code[:mb.start(2)] + json.dumps(bcat, ensure_ascii=False, separators=(",", ":")) + js_code[mb.end(2):]

    # Localize 149 extended entries inside A4_CONS, A4_DEEPSKY, A4_SCI_ITEMS, and A4_EXT_META
    ext_loc = loc_obj.get("extended_notes", {})
    if ext_loc:
        for var in ("A4_CONS", "A4_DEEPSKY"):
            mc = re.search(rf"^(var {var}\s*=\s*)(\{{.*\}})(;)$", js_code, flags=re.M)
            if mc:
                cat = json.loads(mc.group(2))
                for k, obj in cat.items():
                    if k in ext_loc:
                        if ext_loc[k].get("name"): obj["en"] = ext_loc[k]["name"]
                        if "ru" in obj: obj["ru"] = ""
                        if var == "A4_DEEPSKY":
                            st = ext_loc[k].get("stats", [])
                            if len(st) >= 3 and st[2][1]: obj["con"] = st[2][1]
                            if len(st) >= 2 and st[1][1]: obj["tp"] = st[1][1]
                js_code = js_code[:mc.start(2)] + json.dumps(cat, ensure_ascii=False, separators=(",", ":")) + js_code[mc.end(2):]

        ms = re.search(r"^(var A4_SCI_ITEMS\s*=\s*)(\[.*\])(;)$", js_code, flags=re.M)
        if ms:
            sc_list = json.loads(ms.group(2))
            for sc in sc_list:
                el = ext_loc.get(sc["id"])
                if el:
                    sc["en"] = el.get("name", sc["en"])
                    sc["sub"] = el.get("badge", sc["sub"])
                    if sc.get("sec") in meta_dict:
                        sc["secLoc"] = meta_dict[sc["sec"]]
            js_code = js_code[:ms.start(2)] + json.dumps(sc_list, ensure_ascii=False, separators=(",", ":")) + js_code[ms.end(2):]

        me = re.search(r"^(var A4_EXT_META\s*=\s*)(\{.*\})(;)$", js_code, flags=re.M)
        if me:
            em_orig = json.loads(me.group(2))
            em_new = {}
            for orig_topic, obj in em_orig.items():
                k = obj.get("key")
                el = ext_loc.get(k)
                nobj = dict(obj)
                if el:
                    nobj["badge"] = el.get("badge", nobj.get("badge", ""))
                    nobj["stats"] = el.get("stats", nobj.get("stats", []))
                    nobj["name"] = el.get("name", nobj.get("name", orig_topic))
                    if el.get("accept"):
                        nobj["accept"] = el["accept"]
                    loc_topic = el.get("topic", orig_topic)
                    em_new[loc_topic] = nobj
                    if loc_topic != orig_topic:
                        em_new[orig_topic] = nobj
                else:
                    em_new[orig_topic] = nobj
            js_code = js_code[:me.start(2)] + json.dumps(em_new, ensure_ascii=False, separators=(",", ":")) + js_code[me.end(2):]

    return js_code

def build_variant(lang_code, out_path=None):
    os.makedirs(DIST_DIR, exist_ok=True)
    ui_pack = json.load(open(os.path.join(LOC_DIR, "ui_strings.json"), encoding="utf-8"))
    if lang_code not in ui_pack:
        raise ValueError(f"Language '{lang_code}' not configured in src/locales/ui_strings.json")
    ui_cfg = ui_pack[lang_code]
    offset = ui_cfg["lang_offset"]

    loc_file = os.path.join(LOC_DIR, f"{lang_code}.json")
    loc_obj = json.load(open(loc_file, encoding="utf-8"))
    en_notes = json.load(open(os.path.join(LOC_DIR, "en.json"), encoding="utf-8"))["notes"]

    col_meta = json.load(open(os.path.join(DATA_DIR, "col_meta.json"), encoding="utf-8"))
    orig_decks = json.load(open(os.path.join(DATA_DIR, "decks.json"), encoding="utf-8"))
    orig_models = json.load(open(os.path.join(DATA_DIR, "models.json"), encoding="utf-8"))
    manifest = json.load(open(os.path.join(DATA_DIR, "media_manifest.json"), encoding="utf-8"))
    card_css = open(os.path.join(ENG_DIR, "card.css"), encoding="utf-8").read()
    js_src = open(os.path.join(ENG_DIR, manifest["js_bundle"]), encoding="utf-8").read()

    # Unique versioned + language-specific JS filename so Anki NEVER serves cached old JS!
    js_out_name = f"_astra-{JS_TAG}-{lang_code}.js"
    js_built = build_localized_js(js_src, lang_code, loc_obj, ui_cfg)

    now_ts = int(time.time())

    # 1. Build localized Decks with deterministic per-language Deck IDs
    decks = {}
    did_map = {1: 1}
    root_name = ui_cfg["deck_root"]
    for did_str, d in orig_decks.items():
        old_did = int(did_str)
        new_did = shift_id(old_did, offset)
        did_map[old_did] = new_did
        nd = dict(d)
        nd["id"] = new_did
        nd["mod"] = now_ts
        if old_did != 1:
            parts = d["name"].split("::")
            if len(parts) == 1:
                nd["name"] = root_name
            else:
                chap = parts[1][:2]
                nd["name"] = f"{root_name}::{ui_cfg['decks'][chap]}"
        decks[str(new_did)] = nd

    # 2. Build localized Models with deterministic per-language Model IDs & 100% native HTML templates
    models = {}
    mid_map = {}
    for mid_str, m in orig_models.items():
        old_mid = int(mid_str)
        new_mid = shift_id(old_mid, offset)
        mid_map[old_mid] = new_mid
        nm = dict(m)
        nm["id"] = new_mid
        nm["mod"] = now_ts
        nm["name"] = ui_cfg["models"][mid_str]
        nm["did"] = did_map.get(m.get("did", 1), 1)
        nm["css"] = card_css
        new_tmpls = []
        for t in m["tmpls"]:
            nt = dict(t)
            nt["did"] = None if t.get("did") is None else did_map.get(t.get("did", 1), 1)
            valid_flds = {f["name"] for f in nm["flds"]} | {"FrontSide", "Tags", "Type", "Deck", "Subdeck", "Card", "CardFlag"}
            nt["qfmt"] = localize_template_html(t["qfmt"], lang_code, ui_cfg["tmpl"], js_out_name, valid_flds)
            nt["afmt"] = localize_template_html(t["afmt"], lang_code, ui_cfg["tmpl"], js_out_name, valid_flds)
            new_tmpls.append(nt)
        nm["tmpls"] = new_tmpls
        models[str(new_mid)] = nm

    # 3. Populate SQLite DB with 100% native fields & localized metadata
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
    meta_dict = ui_cfg.get("meta", {})
    n_cnt, c_cnt = 0, 0
    for nf in NOTE_FILES:
        items = json.load(open(os.path.join(DATA_DIR, nf), encoding="utf-8"))
        for it in items:
            old_mid = int(it["mid"])
            orig_mname = orig_models[str(old_mid)]["name"]
            new_mid = mid_map[old_mid]
            m = models[str(new_mid)]
            flds = [f["name"] for f in m["flds"]]
            fvals = dict(it["fields"])
            tr = lnotes.get(it["key"], {})
            ek = en_notes.get(it["key"], {})

            # Put target language directly into PRIMARY fields (Name, HookEN, FactEN, HopEN, QuestionEN, AnswerEN, ExplainEN)
            # and clear secondary *RU fields so there are ZERO bilingual duplicates!
            if orig_mname == "Astra — Astronomy Atlas":
                etr = loc_obj.get("extended_notes", {}).get(it["key"], {})
                if etr:
                    fvals["Topic"] = etr.get("topic", fvals.get("Topic", ""))
                    fvals["Section"] = etr.get("section", fvals.get("Section", ""))
                    fvals["Prompt1"] = etr.get("p1", fvals.get("Prompt1", ""))
                    fvals["Answer1"] = etr.get("a1", fvals.get("Answer1", ""))
                    fvals["Prompt2"] = etr.get("p2", fvals.get("Prompt2", ""))
                    fvals["Answer2"] = etr.get("a2", fvals.get("Answer2", ""))
                    fvals["Context"] = etr.get("context", fvals.get("Context", ""))
                    fvals["UpdateDate"] = etr.get("date", fvals.get("UpdateDate", ""))
            else:
                for pri_f, sec_f, lkey in TRANS_FIELD_MAP[orig_mname]:
                    if tr.get(lkey):
                        fvals[pri_f] = tr[lkey]
                    fvals[sec_f] = ""
                for mf in META_FIELDS_BY_MODEL[orig_mname]:
                    raw_v = fvals.get(mf, "")
                    if raw_v in meta_dict:
                        fvals[mf] = meta_dict[raw_v]

            # Accepted typing answers: native aliases first, plus English scientific fallback aliases for convenience
            if "Accepted" in fvals:
                loc_al = list(tr.get("accepted", []))
                en_al = list(ek.get("accepted", []))
                merged = loc_al + [a for a in en_al if a not in loc_al]
                fvals["Accepted"] = "|".join(merged)

            ordered_vals = [fvals.get(fn, "") for fn in flds]
            fstr = "\x1f".join(ordered_vals)
            sfld = ordered_vals[m["sortf"]].strip()
            csum = anki_csum(sfld)
            tags_str = " " + " ".join(it["tags"]) + " "

            new_nid = shift_id(it["id"], offset)
            new_guid = f"{it['guid']}_{lang_code}"

            cur.execute(
                "INSERT INTO notes VALUES (?,?,?,?,?,?,?,?,?,0,'')",
                (new_nid, new_guid, new_mid, now_ts, -1, tags_str, fstr, sfld, csum),
            )
            n_cnt += 1
            for c in it["cards"]:
                new_cid = shift_id(c["id"], offset)
                new_did = did_map[int(c["did"])]
                cur.execute(
                    "INSERT INTO cards VALUES (?,?,?,?,?,-1,0,0,?,0,0,0,0,0,0,0,0,'')",
                    (new_cid, new_nid, new_did, c["ord"], now_ts, c["due"]),
                )
                c_cnt += 1

    conn.commit()
    cur.execute("VACUUM")
    conn.close()
    db_bytes = open(dbp, "rb").read()
    shutil.rmtree(work, ignore_errors=True)

    if not out_path:
        out_path = os.path.join(DIST_DIR, f"Astra_3D_Astronomy_Extended_v{VERSION}_{lang_code.upper()}.apkg")

    media_map = {}
    with zipfile.ZipFile(out_path, "w", compression=zipfile.ZIP_DEFLATED) as zout:
        zout.writestr("collection.anki21", db_bytes)
        zout.writestr("collection.anki2", db_bytes)
        for entry in manifest["files"]:
            idx, fn = entry["index"], entry["filename"]
            if fn == manifest["js_bundle"]:
                media_map[idx] = js_out_name
                zout.writestr(idx, js_built.encode("utf-8"), compress_type=zipfile.ZIP_DEFLATED)
            else:
                media_map[idx] = fn
                src_p = os.path.join(MED_DIR, fn)
                comp = zipfile.ZIP_STORED if fn.endswith(".jpg") else zipfile.ZIP_DEFLATED
                zout.write(src_p, idx, compress_type=comp)
        zout.writestr("media", json.dumps(media_map, ensure_ascii=False).encode("utf-8"))

    sz_mb = os.path.getsize(out_path) / (1024 * 1024)
    print(f"[BUILT] {os.path.relpath(out_path, ROOT):<42} ({sz_mb:.2f} MB) — {n_cnt} notes, {c_cnt} cards [js={js_out_name}]")
    return out_path

def main():
    p = argparse.ArgumentParser(description="Build 100% native Astra — 3D Astronomy Anki decks.")
    p.add_argument("--lang", default="en", help="Language code: en, ru, es, de, fr, cs")
    p.add_argument("--all", action="store_true", help="Build all configured native language editions")
    p.add_argument("--out", default=None, help="Optional custom output .apkg path")
    args = p.parse_args()

    if args.all:
        ui_pack = json.load(open(os.path.join(LOC_DIR, "ui_strings.json"), encoding="utf-8"))
        for code in sorted(ui_pack.keys()):
            build_variant(code)
    else:
        build_variant(args.lang, args.out)

if __name__ == "__main__":
    main()
