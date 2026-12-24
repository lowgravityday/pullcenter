import re, json, time, subprocess, os
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15"
D = os.path.dirname(os.path.abspath(__file__)) + "/eu"
def get(u):
    time.sleep(1.2)
    r = subprocess.run(["curl", "-s", "-A", UA, "-w", "\n%{http_code}", u], capture_output=True, text=True)
    body, _, code = r.stdout.rpartition("\n"); return code, body
SETS = [
 ("ucc-chrome-26", 2026, "2025-26", False, "2025-26-topps-chrome-uefa-club-competitions-soccer"),
 ("ucc-26", 2026, "2025-26", False, "2025-26-topps-uefa-club-competitions-soccer"),
 ("epl-chrome-26", 2026, "2025-26", False, "2026-topps-chrome-premier-league-soccer"),
 ("epl-27", 2027, "2026-27", False, "2026-27-topps-flagship-premier-league"),
 ("ucc-chrome-25", 2025, "2024-25", True, "2024-25-topps-chrome-uefa-club-competitions"),
 ("ucc-chrome-24", 2024, "2023-24", True, "2023-24-topps-chrome-uefa-club-competitions-soccer"),
 ("ucc-chrome-23", 2023, "2022-23", True, "2022-23-topps-uefa-club-competitions-chrome-soccer"),
 ("ucl-chrome-22", 2022, "2021-22", True, "2021-22-topps-uefa-champions-league-chrome-soccer"),
 ("ucl-chrome-21", 2021, "2020-21", True, "2020-21-topps-uefa-champions-league-chrome-soccer"),
 ("ucl-chrome-20", 2020, "2019-20", True, "2019-20-topps-uefa-champions-league-chrome-soccer"),
]
for pid, year, season, hist, slug in SETS:
    out = f"{D}/{pid}.json"
    if os.path.exists(out): continue
    url = f"https://cardsmithsbreaks.com/full-checklist/{slug}/"
    code, html = get(url)
    m = re.search(r'data-ckd="([^"]+)"', html); t = re.search(r"<title>([^<]+)</title>", html)
    if code != "200" or not m: print("MISSING", pid, code); continue
    code, body = get(m.group(1).replace("&amp;", "&"))
    d = json.loads(body)
    d["_meta"] = {"id": pid, "sport": "europe", "year": year, "season": season, "historic": hist, "slug": slug, "url": url, "title": t.group(1) if t else slug}
    json.dump(d, open(out, "w"))
    lad = sum(1 for v in d["ladder"].values() if v)
    print("ok", pid, len(d["cards"]), "cards; sets with ladders:", lad, "; runRate", len(d["runRate"]), "; formats", d["formats"])
