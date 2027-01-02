"""Our own music, so nobody else can have registered it: python3 music/own.py <id ...|all> -> music/own/<id>.wav
Every sound is synthesised here, nothing is sampled. Same tempo and length as the track in tracks.json; the drop lands on the reel's big moment.
A melody is written from the reel's own seed, so each reel has a different tune."""
import json, pathlib, sys, wave
from concurrent.futures import ProcessPoolExecutor
from functools import lru_cache
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
D = pathlib.Path(__file__).parent; SR = 48000
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
MIN, MAJ = (0, 2, 3, 5, 7, 8, 10), (0, 2, 4, 5, 7, 9, 11)
# reel: style, scale, key (MIDI root), drop beat, seed
SONG = {"01-13-touches": ("latin", MIN, 57, 41), "02-91-in-a-year": ("house", MIN, 55, 40), "03-eight-golden-balls": ("epic", MIN, 50, 37), "04-departure-board": ("synth", MIN, 52, 34),
 "05-clasico-race": ("phonk", MIN, 53, 43), "06-the-napkin": ("lofi", MAJ, 53, 41), "07-skyline": ("synth", MIN, 57, 25), "08-trophy-room": ("funk", MAJ, 55, 32), "09-heartbeat": ("epic", MIN, 48, 34),
 "10-quiz": ("house", MAJ, 58, 33), "11-the-final": ("epic", MIN, 52, 36), "12-road-to-1000": ("synth", MAJ, 54, 43), "13-one-photo": ("lofi", MAJ, 57, 44), "14-the-trophy": ("phonk", MIN, 50, 41),
 "15-five-world-cups": ("epic", MIN, 53, 42), "16-number-17": ("phonk", MIN, 55, 40), "17-92nd-minute": ("epic", MIN, 49, 43), "18-goal-18": ("house", MIN, 53, 20), "19-birthday": ("latin", MAJ, 55, 48),
 "20-three-in-a-row": ("house", MAJ, 52, 41), "21-treble": ("latin", MIN, 52, 38), "22-lost-the-first": ("synth", MIN, 50, 48), "23-wheres-the-ball": ("funk", MAJ, 53, 29), "24-a-or-b": ("phonk", MIN, 57, 47),
 "25-pause-it": ("house", MIN, 50, 40), "26-keep-one": ("phonk", MIN, 52, 35), "27-47-seconds": ("epic", MIN, 55, 40), "28-same-left-foot": ("latin", MAJ, 57, 29), "31-gift-list": ("funk", MAJ, 57, 48),
 "33-goal-600": ("synth", MIN, 55, 40), "34-hat-trick-recipe": ("latin", MIN, 55, 40), "35-next-stop-madrid": ("epic", MIN, 51, 47), "36-messi-on-trial": ("funk", MIN, 52, 48), "37-ten-stamps": ("latin", MAJ, 52, 32),
 "38-weather-forecast": ("funk", MAJ, 58, 40), "39-guess-the-hair": ("lofi", MAJ, 55, 31), "40-279-days": ("phonk", MIN, 51, 32), "41-every-dot": ("synth", MAJ, 57, 42),
 "42-one-small-push": ("epic", MAJ, 50, 40), "43-the-bill": ("funk", MIN, 55, 40), "44-going-up": ("house", MAJ, 55, 44),
 "45-lights-on": ("epic", MIN, 52, 42), "46-the-empty-chair": ("phonk", MIN, 50, 44), "47-one-line": ("synth", MAJ, 53, 50),
 "48-leo-stock": ("phonk", MIN, 53, 36), "49-photo-in-photo": ("epic", MAJ, 55, 47), "50-blind-ranking": ("funk", MAJ, 50, 40), "51-leaving-in-2026": ("latin", MAJ, 57, 46),
 "52-ten-to-midnight": ("house", MAJ, 53, 48), "53-leo-2026-recap": ("synth", MAJ, 50, 35), "54-end-credits": ("epic", MIN, 57, 48), "55-2016-vs-2026": ("phonk", MIN, 48, 43),
 "56-new-year-sky": ("synth", MAJ, 55, 44), "57-your-2027-results": ("house", MAJ, 50, 46),
 "58-leo-the-cartoon": ("synth", MAJ, 52, 43), "59-the-run": ("latin", MIN, 52, 38), "60-little-leo-big-leo": ("lofi", MAJ, 55, 44),
 "61-the-final": ("epic", MIN, 50, 48), "62-the-wall": ("synth", MIN, 53, 47),
 "63-cartoon-to-real": ("house", MAJ, 55, 37), "65-his-street": ("lofi", MAJ, 52, 44), "66-guess-the-country": ("latin", MAJ, 50, 42),
 "67-you-are-the-defender": ("funk", MIN, 52, 40), "68-locked-on-the-ball": ("phonk", MIN, 50, 45), "69-why-the-sky": ("epic", MAJ, 50, 51),
 "70-forty-two-pictures": ("synth", MIN, 52, 49), "71-one-against": ("phonk", MIN, 48, 40), "72-find-messi": ("latin", MIN, 52, 41), "73-three-lessons": ("funk", MAJ, 53, 46)}
NEW = {"42-one-small-push": 100., "43-the-bill": 112., "44-going-up": 118., "45-lights-on": 104., "46-the-empty-chair": 100., "47-one-line": 124., "48-leo-stock": 108., "49-photo-in-photo": 106., "50-blind-ranking": 104., "51-leaving-in-2026": 110., "52-ten-to-midnight": 120., "53-leo-2026-recap": 112., "54-end-credits": 104., "55-2016-vs-2026": 102., "56-new-year-sky": 108., "57-your-2027-results": 116., "58-leo-the-cartoon": 108., "59-the-run": 122., "60-little-leo-big-leo": 104., "61-the-final": 106., "62-the-wall": 112., "63-cartoon-to-real": 114., "65-his-street": 98., "66-guess-the-country": 116., "67-you-are-the-defender": 112., "68-locked-on-the-ball": 108., "69-why-the-sky": 98., "70-forty-two-pictures": 120., "71-one-against": 112., "72-find-messi": 106., "73-three-lessons": 104.}   # reels that never had a licensed track: tempo is ours to choose
PROG = {MIN: [(0,5,2,6),(0,3,5,4),(0,6,5,6),(5,6,0,0),(0,2,6,3),(0,5,3,4),(3,0,5,6),(0,4,5,3)], MAJ: [(0,4,5,3),(0,3,5,4),(5,3,0,4),(0,5,1,4),(3,4,0,5),(0,2,3,4),(3,0,4,5)]}
TR = json.loads((D / "tracks.json").read_text())
for k, v in NEW.items(): TR[k] = dict(title="Original music", file=f"own/{k}.wav", url="", bpm=v, start=0.0, seconds=round(64*60/v, 2), beat_confidence=None, credit="Music: original, AFutbal")
BPM = {k: (v["bpm"], v["seconds"]) for k, v in TR.items()}
T = lambda d: np.arange(int(SR * d)) / SR
def flt(x, f, kind="low", o=2): return sosfilt(butter(o, f, kind, fs=SR, output="sos"), x)
# ---- instruments (cached: a note is only built once)
@lru_cache(None)
def pluck(m, d, br=6., tail=5.):
    t = T(d + .35); f = hz(m); y = sum(np.sin(2*np.pi*f*k*(1 + c)*t + k*c*900) * np.exp(-t*(tail + br*k*.55)) / k**.9 for k in range(1, max(2, min(26, int(11000/f)))) for c in (0, .0035))
    return .5 * y * np.minimum(1, t*500) * np.minimum(1, (d + .35 - t)*20)
@lru_cache(None)
def saw(m, d, dark=1.35, att=.02, side=0):
    t = T(d + .15); f = hz(m); y = sum(np.sin(2*np.pi*f*k*(1 + c)*t + k*(i*2.1 + side*1.7)) / k**dark for k in range(1, max(2, min(30, int(9000/f)))) for i, c in enumerate((-.0045, 0, .005)))
    return .33 * y * np.minimum(1, t/att) * np.minimum(1, (d + .15 - t)*9)
@lru_cache(None)
def keys(m, d):                                     # electric piano
    t = T(d + .4); f = hz(m); return (np.sin(2*np.pi*f*t + 1.1*np.exp(-t*4)*np.sin(2*np.pi*f*t)) + .18*np.exp(-t*14)*np.sin(2*np.pi*f*7*t)) * np.exp(-t*1.7) * np.minimum(1, t*300) * np.minimum(1, (d + .4 - t)*6)
@lru_cache(None)
def cow(m, d):                                      # hollow metal bell
    t = T(.42); f = hz(m); sq = lambda q: sum(np.sin(2*np.pi*q*k*t)/k for k in (1, 3, 5, 7, 9) if q*k < 13000); return np.tanh(1.6*(sq(f) + .7*sq(f*1.4983))) * (.75*np.exp(-t*11) + .25*np.exp(-t*4)) * np.minimum(1, t*900) * np.minimum(1, (.42 - t)*30)
@lru_cache(None)
def string(m):                                      # plucked guitar string
    r = np.random.default_rng(m); n = int(SR/hz(m)); N = int(SR*1.1); b = np.convolve(r.uniform(-1, 1, n), np.ones(4)/4, "same"); o = np.zeros(N); o[:n] = b
    for i in range(n, N, n - 1):
        k = min(n - 1, N - i); s = o[i-n:i-n+k]; o[i:i+k] = .4975 * (s + np.r_[o[i-n-1] if i > n else 0, s[:-1]])
    return 1.5 * o * np.minimum(1, np.arange(N)/50)
@lru_cache(None)
def bassn(m, d, grit=1.6): t = T(d); f = hz(m); return np.tanh(grit*(np.sin(2*np.pi*f*t) + .45*np.sin(4*np.pi*f*t)*np.exp(-t*4) + .22*np.sin(6*np.pi*f*t)*np.exp(-t*7))) * np.minimum(1, t*250) * np.minimum(1, (d - t)*45)
@lru_cache(None)
def sub(m, d): t = T(d); f = hz(m); ph = 2*np.pi*(f*t + f*.9*(1 - np.exp(-t*32))/32*4); return np.tanh(2.3*np.sin(ph)) * np.minimum(1, t*400) * np.exp(-t*1.1) * np.minimum(1, (d - t)*25)
def kit(rng):
    n = lambda d: rng.normal(size=int(SR*d)); u = rng.uniform
    kf, kc = u(44, 52), u(26, 38); t = T(.34); K = np.sin(2*np.pi*(kf*t + 7.5*(1 - np.exp(-t*kc)))) * np.exp(-t*u(8, 12)) + .25*flt(n(.34), 3000, "high")*np.exp(-t*320)
    t = T(.24); sf = u(175, 210); S = .6*np.sin(2*np.pi*sf*t)*np.exp(-t*26) + .55*flt(n(.24), 1600, "high")*np.exp(-t*19)
    C = flt(n(.24), [900, 5200], "band")*(np.exp(-t*20) + .7*np.exp(-np.maximum(0, t - .012)*90)*(t > .012) + .6*np.exp(-np.maximum(0, t - .024)*90)*(t > .024))*.7
    t = T(.07); H = flt(n(.07), 7500, "high")*np.exp(-t*75); t = T(.3); O = flt(n(.3), 7000, "high")*np.exp(-t*13)*.8
    t = T(.9); X = np.sin(2*np.pi*(u(58, 70)*t + 4*(1 - np.exp(-t*16))))*np.exp(-t*5.5) + .25*flt(n(.9), 500)*np.exp(-t*12)
    t = T(.22); G = np.sin(2*np.pi*(u(210, 240)*t + 1.2*(1 - np.exp(-t*40))))*np.exp(-t*20); R = np.sin(2*np.pi*(1720)*t)*np.exp(-t*70) + .5*np.sin(2*np.pi*2310*t)*np.exp(-t*90)
    t = T(2.2); Z = flt(n(2.2), 4200, "high")*np.exp(-t*2.1)*.55; t = T(.08); Q = flt(n(.08), 5000, "high")*np.exp(-((t - .025)/.018)**2)
    return dict(K=K, S=S, C=C, H=H, O=O, X=X, G=G, R=R, Z=Z, Q=Q)
DR = {"house": dict(K="x...x...x...x...", C="....x.......x...", H="..x...x...x...x.", O="", Q="x.xxx.xxx.xxx.xx"), "phonk": dict(K="x.....x...x.....", S="....x.......x...", H="x.x.x.x.x.x.xxxx", O="......x.......x.", C="............x..."),
 "synth": dict(K="x...x...x...x...", S="....x.......x...", H="x.x.x.x.x.x.x.x.", O="..............x."), "funk": dict(K="x..x..x...x..x..", C="....x.......x...", H="x.xxx.xxx.xxx.xx", O="..x.......x....."),
 "epic": dict(K="x.....x.x.......", X="x..x..x.x..x.xxx", S="........x.......", H=""), "latin": dict(K="x...x...x...x...", G="..xx..x...xx..xx", R="x..x..x...x.x...", C="...x..x....x..x.", Q="x.x.x.x.x.x.x.x."),
 "lofi": dict(K="x.......x.x.....", S="....x.......x...", H="x.x.x.x.x.x.x.x.", Q="")}
VOL = dict(K=.62, S=.34, C=.30, H=.15, O=.13, X=.5, G=.26, R=.14, Z=.2, Q=.12)
RHY = [(0, 3, 6, 10, 12), (0, 4, 6, 8, 12, 14), (0, 2, 6, 8, 11, 14), (2, 4, 7, 10, 12), (0, 3, 6, 8, 11, 14), (0, 6, 8, 12), (0, 2, 4, 7, 10, 13), (0, 4, 7, 10, 14)]
def make(rid, bpm=None, seconds=None):
    style, sc, key, drop = SONG[rid]; b0, s0 = BPM.get(rid, (bpm, seconds)); B = 60/b0; N = round(s0*SR); rng = np.random.default_rng(1000 + int(rid[:2])*37); ck = kit(rng)
    prog = PROG[sc][int(rng.integers(len(PROG[sc])))]; deg = lambda d: key + 12*(d//7) + sc[d % 7]
    bus = {k: np.zeros((N + SR*3, 2)) for k in ("dr", "ba", "mu", "le")}
    def add(k, s, b, v, pan=0.):
        i = int(b*B*SR)
        if i < 0 or b >= 63.9: return
        y = bus[k]; s = s[:len(y) - i]; y[i:i+len(s), 0] += s*v*(1 - max(0, pan)); y[i:i+len(s), 1] += s*v*(1 + min(0, pan))
    lv = lambda b: 0 if b < 0 else 1 if b < 6 else 2 if b < drop - 4 else 1.5 if b < drop else 3 if b < 56 else .5
    # one four-bar tune: bars 1 and 3 share a rhythm, strong beats sit on the chord, bar 4 comes to rest
    ra, rb = (RHY[i] for i in rng.choice(len(RHY), 2, replace=False)); tune = []; cur = 7 + int(rng.integers(0, 4))
    for bar, r in enumerate((ra, rb, ra, (0, 3, 6))):
        c = prog[bar]
        for j, st in enumerate(r):
            step = int(rng.choice((-2, -1, -1, 1, 1, 2, 3))); cur += step; cur = cur - 3 if cur > 14 else cur + 3 if cur < 4 else cur
            if st % 8 == 0 or j == len(r) - 1:
                cur = min((x for x in range(3, 16) if (x - c) % 7 in (0, 2, 4)), key=lambda x: (abs(x - cur), x))
            nx = r[j+1] if j + 1 < len(r) else 16; tune.append((bar*4 + st/4, cur, (nx - st)/4))
    lead = dict(house=lambda m, d: pluck(m, d, 3., 3.5), phonk=cow, synth=lambda m, d: saw(m, d, 1.25), funk=lambda m, d: pluck(m, d, 7.), epic=lambda m, d: saw(m, d, 1.5, .05), latin=lambda m, d: string(m), lofi=keys)[style]
    up = dict(house=12, phonk=12, synth=12, funk=12, epic=12, latin=12, lofi=12)[style]; swing = .06 if style in ("lofi", "funk") else 0
    for q in range(-16, 256):
        # sixteenths, counted so that the drop is always beat 1 of a bar
        rel = q/4 - drop; b = q/4 + (swing if q % 2 else 0); s16 = (q - drop*4) % 16; bar = int(np.floor(rel/4)); c = prog[bar % 4]; L = lv(q/4)
        if q < 0 or L == 0: continue
        fill = drop - 2 <= q/4 < drop
        for nm, pat in DR[style].items():
            if not pat or pat[s16] != "x": continue
            on = {"K": L >= 2 or (L == 1 and s16 % 8 == 0), "X": L >= 1.5, "S": L >= 2, "C": L >= 2, "H": L >= 1, "O": L >= 3, "G": L >= 2, "R": L >= 1, "Q": L >= 2}[nm]
            if on and not (L == 1.5 and nm in "KSCO") and q/4 < 56: add("dr", ck[nm], b, VOL[nm]*rng.uniform(.85, 1.05)*(.8 if L < 2 else 1), dict(H=.25, O=-.3, G=.35, R=-.35, Q=.4).get(nm, 0))
        if fill: add("dr", ck["S"], b, .10 + .22*(q/4 - drop + 2)/2)
        ro = deg(c); lo = ro - 24 if ro - 24 >= 33 else ro - 12
        if lo > 45: lo -= 12
        if L >= 2 or L == 1.5 and s16 % 8 == 0:
            if style == "phonk" and s16 in (0, 6, 10): add("ba", sub(lo, B*(1.4 if s16 != 10 else 1.3)), b, .40)
            if style in ("house", "latin") and s16 % 4 == 2: add("ba", bassn(lo, B*.42), b, .30)
            if style == "latin" and s16 in (0, 11): add("ba", bassn(lo + (7 if s16 else 0), B*.5), b, .30)
            if style == "synth" and s16 % 2 == 0: add("ba", bassn(lo + (12 if s16 % 8 == 6 else 0), B*.40, 2.), b, .25)
            if style == "funk" and s16 in (0, 3, 6, 8, 11, 14): add("ba", bassn(lo + {3: 12, 11: 12, 14: 7}.get(s16, 0), B*(.55 if s16 in (0, 8) else .22), 2.), b, .30)
            if style == "epic" and s16 % 2 == 0: add("ba", saw(lo + 12, B*.34, 1.3, .008), b, .34 if s16 % 8 == 0 else .22)
            if style == "lofi" and s16 in (0, 7, 10): add("ba", bassn(lo, B*(1.4 if s16 == 0 else .6), 1.1), b, .32)
        tri = [deg(c + i) for i in (0, 2, 4)]; tri = [m + 12 if m < 55 else m - 12 if m > 71 else m for m in tri]
        if s16 == 0 and style in ("synth", "epic", "house", "phonk", "latin") and L >= 1:
            for m in tri: add("mu", saw(m, 4*B, 1.7, .25, 0), b, (.05 if L < 3 else .075), -.6); add("mu", saw(m, 4*B, 1.7, .25, 1), b, (.05 if L < 3 else .075), .6)
        if style == "house" and s16 in (0, 3, 6, 10, 13) and L >= 1: [add("mu", pluck(m, B*.4, 5.), b, .13 if L >= 2 else .09, .2*(i - 1)) for i, m in enumerate(tri)]
        if style == "funk" and s16 in (2, 5, 10, 13): [add("mu", pluck(m + 12, B*.18, 9., 9.), b, .15, .3*(i - 1)) for i, m in enumerate(tri)]
        if style == "funk" and s16 == 0: [add("mu", keys(m, 3.5*B), b, .12, .3*(i - 1)) for i, m in enumerate(tri)]
        if style == "lofi" and s16 in (0, 10): [add("mu", keys(m, B*(2.4 if s16 == 0 else 1.4)), b + .02*i, .17, .3*(i - 1)) for i, m in enumerate(tri + [deg(c + 6) if deg(c + 6) < 74 else deg(c + 6) - 12])]
        if style in ("synth", "epic") : add("mu", pluck(tri[(q*3) % 3 if style == "epic" else (0, 1, 2, 1)[q % 4]] + (12 if q % 8 > 3 else 0), B*.25, 6., 7.), b, .15 if L >= 2 else .12, .45*(-1)**q)
        if style == "latin" and s16 in (0, 3, 6, 8, 11, 14): [add("mu", string(m), b + .015*i, .16, -.25) for i, m in enumerate(tri)]
    for rep in range(-16, 16):
        for o, dg, d in tune:
            b = drop + rep*16 + o; L = lv(b)
            if b < 0 or L < 2 and not (L == 1 and style in ("phonk", "lofi")): continue
            if L == 2 and rep % 2 == 0 and b < 14 and style != "phonk": continue        # the tune holds back at first
            m = deg(dg) + up; m = m - 12 if m > 86 else m; v = dict(phonk=.26, epic=.17, synth=.16, latin=.34, lofi=.26).get(style, .24)*(1 if L == 3 else .75)
            s = lead(m, round(min(d, 1.5)*B*.92, 3)); add("le", s, b, v, .08)
            if L == 3 and style != "lofi": add("le", lead(m - 12, round(min(d, 1.5)*B*.92, 3)), b, v*.5, -.25)
            if L == 3: add("le", s, b + .75, v*.22, .6); add("le", s, b + 1.5, v*.1, -.6)
    t = T(4*B); n = rng.normal(size=len(t)); add("mu", sosfilt(butter(1, [900, 6000], "band", fs=SR, output="sos"), n)*(t/t[-1])**2.4, drop - 4, .22)   # riser into the drop
    for b, v in ((0, .7), (drop, 1), (56, .8)): add("dr", ck["X"], b, .55*v); add("dr", ck["Z"], b, .30*v, .1)
    fin = [deg(i) + 12 for i in (0, 2, 4)] if prog else []
    for i, m in enumerate(fin): add("mu", (keys if style in ("lofi", "funk") else lambda m, d: pluck(m, d, 2., 1.2))(m, 5*B), 56 + i*.02, .20, .3*(i - 1)); add("mu", saw(m - 12, 6*B, 1.8, .1), 56, .07, .5*(1 - i))
    for i in range(6): add("le", lead(fin[i % 3] + 12*(i // 3) - (12 if style == "phonk" else 0), .5*B), 57.5 + i*.5, .12, .4*(-1)**i)
    add("ba", bassn(deg(0) - 24 if deg(0) - 24 >= 33 else deg(0) - 12, 4*B, 1.2), 56, .3)
    # pump the harmony under the kick, small room on tune and chords
    pump = np.ones(N + SR*3)
    if style in ("house", "synth", "latin", "funk", "phonk"):
        for q in range(256):
            s16 = (q - drop*4) % 16
            if DR[style]["K"][s16] == "x" and lv(q/4) >= 2: i = int(q/4*B*SR); w = T(.26); pump[i:i+len(w)] = np.minimum(pump[i:i+len(w)], 1 - .5*(1 - w/.26)**1.5*np.minimum(1, w*300))
    ir = rng.normal(size=(int(SR*1.6), 2))*np.exp(-T(1.6)*(3.2 if style in ("epic", "synth") else 5.))[:, None]; ir = np.stack([flt(flt(ir[:, c], 5500), 250, "high") for c in (0, 1)], 1); ir /= np.sqrt((ir**2).sum(0))
    dry = bus["mu"]*pump[:, None] + bus["le"]*(.35 + .65*pump[:, None]); wet = np.stack([fftconvolve(dry[:, c], ir[:, c])[:len(dry)] for c in (0, 1)], 1)
    music = np.stack([flt(dry[:, c] + .32*wet[:, c], 110, "high") for c in (0, 1)], 1); y = bus["dr"] + bus["ba"]*(.55 + .45*pump[:, None]) + music*1.25
    y = np.stack([flt(y[:, c], 28, "high") for c in (0, 1)], 1)[:N]; r = np.sqrt(np.mean(y[int(drop*B*SR):int(56*B*SR)]**2)); y = np.tanh(y*.24/r*1.15); return y*.88/np.abs(y).max(), tune
def save(rid):
    y, tune = make(rid); (D / "own").mkdir(exist_ok=True)
    with wave.open(str(D / "own" / f"{rid}.wav"), "wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y*32767).astype("<i2").tobytes())
    return rid, SONG[rid][0], [t[1] for t in tune]
if __name__ == "__main__":
    ids = list(SONG) if sys.argv[1:] == ["all"] else sys.argv[1:]
    with ProcessPoolExecutor(4) as ex: r = list(ex.map(save, ids))
    assert len({tuple(x[2]) for x in r}) == len(r), "two reels share a tune"
    (D / "tracks.json").write_text(json.dumps(dict(sorted(TR.items())), indent=1))
    for x in r: print(*x[:2])
