"""I pezzi dei personaggi. I colori che cambiano si scrivono @pelle, @veste, @sec, @capelli, @manica, @gamba."""
import math
from piante_arredi import modello, PI

ORO = '#f5b800'


def _fascia(k, r, y, col, spessore=.06, sz=1.0):
    k.metti(k.anello(r, spessore, ris=22), col, (0, y, 0), (PI / 2, 0, 0), (1, sz, 1))


def _capsula(k, r, lung, col, y):
    k.Y(r, r, lung, col, (0, y, 0), lati=16)
    for q in (-1, 1):
        k.S(r, col, (0, y + q * lung / 2, 0), sub=3)


@modello
def abito_dress(k):
    k.metti(k.onde(k.cono(.6, .1, 1.3, 64), 12, .05), '@veste', (0, .15, 0))
    _fascia(k, .58, .2, '@sec')
    _fascia(k, .29, .92, '@sec', .055)
    k.metti(k.anello(.2, .04, ris=16), '@sec', (0, 1.36, 0), (PI / 2, 0, 0))
    k.S(.06, ORO, (0, .92, .33))


@modello
def abito_toga(k):
    k.metti(k.onde(k.cono(.66, .12, 1.45, 64), 14, .06), '@veste', (0, .06, 0))
    k.metti(k.bezier((-.3, 1.42, .05), (-.1, 1.2, .55), (.3, .8, .55), (.45, .55, .25), .1, .06, 8), '@sec')
    k.metti(k.bezier((-.3, 1.42, 0), (-.45, 1.2, -.4), (-.3, .7, -.55), (-.25, .35, -.5), .1, .05, 8), '@sec')
    k.S(.09, ORO, (-.27, 1.4, .17))
    _fascia(k, .63, .1, '@sec', .04)


@modello
def abito_lorica(k):
    _capsula(k, .36, .5, '@sec', 1.0)
    for i in range(4):
        _fascia(k, .355, .82 + i * .14, '#8a94a6', .022)
    k.metti(k.onde(k.cono(.53, .4, .34, 64), 16, .12), '@veste', (0, .45, 0))
    _fascia(k, .38, .76, '#6b4a24', .06)
    for x in (-.2, 0, .2):
        k.B(.1, .34, .04, '#6b4a24', (x, .56, .48 - abs(x) * .2))
        k.S(.04, ORO, (x, .42, .5 - abs(x) * .2))
    for q in (-1, 1):
        k.S(.19, '#8a94a6', (q * .36, 1.34, 0), (1.1, .55, 1.2))


@modello
def abito_kilt(k):
    _capsula(k, .34, .45, '@pelle', 1.05)
    k.metti(k.onde(k.cono(.5, .38, .44, 64), 18, .06), '@veste', (0, .44, 0))
    _fascia(k, .38, .88, '@sec', .05)
    k.B(.22, .42, .05, '@sec', (0, .66, .46), (-.2, 0, 0))
    k.metti(k.anello(.34, .075, ris=24), '@sec', (0, 1.42, .0), (PI / 2 - .18, 0, 0))
    k.metti(k.anello(.36, .03, ris=24), '#2a6fd6', (0, 1.33, .02), (PI / 2 - .18, 0, 0))


@modello
def abito_coat(k):
    _capsula(k, .36, .5, '@veste', 1.0)
    camice = k.muovi(k.cono(.56, .42, 1.15, 32, True), (0, .38, 0))
    davanti = k.nodo('ShaderNodeSeparateXYZ', _0=k.nodo('GeometryNodeInputPosition').outputs[0]).outputs
    giu = k.nodo('ShaderNodeMath', _0=davanti[1], _1=-.28); giu.operation = 'LESS_THAN'
    stretto = k.nodo('ShaderNodeMath', _0=davanti[0]); stretto.operation = 'ABSOLUTE'
    st = k.nodo('ShaderNodeMath', _0=stretto.outputs[0], _1=.2); st.operation = 'LESS_THAN'
    via = k.nodo('ShaderNodeMath', _0=giu.outputs[0], _1=st.outputs[0]); via.operation = 'MULTIPLY'
    camice = k.nodo('GeometryNodeDeleteGeometry', Geometry=camice, Selection=via.outputs[0]).outputs[0]
    k.metti(camice, '#f7f7f2')
    for q in (-1, 1):
        k.B(.14, .5, .05, '#f7f7f2', (q * .17, 1.2, .38), (-.1, 0, q * .3))
        k.B(.22, .16, .04, '#dcdcd4', (q * .32, .72, .42), (.1, q * .5, 0))
    _fascia(k, .36, 1.42, '#f7f7f2', .07)
    for y in (.95, .75):
        k.S(.035, '#8a8f99', (.12, y, .37 + (1.0 - y) * .12))


@modello
def abito_pelt(k):
    _capsula(k, .36, .5, '#8b5e2e', 1.0)
    base = k.muovi(k.cono(.42, .36, .7, 16, True), (0, .62, 0))
    k.metti(k.sparsi(base, k.cono(.055, 0, .2, 4), 30, .14, 6, .7, 1.2), '#a9743f')
    for i in range(11):
        a = i / 11 * 2 * PI
        k.metti(k.cono(.13, 0, .3 + (i % 3) * .06, 5), '#6e4320', (math.cos(a) * .36, .68, math.sin(a) * .36), (PI, 0, 0))
    for p in ((.15, 1.15, .34), (-.2, .85, .35), (.25, .75, .32), (-.1, 1.3, .31)):
        k.S(.065, '#d9b98a', p, (1, 1, .5), 1)
    k.metti(k.anello(.42, .06, PI), '#5a3a1a', (0, 1.12, 0), (0, PI / 2, .5))
    k.metti(k.copie(k.muovi(k.cono(.035, 0, .16, 5), rot=(PI, 0, 0)), [(-.18 + i * .09, 1.34 - (2 - abs(i - 2)) * .05, .35) for i in range(5)]), '#f6eed8')


@modello
def abito_uniform(k):
    blu = '#1f3a6b'
    _capsula(k, .36, .5, blu, 1.0)
    k.metti(k.copie(k.palla(.045, 1), [(0, y, .37) for y in (1.2, 1.02, .84)]), ORO)
    k.metti(k.cono(.11, .02, .34, 4), '#d62839', (0, 1.0, .35), (0, PI / 4, 0), (1, 1, .25))
    for q in (-1, 1):
        k.B(.2, .2, .05, '#ffffff', (q * .1, 1.37, .31), (-.25, 0, q * .5), r=.02)
        k.B(.24, .07, .24, ORO, (q * .36, 1.36, 0))
        k.B(.2, .04, .04, ORO, (q * .2, .92, .35))
    _fascia(k, .37, .68, '#2a2a30', .055)
    k.B(.14, .11, .05, ORO, (0, .68, .42))


@modello
def abito_tunic(k):
    _capsula(k, .36, .5, '@veste', 1.0)
    k.metti(k.onde(k.cono(.46, .36, .36, 64), 14, .07), '@veste', (0, .5, 0))
    _fascia(k, .38, .83, '#6b4a24', .055)
    k.B(.12, .1, .05, ORO, (0, .83, .43))
    k.B(.08, .28, .03, '#6b4a24', (.07, .68, .43), (-.1, 0, -.1))
    k.metti(k.anello(.19, .03, ris=16), '@sec', (0, 1.56, 0), (PI / 2, 0, 0))
    _fascia(k, .455, .53, '@sec', .028)


@modello
def testa(k):
    k.S(.56, '@pelle', sub=3)
    for q in (-1, 1):
        k.S(.13, '@pelle', (q * .55, -.02, 0), (.55, 1, .75), 2)
        k.S(.06, '@pelle', (q * .58, -.02, .03), (.5, 1, .7), 1)
        k.S(.085, '#ffffff', (q * .19, .04, .515), (1, 1.15, .45), 2)
        k.S(.052, '#1d1d1d', (q * .185, .035, .548), (1, 1.15, .6), 2)
        k.S(.017, '#ffffff', (q * .185 + .02, .06, .578), sub=1)
        k.metti(k.anello(.085, .017, PI * .6, 4, 8), '#4a3020', (q * .2, .1, .528), (0, q * .18, PI * .2))
        k.S(.075, '#e9967a', (q * .33, -.13, .435), (1, .65, .35), 2, (0, q * .6, 0))
    k.S(.065, '@pelle', (0, -.07, .56), (1, .85, .8), 2)
    k.metti(k.anello(.075, .017, PI, 5, 10), '#8a3b2e', (0, -.18, .53), (0, 0, PI))


def _calotta(k, fino, col='@capelli', r=.6):
    """Calotta di capelli: sfera tagliata sotto una certa altezza."""
    sf = k.palla(r, 4 if r > .62 else 3)
    z = k.nodo('ShaderNodeSeparateXYZ', _0=k.nodo('GeometryNodeInputPosition').outputs[0]).outputs[2]
    sotto = k.nodo('ShaderNodeMath', _0=z, _1=math.cos(PI * fino) * r); sotto.operation = 'LESS_THAN'
    return k.nodo('GeometryNodeDeleteGeometry', Geometry=sf, Selection=sotto.outputs[0]).outputs[0]


def _capelli(k, fino, ciuffi):
    base = k.metti(_calotta(k, fino), '@capelli', (0, .06, -.03), (-.3, 0, 0))
    if ciuffi:  # ciocche pettinate dalla sommita' verso l'attaccatura, leggermente a vortice
        def punto(t, f, r=.6):
            x, y, z = r * math.sin(t) * math.sin(f), r * math.cos(t), r * math.sin(t) * math.cos(f)
            c, sn = math.cos(-.3), math.sin(-.3)  # la stessa inclinazione della calotta
            return (x, y * c - z * sn + .06, y * sn + z * c - .03)
        for i in range(30):
            f = i * 2 * PI / 30
            fine = PI * fino * (.97 if i % 2 else .86) - .06
            k.metti(k.bezier(punto(.1, f, .6), punto(fine * .4, f + .12, .66 + .012 * (i % 3)),
                             punto(fine * .75, f + .26, .665), punto(fine, f + .34, .6), .062, .016, 5, 9), '@capelli')


@modello
def capelli_short(k):
    _capelli(k, .52, True)
    for i, x in enumerate((-.24, -.06, .13, .28)):
        k.metti(k.bezier((x, .55, .12), (x + .05, .66, .38), (x + .14, .5, .52), (x + .16, .36, .5), .075, .012, 6), '@capelli')


@modello
def capelli_long(k):
    _capelli(k, .52, True)
    k.B(1.0, .72, .28, '@capelli', (0, -.2, -.38), r=.12)
    for i in range(7):
        x = -.45 + i * .15
        k.metti(k.bezier((x, .15, -.45), (x * 1.15, -.35, -.62), (x * .9, -.65, -.42), (x * 1.05, -.9, -.34), .12, .03, 8), '@capelli')
    for q in (-1, 1):
        k.metti(k.bezier((q * .5, .25, .12), (q * .66, -.1, .15), (q * .5, -.4, .12), (q * .56, -.66, .08), .1, .025, 8), '@capelli')


@modello
def capelli_bob(k):
    _capelli(k, .52, True)
    k.B(1.08, .5, .4, '@capelli', (0, -.08, -.3), r=.12)
    for q in (-1, 1):
        k.metti(k.bezier((q * .5, .25, 0), (q * .7, -.05, .05), (q * .66, -.3, .08), (q * .45, -.36, .16), .15, .07, 8), '@capelli')


@modello
def capelli_bald(k):
    _capelli(k, .2, False)


@modello
def capo_crown(k):
    k.metti(k.anello(.33, .06, ris=24), ORO, (0, .58, 0), (PI / 2, 0, 0))
    k.Y(.32, .36, .16, ORO, (0, .65, 0), lati=24)
    for i in range(8):
        a = i * PI / 4
        x, z = math.cos(a) * .33, math.sin(a) * .33
        k.Y(.08, 0, .22, ORO, (x, .83, z), lati=6)
        k.S(.035, ORO, (x, .95, z), sub=1)
        k.S(.045, '#d62839' if i % 2 else '#2a6fd6', (x * 1.07, .65, z * 1.07), sub=1)


@modello
def capo_band(k):
    k.metti(k.anello(.54, .05, ris=28), ORO, (0, .28, 0), (PI / 2, 0, 0))
    k.S(.08, '#2a6fd6', (0, .28, .55), (1, 1.2, .6))


@modello
def capo_laurel(k):
    for q in (-1, 1):
        for i in range(11):
            a = PI / 2 - q * (.22 + i * .22)
            x, z = math.cos(a) * .55, math.sin(a) * .55
            for d, col in ((-.06, '#3f9d3a'), (.06, '#4fae3f')):
                k.S(.11, col, (x, .3 + d, z), (.45, .28, 1.0), 1, (d * 5, -a + q * .35, 0))
    k.metti(k.anello(.55, .022, ris=28), '#6b4a24', (0, .3, 0), (PI / 2, 0, 0))


@modello
def capo_helmet(k):
    k.metti(_calotta(k, .53, r=.63), '@metallo', (0, .04, 0))
    k.metti(k.anello(.63, .045, ris=28), ORO, (0, .0, 0), (PI / 2, 0, 0))
    k.B(.09, .2, .84, ORO, (0, .66, 0))
    k.metti(k.copie(k.muovi(k.cono(.05, .02, .4, 5), (0, -.2, 0)), [(0, .95 - abs(i - 6) * .022, -.42 + i * .07) for i in range(13)]), '@veste')
    for q in (-1, 1):
        k.B(.1, .4, .26, '@metallo', (q * .56, -.2, .18), (0, q * .3, q * .08))
    k.B(.2, .16, .3, '@metallo', (0, -.02, -.6))


@modello
def capo_nemes(k):
    blu = '#2a6fd6'
    k.metti(_calotta(k, .57, r=.63), blu, (0, .05, -.02), (-.18, 0, 0))
    for i in range(1, 4):
        r = math.sin(i * PI / 8.5) * .642
        k.metti(k.anello(r, .022, ris=28), ORO, (0, .05 + math.cos(i * PI / 8.5) * .64, -.04), (PI / 2 - .18, 0, 0))
    for q in (-1, 1):
        k.B(.22, .95, .28, blu, (q * .53, -.35, -.02), (0, 0, q * .1))
        for j in range(5):
            k.B(.24, .045, .3, ORO, (q * (.51 + j * .018), -.04 - j * .17, -.02), (0, 0, q * .1))
    k.metti(k.anello(.57, .04, ris=28), ORO, (0, .28, 0), (PI / 2, 0, 0))
    k.metti(k.bezier((0, .28, .57), (0, .5, .7), (0, .55, .55), (0, .62, .66), .045, .02, 6), ORO)


@modello
def gamba(k):
    k.Y(.11, .1, .5, '@gamba', (0, -.27, 0), lati=12)
    k.B(.24, .13, .4, '#5a3d2b', (0, -.52, .07), r=.06)
    k.B(.26, .04, .43, '#3a2618', (0, -.58, .07))
    k.metti(k.anello(.115, .025, ris=14), '#6e4c34', (0, -.45, 0), (PI / 2, 0, 0))


@modello
def braccio(k):
    k.Y(.1, .12, .42, '@manica', (0, -.25, 0), lati=12)
    k.S(.13, '@manica', (0, -.06, 0))
    k.Y(.09, .09, .1, '@pelle', (0, -.5, 0), lati=10)
    k.S(.12, '@pelle', (0, -.6, 0), (1, 1.05, .9))
    k.S(.05, '@pelle', (0, -.57, .11), (1, 1.4, 1), 1)
    k.metti(k.anello(.105, .022, ris=14), '@polso', (0, -.45, 0), (PI / 2, 0, 0))
