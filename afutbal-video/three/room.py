"""python3 three/room.py <shots> <scale> <spp>: a living room with an old television. Passes: sun (through the shutters), tv (screen, white), open (shutters up)."""
import sys; sys.path.insert(0, __file__.rsplit("/", 1)[0]); from kit import *
shots, Z, SPP = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]); s = start(); s.cycles.max_bounces = 5
wall = mat("wall", "#c9b48f", .9, bump=(14, .25, .02), noise=(2.2, "#b79f78")); wood = mat("wood", "#4a2c18", .42, noise=(7, "#6b4325"), bump=(30, .1, .01)); cloth = mat("cloth", "#5b2f22", .95, bump=(160, .5, .01), noise=(6, "#6d3a29")); black = mat("blk", "#16171a", .35); white = mat("wh", "#eeece4", .7); sky = mat("sky", "#74aade", .85, bump=(200, .4, .005)); wcl = mat("wcl", "#f1f1ee", .85, bump=(200, .4, .005))
# room: x -2..2.2, back wall y=2, window on the left wall
obj("back", [(-2, 2, 0), (2.4, 2, 0), (2.4, 2, 2.9), (-2, 2, 2.9)], [(0, 1, 2, 3)], wall); obj("right", [(2.4, 2, 0), (2.4, -4, 0), (2.4, -4, 2.9), (2.4, 2, 2.9)], [(0, 1, 2, 3)], wall); obj("rear", [(-2, -4, 0), (2.4, -4, 0), (2.4, -4, 2.9), (-2, -4, 2.9)], [(0, 1, 2, 3)], wall); obj("ceil", [(-2, 2, 2.9), (2.4, 2, 2.9), (2.4, -4, 2.9), (-2, -4, 2.9)], [(0, 1, 2, 3)], white)
wy0, wy1, wz0, wz1 = -.9, .9, .9, 2.3; boxes("left", [(-2.06, -2.45, 1.45), (-2.06, 1.45, 1.45), (-2.06, 0, .45), (-2.06, 0, 2.6)], [(.12, 3.1, 2.9), (.12, 1.1, 2.9), (.12, 1.8, .9), (.12, 1.8, .6)], wall)
boxes("wf", [(-1.99, wy0, 1.6), (-1.99, wy1, 1.6), (-1.99, 0, wz0), (-1.99, 0, wz1), (-1.99, 0, 1.6)], [(.06, .07, 1.5), (.06, .07, 1.5), (.09, 1.95, .07), (.06, 1.95, .07), (.04, .05, 1.4)], white)
n = 26; slats = boxes("slats", [(-2.09, 0, wz0 + .03 + i*(wz1 - wz0)/n) for i in range(n)], (.012, 1.8, .043), wood)
for i in range(23): boxes("fl", [(-2 + .1 + i*.2, -1, -.01)], (.194, 6, .02), mat(f"f{i}", ["#6a4526", "#5c3a1f", "#72492a", "#54351d"][i*7 % 4], .3, noise=(5, "#4b2d17"), bump=(24, .12, .01)))
boxes("sub", [(.2, -1, -.04)], (4.6, 6.2, .03), wood)
boxes("skirt", [(.2, 1.985, .06)], (4.4, .03, .12), wood)
# rug
boxes("rug", [(.2, -.1 + (i - 2)*.36, .012) for i in range(5)], (2.5, .36, .02), mat("rug", "#7d2f2a", .98, bump=(220, .8, .01)))
# sideboard and television
boxes("side", [(.2, 1.66, .36)], (1.9, .5, .62), wood, bevel=.01); boxes("doors", [(-.42, 1.40, .36), (.2, 1.40, .36), (.82, 1.40, .36)], (.58, .02, .5), wood, bevel=.008); [cyl("knob", (x, 1.38, .4), .016, .03, mat("br", "#b08a3c", .3, 1.), rot=(math.pi/2, 0, 0)) for x in (-.2, .06, .62)]
TX, TZ, TW, TH, TY = .2, 1.055, .76, .57, 1.40; boxes("tv", [(TX, 1.68, TZ)], (.70, .5, .58), black, bevel=.05)
boxes("bez", [(TX, TY, TZ + TH/2 + .035), (TX, TY, TZ - TH/2 - .055), (TX - TW/2 - .035, TY, TZ - .01), (TX + TW/2 + .035, TY, TZ - .01)], [(TW + .14, .10, .07), (TW + .14, .10, .11), (.07, .10, TH + .14), (.07, .10, TH + .14)], black, bevel=.012); [cyl("btn", (TX + .2 + i*.05, TY - .055, TZ - TH/2 - .055), .012, .012, mat("gr", "#6a6d73", .4, .6), rot=(math.pi/2, 0, 0)) for i in range(4)]
G = 24; V = [(TX + (i/G - .5)*TW, TY - .012 - .028*(1 - (2*i/G - 1)**2)*(1 - (2*j/G - 1)**2), TZ + (j/G - .5)*TH) for j in range(G + 1) for i in range(G + 1)]; scr = mat("scr", "#ffffff", emit=1); obj("screen", V, [(j*(G+1)+i, j*(G+1)+i+1, (j+1)*(G+1)+i+1, (j+1)*(G+1)+i) for j in range(G) for i in range(G)], scr, True); C = [(TX - TW/2, TY - .012, TZ - TH/2), (TX + TW/2, TY - .012, TZ - TH/2), (TX + TW/2, TY - .012, TZ + TH/2), (TX - TW/2, TY - .012, TZ + TH/2)]
[cyl("ant", (TX + d*.12, 1.68, TZ + .52), .004, .5, mat("chr", "#c8ccd2", .2, 1.), rot=(0, d*.5, 0)) for d in (-1, 1)]
# sky and white scarf and a pennant on the wall, a shelf plant, frames with plain colour prints
def drape(x0, z0, w, h, y, k): 
    N, Mv = 60, 40; V = [(x0 + w*i/N, y - .02 - .018*math.sin(i*.55 + 1)*(.3 + j/Mv), z0 - h*j/Mv - .03*math.sin(math.pi*i/N)) for j in range(Mv + 1) for i in range(N + 1)]; F = [(j*(N+1)+i, j*(N+1)+i+1, (j+1)*(N+1)+i+1, (j+1)*(N+1)+i) for j in range(Mv) for i in range(N)]; o = obj("flag", V, F, sky, True); o.data.materials.append(wcl); o.data.polygons.foreach_set("material_index", [int((f // N) in range(Mv//3, Mv - Mv//3)) for f in range(len(F))]); o.modifiers.new("s", "SOLIDIFY").thickness = .004
drape(-.45, 2.42, 1.3, .78, 1.985, 0); [cyl("pin", (x, 1.95, 2.40), .012, .02, mat("p", "#b08a3c", .3, 1.), rot=(math.pi/2, 0, 0)) for x in (-.43, .83)]
for x, z, w, h, c in ((1.42, 1.75, .36, .46, "#7f8f6a"), (1.88, 1.62, .3, .3, "#a5553b"), (-1.05, 1.75, .34, .44, "#5f7f93")): boxes("fr", [(x, 1.975, z)], (w, .03, h), wood, bevel=.006); boxes("pa", [(x, 1.958, z)], (w - .06, .01, h - .06), white); boxes("pr", [(x, 1.952, z)], (w - .16, .008, h - .18), mat("c" + c, c, .8, noise=(5, "#d8cfae")))
pot = mat("pot", "#a4532f", .8); cyl("pot", (1.72, 1.55, .19), .12, .38, pot, .17); lf = mat("leaf", "#2c5a2a", .45); rg = np.random.default_rng(4)
for i in range(46):
    a = rg.uniform(0, 6.28); L = rg.uniform(.5, .95); t = rg.uniform(.25, .75); P = []
    for k in range(9): u = k/8; r = L*u*t; P += [(1.72 + math.cos(a)*r - math.sin(a)*q*.035*math.sin(math.pi*min(1, u + .06)), 1.55 + (math.sin(a)*r + math.cos(a)*q*.035*math.sin(math.pi*min(1, u + .06)))*.8, .38 + L*(u - .55*u*u*t*1.6)) for q in (-1, 1)]
    obj("lf", P, [(2*k, 2*k+1, 2*k+3, 2*k+2) for k in range(8)], lf, True)
# armchair, seen from behind, and a low table with mate, thermos
ax, ay = -.62, -1.15; boxes("ch", [(ax, ay, .30), (ax, ay - .36, .66), (ax - .42, ay, .46), (ax + .42, ay, .46), (ax, ay + .04, .50)], [(.8, .82, .26), (.92, .20, .78), (.17, .86, .44), (.17, .86, .44), (.62, .62, .16)], cloth, bevel=.055); boxes("lg", [(ax + a, ay + b, .08) for a in (-.36, .36) for b in (-.33, .33)], (.05, .05, .18), wood)
sc = [(ax - .30 + .22*i/20, ay - .47 - .012*math.sin(i), 1.065 - .52*j/20) for j in range(21) for i in range(21)]; o = obj("scarf", sc, [(j*21+i, j*21+i+1, (j+1)*21+i+1, (j+1)*21+i) for j in range(20) for i in range(20)], sky, True); o.data.materials.append(wcl); o.data.polygons.foreach_set("material_index", [int((f // 20)//3 % 2) for f in range(400)]); o.modifiers.new("s", "SOLIDIFY").thickness = .012
tx, ty = .75, -.55; cyl("top", (tx, ty, .42), .33, .03, wood, seg=64); cyl("st", (tx, ty, .21), .035, .4, wood); cyl("ft", (tx, ty, .02), .2, .03, wood); gourd = mat("gourd", "#5a3216", .35, noise=(12, "#7a4a22")); met = mat("met", "#cfd2d6", .22, 1.)
bpy.ops.mesh.primitive_uv_sphere_add(radius=.052, location=(tx - .1, ty - .08, .485), segments=40, ring_count=24); o = bpy.context.object; o.data.materials.append(gourd); o.data.shade_smooth(); cyl("rim", (tx - .1, ty - .08, .532), .034, .02, met); cyl("bomb", (tx - .075, ty - .08, .575), .004, .14, met, rot=(0, .35, 0)); cyl("yerba", (tx - .1, ty - .08, .541), .030, .004, mat("ye", "#5f6b2a", .95)); cyl("th", (tx + .1, ty + .04, .565), .045, .26, mat("tg", "#1f4a34", .3, .3)); cyl("th2", (tx + .1, ty + .04, .72), .034, .05, met)
ball((-.12, .62, .135), .11, rot=(.9, .3, .4))
sun = bpy.data.lights.new("sun", "SUN"); so = bpy.data.objects.new("sun", sun); bpy.context.collection.objects.link(so); so.rotation_euler = Vector((1.25, .62, -.95)).to_track_quat("-Z", "Y").to_euler(); sun.color = rgb("#ffdca6")[:3]; sun.angle = .01
win = area((-2.5, 0, 1.7), (0, .2, 1), 1.8, 0, "#dcebff", 1.4); fill = area((.4, -3.6, 2.6), (.2, 1, 1), 1.6, 0, "#ffe9c8"); E = scr.node_tree.nodes["Principled BSDF"].inputs["Emission Strength"]; info = {}
for sh in shots:
    if sh == "a": cam((.26, -3.35, 1.42), (.16, 1.4, 1.02), 40)
    if sh == "d": cam((.30, -2.55, 1.38), (.17, 1.4, 1.03), 40)
    if sh == "b": cam((.62, -1.0, 1.05), (.20, 1.4, 1.12), 33)
    if sh == "c": cam((.05, .30, 1.06), (.2, 1.4, 1.055), 44)
    W, HH = 1188, 2112; s.render.resolution_x, s.render.resolution_y = W, HH; info[sh] = dict(size=[W, HH], quad=project(C, W, HH), hfov=math.degrees(s.camera.data.angle)); depth(f"rm_{sh}")
    def st(su, tv, op): sun.energy = 9*max(su, op); E.default_value = tv; win.data.energy = 14*su + 190*op; fill.data.energy = 1.5*su + 14*op; slats.hide_render = op > 0
    st(1, 0, 0); render(f"rm_{sh}_sun", W, HH, SPP, Z); st(0, 3, 0); render(f"rm_{sh}_tv", W, HH, SPP, Z); st(0, 0, 1); render(f"rm_{sh}_open", W, HH, SPP, Z)
    j = OUT/"room.json"; old = json.loads(j.read_text()) if j.exists() else {}; j.write_text(json.dumps(old | info))
