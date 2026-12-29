"""I vestiti dei personaggi: stoffe a pieghe, orli, cuciture, fasce, armature a lamine.

Uso:  python tools/blender/abiti.py      (bpy 5.3 + numpy)

Stesse proporzioni del corpo di sempre (piedi a y=0, spalle a 1.3, testa sopra 1.36): cambiano solo gli abiti.
Ogni pezzo ha un "tipo|colore": il tipo sceglie la superficie, il colore puo' essere '@veste', '@sec' o '@pelle'
(li passa il gioco). Sui vertici si cuoce solo il chiaroscuro (pieghe e occlusione). Scrive src3d/abiti.js.
"""
import base64, json, math, os, random
import numpy as np
import bpy  # noqa: F401  (serve per mathutils)
from mathutils import Vector
from mathutils.bvhtree import BVHTree

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
rnd = random.Random(7)
V = lambda *a: np.array(a, float)
TAU = 2 * math.pi


class Abito(dict):
    """nome del pezzo 'tipo|colore' -> [vertici, triangoli, chiaroscuro]."""

    def agg(self, chiave, verts, tris, tono=1.0):
        v, t, c = self.setdefault(chiave, [[], [], []])
        n = len(v)
        v += [tuple(map(float, p)) for p in verts]
        t += [(a + n, b + n, d + n) for a, b, d in tris]
        c += [tono(k) for k in range(len(verts))] if callable(tono) else [tono] * len(verts)


def griglia(P, chiusa=False):
    ni, nj = len(P), len(P[0])
    verts = [p for riga in P for p in riga]
    tris = []
    for i in range(ni - 1):
        for j in range(nj if chiusa else nj - 1):
            a, b = i * nj + j, i * nj + (j + 1) % nj
            tris += [(a, a + nj, b + nj), (a, b + nj, b)]
    return verts, tris


def tubo(punti, r, lati=4, chiuso=False, schiaccia=1.0):
    punti = [V(*p) for p in punti]
    n = len(punti)
    rr = r if hasattr(r, '__len__') else [r] * n
    verts, tris = [], []
    for i, p in enumerate(punti):
        tg = punti[(i + 1) % n if chiuso else min(i + 1, n - 1)] - punti[i - 1 if chiuso else max(i - 1, 0)]
        tg = tg / (np.linalg.norm(tg) or 1)
        su = V(0, 1, 0) if abs(tg[1]) < .9 else V(1, 0, 0)
        lato = np.cross(tg, su)
        lato /= np.linalg.norm(lato)
        su = np.cross(lato, tg)
        for k in range(lati):
            a = TAU * k / lati
            verts.append(p + lato * math.cos(a) * rr[i] * schiaccia + su * math.sin(a) * rr[i])
    for i in range(n if chiuso else n - 1):
        j = (i + 1) % n
        for k in range(lati):
            a, b = i * lati + k, i * lati + (k + 1) % lati
            c, d = j * lati + k, j * lati + (k + 1) % lati
            tris += [(a, b, d), (a, d, c)]
    if not chiuso:
        for i in (0, n - 1):
            c = len(verts)
            verts.append(punti[i])
            for k in range(lati):
                tris.append((c, i * lati + (k + 1) % lati, i * lati + k))
    return verts, tris


def bottone(centro, verso, r, spess=.022):
    """Disco smussato rivolto verso 'verso' (borchie, bottoni, fibbie tonde)."""
    d = V(*verso)
    d /= np.linalg.norm(d)
    lato = np.cross(d, V(0, 1, 0) if abs(d[1]) < .9 else V(1, 0, 0))
    lato /= np.linalg.norm(lato)
    su = np.cross(d, lato)
    c = V(*centro)
    P = [[c + d * h + (lato * math.cos(TAU * j / 7) + su * math.sin(TAU * j / 7)) * rr for j in range(7)]
         for h, rr in ((-spess / 2, r * .9), (0, r), (spess * .4, r * .65), (spess / 2, .001))]
    return griglia(P, chiusa=True)


def scatola(centro, w, h, d, rot_z=0.0, rot_y=0.0, smusso=.012):
    """Parallelepipedo con spigoli smussati, girato attorno a z e poi a y."""
    verts = []
    xs, ys, zs = (-w / 2, -w / 2 + smusso, w / 2 - smusso, w / 2), (-h / 2, -h / 2 + smusso, h / 2 - smusso, h / 2), d / 2
    anello = lambda ix, iy, z: V(xs[ix], ys[iy], z)
    ring = lambda a, b, z: [anello(a, b, z), anello(3 - a, b, z), anello(3 - a, 3 - b, z), anello(a, 3 - b, z)]
    P = [ring(1, 1, -zs), ring(0, 0, -zs + smusso), ring(0, 0, zs - smusso), ring(1, 1, zs)]
    verts, tris = griglia(P, chiusa=True)
    n = len(verts)
    for riga, inv in ((0, True), (3, False)):
        a, b, c, e = (riga * 4 + k for k in range(4))
        tris += [(a, c, b), (a, e, c)] if inv else [(a, b, c), (a, c, e)]
    cz, sz, cy, sy = math.cos(rot_z), math.sin(rot_z), math.cos(rot_y), math.sin(rot_y)
    out = []
    for x, y, z in verts:
        x, y = x * cz - y * sz, x * sz + y * cz
        x, z = x * cy + z * sy, -x * sy + z * cy
        out.append(V(x, y, z) + V(*centro))
    return out, tris


# ---------- superfici attorno al busto ----------
def profilo(punti):
    ys, rs = zip(*sorted(punti))
    return lambda y: float(np.interp(y, ys, rs))


TORSO = [(1.56, .13), (1.53, .22), (1.47, .30), (1.38, .345), (1.22, .36), (1.00, .355), (.86, .355), (.70, .37)]
SCHIACCIA = .92  # il busto e' un poco piu' stretto davanti-dietro


def punto(R, y, th, extra=0.0, pieghe=0.0, n=11, fase=0.0):
    """Punto della veste alla quota y e direzione th (0 = davanti), con pieghe a canne."""
    p = (math.sin(th * n + 1.2 * math.sin(y * 4.3) + fase) * .66 + math.sin(th * (n // 2 + 1) - y * 3.1 + 2 + fase) * .34)
    p = math.copysign(abs(p) ** .75, p)
    r = R(y) + extra + pieghe * p
    return V(math.sin(th) * r, y, math.cos(th) * r * SCHIACCIA), p


def veste(a, chiave, R, y0, y1, pieghe=lambda y: 0.0, n=11, fase=0.0, ny=22, nth=80, ombra=.14, buco=None, onda=0.0, extra=0.0, tono=1.0):
    """Rivestimento da y1 (alto) a y0 (basso). buco = semiampiezza dell'apertura davanti."""
    ny, nth = max(6, round(ny * .72)), round(nth * .76)
    if buco is None:
        ang = [TAU * j / nth for j in range(nth)]
    else:
        ang = [buco + (TAU - 2 * buco) * j / nth for j in range(nth + 1)]
    P, toni = [], []
    for i in range(ny + 1):
        y = y1 + (y0 - y1) * i / ny
        riga = []
        for th in ang:
            amp = pieghe(y)
            p, s = punto(R, y, th, extra, amp, n, fase)
            if onda and i >= ny - 1:
                p[1] += onda * math.sin(th * 5 + .7)
            riga.append(p)
            toni.append(tono * (1 + ombra * s * min(1, amp / .02)))
        P.append(riga)
    v, t = griglia(P, chiusa=buco is None)
    a.agg(chiave, v, t, lambda k: toni[k])
    return P


def giro(R, y, extra=0.0, pieghe=0.0, n=11, fase=0.0, ondea=0.0, incl=None, nth=64, onda=0.0):
    nth = round(nth * .7)
    out = []
    for j in range(nth):
        th = TAU * j / nth
        p, _ = punto(R, y + (incl(th) if incl else 0), th, extra, pieghe, n, fase)
        p[1] += onda * math.sin(th * 5 + .7)
        out.append(p)
    return out


def cordone(a, chiave, linea, r=.018, chiuso=True, tono=1.0, schiaccia=1.0):
    v, t = tubo(linea, r, 4, chiuso, schiaccia)
    a.agg(chiave, v, t, tono)


def fascia(a, chiave, R, ya, yb, extra=.012, pieghe=0.0, n=11, fase=0.0, incl=None, nth=64, bordo=None, onda=0.0):
    """Banda attorno al corpo tra due quote (orli, cinture), con bordini."""
    P = [giro(R, ya + (yb - ya) * i / 2, extra + .006 * math.sin(math.pi * i / 2), pieghe, n, fase, incl=incl, nth=nth, onda=onda) for i in range(3)]
    v, t = griglia(P, chiusa=True)
    a.agg(chiave, v, t)
    if bordo:
        for i in (0, 2):
            cordone(a, bordo, P[i], .011)


def cuciture(a, R, y, extra=.016, pieghe=0.0, n=11, fase=0.0, quante=54, colore='filo|#d9c9a0', onda=0.0):
    for j in range(quante):
        th = TAU * j / quante
        pts = [punto(R, y, th + d, extra, pieghe, n, fase)[0] + V(0, onda * math.sin((th + d) * 5 + .7), 0) for d in (0, TAU / quante * .55)]
        v, t = tubo(pts, .0045, 3)
        a.agg(colore, v, t)


def collo(a, R, y, chiave, r=.022):
    cordone(a, chiave, giro(R, y, .004, incl=lambda th: -.035 * max(0, math.cos(th)) ** 2), r)


def nastro(a, chiave, percorso, largh, creste=3, rilievo=.014, bordo=None, ombra=.16):
    """Striscia di stoffa lungo una lista di punti (pos, normale verso fuori)."""
    n, w = len(percorso), 9
    S, toni = [], []
    for i, (p, fuori) in enumerate(percorso):
        tg = percorso[min(i + 1, n - 1)][0] - percorso[max(i - 1, 0)][0]
        tg = tg / (np.linalg.norm(tg) or 1)
        lato = np.cross(fuori, tg)
        lato /= np.linalg.norm(lato) or 1
        L = largh(i / (n - 1)) if callable(largh) else largh
        riga = []
        for j in range(w):
            u = j / (w - 1) - .5
            s = math.sin((u + .5) * math.pi * 2 * creste + i * .25)
            riga.append(p + lato * u * L + fuori * (rilievo * s + rilievo))
            toni.append(1 + ombra * s)
        S.append(riga)
    v, t = griglia(S)
    a.agg(chiave, v, t, lambda k: toni[k])
    if bordo:
        for j in (0, w - 1):
            cordone(a, bordo, [r[j] for r in S], .012, False)


def sul_busto(R, y, th, extra):
    p, _ = punto(R, y, th, extra)
    fuori = V(math.sin(th), 0, math.cos(th) / SCHIACCIA)
    if y > 1.38:
        fuori = fuori + V(0, (y - 1.38) * 6, 0)
    return p, fuori / np.linalg.norm(fuori)


# =====================================================================
#  GLI OTTO ABITI
# =====================================================================
def abito_tunic():
    a = Abito()
    R = profilo(TORSO[:-1] + [(.92, .375), (.82, .352), (.60, .43), (.36, .50)])
    pg = lambda y: float(np.interp(y, [.36, .6, .8, .9, 1.0, 1.3], [.04, .028, .006, .016, .006, 0]))
    veste(a, 'stoffa|@veste', R, .36, 1.555, pg, ny=30, onda=.014)
    fascia(a, 'ricamo|@sec', R, .385, .455, .012, .034, onda=.012, bordo='orlo|@sec')
    cuciture(a, R, .485, .014, .03, onda=.01)
    collo(a, R, 1.485, 'ricamo|@sec', .026)
    # cintura di cuoio con fibbia, passante e capo che pende
    fascia(a, 'cuoio|#6b4a24', R, .80, .885, .02)
    cuciture(a, R, .815, .032, quante=44)
    z = R(.842) * SCHIACCIA + .035
    a.agg('oro|#d4a017', *scatola((0, .842, z), .15, .12, .035))
    a.agg('cuoio|#3a2618', *scatola((0, .842, z + .012), .075, .055, .03))
    v, t = scatola((.11, .70, z + .012), .085, .28, .022, .12)
    a.agg('cuoio|#6b4a24', v, t)
    a.agg('oro|#d4a017', *scatola((.127, .555, z + .022), .095, .045, .03, .12))
    # fibule sulle spalle
    for s in (-1, 1):
        p, f = sul_busto(R, 1.44, s * .75, .025)
        a.agg('oro|#d4a017', *bottone(p, f, .045))
    return a


def abito_dress():
    a = Abito()
    R = profilo(TORSO[:-1] + [(.96, .31), (.90, .295), (.66, .42), (.40, .52), (.15, .60)])
    pg = lambda y: float(np.interp(y, [.15, .4, .66, .88, .96, 1.1, 1.3], [.062, .048, .030, .008, .010, .006, 0]))
    veste(a, 'stoffa|@veste', R, .15, 1.555, pg, n=13, ny=36, nth=104, ombra=.17, onda=.018)
    fascia(a, 'ricamo|@sec', R, .175, .285, .012, .058, 13, nth=104, onda=.017, bordo='orlo|@sec')
    cuciture(a, R, .325, .014, .048, 13, quante=72, onda=.012)
    cordone(a, 'orlo|@sec', giro(R, .37, .008, .046, 13, nth=104, onda=.01), .009)
    collo(a, R, 1.48, 'ricamo|@sec', .028)
    # fusciacca con nodo e due code
    fascia(a, 'stoffa|@sec', R, .885, .965, .022, bordo='orlo|@sec')
    z = R(.92) * SCHIACCIA + .045
    a.agg('oro|#d4a017', *bottone((0, .925, z), (0, 0, 1), .062, .04))
    a.agg('gemma|#1f6f8b', *bottone((0, .925, z + .026), (0, 0, 1), .028, .028))
    for s in (-1, 1):
        coda = [(sul_busto(R, .90 - .38 * u, s * (.09 + .16 * u), .05)) for u in np.linspace(0, 1, 10)]
        nastro(a, 'stoffa|@sec', coda, lambda u: .06 + .045 * u, 2, .008)
        p = coda[-1][0]
        a.agg('oro|#d4a017', *bottone(p + V(0, -.02, .008), (0, -.3, 1), .026))
    # collana di grani
    for i in range(19):
        th = -1.0 + 2.0 * i / 18
        p, f = sul_busto(R, 1.40 - .10 * math.cos(th * 1.5), th * .8, .022)
        a.agg('oro|#d4a017', *bottone(p, f, .017 if i != 9 else .036))
    return a


def abito_toga():
    a = Abito()
    R = profilo(TORSO[:-1] + [(.95, .34), (.80, .37), (.55, .45), (.30, .53), (.12, .59)])
    pg = lambda y: float(np.interp(y, [.12, .5, .8, .95, 1.1], [.068, .044, .022, .008, 0]))
    veste(a, 'stoffa|@veste', R, .12, 1.555, pg, ny=36, nth=104, ombra=.17, onda=.016)
    fascia(a, 'ricamo|@sec', R, .14, .235, .012, .064, nth=104, onda=.015, bordo='orlo|@sec')
    cuciture(a, R, .27, .014, .055, quante=72, onda=.01)
    collo(a, R, 1.49, 'orlo|@sec', .022)
    # la grande fascia dalla spalla sinistra al fianco destro, davanti e dietro, bordata di porpora
    n = 26
    davanti = [sul_busto(R, 1.50 - .68 * u ** 1.1, .95 - 2.05 * u, .035) for u in np.linspace(0, 1, n)]
    dietro = [sul_busto(R, 1.50 - .66 * u, .95 + 3.05 * u, .03) for u in np.linspace(0, 1, n)]
    nastro(a, 'stoffa|@veste', davanti, lambda u: .17 + .12 * math.sin(math.pi * u), 4, .012, 'orlo|@sec')
    nastro(a, 'stoffa|@veste', dietro, .2, 3, .01)
    vita = [sul_busto(R, .88 + .04 * math.sin(u * TAU + .8), u * TAU, .032) for u in np.linspace(0, 1, 48)]
    nastro(a, 'stoffa|@veste', vita, .12, 2, .012)
    # il lembo che ricade a canne lungo il fianco sinistro
    lembo = [sul_busto(R, 1.47 - 1.08 * u, 1.18 + .2 * u, .055 + .03 * u) for u in np.linspace(0, 1, 24)]
    nastro(a, 'stoffa|@veste', lembo, lambda u: .16 + .14 * u, 3, .022, None, .2)
    fondo = lembo[-3:]
    nastro(a, 'ricamo|@sec', [(p + f * .03, f) for p, f in fondo], .28, 3, .022)
    p, f = sul_busto(R, 1.47, .82, .07)
    a.agg('oro|#d4a017', *bottone(p, f + V(0, .3, 0), .06, .035))
    a.agg('oro|#f0d58a', *bottone(p + f * .025, f, .025, .025))
    return a


def abito_lorica():
    a = Abito()
    R = profilo(TORSO)
    veste(a, 'stoffa|@veste', R, .80, 1.555, ny=10)
    # lamine sovrapposte, ognuna svasata in basso, con bordo e rivetti
    for i in range(6):
        y = .83 + i * .10
        P = [giro(R, y + .125, .016), giro(R, y + .10, .034), giro(R, y + .03, .04), giro(R, y, .05)]
        v, t = griglia(P, chiusa=True)
        a.agg('metallo|@sec', v, t, lambda k, i=i: (1.0, 1.08, .96, .82)[(k // 45) % 4] * (.96 + .05 * ((i * 7) % 3) / 2))
        cordone(a, 'metallo|#8a94a6', P[-1], .011)
        for th in (-.55, -.18, .18, .55, 2.6, 3.7):
            p, f = sul_busto(R, y + .045, th, .05)
            a.agg('oro|#c9a15a', *bottone(p, f, .016))
    cordone(a, 'cuoio|#3a2618', [sul_busto(R, .86 + .56 * u, .012, .062)[0] for u in np.linspace(0, 1, 12)], .012, False)
    # spallacci a tre lame
    for s in (-1, 1):
        for i in range(3):
            P = []
            for k in range(7):
                u = k / 6
                riga = []
                for j in range(9):
                    w = -1 + 2 * j / 8
                    ang = .25 + u * .95 - i * .06
                    rx = .25 - i * .012
                    riga.append(V(s * (.19 + i * .055 + math.sin(ang) * rx * .9), 1.33 - i * .045 + math.cos(ang) * .2 - .02 * w * w, w * (.24 - .03 * i) * (1 - .15 * u)))
                P.append(riga)
            v, t = griglia(P)
            a.agg('metallo|@sec', v, t, lambda k, i=i: 1.05 - .07 * i)
            cordone(a, 'metallo|#8a94a6', [r for r in P[-1]], .012, False)
            for j in (1, 7):
                p = P[-2][j]
                a.agg('oro|#c9a15a', *bottone(p, V(s, .5, 0), .014))
    # collo di stoffa annodato
    collo(a, R, 1.50, 'stoffa|@veste', .045)
    # gonnellino a pieghe, cintura con piastre e strisce di cuoio borchiate
    G = profilo([(.86, .37), (.66, .43), (.45, .50)])
    veste(a, 'stoffa|@veste', G, .46, .84, lambda y: .03, n=18, ny=9, nth=96, ombra=.22)
    fascia(a, 'cuoio|#6b4a24', R, .775, .855, .05)
    for j in range(14):
        th = TAU * j / 14
        p, f = sul_busto(R, .815, th, .085)
        a.agg('metallo|#b8c0cc', *scatola(p, .085, .06, .018, rot_y=th, smusso=.006))
        a.agg('oro|#c9a15a', *bottone(p + f * .014, f, .014))
    for k, th in enumerate((-.46, -.23, 0, .23, .46)):
        striscia = [(punto(G, .77 - .27 * u, th, .055)[0], V(math.sin(th), .1, math.cos(th))) for u in np.linspace(0, 1, 6)]
        nastro(a, 'cuoio|#6b4a24', striscia, .065, 1, .004)
        for u in (1, 3):
            p, f = striscia[u]
            a.agg('oro|#c9a15a', *bottone(p + f * .014, f, .016))
        p, f = striscia[-1]
        a.agg('oro|#d4a017', *bottone(p + V(0, -.028, .004), f, .028))
    return a


def abito_kilt():
    a = Abito()
    T = profilo([(1.56, .12), (1.52, .20), (1.46, .28), (1.36, .33), (1.22, .335), (1.02, .31), (.84, .32), (.70, .33)])
    veste(a, 'pelle|@pelle', T, .72, 1.555, ny=20, nth=56)
    G = profilo([(.92, .33), (.70, .41), (.42, .50)])
    veste(a, 'stoffa|@veste', G, .42, .90, lambda y: float(np.interp(y, [.42, .9], [.028, .012])), n=28, ny=14, nth=140, ombra=.2)
    cordone(a, 'stoffa|@veste', giro(G, .425, .004, .027, 28, nth=140), .01)
    cuciture(a, G, .47, .016, .026, 28, quante=56)
    fascia(a, 'ricamo|@sec', G, .865, .945, .022, bordo='oro|#d4a017')
    # grembiule centrale con fasce e frange
    davanti = [(punto(G, .87 - .40 * u, 0, .05)[0], V(0, .15, 1)) for u in np.linspace(0, 1, 9)]
    nastro(a, 'ricamo|@sec', davanti, lambda u: .13 + .09 * u, 1, .006, 'oro|#d4a017')
    for i, u in enumerate((5, 7)):
        p, f = davanti[u]
        a.agg('gemma|#2a6fd6' if i else 'gemma|#c0392b', *scatola(p + V(0, 0, .02), .12 + .02 * i, .032, .016))
    for i in range(6):
        p = davanti[-1][0] + V(-.085 + .034 * i, 0, .012)
        a.agg('oro|#d4a017', *tubo([p, p + V(0, -.06, .004)], [.012, .006], 6))
    a.agg('oro|#d4a017', *bottone((0, .905, G(.905) * SCHIACCIA + .05), (0, 0, 1), .055, .035))
    # il grande collare a fasce colorate
    for i, (y, ex, col, r) in enumerate(((1.475, .03, 'oro|#d4a017', .026), (1.43, .032, 'gemma|#2a6fd6', .024), (1.385, .034, 'gemma|#2a9d8f', .022),
                                        (1.34, .036, 'oro|#e8c040', .024))):
        cordone(a, col, giro(T, y, ex, incl=lambda th, i=i: -.045 * (1 + i * .35) * max(0, math.cos(th)) ** 2), r, schiaccia=1.0)
    for j in range(23):
        th = -1.5 + 3.0 * j / 22
        p, f = sul_busto(T, 1.305 - .09 * max(0, math.cos(th)) ** 2, th, .035)
        a.agg('gemma|#c0392b' if j % 2 else 'oro|#d4a017', *tubo([p, p + V(0, -.045, .006)], [.012, .016], 6))
    return a


def abito_coat():
    a = Abito()
    R = profilo(TORSO[:-1] + [(.82, .34), (.60, .34), (.40, .30)])
    veste(a, 'stoffa|@veste', R, .66, 1.555, ny=18)
    collo(a, R, 1.49, 'stoffa|@veste', .026)
    for y in (1.30, 1.14, .98, .82):
        p, f = sul_busto(R, y, 0, .008)
        a.agg('liscio|#8a8f99', *bottone(p, f, .02))
    # camice aperto davanti, svasato, con risvolti, tasche e cuciture
    C = profilo(TORSO[:-2] + [(.90, .39), (.62, .44), (.34, .49)])
    pg = lambda y: float(np.interp(y, [.34, .6, .9, 1.2], [.03, .016, .004, 0]))
    P = veste(a, 'stoffa|#f7f7f2', C, .34, 1.545, pg, n=9, ny=32, nth=84, ombra=.13, buco=.34, extra=.03)
    for j in (0, -1):
        cordone(a, 'stoffa|#f7f7f2', [r[j] for r in P], .018, False)
    cordone(a, 'stoffa|#f7f7f2', P[-1], .016, False)
    cuciture(a, C, .40, .046, .028, 9, quante=56, colore='filo|#b9bcc4')
    for s in (-1, 1):
        risvolto = [sul_busto(C, 1.50 - .46 * u, s * (.55 - .2 * u), .052 + .014 * math.sin(math.pi * u)) for u in np.linspace(0, 1, 12)]
        nastro(a, 'stoffa|#f7f7f2', risvolto, lambda u: .15 * math.sin(math.pi * (.15 + .8 * u)), 1, .006, None, .05)
        cordone(a, 'filo|#b9bcc4', [p + f * .02 for p, f in risvolto], .006, False)
        p, f = sul_busto(C, .70, s * .88, .05)
        a.agg('stoffa|#f7f7f2', *scatola(p, .21, .17, .022, rot_y=s * .88))
        a.agg('stoffa|#dcdcd4', *scatola(p + f * .014 + V(0, .075, 0), .22, .045, .018, rot_y=s * .88))
    p, f = sul_busto(C, 1.20, .66, .05)
    a.agg('stoffa|#f7f7f2', *scatola(p, .15, .12, .018, rot_y=.66))
    for i, col in enumerate(('gemma|#2a6fd6', 'gemma|#c0392b')):
        q = p + f * .02 + V(-.025 + .045 * i, .06, 0)
        a.agg(col, *tubo([q, q + V(0, .09, 0)], .012, 6))
    return a


def abito_uniform():
    a = Abito()
    blu = 'stoffa|#1f3a6b'
    R = profilo(TORSO[:-1] + [(.86, .345), (.70, .37), (.60, .40)])
    pg = lambda y: float(np.interp(y, [.6, .75, .9], [.018, .004, 0]))
    veste(a, blu, R, .62, 1.555, pg, ny=24, ombra=.2)
    cordone(a, 'oro|#d4a017', giro(R, .635, .006, .017), .014)
    cordone(a, 'oro|#d4a017', [sul_busto(R, .66 + .78 * u, .10, .012)[0] for u in np.linspace(0, 1, 14)], .009, False)
    for y in (1.24, 1.08, .94):
        for th in (-.13, .24):
            p, f = sul_busto(R, y, th, .014)
            a.agg('oro|#d4a017', *bottone(p, f, .033))
    collo(a, R, 1.50, 'ricamo|@sec' if False else 'oro|#d4a017', .02)
    # colletto bianco, cravatta, spalline con frange
    for s in (-1, 1):
        ala = [sul_busto(R, 1.50 - .17 * u, s * (.10 + .34 * u), .03) for u in np.linspace(0, 1, 7)]
        nastro(a, 'stoffa|#ffffff', ala, lambda u: .12 * (1 - u * .8), 1, .004, None, .04)
        a.agg('oro|#d4a017', *scatola((s * .34, 1.42, 0), .21, .06, .26, s * -.34))
        for i in range(9):
            q = V(s * (.44 - .002 * i), 1.385, -.12 + .03 * i)
            a.agg('oro|#e8c040', *tubo([q, q + V(s * .018, -.075, 0)], [.014, .01], 5))
        p, f = sul_busto(R, .96, s * .62, .016)
        a.agg('stoffa|#1a3159', *scatola(p, .17, .05, .022, rot_y=s * .62))
        a.agg('oro|#d4a017', *bottone(p + f * .016, f, .014))
    crav = [sul_busto(R, 1.43 - .36 * u, 0, .03) for u in np.linspace(0, 1, 9)]
    nastro(a, 'stoffa|#d62839', crav, lambda u: .05 + .07 * math.sin(math.pi * min(.97, u * .9 + .03)), 1, .006)
    p, f = sul_busto(R, 1.42, 0, .045)
    a.agg('stoffa|#d62839', *scatola(p, .08, .065, .04))
    fascia(a, 'cuoio|#2a2a30', R, .74, .82, .028)
    a.agg('oro|#d4a017', *scatola((0, .78, R(.78) * SCHIACCIA + .045), .14, .10, .03))
    return a


def abito_pelt():
    a = Abito()
    R = profilo(TORSO[:-1] + [(.86, .35), (.62, .42), (.46, .47)])

    def alto(th):  # una spalla coperta, l'altra scoperta
        return 1.555 if math.sin(th) > .2 else 1.24 + .31 * max(0, (math.sin(th) + .55) / .75)

    nth, ny = 80, 22
    T = profilo([(1.56, .12), (1.46, .28), (1.36, .32), (1.20, .32)])
    veste(a, 'pelle|@pelle', T, 1.15, 1.555, ny=8, nth=48)
    P, orlo_alto, orlo_basso = [], [], []
    for i in range(ny + 1):
        riga = []
        for j in range(nth):
            th = TAU * j / nth
            basso = .50 + .065 * abs(((j * 9 / nth) % 1) - .5) * 2 - .03  # orlo a punte
            y = alto(th) + (basso - alto(th)) * i / ny
            p, _ = punto(R, y, th, .006 + rnd.uniform(-.008, .008), .012, 7)
            riga.append(p)
        P.append(riga)
    v, t = griglia(P, chiusa=True)
    a.agg('pelliccia|#8b5e2e', v, t, lambda k: .9 + .2 * rnd.random())
    # ciuffi di pelo sugli orli e sparsi
    def ciuffo(p, giu, lun, col, r=.022):
        a.agg(col, *tubo([p, p + giu * lun * .55 + V(0, -.01, 0), p + giu * lun + V(0, -.035, 0)], [r, r * .7, .002], 5))

    for j in range(0, nth):
        for riga, lun, col in ((P[-1], .11, 'pelliccia|#6e4320'), (P[0], .075, 'pelliccia|#a9743f')):
            p = riga[j]
            fuori = V(p[0], 0, p[2]) / (math.hypot(p[0], p[2]) or 1)
            ciuffo(p, fuori * .35 + V(0, -1, 0), lun * rnd.uniform(.6, 1.2), col)
    for _ in range(110):
        i, j = rnd.randrange(2, ny - 2), rnd.randrange(nth)
        p = P[i][j]
        fuori = V(p[0], 0, p[2]) / (math.hypot(p[0], p[2]) or 1)
        ciuffo(p, fuori * .5 + V(0, -1, 0), rnd.uniform(.05, .085), 'pelliccia|#a9743f' if rnd.random() < .6 else 'pelliccia|#6e4320', .016)
    # corda di cuoio di traverso, cintura e collana di denti
    diag = [sul_busto(R, 1.47 - .60 * u, .9 - 1.9 * u, .04) for u in np.linspace(0, 1, 18)]
    nastro(a, 'cuoio|#5a3a1a', diag, .075, 1, .006)
    fascia(a, 'cuoio|#5a3a1a', R, .83, .885, .032)
    for j in range(0, 40, 3):
        th = TAU * j / 40
        p, f = sul_busto(R, .857, th, .056)
        a.agg('osso|#f6eed8', *bottone(p, f, .016))
    for i in range(9):
        th = -.75 + 1.5 * i / 8
        p, f = sul_busto(R, 1.36 - .11 * math.cos(th * 2), th, .045)
        a.agg('osso|#f6eed8', *tubo([p, p + V(0, -.05, .012), p + V(0, -.095, .004)], [.022, .015, .002], 6))
    cordone(a, 'cuoio|#3a2618', [sul_busto(R, 1.36 - .11 * math.cos(th * 2) + .01, th, .048)[0] for th in np.linspace(-.9, .9, 16)], .007, False)
    return a


# =====================================================================
def normali(v, t):
    n = np.zeros((len(v), 3))
    a, b, c = v[t[:, 0]], v[t[:, 1]], v[t[:, 2]]
    fn = np.cross(b - a, c - a)
    for i in range(3):
        np.add.at(n, t[:, i], fn)
    return n / np.maximum(np.linalg.norm(n, axis=1), 1e-12)[:, None]


def direzioni(n=20):
    return [(math.sqrt((i + .5) / n) * math.cos(i * 2.39996), math.sqrt((i + .5) / n) * math.sin(i * 2.39996), math.sqrt(1 - (i + .5) / n))
            for i in range(n)]


DIR = direzioni()


def testa_finta():
    """Sfera al posto della testa: fa ombra sul colletto."""
    P = [[V(math.sin(a) * math.cos(b) * .56, 1.92 - math.cos(a) * .56, math.sin(a) * math.sin(b) * .56) for b in np.linspace(0, TAU, 17)[:-1]]
         for a in np.linspace(0, math.pi, 9)]
    return griglia(P, chiusa=True)


def occlusione(a, forza=.55, raggio=.16):
    verts, tris = testa_finta()
    verts, tris = [tuple(v) for v in verts], list(tris)
    for v, t, _ in a.values():
        n = len(verts)
        verts += v
        tris += [(x + n, y + n, z + n) for x, y, z in t]
    bvh = BVHTree.FromPolygons(verts, tris)
    for chiave, (v, t, c) in a.items():
        vv = np.array(v)
        nn = normali(vv, np.array(t))
        for i, (p, n) in enumerate(zip(vv, nn)):
            # le facce sono viste da due lati: la normale "fuori" e' quella che si allontana dall'asse
            fuori = V(p[0], 0, p[2])
            if np.dot(n, fuori) < 0:
                n = -n
            up = V(0, 0, 1) if abs(n[2]) < .9 else V(1, 0, 0)
            t1 = np.cross(up, n)
            t1 /= np.linalg.norm(t1) or 1
            t2 = np.cross(n, t1)
            start = Vector(p + n * .008)
            chiusi = 0.0
            for x, y, z in DIR:
                hit, _, _, dist = bvh.ray_cast(start, Vector(t1 * x + t2 * y + n * z), raggio)
                if hit is not None:
                    chiusi += 1 - dist / raggio * .6
            c[i] *= 1 - forza * min(1, chiusi / len(DIR) * 1.2)


def b64(x):
    return base64.b64encode(x.tobytes()).decode()


def impacchetta(v, t, c):
    v = np.array(v)
    t = np.array(t, np.uint32)
    n = normali(v, t.astype(np.int64))
    grande = len(v) > 65535
    return {'p': b64(np.round(v * 8000).astype('<i2')), 'n': b64(np.round(n * 127).astype('i1')),
            'c': b64(np.clip(np.round(np.array(c) * 200), 0, 255).astype('u1')), 'i': b64(t.astype('<u4' if grande else '<u2')), 'u': int(grande)}


def main():
    dati = {}
    for nome in ('tunic', 'dress', 'toga', 'lorica', 'kilt', 'coat', 'uniform', 'pelt'):
        a = globals()['abito_' + nome]()
        occlusione(a)
        dati[nome] = {k: impacchetta(*p) for k, p in a.items()}
        print(nome, sum(len(p[1]) for p in a.values()), 'triangoli', len(a), 'pezzi')
    with open(os.path.join(ROOT, 'src3d', 'abiti.js'), 'w') as f:
        f.write('// Generato da tools/blender/abiti.py. Non modificare a mano.\nexport default ' + json.dumps(dati, separators=(',', ':')) + ';\n')


main()
