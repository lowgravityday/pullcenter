import json, re, os, collections
H = os.path.dirname(os.path.abspath(__file__)); D = H + "/y26"
from eubuild import boxes, run_of  # reuse page parsers (eubuild also writes data-europe.js on import; harmless, same output)
SPEC = {
 "ts1-26": ("2026 Topps Series 1", "Topps S1", [("base", "Base Set", ["Base Set"], False), ("bsa", "Baseball Stars Autographs", ["Baseball Stars Autographs"], True)]),
 "ts2-26": ("2026 Topps Series 2", "Topps S2", [("base", "Base Set", ["Base Set"], False), ("bsa", "Baseball Stars Autographs", ["Baseball Stars Autographs"], True)]),
 "tu-26": ("2026 Topps Update", "Update", [("base", "Base Set", ["Veterans I", "Veterans II", "Rookies"], False), ("bsa", "Baseball Stars Autographs", ["Baseball Stars Autographs"], True)]),
 "tc-26": ("2026 Topps Chrome", "Chrome", [("base", "Base Chrome", ["Base Cards"], False), ("rookie-auto", "Rookie Autographs", ["Rookie Autographs"], True)]),
 "tcu-26": ("2026 Topps Chrome Update", "Chrome Update", [("base", "Base Chrome Update", ["Base Cards"], False), ("auto", "Chrome Update Autographs", ["Chrome Update Series Autographs"], True)]),
 "bow-26": ("2026 Bowman", "Bowman", [("chrome-prospects", "Chrome Prospects", ["Chrome Prospects"], False), ("prospect-auto", "Chrome Prospect Autographs", ["Chrome Prospects Autograph Variation"], True)]),
 "bc-26": ("2026 Bowman Chrome", "Bowman Chrome", [("base", "Base Chrome", ["Base Cards"], False), ("prospects", "Chrome Prospects", ["Bowman Chrome Prospects"], False), ("prospect-auto", "Chrome Prospect Autographs", ["Bowman Chrome Prospect Autographs"], True)]),
 "nfl-chrome-26": ("2026 Topps Chrome Football", "Chrome NFL", [("base", "Base Set", ["Base Cards", "Rookie"], False), ("ra", "Rookie Autographs", ["Rookie Variation Autographs"], True)]),
 "sc-nba-26": ("2025-26 Topps Stadium Club Basketball", "Stadium Club", [("base", "Base Set", ["Base Cards"], False), ("auto", "Base Autographs", ["Base Cards I Autograph Variation", "Base Cards II Autograph Variation"], True)]),
 "sc-nfl-26": ("2026 Topps Stadium Club Football", "Stadium Club", [("base", "Base Set", ["Base Cards", "Rookie"], False), ("auto", "Base Autographs", ["Base Cards Autographs", "Rookie Autographs"], True)]),
 "ud1-27": ("2026-27 Upper Deck Series 1 Hockey", "UD Series 1", [("base", "Base Set", ["Base Set"], False), ("yg", "Young Guns", ["Base Set - Young Guns"], False)]),
}
def norm(s): return re.sub(r"\s+", " ", s.lower().replace("refractor", "").replace("parallel", "")).strip()
products, checklists = [], {}
for pid, (name, short, subs) in SPEC.items():
    d = json.load(open(f"{D}/{pid}.json")); m = d["_meta"]
    fmts = boxes(open(f"{D}/{pid}.txt").read())
    # feed formats -> page formats (packs) with feed boxes-per-case
    ff = []
    for n, bpc in zip(d["formats"], d["bpc"]):
        k = n.lower().replace(" box", "").strip()
        f = next((x for x in fmts if x["name"].lower().replace(" box", "").strip() == k), None) or next((x for x in fmts if x["name"].lower().startswith(k)), None)
        ff.append((f, bpc))
    rr = d["runRate"] if isinstance(d["runRate"], dict) else {}
    subsets = []
    for sid, sname, setnames, auto in subs:
        setnames = [s for s in setnames if s in d["sets"]]
        if not setnames: print("missing", pid, sid); continue
        lead = setnames[0]
        pars, seen = [], set()
        def rate_for(par):
            tot = collections.defaultdict(float)
            for sn in setnames:
                r = rr.get(sn) or {}
                keys = {norm(k): k for k in r}
                cand = [norm(par), norm(sn + " " + par), norm(sn + " - " + par)]
                if par.lower() in ("base", "autograph"): cand += ["base", norm(sn)]
                k = next((keys[c] for c in cand if c in keys), None)
                if not k: continue
                for (f, bpc), v in zip(ff, r[k]):
                    if f and v and bpc: tot[f["id"]] += v / (bpc * f["packs"])
            return {fid: (round(1 / x, 2) if 1 / x < 10 else round(1 / x)) for fid, x in tot.items() if x > 0}
        first = {"name": "Autograph" if auto else "Base"}
        if auto or sid != "base":
            o = rate_for("base")
            if o: first["odds"] = o
        pars.append(first); seen.add(first["name"].lower())
        for row in d["ladder"].get(lead) or []:
            pn = re.sub(r"^" + re.escape(lead) + r"\s+", "", row[0].strip(), flags=re.I)
            if not pn or "#" in pn or pn.lower() in seen or pn.lower() in ("base", lead.lower()): continue
            seen.add(pn.lower()); r = run_of(row[1])
            q = {"name": pn, **({"run": r} if r else {})}
            o = rate_for(row[0].strip()) or rate_for(pn)
            if o: q["odds"] = o
            pars.append(q)
        pars.sort(key=lambda p: (p["name"] not in ("Base", "Autograph"), "run" in p, -(p.get("run") or 0)))
        rows, seen_rows = [], set()
        for sn in setnames:
            i = d["sets"].index(sn)
            for c in d["cards"]:
                if c[0] != i: continue
                r = [c[1], re.sub(r"\s+", " ", c[2]).strip(), 1 if c[5] else 0]
                if (r[0], r[1]) in seen_rows: continue
                seen_rows.add((r[0], r[1])); rows.append(r)
        checklists[f"{pid}/{sid}"] = rows
        sub = {"id": sid, "name": sname, "checklist": len(rows), "parallels": pars}
        if auto: sub["auto"] = True
        subsets.append(sub)
    taken = {n for _, _, sn, _ in subs for n in sn}
    cnt = collections.Counter(c[0] for c in d["cards"])
    for i, sn in enumerate(d["sets"]):
        ty = d["types"][next(c[4] for c in d["cards"] if c[0] == i)] if cnt[i] else ""
        if sn in taken or cnt[i] < 10 or not re.search(r"variation", sn, re.I) or ty == "Autograph" or re.search(r"autograph|relic|patch", sn, re.I): continue
        subs.append((None, sn, [sn], False))
        vid = "var-" + re.sub(r"[^a-z0-9]+", "-", sn.lower()).strip("-")
        rows = [[c[1], re.sub(r"\s+", " ", c[2]).strip(), 1 if c[5] else 0] for c in d["cards"] if c[0] == i]
        rows = list({(r[0], r[1]): r for r in rows}.values())
        pars = [{"name": "Base"}]
        lad = d["ladder"].get(sn) or []
        rr0 = (rr.get(sn) or {})
        def r1(k):
            v = rr0.get(k)
            if not v: return {}
            o = {}
            for (f, bpc), x in zip(ff, v):
                if f and x and bpc:
                    y = bpc * f["packs"] / x; o[f["id"]] = round(y, 2) if y < 10 else round(y)
            return o
        o = r1(sn.lower()) or r1("base")
        if o: pars[0]["odds"] = o
        for row in lad:
            pn = re.sub(r"^" + re.escape(sn) + r"\s+", "", row[0].strip(), flags=re.I)
            if not pn or "#" in pn or pn.lower() in ("base", sn.lower()) or any(q["name"] == pn for q in pars): continue
            q = {"name": pn, **({"run": run_of(row[1])} if run_of(row[1]) else {})}
            o = r1(row[0].strip().lower())
            if o: q["odds"] = o
            pars.append(q)
        checklists[f"{pid}/{vid}"] = rows
        subsets.append({"id": vid, "name": sn, "checklist": len(rows), "variation": True, "parallels": pars})
    used = {k for s in subsets for p in s["parallels"] for k in p.get("odds", {})}
    prod = {"id": pid, "sport": m["sport"], "year": m["year"], "season": m["season"], "name": name, "short": short,
            "release": re.search(r"Release Date: ([A-Za-z]+ \d+, \d{4})", open(f"{D}/{pid}.txt").read()).group(1) if re.search(r"Release Date: ([A-Za-z]+ \d+, \d{4})", open(f"{D}/{pid}.txt").read()) else m["season"],
            "partialOdds": True, "oddsSource": {"label": "Cardsmiths Breaks per-box rates", "url": m["url"]},
            "source": {"label": "Cardsmiths Breaks: " + name, "url": m["url"]},
            "formats": [{k: v for k, v in x.items() if k != "bpc"} for x in fmts if x["id"] in used], "subsets": subsets}
    products.append(prod)
    print(f"{pid:14} {[x['id']+':'+str(x['packs']) for x in prod['formats']]} " + " | ".join(f"{s['name']}({s['checklist']}, {len(s['parallels'])}p, {sum(1 for p in s['parallels'] if 'odds' in p)} odds)" for s in subsets))
out = "// PullCenter 2026 releases: Topps and Bowman baseball, Topps Chrome Football, Upper Deck Series 1 hockey.\n// Source: Cardsmiths Breaks checklist pages and feeds (checklists, print runs, per-box rates converted to per-pack odds).\n"
out += "(() => {\n  const D = window.CARD_DATA;\n  D.products.push(...JSON.parse(" + json.dumps(json.dumps(products, ensure_ascii=False, separators=(",", ":")), ensure_ascii=False) + "));\n"
out += "  Object.assign(window.CHECKLISTS, JSON.parse(" + json.dumps(json.dumps(checklists, ensure_ascii=False, separators=(",", ":")), ensure_ascii=False) + "));\n})();\n"
open("/Users/luke/projects/pull-odds/data-2026.js", "w").write(out)
print(len(products), "products", len(out) // 1024, "KB")
