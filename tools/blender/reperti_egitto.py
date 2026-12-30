"""I reperti dell'ala egizia. Stesse regole di reperti.py; i nomi cominciano per 'e_'."""
import math
from piante_arredi import modello, PI
from reperti import (_base, _disco, MARMO, MARMO2, BRONZO, BRONZO2, ORO, ORO2, ARGENTO, ARGENTO2, COCCIO, COCCIO2,
                     PIETRA, PIETRA2, LEGNO, LEGNO2, CUOIO, NERO, FERRO, ROSSO, BIANCO, FOGLIA, FOGLIA2)

LAPIS, TURCHESE, VERDE = '#1f3a6b', '#2a9d8f', '#2f7d32'
CALCARE, SABBIA, GRANITO = '#e6d3a8', '#d8c28a', '#3a3a44'
NILO, PELLE, LINO = '#4f9fd9', '#c9785a', '#f6ecd2'


def _asse(k, a, b, r, col, lati=8):
    k.metti(k.segmento(a, b, r, lati), col)


@modello
def e_sarcofago(k):
    _base(k, .75, .55, .09, GRANITO)
    k.S(1, ORO, (0, .6, 0), (.25, .5, .15), 3)
    k.S(.16, ORO, (0, .99, .04), (1, 1.05, .9))
    for q in (-1, 1):  # il nemes a righe
        for i in range(5):
            k.B(.085, .04, .12, LAPIS if i % 2 else ORO2, (q * (.14 + i * .012), 1.02 - i * .065, .03), (0, 0, q * .25), r=.012)
        _asse(k, (q * .17, .72, .13), (-q * .08, .62, .17), .028, ORO2)
        k.S(.022, NERO, (q * .055, 1.01, .175), (1.6, .8, .6), 1)
    k.B(.03, .14, .03, LAPIS, (0, .83, .16), r=.008)
    for i, y in enumerate((.55, .46, .37, .28)):
        k.B(.36 - i * .035, .025, .02, LAPIS if i % 2 == 0 else TURCHESE, (0, y, .148 - i * .006), r=.006)
    k.B(.05, .36, .02, TURCHESE, (0, .34, .15), r=.006)


@modello
def e_papiro(k):
    _base(k, 1.0, .5, .08, LEGNO2)
    k.B(.6, .016, .4, SABBIA, (0, .1, .02), r=.003)
    for q in (-1, 1):
        k.Y(.07, .07, .46, '#c9b48a', (q * .34, .15, .02), (PI / 2, 0, 0), lati=14)
    for i in range(6):
        for j in range(5):
            x, z = -.24 + j * .11 + (i % 2) * .02, -.13 + i * .055
            k.B(.03 + (i + j) % 3 * .018, .006, .02, ROSSO if i == 0 else NERO, (x, .112, z), (0, (i * j) % 3 * .5, 0))


@modello
def e_scarabeo(k):
    _base(k, .7, .55, .14, ORO)
    k.S(1, TURCHESE, (0, .26, .03), (.24, .15, .29), 3)
    k.S(.13, LAPIS, (0, .27, -.25), (1.25, .8, .8))
    k.B(.015, .02, .4, LAPIS, (0, .41, .06), r=.004)
    k.B(.34, .02, .02, ORO2, (0, .39, -.11), r=.004)
    for q in (-1, 1):
        for z, dz in ((-.18, -.12), (.02, .0), (.18, .14)):
            _asse(k, (q * .19, .24, z), (q * .33, .2, z + dz * .5), .022, LAPIS)
            _asse(k, (q * .33, .2, z + dz * .5), (q * .36, .15, z + dz), .016, LAPIS)
    k.S(.07, ORO2, (0, .26, -.36), sub=2)


def _gatto(k, col, y0, oro=True):
    k.S(1, col, (0, y0 + .24, -.05), (.17, .24, .19), 3)
    k.metti(k.bezier((0, y0 + .3, .02), (0, y0 + .45, .08), (0, y0 + .5, .08), (0, y0 + .58, .08), .12, .08, 10, 8), col)
    k.S(.13, col, (0, y0 + .66, .09), (1, .92, .95), 3)
    k.S(.055, col, (0, y0 + .63, .2), (1.1, .7, 1))
    k.S(.018, ORO2 if oro else NERO, (0, y0 + .645, .26), sub=1)
    for q in (-1, 1):
        k.Y(.055, 0, .15, col, (q * .075, y0 + .8, .07), (0, 0, -q * .22), lati=6)
        k.S(.022, '#f5c542', (q * .052, y0 + .69, .205), (1.2, .7, .6), 1)
        _asse(k, (q * .065, y0 + .34, .11), (q * .065, y0 + .03, .16), .038, col)
        k.S(.045, col, (q * .065, y0 + .03, .18), (1, .6, 1.4), 1)
        k.S(.11, col, (q * .11, y0 + .13, -.06), (.8, 1.1, 1.25))
    k.metti(k.bezier((0, y0 + .08, -.2), (.26, y0 + .03, -.24), (.3, y0 + .03, .1), (.14, y0 + .03, .2), .035, .022, 7, 12), col)
    if oro:
        k.metti(k.anello(.095, .02, ris=18), ORO, (0, y0 + .53, .08), (PI / 2, 0, 0))
        k.S(.028, TURCHESE, (0, y0 + .5, .18), sub=1)


@modello
def e_gatto(k):
    _base(k, .6, .6, .1, ORO)
    _gatto(k, '#2b2b2b', .1)


@modello
def e_canopi(k):
    """I quattro vasi canopi con le teste dei figli di Horus."""
    _base(k, 1.1, .42, .07, LEGNO2)
    for i, x in enumerate((-.39, -.13, .13, .39)):
        k.Y(.08, .115, .26, CALCARE, (x, .2, 0), lati=14)
        k.Y(.115, .07, .14, CALCARE, (x, .4, 0), lati=14)
        k.B(.012, .2, .012, NERO, (x, .24, .11))
        col = (PELLE, '#5a3a1a', '#2b2b2b', '#c9a24a')[i]
        for q in (-1, 1):
            k.B(.045, .11, .09, LAPIS, (x + q * .07, .51, -.005), (0, 0, q * .2), r=.012)
        k.S(.075, col, (x, .55, .01))
        if i == 1:  # babbuino
            k.S(.042, col, (x, .525, .08), (1, .8, 1.2))
        if i == 2:  # sciacallo
            k.Y(.035, .008, .1, col, (x, .535, .11), (PI / 2, 0, 0), lati=8)
            for q in (-1, 1):
                k.Y(.022, 0, .1, col, (x + q * .045, .65, 0), lati=5)
        if i == 3:  # falco
            k.Y(.022, 0, .06, ORO, (x, .54, .09), (PI / 2 + .4, 0, 0), lati=6)
        for q in (-1, 1):
            k.S(.011, NERO, (x + q * .028, .565, .08), sub=1)


@modello
def e_pesatura(k):
    """La bilancia del giudizio: il cuore su un piatto, la piuma di Maat sull'altro."""
    _base(k, 1.0, .45, .08, GRANITO)
    k.Y(.04, .03, .78, ORO, (0, .46, 0), lati=8)
    k.B(.88, .035, .04, ORO, (0, .84, 0), r=.012)
    k.S(.07, ORO2, (0, .92, 0))
    k.B(.03, .16, .02, BIANCO, (0, 1.02, 0), r=.008)
    for q in (-1, 1):
        x = q * .41
        for dx in (-.12, .12):
            _asse(k, (x, .83, 0), (x + dx, .42, 0), .007, BRONZO, 4)
        k.Y(.08, .16, .05, ORO, (x, .39, 0), lati=16)
    for q in (-1, 1):
        k.S(.06, '#b3222f', (-.41 + q * .038, .49, 0), sub=2)
    k.Y(.075, 0, .11, '#b3222f', (-.41, .445, 0), (PI, 0, 0), lati=8)
    _asse(k, (.41, .42, 0), (.43, .72, 0), .008, LEGNO)
    k.S(1, BIANCO, (.445, .6, 0), (.055, .16, .012), 2, rot=(0, 0, -.1))


@modello
def e_maschera(k):
    """La maschera d'oro di un faraone."""
    _base(k, .6, .4, .08, GRANITO)
    k.B(.46, .14, .14, ORO, (0, .15, .04), r=.04)
    for i in range(3):
        k.metti(k.anello(.17 - i * .035, .018, arco=PI, ris=20), (TURCHESE, LAPIS, ROSSO)[i], (0, .24, .12 + i * .004), (0, 0, PI))
    k.S(.2, ORO, (0, .54, .02), (.9, 1.1, .78), 3)
    k.S(.24, ORO, (0, .68, -.05), (1.05, .9, .7), 3)
    for q in (-1, 1):
        for i in range(8):
            k.B(.16 - (i > 5) * .02, .036, .1, LAPIS if i % 2 else ORO2, (q * (.2 + min(i, 4) * .018), .7 - i * .058, -.01), (0, 0, q * .1), r=.01)
        k.S(.03, BIANCO, (q * .068, .57, .17), (1.3, .65, .5))
        k.S(.014, NERO, (q * .068, .57, .19), sub=1)
        k.B(.09, .015, .02, LAPIS, (q * .072, .61, .172), (0, 0, -q * .08), r=.004)
    k.B(.3, .045, .04, ORO2, (0, .72, .13), r=.012)
    k.metti(k.bezier((0, .72, .15), (-.03, .8, .2), (.03, .84, .2), (0, .88, .17), .024, .012, 6, 10), LAPIS)
    k.S(.025, ORO, (0, .89, .17), sub=1)
    k.metti(k.segmento((0, .56, .17), (0, .49, .195), .02, 6), ORO)
    k.B(.09, .022, .025, ROSSO, (0, .44, .165), r=.008)
    k.Y(.025, .04, .17, LAPIS, (0, .28, .17), lati=8)


@modello
def e_corona(k):
    """La doppia corona: rossa del Basso Egitto e bianca dell'Alto."""
    _base(k, .65, .55, .1, GRANITO)
    k.Y(.25, .29, .32, '#b3222f', (0, .26, 0), lati=20)
    k.B(.28, .48, .07, '#b3222f', (0, .63, -.23), (-.08, 0, 0), r=.03)
    k.Y(.19, .09, .42, BIANCO, (0, .6, .02), lati=18)
    k.S(.1, BIANCO, (0, .86, .02), (1, 1.4, 1))
    k.S(.065, BIANCO, (0, 1.02, .02))
    k.metti(k.bezier((0, .42, .24), (0, .72, .3), (.06, .86, .46), (.02, .74, .5), .018, None, 6, 14), ORO)
    k.metti(k.anello(.29, .02, ris=28), ORO, (0, .13, 0), (PI / 2, 0, 0))
    k.S(.05, ORO, (0, .42, .28), (.8, 1.3, .7))


@modello
def e_taccuino(k):
    _base(k, .95, .55, .08, LEGNO)
    for q in (-1, 1):
        k.B(.38, .03, .46, CUOIO, (q * .2, .105, 0), (0, 0, q * .08), r=.01)
        k.B(.35, .03, .43, LINO, (q * .19, .13, 0), (0, 0, q * .08), r=.008)
    for i in range(5):
        k.B(.24 - i % 2 * .06, .006, .014, NERO, (-.19, .148 + .0, -.13 + i * .045), (0, 0, -.08))
    k.Y(.1, 0, .13, '#c9a06a', (.19, .2, -.02), (0, PI / 4, 0), lati=4, s=(1, 1, 1))
    k.B(.22, .006, .012, NERO, (.19, .148, .1), (0, 0, .08))
    _asse(k, (-.05, .16, .23), (.34, .17, .12), .016, LEGNO2)
    k.S(1, BIANCO, (-.14, .2, .26), (.13, .012, .045), 2, rot=(0, .28, -.25))
    k.Y(.055, .05, .1, '#2b2b2b', (.36, .13, -.2), lati=10)


def _scafo(k, y, lun, col, alt=.1):
    k.B(lun * .7, alt, .22, col, (0, y, 0), r=.04)
    for q in (-1, 1):
        k.metti(k.bezier((q * lun * .3, y, 0), (q * lun * .46, y, 0), (q * lun * .52, y + .08, 0), (q * lun * .52, y + .24, 0), .085, .02, 8, 10), col)


@modello
def e_barca(k):
    _base(k, .9, .45, .08, NILO)
    for x in (-.2, .2):
        k.B(.08, .14, .2, LEGNO2, (x, .15, 0), r=.015)
    _scafo(k, .29, 1.12, '#a9733a')
    for q in (-1, 1):
        k.S(.05, ORO, (q * .585, .55, 0), (1, 1.3, 1))
    k.B(.34, .19, .18, SABBIA, (-.04, .43, 0), r=.015)
    k.B(.4, .035, .23, ORO, (-.04, .54, 0), r=.012)
    for x in (.18, .28):
        for z in (-.07, .07):
            _asse(k, (x, .34, z), (x, .52, z), .012, LEGNO2)
        k.B(.04, .03, .18, LEGNO2, (x, .52, 0), r=.008)
    for i in range(5):
        x = -.34 + i * .1
        for q in (-1, 1):
            _asse(k, (x, .31, q * .11), (x - .08, .12, q * .26), .011, LEGNO, 5)


@modello
def e_rosetta(k):
    _base(k, .85, .45, .1, PIETRA2)
    k.B(.66, .78, .15, GRANITO, (0, .49, 0), r=.02)
    k.B(.4, .14, .15, GRANITO, (.1, .93, 0), (0, 0, -.1), r=.03)
    k.B(.2, .1, .15, GRANITO, (-.22, .9, 0), (0, 0, .5), r=.02)
    for fascia, (y0, righe, col) in enumerate(((.91, 4, MARMO2), (.67, 6, '#b9ae97'), (.36, 5, PIETRA))):
        for i in range(righe):
            y = y0 - i * .043
            x = -.27 if fascia else -.14
            j = 0
            while x < .24:
                w = .02 + (i * 7 + j * 5 + fascia) % 4 * .012
                k.B(w, .016 + (fascia == 0) * .01, .006, col, (x + w / 2, y, .078), r=.003)
                x += w + .016
                j += 1


def _collana(k, giri, pendente):
    for i, col in enumerate(giri):
        r = .34 - i * .055
        k.metti(k.anello(r, .026, arco=PI * 1.3, lati=6, ris=30), col, (0, .62, .05 + i * .006), (0, 0, PI * .85))
    for i in range(pendente):
        a = PI * .9 + i * PI * 1.2 / (pendente - 1)
        k.S(.025, ORO, (math.cos(a) * .39, .62 + math.sin(a) * .39, .06), (.7, 1.4, .7), 1)


@modello
def e_usekh(k):
    _base(k, .65, .4, .08, GRANITO)
    k.B(.5, .7, .06, LINO, (0, .48, -.03), r=.03)
    _collana(k, (TURCHESE, LAPIS, ORO, ROSSO, TURCHESE), 13)
    for q in (-1, 1):
        k.S(.06, ORO, (q * .3, .76, .06), (1, 1, .6))


@modello
def e_amuleti(k):
    _base(k, .65, .4, .08, GRANITO)
    k.B(.56, .72, .06, '#7f1d1d', (0, .49, -.03), r=.03)
    k.metti(k.anello(.27, .012, arco=PI * 1.25, ris=30), ORO, (0, .66, .02), (0, 0, PI * .875))
    for i, col in enumerate((TURCHESE, LAPIS, ORO, ROSSO, VERDE, TURCHESE, ORO)):
        a = PI * 1.0 + i * PI / 6
        x, y = math.cos(a) * .27, .66 + math.sin(a) * .27
        if i == 3:  # l'ankh
            k.metti(k.anello(.04, .016, ris=14), ORO, (x, y - .05, .04))
            k.B(.1, .03, .03, ORO, (x, y - .1, .04), r=.008)
            k.B(.032, .12, .03, ORO, (x, y - .165, .04), r=.008)
        else:
            k.S(.042, col, (x, y - .045, .04), (.8, 1.3, .6), 1 + i % 2)


@modello
def e_regolo(k):
    _base(k, 1.1, .4, .08, LEGNO2)
    for x in (-.38, .38):
        k.B(.07, .16, .14, GRANITO, (x, .15, 0), r=.015)
    k.B(1.08, .11, .09, '#c49a5c', (0, .29, 0), (-.25, 0, 0), r=.014)
    for i in range(29):
        k.B(.008, .075 if i % 7 == 0 else .042, .008, NERO, (-.5 + i * .0357, .3, .052), (-.25, 0, 0))


@modello
def e_blocco(k):
    _base(k, .95, .62, .06, SABBIA)
    k.metti(k.gobbe(k.scatola(.66, .46, .44, .03), .025, 9.0), CALCARE, (0, .29, 0), (0, .12, 0))
    for i in range(5):  # segni di cava in ocra rossa
        k.B(.022, .1 - i % 2 * .03, .012, '#b5502e', (-.18 + i * .07, .36, .232), (0, .12, .2))
    k.B(.2, .018, .012, '#b5502e', (.0, .22, .235), (0, .12, -.06))
    k.B(.13, .09, .12, LEGNO, (.3, .11, .24), (0, -.4, 0), r=.03)
    _asse(k, (.3, .12, .24), (.44, .13, .03), .018, LEGNO2)


@modello
def e_meketre(k):
    """Il modellino di legno: il magazzino con gli uomini che contano il grano."""
    _base(k, 1.1, .75, .07, '#a9733a')
    for z, x0, x1 in ((-.34, -.53, .53), ):
        k.B(x1 - x0, .32, .04, CALCARE, ((x0 + x1) / 2, .23, z), r=.008)
    for x in (-.53, .53):
        k.B(.04, .26, .7, CALCARE, (x, .2, 0), r=.008)
    for x in (-.3, -.04, .22):
        k.Y(.11, .1, .15, '#c9a06a', (x, .145, -.2), lati=14)
        k.Y(.09, 0, .07, '#d8b45a', (x, .255, -.2), lati=14)
    for i, (x, z) in enumerate(((-.3, .08), (-.06, .2), (.2, .05), (.38, .2))):
        k.Y(.045, .03, .14, BIANCO, (x, .14, z), lati=8)
        k.Y(.03, .042, .09, PELLE, (x, .255, z), lati=8)
        k.S(.045, PELLE, (x, .345, z))
        k.S(.048, NERO, (x, .362, z - .012), (1, .8, 1))
        _asse(k, (x - .04, .27, z), (x - .09, .2, z + .08), .012, PELLE, 5)
        if i % 2 == 0:
            k.S(.055, '#d8b45a', (x - .1, .16, z + .1), (1, 1.2, 1))


@modello
def e_uncino(k):
    _base(k, .95, .5, .08, GRANITO)
    k.B(.84, .02, .38, LINO, (0, .09, 0), r=.004)
    k.metti(k.segmento((-.36, .125, .06), (.2, .125, .06), .022, 8), BRONZO)
    k.metti(k.bezier((.2, .125, .06), (.36, .125, .06), (.4, .125, -.12), (.26, .125, -.08), .022, .006, 8, 14), BRONZO)
    k.B(.2, .055, .06, LEGNO2, (-.36, .128, .06), r=.02)
    k.metti(k.segmento((-.25, .12, -.11), (.1, .12, -.11), .016, 6), BRONZO2)
    k.S(1, BRONZO2, (.15, .12, -.11), (.07, .008, .035), 2)
    k.Y(.06, .045, .14, CALCARE, (.34, .17, .13), lati=12)


@modello
def e_tavoletta(k):
    """Una lettera di Amarna: argilla con caratteri cuneiformi."""
    _base(k, .75, .45, .09, LEGNO2)
    k.B(.56, .72, .12, '#b08a5a', (0, .46, -.02), (-.12, 0, 0), r=.07)
    for r in range(10):
        y = .74 - r * .06
        for c in range(9):
            if (r * 5 + c * 3) % 7 == 0:
                continue
            x = -.21 + c * .052
            k.Y(.018, 0, .045, '#5a3415', (x, y, .045 + (y - .46) * -.12), (0, 0, (-PI / 2, PI, -2.3)[(r + c) % 3]), lati=3, s=(1, 1, .3))
        k.B(.48, .005, .006, '#8a6a3a', (0, y - .03, .043 + (y - .49) * -.12))


@modello
def e_ascia(k):
    _base(k, .7, .45, .1, LAPIS)
    _asse(k, (-.04, .1, 0), (-.04, .98, 0), .032, ORO)
    for y in (.2, .5, .8, .88):
        k.metti(k.anello(.037, .012, ris=12), LAPIS, (-.04, y, 0), (PI / 2, 0, 0))
    k.B(.24, .15, .05, ORO2, (.1, .84, 0), r=.015)
    k.Y(.19, .19, .045, ORO2, (.2, .84, 0), (PI / 2, 0, 0), lati=16, s=(.45, 1, 1))
    k.metti(k.anello(.17, .014, arco=PI * .8, ris=20), BRONZO2, (.14, .84, .02), (0, 0, -PI * .4))
    k.S(.025, TURCHESE, (.1, .84, .035), sub=1)


@modello
def e_citta(k):
    """Il plastico di Amarna: il grande tempio, la via regale e il Nilo."""
    _base(k, 1.15, .9, .07, SABBIA)
    k.B(.16, .02, .9, NILO, (-.49, .08, 0))
    k.B(.1, .022, .9, VERDE, (-.36, .08, 0))
    k.B(.1, .022, .84, CALCARE, (-.1, .082, 0))
    k.B(.46, .03, .3, CALCARE, (.27, .085, -.22))
    for x in (.06, .48):
        for q in (-1, 1):
            k.B(.05, .17, .11, LINO, (x, .17, -.22 + q * .085), r=.008)
    for i in range(5):
        for z in (-.3, -.14):
            k.Y(.014, .012, .12, BIANCO, (.12 + i * .072, .15, z), lati=8)
    for i in range(18):
        x, z = .06 + (i % 6) * .085, .06 + (i // 6) * .13
        k.B(.06, .05 + (i * 5 % 3) * .025, .075, '#d9b27a', (x, .1 + (i * 5 % 3) * .012, z), r=.006)


@modello
def e_villaggio(k):
    """Deir el-Medina: le case in fila degli operai, dentro il muro."""
    _base(k, 1.15, .9, .07, '#d9b27a')
    for q in (-1, 1):
        k.B(1.04, .1, .035, '#b98f55', (0, .12, q * .4), r=.006)
        k.B(.035, .1, .8, '#b98f55', (q * .52, .12, 0), r=.006)
    for i in range(7):
        x = -.42 + i * .14
        for z, d in ((-.24, .24), (.2, .28)):
            h = .09 + (i * 3 + int(z > 0)) % 3 * .02
            k.B(.125, h, d, CALCARE, (x, .07 + h / 2, z), r=.006)
            k.B(.04, .045, .008, LEGNO2, (x, .095, z - d / 2 - .002 if z > 0 else z + d / 2 + .002))
            k.B(.05, .03, .07, '#c9a06a', (x + .02, .085 + h, z), r=.004)
    for i in range(4):
        k.Y(.09 - i * .018, .09 - i * .018, .04, CALCARE, (.57, .09 + i * .04, -.3), lati=4)


def _leone(k, col, y0):
    k.S(1, col, (-.08, y0 + .14, 0), (.34, .15, .17), 3)
    k.S(.18, col, (-.33, y0 + .17, 0), (1, 1.05, 1.05))
    k.S(.17, col, (.17, y0 + .24, 0), (.95, 1.25, 1), 3)
    for q in (-1, 1):
        k.B(.34, .08, .09, col, (.33, y0 + .045, q * .11), r=.03)
        k.B(.22, .07, .08, col, (-.26, y0 + .04, q * .19), r=.025)
    k.metti(k.bezier((-.48, y0 + .12, .02), (-.56, y0 + .02, .2), (-.3, y0 + .02, .24), (-.14, y0 + .03, .2), .035, .02, 7, 12), col)


@modello
def e_sfinge(k):
    """La sfinge di Taharqa: corpo di leone, volto del re con la cuffia."""
    _base(k, 1.15, .58, .09, GRANITO)
    _leone(k, SABBIA, .09)
    k.S(.135, SABBIA, (.28, .59, 0), (.95, 1.05, .9), 3)
    for q in (-1, 1):
        k.B(.08, .25, .09, SABBIA, (.25, .49, q * .13), (q * -.18, 0, 0), r=.03)
        k.S(.018, NERO, (.405, .61, q * .05), sub=1)
        k.metti(k.bezier((.32, .7, q * .02), (.41, .74, q * .02), (.44, .76, q * .05), (.43, .82, q * .08), .024, .01, 6, 8), ORO)
    k.S(.145, SABBIA, (.22, .64, 0), (.9, .95, 1.05))
    k.S(.032, SABBIA, (.415, .565, 0))
    k.B(.05, .1, .06, SABBIA, (.37, .45, 0), r=.015)


@modello
def e_rostro(k):
    _base(k, 1.0, .55, .09, LEGNO2)
    for x in (-.25, .1):
        k.B(.1, .12, .22, LEGNO, (x, .15, 0), r=.02)
    k.Y(.19, .15, .42, VERDE, (-.2, .39, 0), (0, 0, -PI / 2), lati=10, s=(1, 1, .9))
    for i, y in enumerate((.48, .39, .3)):
        k.B(.34 + (i == 1) * .1, .048, .16, '#6f9a48', (.16 + (i == 1) * .05, y, 0), r=.012)
    k.B(.07, .29, .2, VERDE, (.34, .39, 0), r=.02)
    k.S(.05, BRONZO, (-.18, .44, .17), (1, 1, .4))
    for i in range(5):
        k.S(.014, BRONZO2, (-.37 + i * .08, .52, .12), sub=1)


@modello
def e_gnomone(k):
    """Lo gnomone e l'ombra: cosi' Eratostene misuro' la Terra."""
    _base(k, 1.0, .9, .07, PIETRA2)
    k.Y(.45, .45, .06, CALCARE, (0, .1, 0), lati=32)
    for r in (.2, .36):
        k.metti(k.anello(r, .006, ris=36), '#8a6a3a', (0, .133, 0), (PI / 2, 0, 0))
    k.Y(.035, .018, .78, BRONZO, (0, .52, 0), lati=8)
    k.S(.045, ORO, (0, .93, 0))
    k.B(.34, .008, .045, GRANITO, (.17, .135, .07), (0, -.4, 0), r=.003)
    for i in range(12):
        a = i * PI / 6
        k.B(.012, .008, .07, NERO, (math.cos(a) * .41, .134, math.sin(a) * .41), (0, -a + PI / 2, 0))


@modello
def e_moneta(k):
    """La moneta di Cleopatra: il suo profilo con lo chignon."""
    _base(k, .75, .45, .12, '#7f1d1d')
    k.B(.14, .14, .08, BRONZO, (0, .18, 0), r=.02)
    k.Y(.4, .4, .07, BRONZO, (0, .62, 0), (PI / 2, 0, 0), lati=24)
    k.metti(k.anello(.35, .022, ris=28), BRONZO2, (0, .62, .04))
    k.S(.13, BRONZO2, (-.01, .66, .035), (.85, 1.1, .4), 3)
    k.S(.075, BRONZO2, (-.14, .62, .035), (1, 1, .45))
    k.S(.028, BRONZO2, (.11, .65, .045), (1.3, .8, .8), 1)
    k.B(.09, .16, .04, BRONZO2, (-.01, .48, .04), r=.02)
    k.metti(k.anello(.12, .014, arco=PI, ris=14), ORO, (-.01, .69, .08), (0, 0, .15))
    for i in range(12):
        a = i * PI / 6
        k.S(.014, BRONZO2, (math.cos(a) * .29, .62 + math.sin(a) * .29, .042), sub=1)


# ---------- gli espositori d'arredo ----------
@modello
def e_coccodrillo(k):
    _base(k, 1.15, .5, .08, NILO)
    k.S(1, VERDE, (-.04, .2, 0), (.34, .1, .15), 3)
    k.B(.32, .08, .15, VERDE, (.38, .21, 0), r=.035)
    k.B(.28, .035, .13, '#8cb066', (.39, .15, 0), r=.015)
    k.metti(k.bezier((-.3, .2, 0), (-.56, .2, 0), (-.6, .18, .2), (-.36, .15, .24), .09, .012, 8, 14), VERDE)
    for i in range(8):
        k.Y(.03, 0, .07, '#2f9a45', (-.3 + i * .075, .31, 0), lati=4)
    for q in (-1, 1):
        k.S(.038, VERDE, (.24, .29, q * .07))
        k.S(.016, '#f5c542', (.26, .31, q * .09), sub=1)
        for x in (-.2, .16):
            _asse(k, (x, .2, q * .1), (x + .03, .1, q * .22), .035, VERDE)
        for i in range(5):
            k.Y(.011, 0, .035, BIANCO, (.29 + i * .055, .162, q * .072), (PI, 0, 0), lati=4)


@modello
def e_falco(k):
    """Il falco di Horus."""
    _base(k, .6, .5, .1, GRANITO)
    k.S(1, LAPIS, (0, .46, -.02), (.17, .28, .17), 3)
    k.S(1, LINO, (0, .44, .08), (.11, .2, .09))
    for q in (-1, 1):
        k.S(1, TURCHESE, (q * .15, .43, -.05), (.05, .27, .13), 2, rot=(-.25, 0, q * .1))
        _asse(k, (q * .06, .26, .04), (q * .065, .12, .08), .028, ORO)
        k.S(.02, NERO, (q * .075, .83, .11), sub=1)
        k.B(.015, .09, .015, NERO, (q * .08, .77, .11), (0, 0, q * .25))
    k.S(.13, LINO, (0, .8, .01), (1, .95, 1))
    k.S(.135, LAPIS, (0, .83, -.02), (1.03, .92, 1))
    k.metti(k.bezier((0, .8, .11), (0, .81, .2), (0, .77, .22), (0, .72, .19), .038, .008, 7, 8), ORO)
    k.B(.14, .045, .25, LAPIS, (0, .2, -.17), (-.5, 0, 0), r=.015)
    k.Y(.08, .08, .03, '#b3222f', (0, .99, 0), (PI / 2, 0, 0), lati=18)


@modello
def e_cobra(k):
    _base(k, .65, .55, .1, ORO)
    for i in range(3):
        k.metti(k.anello(.23 - i * .06, .055, lati=8, ris=24), VERDE if i % 2 == 0 else '#6f9a48', (0, .15 + i * .07, -.04), (PI / 2, 0, 0))
    k.metti(k.bezier((0, .3, -.04), (0, .42, -.26), (0, .6, .14), (0, .78, .02), .065, .045, 9, 16), VERDE)
    k.S(1, VERDE, (0, .66, .02), (.19, .2, .045), 3)
    k.S(1, ORO2, (0, .62, .055), (.07, .15, .02))
    k.S(.075, VERDE, (0, .85, .06), (.95, .75, 1.3))
    for q in (-1, 1):
        k.S(.017, '#f5c542', (q * .045, .87, .13), sub=1)
        _asse(k, (0, .83, .15), (q * .03, .8, .23), .006, ROSSO, 4)


@modello
def e_ippopotamo(k):
    """L'ippopotamo azzurro delle tombe."""
    _base(k, .95, .55, .09, GRANITO)
    b = '#2f7fbf'
    for x in (-.26, .16):
        for z in (-.12, .12):
            k.Y(.085, .08, .18, b, (x, .18, z), lati=12)
    k.S(1, b, (-.07, .41, 0), (.37, .23, .24), 3)
    k.S(.17, b, (.27, .46, 0), (1, .95, 1), 3)
    k.B(.24, .17, .27, b, (.42, .39, 0), r=.07)
    for q in (-1, 1):
        k.S(.045, b, (.22, .63, q * .1), (.6, 1.2, 1))
        k.S(.038, b, (.34, .58, q * .08))
        k.S(.018, NERO, (.37, .6, q * .09), sub=1)
        k.S(.022, NERO, (.53, .45, q * .07), (.6, .7, 1), 1)
        for x, y in ((-.2, .52), (.0, .55)):  # fiori di loto dipinti
            k.S(1, NERO, (x, y, q * .215), (.014, .075, .012), 1)
            for s in (-1, 1):
                k.S(1, NERO, (x + s * .035, y - .01, q * .218), (.012, .055, .01), 1, rot=(0, 0, -s * .7))


def _petali(k, p, col, n, lun, apri):
    x, y, z = p
    for i in range(n):
        a = -apri + i * 2 * apri / (n - 1)
        k.S(1, col, (x + math.sin(a) * lun * .55, y + math.cos(a) * lun * .55, z), (lun * .2, lun * .55, lun * .14), 2, rot=(0, 0, -a))


@modello
def e_loto(k):
    _base(k, .7, .45, .08, GRANITO)
    k.Y(.19, .26, .2, TURCHESE, (0, .18, 0), lati=18)
    k.B(.5, .02, .3, NILO, (0, .285, 0), r=.006)
    for x, h, lun in ((0, .74, .3), (-.24, .56, .2), (.25, .6, .22)):
        k.metti(k.bezier((x * .2, .28, 0), (x * .3, .45, 0), (x, h - .15, 0), (x, h, 0), .017, None, 6, 10), VERDE)
        _petali(k, (x, h, 0), BIANCO, 7, lun, 1.05)
        _petali(k, (x, h, .02), '#2a6fd6', 4, lun * .75, .6)
    for q in (-1, 1):
        k.S(1, FOGLIA, (q * .17, .31, .11), (.13, .012, .09), 2)


@modello
def e_papiri(k):
    """Un ciuffo di papiro del Nilo."""
    _base(k, .65, .5, .08, GRANITO)
    k.Y(.2, .24, .17, COCCIO, (0, .165, 0), lati=16)
    for i, (x, z, h) in enumerate(((0, 0, 1.02), (-.2, .06, .8), (.2, .04, .86), (-.09, -.1, .92), (.1, -.09, .7))):
        k.metti(k.bezier((x * .2, .24, z * .2), (x * .3, .45, z * .3), (x * .8, h - .2, z), (x, h, z), .016, None, 5, 8), VERDE)
        for j in range(11):
            a = -1.3 + j * .26
            _asse(k, (x, h, z), (x + math.sin(a) * .15, h + math.cos(a) * .12, z + (j % 3 - 1) * .05), .006, FOGLIA2 if j % 2 else '#6fd257', 4)


@modello
def e_cavallo(k):
    _base(k, .95, .42, .08, GRANITO)
    c, c2 = '#8b5e2e', '#3a2618'
    for x, dx, z in ((-.24, -.05, .08), (-.2, .05, -.08), (.18, .0, .08), (.22, .09, -.08)):
        _asse(k, (x, .5, z), (x + dx, .1, z), .037, c)
        k.S(.045, c2, (x + dx, .11, z), (1, .7, 1), 1)
    k.S(1, c, (0, .55, 0), (.3, .16, .14), 3)
    k.metti(k.bezier((.2, .6, 0), (.3, .7, 0), (.3, .8, 0), (.36, .88, 0), .11, .065, 10, 8), c)
    k.S(.085, c, (.38, .9, 0))
    k.metti(k.bezier((.4, .9, 0), (.48, .84, 0), (.5, .8, 0), (.53, .74, 0), .07, .04, 8, 6), c)
    for q in (-1, 1):
        k.Y(.028, 0, .09, c, (.35, 1.0, q * .05), lati=5)
        k.S(.014, NERO, (.43, .92, q * .07), sub=1)
    for i in range(7):
        k.S(.04, c2, (.17 + i * .03, .69 + i * .04, 0), (.8, 1.2, .6), 1)
    k.metti(k.bezier((-.29, .6, 0), (-.46, .66, 0), (-.46, .4, 0), (-.42, .26, 0), .05, .012, 7, 12), c2)
    k.B(.2, .03, .3, TURCHESE, (-.02, .7, 0), r=.01)
    k.Y(.02, .02, .14, ROSSO, (.36, 1.04, 0), lati=6)


@modello
def e_scudo(k):
    _base(k, .65, .4, .08, GRANITO)
    k.B(.48, .66, .05, '#b97a36', (0, .42, 0), r=.015)
    k.Y(.24, .24, .05, '#b97a36', (0, .75, 0), (PI / 2, 0, 0), lati=24)
    for x, y in ((-.14, .68), (.09, .55), (-.05, .34), (.14, .3), (.1, .78), (-.12, .48)):
        k.S(.06, '#5a3a1a', (x, y, .022), (1.2, .8, .2))
    k.Y(.07, .07, .05, BRONZO2, (0, .58, .035), (PI / 2, 0, 0), lati=18)
    k.B(.05, .9, .04, LEGNO2, (.33, .55, -.04), r=.012)
    k.Y(.05, 0, .16, BRONZO, (.33, 1.06, -.04), lati=4, s=(1, 1, .35))


@modello
def e_arco(k):
    _base(k, .9, .45, .08, GRANITO)
    k.metti(k.bezier((-.28, .12, .05), (.02, .3, .05), (.02, .76, .05), (-.28, .96, .05), .026, None, 7, 24), LEGNO)
    _asse(k, (-.28, .12, .05), (-.28, .96, .05), .006, LINO, 4)
    for y in (.45, .54, .63):
        k.metti(k.anello(.033, .012, ris=10), ORO, (-.06, y, .05), (PI / 2, 0, 0))
    k.Y(.1, .085, .55, CUOIO, (.2, .42, -.02), (0, 0, -.18), lati=12)
    for y in (.25, .6):
        k.metti(k.anello(.098, .014, ris=14), ORO, (.2 + (y - .42) * .18, y, -.02), (PI / 2, 0, -.18))
    for i in range(5):
        x = .21 + i * .04
        _asse(k, (x, .6, -.04 + i % 2 * .05), (x + .06, .92, -.04 + i % 2 * .05), .007, LEGNO2, 4)
        k.S(1, ROSSO if i % 2 else BIANCO, (x + .065, .94, -.04 + i % 2 * .05), (.022, .07, .008), 1, rot=(0, 0, -.18))


@modello
def e_giara(k):
    """Tre vasi di terracotta dipinta."""
    _base(k, .95, .48, .07, LEGNO2)
    for x, s, col in ((-.24, 1.0, COCCIO), (.14, .76, '#d86a3c'), (.37, .52, '#e8b08a')):
        k.S(1, col, (x, .07 + .28 * s, 0), (.17 * s, .28 * s, .17 * s), 3)
        k.Y(.07 * s, .09 * s, .16 * s, col, (x, .07 + .6 * s, 0), lati=14)
        k.metti(k.anello(.09 * s, .02 * s, ris=16), COCCIO2, (x, .07 + .68 * s, 0), (PI / 2, 0, 0))
        for h in (.26, .36):
            k.metti(k.anello(.168 * s, .009, ris=24), LAPIS, (x, .07 + h * s, 0), (PI / 2, 0, 0))


@modello
def e_mazzuolo(k):
    _base(k, .9, .55, .08, SABBIA)
    k.B(.3, .22, .26, CALCARE, (-.22, .19, -.04), r=.02)
    k.Y(.13, .1, .24, LEGNO, (.14, .42, 0), lati=14)
    k.Y(.045, .04, .3, LEGNO2, (.14, .18, 0), lati=10)
    _asse(k, (-.05, .1, .2), (.3, .11, .14), .025, BRONZO)
    _asse(k, (-.3, .31, -.02), (-.14, .54, .02), .022, BRONZO2)


@modello
def e_tavolozza(k):
    """La tavolozza dello scriba: i pani di colore e i calami."""
    _base(k, .95, .45, .08, GRANITO)
    k.B(.36, .72, .05, '#c49a5c', (-.08, .46, 0), (-.2, 0, 0), r=.015)
    for y, col in ((.73, '#b3222f'), (.63, '#2b2b2b'), (.53, '#2a6fd6'), (.43, '#f5c542')):
        k.Y(.04, .04, .02, col, (-.08, y, .03 - (y - .46) * .2), (PI / 2 - .2, 0, 0), lati=14)
    k.B(.09, .28, .012, LEGNO2, (-.08, .25, .074), (-.2, 0, 0), r=.004)
    for x in (-.1, -.07):
        _asse(k, (x, .16, .11), (x, .44, .055), .008, '#d8b45a', 5)
    k.Y(.09, .07, .13, TURCHESE, (.28, .15, .04), lati=12)


@modello
def e_mattoni(k):
    _base(k, .95, .6, .06, SABBIA)
    for i, (x, y, z, a) in enumerate(((-.2, .13, 0, .05), (.17, .13, .03, -.08), (-.02, .27, -.01, .02), (.3, .11, -.18, .5))):
        k.metti(k.gobbe(k.scatola(.34, .13, .2, .02), .014, 14.0), ('#b48a55', '#c9a26a')[i % 2], (x, y, z), (0, a, 0))
    for i in range(22):
        k.S(1, '#d8b45a', (-.32 + (i % 8) * .09, .36 if 2 < i % 8 < 6 else .21, -.07 + (i % 3) * .06), (.04, .005, .006), 1, rot=(0, i * 1.3, 0))


@modello
def e_wedjat(k):
    """L'occhio di Horus."""
    _base(k, .65, .4, .09, GRANITO)
    k.B(.1, .22, .08, GRANITO, (0, .2, -.03), r=.02)
    k.B(.78, .62, .05, LINO, (0, .6, -.04), r=.03)
    k.metti(k.bezier((-.33, .66, .02), (-.14, .92, .02), (.14, .9, .02), (.33, .72, .02), .036, .022, 7, 18), LAPIS)
    k.metti(k.bezier((-.3, .6, .02), (-.12, .74, .02), (.1, .74, .02), (.28, .62, .02), .022, None, 6, 16), NERO)
    k.metti(k.bezier((-.3, .6, .02), (-.12, .48, .02), (.1, .48, .02), (.28, .62, .02), .022, None, 6, 16), NERO)
    k.S(.075, NERO, (-.01, .61, .02), (1, 1, .4))
    k.S(.02, BIANCO, (.015, .635, .055), sub=1)
    k.metti(k.segmento((-.04, .49, .02), (-.07, .34, .02), .024, 6), NERO)
    k.metti(k.bezier((.07, .5, .02), (.12, .36, .02), (.27, .34, .02), (.31, .43, .02), .024, .012, 6, 12), NERO)


@modello
def e_colonna(k):
    """Un modellino di colonna a papiro con l'architrave."""
    _base(k, .7, .55, .09, GRANITO)
    for x in (-.18, .18):
        k.Y(.1, .075, .56, CALCARE, (x, .37, 0), lati=14)
        for y, col in ((.55, TURCHESE), (.59, ROSSO), (.63, LAPIS)):
            k.metti(k.anello(.082, .013, ris=16), col, (x, y, 0), (PI / 2, 0, 0))
        k.Y(.075, .14, .2, '#e0c088', (x, .75, 0), lati=14)
        k.B(.17, .05, .17, CALCARE, (x, .875, 0), r=.008)
    k.B(.68, .1, .2, CALCARE, (0, .95, 0), r=.014)
    k.Y(.04, .04, .02, ORO, (0, .95, .105), (PI / 2, 0, 0), lati=14)


@modello
def e_sfera(k):
    """La sfera armillare degli astronomi di Alessandria."""
    _base(k, .65, .55, .09, LEGNO2)
    k.Y(.14, .05, .12, BRONZO, (0, .15, 0), lati=14)
    k.Y(.03, .03, .14, BRONZO, (0, .27, 0), lati=8)
    for rot, col in (((0, 0, 0), BRONZO2), ((0, PI / 2, 0), BRONZO2), ((PI / 2, 0, 0), ORO), ((PI / 2 - .4, 0, 0), ORO)):
        k.metti(k.anello(.3, .018, lati=6, ris=36), col, (0, .63, 0), rot)
    k.S(.1, NILO, (0, .63, 0))
    for a, b in ((.3, .4), (2.0, -.3), (4.1, .1)):
        k.S(.05, VERDE, (math.cos(a) * .075, .63 + b * .09, math.sin(a) * .075), (1, .7, 1), 1)
    _asse(k, (-.14, .3, 0), (.14, .96, 0), .008, FERRO, 5)


@modello
def e_lucerna(k):
    _base(k, .7, .45, .09, GRANITO)
    k.Y(.06, .11, .24, BRONZO, (0, .21, 0), lati=12)
    k.S(1, COCCIO, (0, .41, 0), (.24, .11, .17), 3)
    k.B(.18, .07, .1, COCCIO, (.25, .41, 0), r=.03)
    k.metti(k.anello(.07, .022, ris=14), COCCIO2, (-.27, .42, 0))
    k.Y(.05, .05, .02, NERO, (0, .515, 0), lati=12)
    k.S(1, '!ffb02f', (.33, .55, 0), (.04, .09, .04), 2)
    k.S(1, '!fff8c0', (.33, .53, 0), (.02, .045, .02))


@modello
def e_luna(k):
    """La falce di luna del dio Thot."""
    _base(k, .65, .4, .1, LAPIS)
    k.Y(.035, .025, .26, ARGENTO2, (0, .23, 0), lati=8)
    k.metti(k.bezier((-.34, .84, 0), (-.34, .26, 0), (.34, .26, 0), (.34, .84, 0), .012, None, 7, 24), ARGENTO)
    for q in (-1, 1):
        k.metti(k.bezier((q * .34, .84, 0), (q * .26, .42, 0), (q * .1, .38, 0), (0, .38, 0), .014, .07, 8, 14), ARGENTO)
    k.S(.13, ORO2, (0, .66, 0), (1, 1, .5))


@modello
def e_sole(k):
    """Il disco solare con i due cobra."""
    _base(k, .65, .4, .1, LAPIS)
    k.Y(.035, .025, .24, ORO, (0, .22, 0), lati=8)
    k.Y(.23, .23, .07, '#e8c040', (0, .62, 0), (PI / 2, 0, 0), lati=28)
    k.metti(k.anello(.23, .025, ris=30), ORO, (0, .62, .035))
    for i in range(16):
        a = i * PI / 8
        _asse(k, (math.cos(a) * .27, .62 + math.sin(a) * .27, 0), (math.cos(a) * (.4 - i % 2 * .06), .62 + math.sin(a) * (.4 - i % 2 * .06), 0), .012, ORO2, 5)
    for q in (-1, 1):
        k.metti(k.bezier((q * .05, .42, .05), (q * .2, .4, .07), (q * .2, .56, .09), (q * .12, .58, .09), .025, .016, 6, 10), VERDE)


@modello
def e_piuma(k):
    """La piuma di Maat, la dea della giustizia."""
    _base(k, .55, .4, .12, ORO)
    k.metti(k.bezier((0, .12, 0), (-.03, .5, 0), (.02, .85, 0), (.14, 1.0, 0), .016, .006, 6, 16), LEGNO)
    for i in range(13):
        t = i / 12
        y = .3 + t * .66
        x = -.015 + max(0, t - .5) * .22
        for q in (-1, 1):
            k.S(1, BIANCO if i % 2 else LINO, (x + q * (.075 + math.sin(t * PI) * .025), y + .02, 0), (.09 + math.sin(t * PI) * .03, .032, .012), 1, rot=(0, 0, q * .55))


@modello
def e_ankh(k):
    _base(k, .6, .4, .12, GRANITO)
    k.metti(k.anello(.17, .048, lati=8, ris=28), ORO, (0, .82, 0), (0, 0, 0), (.85, 1.1, 1))
    k.B(.56, .11, .09, ORO, (0, .58, 0), r=.03)
    k.B(.11, .46, .09, ORO, (0, .34, 0), r=.03)
    k.S(.03, TURCHESE, (0, .58, .05), sub=1)


@modello
def e_micio(k):
    _base(k, .7, .55, .1, ROSSO)
    _gatto(k, '#c9a24a', .1)


@modello
def e_uva(k):
    _base(k, .75, .55, .07, LEGNO2)
    k.Y(.2, .31, .14, CALCARE, (0, .14, 0), lati=18)
    for r, n, y in ((.19, 9, .25), (.11, 6, .33), (.03, 2, .4)):
        for i in range(n):
            a = i * 2 * PI / n + r * 9
            k.S(.072, '#5b2a5e' if i % 3 else '#7b2d8e', (math.cos(a) * r, y, math.sin(a) * r))
    for q in (-1, 1):
        k.S(1, FOGLIA, (q * .26, .26, .12), (.13, .015, .09), 2, rot=(.4, q * .6, q * .35))
    _asse(k, (0, .4, 0), (.04, .54, 0), .012, LEGNO)


@modello
def e_pietra(k):
    _base(k, .7, .55, .08, LEGNO2)
    k.metti(k.gobbe(k.palla(.25, 2), .12, 5.0), '#9a958c', (-.04, .3, 0), (0, .3, 0), (1.2, .9, 1))
    k.metti(k.gobbe(k.palla(.11, 2), .06, 9.0), '#8a8174', (.26, .17, .1))


@modello
def e_cammello(k):
    _base(k, 1.0, .45, .08, SABBIA)
    c, c2 = '#c19a54', '#8b5e2e'
    for x, dx, z in ((-.22, -.03, .08), (-.18, .05, -.08), (.16, .0, .08), (.2, .07, -.08)):
        _asse(k, (x, .52, z), (x + dx, .1, z), .032, c)
        k.S(.045, c2, (x + dx, .11, z), (1.1, .6, 1.1), 1)
    k.S(1, c, (-.02, .57, 0), (.29, .15, .13), 3)
    k.S(.15, c, (-.04, .7, 0), (1.1, 1.05, .8))
    k.metti(k.bezier((.2, .56, 0), (.42, .46, 0), (.38, .72, 0), (.42, .88, 0), .075, .045, 9, 14), c)
    k.S(.07, c, (.45, .91, 0), (1.3, .85, .9))
    k.B(.11, .06, .08, c, (.53, .88, 0), r=.025)
    for q in (-1, 1):
        k.Y(.022, 0, .06, c, (.42, .98, q * .045), lati=5)
        k.S(.012, NERO, (.49, .93, q * .06), sub=1)
    k.B(.22, .03, .29, ROSSO, (-.04, .83, 0), r=.01)
    _asse(k, (-.3, .6, 0), (-.36, .34, 0), .016, c2)


@modello
def e_mucca(k):
    """La vacca sacra di Hathor, col disco fra le corna."""
    _base(k, .95, .45, .08, GRANITO)
    c = '#efe3c8'
    for x in (-.24, .18):
        for z in (-.09, .09):
            _asse(k, (x, .42, z), (x, .1, z), .042, c)
            k.S(.048, CUOIO, (x, .11, z), (1, .6, 1), 1)
    k.S(1, c, (-.03, .47, 0), (.32, .18, .16), 3)
    k.metti(k.bezier((.2, .52, 0), (.28, .58, 0), (.3, .64, 0), (.34, .68, 0), .1, .08, 10, 6), c)
    k.S(.11, c, (.37, .69, 0), (1.1, 1, .95))
    k.B(.11, .09, .12, '#d9b98a', (.47, .64, 0), r=.035)
    for q in (-1, 1):
        k.metti(k.bezier((.35, .77, q * .05), (.35, .84, q * .2), (.35, .94, q * .18), (.35, 1.02, q * .1), .024, .008, 6, 10), BRONZO)
        k.S(1, c, (.32, .73, q * .14), (.035, .03, .07), 1)
        k.S(.017, NERO, (.45, .73, q * .07), sub=1)
        for x, y in ((-.18, .52), (.02, .44)):
            k.S(.055, '#8b5e2e', (x, y, q * .14), (1.3, 1, .35))
    k.Y(.085, .085, .03, '#b3222f', (.35, .91, 0), (0, 0, PI / 2), lati=18, s=(1, 1, 1))
    _asse(k, (-.33, .52, 0), (-.39, .22, 0), .014, CUOIO)


@modello
def e_pesce(k):
    """Il pesce tilapia del Nilo."""
    _base(k, .75, .4, .1, NILO)
    _asse(k, (0, .1, 0), (0, .42, 0), .022, ORO)
    k.S(1, TURCHESE, (.02, .58, 0), (.3, .18, .08), 3)
    k.Y(.16, 0, .2, LAPIS, (-.34, .58, 0), (0, 0, -PI / 2), lati=4, s=(1, 1, .25))
    k.S(1, LAPIS, (-.02, .76, 0), (.2, .07, .018), 2)
    for q in (-1, 1):
        k.S(.035, BIANCO, (.2, .63, q * .06), (1, 1, .6))
        k.S(.018, NERO, (.21, .63, q * .082), sub=1)
        for i in range(4):
            k.metti(k.anello(.09, .008, arco=PI, ris=10), LAPIS, (-.14 + i * .07, .57, q * .078), (0, 0, -PI / 2))
