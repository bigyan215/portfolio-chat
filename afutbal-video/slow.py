"""Smooth slow motion: make N-1 in-between frames from the movement in each pair (optical flow), and clean small footage.
Output is a normal clip folder. usage: python3 slow.py <new clip> <clip> <first> <last> <N> [scale] [keep height 0-1]
A frame f of the source becomes frame (f - first) * N of the new clip."""
import sys, cv2, numpy as np, pathlib
from concurrent.futures import ThreadPoolExecutor
cv2.setNumThreads(1)
new, src, a, b, n = sys.argv[1], sys.argv[2], *map(int, sys.argv[3:6]); s = float(sys.argv[6]) if len(sys.argv) > 6 else 1; keep = float(sys.argv[7]) if len(sys.argv) > 7 else 1
O = pathlib.Path("out/clips") / new; O.mkdir(parents=True, exist_ok=True)
def load(f):
    im = cv2.imread(f"out/clips/{src}/{f:05d}.jpg"); im = im[:int(im.shape[0] * keep)]
    if s != 1:
        im = cv2.bilateralFilter(im, 5, 18, 3); im = cv2.resize(im, None, fx=s, fy=s, interpolation=cv2.INTER_LANCZOS4); im = cv2.addWeighted(im, 1.7, cv2.GaussianBlur(im, (0, 0), s * .9), -.7, 0)
    return im
def pair(f):
    A, B = load(f), load(min(f + 1, b)); k = 480 / A.shape[1] if A.shape[1] > 480 else 1
    ga, gb = [cv2.cvtColor(cv2.resize(x, None, fx=k, fy=k, interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY) for x in (A, B)]
    d = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM); h, W = ga.shape; yy, xx = np.mgrid[:h, :W].astype(np.float32)
    w0 = lambda I, V, t=1: cv2.remap(I, xx + V[..., 0] * t, yy + V[..., 1] * t, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    def flow(p, q):  # two guesses: from nothing (finds the player the camera follows) and from the camera's own movement (finds the background); keep the better one at each point
        (dx, dy), _ = cv2.phaseCorrelate(np.float32(p), np.float32(q), cv2.createHanningWindow((W, h), cv2.CV_32F)); best = None
        for sh in ((0, 0), (dx, dy)):
            V = d.calc(p, q, np.dstack([np.full((h, W), sh[0], np.float32), np.full((h, W), sh[1], np.float32)])); e = cv2.GaussianBlur(np.abs(np.float32(p) - w0(np.float32(q), V)), (0, 0), 5)
            best = (V, e) if best is None else (np.where((e < best[1] * .9)[..., None], V, best[0]), np.minimum(e, best[1]))
        return cv2.medianBlur(best[0].astype(np.float32), 5)
    f0, g0 = flow(ga, gb), flow(gb, ga); up = lambda F: cv2.resize(F, (A.shape[1], A.shape[0]))
    bad = lambda F, G: up(cv2.GaussianBlur(np.float32(np.linalg.norm(F + np.dstack([w0(G[..., 0], F), w0(G[..., 1], F)]), axis=2) > 4), (0, 0), 4))
    ba, bb = bad(f0, g0), bad(g0, f0); F, G = up(f0) / k, up(g0) / k; y, x = np.mgrid[:A.shape[0], :A.shape[1]].astype(np.float32)
    w = lambda I, V, t: cv2.remap(I, x + V[..., 0] * t, y + V[..., 1] * t, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    for j in range(n if f < b else 1):
        t = j / n; im = A
        if j:  # where the two directions disagree, take the nearer frame alone: a small jump looks better than a ghost
            m = (1 - t) * (1 - .9 * w(ba, F, -t)) + 1e-3, t * (1 - .9 * w(bb, G, -(1 - t))) + 1e-3; r = m[1] / (m[0] + m[1]); sharp = np.clip((t - .5) * 8 + .5, 0, 1); q = np.maximum(w(ba, F, -t), w(bb, G, -(1 - t))); r = (r * (1 - q) + sharp * q)[..., None]
            im = np.uint8(w(A, F, -t) * (1 - r) + w(B, G, -(1 - t)) * r)
        cv2.imwrite(str(O / f"{(f - a) * n + j:05d}.jpg"), im, [cv2.IMWRITE_JPEG_QUALITY, 92])
with ThreadPoolExecutor(4) as ex: list(ex.map(pair, range(a, b + 1)))
cv2.imwrite(str(O / f"{(b - a) * n + 1:05d}.jpg"), load(b)); print(new, (b - a) * n + 1)
