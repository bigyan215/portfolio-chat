"""python3 tools/earth_bio.py [flight second ...]   The biography's five flights over real satellite pictures.
No arguments: frames to out/clips/bio-<flight>/ and the camera path to out/bio/flights.json, which bio.js uses to draw routes on the globe.
With arguments: a contact sheet, out/earth/bio.jpg. Timings match the calls to fly() in bio/bio.js."""
import sys, os, json, numpy as np, cv2
from multiprocessing import Pool
import earth_fly as F
seg = lambda q, a, d: float(np.clip((q - a) / d, 0, 1)); io = lambda x: 4 * x ** 3 if x < .5 else 1 - (2 - 2 * x) ** 3 / 2; L = lambda a, b, t: float(np.exp(np.log(a) + (np.log(b) - np.log(a)) * t))
C = dict(rosario=(-32.947, -60.64), barcelona=(41.3809, 2.1228), qatar=(25.4207, 51.4904), argentina=(-34.5453, -58.4498), paris=(48.8414, 2.253))
def mid(a, b, t):
    A, B = F.vec(*a), F.vec(*b); w = np.arccos(A @ B); v = (np.sin((1 - t) * w) * A + np.sin(t * w) * B) / np.sin(w); return np.degrees(np.arcsin(v[2])), np.degrees(np.arctan2(v[1], v[0]))
def dive(start, place, q, a, d, h0, h1):
    e = io(seg(q, a, d)); la, lo = mid(start, C[place], io(seg(q, a, d * .55))); return la, lo, L(h0, h1, e) * (1 - .02 * max(0, q - a - d)), place
def route(a, b, q, t0, d):
    e = io(seg(q, t0, d)); la, lo = mid(C[a], C[b], .2 + .6 * e); return la, lo, (1.05 + .75 * np.sin(np.pi * e)) * np.exp(-.07 * max(0, q - t0 - d)), None
def paris(q):
    e = io(seg(q, .1, 1.15)); la, lo = mid(C["paris"], C["qatar"], .12 + .88 * e); return la, lo, L(.62, .0033, io(seg(q, .55, 1.4))), "qatar"
LEN = json.load(open(F.R + "out/bio/lengths.json"))  # written by: node bio/build.js lengths
# flight: length in seconds with the fade that follows, screen height of the target, camera
FL = {"rosario": (LEN["rosario"], 860, lambda q: dive((8, -38), "rosario", q, .1, 3.2, 2.1, .0031)),
      "napkin": (LEN["napkin"], 840, lambda q: route("rosario", "barcelona", q, .4, 2.7)), "home": (LEN["home"], 840, lambda q: route("barcelona", "rosario", q, .2, 2)),
      "qatar": (LEN["qatar"], 840, paris), "farewell": (LEN["farewell"], 820, lambda q: dive((2, -50), "argentina", q, .1, 2.0, 1.9, .003))}
def pic(k, q): return F.frame(q * 2, FL[k][2](q), FL[k][1])
def run(job):
    if "globe" not in F.T: F.load()
    k, i = job; cv2.imwrite(f"{F.R}out/clips/bio-{k}/{i:05d}.jpg", pic(k, i / 30), [1, 92])
if __name__ == "__main__":
    a = sys.argv[1:]
    if a:
        F.load(); o = [cv2.resize(pic(k, float(q)), (300, 533), interpolation=3) for k, q in zip(a[::2], a[1::2])]; o += [o[0] * 0] * (-len(o) % 8); cv2.imwrite(F.E + "bio.jpg", np.vstack([np.hstack(o[i:i + 8]) for i in range(0, len(o), 8)]))
    else:
        J = [(k, i) for k in FL for i in range(int(FL[k][0] * 30) + 2)]; [os.makedirs(f"{F.R}out/clips/bio-{k}", exist_ok=True) for k in FL]
        json.dump({k: {"cy": v[1], "cam": [[round(float(x), 7) for x in v[2](i / 30)[:3]] for i in range(int(v[0] * 30) + 2)]} for k, v in FL.items()}, open(F.R + "out/bio/flights.json", "w"))
        with Pool(4) as p: p.map(run, J, 24)
        print("frames", len(J))
