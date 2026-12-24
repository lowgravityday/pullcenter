import re, json, time, os, subprocess, sys
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15"
D = os.path.dirname(os.path.abspath(__file__)) + "/ckd"
def get(u):
    time.sleep(1.2)
    r = subprocess.run(["curl", "-s", "-A", UA, "-w", "\n%{http_code}", u], capture_output=True, text=True)
    body, _, code = r.stdout.rpartition("\n")
    return code, body
def yy(y): return f"{y}-{(y+1)%100:02d}"
plan = []
for y in range(2016, 2025):
    plan.append((f"mlb-s1-{y}", "baseball", y, str(y), [f"{y}-topps-series-1-baseball"]))
    plan.append((f"mlb-chrome-{y}", "baseball", y, str(y), [f"{y}-topps-chrome-baseball"]))
    plan.append((f"nfl-prizm-{y}", "football", y, str(y), [f"{y}-panini-prizm-football"]))
    plan.append((f"nba-prizm-{y}", "basketball", y+1, yy(y), [f"{yy(y)}-panini-prizm-basketball"]))
    plan.append((f"nhl-ud1-{y}", "hockey", y+1, yy(y), [f"{yy(y)}-upper-deck-series-1-hockey", f"{yy(y)}-upper-deck-series-one-hockey", f"{yy(y)}-upper-deck-hockey"]))
    plan.append((f"mls-{y}", "soccer", y, str(y), [f"{y}-topps-mls-soccer", f"{y}-topps-chrome-mls-soccer", f"{y}-topps-major-league-soccer-soccer", f"{y}-topps-mls-major-league-soccer", f"{y}-topps-mls-chrome-soccer"]))
plan.append(("nfl-prizm-2025", "football", 2025, "2025", ["2025-panini-prizm-football"]))
done = []
for pid, sport, year, season, slugs in plan:
    out = f"{D}/{pid}.json"
    if os.path.exists(out):
        done.append(json.load(open(out))["_meta"]); continue
    for slug in slugs:
        url = f"https://cardsmithsbreaks.com/full-checklist/{slug}/"
        code, html = get(url)
        if code != "200": continue
        m = re.search(r'data-ckd="([^"]+)"', html)
        t = re.search(r'<title>([^<]+)</title>', html)
        if not m: print("no feed", slug); continue
        code, body = get(m.group(1).replace("&amp;", "&"))
        if code != "200": print("feed", code, slug); continue
        d = json.loads(body)
        d["_meta"] = {"id": pid, "sport": sport, "year": year, "season": season, "slug": slug, "url": url, "title": (t.group(1) if t else slug)}
        json.dump(d, open(out, "w"))
        done.append(d["_meta"]); print("ok", pid, slug, len(d["cards"]), flush=True)
        break
    else:
        print("MISSING", pid, flush=True)
print(len(done), "sets")
