"""python3 three/roll.py <from> <to> <scale> <spp> [step]: a ball rolls up the pitch line past eight years, then into the net."""
import sys; sys.path.insert(0, __file__.rsplit("/", 1)[0]); from kit import *
A, B, Z, SPP = int(sys.argv[1]), int(sys.argv[2]), float(sys.argv[3]), int(sys.argv[4]); STEP = int(sys.argv[5]) if len(sys.argv) > 5 else 1
s = start(); rng = np.random.default_rng(7); D = pathlib.Path(__file__).parent.parent; FONT = D/"out/3d/mont.ttf"; c = s.cycles; c.max_bounces = 1; c.use_light_tree = False; c.use_adaptive_sampling = True; c.adaptive_threshold = .05
s.view_settings.view_transform = "AgX"; s.view_settings.look = "AgX - Medium High Contrast"; s.render.image_settings.file_format = "JPEG"; s.render.image_settings.quality = 95
BPM = 124; GAP = 4.0; T0 = 3.5; TB = 6.5      # a gate every 6.5 beats, 4 m apart
def ypos(b):                                     # metres rolled at a beat; a soft start, a shot at the end
    if b < T0: u = b/T0; return -GAP*.9*(1 - u) if u < 1 else 0
    y = (b - T0)/TB*GAP; e = T0 + 7*TB
    return y if b < e else 7*GAP + 1.8*(1 - math.exp(-(b - e)*.89))
gr = mat("g", "#2c5a1f", .9, bump=(70, .9, .03), noise=(6, "#3c7328")); gd = mat("g2", "#254f1b", .9, bump=(70, .9, .03), noise=(6, "#33661f"))
for i in range(-6, 24): y = i*2.0 - 1; obj("st", [(-40, y, 0), (40, y, 0), (40, y + 2, 0), (-40, y + 2, 0)], [(0, 1, 2, 3)], gr if i % 2 else gd)
def blades(n, wmax, y0, y1, m, col=None):
    x = rng.normal(0, wmax/2, n); y = rng.uniform(y0, y1, n); h = rng.uniform(.018, .040, n)*np.where(np.abs(x) < .03, .5, 1); a = rng.uniform(0, 6.28, n); w = .0026; l = rng.normal(0, .013, (n, 2)); v = np.empty((n, 3, 3)); v[:, 0] = np.c_[x - w*np.cos(a), y - w*np.sin(a), np.zeros(n)]; v[:, 1] = np.c_[x + w*np.cos(a), y + w*np.sin(a), np.zeros(n)]; v[:, 2] = np.c_[x + l[:, 0], y + l[:, 1], h]; obj("bl", v.reshape(-1, 3), np.arange(3*n).reshape(-1, 3), m)
blades(1100000, 1.5, -7, 33, mat("b1", "#3f8a2b", .5)); blades(1100000, 1.5, -7, 33, mat("b2", "#5fa53a", .5))
line = mat("ln", "#f0f2ea", .85); boxes("line", [(0, 13, .012)], (.11, 60, .012), line); n = 90000; x = rng.uniform(-.055, .055, n); y = rng.uniform(-7, 33, n); k = np.empty((n, 3, 3)); a = rng.uniform(0, 6.28, n); k[:, 0] = np.c_[x - .003*np.cos(a), y - .003*np.sin(a), np.full(n, .01)]; k[:, 1] = np.c_[x + .003*np.cos(a), y + .003*np.sin(a), np.full(n, .01)]; k[:, 2] = np.c_[x, y, rng.uniform(.022, .034, n)]; obj("lb", k.reshape(-1, 3), np.arange(3*n).reshape(-1, 3), line)
SK, WH, BL, RD, GO, GY = "#74aade", "#f4f4f0", "#1a3fa8", "#a8152f", "#e0b13a", "#3a3d44"
YEARS = [("19", "87", SK, WH), ("20", "00", BL, RD), ("20", "04", BL, RD), ("20", "09", BL, RD), ("20", "12", BL, RD), ("20", "16", GY, GY), ("20", "21", SK, WH)]
for i, (l, r, c1, c2) in enumerate(YEARS):
    for q, side, col in ((l, -1, c1), (r, 1, c2)): text("yr", q, (side*.25, i*GAP, .015), .74, mat(f"y{i}{side}", col, .28, coat=.6), rot=(math.pi/2, 0, -side*.10), ext=.075, bevel=.012, align="RIGHT" if side < 0 else "LEFT", font=FONT)
# goal at the end, 2022 in gold standing behind the net
gy = 7*GAP + 1.2; post = mat("post", "#f6f7f8", .3, coat=.4); GW, GH, GD = 1.5, .86, 1.0
boxes("goal", [(-GW, gy, GH/2), (GW, gy, GH/2), (0, gy, GH)], [(.07, .07, GH), (.07, .07, GH), (2*GW + .07, .07, .07)], post, bevel=.02); nt = mat("nt", "#e8ecef", .8); L = [(x, gy + GD, GH*.45, .008, .008, GH*.9) for x in np.arange(-GW, GW + .01, .1)] + [(0, gy + GD, z, 2*GW, .008, .008) for z in np.arange(.02, GH*.9, .1)] + [(e, gy + GD/2, z, .008, GD, .008) for e in (-GW, GW) for z in np.arange(.02, GH*.9, .1)] + [(e, gy + y, GH*.45, .008, .008, GH*.9) for e in (-GW, GW) for y in np.arange(.1, GD, .1)] + [(x, gy + GD/2, GH*.95, .008, GD, .008) for x in np.arange(-GW, GW + .01, .1)] + [(0, gy + y, GH*.95, 2*GW, .008, .008) for y in np.arange(.1, GD, .1)]; L = np.array(L); boxes("net", L[:, :3], L[:, 3:], nt)
text("yr", "2022", (0, gy + GD + .9, .015), 1.12, mat("gold", GO, .18, 1.), ext=.12, bevel=.016, font=FONT)
# stands far away, soft with depth of field
rgb2 = [mat("s0", "#8fa6bd", .9), mat("s1", "#5d6f88", .9)]
for r in range(26): boxes("stand", [(0, 58 + r*.9, .6 + r*.55)], (150, .9, .6), rgb2[(r//2) % 2])
for x in (-34, 34): boxes("mast", [(x*.55, 56, 9)], (.5, .5, 18), rgb2[1]); boxes("head", [(x*.55, 55.6, 18.5)], (5, .4, 3), mat("hd" + str(x), "#fff3d0", emit=4))
s.view_settings.exposure = .55
bl = ball((0, 0, .125), .115); bl.rotation_mode = "QUATERNION"; from mathutils import Quaternion; Q0 = Quaternion((.8, .3, .5, .2)).normalized()
sun = bpy.data.lights.new("sun", "SUN"); so = bpy.data.objects.new("sun", sun); bpy.context.collection.objects.link(so); so.rotation_euler = Vector((-.92, -.55, -.42)).to_track_quat("-Z", "Y").to_euler(); sun.energy = 5.2; sun.color = rgb("#ffd09a")[:3]; sun.angle = .012
nd = s.world.node_tree.nodes; lk = s.world.node_tree.links; tc = nd.new("ShaderNodeTexCoord"); sp = nd.new("ShaderNodeSeparateXYZ"); cr = nd.new("ShaderNodeValToRGB"); lk.new(tc.outputs["Generated"], sp.inputs[0]); lk.new(sp.outputs[2], cr.inputs[0]); lk.new(cr.outputs[0], nd["Background"].inputs[0]); e = cr.color_ramp.elements; e[0].color = rgb("#ffd9a6"); e[0].position = 0; e[1].color = rgb("#3f77b8"); e[1].position = .55; m = e.new(.16); m.color = rgb("#c9cfd2"); nd["Background"].inputs[1].default_value = .85
cm = cam((0, -3, .5), (0, 0, .3), 40, dof=2.2, f=5.6); s.render.resolution_x, s.render.resolution_y = round(1080*Z), round(1920*Z); c.samples = SPP; (OUT/"roll").mkdir(exist_ok=True)
for f in range(A, B, STEP):
    p = OUT/f"roll/{f:05d}.jpg"
    if p.exists() and Z > .5: continue
    b = f/24*BPM/60; y = ypos(b); bl.location = (0, y, .127); bl.rotation_quaternion = Quaternion((1, 0, 0), -y/.115) @ Q0
    e = max(0, min(1, (b - (T0 + 7*TB) + 1)/7)); e = e*e*(3 - 2*e); R = 2.15 + .75*e; yc = y - R; q = Vector((.62*math.sin(math.pi*yc/GAP)*(1 - e), yc, .44 + .28*e)); t = Vector((0, y + 1.6 + .2*e, .47 + .12*e)); cm.location = q; cm.rotation_euler = (t - q).to_track_quat("-Z", "Y").to_euler(); cm.data.dof.focus_distance = (Vector((0, y, .12)) - q).length + .25*(1 + 3*e); cm.data.dof.aperture_fstop = 2.8
    s.render.filepath = str(p); t = time.time(); bpy.ops.render.render(write_still=True); print("F", f, round(time.time() - t, 1), flush=True)
