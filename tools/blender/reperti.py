"""I reperti di Roma da mettere sugli espositori, al posto delle emoji.

Ogni modello sta in un ingombro di circa 1 x 1 x 0.7, poggia su y=0 e guarda verso +z
(il gioco lo gira verso la camera). I nomi cominciano tutti per 'r_'.
"""
import math
from piante_arredi import modello, PI

MARMO, MARMO2 = '#f3efe6', '#e0d8c6'
BRONZO, BRONZO2 = '#a8702c', '#b8801f'
ORO, ORO2 = '#d4a017', '#f5b800'
ARGENTO, ARGENTO2 = '#b8c0cc', '#8a8f99'
COCCIO, COCCIO2 = '#c4572f', '#9a4430'
PIETRA, PIETRA2 = '#d8cfbb', '#b9ae97'
LEGNO, LEGNO2 = '#8a5a2b', '#5e3a1e'
CUOIO, NERO, FERRO = '#5a3a1a', '#2b2b2b', '#3a3a42'
ROSSO, BIANCO = '#b3222f', '#f7f7f2'
FOGLIA, FOGLIA2 = '#3f9d3a', '#4fae3f'


def _base(k, w=.8, d=.5, h=.1, col=LEGNO2):
    k.B(w, h, d, col, (0, h / 2, 0), r=.03)
    return h


def _arco(n, f):
    return [f(i / (n - 1)) for i in range(n)]


@modello
def r_anfora(k):
    k.Y(.2, .13, .08, LEGNO2, (0, .04, 0), lati=14)
    for r0, r1, y0, y1, col in ((.05, .13, .05, .2, COCCIO), (.13, .27, .2, .45, COCCIO), (.27, .27, .45, .58, NERO),
                                (.27, .2, .58, .72, COCCIO), (.2, .09, .72, .84, COCCIO), (.09, .09, .84, 1.0, COCCIO)):
        k.Y(r0, r1, y1 - y0, col, (0, (y0 + y1) / 2, 0), lati=18)
    k.metti(k.anello(.11, .03, lati=6, ris=16), COCCIO2, (0, 1.02, 0), (PI / 2, 0, 0))
    for q in (-1, 1):
        k.metti(k.bezier((q * .09, .97, 0), (q * .34, 1.0, 0), (q * .34, .82, 0), (q * .2, .68, 0), .032, None, 6, 12), COCCIO2)
    for y in (.45, .58):
        k.metti(k.anello(.272, .012, ris=24), COCCIO2, (0, y, 0), (PI / 2, 0, 0))


def _disco(k, p, r, col, col2, gira=0.0):
    """Moneta in piedi: disco, bordo perlinato e profilo in rilievo."""
    x, y, z = p
    k.Y(r, r, .06, col, p, (PI / 2, 0, gira), lati=22)
    k.metti(k.anello(r * .86, r * .06, ris=22), col2, (x, y, z + .035))
    k.S(r * .34, col2, (x - r * .02, y + r * .12, z + .03), (.9, 1.1, .4), 2)
    k.B(r * .3, r * .34, .03, col2, (x - r * .1, y - r * .28, z + .035), r=.01)
    k.S(r * .09, col2, (x + r * .27, y + r * .1, z + .035), (1, 1, .5), 1)


@modello
def r_denari(k):
    _base(k, .95, .55, .1, '#7f1d1d')
    _disco(k, (0, .47, -.06), .36, ARGENTO, ARGENTO2)
    for i in range(4):
        k.Y(.15, .15, .045, ARGENTO if i % 2 else ARGENTO2, (-.3 + (i % 2) * .02, .125 + i * .046, .14), lati=18)
    for i in range(2):
        k.Y(.14, .14, .045, ARGENTO2 if i else ARGENTO, (.31, .125 + i * .046, .13), lati=18)


@modello
def r_solido(k):
    _base(k, .7, .45, .12, '#1f3a6b')
    k.B(.14, .14, .08, ORO, (0, .18, 0), r=.02)
    _disco(k, (0, .62, 0), .42, ORO, ORO2)


@modello
def r_armatura(k):
    _base(k, .6, .45)
    k.Y(.04, .04, .5, LEGNO, (0, .33, 0), lati=8)
    for i in range(5):  # lamine della lorica segmentata
        k.Y(.23 + i * .012, .235 + i * .012, .085, ARGENTO if i % 2 == 0 else ARGENTO2, (0, .42 + i * .09, 0), lati=14, s=(1, 1, .75))
    k.Y(.29, .14, .14, ARGENTO, (0, .9, 0), lati=14, s=(1, 1, .75))
    for q in (-1, 1):
        for i in range(3):
            k.B(.2, .045, .34, ARGENTO if i % 2 else ARGENTO2, (q * (.26 + i * .045), .93 - i * .055, 0), (0, 0, -q * .42), r=.02)
    for i in range(7):  # pteruges
        k.B(.055, .18, .03, CUOIO, (-.21 + i * .07, .31, .17), r=.012)
        k.S(.018, ORO, (-.21 + i * .07, .24, .19), sub=1)
    k.B(.5, .06, .36, CUOIO, (0, .41, 0), r=.02)
    k.S(.13, BRONZO2, (0, 1.08, 0), (1, .82, 1))
    k.B(.3, .035, .1, BRONZO, (0, 1.03, -.13), (-.3, 0, 0), r=.012)
    k.metti(k.anello(.13, .04, arco=PI, lati=6, ris=14), ROSSO, (0, 1.13, 0))


@modello
def r_elmo(k):
    _base(k, .6, .5, .1)
    k.Y(.05, .05, .25, LEGNO, (0, .22, 0), lati=8)
    k.S(.3, BRONZO2, (0, .55, 0), (1, .95, 1.05), 3)
    k.B(.56, .08, .5, LEGNO2, (0, .33, 0), r=.03)
    k.metti(k.anello(.3, .028, ris=28), BRONZO, (0, .47, 0), (PI / 2, 0, 0))
    k.B(.46, .05, .2, BRONZO, (0, .45, -.32), (-.35, 0, 0), r=.02)
    for q in (-1, 1):
        k.B(.05, .24, .17, BRONZO, (q * .29, .34, .06), (0, 0, q * .16), r=.02)
    k.B(.05, .08, .1, ORO, (0, .84, 0), r=.012)
    for i in range(11):  # cimiero
        t = -1 + i * .2
        k.B(.07, .2 - abs(t) * .07, .07, ROSSO, (0, .96 - t * t * .14, t * .3), (t * .5, 0, 0), r=.02)


def _ali(k, y, col, col2, apertura=1.0):
    for q in (-1, 1):
        for i in range(6):
            a = .25 + i * .17
            lun = (.42 - abs(i - 3) * .04) * apertura
            x, yy = q * (.1 + math.cos(a) * lun * .5), y + math.sin(a) * lun * .5
            k.S(1, col if i % 2 else col2, (x, yy, -.02 - i * .004), (lun * .55, .045, .03), 1, rot=(0, 0, q * a))


@modello
def r_aquila(k):
    _base(k, .5, .4, .1)
    k.Y(.035, .03, .52, LEGNO, (0, .36, 0), lati=8)
    for y in (.3, .46):
        k.Y(.085, .085, .035, ORO, (0, y, 0), (PI / 2, 0, 0), lati=14)
    k.B(.34, .06, .12, ORO, (0, .63, 0), r=.02)
    k.S(.13, ORO, (0, .82, 0), (.85, 1.25, .85))
    _ali(k, .86, ORO, ORO2)
    k.S(.078, ORO2, (0, 1.03, .03))
    k.Y(.035, 0, .1, BRONZO2, (0, 1.02, .13), (PI / 2 + .35, 0, 0), lati=6)
    for q in (-1, 1):
        k.S(.014, NERO, (q * .042, 1.05, .09), sub=1)
        k.B(.035, .1, .05, ORO2, (q * .05, .7, .02), r=.012)


@modello
def r_lupa(k):
    """La Lupa Capitolina con Romolo e Remo."""
    _base(k, 1.2, .5, .1, PIETRA2)
    for x, dz in ((-.34, .11), (-.3, -.11), (.3, .11), (.34, -.11)):
        k.metti(k.segmento((x, .42, dz), (x + .02, .11, dz), .045, 8), BRONZO)
        k.S(.055, BRONZO, (x + .05, .12, dz), (1.2, .7, 1), 1)
    k.S(1, BRONZO, (-.02, .52, 0), (.42, .18, .15), 3)
    k.S(.2, BRONZO, (.27, .57, 0), (1, 1.05, .85), 3)
    k.metti(k.bezier((.33, .62, 0), (.44, .72, 0), (.46, .76, .02), (.48, .8, .04), .12, .09, 8, 8), BRONZO)
    k.S(.13, BRONZO, (.5, .84, .06), (1.05, .95, .95), 2)
    k.metti(k.bezier((.55, .83, .09), (.62, .8, .13), (.66, .79, .16), (.7, .78, .19), .075, .035, 8, 6), BRONZO)
    k.S(.033, NERO, (.71, .785, .2), sub=1)
    for dz in (-.05, .13):
        k.Y(.042, 0, .11, BRONZO, (.47, .97, dz), lati=6)
        k.S(.014, NERO, (.59, .87, dz * .8 + .05), sub=1)
    k.metti(k.bezier((-.4, .55, 0), (-.55, .55, 0), (-.56, .3, .02), (-.5, .24, .04), .06, .02, 6, 10), BRONZO)
    for i in range(6):
        k.S(.026, BRONZO2, (-.14 + (i % 3) * .11, .34, -.07 + (i // 3) * .14), sub=1)
    for x, q in ((-.14, 1), (.09, -1)):  # i gemelli
        k.S(.09, BRONZO2, (x, .21, .1), (.85, 1.1, .85), 2)
        k.S(.068, BRONZO2, (x + q * .03, .34, .12), sub=2)
        k.metti(k.segmento((x, .2, .12), (x + q * .13, .12, .2), .028, 6), BRONZO2)
        k.metti(k.segmento((x, .27, .13), (x + q * .06, .4, .08), .022, 6), BRONZO2)


@modello
def r_busto(k):
    """Ritratto in marmo: la testa giovane di Augusto."""
    k.Y(.19, .16, .07, PIETRA2, (0, .035, 0), lati=16)
    k.Y(.11, .09, .14, PIETRA, (0, .14, 0), lati=16)
    k.S(1, MARMO, (0, .34, 0), (.31, .17, .16), 3)
    k.metti(k.bezier((-.26, .42, .07), (-.06, .24, .2), (.08, .24, .2), (.24, .4, .09), .035, None, 6, 10), MARMO2)
    k.Y(.085, .075, .2, MARMO, (0, .52, 0), lati=14)
    k.S(.18, MARMO, (0, .76, 0), (.9, 1.08, .95), 3)
    k.S(.19, MARMO2, (0, .82, -.035), (.95, .95, .98), 3)
    for i in range(7):  # la frangia a ciocche
        x = -.12 + i * .04
        k.S(.033, MARMO2, (x, .88 + .012 * (i % 2), .135 - abs(x) * .28), (.8, 1.2, .7), 1)
    k.metti(k.segmento((0, .8, .165), (0, .73, .2), .022, 6), MARMO)
    for q in (-1, 1):
        k.S(.024, MARMO2, (q * .058, .785, .152), (1.25, .7, .7), 1)
        k.B(.07, .018, .025, MARMO2, (q * .058, .825, .155), (0, 0, -q * .12), r=.006)
        k.S(.035, MARMO, (q * .165, .75, 0), (.55, 1.1, .8), 1)
    k.B(.07, .016, .02, MARMO2, (0, .685, .158), r=.006)


@modello
def r_pugnale(k):
    _base(k, .9, .42, .1, '#7f1d1d')
    k.B(.12, .06, .1, LEGNO2, (0, .12, 0), r=.015)
    k.B(.13, .5, .045, ARGENTO, (0, .42, 0), r=.014)
    k.Y(.092, 0, .2, ARGENTO, (0, .14, 0), (PI, 0, 0), lati=4, s=(1, 1, .34))
    k.B(.025, .5, .055, ARGENTO2, (0, .42, 0), r=.006)
    k.B(.28, .07, .11, ORO, (0, .7, 0), r=.025)
    k.Y(.045, .045, .2, CUOIO, (0, .83, 0), lati=8)
    for i in range(3):
        k.metti(k.anello(.047, .012, ris=12), ORO, (0, .77 + i * .06, 0), (PI / 2, 0, 0))
    k.S(.075, ORO, (0, .98, 0), (1, .75, .8))


@modello
def r_gladi(k):
    _base(k, .7, .42, .1)
    for q in (-1, 1):
        a = q * .5
        dx, dy = -math.sin(a), math.cos(a)

        def p(t, z=q * .04):
            return (dx * t, .55 + dy * t, z)
        k.B(.11, .6, .04, ARGENTO, p(.02), (0, 0, a), r=.012)
        k.Y(.078, 0, .16, ARGENTO, p(.4), (0, 0, a), lati=4, s=(1, 1, .34))
        k.B(.25, .065, .1, BRONZO2, p(-.31), (0, 0, a), r=.02)
        k.Y(.04, .04, .16, LEGNO2, p(-.42), (0, 0, a), lati=8)
        k.S(.06, BRONZO2, p(-.53), sub=2)


@modello
def r_scudo(k):
    """Lo scutum rettangolare con umbone e fulmini."""
    _base(k, .7, .4, .08)
    for i in range(7):
        t = (i - 3) / 3
        k.B(.11, .9, .05, ROSSO, (t * .29, .55, .05 - t * t * .14), (0, t * .48, 0), r=.014)
        for y in (.11, .99):
            k.B(.11, .035, .065, ORO, (t * .29, y, .05 - t * t * .14), (0, t * .48, 0), r=.008)
    k.B(.2, .24, .05, BRONZO, (0, .55, .09), r=.03)
    k.S(.09, ORO, (0, .55, .12), (1, 1, .7))
    for qx in (-1, 1):
        for qy in (-1, 1):
            k.metti(k.segmento((qx * .05, .55 + qy * .12, .1), (qx * .19, .55 + qy * .31, .055), .016, 4), ORO2)
        k.metti(k.segmento((qx * .1, .55, .1), (qx * .26, .55, .0), .014, 4), ORO2)


@modello
def r_tridente(k):
    _base(k, .6, .42, .12, '#1f3a6b')
    k.Y(.032, .032, .55, LEGNO, (0, .39, 0), lati=8)
    k.B(.44, .06, .06, BRONZO2, (0, .67, 0), r=.02)
    for x, h in ((-.19, .3), (0, .38), (.19, .3)):
        k.Y(.025, .025, h, BRONZO2, (x, .68 + h / 2, 0), lati=8)
        k.Y(.055, 0, .12, BRONZO, (x, .73 + h, 0), lati=4, s=(1, 1, .5))
    k.metti(k.anello(.06, .016, ris=14), ORO, (0, .58, 0), (PI / 2, 0, 0))


@modello
def r_bilancia(k):
    _base(k, .95, .42, .08)
    k.Y(.14, .05, .1, BRONZO, (0, .13, 0), lati=14)
    k.Y(.03, .025, .72, BRONZO2, (0, .52, 0), lati=8)
    k.B(.86, .035, .04, BRONZO2, (0, .88, 0), r=.012)
    k.S(.055, ORO, (0, .92, 0))
    for q in (-1, 1):
        x = q * .4
        for dx, dz in ((-.13, 0), (.07, .11), (.07, -.11)):
            k.metti(k.segmento((x, .87, 0), (x + dx, .46, dz), .007, 4), FERRO)
        k.Y(.08, .17, .06, BRONZO, (x, .44, 0), lati=16)
    for i in range(3):
        k.S(.04, ARGENTO2, (-.44 + i * .045, .49 + (i == 1) * .03, 0), sub=1)


@modello
def r_tavoletta(k):
    """Dittico di tavolette cerate con lo stilo."""
    _base(k, .95, .5, .08, PIETRA2)
    for q in (-1, 1):
        x = q * .22
        k.B(.4, .56, .05, LEGNO, (x, .4, -.04), (-.22, -q * .28, 0), r=.014)
        k.B(.31, .46, .02, '#3a2414', (x, .405, -.006), (-.22, -q * .28, 0), r=.006)
        for i in range(6):
            k.B(.24 - (i % 3) * .035, .013, .008, '#c9a06a', (x - (i % 3) * .012, .55 - i * .055, -.026 + i * .012), (-.22, -q * .28, 0))
    k.metti(k.segmento((-.3, .11, .2), (.22, .11, .14), .016, 8), BRONZO2)
    k.Y(.018, 0, .07, BRONZO2, (.255, .11, .136), (0, 0, -PI / 2), lati=6)


@modello
def r_rotolo(k):
    _base(k, 1.0, .5, .08, LEGNO2)
    k.B(.56, .018, .38, '#f6ecd2', (0, .1, .02), r=.004)
    for q in (-1, 1):
        k.Y(.075, .075, .42, '#e9dcc0', (q * .33, .155, .02), (PI / 2, 0, 0), lati=14)
        for dz in (-.23, .27):
            k.S(.04, ORO, (q * .33, .155, dz), sub=1)
    for i in range(7):
        k.B(.19, .006, .016, NERO, (-.13, .114, -.11 + i * .046))
        k.B(.19 - (i % 2) * .05, .006, .016, NERO, (.13 - (i % 2) * .025, .114, -.11 + i * .046))
    k.Y(.07, .07, .34, '#e9dcc0', (.02, .45, -.18), (0, 0, PI / 2), lati=14)
    k.B(.09, .15, .015, ROSSO, (.02, .36, -.11), r=.004)
    for q in (-1, 1):
        k.B(.035, .3, .035, LEGNO, (.02 + q * .19, .23, -.18), r=.008)


@modello
def r_calendario(k):
    """Un calendario inciso su pietra, con il foro per il chiodo del giorno."""
    _base(k, .95, .42, .1, PIETRA2)
    k.B(.8, .8, .1, MARMO2, (0, .52, 0), r=.025)
    k.B(.86, .08, .13, MARMO, (0, .95, 0), r=.02)
    for c in range(6):
        x = -.31 + c * .124
        k.B(.085, .05, .02, ROSSO, (x, .83, .055), r=.006)
        for r in range(9):
            k.S(.017, FERRO, (x - .025, .74 - r * .063, .05), (1, 1, .5), 1)
            k.B(.045, .012, .012, PIETRA2, (x + .02, .74 - r * .063, .052))
    k.S(.035, ORO, (-.087, .551, .075), sub=1)


@modello
def r_colosseo(k):
    _base(k, 1.1, .85, .08, LEGNO2)

    def giro(n, rx, rz, y, h, col, pieno=lambda a: True):
        for i in range(n):
            a = i * 2 * PI / n
            if pieno(a):
                k.B(.052, h, .07, col, (math.cos(a) * rx, y, math.sin(a) * rz), (0, -a + PI / 2, 0), r=.008)
    alto = lambda a: not (0.2 < a < 2.2)  # il lato crollato
    for liv in range(3):
        y = .14 + liv * .15
        pieno = (lambda a: True) if liv < 2 else alto
        giro(30, .47, .35, y, .11, '#d9cbb0', pieno)
        giro(60, .47, .35, y + .07, .035, '#c9b99a', pieno)
    giro(40, .47, .35, .58, .1, '#d9cbb0', alto)
    giro(26, .34, .24, .16, .14, '#c9b99a')
    giro(20, .25, .17, .12, .08, '#b9aa88')
    k.metti(k.cono(.2, .2, .03, 20), '#e7c98a', (0, .095, 0), s=(1, 1, .68))


@modello
def r_alloro(k):
    _base(k, .7, .45, .1, ROSSO)
    k.B(.1, .1, .08, ORO, (0, .14, 0), r=.02)
    k.metti(k.anello(.34, .024, arco=PI * 1.7, lati=6, ris=30), LEGNO, (0, .56, 0), (0, 0, -PI * .35))
    for i in range(26):
        a = -PI * .35 + i * PI * 1.7 / 25
        for q, r in ((1, .39), (-1, .29)):
            k.S(1, FOGLIA if (i + q) % 3 else FOGLIA2, (math.cos(a) * r, .56 + math.sin(a) * r, .02 * q),
                (.035, .085, .02), 1, rot=(0, 0, a - q * .5 * (1 if math.cos(a) > 0 else -1)))
    for q in (-1, 1):
        k.B(.06, .24, .025, ROSSO, (q * .08, .2 + .03, .06), (0, 0, q * .45), r=.008)
    k.S(.04, ORO, (0, .24, .08))


@modello
def r_acquedotto(k):
    _base(k, 1.15, .42, .08, '#8cb066')

    def ordine(x0, n, passo, y, h, rg):
        for i in range(n + 1):
            k.B(.07, h, .2, '#d9cbb0', (x0 + i * passo, y + h / 2, 0), r=.01)
        for i in range(n):
            x = x0 + (i + .5) * passo
            k.metti(k.anello(rg, .035, arco=PI, lati=4, ris=12), '#c9b99a', (x, y + h, .08))
            k.metti(k.anello(rg, .035, arco=PI, lati=4, ris=12), '#c9b99a', (x, y + h, -.08))
        k.B(n * passo + .1, .075, .24, '#d9cbb0', (x0 + n * passo / 2, y + h + rg + .045, 0), r=.01)
    ordine(-.51, 4, .255, .08, .2, .125)
    ordine(-.51, 8, .1275, .5, .08, .06)
    k.B(1.1, .03, .1, '#4f9fd9', (0, .75, 0), r=.006)
    for q in (-1, 1):
        k.B(1.12, .06, .045, '#b9aa88', (0, .76, q * .085), r=.008)


@modello
def r_elefante(k):
    """L'elefante da guerra con la torretta."""
    _base(k, 1.05, .55, .08, '#8cb066')
    g, g2 = '#8a8174', '#7d7468'
    for x in (-.24, .18):
        for z in (-.11, .11):
            k.Y(.07, .06, .3, g2, (x, .23, z), lati=10)
    k.S(1, g, (-.04, .52, 0), (.34, .24, .2), 3)
    k.S(.17, g, (.32, .62, .02), (.95, 1, .95), 3)
    k.metti(k.bezier((.43, .6, .03), (.56, .52, .05), (.46, .24, .09), (.6, .22, .11), .075, .032, 8, 14), g)
    for q in (-1, 1):
        k.S(1, g2, (.26, .62, q * .17), (.1, .15, .035), 2, rot=(0, q * .4, 0))
        k.metti(k.bezier((.42, .52, q * .08), (.52, .44, q * .11), (.58, .46, q * .13), (.62, .54, q * .13), .027, .006, 6, 8), '#fff8e8')
        k.S(.018, NERO, (.43, .68, q * .12), sub=1)
    k.metti(k.bezier((-.37, .55, 0), (-.46, .5, 0), (-.46, .38, 0), (-.44, .32, 0), .02, None, 6, 8), g2)
    k.B(.4, .03, .43, ROSSO, (-.06, .74, 0), r=.01)
    k.B(.28, .15, .28, LEGNO, (-.06, .84, 0), r=.02)
    for x in (-.17, -.06, .05):
        for z in (-.12, .12):
            k.B(.06, .06, .05, LEGNO2, (x, .94, z), r=.008)
    k.S(.05, '#d9b98a', (-.06, .99, 0))
    k.S(.055, BRONZO2, (-.06, 1.02, 0), (1, .6, 1))


@modello
def r_fichi(k):
    _base(k, .8, .55, .06, PIETRA2)
    k.Y(.22, .34, .26, '#c9a24a', (0, .19, 0), lati=18)
    for y, r in ((.12, .25), (.2, .29), (.31, .345)):
        k.metti(k.anello(r, .022, ris=26), '#b08a45', (0, y, 0), (PI / 2, 0, 0))
    k.metti(k.bezier((-.31, .32, 0), (-.3, .9, 0), (.3, .9, 0), (.31, .32, 0), .028, None, 6, 20), '#b08a45')
    posti = [(math.cos(i * 1.05) * .19, .35, math.sin(i * 1.05) * .19) for i in range(6)] + \
            [(math.cos(i * 1.57 + .5) * .1, .44, math.sin(i * 1.57 + .5) * .1) for i in range(4)] + [(0, .53, 0)]
    for i, (x, y, z) in enumerate(posti):
        col = '#5b2a5e' if i % 3 else '#6f8a3a'
        k.S(.095, col, (x, y, z), (1, .92, 1))
        k.Y(.038, .008, .09, col, (x, y + .1, z), lati=8)
        k.Y(.01, .01, .05, LEGNO, (x, y + .16, z), lati=5)
    for q in (-1, 1):
        k.S(1, FOGLIA, (q * .27, .36, .14), (.13, .016, .08), 1, rot=(.3, q * .7, q * .25))


@modello
def r_catene(k):
    _base(k, .9, .52, .1, PIETRA2)

    def maglia(p, rot):
        k.metti(k.anello(.072, .021, lati=6, ris=14), '#3a3a44', p, rot)
    for x in (-.29, .29):  # i ceppi
        k.metti(k.anello(.14, .038, lati=6, ris=22), FERRO, (x, .27, .05))
        k.B(.09, .06, .09, '#5a2a12', (x, .42, .05), r=.015)
    for i in range(7):
        t = i / 6
        x = -.29 + .58 * t
        y = .44 - math.sin(t * PI) * .28
        maglia((x, y, .05), (0, 0, t * 2 - 1) if i % 2 == 0 else (PI / 2, 0, t - .5))
    for i in range(3):
        maglia((-.29, .5 + i * .1, -.02 * i), (0, PI / 2 if i % 2 else 0, 0))
    k.metti(k.anello(.09, .025, ris=16), FERRO, (-.29, .83, -.06))


@modello
def r_rostro(k):
    """Il rostro di bronzo di una nave."""
    _base(k, .8, .5, .1)
    k.B(.1, .3, .1, LEGNO2, (-.12, .24, 0), r=.02)
    k.Y(.2, .17, .3, BRONZO, (-.24, .54, 0), (0, 0, -PI / 2), lati=10, s=(1, 1, .8))
    for i, y in enumerate((.66, .54, .42)):  # tre lame a tridente
        lung = .5 + (i == 1) * .12
        k.B(lung, .05, .1, BRONZO2, (-.1 + lung / 2, y, 0), r=.014)
        k.Y(.06, 0, .14, BRONZO2, (-.1 + lung + .06, y, 0), (0, 0, -PI / 2), lati=4, s=(1, 1, .7))
    k.B(.08, .34, .14, BRONZO, (.06, .54, 0), r=.02)
    for y in (.43, .65):
        k.S(.03, ORO, (-.24, y, .15), sub=1)


@modello
def r_citta(k):
    """Plastico di una citta' romana: cardo, decumano, foro e tempio."""
    _base(k, 1.15, .9, .07, '#8cb066')
    k.B(1.02, .02, .11, '#cfc6b3', (0, .08, 0))
    k.B(.11, .022, .8, '#cfc6b3', (0, .081, 0))
    k.B(.34, .024, .28, '#e6dcc6', (0, .082, 0))

    def casa(x, z, w, h, d):
        k.B(w, h, d, '#e8dfcc', (x, .07 + h / 2, z), r=.006)
        k.Y(max(w, d) * .72, 0, .07, '#b5502e', (x, .105 + h, z), (0, PI / 4, 0), lati=4, s=(w / max(w, d), 1, d / max(w, d)))
    for i, (x, z) in enumerate(((-.42, -.3), (-.24, -.3), (-.42, -.16), (-.25, -.16), (.24, -.3), (.42, -.3), (.42, -.16),
                                (-.42, .18), (-.25, .18), (-.42, .32), (-.22, .32), (.24, .3), (.43, .3), (.43, .17))):
        casa(x, z, .13, .07 + (i * 7 % 3) * .03, .1)
    k.B(.2, .05, .15, MARMO2, (.01, .11, -.3), r=.006)
    for i in range(4):
        k.Y(.014, .012, .14, MARMO, (-.06 + i * .047, .2, -.24), lati=8)
    k.B(.18, .11, .08, MARMO, (.01, .18, -.33), r=.006)
    k.Y(.15, 0, .09, '#b5502e', (.01, .315, -.29), (0, PI / 4, 0), lati=4, s=(1, 1, .7))
    k.metti(k.anello(.09, .032, lati=6, ris=18), '#d9cbb0', (.3, .12, .12), (PI / 2, 0, 0))


@modello
def r_forte(k):
    """Plastico di un forte: palizzata, torri, porte e tende."""
    _base(k, 1.15, .95, .07, '#8cb066')
    for i in range(15):
        x = -.49 + i * .07
        if abs(x) > .09:
            k.Y(.028, .018, .17, LEGNO, (x, .15, .37), lati=6)
        k.Y(.028, .018, .17, LEGNO, (x, .15, -.37), lati=6)
    for i in range(1, 11):
        z = -.37 + i * .067
        for x in (-.49, .49):
            k.Y(.028, .018, .17, LEGNO, (x, .15, z), lati=6)
    for x, z in ((-.49, -.37), (.49, -.37), (-.49, .37), (.49, .37), (-.12, .37), (.12, .37)):
        k.B(.11, .24, .11, LEGNO2, (x, .19, z), r=.01)
        k.Y(.11, 0, .1, '#b5502e', (x, .37, z), (0, PI / 4, 0), lati=4)
    for x in (-.3, -.13, .13, .3):
        for z in (-.2, .12):
            k.Y(.08, 0, .1, '#e9dcc0', (x, .12, z), (0, PI / 4, 0), lati=4, s=(1, 1, 1.25))
    k.B(.16, .13, .14, '#e8dfcc', (0, .135, -.06), r=.008)
    k.Y(.13, 0, .08, ROSSO, (0, .24, -.06), (0, PI / 4, 0), lati=4)


@modello
def r_mura(k):
    """Un tratto di mura con la porta e la torre."""
    _base(k, 1.15, .5, .07, '#8cb066')
    for x0, x1 in ((-.55, -.3), (.12, .55)):
        k.B(x1 - x0, .36, .15, '#c9785a', ((x0 + x1) / 2, .25, 0), r=.01)
    k.B(.42, .14, .15, '#c9785a', (-.09, .36, 0), r=.01)
    k.metti(k.anello(.12, .032, arco=PI, lati=4, ris=14), MARMO2, (-.09, .2, .08))
    k.B(1.1, .035, .18, '#d9cbb0', (0, .445, 0), r=.008)
    for i in range(12):
        k.B(.055, .065, .045, '#c9785a', (-.52 + i * .094, .495, .06), r=.006)
    for x in (-.34, .2):
        k.B(.19, .62, .22, '#b5502e', (x, .38, 0), r=.014)
        k.B(.23, .04, .26, '#d9cbb0', (x, .7, 0), r=.008)
        for y in (.47, .58):
            k.B(.035, .06, .012, NERO, (x, y, .112))
        k.Y(.17, 0, .13, COCCIO2, (x, .78, 0), (0, PI / 4, 0), lati=4)


@modello
def r_ferri(k):
    """Gli strumenti del chirurgo su un panno."""
    _base(k, 1.0, .65, .08, LEGNO)
    k.B(.86, .02, .54, '#f7f7f2', (0, .09, 0), r=.004)
    y = .125
    for i, x in enumerate((-.33, -.19)):  # bisturi
        k.metti(k.segmento((x, y, .2), (x, y, -.06), .018, 6), BRONZO2)
        k.S(1, ARGENTO, (x, y, -.14), (.03 + i * .01, .008, .09), 2)
    for q in (-1, 1):  # pinza
        k.metti(k.bezier((-.04, y, .2), (-.04 + q * .07, y, .08), (-.04 + q * .06, y, -.08), (-.04 + q * .014, y, -.21), .014, .008, 6, 10), BRONZO)
    for q in (-1, 1):  # forbici
        k.metti(k.segmento((.13 - q * .06, y + q * .006, .12), (.13 + q * .045, y + q * .006, -.21), .013, 6), ARGENTO2)
        k.metti(k.anello(.04, .012, ris=12), ARGENTO2, (.13 - q * .07, y, .16), (PI / 2, 0, 0))
    k.metti(k.segmento((.29, y, .2), (.29, y, -.16), .012, 6), BRONZO2)
    k.S(.035, BRONZO2, (.29, y, -.19), (1, .4, 1.5), 1)
    k.Y(.05, .05, .2, '#4f9fd9', (.39, .19, -.12), lati=10)
    k.Y(.025, .025, .06, LEGNO2, (.39, .32, -.12), lati=8)


@modello
def r_basilica(k):
    """Modellino di una basilica paleocristiana."""
    _base(k, .95, .9, .07, PIETRA2)
    k.B(.34, .36, .66, '#e8dfcc', (0, .25, .02), r=.008)
    for q in (-1, 1):
        k.B(.16, .2, .66, '#e8dfcc', (q * .25, .17, .02), r=.008)
        k.B(.2, .025, .68, '#b5502e', (q * .255, .3, .02), (0, 0, -q * .42), r=.006)
        k.B(.235, .03, .7, '#b5502e', (q * .093, .485, .02), (0, 0, -q * .55), r=.006)
        for i in range(5):
            k.B(.012, .07, .045, FERRO, (q * .172, .36, -.2 + i * .11))
    k.B(.2, .09, .66, '#e8dfcc', (0, .46, .019), r=.008)
    k.Y(.19, .19, .3, '#e8dfcc', (0, .22, -.31), lati=14)
    k.Y(.21, 0, .12, '#b5502e', (0, .43, -.31), lati=14)
    k.metti(k.anello(.06, .016, arco=PI, lati=4, ris=12), '#c9785a', (0, .2, .356))
    k.B(.12, .13, .012, LEGNO2, (0, .135, .354))
    k.S(.04, '#4f9fd9', (0, .37, .355), (1, 1, .3), 1)


@modello
def r_lastra(k):
    """Il sostegno inclinato dei mosaici (il disegno lo mette il gioco)."""
    _base(k, 1.0, .5, .08, LEGNO2)
    k.B(.9, .8, .07, PIETRA2, (0, .5, -.06), (-.2, 0, 0), r=.016)
    k.B(.1, .5, .05, LEGNO, (0, .3, -.17), (.24, 0, 0), r=.012)


@modello
def r_fasci(k):
    """Il fascio littorio: verghe legate con le cinghie rosse e la scure."""
    _base(k, .6, .42, .1)
    for i in range(7):
        a = i * 2 * PI / 7
        k.Y(.032, .032, .84, LEGNO if i % 2 else '#a9733a', (math.cos(a) * .065, .52, math.sin(a) * .065), lati=8)
    k.Y(.032, .032, .94, LEGNO, (0, .57, 0), lati=8)
    for y in (.24, .52, .8):
        k.metti(k.anello(.105, .022, ris=18), ROSSO, (0, y, 0), (PI / 2, 0, 0))
    k.B(.22, .1, .05, ARGENTO2, (.17, .72, .05), r=.012)
    k.B(.09, .3, .04, ARGENTO, (.28, .72, .05), r=.014)
