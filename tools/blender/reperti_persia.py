"""I reperti dell'ala dei Persiani. Stesse regole di reperti.py; i nomi cominciano per 'pe_'.

Nelle vetrine doppie il tetto copre quello che sta in alto: gli oggetti da vetrina restano bassi.
"""
import math
from piante_arredi import modello, PI
from reperti import (_base, MARMO, BRONZO, BRONZO2, ORO, ORO2, ARGENTO, ARGENTO2, COCCIO, COCCIO2,
                     PIETRA, PIETRA2, LEGNO, LEGNO2, CUOIO, NERO, ROSSO, BIANCO, FOGLIA, FOGLIA2)
from reperti_sumeri import _asse, _cunei, ARGILLA, ARGILLA2, SOLCO, LAPIS, SABBIA, ACQUA, AVORIO
from reperti_assiri import _omino, _bestia, _plastico, GESSO, INCISO, BASALTO, PORPORA
from reperti_fenici import _nave, _lettere, _moneta, _fiala, _mare, _terra, _bandierina

TURCHESE, OCRA, SCURO, CREMA = '#1f8a8a', '#c9963a', '#4a3424', '#efe3c8'


def _vetrina(k, col=TURCHESE):
    _base(k, 1.0, .5, .08, col)


def _rhyton(k, x, y, z, s, col=ORO, col2=ORO2):
    """Il corno per bere che finisce con un animale."""
    k.metti(k.bezier((x + .02 * s, y, z), (x - .12 * s, y - .02 * s, z), (x - .17 * s, y + .14 * s, z), (x - .17 * s, y + .3 * s, z), .04 * s, .085 * s, 8, 12), col)
    k.metti(k.anello(.085 * s, .012 * s, ris=20), col2, (x - .17 * s, y + .3 * s, z), (PI / 2, 0, 0))
    k.S(.05 * s, col, (x + .05 * s, y + .01 * s, z), (1.3, 1, 1), 2)
    for q in (-1, 1):
        _asse(k, (x + .06 * s, y, z + q * .02 * s), (x + .15 * s, y - .04 * s, z + q * .03 * s), .014 * s, col)
        k.Y(.012 * s, 0, .07 * s, col2, (x + .05 * s, y + .07 * s, z + q * .025 * s), (0, 0, .4), lati=6)


def _elmo(k, x, y, z, s, col=BRONZO):
    k.S(1, col, (x, y + .11 * s, z), (.14 * s, .16 * s, .13 * s), 3)
    k.metti(k.anello(.14 * s, .014 * s, ris=22), BRONZO2, (x, y + .09 * s, z), (PI / 2, 0, 0))
    k.B(.035 * s, .15 * s, .02 * s, NERO, (x, y + .08 * s, z + .13 * s), r=.005)
    k.B(.14 * s, .03 * s, .02 * s, NERO, (x, y + .14 * s, z + .128 * s), r=.005)


def _altare(k, x, y, z, s, col=PIETRA):
    """L'altare del fuoco a gradini."""
    for i, (w, h) in enumerate(((.3, .06), (.22, .05), (.14, .2), (.22, .05), (.3, .06))):
        yy = y + sum((.06, .05, .2, .05, .06)[:i]) * s
        k.B(w * s, h * s, w * s, col if i != 2 else PIETRA2, (x, yy + h * s / 2, z), r=.008)
    top = y + .42 * s
    for dx, h, c in ((0, .2, '#ff7a1f'), (-.06, .13, '#ffb020'), (.06, .15, '#ffb020'), (0, .11, '#ffe27a')):
        k.Y(.05 * s, 0, h * s, c, (x + dx * s, top + h * s / 2, z + (.03 * s if c == '#ffe27a' else 0)), lati=8)


# ---------- le vetrine ----------
@modello
def pe_vet_ciro(k):
    _vetrina(k)
    k.Y(.05, .05, .3, ARGILLA, (-.25, .13, .04), (0, 0, PI / 2), lati=16)  # il cilindro
    for x in (-.37, -.13):
        k.Y(.04, .05, .04, ARGILLA2, (x, .13, .04), (0, 0, PI / 2), lati=16)
    _cunei(k, -.35, .15, .09, 6, 3, .04, .025, 2)
    _rhyton(k, .17, .11, .0, .85)
    k.Y(.07, .05, .08, OCRA, (.36, .12, .06), lati=14)


@modello
def pe_vet_dario(k):
    _vetrina(k, '#14532d')
    for x, y, r in ((-.3, .2, .11), (-.1, .17, .08)):
        _moneta(k, x, y, .06, r, ORO, ORO2)
    k.Y(.045, .045, .17, LAPIS, (.12, .17, .02), lati=16)  # il sigillo
    k.Y(.05, .05, .025, ORO, (.12, .265, .02), lati=16)
    _fiala(k, .33, .11, .03, .9)


@modello
def pe_vet_persepoli(k):
    _vetrina(k, '#7f1d1d')
    k.B(.26, .36, .06, PIETRA, (-.26, .26, -.06), (-.1, 0, 0), r=.015)
    _omino(k, -.26, .12, .02, .95, '#8d8478', INCISO)
    for x in (.03, .18):  # i bracciali
        k.metti(k.anello(.06, .016, ris=20), ORO, (x, .15, .06))
        k.S(.022, ORO2, (x - .025, .215, .06), sub=1)
        k.S(.022, ORO2, (x + .025, .215, .06), sub=1)
    k.B(.18, .14, .09, ARGILLA, (.33, .15, -.03), r=.035)
    _cunei(k, .26, .2, .02, 4, 4, .04, .03, 4)


@modello
def pe_vet_fuoco(k):
    _vetrina(k, SCURO)
    _altare(k, -.25, .08, -.02, .6)
    for i in range(7):  # il mazzo di rametti
        _asse(k, (.0 + i * .018, .1, .06), (.14 + i * .02, .36, .02), .007, FOGLIA2 if i % 2 else LEGNO, 5)
    k.metti(k.anello(.045, .012, ris=14), ORO, (.12, .25, .04), (PI / 2, 0, .5))
    k.Y(.04, .11, .08, ARGENTO, (.32, .12, .04), lati=18)
    k.Y(.095, .095, .015, ACQUA, (.32, .155, .04), lati=18)


@modello
def pe_vet_guerre(k):
    _vetrina(k, BASALTO)
    _elmo(k, -.25, .08, 0, .95)
    _asse(k, (-.04, .11, .12), (.44, .11, .02), .012, LEGNO)  # la lancia e le frecce
    k.Y(.03, 0, .09, BRONZO, (.46, .11, .016), (0, .2, -PI / 2), lati=6)
    for i in range(3):
        _asse(k, (.02, .1 + i * .012, -.04 - i * .05), (.26, .1 + i * .012, -.02 - i * .05), .006, LEGNO2, 5)
        k.Y(.018, 0, .05, BRONZO2, (.285, .1 + i * .012, -.018 - i * .05), (0, 0, -PI / 2), lati=6)
    k.S(1, CUOIO, (.34, .14, -.1), (.1, .08, .03), 2)


# ---------- le coppie ----------
@modello
def pe_erodoto_senofonte(k):
    """Due storici greci, due rotoli."""
    _base(k, .95, .45, .09, LEGNO2)
    for x, col, capelli in ((-.24, CREMA, '#d8d4cc'), (.24, '#b9653a', '#3a2416')):
        _omino(k, x, .09, 0, 1.45, col, capelli)
        k.Y(.032, .032, .18, '#e6d3a0', (x, .33, .11), (0, 0, PI / 2), lati=12)
        for q in (-1, 1):
            k.Y(.016, .016, .04, LEGNO, (x + q * .105, .33, .11), (0, 0, PI / 2), lati=8)


@modello
def pe_ciro_dario(k):
    _base(k, .95, .45, .09, PIETRA2)
    for x, col, h in ((-.23, ORO, .08), (.23, ARGENTO, .12)):
        k.Y(.1, .12, .08, MARMO, (x, .13, 0), lati=18)
        k.Y(.14, .13, .14, col, (x, .25, 0), lati=20)
        for i in range(8):
            a = i * PI / 4
            k.B(.045, h, .03, col, (x + math.sin(a) * .13, .32 + h / 2, math.cos(a) * .13), (0, a, 0), r=.006)
        k.S(.028, ROSSO if x < 0 else LAPIS, (x, .25, .14), (1, 1, .5), 2)


@modello
def pe_mura_tesoro(k):
    _base(k, .95, .45, .08, SABBIA)
    for i in range(3):
        k.B(.4 - (i % 2) * .05, .1, .14, ARGILLA2 if i % 2 else ARGILLA, (-.23, .13 + i * .1, -.02), r=.01)
    for x in (-.38, -.23, -.08):
        k.B(.08, .07, .14, ARGILLA, (x, .415, -.02), r=.008)
    k.B(.3, .17, .2, LEGNO, (.23, .165, 0), r=.015)
    for x in (.13, .33):
        k.B(.025, .175, .205, BRONZO, (x, .165, 0), r=.004)
    for i in range(16):
        a = i * 2.4
        r = .012 + i * .0065
        k.Y(.032, .032, .016, ORO if i % 3 else ARGENTO, (.23 + math.cos(a) * r, .26 + .05 - r * .35, math.sin(a) * r * .8), (.2 * math.sin(a), 0, .25 * math.cos(a)), lati=12)


@modello
def pe_bene_male(k):
    """I due spiriti: la luce e il buio."""
    _base(k, .95, .45, .09, BASALTO)
    k.S(.15, '#f4d35e', (-.23, .42, 0), sub=3)
    for i in range(10):
        a = i * PI / 5
        _asse(k, (-.23 + math.cos(a) * .17, .42 + math.sin(a) * .17, 0), (-.23 + math.cos(a) * .24, .42 + math.sin(a) * .24, 0), .012, ORO, 5)
    k.S(.16, '#2a2230', (.23, .42, 0), sub=3)
    for i in range(7):
        a = i * PI * 2 / 7
        k.Y(.04, 0, .11, '#3a2d45', (.23 + math.cos(a) * .18, .42 + math.sin(a) * .18, 0), (0, 0, a - PI / 2), lati=5)
    for x in (-.23, .23):
        _asse(k, (x, .09, 0), (x, .26, 0), .018, BRONZO)


@modello
def pe_persiani_greci(k):
    _base(k, .95, .42, .09, LEGNO2)
    _omino(k, -.24, .09, 0, 1.4, '#7c3a8e', '#3a2416')
    k.Y(.035, .06, .08, OCRA, (-.24, .62, 0), lati=10)
    k.B(.03, .3, .16, OCRA, (-.12, .3, .05), r=.012)
    _omino(k, .24, .09, 0, 1.4, '#a8382c', '#3a2416')
    _elmo(k, .24, .49, 0, .6)
    k.Y(.12, .12, .035, BRONZO, (.12, .3, .09), (PI / 2, 0, 0), lati=24)
    k.metti(k.anello(.1, .01, ris=24), BRONZO2, (.12, .3, .11))


# ---------- il tempo ----------
@modello
def pe_storia_ciro(k):
    """La vita di Ciro: il bambino, il cavallo, il re."""
    _base(k, 1.0, .45, .08, PIETRA2)
    _omino(k, -.34, .08, 0, .75, CREMA, '#3a2416')
    _bestia(k, -.03, .08, 0, .95, '#8a4a24', NERO)
    _omino(k, -.05, .33, 0, .72, ROSSO, '#3a2416')
    _omino(k, .32, .08, 0, 1.25, '#7c3a8e', '#3a2416')
    k.Y(.04, .045, .05, ORO, (.32, .58, 0), lati=8)


@modello
def pe_storia_dario(k):
    """La roccia di Behistun con il re e i ribelli."""
    _base(k, 1.0, .45, .07, SABBIA)
    k.B(.9, .52, .14, '#a8906a', (0, .33, -.08), r=.06)
    _omino(k, -.3, .14, .03, 1.2, '#d9c19a', INCISO)
    for i in range(5):
        _omino(k, -.08 + i * .11, .18, .03, .7, '#cbb088', INCISO)
    _asse(k, (-.08, .34, .055), (.36, .34, .055), .006, INCISO, 4)
    _cunei(k, -.38, .13, -.005, 17, 2, .047, .03, 1)
    k.S(.035, ORO, (.06, .5, 0), sub=2)
    for q in (-1, 1):
        k.B(.12, .025, .012, ORO2, (.06 + q * .09, .5, -.005), (0, 0, q * .12), r=.005)


@modello
def pe_storia_persepoli(k):
    """Le colonne di Persepoli, in piedi e cadute."""
    _base(k, 1.0, .55, .07, PIETRA2)
    k.B(.92, .08, .45, PIETRA, (0, .11, 0), r=.01)
    for x, h in ((-.34, .5), (-.14, .5), (.06, .28)):
        k.Y(.04, .05, h, MARMO, (x, .15 + h / 2, -.1), lati=12)
        if h > .3:
            k.B(.13, .05, .08, MARMO, (x, .15 + h + .02, -.1), r=.012)
    k.Y(.045, .045, .28, MARMO, (.27, .195, .06), (0, .5, PI / 2), lati=12)
    for x, z in ((.38, -.1), (.12, .14), (-.28, .12)):
        k.B(.08, .07, .09, PIETRA, (x, .185, z), (0, x, .2), r=.012)


@modello
def pe_storia_avesta(k):
    _base(k, 1.0, .48, .08, LEGNO2)
    for q in (-1, 1):
        k.B(.28, .38, .035, CREMA, (q * .13 - .12, .3, -.02), (-.2, -q * .18, 0), r=.008)
        _lettere(k, q * .13 - .22, .42, .03, 5, 4, .044, .06, INCISO, q + 2)
    k.B(.03, .39, .04, CUOIO, (-.12, .3, -.035), (-.2, 0, 0), r=.006)
    _altare(k, .33, .08, 0, .7)


@modello
def pe_storia_guerre(k):
    """Dai Greci ad Alessandro: nave, scudo e cavallo."""
    _base(k, 1.0, .48, .08, MARE_SCURO)
    _nave(k, -.27, .1, -.02, .6, '#6b3a22', CREMA)
    k.Y(.13, .13, .04, BRONZO, (.04, .22, .06), (PI / 2, 0, 0), lati=24)
    k.metti(k.anello(.105, .012, ris=24), BRONZO2, (.04, .22, .085))
    _bestia(k, .31, .08, 0, 1.0, NERO, '#3a2416')
    _omino(k, .31, .32, 0, .75, ORO2, '#b9784a')


MARE_SCURO = '#1f6f8b'


# ---------- gli oggetti ----------
@modello
def pe_giardino(k):
    """Il giardino diviso in quattro dai canali."""
    _base(k, 1.05, .72, .09, PIETRA2)
    k.B(.96, .04, .64, FOGLIA, (0, .11, 0), r=.01)
    k.B(.96, .015, .06, ACQUA, (0, .134, 0), r=.003)
    k.B(.06, .015, .64, ACQUA, (0, .135, 0), r=.003)
    for x, z in ((-.34, -.18), (-.16, -.2), (.34, .18), (.16, .2), (-.3, .18), (.3, -.18)):
        _asse(k, (x, .13, z), (x, .2, z), .014, LEGNO, 6)
        k.Y(.055, 0, .2, '#2f6a36', (x, .29, z), lati=10)
    for i in range(20):
        a = i * 2.4
        x, z = (.14 + math.cos(a) * .06) * (1 if i % 2 else -1), (.13 + math.sin(a) * .06) * (1 if i % 4 < 2 else -1)
        k.S(.018, ROSSO if i % 3 else '#f2c94c', (x, .145, z), sub=1)


@modello
def pe_tomba_ciro(k):
    _base(k, 1.0, .65, .05, SABBIA)
    for i in range(6):
        w = .88 - i * .095
        k.B(w, .065, w * .62, PIETRA if i % 2 else MARMO, (0, .082 + i * .065, 0), r=.008)
    k.B(.34, .22, .24, MARMO, (0, .55, 0), r=.01)
    k.B(.06, .11, .012, NERO, (0, .51, .122), r=.003)
    for q in (-1, 1):
        k.B(.36, .04, .17, PIETRA, (0, .7, q * .066), (q * .55, 0, 0), r=.008)


@modello
def pe_posta(k):
    """Il messaggero a cavallo sulla Via Reale."""
    _base(k, 1.0, .45, .08, SABBIA)
    k.B(.92, .02, .16, '#9a8a6a', (0, .088, .1), r=.004)
    _bestia(k, -.15, .09, .08, 1.35, '#8a4a24', NERO, criniera=True)
    _omino(k, -.18, .43, .08, .85, TURCHESE, '#3a2416')
    k.B(.09, .08, .05, CUOIO, (-.31, .42, .16), r=.02)
    k.B(.2, .22, .16, ARGILLA, (.33, .2, -.1), r=.01)
    k.B(.24, .05, .2, ARGILLA2, (.33, .335, -.1), r=.008)
    k.B(.06, .11, .012, NERO, (.33, .145, -.018), r=.003)


@modello
def pe_darico(k):
    """Il darico d'oro con il re arciere."""
    _base(k, .75, .42, .09, LEGNO2)
    y = .43
    k.Y(.27, .27, .05, ORO, (-.05, y, .02), (PI / 2, 0, 0), lati=28)
    k.metti(k.anello(.23, .008, ris=28), ORO2, (-.05, y, .048))
    _omino(k, -.07, y - .17, .05, .85, ORO2, ORO2)
    k.metti(k.anello(.11, .009, arco=PI, ris=14), ORO2, (.03, y, .055), (0, 0, -PI / 2))
    _asse(k, (-.15, y + .01, .065), (.08, y + .01, .065), .005, ORO2, 4)
    for i in range(4):
        _moneta(k, .22 + (i % 2) * .08, .13 + i * .035, .08 - i * .02, .075, ORO, ORO2)


@modello
def pe_scala_popoli(k):
    """La scala con i popoli che portano i doni."""
    _base(k, 1.05, .45, .07, PIETRA2)
    for i in range(7):
        h = .07 + i * .055
        k.B(.135, h, .2, PIETRA if i % 2 else MARMO, (-.42 + i * .14, .07 + h / 2, -.06), r=.008)
    for i in range(6):
        x = -.42 + i * .15
        _omino(k, x, .14 + i * .058, -.02, .68, (ROSSO, TURCHESE, OCRA, '#7c3a8e', '#14532d', CUOIO)[i], '#3a2416')
        k.S(.028, ORO, (x + .05, .27 + i * .058, .02), sub=1)
    for i in range(7):
        _omino(k, -.42 + i * .14, .07, .12, .45, '#b9b0a0', INCISO)


@modello
def pe_lamine(k):
    """Le lamine d'oro e d'argento sepolte sotto l'Apadana."""
    _base(k, .95, .5, .09, PIETRA2)
    for x, col, col2 in ((-.2, ORO, '#7a5416'), (.2, ARGENTO, '#55606a')):
        k.B(.34, .34, .03, col, (x, .32, -.02), (-.18, 0, 0), r=.01)
        for r in range(7):
            for c in range(7):
                if (r * 3 + c * 2) % 6:
                    yy = .44 - r * .04
                    k.B(.028, .009, .008, col2, (x - .12 + c * .04, yy, -.002 + (.32 - yy) * .182 + .004), (-.18, 0, (r + c) % 3 - 1), r=.002)
    k.B(.4, .09, .2, MARMO, (0, .135, .12), r=.015)


@modello
def pe_tempio_fuoco(k):
    _base(k, .95, .6, .08, PIETRA2)
    for x in (-.34, .34):
        for z in (-.18, .14):
            k.Y(.045, .05, .46, MARMO, (x, .31, z), lati=10)
    k.B(.82, .08, .46, PIETRA, (0, .58, -.02), r=.012)
    k.Y(.34, .02, .13, PIETRA2, (0, .68, -.02), (0, PI / 4, 0), lati=4, s=(1.2, 1, .65))
    _altare(k, 0, .08, .0, .85)


@modello
def pe_oxus(k):
    """La placca d'oro del tesoro dell'Oxus."""
    _base(k, .75, .42, .09, SCURO)
    k.B(.34, .6, .04, ORO, (0, .4, -.02), (-.08, 0, 0), r=.012)
    for q in (-1, 1):
        _asse(k, (q * .15, .12, .02 + .022), (q * .15, .66, -.02), .007, ORO2, 5)
    k.S(.05, ORO2, (0, .585, .012), (1, 1.1, .5), 2)
    k.Y(.04, .055, .05, ORO2, (0, .64, .005), lati=8, s=(1, 1, .5))
    k.Y(.07, .12, .3, ORO2, (0, .37, .018), lati=10, s=(1, 1, .25))
    for i in range(5):
        _asse(k, (.03 + i * .012, .34, .05), (.07 + i * .022, .62, .02), .005, '#7a5416', 4)
    for q in (-1, 1):
        k.B(.05, .05, .03, ORO2, (q * .035, .2, .035), r=.01)


@modello
def pe_trireme(k):
    _base(k, 1.05, .5, .08, MARE_SCURO)
    k.metti(k.bezier((-.4, .3, 0), (-.28, .1, 0), (.22, .1, 0), (.38, .22, 0), .05, .05, 8, 14), '#6b3a22')
    k.B(.6, .06, .18, LEGNO, (0, .22, 0), r=.015)
    k.Y(.035, 0, .16, BRONZO, (.46, .17, 0), (0, 0, -PI / 2), lati=8)
    k.metti(k.bezier((-.38, .28, 0), (-.46, .42, 0), (-.42, .54, 0), (-.34, .54, 0), .03, .012, 6, 10), '#6b3a22')
    for q in (-1, 1):
        for r in range(2):
            for i in range(9):
                x = -.28 + i * .065 + r * .02
                _asse(k, (x, .2 - r * .035, q * .09), (x - .07, .09 - r * .005, q * (.17 + r * .03)), .005, '#d9b98a', 4)
    _asse(k, (0, .22, 0), (0, .58, 0), .012, LEGNO)
    k.B(.34, .22, .012, CREMA, (0, .42, .015), r=.004)
    k.S(.035, ROSSO, (0, .42, .025), (1, 1, .3), 2)
    for s in (-.035, .035):
        k.S(.016, BIANCO, (.33 + s * .5, .24, .075), sub=1)


@modello
def pe_elmo_maratona(k):
    """L'elmo offerto a Zeus dopo Maratona."""
    _base(k, .65, .45, .1, MARMO)
    _asse(k, (0, .1, 0), (0, .2, 0), .03, LEGNO)
    _elmo(k, 0, .15, 0, 1.7)
    _lettere(k, -.18, .065, .232, 7, 1, .06, .06)


# ---------- i plastici ----------
@modello
def pe_mappa_ciro(k):
    _plastico(k, ((-.34, -.08, LAPIS), (-.04, .02, ORO), (.14, .16, ROSSO), (.22, -.1, TURCHESE)),
              (((-.34, -.08), (-.04, .02)), ((-.04, .02), (.14, .16)), ((.14, .16), (.22, -.1))),
              ((.0, -.2, 1.2), (.2, -.22, 1.0), (.36, .04, 1.1), (-.2, -.22, .9)), ())


@modello
def pe_mappa_dario(k):
    _plastico(k, ((-.38, -.06, LAPIS), (-.14, .08, ROSSO), (.06, .14, ORO), (.34, .06, TURCHESE)),
              (((-.38, -.06), (-.14, .08)), ((-.14, .08), (.06, .14))), ((-.1, -.18, 1.1), (.18, -.08, 1.0)),
              ((.4, -.24), (.36, -.06), (.4, .12), (.34, .28)))
    k.B(.18, .012, .14, ACQUA, (-.36, .128, -.2), r=.004)


@modello
def pe_mappa_persepoli(k):
    _base(k, 1.05, .72, .09, LEGNO2)
    k.B(.96, .035, .64, SABBIA, (0, .105, 0), r=.01)
    k.B(.74, .06, .48, PIETRA2, (0, .15, -.02), r=.008)
    for r in range(4):
        for c in range(5):
            k.Y(.016, .02, .14, MARMO, (-.3 + c * .06, .25, -.16 + r * .07), lati=8)
    k.B(.32, .05, .3, ARGILLA, (-.18, .345, -.055), r=.006)
    k.B(.2, .12, .24, ARGILLA2, (.2, .24, -.08), r=.008)
    k.B(.16, .09, .1, MARMO, (.18, .225, .13), r=.008)
    for i in range(4):
        k.B(.07, .025 * (i + 1), .04, MARMO, (-.4 + i * .05, .12 + .0125 * (i + 1), .27), r=.003)


@modello
def pe_mappa_fuoco(k):
    _plastico(k, ((-.24, .1, ORO), (.06, -.04, ROSSO), (.28, .14, TURCHESE)), (((-.24, .1), (.06, -.04)), ((.06, -.04), (.28, .14))),
              ((-.3, -.18, 1.3), (-.08, -.22, 1.1), (.3, -.18, 1.2)), ())
    _altare(k, .06, .12, .17, .45)


@modello
def pe_mappa_battaglie(k):
    _mare(k)
    _terra(k, .36, .0, .13, .3)
    _terra(k, -.28, -.02, .17, .2)
    _terra(k, -.3, .2, .08, .08)
    _terra(k, -.04, -.22, .2, .07)
    for x, z in ((-.04, .06), (.08, .14)):
        _terra(k, x, z, .04, .03)
    for x, z, col in ((-.22, -.08, ROSSO), (-.3, .06, LAPIS), (-.06, -.22, ORO), (.32, .04, TURCHESE)):
        _bandierina(k, x, z, col)
    _nave(k, .06, .11, -.02, .24)


# ---------- nelle sale ----------
@modello
def pe_colonna(k):
    """La colonna di Persepoli con i due tori."""
    _base(k, .75, .45, .07, PIETRA2)
    k.Y(.09, .14, .09, MARMO, (0, .115, 0), lati=20)
    k.Y(.06, .07, .5, MARMO, (0, .41, 0), lati=20)
    for i in range(10):
        a = i * PI / 5
        _asse(k, (math.sin(a) * .07, .17, math.cos(a) * .07), (math.sin(a) * .062, .65, math.cos(a) * .062), .007, PIETRA, 4)
    k.B(.16, .06, .14, MARMO, (0, .69, 0), r=.012)
    for q in (-1, 1):
        k.S(1, MARMO, (q * .15, .75, 0), (.14, .065, .07), 2)
        k.S(.06, MARMO, (q * .29, .82, 0), sub=2)
        for s in (-1, 1):
            k.Y(.014, 0, .08, ORO, (q * .29, .89, s * .035), (s * .5, 0, 0), lati=6)
        _asse(k, (q * .24, .73, .04), (q * .27, .65, .04), .022, MARMO, 6)


@modello
def pe_monte(k):
    _base(k, .95, .65, .07, SABBIA)
    for x, z, r, h in ((-.12, -.03, .33, .62), (.2, .06, .24, .42), (.0, .17, .14, .22)):
        k.Y(r, 0, h, '#8a7a5a', (x, .07 + h / 2, z), lati=9)
        k.Y(r * .32, 0, h * .32, BIANCO, (x, .07 + h * .845, z), lati=9)


@modello
def pe_via(k):
    """La Via Reale con le pietre miliari."""
    _base(k, .9, .65, .07, SABBIA)
    k.B(.86, .025, .24, '#9a8a6a', (0, .082, .04), (0, .35, 0), r=.006)
    for i, (x, z) in enumerate(((-.3, .14), (.0, .04), (.3, -.07))):
        k.B(.09, .22 + i * .05, .08, MARMO, (x - .08, .18 + i * .025, z - .17), r=.03)
        _lettere(k, x - .1, .2 + i * .02, z - .125, 2, 2, .035, .05)
    for i in range(12):
        k.S(.022, PIETRA, (-.38 + i * .07, .097, .18 - i * .025), (1.3, .4, 1), 1)


@modello
def pe_pane(k):
    _base(k, .8, .5, .08, LEGNO2)
    k.Y(.3, .26, .05, OCRA, (0, .105, 0), lati=24)
    for x, y, z, r in ((-.12, .19, .0, .14), (.13, .19, .04, .13), (0, .27, -.03, .13)):
        k.S(1, '#d9a870', (x, y, z), (r, r * .45, r), 3)
        for i in range(3):
            _asse(k, (x - r * .5 + i * r * .4, y + r * .43, z - r * .3), (x - r * .2 + i * r * .4, y + r * .43, z + r * .3), .008, '#a8603c', 4)


@modello
def pe_rhyton(k):
    """Il corno d'oro per bere."""
    _base(k, .75, .45, .09, PORPORA)
    _rhyton(k, .1, .16, 0, 1.9)
    _asse(k, (.08, .09, 0), (.08, .15, 0), .03, MARMO)


@modello
def pe_sole(k):
    """Il disco alato."""
    _base(k, .85, .45, .09, LEGNO2)
    _asse(k, (0, .09, 0), (0, .45, 0), .022, BRONZO)
    y = .55
    k.metti(k.anello(.13, .04, ris=28), ORO, (0, y, 0))
    for q in (-1, 1):
        for i in range(3):
            k.B(.28 - i * .04, .045, .03, ORO2 if i % 2 else ORO, (q * (.28 - i * .02), y + .035 - i * .055, 0), (0, 0, q * (.08 - i * .05)), r=.015)
        _asse(k, (q * .05, y - .14, 0), (q * .13, y - .27, 0), .016, ORO2, 6)


@modello
def pe_lampada(k):
    _base(k, .6, .45, .09, BASALTO)
    k.Y(.11, .04, .06, BRONZO, (0, .12, 0), lati=18)
    _asse(k, (0, .14, 0), (0, .42, 0), .025, BRONZO)
    k.Y(.06, .17, .09, BRONZO, (0, .46, 0), lati=20)
    k.Y(.15, .15, .015, OCRA, (0, .505, 0), lati=20)
    for r, h, c, z in ((.06, .22, '#ff7a1f', 0), (.04, .15, '#ffb020', .03), (.022, .09, '#ffe27a', .055)):
        k.Y(r, 0, h, c, (0, .51 + h / 2, z), lati=10)


@modello
def pe_haoma(k):
    """I rametti della pianta sacra nel mortaio."""
    _base(k, .65, .45, .09, PIETRA2)
    k.Y(.1, .17, .22, PIETRA, (0, .2, 0), lati=16)
    for i in range(13):
        a = i * 2.4
        r = .03 + (i % 5) * .04
        x, z, h = math.cos(a) * r, math.sin(a) * r, .62 + (i % 3) * .08
        _asse(k, (x * .3, .3, z * .3), (x * 1.5, h, z * 1.5), .009, FOGLIA2, 5)
        for t in (.5, .75, 1):
            k.S(.022, FOGLIA, (x * (.3 + 1.2 * t), .3 + (h - .3) * t, z * (.3 + 1.2 * t)), (1.4, .6, 1), 1, (0, a, 0))


@modello
def pe_acqua(k):
    """La brocca e l'acqua pura."""
    _base(k, .75, .5, .08, PIETRA2)
    k.Y(.25, .18, .09, BRONZO, (.08, .125, .04), lati=24)
    k.Y(.22, .22, .015, ACQUA, (.08, .172, .04), lati=24)
    for r0, r1, y0, y1 in ((.07, .13, .08, .2), (.13, .1, .2, .34), (.04, .06, .34, .46)):
        k.Y(r0, r1, y1 - y0, ARGENTO, (-.22, (y0 + y1) / 2, -.1), lati=16)
    k.metti(k.anello(.09, .016, arco=PI, ris=12), ARGENTO2, (-.34, .3, -.1), (0, 0, PI / 2))
    for r in (.08, .15):
        k.metti(k.anello(r, .006, ris=24), '#bfe0e6', (.08, .183, .04), (PI / 2, 0, 0))
