"""I reperti dell'ala degli Etruschi. Stesse regole di reperti.py; i nomi cominciano per 'et_'.

Nelle vetrine doppie il tetto copre quello che sta in alto: gli oggetti da vetrina restano bassi.
"""
import math
from piante_arredi import modello, PI
from reperti import (_base, MARMO, BRONZO, BRONZO2, ORO, ORO2, ARGENTO, ARGENTO2, COCCIO, COCCIO2,
                     PIETRA, PIETRA2, LEGNO, LEGNO2, CUOIO, NERO, ROSSO, BIANCO, FOGLIA, FOGLIA2)
from reperti_sumeri import _asse, _cunei, ARGILLA, ARGILLA2, SOLCO, LAPIS, SABBIA, ACQUA, AVORIO
from reperti_assiri import _omino, _bestia, _plastico, GESSO, INCISO, BASALTO, PORPORA
from reperti_fenici import _nave, _lettere, _moneta, _mare, _terra, _bandierina

BUCCHERO, TERRA, TUFO, VERDE_BR, OCRA, CREMA = '#2a2624', '#b9653a', '#b8a27a', '#5f8a72', '#c9963a', '#efe3c8'
MARE_E = '#1f6f8b'


def _vetrina(k, col=BUCCHERO):
    _base(k, 1.0, .5, .08, col)


def _biconico(k, x, y, z, s, col='#6a4a38', elmo=True):
    """L'urna biconica villanoviana, coperta da una ciotola o da un elmo."""
    for r0, r1, a, b in ((.06, .09, 0, .05), (.09, .19, .05, .22), (.19, .09, .22, .4), (.09, .12, .4, .48)):
        k.Y(r0 * s, r1 * s, (b - a) * s, col, (x, y + (a + b) / 2 * s, z), lati=18)
    for yy, r in ((.17, .16), (.27, .16)):
        k.metti(k.anello(r * s, .006 * s, ris=22), '#d9b98a', (x, y + yy * s, z), (PI / 2, 0, 0))
    k.metti(k.anello(.05 * s, .014 * s, ris=12), col, (x + .19 * s, y + .22 * s, z))
    if elmo:
        k.S(1, BRONZO, (x, y + .5 * s, z), (.125 * s, .085 * s, .125 * s), 2)
        k.B(.02 * s, .09 * s, .2 * s, BRONZO2, (x, y + .58 * s, z), r=.008)
    else:
        k.Y(.15 * s, .08 * s, .07 * s, col, (x, y + .51 * s, z), lati=18)


def _brocca(k, x, y, z, s, col=BUCCHERO):
    for r0, r1, a, b in ((.07, .06, 0, .04), (.07, .14, .04, .16), (.14, .06, .16, .3), (.045, .08, .3, .42)):
        k.Y(r0 * s, r1 * s, (b - a) * s, col, (x, y + (a + b) / 2 * s, z), lati=18)
    k.metti(k.bezier((x + .07 * s, y + .4 * s, z), (x + .22 * s, y + .42 * s, z), (x + .22 * s, y + .2 * s, z), (x + .11 * s, y + .17 * s, z), .018 * s, .018 * s, 6, 10), col)


def _kantharos(k, x, y, z, s, col=BUCCHERO):
    """La coppa a due grandi anse."""
    k.Y(.07 * s, .05 * s, .03 * s, col, (x, y + .015 * s, z), lati=16)
    k.Y(.025 * s, .03 * s, .1 * s, col, (x, y + .08 * s, z), lati=10)
    k.Y(.07 * s, .13 * s, .14 * s, col, (x, y + .2 * s, z), lati=18)
    for q in (-1, 1):
        k.metti(k.bezier((x + q * .12 * s, y + .27 * s, z), (x + q * .24 * s, y + .42 * s, z), (x + q * .22 * s, y + .12 * s, z), (x + q * .08 * s, y + .15 * s, z), .014 * s, .014 * s, 6, 12), col)


def _elmo(k, x, y, z, s, col=BRONZO):
    k.S(1, col, (x, y + .09 * s, z), (.13 * s, .14 * s, .13 * s), 3)
    k.metti(k.anello(.135 * s, .016 * s, ris=22), BRONZO2, (x, y + .06 * s, z), (PI / 2, 0, 0))
    k.metti(k.anello(.12 * s, .03 * s, arco=PI, ris=14), BRONZO2, (x, y + .14 * s, z))


def _specchio(k, x, y, z, s):
    k.Y(.16 * s, .16 * s, .025 * s, VERDE_BR, (x, y, z), (PI / 2, 0, 0), lati=28)
    k.metti(k.anello(.15 * s, .01 * s, ris=28), BRONZO, (x, y, z + .015 * s))
    _omino(k, x - .04 * s, y - .11 * s, z + .016 * s, .55 * s, '#c9d8c0', BRONZO2)
    _omino(k, x + .05 * s, y - .11 * s, z + .016 * s, .55 * s, '#c9d8c0', BRONZO2)
    k.B(.04 * s, .15 * s, .02 * s, BRONZO, (x, y - .22 * s, z), r=.008)


def _fegato(k, x, y, z, s):
    """Il fegato di bronzo diviso in caselle."""
    k.S(1, VERDE_BR, (x, y, z), (.24 * s, .035 * s, .17 * s), 3)
    k.Y(.045 * s, 0, .11 * s, VERDE_BR, (x + .04 * s, y + .075 * s, z - .04 * s), lati=4)
    k.S(1, VERDE_BR, (x - .1 * s, y + .035 * s, z + .02 * s), (.06 * s, .03 * s, .04 * s), 2)
    for i in range(7):
        a = i * PI * 2 / 7
        _asse(k, (x, y + .036 * s, z), (x + math.cos(a) * .22 * s, y + .022 * s, z + math.sin(a) * .15 * s), .004 * s, '#2f4a3c', 4)


def _fulmine(k, x, y, z, s, col=ORO):
    pts = ((.04, .42), (-.08, .2), (.02, .2), (-.07, 0))
    for a, b in zip(pts, pts[1:]):
        _asse(k, (x + a[0] * s, y + a[1] * s, z), (x + b[0] * s, y + b[1] * s, z), .03 * s, col, 6)


def _tempio(k, x, y, z, s):
    """Il tempio etrusco: podio, colonne davanti e tetto largo di terracotta."""
    k.B(.72 * s, .09 * s, .48 * s, TUFO, (x, y + .045 * s, z), r=.008)
    k.B(.46 * s, .25 * s, .2 * s, CREMA, (x, y + .215 * s, z - .1 * s), r=.006)
    k.B(.1 * s, .17 * s, .01 * s, NERO, (x, y + .175 * s, z + .005 * s), r=.002)
    for dx in (-.27, -.1, .1, .27):
        k.Y(.028 * s, .032 * s, .25 * s, TERRA, (x + dx * s, y + .215 * s, z + .15 * s), lati=10)
    k.B(.74 * s, .045 * s, .52 * s, COCCIO2, (x, y + .36 * s, z), r=.006)
    k.Y(.4 * s, .02 * s, .15 * s, TERRA, (x, y + .455 * s, z), (0, PI / 4, 0), lati=4, s=(1.28, 1, .9))
    for dx in (-.3, 0, .3):
        k.S(.035 * s, ROSSO, (x + dx * s, y + (.42 if dx else .55) * s, z + (.22 if dx else 0) * s), sub=1)


# ---------- le vetrine ----------
@modello
def et_vet_villanova(k):
    _vetrina(k, '#5a4030')
    _biconico(k, -.27, .08, 0, .75)
    k.metti(k.anello(.075, .012, arco=PI, ris=14), BRONZO, (.06, .13, .08))  # la fibula
    _asse(k, (-.015, .13, .08), (.135, .13, .08), .007, BRONZO, 5)
    k.S(.03, '#d9882a', (.06, .21, .08), sub=1)
    k.metti(k.anello(.08, .02, arco=PI * .8, ris=12), BRONZO2, (.3, .12, .0), (PI / 2, 0, 0))
    k.Y(.05, .05, .07, ARGILLA2, (.18, .115, -.1), lati=10)


@modello
def et_vet_commerci(k):
    _vetrina(k, MARE_E)
    _brocca(k, -.28, .08, 0, .85)
    for r0, r1, a, b in ((.02, .07, .08, .16), (.07, .08, .16, .34), (.08, .03, .34, .44), (.03, .045, .44, .5)):
        k.Y(r0, r1, b - a, COCCIO, (.02, (a + b) / 2, -.06), lati=14)
    for i, x in enumerate((.18, .32)):
        k.B(.11, .05 + i * .03, .08, '#9a6a3a', (x, .105 + i * .015, .04 - i * .1), r=.012)
    _moneta(k, .4, .16, .1, .055, ORO, ORO2)


@modello
def et_vet_tombe(k):
    _vetrina(k, '#7f1d1d')
    _kantharos(k, -.27, .08, 0, .95)
    _specchio(k, .05, .32, .0, .85)
    k.B(.22, .15, .16, TUFO, (.32, .155, -.02), r=.012)  # l'urnetta
    k.B(.24, .04, .18, PIETRA2, (.32, .25, -.02), r=.01)
    _omino(k, .32, .11, .065, .36, CREMA, TERRA)


@modello
def et_vet_dei(k):
    _vetrina(k, '#3b2f6b')
    _omino(k, -.28, .08, 0, 1.0, BRONZO, BRONZO2)  # i bronzetti
    k.Y(.04, 0, .1, BRONZO, (-.28, .54, 0), lati=10)
    _fegato(k, .04, .13, .05, .85)
    _fulmine(k, .32, .1, 0, .85)


@modello
def et_vet_roma(k):
    _vetrina(k, '#14532d')
    _elmo(k, -.27, .08, 0, 1.05)
    k.Y(.14, .14, .035, BRONZO, (.04, .24, -.08), (PI / 2, 0, 0), lati=24)
    k.metti(k.anello(.115, .012, ris=24), ROSSO, (.04, .24, -.055))
    k.S(.035, BRONZO2, (.04, .24, -.055), sub=2)
    _asse(k, (.02, .11, .14), (.44, .11, .04), .012, LEGNO)
    k.Y(.028, 0, .09, ARGENTO, (.46, .11, .035), (0, .23, -PI / 2), lati=6)


# ---------- le coppie ----------
@modello
def et_lidia_italia(k):
    """Venuti dal mare o nati in Italia?"""
    _base(k, .95, .45, .09, MARE_E)
    _nave(k, -.23, .11, .02, .62)
    k.S(1, SABBIA, (.23, .09, -.02), (.2, .05, .17), 2)
    for x, z, h in ((.14, -.04, .19), (.33, .0, .15)):
        k.Y(.08, .085, h, TERRA, (x, .11 + h / 2, z), lati=12)
        k.Y(.12, 0, .11, '#c9a44a', (x, .11 + h + .05, z), lati=12)


@modello
def et_venduto_comprato(k):
    _base(k, .95, .45, .09, LEGNO2)
    for i in range(3):  # i lingotti di ferro che partono
        k.B(.24 - i * .03, .06, .14, '#5a5a62' if i % 2 else '#6e6e76', (-.24, .12 + i * .062, 0), r=.014)
    _kantharos(k, .24, .09, 0, 1.25, '#b9653a')
    k.metti(k.anello(.13, .012, ris=22), NERO, (.24, .355, 0), (PI / 2, 0, 0))


@modello
def et_festa_aldila(k):
    _base(k, .95, .48, .09, TUFO)
    k.B(.44, .12, .22, LEGNO, (-.17, .17, 0), r=.015)
    k.B(.42, .05, .21, ROSSO, (-.17, .25, 0), r=.022)
    k.S(1, CREMA, (-.3, .34, 0), (.07, .09, .07), 2)
    _omino(k, -.17, .21, -.02, .9, '#b9653a', '#3a2416')
    k.B(.24, .4, .06, PIETRA, (.27, .29, -.03), r=.015)  # la porta dipinta
    for i in range(3):
        k.B(.2, .02, .012, NERO, (.27, .18 + i * .12, .002), r=.003)
    k.B(.012, .36, .012, NERO, (.27, .29, .002), r=.002)


@modello
def et_etrusco_romano(k):
    _base(k, .95, .42, .09, PIETRA2)
    _omino(k, -.23, .09, 0, 1.45, '#b9653a', '#3a2416')
    k.Y(.075, 0, .17, BRONZO, (-.23, .68, 0), lati=12)  # il cappello a punta dell'aruspice
    _omino(k, .23, .09, 0, 1.45, CREMA, '#3a2416')
    k.metti(k.bezier((.13, .42, .06), (.18, .2, .1), (.32, .22, .1), (.3, .43, .06), .018, .018, 6, 10), ROSSO)


@modello
def et_leggenda_storia(k):
    """La lupa o lo scavo: leggenda o storia?"""
    _base(k, .95, .45, .09, BASALTO)
    _bestia(k, -.22, .09, 0, 1.15, BRONZO2, BRONZO)
    for x in (-.27, -.18):
        _omino(k, x, .09, .07, .36, CREMA, '#d9a066')
    for i in range(3):
        k.B(.26 - i * .03, .06, .18, ('#8a6a4a', '#a8865a', '#c9a06a')[i], (.23, .12 + i * .062, 0), r=.012)
    _asse(k, (.13, .28, .08), (.34, .52, -.02), .014, LEGNO)
    k.metti(k.bezier((.27, .55, 0), (.34, .56, -.02), (.4, .5, -.03), (.42, .42, -.04), .012, .02, 5, 8), '#6a6a72')


# ---------- il tempo ----------
@modello
def et_origini(k):
    _base(k, 1.0, .48, .08, LEGNO2)
    for x, h, s in ((-.3, .36, 1), (.0, .46, 3)):
        k.B(.24, h, .035, CREMA, (x, .08 + h / 2, -.05), (-.16, 0, (s - 2) * .06), r=.008)
        _lettere(k, x - .08, .08 + h - .08, -.012, 4, int(h / .09), .05, .075, INCISO, s)
    k.metti(k.anello(.08, .016, ris=22), ORO, (.3, .31, .04))
    _asse(k, (.34, .24, .04), (.44, .1, .04), .018, LEGNO)


@modello
def et_caere(k):
    """La storia di Caere: il porto, le mura, il tempio."""
    _base(k, 1.0, .55, .07, SABBIA)
    for i in range(7):
        k.B(.11, .13 + (i % 2) * .03, .08, TUFO, (-.42 + i * .14, .135 + (i % 2) * .015, -.2), r=.01)
    _tempio(k, -.16, .07, .02, .62)
    k.B(.3, .02, .3, MARE_E, (.32, .08, .08), r=.006)
    _nave(k, .32, .11, .08, .42)


@modello
def et_storia_tombe(k):
    """I tumuli di Tarquinia, uno tagliato per vedere la camera dipinta."""
    _base(k, 1.0, .55, .07, '#6f8a4a')
    for x, z, r in ((-.28, -.08, .19), (.32, -.1, .15)):
        k.Y(r, r, .07, TUFO, (x, .105, z), lati=20)
        k.S(1, '#7c9a52', (x, .14, z), (r * .93, r * .65, r * .93), 3)
    k.B(.34, .26, .06, OCRA, (.05, .2, .08), r=.012)
    for i in range(3):
        _omino(k, -.05 + i * .1, .11, .12, .52, (TERRA, CREMA, TERRA)[i], '#3a2416')
    k.Y(.25, 0, .1, '#7c9a52', (.05, .38, .08), (0, PI / 4, 0), lati=4, s=(1, 1, .35))


@modello
def et_aruspici(k):
    _base(k, 1.0, .48, .08, LEGNO2)
    _omino(k, -.24, .08, 0, 1.4, CREMA, '#d8d4cc')
    k.Y(.07, 0, .17, CREMA, (-.24, .65, 0), lati=12)
    k.metti(k.bezier((-.1, .09, .06), (-.08, .35, .06), (-.06, .55, .06), (-.14, .52, .06), .012, .012, 7, 12), BRONZO)  # il lituo
    k.B(.14, .18, .14, PIETRA, (.24, .17, 0), r=.012)
    _fegato(k, .24, .3, 0, .9)


@modello
def et_conquista(k):
    _base(k, 1.0, .5, .08, PIETRA2)
    for i in range(5):
        k.B(.11, .26 - (i % 3) * .06, .1, TUFO, (-.38 + i * .115, .21 - (i % 3) * .03, -.08), (0, 0, (i == 3) * .25), r=.012)
    _asse(k, (.3, .08, 0), (.3, .58, 0), .014, LEGNO)
    k.B(.18, .13, .015, ROSSO, (.4, .5, 0), r=.004)
    k.S(.035, ORO, (.3, .6, 0), sub=1)
    k.Y(.035, .035, .26, '#e6d3a0', (-.16, .115, .14), (0, 0, PI / 2), lati=12)


# ---------- gli oggetti famosi ----------
@modello
def et_urna(k):
    _base(k, .6, .45, .09, TUFO)
    _biconico(k, 0, .09, 0, 1.25)


@modello
def et_villaggio(k):
    """Le capanne villanoviane."""
    _base(k, 1.05, .65, .07, '#8a7a4a')
    for x, z, s in ((-.26, -.04, 1.1), (.2, -.12, .85), (.24, .15, .65)):
        k.Y(.14 * s, .15 * s, .17 * s, '#a8804a', (x, .07 + .085 * s, z), lati=16)
        k.Y(.21 * s, 0, .2 * s, '#c9a44a', (x, .07 + .27 * s, z), lati=16)
        k.B(.065 * s, .11 * s, .012, NERO, (x, .07 + .06 * s, z + .148 * s), r=.002)
        for q in (-1, 1):
            _asse(k, (x - q * .06 * s, .07 + .33 * s, z), (x + q * .04 * s, .07 + .43 * s, z), .007 * s, LEGNO, 4)
    _omino(k, -.04, .07, .18, .6, TERRA, '#3a2416')


@modello
def et_francois(k):
    """La parete dipinta della tomba François."""
    _base(k, 1.0, .42, .07, TUFO)
    k.B(.92, .52, .09, '#d9b98a', (0, .33, -.07), r=.012)
    k.B(.92, .05, .012, ROSSO, (0, .53, -.02), r=.003)
    k.B(.92, .04, .012, NERO, (0, .13, -.02), r=.003)
    for i, x in enumerate((-.33, -.15, .04, .22, .36)):
        _omino(k, x, .15, -.01, .95 - (i == 2) * .15, (TERRA, CREMA, TERRA, '#5f8a72', TERRA)[i], '#3a2416')
    _asse(k, (-.25, .33, .02), (-.08, .4, .02), .008, ARGENTO, 5)
    _asse(k, (.12, .36, .02), (.3, .28, .02), .008, ARGENTO, 5)


@modello
def et_pyrgi(k):
    _base(k, 1.05, .65, .07, MARE_E)
    k.B(1.0, .08, .26, SABBIA, (0, .11, -.18), r=.02)
    _tempio(k, -.24, .15, -.2, .46)
    for i, x in enumerate((.1, .22, .34)):  # le tre lamine d'oro
        k.B(.1, .22, .018, ORO, (x, .27, -.18), (-.14, 0, 0), r=.004)
        _lettere(k, x - .025, .33, -.16, 2, 4, .045, .045, '#7a5416', i)
    _nave(k, -.06, .09, .14, .68)


@modello
def et_orco(k):
    """La testa di Velia dalla Tomba dell'Orco."""
    _base(k, .65, .42, .09, BASALTO)
    k.B(.5, .62, .07, '#c9a878', (0, .4, -.04), r=.02)
    y = .4
    k.S(1, '#f0d8b8', (-.01, y + .03, .015), (.11, .14, .035), 3)
    k.Y(.028, 0, .06, '#f0d8b8', (.11, y + .02, .025), (0, 0, -PI / 2), lati=6)
    k.B(.08, .13, .02, '#f0d8b8', (-.02, y - .13, .015), r=.01)
    k.S(1, '#6a3a1a', (-.05, y + .13, .02), (.15, .09, .035), 2)
    for i in range(6):
        k.S(.04, '#6a3a1a', (-.14 + (i % 2) * .025, y + .09 - i * .045, .02), (1, 1, .5), 1)
    for i in range(7):
        a = .25 + i * .42
        k.S(1, FOGLIA2, (-.03 + math.cos(a) * .12, y + .08 + math.sin(a) * .11, .055), (.035, .014, .008), 1, (0, 0, a + PI / 2))
    k.S(.012, NERO, (.05, y + .05, .05), (1.4, .8, .5), 1)
    k.B(.04, .008, .008, ROSSO, (.07, y - .04, .05), r=.002)
    for i in range(9):
        a = PI * 1.2 + i * PI * .6 / 8
        k.S(.014, ORO, (-.02 + math.cos(a) * .1, y - .07 + math.sin(a) * .09, .05), sub=1)
    k.B(.34, .13, .02, '#5f8a72', (-.01, y - .25, .005), r=.02)


def _leopardo(k, x, y, z, v):
    col = '#d9a441'
    k.S(1, col, (x, y, z), (.13, .06, .03), 2, (0, 0, v * .12))
    k.S(.055, col, (x + v * .13, y + .05, z), (1, 1, .7), 2)
    for q in (-1, 1):
        k.Y(.015, 0, .04, col, (x + v * .13 + q * .03, y + .11, z), lati=5)
    for dx in (-.09, -.05, .06, .1):
        _asse(k, (x + v * dx, y - .03, z), (x + v * (dx + .025), y - .12, z), .016, col, 5)
    k.metti(k.bezier((x - v * .12, y, z), (x - v * .2, y - .02, z), (x - v * .21, y + .1, z), (x - v * .14, y + .11, z), .013, .008, 5, 10), col)
    for i in range(7):
        k.S(.012, NERO, (x + (-.09 + i * .03), y + (.022 if i % 2 else -.018), z + .03), (1, 1, .4), 1)
    k.S(.008, NERO, (x + v * .15, y + .06, z + .038), sub=1)


@modello
def et_leopardi(k):
    _base(k, 1.0, .42, .07, TUFO)
    k.B(.92, .46, .08, CREMA, (0, .3, -.06), r=.012)
    k.Y(.5, 0, .2, CREMA, (0, .63, -.06), (0, PI / 4, 0), lati=4, s=(1.3, 1, .1))
    _leopardo(k, -.22, .6, -.005, 1)
    _leopardo(k, .22, .6, -.005, -1)
    for x in (-.28, .0, .28):
        k.B(.22, .06, .02, TERRA, (x, .2, -.01), r=.012)
        _omino(k, x, .17, .0, .8, TERRA if x else CREMA, '#3a2416')


@modello
def et_fegato(k):
    _base(k, .75, .5, .1, NERO)
    _asse(k, (0, .1, 0), (0, .27, 0), .03, LEGNO)
    _fegato(k, 0, .32, 0, 1.6)


@modello
def et_sacrificio(k):
    _base(k, .9, .55, .08, PIETRA2)
    k.B(.3, .2, .24, TUFO, (-.16, .18, -.04), r=.012)
    k.B(.36, .05, .3, PIETRA, (-.16, .3, -.04), r=.01)
    for dx, h, c in ((0, .22, '#ff7a1f'), (-.07, .14, '#ffb020'), (.07, .16, '#ffb020')):
        k.Y(.055, 0, h, c, (-.16 + dx, .325 + h / 2, -.04), lati=8)
    _omino(k, .23, .08, .02, 1.25, CREMA, '#3a2416')
    k.Y(.07, .03, .035, BRONZO, (.09, .4, .08), lati=16)
    _asse(k, (.19, .36, .04), (.1, .39, .08), .018, '#f0d8c0', 5)


@modello
def et_ponte(k):
    """Il ponte di legno sul Tevere."""
    _base(k, 1.05, .5, .06, TUFO)
    k.B(.62, .015, .48, MARE_E, (0, .07, 0), r=.004)
    for q in (-1, 1):
        k.B(.2, .14, .46, SABBIA, (q * .41, .13, 0), r=.02)
    for x in (-.2, 0, .2):
        for z in (-.1, .1):
            _asse(k, (x, .07, z), (x, .25, z), .018, LEGNO)
    for i in range(12):
        k.B(.046, .025, .28, LEGNO2 if i % 2 else LEGNO, (-.28 + i * .051, .26, 0), r=.004)
    _omino(k, .14, .27, .02, .9, ROSSO, '#3a2416')
    k.Y(.07, .07, .02, BRONZO, (.23, .45, .08), (PI / 2, 0, 0), lati=18)
    k.Y(.04, 0, .07, BRONZO, (.14, .63, .02), lati=8)


@modello
def et_arringatore(k):
    """La statua di Aule Metele con il braccio alzato."""
    _base(k, .6, .45, .09, MARMO)
    for q in (-1, 1):
        k.Y(.032, .038, .17, VERDE_BR, (q * .05, .175, 0), lati=10)
        k.B(.06, .035, .1, CUOIO, (q * .05, .105, .02), r=.012)
    k.Y(.085, .12, .32, VERDE_BR, (0, .42, 0), lati=18, s=(1, 1, .7))
    k.Y(.11, .085, .13, VERDE_BR, (0, .63, 0), lati=18, s=(1, 1, .7))
    k.metti(k.bezier((-.1, .68, .06), (.0, .58, .11), (.08, .48, .11), (.11, .34, .07), .024, .03, 7, 10), '#4a7058')
    k.Y(.03, .035, .05, BRONZO2, (0, .72, 0), lati=10)
    k.S(.068, BRONZO2, (0, .8, 0), (1, 1.15, 1), 2)
    _asse(k, (.09, .66, 0), (.2, .64, .08), .028, VERDE_BR)
    _asse(k, (.2, .64, .08), (.25, .83, .12), .022, BRONZO2)
    k.S(.032, BRONZO2, (.255, .86, .125), (1, 1.2, .5), 1)
    _asse(k, (-.1, .66, 0), (-.13, .42, .03), .028, VERDE_BR)


# ---------- i plastici ----------
@modello
def et_mappa_origini(k):
    _plastico(k, ((-.18, -.06, ROSSO), (.02, .08, OCRA), (-.28, .16, LAPIS), (.22, -.14, ROSSO)),
              (((-.18, -.06), (.02, .08)),), ((.24, .06, 1.2), (.38, .2, 1.1), (.1, -.22, 1.0)),
              ((.4, -.26), (.2, -.02), (.16, .14), (-.02, .24)))
    k.B(.2, .012, .6, ACQUA, (-.38, .128, 0), r=.004)


@modello
def et_mappa_commerci(k):
    _mare(k)
    _terra(k, .06, -.06, .1, .26)
    _terra(k, .02, -.24, .26, .07)
    _terra(k, -.34, .02, .1, .2)
    _terra(k, -.14, -.02, .035, .045, '#9a8a6a')
    _terra(k, .36, .2, .11, .07)
    _bandierina(k, .05, -.08, ROSSO)
    _bandierina(k, -.34, .04, LAPIS)
    _bandierina(k, .36, .2, PORPORA)
    _nave(k, -.14, .11, .17, .26)
    _nave(k, .28, .11, -.04, .22)


@modello
def et_mappa_tombe(k):
    _base(k, 1.05, .72, .09, LEGNO2)
    k.B(.96, .035, .64, '#a8a868', (0, .105, 0), r=.01)
    for x, z, r in ((-.3, -.14, .09), (-.06, .1, .11), (.22, -.08, .08), (.34, .18, .07), (-.32, .17, .06), (.08, -.2, .06)):
        k.Y(r, r, .04, TUFO, (x, .14, z), lati=18)
        k.S(1, '#7c9a52', (x, .16, z), (r * .93, r * .65, r * .93), 2)
        k.B(.03, .04, .012, NERO, (x, .145, z + r), r=.002)
    for a, b in (((-.3, -.02), (-.06, .22)), ((-.06, .22), (.34, .27))):
        _asse(k, (a[0], .127, a[1]), (b[0], .127, b[1]), .012, SABBIA, 5)


@modello
def et_mappa_dei(k):
    """Il cielo diviso in parti, come lo leggevano gli aruspici."""
    _base(k, 1.0, .72, .09, LEGNO2)
    k.Y(.34, .34, .04, LAPIS, (0, .11, 0), lati=32)
    k.metti(k.anello(.34, .016, ris=32), ORO, (0, .13, 0), (PI / 2, 0, 0))
    for i in range(16):
        a = i * PI / 8
        _asse(k, (0, .133, 0), (math.cos(a) * .33, .133, math.sin(a) * .33), .008 if i % 4 == 0 else .004, ORO, 4)
    _tempio(k, 0, .13, 0, .34)
    for x, z in ((-.22, -.12), (.2, .16), (.16, -.2), (-.16, .21)):
        k.S(.018, BIANCO, (x, .14, z), sub=1)


@modello
def et_mappa_conquista(k):
    _plastico(k, ((-.04, .2, ROSSO), (-.08, .02, OCRA), (.06, -.1, LAPIS), (.24, -.18, BUCCHERO)),
              (((-.04, .2), (-.08, .02)), ((-.04, .2), (.06, -.1)), ((.06, -.1), (.24, -.18))),
              ((.24, .06, 1.2), (.38, .2, 1.0)), ((.3, -.28), (.1, -.02), (.1, .14), (.14, .28)))
    k.B(.18, .012, .6, ACQUA, (-.39, .128, 0), r=.004)


# ---------- nelle sale ----------
@modello
def et_bucchero(k):
    _base(k, .75, .45, .09, TUFO)
    _brocca(k, -.14, .09, -.03, 1.4)
    _kantharos(k, .19, .09, .07, .85)


@modello
def et_attrezzi(k):
    """L'incudine, il martello e le tenaglie del fabbro."""
    _base(k, .85, .5, .08, LEGNO2)
    k.Y(.15, .17, .22, LEGNO, (-.1, .19, 0), lati=14)
    k.B(.26, .08, .13, '#5a5a62', (-.1, .34, 0), r=.012)
    k.Y(.055, 0, .14, '#5a5a62', (.08, .345, 0), (0, 0, -PI / 2), lati=10)
    _asse(k, (-.2, .4, .04), (.14, .54, .02), .018, LEGNO)
    k.B(.08, .13, .08, '#6e6e76', (-.2, .42, .04), (0, 0, -.4), r=.012)
    for q in (-1, 1):
        _asse(k, (.16, .09, .14 + q * .03), (.36, .5, .02 - q * .03), .012, '#4a4a52', 5)


@modello
def et_elmo(k):
    """L'elmo con la cresta."""
    _base(k, .6, .45, .09, BASALTO)
    _asse(k, (0, .09, 0), (0, .36, 0), .03, LEGNO)
    _elmo(k, 0, .34, 0, 1.75)


@modello
def et_monete(k):
    _base(k, .75, .42, .09, LEGNO2)
    _moneta(k, -.07, .42, .02, .26, ORO, ORO2)
    _moneta(k, .24, .23, .09, .13)
    for i in range(4):
        k.Y(.085, .085, .022, BRONZO if i % 2 else BRONZO2, (-.27, .1 + i * .022, .11), lati=18)


@modello
def et_tempio(k):
    _base(k, .95, .65, .06, PIETRA2)
    _tempio(k, 0, .06, 0, 1.1)


@modello
def et_pittura(k):
    """Una lastra dipinta con il suonatore e la danzatrice."""
    _base(k, .75, .4, .09, TUFO)
    k.B(.62, .54, .08, CREMA, (0, .37, -.03), r=.015)
    k.B(.56, .035, .012, ROSSO, (0, .59, .015), r=.003)
    k.B(.56, .035, .012, LAPIS, (0, .55, .015), r=.003)
    _omino(k, -.13, .14, .02, 1.15, TERRA, '#3a2416')
    _omino(k, .14, .14, .02, 1.15, '#f0d8c0', '#3a2416')
    for q in (-1, 1):
        _asse(k, (-.12, .47, .06), (-.02, .4 + q * .04, .06), .007, OCRA, 4)


@modello
def et_flauti(k):
    """Il doppio flauto."""
    _base(k, .65, .45, .09, LEGNO2)
    _asse(k, (0, .09, 0), (0, .3, 0), .022, BRONZO)
    for q in (-1, 1):
        _asse(k, (q * .02, .34, .02), (q * .24, .78, .02), .028, AVORIO, 10)
        k.Y(.05, .03, .05, BRONZO, (q * .252, .803, .02), (0, 0, -q * .46), lati=10)
        for i in range(1, 6):
            t = i / 7
            k.S(.01, NERO, (q * (.02 + .22 * t), .34 + .44 * t, .05), sub=1)


@modello
def et_uva(k):
    _base(k, .75, .45, .08, LEGNO2)
    k.Y(.16, .26, .1, BUCCHERO, (0, .13, 0), lati=22)
    for x, y, n in ((-.08, .26, 5), (.1, .3, 4)):
        for r in range(n):
            for c in range(n - r):
                k.S(.038, '#5b2a6e' if (r + c) % 2 else '#7c3a8e', (x + (c - (n - r - 1) / 2) * .058, y - r * .048 + .1, .03 + (r % 2) * .03), sub=2)
    k.S(1, FOGLIA, (-.14, .43, 0), (.09, .06, .015), 2, (0, 0, .5))
    _asse(k, (-.08, .4, .02), (.12, .46, 0), .012, LEGNO)


@modello
def et_sposi(k):
    """Il letto con la coppia sdraiata, come sul Sarcofago degli Sposi."""
    _base(k, 1.0, .5, .06, TUFO)
    for x in (-.38, .38):
        k.B(.08, .14, .34, COCCIO2, (x, .13, 0), r=.015)
    k.B(.9, .09, .38, TERRA, (0, .24, 0), r=.025)
    for x, z, col in ((-.16, -.05, '#c9805a'), (.02, .07, '#f0d8c0')):
        k.S(1, col, (x + .2, .33, z), (.2, .055, .065), 2)  # le gambe
        k.Y(.06, .075, .24, col, (x, .42, z), (0, 0, .35), lati=12)
        k.S(.065, col, (x - .07, .6, z), sub=2)
        k.S(1, '#3a2416', (x - .08, .635, z - .012), (.07, .05, .07), 2)
        _asse(k, (x - .01, .47, z + .05), (x + .16, .47, z + .09), .018, col, 5)
    k.S(1, ROSSO, (-.32, .34, 0), (.08, .07, .16), 2)


@modello
def et_cippo(k):
    """La pietra che segnava una tomba."""
    _base(k, .65, .45, .09, '#6f8a4a')
    k.B(.34, .15, .3, TUFO, (0, .165, 0), r=.015)
    k.Y(.1, .13, .08, TUFO, (0, .28, 0), lati=18)
    k.S(1, TUFO, (0, .5, 0), (.17, .2, .17), 3)
    k.metti(k.anello(.16, .014, ris=28), PIETRA2, (0, .45, 0), (PI / 2, 0, 0))
    k.S(.045, TUFO, (0, .71, 0), sub=2)
    _lettere(k, -.12, .18, .154, 6, 1, .048, .08)


@modello
def et_fulmine(k):
    _base(k, .65, .45, .09, '#3b2f6b')
    for x, y, r in ((-.14, .7, .12), (.02, .76, .15), (.17, .69, .11)):
        k.S(r, '#9a96a8', (x, y, -.06), (1, .8, .7), 2)
    _fulmine(k, 0, .18, .04, 1.25)
    _asse(k, (-.085, .09, .04), (-.085, .19, .04), .012, BRONZO, 5)


@modello
def et_specchio(k):
    _base(k, .65, .42, .09, BASALTO)
    _specchio(k, 0, .56, 0, 1.6)
    k.B(.12, .11, .1, MARMO, (0, .145, 0), r=.015)


@modello
def et_colombe(k):
    """Il volo degli uccelli, che l'augure osservava."""
    _base(k, .75, .45, .09, PIETRA2)
    for x, y, v in ((-.16, .46, 1), (.17, .68, -1)):
        _asse(k, (x, .09, 0), (x, y - .05, 0), .012, BRONZO, 5)
        k.S(1, BIANCO, (x, y, 0), (.11, .06, .055), 2, (0, 0, v * .15))
        k.S(.045, BIANCO, (x + v * .11, y + .05, 0), sub=2)
        k.Y(.015, 0, .05, OCRA, (x + v * .17, y + .045, 0), (0, 0, -v * PI / 2), lati=6)
        k.Y(.05, 0, .13, '#d8d4cc', (x - v * .14, y + .005, 0), (0, 0, v * PI / 2), lati=5, s=(1, 1, .3))
        for q in (-1, 1):
            k.S(1, '#e6e2da', (x - v * .01, y + .07, q * .045), (.055, .1, .012), 2, (q * .35, 0, v * .5))
        k.S(.01, NERO, (x + v * .13, y + .06, .04), sub=1)
