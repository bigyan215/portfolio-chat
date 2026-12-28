"""music_search.py [--feel WORDS] [--min 96] [--max 128] [--n 40]
Search Kevin MacLeod's whole catalogue (incompetech.com, CC BY 4.0) by mood words and tempo.
Example: music_search.py --feel "driving,epic" --min 100 --max 126     Use --min 0 --max 300 for biography scores."""
import argparse, json, pathlib, re, urllib.request
ap = argparse.ArgumentParser(); ap.add_argument("--feel", default=""); ap.add_argument("--min", type=int, default=96); ap.add_argument("--max", type=int, default=128); ap.add_argument("-n", "--n", type=int, default=40)
ap.add_argument("--seconds", type=int, default=45, help="shortest track to list"); ap.add_argument("--used", help="tracks.json: marks tracks the page has already used"); a = ap.parse_args()
r = json.loads(urllib.request.urlopen(urllib.request.Request("https://incompetech.com/music/royalty-free/pieces.json", headers={"User-Agent": "ReelResearch/1.0"}), timeout=60).read())
used = {t["title"] for t in json.loads(pathlib.Path(a.used).read_text()).values()} if a.used else set()
words = [w.strip().lower() for w in a.feel.split(",") if w.strip()]; out = []
for p in r:
    bpm = int(re.sub(r"\D", "", str(p.get("bpm") or "")) or 0); text = " ".join(str(p.get(k) or "") for k in ("feel", "description", "instruments")).lower(); hits = sum(w in text for w in words)
    secs = sum(int(x) * k for x, k in zip(p["length"].split(":"), (3600, 60, 1))) if re.fullmatch(r"\d+:\d+:\d+", p.get("length") or "") else 0
    if a.min <= bpm <= a.max and secs >= a.seconds and (hits or not words): out.append((-hits, p["title"], bpm, p))
for h, t, bpm, p in sorted(out, key=lambda x: x[:3])[:a.n]: print(f"{'USED ' if t in used else ''}{t} | {bpm} bpm | {p['length']} | {p['feel']} | {(p['description'] or '')[:90]}")
print(len(out), "matches")
