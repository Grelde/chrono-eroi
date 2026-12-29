"""Le fonti di luce vere del museo (practical lighting): torce, bracieri, lampade, lampioni, faretti.

Quelle a parete partono dalla faccia del muro e sporgono verso +z (il gioco le gira).
'!rrggbb' = parte che brilla; dove il gioco mette la luce vera e' scritto in world3d.js.
"""
from piante_arredi import modello, PI

FERRO, OTTONE, LEGNO = '#3a3a42', '#c9a15a', '#6b4a24'
FIAMMA, CUORE, CALDA = '!ff8a1f', '!ffd966', '!fff0c8'


def _fiamma(k, x, y, z, s=1.0):
    k.Y(.13 * s, .0, .36 * s, FIAMMA, (x, y + .18 * s, z), lati=7)
    k.Y(.07 * s, .0, .24 * s, CUORE, (x + .02 * s, y + .14 * s, z + .05 * s), lati=6)
    k.S(.11 * s, FIAMMA, (x, y + .04 * s, z), (1, .8, 1), 1)


@modello
def torcia(k):
    k.B(.2, .34, .06, FERRO, (0, -.12, .03))
    k.metti(k.segmento((0, -.18, .05), (0, -.02, .26), .035, 6), FERRO)
    k.metti(k.segmento((0, -.3, .2), (0, .14, .3), .06, 8), LEGNO)
    k.Y(.07, .13, .14, FERRO, (0, .2, .31), lati=8)
    k.metti(k.anello(.125, .022, ris=12), OTTONE, (0, .27, .31), (PI / 2, 0, 0))
    _fiamma(k, 0, .26, .31)


@modello
def braciere(k):
    for a in range(3):
        import math
        c, s = math.cos(a * 2 * PI / 3), math.sin(a * 2 * PI / 3)
        k.metti(k.segmento((c * .42, 0, s * .42), (c * .12, .85, s * .12), .045, 6), FERRO)
        k.S(.075, OTTONE, (c * .42, .05, s * .42), (1, .7, 1), 1)
    k.metti(k.anello(.22, .025, ris=14), OTTONE, (0, .5, 0), (PI / 2, 0, 0))
    k.Y(.16, .42, .28, '#a8702c', (0, .98, 0), lati=12)
    k.metti(k.anello(.42, .045, ris=20), OTTONE, (0, 1.12, 0), (PI / 2, 0, 0))
    k.Y(.37, .37, .04, '#5a2a12', (0, 1.11, 0), lati=12)
    _fiamma(k, 0, 1.13, 0, 1.5)
    _fiamma(k, -.18, 1.1, .08, .9)
    _fiamma(k, .16, 1.1, -.12, 1.0)


@modello
def lampada_quadro(k):
    k.B(.3, .12, .05, OTTONE, (0, .06, .025))
    k.metti(k.bezier((0, .06, .04), (0, .2, .1), (0, .18, .26), (0, .06, .28), .022, None, 6, 10), OTTONE)
    k.metti(k.segmento((-.36, .04, .28), (.36, .04, .28), .06, 10), OTTONE)
    k.B(.64, .025, .055, CALDA, (0, -.022, .29))


@modello
def applique(k):
    k.B(.24, .5, .06, OTTONE, (0, 0, .03))
    k.metti(k.bezier((0, -.14, .05), (0, -.24, .2), (0, -.16, .3), (0, -.02, .28), .028, None, 6, 10), OTTONE)
    k.Y(.11, .06, .06, OTTONE, (0, .01, .28), lati=10)
    k.Y(.13, .2, .3, CALDA, (0, .2, .28), lati=12)
    k.metti(k.anello(.2, .018, ris=18), OTTONE, (0, .35, .28), (PI / 2, 0, 0))


@modello
def candelabro(k):
    k.Y(.34, .26, .1, FERRO, (0, .05, 0), lati=14)
    k.Y(.055, .04, 2.1, OTTONE, (0, 1.1, 0), lati=8)
    for y in (.2, 1.2):
        k.S(.085, OTTONE, (0, y, 0), (1, .7, 1), 1)
    k.Y(.1, .16, .1, OTTONE, (0, 2.16, 0), lati=12)
    k.Y(.19, .27, .4, CALDA, (0, 2.42, 0), lati=12)
    k.metti(k.anello(.27, .022, ris=20), OTTONE, (0, 2.62, 0), (PI / 2, 0, 0))
    k.metti(k.anello(.19, .022, ris=20), OTTONE, (0, 2.22, 0), (PI / 2, 0, 0))


@modello
def lampione(k):
    k.Y(.28, .16, .34, FERRO, (0, .17, 0), lati=10)
    k.Y(.085, .065, 2.9, FERRO, (0, 1.75, 0), lati=8)
    k.metti(k.anello(.11, .03, ris=12), OTTONE, (0, .5, 0), (PI / 2, 0, 0))
    k.metti(k.anello(.1, .03, ris=12), OTTONE, (0, 2.95, 0), (PI / 2, 0, 0))
    k.Y(.16, .26, .1, FERRO, (0, 3.25, 0), lati=8)
    k.Y(.2, .27, .46, CALDA, (0, 3.52, 0), lati=8)
    for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        k.metti(k.segmento((a * .22, 3.28, b * .22), (a * .29, 3.76, b * .29), .018, 5), FERRO)
    k.Y(.38, .08, .22, FERRO, (0, 3.86, 0), lati=8)
    k.S(.07, OTTONE, (0, 4.02, 0), sub=1)


@modello
def lanterna(k):
    k.B(.14, .3, .05, FERRO, (0, .34, .025))
    k.metti(k.segmento((0, .42, .04), (0, .42, .34), .025, 6), FERRO)
    k.Y(.22, .05, .16, FERRO, (0, .28, .34), lati=8)
    k.Y(.13, .17, .34, CALDA, (0, .03, .34), lati=8)
    for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        k.metti(k.segmento((a * .14, -.15, .34 + b * .14), (a * .18, .21, .34 + b * .18), .014, 5), FERRO)
    k.Y(.1, .15, .07, FERRO, (0, -.17, .34), lati=8)


@modello
def faretto(k):
    """Faretto a terra puntato verso -z (l'allestimento), inclinato in su."""
    k.B(.34, .08, .3, FERRO, (0, .04, 0))
    for x in (-.17, .17):
        k.B(.03, .22, .06, FERRO, (x, .17, 0))
    k.Y(.13, .17, .3, FERRO, (0, .25, -.02), (-.85, 0, 0), lati=12)
    k.Y(.14, .14, .025, CALDA, (0, .35, -.13), (-.85, 0, 0), lati=12)


@modello
def luce_teca(k):
    """Striscia LED sotto il coperchio delle vetrine, lunga 1 lungo x."""
    k.B(1.0, .05, .14, OTTONE, (0, .025, 0))
    k.B(.96, .02, .09, CALDA, (0, -.008, 0))
