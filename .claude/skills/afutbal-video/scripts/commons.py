"""Find, vet and download photos from Wikimedia Commons, keeping the licence of each one.

  commons.py search "Messi 2014 final" [-n 20]      list files: size, licence, date, description
  commons.py get KEY="File name.jpg" ...            download to img/KEY.jpg (largest standard size)
  commons.py credits KEY ...                        write credits.json, CREDITS.md and print a caption line

Run it inside one working folder (or pass --dir): everything it learns stays in meta.json there.
"""
import argparse, json, pathlib, re, sys, time, urllib.error, urllib.parse, urllib.request
API = "https://commons.wikimedia.org/w/api.php"
UA = {"User-Agent": "ReelResearch/1.0"}            # generic on purpose: no personal details
SIZES = (250, 330, 500, 960, 1280, 1920, 3840)     # Commons only serves these widths without complaint

def fetch(url, data=None):
    for _ in range(4):
        try: return urllib.request.urlopen(urllib.request.Request(url, data, UA), timeout=60).read()
        except urllib.error.HTTPError as e:
            if e.code not in (429, 503): raise
            wait = int(e.headers.get("Retry-After") or 20)
            if wait > 90: sys.exit(f"Commons asks for a {wait}s pause. Wait that long, then run this again; what was fetched is kept.")
            print(f"  Commons asks for a {wait}s pause", file=sys.stderr); time.sleep(wait + 1)
    sys.exit("Commons keeps refusing. Try again later.")

def query(**kw):
    kw = dict(action="query", prop="imageinfo", iiprop="url|size|mime|extmetadata", iiurlwidth=500, format="json", formatversion=2,
              iiextmetadatafilter="LicenseShortName|Artist|DateTimeOriginal|ImageDescription|LicenseUrl", **kw)
    return json.loads(fetch(API, urllib.parse.urlencode(kw).encode())).get("query", {}).get("pages", [])

def record(p):
    i = p["imageinfo"][0]; m = i.get("extmetadata", {})
    g = lambda k: re.sub(r"\s+", " ", re.sub("<[^>]+>", "", str(m.get(k, {}).get("value", "")))).strip()
    return dict(w=i["width"], h=i["height"], mime=i["mime"], lic=g("LicenseShortName"), licu=g("LicenseUrl"), by=g("Artist")[:80] or "Unknown",
                date=g("DateTimeOriginal")[:22], desc=g("ImageDescription")[:200], thumb=i.get("thumburl"), url=i["url"], page=i["descriptionurl"])

ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
ap.add_argument("cmd", choices=["search", "get", "credits"]); ap.add_argument("args", nargs="+")
ap.add_argument("-n", type=int, default=20); ap.add_argument("--dir", default="."); a = ap.parse_args()
D = pathlib.Path(a.dir); D.mkdir(parents=True, exist_ok=True); F = D / "meta.json"
M = json.loads(F.read_text()) if F.exists() else {}
save = lambda: F.write_text(json.dumps(M, indent=1, ensure_ascii=False))

if a.cmd == "search":
    for k, q in enumerate(a.args):
        if k: time.sleep(3)
        print("##", q)
        for p in sorted(query(generator="search", gsrsearch=q, gsrnamespace=6, gsrlimit=a.n), key=lambda p: p["index"]):
            if "imageinfo" not in p: continue
            t = p["title"][5:]; r = record(p); M[t] = {**M.get(t, {}), **r}
            print(f"  {t} | {r['w']}x{r['h']} | {r['lic'] or 'NO LICENCE SHOWN'} | {r['date'][:10]} | {r['desc'][:80]}")
        save()
elif a.cmd == "get":
    (D / "img").mkdir(exist_ok=True); picks = [x.split("=", 1) for x in a.args]
    new = [t for _, t in picks if t not in M]
    for k in range(0, len(new), 40):
        for p in query(titles="|".join("File:" + t for t in new[k:k + 40])):
            if "imageinfo" in p: M[p["title"][5:]] = record(p)
    for key, t in picks:
        r = M.get(t) or M.get(t.replace("_", " "))
        if not r: print("not found:", t); continue
        r["key"] = key; f = D / "img" / f"{key}.jpg"
        if f.exists(): print("kept", f); continue
        fits = [w for w in SIZES if w < r["w"] and (w < 3840 or r["w"] > 1.2 * r["h"])]
        small = r["w"] < 960 or not fits               # tiny files: the original is the only useful size
        f.write_bytes(fetch(r["url"] if small else re.sub(r"/\d+px-", f"/{fits[-1]}px-", r["thumb"])))
        print("saved", f, f.stat().st_size // 1024, "KB |", r["lic"] or "NO LICENCE SHOWN: do not use", "|", r["by"]); time.sleep(1.5)
    save()
else:
    C = {r["key"]: dict(file=t, by=r["by"], lic=r["lic"], page=r["page"], date=r["date"]) for t, r in M.items() if r.get("key")}
    miss = [k for k in a.args if k not in C]
    if miss: sys.exit(f"no record for {miss}: run get first")
    C = {k: C[k] for k in a.args}; (D / "credits.json").write_text(json.dumps(C, indent=1, ensure_ascii=False))
    (D / "CREDITS.md").write_text("# Photo credits\n\nAll from Wikimedia Commons, cropped and animated.\n\n| Photo | By | Licence | Source |\n|---|---|---|---|\n" +
        "".join(f"| {c['file']} | {c['by']} | {c['lic']} | [page]({c['page']}) |\n" for c in C.values()))
    by = {}
    for c in C.values(): by.setdefault(c["by"], []).append(c["lic"])
    print("📷 Wikimedia Commons: " + "; ".join(f"{b} ({', '.join(dict.fromkeys(l))})" for b, l in by.items()) + ". Photos cropped and animated.")
