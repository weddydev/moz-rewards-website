# Each shape: function, camera, target, lens, height / width.
def ingot_glass(fill=None, x=0, s=1, rz=0):
    # Hollow vessel: outer skin, inner skin turned inwards, gold a hair larger than the inner skin
    H = 1.62; L = [bar(2.75, 2.1, 1.05, .8, H, .15, M.glass)]; i = bar(2.47, 1.86, .77, .56, H - .26, .11, M.glass, z=.13); i.data.flip_normals(); L.append(i)
    if fill: L.append(bar(2.475, 2.475 - .61 * fill, .775, .775 - .21 * fill, (H - .26) * fill, .09, M.liquid, z=.129))
    for o in L: place(o, (x, 0, 0), (0, 0, rz), s)
    return L
def ingot_empty(): ingot_glass()
def ingot_full(): front_card(); ingot_glass(.88)
def level(f): return lambda: (front_card(), ingot_glass(f))
def ingot_trio():
    front_card()  # Gold Vault: the same vessel at three moments
    for fill, loc, rot, s in ((.3, (-1.35, .9, .95), (4, -13, 14), .74), (.62, (1.3, .5, .55), (2, 11, -16), .8), (.9, (-.25, -.9, -1.35), (4, -4, 5), 1.08)):
        for o in ingot_glass(fill): place(o, loc, rot, s)

def tap_base():
    lathe(rounded([(0, 0), (2.0, 0), (2.08, .14), (1.9, .3), (0, .3)], .06), M.brushed); lathe(rounded([(1.93, .275), (1.93, .315), (1.78, .315), (1.78, .27)], .012), M.gold)
    lathe(rounded([(0, .26), (1.72, .26), (1.72, .37), (0, .37)], .04), M.pearl)
    lathe([(1.52 + .03 * cos(a), .375 + .03 * sin(a)) for a in [i / 24 * tau for i in range(25)]], M.glow)
    lathe(rounded([(0, .34), (1.46, .34), (1.42, .5), (0, .5)], .06), M.frost)
    for R, w in ((.95, .022), (.62, .022), (.3, .03)): lathe([(R + w * cos(a), .5 + w * .5 * sin(a)) for a in [i / 24 * tau for i in range(25)]], M.gold)

def sheets(defs, x0=-8, x1=8):
    """Overlapping hills: each has a long hollow front face, a crisp rounded crest and a back that falls away."""
    for m, y, amp, z, ph, k, lean, th in defs:
        def f(u, v, y=y, amp=amp, z=z, ph=ph, k=k, lean=lean):
            x = x0 + (x1 - x0) * u; top = z + amp * sin(x * k + ph) + amp * .3 * sin(x * k * 2.1 + ph * 2.3)
            if v < .8: s = v / .8; q = 1 - s; return (x + lean * s * s, y - 2.3 * q ** 1.25 + .35 * sin(x * k * 1.4 + ph + s * 2) * q, top - 1.9 * q ** 1.9 - .35 * q + .1 * sin(x * k * 1.7 + 3 * s + ph) * q)
            a = (v - .8) / .2 * pi * .75; return (x + lean, y + .16 * sin(a) + .05 * a, top - .16 * (1 - cos(a)) - .12 * a)
        grid(f, 420, 110, m, sub=1)
def dunes():
    low_light(); front_card(.7, 1.5, 9); sheets([(M.pearl, 3.6, .36, 1.05, .4, .55, .6, 0), (M.satin, 2.3, .4, .6, 2.6, .5, -.5, 0), (M.pearl, 1.1, .36, .12, 4.4, .62, .5, 0), (M.gold, 0, .34, -.4, 1.0, .5, -.6, 0), (M.pearl, -1.1, .3, -.95, 3.2, .6, .4, 0)])
def silk(m, z0, y0, ph, top, k=1.0):
    """Heavy cloth of metal: diagonal folds with soft valleys and tight crests."""
    def f(u, v):
        x = -11 + 22 * u; w = .55 * sin(x * .45 + ph) + .3 * sin(x * .9 - ph * 1.7 + v * 2); p = (x * .62 + v * 3.1 + w * 1.5 + ph) * k
        fold = (.5 + .5 * sin(p)) ** 1.8 * .62 + (.5 + .5 * sin(p * 2.2 + 1.3 + w * 2)) ** 2 * .2 * (.4 + .6 * v)
        edge = top * (sin(x * .42 + ph) * .6 + .4 * sin(x * .83 + ph * 2)); return (x, y0 + 3.2 * v - fold * 1.15, z0 + 3.1 * v * (1 + .12 * edge) + edge * v ** 2 * .55 + fold * .35)
    return grid(f, 640, 140, m, solid=.05, sub=1)
def closing_wave():
    low_light(); front_card(1.0, 1.5, 9); silk(M.pearl, -3.7, 4.4, 3.3, 1.1, .8); silk(M.gold, -3.35, 0, .5, 1.2)

def ripple_rings():
    for i, m in enumerate([M.gold, M.glass, M.gold, M.pearl, M.gold]):
        R = .62 + i * .5; z = .3 * cos(i * 1.25) - .1 * i; tube(lambda t, R=R, z=z, i=i: (R * cos(t * tau), R * sin(t * tau), z + .035 * R * sin(t * tau * 2 + i * .7)), .17 + .018 * i, m, closed=True, n=300)
def ribbon():
    # A wide band tied into a loose three-lobed knot, gold outside, pearl inside
    def path(t): a = t * tau; r = 1.45 + .72 * cos(3 * a); return (r * cos(2 * a), .8 * sin(3 * a), r * sin(2 * a))
    tube(path, .46, M.gold, closed=True, n=900, seg=64, flat=.13, twist=lambda t: tau * .5 * sin(t * tau * 3) * .35)
def glass_panels():
    front_card()
    for i in range(5):
        o = bar(2.5, 2.5, .17, .17, 3.1, .08, M.gold if i == 2 else M.glass, z=-1.55); place(o, (-.8 + i * .4, 1.5 - i * .75, 0), (0, 0, -34))
def balanced_bars():
    for i, (dx, r) in enumerate([(0, 4), (.12, -7), (-.05, 9), (.16, -3), (.02, 12), (.2, -10), (.08, 5), (.22, -6), (.12, 14)]):
        place(bar(1.9, 1.62, .95, .74, .44, .07, M.pearl if i in (3, 6) else M.gold), (dx, 0, -2.05 + i * .447), (0, 0, r))
def endless_loop():
    m = mat('blend', Base_Color=lin('#F2BC4B'), Metallic=1, Roughness=.14, Coat_Weight=.5, Coat_Roughness=.03); t = m.node_tree; n = t.nodes; b = next(x for x in n if x.type == 'BSDF_PRINCIPLED')
    co, sp, mr, cr = n.new('ShaderNodeTexCoord'), n.new('ShaderNodeSeparateXYZ'), n.new('ShaderNodeMapRange'), n.new('ShaderNodeMix'); cr.data_type = 'RGBA'; mr.interpolation_type = 'SMOOTHSTEP'
    mr.inputs[1].default_value, mr.inputs[2].default_value = -.5, .9; cr.inputs[6].default_value = lin('#F2BC4B'); cr.inputs[7].default_value = lin('#FBF5EA'); inv = n.new('ShaderNodeMapRange'); inv.inputs[3].default_value, inv.inputs[4].default_value = 1, .1
    t.links.new(co.outputs['Object'], sp.inputs[0]); t.links.new(sp.outputs['X'], mr.inputs[0]); t.links.new(mr.outputs[0], cr.inputs[0]); t.links.new(cr.outputs[2], b.inputs['Base Color']); t.links.new(mr.outputs[0], inv.inputs[0]); t.links.new(inv.outputs[0], b.inputs['Metallic'])
    def path(t): a = t * tau; return (2.15 * sin(a), .75 * cos(a), 1.15 * sin(2 * a))
    tube(path, lambda t: .4 + .09 * cos(t * tau * 2), m, closed=True, n=500, seg=72)
def disc_spiral():
    # Discs threaded on an arch, like pages fanned open
    p = bpy.data.objects.new('p', None); bpy.context.collection.objects.link(p)
    for i in range(17):
        a = math.radians(-22 + 224 * i / 16); o = lathe(rounded([(0, -.045), (1, -.045), (1, .045), (0, .045)], .035), [M.gold, M.glass, M.pearl, M.glass][i % 4], seg=180)
        o.location = (1.62 * cos(a), 0, 1.62 * sin(a) - .6); o.rotation_euler = (0, -a, 0); o.scale = (.98,) * 3; o.parent = p
    p.rotation_euler = (.1, 0, math.radians(38))
def nested_shell():
    # Nested shells, each with a round opening turned a little differently, around a protected core
    light('inside', (.8, -5, 1.6), (1.6, 1.6), 120)
    lathe([(.62 * sin(a), -.62 * cos(a)) for a in [i / 80 * pi for i in range(81)]], M.gold)
    for R, m, op, rot, t in ((1.02, M.satin, .95, (74, 8, 0), .1), (1.44, M.pearl, .92, (100, -14, 0), .11), (1.9, M.pearl, .88, (82, 16, 0), .14)):
        A = [op + (pi - op) * i / 90 for i in range(91)]
        outer = [((R + t / 2) * sin(a), (R + t / 2) * cos(a)) for a in reversed(A)]; inner = [((R - t / 2) * sin(a), (R - t / 2) * cos(a)) for a in A]
        c = (R * sin(op), R * cos(op)); cap = [(c[0] + t / 2 * (sin(op) * cos(b) - cos(op) * sin(b)), c[1] + t / 2 * (cos(op) * cos(b) + sin(op) * sin(b))) for b in [i / 16 * pi for i in range(1, 16)]]
        o = lathe(outer + cap + inner, m); g = lathe([(c[0] + (t / 2 + .012) * cos(b), c[1] + (t / 2 + .012) * sin(b)) for b in [i / 32 * tau for i in range(33)]], M.gold)
        for x in (o, g): x.rotation_euler = [math.radians(v) for v in rot]
def archway():
    for i, m in enumerate([M.gold, M.glass, M.pearl, M.gold]):
        W, H, y, r = .85 + i * .47, 1.35 + i * .42, .9 - i * .55, .15 + i * .022; L = 2 * H + pi * W
        def path(t, W=W, H=H, y=y, L=L):
            d = t * L
            if d < H: return (-W, y, -2 + d)
            if d < H + pi * W: a = pi - (d - H) / W; return (W * cos(a), y, -2 + H + W * sin(a))
            return (W, y, -2 + H - (d - H - pi * W))
        tube(path, r, m, n=400)

def drop():
    lathe([(1.02 * sin(a) * (.5 + .5 * sin(a / 2)) ** .9, 1.15 * cos(a) + .28 * (1 - a / pi) ** 4) for a in [i / 120 * pi for i in range(121)]], M.gold).rotation_euler = (.15, .5, 0)
def pebble():
    def f(u, v): a, b = u * tau, (v - .5) * pi; d = Vector((cos(b) * cos(a), cos(b) * sin(a), sin(b))); r = 1.2 + .34 * noise.noise(d * .9 + Vector((3, 1, 7))); return (d.x * r * 1.3, d.y * r, d.z * r * .85)
    grid(f, 160, 100, M.pearl, cu=True)
def glass_ring():
    a = tube(lambda t: (1.35 * cos(t * tau), 0, 1.35 * sin(t * tau)), .42, M.glass, closed=True, n=240); b = tube(lambda t: (1.35 * cos(t * tau) + .1 * cos(t * tau * 5) * cos(t * tau), .13 * sin(t * tau * 5), 1.35 * sin(t * tau) + .1 * cos(t * tau * 5) * sin(t * tau)), .085, M.liquid, closed=True, n=500, seg=24)
    for o in (a, b): o.rotation_euler = (.25, .2, .62)
def reward_box():
    b = bar(1.9, 1.9, 1.9, 1.9, 1.45, .12, M.pearl, z=-1.3); g = bar(1.7, 1.7, 1.7, 1.7, .06, .03, M.glow, z=.13)
    for s in ((.42, 1.94), (1.94, .42)): bar(s[0], s[0], s[1], s[1], 1.42, .03, M.gold, z=-1.29)
    p = bpy.data.objects.new('lid', None); bpy.context.collection.objects.link(p)
    L = [bar(2.06, 2.06, 2.06, 2.06, .42, .1, M.pearl), bar(.44, .44, 2.1, 2.1, .44, .03, M.gold, z=0), bar(2.1, 2.1, .44, .44, .44, .03, M.gold, z=0)]
    for q in (0, 1): L.append(tube(lambda t, q=q: ((1 if q else -1) * .72 * sin(t * pi) * (1 - .25 * cos(t * tau)), .1 * sin(t * tau), .5 + .42 * sin(t * tau) * (.9) + .3 * sin(t * pi)), .2, M.gold, closed=False, n=200, flat=.16, up=Vector((0, 1, 0))))
    for o in L: o.parent = p
    p.location = (.12, 0, .74); p.rotation_euler = (.12, -.2, .12)

# Trades
def ind_cafe():
    lathe(rounded([(0, -1.35), (.78, -1.35), (1.02, -1.1), (1.36, .55), (1.22, .55), (.95, -.9), (0, -1.05)], .16), M.pearl); lathe([(0, .3), (1.24, .3)], M.liquid); lathe(rounded([(0, -1.5), (1.75, -1.5), (1.95, -1.32), (0, -1.38)], .06), M.gold)
    tube(lambda t: (.36 * sin(t * tau * 1.05), .1 * cos(t * 5), .5 + 1.75 * t), lambda t: .19 * sin(pi * min(t * .93 + .06, 1)) ** .6 + .01, M.pearl, n=300)
def ind_restaurant():
    lathe(rounded([(0, -1.05), (1.5, -1.05), (2.15, -.82), (2.1, -.74), (1.45, -.92), (0, -.92)], .1), M.pearl); lathe([(0, -.8), (1.35, -.8), (1.35, -.72), (0, -.72)], M.glow)
    d = lathe([(1.62, -.02), (1.72, -.02), (1.72, .08), (1.6, .1)] + [(1.6 * cos(a), .1 + 1.42 * sin(a)) for a in [i / 60 * pi / 2 for i in range(1, 60)]] + [(.05, 1.52)], M.gold, solid=.03); k = lathe([(.2 * sin(a), 1.72 - .2 * cos(a)) for a in [i / 40 * pi for i in range(41)]], M.gold)
    for o in (d, k): place(o, (.05, 0, -.42), (0, 7, 0))
def ind_retail():
    b = bar(1.9, 2.25, 1.0, 1.15, 2.3, .16, M.pearl, z=-1.6); bar(2.02, 2.02, .9, .9, .05, .02, M.gold, z=.685); d = lathe(rounded([(0, 0), (.34, 0), (.34, .07), (0, .07)], .03), M.gold); d.location = (0, -.52, -.42); d.rotation_euler = (pi / 2 + .05, 0, 0)
    for y in (-.36, .36): tube(lambda t, y=y: (.55 * cos(pi * (1 - t)), y, .45 + 1.25 * sin(pi * t) ** .75), .075, M.gold, n=160, seg=24, up=Vector((0, 1, 0)))
def ind_beauty():
    lathe(rounded([(0, -1.45), (1.05, -1.45), (1.12, .35), (.42, .75), (.42, 1.0), (0, 1.0)], .3), M.glass); i = lathe(rounded([(0, -1.27), (.9, -1.27), (.95, .28), (.3, .62), (.3, 1.0), (0, 1.0)], .24), M.glass); i.data.flip_normals()
    lathe(rounded([(0, -1.268), (.902, -1.268), (.94, -.1), (0, -.1)], .1), M.liquid); lathe(rounded([(0, .98), (.5, .98), (.5, 1.12), (0, 1.12)], .03), M.gold); lathe([(.46 * sin(a), 1.55 - .46 * cos(a)) for a in [i / 60 * pi for i in range(61)]], M.gold)
def ind_hotel():
    L = [tube(lambda t: (.8 * cos(t * tau), 0, 1.05 + .8 * sin(t * tau)), .3, M.gold, closed=True, n=200), tube(lambda t: (0, 0, .3 - 2.2 * t), .25, M.gold, n=80), lathe(rounded([(0, -.02), (.4, -.02), (.4, .2), (0, .2)], .08), M.pearl)]
    for z, w in ((-1.62, .78), (-1.08, .6)): L.append(place(bar(w, w, .34, .34, .34, .1, M.gold), (w / 2, 0, z)))
    p = bpy.data.objects.new('p', None); bpy.context.collection.objects.link(p)
    for o in L: o.parent = p
    p.rotation_euler = (0, .5, .4)

F = (0, -9, 1.2)
SHAPES = {
    'ingot-glass': (ingot_empty, (0, -9, 2.3), (0, 0, .8), 104, .68), 'ingot-full': (ingot_full, (0, -9, 2.3), (0, 0, .8), 104, .68),
    'ingot-25': (level(.25), (0, -9, 2.3), (0, 0, .8), 104, .68), 'ingot-50': (level(.48), (0, -9, 2.3), (0, 0, .8), 104, .68), 'ingot-75': (level(.7), (0, -9, 2.3), (0, 0, .8), 104, .68),
    'tap-base': (tap_base, (0, -9, 3.2), (0, 0, .2), 70, .46),
    'closing-wave': (closing_wave, (0, -10, 2.0), (0, 0, -.35), 38, .44), 'dunes': (dunes, (0, -10, 2.4), (0, 0, -.05), 38, .4),
    'ingot-trio': (ingot_trio, (0, -9, 1.9), (0, 0, .3), 62, .92), 'ripple-rings': (ripple_rings, (0, -8, 6), (0, 0, -.1), 56, .8), 'ribbon': (ribbon, F, (0, 0, 0), 58, 1),
    'glass-panels': (glass_panels, (0, -9, 1.6), (0, 0, 0), 66, 1), 'balanced-bars': (balanced_bars, (2.2, -8.6, .3), (.1, 0, -.05), 60, 1.35), 'endless-loop': (endless_loop, F, (0, 0, 0), 58, .72),
    'disc-spiral': (disc_spiral, F, (0, 0, 0), 56, .95), 'nested-shell': (nested_shell, (0, -9, 1.6), (0, 0, 0), 74, 1), 'archway': (archway, F, (0, 0, .15), 46, 1),
    'drop': (drop, F, (0, 0, 0), 100, 1), 'pebble': (pebble, F, (0, 0, 0), 84, .8), 'glass-ring': (glass_ring, F, (0, 0, 0), 84, 1), 'reward-box': (reward_box, (2.6, -8.4, 3), (0, 0, .1), 72, 1.1),
    'ind-cafe': (ind_cafe, (0, -9, 2.4), (0, 0, .3), 62, 1.05), 'ind-restaurant': (ind_restaurant, (0, -9, 1.8), (0, 0, .15), 68, .75), 'ind-retail': (ind_retail, (2.4, -8.6, 1.6), (0, 0, -.05), 72, 1.1), 'ind-beauty': (ind_beauty, (0, -9, 1.4), (0, 0, .3), 72, 1.15), 'ind-hotel': (ind_hotel, F, (0, 0, .2), 68, 1.1),
}
