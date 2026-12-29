"""Our own score for the biography: python3 music/own_bio.py -> out/bio/own.wav, then python3 bio/mix.py own. Follows the story: alone, warm, growing, pain, champion, goodbye."""
import json, subprocess, wave, numpy as np
from own import D, SR, T, MIN, MAJ, pluck, saw, keys, bassn, kit, flt, fftconvolve
p = json.loads(subprocess.check_output(["node", str(D.parent/"bio/plan.js")])); at = p["at"]; N = int(p["end"]*SR); B = .8; HIT = at["champion-0"] + 2.5; O = HIT % (4*B)
y = np.zeros((N + SR*4, 2)); dr = np.zeros_like(y); rng = np.random.default_rng(1987); ck = kit(rng); K = 57
def add(s, t, v, pan=0., to=None):
    to = y if to is None else to; i = int(t*SR); j = max(0, -i); i = max(0, i); s = s[j:len(to) - i + j]; to[i:i+len(s), 0] += s*v*(1 - max(0, pan)); to[i:i+len(s), 1] += s*v*(1 + min(0, pan))
def piano(m, d):
    t = T(d + 1.4); f = 440*2**((m - 69)/12); s = sum(np.sin(2*np.pi*f*k*(1 + .0004*k*k)*t + k)*np.exp(-t*(1.1 + .8*k))/k**1.6 for k in range(1, 8)); return s*np.minimum(1, t*180)*np.minimum(1, (d + 1.4 - t)*3)
# section: start, chords (steps of A minor), layers: a arpeggio, s strings, b bass, m tune, h heartbeat, d drums, x big drums
S = [(0, (0, 5, 2, 6), "a"), (at["rosario-0"], (5, 2, 6, 0), "asb"), (at["grandma-0"], (2, 6, 5, 2), "asm"), (at["newells-0"], (5, 6, 2, 0), "asbm"), (at["newells-3"], (0, 5, 0, 6), "a"), (at["napkin-0"], (5, 6, 0, 2), "asb"), (at["napkin-2"], (5, 6, 0, 2), "asbd"),
     (at["home-0"], (0, 5, 3, 0), "as"), (at["rise-0"], (5, 2, 6, 0), "asbdm"), (at["rise-3"], (5, 2, 6, 0), "asbdmx"), (at["pain-0"], (0, 3, 5, 4), "sh"), (at["pain-3"], (0, 5, 3, 4), "h"), (at["copa-0"], (0, 5, 2, 6), "asb"), (at["copa-2"], (5, 6, 0, 2), "asbd"), (at["qatar-0"], (3, 5, 0, 6), "asbdx"),
     (HIT, (5, 2, 6, 0), "asbdmx"), (at["miami-0"], (2, 6, 5, 2), "asb"), (at["last-0"], (5, 2, 6, 0), "asm"), (at["last-3"], (3, 5, 0, 6), "as"), (at["end-0"], (5, 6, 2, 2), "asbm")]
deg = lambda d: K + 12*(d//7) + MIN[d % 7]; TUNE = [(0, 9, 1.5), (1.5, 8, .5), (2, 7, 2), (4, 6, 1.5), (5.5, 7, .5), (6, 8, 2), (8, 11, 1.5), (9.5, 10, .5), (10, 9, 1), (11, 8, 1), (12, 7, 3.5)]
for bar in range(-1, int(p["end"]/(4*B)) + 1):
    t0 = O + bar*4*B; sec = [s for s in S if s[0] <= t0 + .8*B] or S[:1]; sec = sec[-1]; big = "x" in sec[2]; ly = sec[2]; c = sec[1][(bar - int((HIT - O)/(4*B) + .5)) % 4]
    if at["champion-0"] - .5 < t0 + 3.2 and t0 < HIT - .1: ly = "s"                      # hold the breath before the big moment
    if t0 > p["end"] - 7: c, ly = 2, "as"
    tri = [deg(c + i) for i in (0, 2, 4)]; tri = [m - 12 if m > 72 else m for m in tri]
    if "a" in ly:
        for i in range(8):
            if len(ly) == 1 and i % 2: continue
            m = tri[(0, 1, 2, 1, 2, 1, 2, 1)[i]] + (12 if i in (3, 4, 6) else 0); add(piano(m, B*.9), t0 + i*B/2 + rng.uniform(0, .012), .16*(1.15 if i == 0 else rng.uniform(.75, .95)), .25*(-1)**i)
    if "a" in ly or "h" in ly and bar % 2 == 0: add(piano(deg(c) - 12, B*3), t0, .20)
    if "s" in ly:
        for i, m in enumerate(tri + ([tri[0] + 12] if big else [])): add(saw(m, 4*B, 1.75, .7, 0), t0, .075 if big else .05, -.6); add(saw(m, 4*B, 1.75, .7, 1), t0, .075 if big else .05, .6)
    if "b" in ly: add(bassn(deg(c) - 24, 4*B, 1.1), t0, .22)
    if big: [add(saw(deg(c) - 12, B*.45, 1.4, .01), t0 + i*B/2, .10) for i in range(8)]
    if "h" in ly: [add(ck["X"], t0 + a*B, v, 0, dr) for a, v in ((0, .22), (.35, .13), (2, .22), (2.35, .13))]
    if "d" in ly:
        for i in range(8): add(ck["Q"], t0 + i*B/2, .07, .4, dr)
        [add(ck["K"], t0 + i*B, .32, 0, dr) for i in (0, 2)]; [add(ck["S"], t0 + i*B, .10 if not big else .17, 0, dr) for i in (1, 3)]
    if big: [add(ck["X"], t0 + a*B, v, q, dr) for a, v, q in ((0, .42, 0), (1.5, .24, -.3), (2.5, .28, .3), (3.5, .2, -.2), (3.75, .24, .2))]
    if "m" in ly:
        for o, dg, d in TUNE:
            if int(o//4) == (bar - int((HIT - O)/(4*B) + .5)) % 4:
                n = min(range(5, 14), key=lambda x: ((x - c) % 7 not in (0, 2, 4), abs(x - dg))) if o % 4 == 0 else dg; add(piano(deg(n) + 12, d*B), t0 + (o % 4)*B, .15 if big else .11, .1)
                if big: add(saw(deg(n), d*B, 1.5, .08), t0 + (o % 4)*B, .10)
add(ck["X"], HIT, .6, 0, dr); add(ck["Z"], HIT, .3, 0, dr); r = T(3.0); add(flt(rng.normal(size=len(r)), [700, 5000], "band", 1)*(r/3)**2.5, HIT - 3, .14)
ir = rng.normal(size=(int(SR*2.6), 2))*np.exp(-T(2.6)*2.2)[:, None]; ir = np.stack([flt(flt(ir[:, c], 4800), 220, "high") for c in (0, 1)], 1); ir /= np.sqrt((ir**2).sum(0))
z = y + .8*dr; w = np.stack([fftconvolve(z[:, c], ir[:, c])[:len(z)] for c in (0, 1)], 1); m = np.stack([flt(y[:, c] + dr[:, c] + .38*w[:, c], 35, "high") for c in (0, 1)], 1)[:N]
m = np.tanh(m*1.1/np.percentile(np.abs(m), 99.5)*.6); m *= .85/np.abs(m).max()
with wave.open(str(D.parent/"out/bio/own.wav"), "wb") as f: f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((m*32767).astype("<i2").tobytes())
