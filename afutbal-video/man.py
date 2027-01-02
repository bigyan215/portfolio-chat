"""Follow one player through a shot: rough points by eye, then optical flow between them. Writes out/track/man.json (0-1 coordinates)."""
import cv2, json, numpy as np, sys
# shot: (clip, crop scale used for the rough sheet, crop centres, {frame: point inside a 228 px cell})
S = {
 "eng": ("runs", .3, {1126:(.37,.77),1154:(.47,.73),1182:(.53,.67),1196:(.5,.63),1210:(.48,.68),1224:(.43,.63),1238:(.42,.62),1252:(.45,.58),1280:(.45,.5)},
   {1126:(97,115),1136:(100,120),1146:(111,118),1156:(105,125),1166:(81,138),1176:(56,140),1186:(64,125),1196:(95,145),1209:(115,90),1222:(132,112),1236:(140,122),1249:(94,142),1263:(71,167),1276:(43,182)}),
 "egy": ("runs", .25, {1509:(.36,.24),1529:(.45,.25),1549:(.6,.28),1569:(.6,.36),1589:(.55,.4)}, {1541:(114,199),1553:(104,179),1565:(99,139),1577:(96,144),1589:(117,134)}),
 "egy2": ("runs", .35, {1589:(.55,.4),1609:(.57,.47),1619:(.58,.48),1629:(.5,.45),1639:(.57,.47),1655:(.55,.55)}, {1590:(112,116),1599:(114,116),1608:(121,131),1617:(102,136),1627:(187,156),1636:(179,141)}),
 "aus": ("runs", .45, {1670:(.45,.47),1704:(.5,.5),1730:(.5,.52),1769:(.6,.5),1808:(.5,.52),1847:(.4,.55)}, {1670:(110,124),1695:(105,109),1721:(139,99),1747:(122,97),1772:(101,119),1798:(131,144),1824:(141,174),1848:(145,179)})}
out = {}
for n, (clip, s, ctr, pts) in S.items():
    cf = sorted(ctr); K = {}
    for f, (u, v) in pts.items():
        x = np.interp(f, cf, [ctr[q][0] for q in cf]) * 576; y = np.interp(f, cf, [ctr[q][1] for q in cf]) * 768; K[f] = np.array([x + (u / 228 - .5) * s * 576, y + (v / 228 - .5) * s * 576])
    fs = sorted(K); g = {f: cv2.imread(f"out/clips/{clip}/{f:05d}.jpg", 0) for f in range(fs[0], fs[-1] + 1)}; P = {}
    def go(a, b):
        st = 1 if b > a else -1; p = K[a].copy(); R = {a: p.copy()}
        for f in range(a, b, st):
            gx, gy = np.meshgrid(np.arange(-5, 6, 3), np.arange(-14, 12, 3)); q = (p + np.stack([gx.ravel(), gy.ravel()], 1)).astype(np.float32)[:, None]
            r, ok, _ = cv2.calcOpticalFlowPyrLK(g[f], g[f + st], q, None, winSize=(13, 13), maxLevel=3); d = (r - q)[ok.ravel() == 1, 0]
            p = p + (np.median(d, 0) if len(d) else 0); R[f + st] = p.copy()
        return R
    for a, b in zip(fs, fs[1:]):
        A, B = go(a, b), go(b, a)
        for f in range(a, b + 1): t = (f - a) / (b - a); P[f] = A[f] * (1 - t) + B[f] * t
    A = np.array([P[f] for f in range(fs[0], fs[-1] + 1)]); k = np.array([1, 2, 3, 2, 1]) / 9; A = np.stack([np.convolve(np.pad(A[:, i], 2, mode="edge"), k, "valid") for i in (0, 1)], 1)
    out[n] = {"clip": clip, "a": fs[0], "x": [round(v / 576, 4) for v in A[:, 0]], "y": [round(v / 768, 4) for v in A[:, 1]]}
e, e2 = out["egy"], out.pop("egy2"); e["x"] += e2["x"]; e["y"] += e2["y"]
json.dump(out, open("out/track/man.json", "w"), separators=(",", ":"))
if len(sys.argv) > 1:
    R = []
    for n, t in out.items():
        row = []
        for i in np.linspace(0, len(t["x"]) - 1, 24).astype(int):
            f = t["a"] + i; im = cv2.copyMakeBorder(cv2.imread(f"out/clips/{t['clip']}/{f:05d}.jpg"), 99, 99, 99, 99, 0); x, y = int(t["x"][i] * 576) + 99, int(t["y"][i] * 768) + 99
            c = cv2.resize(im[y - 65:y + 65, x - 65:x + 65], (200, 200), interpolation=3); cv2.circle(c, (100, 100), 5, (0, 255, 255), 1); cv2.putText(c, str(f), (4, 18), 0, .55, (0, 255, 255), 2); row.append(c)
        R += [np.hstack(row[:12]), np.hstack(row[12:])]
    cv2.imwrite(sys.argv[1], np.vstack(R))
