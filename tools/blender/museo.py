"""Tutti i modelli del museo di Chrono Eroi, fatti con i Geometry Nodes di Blender.

Uso:  python tools/blender/museo.py        (serve il pacchetto bpy, Python 3.13)
  o:  blender -b -P tools/blender/museo.py

Scrive tools/blender/museo.blend (un oggetto per modello, con i nodi da ritoccare)
e src3d/modelli.js (le mesh gia' calcolate e compresse: nel browser i nodi non girano).
"""
import json, os, sys
import bpy

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, HERE)
import kit, piante_arredi, allestimenti, luci, reperti, reperti_egitto, reperti_sumeri, reperti_preistoria, reperti_assiri, reperti_babilonesi, reperti_micenei, reperti_fenici, reperti_persia, reperti_etruschi, reperti_nord, reperti_sud, reperti_india, reperti_cina  # noqa: E402,F401

try:
    import edificio, personaggi  # noqa: E402,F401
except ImportError as e:
    if e.name not in ('edificio', 'personaggi'):
        raise


def main():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    dati, totale = {}, 0
    solo = [a for a in sys.argv[1:] if a in piante_arredi.M]
    for n, (nome, fa) in enumerate(piante_arredi.M.items()):
        if solo and nome not in solo:
            continue
        ob = bpy.data.objects.new(nome, bpy.data.meshes.new(nome))
        bpy.context.scene.collection.objects.link(ob)
        k = kit.Kit(nome)
        fa(k)
        ob.modifiers.new('GeometryNodes', 'NODES').node_group = k.t
        ob.location = (n % 10 * 12, n // 10 * 12, 0)
        dati[nome], tri = kit.cuoci(ob)
        ob.hide_viewport = False
        totale += tri
        print(nome, tri)
    print('modelli:', len(dati), 'triangoli:', totale)
    if solo:
        return
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(HERE, 'museo.blend'), compress=True)
    with open(os.path.join(ROOT, 'src3d', 'modelli.js'), 'w') as f:
        f.write('// Generato da tools/blender/museo.py (Geometry Nodes). Non modificare a mano.\n')
        # un modello per riga: nei merge si vede quale e' cambiato
        righe = ['%s:%s' % (json.dumps(n), json.dumps(kit.comprimi(p), separators=(',', ':')))
                 for n, p in dati.items()]
        f.write('export default {\n' + ',\n'.join(righe) + '\n};\n')


main()
