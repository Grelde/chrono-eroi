"""I reperti dell'ala della Preistoria. Stesse regole di reperti.py; i nomi cominciano per 'pr_'."""
import math
from piante_arredi import modello, PI
from reperti import (_base, MARMO, ORO, COCCIO, COCCIO2, PIETRA, PIETRA2, LEGNO, LEGNO2, CUOIO, NERO,
                     BIANCO, FOGLIA, FOGLIA2)

OSSO, OSSO2, AVORIO = '#e8dcc0', '#c9b995', '#f3ead2'
ARDESIA, ARDESIA2 = '#8b8478', '#6f685e'
SELCE, SELCE2 = '#a8967a', '#85735a'
SABBIA, OCRA, ROSSO_OCRA = '#c9a06a', '#c8862a', '#9a3f24'
RAME, RAME2, AMBRA, AMBRA2 = '#c06a38', '#a2522a', '#e09222', '#f2b33d'
PAGLIA, PAGLIA2, SCURO = '#d9b23c', '#b8912a', '#3a2a1c'


def _seg(k, a, b, r, col, lati=7):
    k.metti(k.segmento(a, b, r, lati), col)


def _cur(k, a, h1, h2, b, r0, r1, col, lati=7, ris=12):
    k.metti(k.bezier(a, h1, h2, b, r0, r1, lati, ris), col)


def _lastra(k, w=.9, d=.6, h=.16, col=ARDESIA):
    k.B(w, h, d, col, (0, h / 2, 0), (0, .06, 0), r=.07)
    return h


# ---------- fossili ----------
def _conchiglia(k, c, R, col, col2):
    """La spirale dell'ammonite: camere sempre piu' piccole, con le costole."""
    cx, cy, z = c
    n = 30
    for i in range(n):
        t = i / (n - 1)
        a = -1.2 + t * PI * 4.2
        d = R * (.04 + .74 * t ** 1.6)
        r = R * (.05 + .2 * t ** 1.4)
        x, y = cx + math.cos(a) * d, cy + math.sin(a) * d
        k.S(r, col if i % 2 else col2, (x, y, z), (1, 1, .55), 2)


@modello
def pr_ammonite(k):
    _base(k, .8, .4, .1)
    _conchiglia(k, (.0, .55, 0), .45, OSSO2, SABBIA)


@modello
def pr_trilobite(k):
    _base(k, .75, .45, .08)
    k.B(.72, .86, .14, ARDESIA, (0, .53, -.08), (-.16, 0, 0), r=.09)
    k.S(1, SELCE, (0, .8, .04), (.25, .13, .08), 3)  # la testa
    for q in (-1, 1):
        k.S(.045, SELCE2, (q * .11, .82, .11), sub=1)
        _cur(k, (q * .2, .76, .04), (q * .32, .66, .04), (q * .32, .52, .03), (q * .26, .42, .02), .025, .006, SELCE)
    for i in range(8):  # i segmenti del torace
        w = .22 - i * .017
        y = .68 - i * .055
        k.S(1, SELCE if i % 2 else SELCE2, (0, y, .04 - i * .01), (w, .03, .05), 2)
        k.S(1, SELCE2 if i % 2 else SELCE, (0, y, .07 - i * .01), (w * .4, .034, .05), 2)
    k.S(1, SELCE, (0, .24, -.01), (.09, .07, .05), 2)


def _uovo(k, x, y, z, s, col):
    k.S(1, col, (x, y + .19 * s, z), (.14 * s, .2 * s, .14 * s), 3)
    for i in range(5):
        a = i * 1.3
        k.S(.018 * s, OSSO2, (x + math.sin(a) * .11 * s, y + (.12 + (i % 3) * .07) * s, z + math.cos(a) * .115 * s), (1, 1, .4), 1)


@modello
def pr_uovo(k):
    _base(k, .6, .5, .08)
    k.metti(k.anello(.19, .06, lati=7, ris=18), PAGLIA2, (0, .14, 0), (PI / 2, 0, 0))
    _uovo(k, 0, .1, 0, 1.75, AVORIO)
    _seg(k, (-.04, .66, .23), (.03, .55, .24), .008, SCURO, 4)
    _seg(k, (.03, .55, .24), (-.02, .47, .24), .008, SCURO, 4)


def _cranio_rex(k, x, y, z, s):
    k.S(.13 * s, OSSO, (x, y + .05 * s, z), (1.1, .9, .8))
    k.B(.3 * s, .12 * s, .14 * s, OSSO, (x + .2 * s, y + .04 * s, z), r=.04)
    k.B(.28 * s, .06 * s, .12 * s, OSSO2, (x + .18 * s, y - .12 * s, z), (0, 0, -.22), r=.02)
    k.S(.04 * s, SCURO, (x + .02 * s, y + .08 * s, z + .1 * s), sub=1)
    for i in range(6):
        k.Y(.018 * s, 0, .05 * s, BIANCO, (x + (.1 + i * .045) * s, y - .04 * s, z + .055 * s), (PI, 0, 0), lati=5)


def _scheletro(k, spina, costole, col=OSSO):
    for i in range(len(spina) - 1):
        _seg(k, spina[i], spina[i + 1], .028, col)
        k.S(.045, col, spina[i], sub=1)
    for i, lung in costole:
        x, y, z = spina[i]
        for q in (-1, 1):
            _cur(k, (x, y, z), (x + .04, y - lung * .1, z + q * .13), (x + .05, y - lung * .7, z + q * .14),
                 (x + .02, y - lung, z + q * .06), .016, .006, col, 5, 8)


@modello
def pr_tirex(k):
    _base(k, 1.0, .55, .08)
    spina = [(-.52, .36, 0), (-.34, .52, 0), (-.14, .62, 0), (.06, .66, 0), (.2, .74, 0), (.24, .9, 0)]
    _scheletro(k, spina, ((2, .26), (3, .28), (4, .2)))
    _cranio_rex(k, .25, .96, 0, 1.0)
    for q in (-1, 1):
        _seg(k, (-.12, .6, q * .06), (.02, .38, q * .14), .04, OSSO)
        _seg(k, (.02, .38, q * .14), (-.08, .22, q * .15), .03, OSSO)
        _seg(k, (-.08, .22, q * .15), (.04, .1, q * .15), .025, OSSO2)
        _seg(k, (.04, .1, q * .15), (.16, .095, q * .15), .022, OSSO2)
        _seg(k, (.18, .68, q * .07), (.28, .56, q * .11), .016, OSSO)
        _seg(k, (.28, .56, q * .11), (.36, .6, q * .11), .012, OSSO2)


@modello
def pr_sauro(k):
    _base(k, 1.05, .45, .08)
    spina = [(-.56, .2, 0), (-.4, .36, 0), (-.2, .46, 0), (.02, .5, 0), (.18, .48, 0), (.3, .62, 0), (.36, .82, 0), (.44, .98, 0)]
    _scheletro(k, spina, ((2, .22), (3, .26), (4, .2)))
    k.S(.07, OSSO, (.49, .99, 0), (1.35, .8, .8))
    k.S(.018, SCURO, (.5, 1.01, .055), sub=1)
    for x in (-.2, .16):
        for q in (-1, 1):
            _seg(k, (x, .45, q * .08), (x + .02, .25, q * .13), .035, OSSO)
            _seg(k, (x + .02, .25, q * .13), (x, .09, q * .13), .028, OSSO2)


@modello
def pr_ambra(k):
    _base(k, .6, .45, .14, NERO)
    k.S(1, AMBRA, (-.02, .46, -.03), (.33, .34, .13), 3)
    k.S(1, AMBRA2, (-.1, .54, .02), (.17, .16, .11), 2)
    # l'insetto, appena sotto la superficie
    k.S(.05, SCURO, (.03, .43, .1), (1.5, .9, .5), 2)
    k.S(.03, SCURO, (.12, .46, .1), sub=1)
    for q in (-1, 1):
        k.S(.06, OSSO, (0, .46 + q * .06, .105), (1.5, .55, .12), 1)
        for i in range(3):
            _seg(k, (-.03 + i * .045, .43, .11), (-.09 + i * .07, .43 + q * .11, .09), .007, SCURO, 4)


def _piede(k, x, y, z, s, col, gira=0.0):
    k.S(1, col, (x, y, z), (.075 * s, .022, .11 * s), 2, (0, gira, 0))
    for i in range(5):
        k.S((.03 - i * .003) * s, col, (x + (-.06 + i * .032) * s, y, z - (.14 - i * .012) * s), (1, .6, 1.1), 1)


@modello
def pr_orma(k):
    h = _lastra(k, .9, .7, .2, SABBIA)
    for i in range(3):  # tre dita, l'impronta di un dinosauro
        a = -.55 + i * .55
        _cur(k, (0, h, .1), (math.sin(a) * .1, h, .02), (math.sin(a) * .18, h, -.1), (math.sin(a) * .26, h, -.24), .07, .012, SCURO, 8, 8)
    k.S(.09, SCURO, (0, h, .12), (1, .25, 1.2), 2)


@modello
def pr_impronte(k):
    h = _lastra(k, 1.0, .75, .18, SABBIA)
    for i in range(4):
        _piede(k, -.3 + i * .2, h, (.16 if i % 2 else .0) + .1 - i * .07, .8, SCURO, -.5)


@modello
def pr_zampa(k):
    h = _lastra(k, .85, .65, .18, SABBIA)
    for x, z, s in ((-.16, .08, 1.0), (.18, -.08, .85)):
        k.S(1, SCURO, (x, h, z + .04), (.1 * s, .025, .085 * s), 2)
        for i in range(4):
            a = -.9 + i * .6
            k.S(.04 * s, SCURO, (x + math.sin(a) * .15 * s, h, z - math.cos(a) * .12 * s), (1, .6, 1.2), 1)


# ---------- ossa, crani, zanne ----------
def _osso(k, a, b, r, col=OSSO):
    _seg(k, a, b, r, col, 9)
    dx, dy = b[0] - a[0], b[1] - a[1]
    n = math.hypot(dx, dy) or 1
    px, py = -dy / n * r, dx / n * r
    for x, y, z in (a, b):
        for q in (-1, 1):
            k.S(r * 1.35, col, (x + q * px, y + q * py, z), sub=2)


@modello
def pr_osso(k):
    _base(k, .95, .45, .08)
    _osso(k, (-.34, .18, -.02), (.34, .46, -.02), .07)
    _osso(k, (-.2, .14, .16), (.28, .14, .13), .04, OSSO2)


@modello
def pr_lucy(k):
    """Le ossa ritrovate, disposte in piedi su un pannello scuro."""
    _base(k, .66, .4, .08)
    k.B(.56, 1.02, .05, SCURO, (0, .59, -.08), r=.02)
    k.S(.075, OSSO, (0, 1.0, 0), (1, .95, .55))
    k.B(.08, .04, .04, OSSO2, (0, .92, .0), r=.015)
    for i in range(9):
        k.S(.022, OSSO if i % 3 else OSSO2, (0, .86 - i * .036, -.02), (1.3, .8, 1), 1)
    for i in range(4):
        y = .82 - i * .05
        for q in (-1, 1):
            if (i, q) in ((3, -1), (0, 1)):
                continue
            _cur(k, (q * .02, y, -.03), (q * .11, y + .01, 0), (q * .16, y - .04, 0), (q * .12, y - .09, -.02), .01, .007, OSSO, 5, 8)
    for q in (-1, 1):
        k.S(1, OSSO, (q * .075, .52, -.02), (.085, .055, .035), 2, (0, 0, q * .5))
    _seg(k, (-.07, .48, 0), (-.1, .31, 0), .024, OSSO)
    _seg(k, (.07, .48, 0), (.08, .4, 0), .024, OSSO2)
    _seg(k, (-.1, .29, 0), (-.1, .16, 0), .018, OSSO2)
    _seg(k, (.17, .78, 0), (.22, .62, 0), .017, OSSO)
    _seg(k, (-.17, .76, 0), (-.2, .66, 0), .017, OSSO2)
    _seg(k, (.22, .6, 0), (.21, .47, 0), .012, OSSO)
    for x, y in ((-.12, .13), (.1, .17), (.21, .42), (-.22, .6)):
        k.S(.018, OSSO2, (x, y, 0), sub=1)


def _cranio(k, col, allungato=1.0, fronte=1.0, arcata=.03, mento=False):
    _base(k, .6, .5, .1)
    y = .55
    k.S(1, col, (0, y + .04, -.08), (.24, .21 * fronte, .27 * allungato), 3)  # la calotta
    k.S(1, col, (0, y - .08, .07), (.17, .15, .15), 3)  # la faccia
    k.metti(k.anello(.09, arcata, arco=PI, ris=14), col, (-.08, y - .02, .19))
    k.metti(k.anello(.09, arcata, arco=PI, ris=14), col, (.08, y - .02, .19))
    for q in (-1, 1):
        k.S(.062, SCURO, (q * .08, y - .05, .18), (1, .9, .6), 2)
    k.Y(.035, 0, .075, SCURO, (0, y - .12, .205), lati=3, s=(1, 1, .4))
    k.B(.2, .05, .1, col, (0, y - .2, .1), r=.02)
    for i in range(7):
        k.B(.022, .042, .02, AVORIO, (-.078 + i * .026, y - .235, .148), r=.004)
    k.metti(k.anello(.11, .03, arco=PI, ris=14), col, (0, y - .27, .08), (PI / 2 + .25, 0, 0))
    if mento:
        k.S(.04, col, (0, y - .3, .17), sub=1)
    k.Y(.05, .08, .2, LEGNO, (0, .2, -.06), lati=10)


@modello
def pr_neanderthal(k):
    _cranio(k, OSSO2, 1.15, .9, .034)


@modello
def pr_erectus(k):
    _cranio(k, '#a88f68', 1.08, .72, .045)


@modello
def pr_cacciatore(k):
    """Statuetta di un cacciatore con la lancia."""
    _base(k, .6, .5, .1)
    pelle, pelliccia = '#b9774e', '#7a4a26'
    for q in (-1, 1):
        _seg(k, (q * .06, .42, 0), (q * .12, .12, q * .03), .045, pelle)
        k.S(.055, CUOIO, (q * .12, .12, q * .03 + .02), (1, .6, 1.5), 1)
    k.Y(.15, .1, .34, pelliccia, (0, .55, 0), lati=10)
    k.S(.11, pelle, (0, .72, 0), (1.15, .8, .8))
    k.S(.1, pelle, (0, .88, .01), sub=2)
    k.S(.108, SCURO, (0, .91, -.025), (1.05, .9, 1), 2)
    k.S(.06, SCURO, (0, .83, .07), (1, .7, .6), 1)
    _seg(k, (-.11, .74, 0), (-.2, .56, .06), .032, pelle)
    _seg(k, (-.2, .56, .06), (-.1, .48, .12), .028, pelle)
    _seg(k, (.11, .74, 0), (.23, .66, .04), .032, pelle)
    _seg(k, (.23, .66, .04), (.28, .8, .08), .028, pelle)
    _seg(k, (.3, .1, .08), (.27, 1.12, .08), .017, LEGNO)
    k.Y(.045, 0, .14, SELCE, (.27, 1.19, .08), lati=5, s=(1, 1, .35))


def _zanna(k, q, z, r, col):
    _cur(k, (q * .34, .14, z), (q * .52, .6, z), (q * .2, 1.06, z + .06), (-q * .1, .86, z + .14), r, .008, col, 12, 26)


@modello
def pr_zanna(k):
    _base(k, .95, .45, .1)
    _zanna(k, -1, -.02, .095, AVORIO)
    k.Y(.11, .11, .07, CUOIO, (-.34, .14, -.02), (0, 0, -.3), lati=14)


@modello
def pr_avorio(k):
    _base(k, .9, .45, .08, LEGNO)
    for i in range(3):  # tre zanne di elefante, una sopra l'altra
        y = .14 + i * .17
        _cur(k, (-.42, y, .08 - i * .08), (-.18, y + .02, .08 - i * .08), (.2, y + .06, .08 - i * .08), (.42, y + .22, .08 - i * .08),
             .065 - i * .008, .008, AVORIO if i != 1 else OSSO, 10, 18)
        k.Y(.07, .07, .05, CUOIO, (-.4, y, .08 - i * .08), (0, 0, PI / 2), lati=12)


@modello
def pr_corna(k):
    _base(k, .8, .42, .1)
    k.Y(.07, .1, .3, LEGNO, (0, .24, 0), lati=10)
    k.S(.09, OSSO, (0, .42, .02), (1, 1.1, .8))
    for q in (-1, 1):
        k.S(.022, SCURO, (q * .04, .44, .09), sub=1)
        _cur(k, (q * .05, .48, 0), (q * .24, .58, 0), (q * .34, .82, 0), (q * .3, 1.08, .02), .035, .01, OSSO2, 8, 16)
        for a, b in (((.16, .6), (.15, .82)), ((.28, .74), (.46, .86)), ((.31, .9), (.22, 1.08))):
            _cur(k, (q * a[0], a[1], 0), (q * a[0], a[1] + .05, .02), (q * b[0], b[1] - .05, .02), (q * b[0], b[1], .04), .022, .006, OSSO2, 6, 8)


# ---------- pietra ----------
def _punta(k, x, y, z, w, h, col, col2, gira=0.0):
    """Una lama a mandorla scheggiata su due facce."""
    k.S(1, col, (x, y, z), (w, h * .62, w * .3), 1, (0, 0, gira))
    k.Y(w * .82, 0, h * .62, col, (x - math.sin(gira) * h * .45, y + math.cos(gira) * h * .45, z), (0, 0, gira), lati=5, s=(1, 1, .3))
    for i in range(4):
        k.S(w * .3, col2, (x + (-.4 + (i % 2) * .8) * w * .6, y + (-.3 + i * .2) * h * .5, z + w * .22), (1, 1.4, .3), 1)


@modello
def pr_selce(k):
    _base(k, .9, .5, .1, '#7c2d12')
    _punta(k, -.24, .4, 0, .16, .5, SELCE, SELCE2, .25)
    _punta(k, .12, .36, .06, .11, .42, SELCE2, SELCE, -.15)
    k.S(.13, ARDESIA2, (.32, .2, -.06), (1.1, .8, 1), 1)


@modello
def pr_bifacciale(k):
    _base(k, .6, .45, .12, '#7c2d12')
    _punta(k, 0, .48, 0, .27, .68, SELCE, SELCE2)


@modello
def pr_pietre(k):
    _base(k, .95, .55, .08)
    for x, z, r, col in ((-.24, .04, .2, ARDESIA), (.16, -.06, .25, ARDESIA2), (.3, .16, .12, SELCE), (-.02, .18, .1, SELCE2)):
        k.S(r, col, (x, .08 + r * .65, z), (1.1, .8, 1), 1, (x, z * 3, x * 2))
    _punta(k, -.22, .52, .1, .07, .22, SELCE2, SELCE, .6)


@modello
def pr_venere(k):
    _base(k, .45, .4, .14, NERO)
    c, c2 = '#d6b98a', '#bd9c6c'
    for q in (-1, 1):
        _seg(k, (q * .06, .36, 0), (q * .03, .16, 0), .065, c, 9)
    k.S(1, c, (0, .45, 0), (.18, .13, .13), 3)  # i fianchi
    k.S(1, c, (0, .55, .03), (.14, .13, .12), 3)  # il ventre
    k.S(.016, c2, (0, .52, .15), sub=1)
    k.S(1, c, (0, .68, -.01), (.12, .12, .09), 3)
    for q in (-1, 1):
        k.S(.085, c, (q * .07, .68, .07), (1, 1.05, .9), 3)
        _cur(k, (q * .12, .75, 0), (q * .2, .68, .02), (q * .16, .64, .12), (q * .03, .73, .13), .032, .015, c, 8, 10)
    k.S(.11, c2, (0, .88, .01), (1, 1.05, 1), 2)
    for r in range(4):  # la testa a file di riccioli
        for i in range(10):
            a = i * PI / 5 + r * .3
            rr = (.085, .108, .108, .088)[r]
            k.S(.028, c, (math.sin(a) * rr, .81 + r * .05, .01 + math.cos(a) * rr), sub=1)


@modello
def pr_menhir(k):
    _base(k, .75, .5, .08, '#4d7c3a')
    k.S(1, ARDESIA, (-.04, .6, 0), (.17, .56, .11), 2, (0, .3, .05))
    k.S(1, ARDESIA2, (.24, .3, .06), (.11, .27, .09), 1, (0, -.4, -.1))
    for i in range(3):
        k.metti(k.anello(.06 - i * .016, .008, ris=16), ARDESIA2, (-.05, .72, .115))


@modello
def pr_megaliti(k):
    _base(k, 1.05, .6, .08, '#4d7c3a')
    for i in range(3):
        x = -.34 + i * .34
        z = -.08 + abs(i - 1) * .1
        for q in (-1, 1):
            k.B(.08, .44, .1, ARDESIA if q > 0 else ARDESIA2, (x + q * .09, .3, z), (0, (1 - i) * .35, 0), r=.025)
        k.B(.3, .09, .12, ARDESIA, (x, .565, z), (0, (1 - i) * .35, 0), r=.025)


# ---------- il fuoco, i colori, la musica ----------
@modello
def pr_fuoco(k):
    _base(k, .85, .6, .08, SCURO)
    for i in range(8):
        a = i * PI / 4
        k.S(.09, ARDESIA if i % 2 else ARDESIA2, (math.cos(a) * .3, .13, math.sin(a) * .23), (1, .7, 1), 1)
    for a in (0, PI / 3, -PI / 3):
        _seg(k, (-math.cos(a) * .24, .14, -math.sin(a) * .18), (math.cos(a) * .24, .2, math.sin(a) * .18), .045, LEGNO2)
    for x, z, r, h, col in ((0, 0, .15, .56, '#ff7a1f'), (-.11, .05, .09, .36, '#ff9d2a'), (.12, .02, .09, .4, '#ff9d2a'), (.01, .09, .075, .3, '#ffe066')):
        k.Y(r, 0, h, col, (x, .18 + h / 2, z), lati=9)


@modello
def pr_colori(k):
    """Le ocre: ciotole di conchiglia e bastoncini di colore."""
    _base(k, .95, .55, .08)
    for x, col in ((-.28, ROSSO_OCRA), (.04, OCRA), (.33, SCURO)):
        k.Y(.08, .14, .1, OSSO, (x, .13, -.06), lati=14)
        k.S(.11, col, (x, .18, -.06), (1, .35, 1), 2)
    _seg(k, (-.3, .11, .17), (-.02, .11, .2), .028, ROSSO_OCRA)
    _seg(k, (.06, .11, .2), (.32, .11, .14), .028, OCRA)
    k.S(.07, ARDESIA2, (-.38, .12, .16), (1, .7, 1), 1)


@modello
def pr_flauto(k):
    _base(k, 1.0, .4, .08, '#7f1d1d')
    for x in (-.28, .26):
        k.B(.07, .2, .16, LEGNO, (x, .18 + x * .14, 0), r=.015)
    a, b = (-.46, .25, 0), (.46, .4, 0)
    _seg(k, a, b, .06, OSSO2, 12)
    for i in range(5):
        t = .25 + i * .13
        k.S(.022, SCURO, (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + .004, .056), (1, 1, .4), 1)
    for p in (a, b):
        k.S(.058, SABBIA, p, sub=2)


# ---------- agricoltura e villaggio ----------
def _spiga(k, base, cima, seme):
    _cur(k, base, (base[0], base[1] + .2, base[2]), (cima[0], cima[1] - .2, cima[2]), cima, .012, .008, PAGLIA2, 5, 8)
    for j in range(6):
        q = -1 if j % 2 else 1
        k.S(.026, PAGLIA, (cima[0] + q * .022, cima[1] + j * .03, cima[2]), (.8, 1.7, .8), 1, (0, 0, -q * .35))


def _covone(k, x, z, n, h):
    for i in range(n):
        t = i / (n - 1) - .5
        _spiga(k, (x - t * .1, .1, z + (i % 3 - 1) * .02), (x + t * .46, h - abs(t) * .22, z + (i % 3 - 1) * .07), i)
    k.metti(k.anello(.075, .022, ris=16), CUOIO, (x, .3, z), (PI / 2, 0, 0))


def _falcetto(k, x, y, z):
    _seg(k, (x - .04, y - .04, z), (x + .14, y - .04, z), .025, LEGNO)
    k.metti(k.anello(.16, .02, arco=PI * 1.1, ris=16), LEGNO2, (x - .16, y, z))
    for i in range(8):
        a = .25 + i * .36
        k.Y(.022, 0, .05, SELCE, (x - .16 + math.cos(a) * .13, y + math.sin(a) * .13, z), (0, 0, a + PI / 2), lati=4, s=(1, 1, .4))


@modello
def pr_grano(k):
    _base(k, .95, .5, .1)
    _covone(k, -.14, -.04, 13, .86)
    _falcetto(k, .3, .22, .12)


@modello
def pr_covone(k):
    _base(k, .75, .5, .1)
    _covone(k, 0, 0, 17, .92)


def _quadrupede(k, corpo, muso, corna, s=1.0, lana=False, y0=.08):
    for x in (-.17, .15):
        for q in (-1, 1):
            _seg(k, (x * s, y0 + .34 * s, q * .08 * s), (x * s, y0, q * .09 * s), .038 * s, muso)
    k.S(1, corpo, (0, y0 + .42 * s, 0), (.27 * s, .17 * s, .15 * s), 3)
    if lana:
        for i in range(26):
            a, b = i * 2.4, (i % 7) / 6 * 2.4 - 1.2
            k.S(.07 * s, corpo, (math.sin(b) * .24 * s, y0 + (.42 + math.cos(a) * .13) * s, math.sin(a) * .12 * s), sub=1)
    _seg(k, (.2 * s, y0 + .48 * s, 0), (.3 * s, y0 + .62 * s, 0), .065 * s, corpo)
    k.S(.09 * s, muso, (.34 * s, y0 + .64 * s, 0), (1.25, .95, .9), 2)
    k.S(.018 * s, SCURO, (.36 * s, y0 + .67 * s, .078 * s), sub=1)
    for q in (-1, 1):
        k.S(.035 * s, muso, (.28 * s, y0 + .68 * s, q * .1 * s), (.7, .5, 1.4), 1)
        corna(k, q, y0, s)
    _cur(k, (-.25 * s, y0 + .46 * s, 0), (-.34 * s, y0 + .46 * s, 0), (-.36 * s, y0 + .34 * s, 0), (-.34 * s, y0 + .26 * s, 0), .022 * s, .012 * s, muso)


@modello
def pr_pecora(k):
    _base(k, .8, .42, .08, '#4d7c3a')
    _quadrupede(k, '#e9e1cf', '#8a7a62', lambda k, q, y0, s: None, lana=True)


@modello
def pr_capra(k):
    _base(k, .8, .42, .08, '#4d7c3a')

    def corna(k, q, y0, s):
        _cur(k, (.32, y0 + .72, q * .04), (.3, y0 + .92, q * .07), (.16, y0 + .94, q * .11), (.12, y0 + .8, q * .13), .025, .007, SCURO)
    _quadrupede(k, '#b08a5e', '#8a6a46', corna)
    k.Y(.03, 0, .12, SCURO, (.38, .63, 0), (PI, 0, 0), lati=6)


@modello
def pr_toro(k):
    _base(k, .9, .45, .08, '#4d7c3a')

    def corna(k, q, y0, s):
        _cur(k, (.34 * s, y0 + .7 * s, q * .06), (.34 * s, y0 + .76 * s, q * .22), (.44 * s, y0 + .8 * s, q * .24), (.48 * s, y0 + .9 * s, q * .18), .028, .007, OSSO)
    _quadrupede(k, '#6b3f22', '#4a2c18', corna, 1.12)


@modello
def pr_cane(k):
    _base(k, .75, .42, .1, LEGNO)
    c, c2 = '#b98545', '#8a5a2b'
    for q in (-1, 1):
        k.S(1, c, (-.14, .25, q * .1), (.14, .13, .07), 2)  # le cosce, seduto
        _seg(k, (-.12, .13, q * .12), (.04, .13, q * .13), .038, c2)
        _seg(k, (.13, .45, q * .075), (.15, .12, q * .085), .038, c)
        k.S(.045, c2, (.18, .12, q * .085), (1.3, .7, 1), 1)
    k.S(1, c, (.01, .42, 0), (.15, .24, .13), 3, (0, 0, -.55))
    _seg(k, (.1, .52, 0), (.17, .68, 0), .07, c)
    k.S(.115, c, (.19, .74, 0), sub=3)
    k.S(.062, c2, (.3, .71, 0), (1.35, .85, .9), 2)
    k.S(.028, NERO, (.375, .73, 0), sub=1)
    for q in (-1, 1):
        k.S(.018, NERO, (.26, .78, q * .075), sub=1)
        k.Y(.048, 0, .13, c2, (.15, .87, q * .075), (q * .3, 0, .15), lati=7)
    _cur(k, (-.26, .18, 0), (-.4, .18, 0), (-.42, .34, 0), (-.34, .42, 0), .035, .012, c)


def _vaso(k, x, z, s, col, col2, decorato=True):
    profilo = ((.08, .16, 0, .12), (.16, .24, .12, .32), (.24, .24, .32, .44), (.24, .13, .44, .6), (.13, .16, .6, .72))
    for r0, r1, y0, y1 in profilo:
        k.Y(r0 * s, r1 * s, (y1 - y0) * s, col, (x, .08 + (y0 + y1) / 2 * s, z), lati=18)
    k.metti(k.anello(.16 * s, .022 * s, ris=20), col2, (x, .08 + .72 * s, z), (PI / 2, 0, 0))
    if decorato:
        for y, r in ((.34, .245), (.42, .245)):
            k.metti(k.anello(r * s, .01 * s, ris=22), col2, (x, .08 + y * s, z), (PI / 2, 0, 0))
        for i in range(12):
            a = i * PI / 6
            _seg(k, (x + math.sin(a) * .247 * s, .08 + .34 * s, z + math.cos(a) * .247 * s),
                 (x + math.sin(a + .26) * .247 * s, .08 + .42 * s, z + math.cos(a + .26) * .247 * s), .008 * s, col2, 4)


@modello
def pr_vaso(k):
    _base(k, .65, .55, .08)
    _vaso(k, 0, 0, 1.3, COCCIO, SCURO)


@modello
def pr_giara(k):
    _base(k, .95, .55, .08)
    _vaso(k, -.16, -.03, 1.05, '#b86a3a', SCURO)
    _vaso(k, .28, .1, .6, COCCIO2, OSSO, False)


@modello
def pr_telaio(k):
    _base(k, .9, .5, .1)
    for x in (-.34, .34):
        _seg(k, (x, .1, 0), (x * .92, 1.08, -.1), .032, LEGNO)
    _seg(k, (-.38, 1.02, -.09), (.38, 1.02, -.09), .035, LEGNO2)
    for i in range(15):
        x = -.26 + i * .037
        _seg(k, (x, 1.0, -.06), (x, .3, -.01), .006, OSSO, 4)
        if i % 2:
            k.S(.026, COCCIO2, (x, .27, -.01), (1, 1.2, .6), 1)
    for i in range(6):  # la stoffa gia' tessuta
        k.B(.56, .045, .02, ROSSO_OCRA if i % 3 == 0 else OSSO2, (0, .98 - i * .046, -.062 + i * .003), r=.006)
    k.Y(.09, .09, .04, COCCIO, (.24, .19, .18), (PI / 2, 0, 0), lati=16)
    _seg(k, (.24, .19, .16), (.24, .19, .34), .013, LEGNO, 5)


@modello
def pr_aghi(k):
    _base(k, .9, .5, .08, '#1f3a6b')
    for i in range(4):
        x = -.34 + i * .11
        _seg(k, (x, .1, .16), (x + .12, .1, -.14), .014, OSSO, 5)
        k.metti(k.anello(.024, .009, ris=10), OSSO, (x + .128, .1, -.158), (PI / 2, 0, 0))
    k.Y(.1, .1, .16, ROSSO_OCRA, (.25, .19, 0), lati=14)
    for y in (.11, .27):
        k.Y(.13, .13, .025, LEGNO, (.25, y, 0), lati=14)
    _cur(k, (.16, .16, .04), (.04, .06, .2), (-.1, .16, .06), (-.22, .09, .18), .008, .008, ROSSO_OCRA, 4, 12)


@modello
def pr_capanna(k):
    _base(k, .95, .7, .08, '#6b8f3a')
    k.Y(.33, .33, .28, '#a9743f', (0, .22, 0), lati=16)
    for i in range(16):
        a = i * PI / 8
        _seg(k, (math.sin(a) * .335, .08, math.cos(a) * .335), (math.sin(a) * .335, .37, math.cos(a) * .335), .018, LEGNO2, 5)
    k.Y(.44, .02, .5, PAGLIA2, (0, .6, 0), lati=18)
    for y, r in ((.44, .37), (.58, .25), (.72, .13)):
        k.metti(k.anello(r, .016, ris=20), PAGLIA, (0, y, 0), (PI / 2, 0, 0))
    k.B(.15, .23, .05, SCURO, (0, .19, .32), r=.02)
    _seg(k, (0, .8, 0), (.03, .94, 0), .016, LEGNO2, 5)


@modello
def pr_scodella(k):
    _base(k, .95, .55, .08)
    k.Y(.15, .26, .18, ARDESIA, (-.16, .17, 0), lati=20)
    k.metti(k.anello(.245, .032, ris=22), ARDESIA2, (-.16, .26, 0), (PI / 2, 0, 0))
    k.S(.23, PAGLIA, (-.16, .25, 0), (1, .22, 1), 2)
    _seg(k, (-.2, .28, .02), (.0, .52, .06), .045, ARDESIA2)
    for x, z in ((.22, .1), (.3, -.02), (.36, .14), (.26, -.14)):
        k.S(.04, PAGLIA2, (x, .11, z), (1.2, .7, .9), 1)


@modello
def pr_semi(k):
    _base(k, .95, .55, .08)
    for x, col in ((-.28, PAGLIA), (.02, '#8a5a2b'), (.3, '#b9a060')):
        k.Y(.09, .14, .11, COCCIO, (x, .135, -.08), lati=14)
        k.S(.12, col, (x, .19, -.08), (1, .45, 1), 2)
        for i in range(5):
            k.S(.022, col, (x - .08 + i * .04, .095, .14 + (i % 2) * .04), (1.3, .8, 1), 1)
    for x in (-.14, .16):  # due germogli
        _seg(k, (x, .08, .18), (x, .24, .18), .01, FOGLIA, 5)
        for q in (-1, 1):
            k.S(.045, FOGLIA2, (x + q * .045, .25, .18), (1.2, .35, .7), 1, (0, 0, q * .5))


# ---------- caccia, pesca, acqua ----------
@modello
def pr_arco(k):
    _base(k, .85, .45, .08)
    _cur(k, (-.28, .12, 0), (.16, .34, 0), (.16, .82, 0), (-.28, 1.06, 0), .032, .032, LEGNO, 8, 20)
    _seg(k, (-.28, .12, 0), (-.28, 1.06, 0), .007, OSSO, 4)
    k.Y(.045, .045, .14, CUOIO, (.04, .59, 0), lati=8)
    for i, x in enumerate((.18, .3)):
        _seg(k, (x, .1, .06), (x - .05, .92, .06), .012, LEGNO2, 5)
        k.Y(.04, 0, .11, SELCE, (x - .054, .97, .06), (0, 0, .06), lati=4, s=(1, 1, .35))
        for q in (-1, 1):
            k.B(.05, .11, .01, ROSSO_OCRA, (x + q * .025, .2, .06), (0, 0, q * -.35), r=.003)


@modello
def pr_ami(k):
    _base(k, .95, .5, .08, '#1f3a6b')
    _seg(k, (-.42, .12, .1), (.3, .44, -.1), .016, LEGNO, 6)
    for i in range(6):  # l'arpione con i denti all'indietro
        t = .3 + i * .055
        p = (.1 + t * .6, .36 + t * .26, -.046 - t * .17)
        if i == 0:
            _seg(k, (.3, .44, -.1), (.44, .5, -.135), .022, OSSO, 6)
        _seg(k, (.31 + i * .025, .444 + i * .011, -.1), (.27 + i * .025, .49 + i * .011, -.09), .009, OSSO, 4)
    for x in (-.22, .06, .3):
        k.metti(k.anello(.07, .016, arco=PI * 1.35, ris=14), OSSO, (x, .18, .14), (0, 0, PI * .85))
        _seg(k, (x + .055, .22, .14), (x + .055, .34, .14), .016, OSSO, 5)
        k.B(.03, .14, .03, LEGNO2, (x + .055, .12, .03), r=.005)


@modello
def pr_canoa(k):
    _base(k, .9, .55, .08, '#2a6f9e')
    for z, w, col in ((0, .16, LEGNO), (.22, .05, LEGNO2)):  # lo scafo e il bilanciere
        k.S(1, col, (0, .27, z - .08), (.52 if not z else .36, w * .75, w), 2)
    k.S(1, SCURO, (0, .355, -.08), (.4, .035, .11), 2)
    for x in (-.18, .2):
        _seg(k, (x, .37, -.1), (x, .32, .15), .018, LEGNO2, 5)
    for q in (-1, 1):
        _cur(k, (q * .42, .28, -.08), (q * .52, .32, -.08), (q * .52, .42, -.08), (q * .5, .48, -.08), .035, .012, LEGNO)
    _seg(k, (.02, .34, -.08), (.02, 1.02, -.08), .018, LEGNO2, 6)
    k.Y(.3, 0, .56, OSSO, (.14, .7, -.08), lati=3, s=(1, 1, .06))


# ---------- attrezzi e metalli ----------
@modello
def pr_ascia(k):
    """Coricata, cosi' si vede anche sotto il tetto delle vetrine."""
    _base(k, .95, .5, .08, '#1f3a6b')
    _seg(k, (-.44, .13, .1), (.2, .27, .04), .04, LEGNO, 9)
    _seg(k, (.2, .27, .04), (.28, .42, .02), .045, LEGNO, 9)  # il gomito del manico
    k.B(.2, .13, .08, RAME, (.34, .45, .02), (0, 0, -.25), r=.025)
    k.B(.09, .19, .06, RAME2, (.45, .42, .02), (0, 0, -.25), r=.02)
    for i in range(3):
        k.metti(k.anello(.052, .013, ris=12), CUOIO, (.2 + i * .03, .28 + i * .055, .038 - i * .007), (PI / 2, 0, -.5))


@modello
def pr_martello(k):
    _base(k, .8, .45, .1)
    _seg(k, (-.22, .14, .06), (.14, .86, 0), .035, LEGNO)
    k.S(1, ARDESIA, (.14, .86, 0), (.2, .11, .09), 2, (0, 0, -.45))
    k.Y(.115, .115, .05, CUOIO, (.14, .86, 0), (0, 0, -.45), lati=14)
    k.B(.2, .14, .18, ARDESIA2, (.22, .17, .04), (0, .3, 0), r=.04)


@modello
def pr_attrezzi(k):
    _base(k, .95, .55, .1)
    k.Y(.15, .2, .2, ARDESIA2, (-.24, .2, 0), lati=9)  # incudine di pietra
    k.B(.2, .05, .11, RAME, (-.24, .33, 0), (0, .5, 0), r=.015)
    _seg(k, (-.06, .14, .14), (.28, .68, .02), .03, LEGNO)
    k.B(.24, .13, .12, ARDESIA, (.29, .69, .02), (0, 0, -.55), r=.035)
    k.Y(.07, .045, .24, COCCIO2, (.3, .15, .16), (0, 0, PI / 2), lati=10)


@modello
def pr_lingotti(k):
    _base(k, .9, .5, .1, '#1f3a6b')
    for i, (x, y, z, g) in enumerate(((-.22, .15, .0, .2), (.18, .15, .02, -.25), (-.02, .24, -.04, .05))):
        k.B(.34, .09, .2, RAME if i < 2 else RAME2, (x, y, z), (0, g, 0), r=.035)
    k.metti(k.anello(.13, .028, ris=22), ORO, (-.02, .45, -.04))
    k.metti(k.anello(.08, .022, ris=18), RAME, (.26, .13, .17), (PI / 2, 0, 0))
    for i in range(3):
        k.Y(.055, .055, .025, RAME2, (-.3 + i * .03, .115 + i * .026, .17), lati=12)


@modello
def pr_ruota(k):
    _base(k, .75, .4, .1)
    y = .55
    for i, dx in enumerate((-.24, 0, .24)):  # tre tavole unite
        h = .86 if i == 1 else .64
        k.B(.235, h, .1, LEGNO if i != 1 else '#9a6a34', (dx, y, 0), r=.09)
    k.metti(k.anello(.38, .05, ris=30), LEGNO2, (0, y, .02))
    for dy in (-.16, .16):
        k.B(.6, .08, .05, LEGNO2, (0, y + dy, .065), r=.015)
    k.Y(.08, .08, .18, SCURO, (0, y, .05), (PI / 2, 0, 0), lati=14)


@modello
def pr_tronco(k):
    _base(k, .95, .55, .08, '#6b8f3a')
    for y, z in ((.22, .1), (.22, -.17), (.45, -.035)):
        k.Y(.135, .135, .68, LEGNO2, (0, y, z), (0, 0, PI / 2), lati=14)
        for q in (-1, 1):
            k.Y(.115, .115, .02, '#d8a868', (q * .345, y, z), (0, 0, PI / 2), lati=14)
            k.metti(k.anello(.06, .008, ris=14), LEGNO, (q * .358, y, z), (0, PI / 2, 0))


# ---------- paesaggio, cielo ----------
@modello
def pr_vulcano(k):
    _base(k, .95, .7, .08, '#4d7c3a')
    k.Y(.44, .12, .62, '#5a4436', (0, .39, 0), lati=14)
    k.Y(.1, .1, .04, '#ff7a1f', (0, .71, 0), lati=14)
    for a, l in ((.2, .34), (-.8, .24), (1.3, .2)):
        _cur(k, (math.sin(a) * .12, .7, math.cos(a) * .12), (math.sin(a) * .2, .64, math.cos(a) * .2),
             (math.sin(a) * .26, .52, math.cos(a) * .26), (math.sin(a) * .34, .7 - l * 1.4, math.cos(a) * .34), .035, .012, '#ff9d2a', 6, 10)
    for x, y, r in ((0, .84, .1), (.08, .96, .13), (-.04, 1.08, .1)):
        k.S(r, '#b9b4ac', (x, y, -.02), sub=2)


def _fronda(k, x0, y0, z0, a, l, h):
    x1, z1 = x0 + math.cos(a) * l, z0 + math.sin(a) * l * .6
    _cur(k, (x0, y0, z0), (x0, y0 + h, z0), (x1, y0 + h, z1), (x1, y0 + h * .35, z1), .014, .004, FOGLIA, 5, 14)
    for i in range(1, 9):
        t = i / 10
        u = 1 - t
        x = u ** 3 * x0 + 3 * u * u * t * x0 + 3 * u * t * t * x1 + t ** 3 * x1
        y = u ** 3 * y0 + 3 * u * u * t * (y0 + h) + 3 * u * t * t * (y0 + h) + t ** 3 * (y0 + h * .35)
        z = z0 + (z1 - z0) * t * t
        for q in (-1, 1):
            k.S(.05 * (1.15 - t), FOGLIA2 if i % 2 else FOGLIA, (x - math.sin(a) * q * .04, y, z + math.cos(a) * q * .04), (1.5, .35, .8), 1, (0, -a, q * .3))


@modello
def pr_felce(k):
    k.Y(.15, .2, .2, COCCIO2, (0, .1, 0), lati=14)
    k.S(.17, SCURO, (0, .19, 0), (1, .25, 1), 2)
    for i in range(7):
        _fronda(k, 0, .18, 0, i * .9 + .2, .38 + (i % 3) * .07, .55 + (i % 2) * .2)


@modello
def pr_archeopteryx(k):
    """La lastra col fossile di un uccello antico, con le penne."""
    _base(k, .85, .4, .08)
    k.B(.84, .86, .1, '#d9c79a', (0, .53, -.06), (-.14, 0, 0), r=.05)
    k.S(.07, SCURO, (0, .52, .04), (.8, 1.5, .4), 2)
    _cur(k, (.0, .6, .04), (-.02, .74, .05), (.04, .82, .03), (.12, .82, .02), .022, .014, SCURO)
    k.S(.035, SCURO, (.15, .82, .02), (1.4, .8, .5), 1)
    _cur(k, (0, .44, .06), (.02, .32, .07), (.08, .24, .08), (.16, .18, .08), .02, .005, SCURO)
    for q in (-1, 1):
        for i in range(8):
            a = .15 + i * .19
            l = .36 - abs(i - 3) * .02
            x, y = q * math.cos(a - .5) * l, .58 + math.sin(a - .5) * l
            _cur(k, (q * .03, .58, .045), (q * .14, .62, .05), (x * .8, y, .05), (x, y, .04), .012, .004, '#6a4a2a', 4, 8)


@modello
def pr_disco(k):
    """Un disco di bronzo con il sole, la luna e le stelle (come il disco di Nebra)."""
    _base(k, .65, .42, .1)
    y = .55
    k.Y(.4, .4, .07, '#3f6b58', (0, y, 0), (PI / 2, 0, 0), lati=32)
    k.metti(k.anello(.39, .016, ris=32), ORO, (0, y, .035))
    k.Y(.12, .12, .02, ORO, (-.13, y - .02, .045), (PI / 2, 0, 0), lati=22)
    k.metti(k.anello(.13, .03, arco=PI, ris=16), ORO, (.13, y + .04, .045), (0, 0, -PI / 2 - .3))
    for x, dy in ((-.06, .22), (.04, .26), (.02, .16), (.1, .19), (-.22, .14), (.24, -.16), (-.02, -.22), (.12, -.25), (-.24, -.17), (.01, .02)):
        k.S(.022, ORO, (x, y + dy, .042), (1, 1, .4), 1)
    k.metti(k.anello(.3, .022, arco=1.6, ris=14), ORO, (0, y, .04), (0, 0, -PI / 2 - .8))
