"""python3 three/comp.py <reel> [part of parts | stills t1 t2 ...]: plays clips on the screens of the rendered rooms, lights the room with them and moves the camera."""
import sys, json, pathlib, numpy as np, cv2; cv2.setNumThreads(1)
D = pathlib.Path(__file__).parent.parent; O = D/"out/3d"; W, H = 1080, 1920; sm = lambda x: (lambda u: u*u*(3 - 2*u))(min(1, max(0, x)))
# shot: [from beat, to beat, still, move (x, y, z metres from start to end), [[beat, clip, second, speed, focus x, zoom]...], light(b) -> {pass: weight}]
def ramp(b, a, d): return sm((b - a)/d)
def lamps(b, a):                     # stadium lamps catching: a flicker, then on
    x = b - a; return 0 if x < 0 else (.5 if x < .12 else .05 if x < .3 else .75 if x < .42 else .25 if x < .5 else min(1, .6 + x*.35))
REELS = {
"45-lights-on": dict(bpm=104, dir="lights45", json="stadium", pre="st", amb="amb", scr="scr", scale=.27, gain=.42, screen=1.0, bloom=.5, shots=[
  [0, 8, "a", ((0,0,0), (0,0,1.8)), [[0,"barca",1.0,.55,.5,1]], lambda b: dict(amb=.8)],
  [8, 16, "b", ((-.03,.01,0), (.01,0,.2)), [[8,"barca",12.6,.8,.5,1],[10.7,"barca",15.4,.9,.5,1],[13.4,"barca",16.6,1,.5,1]], lambda b: dict(amb=3.2, g=6)],
  [16, 21, "led", (1.0, 1.10), [[16,"barca",45.6,.7,.5,1]], None],
  [21, 27, "c", ((0,0,0), (0,.4,9)), [[21,"barca",76.6,1,.5,1],[24.4,"barca",12.6,.5,.5,1]], lambda b: dict(amb=4, g=8)],
  [27, 34, "a", ((0,0,.8), (0,0,2.4)), [[27,"qatar",410.7,.8,.5,1.1]], lambda b: dict(amb=.8)],
  [34, 41, "led", (1.0, 1.12), [[34,"qatar",476.9,.16,.55,1.0]], None],
  [41, 50, "c", ((0,.2,6), (0,.6,15)), [[41,"dallas",12.6,1,.5,1,.24]], lambda b: dict(amb=4*(1-ramp(b,42,1)), g=8-6*ramp(b,42,1), flood=lamps(b,42))],
  [50, 64.2, "b", ((.03,.01,0), (-.01,0,.2)), [[50,"dallas",16.0,.2,.6,1,.17]], lambda b: dict(flood=1)]]),
"46-the-empty-chair": dict(bpm=100, dir="room46", json="room", pre="rm", amb="sun", scr="tv", scale=1, gain=1.5, screen=1.05, bloom=.3, shots=[
  [0, 8, "a", ((.04,0,0), (0,0,.26)), [[0,"qatar",379.6,.8,.5,1.38]], lambda b: dict(sun=8)],
  [8, 13, "b", ((0,0,0), (0,0,.22)), [[8,"qatar",380.7,1,.5,1.38],[10.3,"qatar",385.0,.8,.5,1.38]], lambda b: dict(sun=8)],
  [13, 18, "c", ((0,0,0), (.03,0,.12)), [[13,"qatar",386.4,1,.5,1.38],[15.6,"qatar",389.0,.8,.5,1.38]], lambda b: dict(sun=8)],
  [18, 25, "b", ((-.05,.01,.05), (.03,0,.12)), [[18,"qatar",392.9,.9,.5,1.38],[20.6,"qatar",396.0,1,.5,1.38],[23,"qatar",398.4,.8,.5,1.38]], lambda b: dict(sun=8-4*ramp(b,18,4))],
  [25, 32, "d", ((-.03,0,0), (.02,0,.2)), [[25,"qatar",407.2,1,.5,1.38],[28.6,"qatar",411.4,.9,.5,1.38]], lambda b: dict(sun=4+4*ramp(b,28,1))],
  [32, 37, "c", ((.04,0,.12), (0,0,.02)), [[32,"qatar",415.6,1,.5,1.38],[34.6,"qatar",418.8,.8,.5,1.38]], lambda b: dict(sun=8-5*ramp(b,33,3))],
  [37, 44, "b", ((0,0,.18), (0,0,.34)), [[37,"qatar",444.0,.62,.5,1.38]], lambda b: dict(sun=3)],
  [44, 64.2, "a", ((0,0,.26), (.03,0,0)), [[44,"qatar",447.7,1,.5,1.38],[46.3,"qatar",465.2,.9,.5,1.38],[49.5,"qatar",476.0,.6,.5,1.38],[54,"qatar",485.2,.1,.5,1.38]], lambda b: dict(sun=3*(1-ramp(b,44,1.6)), open=.95*ramp(b,44,1.6))]])}
def main():
    R = REELS[sys.argv[1]]; out = D/"out/clips"/R["dir"]; out.mkdir(parents=True, exist_ok=True); info = json.loads((O/f"{R['json']}.json").read_text()); cache = {}
    def still(n):
        if n in cache: return cache[n]
        w, h = info[n]["size"]; ps = {p.stem.split("_")[2]: cv2.resize(cv2.imread(str(p), -1), (w, h), interpolation=cv2.INTER_CUBIC).clip(0).astype(np.float32) for p in O.glob(f"{R['pre']}_{n}_*.hdr")}; dp = np.load(O/f"{R['pre']}_{n}.npy"); dp = cv2.resize(cv2.erode(cv2.medianBlur(dp, 3), np.ones((5, 5))), (w, h), interpolation=cv2.INTER_LINEAR)
        if (R["pre"], n) == ("st", "a"): dp[:] = 10.                  # down the tunnel: a plain push in
        s = ps[R["scr"]]; m = np.zeros((h, w), np.float32); cv2.fillConvexPoly(m, (np.array(info[n]["quad"])*16).astype(np.int32), 1., cv2.LINE_AA, 4); on = s.mean(2)/max(1e-3, np.median(s.mean(2)[m > .5])); m = cv2.GaussianBlur(cv2.dilate(m, None), (0, 0), .8)*np.clip(on*1.05, 0, 1); room = s*(1 - m[..., None]); cache.clear(); cache[n] = (ps, dp, m[..., None], room, w, h, info[n]); return cache[n]
    def clip(shot, b):
        c = [c for c in shot[4] if b >= c[0] - 1e-6][-1]; f = (c[2] + (b - c[0])*60/R["bpm"]*c[3])*30; i = int(f); r = f - i; rd = lambda k: cv2.imread(str(D/f"out/clips/{c[1]}/{k:05d}.jpg")); a = rd(i)
        if c[3] < .85 and r > .05: n = rd(i + 1); a = cv2.addWeighted(a, 1 - r, n, r, 0) if n is not None and np.abs(a[::8, ::8].astype(int) - n[::8, ::8]).mean() < 25 else a
        return a, c
    def crop(a, asp, fx, z, fy=.5):
        h, w = a.shape[:2]; cw = min(w, h*asp)/z; ch = cw/asp; x = (w - cw)*fx; y = (h - ch)*fy; return cv2.getRectSubPix(a, (int(cw), int(ch)), (x + cw/2, y + ch/2))
    def tone(x): x = np.maximum(x, 0); x = x*(2.51*x + .03)/(x*(2.43*x + .59) + .14); return np.clip(x, 0, 1)**(1/2.2)
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); vig = 1 - .28*(((xx/W - .5)*1.5)**2 + ((yy/H - .5)*1.5)**2)[..., None]
    def frame(k):
        b = k/30*R["bpm"]/60; s = [s for s in R["shots"] if b >= s[0] - 1e-6][-1]; u = (b - s[0])/(s[1] - s[0]); a, c = clip(s, b)
        if s[2] == "led":            # close to the screen: the clip seen through its lamps
            z = s[3][0] + (s[3][1] - s[3][0])*u; im = cv2.resize(crop(a, W/H, c[4], c[5]*z), (W, H), interpolation=cv2.INTER_CUBIC).clip(0, 255); P = 9; sml = cv2.resize(im, (W//P, H//P + 1), interpolation=cv2.INTER_AREA); big = cv2.resize(sml, None, fx=P, fy=P, interpolation=cv2.INTER_NEAREST)[:H, :W].astype(np.float32)/255; dot = np.exp(-(((xx % P) - 4)**2 + ((yy % P) - 4)**2)/13)[..., None]; base = cv2.GaussianBlur(im, (0, 0), 1).astype(np.float32)/255
            o = (base*.62 + big*.50)**1.08*(.5 + .72*dot); o = o + .22*cv2.GaussianBlur(cv2.resize(o, (W//8, H//8)), (0, 0), 5).repeat(8, 0).repeat(8, 1); return (np.clip(o*vig, 0, 1)*255).astype(np.uint8)
        ps, dp, m, room, w, h, inf = still(s[2]); q = np.array(inf["quad"], np.float32); asp = 16/9 if R["pre"] == "st" else 4/3; fr = crop(a, asp, c[4], c[5], c[6] if len(c) > 6 else .5); fh, fw = fr.shape[:2]
        if R["pre"] == "rm": fr = cv2.resize(fr, (720, 540), interpolation=cv2.INTER_CUBIC); fr = (fr*(.90 + .10*np.sin(np.arange(540)*np.pi/1.5))[:, None, None]).clip(0, 255).astype(np.uint8); fh, fw = 540, 720
        M = cv2.getPerspectiveTransform(np.array([(0, fh), (fw, fh), (fw, 0), (0, 0)], np.float32), q); lin = (fr.astype(np.float32)/255)**2.2; scr = cv2.warpPerspective(lin, M, (w, h), flags=cv2.INTER_AREA, borderMode=cv2.BORDER_REPLICATE); tint = lin.mean((0, 1)); L = s[5](b); x = room*(tint*R["gain"]*2.2*L.pop("g", 1))[None, None]
        for p, wt in L.items():
            if wt > 0: x = x + ps[p]*(wt*(R["scale"] if p == "flood" else 1)) * (1 - m)
        x = x + scr*m*R["screen"]
        # camera move: look up each pixel of the new view in the still, using the depth
        d0, d1 = np.array(s[3], float); t = [float(v) for v in d0 + (d1 - d0)*u]; f = float(w/2/np.tan(np.radians(inf["hfov"]/2))); X = xx + (w - W)/2 - w/2; Y = yy + (h - H)/2 - h/2; mx, my = X.copy(), Y.copy()
        for _ in range(5): dd = cv2.remap(dp, mx + w/2, my + h/2, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE); zn = np.maximum(dd - t[2], .05); mx = (X*zn/f + t[0])*f/dd; my = (Y*zn/f - t[1])*f/dd
        o = cv2.remap(x, mx + w/2, my + h/2, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE); sm_ = cv2.resize(np.maximum(o - .35, 0), (W//8, H//8), interpolation=cv2.INTER_AREA); o = o + R["bloom"]*.35*cv2.resize(cv2.GaussianBlur(sm_, (0, 0), 6) + cv2.GaussianBlur(sm_, (0, 0), 18), (W, H)); o = tone(o*vig)*255 + np.random.default_rng(k).normal(0, 2.2, (H, W, 1)); return o.clip(0, 255).astype(np.uint8)
    if sys.argv[2] == "stills":
        ims = [cv2.resize(frame(round(float(b)*60/R["bpm"]*30)), (405, 720), interpolation=cv2.INTER_AREA) for b in sys.argv[4:]]; cv2.imwrite(sys.argv[3], np.hstack(ims)); return
    n = int(64.1*60/R["bpm"]*30) + 1; a, p = int(sys.argv[2]), int(sys.argv[3])
    for k in range(n*a//p, n*(a + 1)//p): cv2.imwrite(str(out/f"{k:05d}.jpg"), frame(k), [1, 95])
main()
