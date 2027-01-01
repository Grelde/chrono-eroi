"""I grandi allestimenti delle sale."""
import math
from piante_arredi import modello, PI

OSSO, OSSO2 = '#f6eed8', '#ddd0ae'


def _pedana(k):
    k.B(3.6, .4, 8.4, '#8a6a3a', (0, .2, 0))
    k.B(3.0, .1, 7.8, '#a9854d', (0, .45, 0))
    k.metti(k.copie(k.palla(.07, 1), [(x, .22, -3.9 + i * .65) for i in range(13) for x in (-1.82, 1.82)]), '#c9a15a')


def _base(k, w=6.2, d=6.2, piano='#d8c28a'):
    k.B(w, .4, d, '#8a6a3a', (0, .2, 0))
    k.B(w - .4, .1, d - .4, piano, (0, .45, 0))


def _scheletro_asse(k, punti, r0, r1):
    """Vertebre con la spina lungo una curva: punti = [(x, y)] lungo l'asse x."""
    n = len(punti)
    for i, (x, y) in enumerate(punti):
        r = r0 + (r1 - r0) * i / max(1, n - 1)
        k.S(r, OSSO, (x, y, 0), (.8, 1, 1), 1)
        k.Y(r * .4, 0, r * 2.2, OSSO2, (x - .05, y + r * 1.6, 0), (0, 0, .25), lati=5)


# Gli scheletri sono scritti lungo x e poi il gioco li gira di -90 gradi.
def _z(x, y, z):
    return (-z, y, x)


@modello
def trex(k):
    _pedana(k)

    def S(r, x, y, z, s=(1, 1, 1), sub=2):
        k.S(r, OSSO, _z(x, y, z), (s[2], s[1], s[0]), sub)

    def seg(a, b, r, col=OSSO):
        k.metti(k.segmento(_z(*a), _z(*b), r, 7), col)

    def curva(a, h1, h2, b, r0, r1=None, col=OSSO):
        k.metti(k.bezier(_z(*a), _z(*h1), _z(*h2), _z(*b), r0, r1, 6), col)

    spina = [(-7 + i * .4, 1.0 + i * .19) for i in range(9)] + [(-3.3 + i * .42, 2.75 + math.sin(i * .35) * .2) for i in range(12)] + [(1.75 + i * .3, 3.1 + i * .24) for i in range(8)]
    for i, (x, y) in enumerate(spina):
        r = .06 + .16 * min(1, i / 12) - (.04 if i > 22 else 0)
        S(r, x, y, 0, (.85, 1, 1), 1)
        k.Y(r * .35, 0, r * 2.4, OSSO2, _z(x - .04, y + r * 1.7, 0), lati=4)
    for i in range(8):  # costole
        x = -1.6 + i * .4
        h = math.sin((i + 1) / 9 * PI) * .9 + .55
        y = 2.75 + math.sin((x + 3.3) / .42 * .35) * .2
        for q in (-1, 1):
            curva((x, y, 0), (x + .05, y + .05, q * h), (x + .25, y - h * .9, q * h * .9), (x + .3, y - h * 1.3, q * .12), .08, .025)
    seg((-.9, 1.55, 0), (1.3, 1.95, 0), .07)
    for q in (.62, -.62):  # zampe posteriori: femore, tibia, piede con artigli
        seg((-.5, 2.75, q * .6), (.25, 1.8, q), .2)
        seg((.25, 1.8, q), (-.55, .85, q), .14)
        seg((-.55, .85, q), (-.2, .6, q), .12)
        for p in ((.25, .56, q), (.4, .56, q + .22), (.4, .56, q - .22)):
            seg((-.2, .6, q), p, .07)
            k.Y(.08, 0, .28, OSSO2, _z(p[0] + .12, p[1], p[2]), (PI / 2 + .2, 0, 0), lati=5)
        for x, y in ((-.5, 2.75), (.25, 1.8), (-.55, .85)):
            S(.22, x, y, q * (.6 if y > 2 else 1), sub=1)
    for q in (.38, -.38):  # braccine
        seg((2.1, 3.0, q), (2.35, 2.45, q * 1.2), .07)
        seg((2.35, 2.45, q * 1.2), (2.8, 2.55, q * 1.2), .055)
        for d in (-.08, .08):
            seg((2.8, 2.55, q * 1.2), (3.0, 2.42, q * 1.2 + d), .03)
    # cranio
    S(.45, 4.05, 5.15, 0, (1, .85, .9))
    k.B(.62, .42, 1.15, OSSO, _z(4.55, 5.05, 0), r=.12)
    k.B(.56, .16, 1.2, OSSO, _z(4.45, 4.55, 0), (.16, 0, 0), r=.06)
    for q in (-.28, .28):
        k.metti(k.anello(.15, .06), OSSO2, _z(4.2, 5.28, q * 1.25), (0, PI / 2, 0))
        S(.09, 4.2, 5.28, q * 1.2, sub=1)
        for i in range(6):
            k.Y(.055, 0, .2, '#ffffff', _z(4.2 + i * .15, 4.79, q * .82), (PI, 0, 0), lati=5)
            k.Y(.045, 0, .15, '#ffffff', _z(4.25 + i * .15, 4.68, q * .78), lati=5)


@modello
def mammut(k):
    _pedana(k)

    def S(r, x, y, z, s=(1, 1, 1), sub=2, col=OSSO):
        k.S(r, col, _z(x, y, z), (s[2], s[1], s[0]), sub)

    def curva(a, h1, h2, b, r0, r1=None, col=OSSO):
        k.metti(k.bezier(_z(*a), _z(*h1), _z(*h2), _z(*b), r0, r1, 8), col)

    for i in range(12):
        x, y = -2.4 + i * .42, 3.6 + math.sin(i / 11 * PI) * .5
        S(.2, x, y, 0, (.85, 1, 1), 1)
        k.Y(.07, 0, .3 + math.sin(i / 11 * PI) * .35, OSSO2, _z(x - .06, y + .35, 0), lati=5)
    for i in range(8):
        x = -1.5 + i * .42
        r = 1.0 + math.sin(i / 7 * PI) * .3
        y = 3.6 + math.sin((x + 2.4) / 4.62 * PI) * .5
        for q in (-1, 1):
            curva((x, y, 0), (x, y + .1, q * r), (x + .15, y - r, q * r), (x + .2, y - r * 1.55, q * .25), .09, .03)
    for x in (-2, 2):
        for q in (-.8, .8):
            curva((x, 3.5, q * .6), (x, 3.0, q), (x + (.3 if x > 0 else -.3), 2.0, q), (x, 1.85, q), .2, .17)
            curva((x, 1.85, q), (x, 1.4, q), (x + .1, 1.0, q), (x + .05, .65, q), .17, .2)
            S(.26, x, 1.85, q, sub=1)
            for d in (-.16, 0, .16):
                S(.1, x + .2, .6, q + d, sub=1)
        S(.45, x, 3.45, 0, (1.2, .7, 1.3), 1)
    S(.78, 3.0, 4.15, 0, (1, 1.15, 1))
    S(.5, 3.4, 3.45, 0, (.9, 1.3, .9))
    for q in (-.42, .42):
        S(.14, 3.72, 4.15, q, col='#5a4a38')
        curva((3.5, 3.1, q), (4.4, 1.3, q * 1.8), (5.4, 1.2, q * 2.6), (5.0, 2.9, q * .6), .17, .02, '#fff8e8')
    curva((3.75, 3.5, 0), (4.3, 3.0, 0), (3.9, 1.6, 0), (4.35, .9, 0), .2, .07)


@modello
def uova(k):
    k.Y(1.9, 1.7, .5, '#9a7a4a', (0, .25, 0), lati=24)
    for giro, (r, y) in enumerate(((1.6, .55), (1.45, .7), (1.7, .45))):
        k.metti(k.gobbe(k.anello(r, .16, lati=7, ris=40), .2, 4), '#c9a15a' if giro % 2 else '#b08a45', (0, y, 0), (PI / 2, 0, 0))
    for i in range(60):  # rametti
        a = i * 2.4
        k.metti(k.segmento((0, 0, 0), (.7, .1 * (i % 3), .2), .035, 4), '#8a6a3a', (math.cos(a) * 1.5, .6 + (i % 4) * .05, math.sin(a) * 1.5), (0, -a + 1.2, 0))
    for x, z, s in ((0, 0, 1.1), (.75, .35, .95), (-.7, .4, .95), (.15, -.8, .95)):
        uovo = k.S(.55 * s, '#efe3c8', (x, .5 + .75 * s, z), (1, 1.35, 1), 3)
        k.metti(k.sparsi(uovo, k.palla(.035, 1), 9, .2, int(s * 100 + x * 7)), '#8a6a4a')


@modello
def bivacco(k):
    k.Y(2.6, 2.6, .08, '#9b8466', (0, .04, 0), lati=32)
    for i in range(12):
        a = i / 12 * 2 * PI
        k.metti(k.gobbe(k.palla(.27, 2), .16, 4), '#7d7468', (math.cos(a) * 1.1, .2, math.sin(a) * 1.1), (0, a * 3, 0), (1, .8, 1))
    for i in range(5):
        a = i * 2 * PI / 5
        k.metti(k.segmento((math.cos(a) * .9, .12, math.sin(a) * .9), (math.cos(a + 2.9) * .25, .5, math.sin(a + 2.9) * .25), .11, 8), '#6b4423')
        k.S(.11, '#c9a06a', (math.cos(a) * .9, .12, math.sin(a) * .9))
    for x, z in ((-1.9, 1.4), (1.9, -1.2)):
        k.metti(k.segmento((x - .6, .25, z), (x + .6, .25, z), .23, 10), '#8a6a3a')
        for q in (-.62, .62):
            k.Y(.17, .17, .03, '#d9b98a', (x + q, .25, z), (0, 0, PI / 2), lati=10)
    # telaio per le pelli
    for x in (-2.0, -.6):
        k.metti(k.segmento((x, 0, -1.7), (x, 1.6, -1.8), .06), '#6b4423')
    k.metti(k.segmento((-2.15, 1.55, -1.8), (-.45, 1.55, -1.8), .05), '#6b4423')
    k.metti(k.gobbe(k.scatola(1.15, .95, .08), .08, 3), '#a9743f', (-1.3, .98, -1.78))
    # cenere e sassolini, spiedo, pelli per sedersi, vasi e lance
    k.metti(k.gobbe(k.tronco_cono(.85, .6, .08, 24), .06, 5), '#5a4a38', (0, .1, 0))
    for i in range(34):
        a = i * 2 * PI / 34
        k.metti(k.palla(.07 + .03 * (i % 3), 1), '#8a8174', (math.cos(a) * 2.38, .1, math.sin(a) * 2.38), s=(1, .6, 1))
    for q in (-1, 1):
        k.metti(k.segmento((q * 1.18, 0, .12), (q * 1.02, 1.3, 0), .05), '#6b4423')
        k.metti(k.segmento((q * 1.18, 0, -.14), (q * 1.02, 1.3, 0), .05), '#6b4423')
    k.metti(k.segmento((-1.2, 1.2, 0), (1.2, 1.2, 0), .035), '#6b4423')
    for p, r in (((1.55, .1, .85), .5), ((-1.55, .1, -.45), .55), ((.3, .1, 1.85), .45)):
        k.metti(k.gobbe(k.tronco_cono(r, r * .92, .07, 20), .16, 3.5), '#8b5e2e', p, s=(1.2, 1, .85))
    for p, h in (((1.55, .32, -.2), .5), ((1.85, .26, .2), .36)):
        k.metti(k.tronco_cono(.2, .13, h, 16), '#9a4430', p)
        k.metti(k.anello(.14, .03, lati=5), '#c4572f', (p[0], p[1] + h / 2, p[2]), (PI / 2, 0, 0))
    for i in range(3):
        x = 1.0 + i * .22
        k.metti(k.segmento((x, 0, -1.9), (x + .12, 1.9, -2.05), .028), '#8a6a3a')
        k.metti(k.tronco_cono(.07, 0, .26, 4), '#7d7468', (x + .13, 2.02, -2.06), s=(1, 1, .4))


@modello
def capanna(k):
    k.Y(2.5, 2.4, 1.8, '#b08a5a', (0, .9, 0), lati=28)
    for y in (.45, .95, 1.45):
        k.metti(k.anello(2.47, .045, ris=40), '#8a6a3a', (0, y, 0), (PI / 2, 0, 0))
    for i in range(16):
        a = i / 16 * 2 * PI
        if abs(a - PI / 2) < .3:
            continue
        k.metti(k.segmento((math.cos(a) * 2.5, 0, math.sin(a) * 2.5), (math.cos(a) * 2.46, 1.95, math.sin(a) * 2.46), .09), '#6b4423')
    # tetto di paglia a strati
    for i, (r0, r1, y) in enumerate(((3.1, 2.1, 2.15), (2.4, 1.4, 2.7), (1.7, .7, 3.25), (1.0, .08, 3.8))):
        k.metti(k.onde(k.cono(r0, r1, .75, 72), 36, .035), '#d8b45a' if i % 2 == 0 else '#c9a24a', (0, y - .38, 0))
    for i in range(5):
        a = i * 2 * PI / 5
        k.metti(k.segmento((0, 4.0, 0), (math.cos(a) * .35, 4.6, math.sin(a) * .35), .045, 5), '#6b4423')
    k.B(1.0, 1.5, .3, '#3a2414', (0, .75, 2.36), r=.1)
    for x in (-.6, .6):
        k.metti(k.segmento((x, 0, 2.55), (x, 1.62, 2.55), .1), '#6b4423')
    k.metti(k.segmento((-.75, 1.62, 2.55), (.75, 1.62, 2.55), .1), '#6b4423')
    for i in range(22):  # spighe
        x, z = 2.9 + math.sin(i * 2.1) * .45, -1.5 + i * .14
        k.metti(k.segmento((x, 0, z), (x + math.sin(i) * .15, .85, z + .1), .022, 4), '#d9b24a')
        k.S(.06, '#e8c860', (x + math.sin(i) * .15, .92, z + .1), (.8, 1.8, .8), 1)


@modello
def megaliti(k):
    k.B(6.6, .15, 2.4, '#8bb070', (0, .07, 0))

    def pietra(w, h, d, p, seme, rot=(0, 0, 0)):
        g = k.muovi(k.scatola(w, h, d, .12))
        s = k.nodo('GeometryNodeSubdivideMesh', Mesh=g, Level=3).outputs[0]
        k.metti(k.gobbe(s, .14, 1.4 + seme * .13), '#9a958c' if seme % 2 else '#8f8a82', p, rot)

    pietra(1.2, 3.6, 1.2, (-1.8, 1.8, 0), 1)
    pietra(1.2, 3.6, 1.2, (1.8, 1.8, 0), 2)
    pietra(5.0, .9, 1.3, (0, 4.05, 0), 3)
    pietra(.9, 2.6, .9, (3.3, 1.3, -.6), 4, (0, .3, -.06))
    for i in range(40):
        x, z = -3.1 + (i * 1.37) % 6.2, -1.0 + (i * .73) % 2.0
        k.Y(.05, 0, .25 + (i % 3) * .08, '#5f9a48', (x, .26, z), (0, 0, math.sin(i) * .3), lati=4)


@modello
def colli(k):
    k.Y(3.5, 3.3, .7, '#8a6a3a', (0, .35, 0), lati=40)
    k.Y(3.15, 3.15, .12, '#9fbf74', (0, .76, 0), lati=40)
    k.metti(k.bezier((-2.0, .84, -2.4), (-3.3, .84, -.8), (-2.0, .84, .6), (-2.1, .84, 2.3), .26, lati=8), '#4f9fd9', s=(1, 1, 1))
    k.S(.22, '#9fbf74', (-2.5, .95, .2), (1.6, .4, .8))
    for i, (x, z, r) in enumerate(((-1.4, -1.2, .8), (-.2, -1.9, .7), (1.2, -1.6, .75), (1.8, -.2, .7), (1.2, 1.4, .8), (-.3, 1.5, .7), (-1.6, .4, .85))):
        colle = k.S(r, '#7fa35a' if i % 2 else '#8cb066', (x, .8, z), (1, .55, 1), 3)
        k.metti(k.sparsi(colle, k.muovi(k.cono(.055, 0, .2, 6), (0, .0, 0)), 7, .24, i + 2), '#3f7d3a')
        for j in range(3):  # capanne e case
            a = j * 2.1 + i
            hx, hz = x + math.cos(a) * r * .35, z + math.sin(a) * r * .35
            y = .8 + r * .52
            k.B(.2, .16, .16, '#f1e6cc', (hx, y, hz), (0, a, 0))
            k.Y(.17, 0, .13, '#b5502e', (hx, y + .14, hz), (0, a, 0), lati=4)
    for i in range(36):  # mura con merli
        a = i / 36 * 2 * PI
        rot = (0, -a + PI / 2, 0)
        k.B(.52, .3, .18, '#d9cbb0', (math.cos(a) * 2.95, .98, math.sin(a) * 2.95), rot)
        k.B(.2, .14, .2, '#c9b99a', (math.cos(a) * 2.95, 1.18, math.sin(a) * 2.95), rot)
    t = (-1.6, 1.3, .4)
    k.B(.75, .14, .55, '#f1e6cc', t)
    for i in range(4):
        for z in (-.2, .2):
            k.Y(.035, .035, .36, '#f1e6cc', (t[0] - .27 + i * .18, 1.54, t[2] + z), lati=8)
    k.Y(.56, 0, .25, '#b5502e', (t[0], 1.84, t[2]), (0, PI / 4, 0), lati=4)


@modello
def nave(k):
    """Quinquereme con il corvo."""
    k.B(2.4, .4, 6.6, '#6b5a44', (0, .2, 0))
    for i in range(14):  # onde
        k.metti(k.anello(.28, .04, PI, 5, 10), '#4f9fd9', (-.95 + (i % 2) * 1.9, .4, -3 + i * .45), (0, PI / 2, 0))
    scafo = k.nodo('GeometryNodeSubdivideMesh', Mesh=k.cubo(1.6, 1.0, 5.8), Level=4).outputs[0]
    pos = k.nodo('GeometryNodeInputPosition').outputs[0]
    sep = k.nodo('ShaderNodeSeparateXYZ', _0=pos).outputs
    # sezione rastremata a prua e poppa, chiglia stretta, estremita' rialzate
    u = k.nodo('ShaderNodeMath', _0=sep[1], _1=2.9); u.operation = 'DIVIDE'
    u2 = k.nodo('ShaderNodeMath', _0=u.outputs[0], _1=4.0); u2.operation = 'POWER'
    u2a = k.nodo('ShaderNodeMath', _0=u.outputs[0]); u2a.operation = 'ABSOLUTE'
    u2.inputs[0].default_value = 0
    k.t.links.new(u2a.outputs[0], u2.inputs[0])
    chiglia = k.nodo('ShaderNodeMapRange', Value=sep[2], _1=-.5, _2=.5, _3=.45, _4=1.0).outputs[0]
    punta = k.nodo('ShaderNodeMapRange', Value=u2.outputs[0], _3=1.0, _4=.12).outputs[0]
    largo = k.nodo('ShaderNodeMath', _0=chiglia, _1=punta); largo.operation = 'MULTIPLY'
    x = k.nodo('ShaderNodeMath', _0=sep[0], _1=largo.outputs[0]); x.operation = 'MULTIPLY'
    su = k.nodo('ShaderNodeMath', _0=u2.outputs[0], _1=.55); su.operation = 'MULTIPLY'
    z = k.nodo('ShaderNodeMath', _0=sep[2], _1=su.outputs[0]); z.operation = 'ADD'
    q = k.nodo('ShaderNodeCombineXYZ', _0=x.outputs[0], _1=sep[1], _2=z.outputs[0])
    k.metti(k.nodo('GeometryNodeSetPosition', Geometry=scafo, Position=q.outputs[0]).outputs[0], '#7a4a22', (0, 1.0, 0))
    k.Y(.3, 0, 1.2, '#b8a24a', (0, .75, 3.35), (PI / 2, 0, 0), lati=6)
    k.B(1.3, .1, 4.4, '#c49a5c', (0, 1.55, 0))
    for q_ in (-1, 1):
        for i in range(11):
            z_ = -2.0 + i * .38
            k.metti(k.segmento((q_ * .6, 1.25, z_), (q_ * 1.75, .42, z_ + .1), .028, 4), '#5a3415')
            k.B(.05, .08, .24, '#c49a5c', (q_ * 1.72, .45, z_ + .09), (0, 0, q_ * .9))
        for i in range(8):  # scudi
            k.S(.17, '#b3222f' if i % 2 else '#d4a017', (q_ * .72, 1.68, -1.7 + i * .48), (.3, 1, 1))
        k.S(.09, '#ffffff', (q_ * .52, 1.3, 2.35), (.4, 1, 1.3))
    k.metti(k.bezier((0, 1.3, -2.8), (0, 2.0, -3.4), (0, 2.8, -3.3), (0, 2.7, -2.7), .1, .04), '#5a3415')
    k.Y(.07, .06, 3.0, '#5a3415', (0, 3.0, -.4), lati=8)
    k.metti(k.segmento((-1.2, 4.15, -.38), (1.2, 4.15, -.38), .05), '#5a3415')
    vela = k.nodo('GeometryNodeSubdivideMesh', Mesh=k.cubo(2.2, 1.5, .04), Level=4).outputs[0]
    p2 = k.nodo('ShaderNodeSeparateXYZ', _0=k.nodo('GeometryNodeInputPosition').outputs[0]).outputs
    a = k.nodo('ShaderNodeMath', _0=p2[0], _1=1.43); a.operation = 'MULTIPLY'
    c = k.nodo('ShaderNodeMath', _0=a.outputs[0]); c.operation = 'COSINE'
    pancia = k.nodo('ShaderNodeMath', _0=c.outputs[0], _1=-.32); pancia.operation = 'MULTIPLY'
    off = k.nodo('ShaderNodeCombineXYZ', _1=pancia.outputs[0])
    k.metti(k.nodo('GeometryNodeSetPosition', Geometry=vela, Offset=off.outputs[0]).outputs[0], '#e9dcc0', (0, 3.38, -.3))
    k.B(.4, .06, 1.6, '#5a3415', (0, 2.2, 2.2), (-.6, 0, 0))
    k.Y(.09, 0, .35, '#b8c0cc', (0, 1.55, 2.95), (PI, 0, 0), lati=6)


def _viso(k, p, r, col_occhi='#3a3a3a', col=None):
    for q in (-1, 1):
        k.S(r * .13, col_occhi, (p[0] + q * r * .36, p[1] + r * .1, p[2] + r * .9), sub=1)
    if col:
        k.S(r * .17, col, (p[0], p[1] - r * .15, p[2] + r * .98), (.8, 1.5, 1), 1)


@modello
def statua(k):
    mb = '#f3efe6'
    k.B(1.6, 1.4, 1.6, '#e8dfcc', (0, .7, 0), r=.07)
    k.B(1.85, .16, 1.85, '#d5cab2', (0, 1.45, 0))
    k.B(1.8, .14, 1.8, '#d5cab2', (0, .07, 0))
    k.B(1.0, .7, .05, '#d5cab2', (0, .75, .82))
    for i in range(3):
        k.B(.75 - i * .1, .05, .03, '#9a8f78', (0, .92 - i * .16, .85))
    k.metti(k.onde(k.cono(.56, .34, 1.7, 56), 9, .1), mb, (0, 1.53, 0))
    k.metti(k.bezier((-.35, 3.1, .1), (.2, 2.9, .55), (.5, 2.2, .45), (.3, 1.6, .5), .11, .06), mb)
    k.S(.42, mb, (0, 3.15, 0), (1, .85, .8))
    k.S(.25, mb, (0, 3.82, 0), sub=3)
    base = k.S(.26, '#e0d8c6', (0, 3.9, -.04), (1, .8, 1))
    k.metti(k.sparsi(base, k.palla(.06, 1), 30, .09, 3), '#e0d8c6')
    _viso(k, (0, 3.82, 0), .25, '#9a8f78', mb)
    k.metti(k.bezier((.38, 3.35, 0), (.7, 3.0, .1), (.7, 3.2, .5), (.62, 3.75, .5), .11, .07), mb)
    k.S(.09, mb, (.62, 3.84, .5))
    k.metti(k.bezier((-.4, 3.3, 0), (-.65, 2.8, 0), (-.6, 2.5, .2), (-.35, 2.4, .4), .11, .07), mb)
    k.metti(k.segmento((-.32, 2.28, .45), (-.3, 2.6, .5), .06), '#e8d3a8')


@modello
def colosseo(k):
    tr, dk = '#e6d3a8', '#9a8462'
    k.Y(3.2, 3.0, .6, '#8a6a3a', (0, .3, 0), lati=40)
    k.Y(1.55, 1.55, .06, '#d9c08a', (0, .65, 0), lati=32, s=(1, 1, .75))
    for i in range(48):
        a = i / 48 * 2 * PI
        # il lato crollato: meno piani
        piani = 4 if not (.9 < a < 2.6) else (2 if 1.3 < a < 2.2 else 3)
        rot = (0, -math.atan2(math.sin(a) * .82, math.cos(a)) + PI / 2, 0)
        for piano in range(piani):
            y = .66 + piano * .46
            if i % 2 == 0:
                k.B(.14, .46, .26, tr, (math.cos(a) * 2.5, y + .23, math.sin(a) * 2.5 * .82), rot, r=.02)
            k.B(.36, .1, .28, tr, (math.cos(a) * 2.5, y + .42, math.sin(a) * 2.5 * .82), rot, r=.02)
            if piano < 3:
                k.metti(k.anello(.1, .035, PI, 4, 6), tr, (math.cos(a + PI / 48) * 2.5, y + .24, math.sin(a + PI / 48) * 2.5 * .82), (0, rot[1], 0))
    for r, y in ((2.1, .85), (1.85, 1.1), (1.62, .72)):
        k.metti(k.anello(r, .13, ris=48, lati=4), dk, (0, y, 0), (PI / 2, 0, 0), (1, 1, .82))
    for x in (-1.0, -.35, .35, 1.0):  # sotterranei
        k.B(.08, .06, 1.5 - abs(x) * .5, dk, (x, .7, 0))


@modello
def colosso(k):
    mb, ombra = '#f0ebdf', '#e0d8c6'
    k.B(2.4, .9, 2.4, '#d5cab2', (-1.2, .45, 0), r=.09)
    k.B(2.55, .14, 2.55, '#c4b89e', (-1.2, .9, 0))
    k.B(1.8, .7, 1.8, '#d5cab2', (1.7, .35, .4), r=.09)
    k.Y(.48, .42, .55, mb, (-1.2, 1.2, 0), lati=16)
    k.S(.95, mb, (-1.2, 2.25, 0), (.95, 1.18, .95), 3)
    calotta = k.S(.96, ombra, (-1.2, 2.55, -.12), (1.0, .85, 1.0), 3)
    k.metti(k.sparsi(calotta, k.palla(.13, 1), 14, .2, 8), ombra)
    for q in (-1, 1):
        k.S(.2, '#ffffff', (-1.2 + q * .33, 2.38, .8), (1.1, .75, .5))
        k.S(.085, '#3a3a3a', (-1.2 + q * .33, 2.38, .9))
        k.metti(k.anello(.24, .05, PI, 6, 10), mb, (-1.2 + q * .33, 2.45, .86))
        k.S(.2, mb, (-1.2 + q * .9, 2.2, 0), (.4, 1, .7))
    k.Y(.14, .03, .5, mb, (-1.2, 2.1, .97), (.2, 0, 0), lati=8)
    k.metti(k.bezier((-1.45, 1.75, .8), (-1.3, 1.68, .95), (-1.1, 1.68, .95), (-.95, 1.75, .8), .05), '#cfc4ac')
    k.S(.3, mb, (-1.2, 1.55, .6), (1.2, .7, .9))
    p = (1.7, .7, .4)
    k.B(.95, .5, 1.0, mb, (p[0], p[1] + .25, p[2]), r=.12)
    for i in range(4):
        x = p[0] - .33 + i * .22
        su = 1.5 if i == 1 else .75
        k.metti(k.segmento((x, p[1] + .4, p[2] + .3), (x, p[1] + .4 + su, p[2] + .3), .1, 8), mb)
        k.S(.1, mb, (x, p[1] + .4 + su, p[2] + .3))
        k.B(.12, .14, .04, ombra, (x, p[1] + .32 + su, p[2] + .4))


@modello
def lamassu(k):
    st, dk, bd = '#d9cdb2', '#b9aa88', '#5a4a34'
    k.B(5.6, .4, 3.2, '#8a6a3a', (0, .2, 0))
    k.B(5.2, .1, 2.8, '#cfc6b0', (0, .45, 0))
    k.B(3.4, 1.4, 1.2, st, (-.1, 2.05, 0), r=.12)
    for x, z in ((-1.3, .5), (-1.3, -.5), (1.2, .5), (1.2, -.5), (1.75, .2)):
        k.Y(.24, .2, 1.0, st, (x, 1.15, z), lati=10)
        k.B(.55, .2, .5, dk, (x + .05, .6, z))
    for i in range(10):
        for j in range(3):
            k.S(.1, dk, (-1.5 + i * .3, 1.55 + j * .2 + (i % 2) * .08, .62), (1, 1, .4), 1)
    k.B(1.0, 1.2, 1.0, st, (1.85, 3.05, 0), r=.12)
    for q in (-1, 1):
        k.S(.1, '#3a3a3a', (2.36, 3.3, q * .24), (.5, .7, 1.2), 1)
        k.B(.1, .07, .34, bd, (2.37, 3.46, q * .24), (q * .2, 0, 0))
    k.Y(.12, .05, .35, st, (2.42, 3.1, 0), (0, 0, -.25), lati=6)
    for j in range(5):  # barba a riccioli
        for i in range(4):
            z = -.33 + i * .22
            k.S(.12, bd, (2.32 - j * .02, 2.82 - j * .17, z), sub=1)
    for j in range(5):
        for q in (-1, 1):
            k.S(.14, bd, (1.6 - j * .03, 3.35 - j * .2, q * .55), sub=1)
    k.Y(.56, .6, .6, dk, (1.85, 3.95, 0), lati=18)
    for y in (3.72, 3.95, 4.22):
        k.metti(k.anello(.59, .045), '#d4a017', (1.85, y, 0), (PI / 2, 0, 0))
    k.metti(k.copie(k.tronco_cono(.08, 0, .2, 5), [(1.85 + math.cos(i * PI / 6) * .5, 4.3, math.sin(i * PI / 6) * .5) for i in range(12)]), '#d4a017')
    for q in (-1, 1):
        for i in range(8):  # piume
            for fila, (col, lung) in enumerate(((dk, 2.3), ('#9c8c6c', 1.5))):
                t = i / 8
                a = (.9 - t * 1.1, 2.55 + t * 1.5, q * (.66 + fila * .08))
                b = (-1.5 - (1 - t) * .5 + (1 - lung / 2.3), 3.0 + t * 1.55, q * (.85 + fila * .08))
                k.metti(k.bezier(a, (a[0] - .6, a[1] + .3, a[2]), (b[0] + .6, b[1] + .1, b[2]), b, .13, .035, 5), col)
    k.metti(k.bezier((-1.75, 2.4, 0), (-2.5, 2.3, 0), (-2.0, 1.2, 0), (-2.35, .9, 0), .09, .05), st)
    k.S(.18, bd, (-2.35, .8, 0), (1, 1.6, 1))


@modello
def ziggurat(k):
    _base(k)
    br, br2 = '#c9a26a', '#b48a55'
    for w, h, d, z, y, col in ((4.6, .9, 3.8, .2, .95, br), (3.2, .7, 2.6, 0, 1.75, br2), (2.0, .6, 1.6, -.15, 2.4, br)):
        k.B(w, h, d, col, (0, y, z))
        k.B(w + .14, .1, d + .14, '#d8b880', (0, y + h / 2, z))
        n = int(w / .5)
        lesena = k.scatola(.14, h - .1, .08, .02)
        k.metti(k.copie(lesena, [(-w / 2 + .25 + i * (w - .5) / (n - 1), y - .03, z + s * d / 2) for i in range(n) for s in (-1, 1)]), col)
        m = int(d / .5)
        k.metti(k.copie(k.scatola(.08, h - .1, .14, .02), [(s * w / 2, y - .03, z - d / 2 + .25 + i * (d - .5) / (m - 1)) for i in range(m) for s in (-1, 1)]), col)
    k.B(1.0, .55, .8, '#2f5fa8', (0, 2.97, -.2))
    k.B(1.16, .1, .96, '#d4a017', (0, 3.27, -.2))
    k.B(.24, .36, .05, '#3a2414', (0, 2.9, .21))
    for i in range(13):  # scalinata centrale
        k.B(.6, .09, .2, '#e0c088', (0, .55 + i * .14, 3.0 - i * .14), r=.02)
    for q in (-1, 1):
        for i in range(6):
            k.B(.42, .09, .2, '#e0c088', (q * (2.0 - i * .24), .55 + i * .15, 2.22), r=.02)
    for i in range(14):
        a = i * 2.39
        k.Y(.06, 0, .28, '#6f9a48', (math.cos(a) * 2.75, .64, math.sin(a) * 2.75), lati=5)


def _piramide(k, p, r, h, col, col2, gradoni=14):
    lato = r * math.sqrt(2)
    for i in range(gradoni):
        w = lato * (1 - i / gradoni)
        k.B(w, h / gradoni, w, col if i % 2 else col2, (p[0], p[1] + h / gradoni * (i + .5), p[2]), r=.015)
    k.Y(r * 1.2 / gradoni, 0, h * 1.6 / gradoni, '#f0d58a', (p[0], p[1] + h + h * .7 / gradoni, p[2]), (0, PI / 4, 0), lati=4)


@modello
def giza(k):
    _base(k, piano='#e7c98a')
    _piramide(k, (-1.2, .5, -1.1), 1.55, 2.5, '#e0bf7a', '#d6b36c')
    _piramide(k, (1.0, .5, .2), 1.4, 2.3, '#c9a35c', '#c19a54')
    _piramide(k, (2.0, .5, 1.9), .75, 1.2, '#e0bf7a', '#d6b36c', 9)
    for i in range(3):
        _piramide(k, (-2.4 + i * .5, .5, .5), .22, .35, '#e0bf7a', '#d6b36c', 4)
    st = '#e0bf7a'
    x, z = -1.3, 1.9
    k.B(.5, .34, 1.0, st, (x, .7, z - .1), r=.12)
    k.S(.3, st, (x, .7, z - .55), (1, .8, 1))
    for q in (-1, 1):
        k.B(.14, .14, .55, st, (x + q * .17, .58, z + .55), r=.05)
    k.B(.3, .3, .26, st, (x, .92, z + .35), r=.08)
    k.S(.17, st, (x, 1.14, z + .42), sub=3)
    k.Y(.33, .14, .34, '#3d6fb0', (x, 1.15, z + .34), (0, PI / 4, 0), lati=4, s=(1, 1, .6))
    _viso(k, (x, 1.14, z + .42), .17)
    for i in range(18):
        a = i * 2.39
        r = .8 + (i % 5) * .35
        k.metti(k.bezier((0, 0, 0), (.1, .03, 0), (.2, .03, 0), (.3, 0, 0), .012, lati=4), '#c9a35c', (math.cos(a) * r, .52, math.sin(a) * r + .4), (0, a, 0))


@modello
def anubi(k):
    oro, nero = '#d4a017', '#1c1c1c'
    k.B(2.0, 1.2, 3.0, oro, (0, .6, 0), r=.05)
    k.B(2.14, .14, 3.14, '#3a2a10', (0, 1.26, 0))
    k.B(2.14, .14, 3.14, '#3a2a10', (0, .07, 0))
    for q in (-1, 1):
        for i in range(5):
            k.B(.05, .9, .14, '#2a7a8c', (q * 1.01, .65, -1.2 + i * .6))
            k.S(.07, '#b3222f', (q * 1.04, .65, -.9 + i * .6), sub=1)
    for i in range(4):
        k.B(.14, .9, .05, '#2a7a8c', (-.66 + i * .44, .65, 1.51))
    for x in (-1.0, 1.0):
        k.metti(k.segmento((x, .2, -2.0), (x, .2, 2.0), .07), '#8a6a2a')
    k.S(.55, nero, (0, 1.72, .35), (.72, .72, 1.6), 3)
    k.S(.42, nero, (0, 1.85, -.3), (.85, 1, .9), 3)
    k.metti(k.bezier((0, 1.9, -.35), (0, 2.2, -.55), (0, 2.3, -.45), (0, 2.55, -.55), .24, .17, 10), nero)
    k.S(.26, nero, (0, 2.6, -.58), sub=3)
    k.Y(.15, .05, .55, nero, (0, 2.52, -.95), (-PI / 2, 0, 0), lati=10)
    k.S(.055, '#2b2b2b', (0, 2.53, -1.23))
    for q in (-1, 1):
        k.Y(.1, 0, .42, nero, (q * .14, 2.98, -.52), (0, 0, -q * .12), lati=8)
        k.Y(.05, 0, .28, oro, (q * .14, 2.95, -.56), (0, 0, -q * .12), lati=6)
        k.S(.05, oro, (q * .12, 2.68, -.8), (1.3, .6, 1), 1)
        k.B(.15, .13, .75, nero, (q * .26, 1.43, -.55), r=.05)
        k.B(.2, .36, .5, nero, (q * .36, 1.55, .85), r=.08)
    for y, r in ((2.22, .21), (2.14, .24)):
        k.metti(k.anello(r, .035), oro, (0, y, -.45), (PI / 2 - .3, 0, 0))
    k.metti(k.bezier((0, 1.6, 1.15), (0, 1.5, 1.6), (0, .9, 1.7), (0, .45, 1.72), .1, .04), nero)


@modello
def carro(k):
    w, oro = '#8b5a2b', '#d4a017'
    k.B(4.4, .3, 3.0, '#8a6a3a', (0, .15, 0))
    for q in (-.75, .75):
        k.metti(k.anello(.62, .07, ris=28, lati=8), w, (.4, .92, q))
        k.metti(k.anello(.53, .02, ris=28), oro, (.4, .92, q))
        k.metti(k.copie(k.segmento((-.6, 0, 0), (.6, 0, 0), .028), [(.4, .92, q)]), w)
        for i in range(1, 6):
            a = i * PI / 6
            k.metti(k.segmento((-math.cos(a) * .6, -math.sin(a) * .6, 0), (math.cos(a) * .6, math.sin(a) * .6, 0), .028), w, (.4, .92, q))
        k.Y(.13, .13, .16, oro, (.4, .92, q), (PI / 2, 0, 0))
    k.metti(k.segmento((.4, .92, -.85), (.4, .92, .85), .05), w)
    k.B(.9, .1, 1.2, w, (.4, 1.05, 0))
    k.metti(k.anello(.6, .05, PI, 6, 16), oro, (0, 1.72, 0), (0, PI / 2, 0))
    k.B(.08, .62, 1.18, oro, (0, 1.4, 0))
    for z in (-.3, 0, .3):
        k.S(.09, '#2a7a8c', (-.05, 1.45, z), (.3, 1, 1))
    for q in (-.58, .58):
        k.metti(k.bezier((0, 1.7, q), (.4, 1.75, q), (.7, 1.5, q), (.85, 1.1, q), .05), oro)
        k.B(.6, .4, .05, oro, (.3, 1.32, q))
    k.metti(k.bezier((-.0, .98, 0), (-.9, .9, 0), (-1.6, 1.0, 0), (-2.2, 1.25, 0), .055), w)
    k.metti(k.segmento((-2.2, 1.18, -.85), (-2.2, 1.18, .85), .05), w)
    k.metti(k.anello(.55, .03, PI, 5, 14), w, (.75, 1.9, .68), (0, .5, -PI / 2))
    k.Y(.11, .14, .8, '#7a3a1a', (.75, 1.6, .55), (0, 0, .3))
    for i in range(5):
        k.metti(k.segmento((.7 + i * .03, 1.7, .5 + i * .025), (.45 + i * .04, 2.45, .5 + i * .03), .015, 4), '#e8d3a8')
        k.Y(.04, 0, .14, '#b3222f', (.45 + i * .04, 2.5, .5 + i * .03), (0, 0, .32), lati=4)


@modello
def abusimbel(k):
    st, dk = '#d9b27a', '#b98f55'
    k.B(3.0, .5, 2.6, dk, (0, .25, 0))
    k.B(2.2, 2.0, 1.2, st, (0, 1.5, .55))
    for i in range(5):
        for j in range(2):
            k.B(.14, .1, .03, dk, (-.8 + i * .4, 2.1 + j * .22, 1.17))
    k.B(1.5, .8, 1.2, st, (0, .95, -.45))
    k.B(1.56, .16, 1.22, '#e0bf7a', (0, 1.42, -.42))
    for q in (-1, 1):
        k.Y(.2, .24, 1.0, st, (q * .35, 1.0, -1.05), lati=12)
        k.S(.23, st, (q * .35, 1.5, -1.0), sub=2)
        k.B(.34, .18, .55, st, (q * .35, .59, -1.15), r=.07)
        k.metti(k.bezier((q * .6, 3.35, .2), (q * .85, 2.7, .25), (q * .8, 2.3, .1), (q * .45, 1.65, -.8), .19, .12, 8), st)
        k.B(.22, .1, .38, st, (q * .4, 1.62, -.85), r=.04)
    k.metti(k.onde(k.cono(.44, .62, 1.3, 32), 0, 0), st, (0, 2.1, .25))
    k.S(.62, st, (0, 3.2, .25), (1.05, .55, .7))
    for i, r in enumerate((.5, .42)):
        k.metti(k.anello(r, .06, PI, 6, 14), '#e0bf7a' if i else dk, (0, 3.35, -.12 + i * .02), (-.35, 0, PI))
    k.S(.4, st, (0, 3.95, .18), sub=3)
    _viso(k, (0, 3.95, .18), .4, '#5a3d24', st)
    k.S(.45, '#3d6fb0', (0, 4.15, .26), (1.05, .8, .95), 3)
    for q in (-1, 1):
        k.B(.24, .9, .2, '#3d6fb0', (q * .46, 3.6, .08), (0, 0, q * .2))
        for j in range(5):
            k.B(.26, .05, .22, '#e0bf7a', (q * (.39 + j * .033), 3.92 - j * .17, .075), (0, 0, q * .2))
    for j in range(3):
        k.metti(k.anello(.45 - j * .03, .025, PI, 4, 14), '#e0bf7a', (0, 4.2 + j * .12, .26), (-PI / 2 + .1, 0, 0))
    k.S(.07, '#d4a017', (0, 4.35, -.14), (1, 1.8, 1))
    k.Y(.07, .11, .5, dk, (0, 3.4, -.18), lati=8)


@modello
def faro(k):
    st, dk, scuro = '#f0e6d0', '#c9b48a', '#4a3a2a'
    k.B(3.2, .4, 3.2, '#2f7fbf', (0, .2, 0))
    for i in range(10):
        a = i * 2 * PI / 10
        k.metti(k.anello(.2, .03, PI, 4, 8), '#bfe8ff', (math.cos(a) * 1.4, .38, math.sin(a) * 1.4), (0, -a, 0))
    k.B(2.4, .3, 2.4, dk, (0, .55, 0))
    k.B(1.6, 2.2, 1.6, st, (0, 1.8, 0), r=.05)
    for y in (1.1, 1.65, 2.2, 2.75):
        k.B(1.66, .05, 1.66, dk, (0, y, 0))
    for q in (-.81, .81):
        for i in range(3):
            for x in (-.4, .0, .4):
                k.B(.12, .24, .04, scuro, (x, 1.35 + i * .55, q))
                k.B(.04, .24, .12, scuro, (q, 1.35 + i * .55, x))
    for y, w in ((2.95, 1.8), (4.42, 1.2)):
        k.B(w, .14, w, dk, (0, y, 0))
        k.metti(k.copie(k.scatola(.1, .18, .1), [(x * w / 2 * .92, y + .15, z * w / 2 * .92) for x in (-1, -.5, 0, .5, 1) for z in (-1, -.5, 0, .5, 1) if abs(x) == 1 or abs(z) == 1]), st)
    k.Y(.72, .62, 1.4, st, (0, 3.65, 0), lati=8)
    for i in range(8):
        a = i * PI / 4 + PI / 8
        k.B(.1, .3, .05, scuro, (math.cos(a) * .63, 3.7, math.sin(a) * .63), (0, -a + PI / 2, 0))
    k.Y(.42, .4, .7, st, (0, 4.85, 0), lati=16)
    k.metti(k.copie(k.cono(.05, .05, .42, 6), [(math.cos(i * PI / 3) * .34, 5.2, math.sin(i * PI / 3) * .34) for i in range(6)]), dk, (0, .21, 0))
    k.metti(k.gobbe(k.palla(.24, 2), .25, 6), '!ffa53a', (0, 5.42, 0), s=(1, 1.4, 1))
    k.Y(.5, 0, .4, dk, (0, 5.95, 0), lati=12)
    k.metti(k.segmento((0, 6.1, 0), (0, 6.6, 0), .03), '#d4a017')
    k.S(.09, '#d4a017', (0, 6.62, 0))
