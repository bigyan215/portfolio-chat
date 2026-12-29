"""python3 three/stadium.py <shots> <scale> <spp>: an empty stadium at night, seats in blue and red. Passes: amb (moon), scr (the big screen, white), flood."""
import sys; sys.path.insert(0, __file__.rsplit("/", 1)[0]); from kit import *
shots, Z, SPP = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]); s = start(); rng = np.random.default_rng(5)
def ring(d, n):       # rounded rectangle around the pitch, d metres outside it
    t = np.linspace(0, 2*np.pi, n, endpoint=False); a, b, p = 34 + d, 52.5 + d, 3.6; c, q = np.cos(t), np.sin(t); return np.stack([a*np.sign(c)*np.abs(c)**(2/p), b*np.sign(q)*np.abs(q)**(2/p)], 1)
def even(d, step):
    r = ring(d, 1600); r = np.vstack([r, r[:1]]); L = np.r_[0, np.cumsum(np.hypot(*np.diff(r, axis=0).T))]; u = np.arange(0, L[-1], step); xy = np.stack([np.interp(u, L, r[:, i]) for i in (0, 1)], 1); g = np.stack([np.interp(u + .3, L, r[:, i]) for i in (0, 1)], 1) - xy; return xy, np.arctan2(g[:, 1], g[:, 0])
conc = mat("conc", "#4a4d55", .9, bump=(3, .3)); blue = mat("sb", "#123a9c", .38); red = mat("sr", "#a3122f", .38); dark = mat("dark", "#14161c", .8); white = mat("wh", "#e8ece8", .8)
sides = []; V, F = [], []; seats = {0: [[], []], 1: [[], []]}
for r in range(46):
    d = 8 + .82*r + (3.5 if r > 22 else 0); z = .9 + .43*r + .006*r*r + (2.6 if r > 22 else 0); a, b = ring(d, 240), ring(d + .84, 240); k = len(V); n = 240
    V += [(*p, z) for p in a] + [(*p, z) for p in b] + [(*p, z - (.5 if r != 23 else 3.2)) for p in a]
    for i in range(n):
        j = (i + 1) % n
        if r < 12 and a[i][1] < 0 and min(abs(a[i][0]), abs(a[j][0])) < 3.4: continue      # way in for the tunnel
        F += [(k+i, k+j, k+n+j, k+n+i), (k+2*n+i, k+2*n+j, k+j, k+i)]
    xy, an = even(d + .35, .56); ok = (np.arange(len(xy)) % 34 > 1) & ~((np.abs(xy[:, 0]) < 3.4) & (xy[:, 1] < 0) & (r < 9)); w = ((np.arange(len(xy))*.56/11).astype(int) % 2 == 0)
    if r in (7, 8, 38, 39): w[:] = r > 30
    for c in (0, 1): q = ok & (w == bool(c)); seats[c][0].append(np.c_[xy[q], np.full(q.sum(), z)]); seats[c][1].append(an[q])
obj("terrace", V, F, conc)
for c, m in ((0, blue), (1, red)):
    P = np.vstack(seats[c][0]); A = np.concatenate(seats[c][1]); out = np.stack([np.sin(A), -np.cos(A)], 1); boxes(f"s{c}", P + [0, 0, .40], (.46, .42, .07), m, A); boxes(f"b{c}", P + np.c_[out*.22, np.full(len(P), .66)], (.46, .06, .5), m, A)
# roof with a line of lamps, wall behind the last row
d = 8 + .82*46 + 3.5; H = 40; a, b, c = ring(d - 25, 240), ring(d + 3, 240), ring(d + 3, 240); V = [(*p, H + 1.5) for p in a] + [(*p, H + 5) for p in b] + [(*p, 20) for p in c]; n = 240; obj("roof", V, [(i, (i+1) % n, n+(i+1) % n, n+i) for i in range(n)] + [(n+i, n+(i+1) % n, 2*n+(i+1) % n, 2*n+i) for i in range(n)], dark)
lampm = mat("lamp", "#fff6e2", emit=1); xy, an = even(d - 25.6, 5.2); boxes("lamps", np.c_[xy, np.full(len(xy), H + .6)], (3.4, .5, 1.1), lampm, an)
floods = [area((x, y, H), (x*.12, y*.3, 0), 5, 52000, "#fff3dd") for x, y in xy[::8]]
# pitch, stripes and lines
gr = mat("grass", "#16381a", .9, bump=(60, .8, .03), noise=(9, "#204a20")); gr2 = mat("grass2", "#1e4a20", .9, bump=(60, .8, .03), noise=(9, "#2a5c28")); obj("apron", [(-70, -90, -.02), (70, -90, -.02), (70, 90, -.02), (-70, 90, -.02)], [(0, 1, 2, 3)], gr)
for i in range(20): y = -52.5 + i*5.25; obj("st", [(-34, y, 0), (34, y, 0), (34, y + 5.25, 0), (-34, y + 5.25, 0)], [(0, 1, 2, 3)], gr if i % 2 else gr2)
L = [((0, 0), (68, .12)), ((0, 52.5), (68, .12)), ((0, -52.5), (68, .12)), ((34, 0), (.12, 105)), ((-34, 0), (.12, 105))]
for e in (1, -1): L += [((0, e*36), (40.3, .12)), ((20.15, e*44.25), (.12, 16.5)), ((-20.15, e*44.25), (.12, 16.5)), ((0, e*47), (18.3, .12)), ((9.15, e*49.75), (.12, 5.5)), ((-9.15, e*49.75), (.12, 5.5))]
boxes("lines", [(*p, .008) for p, _ in L], [(*q, .012) for _, q in L], white); t = np.linspace(0, 2*np.pi, 97); obj("circle", [(q*np.cos(x), q*np.sin(x), .014) for x in t for q in (9.09, 9.21)], [(2*i, 2*i+1, 2*i+3, 2*i+2) for i in range(96)], white)
post = mat("post", "#f4f6f8", .3); netm = mat("net", "#dfe5ea", .8)
for e in (1, -1):
    boxes("goal", [(3.72, e*52.5, 1.22), (-3.72, e*52.5, 1.22), (0, e*52.5, 2.5)], [(.12, .12, 2.44), (.12, .12, 2.44), (7.56, .12, .12)], post); g = [(x, e*(52.5 + 2), 1.2, .012, .012, 2.4) for x in np.arange(-3.7, 3.71, .15)] + [(0, e*54.5, z, 7.4, .012, .012) for z in np.arange(0, 2.41, .15)]; g = np.array(g); boxes("net", g[:, :3], g[:, 3:], netm)
# the big screen above the far stand
SW, SH, SY, SZ = 44, 24.75, 74, 30; scr = mat("scr", "#ffffff", emit=1); C = [(-SW/2, SY, SZ - SH/2), (SW/2, SY, SZ - SH/2), (SW/2, SY, SZ + SH/2), (-SW/2, SY, SZ + SH/2)]; quad("screen", *C, scr); boxes("frame", [(0, SY + .8, SZ)], (SW + 1.6, 1.4, SH + 1.6), dark); boxes("rim", [(0, SY, SZ + SH/2 + .4), (0, SY, SZ - SH/2 - .4), (SW/2 + .4, SY, SZ), (-SW/2 - .4, SY, SZ)], [(SW + 1.6, .5, .8), (SW + 1.6, .5, .8), (.8, .5, SH + 1.6), (.8, .5, SH + 1.6)], dark)
sl = area((0, SY - .4, SZ), (0, 0, 0), SW, 0, "#ffffff", SH)
def tunnel():
    w = mat("tw", "#2a2d35", .55, bump=(2, .4)); y0, y1 = -88, -60.4; boxes("tun", [(-2.3, (y0+y1)/2, 2.5), (2.3, (y0+y1)/2, 2.5), (0, (y0+y1)/2, 5.1)], [(.5, y1-y0, 5.4), (.5, y1-y0, 5.4), (5, y1-y0, .5)], w); obj("tf", [(-2.2, y0, .01), (2.2, y0, .01), (2.2, y1 + 3, .01), (-2.2, y1 + 3, .01)], [(0, 1, 2, 3)], mat("tfl", "#1a1c22", .22, bump=(6, .15)))
def blades(cx, cy, rad, n):
    x, y = cx + rng.uniform(-rad, rad, n), cy + rng.uniform(-1, 3.5, n)*rad; h = rng.uniform(.018, .042, n); a = rng.uniform(0, 6.28, n); w = .0022; lean = rng.normal(0, .014, (n, 2)); v = np.empty((n, 3, 3)); v[:, 0] = np.c_[x - w*np.cos(a), y - w*np.sin(a), np.zeros(n)]; v[:, 1] = np.c_[x + w*np.cos(a), y + w*np.sin(a), np.zeros(n)]; v[:, 2] = np.c_[x + lean[:, 0], y + lean[:, 1], h]
    k = n//2; f = np.arange(3*k).reshape(-1, 3); obj("bl", v[:k].reshape(-1, 3), f, mat("b1", "#275c26", .5)); obj("bl2", v[k:2*k].reshape(-1, 3), f, mat("b2", "#35702c", .5))
info = {}
for sh in shots:
    if sh == "a": tunnel(); cam((0, -70.5, 1.7), (0, SY, 17.5), 34)
    if sh == "b": blades(0, -2.2, 3.4, 1000000); ball((.13, -4.35, .125), .11); cam((0, -6.4, .30), (0, SY, 12), 34, dof=2.06, f=9)
    if sh == "c": cam((13, -82, 27.5), (-1, 40, 7), 46)
    W, HH = 1188, 2112; s.render.resolution_x, s.render.resolution_y = W, HH; info[sh] = dict(size=[W, HH], quad=project(C, W, HH), hfov=math.degrees(s.camera.data.angle)); depth(f"st_{sh}")
    E = scr.node_tree.nodes["Principled BSDF"].inputs["Emission Strength"]; LE = lampm.node_tree.nodes["Principled BSDF"].inputs["Emission Strength"]
    def st(w, sc, fl): world("#27406f", w); E.default_value = sc; sl.data.energy = 0; LE.default_value = 26*fl; [setattr(f.data, "energy", 52000*fl) for f in floods]
    st(.10, 0, 0); render(f"st_{sh}_amb", W, HH, SPP, Z); st(0, 6, 0); render(f"st_{sh}_scr", W, HH, SPP, Z); st(0, 0, 1); render(f"st_{sh}_flood", W, HH, SPP, Z)
    j = OUT/"stadium.json"; old = json.loads(j.read_text()) if j.exists() else {}; j.write_text(json.dumps(old | info))
