import json, re, os, glob, html, collections
D = os.path.dirname(os.path.abspath(__file__)) + "/eu"
NAME = {"ucc-chrome-26": ("2025-26 Topps Chrome UEFA Club Competitions", "Chrome UCC"), "ucc-26": ("2025-26 Topps UEFA Club Competitions", "Topps UCC"),
        "epl-chrome-26": ("2026 Topps Chrome Premier League", "Chrome EPL"), "epl-27": ("2026-27 Topps Premier League", "Topps EPL")}
def fid(n): return re.sub(r"[^a-z0-9]+", "-", re.sub(r"\s*box$", "", n.lower())).strip("-")
def run_of(v):
    try: return int(v)
    except: return None
def boxes(txt):
    out = []
    for m in re.finditer(r"^([A-Za-z' ]+?) — (\d+) packs? of (\d+) cards(?:, (\d+) boxes per case)?", txt, re.M):
        nm = m.group(1).strip(); nm = nm if nm.lower().endswith("box") else nm + " Box"
        out.append({"id": fid(nm), "name": nm, "packs": int(m.group(2)), "cardsPerPack": int(m.group(3)), "bpc": int(m.group(4)) if m.group(4) else None, "price": None})
    return out
def per_box(v, bpc):
    v = v.replace(",", "").strip()
    if m := re.match(r"^~?([\d.]+) per box$", v): return float(m.group(1))
    if m := re.match(r"^1 in ([\d.]+) boxes$", v): return 1 / float(m.group(1))
    if m := re.match(r"^~?([\d.]+) per case$", v): return float(m.group(1)) / bpc if bpc else None
    if m := re.match(r"^~?([\d.]+) per ([\d.]+)(?:-[\d.]+)? cases$", v): return float(m.group(1)) / (float(m.group(2)) * bpc) if bpc else None
    return None
def table(txt, fmts):
    lines = txt.split("\n"); i = next((k for k, l in enumerate(lines) if l.startswith("|  | Print run | Parallel")), None)
    if i is None: return {}
    cols = [c.strip() for c in lines[i].split("|")[4:]]
    colfmt = [next((f for f in fmts if f["name"].lower().startswith(c.lower())), None) for c in cols]
    out = {}
    for l in lines[i + 1:]:
        if not l.startswith("|"): break
        c = [x.strip() for x in l.split("|")[1:]]
        name, vals = c[1], c[2:]
        o = {}
        for f, v in zip(colfmt, vals):
            if not f: continue
            pb = per_box(v, f["bpc"])
            if pb: o[f["id"]] = round(f["packs"] / pb, 2) if f["packs"] / pb < 10 else round(f["packs"] / pb)
        out[name.lower()] = o
    return out
def rr_odds(d, setname, par, fmts):
    rr = d["runRate"].get(setname) if isinstance(d["runRate"], dict) else None
    if not rr: return {}
    key = par.lower(); pre = setname.lower() + " "
    cand = [key, pre + key, key.replace("refractor", "").strip()]
    if key in ("base", setname.lower(), "autograph"): cand += ["base", setname.lower()]
    vals = next((rr[k] for k in cand if k in rr), None)
    if not vals: return {}
    o = {}
    for f, v in zip(feedfmts(d, fmts), vals):
        if f and v and f.get("bpc"):
            x = f["bpc"] * f["packs"] / v
            o[f["id"]] = round(x, 2) if x < 10 else round(x)
    return o
def feedfmts(d, fmts):
    return [next((f for f in fmts if f["name"].lower().startswith(n.lower().replace(" box", ""))), None) for n in d["formats"]]
products, checklists = [], {}
for f in sorted(glob.glob(D + "/*.json")):
    d = json.load(open(f)); m = d["_meta"]; pid = m["id"]
    txt = open(f"{D}/{pid}.txt").read() if os.path.exists(f"{D}/{pid}.txt") else ""
    fmts = boxes(txt)
    stype, count = {}, collections.Counter()
    for c in d["cards"]: stype.setdefault(c[0], d["types"][c[4]]); count[c[0]] += 1
    names = d["sets"]
    base_ids = [i for i in count if stype[i] == "Base" and not re.search(r"short print|team of the season|title winners|team card", names[i], re.I)]
    auto_ids = [i for i in count if stype[i] == "Autograph" and re.search(r"^(chrome autograph cards|base autograph cards|chrome autographs?|autographs?)$", names[i], re.I)]
    if not auto_ids:
        auto_ids = sorted([i for i in count if stype[i] == "Autograph" and not re.search(r"dual|triple|quad|legend|book|variation", names[i], re.I)], key=lambda i: -count[i])[:1]
    title = html.unescape(m["title"]); default = re.split(r"\s+(Checklist|–|\|)", title)[0].strip()
    name, short = NAME.get(pid, (default.replace(" Soccer", ""), "Chrome UCL"))
    subsets = []
    tab = table(txt, fmts)
    for kind, ids in (("base", base_ids), ("auto", auto_ids[:1])):
        if not ids: continue
        lead = max(ids, key=lambda i: count[i]); sname = names[lead]
        lad = d["ladder"].get(sname) or []
        pars, seen = [], set()
        first = {"name": "Autograph" if kind == "auto" else "Base"}
        o = ({} if kind == "base" else rr_odds(d, sname, "base", fmts))
        if o: first["odds"] = o
        pars.append(first); seen.add(first["name"].lower())
        for row in lad:
            pn = re.sub(r"^" + re.escape(sname) + r"\s+", "", row[0].strip(), flags=re.I)
            if not pn or pn.lower() in seen or pn.lower() in ("base", sname.lower()) or "#" in pn: continue
            seen.add(pn.lower()); r = run_of(row[1])
            q = {"name": pn, **({"run": r} if r else {})}
            o = tab.get(row[0].strip().lower()) if kind == "base" and tab else None
            if not o: o = rr_odds(d, sname, row[0].strip(), fmts) or rr_odds(d, sname, pn, fmts)
            if o: q["odds"] = o
            pars.append(q)
        pars.sort(key=lambda p: (p["name"] not in ("Base", "Autograph"), "run" in p, -(p.get("run") or 0)))
        rows, seen_rows = [], set()
        for i in ids:
            for c in d["cards"]:
                if c[0] != i: continue
                r = [c[1], re.sub(r"\s+", " ", c[2]).strip(), 1 if c[5] else 0]
                if (r[0], r[1]) in seen_rows: continue
                seen_rows.add((r[0], r[1])); rows.append(r)
        sid = kind
        checklists[f"{pid}/{sid}"] = rows
        sub = {"id": sid, "name": "Base" if kind == "base" else ("Autographs" if names[lead].lower() in ("base autograph cards",) else names[lead]), "checklist": len(rows), "parallels": pars}
        if kind == "auto": sub["auto"] = True
        subsets.append(sub)
    has_odds = any("odds" in p for s in subsets for p in s["parallels"])
    used = {k for s in subsets for p in s["parallels"] for k in p.get("odds", {})}
    prod = {"id": pid, "sport": "europe", "year": int(m["season"][:4]), "season": m["season"], "name": name, "short": short, "release": m["season"],
            "source": {"label": "Cardsmiths Breaks: " + name, "url": m["url"]}, "formats": [{k: v for k, v in x.items() if k != "bpc"} for x in fmts if x["id"] in used], "subsets": subsets}
    if m["historic"]:
        prod.update(historic=True, partialOdds=True, formats=[], note="Out of print: pack odds weren't published for this set, so it shows print runs only.")
        for s in subsets: s["parallels"] = [{k: v for k, v in p.items() if k != "odds"} for p in s["parallels"]]
    elif not has_odds:
        prod.update(partialOdds=True, formats=[], note="Pack odds for this set haven't been published yet.")
    else:
        prod["partialOdds"] = True  # odds converted from per-box rates; keep out of the pack simulator
        prod["oddsSource"] = {"label": "Cardsmiths Breaks per-box rates", "url": m["url"]}
    products.append(prod)
    print(f"{pid:14} {name:46} formats={[x['id']+':'+str(x['packs']) for x in prod['formats']]} " + " | ".join(f"{s['name']}({s['checklist']}, {len(s['parallels'])}p, {sum(1 for p in s['parallels'] if 'odds' in p)} w/odds)" for s in subsets))
products.sort(key=lambda p: (p.get("historic", False), -p["year"], p["id"]))
out = "// PullCenter European football: Topps UEFA Club Competitions and Premier League sets.\n// Source: Cardsmiths Breaks checklist pages and feeds (checklists, print runs, per-box rates converted to per-pack odds).\n"
out += "(() => {\n  const D = window.CARD_DATA;\n  D.sports.push({ id: \"europe\", name: \"UEFA/EPL\", active: true });\n"
out += "  D.products.push(...JSON.parse(" + json.dumps(json.dumps(products, ensure_ascii=False, separators=(",", ":")), ensure_ascii=False) + "));\n"
out += "  Object.assign(window.CHECKLISTS, JSON.parse(" + json.dumps(json.dumps(checklists, ensure_ascii=False, separators=(",", ":")), ensure_ascii=False) + "));\n})();\n"
open("/Users/luke/projects/pull-odds/data-europe.js", "w").write(out)
print(len(products), "products", len(out) // 1024, "KB")
