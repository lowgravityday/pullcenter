import re, json, time, subprocess, os, sys
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15"
D = os.path.dirname(os.path.abspath(__file__)) + "/y26"
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
def get(u):
    time.sleep(1.2)
    r = subprocess.run(["curl", "-s", "-A", UA, "-w", "\n%{http_code}", u], capture_output=True, text=True)
    body, _, code = r.stdout.rpartition("\n"); return code, body
SETS = [("ts1-26","baseball",2026,"2026","2026-topps-series-1-baseball"),("ts2-26","baseball",2026,"2026","2026-topps-series-2-baseball"),
 ("tu-26","baseball",2026,"2026","2026-topps-update-series-baseball"),("tc-26","baseball",2026,"2026","2026-topps-chrome-baseball"),
 ("tcu-26","baseball",2026,"2026","2026-topps-chrome-update-series-baseball"),("bow-26","baseball",2026,"2026","2026-bowman-baseball"),
 ("bc-26","baseball",2026,"2026","2026-bowman-chrome-baseball"),("bd-26","baseball",2026,"2026","2026-bowman-draft-baseball"),
 ("nfl-chrome-26","football",2026,"2026","2026-topps-chrome-football"),("nba-chrome-27","basketball",2027,"2026-27","2026-27-topps-chrome-basketball"),
 ("ud1-27","hockey",2027,"2026-27","2026-27-upper-deck-series-1-hockey"),
 ("sc-nba-26","basketball",2026,"2025-26","2025-26-topps-stadium-club-basketball"),("sc-nfl-26","football",2026,"2026","2026-topps-stadium-club-football"),("sc-mlb-26","baseball",2026,"2026","2026-topps-stadium-club-baseball")]
import html as H
for pid, sport, year, season, slug in SETS:
    out = f"{D}/{pid}.json"
    if os.path.exists(out): continue
    url = f"https://cardsmithsbreaks.com/full-checklist/{slug}/"
    code, page = get(url)
    m = re.search(r'data-ckd="([^"]+)"', page); t = re.search(r"<title>([^<]+)</title>", page)
    if not m: print("NO FEED", pid); continue
    open(f"{D}/{pid}.html", "w").write(page)
    code, body = get(m.group(1).replace("&amp;", "&"))
    d = json.loads(body)
    d["_meta"] = {"id": pid, "sport": sport, "year": year, "season": season, "historic": False, "slug": slug, "url": url, "title": t.group(1) if t else slug}
    json.dump(d, open(out, "w"))
    txt = re.sub(r"\s+", " ", H.unescape(re.sub(r"<[^>]+>", " ", re.sub(r"<script.*?</script>|<style.*?</style>", "", page, flags=re.S))))
    rel = re.search(r"(Released?|Release date)[^.]{0,60}", txt)
    lad = sum(1 for v in d["ladder"].values() if v); rr = len(d["runRate"]) if isinstance(d["runRate"], dict) else 0
    print(f"{pid:14} cards={len(d['cards']):5} ladders={lad:3} rates={rr:3} formats={d['formats']} | {rel.group(0) if rel else '?'}", flush=True)
