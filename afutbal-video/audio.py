"""Original soundtrack, synthesised from the timings in reel.json (120 bpm). Nothing sampled."""
import json, sys, wave, pathlib
import numpy as np
R = json.loads((pathlib.Path(__file__).parent / "reel.json").read_text())
SR, D = 48000, R["duration"]
mix = np.zeros((SR * D, 2)); rng = np.random.default_rng(10)
T = lambda d: np.arange(int(SR * d)) / SR
def add(sig, at, vol, pan=0.0):
    i = int(at * SR); sig = sig[: len(mix) - i]
    mix[i:i+len(sig), 0] += sig * vol * (1 - max(0, pan)); mix[i:i+len(sig), 1] += sig * vol * (1 + min(0, pan))
def smooth(x, n): return np.convolve(x, np.ones(n) / n, "same")
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def kick(): t = T(.32); return np.sin(2*np.pi*(48*t + 9*(1-np.exp(-t*28)))) * np.exp(-t*11)
def hat(): t = T(.06); n = rng.normal(size=len(t)); return (n - smooth(n, 6)) * np.exp(-t*70)
def clap(): t = T(.2); n = rng.normal(size=len(t)); return (smooth(n, 3) - smooth(n, 30)) * np.exp(-t*22)
def bell(m): t = T(1.1); f = hz(m); return (np.sin(2*np.pi*f*t) + .35*np.sin(4*np.pi*f*t)*np.exp(-t*6) + .15*np.sin(2*np.pi*3.01*f*t)*np.exp(-t*12)) * np.exp(-t*4.5) * np.minimum(1, t*400)
def bass(m, d): t = T(d); f = hz(m); return np.tanh(1.8*np.sin(2*np.pi*f*t) + .5*np.sin(4*np.pi*f*t)) * np.minimum(1, t*200) * np.minimum(1, (d-t)*40)
def pad(ms, d):
    t = T(d); e = np.minimum(1, t/.25) * np.minimum(1, (d-t)/.3)
    return sum(np.sin(2*np.pi*hz(m)*t*k + p)/(h) for m in ms for k, p, h in ((1, 0, 1), (1.004, 1, 1), (2, 2, 3))) * e / len(ms)
def crowd(d, peak): # filtered noise swell
    t = T(d); n = rng.normal(size=len(t)); n = smooth(n, 18) - smooth(n, 120)
    return n * np.where(t < peak, (t/peak)**2, np.exp(-(t-peak)*1.1)) * (1 + .25*np.sin(2*np.pi*5.3*t)) * np.minimum(1, (d-t)*5)

chords = [(45, (57, 60, 64)), (41, (57, 60, 65)), (48, (55, 60, 64)), (43, (55, 59, 62))]  # Am F C G
for bar in range(D // 2):
    at = bar * 2; root, ch = chords[bar % 4]
    if at == 28: root, ch = chords[2]
    add(pad(ch, 2.2), at, .10)
    if at < 3 or at >= 28:
        add(kick(), at, .7); continue
    for b in range(4): add(kick(), at + b*.5, .75)
    for b in (1, 3): add(clap(), at + b*.5, .5)
    for e in range(8): add(hat(), at + e*.25 + (.125 if e % 2 else 0), .10, .3)
    for e in (0, .75, 1, 1.5): add(bass(root - 12 if root > 45 else root, .24), at + e, .20)
scale = [69, 72, 74, 76, 79]; goals = [g for s in R["scenes"] for g in s["goals"]]
for i, g in enumerate(goals):   # each goal climbs the scale
    add(bell(scale[i % 5] + 12 * (i // 10)), g, .26, .35 * (-1) ** i); add(kick(), g, .35)
for s in R["scenes"]:
    if "miss" in s:
        t = T(.45); add(np.sin(2*np.pi*(190*t - 130*t*t)) * np.exp(-t*7), s["miss"], .4)
    if s["goals"]: add(crowd(3, .35), s["goals"][-1] - .2, 1.6 if s.get("champion") else .7)
add(crowd(4, .5), R["payoff"]["start"] - .3, 1.3)
for i, m in enumerate((69, 72, 76, 81)): add(bell(m), R["cta"]["start"] + .15 + i*.125, .22)
mix[-int(.6*SR):] *= np.linspace(1, 0, int(.6*SR))[:, None]
mix = np.tanh(mix * 1.1); mix *= .89 / np.abs(mix).max()
with wave.open(sys.argv[1], "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype("<i2").tobytes())
