"""python3 tools/earth_fly.py [beat ...]   Camera flight for reel 38 over real satellite pictures: space, five cities, space.
No beats: renders every frame to out/clips/earth38/ (four processes). With beats: a contact sheet, out/earth/fly.jpg.
Textures come from tools/earth_data.py. The camera looks straight down; h is its height in Earth radii."""
import sys, os, json, numpy as np, cv2
from multiprocessing import Pool
cv2.setNumThreads(1); cv2.ocl.setUseOpenCL(False)
R = os.path.dirname(os.path.abspath(__file__)) + "/../"; E = R + "out/earth/"; OUT = R + "out/clips/earth38/"
BPM = json.load(open(R + "music/tracks.json"))["38-weather-forecast"]["bpm"]; N = int(64 * 60 / BPM * 30) + 3
W, H, CX, CY, F, TOP, SPACE = 1080, 1920, 540, 860, 1500., 1.5, 2.28
S = [(6, 41.3809, 2.1228, "barcelona"), (15, -34.5453, -58.4498, "argentina"), (24, 48.8414, 2.2530, "paris"), (32.5, 25.4207, 51.4904, "qatar"), (41, 25.785, -80.185, "miami")]; END = 49
c01 = lambda x: np.clip(x, 0, 1); ss = lambda x: c01(x) ** 2 * (3 - 2 * c01(x))
def vec(la, lo): la, lo = np.radians(la), np.radians(lo); return np.array([np.cos(la) * np.cos(lo), np.cos(la) * np.sin(lo), np.sin(la)])
def cam(b):
    """latitude, longitude, height, place in view"""
    legs = [(-9, 12, -48, None)] + S + [(END, 14, -30, None)]; i = max(k for k, l in enumerate(legs) if b >= l[0] - 1.4)
    at, la, lo, n = legs[i]; low = lambda q, a: .0029 * np.exp(-.03 * (q - a))
    if i == 0: return 12, -48 + 4 * b, SPACE, None
    p = legs[i - 1]; h0 = SPACE if i == 1 else low(b, p[0]); last = n is None; pla, plo = (12, -48 + 4 * b) if i == 1 else p[1:3]
    t = ss((b - at + .2) / (2.6 if last else 1.8)); A, B = vec(pla, plo), vec(la, lo + (3 * (b - at) if last else 0)); w = np.arccos(np.clip(A @ B, -1, 1)); v = (np.sin((1 - t) * w) * A + np.sin(t * w) * B) / np.sin(w)
    top = SPACE if last else TOP; up = ss((b - at + 1.4) / 1.9); dn = 0 if last else ss((b - at - .3) / 3.3)
    h = np.exp((1 - up) * np.log(h0) + up * np.log(top)) if dn == 0 else np.exp(np.log(np.exp((1 - up) * np.log(h0) + up * np.log(top))) * (1 - dn) + dn * np.log(low(b, at)))
    return np.degrees(np.arcsin(v[2])), np.degrees(np.arctan2(v[1], v[0])), h, (p[3] if t < .5 else n)
def mips(a, n):
    L = [a]
    for _ in range(n): L.append(cv2.resize(L[-1], None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA))
    return L
T = {}
def load():
    g = cv2.imread(E + "land.jpg").astype("f4") / 255; sea = np.array([.29, .13, .035], "f4"); d = np.abs(g - np.array([51, 10, 10], "f4") / 255).max(2)
    m = ss(cv2.GaussianBlur((d > .07).astype("f4"), (0, 0), .8))[..., None].astype("f4"); T["mask"] = mips(m[..., 0], 2)
    c = cv2.imread(E + "cloud8.jpg").astype("f4") / 255; al = c01((c.min(2) - np.maximum(g.min(2), .16) - .05) / .6).astype("f4")
    T["globe"] = mips(g ** .92 * m + sea * (1 - m), 2); T["cloud"] = mips(al, 2)
def place(n):
    if n in T: return T[n]
    for k in [k for k in T if k not in ("globe", "cloud", "mask")]: del T[k]
    z = np.load(E + f"mid_{n}.npz"); y = np.load(E + f"near_{n}.npz"); a, b = z["a"].astype("f4"), y["a"].astype("f4"); k = np.percentile(b.max(2), 98.5) * 1.08
    tone = lambda q: (c01(q / k) ** .62)[:, :, ::-1].astype("f4")
    va = cv2.erode((a.max(2) > 0).astype("uint8"), np.ones((9, 9))).astype("f4"); w, s, e, nn = z["box"]; hh, ww = va.shape
    lon = np.linspace(w, e, ww, dtype="f4"); lat = np.linspace(nn, s, hh, dtype="f4"); mk = T["mask"][0]; q = mk.shape[1] / 360
    near_land = cv2.GaussianBlur(cv2.dilate(mk, np.ones((5, 5))), (0, 0), 1.2)
    X, Y = np.meshgrid((lon + 180) * q - .5, (90 - lat) * q - .5); land = cv2.remap(near_land, X.astype("f4"), Y.astype("f4"), 1)
    ed = np.minimum(np.minimum(np.arange(ww), ww - 1 - np.arange(ww))[None] / ww, np.minimum(np.arange(hh), hh - 1 - np.arange(hh))[:, None] / hh)
    al = cv2.GaussianBlur(va, (0, 0), 6) * va * land * ss(ed / .22); n2 = b.shape[0]; i = np.minimum(np.arange(n2), n2 - 1 - np.arange(n2)) / n2; f = ss(np.minimum(i[None], i[:, None]) / .16).astype("f4")
    T[n] = [(mips(np.dstack([tone(a), al]).astype("f4"), 5), z["box"], 222.), (mips(np.dstack([tone(b), f]), 6), y["box"], 10.1)]; return T[n]
def tex(L, x, y, lv, wrap=False):
    lv = int(np.clip(lv, 0, len(L) - 1)); k = 2 ** lv
    return cv2.remap(L[lv], ((x + .5) / k - .5).astype("f4"), ((y + .5) / k - .5).astype("f4"), cv2.INTER_LINEAR, borderMode=cv2.BORDER_WRAP if wrap else cv2.BORDER_CONSTANT)
YY, XX = np.mgrid[0:H, 0:W].astype("f8"); rs = np.random.RandomState(4); STARS = [(rs.randint(0, W), rs.randint(0, H), rs.rand()) for _ in range(420)]
def frame(b, c=None, cy=CY):
    """one picture; c = (latitude, longitude, height, place) overrides the reel's own camera, cy = where it points on screen"""
    la, lo, h, n = c or cam(b); D = 1 + h; dx, dy = (XX - CX) / F, (YY - cy) / F; q = dx * dx + dy * dy + 1; dc = D * D - q * (D * D - 1); hit = dc > 0
    t = np.where(hit, h * (D + 1) / (D + np.sqrt(np.maximum(dc, 0))), 1.); e, no = dx * t, -dy * t; up = D - t; r0 = D * np.sqrt((dx * dx + dy * dy) / q)
    a, sl, cl = 0, np.sin(np.radians(la)), np.cos(np.radians(la)); z = np.clip(no * cl + up * sl, -1, 1); xx = up * cl - no * sl; LA, LO = np.degrees(np.arcsin(z)), lo + np.degrees(np.arctan2(e, xx)); LO = (LO + 180) % 360 - 180
    px = h / F * 6371e3; g = T["globe"][0]; k = g.shape[1] / 360; gx, gy = (LO + 180) * k - .5, (90 - LA) * k - .5; im = tex(T["globe"], gx, gy, round(np.log2(max(1, px / 10400))), True)
    if n and h < 1.1:
        fade = float(ss((1.1 - h) / .7))
        for (L, (w, s, ee, nn), m) in place(n):
            hh, ww = L[0].shape[:2]
            if m < 50 and px > 800: continue
            o = tex(L, (LO - w) / (ee - w) * ww - .5, (nn - LA) / (nn - s) * hh - .5, np.floor(np.log2(max(1, px / m)) + .3)); al = o[..., 3:] * fade; im = im * (1 - al) + o[..., :3] * al
    cf = float(ss((h - .05) / .5))
    if cf > 0: al = (tex(T["cloud"], gx + b * .25, gy, 0, True) * cf)[..., None]; im = im * (1 - al) + al * .97
    if h > .02:
        cos = np.where(hit, (up * 0 + (e * 0 + (D - up) * 0) + c01((up * D - 1) / np.maximum(t * np.sqrt(q), 1e-9))), 0); s = float(ss((h - .02) / .5)); rim = ((1 - cos) ** 3 * .75 * s)[..., None]; lit = 1 - s * (.55 * ss((e * .75 - no * .55 + .1) / 1.05))[..., None]
        im = im * lit; im = im * (1 - rim) + np.array([.95, .62, .28]) * rim * (.45 + .55 * lit)
        sky = np.zeros((H, W, 3)); sky[:] = (.07, .03, .015); 
        for x, y, v in STARS: sky[y:y + (2 if v > .7 else 1), x:x + (2 if v > .7 else 1)] = .25 + .7 * v
        gl = np.exp(-np.maximum(r0 - 1, 0) / .03)[..., None]; sky = sky + np.array([1., .6, .25]) * gl * .75; ed = c01((1 - r0) * F / D * 1.0 + .5)[..., None]; im = np.where(hit[..., None], im, sky) * ed + sky * (1 - ed)
    return (c01(im) * 255 + .5).astype("uint8")
def save(i): cv2.imwrite(f"{OUT}{i:05d}.jpg", frame(min(64, i / 30 * BPM / 60)), [1, 92])
def chunk(r):
    load(); [save(i) for i in r]
if __name__ == "__main__":
    if len(sys.argv) > 1:
        load(); o = [cv2.resize(frame(float(b)), (360, 640), interpolation=3) for b in sys.argv[1:]]; o += [o[0] * 0] * (-len(o) % 7); cv2.imwrite(E + "fly.jpg", np.vstack([np.hstack(o[i:i + 7]) for i in range(0, len(o), 7)]))
    else:
        os.makedirs(OUT, exist_ok=True); e = [0, N // 4, N // 2, 3 * N // 4, N]
        with Pool(4) as p: p.map(chunk, [range(e[i], e[i + 1]) for i in range(4)], 1)
        print("frames", N)
