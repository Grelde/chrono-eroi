"""Piccola libreria per scrivere i modelli del museo come alberi di Geometry Nodes.

Tutte le misure sono quelle del gioco (Three.js): x a destra, y in alto, z avanti.
La conversione negli assi di Blender (z in alto) avviene qui dentro.
I colori che cambiano da un'ala all'altra si scrivono '@legno', '@fregio', ...
"""
import base64, math, struct
import zlib
import bpy
from mathutils import Euler, Matrix, Vector

C = Matrix.Rotation(math.pi / 2, 3, 'X')  # gioco -> Blender


def mat(colore):
    return bpy.data.materials.get(colore) or bpy.data.materials.new(colore)


def _rot(rot):
    return (C @ Euler(rot, 'ZYX').to_matrix() @ C.inverted()).to_euler('XYZ')


class Kit:
    def __init__(self, nome):
        self.t = bpy.data.node_groups.new(nome, 'GeometryNodeTree')
        self.t.interface.new_socket('Geometry', in_out='OUTPUT', socket_type='NodeSocketGeometry')
        out = self.t.nodes.new('NodeGroupOutput')
        self.join = self.t.nodes.new('GeometryNodeJoinGeometry')
        self.t.links.new(self.join.outputs[0], out.inputs[0])

    def nodo(self, tipo, **inputs):
        n = self.t.nodes.new(tipo)
        for k, v in inputs.items():
            s = n.inputs[int(k[1:])] if k[0] == '_' else n.inputs[k.replace('_', ' ')]
            if isinstance(v, bpy.types.NodeSocket):
                self.t.links.new(v, s)
            else:
                s.default_value = v
        return n

    # ---------- primitive (restituiscono geometria nell'origine) ----------
    def muovi(self, geo, p=(0, 0, 0), rot=(0, 0, 0), s=(1, 1, 1)):
        return self.nodo('GeometryNodeTransform', Geometry=geo, Translation=C @ Vector(p),
                         Rotation=_rot(rot), Scale=(s[0], s[2], s[1])).outputs[0]

    def unisci(self, *geos):
        j = self.nodo('GeometryNodeJoinGeometry')
        for g in geos:
            self.t.links.new(g, j.inputs[0])
        return j.outputs[0]

    def cubo(self, w, h, d):
        return self.nodo('GeometryNodeMeshCube', Size=(w, d, h)).outputs[0]

    def scatola(self, w, h, d, r=None):
        """Cassa con spigoli smussati: involucro convesso di tre cubi."""
        r = min(w, h, d) * .12 if r is None else min(r, w * .45, h * .45, d * .45)
        r = min(r, .12)
        if r < .012:
            return self.cubo(w, h, d)
        j = self.unisci(self.cubo(w - 2 * r, h - 2 * r, d), self.cubo(w, h - 2 * r, d - 2 * r),
                        self.cubo(w - 2 * r, h, d - 2 * r))
        return self.nodo('GeometryNodeConvexHull', Geometry=j).outputs[0]

    def cono(self, r0, r1, h, lati=12, aperto=False):
        n = self.nodo('GeometryNodeMeshCone', Vertices=lati, Radius_Top=r1, Radius_Bottom=r0, Depth=h)
        if aperto:
            n.fill_type = 'NONE'
        # il nodo parte da z=0 centrato: depth e' attorno all'origine
        return n.outputs['Mesh']

    def palla(self, r, sub=2):
        return self.nodo('GeometryNodeMeshIcoSphere', Radius=r, Subdivisions=sub).outputs[0]

    def tubo(self, curva, r, lati=6):
        profilo = self.nodo('GeometryNodeCurvePrimitiveCircle', Radius=r, Resolution=lati).outputs['Curve']
        n = self.nodo('GeometryNodeCurveToMesh', Curve=curva, Profile_Curve=profilo, Fill_Caps=True)
        return n.outputs[0]

    def anello(self, raggio, r, arco=math.pi * 2, lati=6, ris=20):
        """Come il Torus di Three.js: nel piano xy, arco antiorario da +x."""
        if arco >= math.pi * 2 - .001:
            c = self.nodo('GeometryNodeCurvePrimitiveCircle', Radius=raggio, Resolution=ris).outputs['Curve']
        else:
            c = self.nodo('GeometryNodeCurveArc', Radius=raggio, Sweep_Angle=arco, Resolution=ris).outputs['Curve']
        return self.muovi(self.tubo(c, r, lati), rot=(math.pi / 2, 0, 0))

    def segmento(self, a, b, r, lati=6):
        c = self.nodo('GeometryNodeCurvePrimitiveLine', Start=C @ Vector(a), End=C @ Vector(b)).outputs[0]
        return self.tubo(c, r, lati)

    def bezier(self, a, h1, h2, b, r0, r1=None, lati=6, ris=14):
        c = self.nodo('GeometryNodeCurvePrimitiveBezierSegment', Resolution=ris, Start=C @ Vector(a),
                      Start_Handle=C @ Vector(h1), End_Handle=C @ Vector(h2), End=C @ Vector(b)).outputs[0]
        if r1 is not None:  # punta che si assottiglia
            par = self.nodo('GeometryNodeSplineParameter').outputs[0]
            m = self.nodo('ShaderNodeMapRange', Value=par, _3=r0, _4=r1)
            profilo = self.nodo('GeometryNodeCurvePrimitiveCircle', Radius=1, Resolution=lati).outputs['Curve']
            return self.nodo('GeometryNodeCurveToMesh', Curve=c, Profile_Curve=profilo,
                             Scale=m.outputs[0], Fill_Caps=True).outputs[0]
        return self.tubo(c, r0, lati)

    def punti(self, lista):
        """Nuvola di punti nelle posizioni date (per Instance on Points)."""
        return self.unisci(*[self.muovi(self.nodo('GeometryNodePoints', Count=1).outputs[0], p) for p in lista])

    def copie(self, geo, lista):
        """La stessa parte ripetuta in molti posti, con Instance on Points."""
        i = self.nodo('GeometryNodeInstanceOnPoints', Points=self.punti(lista), Instance=geo)
        return self.nodo('GeometryNodeRealizeInstances', Geometry=i.outputs[0]).outputs[0]

    def onde(self, geo, quante, ampiezza, asse_y=(-9, 9)):
        """Pieghe verticali (stoffe, colonne scanalate): spinge i vertici dentro e fuori."""
        pos = self.nodo('GeometryNodeInputPosition').outputs[0]
        sx = self.nodo('ShaderNodeSeparateXYZ', _0=pos).outputs
        ang = self.nodo('ShaderNodeMath', _0=sx[1], _1=sx[0]); ang.operation = 'ARCTAN2'
        per = self.nodo('ShaderNodeMath', _0=ang.outputs[0], _1=quante); per.operation = 'MULTIPLY'
        co = self.nodo('ShaderNodeMath', _0=per.outputs[0]); co.operation = 'COSINE'
        k = self.nodo('ShaderNodeMath', _0=co.outputs[0], _1=ampiezza); k.operation = 'MULTIPLY'
        uno = self.nodo('ShaderNodeMath', _0=k.outputs[0], _1=1.0); uno.operation = 'ADD'
        nx = self.nodo('ShaderNodeMath', _0=sx[0], _1=uno.outputs[0]); nx.operation = 'MULTIPLY'
        ny = self.nodo('ShaderNodeMath', _0=sx[1], _1=uno.outputs[0]); ny.operation = 'MULTIPLY'
        nuovo = self.nodo('ShaderNodeCombineXYZ', _0=nx.outputs[0], _1=ny.outputs[0], _2=sx[2])
        return self.nodo('GeometryNodeSetPosition', Geometry=geo, Position=nuovo.outputs[0]).outputs[0]

    def gobbe(self, geo, forza, scala):
        rumore = self.nodo('ShaderNodeTexNoise', Scale=scala)
        self.t.links.new(self.nodo('GeometryNodeInputPosition').outputs[0], rumore.inputs['Vector'])
        meno = self.nodo('ShaderNodeMath', _0=rumore.outputs[0], _1=0.5); meno.operation = 'SUBTRACT'
        per = self.nodo('ShaderNodeMath', _0=meno.outputs[0], _1=forza); per.operation = 'MULTIPLY'
        off = self.nodo('ShaderNodeVectorMath', _0=self.nodo('GeometryNodeInputNormal').outputs[0]); off.operation = 'SCALE'
        self.t.links.new(per.outputs[0], off.inputs['Scale'])
        return self.nodo('GeometryNodeSetPosition', Geometry=geo, Offset=off.outputs[0]).outputs[0]

    def sparsi(self, sup, istanza, densita, distanza, seme, smin=.8, smax=1.2):
        d = self.nodo('GeometryNodeDistributePointsOnFaces', Mesh=sup)
        d.distribute_method = 'POISSON'
        d.inputs['Distance Min'].default_value = distanza
        d.inputs['Density Max'].default_value = densita
        d.inputs['Seed'].default_value = seme
        caso = self.nodo('FunctionNodeRandomValue')
        [x for x in caso.inputs if x.type == 'VALUE' and x.name == 'Min'][0].default_value = smin
        [x for x in caso.inputs if x.type == 'VALUE' and x.name == 'Max'][0].default_value = smax
        caso.inputs['Seed'].default_value = seme
        val = [o for o in caso.outputs if o.type == 'VALUE'][0]
        i = self.nodo('GeometryNodeInstanceOnPoints', Points=d.outputs['Points'], Instance=istanza,
                      Rotation=d.outputs['Rotation'], Scale=val)
        return self.nodo('GeometryNodeRealizeInstances', Geometry=i.outputs[0]).outputs[0]

    # ---------- aggiunge un pezzo colorato al modello ----------
    def metti(self, geo, colore, p=(0, 0, 0), rot=(0, 0, 0), s=(1, 1, 1)):
        geo = self.muovi(geo, p, rot, s)
        n = self.nodo('GeometryNodeSetMaterial', Geometry=geo)
        n.inputs['Material'].default_value = mat(colore)
        self.t.links.new(n.outputs[0], self.join.inputs[0])
        return geo

    # scorciatoie
    def B(self, w, h, d, colore, p=(0, 0, 0), rot=(0, 0, 0), r=None):
        return self.metti(self.scatola(w, h, d, r), colore, p, rot)

    def Y(self, r0, r1, h, colore, p=(0, 0, 0), rot=(0, 0, 0), lati=12, s=(1, 1, 1)):
        return self.metti(self.cono(r0, r1, h, lati), colore, p, rot, s) if False else \
            self.metti(self._centra(self.cono(r0, r1, h, lati), h), colore, p, rot, s)

    def tronco_cono(self, r0, r1, h, lati=12):
        """Come cono, ma centrato: p e' la meta' dell'altezza (cono parte dalla base)."""
        return self._centra(self.cono(r0, r1, h, lati), h)

    def _centra(self, geo, h):
        return self.nodo('GeometryNodeTransform', Geometry=geo, Translation=(0, 0, -h / 2)).outputs[0]

    def S(self, r, colore, p=(0, 0, 0), s=(1, 1, 1), sub=2, rot=(0, 0, 0)):
        return self.metti(self.palla(r, sub), colore, p, rot, s)


# ---------- cottura ----------
def cuoci(ob):
    """Calcola i nodi: per ogni colore, posizioni, normali (morbide sotto i 50 gradi) e indici."""
    ev = ob.evaluated_get(bpy.context.evaluated_depsgraph_get())
    me = ev.to_mesh()
    me.calc_loop_triangles()
    facce = [(Vector(f.normal), f.area) for f in me.polygons]
    di_vertice = {}
    for fi, f in enumerate(me.polygons):
        for v in f.vertices:
            di_vertice.setdefault(v, []).append(fi)
    soglia = math.cos(math.radians(50))
    parti = {}
    for t in me.loop_triangles:
        p = parti.setdefault(me.materials[t.material_index].name, [{}, [], []])
        fn = facce[t.polygon_index][0]
        for vi in t.vertices:
            n = Vector()
            for fi in di_vertice[vi]:
                if facce[fi][0].dot(fn) > soglia:
                    n += facce[fi][0] * facce[fi][1]
            n = n.normalized() if n.length > 1e-12 else fn
            co = me.vertices[vi].co
            chiave = (round(co.x * 1000), round(co.z * 1000), round(-co.y * 1000),
                      round(n.x * 127), round(n.z * 127), round(-n.y * 127))
            i = p[0].get(chiave)
            if i is None:
                i = p[0][chiave] = len(p[1])
                p[1].append(chiave)
            p[2].append(i)
    ev.to_mesh_clear()
    b = lambda fmt, d: base64.b64encode(struct.pack('<%d%s' % (len(d), fmt), *d)).decode()
    out = []
    for colore, (_, v, idx) in parti.items():
        assert len(v) < 65536, ob.name
        out.append({'c': colore, 'p': b('h', [x for q in v for x in q[:3]]),
                    'n': b('b', [x for q in v for x in q[3:]]), 'i': b('H', idx)})
    return out, sum(len(q[2]) // 3 for q in parti.values())


def comprimi(parti):
    """Impacchetta le mesh di un modello, senza perdere nulla: differenze tra valori vicini
    (byte bassi, byte alti, normali) e poi deflate. Le rilegge gnParts in src3d/world3d.js."""
    buf, testa = bytearray(), []
    for parte in parti:
        P, N, I = (base64.b64decode(parte[k]) for k in ('p', 'n', 'i'))
        P = struct.unpack('<%dh' % (len(P) // 2), P)
        I = struct.unpack('<%dH' % (len(I) // 2), I)
        nv = len(P) // 3
        d = []
        for a in range(3):
            q = 0
            for v in P[a::3]:
                d.append((v - q + 32768) % 65536 - 32768)
                q = v
        nuovo = 0
        for i in I:
            d.append(nuovo - i)
            nuovo += i == nuovo
        z = [(x << 1 if x >= 0 else (-x << 1) - 1) & 65535 for x in d]
        buf += bytes(x & 255 for x in z) + bytes(x >> 8 for x in z)
        for a in range(3):
            q = 0
            for v in N[a::3]:
                buf.append((v - q) & 255)
                q = v
        testa.append([parte['c'], nv, len(I)])
    c = zlib.compressobj(9, zlib.DEFLATED, -15)
    return {'m': testa, 'z': base64.b64encode(c.compress(bytes(buf)) + c.flush()).decode()}
