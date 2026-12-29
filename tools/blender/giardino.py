"""Piante del giardino di Chrono Eroi fatte con i Geometry Nodes di Blender.

Uso:  python tools/blender/giardino.py          (serve il pacchetto bpy, Python 3.13)
  o:  blender -b -P tools/blender/giardino.py

Scrive tools/blender/giardino.blend (per ritoccare i nodi a mano) e
src3d/giardino.js (le mesh gia' calcolate, che il gioco disegna con Three.js).
Nel browser i Geometry Nodes non girano: si "cuociono" qui.
"""
import base64, json, math, os, struct
import bpy

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))


def mat(colore):
    m = bpy.data.materials.get(colore) or bpy.data.materials.new(colore)
    c = [int(colore[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    m.diffuse_color = (*[x ** 2.2 for x in c], 1)
    return m


class Albero:
    """Piccolo aiuto per scrivere un albero di nodi da Python."""

    def __init__(self, nome):
        self.t = bpy.data.node_groups.new(nome, 'GeometryNodeTree')
        self.t.interface.new_socket('Geometry', in_out='OUTPUT', socket_type='NodeSocketGeometry')
        self.out = self.t.nodes.new('NodeGroupOutput')
        self.join = self.t.nodes.new('GeometryNodeJoinGeometry')
        self.t.links.new(self.join.outputs[0], self.out.inputs[0])

    def nodo(self, tipo, **inputs):
        n = self.t.nodes.new(tipo)
        for k, v in inputs.items():
            s = n.inputs[int(k[1:])] if k[0] == '_' and k[1:].isdigit() else n.inputs[k.replace('_', ' ')]
            if isinstance(v, bpy.types.NodeSocket):
                self.t.links.new(v, s)
            else:
                s.default_value = v
        return n

    def muovi(self, geo, pos=(0, 0, 0), rot=(0, 0, 0), scala=(1, 1, 1)):
        return self.nodo('GeometryNodeTransform', Geometry=geo, Translation=pos, Rotation=rot, Scale=scala).outputs[0]

    def aggiungi(self, geo, colore):
        s = self.nodo('GeometryNodeSetShadeSmooth', _0=geo).outputs[0]
        n = self.nodo('GeometryNodeSetMaterial', Geometry=s)
        n.inputs['Material'].default_value = mat(colore)
        self.t.links.new(n.outputs[0], self.join.inputs[0])

    def palla(self, r, sub):
        return self.nodo('GeometryNodeMeshIcoSphere', Radius=r, Subdivisions=sub).outputs[0]

    def cono(self, r0, r1, h, lati):
        n = self.nodo('GeometryNodeMeshCone', Vertices=lati, Radius_Top=r1, Radius_Bottom=r0, Depth=h)
        return n.outputs['Mesh']

    def gobbe(self, geo, forza, scala):
        """Sposta i vertici lungo la normale con un rumore: chioma irregolare."""
        rumore = self.nodo('ShaderNodeTexNoise', Scale=scala)
        rumore.inputs['Vector'].hide_value = False
        pos = self.nodo('GeometryNodeInputPosition')
        self.t.links.new(pos.outputs[0], rumore.inputs['Vector'])
        meno = self.nodo('ShaderNodeMath', _0=rumore.outputs[0], _1=0.5)
        meno.operation = 'SUBTRACT'
        per = self.nodo('ShaderNodeMath', _0=meno.outputs[0], _1=forza)
        per.operation = 'MULTIPLY'
        nor = self.nodo('GeometryNodeInputNormal')
        off = self.nodo('ShaderNodeVectorMath', _0=nor.outputs[0])
        off.operation = 'SCALE'
        self.t.links.new(per.outputs[0], off.inputs['Scale'])
        return self.nodo('GeometryNodeSetPosition', Geometry=geo, Offset=off.outputs[0]).outputs[0]

    def sparsi(self, superficie, istanza, quanti, seme, smin, smax):
        """Distribute Points on Faces -> Instance on Points (dritti lungo la normale)."""
        d = self.nodo('GeometryNodeDistributePointsOnFaces', Mesh=superficie)
        d.distribute_method = 'POISSON'
        d.inputs['Distance Min'].default_value = quanti[1]
        d.inputs['Density Max'].default_value = quanti[0]
        d.inputs['Seed'].default_value = seme
        caso = self.nodo('FunctionNodeRandomValue')
        caso.data_type = 'FLOAT'
        ing = {x.identifier: x for x in caso.inputs}
        # ingressi e uscita "Float" del nodo Random Value
        [x for x in ing.values() if x.type == 'VALUE' and x.name == 'Min'][0].default_value = smin
        [x for x in ing.values() if x.type == 'VALUE' and x.name == 'Max'][0].default_value = smax
        ing['Seed'].default_value = seme
        val = [o for o in caso.outputs if o.type == 'VALUE'][0]
        i = self.nodo('GeometryNodeInstanceOnPoints', Points=d.outputs['Points'], Instance=istanza,
                      Rotation=d.outputs['Rotation'], Scale=val)
        return self.nodo('GeometryNodeRealizeInstances', Geometry=i.outputs[0]).outputs[0]


# Misure in unita' di gioco, Z in alto (come in Blender).
def quercia():
    a = Albero('Quercia')
    a.aggiungi(a.muovi(a.cono(.36, .2, 2.6, 8), (0, 0, 1.3)), '#8a5a2b')
    for x, y, z, rz in ((.45, 0, 2.3, .6), (-.4, .15, 2.1, -.7)):
        a.aggiungi(a.muovi(a.cono(.13, .07, 1.2, 6), (x, y, z), (0, rz, 0)), '#8a5a2b')
    chiome = (((0, 0, 3.55), 1.55, '#4fae3f', 3), ((-1.15, -.3, 2.95), 1.05, '#44a038', 7),
              ((1.15, .25, 3.05), 1.1, '#5cc24a', 11), ((.15, -.1, 4.55), 1.0, '#5cc24a', 19))
    for pos, r, colore, seme in chiome:
        base = a.muovi(a.gobbe(a.palla(r, 2), r * .55, 1.3), pos)
        a.aggiungi(base, colore)
        ciuffo = a.muovi(a.palla(.2, 1), (0, 0, 0), (0, 0, 0), (1, 1, .75))
        a.aggiungi(a.sparsi(base, ciuffo, (6, .66), seme, .8, 1.45), '#6fd257' if seme % 2 else colore)
    return a.t


def pino():
    a = Albero('Pino')
    a.aggiungi(a.muovi(a.cono(.3, .18, 1.8, 8), (0, 0, .9)), '#8a5a2b')
    ago = a.muovi(a.cono(.17, 0, .42, 4), (0, 0, .08))
    for i in range(5):
        r, z = 1.75 - i * .3, 1.9 + i * .82
        base = a.muovi(a.cono(r, .06, 1.45, 12), (0, 0, z))
        a.aggiungi(base, '#2f8f4a' if i % 2 else '#2a8043')
        giu = a.muovi(ago, rot=(math.radians(150), 0, 0))
        a.aggiungi(a.sparsi(base, giu, (3.2, .42), 5 + i, .8, 1.3), '#3aa556')
    return a.t


def cespuglio():
    a = Albero('Cespuglio')
    base = a.muovi(a.gobbe(a.palla(.62, 3), .4, 2.2), (0, 0, .42), (0, 0, 0), (1.15, 1.15, .85))
    a.aggiungi(base, '#3f9d3a')
    foglia = a.muovi(a.palla(.11, 1), scala=(1, 1, .7))
    a.aggiungi(a.sparsi(base, foglia, (10, .31), 4, .7, 1.3), '#55b84a')
    a.aggiungi(a.sparsi(base, a.palla(.065, 1), (3, .42), 9, .8, 1.2), '#ffd23f')
    return a.t


MODELLI = {'quercia': quercia, 'pino': pino, 'cespuglio': cespuglio}


def cuoci(ob):
    """Calcola i nodi e restituisce, per colore, posizioni e normali dei triangoli."""
    dg = bpy.context.evaluated_depsgraph_get()
    ev = ob.evaluated_get(dg)
    me = ev.to_mesh()
    me.calc_loop_triangles()
    normali = me.corner_normals
    parti = {}
    for t in me.loop_triangles:
        m = me.materials[t.material_index]
        p = parti.setdefault(m.name, {'idx': [], 'mappa': {}, 'v': []})
        for li, vi in zip(t.loops, t.vertices):
            co, n = me.vertices[vi].co, normali[li].vector
            # Z in alto -> Y in alto (Three.js); interi per tenere il file piccolo
            chiave = (round(co.x * 1000), round(co.z * 1000), round(-co.y * 1000),
                      round(n.x * 127), round(n.z * 127), round(-n.y * 127))
            i = p['mappa'].get(chiave)
            if i is None:
                i = p['mappa'][chiave] = len(p['v'])
                p['v'].append(chiave)
            p['idx'].append(i)
    ev.to_mesh_clear()
    out = []
    for colore, p in parti.items():
        assert len(p['v']) < 65536
        b = lambda fmt, dati: base64.b64encode(struct.pack('<%d%s' % (len(dati), fmt), *dati)).decode()
        out.append({'c': colore,
                    'p': b('h', [x for v in p['v'] for x in v[:3]]),
                    'n': b('b', [x for v in p['v'] for x in v[3:]]),
                    'i': b('H', p['idx'])})
    return out


def main():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    dati = {}
    for k, (nome, fa) in enumerate(MODELLI.items()):
        ob = bpy.data.objects.new(nome, bpy.data.meshes.new(nome))
        bpy.context.scene.collection.objects.link(ob)
        ob.modifiers.new('GeometryNodes', 'NODES').node_group = fa()
        ob.location.x = k * 6
        dati[nome] = cuoci(ob)
        print(nome, 'triangoli:', sum(len(base64.b64decode(p['i'])) // 6 for p in dati[nome]))
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(HERE, 'giardino.blend'), compress=True)
    with open(os.path.join(ROOT, 'src3d', 'giardino.js'), 'w') as f:
        f.write('// Generato da tools/blender/giardino.py (Geometry Nodes). Non modificare a mano.\n')
        f.write('export default ' + json.dumps(dati, separators=(',', ':')) + ';\n')


main()
