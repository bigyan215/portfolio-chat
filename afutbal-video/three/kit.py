"""Blender kit (pip install bpy). Each light is rendered alone as a linear picture; three/comp.py mixes them, so screens can play footage and light the room."""
import bpy, math, sys, time, pathlib, json, numpy as np
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
OUT = pathlib.Path(__file__).parent.parent/"out/3d"; OUT.mkdir(parents=True, exist_ok=True)
def start():
    bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene; s.render.engine = "CYCLES"; c = s.cycles; c.use_denoising = True; c.max_bounces = 6; c.sample_clamp_indirect = 6; c.caustics_reflective = c.caustics_refractive = False
    s.render.use_persistent_data = True; s.view_settings.view_transform = "Raw"; s.render.image_settings.file_format = "HDR"; w = bpy.data.worlds.new("w"); s.world = w; w.use_nodes = True; return s
def rgb(h): h = h.lstrip("#"); v = [int(h[i:i+2], 16)/255 for i in (0, 2, 4)]; return tuple(((x+.055)/1.055)**2.4 if x > .04 else x/12.92 for x in v) + (1,)
def mat(name, col, rough=.7, metal=0., bump=None, noise=None, emit=0., spec=.4, coat=0., img=None):
    """noise=(scale, colour2): mottled colour. bump=(scale, strength)."""
    m = bpy.data.materials.new(name); m.use_nodes = True; n = m.node_tree.nodes; l = m.node_tree.links; b = n["Principled BSDF"]; c = rgb(col) if isinstance(col, str) else col
    b.inputs["Base Color"].default_value = c; b.inputs["Roughness"].default_value = rough; b.inputs["Metallic"].default_value = metal; b.inputs["Specular IOR Level"].default_value = spec; b.inputs["Coat Weight"].default_value = coat
    co = n.new("ShaderNodeTexCoord")
    if noise:
        t = n.new("ShaderNodeTexNoise"); t.inputs["Scale"].default_value = noise[0]; t.inputs["Detail"].default_value = 8; l.new(co.outputs["Object"], t.inputs["Vector"]); r = n.new("ShaderNodeValToRGB"); r.color_ramp.elements[0].position = .35; r.color_ramp.elements[1].position = .68
        r.color_ramp.elements[0].color = c; r.color_ramp.elements[1].color = rgb(noise[1]); l.new(t.outputs["Fac"], r.inputs["Fac"]); l.new(r.outputs["Color"], b.inputs["Base Color"])
    if img:
        t = n.new("ShaderNodeTexImage"); t.image = bpy.data.images.load(str(img)); l.new(t.outputs["Color"], b.inputs["Base Color"])
    if bump:
        t = n.new("ShaderNodeTexNoise"); t.inputs["Scale"].default_value = bump[0]; t.inputs["Detail"].default_value = 10; l.new(co.outputs["Object"], t.inputs["Vector"]); u = n.new("ShaderNodeBump"); u.inputs["Strength"].default_value = bump[1]; u.inputs["Distance"].default_value = bump[2] if len(bump) > 2 else .05; l.new(t.outputs["Fac"], u.inputs["Height"]); l.new(u.outputs["Normal"], b.inputs["Normal"])
    if emit: b.inputs["Emission Color"].default_value = c; b.inputs["Emission Strength"].default_value = emit
    return m
def obj(name, v, f, m=None, smooth=False, uv=None):
    me = bpy.data.meshes.new(name); me.from_pydata([tuple(map(float, p)) for p in v] if not isinstance(v, np.ndarray) else v.tolist(), [], f if isinstance(f, list) else f.tolist()); me.update(); o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o)
    if m: me.materials.append(m)
    if smooth: me.shade_smooth()
    if uv: a = me.uv_layers.new(); [setattr(a.data[i], "uv", uv[me.loops[i].vertex_index]) for i in range(len(me.loops))]
    return o
BOXF = np.array([(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)])
def boxes(name, c, size, m, rot=None, bevel=0):
    """many boxes in one mesh: centres (n,3), sizes (n,3) or (3,), rot = angle about z per box"""
    c = np.atleast_2d(np.asarray(c, float)); n = len(c); size = np.broadcast_to(np.asarray(size, float), (n, 3)); k = np.array([(x, y, z) for x in (-.5, .5) for y in (-.5, .5) for z in (-.5, .5)]); p = k[None]*size[:, None]
    if rot is not None: a = np.broadcast_to(rot, (n,)); x, y = p[..., 0].copy(), p[..., 1].copy(); p[..., 0] = x*np.cos(a)[:, None] - y*np.sin(a)[:, None]; p[..., 1] = x*np.sin(a)[:, None] + y*np.cos(a)[:, None]
    o = obj(name, (p + c[:, None]).reshape(-1, 3), (BOXF[None] + 8*np.arange(n)[:, None, None]).reshape(-1, 4), m)
    if bevel: b = o.modifiers.new("b", "BEVEL"); b.width = bevel; b.segments = 3
    return o
def quad(name, a, b, c, d, m): return obj(name, [a, b, c, d], [(0, 1, 2, 3)], m, uv=[(0, 0), (1, 0), (1, 1), (0, 1)])
def cyl(name, p, r, h, m, r2=None, seg=40, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cone_add(vertices=seg, radius1=r, radius2=r if r2 is None else r2, depth=h, location=p, rotation=rot); o = bpy.context.object; o.name = name; o.data.materials.append(m)
    for f in o.data.polygons: f.use_smooth = len(f.vertices) == 4
    return o
def ball(p, r=.11, white="#f3f3ee", dark="#15171c", seg=5, rot=(.3, .5, .2)):
    """classic football: 12 black patches, 20 white, puffed panels with seams"""
    import bmesh; bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=1, radius=1); bmesh.ops.bevel(bm, geom=list(bm.verts), offset=1/3*1.0515, offset_type="OFFSET", affect="VERTICES", segments=1)
    me = bpy.data.meshes.new("ball"); bm.to_mesh(me); bm.free(); V = [Vector(v.co) for v in me.vertices]; vs, fs, mi = [], [], []
    for f in me.polygons:
        c = sum((V[i] for i in f.vertices), Vector())/len(f.vertices); P = [V[i] for i in f.vertices]; n = len(P); N = seg*2
        for e in range(n):
            a, b = P[e], P[(e+1) % n]; base = len(vs); idx = {}
            for i in range(N + 1):
                for j in range(N + 1 - i):
                    q = c + (a - c)*(i/N) + (b - c)*(j/N); edge = (i + j)/N; q = q.normalized()*(1 - .035*max(0, (edge - .86)/.14)**2); idx[i, j] = len(vs); vs.append(tuple(q*r))
            for i in range(N):
                for j in range(N - i):
                    fs.append((idx[i, j], idx[i+1, j], idx[i, j+1])); mi.append(int(n == 5))
                    if i + j < N - 1: fs.append((idx[i+1, j], idx[i+1, j+1], idx[i, j+1])); mi.append(int(n == 5))
    o = obj("ball", vs, fs, mat("bw", white, .32, coat=.3, bump=(400, .08, .002))); o.data.materials.append(mat("bd", dark, .3, coat=.3)); o.data.polygons.foreach_set("material_index", mi); o.location = p; o.rotation_euler = rot
    w = o.modifiers.new("w", "WELD"); w.merge_threshold = r*1e-3; o.data.shade_smooth(); return o
def area(p, to, size, energy, col="#ffffff", sy=None):
    d = bpy.data.lights.new("a", "AREA"); d.energy = energy; d.color = rgb(col)[:3]; d.size = size
    if sy: d.shape = "RECTANGLE"; d.size_y = sy
    o = bpy.data.objects.new("a", d); bpy.context.collection.objects.link(o); o.location = p; o.rotation_euler = (Vector(to) - Vector(p)).to_track_quat("-Z", "Y").to_euler(); return o
def cam(p, to, hfov, dof=None, f=2.8, ortho=None):
    d = bpy.data.cameras.new("c"); o = bpy.data.objects.new("c", d); bpy.context.collection.objects.link(o); o.location = p; o.rotation_euler = (Vector(to) - Vector(p)).to_track_quat("-Z", "Y").to_euler(); d.sensor_fit = "HORIZONTAL"; d.angle = math.radians(hfov); d.clip_end = 2000
    if dof: d.dof.use_dof = True; d.dof.focus_distance = dof; d.dof.aperture_fstop = f
    bpy.context.scene.camera = o; return o
def project(pts, w, h):
    s = bpy.context.scene; bpy.context.view_layer.update(); return [[v.x*w, (1 - v.y)*h] for v in (world_to_camera_view(s, s.camera, Vector(p)) for p in pts)]
def render(name, w, h, spp, z=1.):
    s = bpy.context.scene; s.render.resolution_x, s.render.resolution_y = round(w*z), round(h*z); s.cycles.samples = spp; s.render.filepath = str(OUT/f"{name}.hdr"); t = time.time(); bpy.ops.render.render(write_still=True); print("R", name, round(time.time() - t, 1), flush=True)
def world(col, st): b = bpy.context.scene.world.node_tree.nodes["Background"]; b.inputs[0].default_value = rgb(col); b.inputs[1].default_value = st
def depth(name, gw=297, gh=528):
    """distance along the view for every grid point, by ray casting: lets comp.py move the camera inside a still"""
    s = bpy.context.scene; bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); c = s.camera; M = c.matrix_world; tx = math.tan(c.data.angle/2); ty = tx*gh/gw; o = M.translation; R = M.to_3x3(); D = np.full((gh, gw), 400., np.float32)
    for j in range(gh):
        for i in range(gw):
            d = Vector(((2*(i + .5)/gw - 1)*tx, (1 - 2*(j + .5)/gh)*ty, -1)); hit, loc, *_ = s.ray_cast(dg, o, (R @ d).normalized())
            if hit: D[j, i] = min(400, -(M.inverted_safe() @ loc).z)
    np.save(OUT/f"{name}.npy", D)
def text(name, body, p, size, m, rot=(math.pi/2, 0, 0), ext=.04, bevel=.006, align="CENTER", font=None):
    d = bpy.data.curves.new(name, "FONT"); d.body = body; d.size = size; d.extrude = ext; d.bevel_depth = bevel; d.bevel_resolution = 2; d.align_x = align
    if font: d.font = bpy.data.fonts.load(str(font))
    o = bpy.data.objects.new(name, d); bpy.context.collection.objects.link(o); o.location = p; o.rotation_euler = rot; d.materials.append(m); return o
