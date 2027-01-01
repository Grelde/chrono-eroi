"""I reperti dell'ala Minoici e Micenei. Stesse regole di reperti.py; i nomi cominciano per 'mi_'.

Nelle vetrine doppie il tetto copre quello che sta in alto: gli oggetti da vetrina restano bassi.
"""
import math
from piante_arredi import modello, PI
from reperti import (_base, MARMO, BRONZO, BRONZO2, ORO, ORO2, ARGENTO, ARGENTO2, COCCIO, COCCIO2,
                     PIETRA, PIETRA2, LEGNO, LEGNO2, CUOIO, NERO, ROSSO, BIANCO, FOGLIA, FOGLIA2)
from reperti_sumeri import _asse, _cunei, _tavoletta, ARGILLA, ARGILLA2, SOLCO, LAPIS, SABBIA, ACQUA, AVORIO
from reperti_assiri import _omino, _bestia, _plastico, GESSO, GESSO2, INCISO, BASALTO, PORPORA

BLU, BLU2, CREMA, MARE = '#2a6fb0', '#4f9bd0', '#efe3c8', '#1f6f8b'


def _stella(k, x, y, z, r, col=ORO):
    for i in range(6):
        a = i * PI / 3
        k.Y(r * .22, 0, r, col, (x + math.sin(a) * r * .5, y + math.cos(a) * r * .5, z), (0, 0, -a), lati=4, s=(1, 1, .35))


def _anfora(k, x, z, s, col, col2, y0=.08):
    for r0, r1, a, b in ((.07, .17, 0, .18), (.17, .22, .18, .36), (.22, .1, .36, .54), (.07, .1, .54, .64)):
        k.Y(r0 * s, r1 * s, (b - a) * s, col, (x, y0 + (a + b) / 2 * s, z), lati=16)
    for y in (.22, .32):
        k.metti(k.anello((.185 if y == .22 else .21) * s, .012 * s, ris=20), col2, (x, y0 + y * s, z), (PI / 2, 0, 0))
    for q in (-1, 1):
        k.metti(k.anello(.06 * s, .016 * s, arco=PI, ris=10), col, (x + q * .13 * s, y0 + .48 * s, z), (0, 0, -q * PI / 2))


def _delfino(k, x, y, z, s, col=BLU, v=1):
    k.metti(k.bezier((x - .2 * s * v, y - .04 * s, z), (x - .08 * s * v, y + .12 * s, z), (x + .08 * s * v, y + .12 * s, z), (x + .2 * s * v, y - .02 * s, z), .018 * s, .03 * s, 8, 12), col)
    k.S(1, col, (x, y + .065 * s, z), (.13 * s, .055 * s, .05 * s), 2)
    k.S(1, CREMA, (x + .01 * s * v, y + .045 * s, z + .012 * s), (.1 * s, .035 * s, .045 * s), 2)
    k.Y(.03 * s, 0, .09 * s, col, (x - .01 * s * v, y + .13 * s, z), (0, 0, v * .5), lati=5, s=(1, 1, .4))
    k.Y(.022 * s, 0, .08 * s, col, (x + .21 * s * v, y - .02 * s, z), (0, 0, -v * 1.7), lati=6)
    for q in (-1, 1):
        k.Y(.022 * s, 0, .07 * s, col, (x - .22 * s * v, y - .04 * s + q * .025 * s, z), (0, 0, v * (PI / 2 + q * .6)), lati=5, s=(1, 1, .4))
    k.S(.01 * s, NERO, (x + .1 * s * v, y + .075 * s, z + .048 * s), sub=1)


def _toro(k, x, y, z, s, col='#8a4a24', col2=CREMA):
    _bestia(k, x, y, z, s, col, col2, orecchie=.04)
    for q in (-1, 1):
        k.metti(k.bezier((x + .2 * s, y + .4 * s, z + q * .03 * s), (x + .2 * s, y + .44 * s, z + q * .11 * s), (x + .25 * s, y + .45 * s, z + q * .12 * s), (x + .29 * s, y + .5 * s, z + q * .1 * s), .016 * s, .004 * s, 6, 8), CREMA)


def _vetrina(k, col=LAPIS):
    _base(k, 1.0, .5, .08, col)


# ---------- le vetrine ----------
@modello
def mi_vet_cnosso(k):
    _vetrina(k, '#7f1d1d')
    _anfora(k, -.3, -.04, .75, '#c9a06a', ROSSO)
    for q in (-1, 1):  # le corna di consacrazione
        k.metti(k.bezier((.04, .14, 0), (.04 + q * .11, .14, 0), (.04 + q * .14, .24, 0), (.04 + q * .12, .38, 0), .045, .008, 8, 10), MARMO)
    k.B(.16, .08, .1, MARMO, (.04, .12, 0), r=.015)
    _asse(k, (.34, .08, .02), (.34, .44, .02), .012, LEGNO)
    for q in (-1, 1):
        k.Y(.1, .02, .14, BRONZO, (.34 + q * .075, .4, .02), (0, 0, q * PI / 2), lati=12, s=(1, 1, .2))


@modello
def mi_vet_thera(k):
    _vetrina(k, MARE)
    _anfora(k, -.28, -.04, .72, CREMA, ROSSO)
    _delfino(k, .18, .16, .07, .85)
    k.Y(.15, .04, .24, '#5a4436', (.28, .2, -.1), lati=12)
    k.S(.06, '#b9b4ac', (.28, .38, -.1), sub=1)


@modello
def mi_vet_micene(k):
    _vetrina(k, PORPORA)
    for x in (-.3, -.08):  # le coppe d'oro
        k.Y(.03, .03, .1, ORO, (x, .13, .04), lati=10)
        k.Y(.04, .095, .11, ORO, (x, .235, .04), lati=16)
    _asse(k, (.08, .11, .14), (.44, .11, .02), .018, BRONZO)
    _asse(k, (.08, .11, .14), (.17, .11, .11), .03, ORO)
    k.B(.22, .04, .03, ORO2, (.22, .29, -.1), (0, 0, .1), r=.008)
    for i in range(5):
        k.S(.032, ORO, (.13 + i * .045, .33 + math.sin(i * .8) * .03, -.1), (1, 1, .35), 1)


@modello
def mi_vet_pilo(k):
    _vetrina(k, '#14532d')
    k.B(.24, .42, .07, ARGILLA, (-.29, .29, -.05), (-.1, 0, 0), r=.025)
    _cunei(k, -.37, .44, .0, 4, 7, .05, .045, 3)
    k.Y(.04, .09, .14, ORO, (.02, .22, .02), lati=16)
    k.Y(.07, .07, .03, ORO, (.02, .095, .02), lati=16)
    _asse(k, (.02, .1, .02), (.02, .17, .02), .018, ORO)
    for i in range(9):  # la collana
        a = i * PI * 2 / 9
        k.S(.03, '#c9542a' if i % 2 else ORO, (.3 + math.cos(a) * .11, .1, .03 + math.sin(a) * .09), sub=1)


@modello
def mi_vet_troia(k):
    _vetrina(k, LEGNO2)
    k.Y(.07, .13, .2, '#a8683e', (-.28, .18, 0), lati=14)  # il vaso a due anse
    for q in (-1, 1):
        k.metti(k.anello(.08, .018, ris=14), '#a8683e', (-.28 + q * .14, .24, 0))
    for i in range(3):
        k.metti(k.anello(.09 - i * .012, .013, ris=20), ORO, (.05, .1 + i * .02, .06), (PI / 2, 0, 0))
    k.B(.3, .22, .12, PIETRA2, (.3, .19, -.07), r=.012)
    for i in range(3):
        k.B(.07, .07, .13, PIETRA, (.2 + i * .1, .33, -.07), r=.008)


# ---------- le coppie: mito o storia ----------
@modello
def mi_labirinto(k):
    """Il labirinto con il Minotauro: mito o storia?"""
    _base(k, .95, .75, .07, SABBIA)
    for i, w in enumerate((.8, .56, .32)):
        for lato, (x, z, lw, ld) in enumerate(((0, -w * .4, w, .04), (-w / 2, 0, .04, w * .8), (w / 2, 0, .04, w * .8), (0, w * .4, w * .62, .04))):
            k.B(lw, .12, ld, '#c9875a' if i % 2 else PIETRA, (x - (w * .19 if lato == 3 and i % 2 else -w * .19 if lato == 3 else 0), .13, z), r=.008)
    _omino(k, 0, .07, 0, 1.05, '#8a4a24', NERO)
    for q in (-1, 1):
        k.Y(.022, 0, .11, CREMA, (q * .055, .45, 0), (0, 0, -q * .8), lati=6)


@modello
def mi_akrotiri_egitto(k):
    _base(k, .95, .5, .09, LEGNO2)
    for i, h in enumerate((.26, .4, .2)):
        x = -.36 + i * .14
        k.B(.13, h, .18, CREMA if i != 1 else '#c9875a', (x, .09 + h / 2, -.02), r=.008)
        k.B(.04, .06, .012, NERO, (x, .09 + h * .6, .072), r=.002)
    k.Y(.25, 0, .34, '#d9a441', (.25, .26, 0), (0, PI / 4, 0), lati=4)


@modello
def mi_agamennone(k):
    """Il re di Micene sul suo carro: mito o storia?"""
    _base(k, .95, .48, .08, LEGNO2)
    k.metti(k.anello(.14, .018, ris=22), LEGNO, (-.24, .22, .12))
    for i in range(3):
        a = i * PI / 3
        _asse(k, (-.24 - math.cos(a) * .13, .22 - math.sin(a) * .13, .12), (-.24 + math.cos(a) * .13, .22 + math.sin(a) * .13, .12), .007, LEGNO, 4)
    k.B(.2, .14, .2, ROSSO, (-.24, .34, 0), r=.04)
    _omino(k, -.24, .35, 0, 1.05, CREMA, NERO)
    k.Y(.04, .035, .05, ORO, (-.24, .78, 0), lati=10)
    _asse(k, (-.14, .3, 0), (.18, .28, 0), .012, LEGNO)
    _bestia(k, .26, .08, 0, 1.05, CREMA, NERO)


@modello
def mi_lineare_b(k):
    _base(k, .9, .45, .08, LEGNO2)
    for x, h, s in ((-.2, .52, 2), (.22, .4, 5)):
        k.B(.34, h, .08, ARGILLA if x < 0 else ARGILLA2, (x, .08 + h / 2, -.02), (-.08, 0, 0), r=.025)
        for r in range(int(h / .09)):
            y = .08 + h - .07 - r * .08
            k.B(.29, .005, .006, SOLCO, (x, y - .035, .03), r=.001)
            for c in range(4):
                xx = x - .11 + c * .072
                t = (r * 3 + c + s) % 4
                if t == 0:
                    k.metti(k.anello(.018, .004, ris=10), SOLCO, (xx, y, .032))
                else:
                    _asse(k, (xx - .018, y - .02, .03), (xx + .016, y + .022, .03), .004, SOLCO, 4)
                    _asse(k, (xx - .02, y + .012 * (t - 2), .03), (xx + .022, y + .012 * (t - 2), .03), .004, SOLCO, 4)


@modello
def mi_omero(k):
    """Il poeta con la cetra o la tavoletta degli Ittiti?"""
    _base(k, .95, .45, .09, LEGNO2)
    _omino(k, -.22, .09, 0, 1.6, CREMA, '#d8d4cc')
    for q in (-1, 1):
        k.metti(k.bezier((-.08, .28, .1), (-.08 + q * .12, .3, .1), (-.08 + q * .08, .44, .1), (-.08 + q * .07, .52, .1), .014, .012, 6, 10), ORO)
    _asse(k, (-.15, .5, .1), (-.01, .5, .1), .01, ORO)
    k.B(.26, .36, .08, ARGILLA, (.24, .28, -.02), (-.1, 0, 0), r=.03)
    _cunei(k, .15, .41, .035, 4, 6, .05, .045, 1)


# ---------- il tempo ----------
@modello
def mi_strati(k):
    """Novemila anni di Cnosso, uno strato sopra l'altro."""
    _base(k, .95, .45, .07, LEGNO2)
    for i, col in enumerate(('#6f5038', '#8a6a4a', '#a8865a', '#c9a06a', '#d9b98a')):
        k.B(.84 - i * .05, .085, .3, col, (0, .112 + i * .085, -.03), r=.01)
    for x, y in ((-.22, .2), (.1, .12), (.24, .29)):
        k.S(.028, COCCIO, (x, y, .125), (1.2, .8, .6), 1)
    for x in (-.2, -.06, .08):
        k.Y(.025, .018, .1, ROSSO, (x, .53, -.03), lati=8)
        k.B(.06, .02, .06, NERO, (x, .585, -.03), r=.004)


@modello
def mi_eruzione(k):
    _base(k, .95, .6, .07, MARE)
    k.Y(.34, .12, .36, '#5a4436', (-.08, .25, -.04), lati=14)
    k.Y(.11, .11, .03, '#ff7a1f', (-.08, .445, -.04), lati=14)
    for x, y, r in ((-.08, .54, .1), (.02, .65, .13), (.16, .72, .1), (-.14, .68, .09)):
        k.S(r, '#b9b4ac' if r > .1 else '#8a8680', (x, y, -.04), sub=2)
    for x, z in ((.3, .12), (.36, -.02), (.2, .2)):
        k.B(.08, .06, .07, CREMA, (x, .1, z), r=.008)


@modello
def mi_schliemann(k):
    _base(k, .95, .5, .08, LEGNO2)
    k.B(.44, .08, .3, '#7f1d1d', (-.2, .12, -.02), (0, .15, 0), r=.012)
    k.B(.42, .055, .28, CREMA, (-.2, .19, -.02), (0, .15, 0), r=.006)
    k.B(.44, .025, .3, '#7f1d1d', (-.2, .232, -.02), (0, .15, 0), r=.006)
    for q in (-1, 1):
        k.metti(k.anello(.055, .009, ris=16), ORO, (-.2 + q * .068, .258, .04), (PI / 2, 0, 0))
    _asse(k, (.08, .1, .12), (.4, .34, -.06), .018, LEGNO)  # il piccone
    k.metti(k.bezier((.28, .45, -.04), (.36, .42, -.06), (.43, .34, -.06), (.44, .22, -.08), .01, .028, 6, 10), '#6a6a72')
    k.Y(.13, .13, .02, '#c9a06a', (.22, .1, -.08), lati=16)
    k.S(.08, '#c9a06a', (.22, .11, -.08), (1, .8, 1), 2)


@modello
def mi_decifrazione(k):
    """Una tavoletta e il foglio con le sillabe ritrovate."""
    _base(k, .95, .55, .07, '#14532d')
    k.B(.36, .44, .07, ARGILLA, (-.23, .29, -.05), (-.12, 0, 0), r=.025)
    _cunei(k, -.35, .44, .0, 6, 6, .048, .052, 4)
    k.B(.4, .46, .02, BIANCO, (.22, .3, -.02), (-.2, 0, .04), r=.004)
    for r in range(5):
        for c in range(4):
            k.B(.045, .038, .008, ROSSO if (r + c) % 5 == 0 else INCISO, (.1 + c * .08, .45 - r * .072, .02 - (r * .072) * -.2 - .012), (-.2, 0, .04), r=.002)
    _asse(k, (.02, .09, .18), (.34, .09, .2), .014, '#d9a441')


@modello
def mi_carri(k):
    """Dai carri da guerra al centauro."""
    _base(k, 1.0, .45, .08, LEGNO2)
    for x, col in ((-.3, ROSSO), (.0, COCCIO2)):
        k.metti(k.anello(.09, .014, ris=18), LEGNO, (x, .17, .1))
        k.B(.14, .1, .14, col, (x, .25, .02), r=.025)
    _bestia(k, .3, .08, 0, .95, '#8a4a24', NERO)
    _omino(k, .38, .3, 0, .8, '#c9906a', NERO)


# ---------- gli oggetti famosi ----------
@modello
def mi_disco_festo(k):
    _base(k, .7, .45, .09, LEGNO2)
    y, r = .39, .3
    k.Y(r, r, .07, ARGILLA, (0, y, -.02), (PI / 2, 0, 0), lati=36)
    k.metti(k.anello(r - .012, .012, ris=36), ARGILLA2, (0, y, .016))
    n = 30
    for i in range(n):
        a = i / (n - 1) * PI * 5
        d = .04 + i / (n - 1) * .21
        k.S(.022, SOLCO, (math.cos(a) * d, y + math.sin(a) * d, .02), (1, 1 + (i % 3) * .4, .4), 1, (0, 0, a))


@modello
def mi_stambecco(k):
    _base(k, .75, .45, .1, '#b9b4ac')
    _bestia(k, -.02, .1, 0, 1.4, ORO, ORO2, orecchie=.05)
    for q in (-1, 1):
        k.metti(k.bezier((.26, .68, q * .04), (.2, .88, q * .07), (.0, .9, q * .1), (-.06, .72, q * .1), .025, .005, 7, 12), ORO2)
    for x, z in ((-.3, .14), (.26, .16), (.32, -.1), (-.24, -.14)):
        k.S(.045, '#d8d4cc', (x, .12, z), (1.2, .8, 1), 1)


@modello
def mi_maschera(k):
    """La maschera d'oro del Circolo A."""
    _base(k, .65, .45, .1, NERO)
    y = .5
    k.S(1, ORO, (0, y, 0), (.3, .36, .1), 3)
    for q in (-1, 1):
        k.S(1, ORO2, (q * .31, y - .02, -.02), (.05, .1, .04), 2)
        k.S(1, ORO2, (q * .11, y + .08, .09), (.075, .038, .025), 2)
        _asse(k, (q * .11 - .06, y + .08, .115), (q * .11 + .06, y + .08, .115), .007, CUOIO, 4)
        k.metti(k.bezier((q * .02, y + .13, .1), (q * .07, y + .18, .1), (q * .16, y + .18, .09), (q * .21, y + .12, .07), .012, .008, 6, 8), ORO2)
        k.metti(k.bezier((0, y - .09, .11), (q * .06, y - .06, .11), (q * .15, y - .07, .09), (q * .17, y - .13, .07), .016, .004, 6, 8), ORO2)
    k.B(.05, .16, .06, ORO2, (0, y + .01, .095), r=.02)
    _asse(k, (-.08, y - .14, .105), (.08, y - .14, .105), .009, CUOIO, 5)
    for i in range(9):
        a = PI * 1.22 + i * PI * .56 / 8
        k.S(.016, ORO2, (math.cos(a) * .24, y + math.sin(a) * .29, .07), sub=1)


def _leone_rampante(k, v):
    x = v * .19
    col = PIETRA2
    for q in (0, 1):
        _asse(k, (x + v * .04 + q * .03 * v, .25, .07 - q * .02), (x + v * .1 + q * .03 * v, .1, .09), .025, col, 6)
    k.S(1, col, (x, .34, .05), (.07, .14, .055), 2, (0, 0, v * .6))
    _asse(k, (x - v * .07, .42, .07), (x - v * .15, .43, .07), .022, col, 6)
    k.S(.062, col, (x - v * .08, .49, .055), sub=2)
    k.S(.012, INCISO, (x - v * .11, .505, .11), sub=1)


@modello
def mi_porta_leoni(k):
    _base(k, 1.05, .42, .07, SABBIA)
    for q in (-1, 1):
        for i in range(5):
            k.B(.14, .11, .18, PIETRA if i % 2 else PIETRA2, (q * .44, .125 + i * .112, -.05), r=.015)
    k.B(1.02, .11, .2, PIETRA2, (0, .69, -.05), r=.02)
    for q in (-1, 1):
        _leone_rampante(k, q)
    _asse(k, (0, .16, .05), (0, .6, .05), .035, '#b9653a', 12)
    k.B(.13, .045, .08, '#b9653a', (0, .615, .05), r=.008)
    k.B(.2, .05, .08, PIETRA2, (0, .12, .06), r=.008)


@modello
def mi_agata(k):
    """Il sigillo d'agata della tomba del grifone: una lotta incisa."""
    _base(k, .75, .45, .12, NERO)
    k.S(1, '#b9784a', (0, .46, -.02), (.4, .27, .08), 3)
    k.metti(k.anello(.29, .02, ris=32), ORO, (0, .46, .045))
    _omino(k, -.06, .28, .07, 1.1, '#e6d3a8', '#6a3a1a')
    _omino(k, .14, .28, .07, .85, '#d9b98a', '#6a3a1a')
    _asse(k, (-.04, .55, .09), (.15, .5, .09), .01, '#6a3a1a', 5)
    k.S(1, '#d9b98a', (-.02, .3, .07), (.17, .035, .02), 2)


@modello
def mi_archivio(k):
    _base(k, 1.0, .48, .07, LEGNO2)
    for x in (-.4, .4):
        k.B(.04, .36, .26, LEGNO, (x, .25, -.04), r=.006)
    for r, y in enumerate((.08, .27)):
        k.B(.82, .025, .26, LEGNO, (0, y + .16, -.04), r=.005)
        for i in range(6):
            h = .1 + (i * 2 + r) % 3 * .02
            k.B(.1, h, .07, ARGILLA if (i + r) % 2 else ARGILLA2, (-.31 + i * .125, y + h / 2, -.02), (0, 0, .1 if (i + r) % 4 == 0 else 0), r=.014)
            for j in range(3):
                k.B(.07, .006, .006, SOLCO, (-.31 + i * .125, y + .03 + j * .025, .017), r=.001)


@modello
def mi_centauro(k):
    """Il centauro di Lefkandi, di terracotta dipinta."""
    _base(k, .8, .45, .09, LEGNO2)
    col, col2 = '#d9a870', '#7a3a1e'
    for x in (-.22, .08):
        for q in (-1, 1):
            k.Y(.032, .032, .28, col, (x, .23, q * .07), lati=10)
    k.Y(.085, .085, .42, col, (-.07, .42, 0), (0, 0, PI / 2), lati=16)
    k.Y(.075, .065, .28, col, (.13, .6, 0), lati=14)
    k.S(.075, col, (.13, .8, 0), sub=2)
    k.S(1, col2, (.13, .845, -.01), (.082, .05, .082), 2)
    for q in (-1, 1):
        k.S(.012, NERO, (.13 + q * .028 + .012, .805, .07), sub=1)
        _asse(k, (.13, .66, q * .08), (.25, .56, q * .09), .022, col, 6)
    for i in range(4):
        k.metti(k.anello(.087, .008, ris=16), col2, (-.23 + i * .1, .42, 0), (0, PI / 2, 0))
    k.metti(k.anello(.075, .008, ris=16), col2, (.13, .55, 0), (PI / 2, 0, 0))
    _asse(k, (-.28, .44, 0), (-.34, .22, 0), .02, col2)


# ---------- i plastici ----------
def _isola(k, x, z, rx, rz, col='#c9b06a'):
    k.S(1, col, (x, .12, z), (rx, .035, rz), 2)


@modello
def mi_mappa_creta(k):
    _base(k, 1.05, .72, .09, LEGNO2)
    k.B(.96, .025, .64, ACQUA, (0, .1, 0), r=.008)
    _isola(k, 0, .02, .42, .13)
    for x, h in ((-.2, .1), (.02, .13), (.24, .09)):
        k.Y(.06, 0, h, '#8a7a5a', (x, .14 + h / 2, .0), lati=7)
    for x, z in ((.04, -.07), (-.14, .08), (.22, -.04), (-.3, -.03)):
        k.B(.08, .05, .06, CREMA, (x, .175, z), r=.008)
        k.B(.085, .015, .065, ROSSO, (x, .208, z), r=.003)


@modello
def mi_mappa_thera(k):
    _base(k, 1.05, .72, .09, LEGNO2)
    k.B(.96, .025, .64, ACQUA, (0, .1, 0), r=.008)
    for i in range(14):  # l'anello attorno alla caldera
        a = -.5 + i * .36
        _isola(k, math.cos(a) * .26, math.sin(a) * .2, .09, .065, '#b99a6a')
    k.Y(.07, .025, .09, '#3a2e28', (0, .15, 0), lati=10)
    _isola(k, -.36, -.02, .06, .08)
    for x, z in ((.1, .18), (-.05, .2)):
        k.B(.06, .045, .05, CREMA, (x, .17, z), r=.006)


@modello
def mi_mappa_micene(k):
    _plastico(k, ((-.02, -.04, ROSSO), (.16, .18, ORO), (-.22, .12, LAPIS)), (((-.02, -.04), (.16, .18)), ((-.02, -.04), (-.22, .12))),
              ((-.14, -.22, 1.2), (.14, -.2, 1.0), (.34, -.04, 1.1), (-.36, -.1, .9)), ((.4, .3), (.26, .2), (.1, .3)))


@modello
def mi_mappa_pilo(k):
    _plastico(k, ((-.06, .02, ORO), (.24, -.14, ROSSO), (.2, .2, LAPIS)), (((-.06, .02), (.24, -.14)), ((-.06, .02), (.2, .2))),
              ((.04, -.22, 1.0), (.34, .06, 1.2)), ((-.4, -.28), (-.28, -.04), (-.34, .16), (-.24, .3)))


@modello
def mi_mappa_egeo(k):
    _base(k, 1.05, .72, .09, LEGNO2)
    k.B(.96, .025, .64, ACQUA, (0, .1, 0), r=.008)
    _isola(k, -.35, -.06, .13, .22)
    _isola(k, .38, -.04, .1, .27)
    _isola(k, -.02, .22, .24, .055)
    for x, z in ((-.12, -.02), (.06, .04), (.14, -.14), (-.04, -.18), (.18, .1)):
        _isola(k, x, z, .035, .028)
    for x, z, col in ((.36, -.18, ROSSO), (-.32, -.02, ORO), (-.02, .22, LAPIS)):
        k.B(.09, .06, .07, CREMA, (x, .17, z), r=.008)
        _asse(k, (x, .19, z), (x, .33, z), .007, LEGNO, 4)
        k.B(.07, .045, .008, col, (x + .036, .31, z), r=.002)


# ---------- nelle sale ----------
@modello
def mi_anfora(k):
    _base(k, .65, .55, .08, LEGNO2)
    _anfora(k, 0, 0, 1.35, '#3a2a28', CREMA)
    for i in range(5):
        a = -.9 + i * .45
        k.S(.045, ROSSO if i % 2 else CREMA, (math.sin(a) * .27, .52, math.cos(a) * .27), (1, 1.3, .4), 1, (0, a, 0))


@modello
def mi_ascia(k):
    """L'ascia a due lame dei Minoici (labrys)."""
    _base(k, .7, .45, .11, PIETRA2)
    _asse(k, (0, .11, 0), (0, .88, 0), .022, LEGNO, 8)
    for q in (-1, 1):
        k.Y(.24, .04, .3, ORO, (q * .17, .72, 0), (0, 0, q * PI / 2), lati=20, s=(1, 1, .14))
    k.S(.055, ORO2, (0, .72, 0), sub=2)
    k.Y(.03, 0, .09, ORO, (0, .92, 0), lati=8)


@modello
def mi_delfini(k):
    _base(k, .9, .42, .09, MARE)
    _asse(k, (-.2, .09, 0), (-.2, .36, 0), .018, BRONZO)
    _asse(k, (.22, .09, .05), (.22, .52, .05), .018, BRONZO)
    _delfino(k, -.14, .36, 0, 1.35)
    _delfino(k, .18, .54, .05, 1.1, BLU2, -1)


@modello
def mi_diadema(k):
    _base(k, .75, .55, .12, PORPORA)
    k.S(1, CREMA, (0, .2, -.02), (.24, .14, .2), 3)
    k.metti(k.anello(.23, .035, ris=30), ORO, (0, .3, -.02), (PI / 2, 0, 0))
    for i in range(9):
        a = -1.4 + i * .35
        x, z = math.sin(a) * .23, math.cos(a) * .23 - .02
        _asse(k, (x, .32, z), (x * 1.18, .54 - abs(i - 4) * .025, z), .012, ORO, 5)
        _stella(k, x * 1.18, .55 - abs(i - 4) * .025, z, .06, ORO2)


@modello
def mi_giglio(k):
    _base(k, .65, .45, .08, LEGNO2)
    k.Y(.13, .18, .17, COCCIO2, (0, .165, 0), lati=16)
    for i, (x, h) in enumerate(((-.16, .62), (0, .82), (.17, .68))):
        k.metti(k.bezier((x * .2, .24, 0), (x * .4, .4, 0), (x * .8, h - .2, 0), (x, h, 0), .014, .01, 6, 10), FOGLIA)
        for q in (-1, 0, 1):
            k.metti(k.bezier((x, h, 0), (x + q * .06, h + .08, 0), (x + q * .11, h + .1, 0), (x + q * .13, h + .05 + (q == 0) * .1, 0), .028, .005, 6, 8), ROSSO if i != 1 else CREMA)
    for q in (-1, 1):
        k.metti(k.bezier((0, .24, 0), (q * .1, .4, .04), (q * .22, .44, .06), (q * .3, .34, .08), .02, .004, 5, 8), FOGLIA2)


@modello
def mi_dea_serpenti(k):
    _base(k, .65, .45, .08, LEGNO2)
    for i, (r0, r1) in enumerate(((.24, .21), (.21, .17), (.17, .13), (.13, .08))):
        k.Y(r0, r1, .1, (ROSSO, CREMA, BLU, '#d9a441')[i], (0, .13 + i * .1, 0), lati=20)
    k.Y(.075, .095, .15, BLU, (0, .56, 0), lati=14)
    k.S(.07, '#f0d8c0', (0, .71, 0), sub=2)
    k.S(1, NERO, (0, .735, -.025), (.085, .075, .07), 2)
    k.Y(.07, .055, .06, CREMA, (0, .8, 0), lati=14)
    for q in (-1, 1):
        k.S(.01, NERO, (q * .025, .715, .065), sub=1)
        _asse(k, (q * .08, .6, 0), (q * .2, .54, .04), .024, '#f0d8c0', 6)
        _asse(k, (q * .2, .54, .04), (q * .26, .66, .06), .02, '#f0d8c0', 6)
        k.metti(k.bezier((q * .23, .58, .08), (q * .36, .68, .08), (q * .18, .76, .08), (q * .3, .86, .08), .018, .007, 6, 12), '#5a7a3a')


@modello
def mi_spade(k):
    _base(k, .95, .45, .08, PORPORA)
    for i, (y, col) in enumerate(((.12, BRONZO), (.28, BRONZO2))):
        z = .08 - i * .14
        k.B(.1, y - .08, .05, LEGNO, (-.2, .08 + (y - .08) / 2, z), r=.005)
        k.B(.1, y - .08, .05, LEGNO, (.24, .08 + (y - .08) / 2, z), r=.005)
        _asse(k, (-.42, y + .03, z), (-.26, y + .03, z), .028, ORO, 8)
        k.B(.035, .11, .05, ORO2, (-.25, y + .03, z), r=.008)
        k.Y(.032, 0, .66, col, (.08, y + .03, z), (0, 0, -PI / 2), lati=6, s=(1, 1, .4))


@modello
def mi_scudo(k):
    """Lo scudo a forma di otto."""
    _base(k, .65, .4, .09, LEGNO2)
    for y, r in ((.34, .25), (.74, .22)):
        k.S(1, CREMA, (0, y, -.02), (r, r, .08), 3)
        k.metti(k.anello(r * .93, .022, ris=28), '#8a4a24', (0, y, .03))
        for x, dy in ((-.1, .05), (.08, .08), (.02, -.09), (.11, -.04), (-.08, -.07)):
            k.S(.045, '#6a3a1a', (x, y + dy, .055), (1.2, .8, .3), 1)
    k.B(.24, .2, .1, CREMA, (0, .54, -.02), r=.03)
    _asse(k, (0, .16, .07), (0, .92, .06), .016, '#8a4a24')


@modello
def mi_vasca(k):
    """La vasca da bagno di terracotta del palazzo."""
    _base(k, 1.0, .55, .07, PIETRA2)
    k.S(1, COCCIO, (0, .22, 0), (.44, .16, .23), 3)
    k.S(1, '#6a3a2a', (0, .34, 0), (.37, .04, .17), 3)
    k.metti(k.anello(.2, .03, ris=30), COCCIO2, (0, .35, 0), (PI / 2, 0, 0))
    for i in range(5):
        k.metti(k.anello(.045, .01, arco=PI * 1.4, ris=10), CREMA, (-.24 + i * .12, .22, .215 - abs(i - 2) * .025))


@modello
def mi_ancora(k):
    _base(k, .75, .45, .07, MARE)
    k.S(1, '#8a8680', (0, .45, 0), (.25, .4, .09), 1)
    k.Y(.06, .06, .22, NERO, (0, .68, 0), (PI / 2, 0, 0), lati=14)
    for q in (-1, 1):
        k.Y(.035, .035, .22, NERO, (q * .09, .26, 0), (PI / 2, 0, 0), lati=10)
    k.metti(k.bezier((0, .72, .1), (.3, .9, .12), (.36, .3, .16), (.2, .1, .18), .022, .022, 7, 16), '#c9a06a')
