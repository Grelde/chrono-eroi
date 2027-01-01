"""I reperti dell'ala degli Assiri. Stesse regole di reperti.py; i nomi cominciano per 'as_'.

Nelle vetrine doppie il tetto copre quello che sta in alto: gli oggetti da vetrina restano bassi.
"""
import math
from piante_arredi import modello, PI
from reperti import (_base, MARMO, BRONZO, BRONZO2, ORO, ORO2, ARGENTO, ARGENTO2, COCCIO, COCCIO2,
                     PIETRA, PIETRA2, LEGNO, LEGNO2, CUOIO, NERO, FERRO, ROSSO, BIANCO, FOGLIA, FOGLIA2)
from reperti_sumeri import _asse, _cunei, _tavoletta, ARGILLA, ARGILLA2, SOLCO, LAPIS, CALCARE, SABBIA, ACQUA, AVORIO

GESSO, GESSO2, INCISO = '#cfc6b4', '#b0a591', '#6f6455'
BASALTO, BASALTO2, PORPORA = '#2f2d33', '#45424c', '#7c2d52'


# ---------- piccole figure da rilievo e da modello ----------
def _omino(k, x, y, z, s, col, col2):
    for q in (-1, 1):
        _asse(k, (x + q * .03 * s, y + .12 * s, z), (x + q * .045 * s, y, z), .018 * s, col, 5)
    k.Y(.07 * s, .04 * s, .16 * s, col, (x, y + .19 * s, z), lati=8)
    k.S(.046 * s, col, (x, y + .32 * s, z), sub=1)
    k.S(.04 * s, col2, (x, y + .29 * s, z + .025 * s), (1, 1.2, .6), 1)
    k.Y(.03 * s, 0, .05 * s, col2, (x, y + .38 * s, z), lati=6)


def _bestia(k, x, y, z, s, col, col2, v=1, criniera=False, orecchie=.05):
    for dx in (-.11, .1):
        for q in (-1, 1):
            _asse(k, (x + dx * s * v, y + .17 * s, z + q * .045 * s), (x + (dx + .015) * s * v, y, z + q * .05 * s), .022 * s, col, 5)
    k.S(1, col, (x, y + .22 * s, z), (.17 * s, .09 * s, .075 * s), 2)
    _asse(k, (x + .12 * s * v, y + .25 * s, z), (x + .19 * s * v, y + .35 * s, z), .038 * s, col, 7)
    if criniera:
        k.S(.085 * s, col2, (x + .17 * s * v, y + .33 * s, z - .01 * s), (.9, 1, .8), 1)
    k.S(.055 * s, col, (x + .21 * s * v, y + .36 * s, z + .01 * s), (1.3, .95, .9), 2)
    k.S(.012 * s, NERO, (x + .23 * s * v, y + .375 * s, z + .055 * s), sub=1)
    for q in (-1, 1):
        k.Y(.018 * s, 0, orecchie * s, col, (x + .19 * s * v, y + .42 * s, z + q * .03 * s), lati=5)
    _asse(k, (x - .16 * s * v, y + .24 * s, z), (x - .22 * s * v, y + .1 * s, z), .016 * s, col2, 5)


# ---------- Assur e i mercanti ----------
@modello
def as_busta(k):
    """La lettera e la sua busta d'argilla, rotta."""
    _base(k, .9, .48, .08, LEGNO2)
    k.B(.46, .34, .14, ARGILLA2, (-.17, .27, -.04), (-.12, 0, 0), r=.06)
    for i in range(3):
        _asse(k, (-.34, .36 - i * .07, .055), (.0, .37 - i * .07, .055), .006, SOLCO, 4)
    k.Y(.055, .055, .02, SOLCO, (-.08, .18, .055), (PI / 2, 0, 0), lati=10)
    k.B(.3, .4, .08, ARGILLA, (.24, .3, .04), (-.2, -.2, -.08), r=.03)
    _cunei(k, .13, .45, .1, 5, 5, .052, .066, 3)


@modello
def as_asino(k):
    _base(k, .85, .45, .08, '#8a6a3a')
    _bestia(k, -.02, .08, 0, 1.7, '#3a332f', '#241f1c', orecchie=.13)
    for q in (-1, 1):
        k.B(.22, .18, .1, '#b9653a', (-.07, .52, q * .17), r=.04)
        for i in range(3):
            k.B(.225, .018, .105, '#e6d3a8', (-.07, .48 + i * .05, q * .17), r=.004)
    k.S(1, '#d9b98a', (-.05, .66, 0), (.16, .07, .14), 2)


@modello
def as_contratto(k):
    _tavoletta(k, .54, .62, 7, 6, 2)
    for x in (-.14, .02, .18):
        k.Y(.04, .04, .018, SOLCO, (x, .19, .04), (PI / 2, 0, 0), lati=10)


@modello
def as_bilancia(k):
    _base(k, 1.0, .5, .08, LEGNO2)
    _asse(k, (0, .08, -.08), (0, .72, -.08), .022, BRONZO)
    _asse(k, (-.34, .68, -.08), (.34, .72, -.08), .015, BRONZO2)
    for q, y in ((-1, .35), (1, .4)):
        x = q * .34
        for dx in (-.1, .1):
            _asse(k, (x, .7, -.08), (x + dx, y, -.08), .004, CUOIO, 4)
        k.Y(.08, .14, .05, BRONZO, (x, y - .025, -.08), lati=18)
    for i, (x, s) in enumerate(((-.3, .09), (-.08, .07), (.1, .055), (.24, .04))):  # i pesi a forma d'anatra
        k.S(1, '#4a4a55' if i % 2 else BASALTO2, (x, .08 + s * .6, .14), (s * 1.2, s * .7, s), 2)
        k.S(s * .42, BASALTO, (x - s * .7, .08 + s * 1.2, .14), sub=1)


@modello
def as_sigillo(k):
    _base(k, 1.0, .5, .08, LEGNO2)
    k.Y(.11, .11, .42, '#3b6a55', (-.3, .31, 0), lati=18)
    for y in (.105, .515):
        k.metti(k.anello(.112, .015, ris=20), ARGENTO, (-.3, y, 0), (PI / 2, 0, 0))
    k.B(.54, .36, .05, ARGILLA, (.17, .27, -.02), (-.2, 0, 0), r=.015)
    _omino(k, .04, .13, .04, .8, ARGILLA2, SOLCO)
    _omino(k, .22, .13, .04, .68, ARGILLA2, SOLCO)
    _bestia(k, .37, .13, .04, .5, ARGILLA2, SOLCO, -1)


# ---------- i plastici ----------
def _plastico(k, citta, strade, monti=(), fiume=()):
    _base(k, 1.05, .72, .09, LEGNO2)
    k.B(.96, .035, .64, SABBIA, (0, .105, 0), r=.01)
    for i in range(len(fiume) - 1):
        _asse(k, (fiume[i][0], .126, fiume[i][1]), (fiume[i + 1][0], .126, fiume[i + 1][1]), .016, ACQUA, 5)
    for x, z, s in monti:
        k.Y(.07 * s, 0, .12 * s, '#8a7a5a', (x, .12 + .06 * s, z), lati=7)
        k.Y(.025 * s, 0, .04 * s, BIANCO, (x, .12 + .103 * s, z), lati=7)
    for a, b in strade:
        for i in range(1, 8):
            t = i / 8
            k.S(.012, CUOIO, (a[0] + (b[0] - a[0]) * t, .128, a[1] + (b[1] - a[1]) * t), (1, .5, 1), 1)
    for x, z, col in citta:
        k.B(.11, .07, .09, '#c9875a', (x, .16, z), r=.012)
        k.B(.045, .06, .045, '#c9875a', (x + .04, .22, z - .02), r=.008)
        _asse(k, (x - .03, .19, z), (x - .03, .36, z), .007, LEGNO, 4)
        k.B(.08, .05, .008, col, (x + .012, .335, z), r=.002)


@modello
def as_mappakanesh(k):
    _plastico(k, ((.28, .14, ROSSO), (-.3, -.14, LAPIS)), (((.28, .14), (.04, .1)), ((.04, .1), (-.3, -.14))),
              ((-.14, -.2, 1.2), (-.02, -.16, .9), (-.36, .1, 1.0)), ((.36, -.3), (.3, 0), (.38, .3)))


@modello
def as_mappamedio(k):
    _plastico(k, ((.06, 0, ROSSO), (.2, .2, ORO), (-.28, -.06, LAPIS), (-.12, .18, ORO)), (((.06, 0), (-.28, -.06)), ((.06, 0), (.2, .2))),
              ((.1, -.24, 1.1), (.24, -.22, .8)), ((-.06, -.3), (.04, -.02), (.18, .14), (.26, .3)))


@modello
def as_mappaguerra(k):
    _plastico(k, ((.24, -.02, ROSSO),), (((.24, -.02), (-.34, .2)), ((.24, -.02), (-.3, -.18))), ((.0, -.24, 1.0),))
    for i in range(3):  # le schiere in marcia e un ariete
        for j in range(4):
            _omino(k, -.28 + j * .09, .12, .02 + i * .09, .34, '#8a3a2a', BASALTO)
    k.B(.18, .09, .1, LEGNO, (.1, .18, -.08), r=.02)
    _asse(k, (.16, .19, -.08), (.24, .19, -.04), .018, BRONZO)


@modello
def as_mappapalazzi(k):
    _plastico(k, ((-.26, .1, ORO), (.02, -.12, LAPIS), (.3, .06, ROSSO)), (((-.26, .1), (.02, -.12)), ((.02, -.12), (.3, .06))),
              (), ((.16, -.3), (.14, .0), (.2, .3)))
    for i in range(3):
        k.B(.24 - i * .07, .05, .2 - i * .055, GESSO, (-.02, .145 + i * .05, .17), r=.006)


@modello
def as_mappacaduta(k):
    _plastico(k, ((.02, 0, NERO),), (((-.4, -.24), (.02, 0)), ((.4, -.2), (.02, 0)), ((-.36, .26), (.02, 0))), (), ((.14, -.3), (.1, .0), (.18, .3)))
    for x, z, h in ((-.02, .02, .18), (.07, -.02, .13), (-.07, -.03, .1)):  # la citta' brucia
        k.Y(.04, 0, h, '#ff7a1f', (x, .2 + h / 2, z), lati=7)
        k.S(.05, '#6f6a66', (x + .03, .24 + h, z), sub=1)


# ---------- il regno di mezzo ----------
@modello
def as_amarna(k):
    _tavoletta(k, .52, .66, 7, 8, 5, '#b9895a')


@modello
def as_carro(k):
    _base(k, 1.05, .5, .07, LEGNO2)
    for z in (-.13, .13):
        k.metti(k.anello(.15, .018, ris=22), LEGNO, (-.23, .22, z))
        for i in range(4):
            a = i * PI / 4
            _asse(k, (-.23 - math.cos(a) * .14, .22 - math.sin(a) * .14, z), (-.23 + math.cos(a) * .14, .22 + math.sin(a) * .14, z), .008, LEGNO, 4)
    k.B(.2, .13, .2, '#8a3a2a', (-.23, .35, 0), r=.03)
    _omino(k, -.23, .37, 0, .9, '#e6d3a8', NERO)
    _asse(k, (-.14, .32, 0), (.2, .3, 0), .012, LEGNO)
    _bestia(k, .27, .07, 0, 1.05, '#8a4a24', NERO)


@modello
def as_epopea(k):
    _tavoletta(k, .6, .68, 8, 9, 1, ARGILLA2)


def _prisma(k, col, col2):
    _base(k, .6, .5, .08, LEGNO2)
    k.Y(.23, .2, .6, col, (0, .38, 0), lati=6)
    for y, r in ((.09, .235), (.69, .2)):
        k.Y(r, r, .03, col2, (0, y, 0), lati=6)
    # i segni sulla faccia davanti
    _cunei(k, -.08, .62, .196, 5, 11, .04, .047, 2)
    k.Y(.05, .05, .04, SOLCO, (0, .72, 0), lati=10)


@modello
def as_prisma_t(k):
    _prisma(k, '#b98a5a', ARGILLA2)


@modello
def as_prisma(k):
    _prisma(k, ARGILLA, ARGILLA2)


@modello
def as_altare(k):
    """L'altare del dio Nusku: il re prima in piedi e poi in ginocchio."""
    _base(k, .85, .45, .06, LEGNO2)
    k.B(.6, .5, .3, GESSO, (0, .31, -.04), r=.02)
    for x in (-.32, .32):
        k.B(.08, .58, .32, GESSO2, (x, .35, -.04), r=.02)
        k.Y(.075, .075, .33, GESSO2, (x, .66, -.04), (PI / 2, 0, 0), lati=14)
    for y in (.1, .52):
        k.B(.58, .03, .03, INCISO, (0, y, .11), r=.005)
    _omino(k, -.11, .13, .13, .85, GESSO2, INCISO)
    k.Y(.06, .045, .11, GESSO2, (.1, .19, .13), lati=8)  # in ginocchio
    k.S(.042, GESSO2, (.1, .28, .13), sub=1)
    _asse(k, (.1, .14, .13), (.18, .13, .14), .022, GESSO2, 5)
    _asse(k, (.22, .13, .12), (.22, .34, .12), .012, INCISO, 4)


# ---------- la macchina da guerra, palazzi e re ----------
@modello
def as_obelisco(k):
    _base(k, .6, .45, .07, LEGNO2)
    k.B(.25, .52, .22, BASALTO, (0, .33, 0), r=.015)
    for i, (w, d) in enumerate(((.21, .19), (.15, .14), (.09, .09))):
        k.B(w, .055, d, BASALTO2 if i % 2 else BASALTO, (0, .615 + i * .052, 0), r=.01)
    for r in range(4):  # le file di tributi
        y = .17 + r * .11
        k.B(.256, .008, .226, '#8a8690', (0, y - .035, 0), r=.002)
        for i in range(3):
            _omino(k, -.075 + i * .075, y - .032, .112, .22, '#8a8690', GESSO2)


def _stele(k, col, col2):
    _base(k, .75, .4, .08, LEGNO2)
    k.B(.5, .6, .13, col, (0, .38, 0), r=.015)
    k.Y(.25, .25, .13, col, (0, .68, 0), (PI / 2, 0, 0), lati=28)


@modello
def as_stele(k):
    _stele(k, PIETRA, PIETRA2)
    _cunei(k, -.18, .66, .075, 8, 11, .052, .05, 4)
    k.metti(k.anello(.08, .014, ris=20), INCISO, (0, .8, .07))


@modello
def as_porte(k):
    """Le porte di Balawat: due battenti di legno con le fasce di bronzo sbalzato."""
    _base(k, 1.0, .42, .07, PIETRA2)
    for q in (-1, 1):
        x = q * .22
        k.B(.4, .68, .08, LEGNO, (x, .41, 0), r=.01)
        for i in range(4):
            y = .16 + i * .165
            k.B(.41, .085, .095, BRONZO, (x, y, 0), r=.006)
            for j in range(4):
                _omino(k, x - .13 + j * .087, y - .035, .055, .2, BRONZO2, ORO)
        k.Y(.028, .028, .76, BRONZO2, (q * .45, .45, 0), lati=10)


@modello
def as_avori(k):
    _base(k, .95, .5, .08, PORPORA)
    k.B(.36, .46, .05, AVORIO, (-.22, .33, -.04), (-.12, 0, 0), r=.015)
    for q in (-1, 1):  # la finestra con il volto, fra due montanti
        k.B(.035, .4, .03, ORO, (-.22 + q * .14, .33, .0), (-.12, 0, 0), r=.008)
    k.S(1, '#e6d6b4', (-.22, .38, .01), (.085, .105, .045), 3)
    for q in (-1, 1):
        k.S(.012, NERO, (-.22 + q * .03, .4, .058), sub=1)
        k.S(1, INCISO, (-.22 + q * .085, .34, .0), (.035, .11, .03), 2)
    k.B(.18, .028, .03, ORO, (-.22, .475, .03), r=.008)
    _bestia(k, .2, .08, .04, 1.05, AVORIO, '#d6b98a', -1, criniera=True)


@modello
def as_lamassu(k):
    _base(k, .95, .45, .09, PIETRA2)
    col, col2 = GESSO, GESSO2
    for x in (-.26, -.13, .1, .2):
        _asse(k, (x, .36, .06 if x in (-.13, .2) else -.06), (x, .09, .06 if x in (-.13, .2) else -.06), .038, col, 8)
    k.S(1, col, (-.04, .42, 0), (.28, .15, .12), 3)
    for i in range(4):  # l'ala
        _asse(k, (.08, .46 + i * .028, .1), (-.3 + i * .03, .52 + i * .1, .08), .03, col2 if i % 2 else col, 6)
    k.Y(.085, .075, .2, col, (.2, .56, 0), lati=10)
    k.S(.085, col, (.22, .71, 0), sub=2)
    k.B(.12, .17, .09, col2, (.24, .6, .06), r=.025)  # la barba a riccioli
    for i in range(4):
        k.B(.125, .012, .095, INCISO, (.24, .54 + i * .036, .06), r=.002)
    k.Y(.078, .07, .11, col2, (.22, .82, 0), lati=12)
    for y in (.775, .87):
        k.metti(k.anello(.078, .012, ris=16), ORO, (.22, y, 0), (PI / 2, 0, 0))
    for q in (-1, 1):
        k.S(.013, NERO, (.22 + q * .03 + .02, .73, .08), sub=1)
    _asse(k, (-.3, .42, 0), (-.38, .2, 0), .025, col2, 6)


# ---------- Assurbanipal e la caduta ----------
@modello
def as_biblioteca(k):
    _base(k, 1.0, .45, .07, LEGNO2)
    for x in (-.46, .46):
        k.B(.05, .68, .3, LEGNO, (x, .4, -.03), r=.008)
    for r in range(3):
        y = .09 + r * .22
        k.B(.9, .03, .3, LEGNO, (0, y, -.03), r=.006)
        for i in range(7):
            h = .13 + (i * 3 + r) % 3 * .022
            k.B(.085, h, .18, ARGILLA if (i + r) % 2 else ARGILLA2, (-.36 + i * .12, y + .015 + h / 2, .0), (0, 0, .09 if (i + r * 2) % 5 == 0 else 0), r=.02)
            for j in range(3):
                k.B(.06, .007, .006, SOLCO, (-.36 + i * .12, y + .05 + j * .03, .092), r=.001)


@modello
def as_cronaca(k):
    _tavoletta(k, .5, .7, 6, 9, 6, '#a87a50')
    _asse(k, (-.25, .52, .05), (.25, .34, .05), .008, SOLCO, 4)


@modello
def as_porta(k):
    """La porta di Halzi: due torri merlate e il passaggio stretto."""
    _base(k, 1.05, .5, .07, '#8a6a3a')
    for x in (-.31, .31):
        k.B(.3, .54, .26, '#c9a070', (x, .34, -.03), r=.015)
        for i in range(3):
            k.B(.07, .07, .27, '#c9a070', (x - .11 + i * .11, .645, -.03), r=.008)
        k.B(.05, .12, .02, NERO, (x, .42, .1), r=.005)
    k.B(.34, .17, .2, '#b98f62', (0, .47, -.05), r=.01)
    k.B(.16, .3, .06, NERO, (0, .22, -.08), r=.04)
    for x, z in ((-.12, .14), (.04, .18), (.14, .11)):  # le pietre del crollo
        k.S(.045, '#a87a50', (x, .11, z), (1.2, .8, 1), 1)


# ---------- nelle sale: le merci, le armi, il re ----------
@modello
def as_cammello(k):
    _base(k, .8, .42, .08, '#8a6a3a')
    c, c2 = '#c89a5e', '#a87a44'
    for x in (-.17, .12):
        for q in (-1, 1):
            _asse(k, (x, .45, q * .06), (x + .02, .09, q * .07), .03, c2, 6)
    k.S(1, c, (-.03, .5, 0), (.25, .13, .11), 3)
    for x in (-.12, .06):
        k.S(1, c, (x, .62, 0), (.1, .1, .08), 2)
    k.metti(k.bezier((.17, .52, 0), (.34, .46, 0), (.28, .76, 0), (.34, .84, 0), .06, .038, 8, 12), c)
    k.S(.062, c, (.38, .85, 0), (1.4, .85, .85), 2)
    k.S(.012, NERO, (.4, .875, .055), sub=1)
    k.B(.2, .04, .24, PORPORA, (-.03, .63, 0), r=.015)


@modello
def as_stoffe(k):
    _base(k, .95, .5, .07, LEGNO2)
    for i, (x, y, col) in enumerate(((-.27, .16, ROSSO), (0, .16, LAPIS), (.27, .16, '#c8862a'), (-.14, .33, PORPORA), (.14, .33, '#3f7d3a'))):
        k.Y(.095, .095, .34, col, (x, y, 0), (PI / 2, 0, 0), lati=14)
        k.Y(.04, .04, .345, '#e6d3a8', (x, y, 0), (PI / 2, 0, 0), lati=10)
        k.metti(k.anello(.097, .012, ris=16), '#e6d3a8', (x, y, .1))


@modello
def as_lingotti(k):
    _base(k, .95, .5, .09, LAPIS)
    for i, (x, y, g) in enumerate(((-.24, .14, .2), (.1, .14, -.25), (-.08, .21, .05))):
        k.B(.26, .07, .15, ARGENTO if i != 1 else ARGENTO2, (x, y, -.04), (0, g, 0), r=.03)
    for i in range(3):  # gli anelli d'argento
        k.metti(k.anello(.08, .016, ris=20), ARGENTO, (.28, .11 + i * .03, .02), (PI / 2, 0, 0))
    for i in range(5):
        k.Y(.045, .045, .022, ORO, (-.28 + i * .085, .105 + (i % 2) * .005, .17), lati=12)


@modello
def as_corona(k):
    """La tiara del re: un alto berretto con la punta e le fasce d'oro."""
    _base(k, .6, .5, .1, PORPORA)
    k.Y(.27, .17, .42, BIANCO, (0, .31, 0), lati=20)
    k.Y(.17, .09, .1, BIANCO, (0, .57, 0), lati=20)
    k.Y(.05, 0, .11, ORO, (0, .67, 0), lati=10)
    for y, r in ((.13, .272), (.22, .25), (.5, .18)):
        k.metti(k.anello(r, .022, ris=28), ORO, (0, y, 0), (PI / 2, 0, 0))
    for i in range(7):
        a = -1.2 + i * .4
        k.S(.028, ORO2, (math.sin(a) * .265, .175, math.cos(a) * .265), (1, 1, .5), 1)


@modello
def as_leone(k):
    _base(k, .9, .45, .09, PIETRA2)
    _bestia(k, -.05, .09, 0, 1.75, '#c8962a', '#8a5a1e', criniera=True)
    k.B(.05, .03, .02, NERO, (.36, .68, .07), r=.006)


@modello
def as_cavallo(k):
    _base(k, .85, .42, .08, LEGNO2)
    _bestia(k, -.05, .08, 0, 1.7, '#8a4a24', NERO)
    for q in (-1, 1):
        k.Y(.02, 0, .1, ROSSO, (.28, .84, q * .05), lati=6)
    k.B(.22, .04, .27, PORPORA, (-.07, .61, 0), r=.015)
    for i in range(5):
        k.S(.018, ORO, (-.15 + i * .04, .585, .13), sub=1)


@modello
def as_albero(k):
    """L'albero sacro dei rilievi: tronco, rami intrecciati e palmette."""
    _base(k, .75, .4, .1, GESSO2)
    _asse(k, (0, .1, 0), (0, .82, 0), .04, '#8a5a2b', 8)
    for i in range(3):
        k.metti(k.anello(.055, .014, ris=14), ORO, (0, .28 + i * .2, 0), (PI / 2, 0, 0))
    punte = [(math.sin(a) * .34, .52 + math.cos(a) * .4) for a in (-2.2, -1.65, -1.1, -.55, .55, 1.1, 1.65, 2.2)] + [(0, .96)]
    for x, y in punte:
        k.metti(k.bezier((0, .48, -.02), (x * .3, .5, -.02), (x * .7, y, -.02), (x, y, -.02), .012, .01, 5, 10), '#6f9a48')
        for j in range(5):
            a = (j - 2) * .45 + math.atan2(x, y - .45)
            k.S(.03, FOGLIA2 if j % 2 else FOGLIA, (x + math.sin(a) * .04, y + math.cos(a) * .04, 0), (.6, 1.6, .5), 1, (0, 0, -a))


@modello
def as_scudo(k):
    _base(k, .7, .4, .09, LEGNO2)
    y = .52
    k.Y(.4, .4, .05, BRONZO, (0, y, -.04), (PI / 2, 0, 0), lati=32)
    for r in (.39, .28, .16):
        k.metti(k.anello(r, .018, ris=32), BRONZO2, (0, y, -.01))
    k.Y(.09, .02, .1, ORO, (0, y, .02), (PI / 2, 0, 0), lati=16)
    for i in range(10):
        a = i * PI / 5
        k.S(.022, ORO, (math.cos(a) * .335, y + math.sin(a) * .335, -.005), (1, 1, .5), 1)


@modello
def as_spade(k):
    _base(k, .75, .42, .09, ROSSO)
    for q in (-1, 1):
        a, b = (q * .3, .14, .02 * q), (-q * .2, .86, .02 * q)
        dx, dy = b[0] - a[0], b[1] - a[1]
        p = lambda t: (a[0] + dx * t, a[1] + dy * t, a[2])
        _asse(k, p(0), p(.22), .035, CUOIO, 8)
        _asse(k, p(.22), p(.92), .028, '#9aa0ac', 6)
        k.Y(.03, 0, .09, '#9aa0ac', p(.97), (0, 0, math.atan2(-dx, dy)), lati=6)
        k.S(.045, BRONZO2, p(0), sub=1)
        k.B(.14, .035, .06, BRONZO2, p(.22), (0, 0, math.atan2(-dx, dy)), r=.008)


@modello
def as_fortezza(k):
    _base(k, 1.0, .7, .08, '#8a6a3a')
    for x in (-.34, .34):
        for z in (-.2, .2):
            k.B(.18, .42, .16, '#c9a070', (x, .29, z), r=.012)
            for q in (-1, 1):
                k.B(.06, .06, .17, '#c9a070', (x + q * .055, .52, z), r=.006)
    for x, z, w, d in ((0, .2, .5, .08), (0, -.2, .5, .08), (-.34, 0, .08, .26), (.34, 0, .08, .26)):
        k.B(w, .26, d, '#b98f62', (x, .21, z), r=.01)
        for i in range(4):
            t = -.36 + i * .24
            k.B(.045, .045, .045, '#b98f62', (x + t * (w > d) * w, .36, z + t * (d > w) * d), r=.005)
    k.B(.14, .18, .02, NERO, (0, .17, .245), r=.03)
    k.B(.2, .34, .16, '#c9875a', (0, .25, -.02), r=.01)


@modello
def as_elmo(k):
    """L'elmo a punta dei soldati assiri."""
    _base(k, .6, .5, .09, LEGNO2)
    k.Y(.05, .07, .18, LEGNO, (0, .18, 0), lati=10)
    k.S(.25, '#8a8f99', (0, .42, 0), (1, .95, 1.05), 3)
    k.Y(.16, 0, .34, '#8a8f99', (0, .73, 0), lati=20)
    k.metti(k.anello(.248, .028, ris=28), BRONZO, (0, .42, 0), (PI / 2, 0, 0))
    for q in (-1, 1):
        k.B(.04, .2, .14, BRONZO, (q * .23, .3, .03), r=.018)


@modello
def as_canale(k):
    """Il canale di Sennacherib: l'acquedotto di pietra a Jerwan."""
    _base(k, 1.05, .55, .07, '#6b8f3a')
    k.B(1.0, .01, .3, ACQUA, (0, .076, .02), r=.002)
    for i in range(5):
        x = -.44 + i * .22
        k.B(.08, .3, .2, PIETRA2, (x, .22, -.02), r=.008)
        k.B(.1, .05, .26, PIETRA, (x, .095, -.02), r=.008)
    k.B(1.02, .07, .22, PIETRA, (0, .405, -.02), r=.008)
    for q in (-1, 1):
        k.B(1.02, .08, .03, PIETRA2, (0, .47, -.02 + q * .1), r=.005)
    k.B(1.0, .02, .17, ACQUA, (0, .45, -.02), r=.003)


@modello
def as_braciere(k):
    _base(k, .6, .5, .07, PIETRA2)
    for i in range(3):
        a = i * PI * 2 / 3 + .5
        _asse(k, (math.cos(a) * .2, .07, math.sin(a) * .2), (math.cos(a) * .09, .42, math.sin(a) * .09), .022, BRONZO)
    k.Y(.1, .24, .14, BRONZO, (0, .47, 0), lati=20)
    k.metti(k.anello(.24, .025, ris=24), BRONZO2, (0, .54, 0), (PI / 2, 0, 0))
    for x, z, r, h, col in ((0, 0, .11, .34, '#ff7a1f'), (-.09, .04, .065, .22, '#ff9d2a'), (.09, .02, .065, .24, '#ff9d2a'), (.01, .08, .055, .18, '#ffe066')):
        k.Y(r, 0, h, col, (x, .52 + h / 2, z), lati=9)
