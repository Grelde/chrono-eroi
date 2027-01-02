"""I reperti della Cina Shang e Zhou ('ci_'), dei Qin e Han ('ha_') e dell'Hindu Kush ('hk_')."""
from cose import *
from reperti_sumeri import _asse

LOESS, MILLET, BRONZO_CINA = '#c9a868', '#b9a24a', '#5f8a72'


def _disco_bi(k, x, y, z, s, col=GIADA):
    """Il disco bi di giada col foro al centro, dritto su un piedino."""
    k.B(.14 * s, .04 * s, .07 * s, LEGNO, (x, y + .02 * s, z), r=.006)
    k.metti(k.anello(.085 * s, .04 * s, ris=26, lati=8), col, (x, y + .165 * s, z), (PI / 2, 0, 0), s=(1, .45, 1))


def _terracotta(k, x, y, z, s, col='#a8785a', giu=False):
    """Il guerriero di terracotta; giu = l'arciere inginocchiato."""
    alto = .12 if giu else .22
    if giu:
        k.B(.17 * s, .05 * s, .15 * s, col, (x, y + .03 * s, z), r=.015)
    else:
        for q in (-1, 1):
            k.Y(.027 * s, .03 * s, .12 * s, col, (x + q * .045 * s, y + .06 * s, z), lati=10)
    k.Y(.065 * s, .085 * s, .17 * s, col, (x, y + alto * s, z), lati=14, s=(1, 1, .75))
    k.B(.12 * s, .09 * s, .11 * s, '#8a6248', (x, y + (alto + .04) * s, z), r=.02)
    k.S(.055 * s, col, (x, y + (alto + .15) * s, z), (1, 1.1, 1), 3)
    k.S(.026 * s, '#8a6248', (x - .018 * s, y + (alto + .215) * s, z), (1, 1, 1), 2)
    for q in (-1, 1):
        _asse(k, (x + q * .075 * s, y + (alto + .06) * s, z), (x + q * .04 * s, y + (alto - .01) * s, z + .09 * s), .019 * s, col, 6)
        k.S(.008 * s, CUOIO, (x + q * .02 * s, y + (alto + .16) * s, z + .05 * s), (1, 1, .6), 1)


def _lanterna(k, x, y, z, s, col=SETA):
    k.Y(.012 * s, .012 * s, .04 * s, ORO, (x, y + .28 * s, z), lati=8)
    k.S(1, col, (x, y + .18 * s, z), (.11 * s, .095 * s, .11 * s), 3)
    for yy in (.09, .27):
        k.Y(.055 * s, .055 * s, .022 * s, ORO, (x, y + yy * s, z), lati=16)
    k.Y(.008 * s, .008 * s, .08 * s, ZAFFERANO, (x, y + .04 * s, z), lati=6)


def _cannocchiale(k, x, y, z, s):
    """La sfera armillare degli astronomi."""
    k.Y(.07 * s, .1 * s, .06 * s, BRONZO2, (x, y + .03 * s, z), lati=12)
    k.Y(.012 * s, .018 * s, .12 * s, BRONZO2, (x, y + .11 * s, z), lati=8)
    for rot in ((0, 0, 0), (PI / 2, 0, 0), (PI / 2, PI / 2, 0), (.5, .3, 0)):
        k.metti(k.anello(.12 * s, .007 * s, ris=28), BRONZO, (x, y + .28 * s, z), rot)
    k.S(.025 * s, ORO, (x, y + .28 * s, z), (1, 1, 1), 2)


def _gufo(k, x, y, z, s):
    col = '#9a7a52'
    k.S(1, col, (x, y + .13 * s, z), (.09 * s, .13 * s, .08 * s), 3)
    k.S(1, col, (x, y + .29 * s, z), (.085 * s, .07 * s, .07 * s), 3)
    for q in (-1, 1):
        k.S(.028 * s, CREMA, (x + q * .035 * s, y + .3 * s, z + .058 * s), (1, 1, .5), 2)
        k.S(.012 * s, NERO, (x + q * .035 * s, y + .3 * s, z + .075 * s), (1, 1, .6), 1)
        k.Y(0, .022 * s, .05 * s, col, (x + q * .055 * s, y + .36 * s, z), lati=6)
    k.Y(0, .014 * s, .03 * s, ORO, (x, y + .27 * s, z + .075 * s), (PI / 2 + .4, 0, 0), lati=6)


def _uva(k, x, y, z, s):
    for j, n in enumerate((1, 2, 3, 4)):
        for i in range(n):
            k.S(.032 * s, '#5a2a6a', (x + (i - (n - 1) / 2) * .055 * s, y + (.04 + j * .045) * s, z), (1, 1, 1), 2)
    _asse(k, (x, y + .2 * s, z), (x + .03 * s, y + .27 * s, z), .008 * s, LEGNO, 5)
    k.S(1, FOGLIA, (x - .05 * s, y + .22 * s, z), (.06 * s, .012 * s, .045 * s), 2)


def _cammello(k, x, y, z, s, col='#b9925a'):
    for dx in (-.1, -.05, .07, .12):
        _asse(k, (x + dx * s, y, z + (.03 if dx in (-.1, .12) else -.03) * s), (x + dx * s * .8, y + .17 * s, z), .017 * s, col, 6)
    k.S(1, col, (x, y + .21 * s, z), (.15 * s, .075 * s, .075 * s), 3)
    for dx in (-.055, .055):
        k.S(1, col, (x + dx * s, y + .28 * s, z), (.048 * s, .06 * s, .05 * s), 2)
    _asse(k, (x + .12 * s, y + .22 * s, z), (x + .19 * s, y + .35 * s, z), .025 * s, col, 8)
    k.S(1, col, (x + .22 * s, y + .36 * s, z), (.055 * s, .032 * s, .032 * s), 2)


disco_bi, terracotta, lanterna = cosa(_disco_bi), cosa(_terracotta), cosa(_lanterna)
armillare, gufo, uva, cammello = cosa(_cannocchiale), cosa(_gufo), cosa(_uva), cosa(_cammello)

# ---------- Cina: Shang e Zhou ----------
O('ci_giade', '#3a1a1a', disco_bi(-.24, -.02, 1.15), vaso(.06, .02, .6, NERO), disco_bi(.3, .06, .75, CREMA))
O('ci_banpo', LOESS, capanna(-.27, -.06, 1.05, '#c9a070', '#a8905a'), vaso(.04, .05, .85, '#b9653a', NERO), ciotola(.3, .03, .75, '#b9653a', '#d9b44a'), spighe(.36, -.13, .65))
O('ci_racconti', LEGNO2, fig(-.24, -.02, 1.15, INDACO, capelli=NERO), fascio(.06, .03, .8), drago(.28, -.04, .6))
O('ci_erlitou', '#1a3a3a', drago(-.05, 0, 1.25, '#3f8a7a'), tripode(.31, .03, .65))
O('ci_vasi', LOESS, vaso(-.26, -.02, 1.1, '#b9653a', NERO), ciotola(.04, .07, 1.0, '#b9653a', CREMA), vaso(.28, -.03, .85, NERO))
mappa('ci_mappa_fiume', citta=((-.22, -.04, ROSSO), (.04, .08, OCRA), (.2, -.04, LAPIS)), fiumi=(((-.44, .14), (-.26, -.18), (-.08, -.2), (-.04, .04), (.14, .02), (.26, .16), (.44, .14)),), monti=((-.36, -.14, .7), (.3, -.2, .5)), suolo=LOESS)
O('ci_ossa', '#5a2a1a', osso(-.24, .02, 1.25), osso(.06, -.03, 1.05), osso(.3, .07, .85))
O('ci_sanxingdui', BASALTO, elmo(-.22, 0, 1.25, BRONZO_CINA, 'corna'), albero(.2, -.02, .7, col=BRONZO_CINA))
O('ci_anyang', LOESS, buco(-.16, .05, 1.15), osso(-.16, .05, .6), tripode(.24, -.07, .9), mucchio(.33, .14, .35, BRONZO_CINA), d=.6)
O('ci_fuhao', '#4a1d3a', spada(-.14, .14, .9, BRONZO_CINA, GIADA), tripode(-.24, -.06, .8), disco_bi(.07, -.03, .8), elmo(.3, 0, .85, BRONZO_CINA, 'punta'))
O('ci_fonderia', BASALTO, forno(-.29, -.04, 1.05), fig(-.02, .05, 1.05, MATTONE, capelli=NERO), tripode(.28, -.03, 1.15), ciotola(.1, .17, .45, NERO, '#ff9a2a'), d=.58)
mappa('ci_mappa_shang', citta=((.08, .02, ROSSO), (-.1, .06, OCRA), (-.24, .18, LAPIS), (.22, -.1, OCRA)), fiumi=(((-.44, -.1), (-.16, -.14), (.0, -.04), (.22, .0), (.44, -.08)), ((-.44, .22), (-.06, .2), (.44, .24))), monti=((-.3, -.18, .8), (-.34, .04, .7)), suolo=LOESS)
O('ci_mandato', '#6a1f2a', tripode(-.2, 0, 1.2), disco_bi(.14, -.06, .9), rotolo(.28, .1, .75))
O('ci_duezhou', LOESS, mura(-.25, -.08, 1.0, TUFO, 4), mura(.23, .1, 1.0, '#c9a070', 4, True), d=.56)
O('ci_dinastia', '#3a2a1a', tripode(-.27, 0, 1.0), campana(.05, -.03, .85), disco_bi(.31, .05, .75))
O('ci_piatto', LEGNO2, ciotola(-.08, .02, 2.1, BRONZO_CINA, '#3a5a4a'), pesce(-.08, .02, .8, ORO, y=.2), lente(.3, .08, .8))
O('ci_corte', '#6a1f2a', campana(-.28, -.08, .9), fig(.02, .0, 1.35, SETA, 'corona', NERO), fig(.26, .06, 1.0, INDACO, capelli=NERO), fig(.38, -.08, .85, CREMA, capelli=NERO), d=.56)
mappa('ci_mappa_zhou', citta=((-.2, .02, ROSSO), (.1, .0, OCRA), (.26, -.12, LAPIS), (.22, .16, OCRA), (-.02, .18, ORO)), fiumi=(((-.44, -.06), (-.18, -.1), (.06, -.06), (.44, -.14)), ((-.4, .24), (.0, .24), (.44, .22))), monti=((-.34, -.18, .8), (-.36, .1, .7)), suolo=LOESS)
O('ci_scuole', TUFO, fascio(-.3, 0, .85), fascio(-.02, .04, .85), rotolo(.28, 0, .85), vaso(.38, -.15, .4, NERO))
O('ci_confucio', ERBA, fig(-.22, .04, 1.2, INDACO, capelli=NERO), fig(.2, .04, 1.15, CREMA, capelli='#d8d4cc'), albero(0, -.12, .85, 'pino'), d=.56)
O('ci_egemoni', MATTONE, fig(-.3, .02, 1.0, SETA, 'corona', NERO), fig(0, -.06, 1.15, INDACO, 'corona', NERO), fig(.3, .02, 1.0, ERBA, 'corona', NERO), spada(0, .17, .7))
O('ci_goujian', NERO, spada(0, 0, 2.0, '#b0904a', BRONZO2))
O('ci_jixia', LEGNO2, casa(-.27, -.07, .95, CREMA, '#3f4a52'), fig(.02, .08, .9, INDACO, capelli=NERO), fig(.2, .02, .9, CREMA, capelli=NERO), fascio(.35, .13, .45), d=.56)
mappa('ci_mappa_primavere', citta=((-.24, -.04, ROSSO), (.06, -.12, OCRA), (.24, .0, LAPIS), (.04, .16, ORO), (-.16, .18, OCRA), (.34, .18, LAPIS)), fiumi=(((-.44, -.16), (-.12, -.08), (.16, -.08), (.44, -.18)), ((-.42, .1), (-.02, .06), (.44, .1))), mare=((.42, .02, .1, .5),), suolo=LOESS)
O('ci_stati', '#3a2a3a', *[fig(-.39 + i * .13, .04 if i % 2 else -.06, .75, col, 'elmo') for i, col in enumerate((ROSSO, INDACO, ERBA, OCRA, NERO, CREMA, SETA))])
O('ci_legge', PIETRA2, fascio(-.24, 0, 1.1), lancia(.04, -.02, .75), scudo(.25, .03, 1.0, '#6a4a2a'))
O('ci_221', LOESS, mura(-.25, -.1, .9, TUFO, 4), fig(.02, .08, 1.1, NERO, 'corona', NERO), moneta(.22, .1, .9, BRONZO2), moneta(.34, -.04, .9, BRONZO2), d=.56)
O('ci_misurino', LEGNO2, ciotola(-.22, 0, 1.35, BRONZO_CINA, '#d9b44a'), ciotola(.08, .05, .8, BRONZO_CINA), sacco(.31, -.04, .75, cima='#d9b44a'))
O('ci_barche', MARE_S, barca(-.14, -.08, 1.1), barca(.12, .14, .9), drago(-.14, -.08, .35, y=.14), d=.6)
mappa('ci_mappa_combattenti', citta=((-.3, -.02, NERO), (-.04, -.12, ROSSO), (.22, -.14, LAPIS), (.3, .04, OCRA), (.04, .04, ERBA), (.08, .2, SETA), (-.14, .14, ORO)), fiumi=(((-.44, -.2), (-.16, -.06), (.12, -.06), (.44, -.08)), ((-.4, .16), (-.04, .12), (.44, .14))), mare=((.43, .04, .08, .56),), monti=((-.36, -.2, .7), (-.24, .2, .6)), suolo=LOESS)

# nelle sale
O('ci_miglio', LOESS, spighe(-.08, 0, 1.25, MILLET, 13), sacco(.2, .05, .8, cima='#d9b44a'), w=.75, d=.45)
O('ci_riso', MARE_S, ciotola(-.04, 0, 1.9, COCCIO2, '#f8f4e8'), spighe(.25, -.06, .6, '#d9b44a'), w=.75, d=.45)
O('ci_maiale', LOESS, bestia(-.04, 0, 1.45, '#d89a8a', 'cinghiale'), w=.75, d=.45)
O('ci_ossa_grandi', BASALTO, osso(0, 0, 1.9), w=.65, d=.45)
O('ci_elefante', LOESS, elefante(0, 0, 1.15, sella=ROSSO), w=.75, d=.5)
O('ci_ruota', LEGNO2, ruota(0, 0, 1.5), w=.65, d=.45)
O('ci_spada', NERO, spada(0, .02, 1.7, '#b0904a', BRONZO2), w=.75, d=.4)
O('ci_drago', '#6a1f2a', drago(0, 0, 1.5), w=.75, d=.45)
O('ci_te', ERBA, ciotola(-.05, .02, 1.5, '#c9e0d0', '#a8923a'), albero(.22, -.08, .35), w=.65, d=.45)
O('ci_fiore', '#3a1a3a', albero(0, 0, 1.0, 'fiori', '#f2b4c4'), w=.65, d=.45)
O('ci_bambu', ERBA, albero(0, 0, 1.15, 'bambu'), w=.65, d=.45)
O('ci_campana', '#6a1f2a', campana(0, 0, 1.65), w=.65, d=.45)

# ---------- Cina: Qin e Han ----------
O('ha_unificazione', NERO, fig(-.2, .02, 1.35, NERO, 'corona', NERO), moneta(.1, .1, 1.1, BRONZO2), moneta(.3, -.02, .9, BRONZO2), mura(.2, -.15, .65, TUFO, 4))
O('ha_riforme', TUFO, fascio(-.24, -.02, 1.1), fig(.13, .02, 1.0, MATTONE, capelli=NERO), lancia(.34, .03, .8))
O('ha_ascesa', LOESS, mura(-.25, -.1, .95, TUFO, 4), buco(.14, .06, 1.0), spada(.16, .06, .65, BRONZO_CINA), fascio(.35, -.14, .5), d=.6)
O('ha_arciere', TUFO, terracotta(-.05, 0, 1.5, giu=True), arco(.28, .02, .75))
O('ha_esercito', LOESS, *[terracotta(-.33 + i * .22, z, .85) for z in (-.14, .11) for i in range(4)], d=.6)
mappa('ha_mappa_qin', citta=((-.22, -.02, NERO), (.04, -.04, ROSSO), (.24, -.12, OCRA), (.18, .16, LAPIS)), fiumi=(((-.44, .02), (-.2, -.16), (.0, -.12), (.18, -.04), (.44, -.08)), ((-.36, .22), (-.02, .12), (.44, .2))), monti=((-.34, -.18, .8), (.0, -.24, .6)), mare=((.43, .04, .08, .52),), suolo=LOESS)
O('ha_guerra', SABBIA, fig(-.33, .04, 1.0, ROSSO, 'elmo'), fig(-.19, -.08, .85, ROSSO, 'elmo'), lancia(-.1, .03, .75), lancia(.1, -.04, .75), fig(.21, -.07, .85, NERO, 'elmo'), fig(.33, .05, 1.0, NERO, 'elmo'), spada(.0, .17, .6))
O('ha_liubang', PIETRA2, fig(-.22, .02, 1.3, SETA, 'corona', NERO), fig(.22, .02, 1.3, NERO, 'elmo', NERO), spada(0, .17, .65))
O('ha_nascita', '#6a1f2a', fig(-.14, .02, 1.4, SETA, 'corona', NERO), lanterna(.18, -.04, 1.05), rotolo(.3, .13, .55))
O('ha_sigillo', '#4a1d3a', blocco(-.06, 0, .9, CREMA), bestia(-.06, 0, .45, GIADA, 'leone', y=.24), rotolo(.28, .05, .8))
O('ha_mawangdui', NERO, ciotola(-.28, .03, .9, '#a8241a', NERO), stoffe(.01, -.03, .8, (SETA, NERO, OCRA)), vaso(.31, .01, .85, '#a8241a', NERO))
mappa('ha_mappa_han', citta=((-.14, -.02, ROSSO), (.08, .0, OCRA), (.26, -.14, LAPIS), (.02, .18, ORO), (-.34, -.14, SETA)), fiumi=(((-.42, -.06), (-.18, -.14), (.08, -.08), (.44, -.18)), ((-.38, .2), (-.02, .08), (.44, .14))), monti=((-.28, -.22, .8), (-.3, .06, .7)), mare=((.43, .02, .08, .56),), suolo=LOESS)
O('ha_via_seta', SABBIA, cammello(-.24, .02, .95), cammello(.1, -.06, .8), stoffe(.31, .12, .45, (SETA, ZAFFERANO)), d=.56)
O('ha_merci', LEGNO2, stoffe(-.27, 0, .85), vaso(.04, .02, .65, '#7ab0c8'), mucchio(.2, .1, .5, ORO), sacco(.32, -.08, .75, cima=CUOIO))
O('ha_wu', MATTONE, fig(-.18, .03, 1.35, NERO, 'corona', NERO), bestia(.18, -.02, .9, '#8a4a24'), lancia(.38, .08, .6))
O('ha_dian', '#1a3a3a', blocco(0, 0, .75, ORO), bestia(0, 0, .6, ORO, 'toro', y=.23), collana(.3, .08, .8, GIADA, ORO), disco_bi(-.3, .02, .6))
O('ha_carovana', SABBIA, cammello(-.3, .02, .75), cammello(-.04, -.02, .75), fig(.18, .07, .85, INDACO, 'punta'), cammello(.32, -.08, .65), d=.56)
mappa('ha_mappa_seta', citta=((-.4, .04, ORO), (-.2, -.06, OCRA), (.0, .06, LAPIS), (.2, -.02, OCRA), (.38, .04, ROSSO)), monti=((-.28, -.2, .8), (-.08, -.18, 1.0), (.08, .2, .7), (-.3, .18, .8)), suolo='#d9bf88')
O('ha_orientali', '#6a1f2a', casa(-.26, -.07, 1.0, CREMA, '#3f4a52'), lanterna(.05, .08, .85), fig(.28, .03, 1.05, SETA, capelli=NERO))
O('ha_carta', SABBIA, bacile(-.25, .02, .95, LEGNO, '#e8e4d0'), rotolo(.06, .04, .9), stele(.28, -.04, .75, CREMA, segno=NERO), d=.55)
O('ha_xin', PIETRA2, fascio(-.23, -.02, 1.0), armillare(.08, -.05, .65), moneta(.28, .09, .9, BRONZO2), moneta(.38, -.06, .7, BRONZO2))
O('ha_calibro', LEGNO2, spada(-.08, .0, 1.4, BRONZO2, BRONZO), moneta(.25, .02, 1.3, BRONZO2), lente(.36, -.14, .5))
O('ha_bottega_carta', LOESS, capanna(-.3, -.08, .9), bacile(-.02, .07, .9, LEGNO, '#e8e4d0'), fig(.18, -.04, 1.05, CREMA, capelli=NERO), stele(.36, .08, .65, CREMA, segno=PIETRA), d=.58)
mappa('ha_mappa_han_est', citta=((.08, -.02, ROSSO), (-.16, -.04, OCRA), (.22, .14, LAPIS), (-.06, .18, ORO)), fiumi=(((-.42, -.08), (-.14, -.14), (.1, -.08), (.44, -.16)), ((-.4, .18), (.0, .08), (.44, .12))), monti=((-.34, -.2, .8), (-.3, .06, .8)), mare=((.43, .02, .08, .56),), suolo=MILLET)
O('ha_fine', BASALTO, mura(-.22, -.08, 1.0, PIETRA2, 4), spada(.13, .1, .8), buco(.26, -.05, .6), elmo(.34, .13, .55, BRONZO2, 'punta'))
O('ha_romanzo', LEGNO2, libro(-.25, 0, 1.15), fig(.08, .04, .9, ERBA, capelli=NERO), fig(.24, -.03, .9, SETA, 'corona', NERO), fig(.38, .07, .8, INDACO, 'elmo'))
O('ha_ultimi', TUFO, fig(-.3, .02, 1.05, ERBA, 'elmo'), fig(0, -.05, 1.15, SETA, 'corona', NERO), fig(.3, .02, 1.05, INDACO, 'corona', NERO))
O('ha_terremoti', '#3a2a1a', vaso(0, -.02, 1.45, BRONZO2, ORO), *[bestia(.24 * math.cos(a), .18 * math.sin(a), .22, BRONZO, 'leone') for a in (.6, 2.54)], moneta(-.33, .1, .7, BRONZO2))
O('ha_animali', ERBA, bestia(-.34, .04, .55, '#c9963a', 'leone'), bestia(-.17, -.08, .55, '#8a5a2a', 'cervo'), bestia(.0, .07, .6, '#3a2a1a'), scimmia(.19, -.06, .65), fig(.34, .06, .7, CREMA, capelli=NERO), d=.56)
mappa('ha_mappa_regni', citta=((-.04, -.14, ROSSO), (-.24, .14, ERBA), (.2, .12, LAPIS)), fiumi=(((-.44, -.04), (-.16, -.1), (.08, -.06), (.44, -.16)), ((-.42, .2), (-.06, .06), (.44, .1))), monti=((-.3, -.18, .9), (-.36, .06, .7)), mare=((.43, .02, .08, .56),), suolo=LOESS)

# nelle sale
O('ha_lanterna', NERO, lanterna(0, 0, 1.5), w=.65, d=.45)
O('ha_filo', '#4a1d3a', stoffe(0, 0, 1.4), w=.75, d=.45)
O('ha_deserto', SABBIA, cammello(0, 0, 1.3), w=.75, d=.45)
O('ha_pennello', '#6a1f2a', vaso(-.1, 0, .9, NERO), lancia(.08, .02, 1.0, NERO), rotolo(.2, .08, .7), w=.75, d=.45)
O('ha_mondo', MARE_S, armillare(0, 0, 1.05), w=.65, d=.45)
O('ha_erbe', ERBA, ciotola(-.1, 0, 1.4, LEGNO, '#6a8a3a'), albero(.18, -.05, .4), w=.65, d=.45)

# ---------- Hindu Kush ----------
O('hk_popoli', '#6a4a2a', fig(-.29, .02, 1.05, MATTONE, 'punta'), fig(0, -.04, 1.1, INDACO), fig(.29, .02, 1.05, ZAFFERANO, capelli=NERO))
O('hk_macedone', PIETRA2, elmo(-.22, 0, 1.15, BRONZO, 'cresta'), torque(.2, .02, 1.2))
O('hk_alessandro', SABBIA, monte(-.25, -.12, 1.15), fig(.05, .06, 1.0, '#3b3f8f', 'elmo'), bestia(.28, -.02, .7, '#5a3a22'), lancia(.14, .07, .75), d=.6)
O('hk_seleuco', '#3a2a5a', moneta(-.14, 0, 2.0, ARGENTO, 'testa'), moneta(.24, .06, 1.2, ARGENTO, 'elefante'))
O('hk_zattera', MARE_S, barca(-.06, .02, 1.5), sacco(-.18, .02, .55, y=.14), fig(.06, .02, .7, MATTONE, 'elmo', y=.14))
mappa('hk_mappa_alessandro', citta=((-.34, -.04, LAPIS), (-.12, .06, OCRA), (.04, -.06, ROSSO), (.22, .1, ORO)), monti=((-.06, .18, 1.0), (.12, -.2, .9), (.3, -.08, 1.1), (.34, -.2, .8)), fiumi=(((-.4, -.24), (-.1, -.14), (.1, -.08), (.24, -.22)),), suolo='#d9bf88')
O('hk_battriana', TUFO, mura(-.25, -.08, 1.0, TUFO, 4, True), colonna(.12, -.02, .9, MARMO, leone=False), uva(.33, .08, .8))
O('hk_diodoto', PIETRA2, moneta(-.22, .02, 1.7, ARGENTO, 'testa'), moneta(.18, -.02, 1.7, ORO, 'testa'), lente(.34, .12, .65))
O('hk_re', '#4a1d3a', fig(-.28, 0, 1.15, '#3b5a8a', 'corona'), fig(0, .03, 1.2, SETA, 'corona'), fig(.28, 0, 1.15, ERBA, 'elmo'))
O('hk_tetradramma', NERO, moneta(0, 0, 2.5, ARGENTO, 'testa'))
O('hk_teatro', SABBIA, *[blocco(.27 * math.cos(a) - .05, -.02 - .18 * math.sin(a), .55, MARMO) for a in (.2, .7, 1.2, 1.7, 2.2, 2.7, 3.1)], colonna(.34, .08, .7, MARMO, leone=False), fig(-.05, .12, .7, SETA), d=.6)
mappa('hk_mappa_battriana', citta=((-.22, -.08, ROSSO), (.04, -.04, ORO), (.16, .12, OCRA)), monti=((.24, -.16, 1.1), (.36, .0, .9), (-.08, .2, .9), (.16, -.22, .8)), fiumi=(((-.44, -.2), (-.16, -.14), (.04, .0), (.22, .04), (.44, .14)),), suolo='#d9bf88')
O('hk_indogreci', MATTONE, fig(-.22, .02, 1.25, '#3b5a8a', 'corona'), elefante(.17, -.04, .75), moneta(.36, .14, .65, ARGENTO, 'elefante'))
O('hk_menandro', TUFO, moneta(-.23, .02, 1.7, ARGENTO, 'testa'), moneta(.05, -.02, 1.3, BRONZO2, 'elefante'), ruotadharma(.31, 0, .75))
O('hk_nagasena', ERBA, carro(-.18, 0, .75), fig(.19, .06, 1.0, ZAFFERANO, 'rasato'), fig(.34, -.08, .9, '#3b5a8a', 'corona'), d=.56)
O('hk_stateri', '#3a2a1a', *[moneta(-.33 + (i % 5) * .165, -.09 if i < 5 else .1, .75, ORO, 'testa' if i % 2 else '') for i in range(10)])
O('hk_bilingue', LEGNO2, moneta(-.2, 0, 1.9, ARGENTO, 'testa'), moneta(.2, 0, 1.9, ARGENTO, 'elefante'))
mappa('hk_mappa_indogreci', citta=((-.3, -.12, LAPIS), (-.04, -.06, OCRA), (.14, .06, ROSSO), (.3, .16, ORO)), monti=((-.18, -.2, 1.0), (.02, -.22, .9), (-.34, .04, .8)), fiumi=(((.06, -.28), (.08, -.06), (-.06, .12), (-.02, .3)), ((.3, -.24), (.24, -.02), (.06, .08))), suolo='#c9b880')
O('hk_gandhara', SABBIA, stupa(-.24, -.04, .95), fig(.06, .06, 1.0, ZAFFERANO, 'rasato'), colonna(.3, -.04, .75, TUFO, leone=False), d=.56)
O('hk_saka', PIETRA2, arco(-.28, .02, .85), fig(-.05, .03, 1.15, MATTONE, 'punta'), fig(.24, .03, 1.15, '#3b3f8f', 'corona', NERO))
O('hk_tommaso', TUFO, libro(-.23, 0, 1.15), nave(.2, -.02, .65), lente(.37, .13, .5))
O('hk_bimaran', '#4a1d3a', coppa(0, 0, 1.7, ORO), collana(.27, .08, .75, '#a8382c', ORO), moneta(-.28, .05, .8, ORO))
O('hk_buddha', PIETRA2, fig(-.05, 0, 1.6, '#a8a49a', 'aureola', '#6a665e'), stupa(.31, .03, .5, PIETRA))
mappa('hk_mappa_gandhara', citta=((-.12, -.06, ROSSO), (.08, .02, ORO), (.22, .14, OCRA), (-.32, -.1, LAPIS)), monti=((-.06, -.22, 1.1), (.2, -.18, .9), (-.28, .1, .8)), fiumi=(((-.34, -.2), (-.1, -.12), (.06, .06), (.06, .3)), ((.36, -.24), (.18, -.02), (.08, .06))), suolo='#c9b880')
O('hk_yuezhi', MILLET, yurta(-.28, -.04, .9), bestia(.05, .08, .65, '#8a4a24'), fig(.29, -.01, 1.0, MATTONE, 'punta'))
O('hk_kujula', TUFO, moneta(-.23, .02, 1.7, BRONZO2, 'testa'), fig(.1, .02, 1.1, SETA, 'corona', NERO), fascio(.33, .09, .45))
O('hk_kushan', '#6a1f2a', fig(-.08, 0, 1.5, MATTONE, 'punta', NERO), spada(.18, .1, .85), moneta(.35, -.05, .8, ORO, 'testa'))
O('hk_rabatak', SABBIA, stele(-.08, -.02, 1.35, '#c9b89a', righe=9), lente(.25, .08, .95))
O('hk_monete_kushan', NERO, moneta(-.24, .03, 1.5, ORO, 'testa'), moneta(.04, -.04, 1.5, ORO), moneta(.29, .05, 1.3, ORO, 'elefante'))
mappa('hk_mappa_kushan', citta=((-.24, -.14, LAPIS), (-.06, -.02, ORO), (.1, .08, ROSSO), (.3, .18, OCRA), (-.36, .06, OCRA)), monti=((.14, -.16, 1.1), (.32, -.08, .9), (-.16, .18, .8)), fiumi=(((-.44, -.2), (-.18, -.16), (.0, -.14), (.16, -.24)), ((-.02, .3), (.08, .14), (.26, .1), (.44, .16))), suolo='#c9b880')

# nelle sale
O('hk_montagne', ERBA, monte(-.16, -.02, 1.6), monte(.2, .05, 1.1), w=.8, d=.55)
O('hk_uva', '#3a1a3a', uva(0, 0, 1.8), w=.65, d=.45)
O('hk_gufo', PIETRA2, gufo(0, 0, 1.4), w=.65, d=.45)
O('hk_cammello', SABBIA, cammello(-.02, 0, 1.3), w=.75, d=.45)
O('hk_statua', PIETRA2, fig(0, 0, 1.75, '#a8a49a', 'aureola', '#6a665e'), w=.65, d=.45)
