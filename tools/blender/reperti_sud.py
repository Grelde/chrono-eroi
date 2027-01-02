"""I reperti delle ali di Nok e Meroe ('nk_') e del Giappone antico ('gi_')."""
from cose import *
from reperti_sumeri import _asse

TERRACOTTA, SAVANA = '#b0643a', '#b9a24a'


def _testa_nok(k, x, z, s, y=Y):
    """La testa di terracotta dei Nok: occhi triangolari forati e capelli elaborati."""
    k.Y(.07 * s, .09 * s, .1 * s, TERRACOTTA, (x, y + .05 * s, z), lati=16)
    k.S(1, TERRACOTTA, (x, y + .24 * s, z), (.12 * s, .16 * s, .11 * s), 3)
    for q in (-1, 1):
        k.Y(.032 * s, 0, .012, NERO, (x + q * .048 * s, y + .27 * s, z + .106 * s), (PI / 2, PI, 0), lati=3)
        k.S(.026 * s, TERRACOTTA, (x + q * .12 * s, y + .23 * s, z), (.6, 1.2, 1), 1)
        _asse(k, (x + q * .085 * s, y + .31 * s, z + .085 * s), (x + q * .015 * s, y + .305 * s, z + .11 * s), .008 * s, CUOIO, 5)
    k.S(.028 * s, '#9a5430', (x, y + .22 * s, z + .11 * s), (1.2, .8, .8), 1)
    k.B(.07 * s, .018 * s, .012, CUOIO, (x, y + .17 * s, z + .098 * s), r=.004)
    for dx, h in ((-.075, .39), (0, .43), (.075, .39)):
        k.S(.05 * s, '#6a3a22', (x + dx * s, y + h * s, z), (1, 1.15, 1), 2)


testa_nok = cosa(lambda k, x, y, z, s: _testa_nok(k, x, z, s, y))

# ---------- Africa antica: Nok e Meroe ----------
O('nk_vet_nok', '#6a3a22', testa_nok(-.27, 0, .95), vaso(.04, .02, .85, TERRACOTTA, CUOIO), collana(.3, .05, .9, '#3b8a8a', ORO))
O('nk_si_sa', TUFO, testa_nok(-.23, 0, 1.15), lente(.22, .04, 1.2))
O('nk_argilla', SAVANA, fig(-.22, -.06, 1.15, ZAFFERANO), testa_nok(.08, .06, .65), sacco(.31, -.05, .85, TERRACOTTA), ciotola(.3, .15, .6, COCCIO2, ACQUA), d=.58)
O('nk_jemaa', BASALTO, testa_nok(0, 0, 1.35), lente(.33, .1, .6))
O('nk_taruga', SABBIA, buco(-.18, .03, 1.1), testa_nok(.22, 0, .75), forno(.37, -.14, .6), d=.6)
mappa('nk_mappa_nok', citta=((-.14, .02, ROSSO), (.04, -.04, OCRA), (.18, .1, LAPIS)), fiumi=(((-.44, -.2), (-.2, -.08), (-.04, .18), (.14, .26)), ((.44, -.08), (.2, .0), (-.04, .18))), monti=((.3, -.18, .7), (.06, -.2, .6)), suolo=SAVANA)
O('nk_vet_officina', BASALTO, incudine(-.28, 0, .85), lancia(-.04, .06, .75), mucchio(.12, .08, .6, '#6a4a3a'), vaso(.32, -.03, .75, TERRACOTTA))
O('nk_ferro_pietra', SABBIA, mucchio(-.3, 0, 1.0, '#8a4a34'), blocco(0, 0, .85, PIETRA2), sacco(.3, 0, 1.1, TERRACOTTA))
O('nk_officina', SAVANA, forno(-.27, -.06, 1.15), incudine(.04, .08, 1.05), fig(.27, -.03, 1.1, MATTONE), d=.6)
O('nk_minerale', LEGNO2, mucchio(-.34, .02, .75, '#8a4a34'), forno(-.1, -.06, .8), blocco(.12, .06, .45, '#4a4448'), lancia(.28, .0, .85), spada(.22, .18, .65, FERRO, LEGNO))
O('nk_buca', SABBIA, buco(-.06, .02, 1.5), vaso(.3, -.06, .6, TERRACOTTA, CUOIO), d=.6)
mappa('nk_mappa_ferro', citta=((-.06, .04, ROSSO), (.08, -.06, OCRA), (.1, .12, OCRA), (-.16, -.08, LAPIS)), fiumi=(((-.44, .16), (-.18, .14), (.1, .24), (.44, .2)),), monti=((.3, -.14, .9), (-.32, -.16, .8)), suolo=SAVANA)
O('nk_vet_kush', '#7a4a1a', arco(-.3, .02, .85), vaso(0, -.02, .9, '#a8482f', NERO), collana(.28, .07, .9, ORO, ROSSO), coppa(.34, -.12, .8))
O('nk_dove', TUFO, mattoni(-.28, 0, 1.15, '#c9875a'), piramide(.03, -.02, .85), colonna(.3, 0, .8, TUFO, leone=False))
O('nk_arcieri', SABBIA, fig(-.28, .0, 1.15, CREMA, capelli=NERO), arco(-.13, .06, .85), fig(.06, -.08, 1.05, CREMA, capelli=NERO), arco(.2, -.02, .8), capanna(.34, .06, .85), d=.56)
O('nk_storia_kush', LEGNO2, mattoni(-.33, 0, .95, '#c9875a'), fig(-.08, .04, 1.1, CREMA, 'corona', NERO), piramide(.2, -.04, .9), piramide(.38, .08, .6))
O('nk_barkal', SABBIA, monte(-.22, -.1, 1.2, neve=False, col='#a8704a'), buco(.18, .05, 1.0), colonna(.4, -.12, .65, TUFO, leone=False), d=.6)
mappa('nk_mappa_kush', citta=((-.02, .22, ROSSO), (.08, .04, OCRA), (-.08, -.08, LAPIS), (.06, -.22, ORO)), fiumi=(((.02, -.3), (.1, -.16), (-.08, -.04), (.1, .08), (-.02, .18), (.04, .3)),), suolo='#d9bf88')
O('nk_vet_meroe', NERO, vaso(-.28, 0, .9, CREMA, '#3b5a8a'), collana(0, .08, .9, ORO, '#3b8a8a'), piramide(.28, -.04, .75))
O('nk_parole', PIETRA2, stele(-.22, 0, 1.15, TUFO), stele(.22, 0, 1.0, '#c9875a', punta=True))
O('nk_scriba', LEGNO2, fig(-.22, -.03, 1.15, CREMA, 'rasato'), rotolo(.08, .02, .95), vaso(.34, .06, .5, NERO), lancia(.32, -.1, .5))
O('nk_leggere', TUFO, stele(-.26, -.02, 1.05, PIETRA), rotolo(.06, .02, .85), lente(.31, .08, .85))
O('nk_scavo_meroe', SABBIA, piramide(-.27, -.08, 1.15), piramide(.06, -.14, .8), buco(.24, .08, .85), d=.6)
mappa('nk_mappa_meroe', citta=((.06, -.02, ROSSO), (-.06, .14, OCRA), (.18, .16, LAPIS)), fiumi=(((-.3, -.3), (-.14, -.1), (-.02, .04), (-.14, .3)), ((.4, -.18), (.16, -.06), (-.02, .04))), monti=((.32, .18, .6),), suolo='#d9bf88')
O('nk_vet_guerra', '#7f1d1d', arco(-.3, .02, .85), scudo(0, -.04, .95, '#6a4a2a'), spada(.02, .16, .8), testa_nok(.31, 0, .01), elmo(.3, 0, .9, '#b0803a'))
O('nk_kush_roma', TUFO, fig(-.23, 0, 1.2, CREMA, 'corona', NERO), arco(-.4, .03, .65), fig(.2, 0, 1.2, ROSSO, 'elmo'), scudo(.36, .1, .85, ROSSO, lungo=1.4))
O('nk_guardia', SABBIA, torre(-.24, -.08, 1.05), mura(.15, -.16, .9), fig(.1, .1, 1.0, CREMA, capelli=NERO), arco(.28, .1, .75), d=.6)
O('nk_guerra', SABBIA, fig(-.3, .04, 1.05, CREMA, 'corona', NERO), fig(-.14, -.08, .9, CREMA, capelli=NERO), lancia(-.2, .04, .8), fig(.22, -.06, .95, ROSSO, 'elmo'), fig(.34, .08, .95, ROSSO, 'elmo'), spada(.02, .17, .7))
O('nk_scala', TUFO, mattoni(-.24, -.04, 1.15, PIETRA), buco(.14, .06, 1.0), moneta(.36, -.1, .9, BRONZO, 'testa'), d=.58)
mappa('nk_mappa_pace', citta=((.04, .18, ROSSO), (-.04, .02, OCRA), (.06, -.16, LAPIS)), fiumi=(((0, -.3), (.1, -.14), (-.08, .0), (.08, .16), (0, .3)),), mare=((.36, -.06, .2, .44),), suolo='#d9bf88')

# nelle sale
O('nk_testa', BASALTO, testa_nok(0, 0, 1.75), w=.65, d=.45)
O('nk_scimmia', ERBA, scimmia(0, 0, 1.75), w=.65, d=.45)
O('nk_tamburo', LEGNO2, tamburo(0, 0, 2.0), w=.65, d=.5)
O('nk_legumi', SAVANA, sacco(-.16, 0, 1.4, cima='#8a4a2a'), ciotola(.18, .04, 1.1, COCCIO2, '#a85a2a'), w=.75, d=.45)
O('nk_piramide', SABBIA, piramide(-.1, -.02, 1.7), piramide(.24, .08, 1.0), w=.9, d=.65)
O('nk_leone', TUFO, bestia(-.03, 0, 1.6, '#c9963a', 'leone'), w=.75, d=.45)

# ---------- Giappone antico ----------
def _dogu(k, x, y, z, s):
    """La statuetta dogū con gli occhi a occhiali da neve."""
    col = '#b98a62'
    for q in (-1, 1):
        k.S(1, col, (x + q * .065 * s, y + .06 * s, z), (.055 * s, .075 * s, .05 * s), 2)
        k.S(1, col, (x + q * .13 * s, y + .2 * s, z), (.04 * s, .07 * s, .035 * s), 2)
        k.S(.055 * s, '#9a6a48', (x + q * .045 * s, y + .37 * s, z + .06 * s), (1, .8, .6), 2)
        _asse(k, (x + q * .075 * s, y + .37 * s, z + .095 * s), (x + q * .015 * s, y + .37 * s, z + .095 * s), .006 * s, CUOIO, 4)
    k.Y(.09 * s, .07 * s, .17 * s, col, (x, y + .18 * s, z), lati=14, s=(1, 1, .65))
    k.S(1, col, (x, y + .36 * s, z), (.11 * s, .09 * s, .075 * s), 3)
    k.metti(k.anello(.055 * s, .02 * s, arco=PI, ris=14), col, (x, y + .44 * s, z))
    for yy in (.13, .19, .25):
        k.metti(k.anello(.078 * s, .006 * s, ris=20), '#7a4a30', (x, y + yy * s, z), (PI / 2, 0, 0), s=(1, .65, 1))


dogu = cosa(_dogu)

O('gi_vet_jomon', '#3a2a1a', fiamma(-.27, 0, .85), vaso(.03, .02, .8, '#9a6a48', CUOIO), collana(.3, .06, .85, GIADA, GIADA))
O('gi_bosco_acqua', ERBA, albero(-.3, -.06, .9), bestia(-.14, .08, .6, '#8a5a2a', 'cervo'), bacile(.24, 0, 1.0, PIETRA2, ACQUA), pesce(.24, .01, 1.0, y=.16))
O('gi_vasaia', SABBIA, capanna(-.28, -.08, 1.15, '#8a6a4a', '#a8905a'), fig(.02, .04, 1.1, MATTONE, capelli=NERO), fiamma(.26, -.02, .8), sacco(.36, .14, .55, '#9a6a48'), d=.6)
O('gi_nasce_vaso', LEGNO2, sacco(-.34, 0, .8, '#9a6a48'), ciotola(-.11, .04, .75, '#9a6a48'), vaso(.1, 0, .8, '#a87a58'), fiamma(.32, 0, .8))
O('gi_omori', SABBIA, buco(-.17, .04, 1.1), mucchio(.2, -.06, 1.0, CREMA, 16), fiamma(.36, .1, .55), lente(.24, .16, .5), d=.6)
mappa('gi_mappa_giappone', citta=((-.24, .16, ROSSO), (-.02, .02, OCRA), (.18, -.08, LAPIS)), terre=((-.28, .16, .13, .11), (-.06, .04, .2, .09), (.14, -.06, .14, .1), (.32, -.22, .1, .08)), monti=((-.02, .02, .7),))
O('gi_vet_sannai', '#3a3a1a', torre(-.28, -.04, .8, LEGNO, '#a8905a'), ciotola(.02, .06, .9, COCCIO, '#8a5a2a'), vaso(.28, -.02, .85, '#9a6a48', CUOIO), mucchio(.24, .17, .4, '#7a4a2a'))
O('gi_trovato', TUFO, buco(-.22, .03, 1.05), dogu(.2, 0, .95), lente(.38, .12, .55))
O('gi_dogu_banco', LEGNO2, dogu(-.28, -.03, .85), dogu(.0, .04, .95), dogu(.28, -.03, .75))
O('gi_storia_sannai', ERBA, capanna(-.3, .02, .85), capanna(-.08, -.08, 1.0), torre(.24, -.06, 1.15), albero(.4, .12, .45), d=.6)
O('gi_scavo_sannai', SABBIA, buco(-.18, .06, 1.1), tripode(.4, .16, .01), mattoni(.22, -.12, .6, LEGNO), dogu(.3, .06, .7), d=.6)
mappa('gi_mappa_nord', citta=((-.1, -.04, ROSSO), (.08, .06, OCRA), (.16, -.14, LAPIS)), terre=((0, -.08, .25, .15), (.04, .2, .16, .1), (-.18, .06, .09, .08), (-.3, -.24, .08, .05)), monti=((-.08, -.12, .8), (.1, .2, .6)))
O('gi_vet_yayoi', MARE_S, vaso(-.29, 0, .95, '#c9805a'), campana(.01, -.02, .85), specchio(.29, .03, .8), spada(.06, .18, .6, '#5f8a72', BRONZO2))
O('gi_pietra_metallo', LEGNO2, blocco(-.3, 0, .6, PIETRA2), lancia(-.13, .04, .8, PIETRA), campana(.22, 0, 1.0, '#b0803a'))
O('gi_officina', BASALTO, forno(-.3, -.06, 1.05), fig(-.05, .04, 1.1, CREMA, capelli=NERO), campana(.24, -.06, 1.0), ciotola(.24, .17, .5, MATTONE, '#ff9a2a'), d=.58)
O('gi_riso', MARE_S, bacile(-.23, .02, 1.0, '#6a5a3a', '#3a6a7a'), spighe(-.23, .02, .8, '#8ab04a'), spighe(.04, -.08, 1.0), fig(.24, .08, .95, INDACO, 'paglia'), capanna(.37, -.14, .7))
O('gi_toro', SABBIA, bacile(-.25, -.05, .9, '#6a5a3a', '#3a6a7a'), buco(.05, .08, 1.0), torre(.32, -.08, .85), d=.6)
mappa('gi_mappa_riso', citta=((-.34, .18, ROSSO), (-.08, .06, OCRA), (.2, -.06, LAPIS)), terre=((-.34, .18, .1, .1), (-.08, .06, .19, .08), (.18, -.08, .17, .11), (.36, -.24, .09, .07), (-.4, -.14, .07, .14)), monti=((.0, .06, .6),))
O('gi_vet_difese', '#3a2a2a', spada(-.17, .13, .9), arco(-.12, -.07, .75), scudo(.14, -.04, 1.0, LEGNO, ROSSO, lungo=1.5), mucchio(.35, .1, .5, PIETRA2))
O('gi_difesa_prestigio', PIETRA2, mura(-.22, -.02, 1.2, LEGNO, 4), specchio(.24, 0, 1.05, '#8a7a3a'))
O('gi_torre', ERBA, torre(-.08, -.06, 1.35), mura(.27, .02, .8, LEGNO, 3), fig(.3, .17, .8, CREMA), lancia(.4, .16, .65), d=.6)
O('gi_storia_yoshinogari', ERBA, mura(-.22, -.18, .95, LEGNO, 4), capanna(-.25, .06, .9), torre(.08, -.08, 1.05), tumulo(.33, .08, .65), d=.6)
O('gi_scavo_yoshinogari', SABBIA, buco(-.18, .05, 1.1), vaso(.2, -.08, 1.15, '#c9805a'), vaso(.36, .1, .65, '#c9805a'), mura(-.22, -.2, .7, LEGNO, 4), d=.6)
mappa('gi_mappa_villaggi', citta=((-.24, -.02, ROSSO), (-.04, .1, OCRA), (.12, -.08, ROSSO), (.3, .08, LAPIS)), monti=((-.3, -.2, .8), (.36, -.18, .7), (.0, -.2, .6)), fiumi=(((-.44, .16), (-.14, .04), (.08, .2), (.44, .24)),), suolo=ERBA)
O('gi_vet_wa', '#4a1d3a', specchio(-.28, 0, .9), sigillo(.02, .02, .55, ORO), spada(.03, .18, .6, '#5f8a72', ORO), collana(.31, .0, .85, GIADA, ORO))
O('gi_cronaca', LEGNO2, fascio(-.23, -.02, 1.15), rotolo(.22, .02, 1.0))
O('gi_doni_wei', '#4a1d3a', specchio(-.3, -.04, .9), stoffe(0, 0, .95, (SETA, INDACO, ZAFFERANO)), spada(.26, .12, .8, FERRO, ORO), sigillo(.34, -.1, .45, ORO))
O('gi_storia_himiko', TUFO, fig(-.18, .04, 1.3, SETA, 'corona', NERO), torre(.17, -.08, 1.05), specchio(.38, .12, .55))
O('gi_makimuku', SABBIA, tumulo(-.2, -.07, 1.15), buco(.2, .07, .95), vaso(.37, -.14, .55, '#c9805a'), d=.6)
mappa('gi_mappa_viaggio', citta=((-.38, -.04, LAPIS), (-.12, .04, OCRA), (.1, .1, OCRA), (.34, .0, ROSSO)), terre=((-.4, -.08, .09, .22), (-.12, .04, .07, .06), (.1, .1, .09, .07), (.34, -.02, .11, .18)))

# nelle sale
O('gi_ghiande', ERBA, ciotola(-.1, 0, 1.5, COCCIO2, '#8a5a2a'), mucchio(.2, .06, .8, '#a8702a'), w=.75, d=.45)
O('gi_cervo', ERBA, bestia(-.03, 0, 1.55, '#a8703a', 'cervo'), w=.75, d=.45)
O('gi_cinghiale', PIETRA2, bestia(-.03, 0, 1.5, '#5a4030', 'cinghiale'), w=.75, d=.45)
O('gi_piroga', MARE_S, barca(0, 0, 1.6), w=.9, d=.45)
O('gi_vaso_fiamma', BASALTO, fiamma(0, 0, 1.75), w=.65, d=.45)
O('gi_capanna', ERBA, capanna(0, -.02, 1.8, '#8a6a4a', '#a8905a'), w=.75, d=.65)
O('gi_legno', LEGNO2, incudine(-.08, 0, 1.2, '#6a4a2a'), lancia(.22, .02, 1.2, '#8a6a4a'), w=.75, d=.45)
O('gi_acqua', PIETRA2, bacile(0, 0, 1.7), pesce(0, 0, 1.1, y=.21), w=.75, d=.65)
O('gi_campana', LEGNO2, campana(0, 0, 1.65), w=.65, d=.45)
O('gi_specchio', BASALTO, specchio(0, 0, 1.75), w=.65, d=.42)
O('nk_serpente', ERBA, serpente(0, 0, 1.7), w=.65, d=.45)
O('nk_moneta', '#6a1f2a', moneta(-.08, 0, 1.6, ORO, 'testa'), moneta(.2, .06, 1.1, BRONZO2), w=.65, d=.45)
