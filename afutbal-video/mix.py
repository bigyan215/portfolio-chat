"""python3 mix.py <id> <hits.json> <out.wav>: the licensed track cut to 64 beats, plus light original effects on the story beats."""
import json, subprocess, sys, wave, pathlib
import numpy as np
D = pathlib.Path(__file__).parent; rid, hits, out = sys.argv[1:4]; own = sys.argv[4:]   # 4th argument: our own track from music/own.py instead of the licensed one
m = json.loads((D / "music/tracks.json").read_text())[rid]; SR = 48000; N = int(m["seconds"] * SR); beat = 60 / m["bpm"]
raw = subprocess.run(["ffmpeg", "-v", "error", *([] if own else ["-ss", str(m["start"])]), "-t", str(m["seconds"]), "-i", own[0] if own else str(D / "music" / m["file"]), "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
x = np.frombuffer(raw, np.float32).reshape(-1, 2)[:N].astype(float); x = np.pad(x, ((0, N - len(x)), (0, 0)))
x *= .17 / np.sqrt(np.mean(x ** 2)); fx = np.zeros((N, 2)); duck = np.ones(N); rng = np.random.default_rng(10)
T = lambda d: np.arange(int(SR * d)) / SR
sm = lambda v, n: np.convolve(v, np.ones(n) / n, "same"); noise = lambda t: rng.normal(size=len(t))
def boom(): t = T(.55); return np.sin(2*np.pi*(46*t + 7*(1-np.exp(-t*24)))) * np.exp(-t*7)
def sfx(k):
    if k == "goal":
        t = T(2.4); c = noise(t); c = sm(c, 14) - sm(c, 110); c *= np.where(t < .22, (t/.22)**2, np.exp(-(t-.22)*1.7)) * (1+.25*np.sin(2*np.pi*5.1*t)); b = boom(); c[:len(b)] += .5*b; return c*.8
    if k == "touch": t = T(.13); return (np.sin(2*np.pi*(150*t+3*(1-np.exp(-t*60))))*.8 + .25*sm(noise(t), 5)) * np.exp(-t*34) * .5
    if k == "tick": t = T(.05); return np.sin(2*np.pi*1900*t) * np.exp(-t*110) * .16
    if k == "flap": t = T(1.5); c = noise(t); return (c-sm(c, 5)) * (np.sin(2*np.pi*17*t) > .75) * np.exp(-t*1.6) * .14
    if k == "write": t = T(1.6); c = noise(t); return (sm(c, 3)-sm(c, 12)) * (.5+.5*np.sin(2*np.pi*6.5*t))**2 * np.minimum(1, (1.6-t)*4) * .14
    if k == "thud": return boom() * .55
    if k == "flat": t = T(2.6); return np.sin(2*np.pi*880*t) * np.minimum(1, t*60) * np.minimum(1, (2.6-t)*3) * .07
    if k == "whoosh": t = T(.7); c = noise(t); return (sm(c, 6)-sm(c, 60)) * np.exp(-((t-.35)/.13)**2) * .5
    raise KeyError(k)
for b, k in json.loads(pathlib.Path(hits).read_text()):
    i = int(max(0, b*beat - (.35 if k == "whoosh" else 0)) * SR)
    if i >= N: continue
    s = sfx(k)[:N-i]; fx[i:i+len(s)] += s[:, None] * .42
    if k in ("goal", "flat"): t = np.arange(min(N-i, int(SR*(2.2 if k == "flat" else .7)))) / SR; dep = .6 if k == "flat" else .28; duck[i:i+len(t)] = np.minimum(duck[i:i+len(t)], 1 - dep * np.minimum(1, t*30) * (1 - t/t[-1]))
y = x * duck[:, None] + fx; y[:int(.01*SR)] *= np.linspace(0, 1, int(.01*SR))[:, None]; f = int(1.4*SR); y[-f:] *= np.linspace(1, 0, f)[:, None] ** 1.5
y = np.tanh(y * 1.15); y *= .84 / np.abs(y).max()
with wave.open(out, "wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y * 32767).astype("<i2").tobytes())
