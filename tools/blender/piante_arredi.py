"""Giardino e arredi."""
import math
PI = math.pi
M = {}


def modello(f):
    M[f.__name__] = f
    return f


# ---------- giardino ----------
def _foglia(k, lun, larg):
    """Fogliolina: un doppio cono schiacciato, a punta (8 triangoli)."""
    return k.muovi(k.palla(1, 1), s=(larg, larg * .22, lun))


def _chioma(k, p, r, colori, seme, quante):
    """Un ciuffo: nocciolo scuro morbido e tante foglie orientate seguendo la sua superficie."""
    base = k.metti(k.gobbe(k.palla(r * .86, 2), r * .35, 1.7), colori[0], p)
    dens = quante * .62 / (4 * PI * (r * .86) ** 2)
    for i, col in enumerate(colori[1:]):
        k.metti(k.sparsi(base, _foglia(k, .29, .14), dens * (1.0 if i == 0 else .5), .17 + .06 * i, seme + i * 13, .75, 1.3), col)


def _tronco(k, h, r, col):
    k.metti(k.gobbe(k.tronco_cono(r, r * .55, h, 12), r * .22, 4.0), col, (0, h / 2, 0))
    for i in range(5):  # radici
        a = i * 2 * PI / 5 + .4
        k.metti(k.bezier((math.cos(a) * r * .5, .42, math.sin(a) * r * .5), (math.cos(a) * r, .2, math.sin(a) * r),
                         (math.cos(a) * r * 1.3, .05, math.sin(a) * r * 1.3), (math.cos(a) * r * 2, .02, math.sin(a) * r * 2), r * .36, .03, 4, 3), col)


@modello
def quercia(k):
    _tronco(k, 2.5, .34, '#8a5a2b')
    for x, y, z in ((1.0, 3.0, -.2), (-.95, 2.8, .25), (.1, 3.6, .1), (-.2, 2.9, -.8)):
        k.metti(k.bezier((0, 1.9, 0), (x * .15, 2.5, z * .15), (x * .7, y - .3, z * .7), (x, y, z), .15, .05, 6, 8), '#8a5a2b')
    for p, r, col, seme, n in (((0, 3.7, 0), 1.3, ('#3f9d3a', '#4fae3f', '#6fd257'), 3, 120), ((-1.15, 2.95, .35), .9, ('#3f9d3a', '#44a038', '#5cc24a'), 7, 60),
                               ((1.2, 3.1, -.25), .95, ('#3f9d3a', '#4fae3f', '#5cc24a'), 11, 65), ((.25, 4.7, .15), .8, ('#44a038', '#5cc24a', '#6fd257'), 19, 50),
                               ((-.25, 3.1, -1.0), .8, ('#3f9d3a', '#44a038', '#5cc24a'), 23, 45), ((.45, 2.85, .95), .7, ('#44a038', '#4fae3f', '#6fd257'), 29, 40)):
        _chioma(k, p, r, col, seme, n)


@modello
def pino(k):
    _tronco(k, 1.7, .28, '#8a5a2b')
    for i in range(5):
        y, r = 1.75 + i * .78, 1.7 - i * .29
        base = k.metti(k.gobbe(k.tronco_cono(r * .72, .05, 1.25, 14), .16, 3.0), '#2a8043', (0, y, 0))
        ramo = k.muovi(k.cono(.11, 0, .52, 4), p=(0, 0, .2), rot=(PI * .62, 0, 0), s=(1, 1, .45))
        k.metti(k.copie(ramo, [(math.cos(a * 2 * PI / 15 + i) * r * .66, y - .45 + (a % 2) * .12, math.sin(a * 2 * PI / 15 + i) * r * .66) for a in range(15)]), '#2f8f4a')
        for a in range(13):  # frange di aghi verso l'esterno
            t = a * 2 * PI / 13 + i * .7
            k.metti(_foglia(k, .42, .13), '#3aa556' if a % 3 else '#2f8f4a', (math.cos(t) * r * .8, y - .52, math.sin(t) * r * .8), (.45, PI / 2 - t, 0))
    k.metti(k.tronco_cono(.2, 0, .6, 10), '#3aa556', (0, 5.45, 0))


@modello
def cespuglio(k):
    for p, r, seme in (((0, .48, 0), .52, 4), ((-.46, .34, .18), .36, 8), ((.44, .36, -.12), .38, 12), ((.12, .3, .42), .3, 16)):
        _chioma(k, p, r, ('#2f7d32', '#3f9d3a', '#55b84a'), seme, int(r * 80))
    for i in range(9):  # bacche e fiorellini
        a = i * 2.4
        k.S(.055, '#ffd23f' if i % 3 else '#ffffff', (math.cos(a) * (.2 + .05 * i), .82 - .045 * i, math.sin(a) * (.2 + .05 * i)), sub=1)


@modello
def palma(k):
    for i in range(9):  # tronco ad anelli, leggermente curvo
        k.Y(.3 - i * .012, .2 - i * .008, .46, '#9a6a3a' if i % 2 else '#8a5a2e',
            (.02 * i * i / 4, .22 + i * .4, 0), lati=8)
    cima = (.33, 3.72, 0)
    for i in range(7):
        a = i * 2 * PI / 7
        dx, dz = math.cos(a), math.sin(a)
        fine = (cima[0] + dx * 2.1, 3.1, dz * 2.1)
        k.metti(k.bezier(cima, (cima[0] + dx * .7, 4.5, dz * .7), (cima[0] + dx * 1.6, 4.3, dz * 1.6), fine, .08, .02, 5), '#2f7d32')
        for j in range(1, 8):  # foglioline
            t = j / 8
            x = cima[0] + dx * 2.1 * t
            y = 3.72 + math.sin(t * PI * .85) * .62 - t * t * .55
            z = dz * 2.1 * t
            for lato in (-1, 1):
                k.S(.3 * (1 - t * .5), '#3f9d3a', (x - dz * .2 * lato, y - .08, z + dx * .2 * lato),
                    (.42, .1, 1.15), 1, (0, -a + lato * .55, 0))
    for d in ((.2, .1), (-.05, -.18), (-.1, .15)):
        k.S(.16, '#c2862d', (cima[0] + d[0], 3.5, d[1]), sub=2)


@modello
def siepe(k):
    base = k.B(.96, .98, .96, "#2f9a45", (0, .52, 0), r=.12)
    k.metti(k.sparsi(base, _foglia(k, .17, .09), 17, .15, 2, .8, 1.25), "#3bae52")
    k.metti(k.sparsi(base, _foglia(k, .15, .08), 7, .2, 9, .8, 1.2), "#55b84a")


@modello
def ciuffo(k):
    """Erba alta: fili che si aprono a ventaglio."""
    for i in range(8):
        a = i * 2.4
        x, z, h = math.cos(a), math.sin(a), .28 + (i * 7 % 5) * .05
        k.metti(k.tronco_cono(.035, 0, h, 3), '#5cc24a' if i % 3 else '#3f9d3a', (x * .12, h * .46, z * .12), (z * .45, 0, -x * .45), (1, 1, .45))


@modello
def aiuola(k):
    """Fioriera di pietra lunga 2 con cespi fioriti."""
    k.B(2.0, .34, .7, '#cfc7b6', (0, .17, 0), r=.05)
    k.B(2.12, .1, .82, '#d8d0c0', (0, .38, 0), r=.04)
    k.B(1.86, .06, .56, '#5a3a22', (0, .42, 0))
    for i in range(6):
        x = -.76 + i * .3
        base = k.metti(k.palla(.19, 1), '#3f9d3a', (x, .52, (i % 2) * .12 - .06), s=(1, .8, 1))
        k.metti(k.sparsi(base, _foglia(k, .11, .06), 30, .09, i, .8, 1.2), '#55b84a')
        for j in range(5):
            a = j * 2.4 + i
            k.S(.062, ('#ff6fa5', '#ffd23f', '#ffffff', '#c77dff')[(i + j // 3) % 4], (x + math.cos(a) * .12, .66 + .03 * (j % 2), (i % 2) * .12 - .06 + math.sin(a) * .12), (1, .6, 1), 1)


@modello
def fiore(k):
    k.Y(.03, .025, .42, '#3a8a3a', (0, .21, 0), lati=5)
    for x, rz in ((-.09, .9), (.09, -.9)):
        k.S(.09, '#4aa845', (x, .13, 0), (1.3, .25, .7), 1, (0, 0, rz))
    petalo = k.muovi(k.palla(.085, 1), s=(1, .45, 1))
    k.metti(k.copie(petalo, [(math.cos(i * PI / 3) * .11, .44, math.sin(i * PI / 3) * .11) for i in range(6)]), '@petalo')
    k.S(.075, '#ffb300', (0, .46, 0), (1, .7, 1), 1)


@modello
def vaso(k):
    k.Y(.3, .42, .62, '#c4572f', (0, .31, 0), lati=16)
    k.metti(k.anello(.43, .07, lati=6, ris=18), '#d86a3c', (0, .66, 0), (PI / 2, 0, 0))
    k.metti(k.anello(.35, .03, lati=5), '#e8b08a', (0, .3, 0), (PI / 2, 0, 0))
    k.Y(.39, .39, .05, '#5a3a22', (0, .62, 0), lati=16)
    for q in (-1, 1):
        k.metti(k.anello(.12, .03, PI * 1.3, 5, 12), '#d86a3c', (q * .42, .46, 0), (0, 0, -q * PI / 2 - .6))
    for i in range(14):
        a = i * 2 * PI / 14
        k.S(.028, '#f1d9a8', (math.cos(a) * .37, .36, math.sin(a) * .37), sub=1)
    foglia = k.muovi(k.palla(.14, 1), s=(1, .35, .65))
    for p, r, s in (((0, 1.1, 0), .46, 2), ((-.33, .92, .15), .32, 5), ((.36, .95, -.1), .34, 8), ((0, 1.55, 0), .3, 12)):
        base = k.S(r, '#3f9d3a', p)
        k.metti(k.sparsi(base, foglia, 14, .2, s, .8, 1.4), '#55b84a')


@modello
def fontana(k):
    pietra, scura, acqua = '#cdbf9f', '#b3a380', '#58b8e8'
    k.Y(4.55, 4.55, .18, scura, (0, .09, 0), lati=24)
    k.metti(k.anello(3.95, .32, lati=8, ris=32), pietra, (0, .42, 0), (PI / 2, 0, 0))
    k.Y(3.75, 3.75, .3, acqua, (0, .35, 0), lati=32)
    k.metti(k.copie(k.scatola(.42, .72, .42, .08), [(math.cos(i * PI / 6) * 4.1, .42, math.sin(i * PI / 6) * 4.1) for i in range(12)]), pietra)
    k.metti(k.onde(k.cono(.55, .4, 1.5, 32), 10, .1), pietra, (0, .3, 0))
    k.Y(.75, 1.35, .3, pietra, (0, 1.68, 0), lati=24)
    k.metti(k.anello(1.3, .1, ris=24), scura, (0, 1.84, 0), (PI / 2, 0, 0))
    k.Y(1.2, 1.2, .08, acqua, (0, 1.82, 0), lati=24)
    k.Y(.22, .16, .8, pietra, (0, 2.2, 0))
    k.Y(.3, .62, .2, pietra, (0, 2.65, 0), lati=16)
    k.S(.2, scura, (0, 2.9, 0))
    for i in range(8):  # zampilli
        a = i * PI / 4
        x, z = math.cos(a), math.sin(a)
        k.metti(k.bezier((x * .5, 2.72, z * .5), (x * .95, 3.2, z * .95), (x * 1.3, 2.7, z * 1.3), (x * 1.5, 1.85, z * 1.5), .045, .015, 4, 10), '#bfe8ff')


@modello
def colonna(k):
    """Colonna scanalata della sala d'onore: alta 3.4."""
    k.B(1.3, .24, 1.3, '#cdbf9f', (0, .12, 0))
    k.metti(k.anello(.5, .11, ris=20), '#efe6d2', (0, .35, 0), (PI / 2, 0, 0))
    k.metti(k.onde(k.cono(.48, .4, 2.6, 64), 16, .09), '#efe6d2', (0, .38, 0))
    k.metti(k.anello(.43, .07, ris=20), '#efe6d2', (0, 3.0, 0), (PI / 2, 0, 0))
    k.Y(.42, .56, .2, '#efe6d2', (0, 3.14, 0), lati=16)
    k.B(1.2, .24, 1.2, '#cdbf9f', (0, 3.36, 0))


@modello
def panca(k):
    for z in (-.26, 0, .26):
        k.B(2.3, .12, .22, '#c28a4a', (0, .57, z), r=.05)
    for y in (.86, 1.1):
        k.B(2.3, .18, .1, '#a9733a', (0, y, -.4), (-.12, 0, 0), r=.04)
    ferro = '#4a3a2a'
    for x in (-.95, .95):
        k.metti(k.bezier((x, 0, .34), (x, .3, .22), (x, .3, .4), (x, .52, .3), .065, lati=6), ferro)
        k.metti(k.bezier((x, 0, -.38), (x, .5, -.3), (x, .7, -.42), (x, 1.2, -.48), .065, lati=6), ferro)
        k.metti(k.bezier((x, .55, .34), (x, .95, .42), (x, .85, 0), (x, .85, -.4), .05, lati=6), ferro)
        k.B(.14, .08, .7, ferro, (x, .48, -.02))


@modello
def reception(k):
    k.B(1.4, 1.15, 1.5, '#a8672a', (0, .58, 0), r=.1)
    k.B(1.55, .12, 1.65, '#6b4a24', (0, .06, 0))
    for z in (.77,):
        for x in (-.38, .38):
            k.B(.58, .78, .04, '#8a5220', (x, .62, z))
            k.B(.4, .58, .05, '#b97a36', (x, .62, z + .005))
    k.B(1.6, .14, 1.8, '#f1d9a8', (0, 1.22, .03), r=.06)
    k.B(1.45, .06, 1.6, '#d4a017', (0, 1.12, .03))
    k.Y(.17, .17, .04, '#8a8a92', (-.5, 1.31, .4))
    k.S(.13, '#e8c040', (-.5, 1.35, .4), (1, .7, 1))  # campanello
    k.B(.36, .05, .5, '#2a6fd6', (.45, 1.32, .35), (0, .3, 0))
    k.B(.32, .03, .46, '#fff8e8', (.45, 1.36, .35), (0, .3, 0))


@modello
def leggio(k):
    l = '#5a3d24'
    k.Y(.1, .07, 1.1, l, (0, .55, 0), lati=8)
    k.B(.62, .08, .42, l, (0, .04, 0))
    for y in (.16, .95):
        k.metti(k.anello(.11, .035), '#c9a15a', (0, y, 0), (PI / 2, 0, 0))
    k.B(1.14, .79, .08, '#6b4a24', (0, 1.25, 0), (-.6, 0, 0))


# ---------- espositori ----------
def _teca_montanti(k, hx, hz, y, h, col='#e2d6b8', r=.04):
    k.metti(k.copie(k.scatola(r * 2, h, r * 2), [(a * hx, y, b * hz) for a in (-1, 1) for b in (-1, 1)]), col)


def _teca_cornice(k, hx, hz, y, col='#e2d6b8', r=.04):
    """Bordo superiore senza coperchio: dall'alto il reperto deve vedersi."""
    for q in (-1, 1):
        k.B(hx * 2 + r * 2, r * 2, r * 2, col, (0, y, q * hz))
        k.B(r * 2, r * 2, hz * 2 - r * 2, col, (q * hx, y, 0))


@modello
def vetrina(k):
    k.B(1.6, .14, 1.6, '@legno', (0, .07, 0))
    k.B(1.45, .86, 1.45, '#7a4a22', (0, .55, 0), r=.08)
    for a in range(4):
        rot = a * PI / 2
        x, z = math.sin(rot), math.cos(rot)
        k.B(1.06, .58, .04, '@legno', (x * .73, .55, z * .73), (0, rot, 0))
        k.B(.86, .4, .05, '#8a5a2e', (x * .735, .55, z * .735), (0, rot, 0))
    k.B(1.68, .14, 1.68, '#f1d9a8', (0, 1.02, 0), r=.05)
    k.B(1.55, .05, 1.55, '@fregio', (0, .94, 0))
    _teca_montanti(k, .74, .74, 1.76, 1.36)
    _teca_cornice(k, .74, .74, 2.46)


@modello
def libreria(k):
    k.B(1.66, 2.6, .08, '@legno', (0, 1.3, 0))
    for q in (-1, 1):
        k.B(.12, 2.7, .92, '@legno', (q * .85, 1.35, 0))
        k.Y(.11, 0, .22, '@fregio', (q * .85, 2.98, 0), lati=8)
        k.S(.09, '@fregio', (q * .85, 2.85, 0))
    k.B(1.86, .16, 1.0, '@legno', (0, 2.72, 0))
    k.B(1.78, .08, .96, '@fregio', (0, 2.62, 0))
    k.B(1.86, .2, 1.0, '@legno', (0, .1, 0))
    for r, y in enumerate((.45, 1.15, 1.85)):
        x, i = -.72, 0
        while x < .66:
            w, h = .09 + (i * 7 + r) % 4 * .03, .42 + (i * 5 + r * 2) % 4 * .06
            col = '@libro%d' % ((i + r) % 4)
            k.B(w, h, .34, col, (x + w / 2, y + h / 2 + .04, .25), r=.015)
            k.B(w + .005, .04, .35, '#f1d9a8', (x + w / 2, y + h - .05, .25))
            x += w + .02
            i += 1
    for y in (.4, 1.1, 1.8, 2.52):
        k.B(1.6, .07, .88, '@fregio', (0, y, 0))


@modello
def bacheca(k):
    k.B(1.8, .18, 1.3, '@legno', (0, .85, 0))
    for a in (-1, 1):
        for b in (-1, 1):
            k.metti(k.bezier((a * .74, 0, b * .5), (a * .9, .3, b * .62), (a * .64, .5, b * .42), (a * .76, .8, b * .5), .05, .085, 6), '@legno')
    k.B(1.7, .06, 1.2, '#f1d9a8', (0, .97, 0))
    for z in (-.66, .66):
        k.metti(k.copie(k.palla(.035, 1), [(-.7 + i * .2, .85, z) for i in range(8)]), '@fregio')
    _teca_montanti(k, .86, .61, 1.16, .34, '@fregio', .025)
    for z in (-.63, .63):
        k.B(1.78, .045, .05, '@fregio', (0, 1.34, z))
    for x in (-.88, .88):
        k.B(.05, .045, 1.3, '@fregio', (x, 1.34, 0))


@modello
def rotonda(k):
    k.Y(.95, .95, .12, '@fregio', (0, .06, 0), lati=24)
    k.metti(k.onde(k.cono(.84, .76, .84, 72), 18, .045), '@legno', (0, .1, 0))
    k.Y(.88, .88, .12, '@fregio', (0, 1.0, 0), lati=24)
    k.metti(k.copie(k.segmento((0, -.65, 0), (0, .65, 0), .025, 5), [(math.cos(i * PI / 3) * .75, 1.74, math.sin(i * PI / 3) * .75) for i in range(6)]), '@fregio')
    k.metti(k.anello(.75, .035), '@fregio', (0, 2.43, 0), (PI / 2, 0, 0))


@modello
def cassettiera(k):
    k.B(1.6, 1.0, 1.1, '@legno', (0, .6, 0))
    for a in (-1, 1):
        for b in (-1, 1):
            k.S(.11, '@fregio', (a * .68, .09, b * .44), (1, .9, 1))
    for y in (.3, .61, .92):
        for q in (-1, 1):
            k.B(1.42, .26, .05, '#8a5a2e', (0, y, q * .56))
            k.B(1.3, .17, .06, '@legno', (0, y, q * .565))
            for x in (-.3, .3):
                k.metti(k.anello(.06, .016, PI, 5, 8), '@fregio', (x, y + .02, q * .61), (0, 0, PI))
    k.B(1.72, .1, 1.22, '@fregio', (0, 1.14, 0))
    _teca_montanti(k, .59, .44, 1.6, .84, '@fregio', .025)
    _teca_cornice(k, .59, .44, 2.03, '@fregio', .025)


@modello
def teca_grande(k):
    """Vetrina doppia, lunga 6: il gioco la allunga sulla distanza dei due oggetti."""
    k.B(6, .9, 1.5, '@legno', (0, .5, 0))
    k.B(6.1, .14, 1.6, '#6b4a24', (0, .07, 0))
    for q in (-1, 1):
        for x in (-2.3, -1.15, 0, 1.15, 2.3):
            k.B(.95, .6, .04, '#8a5a2e', (x, .52, q * .76))
            k.B(.75, .42, .05, '@legno', (x, .52, q * .765))
    k.B(6.15, .14, 1.65, '#f1d9a8', (0, 1.02, 0))
    k.metti(k.copie(k.scatola(.08, 1.34, .08), [(x, 1.76, q * .74) for x in (-2.97, -1, 1, 2.97) for q in (-1, 1)]), '#e2d6b8')
    _teca_cornice(k, 2.97, .74, 2.45, '@fregio')


@modello
def piedistallo(k):
    k.B(1.5, .2, 1.5, '#b9ae97', (0, .1, 0))
    k.B(1.24, 1.08, 1.24, '#cfc6b3', (0, .74, 0), r=.05)
    for a in range(4):
        rot = a * PI / 2
        k.B(.82, .7, .05, '#e2dac8', (math.sin(rot) * .625, .72, math.cos(rot) * .625), (0, rot, 0))
        k.S(.09, '@fregio', (math.sin(rot) * .66, .72, math.cos(rot) * .66), (1, 1, 1), 1)
    k.B(1.38, .1, 1.38, '#cfc6b3', (0, 1.3, 0))
    k.B(1.55, .14, 1.55, '#e2dac8', (0, 1.41, 0), r=.05)


@modello
def rocco(k):
    k.B(1.2, .2, 1.2, '#cfc6b3', (0, .1, 0))
    k.metti(k.anello(.45, .09), '#e2dac8', (0, .27, 0), (PI / 2, 0, 0))
    k.metti(k.onde(k.cono(.44, .38, 1.05, 48), 12, .09), '#e2dac8', (0, .22, 0))
    k.Y(.4, .52, .16, '#e2dac8', (0, 1.27, 0), lati=16)
    k.B(1.12, .18, 1.12, '#cfc6b3', (0, 1.42, 0))


@modello
def gradini(k):
    for w, y, col in ((1.6, 0, '#d8cfbb'), (1.25, .3, '@legno'), (.9, .6, '#d8cfbb')):
        k.B(w, .3, w, col, (0, y + .15, 0))
        k.B(w + .05, .05, w + .05, '#b9ae97', (0, y + .28, 0))
    k.B(1.0, .08, 1.0, '@fregio', (0, .94, 0))


@modello
def masso(k):
    k.metti(k.gobbe(k.palla(.85, 3), .55, 1.6), '#8a8174', (0, .6, 0), s=(1, .8, 1))
    for p, r in (((.75, .15, .45), .24), ((-.7, .12, .55), .18), ((.3, .1, -.8), .2)):
        k.metti(k.gobbe(k.palla(r, 2), r * .6, 3), '#7d7468', p)


@modello
def asta(k):
    k.Y(.55, .46, .14, '#5a4a38', (0, .07, 0), lati=16)
    k.Y(.34, .24, .14, '#6b5a45', (0, .2, 0), lati=16)
    k.Y(.08, .06, 1.5, '#6b5a45', (0, .95, 0), lati=10)
    for y in (.4, 1.5):
        k.metti(k.anello(.09, .035), '@fregio', (0, y, 0), (PI / 2, 0, 0))
    k.Y(.1, .3, .12, '@fregio', (0, 1.75, 0), lati=16)


@modello
def cavalletto(k):
    for x, z in ((-.4, .25), (.4, .25), (0, -.45)):
        k.metti(k.segmento((x, 0, z), (x * .12, 2.25, z * .1), .045), '@legno')
    k.B(1.3, 1.0, .08, '#f6ecd2', (0, 1.55, .12), (-.12, 0, 0))
    for q in (-1, 1):
        k.B(.07, 1.08, .11, '@fregio', (q * .66, 1.55, .12), (-.12, 0, 0))
        k.B(1.39, .07, .11, '@fregio', (0, 1.55 + q * .52, .12 - q * .062), (-.12, 0, 0))
    k.B(1.4, .08, .2, '@legno', (0, 1.0, .2))


@modello
def stendardo(k):
    k.B(.9, .2, .9, '#5a4a38', (0, .1, 0))
    k.Y(.07, .05, 2.6, '@legno', (0, 1.4, 0), lati=8)
    k.metti(k.segmento((-.68, 2.62, 0), (.68, 2.62, 0), .045), '@fregio')
    for x in (-.7, .7):
        k.S(.08, '@fregio', (x, 2.62, 0))
    k.Y(.09, 0, .3, '@fregio', (0, 2.9, 0), lati=8)
    k.B(1.2, 1.4, .05, '@fregio', (0, 1.9, .08))
    for x in (-.4, 0, .4):  # frange a punta
        k.metti(k.cono(.2, 0, .3, 4), '@fregio', (x, 1.2, .08), (PI, PI / 4, 0), (1, 1, .2))
    k.B(1.0, 1.2, .06, '#f6ecd2', (0, 1.9, .08))


@modello
def stele(k):
    k.B(1.4, .25, .8, '#8a8174', (0, .12, 0))
    k.B(1.1, 1.75, .35, '#bdb3a2', (0, 1.1, 0))
    k.Y(.55, .55, .35, '#bdb3a2', (0, 1.97, 0), (PI / 2, 0, 0), lati=24)
    k.metti(k.anello(.45, .03, PI), '#8a8174', (0, 1.98, .18))
    for i in range(6):
        for j in range(4):
            if (i * 3 + j) % 5:
                k.B(.13 + (i + j) % 3 * .04, .06, .03, '#8a8174', (-.36 + j * .24, .45 + i * .17, .18))


# ---------- lesene agli estremi dei muri (dietro = z<0, sporgono di .22) ----------
def _base(k, col):
    k.B(.86, .3, .36, col, (0, .15, .1), r=.05)
    k.B(.74, .12, .3, col, (0, .36, .09), r=.04)


@modello
def lesena_classica(k):
    st, cp = '#efe6d2', '#cdbf9f'
    _base(k, cp)
    k.B(.56, 2.5, .2, st, (0, 1.67, .06), r=.03)
    for x in (-.17, 0, .17):
        k.B(.07, 2.2, .06, cp, (x, 1.65, .17), r=.02)
    k.B(.66, .1, .3, cp, (0, 2.95, .09))
    k.B(.78, .14, .34, st, (0, 3.2, .1), r=.04)
    for q in (-1, 1):
        k.metti(k.anello(.09, .035, lati=5, ris=12), st, (q * .24, 3.06, .2))
    for x in (-.13, 0, .13):
        k.metti(_foglia(k, .13, .06), st, (x, 3.02, .2), (PI / 2.3, 0, 0))


@modello
def lesena_egizia(k):
    st = '#e0c088'
    _base(k, '#c9a35c')
    k.metti(k.onde(k.tronco_cono(.27, .22, 2.45, 48), 8, .1), st, (0, 1.62, .06))
    for y, c in ((.6, '@tinta'), (.74, '#d4a017'), (2.55, '#d4a017'), (2.69, '@tinta')):
        k.metti(k.anello(.25, .045, lati=5, ris=20), c, (0, y, .06), (PI / 2, 0, 0))
    k.Y(.23, .42, .38, '@tinta', (0, 3.03, .06), lati=16)
    for i in range(7):
        a = -1.2 + i * .4
        k.metti(_foglia(k, .24, .05), '#d4a017', (math.sin(a) * .3, 3.03, .06 + math.cos(a) * .3), (-1.15, a, 0))
    k.B(.82, .12, .42, '#c9a35c', (0, 3.28, .08))


@modello
def lesena_legno(k):
    l, s = '#8a5a2b', '#6b4423'
    _base(k, '#8a8174')
    k.metti(k.gobbe(k.tronco_cono(.2, .18, 2.75, 14), .035, 5.0), l, (0, 1.8, .08))
    for y in (.6, .72, 2.72, 2.84):
        k.metti(k.anello(.2, .04, lati=5, ris=16), '#d8b45a', (0, y, .08), (PI / 2, 0, 0))
    k.B(.9, .16, .34, s, (0, 3.22, .09), r=.04)
    for q in (-1, 1):
        k.metti(k.segmento((q * .08, 2.75, .12), (q * .4, 3.16, .12), .065), s)


@modello
def lesena_mattoni(k):
    _base(k, '@tinta')
    for i in range(14):
        y = .5 + i * .19
        for x in ((-.17, .17) if i % 2 else (-.255, 0, .255)):
            w = .31 if i % 2 else (.14 if x else .33)
            k.B(w, .17, .24, '#c9a26a' if (i + int(x * 10)) % 3 else '#b48a55', (x, y, .05), r=.02)
    k.B(.74, .2, .32, '@tinta', (0, 3.2, .08), r=.03)
    for x in (-.27, -.09, .09, .27):
        k.B(.11, .12, .34, '#d4a017', (x, 3.02, .08), r=.02)


@modello
def lesena_lacca(k):
    r, o = '#9a2f24', '#d4a017'
    k.metti(k.tronco_cono(.33, .26, .28, 20), '#9a958c', (0, .14, .08))
    k.metti(k.tronco_cono(.2, .19, 2.6, 24), r, (0, 1.58, .08))
    for y in (.34, .5, 2.62, 2.8):
        k.metti(k.anello(.2, .03, lati=5, ris=20), o, (0, y, .08), (PI / 2, 0, 0))
    for i, (w, y) in enumerate(((.5, 2.95), (.72, 3.1), (.94, 3.25))):  # mensole a gradini
        k.B(w, .1, .3 + i * .02, '#3f2a1c' if i != 1 else r, (0, y, .09), r=.025)
        for q in (-1, 1):
            k.B(.1, .14, .32, o, (q * w / 2, y, .09), r=.02)


@modello
def lesena_minoica(k):
    """Colonna di Cnosso: fusto rosso che si allarga verso l'alto, capitello nero a cuscino."""
    _base(k, '#d8cfbb')
    k.metti(k.tronco_cono(.18, .27, 2.45, 24), '@tinta', (0, 1.65, .08))
    k.Y(.32, .32, .1, '#d4a017', (0, 2.93, .08), lati=24)
    k.metti(k.palla(.36, 3), '#2b2b2b', (0, 3.07, .08), s=(1, .42, 1))
    k.B(.86, .14, .42, '#2b2b2b', (0, 3.27, .1), r=.04)


@modello
def lesena_persiana(k):
    """Colonna di Persepoli: base a campana, fusto scanalato, capitello con due teste."""
    st = '#d5cab2'
    k.metti(k.tronco_cono(.34, .2, .42, 24), '#b9ae97', (0, .21, .08))
    k.metti(k.onde(k.tronco_cono(.2, .18, 2.25, 48), 12, .09), st, (0, 1.52, .08))
    k.B(.34, .26, .3, st, (0, 2.78, .08), r=.05)
    k.B(.3, .34, .28, '@tinta', (0, 3.08, .08), r=.05)
    for q in (-1, 1):
        k.S(.15, st, (q * .32, 3.14, .08), (1.25, 1, .9))
        k.metti(k.bezier((q * .12, 3.0, .08), (q * .25, 2.95, .08), (q * .3, 3.0, .08), (q * .34, 3.12, .08), .09, .07, 6, 6), st)
        k.metti(k.tronco_cono(.05, 0, .22, 6), '#d4a017', (q * .38, 3.32, .08), (0, 0, -q * .5))
