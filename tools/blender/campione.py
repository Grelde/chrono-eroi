"""Il personaggio campione (Senatore Gaio) modellato a superfici morbide.

Uso:  python tools/blender/campione.py     (bpy 5.3 + numpy + scikit-image)

Le forme organiche sono campi di distanza (SDF) fusi tra loro e trasformati in mesh; toga, capelli,
alloro e occhi sono superfici costruite punto per punto. Per ogni vertice si cuociono un colore
(moltiplica la tinta del personaggio: rossori, labbra, barba, occlusione ambientale) e la ruvidezza.
Scrive src3d/modelli_hd.js, con due livelli di dettaglio.
"""
import base64, json, math, os, random
import numpy as np
import bpy
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from skimage import measure

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
rnd = random.Random(7)
V = lambda *a: np.array(a, float)
BIANCO = (1.0, 1.0, 1.0)


# ---------- campi di distanza ----------
def ell(c, r):
    c, r = V(*c), V(*r)
    def f(p):
        q = (p - c) / r
        k0 = np.linalg.norm(q, axis=-1)
        k1 = np.linalg.norm(q / r, axis=-1)
        return k0 * (k0 - 1) / np.maximum(k1, 1e-9)
    return f


def cap(a, b, r1, r2=None):
    a, b = V(*a), V(*b)
    r2 = r1 if r2 is None else r2
    def f(p):
        pa, ba = p - a, b - a
        h = np.clip((pa @ ba) / max(ba @ ba, 1e-9), 0, 1)
        return np.linalg.norm(pa - ba * h[..., None], axis=-1) - (r1 + (r2 - r1) * h)
    return f


def fondi(*parti, k=.05):
    def f(p):
        d = parti[0](p)
        for g in parti[1:]:
            e = g(p)
            h = np.clip(.5 + .5 * (e - d) / k, 0, 1)
            d = e + (d - e) * h - k * h * (1 - h)
        return d
    return f


def scava(a, b, k=.03):
    def f(p):
        d, e = a(p), -b(p)
        h = np.clip(.5 - .5 * (d - e) / k, 0, 1)
        return d + (e - d) * h + k * h * (1 - h)
    return f


class M:
    """Mesh in costruzione: vertici, triangoli, colore+ruvidezza per vertice."""
    def __init__(self):
        self.v, self.t, self.c = [], [], []

    def aggiungi(self, verts, tris, col=BIANCO, ruv=1.0):
        n = len(self.v)
        verts = [tuple(map(float, x)) for x in verts]
        self.v += verts
        self.t += [(a + n, b + n, c + n) for a, b, c in tris]
        if callable(col):
            self.c += [col(V(*x), i) for i, x in enumerate(verts)]
        else:
            self.c += [(*col, ruv)] * len(verts)
        return self


def superficie(f, lo, hi, passo):
    lo, hi = V(*lo), V(*hi)
    n = np.ceil((hi - lo) / passo).astype(int) + 1
    g = np.stack(np.meshgrid(*[lo[i] + np.arange(n[i]) * passo for i in range(3)], indexing='ij'), -1)
    v, t, _, _ = measure.marching_cubes(f(g), 0, spacing=(passo,) * 3)
    v = v + lo
    # verso delle facce: la normale deve puntare dove il campo cresce
    a, b, c = v[t[:, 0]], v[t[:, 1]], v[t[:, 2]]
    nf = np.cross(b - a, c - a)
    cen = (a + b + c) / 3
    avanti = f(cen + nf / np.maximum(np.linalg.norm(nf, axis=1), 1e-12)[:, None] * passo * .5) - f(cen)
    if (avanti > 0).mean() < .5:
        t = t[:, ::-1]
    return v, t


# ---------- curve, nastri, tubi ----------
def bez(a, b, c, d, n):
    a, b, c, d = map(lambda x: V(*x), (a, b, c, d))
    t = np.linspace(0, 1, n)[:, None]
    return (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * d


def tubo(punti, r, lati=6, schiaccia=1.0, fuori=None, tappi=True):
    """Tubo lungo i punti; r = raggio (numero o lista); fuori(p) orienta la sezione schiacciata."""
    punti = [V(*p) for p in punti]
    n = len(punti)
    r = r if hasattr(r, '__len__') else [r] * n
    verts, tris = [], []
    lato_prec = None
    for i, p in enumerate(punti):
        tg = punti[min(i + 1, n - 1)] - punti[max(i - 1, 0)]
        tg = tg / (np.linalg.norm(tg) or 1)
        su = fuori(p) if fuori else V(0, 1, 0) if abs(tg[1]) < .9 else V(1, 0, 0)
        lato = np.cross(tg, su)
        if np.linalg.norm(lato) < 1e-6:
            lato = lato_prec if lato_prec is not None else V(1, 0, 0)
        lato = lato / np.linalg.norm(lato)
        lato_prec = lato
        su = np.cross(lato, tg)
        for k in range(lati):
            a = 2 * math.pi * k / lati
            verts.append(p + lato * math.cos(a) * r[i] + su * math.sin(a) * r[i] * schiaccia)
    for i in range(n - 1):
        for k in range(lati):
            a, b = i * lati + k, i * lati + (k + 1) % lati
            tris += [(a, b, b + lati), (a, b + lati, a + lati)]
    if tappi:
        for i, verso in ((0, 1), (n - 1, -1)):
            c = len(verts)
            verts.append(punti[i])
            for k in range(lati):
                a, b = i * lati + k, i * lati + (k + 1) % lati
                tris.append((c, b, a) if verso > 0 else (c, a, b))
    return verts, tris


def griglia(P, chiusa=False, inverti=False):
    """Superficie da una griglia di punti P[i][j]."""
    ni, nj = len(P), len(P[0])
    verts = [p for riga in P for p in riga]
    tris = []
    for i in range(ni - 1):
        for j in range(nj if chiusa else nj - 1):
            a, b = i * nj + j, i * nj + (j + 1) % nj
            q = [(a, a + nj, b + nj), (a, b + nj, b)]
            tris += [(x, z, y) for x, y, z in q] if inverti else q
    return verts, tris


# =====================================================================
#  TESTA  (origine = attaccatura del collo)
# =====================================================================
OCCHIO = [V(-.145, .473, .262), V(.145, .476, .262)]
RO = .083

cranio = ell((0, .53, -.035), (.385, .375, .39))


def campo_testa():
    viso = ell((0, .40, .04), (.33, .29, .33))
    mandibola = fondi(cap((-.22, .33, .03), (-.07, .19, .24), .105, .085),
                      cap((.22, .33, .03), (.07, .19, .24), .105, .085), k=.08)
    mento = ell((0, .175, .245), (.112, .088, .095))
    guance = fondi(ell((-.165, .325, .235), (.125, .11, .11)), ell((.165, .325, .235), (.125, .11, .11)), k=.02)
    zigomi = fondi(ell((-.235, .42, .215), (.095, .062, .095)), ell((.235, .42, .215), (.095, .062, .095)), k=.02)
    testa = fondi(cranio, viso, mandibola, mento, guance, zigomi, k=.085)
    # arcata sopraccigliare, poi le orbite
    arco = fondi(cap((-.27, .565, .275), (-.07, .592, .355), .045, .055),
                 cap((.07, .595, .355), (.27, .572, .275), .055, .045), k=.05)
    testa = fondi(testa, arco, k=.06)
    for o in OCCHIO:
        testa = scava(testa, ell(o + V(0, -.002, .085), (.092, .058, .07)), .022)
    naso = fondi(cap((0, .50, .34), (0, .395, .418), .03, .045), ell((0, .375, .418), (.052, .045, .05)),
                 ell((-.043, .365, .395), (.034, .029, .036)), ell((.043, .365, .395), (.034, .029, .036)), k=.03)
    testa = fondi(testa, naso, k=.035)
    for x in (-.032, .032):
        testa = scava(testa, ell((x, .338, .425), (.017, .013, .022)), .01)
    # bocca: taglio a sorriso un po' storto, labbra sopra e sotto
    taglio = fondi(cap((-.122, .290, .372), (-.06, .247, .40), .008), cap((-.06, .247, .40), (.06, .248, .40), .010),
                   cap((.06, .248, .40), (.126, .298, .370), .008), k=.01)
    sopra = fondi(cap((-.09, .278, .35), (-.015, .270, .386), .012, .018),
                  cap((.015, .270, .386), (.093, .288, .35), .018, .012), k=.02)
    sotto = ell((.002, .220, .352), (.072, .026, .036))
    testa = fondi(testa, sopra, sotto, k=.025)
    testa = scava(testa, taglio, .012)
    # orecchie con conca
    for s in (-1, 1):
        orecchio = scava(ell((s * .385, .43, -.03), (.052, .11, .078)), ell((s * .435, .435, -.012), (.03, .066, .043)), .02)
        lobo = ell((s * .375, .345, -.012), (.032, .04, .035))
        testa = fondi(testa, fondi(orecchio, lobo, k=.03), k=.028)
    collo = cap((0, .25, -.03), (0, -.1, -.02), .155, .165)
    return fondi(testa, collo, k=.07)


def g(p, c, r):
    """Gaussiana attorno a c: quanto p e' 'vicino' (0..1)."""
    return math.exp(-float((((p - V(*c)) / V(*r)) ** 2).sum()))


def mix(a, b, t):
    return tuple(a[i] * (1 - t) + b[i] * t for i in range(3))


def pelle_viso(p, i):
    c = BIANCO
    ruv = 1.0
    for s in (-1, 1):
        c = mix(c, (1.04, .80, .77), .62 * g(p, (s * .2, .33, .30), (.085, .062, .12)))   # guance
        c = mix(c, (1.03, .78, .74), .5 * g(p, (s * .40, .42, -.01), (.07, .11, .09)))    # orecchie
        c = mix(c, (.88, .80, .80), .45 * g(p, (s * .152, .41, .37), (.07, .028, .08)))   # sotto gli occhi
        c = mix(c, (.80, .66, .62), .55 * g(p, (s * .152, .535, .34), (.085, .022, .08)))  # piega della palpebra
        # solchi dell'eta': dal naso agli angoli della bocca
        for k in np.linspace(0, 1, 9):
            q = (s * (.066 + .07 * k), .355 - .085 * k, .39 - .03 * k)
            c = mix(c, (.80, .66, .62), .09 * g(p, q, (.011, .012, .05)))
    for y in (.69, .735):  # rughe sulla fronte
        c = mix(c, (.86, .76, .72), .28 * g(p, (0, y + .012 * math.cos(p[0] * 14), .34), (.17, .007, .12)))
    c = mix(c, (1.05, .84, .80), .55 * g(p, (0, .375, .47), (.06, .05, .06)))             # punta del naso
    c = mix(c, (1.0, .95, .86), .4 * g(p, (0, .68, .30), (.2, .09, .15)))                 # fronte piu' dorata
    labbra = max(g(p, (-.035, .272, .41), (.062, .019, .05)), g(p, (.035, .274, .41), (.062, .019, .05)),
                 g(p, (0, .222, .40), (.062, .026, .05)))
    labbra = min(1, labbra * 1.7)
    c = mix(c, (.92, .60, .58), .85 * labbra)
    c = mix(c, (.42, .20, .18), min(1, 1.6 * g(p, (0, .247, .39), (.085, .007, .05))))    # linea della bocca
    for x in (-.032, .032):
        c = mix(c, (.45, .25, .22), g(p, (x, .337, .43), (.018, .012, .03)))              # narici
    # ombra di barba sulla mandibola
    barba = max(g(p, (0, .17, .28), (.2, .085, .2)), g(p, (-.2, .24, .16), (.1, .09, .17)), g(p, (.2, .24, .16), (.1, .09, .17)),
                g(p, (0, .315, .42), (.09, .022, .08)))
    barba *= (1 - labbra) * (.75 + .5 * rnd.random())
    c = mix(c, (.80, .81, .84), min(1, barba) * .55)
    n = .975 + .05 * rnd.random()
    ruv -= .3 * g(p, (0, .66, .33), (.18, .1, .12)) + .34 * g(p, (0, .39, .46), (.07, .09, .08)) + .5 * labbra
    return (c[0] * n, c[1] * n, c[2] * n, ruv)


# ---------- occhi e palpebre ----------
def occhio():
    """Bulbo con sclera, iride a raggi, pupilla: guarda verso +z, centro nell'origine."""
    anelli, spicchi = 40, 44
    P, col = [], []
    for i in range(anelli + 1):
        u = i / anelli
        a = math.pi * u ** 1.6  # fitto davanti, dove c'e' l'iride
        P.append([V(math.sin(a) * math.cos(j / spicchi * 2 * math.pi), math.sin(a) * math.sin(j / spicchi * 2 * math.pi), math.cos(a)) * RO
                  for j in range(spicchi)])
    v, t = griglia(P, chiusa=True)
    fibre = [rnd.uniform(.72, 1.25) for _ in range(spicchi)]
    iride_a = .60

    def c(p, k):
        a = math.acos(max(-1, min(1, p[2] / RO)))
        j = k % spicchi
        if a < .255:
            return (.015, .012, .012, 1)
        if a < iride_a:
            f = (a - .255) / (iride_a - .255)
            base = mix((.46, .26, .09), (.20, .22, .13), f)
            m = fibre[j] * (1.15 - .25 * f)
            if f > .8:
                m *= .35 + 1.2 * (1 - f)
            return (base[0] * m, base[1] * m, base[2] * m, 1)
        s = max(0, min(1, (a - iride_a) / 1.2))
        sc = mix((1.0, .99, .97), (.86, .72, .70), s)
        if a < iride_a + .05:
            sc = mix((.35, .28, .24), sc, (a - iride_a) / .05)
        return (*sc, 1)

    return v, t, c


def palpebra(o, su, apertura):
    """Calotta di pelle attorno al bulbo; il bordo (a 'apertura' radianti dall'asse) e' piu' scuro."""
    r = RO + .0085
    na, nl = 10, 24
    P = []
    for i in range(na + 1):
        lat = apertura + (math.pi * .5 - apertura) * (i / na)  # dal bordo verso l'alto (o il basso)
        riga = []
        for j in range(nl + 1):
            lon = -1.45 + 2.9 * j / nl
            # la rima si arrotonda agli angoli
            l = lat * (1 - .75 * (abs(lon) / 1.45) ** 3 * (1 - i / na))
            x = math.sin(lon) * math.cos(l)
            y = math.sin(l) * (1 if su else -1)
            z = math.cos(lon) * math.cos(l)
            rr = r + (.007 if i == 0 else 0)
            riga.append(o + V(x, y, z) * rr)
        P.append(riga)
    v, t = griglia(P, inverti=not su)

    def c(p, k):
        i = k // (nl + 1)
        if i == 0:
            return (.34, .22, .20, .8) if su else (.82, .60, .57, .8)
        if i == 1 and su:
            return (.82, .68, .64, .85)
        return (.98, .91, .88, .9)

    return v, t, c, P[0]


# =====================================================================
#  CAPELLI, SOPRACCIGLIA, ALLORO
# =====================================================================
def superficie_cranio(theta, phi, sollevo=0.0):
    """Punto sul cranio: theta dal vertice, phi = 0 davanti."""
    c, r = V(0, .53, -.035), V(.385, .375, .39)
    d = V(math.sin(theta) * math.sin(phi), math.cos(theta), math.sin(theta) * math.cos(phi))
    return c + d * (r + sollevo)


def attaccatura(phi):
    """Fin dove arrivano i capelli (angolo dal vertice) a seconda del lato della testa."""
    a = abs(math.atan2(math.sin(phi), math.cos(phi))) / math.pi  # 0 davanti, 1 dietro
    pts = [(0, .98), (.13, .90), (.22, 1.06), (.32, 1.24), (.40, 1.12), (.55, 1.75), (.75, 2.02), (1, 2.12)]
    xs, ys = zip(*pts)
    return float(np.interp(a, xs, ys))


def capelli():
    m = M()
    fuori = lambda p: (p - V(0, .5, -.04)) / np.linalg.norm(p - V(0, .5, -.04))
    # fondo aderente, cosi' tra le ciocche non si vede la pelle
    P = []
    for i in range(15):
        riga = []
        for j in range(48):
            phi = j / 48 * 2 * math.pi
            riga.append(superficie_cranio(attaccatura(phi) * .965 * i / 14 + .001, phi, .012 - .011 * (i / 14) ** 4))
        P.append(riga)
    v, t = griglia(P, chiusa=True, inverti=False)
    m.aggiungi(v, t, (.62, .62, .62), 1.0)
    # tre strati di ciocche, dalla sommita' verso l'attaccatura con un leggero vortice
    for strato, quante in ((0, 58), (1, 52), (2, 40)):
        for i in range(quante):
            phi = (i + rnd.random() * .7) / quante * 2 * math.pi + strato * .11
            fine = attaccatura(phi) * (1.0 - .04 * rnd.random() - (.0 if strato == 0 else .02))
            inizio = (0 if strato == 0 else fine * (.0 if strato == 1 else .34)) + rnd.uniform(.02, .2)
            giro = .5 + rnd.uniform(-.14, .14)
            alza = .03 + .02 * strato + rnd.random() * .022
            davanti = math.cos(phi) > .6
            pts = []
            n = 8
            for k in range(n):
                s = k / (n - 1)
                th = inizio + (fine - inizio) * s
                ph = phi + giro * (s - .5) + (.25 * (s - .5) ** 2 if davanti else 0)
                pts.append(superficie_cranio(th, ph, .006 + alza * math.sin(math.pi * min(.93, s * .9 + .06))))
            larg = rnd.uniform(.034, .054)
            r = [larg * max(.12, math.sin(math.pi * (.14 + .86 * k / (n - 1))) ** .7) for k in range(n)]
            v, t = tubo(pts, r, 5, .34, fuori)
            tono = rnd.uniform(.78, 1.18)

            def c(p, k, tono=tono, n=n):
                anello = min(n - 1, k // 5)
                t2 = tono * (.88 + .3 * math.sin(math.pi * anello / (n - 1)) ** 2) * (1.07 if (k % 5) == 1 else .93)
                return (t2, t2, t2 * 1.01, 1)

            m.aggiungi(v, t, c)
    return m


def sopracciglia(testa_bvh):
    m = M()
    for s in (-1, 1):
        alza = .012 if s > 0 else 0  # un sopracciglio un po' piu' alto
        for i in range(110):
            u = rnd.random()
            x = s * (.052 + .215 * u)
            y = .570 + alza + .032 * math.sin(math.pi * min(1, u * .85 + .1)) - .02 * u + rnd.uniform(-.011, .011)
            hit = testa_bvh.ray_cast(Vector((x, y, 1)), Vector((0, 0, -1)))[0]
            if hit is None:
                continue
            p = V(*hit) + V(0, 0, .003)
            dx = s * rnd.uniform(.022, .042)
            dy = rnd.uniform(-.004, .022) * (1 - u) - .012 * u
            pts = [p, p + V(dx * .5, dy * .7, .012), p + V(dx, dy, -.004)]
            v, t = tubo(pts, [.0072, .006, .0016], 4, .8)
            tono = rnd.uniform(.72, 1.05)
            m.aggiungi(v, t, (tono, tono, tono), 1)
    return m


def foglia(base, direz, su, lung, larg):
    d = direz / np.linalg.norm(direz)
    lato = np.cross(d, su)
    lato /= np.linalg.norm(lato)
    n = np.cross(lato, d)
    P = []
    for i in range(7):
        u = i / 6
        w = larg * math.sin(math.pi * (u * .92 + .04)) ** .8
        c = base + d * lung * u + n * .018 * math.sin(math.pi * u)
        P.append([c - lato * w + n * .012, c, c + lato * w + n * .012])
    return griglia(P)


def alloro():
    ramo, foglie = M(), M()
    for s in (-1, 1):
        pts = []
        for i in range(24):
            phi = s * (math.pi - i / 23 * (math.pi - .16))
            y = .665 + .05 * math.cos(phi) - .03 * (1 - abs(math.cos(phi)))
            c, r = V(0, .53, -.035), V(.385, .375, .39)
            h = max(-.99, min(.99, (y - c[1]) / r[1]))
            th = math.acos(h)
            pts.append(superficie_cranio(th, phi, .045))
        v, t = tubo(pts, .009, 6)
        ramo.aggiungi(v, t, (.55, .45, .3), 1)
        for i in range(1, 23):
            p = pts[i]
            avanti = pts[i + 1] - pts[i - 1]
            avanti = avanti / np.linalg.norm(avanti)
            fuori = p - V(0, p[1], -.035)
            fuori = fuori / np.linalg.norm(fuori)
            for verso in (-1, 1):
                d = avanti + V(0, verso * .55, 0) + fuori * rnd.uniform(.05, .3)
                v, t = foglia(p + fuori * .005, d, fuori, rnd.uniform(.085, .112), rnd.uniform(.022, .03))
                tono = rnd.uniform(.75, 1.2)

                def c(q, k, tono=tono):
                    costa = 1.25 if k % 3 == 1 else 1.0
                    return (tono * costa, tono * costa * 1.02, tono * costa * .9, 1)

                foglie.aggiungi(v, t, c)
    return ramo, foglie


# =====================================================================
#  CORPO E VESTITI  (origine = piedi)
# =====================================================================
def campo_busto():
    return fondi(ell((0, 1.45, -.005), (.30, .29, .215)),
                 cap((-.24, 1.60, -.015), (.24, 1.60, -.015), .125),
                 ell((0, 1.17, 0), (.245, .24, .20)), ell((0, .97, 0), (.28, .20, .21)),
                 cap((0, 1.66, -.015), (0, 1.80, -.01), .15, .135), k=.12)


def raggio_busto(f, y, th, extra=0.0):
    """Punto a distanza 'extra' fuori dal busto, in direzione th (0 = davanti) alla quota y."""
    d = V(math.sin(th), 0, math.cos(th))
    lo, hi = 0.0, .9
    for _ in range(22):
        mid = (lo + hi) / 2
        if f(V(0, y, 0) + d * mid) - extra < 0:
            lo = mid
        else:
            hi = mid
    return V(0, y, 0) + d * lo


# profilo della toga: quota, raggio largo (x), raggio fondo (z), ampiezza delle pieghe
PROFILO = [(.14, .50, .40, .085), (.30, .46, .365, .077), (.50, .41, .325, .064), (.72, .36, .285, .048),
           (.90, .325, .255, .03), (1.02, .30, .235, .017), (1.12, .275, .222, .008)]


def punto_toga(y, th, extra=0.0):
    ys, rx, rz, am = zip(*PROFILO)
    x = float(np.interp(y, ys, rx))
    z = float(np.interp(y, ys, rz))
    a = float(np.interp(y, ys, am))
    piega = (math.sin(th * 11 + 1.3 * math.sin(y * 4.1) + .6) * .62 + math.sin(th * 5 - y * 3.2 + 2.0) * .38
             + math.sin(th * 19 + y * 9) * .12)
    piega = math.copysign(abs(piega) ** .8, piega)
    # una piega profonda che scende dal fianco sinistro
    fondo = -.035 * math.exp(-((math.atan2(math.sin(th - .75 - (1.1 - y) * .5), math.cos(th - .75 - (1.1 - y) * .5))) / .13) ** 2)
    return V(math.sin(th) * (x + a * piega + fondo + extra), y, math.cos(th) * (z + a * piega + fondo + extra))


def veste():
    """Toga e tunica: ritorna mesh di lino bianco, bordo porpora e cuciture."""
    stoffa, orlo, filo = M(), M(), M()
    f = campo_busto()
    nth = 144
    ang = [j / nth * 2 * math.pi for j in range(nth)]
    # gonna lunga a pieghe
    quote = np.linspace(1.12, .14, 40)
    P = [[punto_toga(y, th) + (V(0, .018 * math.sin(th * 3 + .7) + .01 * math.sin(th * 7), 0) if y < .2 else 0) for th in ang] for y in quote]

    def c_gonna(p, k):
        th = ang[k % nth]
        y = quote[k // nth]
        a = punto_toga(y, th)
        b = punto_toga(y, th, -0.0)
        r = math.hypot(a[0], a[2] * 1.25)
        media = float(np.interp(y, [q[0] for q in PROFILO], [q[1] for q in PROFILO]))
        om = max(-1, min(1, (r - media) / .07))
        s = .9 + .14 * om
        return (s, s, s * .995, 1)

    v, t = griglia(P, chiusa=True, inverti=False)
    stoffa.aggiungi(v, t, c_gonna)
    # orlo a spessore e banda porpora
    giu = P[-1]
    v, t = tubo(giu + [giu[0]], .014, 6, tappi=False)
    orlo.aggiungi(v, t, (.95, .95, .95), 1)
    banda = [[punto_toga(y, th, .004) + V(0, .018 * math.sin(th * 3 + .7) + .01 * math.sin(th * 7), 0) if y < .2 else punto_toga(y, th, .004) for th in ang] for y in (.205, .175, .15)]
    v, t = griglia(banda, chiusa=True, inverti=False)
    orlo.aggiungi(v, t, (1, 1, 1), 1)
    for j in range(0, nth, 2):  # punti di cucitura sopra la banda
        a, b = punto_toga(.228, ang[j], .006), punto_toga(.228, ang[j] + .028, .006)
        v, t = tubo([a, b], .0035, 4)
        filo.aggiungi(v, t, (.8, .72, .6), 1)
    # busto della tunica, con scollo e pieghe leggere
    quote2 = np.linspace(1.80, 1.05, 34)

    def punto_busto(y, th, extra=.012):
        pieghe = .006 * math.sin(th * 13 + y * 7) * max(0, min(1, (1.55 - y) * 3)) + .004 * math.sin(th * 29 - y * 23)
        return raggio_busto(f, y, th, extra + pieghe)

    def scollo(th):  # scollo tondo, un po' piu' basso davanti
        return 1.745 - .06 * max(0, math.cos(th)) ** 2

    B = [[punto_busto(min(y, scollo(th)), th) for th in ang] for y in quote2]
    v, t = griglia(B, chiusa=True, inverti=False)
    stoffa.aggiungi(v, t, lambda p, k: (.9, .9, .895, 1))
    giro = [punto_busto(scollo(th), th, .016) for th in ang]
    v, t = tubo(giro + [giro[0]], .017, 8, tappi=False)
    orlo.aggiungi(v, t, (1, 1, 1), 1)
    # clavi: due strisce porpora verticali sulla tunica
    for s in (-1, 1):
        S = [[punto_busto(y, s * .42 + d, .016) for d in (-.07, -.035, 0, .035, .07)] for y in np.linspace(scollo(.42) - .02, 1.1, 24)]
        v, t = griglia(S, inverti=s > 0)
        v2, t2 = griglia(S, inverti=s <= 0)
        orlo.aggiungi(v, t, (.95, .95, .95), 1)
        orlo.aggiungi(v2, t2, (.95, .95, .95), 1)

    # balteus: la grande fascia di stoffa dalla spalla sinistra al fianco destro, davanti e dietro
    def fascia(percorso, largh, pieghe=4, bordo=True):
        n, w = len(percorso), 13
        S = []
        for i, (y, th, ex) in enumerate(percorso):
            y0, th0 = percorso[max(0, i - 1)][:2]
            y1, th1 = percorso[min(n - 1, i + 1)][:2]
            ty, tth = y1 - y0, (th1 - th0) * .3
            ln = math.hypot(ty, tth) or 1
            ny, nth_ = -tth / ln, ty / ln  # perpendicolare al percorso, nel piano quota/angolo
            riga = []
            for j in range(w):
                u = j / (w - 1) - .5
                L = largh * (.75 + .25 * math.sin(math.pi * i / (n - 1)))
                yy = y + ny * u * L
                tt = th + nth_ * u * L / .3
                rilievo = .016 * math.sin((u + .5) * math.pi * 2 * pieghe / 1.0 + i * .22) + .012
                base = raggio_busto(f, max(1.02, yy), tt, ex + rilievo) if yy >= 1.08 else punto_toga(max(.14, yy), tt, ex + rilievo)
                base[1] = yy
                riga.append(base)
            S.append(riga)

        def c(p, k):
            u = (k % w) / (w - 1) - .5
            s = .9 + .12 * math.sin((u + .5) * math.pi * 2 * pieghe + (k // w) * .22)
            return (s, s, s * .995, 1)

        for inv in (False, True):
            v, t = griglia(S, inverti=inv)
            stoffa.aggiungi(v, t, c)
        if bordo:
            for j, col in ((0, (1, 1, 1)), (w - 1, (1, 1, 1))):
                linea = [r[j] for r in S]
                v, t = tubo(linea, .0125, 6)
                (orlo if j == w - 1 else stoffa).aggiungi(v, t, col, 1)

    n = 40
    davanti, dietro = [], []
    for i in range(n):
        u = i / (n - 1)
        davanti.append((1.735 - .70 * u ** 1.15 + .02 * math.sin(math.pi * u), .85 - 1.85 * u, .042))
        dietro.append((1.735 - .68 * u, .95 + 2.6 * u + 1.2 * u * u * .0, .04))
    fascia(davanti, .27, 4)
    fascia(dietro + [], .27, 3, bordo=False)
    # giro in vita
    vita = [(1.07 + .035 * math.sin(i / 47 * 2 * math.pi + .8), i / 47 * 2 * math.pi, .03) for i in range(48)]
    fascia(vita, .13, 2, bordo=False)
    # il lembo che ricade dalla spalla sinistra lungo il fianco, a canne
    S = []
    for i in range(30):
        u = i / 29
        y = 1.70 - 1.30 * u
        riga = []
        for j in range(15):
            w = j / 14 - .5
            th = 1.22 + w * (.55 + .45 * u) + .12 * u
            ex = .055 + .032 * u + (.022 + .018 * u) * math.sin(w * math.pi * 7 + u * 2.2)
            base = raggio_busto(f, y, th, ex) if y >= 1.12 else punto_toga(y, th, ex)
            base[1] = y - .05 * math.cos(w * math.pi) * u
            riga.append(base)
        S.append(riga)

    def c_lembo(p, k):
        w = (k % 15) / 14 - .5
        s = .9 + .13 * math.sin(w * math.pi * 7 + (k // 15) / 29 * 2.2)
        return (s, s, s * .995, 1)

    for inv in (False, True):
        v, t = griglia(S, inverti=inv)
        stoffa.aggiungi(v, t, c_lembo)
    v, t = griglia([S[-3], S[-2], S[-1]], inverti=True)
    orlo.aggiungi([p + V(math.sin(1.3), 0, math.cos(1.3)) * .004 for p in v], t, (1, 1, 1), 1)
    for j in (0, 14):
        v, t = tubo([r[j] for r in S], .011, 6)
        stoffa.aggiungi(v, t, (1, 1, 1), 1)
    # fibula dorata sulla spalla
    fib = raggio_busto(f, 1.69, .82, .085)
    return stoffa, orlo, filo, fib


def disco(centro, verso, r, spess=.018):
    d = verso / np.linalg.norm(verso)
    pts = [centro - d * spess / 2, centro - d * spess * .3, centro + d * spess * .3, centro + d * spess / 2]
    return tubo(pts, [r * .8, r, r, r * .8], 20)


def fibula(c):
    m = M()
    verso = V(c[0], .25, c[2])
    v, t = disco(c, verso, .062, .026)
    m.aggiungi(v, t, (1, 1, 1), 1)
    d = verso / np.linalg.norm(verso)
    v, t = disco(c + d * .02, verso, .026, .022)
    m.aggiungi(v, t, (1.15, 1.1, .9), .6)
    lato = np.cross(d, V(0, 1, 0))
    lato /= np.linalg.norm(lato)
    su = np.cross(lato, d)
    for i in range(14):
        a = i / 14 * 2 * math.pi
        q = c + d * .012 + lato * math.cos(a) * .048 + su * math.sin(a) * .048
        v, t = disco(q, verso, .0085, .014)
        m.aggiungi(v, t, (.9, .85, .7), 1)
    return m


def braccio(s):
    """Braccio con gomito, polso e mano con cinque dita; origine = perno della spalla. s = -1 destro di chi guarda."""
    spalla, gomito, polso = V(0, -.02, 0), V(s * .085, -.33, -.02), V(s * .11, -.60, .07)
    pelle = fondi(cap(spalla, gomito, .083, .062), cap(gomito, gomito + (polso - gomito) * .45, .062, .064),
                  cap(gomito + (polso - gomito) * .4, polso, .064, .040), k=.035)
    asse = (polso - gomito) / np.linalg.norm(polso - gomito)
    palmo = ell(polso + asse * .065, (.043, .07, .056))
    mano = fondi(pelle, palmo, k=.035)
    base = polso + asse * .095
    for i, (z, ln) in enumerate(((.038, .062), (.013, .074), (-.013, .07), (-.037, .054))):
        a = base + V(0, 0, z)
        b = a + asse * ln * .6 + V(-s * .006, 0, 0)
        c_ = b + asse * ln * .5 + V(-s * .022, .004, 0)
        dito = fondi(cap(a, b, .0175, .0155), cap(b, c_, .0155, .013), k=.008)
        mano = fondi(mano, dito, k=.010)
    p0 = polso + asse * .03 + V(-s * .022, 0, .045)
    p1 = p0 + V(-s * .018, -.045, .026)
    p2 = p1 + V(-s * .012, -.04, -.004)
    mano = fondi(mano, fondi(cap(p0, p1, .025, .019), cap(p1, p2, .019, .0145), k=.01), k=.022)
    lo = V(min(0, s * .11) - .17, -.86, -.15)
    hi = V(max(0, s * .11) + .17, .11, .22)
    v, t = superficie(mano, lo, hi, .0085)

    def c(p, k):
        col = BIANCO
        col = mix(col, (1.02, .84, .80), .55 * g(p, gomito + V(0, 0, -.05), (.06, .06, .06)))
        col = mix(col, (1.03, .84, .80), .6 * max(0, min(1, (-.70 - p[1]) * 9)))  # punte delle dita
        col = mix(col, (.93, .82, .76), .3 * g(p, polso, (.07, .03, .07)))
        n = .975 + .05 * rnd.random()
        return (col[0] * n, col[1] * n, col[2] * n, 1.0)

    pelle_m = M().aggiungi(v, t, c)
    # manica corta della tunica con pieghe e orlo, sopra il braccio
    manica, orlo = M(), M()
    asse1 = (gomito - spalla) / np.linalg.norm(gomito - spalla)
    u1 = np.cross(asse1, V(0, 0, 1))
    u1 /= np.linalg.norm(u1)
    u2 = np.cross(asse1, u1)
    nth, nl = 56, 16
    P = []
    for i in range(nl + 1):
        u = i / nl
        centro = spalla + asse1 * (-.035 + .275 * u)
        r = .135 - .03 * u + (.006 if u > .9 else 0)
        P.append([centro + (u1 * math.cos(a) + u2 * math.sin(a)) * (r + .011 * u * math.sin(a * 7 + u * 4) + .004 * math.sin(a * 13 - u * 17))
                  for a in (j / nth * 2 * math.pi for j in range(nth))])
    # cupola sulla spalla
    for i in range(1, 8):
        a_ = i / 7 * math.pi / 2
        centro = spalla + asse1 * (-.035 - .10 * math.sin(a_))
        r = .135 * math.cos(a_) + .002
        P.insert(0, [centro + (u1 * math.cos(a) + u2 * math.sin(a)) * r for a in (j / nth * 2 * math.pi for j in range(nth))])
    for inv in (False, True):
        v, t = griglia(P, chiusa=True, inverti=inv)
        manica.aggiungi(v, t, lambda p, k: (.93, .93, .925, 1))
    fine = P[-1]
    v, t = tubo(fine + [fine[0]], .0125, 6, tappi=False)
    orlo.aggiungi(v, t, (1, 1, 1), 1)
    return {'pelle': pelle_m, 'stoffa': manica, 'orlo': orlo}


def gamba():
    """Gamba con ginocchio, caviglia, piede e calceus di cuoio; origine = anca."""
    ginocchio, caviglia = V(0, -.40, .012), V(0, -.74, 0)
    f = fondi(cap((0, 0, 0), ginocchio, .11, .068), ell(ginocchio + V(0, 0, .018), (.062, .068, .058)),
              cap(ginocchio, (0, -.53, -.012), .068, .082), cap((0, -.53, -.012), caviglia, .082, .046), k=.035)
    v, t = superficie(f, (-.15, -.80, -.15), (.15, .14, .15), .0125)
    pelle = M().aggiungi(v, t, lambda p, k: (*mix(BIANCO, (1.02, .86, .82), .5 * g(p, (0, -.4, .07), (.06, .05, .05))), 1.0))
    scarpa = fondi(cap((0, -.70, -.005), (0, -.80, -.01), .066, .075), ell((0, -.825, .055), (.088, .062, .155)),
                   ell((0, -.83, .13), (.075, .048, .085)), k=.035)
    v, t = superficie(scarpa, (-.14, -.93, -.15), (.14, -.60, .26), .0095)
    cuoio = M().aggiungi(v, t, lambda p, k: (1, 1, 1, 1))
    suola = M()
    S = [(math.sin(a) * .1, math.cos(a) * .172 + .05) for a in (i / 32 * 2 * math.pi for i in range(33))]
    v, t = tubo([V(x, -.878, z) for x, z in S], .019, 8, .8, tappi=False)
    suola.aggiungi(v, t, (.55, .5, .45), 1)
    v, t = tubo([V(0, -.882, -.10), V(0, -.882, .20)], [.075, .075], 16, .25)
    suola.aggiungi(v, t, (.55, .5, .45), 1)
    for y, r in ((-.645, .072), (-.70, .075)):  # lacci incrociati alla caviglia
        giro = [V(math.sin(a) * r, y + .012 * math.sin(a * 2), math.cos(a) * r) for a in (i / 28 * 2 * math.pi for i in range(29))]
        v, t = tubo(giro, .010, 6, tappi=False)
        cuoio.aggiungi(v, t, (.8, .75, .7), 1)
    for s in (-1, 1):
        v, t = tubo([V(s * .06, -.645, .035), V(0, -.705, .082), V(-s * .06, -.76, .075)], .009, 6)
        cuoio.aggiungi(v, t, (.8, .75, .7), 1)
    return {'pelle': pelle, 'cuoio': cuoio, 'suola': suola}


# =====================================================================
#  COTTURA: occlusione ambientale, livelli di dettaglio, file
# =====================================================================
def normali(v, t):
    n = np.zeros((len(v), 3))
    a, b, c = v[t[:, 0]], v[t[:, 1]], v[t[:, 2]]
    fn = np.cross(b - a, c - a)
    for i in range(3):
        np.add.at(n, t[:, i], fn)
    return n / np.maximum(np.linalg.norm(n, axis=1), 1e-12)[:, None]


def direzioni(n=26):
    out = []
    for i in range(n):
        u = (i + .5) / n
        r, a = math.sqrt(u), i * 2.39996
        out.append((r * math.cos(a), r * math.sin(a), math.sqrt(1 - u)))
    return out


DIR = direzioni()


def occlusione(mesh, occlusori, forza=.62, raggio=.28):
    """Scurisce i vertici che vedono poco cielo: pieghe, sotto il mento, tra le dita."""
    verts, tris, off = [], [], 0
    for o in occlusori:
        verts += o.v
        tris += [(a + off, b + off, c + off) for a, b, c in o.t]
        off += len(o.v)
    bvh = BVHTree.FromPolygons(verts, tris)
    v = np.array(mesh.v)
    nn = normali(v, np.array(mesh.t))
    for i, (p, n) in enumerate(zip(v, nn)):
        up = V(0, 0, 1) if abs(n[2]) < .9 else V(1, 0, 0)
        t1 = np.cross(up, n)
        t1 /= np.linalg.norm(t1) or 1
        t2 = np.cross(n, t1)
        start = Vector(p + n * .006)
        chiusi = 0.0
        for x, y, z in DIR:
            d = t1 * x + t2 * y + n * z
            hit, _, _, dist = bvh.ray_cast(start, Vector(d), raggio)
            if hit is not None:
                chiusi += 1 - dist / raggio * .6
        k = 1 - forza * min(1, chiusi / len(DIR) * 1.25)
        r, gg, b, ruv = mesh.c[i]
        # l'ombra della pelle resta calda, non grigia
        mesh.c[i] = (r * min(1, k * 1.07), gg * k, b * k * .985, ruv)


def decima(m, quota):
    """Semplifica con Blender; colori dal vertice piu' vicino di prima."""
    me = bpy.data.meshes.new('d')
    me.from_pydata([Vector(v) for v in m.v], [], [list(t) for t in m.t])
    ob = bpy.data.objects.new('d', me)
    bpy.context.scene.collection.objects.link(ob)
    mod = ob.modifiers.new('d', 'DECIMATE')
    mod.ratio = quota
    mod.use_collapse_triangulate = True
    dg = bpy.context.evaluated_depsgraph_get()
    nuova = bpy.data.meshes.new_from_object(ob.evaluated_get(dg))
    nuova.calc_loop_triangles()
    from mathutils.kdtree import KDTree
    kd = KDTree(len(m.v))
    for i, v in enumerate(m.v):
        kd.insert(v, i)
    kd.balance()
    out = M()
    out.v = [tuple(v.co) for v in nuova.vertices]
    out.c = [m.c[kd.find(v)[1]] for v in out.v]
    out.t = [tuple(t.vertices) for t in nuova.loop_triangles]
    bpy.data.objects.remove(ob)
    bpy.data.meshes.remove(me)
    return out


def b64(a):
    return base64.b64encode(a.tobytes()).decode()


def impacchetta(m):
    v = np.array(m.v, np.float64)
    t = np.array(m.t, np.uint32)
    n = normali(v, t.astype(np.int64))
    c = np.clip(np.array(m.c) * [160, 160, 160, 200], 0, 255)  # colore fino a 1.59, ruvidezza fino a 1.27
    grande = len(v) > 65535
    return {'p': b64(np.round(v * 8000).astype('<i2')), 'n': b64(np.round(n * 127).astype('i1')),
            'c': b64(np.round(c).astype('u1')), 'i': b64(t.astype('<u4' if grande else '<u2')), 'u': int(grande)}


def main():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    ft = campo_testa()
    v, t = superficie(ft, (-.5, -.14, -.46), (.5, .93, .52), .0095)
    testa = M().aggiungi(v, t, pelle_viso)
    # il sorriso: gli angoli della bocca e le guance salgono un poco
    testa.v = [(x, y + .024 * g(V(x, y, z), (.115 if x > 0 else -.115, .265, .37), (.05, .045, .1)) * (1.15 if x > 0 else 1), z) for x, y, z in testa.v]
    testa = decima(testa, .24)
    testa_bvh = BVHTree.FromPolygons(testa.v, testa.t)

    pal_su, pal_giu, ciglia = [], [], M()
    for i, o in enumerate(OCCHIO):
        su, giu = M(), M()
        v, t, c, bordo = palpebra(o, True, .57)
        su.aggiungi(v, t, c)
        v, t = tubo([p + (p - o) * .03 for p in bordo], [.0032 + .0065 * math.sin(math.pi * j / (len(bordo) - 1)) for j in range(len(bordo))], 5)
        su.aggiungi(v, t, (.2, .13, .12), 1)
        v, t, c, _ = palpebra(o, False, .50)
        giu.aggiungi(v, t, c)
        pal_su.append(su)
        pal_giu.append(giu)
    cap_ = capelli()
    sopr = sopracciglia(testa_bvh)
    ramo, foglie = alloro()

    stoffa, orlo, filo, fib = veste()
    spilla = fibula(fib)
    braccia = [braccio(-1), braccio(1)]
    gambe = gamba()
    for b in braccia:
        b['pelle'] = decima(b['pelle'], .32)
        b['stoffa'] = decima(b['stoffa'], .6)
    gambe['pelle'] = decima(gambe['pelle'], .25)
    gambe['cuoio'] = decima(gambe['cuoio'], .35)
    stoffa = decima(stoffa, .55)

    print('occlusione...')
    occhi_finti = []
    for o in OCCHIO:
        vv, tt, _ = occhio()
        occhi_finti.append(M().aggiungi([p + o for p in vv], tt))
    occ_testa = [testa, cap_, ramo, foglie, *pal_su, *pal_giu, *occhi_finti]
    occlusione(testa, occ_testa, .5, .2)
    occlusione(cap_, [testa, cap_, foglie], .55, .12)
    for m in pal_su + pal_giu:
        occlusione(m, occ_testa, .3, .1)
    for m in (stoffa, orlo):
        occlusione(m, [stoffa, orlo], .5, .16)
    for b in braccia:
        occlusione(b['pelle'], [b['pelle'], b['stoffa']], .5, .1)
        occlusione(b['stoffa'], [b['stoffa']], .4, .1)
    occlusione(gambe['pelle'], [gambe['pelle'], gambe['cuoio']], .5, .12)
    occlusione(gambe['cuoio'], [gambe['cuoio'], gambe['suola']], .45, .1)

    occhio_m = M()
    v, t, c = occhio()
    occhio_m.aggiungi(v, t, c)

    # parti: nome -> materiale -> mesh
    parti = {
        'testa': {'pelle': testa, 'capelli': cap_, 'sopracciglia': sopr, 'ramo': ramo, 'foglie': foglie},
        'occhio': {'occhio': occhio_m},
        'palpebra_s0': {'pelle': pal_su[0]}, 'palpebra_s1': {'pelle': pal_su[1]},
        'palpebre_giu': {'pelle': M().aggiungi(pal_giu[0].v, pal_giu[0].t).aggiungi(pal_giu[1].v, pal_giu[1].t)},
        'busto': {'stoffa': stoffa, 'orlo': orlo, 'filo': filo, 'oro': spilla},
        'braccio0': braccia[0], 'braccio1': braccia[1], 'gamba': gambe,
    }
    parti['palpebre_giu']['pelle'].c = pal_giu[0].c + pal_giu[1].c
    quote_lod = {'testa': .3, 'busto': .3, 'braccio0': .3, 'braccio1': .3, 'gamba': .3, 'occhio': .2,
                 'palpebra_s0': .4, 'palpebra_s1': .4, 'palpebre_giu': .4}
    dati = {'occhi': [list(map(float, o)) for o in OCCHIO], 'lod': [{}, {}]}
    tot = [0, 0]
    for nome, mats in parti.items():
        for liv in (0, 1):
            dati['lod'][liv][nome] = {}
            for mat, m in mats.items():
                if liv == 1 and mat == 'filo':
                    continue
                mm = m if liv == 0 else decima(m, quote_lod[nome])
                dati['lod'][liv][nome][mat] = impacchetta(mm)
                tot[liv] += len(mm.t)
                if liv == 0:
                    print(nome, mat, len(mm.v), len(mm.t))
    print('triangoli', tot)
    with open(os.path.join(ROOT, 'src3d', 'modelli_hd.js'), 'w') as f:
        f.write('// Generato da tools/blender/campione.py. Non modificare a mano.\nexport default ')
        f.write(json.dumps(dati, separators=(',', ':')) + ';\n')


main()
