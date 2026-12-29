"""Downloads the chosen tracks and finds, for each, its exact tempo and the strongest 64-beat stretch.
Writes tracks.json. With ids (python3 music/pick.py 29-new-reel) it fetches and analyses only those and keeps the rest. All tracks: Kevin MacLeod (incompetech.com), CC BY 4.0, credit required."""
import json, subprocess, pathlib, urllib.parse, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
D = pathlib.Path(__file__).parent
PICK = {"01-13-touches": ("Latin Industries", 122), "02-91-in-a-year": ("Raving Energy", 122), "03-eight-golden-balls": ("Deadly Roulette", 104),
 "04-departure-board": ("Industrial Cinematic", 110), "05-clasico-race": ("Crunk Knight", 104), "06-the-napkin": ("Backbay Lounge", 120),
 "07-skyline": ("Ethernight Club", 117), "08-trophy-room": ("Funky Chunk", 115), "09-heartbeat": ("The Descent", 103),
 "10-quiz": ("Tech Live", 124), "11-the-final": ("Urban Gauntlet", 116), "12-road-to-1000": ("Miami Nights - Extended Theme", 105),
 "13-one-photo": ("Super Power Cool Dude", 110), "14-the-trophy": ("Killers", 105), "15-five-world-cups": ("Hiding Your Reality", 107),
 "16-number-17": ("The Complex", 104), "17-92nd-minute": ("Final Battle of the Dark Wizards", 112), "19-birthday": ("No Frills Comparsa", 115), "21-treble": ("Welcome to the Show", 124),
 "23-wheres-the-ball": ("Level Up", 114), "24-a-or-b": ("Exotic Battle", 124), "25-pause-it": ("Who Likes to Party", 117), "26-keep-one": ("Voltaic", 120), "28-same-left-foot": ("Beachfront Celebration", 120),
 "31-gift-list": ("Happy Alley", 112), "33-goal-600": ("Long Time Coming", 120), "34-hat-trick-recipe": ("Electro Cabello", 117), "35-next-stop-madrid": ("Iron Horse", 111), "36-messi-on-trial": ("Spy Groove", 115), "37-ten-stamps": ("Loopster", 108), "38-weather-forecast": ("Radio Martini", 118), "39-guess-the-hair": ("Hand Trolley", 105), "40-279-days": ("Cognitive Dissonance", 120), "41-every-dot": ("Newer Wave", 110)}
# Supplied by the page owner (commercial song, not Creative Commons): headlights.mp3 at 100 bpm, drops at 52.29 and 109.89 s.
OWN = {"18-goal-18": 95.49, "20-three-in-a-row": 37.89, "22-lost-the-first": 117.09, "27-47-seconds": 85.89}
SR = 22050; HOP = 256
def one(kv):
    rid, (title, bpm) = kv; f = D / (rid + ".mp3")
    url = "https://incompetech.com/music/royalty-free/mp3-royaltyfree/" + urllib.parse.quote(title) + ".mp3"
    if not f.exists(): subprocess.run(["curl", "-sSf", "-m", "90", "-o", str(f), url], check=True)
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(f), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(raw, np.float32); n = len(x) // HOP - 8
    fr = np.lib.stride_tricks.sliding_window_view(x, 1024)[::HOP][:n] * np.hanning(1024)
    S = np.log1p(30 * np.abs(np.fft.rfft(fr, axis=1))); d = np.maximum(0, np.diff(S, axis=0, prepend=S[:1]))
    on = d.sum(1); on -= np.convolve(on, np.ones(87) / 87, "same"); on = np.maximum(on, 0); low = d[:, :8].sum(1)
    t = np.arange(n) * HOP / SR + 512 / SR
    # exact tempo: strongest Fourier component of the onset curve within 2% of the catalogue figure
    c = np.arange(bpm * .98, bpm * 1.02, .02); mag = [abs(np.sum(on * np.exp(-2j * np.pi * t * b / 60))) for b in c]
    b = float(c[int(np.argmax(mag))]); ph = np.angle(np.sum(on * np.exp(-2j * np.pi * t * b / 60))); beat = 60 / b
    first = (-ph / (2 * np.pi) % 1) * beat
    # bar phase: the beat of four with the most bass attack
    tb = np.arange(first, len(x) / SR - 1, beat); lo = np.array([low[(t > q - .05) & (t < q + .08)].max(initial=0) for q in tb])
    p = int(np.argmax([lo[k::4].mean() for k in range(4)])); bars = tb[p::4]
    rms = np.array([np.sqrt(np.mean(x[int(q * SR):int((q + 4 * beat) * SR)] ** 2) + 1e-12) for q in bars])
    best = max((k for k in range(max(1, len(bars) - 16))), key=lambda k: rms[k:k + 16].mean() + .6 * rms[k] - .3 * rms[k:k + 16].std() - 2 * max(0, .25 * rms.mean() - rms[k:k + 16].min()))
    conf = max(mag) / np.median(mag)
    return rid, dict(title=title, file=f.name, url=url, bpm=round(b, 3), start=round(float(bars[best]), 3), seconds=round(64 * beat, 2), beat_confidence=round(float(conf), 1),
        credit=f'"{title}" Kevin MacLeod (incompetech.com). Licensed under Creative Commons: By Attribution 4.0. https://creativecommons.org/licenses/by/4.0/')
ids = sys.argv[1:]; known = json.loads((D / "tracks.json").read_text()) if ids else {}
lost = [i for i in ids if i not in PICK and i not in OWN]
if lost: sys.exit(f"not in PICK: {lost}")
with ThreadPoolExecutor(4) as ex: r = known | dict(ex.map(one, [(k, v) for k, v in PICK.items() if not ids or k in ids]))
for k, s in OWN.items():
    r[k] = dict(title="Headlights", file="headlights.mp3", url="", bpm=100.0, start=s, seconds=38.4, beat_confidence=None, credit="Alok & Alan Walker, Headlights (feat. KIDDO)")
r = dict(sorted(r.items()))
(D / "tracks.json").write_text(json.dumps(r, indent=1))
for k, v in r.items(): print(k, v["title"], v["bpm"], "start", v["start"], "len", v["seconds"], "conf", v["beat_confidence"])
