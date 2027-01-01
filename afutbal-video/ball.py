"""Follow the ball in short shots: rough points by eye, then the best bright disc near them. Writes out/track/ball.json.
Points are in a 265 px wide thumbnail. usage: python3 ball.py [contact-sheet.jpg]"""
import json, sys, cv2, numpy as np
from concurrent.futures import ThreadPoolExecutor
D = "out/clips/barca/%05d.jpg"; K = 1056 / 265
S = {  # name: (radius in source px, colour, {frame: (x, y)})
 "feet": (54, "w", {155:(118,116),165:(112,114),175:(109,111),185:(109,109),195:(109,107),205:(120,106),215:(179,101),225:(210,98),235:(171,87),245:(94,83),255:(88,82)}),
 "almeria": (26, "w", {884:(162,123),888:(153,123),892:(145,123),896:(130,120),898:(103,120),904:(55,124),911:(66,123),918:(102,125),925:(125,125),932:(141,128),939:(149,132)}),
 "espanyol": (40, "y", {1453:(52,121),1461:(37,124),1469:(60,125),1477:(132,123),1485:(188,117),1493:(205,119)}),
 "city": (42, "w", {1208:(136,138),1212:(137,136),1216:(141,135),1220:(154,135),1224:(160,133),1228:(170,134),1232:(184,134),1236:(193,134)}),
 "boateng": (23, "w", {968:(80,87),977:(57,101),986:(95,98),995:(99,90),1004:(64,85)}),
 "bayern": (38, "w", {1633:(62,82),1640:(89,91),1647:(94,97),1654:(78,104),1661:(85,122)}),
 "cup": (40, "w", {468:(65,136),476:(86,135),484:(112,135),492:(141,134),500:(178,133),508:(225,130)}),
 "milner": (42, "w", {1140:(127,137),1149:(100,138),1158:(67,135)}),
 "boots": (76, "w", {1698:(102,115),1706:(115,104),1714:(185,98),1722:(180,105),1730:(182,117),1738:(136,111),1746:(134,113)}),
}
def disc(r):
    n = int(r * 1.5); y, x = np.mgrid[-n:n + 1, -n:n + 1]; d = np.hypot(x, y)
    return np.where(d <= r, 1, np.where(d <= r * 1.35, 0, .35)).astype(np.float32)
def one(it):
    name, (r, col, pts) = it; fs = sorted(pts); out = []
    for f in range(fs[0], fs[-1] + 1):
        im = cv2.imread(D % f).astype(np.float32); x = np.interp(f, fs, [pts[k][0] * K for k in fs]); y = np.interp(f, fs, [pts[k][1] * K for k in fs])
        m = im.min(2) if col == "w" else np.minimum(im[..., 2], im[..., 1]) - im[..., 0]
        q = int(r * 2.2); m = cv2.copyMakeBorder(cv2.GaussianBlur(m, (0, 0), r / 9), 400, 400, 400, 400, cv2.BORDER_REPLICATE); X, Y = int(x) + 400, int(y) + 400; best = (-9,)
        for s in (.85, 1, 1.18):
            t = disc(r * s); n = t.shape[0] // 2; R = cv2.matchTemplate(m[Y - q - n:Y + q + n + 1, X - q - n:X + q + n + 1], t, cv2.TM_CCOEFF_NORMED)
            yy, xx = np.mgrid[-q:q + 1, -q:q + 1]; R = R - .25 * (np.hypot(xx, yy) / q) ** 2; j = np.unravel_index(R.argmax(), R.shape)
            if R[j] > best[0]: best = (R[j], x + j[1] - q, y + j[0] - q, r * s)
        out.append((f, best[1] if best[0] > .3 else x, best[2] if best[0] > .3 else y, best[0]))
    a = np.array(out); sm = lambda v: np.convolve(np.pad(np.array([np.median(v[max(0, i - 1):i + 2]) for i in range(len(v))]), 2, "edge"), [.1, .22, .36, .22, .1], "valid")
    return name, dict(r=r, a=fs[0], x=[round(v, 1) for v in sm(a[:, 1])], y=[round(v, 1) for v in sm(a[:, 2])], low=int((a[:, 3] < .3).sum()))
with ThreadPoolExecutor() as ex: T = dict(ex.map(one, S.items()))
json.dump(T, open("out/track/ball.json", "w"))
for k, t in T.items(): print(k, len(t["x"]), "weak frames", t["low"])
if len(sys.argv) > 1:
    rows = []
    for t in T.values():
        n = len(t["x"]); row = []
        for i in np.linspace(0, n - 1, 10).astype(int):
            im = cv2.imread(D % (t["a"] + i)); cv2.circle(im, (int(t["x"][i]), int(t["y"][i])), t["r"], (0, 0, 255), 6); row.append(cv2.resize(im, (210, 118)))
        rows.append(np.hstack(row))
    cv2.imwrite(sys.argv[1], np.vstack(rows))
