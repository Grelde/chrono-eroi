"""I reperti dell'ala dei Babilonesi. Stesse regole di reperti.py; i nomi cominciano per 'ba_'.

Nelle vetrine doppie il tetto copre quello che sta in alto: gli oggetti da vetrina restano bassi.
"""
import math
from piante_arredi import modello, PI
from reperti import (_base, MARMO, BRONZO, BRONZO2, ORO, ORO2, ARGENTO, ARGENTO2, COCCIO, COCCIO2,
                     PIETRA, PIETRA2, LEGNO, LEGNO2, CUOIO, NERO, ROSSO, BIANCO, FOGLIA, FOGLIA2)
from reperti_sumeri import _asse, _cunei, _tavoletta, ARGILLA, ARGILLA2, SOLCO, LAPIS, CALCARE, SABBIA, ACQUA, AVORIO
from reperti_assiri import _omino, _bestia, _plastico, GESSO, GESSO2, INCISO, BASALTO, BASALTO2, PORPORA

SMALTO, SMALTO2, SMALTO_G, SMALTO_B = '#1f4e96', '#2a66b8', '#e8b93a', '#efe8d2'
MATTONE, MATTONE2 = '#c07a48', '#a8633a'


def _re(k, x, y, z, s, veste, col2=NERO):
    _omino(k, x, y, z, s, veste, col2)
    k.Y(.042 * s, .038 * s, .05 * s, ORO, (x, y + .39 * s, z), lati=10)


def _stella(k, x, y, z, r, col=ORO, punte=8):
    for i in range(punte):
        a = i * PI * 2 / punte
        k.Y(r * .22, 0, r, col, (x + math.sin(a) * r * .5, y + math.cos(a) * r * .5, z), (0, 0, -a), lati=4, s=(1, 1, .35))
    k.Y(r * .28, r * .28, r * .18, ORO2, (x, y, z), (PI / 2, 0, 0), lati=14)


def _mezzaluna(k, x, y, z, r, col=ARGENTO):
    k.metti(k.anello(r, r * .22, arco=PI, ris=16), col, (x, y, z), (0, 0, PI))


def _tigre(k, x, y, z, s, col, col2, v=1):  # leone o toro di mattoni smaltati, piatto
    _bestia(k, x, y, z, s, col, col2, v, criniera=True, orecchie=.04)


# ---------- le vetrine con piu' oggetti ----------
@modello
def ba_vet_hammurabi(k):
    _base(k, 1.0, .5, .08, '#7f1d1d')
    k.B(.22, .42, .1, BASALTO, (-.3, .29, -.05), r=.09)
    _cunei(k, -.37, .36, .003, 4, 6, .045, .045, 2)
    _re(k, .02, .08, .03, 1.05, '#b9653a')
    for i in range(2):
        k.Y(.09, .09, .04, ARGENTO if i else ARGENTO2, (.3, .1 + i * .042, .06), lati=16)
    k.B(.2, .22, .05, ARGILLA, (.3, .3, -.09), (-.15, 0, 0), r=.02)


@modello
def ba_vet_cassiti(k):
    _base(k, 1.0, .5, .08, '#14532d')
    k.S(1, PIETRA, (-.3, .3, -.04), (.12, .23, .09), 2)
    _stella(k, -.31, .42, .055, .055)
    _bestia(k, .04, .08, .02, .95, '#8a4a24', NERO)
    k.Y(.065, .065, .26, LAPIS, (.33, .21, .02), lati=14)
    for y in (.085, .345):
        k.metti(k.anello(.067, .011, ris=16), ORO, (.33, y, .02), (PI / 2, 0, 0))


def _marduk(k, x, y, z, s=1.0):
    k.Y(.11 * s, .075 * s, .34 * s, LAPIS, (x, y + .17 * s, z), lati=14)
    for i in range(3):
        k.metti(k.anello(.112 * s - i * .01 * s, .01 * s, ris=16), ORO, (x, y + (.05 + i * .11) * s, z), (PI / 2, 0, 0))
    k.S(.07 * s, '#c9906a', (x, y + .41 * s, z), sub=2)
    k.B(.08 * s, .11 * s, .05 * s, NERO, (x, y + .355 * s, z + .055 * s), r=.018)
    for q in (-1, 1):
        k.S(.01 * s, NERO, (x + q * .025 * s, y + .425 * s, z + .065 * s), sub=1)
    k.Y(.068 * s, .055 * s, .11 * s, ORO, (x, y + .515 * s, z), lati=14)
    _asse(k, (x + .15 * s, y + .06 * s, z + .04 * s), (x + .13 * s, y + .48 * s, z + .04 * s), .01 * s, ORO2, 6)


def _drago(k, x, y, z, s=1.0, col='#3f7d5a', col2=SMALTO_G, v=1):
    for dx in (-.11, .1):
        for q in (-1, 1):
            _asse(k, (x + dx * s * v, y + .19 * s, z + q * .04 * s), (x + (dx + .02) * s * v, y, z + q * .045 * s), .018 * s, col, 5)
    k.S(1, col, (x, y + .23 * s, z), (.16 * s, .072 * s, .065 * s), 2)
    k.metti(k.bezier((x + .12 * s * v, y + .25 * s, z), (x + .2 * s * v, y + .3 * s, z), (x + .12 * s * v, y + .42 * s, z), (x + .2 * s * v, y + .48 * s, z), .032 * s, .022 * s, 7, 10), col)
    k.S(.042 * s, col, (x + .23 * s * v, y + .485 * s, z), (1.5, .85, .85), 2)
    k.Y(.012 * s, 0, .09 * s, col2, (x + .22 * s * v, y + .555 * s, z), (0, 0, v * .2), lati=5)
    k.S(.01 * s, NERO, (x + .25 * s * v, y + .495 * s, z + .036 * s), sub=1)
    k.metti(k.bezier((x - .15 * s * v, y + .25 * s, z), (x - .28 * s * v, y + .26 * s, z), (x - .3 * s * v, y + .42 * s, z), (x - .22 * s * v, y + .44 * s, z), .022 * s, .007 * s, 6, 10), col)
    for i in range(3):
        k.S(.016 * s, col2, (x + (-.07 + i * .07) * s * v, y + .24 * s, z + .064 * s), (1, 1, .4), 1)


@modello
def ba_vet_marduk(k):
    _base(k, .9, .5, .08, LAPIS)
    _marduk(k, -.14, .08, -.02, 1.1)
    _drago(k, .2, .08, .05, .82)


@modello
def ba_vet_ishtar(k):
    """La Porta di Ishtar in piccolo."""
    _base(k, 1.05, .5, .07, SABBIA)
    for x in (-.33, .33):
        k.B(.26, .56, .24, SMALTO, (x, .35, -.04), r=.012)
        for i in range(3):
            k.B(.06, .065, .25, SMALTO2, (x - .09 + i * .09, .66, -.04), r=.006)
        for i, y in enumerate((.17, .33, .49)):
            _bestia(k, x - .01, y - .04, .085, .34, SMALTO_G if i != 1 else SMALTO_B, SMALTO_G, -1 if x > 0 else 1)
    k.B(.42, .18, .18, SMALTO, (0, .48, -.06), r=.01)
    for i in range(5):
        k.B(.045, .05, .19, SMALTO2, (-.16 + i * .08, .595, -.06), r=.005)
    k.B(.2, .32, .05, NERO, (0, .23, -.1), r=.04)
    for i in range(9):
        k.S(.014, SMALTO_B, (-.18 + i * .045, .42, .035), (1, 1, .4), 1)


@modello
def ba_vet_nabonido(k):
    _base(k, .9, .46, .08, PORPORA)
    k.B(.34, .38, .1, PIETRA, (-.2, .27, -.05), r=.015)
    k.Y(.17, .17, .1, PIETRA, (-.2, .46, -.05), (PI / 2, 0, 0), lati=24)
    _re(k, -.26, .1, .03, .95, GESSO2, INCISO)
    _mezzaluna(k, -.12, .52, .008, .05, INCISO)
    k.Y(.085, .085, .28, ARGILLA, (.22, .18, .03), (0, 0, PI / 2), lati=18)
    _cunei(k, .12, .22, .118, 6, 3, .04, .045, 3)
    _mezzaluna(k, .26, .45, -.08, .1)


# ---------- le coppie e i re ----------
@modello
def ba_padre_figlio(k):
    _base(k, .75, .45, .1, BASALTO2)
    _re(k, -.14, .1, 0, 1.75, '#b9653a')
    _re(k, .18, .1, .04, 1.35, SMALTO2)
    _asse(k, (-.25, .1, .08), (-.25, .72, .08), .012, ORO, 6)


@modello
def ba_due_re(k):
    """Chi costruisce (il cesto di mattoni) e chi scrive (la lettera)."""
    _base(k, .85, .45, .1, '#14532d')
    _re(k, -.2, .1, 0, 1.65, '#8a6a3a')
    for i in range(3):
        k.B(.09, .045, .07, MATTONE, (-.2, .82 + i * .048, 0), (0, i * .25, 0), r=.008)
    _re(k, .2, .1, 0, 1.65, LAPIS)
    k.B(.11, .15, .04, ARGILLA, (.13, .45, .12), (0, 0, .2), r=.012)


@modello
def ba_re_sapiente(k):
    _base(k, .85, .45, .1, LAPIS)
    _re(k, -.2, .1, 0, 1.75, PORPORA)
    _omino(k, .18, .1, .02, 1.45, SMALTO_B, '#6a6a70')
    k.B(.12, .16, .04, ARGILLA, (.1, .42, .13), (-.2, 0, .1), r=.012)
    _stella(k, .33, .78, -.05, .07)


# ---------- il tempo ----------
@modello
def ba_regno(k):
    """Dalla gloria alla crisi: colonne che si abbassano."""
    _base(k, 1.0, .42, .08, LEGNO2)
    for i, h in enumerate((.56, .46, .32, .2, .11)):
        x = -.38 + i * .19
        k.B(.13, h, .16, ARGILLA if i < 2 else ARGILLA2, (x, .08 + h / 2, 0), r=.015)
        if i < 2:
            k.Y(.05, .045, .05, ORO, (x, .105 + h, 0), lati=10)


@modello
def ba_dinastia(k):
    _base(k, 1.05, .45, .08, LEGNO2)
    k.B(.98, .02, .02, ORO, (0, .15, .14), r=.004)
    for i in range(6):
        x = -.4 + i * .16
        z = -.06 if i % 2 else .03
        _re(k, x, .08, z, .85 + (i % 3) * .07, ('#8a3a2a', LAPIS, '#3f7d3a')[i % 3])


@modello
def ba_mattoni_re(k):
    """I mattoni stampati con il nome del re, uno per ogni anno di cantiere."""
    _base(k, .95, .5, .07, LEGNO2)
    for r, (n, y) in enumerate(((3, .135), (2, .265), (1, .395))):
        for i in range(n):
            x = (i - (n - 1) / 2) * .3
            k.B(.27, .12, .2, MATTONE if (i + r) % 2 else MATTONE2, (x, y, 0), r=.012)
            k.B(.16, .065, .012, SOLCO, (x, y, .101), r=.003)
            for j in range(3):
                k.B(.13, .008, .008, ARGILLA, (x, y - .018 + j * .019, .109), r=.002)


@modello
def ba_cilindro_ciro(k):
    _base(k, .85, .46, .09, PORPORA)
    for x in (-.3, .3):
        k.B(.05, .14, .18, LEGNO, (x, .16, 0), r=.012)
    k.S(1, ARGILLA, (0, .31, 0), (.34, .14, .14), 3)
    _cunei(k, -.24, .38, .128, 12, 5, .044, .035, 1, .45)


# ---------- le pietre scritte ----------
@modello
def ba_codice(k):
    """La stele nera con le leggi di Hammurabi."""
    _base(k, .65, .42, .08, PIETRA2)
    k.B(.38, .54, .17, BASALTO, (0, .35, 0), r=.03)
    k.S(1, BASALTO, (0, .62, 0), (.19, .24, .085), 3)
    _re(k, -.07, .55, .09, .62, BASALTO2, INCISO)
    k.B(.08, .09, .03, BASALTO2, (.09, .6, .085), r=.01)  # il dio Shamash sul trono
    _omino(k, .09, .62, .09, .45, BASALTO2, INCISO)
    for r in range(8):
        k.B(.33, .008, .008, '#8a8690', (0, .5 - r * .048, .087), r=.002)


def _kudurru(k, arciere=False):
    _base(k, .65, .45, .08, LEGNO2)
    k.S(1, '#a89a82', (0, .42, -.02), (.25, .38, .15), 3)
    k.B(.34, .34, .05, GESSO, (0, .36, .11), r=.03)
    _mezzaluna(k, -.1, .66, .12, .055, INCISO)
    _stella(k, .03, .65, .13, .055, INCISO)
    k.Y(.05, .05, .02, INCISO, (.13, .6, .13), (PI / 2, 0, 0), lati=14)
    if arciere:
        _omino(k, -.06, .22, .15, .75, INCISO, INCISO)
        k.metti(k.anello(.09, .008, arco=PI, ris=12), INCISO, (.02, .4, .15), (0, 0, -PI / 2))
        _bestia(k, .1, .22, .145, .4, INCISO, INCISO)
    else:
        _cunei(k, -.13, .48, .138, 6, 6, .052, .048, 5)
    k.metti(k.bezier((-.2, .2, .12), (-.34, .4, .1), (-.14, .6, .16), (-.22, .74, .04), .016, .01, 5, 14), '#6a6a4a')


@modello
def ba_kudurru(k):
    _kudurru(k)


@modello
def ba_kudurru_arciere(k):
    _kudurru(k, True)


@modello
def ba_razioni(k):
    _tavoletta(k, .52, .6, 7, 7, 3, '#b48a55')


# ---------- case, doni, cose ----------
@modello
def ba_gagum(k):
    _base(k, 1.0, .65, .08, SABBIA)
    for x, z, w, d, h in ((0, -.22, .86, .1, .34), (-.4, 0, .08, .36, .28), (.4, 0, .08, .36, .28), (-.22, .22, .36, .07, .18), (.22, .22, .36, .07, .18)):
        k.B(w, h, d, MATTONE if w > d else MATTONE2, (x, .08 + h / 2, z), r=.01)
    for x in (-.24, .24):
        k.B(.24, .22, .18, '#c9875a', (x, .19, -.1), r=.01)
        k.B(.07, .13, .012, NERO, (x, .145, -.006), r=.003)
    k.Y(.07, .07, .05, '#8a6a4a', (0, .105, .06), lati=14)
    k.Y(.05, .05, .052, ACQUA, (0, .106, .06), lati=14)
    _omino(k, .14, .08, .1, .55, SMALTO_B, NERO)


@modello
def ba_doni(k):
    _base(k, 1.0, .52, .08, PORPORA)
    k.B(.34, .2, .24, LEGNO, (-.24, .18, -.05), r=.02)
    for x in (-.36, -.12):
        k.B(.02, .21, .25, ORO, (x, .185, -.05), r=.003)
    for i, (x, z) in enumerate(((-.3, .0), (-.22, -.08), (-.16, -.02))):
        k.S(.055, LAPIS if i != 1 else SMALTO2, (x, .3, z), (1, .8, 1), 1)
    for i in range(3):
        k.B(.17, .045, .08, ORO if i % 2 else ORO2, (.12 + i * .02, .105 + i * .048, .08), (0, i * .3, 0), r=.015)
    k.metti(k.anello(.13, .018, ris=20), LEGNO, (.28, .23, -.08))
    for i in range(3):
        a = i * PI / 3
        _asse(k, (.28 - math.cos(a) * .12, .23 - math.sin(a) * .12, -.08), (.28 + math.cos(a) * .12, .23 + math.sin(a) * .12, -.08), .007, LEGNO, 4)


@modello
def ba_carro_dio(k):
    """La statua di Marduk in viaggio su un carro."""
    _base(k, 1.0, .5, .07, SABBIA)
    for z in (-.14, .14):
        for x in (-.3, -.02):
            k.metti(k.anello(.085, .018, ris=18), LEGNO2, (x, .155, z))
    k.B(.44, .06, .24, LEGNO, (-.16, .18, 0), r=.01)
    _marduk(k, -.16, .21, 0, .78)
    _asse(k, (.06, .18, 0), (.24, .2, 0), .012, LEGNO)
    _bestia(k, .3, .07, 0, .9, '#c89a5e', '#8a6a3a')


@modello
def ba_esorcista(k):
    """Lo scaffale dell'esorcista: tavolette e un fegato d'argilla."""
    _base(k, 1.0, .48, .07, LEGNO2)
    k.B(.5, .025, .2, LEGNO, (-.2, .3, -.1), r=.005)
    for x in (-.43, .03):
        k.B(.035, .32, .2, LEGNO, (x, .23, -.1), r=.006)
    for r, y in enumerate((.08, .315)):
        for i in range(4):
            h = .13 + (i + r) % 3 * .02
            k.B(.08, h, .1, ARGILLA if (i + r) % 2 else ARGILLA2, (-.35 + i * .1, y + h / 2, -.1), r=.018)
    k.S(1, '#a8683e', (.26, .15, .06), (.17, .06, .15), 3)
    for i in range(3):
        k.B(.24, .006, .008, SOLCO, (.26, .212 - abs(i - 1) * .006, .02 + i * .05), r=.001)
        k.B(.008, .006, .2, SOLCO, (.19 + i * .07, .21 - abs(i - 1) * .006, .06), r=.001)
    k.S(.045, '#a8683e', (.36, .2, .0), (1, .9, 1), 1)


@modello
def ba_museo(k):
    """Il museo di Ennigaldi: antichita' con il loro cartellino d'argilla."""
    _base(k, 1.05, .5, .08, LEGNO2)
    k.S(1, BASALTO, (-.34, .24, -.05), (.1, .16, .08), 2)  # una pietra di confine
    _re(k, -.08, .08, -.06, .95, GESSO2, INCISO)
    k.Y(.07, .11, .13, '#8a8f99', (.18, .145, -.05), lati=8)
    k.S(.075, '#8a8f99', (.18, .27, -.05), sub=1)
    k.Y(.09, .06, .2, COCCIO, (.38, .18, -.06), lati=14)
    for x in (-.34, -.08, .18, .38):
        k.B(.13, .075, .02, ARGILLA, (x, .12, .17), (-.45, 0, 0), r=.008)
        k.B(.09, .008, .006, SOLCO, (x, .125, .182), (-.45, 0, 0), r=.001)


# ---------- i grandi monumenti ----------
@modello
def ba_giardini(k):
    _base(k, 1.0, .65, .07, SABBIA)
    for i, (w, d) in enumerate(((.9, .5), (.66, .38), (.42, .26))):
        y = .07 + i * .16
        k.B(w, .11, d, MATTONE if i % 2 else '#d9a878', (0, y + .055, -i * .05), r=.01)
        for j in range(int(w / .11)):
            x = -w / 2 + .07 + j * .11
            k.Y(.022, .022, .05, '#5a3a1a', (x, y + .13, -i * .05 + d / 2 - .04), lati=6)
            k.S(.05, FOGLIA if (i + j) % 2 else FOGLIA2, (x, y + .175, -i * .05 + d / 2 - .04), sub=1)
        for j in range(int(w / .12)):
            k.B(.03, .06, .012, NERO, (-w / 2 + .08 + j * .12, y + .04, -i * .05 + d / 2), r=.004)
    k.B(.05, .02, .22, ACQUA, (.08, .405, .06), r=.003)
    for q in (-1, 1):
        _asse(k, (q * .14, .5, -.12), (q * .14, .68, -.12), .018, '#8a5a2b', 6)
        for a in range(5):
            b = a * PI * 2 / 5
            k.S(.06, FOGLIA, (q * .14 + math.cos(b) * .055, .69, -.12 + math.sin(b) * .055), (1, .25, .45), 1, (0, -b, -.3))


@modello
def ba_torre(k):
    """La torre a gradoni di Babilonia."""
    _base(k, .95, .75, .07, SABBIA)
    for i in range(6):
        w = .74 - i * .11
        k.B(w, .1, w * .78, MATTONE if i % 2 else MATTONE2, (0, .12 + i * .1, -.02), r=.008)
    k.B(.16, .11, .13, SMALTO, (0, .725, -.02), r=.008)
    k.B(.05, .065, .01, ORO, (0, .705, .047), r=.003)
    for i in range(7):
        k.B(.13, .03, .045, '#e6d3a8', (0, .085 + i * .055, .39 - i * .038), r=.003)


@modello
def ba_leone_smalto(k):
    """Un pezzo di muro azzurro con il leone in rilievo."""
    _base(k, 1.05, .34, .07, PIETRA2)
    k.B(.96, .62, .08, SMALTO, (0, .38, -.06), r=.008)
    for r in range(5):
        y = .13 + r * .12
        k.B(.962, .006, .006, '#163a70', (0, y, -.018), r=.001)
        for i in range(6):
            k.B(.006, .114, .006, '#163a70', (-.42 + i * .17 + (r % 2) * .08, y + .06, -.018), r=.001)
    _bestia(k, -.03, .17, .025, 1.65, SMALTO_B, SMALTO_G, criniera=True, orecchie=.035)
    for y in (.12, .64):
        for i in range(8):
            _stella(k, -.4 + i * .115, y, -.005, .038, SMALTO_G, 6)


# ---------- i plastici ----------
@modello
def ba_mappa1(k):
    _plastico(k, ((0, .02, ORO), (-.26, -.1, ROSSO), (.22, .2, LAPIS), (-.14, .22, ROSSO)), (((0, .02), (-.26, -.1)), ((0, .02), (.22, .2))),
              (), ((-.4, -.24), (-.06, -.02), (.16, .14), (.4, .24)))


@modello
def ba_mappa2(k):
    _plastico(k, ((.02, .06, LAPIS), (-.34, .16, ORO), (.3, -.14, ROSSO), (-.22, -.16, ORO)), (((.02, .06), (-.34, .16)), ((.02, .06), (.3, -.14)), ((.02, .06), (-.22, -.16))),
              ((.16, -.24, .9), (.3, .14, 1.1)), ((-.08, -.3), (.06, -.04), (.1, .3)))


@modello
def ba_mappa3(k):
    _plastico(k, ((0, .04, ORO), (.3, .04, ROSSO)), (((.3, .04), (0, .04)),), ((.24, -.22, 1.0), (.38, -.18, .8)), ((-.3, -.3), (-.08, 0), (-.04, .3)))
    for i in range(3):
        k.B(.19 - i * .05, .045, .16 - i * .04, MATTONE, (-.24, .145 + i * .045, .17), r=.006)


@modello
def ba_mappa4(k):
    _plastico(k, ((.06, 0, ORO), (-.34, -.08, ROSSO), (-.3, .2, ROSSO), (.32, .18, LAPIS), (.18, -.2, ROSSO)),
              (((.06, 0), (-.34, -.08)), ((.06, 0), (-.3, .2)), ((.06, 0), (.32, .18)), ((.06, 0), (.18, -.2))), (), ((-.14, -.3), (.04, -.05), (.14, .3)))


@modello
def ba_mappa5(k):
    _plastico(k, ((0, .02, ORO), (.34, -.14, ROSSO), (.3, .2, ROSSO)), (((.34, -.14), (0, .02)), ((.3, .2), (0, .02)), ((-.36, .18), (0, .02))),
              ((.36, .04, 1.2), (.4, -.28, .9)), ((-.4, -.24), (-.06, -.02), (-.1, .3)))


# ---------- nelle sale ----------
@modello
def ba_mattone(k):
    _base(k, .85, .5, .08, LEGNO2)
    k.B(.6, .16, .36, MATTONE, (-.03, .16, 0), (0, -.15, 0), r=.015)
    k.B(.4, .02, .2, SOLCO, (-.03, .245, 0), (0, -.15, 0), r=.004)
    for j in range(4):
        k.B(.34, .008, .018, ARGILLA, (-.03, .258, -.06 + j * .04), (0, -.15, 0), r=.002)
    k.B(.3, .12, .18, MATTONE2, (.12, .3, -.06), (0, .4, 0), r=.012)


@modello
def ba_stella(k):
    """La stella a otto punte di Ishtar."""
    _base(k, .55, .38, .1, LAPIS)
    k.Y(.05, .07, .18, LEGNO, (0, .19, 0), lati=10)
    k.Y(.34, .34, .05, SMALTO, (0, .6, -.02), (PI / 2, 0, 0), lati=32)
    k.metti(k.anello(.34, .022, ris=32), ORO, (0, .6, .0))
    _stella(k, 0, .6, .03, .3)


@modello
def ba_luna(k):
    """La falce del dio della luna, Sin."""
    _base(k, .6, .4, .1, BASALTO2)
    _asse(k, (0, .1, 0), (0, .42, 0), .026, BRONZO, 8)
    k.metti(k.bezier((-.34, .82, 0), (-.3, .36, 0), (0, .38, 0), (0, .42, 0), .004, .07, 10, 16), ARGENTO)
    k.metti(k.bezier((0, .42, 0), (0, .38, 0), (.3, .36, 0), (.34, .82, 0), .07, .004, 10, 16), ARGENTO)
    _stella(k, 0, .72, 0, .11)


@modello
def ba_drago(k):
    _base(k, .85, .42, .09, SMALTO)
    _drago(k, -.02, .09, 0, 1.75)


@modello
def ba_fegato(k):
    """Il fegato d'argilla su cui studiavano gli indovini."""
    _base(k, .8, .55, .09, LEGNO2)
    k.S(1, '#a8683e', (0, .2, 0), (.34, .1, .27), 3)
    k.S(.09, '#a8683e', (.16, .26, -.08), (1, 1, 1), 2)
    k.S(.05, ARGILLA2, (-.12, .29, .1), (1.4, 1, .8), 1)
    for i in range(5):
        k.B(.5 - abs(i - 2) * .06, .007, .009, SOLCO, (0, .297 - abs(i - 2) * .012, -.14 + i * .07), r=.001)
    for i in range(5):
        k.B(.009, .007, .34 - abs(i - 2) * .05, SOLCO, (-.2 + i * .1, .294 - abs(i - 2) * .012, 0), r=.001)


@modello
def ba_palma(k):
    _base(k, .6, .45, .08, SABBIA)
    k.Y(.15, .19, .13, COCCIO2, (0, .145, 0), lati=14)
    for i in range(6):
        k.Y(.055 - i * .003, .045 - i * .003, .1, '#8a5a2b' if i % 2 else '#6f4822', (0, .25 + i * .095, 0), lati=10)
    for i in range(8):
        a = i * PI / 4 + .3
        x, z = math.cos(a) * .34, math.sin(a) * .22
        k.metti(k.bezier((0, .8, 0), (x * .4, 1.04, z * .4), (x * .8, 1.0, z * .8), (x, .72, z), .03, .006, 5, 10), FOGLIA if i % 2 else FOGLIA2)
    for i in range(6):
        k.S(.035, '#a8501e', (math.cos(i) * .06, .74 - (i % 2) * .04, math.sin(i) * .06), sub=1)


@modello
def ba_astrolabio(k):
    """La tavola del cielo: tre cerchi, dodici mesi e le stelle."""
    _base(k, .65, .42, .1, LAPIS)
    y = .54
    k.Y(.4, .4, .06, ARGILLA, (0, y, -.02), (PI / 2, 0, 0), lati=36)
    for r in (.4, .27, .14):
        k.metti(k.anello(r, .01, ris=36), SOLCO, (0, y, .012))
    for i in range(12):
        a = i * PI / 6
        _asse(k, (math.cos(a) * .14, y + math.sin(a) * .14, .012), (math.cos(a) * .4, y + math.sin(a) * .4, .012), .006, SOLCO, 4)
        _stella(k, math.cos(a + .26) * .335, y + math.sin(a + .26) * .335, .022, .038, ORO, 6)
    _mezzaluna(k, 0, y + .02, .025, .07)
