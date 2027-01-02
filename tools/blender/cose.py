"""Oggetti piccoli da comporre sui reperti: ogni funzione restituisce qualcosa che si posa su una base.

Ogni cosa sta in (x, z), appoggiata a quota y (di solito il piano della base) e grande s.
"""
import math
from piante_arredi import modello, PI
from reperti import (_base, MARMO, BRONZO, BRONZO2, ORO, ORO2, ARGENTO, ARGENTO2, COCCIO, COCCIO2,
                     PIETRA, PIETRA2, LEGNO, LEGNO2, CUOIO, NERO, FERRO, ROSSO, BIANCO, FOGLIA, FOGLIA2)
from reperti_sumeri import _asse, ARGILLA, ARGILLA2, SOLCO, LAPIS, SABBIA, ACQUA, AVORIO
from reperti_assiri import _omino, _bestia, INCISO, BASALTO, PORPORA
from reperti_fenici import _nave, _lettere

CREMA, PELLE, CAPELLI, TUFO, OCRA, ERBA, MARE_S = '#efe3c8', '#b9784a', '#3a2416', '#b8a27a', '#c9963a', '#7c9a52', '#1f6f8b'
GIADA, SETA, INDACO, ZAFFERANO, MATTONE, NEVE = '#6fae8a', '#a8243a', '#3b3f8f', '#d9801f', '#a8553a', '#eef2f4'
Y = .08


def O(nome, base, *cose, w=1.0, d=.52):
    def f(k):
        _base(k, w, d, Y, base)
        for c in cose:
            c(k)
    f.__name__ = nome
    modello(f)


def cosa(f):
    def crea(x=0, z=0, s=1, *a, y=Y, **kw):
        return lambda k: f(k, x, y, z, s, *a, **kw)
    return crea


# ---------- persone e animali ----------
@cosa
def fig(k, x, y, z, s, col=CREMA, testa='', capelli=CAPELLI):
    s *= 1.15
    _omino(k, x, y, z, s, col, capelli)
    top = y + .38 * s
    if testa == 'punta':
        k.Y(.045 * s, 0, .11 * s, col, (x, top + .04 * s, z), lati=10)
    elif testa == 'corona':
        k.Y(.04 * s, .036 * s, .045 * s, ORO, (x, top, z), lati=10)
    elif testa == 'elmo':
        k.S(.05 * s, BRONZO, (x, top - .015 * s, z), (1, .8, 1), 1)
    elif testa == 'paglia':
        k.Y(.1 * s, 0, .05 * s, '#c9a44a', (x, top, z), lati=12)
    elif testa == 'rasato':
        k.S(.048 * s, PELLE, (x, y + .33 * s, z + .004 * s), sub=2)
    elif testa == 'aureola':
        k.metti(k.anello(.085 * s, .01 * s, ris=20), ORO, (x, y + .33 * s, z - .04 * s))


@cosa
def bestia(k, x, y, z, s, col='#8a4a24', tipo='', v=1):
    col2 = NERO if tipo in ('cavallo', '') else CREMA
    _bestia(k, x, y, z, s, col, col2, v=v, criniera=tipo in ('cavallo', 'leone'), orecchie=.03)
    hx = x + .22 * s * v
    for q in (-1, 1):
        if tipo in ('toro', 'capra'):
            k.metti(k.bezier((hx, y + .4 * s, z + q * .03 * s), (hx - .02 * s * v, y + .46 * s, z + q * .11 * s), (hx + .03 * s * v, y + .47 * s, z + q * .11 * s), (hx + .06 * s * v, y + .52 * s, z + q * .08 * s), .016 * s, .003 * s, 6, 8), AVORIO)
        elif tipo == 'cervo':
            a = (hx, y + .4 * s, z + q * .03 * s)
            b = (hx - .14 * s * v, y + .52 * s, z + q * .07 * s)
            k.metti(k.bezier(a, (hx, y + .52 * s, z + q * .05 * s), (hx - .06 * s * v, y + .55 * s, z + q * .06 * s), b, .012 * s, .005 * s, 5, 10), col)
            for t in (.0, .05, .1):
                _asse(k, (hx - t * s * v, y + (.52 + (t == .05) * .02) * s, z + q * .06 * s), (hx - (t - .02) * s * v, y + .6 * s, z + q * .07 * s), .007 * s, col, 4)
        elif tipo == 'cinghiale':
            k.Y(.012 * s, 0, .06 * s, AVORIO, (hx + .06 * s * v, y + .35 * s, z + q * .04 * s), (0, 0, -v * .7), lati=5)


@cosa
def elefante(k, x, y, z, s, col='#8a8a90', sella=SETA):
    for dx in (-.11, .1):
        for q in (-1, 1):
            k.Y(.035 * s, .04 * s, .16 * s, col, (x + dx * s, y + .08 * s, z + q * .055 * s), lati=10)
    k.S(1, col, (x, y + .23 * s, z), (.17 * s, .12 * s, .1 * s), 2)
    k.S(.085 * s, col, (x + .19 * s, y + .3 * s, z), sub=2)
    k.metti(k.bezier((x + .24 * s, y + .28 * s, z), (x + .34 * s, y + .24 * s, z), (x + .27 * s, y + .09 * s, z), (x + .36 * s, y + .08 * s, z), .034 * s, .014 * s, 7, 12), col)
    for q in (-1, 1):
        k.S(1, '#73737a', (x + .15 * s, y + .31 * s, z + q * .085 * s), (.045 * s, .085 * s, .02 * s), 2)
        k.metti(k.bezier((x + .23 * s, y + .25 * s, z + q * .04 * s), (x + .27 * s, y + .18 * s, z + q * .06 * s), (x + .32 * s, y + .18 * s, z + q * .06 * s), (x + .35 * s, y + .22 * s, z + q * .06 * s), .012 * s, .003 * s, 6, 8), AVORIO)
    if sella:
        k.B(.16 * s, .06 * s, .19 * s, sella, (x - .02 * s, y + .35 * s, z), r=.02)


@cosa
def scimmia(k, x, y, z, s, col='#8a5a3a'):
    k.S(1, col, (x, y + .13 * s, z), (.08 * s, .11 * s, .07 * s), 2)
    k.S(.07 * s, col, (x, y + .29 * s, z), sub=2)
    k.S(.045 * s, '#e6c39a', (x, y + .28 * s, z + .045 * s), (1, 1, .6), 2)
    for q in (-1, 1):
        k.S(.028 * s, col, (x + q * .07 * s, y + .31 * s, z), sub=1)
        k.S(.01 * s, NERO, (x + q * .02 * s, y + .3 * s, z + .078 * s), sub=1)
        _asse(k, (x + q * .06 * s, y + .19 * s, z), (x + q * .1 * s, y + .02, z + .06 * s), .018 * s, col, 5)
    k.metti(k.bezier((x, y + .08 * s, z - .06 * s), (x - .18 * s, y + .05 * s, z - .06 * s), (x - .16 * s, y + .28 * s, z - .06 * s), (x - .09 * s, y + .24 * s, z - .06 * s), .014 * s, .008 * s, 5, 12), col)


@cosa
def pesce(k, x, y, z, s, col=ARGENTO):
    k.S(1, col, (x, y + .07 * s, z), (.12 * s, .06 * s, .04 * s), 2)
    k.Y(.06 * s, .008 * s, .08 * s, col, (x - .15 * s, y + .07 * s, z), (0, 0, -PI / 2), lati=8, s=(1, 1, .25))
    k.S(.01 * s, NERO, (x + .07 * s, y + .085 * s, z + .036 * s), sub=1)


@cosa
def serpente(k, x, y, z, s, col='#5a7a3a'):
    k.metti(k.bezier((x - .2 * s, y + .02, z), (x - .08 * s, y + .02, z + .18 * s), (x + .04 * s, y + .02, z - .18 * s), (x + .14 * s, y + .04 * s, z), .012 * s, .03 * s, 8, 24), col)
    k.metti(k.bezier((x + .14 * s, y + .04 * s, z), (x + .2 * s, y + .08 * s, z), (x + .16 * s, y + .22 * s, z), (x + .23 * s, y + .24 * s, z), .03 * s, .024 * s, 8, 12), col)
    k.S(.038 * s, col, (x + .24 * s, y + .245 * s, z), (1.4, .9, 1), 2)


@cosa
def drago(k, x, y, z, s, col=GIADA):
    k.metti(k.bezier((x - .3 * s, y + .06 * s, z), (x - .14 * s, y + .3 * s, z), (x + .06 * s, y - .05 * s, z), (x + .22 * s, y + .25 * s, z), .014 * s, .045 * s, 8, 24), col)
    k.S(.065 * s, col, (x + .24 * s, y + .28 * s, z), (1.3, .9, .9), 2)
    for q in (-1, 1):
        k.S(.018 * s, ROSSO, (x + .27 * s, y + .3 * s, z + q * .05 * s), sub=1)
        k.metti(k.bezier((x + .22 * s, y + .33 * s, z + q * .03 * s), (x + .18 * s, y + .42 * s, z + q * .05 * s), (x + .12 * s, y + .41 * s, z + q * .06 * s), (x + .1 * s, y + .45 * s, z + q * .06 * s), .012 * s, .004 * s, 5, 8), ORO)
    for i in range(5):
        t = i / 4
        k.Y(.018 * s, 0, .06 * s, ORO, (x + (-.2 + t * .36) * s, y + (.19 - (t - .25) * .22 + (t > .7) * .1) * s, z), lati=5)


# ---------- recipienti ----------
def _tornio(k, x, y, z, s, prof, col, lati=16):
    for r0, r1, a, b in prof:
        k.Y(r0 * s, r1 * s, (b - a) * s, col, (x, y + (a + b) / 2 * s, z), lati=lati)


@cosa
def vaso(k, x, y, z, s, col=COCCIO, banda=None):
    _tornio(k, x, y, z, s, ((.06, .13, 0, .1), (.13, .13, .1, .17), (.13, .06, .17, .27), (.06, .09, .27, .32)), col)
    if banda:
        for yy in (.1, .18):
            k.metti(k.anello(.132 * s, .008 * s, ris=22), banda, (x, y + yy * s, z), (PI / 2, 0, 0))


@cosa
def fiamma(k, x, y, z, s, col='#9a6a48'):
    """Il vaso a fiamma dei Jōmon."""
    _tornio(k, x, y, z, s, ((.07, .09, 0, .16), (.09, .14, .16, .28), (.14, .15, .28, .32)), col)
    for i in range(6):
        a = i * PI / 3
        cx, cz = x + math.cos(a) * .13 * s, z + math.sin(a) * .13 * s
        k.metti(k.anello(.04 * s, .016 * s, arco=PI * 1.4, ris=12), col, (cx, y + .35 * s, cz), (0, -a, 0))
    for yy in (.07, .13, .2):
        k.metti(k.anello((.08 + yy * .18) * s, .01 * s, ris=22), '#7a4a30', (x, y + yy * s, z), (PI / 2, 0, 0))


@cosa
def coppa(k, x, y, z, s, col=ORO, piena=None):
    _tornio(k, x, y, z, s, ((.07, .04, 0, .03), (.025, .025, .03, .09), (.05, .11, .09, .17)), col)
    if piena:
        k.Y(.1 * s, .1 * s, .01 * s, piena, (x, y + .17 * s, z), lati=16)


@cosa
def anfora(k, x, y, z, s, col=COCCIO):
    _tornio(k, x, y, z, s, ((.02, .1, 0, .12), (.1, .11, .12, .3), (.11, .04, .3, .42), (.035, .05, .42, .5)), col, 14)
    for q in (-1, 1):
        k.metti(k.anello(.05 * s, .012 * s, arco=PI, ris=10), col, (x + q * .075 * s, y + .39 * s, z), (0, 0, -q * PI / 2))


@cosa
def tripode(k, x, y, z, s, col='#5f8a72'):
    """Il vaso di bronzo a tre piedi."""
    for i in range(3):
        a = i * PI * 2 / 3 + .5
        k.Y(.02 * s, .025 * s, .12 * s, col, (x + math.cos(a) * .09 * s, y + .06 * s, z + math.sin(a) * .09 * s), lati=8)
    _tornio(k, x, y, z, s, ((.08, .14, .09, .15), (.14, .13, .15, .25)), col)
    for q in (-1, 1):
        k.metti(k.anello(.035 * s, .012 * s, arco=PI, ris=10), col, (x + q * .1 * s, y + .25 * s, z))
    k.metti(k.anello(.13 * s, .01 * s, ris=22), BRONZO2, (x, y + .2 * s, z), (PI / 2, 0, 0))


@cosa
def ciotola(k, x, y, z, s, col=NERO, dentro=None):
    _tornio(k, x, y, z, s, ((.06, .13, 0, .08), (.13, .12, .08, .11)), col)
    if dentro:
        k.Y(.105 * s, .105 * s, .012 * s, dentro, (x, y + .11 * s, z), lati=16)


@cosa
def sacco(k, x, y, z, s, col='#b9a278', cima=None):
    k.S(1, col, (x, y + .09 * s, z), (.11 * s, .1 * s, .09 * s), 2)
    k.Y(.04 * s, .055 * s, .06 * s, col, (x, y + .2 * s, z), lati=10)
    k.metti(k.anello(.045 * s, .01 * s, ris=14), CUOIO, (x, y + .18 * s, z), (PI / 2, 0, 0))
    if cima:
        for i in range(5):
            k.S(.025 * s, cima, (x + (i - 2) * .025 * s, y + .23 * s, z + (i % 2) * .02 * s), sub=1)


@cosa
def mucchio(k, x, y, z, s, col=ORO, n=12):
    for i in range(n):
        a, r = i * 2.4, .018 + i * .008
        k.S(.032 * s, col, (x + math.cos(a) * r * s, y + (.06 - r * .35) * s + .012, z + math.sin(a) * r * s * .8), (1, .7, 1), 1)


# ---------- armi, gioielli, attrezzi ----------
@cosa
def spada(k, x, y, z, s, col=FERRO, guardia=ORO):
    _asse(k, (x - .2 * s, y + .02, z), (x - .1 * s, y + .02, z), .022 * s, CUOIO, 8)
    k.S(.03 * s, guardia, (x - .21 * s, y + .02, z), sub=1)
    k.B(.028 * s, .04 * s, .11 * s, guardia, (x - .095 * s, y + .022, z), r=.006)
    k.Y(.028 * s, 0, .34 * s, col, (x + .08 * s, y + .022, z), (0, 0, -PI / 2), lati=6, s=(.45, 1, 1))


@cosa
def lancia(k, x, y, z, s, col=FERRO):
    _asse(k, (x, y, z), (x, y + .5 * s, z), .011 * s, LEGNO, 6)
    k.Y(.035 * s, 0, .11 * s, col, (x, y + .55 * s, z), lati=6, s=(1, 1, .4))


@cosa
def arco(k, x, y, z, s, col=LEGNO):
    h = y + .02
    k.metti(k.bezier((x, h, z), (x + .18 * s, h + .08 * s, z), (x + .18 * s, h + .36 * s, z), (x, h + .44 * s, z), .018 * s, .018 * s, 6, 16), col)
    _asse(k, (x, h, z), (x, h + .44 * s, z), .004 * s, CREMA, 4)
    for i in range(3):
        _asse(k, (x - .07 * s - i * .025 * s, h, z + .03), (x + .02 * s - i * .02 * s, h + .34 * s, z + .03), .006 * s, LEGNO2, 4)


@cosa
def scudo(k, x, y, z, s, col=BRONZO, umbone=ORO, lungo=1.0):
    r = .13 * s
    k.Y(r, r, .03 * s, col, (x, y + r * lungo, z), (PI / 2 - .12, 0, 0), lati=24, s=(1, 1, lungo))
    k.metti(k.anello(r * .82, .008 * s, ris=24), umbone, (x, y + r * lungo, z + .022 * s), s=(1, lungo, 1))
    k.S(.035 * s, umbone, (x, y + r * lungo, z + .022 * s), (1, 1.2, .6), 2)


@cosa
def elmo(k, x, y, z, s, col=BRONZO, cima=''):
    k.S(1, col, (x, y + .1 * s, z), (.11 * s, .12 * s, .11 * s), 3)
    k.metti(k.anello(.112 * s, .013 * s, ris=22), BRONZO2, (x, y + .07 * s, z), (PI / 2, 0, 0))
    if cima == 'punta':
        k.Y(.02 * s, 0, .09 * s, col, (x, y + .25 * s, z), lati=8)
    if cima == 'corna':
        for q in (-1, 1):
            k.metti(k.bezier((x + q * .09 * s, y + .14 * s, z), (x + q * .2 * s, y + .18 * s, z), (x + q * .2 * s, y + .27 * s, z), (x + q * .14 * s, y + .33 * s, z), .022 * s, .004 * s, 6, 10), AVORIO)
    if cima == 'cresta':
        k.metti(k.anello(.1 * s, .022 * s, arco=PI, ris=14), ROSSO, (x, y + .14 * s, z))


@cosa
def torque(k, x, y, z, s, col=ORO):
    """Il collare rigido aperto davanti."""
    k.metti(k.anello(.12 * s, .02 * s, arco=PI * 1.7, ris=28), col, (x, y + .14 * s, z), (0, 0, PI * .65))
    for q in (-1, 1):
        k.S(.032 * s, col, (x + q * .055 * s, y + .245 * s, z), sub=1)


@cosa
def pettorale(k, x, y, z, s, col=ORO):
    """La grande collana a mezzaluna."""
    for i, r in enumerate((.2, .155, .11)):
        k.metti(k.anello(r * s, (.022 - i * .002) * s, arco=PI, ris=24), ORO2 if i % 2 else col, (x, y + .23 * s, z), (0, 0, PI))
    for i in range(11):
        a = PI + PI * (i + .5) / 11
        k.S(.014 * s, col, (x + math.cos(a) * .2 * s, y + .23 * s + math.sin(a) * .2 * s, z + .022 * s), sub=1)
    for q in (-1, 1):
        k.S(.035 * s, col, (x + q * .19 * s, y + .24 * s, z), sub=1)


@cosa
def collana(k, x, y, z, s, col=ROSSO, col2=ORO):
    for i in range(16):
        a = i * PI / 8
        k.S(.028 * s, col if i % 2 else col2, (x + math.cos(a) * .12 * s, y + .022 * s, z + math.sin(a) * .09 * s), sub=1)


@cosa
def moneta(k, x, y, z, s, col=ARGENTO, segno=''):
    col2 = ORO2 if col == ORO else ARGENTO2 if col == ARGENTO else BRONZO2
    k.Y(.14 * s, .14 * s, .03 * s, col, (x, y + .14 * s, z), (PI / 2 - .1, 0, 0), lati=26)
    k.metti(k.anello(.118 * s, .006 * s, ris=24), col2, (x, y + .14 * s, z + .018))
    if segno == 'elefante':
        _bestia(k, x - .02 * s, y + .06 * s, z + .022, .36 * s, col2, col2)
        k.metti(k.bezier((x + .055 * s, y + .17 * s, z + .025), (x + .1 * s, y + .17 * s, z + .025), (x + .06 * s, y + .08 * s, z + .025), (x + .1 * s, y + .07 * s, z + .025), .014 * s, .006 * s, 6, 10), col2)
    elif segno == 'testa':
        k.S(1, col2, (x, y + .15 * s, z + .016), (.055 * s, .068 * s, .016 * s), 2)
        k.B(.06 * s, .035 * s, .01, col2, (x - .005 * s, y + .075 * s, z + .022), r=.008)
        k.metti(k.anello(.048 * s, .009 * s, arco=PI, ris=12), col, (x - .008 * s, y + .17 * s, z + .03))
    else:
        for i in range(5):
            a = i * PI * 2 / 5
            k.S(.024 * s, col2, (x + math.cos(a) * .065 * s, y + .14 * s + math.sin(a) * .065 * s, z + .018), (1, 1, .4), 1)


@cosa
def specchio(k, x, y, z, s, col='#5f8a72'):
    k.Y(.13 * s, .13 * s, .025 * s, col, (x, y + .2 * s, z), (PI / 2, 0, 0), lati=28)
    k.metti(k.anello(.1 * s, .008 * s, ris=24), ORO2, (x, y + .2 * s, z + .016))
    k.metti(k.anello(.055 * s, .006 * s, ris=20), ORO2, (x, y + .2 * s, z + .016))
    k.S(.022 * s, ORO, (x, y + .2 * s, z + .018), sub=2)
    k.B(.1 * s, .07 * s, .08 * s, LEGNO, (x, y + .035 * s, z), r=.01)


@cosa
def campana(k, x, y, z, s, col='#5f8a72'):
    _asse(k, (x - .15 * s, y, z), (x - .15 * s, y + .42 * s, z), .012 * s, LEGNO, 6)
    _asse(k, (x + .15 * s, y, z), (x + .15 * s, y + .42 * s, z), .012 * s, LEGNO, 6)
    _asse(k, (x - .17 * s, y + .41 * s, z), (x + .17 * s, y + .41 * s, z), .012 * s, LEGNO, 6)
    k.Y(.11 * s, .065 * s, .24 * s, col, (x, y + .21 * s, z), lati=16, s=(1, 1, .6))
    k.metti(k.anello(.035 * s, .01 * s, arco=PI, ris=10), col, (x, y + .33 * s, z))
    for yy in (.15, .22, .29):
        k.metti(k.anello((.11 - (yy - .09) * .19) * s, .006 * s, ris=20), ORO2, (x, y + yy * s, z), (PI / 2, 0, 0), s=(1, .6, 1))


@cosa
def tamburo(k, x, y, z, s, col=LEGNO):
    _tornio(k, x, y, z, s, ((.07, .11, 0, .13), (.11, .09, .13, .26)), col)
    k.Y(.095 * s, .095 * s, .018 * s, CREMA, (x, y + .265 * s, z), lati=18)
    for i in range(8):
        a = i * PI / 4
        _asse(k, (x + math.cos(a) * .093 * s, y + .26 * s, z + math.sin(a) * .093 * s), (x + math.cos(a + .4) * .112 * s, y + .13 * s, z + math.sin(a + .4) * .112 * s), .005 * s, CUOIO, 4)


@cosa
def incudine(k, x, y, z, s, col=FERRO):
    k.Y(.09 * s, .1 * s, .1 * s, LEGNO, (x, y + .05 * s, z), lati=12)
    k.B(.18 * s, .06 * s, .09 * s, col, (x, y + .13 * s, z), r=.01)
    k.Y(.04 * s, 0, .09 * s, col, (x + .13 * s, y + .135 * s, z), (0, 0, -PI / 2), lati=10)
    _asse(k, (x - .1 * s, y + .17 * s, z + .04), (x + .1 * s, y + .27 * s, z + .02), .012 * s, LEGNO2, 6)
    k.B(.05 * s, .08 * s, .05 * s, col, (x - .11 * s, y + .18 * s, z + .04), (0, 0, -.4), r=.008)


@cosa
def forno(k, x, y, z, s, col=MATTONE):
    k.Y(.13 * s, .09 * s, .3 * s, col, (x, y + .15 * s, z), lati=14)
    k.B(.07 * s, .08 * s, .03 * s, NERO, (x, y + .05 * s, z + .12 * s), r=.01)
    for dx, h in ((0, .14), (-.035, .09), (.035, .1)):
        k.Y(.03 * s, 0, h * s, '#ff8a1f', (x + dx * s, y + (.3 + h / 2) * s, z), lati=8)


@cosa
def fuoco(k, x, y, z, s, altare=True):
    h = 0
    if altare:
        k.B(.22 * s, .1 * s, .18 * s, MATTONE, (x, y + .05 * s, z), r=.008)
        k.B(.28 * s, .03 * s, .23 * s, TUFO, (x, y + .115 * s, z), r=.006)
        h = .13 * s
    for dx, a, c in ((0, .2, '#ff7a1f'), (-.055, .13, '#ffb020'), (.055, .14, '#ffb020'), (0, .09, '#ffe27a')):
        k.Y(.045 * s, 0, a * s, c, (x + dx * s, y + h + a * s / 2, z + (.035 * s if c == '#ffe27a' else 0)), lati=8)


@cosa
def ruota(k, x, y, z, s, col=LEGNO, raggi=8):
    r = .16 * s
    k.metti(k.anello(r, .022 * s, ris=28), col, (x, y + r, z))
    for i in range(raggi):
        a = i * PI * 2 / raggi
        _asse(k, (x, y + r, z), (x + math.cos(a) * r, y + r + math.sin(a) * r, z), .008 * s, col, 5)
    k.S(.032 * s, ORO2, (x, y + r, z), (1, 1, .8), 2)


@cosa
def carro(k, x, y, z, s, col=LEGNO2, tetto=None, v=1):
    for q in (-1, 1):
        k.metti(k.anello(.08 * s, .014 * s, ris=18), LEGNO, (x - .1 * s * v, y + .085 * s, z + q * .09 * s))
        _asse(k, (x - .18 * s * v, y + .085 * s, z + q * .09 * s), (x - .02 * s * v, y + .085 * s, z + q * .09 * s), .006, LEGNO, 4)
    k.B(.2 * s, .08 * s, .16 * s, col, (x - .1 * s * v, y + .15 * s, z), r=.015)
    if tetto:
        k.Y(.09 * s, .09 * s, .19 * s, tetto, (x - .1 * s * v, y + .2 * s, z), (0, 0, PI / 2), lati=14, s=(1, 1, .9))
    _asse(k, (x, y + .14 * s, z), (x + .14 * s * v, y + .13 * s, z), .009 * s, LEGNO, 5)
    _bestia(k, x + .19 * s * v, y, z, .75 * s, '#8a4a24', NERO, v=v, criniera=True, orecchie=.03)


@cosa
def nave(k, x, y, z, s, col='#8a5a2b', vela=CREMA):
    _nave(k, x, y + .02, z, .8 * s, col, vela)


@cosa
def barca(k, x, y, z, s, col=LEGNO):
    k.metti(k.bezier((x - .24 * s, y + .1 * s, z), (x - .12 * s, y, z), (x + .12 * s, y, z), (x + .24 * s, y + .1 * s, z), .03 * s, .03 * s, 8, 14), col)
    for i in (-1, 1):
        _omino(k, x + i * .08 * s, y, z, .6 * s, CREMA if i < 0 else MATTONE, CAPELLI)
        _asse(k, (x + i * .08 * s, y + .14 * s, z + .04), (x + i * .2 * s, y, z + .13 * s), .007 * s, LEGNO2, 4)


# ---------- scritture ----------
@cosa
def stele(k, x, y, z, s, col=PIETRA, segno=INCISO, righe=5, punta=False):
    h = .36 * s
    k.B(.22 * s, h, .07 * s, col, (x, y + h / 2, z), r=.012 if punta else .03)
    if punta:
        k.Y(.155 * s, 0, .09 * s, col, (x, y + h + .045 * s, z), (0, PI / 4, 0), lati=4, s=(1, 1, .34))
    _lettere(k, x - .07 * s, y + h - .06 * s, z + .04 * s, 4, righe, .045 * s, h / (righe + 1.2), segno, int(x * 9) % 3)


@cosa
def rotolo(k, x, y, z, s, col=CREMA):
    k.B(.24 * s, .3 * s, .014 * s, col, (x, y + .19 * s, z - .02), (-.15, 0, 0), r=.004)
    for yy, zz in ((.035, .02), (.34, -.05)):
        k.Y(.032 * s, .032 * s, .27 * s, '#e6d3a0', (x, y + yy * s, z + zz * s), (0, 0, PI / 2), lati=12)
        k.Y(.016 * s, .016 * s, .32 * s, LEGNO, (x, y + yy * s, z + zz * s), (0, 0, PI / 2), lati=8)
    _lettere(k, x - .08 * s, y + .28 * s, z - .012 * s, 4, 4, .053 * s, .058 * s, INCISO, 1)


@cosa
def fascio(k, x, y, z, s, col='#c9a870'):
    """Il libro di strisce di bambù o di foglie di palma."""
    for i in range(9):
        k.B(.028 * s, .3 * s, .012, col, (x + (i - 4) * .033 * s, y + .15 * s, z), r=.003)
        for j in range(5):
            k.B(.014 * s, .016 * s, .004, INCISO, (x + (i - 4) * .033 * s, y + (.25 - j * .045 - (i % 3) * .006) * s, z + .008), r=.001)
    for yy in (.06, .24):
        k.B(.3 * s, .012 * s, .018, CUOIO, (x, y + yy * s, z + .002), r=.002)


@cosa
def sigillo(k, x, y, z, s, col=CREMA, animale='toro'):
    """Il sigillo quadrato con l'animale e i segni."""
    k.B(.3 * s, .3 * s, .06 * s, col, (x, y + .16 * s, z), r=.015)
    _bestia(k, x - .02 * s, y + .035 * s, z + .04 * s, .52 * s, '#a8906a', INCISO)
    if animale == 'unicorno':
        k.Y(.012 * s, 0, .1 * s, INCISO, (x + .115 * s, y + .3 * s, z + .04 * s), (0, 0, -.5), lati=6)
    for i in range(5):
        _asse(k, (x + (-.11 + i * .055) * s, y + .25 * s, z + .034 * s), (x + (-.1 + i * .055) * s, y + .29 * s, z + .034 * s), .006 * s, INCISO, 4)


@cosa
def osso(k, x, y, z, s, col='#e6d8b0'):
    """Il piastrone di tartaruga con i segni."""
    k.S(1, col, (x, y + .2 * s, z), (.15 * s, .19 * s, .03 * s), 2)
    _asse(k, (x, y + .04 * s, z + .032 * s), (x, y + .37 * s, z + .032 * s), .004, '#a8906a', 4)
    for yy in (.13, .22, .3):
        _asse(k, (x - .11 * s, y + yy * s, z + .027 * s), (x + .11 * s, y + yy * s, z + .027 * s), .003, '#a8906a', 4)
    _lettere(k, x - .08 * s, y + .33 * s, z + .034 * s, 4, 4, .05 * s, .075 * s, INCISO, 2)


# ---------- edifici e paesaggi ----------
@cosa
def capanna(k, x, y, z, s, col='#a8804a', tetto='#c9a44a'):
    k.Y(.12 * s, .13 * s, .13 * s, col, (x, y + .065 * s, z), lati=14)
    k.Y(.18 * s, 0, .17 * s, tetto, (x, y + .215 * s, z), lati=14)
    k.B(.055 * s, .09 * s, .012, NERO, (x, y + .05 * s, z + .128 * s), r=.002)


@cosa
def yurta(k, x, y, z, s, col=CREMA):
    k.Y(.16 * s, .16 * s, .13 * s, col, (x, y + .065 * s, z), lati=18)
    k.S(1, col, (x, y + .13 * s, z), (.165 * s, .11 * s, .165 * s), 3)
    k.Y(.04 * s, .04 * s, .03 * s, LEGNO, (x, y + .245 * s, z), lati=10)
    k.B(.07 * s, .11 * s, .02 * s, SETA, (x, y + .06 * s, z + .155 * s), r=.006)
    k.metti(k.anello(.162 * s, .01 * s, ris=26), SETA, (x, y + .12 * s, z), (PI / 2, 0, 0))


@cosa
def casa(k, x, y, z, s, col=CREMA, tetto=MATTONE):
    k.B(.2 * s, .15 * s, .16 * s, col, (x, y + .075 * s, z), r=.006)
    k.Y(.17 * s, .01 * s, .1 * s, tetto, (x, y + .2 * s, z), (0, PI / 4, 0), lati=4, s=(1.15, 1, .95))
    k.B(.05 * s, .085 * s, .012, NERO, (x, y + .045 * s, z + .082 * s), r=.002)


@cosa
def pagoda(k, x, y, z, s, col=SETA, tetto='#3f4a52', piani=2):
    for i in range(piani):
        w = (.28 - i * .07) * s
        yy = y + i * .17 * s
        k.B(w, .11 * s, w * .6, CREMA, (x, yy + .055 * s, z), r=.006)
        for q in (-1, 0, 1):
            k.B(.022 * s, .11 * s, .022 * s, col, (x + q * w * .45, yy + .055 * s, z + w * .31), r=.003)
        k.Y(w * .92, w * .25, .065 * s, tetto, (x, yy + .142 * s, z), (0, PI / 4, 0), lati=4, s=(1.15, 1, .8))


@cosa
def torre(k, x, y, z, s, col=LEGNO, tetto='#c9a44a'):
    for q in (-1, 1):
        for w in (-1, 1):
            _asse(k, (x + q * .09 * s, y, z + w * .07 * s), (x + q * .065 * s, y + .36 * s, z + w * .05 * s), .012 * s, col, 6)
    k.B(.19 * s, .025 * s, .15 * s, col, (x, y + .36 * s, z), r=.005)
    k.Y(.15 * s, 0, .11 * s, tetto, (x, y + .54 * s, z), (0, PI / 4, 0), lati=4, s=(1.1, 1, .9))
    for q in (-1, 1):
        _asse(k, (x + q * .08 * s, y + .37 * s, z + .06 * s), (x + q * .08 * s, y + .5 * s, z + .06 * s), .007 * s, col, 4)
    _omino(k, x, y + .37 * s, z, .42 * s, MATTONE, CAPELLI)


@cosa
def mura(k, x, y, z, s, col=TUFO, n=4, porta=False):
    for i in range(n):
        if porta and i == n // 2:
            continue
        k.B(.095 * s, .16 * s, .07 * s, col, (x + (i - (n - 1) / 2) * .095 * s, y + .08 * s, z), r=.006)
        k.B(.045 * s, .045 * s, .07 * s, col, (x + (i - (n - 1) / 2) * .095 * s, y + .18 * s, z), r=.005)


@cosa
def piramide(k, x, y, z, s, col='#c9906a'):
    k.Y(.16 * s, 0, .36 * s, col, (x, y + .18 * s, z), (0, PI / 4, 0), lati=4)
    k.B(.08 * s, .09 * s, .07 * s, TUFO, (x, y + .045 * s, z + .11 * s), r=.005)


@cosa
def stupa(k, x, y, z, s, col=MARMO):
    k.Y(.2 * s, .21 * s, .06 * s, TUFO, (x, y + .03 * s, z), lati=24)
    k.S(1, col, (x, y + .06 * s, z), (.16 * s, .17 * s, .16 * s), 3)
    k.B(.08 * s, .05 * s, .08 * s, TUFO, (x, y + .25 * s, z), r=.006)
    _asse(k, (x, y + .26 * s, z), (x, y + .4 * s, z), .008 * s, ORO2, 6)
    for i in range(3):
        k.Y((.06 - i * .014) * s, (.06 - i * .014) * s, .012 * s, ORO, (x, y + (.31 + i * .036) * s, z), lati=14)
    for i in range(14):
        a = i * PI / 7
        _asse(k, (x + math.cos(a) * .23 * s, y, z + math.sin(a) * .23 * s), (x + math.cos(a) * .23 * s, y + .08 * s, z + math.sin(a) * .23 * s), .008 * s, ROSSO, 4)


@cosa
def colonna(k, x, y, z, s, col='#d9c19a', leone=True):
    k.Y(.06 * s, .075 * s, .04 * s, col, (x, y + .02 * s, z), lati=14)
    k.Y(.032 * s, .045 * s, .38 * s, col, (x, y + .23 * s, z), lati=14)
    k.Y(.06 * s, .035 * s, .05 * s, col, (x, y + .44 * s, z), lati=14)
    if leone:
        k.S(1, col, (x, y + .51 * s, z), (.05 * s, .045 * s, .04 * s), 2)
        k.S(.04 * s, col, (x + .02 * s, y + .575 * s, z + .01 * s), sub=2)
        k.S(.045 * s, '#b9a078', (x + .005 * s, y + .565 * s, z - .005 * s), (.9, 1, .8), 1)


@cosa
def ruotadharma(k, x, y, z, s, col=ORO):
    ruota(x, z, s, col, 12, y=y + .1 * s)(k)
    k.Y(.04 * s, .09 * s, .1 * s, TUFO, (x, y + .05 * s, z), lati=14)


@cosa
def albero(k, x, y, z, s, tipo='', col=FOGLIA):
    if tipo == 'pino':
        _asse(k, (x, y, z), (x, y + .2 * s, z), .022 * s, LEGNO, 8)
        for i, r in enumerate((.15, .115, .075)):
            k.Y(r * s, 0, .17 * s, FOGLIA2 if i % 2 else col, (x, y + (.22 + i * .1) * s, z), lati=10)
    elif tipo == 'palma':
        _asse(k, (x, y, z), (x + .03 * s, y + .42 * s, z), .022 * s, LEGNO, 8)
        for i in range(6):
            a = i * PI / 3
            k.S(1, FOGLIA2 if i % 2 else col, (x + (.03 + math.cos(a) * .1) * s, y + .41 * s, z + math.sin(a) * .1 * s), (.11 * s, .018 * s, .036 * s), 1, (0, -a, 0))
    elif tipo == 'bambu':
        for i in range(5):
            xx, h = x + (i - 2) * .045 * s, (.34 + (i * 7 % 3) * .07) * s
            _asse(k, (xx, y, z + (i % 2) * .03), (xx, y + h, z + (i % 2) * .03), .012 * s, '#7c9a42', 8)
            for t in (.35, .65):
                k.Y(.015 * s, .015 * s, .012 * s, '#4d6a2a', (xx, y + h * t, z + (i % 2) * .03), lati=8)
            k.S(1, FOGLIA, (xx + .035 * s, y + h, z + (i % 2) * .03), (.05 * s, .012 * s, .02 * s), 1, (0, 0, .5))
    elif tipo == 'fiori':
        _asse(k, (x, y, z), (x, y + .24 * s, z), .03 * s, LEGNO, 8)
        for dx, dy, r in ((0, .38, .13), (-.1, .3, .08), (.11, .31, .085)):
            k.S(r * s, col if col != FOGLIA else '#e79ab0', (x + dx * s, y + dy * s, z), sub=2)
    else:
        _asse(k, (x, y, z), (x, y + .24 * s, z), .032 * s, LEGNO, 8)
        for dx, dy, dz, r in ((0, .37, 0, .13), (-.1, .3, .02, .085), (.11, .31, -.02, .09)):
            k.S(r * s, col, (x + dx * s, y + dy * s, z + dz), sub=2)


@cosa
def spighe(k, x, y, z, s, col='#d9b44a', n=9):
    for i in range(n):
        a = i * 2.4
        r = .02 + i * .008
        xx, zz = x + math.cos(a) * r * s, z + math.sin(a) * r * s
        _asse(k, (x + (xx - x) * .4, y, z + (zz - z) * .4), (xx, y + .24 * s, zz), .006 * s, col, 4)
        k.S(1, col, (xx, y + .28 * s, zz), (.018 * s, .05 * s, .018 * s), 1)


@cosa
def monte(k, x, y, z, s, neve=True, col='#8a7a5a'):
    k.Y(.2 * s, 0, .34 * s, col, (x, y + .17 * s, z), lati=8)
    if neve:
        k.Y(.07 * s, 0, .12 * s, NEVE, (x, y + .282 * s, z), lati=8)


@cosa
def tumulo(k, x, y, z, s, col=ERBA, porta=True):
    k.S(1, col, (x, y + .01, z), (.22 * s, .17 * s, .18 * s), 3)
    for i in range(12):
        a = i * PI / 6
        k.S(.028 * s, PIETRA2, (x + math.cos(a) * .22 * s, y + .015, z + math.sin(a) * .18 * s), (1.2, .8, 1), 1)
    if porta:
        k.B(.07 * s, .08 * s, .03, NERO, (x, y + .04 * s, z + .17 * s), r=.006)


@cosa
def strati(k, x, y, z, s, cose=(ORO, COCCIO, FERRO)):
    for i, col in enumerate(('#6f5038', '#8a6a4a', '#a8865a', '#c9a06a')):
        k.B((.36 - i * .02) * s, .06 * s, .2 * s, col, (x, y + (.03 + i * .06) * s, z), r=.008)
    for i, col in enumerate(cose):
        k.S(.028 * s, col, (x + (i - 1) * .09 * s, y + (.07 + i * .06) * s, z + .105 * s), (1.2, .8, .5), 1)


@cosa
def buco(k, x, y, z, s, col=SABBIA):
    """La fossa di scavo con la cazzuola."""
    k.B(.36 * s, .05 * s, .3 * s, col, (x, y + .025 * s, z), r=.015)
    k.B(.24 * s, .012, .2 * s, '#6f5038', (x, y + .052 * s, z), r=.004)
    _asse(k, (x + .07 * s, y + .08 * s, z + .08 * s), (x + .18 * s, y + .14 * s, z + .12 * s), .012 * s, LEGNO, 6)
    k.Y(.04 * s, 0, .09 * s, FERRO, (x + .04 * s, y + .065 * s, z + .065 * s), (0, -.4, PI / 2 + .45), lati=4, s=(1, 1, .3))


@cosa
def lente(k, x, y, z, s, col=ORO2):
    k.metti(k.anello(.1 * s, .016 * s, ris=22), col, (x, y + .2 * s, z))
    k.Y(.09 * s, .09 * s, .008, '#bfe0e6', (x, y + .2 * s, z), (PI / 2, 0, 0), lati=20)
    _asse(k, (x + .07 * s, y + .13 * s, z), (x + .14 * s, y + .02, z), .022 * s, LEGNO, 8)


@cosa
def libro(k, x, y, z, s, col=SETA):
    k.B(.24 * s, .05 * s, .18 * s, col, (x, y + .025 * s, z), (0, .2, 0), r=.008)
    k.B(.23 * s, .04 * s, .17 * s, CREMA, (x, y + .07 * s, z), (0, .2, 0), r=.005)
    k.B(.24 * s, .016 * s, .18 * s, col, (x, y + .098 * s, z), (0, .2, 0), r=.004)


@cosa
def telo(k, x, y, z, s, col=SETA, col2=None):
    """La stoffa appesa."""
    _asse(k, (x - .17 * s, y, z), (x - .17 * s, y + .36 * s, z), .01 * s, LEGNO, 6)
    _asse(k, (x + .17 * s, y, z), (x + .17 * s, y + .36 * s, z), .01 * s, LEGNO, 6)
    _asse(k, (x - .19 * s, y + .35 * s, z), (x + .19 * s, y + .35 * s, z), .01 * s, LEGNO, 6)
    k.B(.27 * s, .25 * s, .016, col, (x, y + .215 * s, z), r=.006)
    if col2:
        for dy in (.13, .21, .29):
            k.B(.27 * s, .022 * s, .006, col2, (x, y + dy * s, z + .012), r=.002)


@cosa
def stoffe(k, x, y, z, s, colori=(SETA, ZAFFERANO, INDACO)):
    for i, (dx, dy) in enumerate(((-.08, .055), (.08, .055), (0, .15))):
        k.Y(.055 * s, .055 * s, .22 * s, colori[i % len(colori)], (x + dx * s, y + dy * s, z), (PI / 2, 0, 0), lati=14)
        k.Y(.018 * s, .018 * s, .24 * s, LEGNO, (x + dx * s, y + dy * s, z), (PI / 2, 0, 0), lati=8)


@cosa
def mattoni(k, x, y, z, s, col=MATTONE):
    for r in range(3):
        for c in range(3 - r):
            k.B(.115 * s, .055 * s, .08 * s, col, (x + (c - (2 - r) / 2) * .122 * s, y + (.028 + r * .058) * s, z), r=.006)


@cosa
def incensiere(k, x, y, z, s, col=BRONZO):
    _tornio(k, x, y, z, s, ((.08, .04, 0, .03), (.03, .03, .03, .14), (.05, .1, .14, .2), (.09, .02, .2, .3)), col)
    for i in range(3):
        k.S((.025 + i * .008) * s, '#cfcbc4', (x + (i % 2) * .03 * s, y + (.35 + i * .055) * s, z), sub=1)


@cosa
def loto(k, x, y, z, s, col='#e79ab0'):
    for g, n, r, h in ((0, 10, .11, .03), (1, 7, .07, .065)):
        for i in range(n):
            a = i * PI * 2 / n + g * .3
            k.S(1, col if g == 0 else '#f2c4d0', (x + math.cos(a) * r * .6 * s, y + h * s, z + math.sin(a) * r * .6 * s), (r * .6 * s, .018 * s, .032 * s), 1, (0, -a, .35))
    k.S(.035 * s, ORO, (x, y + .075 * s, z), (1, .7, 1), 1)


@cosa
def impronte(k, x, y, z, s, col='#c9a06a'):
    k.B(.3 * s, .05 * s, .22 * s, col, (x, y + .025 * s, z), r=.012)
    for i, (dx, dz) in enumerate(((-.07, .04), (.06, -.04))):
        k.S(1, SOLCO, (x + dx * s, y + .052 * s, z + dz * s), (.026 * s, .008, .03 * s), 1)
        for j in range(4):
            a = .6 + j * .65
            k.S(.01 * s, SOLCO, (x + (dx + math.cos(a) * .042) * s, y + .052 * s, z + (dz - math.sin(a) * .042) * s), (1, .5, 1), 1)


@cosa
def bacile(k, x, y, z, s, col=BRONZO, dentro=ACQUA):
    _tornio(k, x, y, z, s, ((.1, .19, 0, .08),), col, 24)
    k.Y(.175 * s, .175 * s, .012, dentro, (x, y + .078 * s, z), lati=24)


@cosa
def blocco(k, x, y, z, s, col=NEVE):
    for dx, dy, dz, w in ((0, .08, 0, .22), (.09, .05, .05, .13), (-.1, .045, .04, .11)):
        k.B(w * s, w * .72 * s, w * .8 * s, col, (x + dx * s, y + dy * s, z + dz * s), (0, dx * 6, .1), r=.02)
    k.B(.1 * s, .06 * s, .06 * s, '#bfe0e6', (x, y + .18 * s, z), (0, .5, -.15), r=.012)


# ---------- i plastici ----------
def mappa(nome, citta=(), monti=(), fiumi=(), terre=None, mare=(), base=LEGNO2, suolo=SABBIA):
    """Il plastico: citta = (x, z, colore), monti = (x, z, s), fiumi = liste di punti, terre = isole sul mare."""
    def f(k):
        _base(k, 1.05, .72, .09, base)
        if terre is None:
            k.B(.96, .035, .64, suolo, (0, .105, 0), r=.01)
        else:
            k.B(.96, .025, .64, ACQUA, (0, .1, 0), r=.008)
            for x, z, rx, rz in terre:
                k.S(1, suolo, (x, .115, z), (rx, .03, rz), 2)
        for x, z, w, d in mare:
            k.B(w, .012, d, ACQUA, (x, .128, z), r=.004)
        for punti in fiumi:
            for a, b in zip(punti, punti[1:]):
                _asse(k, (a[0], .128, a[1]), (b[0], .128, b[1]), .016, ACQUA, 5)
        for x, z, s in monti:
            monte(x, z, .36 * s, y=.12)(k)
        for a, b in zip(citta, citta[1:]):
            _asse(k, (a[0], .13, a[1]), (b[0], .13, b[1]), .006, CUOIO, 4)
        for x, z, col in citta:
            k.B(.08, .05, .06, CREMA, (x, .148, z), r=.008)
            k.B(.085, .016, .065, col, (x, .182, z), r=.003)
    f.__name__ = nome
    modello(f)
