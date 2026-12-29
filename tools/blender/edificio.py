"""Pareti, porte, quadri, facciata, strada."""
import math
from piante_arredi import modello, PI

PIETRA, LEGNO, CAPPA = '#e2d6b8', '#8a5a2b', '#e8d3a8'


@modello
def finestra(k):
    """Vano largo 1.7, da y=1 a y=2.45, lungo x."""
    for y in (1.0, 2.45):
        k.B(1.7, .1, .15, LEGNO, (0, y, 0))
    for x in (-.8, 0, .8):
        k.B(.1, 1.45, .15, LEGNO, (x, 1.72, 0))
    for x in (-.4, .4):
        k.B(.72, .045, .08, LEGNO, (x, 1.95, 0))
    k.B(2.1, .1, .4, CAPPA, (0, .99, .24))
    k.B(1.95, .1, .2, '#cdbb92', (0, .9, .16))
    for x in (-.8, .8):
        k.B(.12, .24, .16, '#cdbb92', (x, .8, .13))
    k.B(2.0, .14, .14, CAPPA, (0, 2.57, .3))
    k.B(.24, .26, .18, '#cdbb92', (0, 2.6, .31))
    for x in (-.4, .4):  # vetri a losanghe
        for s in (-1, 1):
            k.metti(k.segmento((x - .32, 1.45 - s * .3, 0), (x + .32, 1.45 + s * .3, 0), .012, 4), '#c9a15a')
    k.metti(k.segmento((-.95, 2.4, .2), (.95, 2.4, .2), .025), '#d4a017')  # bastone e tendine raccolte
    for q in (-1, 1):
        k.S(.05, '#d4a017', (q * .97, 2.4, .2))


@modello
def stipiti(k):
    """Passaggio tra le sale: largo 2.3, alto 3.05."""
    for q in (-1, 1):
        k.B(.45, 3.05, .85, PIETRA, (q * 1.0, 1.52, 0), r=.06)
        k.B(.56, .28, .96, '#cfc0a0', (q * 1.0, .14, 0))
        k.B(.55, .16, .95, '#cfc0a0', (q * 1.0, 2.6, 0))
        for z in (-.44, .44):
            for i in (-.09, .09):
                k.B(.05, 2.05, .04, '#cfc0a0', (q * 1.0 + i, 1.45, z))
    k.B(2.6, .35, .9, PIETRA, (0, 2.95, 0), r=.06)
    k.B(2.8, .1, 1.02, '#cfc0a0', (0, 3.16, 0))
    for z in (-.47, .47):
        k.B(.36, .42, .1, '#cfc0a0', (0, 2.96, z))
        k.S(.09, '#d4a017', (0, 2.96, z * 1.14))
    k.metti(k.copie(k.scatola(.1, .1, .94, .02), [(-1.1 + i * .22, 2.74, 0) for i in range(11) if abs(-1.1 + i * .22) > .25]), '#cfc0a0')


@modello
def portone(k):
    """Porta di un'ala: anta 2.0 x 2.7 con cornice."""
    k.B(2.0, 2.7, .14, '@porta', (0, 1.35, 0))
    for x in (-.5, .5):
        for y, h in ((.62, .8), (1.82, 1.25)):
            k.B(.78, h, .06, '@porta2', (x, y, .08), r=.03)
            k.B(.56, h - .22, .09, '@porta', (x, y, .09), r=.03)
        k.metti(k.anello(.11, .028), '#d4a017', (x * .28, 1.2, .16))
        k.S(.06, '#d4a017', (x * .28, 1.31, .16))
    k.B(.05, 2.7, .17, '#2a1a0c', (0, 1.35, 0))
    k.metti(k.copie(k.palla(.035, 1), [(x, y, .11) for x in (-.93, -.07, .07, .93) for y in (.25, 1.0, 2.62)]), '#d4a017')
    for q in (-1, 1):
        k.B(.2, 2.9, .28, PIETRA, (q * 1.2, 1.45, .06))
        k.B(.3, .3, .36, '#cfc0a0', (q * 1.2, .15, .06))
        k.B(.3, .2, .36, '#cfc0a0', (q * 1.2, 2.68, .06))
    k.B(2.65, .25, .32, PIETRA, (0, 2.85, .06))
    k.B(2.85, .08, .42, '#cfc0a0', (0, 3.0, .08))
    k.metti(k.anello(.62, .05, PI, 6, 18), '#d4a017', (0, 2.2, .14))  # lunetta a raggiera e cerniere
    for i in range(1, 6):
        a = i * PI / 6
        k.metti(k.segmento((0, 2.2, .14), (math.cos(a) * .6, 2.2 + math.sin(a) * .6, .14), .02, 4), '#d4a017')
    for q in (-1, 1):
        for y in (.45, 1.5, 2.45):
            k.B(.34, .08, .04, '#3a3a42', (q * .8, y, .12), r=.01)
            k.S(.05, '#3a3a42', (q * .97, y, .13), sub=1)


@modello
def cornice(k):
    """Cornice dorata per un quadro di 1.5 x 1.6."""
    oro, oro2 = '#b8801f', '#d9a838'
    for q in (-1, 1):
        k.B(1.82, .15, .14, oro, (0, q * .84, .02))
        k.B(.15, 1.6, .14, oro, (q * .83, 0, .02))
        k.B(1.56, .05, .05, oro2, (0, q * .775, .09))
        k.B(.05, 1.52, .05, oro2, (q * .765, 0, .09))
        k.metti(k.copie(k.palla(.032, 1), [(-.75 + i * .15, q * .87, .1) for i in range(11)]), oro2)
        k.metti(k.copie(k.palla(.032, 1), [(q * .86, -.75 + i * .15, .1) for i in range(11)]), oro2)
    for x in (-.84, .84):
        for y in (-.85, .85):
            k.S(.11, oro2, (x, y, .07), (1, 1, .6))


@modello
def arazzo(k):
    """Stendardo da parete 1 x 2.4, centrato."""
    telo = k.nodo('GeometryNodeSubdivideMesh', Mesh=k.cubo(1.0, 2.2, .04), Level=4).outputs[0]
    sx = k.nodo('ShaderNodeSeparateXYZ', _0=k.nodo('GeometryNodeInputPosition').outputs[0]).outputs
    a = k.nodo('ShaderNodeMath', _0=sx[0], _1=14.0); a.operation = 'MULTIPLY'
    s = k.nodo('ShaderNodeMath', _0=a.outputs[0]); s.operation = 'SINE'
    p = k.nodo('ShaderNodeMath', _0=s.outputs[0], _1=.035); p.operation = 'MULTIPLY'
    off = k.nodo('ShaderNodeCombineXYZ', _1=p.outputs[0])
    k.metti(k.nodo('GeometryNodeSetPosition', Geometry=telo, Offset=off.outputs[0]).outputs[0], '@drappo', (0, .1, .04))
    for y in (.95, -.75):
        k.B(1.02, .09, .12, '#d4a017', (0, y, .04))
    for x in (-.25, .25):
        k.metti(k.cono(.25, 0, .3, 4), '@drappo', (x, -1.0, .04), (PI, PI / 4, 0), (1, 1, .12))
        k.S(.06, '#d4a017', (x, -1.32, .04))
    k.metti(k.segmento((-.62, 1.2, .06), (.62, 1.2, .06), .05), '#d4a017')
    for x in (-.65, .65):
        k.S(.085, '#d4a017', (x, 1.2, .06))


@modello
def scudo(k):
    """Scudo da parete di raggio .55, centrato, rivolto a +z."""
    k.Y(.55, .55, .1, '#d4a017', (0, 0, 0), (PI / 2, 0, 0), lati=28)
    k.metti(k.anello(.52, .06, ris=28), '#b8801f', (0, 0, .05))
    k.metti(k.anello(.3, .025, ris=20), '#b8801f', (0, 0, .07))
    k.metti(k.copie(k.palla(.045, 1), [(math.cos(i * PI / 6) * .42, math.sin(i * PI / 6) * .42, .07) for i in range(12)]), '#f0d58a')
    for x in (-.3, .3):
        k.metti(k.segmento((x * -2.2, -.72, -.02), (x * 2.2, .72, -.02), .03), LEGNO)


@modello
def dentelli(k):
    """Un metro di cornicione in cima alle pareti."""
    k.B(1.0, .06, .1, '#cdbf9f', (0, .07, 0), r=0)
    for i in range(4):
        k.B(.12, .11, .09, CAPPA, (-.375 + i * .25, -.01, -.005), r=0)


# ---------- esterno ----------
def _timpano(k, w, h, d, col, p):
    """Frontone triangolare: involucro di una base larga e di un colmo."""
    j = k.unisci(k.cubo(w, .02, d), k.muovi(k.cubo(.04, .02, d), (0, h, 0)))
    k.metti(k.nodo('GeometryNodeConvexHull', Geometry=j).outputs[0], col, p)


@modello
def facciata_finestra(k):
    k.B(1.7, 2.3, .14, LEGNO, (0, 0, 0))
    k.B(1.42, 2.02, .1, '#9bc3e0', (0, 0, .05))
    k.B(.08, 2.02, .08, LEGNO, (0, 0, .1))
    for y in (-.35, .35):
        k.B(1.42, .07, .08, LEGNO, (0, y, .1))
    k.B(2.1, .16, .42, PIETRA, (0, -1.22, .14))
    k.B(1.95, .2, .24, PIETRA, (0, 1.26, .08))
    _timpano(k, 2.1, .45, .26, PIETRA, (0, 1.36, .08))
    for q in (-1, 1):
        k.B(.34, 2.3, .09, '#2f6b4a', (q * 1.04, 0, .03))
        for i in range(9):
            k.B(.26, .06, .05, '#3f8a5f', (q * 1.04, -.95 + i * .24, .09), (.4, 0, 0))


@modello
def portale(k):
    """Ingresso del museo, centrato sulla porta, con scalini, colonne e timpano."""
    k.B(2.2, 3.4, .3, '#4a2c14', (0, 1.7, .1))
    for x in (-.55, .55):
        for y, h in ((.95, 1.2), (2.45, 1.35)):
            k.B(.75, h, .08, '#5e3a1e', (x, y, .27))
        k.metti(k.anello(.11, .03), '#d4a017', (x * .32, 1.7, .34))
    k.B(.05, 3.4, .34, '#2a1a0c', (0, 1.7, .1))
    for q in (-1, 1):
        x = q * 1.5
        k.B(.6, .25, .6, '#cfc0a0', (x, .12, .3))
        k.metti(k.onde(k.cono(.23, .19, 3.2, 48), 12, .09), PIETRA, (x, .2, .3))
        k.B(.6, .2, .6, '#cfc0a0', (x, 3.45, .3))
    k.B(3.8, .36, .8, PIETRA, (0, 3.72, .25))
    k.B(4.0, .1, .9, '#cfc0a0', (0, 3.93, .28))
    _timpano(k, 3.8, .95, .6, PIETRA, (0, 3.98, .25))
    k.S(.18, '#d4a017', (0, 4.3, .62), (1, 1, .4))
    for i, (w, z) in enumerate(((2.2, .5), (1.7, .9), (1.2, 1.3))):
        k.B(3.6 + i * .25, .3 + .3 * (2 - i), w, '#e6dece', (0, .15 + .15 * (2 - i), z / 2), r=.04)


@modello
def tetto(k):
    """Tetto a due falde con tegole, largo 22.8, sopra un edificio profondo 14 (y=0 = cima dei muri)."""
    for s in (-1, 1):
        k.B(22.8, .3, 8.2, '#b9553d', (0, 1.6, -7 + s * 3.4), (s * .42, 0, 0))
        tegola = k.muovi(k.cono(.17, .17, 1.0, 6), rot=(PI / 2 + s * .42, 0, 0), s=(1, 1, 1))
        pos = []
        for fila in range(8):
            d = -3.5 + fila * 1.0
            for i in range(50):
                x = -11.2 + i * .455 + (fila % 2) * .22
                pos.append((x, 1.6 - s * math.sin(.42) * d + .2, -7 + s * 3.4 + math.cos(.42) * d))
        k.metti(k.copie(tegola, pos), '#c96546' if s > 0 else '#b9553d')
    k.metti(k.segmento((-11.4, 3.35, -7), (11.4, 3.35, -7), .24, 8), '#9a4430')
    for x in (-8, 7):
        k.B(.9, 2.2, .9, '#c9785a', (x, 2.9, -9))
        k.B(1.15, .2, 1.15, '#8a6a5a', (x, 4.05, -9))
    k.B(22.6, .5, 14.6, '#b8a98a', (0, .1, -7), r=.08)
    k.metti(k.copie(k.scatola(.3, .24, .24, .03), [(-11 + i * .55, -.26, .2) for i in range(41)]), PIETRA)


@modello
def insegna(k):
    """Telaio del cartellone MUSEO DELLA STORIA (8 x 1.5)."""
    for y in (-.83, .83):
        k.B(8.3, .16, .34, '#d4a017', (0, y, 0))
    for x in (-4.1, 4.1):
        k.B(.16, 1.8, .34, '#d4a017', (x, 0, 0))
        k.S(.2, '#d4a017', (x, 1.02, 0))
    for x in (-3.4, 3.4):
        k.B(.18, 1.2, .18, '#4a3a2a', (x, -1.0, -.1))
        k.metti(k.segmento((x, -1.55, -.1), (x + (.9 if x < 0 else -.9), -.8, -.1), .06), '#4a3a2a')
    for x in (-2.5, 0, 2.5):  # lampade
        k.metti(k.bezier((x, .9, 0), (x, 1.3, .1), (x, 1.3, .5), (x, 1.05, .55), .03), '#4a3a2a')
        k.Y(.18, .05, .18, '#2a2a30', (x, 1.0, .55))
        k.S(.08, '!ffe9a0', (x, .9, .55))


def _veicolo(k, L, H, col, finestrini):
    k.B(L, H * .52, 2.2, col, (0, .6 + H * .26, 0), r=.12)
    k.B(L * .92, H * .42, 2.12, col, (-L * .02, .6 + H * .7, 0), r=.12)
    k.B(L * .94, .14, 2.16, '#fff8c0', (-L * .02, .6 + H * .93, 0))
    w = L * .84 / finestrini
    for i in range(finestrini):
        x = -L * .44 + w * (i + .5)
        k.B(w * .82, H * .28, 2.16, '#bfe3f7', (x, .6 + H * .7, 0), r=.05)
    k.B(.08, H * .34, 1.8, '#bfe3f7', (L * .45, .6 + H * .66, 0))
    k.B(L * 1.01, .1, 2.24, '#c0392b', (0, .6 + H * .46, 0))
    for x in (-L * .32, L * .32):
        for z in (-1.1, 1.1):
            s = 1 if z > 0 else -1
            k.metti(k.anello(.4, .16, ris=20, lati=8), '#222222', (x, .55, z))
            k.Y(.3, .3, .3, '#b8bcc4', (x, .55, z), (PI / 2, 0, 0), lati=14)
            k.S(.1, '#6a6e76', (x, .55, z + s * .16))
            k.metti(k.anello(.66, .08, PI, 6, 14), '#3a3a40', (x, .55, z + s * .02))
    for z in (-.75, .75):
        k.S(.16, '!fff3b0', (L * .5, .95, z), (.4, 1, 1))
        k.S(.13, '#d62839', (-L * .5, .95, z), (.4, 1, 1))
    for x in (-L * .51, L * .51):
        k.B(.18, .2, 2.1, '#8a8f99', (x, .68, 0))
    for z in (-1.2, 1.2):
        k.B(.14, .3, .2, '#2a2a30', (L * .43, .6 + H * .66, z))


@modello
def bus(k):
    _veicolo(k, 7.5, 2.6, '#f5c542', 7)


@modello
def taxi(k):
    _veicolo(k, 4.2, 1.5, '#f1d12e', 3)
    k.B(.8, .3, .5, '#fff8c0', (0, 2.4, 0))
    k.B(.6, .14, .52, '#222222', (0, 2.4, 0))


@modello
def muretto(k):
    """Tratto di recinzione lungo .8, lungo x: muretto basso e ferro battuto."""
    k.B(.8, .34, .34, '#cfc7b6', (0, .17, 0))
    k.B(.8, .09, .42, '#d8d0c0', (0, .38, 0))
    for x in (-.27, 0, .27):
        k.Y(.028, .028, .5, '#3a3a44', (x, .65, 0), lati=5)
        k.Y(.06, 0, .13, '#3a3a44', (x, .96, 0), lati=4)
    k.B(.8, .045, .06, '#3a3a44', (0, .78, 0))


@modello
def pilastro(k):
    k.B(.72, .2, .72, '#cfc7b6', (0, .1, 0))
    k.B(.56, 1.1, .56, '#d8d0c0', (0, .7, 0))
    k.B(.72, .12, .72, '#cfc7b6', (0, 1.3, 0))
    k.S(.2, '#cfc7b6', (0, 1.52, 0))
