import re, html, json, os, sys
D = os.path.dirname(os.path.abspath(__file__)) + "/bcp"
def cells(r): return [re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", c))).strip() for c in re.findall(r"<t[dh][^>]*>(.*?)</t[dh]>", r, re.S)]
def num(v):
    v = v.replace(",", "").strip()
    if v == "one-of-one": return 1
    return int(v) if v.isdigit() else None
WORDS = {"one": 1, "two": 2, "three": 3, "four": 4, "five": 5, "six": 6, "ten": 10}
def odds(v):
    v = v.replace(",", "").strip()
    m = re.match(r"^1:(\d+(?:\.\d+)?)\b", v)
    if m: return float(m.group(1)) if "." in m.group(1) else int(m.group(1))
    m = re.match(r"^(\w+)-per-pack", v)
    if m and m.group(1) in WORDS: return round(1 / WORDS[m.group(1)], 4)
    return None
def fid(col): return re.sub(r"[^a-z0-9]+", "-", col.lower().replace(" odds", "")).strip("-")
def parse(page, which):
    s = open(f"{D}/{page}.html", encoding="utf-8").read()
    text = re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", s)))
    tables = [t for t in re.findall(r"<table.*?</table>", s, re.S) if "Hobby Odds" in t]
    t = tables[0]
    rows = [cells(r) for r in re.findall(r"<tr.*?</tr>", t, re.S)]
    head = rows[0]; oc = [i for i, h in enumerate(head) if h.endswith("Odds")]
    NW = {w: i for i, w in enumerate("zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty".split())}
    NW.update({"twenty-four": 24, "thirty": 30, "thirty-six": 36, "forty": 40})
    dist = None
    for dm in re.finditer(r"Distribution(.*?)(Reviews|Insertion Ratios)", text):
        if ":" in dm.group(1)[:60]: dist = dm; break
    labels = {}
    if dist:
        for seg in re.split(r"(?<=\.)\s+|\s+(?=[A-Z][A-Za-z ]{2,25}(?:\([^)]*\))?:)", dist.group(1)):
            m = re.match(r"\s*([A-Z][A-Za-z ]{2,25}?)\s*(?:\([^)]*\))?:\s*(.*)", seg)
            if not m: continue
            lab, rest = m.group(1).strip().lower(), m.group(2).lower()
            pm = re.search(r"([\w-]+),?\s+(?:[\w-]+-card\s+\w*\s*)?packs?\s+per\s+box", rest)
            n = None
            if pm: n = int(pm.group(1)) if pm.group(1).isdigit() else NW.get(pm.group(1))
            elif re.search(r"rack|hanger", lab): n = 1
            labels[lab] = n
    def packs_for(col):
        c = col.lower()
        single = bool(re.search(r"rack|hanger", c))
        for lab, n in labels.items():
            l = lab.rstrip("s")
            if l == c or l == c.rstrip("s") or (lab.startswith(c + " ") and len(c.split()) == len(lab.split()) - 1 and lab.split()[-1] in ("box", "boxes", "packs", "pack")):
                return n if n is not None else (1 if single else None)
        if c == "retail":
            for lab, n in labels.items():
                if lab.startswith("blaster") or lab == "retail blasters": return n
        return 1 if single else None
    formats = []
    for i in oc:
        col = head[i].replace(" Odds", "")
        nm = col if re.search(r"box|pack|rack|hanger", col, re.I) else col + " Box"
        formats.append({"id": fid(head[i]), "name": nm, "packs": packs_for(col)})
    def block(start_re, exclude=r"printing plate|gimmick"):
        out, base_total, misses, started = [], None, 0, False
        from collections import Counter
        for k, r in enumerate(rows[1:]):
            if len(r) < len(head): continue
            name, total, run = r[0], num(r[1]), num(r[2]) if r[2] not in ("-", "") else None
            if not started:
                if re.search(start_re, name, re.I):
                    started = True
                    near = [num(x[1]) for x in rows[k + 1:k + 16] if len(x) >= 3 and num(x[1])]
                    base_total = Counter(near).most_common(1)[0][0] if near else total
                    if total != base_total: continue
                else: continue
            if total != base_total:
                if re.search(r"gimmick|variation|photo|short print", name, re.I) or total is None: continue
                misses += 1
                if misses >= 3: break
                continue
            misses = 0
            if re.search(exclude, name, re.I): continue
            o = {f["id"]: odds(r[i]) for f, i in zip(formats, oc)}
            o = {k: v for k, v in o.items() if v}
            out.append({"name": name, **({"run": run} if run else {}), **({"odds": o} if o else {})})
        return out, base_total
    base, bt = block(r"^Base( Set)?$")
    auto, at = block(r"^(Chrome )?Rookie Autograph") if which == "chrome" else ([], None)
    return {"formats": formats, "base": base, "baseTotal": bt, "auto": auto, "autoTotal": at, "url": "https://baseballcardpedia.com/index.php/" + page}
if __name__ == "__main__":
    out = {}
    for y in range(2016, 2025):
        for which, page in (("s1", f"{y}_Topps"), ("chrome", f"{y}_Topps_Chrome")):
            r = parse(page, which); out[f"mlb-{which}-{y}"] = r
            print(f"{page:18}", [(f['id'], f['packs']) for f in r["formats"]])
            print("   base", r["baseTotal"], len(r["base"]), "with odds", sum(1 for p in r["base"] if "odds" in p), [p["name"] + ("/" + str(p["run"]) if "run" in p else "") for p in r["base"]][-4:])
            if which == "chrome": print("   auto", r["autoTotal"], len(r["auto"]), [p["name"] + ("/" + str(p.get("run", ""))) for p in r["auto"]][-3:])
    json.dump(out, open(D + "/../bcp.json", "w"), indent=1)
    if len(sys.argv) > 1: print(parse(sys.argv[1], "s1")["formats"])
