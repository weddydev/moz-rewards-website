"""Moz Rewards shape studio. Path-traced gold, pearl and glass with Blender (free).
   pip install bpy    then    python studio.py ingot-full --size 2048 --samples 160 --out ../out
   Or with the Blender app:   blender -b -P studio.py -- ingot-full --size 2048
   One light rig and four materials for every shape, so the whole library looks like one family."""
import bpy, bmesh, math, sys, argparse, os
from mathutils import Vector, Matrix, noise
pi, tau, sin, cos = math.pi, math.tau, math.sin, math.cos

# ---------- colours and materials ----------
def lin(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return (*[x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c], 1)

def mat(name, **k):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    for key, v in k.items(): b.inputs[key.replace('_', ' ')].default_value = v
    return m

def bump(m, scale=(1, 1, 1), strength=.05, detail=6, noise_scale=8, dist=.02):
    """Very fine surface variation: what separates a real object from a plastic one."""
    t = m.node_tree; n = t.nodes; b = next(x for x in n if x.type == 'BSDF_PRINCIPLED')
    co, mp, nz, bp = n.new('ShaderNodeTexCoord'), n.new('ShaderNodeMapping'), n.new('ShaderNodeTexNoise'), n.new('ShaderNodeBump')
    mp.inputs['Scale'].default_value = scale; nz.inputs['Scale'].default_value = noise_scale; nz.inputs['Detail'].default_value = detail
    bp.inputs['Strength'].default_value = strength; bp.inputs['Distance'].default_value = dist
    t.links.new(co.outputs['Object'], mp.inputs[0]); t.links.new(mp.outputs[0], nz.inputs['Vector']); t.links.new(nz.outputs[0], bp.inputs['Height']); t.links.new(bp.outputs[0], b.inputs['Normal'])
    return m

class M: pass
def materials():
    M.gold = mat('gold', Base_Color=lin('#FBD486'), Metallic=1, Roughness=.15, Coat_Weight=.3, Coat_Roughness=.03)
    M.liquid = bump(mat('liquid', Base_Color=lin('#FBCF78'), Metallic=1, Roughness=.06), strength=.16, noise_scale=.75, detail=0, dist=.4)
    M.satin = bump(mat('satin', Base_Color=lin('#FADB9C'), Metallic=1, Roughness=.3, Coat_Weight=.25, Coat_Roughness=.08), strength=.03, noise_scale=40)
    M.brushed = mat('brushed', Base_Color=lin('#F8D58E'), Metallic=1, Roughness=.27, Anisotropic=.75)
    M.pearl = mat('pearl', Base_Color=lin('#FFFCF6'), Metallic=.08, Roughness=.2, Coat_Weight=.8, Coat_Roughness=.05, Thin_Film_Thickness=380, Thin_Film_IOR=1.36, Sheen_Weight=.15)
    M.glass = mat('glass', Base_Color=lin('#FFFAEE'), Transmission_Weight=1, Roughness=0, IOR=1.46)
    # Light passes through glass instead of leaving a black shadow
    t = M.glass.node_tree; n = t.nodes; out = next(x for x in n if x.type == 'OUTPUT_MATERIAL'); b = next(x for x in n if x.type == 'BSDF_PRINCIPLED'); lp, tr, mx = n.new('ShaderNodeLightPath'), n.new('ShaderNodeBsdfTransparent'), n.new('ShaderNodeMixShader')
    tr.inputs[0].default_value = lin('#FBF3E2'); t.links.new(lp.outputs['Is Shadow Ray'], mx.inputs[0]); t.links.new(b.outputs[0], mx.inputs[1]); t.links.new(tr.outputs[0], mx.inputs[2]); t.links.new(mx.outputs[0], out.inputs[0])
    M.frost = mat('frost', Base_Color=lin('#FFFDF7'), Roughness=.38, Coat_Weight=1, Coat_Roughness=.02, Subsurface_Weight=.4, Subsurface_Radius=(.3, .2, .1), Emission_Color=lin('#FFF0CC'), Emission_Strength=.12)
    M.glow = mat('glow', Base_Color=lin('#FFE9B8'), Emission_Color=lin('#FFD67A'), Emission_Strength=5)

# ---------- stage ----------
def light(name, loc, size, power, target=(0, 0, 0), color=(1, 1, 1)):
    d = bpy.data.lights.new(name, 'AREA'); d.shape = 'RECTANGLE'; d.size, d.size_y = size; d.energy = power; d.color = color
    o = bpy.data.objects.new(name, d); o.location = loc; o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(o); return o

def stage(cam, target, lens, w, h, samples):
    s = bpy.context.scene; s.render.engine = 'CYCLES'; c = s.cycles
    c.samples = samples; c.use_adaptive_sampling = True; c.adaptive_threshold = .05; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'
    c.max_bounces = 10; c.transmission_bounces = 10; c.glossy_bounces = 4; c.diffuse_bounces = 2; c.caustics_reflective = c.caustics_refractive = False; c.sample_clamp_indirect = 6
    c.film_transparent_glass = True; c.film_transparent_roughness = .5; s.render.film_transparent = True
    s.render.resolution_x, s.render.resolution_y = w, h; s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA'; s.render.image_settings.color_depth = '16'
    s.view_settings.view_transform = 'Khronos PBR Neutral'
    d = bpy.data.cameras.new('cam'); d.lens = lens; o = bpy.data.objects.new('cam', d); o.location = cam; o.rotation_euler = (Vector(target) - Vector(cam)).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(o); s.camera = o
    # World: warm white above, honey below, a darker horizon band for contrast
    wd = bpy.data.worlds.new('w'); s.world = wd; wd.use_nodes = True; t = wd.node_tree; n = t.nodes; bg = next(x for x in n if x.type == 'BACKGROUND')
    co, sep, ramp = n.new('ShaderNodeTexCoord'), n.new('ShaderNodeSeparateXYZ'), n.new('ShaderNodeValToRGB'); mp = n.new('ShaderNodeMapRange'); mp.inputs[1].default_value = -1
    e = ramp.color_ramp.elements; e[0].position, e[0].color = 0, lin('#F3E3C6'); e[1].position, e[1].color = 1, lin('#FFFFFF')
    for p, col in ((.3, '#D9C4A0'), (.47, '#7D6A52'), (.56, '#B9A78C'), (.72, '#F6F0E6')): x = e.new(p); x.color = lin(col)
    t.links.new(co.outputs['Generated'], sep.inputs[0]); t.links.new(sep.outputs['Z'], mp.inputs[0]); t.links.new(mp.outputs[0], ramp.inputs[0]); t.links.new(ramp.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = 1.0
    light('key', (-5, -5, 6), (4.5, 4.5), 620); light('strip', (5.5, -2.5, 2), (.5, 7), 330); light('fill', (0, -7, -4), (6, 2), 110, color=(1, .86, .62)); light('rim', (1, 5, 5), (6, 1), 260)

def front_card(strength=1.5, z=2.2, tall=5.5):
    """A glowing gradient behind the camera, for flat gold faces: bright on top, deep below."""
    bpy.ops.mesh.primitive_plane_add(size=1, location=(0, -14, z)); o = bpy.context.object; o.scale = (16, tall, 1); o.rotation_euler = (pi / 2, 0, 0)
    m = bpy.data.materials.new('card'); m.use_nodes = True; t = m.node_tree; n = t.nodes; n.clear(); co, sp, rp, em, out = [n.new('ShaderNode' + x) for x in ('TexCoord', 'SeparateXYZ', 'ValToRGB', 'Emission', 'OutputMaterial')]
    e = rp.color_ramp.elements; e[0].position, e[0].color = .0, lin('#8A6A3C'); e[1].position, e[1].color = .85, lin('#FFFFFF'); x = e.new(.45); x.color = lin('#EBD3A6')
    t.links.new(co.outputs['Generated'], sp.inputs[0]); t.links.new(sp.outputs['Y'], rp.inputs[0]); t.links.new(rp.outputs[0], em.inputs[0]); em.inputs[1].default_value = strength; t.links.new(em.outputs[0], out.inputs[0])
    o.data.materials.append(m); o.visible_camera = o.visible_diffuse = o.visible_shadow = False; return o

def low_light():
    """Raking side light for landscapes and cloth: folds need shade to read on a white page."""
    bpy.context.scene.world.node_tree.nodes['Background'].inputs[1].default_value = .86
    r = next(n for n in bpy.context.scene.world.node_tree.nodes if n.type == 'VALTORGB').color_ramp.elements  # warmer surroundings, or gold turns olive
    for i, h in ((0, '#F6DDB0'), (1, '#E0B878'), (2, '#C08A3E'), (3, '#EBCB94'), (4, '#FFE6BE'), (5, '#FFF3DE')): r[i].color = lin(h)
    for n, e in (('key', 1150), ('strip', 220), ('fill', 60), ('rim', 420)): bpy.data.lights[n].energy = e
    k = bpy.data.objects['key']; k.location = (-9, -1.5, 5); k.rotation_euler = (Vector((1, 0, 0)) - k.location).to_track_quat('-Z', 'Y').to_euler()

# ---------- geometry helpers ----------
def obj(name, verts, faces, m, smooth=True, sub=0, solid=0, bevel=0):
    me = bpy.data.meshes.new(name); me.from_pydata(verts, [], faces); me.update(); o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); me.materials.append(m)
    if smooth: me.shade_smooth()
    if solid: x = o.modifiers.new('s', 'SOLIDIFY'); x.thickness = solid; x.offset = 0
    if bevel: x = o.modifiers.new('b', 'BEVEL'); x.width = bevel; x.segments = 8; x.limit_method = 'ANGLE'
    if sub: x = o.modifiers.new('u', 'SUBSURF'); x.levels = x.render_levels = sub
    bpy.context.view_layer.objects.active = o; return o

def grid(f, nu, nv, m, cu=False, cv=False, **k):
    V = [tuple(f(i / (nu if cu else nu - 1), j / (nv if cv else nv - 1))) for i in range(nu) for j in range(nv)]
    F = [(i * nv + j, ((i + 1) % nu) * nv + j, ((i + 1) % nu) * nv + (j + 1) % nv, i * nv + (j + 1) % nv) for i in range(nu if cu else nu - 1) for j in range(nv if cv else nv - 1)]
    return obj('grid', V, F, m, **k)

def lathe(profile, m, seg=256, **k):
    """profile: (radius, z) from the axis outward and back."""
    n = len(profile); return grid(lambda u, v: (lambda p: (p[0] * cos(u * tau), p[0] * sin(u * tau), p[1]))(profile[round(v * (n - 1))]), seg, n, m, cu=True, **k)

def rounded(pts, r, n=10):
    """Round every inner corner of an open (radius, z) profile."""
    out = [pts[0]]
    for a, b, c in zip(pts, pts[1:], pts[2:]):
        A, B, C = Vector(a), Vector(b), Vector(c); d = min(r, (A - B).length / 2.05, (C - B).length / 2.05); P, Q = B + (A - B).normalized() * d, B + (C - B).normalized() * d
        out += [tuple((1 - t) ** 2 * P + 2 * t * (1 - t) * B + t * t * Q) for t in (i / n for i in range(n + 1))]
    return out + [pts[-1]]

def tube(path, rad, m, n=400, seg=48, closed=False, flat=1, twist=None, up=Vector((0, 0, 1))):
    P = [Vector(path(i / (n if closed else n - 1))) for i in range(n)]; T = [((P[(i + 1) % n] - P[i - 1]) if closed or 0 < i < n - 1 else (P[min(i + 1, n - 1)] - P[max(i - 1, 0)])).normalized() for i in range(n)]
    if abs(up.dot(T[0])) > .95: up = Vector((0, 1, 0)) if abs(T[0].y) < .9 else Vector((1, 0, 0))
    N = [(up - T[0] * up.dot(T[0])).normalized()]
    for i in range(1, n): N.append((T[i - 1].rotation_difference(T[i]) @ N[-1]).normalized())
    drift = 0
    if closed:
        end = (T[-1].rotation_difference(T[0]) @ N[-1]).normalized(); drift = math.atan2(T[0].dot(end.cross(N[0])), end.dot(N[0]))
    def f(u, v):
        i = min(round(u * (n if closed else n - 1)), n - 1); a = v * tau; t = i / n; w = drift * t + (twist(t) if twist else 0); nn = Matrix.Rotation(w, 3, T[i]) @ N[i]; bb = T[i].cross(nn); r = rad(t) if callable(rad) else rad
        return P[i] + nn * cos(a) * r * flat + bb * sin(a) * r
    o = grid(f, n, seg, m, cu=closed, cv=True)
    if not closed:
        b = bmesh.new(); b.from_mesh(o.data); bmesh.ops.holes_fill(b, edges=[e for e in b.edges if e.is_boundary]); b.to_mesh(o.data); b.free(); o.data.shade_smooth()
    return o

def bar(w0, w1, d0, d1, h, r, m, z=0, seg=10):
    """Ingot: rounded rectangle section that tapers from bottom (w0,d0) to top (w1,d1), every edge soft."""
    rows = []
    for k in range(seg + 1): a = k / seg * pi / 2; rows.append((r * (1 - sin(a)), r * (1 - cos(a))))          # bottom edge
    for k in range(seg + 1): a = k / seg * pi / 2; rows.append((r * (1 - cos(a)), h - r * (1 - sin(a))))      # top edge
    nc, V, F = 12, [], []
    for ins, zz in rows:
        t = zz / h; W, D = (w0 + (w1 - w0) * t) / 2 - ins, (d0 + (d1 - d0) * t) / 2 - ins; R = max(r * 1.4 - ins, .004)
        for cx, cy, a0 in ((1, 1, 0), (-1, 1, pi / 2), (-1, -1, pi), (1, -1, 3 * pi / 2)):
            for i in range(nc + 1): a = a0 + i / nc * pi / 2; V.append((cx * (W - R) + R * cos(a), cy * (D - R) + R * sin(a), z + zz))
    n = 4 * (nc + 1); L = len(rows)
    for j in range(L - 1):
        for i in range(n): F.append((j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i))
    F += [tuple(reversed(range(n))), tuple(range((L - 1) * n, L * n))]
    o = obj('bar', V, F, m); o.modifiers.new('w', 'WEIGHTED_NORMAL').keep_sharp = False; return o

def place(o, loc=(0, 0, 0), rot=(0, 0, 0), s=1):
    o.location = loc; o.rotation_euler = [math.radians(x) for x in rot]; o.scale = (s, s, s); return o
def clean(path):
    """The renderer denoises colour but not transparency, so glass comes out grainy. Smooth only the see-through part."""
    import cv2, numpy as np
    im = cv2.imread(path, cv2.IMREAD_UNCHANGED); im = (im / 257).round().astype(np.uint8) if im.dtype == np.uint16 else im
    a = im[..., 3]; see = cv2.GaussianBlur(((a > 6) & (a < 248)).astype(np.uint8) * 255, (0, 0), 3); k = max(3, im.shape[1] // 160) | 1
    if (see > 200).mean() > .004:
        soft = cv2.bilateralFilter(cv2.medianBlur(a, min(k, 11)), -1, 28, k / 2); m = (see > 150).astype(np.float32); m = cv2.GaussianBlur(m, (0, 0), 1.2); im[..., 3] = np.clip(a * (1 - m) + soft * m, 0, 255)
        rgb = im[..., :3]; sm = cv2.bilateralFilter(rgb, -1, 18, k / 2); im[..., :3] = (rgb * (1 - m[..., None]) + sm * m[..., None]).astype(np.uint8)
    cv2.imwrite(path, im)
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'shapes.py')).read())

if __name__ == '__main__':
    argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else sys.argv[1:]
    p = argparse.ArgumentParser(); p.add_argument('names', nargs='+'); p.add_argument('--size', type=int, default=2048); p.add_argument('--samples', type=int, default=160); p.add_argument('--out', default='out'); a = p.parse_args(argv)
    os.makedirs(a.out, exist_ok=True)
    for name in (SHAPES if a.names == ['all'] else a.names):
        bpy.ops.wm.read_factory_settings(use_empty=True); materials(); fn, cam, tgt, lens, ratio = SHAPES[name]
        stage(cam, tgt, lens, a.size, round(a.size * ratio), a.samples); fn(); bpy.context.scene.render.filepath = os.path.abspath(f'{a.out}/{name}.png'); bpy.ops.render.render(write_still=True); clean(bpy.context.scene.render.filepath); print('DONE', name, flush=True)
