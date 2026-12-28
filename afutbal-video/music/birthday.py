"""Light birthday music for the birthday reels: an original arrangement of "Happy Birthday to You" (melody published 1893, public domain).
Everything is synthesised here, nothing sampled. Run after pick.py: python3 music/birthday.py
Bars of three from beat 0; the last line, "happy birthday to you", starts on beat 48, where each reel has its big moment."""
import json, pathlib, subprocess, wave
import numpy as np
D = pathlib.Path(__file__).parent; SR = 48000; rng = np.random.default_rng(40)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
# (beat within the verse, semitones above the key note, length); beat 0 is the first downbeat, so pick-ups are negative
MEL = [(-1,-5,.75),(-.25,-5,.25),(0,-3,1),(1,-5,1),(2,0,1),(3,-1,2),(5,-5,.75),(5.75,-5,.25),(6,-3,1),(7,-5,1),(8,2,1),(9,0,2),
       (11,-5,.75),(11.75,-5,.25),(12,7,1),(13,4,1),(14,0,1),(15,-1,1),(16,-3,1),(17,5,.75),(17.75,5,.25),(18,4,1),(19,0,1),(20,2,1),(21,0,3)]
I, IV, V = (0, 4, 7), (5, 9, 12), (-5, -1, 2)
CH = [I, V, V, I, I, IV, None, I]        # bar 7 is I, I, V
def bell(m, d, v):                       # music box tine
    t = np.arange(int(SR * max(1.8, d))) / SR; f = hz(m)
    return v * (np.sin(2*np.pi*f*t)*np.exp(-t*2.6) + .32*np.sin(2*np.pi*2.0*f*t)*np.exp(-t*4.5) + .22*np.sin(2*np.pi*5.4*f*t)*np.exp(-t*16)) * np.minimum(1, t*900)
def felt(m, d, v):                       # soft piano
    t = np.arange(int(SR * max(1.6, d + .9))) / SR; f = hz(m); y = 0
    for k in range(1, 7): y = y + np.sin(2*np.pi*f*k*(1+.0004*k*k)*t + k) * np.exp(-t*(1.5+.9*k)) / k**1.7
    return v * y * np.minimum(1, t*160) * np.where(t > d, np.exp(-(t-d)*14), 1)   # damped when the key is released
def pluck(m, v):                         # ukulele string (Karplus-Strong)
    n = int(SR / hz(m)); N = int(SR * 1.1); b = np.convolve(rng.uniform(-1, 1, n), np.ones(6)/6, "same"); o = np.zeros(N); o[:n] = b
    for i in range(n, N, n - 1):
        k = min(n - 1, N - i); seg = o[i-n:i-n+k]; o[i:i+k] = .993 * .5 * (seg + np.r_[o[i-n-1] if i > n else 0, seg[:-1]])
    return v * o * np.minimum(1, np.arange(N)/60)
def bass(m, d, v): t = np.arange(int(SR*d)) / SR; f = hz(m); return v * (np.sin(2*np.pi*f*t) + .25*np.sin(4*np.pi*f*t)) * np.minimum(1, t*70) * np.exp(-t*1.4) * np.minimum(1, (d-t)*14)
def pad(ms, d, v):
    t = np.arange(int(SR*d)) / SR; e = np.minimum(1, t/.5) * np.minimum(1, (d-t)/.5)
    return v * e * sum(np.sin(2*np.pi*hz(m)*r*t + m) for m in ms for r in (1, 1.003)) / len(ms)
def shaker(v): t = np.arange(int(SR*.07)) / SR; c = rng.normal(size=len(t)); return v * (c - np.convolve(c, np.ones(5)/5, "same")) * np.exp(-((t-.02)/.016)**2)
def make(bpm, key, lead, first=6, start=0.0, beats=64):
    """The whole song twice from beat `first`, or only from beat `start` on."""
    B = 60 / bpm; y = np.zeros((int((beats * B + 3) * SR), 2))
    def add(s, b, pan=0):
        if b < start: return
        i = int(b * B * SR); s = s[:len(y)-i]; y[i:i+len(s), 0] += s * (1 - max(0, pan)); y[i:i+len(s), 1] += s * (1 + min(0, pan))
    for v in (0, 1):
        for b, m, d in MEL:
            at = first + 24*v + b; add(lead(key + 12 + m, d*B, .30 if lead is bell else .36), at)
            if v: add(bell(key + 24 + m, d*B, .07), at, .35)
    for b, m, d in MEL[-6:]: add(bell(key + 24 + m, d*B, .16), 54 + b - 18, -.2)     # the last line once more, high and quiet
    for bar in range(21):
        b = bar * 3; c = I if b < first or b >= 54 + 6 else CH[(bar - first//3) % 8] if b < 54 else (None, I)[(bar - 18) % 2]
        full = b >= first + 24
        for k in range(3):
            ch = (V if k == 2 else I) if c is None else c
            if k == 0 or (c is None and k == 2): add(bass(key - 12 + ch[0] - (12 if key + ch[0] > 66 else 0), B * (2.4 if k == 0 and c else 1), .20), b + k)
            if b < 60 and k: [add(pluck(key + n, .15), b + k + .025*j, -.3) for j, n in enumerate(ch)]
            if full and b < 57: add(shaker(.09), b + k + .5, .4); add(shaker(.05), b + k, .4)
        if b < first: [add(bell(key + 12 + n, 1, .13), b + j*.5, .25) for j, n in enumerate((0, 4, 7, 12, 7, 4)) if b + j*.5 < first - 1]
        if full or start: add(pad([key + n for n in (c or I)], 3*B + .4, .045), b)
    [add(bell(key + 12 + n, 2, .16), 60 + j*.25) for j, n in enumerate((0, 4, 7, 12))]
    ir = rng.normal(size=(int(SR*1.5), 2)) * np.exp(-np.arange(int(SR*1.5))/SR*4.2)[:, None]; n = len(y) + len(ir)   # small room
    wet = np.stack([np.fft.irfft(np.fft.rfft(y[:, c], n) * np.fft.rfft(ir[:, c], n), n)[:len(y)] for c in (0, 1)], 1)
    wet *= .22 * np.sqrt(np.mean(y**2)) / np.sqrt(np.mean(wet**2)); return (y + wet)[:int(beats * B * SR)]
def save(name, y):
    y = y / np.abs(y).max() * .85
    with wave.open(str(D / name), "wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y * 32767).astype("<i2").tobytes())
T = json.loads((D / "tracks.json").read_text()); tune = 'Music: "Happy Birthday to You" (public domain), arranged by AFutbal'
for rid, bpm, key, lead in (("30-forty-candles", 120, 65, bell), ("32-photo-album", 112, 62, felt)):
    save(f"birthday-{rid[:2]}.wav", make(bpm, key, lead)); T[rid] = dict(title="Happy Birthday to You (AFutbal arrangement)", file=f"birthday-{rid[:2]}.wav", url="", bpm=float(bpm), start=0.0, seconds=round(64*60/bpm, 2), beat_confidence=None, credit=tune)
# the gift list keeps its own track until the last box opens, then the song's last line takes over
rid = "31-gift-list"; m = T[rid]; src = m.get("base") or {k: m[k] for k in ("file", "start", "bpm", "seconds")}; B = 60 / src["bpm"]; n = int(64 * B * SR)
a = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-ss", str(src["start"]), "-t", str(64*B), "-i", str(D / src["file"]), "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2)[:n]
a = np.pad(a, ((0, n - len(a)), (0, 0))) * np.clip((47.3 - np.arange(n)/SR/B) / 1.3, 0, 1)[:, None]; b = make(src["bpm"], 65, bell, start=47.0)[:n]; b = np.pad(b, ((0, n - len(b)), (0, 0)))
r = lambda x: np.sqrt(np.mean(x[np.abs(x).max(1) > 1e-3] ** 2)); save("birthday-31.wav", a / r(a) * .15 + b / r(b) * .13)
T[rid] = {**m, "base": src, "file": "birthday-31.wav", "start": 0.0, "credit": m["credit"].split(" + ")[0] + " + " + tune}
(D / "tracks.json").write_text(json.dumps(dict(sorted(T.items())), indent=1))
