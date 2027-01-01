"""I reperti dell'ala dei Fenici. Stesse regole di reperti.py; i nomi cominciano per 'fe_'.

Nelle vetrine doppie il tetto copre quello che sta in alto: gli oggetti da vetrina restano bassi.
"""
import math
from piante_arredi import modello, PI
from reperti import (_base, MARMO, BRONZO, BRONZO2, ORO, ORO2, ARGENTO, ARGENTO2, COCCIO, COCCIO2,
                     PIETRA, PIETRA2, LEGNO, LEGNO2, CUOIO, NERO, ROSSO, BIANCO, FOGLIA, FOGLIA2)
from reperti_sumeri import _asse, _cunei, ARGILLA, ARGILLA2, SOLCO, LAPIS, SABBIA, ACQUA, AVORIO
from reperti_assiri import _omino, _bestia, _plastico, GESSO, INCISO, BASALTO, PORPORA

PORPORA2, CEDRO, CREMA, MARE, VETRO = '#9b3f8f', '#a8603c', '#efe3c8', '#1f6f8b', '#2a8fb0'


def _nave(k, x, y, z, s, col=CEDRO, vela=CREMA):
    """Scafo tondo con la testa di cavallo a prua, albero e vela."""
    k.metti(k.bezier((x - .34 * s, y + .17 * s, z), (x - .2 * s, y - .02 * s, z), (x + .2 * s, y - .02 * s, z), (x + .34 * s, y + .14 * s, z), .045 * s, .04 * s, 8, 14), col)
    k.S(1, col, (x, y + .06 * s, z), (.26 * s, .07 * s, .11 * s), 2)
    k.B(.46 * s, .03 * s, .19 * s, LEGNO, (x, y + .1 * s, z), r=.008)
    _asse(k, (x + .33 * s, y + .13 * s, z), (x + .37 * s, y + .27 * s, z), .022 * s, col)  # la testa di cavallo
    _asse(k, (x + .37 * s, y + .27 * s, z), (x + .45 * s, y + .23 * s, z), .022 * s, col)
    _asse(k, (x - .34 * s, y + .16 * s, z), (x - .36 * s, y + .3 * s, z), .018 * s, col)
    _asse(k, (x, y + .1 * s, z), (x, y + .54 * s, z), .012 * s, LEGNO)
    k.B(.36 * s, .24 * s, .012 * s, vela, (x, y + .36 * s, z + .012 * s), r=.004)
    for dy in (.31, .41):
        k.B(.36 * s, .025 * s, .008 * s, PORPORA, (x, y + dy * s, z + .022 * s), r=.002)
    for i in range(6):
        _asse(k, (x + (-.18 + i * .07) * s, y + .08 * s, z + .1 * s), (x + (-.24 + i * .07) * s, y - .02 * s, z + .17 * s), .006 * s, LEGNO, 4)


def _anfora(k, x, z, s, col=COCCIO, y0=.08):
    """L'anfora fenicia, lunga e con le anse piccole."""
    for r0, r1, a, b in ((.03, .11, 0, .12), (.11, .12, .12, .34), (.12, .08, .34, .46), (.04, .06, .46, .54)):
        k.Y(r0 * s, r1 * s, (b - a) * s, col, (x, y0 + (a + b) / 2 * s, z), lati=14)
    k.metti(k.anello(.055 * s, .012 * s, ris=16), col, (x, y0 + .54 * s, z), (PI / 2, 0, 0))
    for q in (-1, 1):
        k.metti(k.anello(.045 * s, .014 * s, arco=PI, ris=10), col, (x + q * .11 * s, y0 + .38 * s, z), (0, 0, -q * PI / 2))


def _murice(k, x, y, z, s, col='#d9b98a'):
    """La conchiglia della porpora: spirale, punte e lungo canale."""
    for i, (dx, r) in enumerate(((0, .11), (-.1, .08), (-.17, .055), (-.22, .033))):
        k.S(r * s, col if i % 2 == 0 else '#b98a5a', (x + dx * s, y + i * .012 * s, z), (1, .9, .9), 2)
    k.Y(.045 * s, .012 * s, .2 * s, col, (x + .17 * s, y - .035 * s, z), (0, 0, PI / 2 - .25), lati=8)
    for i in range(7):
        a = -.6 + i * .6
        k.Y(.022 * s, 0, .09 * s, CREMA, (x + math.cos(a) * .04 * s, y + .1 * s, z + math.sin(a) * .09 * s), (math.sin(a) * .8, 0, -math.cos(a) * .4), lati=6)


def _lettere(k, x0, y0, z, colonne, righe, dx, dy, col=INCISO, seme=1):
    """Lettere fenicie: aste e tratti, da destra a sinistra."""
    for r in range(righe):
        for c in range(colonne):
            t = (r * 3 + c * 5 + seme) % 4
            x, y = x0 + c * dx, y0 - r * dy
            _asse(k, (x, y - dy * .36, z), (x + dx * .18, y + dy * .3, z), .004, col, 4)
            if t == 0:
                k.metti(k.anello(dx * .22, .004, ris=10), col, (x, y + dy * .08, z))
            else:
                _asse(k, (x + dx * .15, y + dy * .28, z), (x - dx * .28, y + dy * (.28 - .16 * t), z), .004, col, 4)
                if t > 2:
                    _asse(k, (x + dx * .1, y + dy * .04, z), (x - dx * .25, y - dy * .14, z), .004, col, 4)


def _moneta(k, x, y, z, r, col=ARGENTO, col2=ARGENTO2):
    k.Y(r, r, .035, col, (x, y, z), (PI / 2, 0, 0), lati=24)
    k.metti(k.anello(r * .84, .007, ris=24), col2, (x, y, z + .02))
    _bestia(k, x - r * .1, y - r * .45, z + .02, r * 2.4, col2, col2, criniera=True)


def _fiala(k, x, y, z, s, col=ORO):
    k.Y(.05 * s, .14 * s, .05 * s, col, (x, y, z), lati=20)
    k.metti(k.anello(.14 * s, .012 * s, ris=24), ORO2, (x, y + .028 * s, z), (PI / 2, 0, 0))
    k.S(.03 * s, ORO2, (x, y + .03 * s, z), sub=1)


def _tanit(k, x, y, z, s, col):
    """Il segno di Tanit: triangolo, barra e disco."""
    for a, b in (((-.11, 0), (.11, 0)), ((-.11, 0), (0, .18)), ((.11, 0), (0, .18)), ((-.13, .19), (.13, .19)),
                 ((-.13, .19), (-.13, .24)), ((.13, .19), (.13, .24))):
        _asse(k, (x + a[0] * s, y + a[1] * s, z), (x + b[0] * s, y + b[1] * s, z), .012 * s, col, 6)
    k.S(.06 * s, col, (x, y + .27 * s, z), (1, 1, .35), 2)


def _vetrina(k, col=PORPORA):
    _base(k, 1.0, .5, .08, col)


# ---------- le vetrine ----------
@modello
def fe_vet_tiro(k):
    _vetrina(k, MARE)
    _fiala(k, -.27, .12, .02, 1.1)
    _anfora(k, .02, -.06, .7)
    k.Y(.055, .055, .34, CEDRO, (.3, .14, .04), (0, 0, PI / 2), lati=14)  # il tronco di cedro
    k.Y(.04, .04, .35, '#d9a870', (.3, .14, .04), (0, 0, PI / 2), lati=14)
    k.Y(.055, .055, .3, CEDRO, (.3, .25, -.06), (0, 0, PI / 2), lati=14)


@modello
def fe_vet_porpora(k):
    _vetrina(k, BASALTO)
    _murice(k, -.24, .18, .04, .9)
    for i, col in enumerate((PORPORA, PORPORA2, '#5b2a86')):
        k.Y(.06, .06, .16, col, (.05 + i * .14, .15, .0), (0, 0, PI / 2), lati=14)
        k.Y(.066, .066, .02, LEGNO, (.05 + i * .14 + .085, .15, .0), (0, 0, PI / 2), lati=14)
    k.Y(.06, .09, .09, COCCIO, (.34, .125, .14), lati=14)
    k.Y(.08, .08, .02, PORPORA, (.34, .17, .14), lati=14)


@modello
def fe_vet_mozia(k):
    _vetrina(k, '#14532d')
    _anfora(k, -.28, -.04, .72, '#c9906a')
    k.S(.1, '#c9875a', (.04, .22, .02), (1, 1.15, .9), 2)  # la maschera ghignante
    for q in (-1, 1):
        k.S(.022, NERO, (.04 + q * .04, .25, .11), (1.2, .6, .5), 1)
    k.metti(k.bezier((-.02, .19, .11), (.01, .14, .12), (.07, .14, .12), (.1, .19, .11), .008, .008, 6, 8), NERO)
    for i, col in enumerate((VETRO, ORO, BIANCO, VETRO, ORO, BIANCO, VETRO)):
        a = i * PI * 2 / 7
        k.S(.032, col, (.3 + math.cos(a) * .1, .11, .02 + math.sin(a) * .09), sub=1)


@modello
def fe_vet_cartagine(k):
    _vetrina(k, PORPORA)
    k.Y(.07, .12, .24, COCCIO, (-.28, .2, -.02), lati=14)
    k.Y(.05, .07, .07, COCCIO2, (-.28, .355, -.02), lati=10)
    k.Y(.09, .09, .035, ORO2, (.0, .1, .08), lati=20)  # il rasoio e il disco d'oro
    k.B(.08, .24, .02, BRONZO, (.16, .2, -.04), (0, 0, -.4), r=.006)
    k.metti(k.anello(.05, .014, ris=14), BRONZO, (.11, .33, -.04))
    k.S(.09, VETRO, (.32, .18, .02), (1, 1.1, .9), 2)  # la testina di vetro
    for q in (-1, 1):
        k.S(.03, BIANCO, (.32 + q * .035, .2, .095), (1, 1, .5), 1)
        k.S(.014, NERO, (.32 + q * .035, .2, .112), sub=1)
    for i in range(7):
        a = .3 + i * PI * .9 / 6
        k.S(.028, ORO, (.32 + math.cos(a) * .085, .2 + math.sin(a) * .1, .02), sub=1)


@modello
def fe_vet_guerre(k):
    _vetrina(k, '#7f1d1d')
    k.S(1, BRONZO, (-.25, .1, 0), (.14, .16, .13), 2)  # l'elmo
    k.metti(k.anello(.14, .016, ris=22), BRONZO2, (-.25, .12, 0), (PI / 2, 0, 0))
    k.S(.025, BRONZO2, (-.25, .27, 0), sub=1)
    _bestia(k, .06, .08, .02, .8, '#8a8a90', AVORIO)  # l'elefantino
    k.Y(.028, .018, .18, '#8a8a90', (.27, .22, .03), (0, 0, -.35), lati=8)
    _asse(k, (.2, .11, .14), (.46, .11, .08), .016, ARGENTO)
    _asse(k, (.2, .11, .14), (.27, .11, .125), .03, LEGNO)


# ---------- le coppie ----------
@modello
def fe_cedro_papiro(k):
    _base(k, .95, .45, .09, LEGNO2)
    _asse(k, (-.23, .09, 0), (-.23, .42, 0), .032, LEGNO)
    for i, (y, r) in enumerate(((.3, .2), (.4, .16), (.5, .11), (.59, .06))):
        k.Y(r, r * .25, .08, FOGLIA if i % 2 else FOGLIA2, (-.23, y, 0), lati=10)
    k.Y(.075, .075, .42, '#e6d3a0', (.22, .17, .04), (0, 0, PI / 2), lati=16)
    k.B(.34, .3, .014, '#efe0b0', (.22, .36, -.07), (-.12, 0, 0), r=.004)
    _lettere(k, .1, .46, -.04, 5, 4, .055, .062)


@modello
def fe_cadmo(k):
    """Cadmo e il drago: mito o storia?"""
    _base(k, .95, .45, .09, BASALTO)
    _omino(k, -.24, .09, 0, 1.4, CREMA, '#6a3a1a')
    _asse(k, (-.3, .34, .08), (-.02, .56, .08), .011, BRONZO)
    k.Y(.028, 0, .08, ARGENTO, (.0, .575, .08), (0, 0, -.93), lati=6)
    k.metti(k.bezier((.4, .12, -.06), (.02, .06, .14), (.42, .36, .1), (.16, .52, 0), .03, .055, 10, 22), '#3f7d3a')
    k.S(.07, '#3f7d3a', (.15, .54, 0), (1.3, .9, .9), 2)
    for q in (-1, 1):
        k.S(.015, ROSSO, (.11, .565, .02 + q * .04), sub=1)
        k.Y(.016, 0, .07, ORO, (.17, .62, q * .03), lati=6)


@modello
def fe_madre_colonia(k):
    _base(k, 1.0, .45, .08, MARE)
    for x, s, col in ((-.3, 1.0, CREMA), (.3, .65, '#c9875a')):
        k.S(1, SABBIA, (x, .09, -.03), (.2, .05, .18), 2)
        for i, h in enumerate((.18, .3, .14)):
            k.B(.085 * s, h * s, .1 * s, col, (x + (i - 1) * .095 * s, .11 + h * s / 2, -.04), r=.006)
    _nave(k, .0, .1, .12, .42)


@modello
def fe_elissa(k):
    """La pelle di bue a striscioline: leggenda o storia?"""
    _base(k, .95, .6, .08, SABBIA)
    k.S(1, '#c9a06a', (.08, .1, -.04), (.28, .08, .2), 2)
    for i in range(22):
        a = i * PI * 2 / 22
        k.S(.028, CUOIO, (.08 + math.cos(a) * .3, .1, -.04 + math.sin(a) * .22), (1.6, .6, .8), 1, (0, -a - PI / 2, 0))
    _omino(k, -.32, .08, .1, 1.35, PORPORA, '#3a2416')
    k.Y(.035, .04, .04, ORO, (-.32, .635, .1), lati=8)
    k.B(.2, .16, .14, CREMA, (.1, .25, -.08), r=.01)
    k.Y(.05, .05, .18, CREMA, (.24, .26, -.08), lati=10)


@modello
def fe_romano_cartaginese(k):
    _base(k, .95, .42, .09, LEGNO2)
    for x, col, cimiero in ((-.22, BRONZO, ROSSO), (.22, ARGENTO2, PORPORA)):
        _asse(k, (x, .09, 0), (x, .34, 0), .03, LEGNO)
        k.S(1, col, (x, .42, 0), (.15, .17, .14), 2)
        k.metti(k.anello(.15, .018, ris=22), col, (x, .4, 0), (PI / 2, 0, 0))
        if x < 0:
            k.metti(k.anello(.16, .04, arco=PI * .6, ris=12), cimiero, (x, .47, 0), (0, 0, PI * .2))
        else:
            k.Y(.06, 0, .16, col, (x, .65, 0), lati=12)
            k.S(.03, cimiero, (x, .74, 0), sub=1)


# ---------- il tempo ----------
@modello
def fe_wenamun(k):
    _base(k, 1.0, .48, .08, MARE)
    _nave(k, -.08, .1, .02, .95, '#c9a06a', '#f4e4b8')
    for i in range(3):
        k.Y(.035, .035, .26, CEDRO, (.34, .12 + i * .065, -.06 + i * .02), (PI / 2, 0, .1), lati=10)


@modello
def fe_alfabeto(k):
    """Il viaggio dell'alfabeto: tre tavolette in fila."""
    _base(k, 1.0, .45, .08, LEGNO2)
    for i, (x, col, segno) in enumerate(((-.32, ARGILLA, INCISO), (0, PIETRA, NERO), (.32, MARMO, ROSSO))):
        h = .34 + i * .07
        k.B(.28, h, .07, col, (x, .08 + h / 2, -.03), (-.08, 0, 0), r=.025)
        _lettere(k, x - .08, .08 + h - .08, .022, 3, int(h / .1), .08, .09, segno, i)


@modello
def fe_annone(k):
    _base(k, 1.0, .55, .07, MARE)
    _nave(k, -.14, .09, .1, .75)
    k.S(1, SABBIA, (.28, .08, -.08), (.2, .07, .18), 2)
    k.Y(.16, .04, .3, '#5a4436', (.3, .24, -.1), lati=10)
    k.Y(.045, .045, .02, '#ff7a1f', (.3, .4, -.1), lati=8)
    _asse(k, (.2, .1, .06), (.18, .34, .05), .018, LEGNO)
    for i in range(5):
        a = i * PI * 2 / 5
        k.S(1, FOGLIA, (.18 + math.cos(a) * .07, .35, .05 + math.sin(a) * .07), (.08, .018, .03), 1, (0, -a, 0))


@modello
def fe_elissa_tempo(k):
    """La leggenda di Elissa: la nave arriva e nasce la città."""
    _base(k, 1.0, .55, .07, MARE)
    _nave(k, -.25, .09, .08, .65, CEDRO, PORPORA2)
    k.S(1, SABBIA, (.22, .08, -.04), (.28, .08, .22), 2)
    for i, (x, h) in enumerate(((.08, .16), (.2, .28), (.34, .2))):
        k.B(.1, h, .12, CREMA if i != 1 else '#c9875a', (x, .14 + h / 2, -.06), r=.008)
        k.Y(.085, 0, .07, ROSSO, (x, .175 + h, -.06), (0, PI / 4, 0), lati=4)


@modello
def fe_annibale(k):
    """L'elefante di Annibale sulle montagne."""
    _base(k, 1.0, .5, .08, PIETRA2)
    for x, h in ((-.28, .5), (.26, .38)):
        k.Y(.2, 0, h, '#8a7a5a', (x, .08 + h / 2, -.12), lati=7)
        k.Y(.07, 0, h * .35, BIANCO, (x, .08 + h * .83, -.12), lati=7)
    col = '#8a8a90'
    for x in (-.14, .1):
        for q in (-1, 1):
            k.Y(.04, .045, .18, col, (x, .17, .08 + q * .06), lati=10)
    k.S(1, col, (-.02, .32, .08), (.19, .13, .11), 2)
    k.S(.09, col, (.19, .39, .08), sub=2)
    k.metti(k.bezier((.25, .37, .08), (.35, .32, .08), (.28, .18, .08), (.38, .17, .08), .038, .015, 7, 12), col)
    for q in (-1, 1):
        k.S(1, '#73737a', (.15, .4, .08 + q * .09), (.05, .09, .025), 2)
        k.metti(k.bezier((.24, .34, .08 + q * .04), (.28, .27, .08 + q * .06), (.33, .27, .08 + q * .07), (.36, .31, .08 + q * .07), .013, .003, 6, 8), AVORIO)
    k.B(.18, .07, .2, PORPORA, (-.04, .455, .08), r=.02)
    _omino(k, .08, .44, .08, .65, ROSSO, '#3a2416')


# ---------- gli oggetti famosi ----------
@modello
def fe_sarcofago_ahiram(k):
    _base(k, 1.0, .48, .06, BASALTO)
    for x in (-.28, .28):  # i leoni che lo portano
        _bestia(k, x, .06, .14, .6, PIETRA2, PIETRA, v=1 if x > 0 else -1, criniera=True)
    k.B(.86, .24, .3, PIETRA, (0, .31, -.02), r=.015)
    k.B(.92, .07, .34, PIETRA2, (0, .465, -.02), r=.02)
    for i in range(7):
        _omino(k, -.33 + i * .11, .21, .14, .5, '#b9b0a0', INCISO)
    _lettere(k, -.38, .47, .155, 17, 1, .047, .06)


@modello
def fe_porto_biblo(k):
    _base(k, 1.05, .6, .07, MARE)
    k.B(1.0, .09, .22, SABBIA, (0, .11, -.17), r=.02)
    for x, w, h in ((-.34, .16, .2), (-.15, .14, .3), (.34, .18, .18)):
        k.B(w, h, .14, CREMA, (x, .155 + h / 2, -.2), r=.008)
        k.B(.04, .07, .01, NERO, (x, .19, -.125), r=.002)
    for x in (.04, .13):
        _asse(k, (x, .15, -.15), (x, .5, -.15), .022, ROSSO)
    _nave(k, -.04, .09, .12, .7)
    for i in range(3):
        k.Y(.03, .03, .24, CEDRO, (.38, .1 + i * .055, .08), (PI / 2, 0, 0), lati=10)


@modello
def fe_cippi(k):
    """I due cippi di Melqart trovati a Malta."""
    _base(k, .85, .45, .1, PIETRA2)
    for x in (-.2, .2):
        k.B(.24, .12, .2, MARMO, (x, .16, 0), r=.012)
        _lettere(k, x - .08, .17, .104, 5, 1, .04, .07)
        k.Y(.085, .06, .46, MARMO, (x, .45, 0), lati=20)
        k.S(.062, MARMO, (x, .69, 0), (1, .8, 1), 2)
        for i in range(6):
            a = i * PI / 3
            k.metti(k.bezier((x, .22, 0), (x + math.sin(a) * .1, .27, math.cos(a) * .1), (x + math.sin(a) * .1, .34, math.cos(a) * .1), (x + math.sin(a) * .07, .42, math.cos(a) * .07), .014, .004, 5, 8), '#cfc8b8')


@modello
def fe_bottega_porpora(k):
    _base(k, 1.0, .55, .08, SABBIA)
    k.Y(.16, .2, .24, COCCIO2, (-.24, .2, -.06), lati=18)
    k.Y(.16, .16, .03, PORPORA, (-.24, .32, -.06), lati=18)
    _asse(k, (-.24, .3, -.06), (-.36, .58, -.04), .014, LEGNO)
    for x in (.06, .42):
        _asse(k, (x, .08, -.1), (x, .56, -.1), .016, LEGNO)
    _asse(k, (.04, .55, -.1), (.44, .55, -.1), .012, LEGNO)
    for i, col in enumerate((PORPORA, PORPORA2, '#5b2a86')):
        k.B(.1, .32 - i * .04, .025, col, (.13 + i * .11, .39 + i * .02, -.09), r=.012)
    _murice(k, .14, .12, .14, .6)
    _murice(k, .34, .11, .17, .45, '#c9a06a')


@modello
def fe_giovane_mozia(k):
    """La statua del Giovane di Mozia, con la tunica a pieghe."""
    _base(k, .6, .45, .1, BASALTO)
    for q in (-1, 1):
        k.Y(.045, .055, .1, MARMO, (q * .05, .15, 0), lati=10)
    k.Y(.12, .095, .34, MARMO, (0, .37, 0), lati=16)
    for i in range(9):
        a = -1.3 + i * .33
        _asse(k, (math.sin(a) * .12, .2, math.cos(a) * .12), (math.sin(a) * .095 + .02, .54, math.cos(a) * .095), .008, '#cfc8b8', 5)
    k.Y(.095, .12, .17, MARMO, (0, .625, 0), lati=16)
    k.B(.22, .05, .17, ORO2, (0, .64, .01), r=.02)
    k.Y(.035, .04, .05, MARMO, (0, .73, 0), lati=10)
    k.S(.07, MARMO, (0, .81, 0), (1, 1.15, 1), 2)
    for i in range(9):
        a = -1.6 + i * .4
        k.S(.02, '#cfc8b8', (math.sin(a) * .06, .865, math.cos(a) * .06), sub=1)
    _asse(k, (-.11, .66, 0), (-.2, .53, .03), .03, MARMO)
    _asse(k, (-.2, .53, .03), (-.1, .45, .1), .025, MARMO)


@modello
def fe_nave(k):
    _base(k, 1.0, .45, .08, MARE)
    _nave(k, -.02, .16, 0, 1.25)


@modello
def fe_segno_tanit(k):
    """La stele con il segno di Tanit."""
    _base(k, .7, .42, .1, SABBIA)
    k.B(.4, .6, .14, '#c9a878', (0, .4, -.03), r=.025)
    k.Y(.28, 0, .18, '#c9a878', (0, .78, -.03), (0, PI / 4, 0), lati=4, s=(1, 1, .36))
    _tanit(k, 0, .22, .05, 1.15, '#6a4a28')
    k.metti(k.anello(.06, .012, arco=PI, ris=12), '#6a4a28', (0, .66, .05))
    k.S(.025, '#6a4a28', (0, .7, .05), sub=1)


@modello
def fe_porto_cartagine(k):
    """I due porti: quello lungo delle merci e quello tondo da guerra."""
    _base(k, 1.05, .72, .09, LEGNO2)
    k.B(.96, .04, .64, SABBIA, (0, .11, 0), r=.01)
    k.B(.34, .012, .42, ACQUA, (-.24, .132, .04), r=.004)
    k.Y(.22, .22, .012, ACQUA, (.2, .134, -.02), lati=28)
    k.Y(.09, .09, .03, SABBIA, (.2, .14, -.02), lati=20)
    k.Y(.05, .05, .1, CREMA, (.2, .19, -.02), lati=12)
    for i in range(12):
        a = i * PI / 6
        k.B(.06, .055, .035, CREMA, (.2 + math.sin(a) * .25, .16, -.02 + math.cos(a) * .25), (0, a, 0), r=.004)
    _asse(k, (-.08, .138, .06), (.0, .138, .03), .025, ACQUA, 5)
    for z in (-.06, .12):
        _nave(k, -.24, .14, z, .22)


@modello
def fe_statere(k):
    _base(k, .75, .42, .09, LEGNO2)
    _moneta(k, -.06, .42, .02, .27)
    _moneta(k, .25, .24, .1, .13)
    for i in range(3):
        k.Y(.09, .09, .022, ARGENTO if i % 2 else ARGENTO2, (-.27, .1 + i * .022, .11), lati=18)


@modello
def fe_assedio_tiro(k):
    _base(k, 1.05, .65, .07, MARE)
    k.Y(.25, .27, .1, SABBIA, (.18, .11, -.08), lati=20)
    for i in range(12):
        a = i * PI / 6
        k.B(.1, .15, .05, PIETRA, (.18 + math.sin(a) * .22, .23, -.08 + math.cos(a) * .22), (0, a, 0), r=.006)
    for x, z in ((.1, -.12), (.26, -.06)):
        k.B(.09, .24, .09, CREMA, (x, .27, z), r=.008)
    for i in range(7):  # la diga di Alessandro
        k.B(.09, .06, .11, PIETRA2, (-.46 + i * .075, .09, .16 - i * .022), (0, .28, 0), r=.01)
    k.B(.09, .34, .09, LEGNO, (-.3, .29, .11), (0, .28, 0), r=.006)
    k.Y(.075, 0, .08, CUOIO, (-.3, .5, .11), (0, PI / 4, 0), lati=4)


# ---------- i plastici ----------
def _mare(k):
    _base(k, 1.05, .72, .09, LEGNO2)
    k.B(.96, .025, .64, ACQUA, (0, .1, 0), r=.008)


def _terra(k, x, z, rx, rz, col='#c9b06a'):
    k.S(1, col, (x, .12, z), (rx, .035, rz), 2)


def _bandierina(k, x, z, col):
    k.B(.07, .05, .06, CREMA, (x, .16, z), r=.006)
    _asse(k, (x, .17, z), (x, .3, z), .007, LEGNO, 4)
    k.B(.065, .042, .008, col, (x + .033, .28, z), r=.002)


@modello
def fe_mappa_costa(k):
    _plastico(k, ((-.04, -.18, PORPORA), (-.1, .0, ORO), (-.18, .2, ROSSO)), (((-.04, -.18), (-.1, .0)), ((-.1, .0), (-.18, .2))),
              ((.18, -.18, 1.2), (.16, .0, 1.0), (.2, .18, 1.1), (.34, -.08, .9)), ())
    k.B(.26, .012, .62, ACQUA, (-.35, .128, 0), r=.004)
    _nave(k, -.36, .13, .04, .24)


@modello
def fe_mappa_porpora(k):
    _mare(k)
    _terra(k, .36, 0, .13, .3)
    _terra(k, -.3, .02, .15, .16)
    _terra(k, -.02, .2, .07, .05)
    _bandierina(k, .33, -.06, PORPORA)
    _bandierina(k, -.32, .02, LAPIS)
    _murice(k, .02, .16, -.14, .45)
    _lettere(k, -.12, .19, .06, 4, 1, .07, .09, CREMA)


@modello
def fe_mappa_colonie(k):
    _mare(k)
    _terra(k, 0, .25, .46, .08)
    _terra(k, -.35, -.18, .12, .1)
    _terra(k, .38, -.08, .09, .2)
    for x, z in ((-.06, -.06), (.08, .04)):
        _terra(k, x, z, .06, .04)
    for x, z, col in ((.38, -.08, PORPORA), (-.06, -.06, ORO), (-.16, .24, ROSSO), (-.36, -.16, LAPIS)):
        _bandierina(k, x, z, col)
    _nave(k, .17, .11, -.12, .26)


@modello
def fe_mappa_cartagine(k):
    _mare(k)
    _terra(k, .0, .16, .44, .16)
    _terra(k, .02, -.04, .13, .12)
    _terra(k, .3, -.22, .11, .07)
    for i in range(9):  # le mura sull'istmo
        k.B(.04, .06, .03, PIETRA, (-.14 + i * .04, .17, .07), r=.004)
    _bandierina(k, .02, -.04, PORPORA)
    k.Y(.04, .04, .012, ACQUA, (.09, .158, -.02), lati=16)
    _nave(k, -.28, .11, -.14, .26)


@modello
def fe_mappa_guerre(k):
    _mare(k)
    _terra(k, .0, -.2, .3, .1)
    _terra(k, .06, -.06, .07, .16)
    _terra(k, -.36, -.08, .12, .2)
    _terra(k, .02, .22, .42, .08)
    _terra(k, .04, .1, .08, .045)
    _bandierina(k, .02, -.14, ROSSO)
    _bandierina(k, -.08, .21, PORPORA)
    _bandierina(k, -.36, -.04, PORPORA2)
    _asse(k, (-.34, .18, -.04), (-.05, .24, -.24), .008, PORPORA, 5)
    _asse(k, (-.05, .24, -.24), (.04, .18, -.14), .008, PORPORA, 5)


# ---------- nelle sale ----------
@modello
def fe_anfora(k):
    _base(k, .7, .45, .08, LEGNO2)
    _anfora(k, -.1, 0, 1.5)
    _anfora(k, .17, .04, 1.05, '#c9906a')


@modello
def fe_cedro(k):
    _base(k, .8, .65, .07, SABBIA)
    _asse(k, (0, .07, 0), (0, .5, 0), .055, LEGNO)
    for i, (y, r) in enumerate(((.34, .36), (.5, .29), (.65, .21), (.79, .12))):
        k.Y(r, r * .3, .11, FOGLIA if i % 2 else FOGLIA2, (0, y, 0), lati=12)


@modello
def fe_murice(k):
    _base(k, .75, .5, .1, MARE)
    _murice(k, -.02, .32, 0, 1.7)


@modello
def fe_porpora(k):
    """Le stoffe tinte di porpora."""
    _base(k, .85, .5, .09, LEGNO2)
    for i, (x, y) in enumerate(((-.22, .18), (.0, .18), (.22, .18), (-.11, .34), (.11, .34), (0, .5))):
        k.Y(.095, .095, .34, (PORPORA, PORPORA2, '#5b2a86')[i % 3], (x, y, 0), (PI / 2, 0, 0), lati=16)
        k.Y(.035, .035, .36, LEGNO, (x, y, 0), (PI / 2, 0, 0), lati=10)


@modello
def fe_manto(k):
    _base(k, .65, .45, .09, BASALTO)
    _asse(k, (0, .09, 0), (0, .66, 0), .025, LEGNO)
    _asse(k, (-.2, .64, 0), (.2, .64, 0), .018, LEGNO)
    k.Y(.25, .15, .5, PORPORA, (0, .39, 0), lati=18, s=(1, 1, .45))
    for i in range(7):
        k.S(.022, ORO, (-.18 + i * .06, .17, .1 - abs(i - 3) * .012), sub=1)
    k.B(.05, .42, .02, ORO2, (0, .41, .105), r=.006)
    k.S(.05, ORO, (0, .69, 0), sub=2)


@modello
def fe_alfabeto_lastra(k):
    _base(k, .75, .4, .09, PIETRA2)
    k.B(.62, .52, .09, PIETRA, (0, .37, -.02), (-.08, 0, 0), r=.03)
    _lettere(k, -.22, .53, .045, 6, 4, .088, .11, INCISO, 2)


@modello
def fe_rotolo(k):
    _base(k, .85, .45, .09, LEGNO2)
    k.B(.56, .42, .016, '#efe0b0', (0, .37, -.06), (-.14, 0, 0), r=.004)
    for y, z in ((.16, .0), (.59, -.1)):
        k.Y(.045, .045, .62, '#e6d3a0', (0, y, z), (0, 0, PI / 2), lati=14)
        k.Y(.022, .022, .72, LEGNO, (0, y, z), (0, 0, PI / 2), lati=10)
    _lettere(k, -.22, .48, -.035, 9, 4, .054, .072)


@modello
def fe_bussola(k):
    """La stella polare, che i Greci chiamavano la stella fenicia."""
    _base(k, .7, .45, .09, MARE)
    _asse(k, (0, .09, 0), (0, .42, 0), .02, BRONZO)
    k.Y(.28, .28, .05, LAPIS, (0, .6, 0), (PI / 2, 0, 0), lati=32)
    k.metti(k.anello(.28, .02, ris=32), ORO, (0, .6, .02))
    for i in range(8):
        a = i * PI / 4
        r = .2 if i % 2 == 0 else .12
        k.Y(.032, 0, r, ORO, (math.sin(a) * r / 2, .6 + math.cos(a) * r / 2, .035), (0, 0, -a), lati=4, s=(1, 1, .35))
    for x, y in ((-.15, .7), (.13, .74), (.16, .5), (-.12, .47)):
        k.S(.016, BIANCO, (x, y, .035), sub=1)


@modello
def fe_pesce(k):
    _base(k, .8, .45, .09, MARE)
    _asse(k, (0, .09, 0), (0, .38, 0), .018, BRONZO)
    k.S(1, ARGENTO, (0, .48, 0), (.25, .11, .07), 3)
    k.Y(.11, .01, .14, ARGENTO2, (-.28, .48, 0), (0, 0, -PI / 2), lati=8, s=(1, 1, .25))
    k.Y(.05, 0, .11, ARGENTO2, (0, .62, 0), lati=6, s=(1, 1, .3))
    k.S(.018, NERO, (.16, .5, .058), sub=1)


@modello
def fe_isola(k):
    _base(k, .95, .65, .07, MARE)
    k.S(1, SABBIA, (0, .09, 0), (.34, .09, .24), 2)
    for x, h in ((-.14, .3), (.02, .42)):
        _asse(k, (x, .14, -.04), (x + .03, .14 + h, -.04), .02, LEGNO)
        for i in range(6):
            a = i * PI / 3
            k.S(1, FOGLIA if i % 2 else FOGLIA2, (x + .03 + math.cos(a) * .09, .15 + h, -.04 + math.sin(a) * .09), (.1, .02, .038), 1, (0, -a, 0))
    k.B(.14, .11, .11, CREMA, (.18, .2, .02), r=.008)


@modello
def fe_mezzaluna(k):
    _base(k, .65, .45, .09, BASALTO)
    _asse(k, (0, .09, 0), (0, .4, 0), .022, BRONZO)
    k.metti(k.bezier((-.24, .68, 0), (-.22, .3, 0), (.22, .3, 0), (.24, .68, 0), .012, .012, 8, 20), ORO)
    k.metti(k.bezier((-.24, .68, 0), (-.14, .44, 0), (.14, .44, 0), (.24, .68, 0), .012, .012, 8, 20), ORO)
    for i in range(1, 10):
        t = i / 10
        x = -.24 + .48 * t
        b = 4 * t * (1 - t)
        _asse(k, (x, .68 - b * .285, 0), (x, .68 - b * .18, 0), .022, ORO, 6)
    k.S(.075, ORO2, (0, .68, 0), (1, 1, .35), 2)


@modello
def fe_tempio(k):
    _base(k, .95, .6, .08, PIETRA2)
    k.B(.76, .07, .44, MARMO, (0, .115, -.02), r=.01)
    k.B(.46, .34, .22, CREMA, (0, .32, -.1), r=.008)
    k.B(.12, .22, .012, NERO, (0, .26, .015), r=.002)
    for x in (-.28, .28):
        k.Y(.045, .055, .42, BRONZO if x < 0 else VETRO, (x, .36, .1), lati=12)  # le due colonne di Melqart
        k.S(.06, ORO, (x, .6, .1), (1, .7, 1), 2)
    k.B(.56, .06, .28, MARMO, (0, .52, -.1), r=.008)


@modello
def fe_olive(k):
    _base(k, .75, .45, .08, LEGNO2)
    k.Y(.12, .19, .26, COCCIO, (-.08, .21, 0), lati=16)
    k.Y(.15, .12, .06, COCCIO, (-.08, .37, 0), lati=16)
    for i in range(9):
        a = i * 2.4
        r = .015 + i * .013
        k.S(.035, '#4d5a22' if i % 3 else '#3a2416', (-.08 + math.cos(a) * r, .41, math.sin(a) * r), (1, 1.25, 1), 1)
    k.metti(k.bezier((.04, .35, .06), (.2, .55, .06), (.3, .5, .06), (.36, .3, .1), .014, .006, 6, 12), CUOIO)
    for i in range(7):
        x = .12 + i * .037
        k.S(1, FOGLIA2, (x, .47 - (i - 2.5) ** 2 * .008, .08 + (i % 2) * .03), (.055, .018, .012), 1, (0, 0, .6 if i % 2 else -.6))
