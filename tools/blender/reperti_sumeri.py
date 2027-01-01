"""I reperti dell'ala dei Sumeri. Stesse regole di reperti.py; i nomi cominciano per 's_'."""
import math
from piante_arredi import modello, PI
from reperti import (_base, MARMO, MARMO2, BRONZO, BRONZO2, ORO, ORO2, ARGENTO, ARGENTO2, COCCIO, COCCIO2,
                     PIETRA, PIETRA2, LEGNO, LEGNO2, CUOIO, NERO, FERRO, ROSSO, BIANCO, FOGLIA, FOGLIA2)

ARGILLA, ARGILLA2, SOLCO = '#c9a26a', '#b08a5a', '#5a3415'
LAPIS, DIORITE, CALCARE, SABBIA = '#1f3a6b', '#3a3a44', '#e6d3a8', '#d8c28a'
ACQUA, VERDE, AVORIO = '#4f9fd9', '#2f7d32', '#efe3c8'


def _asse(k, a, b, r, col, lati=8):
    k.metti(k.segmento(a, b, r, lati), col)


def _cunei(k, x0, y0, z, colonne, righe, dx, dy, seme=1, inclina=0.0):
    """Righe di segni a cuneo incisi sulla faccia davanti."""
    for r in range(righe):
        y = y0 - r * dy
        for c in range(colonne):
            if (r * 5 + c * 3 + seme) % 7 == 0:
                continue
            k.Y(dx * .36, 0, dx * .9, SOLCO, (x0 + c * dx, y, z - (y - y0) * inclina), (0, 0, (-PI / 2, PI, -2.3)[(r + c + seme) % 3]), lati=3, s=(1, 1, .3))


def _tavoletta(k, w, h, colonne, righe, seme, col=ARGILLA):
    _base(k, w + .2, .42, .09, LEGNO2)
    y = .11 + h / 2
    k.B(w, h, .12, col, (0, y, -.02), r=.06)
    dx, dy = (w - .12) / colonne, (h - .14) / righe
    _cunei(k, -w / 2 + .06 + dx / 2, y + h / 2 - .09, .045, colonne, righe, dx, dy, seme)
    for r in range(1, righe):
        k.B(w - .1, .006, .006, '#8a6a3a', (0, y + h / 2 - .06 - r * dy, .042))


@modello
def s_kushim(k):
    _tavoletta(k, .62, .6, 7, 5, 2)
    for i in range(6):  # i numeri: fori tondi
        k.S(.026, SOLCO, (-.2 + i * .08, .19, .04), (1, 1, .35), 1)


@modello
def s_tonda(k):
    _base(k, .7, .42, .09, LEGNO2)
    k.Y(.34, .34, .1, ARGILLA, (0, .45, 0), (PI / 2, 0, 0), lati=24)
    _cunei(k, -.19, .58, .06, 7, 4, .062, .085, 4)


@modello
def s_busta(k):
    _base(k, .85, .45, .09, LEGNO2)
    k.S(1, ARGILLA2, (-.08, .42, 0), (.3, .32, .14), 3)
    for i in range(3):
        k.Y(.05, .05, .02, SOLCO, (-.08, .56 - i * .14, .14 - abs(1 - i) * -.006), (PI / 2, 0, 0), lati=10)
    for i, (x, y) in enumerate(((.24, .14), (.32, .14), (.28, .2), (.36, .21))):  # i gettoni
        if i % 2:
            k.S(.042, ARGILLA, (x, y, .08), sub=1)
        else:
            k.Y(.05, 0, .09, ARGILLA, (x, y, .08), lati=10)


@modello
def s_tabellina(k):
    _tavoletta(k, .5, .74, 6, 9, 5)


@modello
def s_nomidanno(k):
    _tavoletta(k, .46, .66, 5, 7, 1, '#b48a55')


@modello
def s_lamento(k):
    _tavoletta(k, .58, .76, 8, 9, 3, ARGILLA2)


@modello
def s_leggi(k):
    _tavoletta(k, .66, .66, 9, 8, 6)
    k.B(.2, .14, .14, LEGNO2, (.34, .72, -.02), (0, 0, -.7), r=.01)


@modello
def s_diluvio(k):
    """La tavoletta del diluvio: un frammento spezzato e ricomposto."""
    _tavoletta(k, .62, .68, 8, 8, 4)
    for a, b in (((-.31, .52, .05), (-.08, .44, .05)), ((-.08, .44, .05), (.05, .5, .05)), ((.05, .5, .05), (.31, .36, .05))):
        _asse(k, a, b, .008, SOLCO, 4)


@modello
def s_cilindro(k):
    """I cilindri di Gudea: un grande rullo scritto tutto attorno."""
    _base(k, .65, .5, .1, LEGNO2)
    k.Y(.25, .25, .72, ARGILLA, (0, .48, 0), lati=28)
    for x0 in (-.17, .02):
        for r in range(9):
            for c in range(4):
                if (r * 3 + c) % 5 == 0:
                    continue
                k.Y(.014, 0, .036, SOLCO, (x0 + c * .045, .78 - r * .072, math.sqrt(max(0, .0625 - (x0 + c * .045) ** 2)) + .004), (0, 0, (-PI / 2, PI, -2.3)[(r + c) % 3]), lati=3, s=(1, 1, .3))
    for y in (.13, .83):
        k.metti(k.anello(.252, .016, ris=32), ARGILLA2, (0, y, 0), (PI / 2, 0, 0))


def _sigillo(k, col):
    _base(k, 1.0, .5, .08, LEGNO2)
    k.Y(.1, .1, .42, col, (-.3, .31, 0), lati=18)
    for y in (.105, .515):
        k.metti(k.anello(.102, .013, ris=20), ORO, (-.3, y, 0), (PI / 2, 0, 0))
    for i in range(9):
        a = -1.2 + i * .3
        k.S(.018, LAPIS if col != LAPIS else ARGILLA, (-.3 + math.sin(a) * .1, .2 + (i * 3 % 4) * .07, math.cos(a) * .1), (1, 1.6, .5), 1)
    k.B(.52, .34, .05, ARGILLA, (.17, .27, -.02), (-.2, 0, 0), r=.015)
    for i, x in enumerate((.0, .17, .34)):  # l'impronta srotolata
        k.S(.035, ARGILLA2, (x, .37, .012), (1, 1, .5))
        k.B(.06, .11, .024, ARGILLA2, (x, .27, .018), (-.2, 0, 0), r=.012)
        for q in (-1, 1):
            _asse(k, (x, .29, .025), (x + q * .06, .24 + i % 2 * .07, .03), .009, ARGILLA2, 4)


@modello
def s_sigillo(k):
    _sigillo(k, LAPIS)


@modello
def s_sigilloaccadico(k):
    _sigillo(k, VERDE)


def _testa(k, p, col, capelli, barba=False, s=1.0):
    x, y, z = p
    k.S(.13 * s, col, (x, y, z), (.9, 1.05, .95), 3)
    k.S(.138 * s, capelli, (x, y + .04 * s, z - .025 * s), (.98, .92, .98), 3)
    for q in (-1, 1):
        k.S(.028 * s, AVORIO, (x + q * .046 * s, y + .012 * s, z + .11 * s), (1.3, .9, .6), 1)
        k.S(.013 * s, NERO, (x + q * .046 * s, y + .012 * s, z + .132 * s), sub=1)
        k.B(.075 * s, .014 * s, .02 * s, NERO, (x + q * .048 * s, y + .048 * s, z + .115 * s), (0, 0, -q * .15), r=.004)
    k.S(.024 * s, col, (x, y - .025 * s, z + .128 * s), (1, 1.3, 1), 1)
    k.B(.06 * s, .014 * s, .018 * s, SOLCO, (x, y - .066 * s, z + .11 * s), r=.004)
    if barba:
        for r in range(4):
            for c in range(5 - r):
                k.S(.028 * s, capelli, (x + (c - (4 - r) / 2) * .045 * s, y - (.11 + r * .045) * s, z + .08 * s), (1, 1.2, .8), 1)


@modello
def s_warka(k):
    """Il vaso di Warka: alto, con le fasce di offerte scolpite."""
    _base(k, .55, .45, .06, LEGNO2)
    k.Y(.16, .06, .14, CALCARE, (0, .13, 0), lati=20)
    k.Y(.12, .19, .68, CALCARE, (0, .54, 0), lati=20)
    k.Y(.19, .23, .12, CALCARE, (0, .94, 0), lati=20)
    for y in (.28, .46, .66, .86):
        r = .12 + (y - .2) / .68 * .07
        k.metti(k.anello(r + .004, .012, ris=28), ARGILLA2, (0, y, 0), (PI / 2, 0, 0))
    for y, n, h in ((.37, 9, .1), (.56, 8, .14), (.76, 7, .15)):
        r = .12 + (y - .2) / .68 * .07
        for i in range(n):
            a = -1.4 + i * 2.8 / (n - 1)
            k.B(.028, h * .65, .016, ARGILLA2, (math.sin(a) * r, y - .02, math.cos(a) * r), (0, a, 0), r=.006)
            k.S(.022, ARGILLA2, (math.sin(a) * r, y + h * .4, math.cos(a) * r), (1, 1, .6), 1)


@modello
def s_dama(k):
    """La Dama di Uruk: il volto di marmo bianco."""
    _base(k, .55, .4, .12, DIORITE)
    k.Y(.07, .09, .18, MARMO2, (0, .21, 0), lati=14)
    k.S(1, MARMO, (0, .55, .02), (.21, .28, .17), 3)
    k.B(.24, .12, .14, MARMO, (0, .66, .1), r=.05)
    for q in (-1, 1):
        k.metti(k.bezier((q * .012, .66, .2), (q * .05, .71, .21), (q * .13, .7, .19), (q * .17, .65, .14), .017, None, 6, 10), LEGNO2)
        k.S(.038, NERO, (q * .08, .62, .185), (1.5, .75, .5))
        k.metti(k.bezier((q * .02, .78, .14), (q * .2, .78, .12), (q * .25, .62, .06), (q * .2, .42, .02), .035, .02, 7, 10), MARMO2)
    k.B(.022, .8 * .2, .02, MARMO2, (0, .8, .15), r=.006)
    k.metti(k.segmento((0, .65, .19), (0, .54, .215), .026, 6), MARMO)
    k.B(.11, .022, .025, COCCIO, (0, .45, .185), r=.008)


def _orante(k, col, seduto=False):
    y0 = .1
    if seduto:
        k.B(.36, .2, .32, col, (0, y0 + .1, -.06), r=.02)
        k.B(.3, .12, .28, col, (0, y0 + .26, .04), r=.04)
        k.Y(.16, .17, .2, col, (0, y0 + .12, .14), lati=14, s=(1, 1, .7))
    else:
        k.Y(.2, .12, .4, col, (0, y0 + .2, 0), lati=18, s=(1, 1, .8))
        for i in range(8):  # la gonna a frange
            k.B(.035, .09, .02, col, (-.14 + i * .04, y0 + .06, .15 - abs(i - 3.5) * .012), r=.008)
    k.S(1, col, (0, y0 + .48, 0), (.17, .16, .12), 3)
    for q in (-1, 1):
        _asse(k, (q * .16, y0 + .54, 0), (q * .17, y0 + .38, .06), .04, col)
        _asse(k, (q * .17, y0 + .38, .06), (q * .025, y0 + .45, .15), .033, col)
    k.S(.05, col, (0, y0 + .46, .16), (1.2, 1, .8))


@modello
def s_dudu(k):
    _base(k, .55, .5, .1, LEGNO2)
    _orante(k, CALCARE)
    _testa(k, (0, .76, .01), CALCARE, SOLCO)


@modello
def s_gudea(k):
    _base(k, .55, .55, .1, LEGNO2)
    _orante(k, DIORITE, seduto=True)
    _testa(k, (0, .75, .01), '#6a6e76', DIORITE)
    k.metti(k.anello(.135, .045, lati=8, ris=24), DIORITE, (0, .84, 0), (PI / 2, 0, 0))
    _cunei(k, -.1, .27, .25, 6, 3, .04, .045, 2)


@modello
def s_testare(k):
    """La testa di bronzo di un re accadico, con la barba a riccioli."""
    _base(k, .55, .45, .12, DIORITE)
    k.Y(.09, .11, .18, BRONZO, (0, .21, 0), lati=14)
    _testa(k, (0, .66, .02), BRONZO, BRONZO2, barba=True, s=1.9)
    k.metti(k.anello(.245, .022, ris=30), ORO, (0, .8, -.01), (PI / 2, 0, 0))
    k.S(.1, BRONZO2, (0, .7, -.24))


def _stele(k, col, w=.7, h=.95, punta=False):
    _base(k, w + .15, .4, .09, LEGNO2)
    if punta:
        k.B(w, h * .6, .13, col, (0, .09 + h * .3, 0), r=.02)
        k.Y(w * .5, w * .04, h * .42, col, (0, .09 + h * .81, 0), lati=12, s=(1, 1, .14 / w))
    else:
        k.B(w, h - w / 2, .13, col, (0, .09 + (h - w / 2) / 2, 0), r=.02)
        k.Y(w / 2, w / 2, .128, col, (0, .09 + h - w / 2, 0), (PI / 2, 0, 0), lati=28)


def _omino(k, x, y, z, col, s=1.0, lancia=False):
    k.Y(.04 * s, .025 * s, .09 * s, col, (x, y + .045 * s, z), lati=6, s=(1, 1, .4))
    k.B(.06 * s, .065 * s, .02 * s, col, (x, y + .12 * s, z), r=.008)
    k.S(.027 * s, col, (x, y + .18 * s, z), (1, 1, .6), 1)
    if lancia:
        _asse(k, (x + .02 * s, y + .1 * s, z + .01), (x + .13 * s, y + .17 * s, z + .01), .006, col, 4)


@modello
def s_caccia(k):
    _stele(k, DIORITE)
    for y in (.22, .58):
        _omino(k, -.17, y, .072, '#8a8a92', 1.5, True)
        k.S(1, '#8a8a92', (.13, y + .09, .072), (.13, .065, .02), 2)
        k.S(.06, '#9a958c', (.01, y + .15, .075), (1, 1, .4))
        for x in (.07, .2):
            _asse(k, (x, y + .07, .072), (x + .02, y, .072), .016, '#8a8a92', 4)
        _asse(k, (.25, y + .11, .072), (.3, y + .2, .072), .012, '#8a8a92', 4)


@modello
def s_avvoltoi(k):
    _stele(k, CALCARE, .78, .98)
    k.B(.68, .012, .012, SOLCO, (0, .5, .066))
    for r in range(2):
        for i in range(7):
            _omino(k, -.27 + i * .082, .13 + r * .17, .07, ARGILLA2, .95, True)
    for x, y, s in ((-.2, .72, 1), (.08, .82, .9), (.24, .66, .8)):
        k.S(1, ARGILLA2, (x, y, .07), (.06 * s, .03 * s, .016), 2)
        for q in (-1, 1):
            k.S(1, ARGILLA2, (x + q * .07 * s, y + .035 * s, .07), (.07 * s, .022 * s, .012), 1, rot=(0, 0, q * .5))
        k.S(.02 * s, SOLCO, (x + .08 * s, y - .005, .072), sub=1)


@modello
def s_falcetto(k):
    _base(k, .85, .45, .1, LEGNO2)
    k.metti(k.bezier((-.18, .3, 0), (-.34, .95, 0), (.36, 1.0, 0), (.36, .52, 0), .065, .008, 8, 20), '#b8a24a')
    _asse(k, (-.18, .32, 0), (-.14, .12, 0), .06, ARGILLA2)


@modello
def s_anatra(k):
    """Il peso a forma di anatra che dorme."""
    _base(k, .8, .5, .1, LEGNO2)
    k.S(1, DIORITE, (-.02, .29, 0), (.3, .19, .2), 3)
    k.metti(k.bezier((.2, .34, 0), (.3, .55, 0), (.06, .58, 0), (-.08, .47, 0), .085, .06, 10, 14), DIORITE)
    k.S(.08, DIORITE, (-.09, .46, 0), (1.2, .85, .95))
    k.Y(.035, .012, .12, FERRO, (-.2, .43, 0), (0, 0, PI / 2 + .3), lati=8)
    for q in (-1, 1):
        k.S(1, FERRO, (-.06, .32, q * .18), (.19, .07, .025), 2)


@modello
def s_behistun(k):
    """Il calco di Behistun: la parete di roccia, il rilievo e le iscrizioni."""
    _base(k, 1.05, .5, .08, SABBIA)
    k.metti(k.gobbe(k.scatola(.96, .82, .18, .04), .04, 6.0), '#9a8462', (0, .49, -.08))
    k.B(.7, .3, .04, CALCARE, (0, .66, .03), r=.01)
    _omino(k, -.26, .55, .06, ARGILLA2, 1.35, True)
    for i in range(4):
        _omino(k, -.05 + i * .11, .54, .06, ARGILLA2, 1.0)
    for x0 in (-.4, -.11, .18):
        k.B(.25, .3, .02, CALCARE, (x0 + .11, .3, .035), r=.006)
        _cunei(k, x0, .42, .05, 7, 6, .037, .045, int(x0 * 10) % 5)


@modello
def s_copricapo(k):
    """Il copricapo d'oro della regina Puabi, con le foglie e i fiori."""
    _base(k, .7, .5, .1, LAPIS)
    _testa(k, (0, .38, .0), AVORIO, NERO, s=1.6)
    for i, y in enumerate((.52, .57)):
        k.metti(k.anello(.215 - i * .035, .018, ris=30), (LAPIS, ROSSO)[i], (0, y, -.02), (PI / 2, 0, 0))
    for i in range(13):
        a = -1.6 + i * 3.2 / 12
        k.S(1, ORO2, (math.sin(a) * .23, .49, math.cos(a) * .2), (.032, .06, .012), 1, rot=(0, a, 0))
    for x, h in ((-.16, .86), (0, .96), (.16, .86)):
        _asse(k, (x * .5, .6, -.06), (x, h, -.08), .01, ORO, 5)
        for j in range(7):
            a = j * 2 * PI / 7
            k.S(1, ORO, (x + math.cos(a) * .05, h + math.sin(a) * .05, -.07), (.03, .02, .008), 1, rot=(0, 0, a))
        k.S(.025, LAPIS, (x, h, -.06), sub=1)
    for q in (-1, 1):
        k.metti(k.anello(.06, .018, ris=16), ORO, (q * .2, .26, .06))


def _toro_testa(k, x, y, z, s, col=ORO):
    k.S(.09 * s, col, (x, y, z), (.95, 1.15, .9), 3)
    k.B(.09 * s, .08 * s, .09 * s, col, (x, y - .1 * s, z + .03 * s), r=.03)
    for q in (-1, 1):
        k.metti(k.bezier((x + q * .06 * s, y + .07 * s, z), (x + q * .17 * s, y + .1 * s, z), (x + q * .17 * s, y + .2 * s, z), (x + q * .11 * s, y + .25 * s, z), .022 * s, .006, 7, 10), col)
        k.S(.018 * s, LAPIS, (x + q * .045 * s, y + .015 * s, z + .085 * s), sub=1)
        k.S(1, col, (x + q * .105 * s, y + .02 * s, z), (.05 * s, .022 * s, .02 * s), 1)
    for i in range(3):
        k.S(.026 * s, LAPIS, (x, y - (.17 + i * .045) * s, z + .06 * s), (1.2, 1, .7), 1)


@modello
def s_lira(k):
    _base(k, .95, .45, .08, LEGNO2)
    k.B(.66, .2, .12, LEGNO, (.05, .24, 0), r=.04)
    _asse(k, (-.24, .3, 0), (-.27, .9, 0), .028, ORO)
    _asse(k, (.36, .3, 0), (.34, .9, 0), .028, ORO)
    _asse(k, (-.3, .9, 0), (.38, .92, 0), .032, LEGNO)
    for i in range(8):
        x = -.16 + i * .062
        _asse(k, (x, .9, 0), (.08 + i * .012, .33, .07), .005, AVORIO, 4)
    _toro_testa(k, -.33, .47, .04, 1.1)
    for i in range(8):
        k.B(.05, .06, .012, LAPIS if i % 2 else AVORIO, (-.2 + i * .07, .24, .066), r=.004)


@modello
def s_gioco(k):
    """Il Gioco reale di Ur: la scacchiera di venti caselle."""
    _base(k, 1.05, .6, .08, LEGNO2)
    caselle = [(c, r) for r in range(3) for c in range(8) if r == 1 or c < 4 or c > 5]
    for i, (c, r) in enumerate(caselle):
        x, y = -.385 + c * .11, .5 - (r - 1) * .11
        z = .02 + (r - 1) * .04
        k.B(.1, .1, .05, LAPIS if (c + r * 3) % 4 == 0 else AVORIO, (x, y, z), (-.45, 0, 0), r=.01)
        k.S(.018, ROSSO if i % 3 else LAPIS, (x, y + .012, z + .032), (1, 1, .4), 1)
    k.B(.7, .34, .05, LEGNO, (-.02, .46, -.07), (-.45, 0, 0), r=.01)
    for i in range(5):
        k.Y(.036, .036, .022, NERO if i % 2 else BIANCO, (-.3 + i * .14, .11, .24), lati=14)


@modello
def s_disco(k):
    """Il disco di Enheduanna: la sacerdotessa e il suo corteo."""
    _base(k, .75, .4, .08, LEGNO2)
    k.Y(.39, .39, .09, CALCARE, (0, .52, 0), (PI / 2, 0, 0), lati=32)
    k.metti(k.anello(.35, .012, ris=36), ARGILLA2, (0, .52, .048))
    k.B(.6, .22, .012, ARGILLA, (0, .52, .048), r=.004)
    for i, x in enumerate((-.19, -.06, .08)):
        _omino(k, x, .43, .058, SOLCO, 1.15 if i == 1 else .9)
    _asse(k, (.19, .43, .06), (.19, .56, .06), .012, SOLCO, 4)
    k.Y(.045, .015, .11, SOLCO, (.19, .48, .06), lati=6, s=(1, 1, .3))


@modello
def s_vasomagan(k):
    _base(k, .65, .5, .08, LEGNO2)
    k.Y(.19, .24, .48, '#5f9a48', (0, .32, 0), lati=22)
    k.Y(.24, .2, .14, '#5f9a48', (0, .63, 0), lati=22)
    k.metti(k.anello(.2, .03, ris=26), '#6f9a48', (0, .71, 0), (PI / 2, 0, 0))
    for y in (.2, .5):
        k.metti(k.anello(.195 + (y - .08) * .1 + .006, .01, ris=28), DIORITE, (0, y, 0), (PI / 2, 0, 0))
    for i in range(9):
        a = -1.3 + i * .32
        k.B(.026, .2, .012, DIORITE, (math.sin(a) * .222, .35, math.cos(a) * .222), (0, a, .5 if i % 2 else -.5), r=.004)


@modello
def s_cesto(k):
    """La statuetta di fondazione: il re porta il cesto dei mattoni sulla testa."""
    _base(k, .5, .45, .1, DIORITE)
    k.Y(.05, .12, .34, BRONZO, (0, .27, 0), lati=14, s=(1, 1, .75))
    k.S(1, BRONZO, (0, .54, 0), (.13, .12, .085), 3)
    _testa(k, (0, .73, .0), BRONZO, BRONZO2, s=.85)
    k.Y(.11, .17, .15, BRONZO2, (0, .93, 0), lati=18)
    for q in (-1, 1):
        _asse(k, (q * .12, .59, 0), (q * .2, .74, .02), .032, BRONZO)
        _asse(k, (q * .2, .74, .02), (q * .15, .9, .02), .028, BRONZO)
    k.metti(k.anello(.17, .014, ris=24), BRONZO, (0, 1.0, 0), (PI / 2, 0, 0))


@modello
def s_ziggurat(k):
    _base(k, 1.15, .95, .07, SABBIA)
    y = .07
    for i, (w, d, h) in enumerate(((.9, .66, .22), (.64, .46, .18), (.4, .3, .15))):
        k.B(w, h, d, '#c9785a' if i % 2 == 0 else '#b48a55', (0, y + h / 2, -.06), r=.008)
        for j in range(int(w / .09)):
            k.B(.024, h * .85, .012, ARGILLA, (-w / 2 + .06 + j * .09, y + h / 2, -.06 + d / 2), r=.004)
        y += h
    k.B(.2, .13, .16, LAPIS, (0, y + .065, -.06), r=.008)
    k.B(.05, .07, .01, ORO, (0, y + .035, .024))
    for i in range(8):
        k.B(.16, .03, .045, CALCARE, (0, .085 + i * .027, .44 - i * .024), r=.004)


# ---------- gli espositori d'arredo ----------
@modello
def s_orzo(k):
    _base(k, .6, .45, .08, LEGNO2)
    k.Y(.15, .2, .22, COCCIO, (0, .19, 0), lati=16)
    for i, (x, z, h) in enumerate(((0, 0, .98), (-.16, .04, .86), (.17, .03, .9), (-.08, -.08, .92), (.09, -.07, .8), (.02, .09, .76))):
        _asse(k, (x * .3, .28, z * .3), (x, h - .14, z), .009, '#d8b45a', 5)
        for j in range(5):
            for q in (-1, 1):
                k.S(1, '#e8c860', (x + q * .022, h - .13 + j * .045, z), (.017, .032, .015), 1, rot=(0, 0, -q * .35))
        _asse(k, (x, h + .08, z), (x + .01, h + .18, z), .004, '#c9a24a', 4)


@modello
def s_pecora(k):
    _base(k, .85, .45, .09, '#8cb066')
    for x in (-.19, .15):
        for z in (-.09, .09):
            _asse(k, (x, .34, z), (x, .11, z), .034, CUOIO)
    k.S(1, AVORIO, (-.02, .42, 0), (.28, .18, .17), 3)
    for i in range(22):
        a, b = i * 2.4, (i % 5) / 5 - .4
        k.S(.07, AVORIO, (-.02 + math.cos(a) * .2, .44 + b * .2, math.sin(a) * .13), sub=1)
    k.S(.1, CUOIO, (.3, .54, 0), (1.15, 1, .9))
    for q in (-1, 1):
        k.metti(k.anello(.05, .016, arco=PI * 1.5, ris=16), '#d9b98a', (.27, .6, q * .09))
        k.S(.015, BIANCO, (.39, .56, q * .05), sub=1)


@modello
def s_palma(k):
    _base(k, .65, .5, .08, SABBIA)
    for i in range(7):
        k.Y(.07 - i * .003, .085 - i * .003, .1, '#8b5e2e', (i * .004, .13 + i * .095, 0), lati=10)
    for i in range(9):
        a = i * 2 * PI / 9
        x, z = math.cos(a), math.sin(a)
        k.metti(k.bezier((.02, .75, 0), (x * .15, .98, z * .15), (x * .34, .92, z * .28), (x * .42, .7, z * .34), .035, .008, 6, 10), FOGLIA if i % 2 else FOGLIA2)
    for q in (-1, 1):
        for j in range(5):
            k.S(.028, COCCIO2, (q * (.07 + j % 2 * .03), .7 - j * .03, .06), (1, 1.4, 1), 1)


@modello
def s_canoa(k):
    """La barca di canne delle paludi."""
    _base(k, 1.0, .5, .08, ACQUA)
    for z, y in ((-.09, .22), (.09, .22), (0, .17)):
        k.metti(k.bezier((-.54, .56, 0), (-.4, y - .08, z * 2), (.4, y - .08, z * 2), (.54, .56, 0), .055, None, 8, 24), '#c9a24a' if z else '#b08a45')
    for x in (-.24, 0, .24):
        k.B(.035, .05, .2, LEGNO2, (x, .24, 0), r=.008)
    _asse(k, (.1, .15, .2), (-.16, .72, -.05), .014, LEGNO)


@modello
def s_stilo(k):
    """La tavoletta e lo stilo di canna dello scriba."""
    _base(k, .95, .55, .08, LEGNO2)
    k.B(.44, .5, .09, ARGILLA, (-.14, .38, -.04), (-.3, 0, 0), r=.04)
    _cunei(k, -.3, .55, .035, 6, 3, .064, .08, 2, .3)
    _asse(k, (.1, .14, .18), (.4, .62, -.02), .026, '#d8b45a', 6)
    k.Y(.028, 0, .06, '#b08a45', (.085, .115, .19), (0, 0, PI - .55), lati=3)


@modello
def s_scudo(k):
    """Il grande scudo dei soldati di Lagash, con le lance."""
    _base(k, .8, .4, .08, LEGNO2)
    k.B(.46, .76, .06, CUOIO, (0, .47, .03), r=.04)
    for y in (.28, .47, .66):
        for x in (-.12, .12):
            k.S(.05, BRONZO, (x, y, .065), (1, 1, .5))
    for q in (-1, 1):
        _asse(k, (q * .32, .08, -.05), (q * .27, 1.0, -.05), .014, LEGNO)
        k.Y(.045, 0, .15, BRONZO2, (q * .265, 1.07, -.05), lati=4, s=(1, 1, .4))


@modello
def s_pugnale(k):
    """Il pugnale d'oro di Ur col manico di lapislazzuli."""
    _base(k, .8, .42, .1, LEGNO2)
    k.Y(.07, 0, .55, ORO2, (-.1, .39, 0), (PI, 0, 0), lati=4, s=(1, 1, .3))
    k.B(.2, .045, .08, ORO, (-.1, .69, 0), r=.015)
    k.Y(.045, .045, .2, LAPIS, (-.1, .81, 0), lati=10)
    k.S(.07, LAPIS, (-.1, .95, 0), (1, .7, .8))
    for i in range(6):
        k.S(.012, ORO, (-.1, .74 + i * .03, .046), sub=1)
    k.Y(.085, .03, .58, ORO, (.2, .42, -.02), lati=10, s=(1, 1, .35))
    for i in range(7):
        k.metti(k.anello(.035 + i * .007, .007, ris=14), BRONZO2, (.2, .19 + i * .08, -.02), (PI / 2, 0, 0), (1, 1, .4))


@modello
def s_gioielli(k):
    _base(k, .65, .4, .08, DIORITE)
    k.B(.52, .7, .06, LAPIS, (0, .48, -.03), r=.03)
    for i, col in enumerate((ORO, ROSSO, ORO2)):
        r = .2 + i * .035
        k.metti(k.anello(r, .012, arco=PI, ris=28), col, (0, .72, .01 + i * .004), (0, 0, PI))
        for j in range(9):
            a = PI + j * PI / 8
            k.S(.022, (LAPIS, ORO, ROSSO)[(i + j) % 3] if i else ORO, (math.cos(a) * r, .72 + math.sin(a) * r, .03), sub=1)
    for q in (-1, 1):
        k.metti(k.anello(.06, .022, ris=18), ORO, (q * .13, .27, .03))


@modello
def s_argento(k):
    """Gli anelli e le spirali d'argento, i soldi prima delle monete."""
    _base(k, .85, .55, .09, LEGNO2)
    for x, n in ((-.22, 6), (.1, 4)):
        for i in range(n):
            k.metti(k.anello(.12, .024, lati=6, ris=20), ARGENTO if i % 2 else ARGENTO2, (x + i % 2 * .012, .12 + i * .045, 0), (PI / 2, 0, 0))
    k.metti(k.anello(.13, .026, ris=22), ARGENTO, (.31, .23, .1), (-.2, 0, 0))
    for i in range(4):
        k.B(.07, .03, .05, ARGENTO2, (-.06 + i * .09, .105, .18), (0, i * .7, 0), r=.008)


@modello
def s_toro(k):
    """La testa di toro d'oro con la barba di lapislazzuli."""
    _base(k, .65, .45, .1, LAPIS)
    k.B(.16, .3, .12, LEGNO2, (0, .25, -.05), r=.02)
    _toro_testa(k, 0, .68, .02, 2.1)


@modello
def s_leone(k):
    _base(k, 1.0, .5, .09, DIORITE)
    c = '#d9b27a'
    k.S(1, c, (-.08, .34, 0), (.28, .15, .14), 3)
    for x in (-.28, .1):
        for z in (-.09, .09):
            _asse(k, (x, .32, z), (x + .02, .12, z), .045, c)
            k.S(.05, c, (x + .05, .12, z), (1.3, .7, 1), 1)
    k.S(.19, '#8b5e2e', (.2, .48, 0), (.9, 1.05, 1.05), 3)
    k.S(.12, c, (.33, .5, 0))
    k.S(.055, c, (.44, .47, 0), (1, .8, 1.1))
    k.S(.022, SOLCO, (.495, .485, 0), sub=1)
    for q in (-1, 1):
        k.S(.018, NERO, (.43, .55, q * .055), sub=1)
        k.S(.04, c, (.28, .66, q * .09))
    k.metti(k.bezier((-.34, .37, 0), (-.55, .4, 0), (-.5, .68, 0), (-.38, .66, 0), .022, None, 6, 14), c)


@modello
def s_giara(k):
    _base(k, .95, .48, .07, LEGNO2)
    for x, s, col in ((-.2, 1.0, ARGILLA2), (.23, .7, COCCIO)):
        k.S(1, col, (x, .07 + .3 * s, 0), (.21 * s, .3 * s, .21 * s), 3)
        k.Y(.13 * s, .11 * s, .14 * s, col, (x, .07 + .62 * s, 0), lati=16)
        k.metti(k.anello(.125 * s, .025 * s, ris=20), col, (x, .07 + .7 * s, 0), (PI / 2, 0, 0))
        for h in (.24, .34, .44):
            r = .21 * s * math.sqrt(max(0, 1 - ((h - .3) / .3) ** 2))
            k.metti(k.anello(r + .002, .007, ris=28), SOLCO, (x, .07 + h * s, 0), (PI / 2, 0, 0))


@modello
def s_birra(k):
    """La birra si beveva insieme, con lunghe cannucce."""
    _base(k, .8, .5, .08, LEGNO2)
    k.S(1, ARGILLA, (0, .36, 0), (.26, .29, .26), 3)
    k.Y(.15, .17, .13, ARGILLA, (0, .66, 0), lati=18)
    k.Y(.14, .14, .02, '#c9a24a', (0, .715, 0), lati=18)
    for i in range(10):
        k.S(.025, BIANCO, (math.cos(i * 2.4) * .09, .73, math.sin(i * 2.4) * .09), sub=1)
    for q, z in ((-1, .05), (1, -.02), (1, .09)):
        _asse(k, (q * .04, .68, z * .5), (q * .42, 1.0, z), .012, '#d8b45a', 6)


@modello
def s_cesta(k):
    _base(k, .8, .55, .06, LEGNO2)
    k.Y(.22, .32, .24, '#c9a24a', (0, .18, 0), lati=18)
    for y, r in ((.12, .25), (.21, .29), (.3, .32)):
        k.metti(k.anello(r, .022, ris=26), '#b08a45', (0, y, 0), (PI / 2, 0, 0))
    for i in range(34):
        a, r = i * 2.4, .27 * math.sqrt(i / 34)
        k.S(.05, '#e8c860' if i % 3 else '#d9b98a', (math.cos(a) * r, .33 + (1 - i / 34) * .09, math.sin(a) * r), (1, .75, 1.3), 1)


@modello
def s_stella(k):
    """La stella a otto punte di Inanna."""
    _base(k, .65, .4, .1, LAPIS)
    k.Y(.035, .025, .2, ORO, (0, .2, 0), lati=8)
    k.Y(.34, .34, .06, LAPIS, (0, .62, -.02), (PI / 2, 0, 0), lati=32)
    k.metti(k.anello(.34, .022, ris=36), ORO, (0, .62, .012))
    for i in range(8):
        a = i * PI / 4
        k.Y(.06, 0, .25, ORO2, (math.sin(a) * .165, .62 + math.cos(a) * .165, .03), (0, 0, -a), lati=4, s=(1, 1, .3))
    k.S(.075, ORO, (0, .62, .035), (1, 1, .5))


@modello
def s_aquila(k):
    """L'aquila dalla testa di leone, Anzu."""
    _base(k, .65, .4, .09, DIORITE)
    k.B(.1, .3, .08, DIORITE, (0, .22, -.04), r=.02)
    k.S(1, LAPIS, (0, .55, 0), (.1, .19, .08), 3)
    for q in (-1, 1):
        for i in range(5):
            k.B(.34 - i * .04, .055, .035, LAPIS if i % 2 else '#2a6fd6', (q * (.26 - i * .02), .72 - i * .062, -.01), (0, 0, q * (.18 - i * .02)), r=.014)
    k.S(.11, ORO, (0, .82, .02))
    k.S(.06, ORO, (0, .79, .11), (1.2, .8, 1))
    for q in (-1, 1):
        k.S(.017, NERO, (q * .045, .85, .12), sub=1)
        k.S(.035, ORO, (q * .075, .92, .02))
        _asse(k, (q * .04, .4, 0), (q * .1, .28, .05), .02, ORO, 5)


@modello
def s_elmo(k):
    """L'elmo d'oro di Meskalamdug, con le ciocche incise."""
    _base(k, .6, .5, .1, DIORITE)
    k.Y(.05, .05, .2, LEGNO, (0, .2, 0), lati=8)
    k.S(.31, ORO, (0, .57, 0), (1, .98, 1.05), 3)
    k.S(.13, ORO, (0, .66, -.29))
    k.metti(k.anello(.305, .016, ris=32), ORO2, (0, .66, 0), (PI / 2 - .12, 0, 0))
    for i in range(9):
        a = -1.2 + i * .3
        k.metti(k.anello(.04, .01, arco=PI * 1.4, ris=10), ORO2, (math.sin(a) * .29, .52, math.cos(a) * .32), (0, a, 0))
    for q in (-1, 1):
        k.B(.07, .25, .2, ORO, (q * .27, .37, .02), (0, 0, q * .08), r=.03)
        k.metti(k.anello(.05, .016, arco=PI * 1.6, ris=14), ORO2, (q * .31, .46, .1), (0, q * PI / 2, 0))
