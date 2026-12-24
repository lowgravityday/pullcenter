import json, glob, re, html, os
D = os.path.dirname(os.path.abspath(__file__))
SHORT = {"mlb-s1": "Topps S1", "mlb-chrome": "Chrome", "nfl-prizm": "Prizm NFL", "nba-prizm": "Prizm NBA", "nhl-ud1": "UD Series 1", "mls": "Topps MLS"}
def runOf(v):
    try: return int(str(v).strip())
    except: return None

FACTS = {
 "h-mlb-chrome-2018|shohei ohtani|superfractor": {"text": "Ohtani's rookie SuperFractor sold for $2.5 million at a Goldin public auction in June 2026.", "label": "Bleacher Report", "url": "https://bleacherreport.com/articles/25447752-shohei-ohtani-superfractor-angels-rookie-card-sells-record-price-public-auction"},
 "h-nfl-prizm-2017|patrick mahomes|gold vinyl": {"text": "Only 5 were made. A copy graded BGS 9.5 reached $126,000 at auction in August 2023.", "label": "Sports Collectors Daily", "url": "https://www.sportscollectorsdaily.com/jordan-love-justin-jefferson-2020-prizm-black-finite-sold/"},
 "h-nfl-prizm-2020|justin jefferson|prizm black finite": {"text": "The only copy of Jefferson's #398 rookie, graded PSA 9, sold for $57,600 at PWCC Marketplace in August 2023.", "label": "Sports Collectors Digest", "url": "https://sportscollectorsdigest.com/news/justin-jefferson-rookie-card-record-sale-jordan-love-cj-stroud-pwcc-marketplace"},
 "h-nfl-prizm-2020|jordan love|prizm black finite": {"text": "Pulled at the 2023 National Sports Collectors Convention in Chicago, the only copy (PSA 8, autograph graded 10) sold for about $28,000 at PWCC that August.", "label": "Sports Collectors Digest", "url": "https://sportscollectorsdigest.com/news/justin-jefferson-rookie-card-record-sale-jordan-love-cj-stroud-pwcc-marketplace"},
 "h-nba-prizm-2023|victor wembanyama|prizms black": {"text": "The only copy of Wembanyama's rookie Black Prizm, graded PSA 10, sold for $5.11 million in a private sale through Fanatics Collect, reported in May 2026.", "label": "ESPN", "url": "https://www.espn.com/nba/story/_/id/48881993/victor-wembanyama-card-sells-511-million-private-sale"},
}
BCP = json.load(open(D + "/bcp.json"))
products, checklists = [], {}
for f in sorted(glob.glob(D + "/ckd/*.json")):
    d = json.load(open(f)); m = d["_meta"]
    title = html.unescape(m["title"]); name = re.split(r"\s+(Checklist|–|\|)", title)[0].strip()
    stype = {}
    for c in d["cards"]: stype.setdefault(c[0], d["types"][c[4]])
    count = {}
    for c in d["cards"]: count[c[0]] = count.get(c[0], 0) + 1
    sets = list(count)
    base = [i for i in sets if (stype[i] == "Base" or d["sets"][i] == "Base Set - Young Guns") and count[i] >= 20 and not re.search(r"team card|checklist|variation|emergent|fast break|red white and blue", d["sets"][i], re.I)]
    base.sort(key=lambda i: -count[i]); base = base[:3]
    autos = [i for i in sets if stype[i] == "Autograph" and count[i] >= 8]
    rk = [i for i in autos if re.search(r"rookie", d["sets"][i], re.I) and not re.search(r"patch|dual|fast break|variation", d["sets"][i], re.I)]
    rk = [i for i in rk if not re.search(r"retrospective|medallion", d["sets"][i], re.I)]
    other = [i for i in autos if re.search(r"^base|signature sensations", d["sets"][i], re.I)] if m["sport"] in ("soccer", "hockey") else []
    pick_auto = (sorted(rk, key=lambda i: -count[i]) or sorted(other, key=lambda i: -count[i]))[:1]
    nums = lambda i: {(c[1], c[2]) for c in d["cards"] if c[0] == i}
    if len(base) > 1:
        keep = []
        for i in base:
            if any(nums(i) <= nums(j) and i != j and count[j] >= count[i] for j in keep): continue
            keep.append(i)
        base = keep
    subsets, used = [], set()
    for i in base + pick_auto:
        sname = d["sets"][i]; auto = stype[i] == "Autograph"
        sid = re.sub(r"[^a-z0-9]+", "-", sname.lower()).strip("-")[:24]
        pars, seen = [], set()
        for row in d["ladder"].get(sname, []):
            pn = row[0].strip(); r = runOf(row[1])
            if not pn or pn.lower() in seen: continue
            seen.add(pn.lower()); pars.append({"name": pn, **({"run": r} if r else {})})
        first = "Autograph" if auto else "Base"
        if not any(p["name"].lower() in ("base", "autograph") for p in pars) and not (auto and pars):
            pars.insert(0, {"name": first})
        elif auto and not pars:
            pars = [{"name": first}]
        # base first, then unnumbered, then numbered high -> low
        pars.sort(key=lambda p: (p["name"].lower() not in ("base", "autograph"), "run" in p, -(p.get("run") or 0)))
        rows = []
        for c in d["cards"]:
            if c[0] != i: continue
            nm = re.sub(r"\s+", " ", c[2]).strip()
            if not nm: continue
            rows.append([c[1], nm, 1 if c[5] else 0])
        key = f"h-{m['id']}/{sid}"
        checklists[key] = rows
        nice = re.sub(r"\s+Prizms?\s+Silver$", "", sname)
        nice = {"Base Set": "Base", "Base Cards": "Base", "Veterans": "Base", "Base Set - Young Guns": "Young Guns", "Base Legends": "Legends", "Rookie": "Rookies", "Rookie Prizm": "Rookies", "Rookie Autograph": "Rookie Autographs", "Rookie Autograph Cards": "Rookie Autographs", "Rookie Autographs Prizm": "Rookie Autographs", "Chrome Rookie Autograph": "Rookie Autographs", "Base Autograph": "Autographs", "Base Card Autograph": "Autographs"}.get(nice, nice)
        if nice in used: checklists.pop(key, None); continue
        used.add(nice)
        sub = {"id": sid, "name": nice, "checklist": len(rows), "parallels": pars}
        if auto: sub["auto"] = True
        subsets.append(sub)
    if not subsets: print("no subsets", m["id"]); continue
    B = BCP.get(m["id"])
    odds_src = None
    if B and B["base"]:
        fmts = [f for f in B["formats"]]
        def clean(pars, prefix):
            out = []
            for q in pars:
                q = dict(q); nm = re.sub(r"^" + prefix + r"\s*", "", q["name"]).strip() if prefix else q["name"]
                q["name"] = nm or ("Autograph" if prefix else "Base")
                if re.match(r"^(short set|base set)$", q["name"], re.I): q["name"] = "Base"
                if "odds" in q: q["odds"] = {k: v for k, v in q["odds"].items() if any(f["id"] == k for f in fmts)}
                out.append(q)
            return out
        bsub = next(x for x in subsets if not x.get("auto"))
        bsub["parallels"] = clean(B["base"], None); bsub["checklist"] = B["baseTotal"]
        asub = next((x for x in subsets if x.get("auto")), None)
        if asub and B["auto"]:
            asub["parallels"] = clean(B["auto"], r"(Chrome )?Rookie Autographs?"); asub["checklist"] = B["autoTotal"]
        used_f = {k for x in subsets for q in x["parallels"] for k in q.get("odds", {})}
        fmts = [dict(id=f["id"], name=f["name"], packs=f["packs"], cardsPerPack=None, price=None) for f in fmts if f["id"] in used_f]
        odds_src = {"label": "BaseballCardPedia: " + name + " insertion ratios", "url": B["url"]}
    fam = m["id"].rsplit("-", 1)[0]
    products.append({"id": "h-" + m["id"], "sport": m["sport"], "year": m["year"], "season": m["season"], "historic": True, "partialOdds": True,
        "name": name, "short": SHORT.get(fam, name), "release": m["season"],
        "note": "Out of print: pack odds weren't published for this set, so it shows print runs only.",
        "source": {"label": "Cardsmiths Breaks: " + name + " checklist", "url": m["url"]},
        "formats": fmts if odds_src else [], "subsets": subsets, **({"oddsSource": odds_src} if odds_src else {})})
    print(f"{m['id']:18} {name:45} " + " | ".join(f"{s['name']}({s['checklist']},{len(s['parallels'])}p)" for s in subsets))
products.sort(key=lambda p: (p["sport"], -p["year"]))
out = "// PullCenter past years (2016–2024): checklists and parallel print runs for one flagship set per sport.\n"
out += "// Source: Cardsmiths Breaks checklist pages (cardsmithsbreaks.com/full-checklist/...). No pack odds: these sets are out of print.\n"
out += "(() => {\n  const D = window.CARD_DATA;\n  D.products.push(...JSON.parse(" + json.dumps(json.dumps(products, ensure_ascii=False, separators=(",", ":")), ensure_ascii=False) + "));\n"
out += "  window.CARD_FACTS = " + json.dumps(FACTS, ensure_ascii=False) + ";\n"
out += "  Object.assign(window.CHECKLISTS, JSON.parse(" + json.dumps(json.dumps(checklists, ensure_ascii=False, separators=(",", ":")), ensure_ascii=False) + "));\n})();\n"
open("/Users/luke/projects/pull-odds/data-history.js", "w").write(out)
print(len(products), "products", sum(len(v) for v in checklists.values()), "rows", len(out) // 1024, "KB")
