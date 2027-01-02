"""I reperti delle ali dell'India antica: valle dell'Indo ('in_'), Veda e Buddha ('ve_'), Maurya ('ma_')."""
from cose import *
from reperti_sumeri import _asse

LATERIZIO, PIANA, MONSONE = '#a85a3a', '#b9a870', '#6f9a52'


def _zebu(k, x, y, z, s):
    """Lo zebù dei sigilli: la gobba sulle spalle e le corna lunghe."""
    col = '#c9b8a0'
    bestia(x, z, s, col, 'toro', y=y)(k)
    k.S(.055 * s, col, (x + .055 * s, y + .22 * s, z), (1.1, 1, .8), 2)


def _dado(k, x, y, z, s):
    """Il dado cubico di terracotta con i puntini."""
    k.B(.1 * s, .1 * s, .1 * s, '#c9805a', (x, y + .05 * s, z), r=.012)
    for dx, dz in ((-.025, -.025), (0, 0), (.025, .025)):
        k.S(.009 * s, CUOIO, (x + dx * s, y + .102 * s, z + dz * s), (1, .4, 1), 1)
    for dx, dy in ((-.022, .072), (.022, .028)):
        k.S(.009 * s, CUOIO, (x + dx * s, y + dy * s, z + .051 * s), (1, 1, .4), 1)


def _statua(k, x, y, z, s, col=CREMA):
    """Il busto del cosiddetto re-sacerdote: barba, fascia in fronte e mantello a trifogli."""
    k.Y(.09 * s, .11 * s, .18 * s, col, (x, y + .09 * s, z), lati=14, s=(1, 1, .7))
    for dx, dy in ((-.045, .07), (.03, .1), (-.01, .14), (.045, .05)):
        k.S(.018 * s, MATTONE, (x + dx * s, y + dy * s, z + .068 * s), (1, 1, .4), 1)
    k.S(.068 * s, col, (x, y + .25 * s, z), (1, 1.1, 1), 3)
    k.S(.055 * s, '#c9b48a', (x, y + .215 * s, z + .035 * s), (1.1, .9, .8), 2)
    k.metti(k.anello(.068 * s, .007 * s, ris=20), CUOIO, (x, y + .275 * s, z))
    k.S(.014 * s, ORO, (x, y + .278 * s, z + .068 * s), (1, 1, .5), 1)
    for q in (-1, 1):
        k.B(.026 * s, .008 * s, .008 * s, CUOIO, (x + q * .025 * s, y + .255 * s, z + .065 * s))


def _fotocamera(k, x, y, z, s):
    """La macchina fotografica degli scavatori, su treppiede."""
    for a in (0, 2.1, 4.2):
        _asse(k, (x + math.cos(a) * .09 * s, y, z + math.sin(a) * .09 * s), (x, y + .22 * s, z), .008 * s, LEGNO, 5)
    k.B(.16 * s, .11 * s, .09 * s, CUOIO, (x, y + .27 * s, z), r=.01)
    k.Y(.034 * s, .038 * s, .06 * s, NERO, (x, y + .27 * s, z + .07 * s), (PI / 2, 0, 0), lati=16)
    k.S(.022 * s, '#7ab0c8', (x, y + .27 * s, z + .1 * s), (1, 1, .4), 2)


zebu, dado, statua, fotocamera = cosa(_zebu), cosa(_dado), cosa(_statua), cosa(_fotocamera)

# ---------- la valle dell'Indo ----------
O('in_villaggio', PIANA, casa(-.28, -.05, .95, '#c9a070', '#a8804a'), spighe(0, .06, .9), bestia(.24, .04, .65, CREMA, 'capra'), vaso(.38, -.12, .55))
O('in_mehrgarh', TUFO, casa(-.24, -.03, .9, '#c9a070', '#a8804a'), mura(.17, -.05, .85, LATERIZIO, 3), vaso(.08, .13, .6, '#c9805a', NERO), spighe(-.42, .1, .55))
O('in_villaggio_citta', SABBIA, capanna(-.32, .02, .85), casa(-.04, -.06, .9, '#c9a070', LATERIZIO), mura(.28, -.08, 1.0, LATERIZIO, 3, True), d=.58)
O('in_dente', MARE_S, collana(-.24, .06, .95, CREMA, '#3b8a8a'), ciotola(.03, .03, .7, COCCIO2, '#c9a44a'), lente(.28, .04, 1.1), osso(.2, .17, .45))
O('in_giara', LEGNO2, vaso(-.24, 0, 1.2, LATERIZIO, NERO), vaso(.08, .06, .8, '#c9805a', NERO), mattoni(.31, -.06, .7, LATERIZIO))
mappa('in_mappa_villaggi', citta=((-.28, .1, ROSSO), (.02, -.06, OCRA), (.14, .12, LAPIS)), fiumi=(((-.02, -.3), (.08, -.06), (.02, .14), (.14, .3)), ((.38, -.24), (.2, -.08), (.08, -.06))), monti=((-.28, -.16, .9), (-.38, .04, .6)), suolo=PIANA)
O('in_vet_citta', '#6a3a22', mattoni(-.28, 0, 1.15, LATERIZIO), vaso(.03, -.02, .9, '#a8482f', NERO), collana(.3, .06, .9, '#a8382c', ORO))
O('in_cittadella', LATERIZIO, mura(-.24, -.08, 1.05, '#c9805a', 4), bacile(-.22, .11, .65, LATERIZIO, ACQUA), casa(.14, .05, .7, '#c9a070', LATERIZIO), casa(.34, -.02, .6, '#c9a070', LATERIZIO), d=.56)
O('in_mohenjodaro', SABBIA, bacile(-.18, .03, 1.15, LATERIZIO, ACQUA), mura(.2, -.14, .8, LATERIZIO, 4), stupa(.33, .08, .6, '#c9805a'), d=.6)
O('in_re_sacerdote', '#4a1d3a', statua(0, 0, 1.15))
O('in_strada', TUFO, mura(-.27, -.12, .85, LATERIZIO, 3), mura(.24, .13, .85, LATERIZIO, 3), carro(-.02, .02, .62), fig(.33, -.08, .8, CREMA))
mappa('in_mappa_citta', citta=((-.16, .08, ROSSO), (.08, -.08, ROSSO), (.1, .2, LAPIS), (-.3, .18, OCRA)), fiumi=(((-.04, -.3), (.14, -.12), (-.04, .08), (.0, .3)),), mare=((-.3, .26, .36, .12),), suolo=PIANA)
O('in_vet_sigilli', NERO, sigillo(-.28, .02, 1.1), sigillo(.02, -.03, .95, animale='unicorno'), sigillo(.3, .05, .9, '#e6d8b0'))
O('in_pesi', LEGNO2, blocco(-.3, 0, .45, CUOIO), blocco(-.14, .02, .65, CUOIO), blocco(.05, .0, .9, CUOIO), moneta(.28, .08, .8, ORO), dado(.3, -.1, .8))
O('in_commercio', SABBIA, barca(-.18, .08, .85), sacco(.18, -.04, .85, cima='#c9963a'), fig(.35, .06, .95, ZAFFERANO), mucchio(-.22, -.14, .5, '#a8382c'), d=.58)
O('in_unicorno', '#3a2a1a', sigillo(-.12, 0, 2.0, animale='unicorno'), lente(.27, .08, .8))
O('in_lothal', SABBIA, bacile(-.2, .05, 1.15, LATERIZIO, ACQUA), barca(-.2, .05, .5, y=.14), mura(.22, -.14, .75, LATERIZIO, 4), sacco(.3, .1, .6), d=.6)
mappa('in_mappa_commercio', citta=((.24, -.04, ROSSO), (.14, .14, OCRA), (-.14, .06, LAPIS), (-.34, -.08, ORO)), terre=((.28, .06, .18, .2), (-.34, -.12, .14, .13), (-.06, -.18, .2, .08), (-.16, .18, .1, .07)))
O('in_vet_perle', '#1a3a4a', collana(-.27, .03, 1.0, '#a8382c', CREMA), mucchio(0, .02, .5, '#c9603a', 16), collana(.26, .02, 1.0, '#3b8a8a', ORO))
O('in_dholavira', TUFO, bacile(-.25, .04, .95, LATERIZIO, ACQUA), mura(.16, -.06, 1.05, TUFO, 4, True), stele(.36, .12, .45))
O('in_stoffe', LEGNO2, sacco(-.33, -.02, .75, CREMA), fig(-.09, -.03, 1.05, SETA, capelli=NERO), stoffe(.23, .05, .85, (CREMA, SETA, INDACO)))
O('in_orme', SABBIA, impronte(-.14, .02, 1.25), bestia(.24, -.08, .5, '#c9a070'), blocco(.24, .1, .5, LATERIZIO))
O('in_cucina', '#6a3a22', forno(-.28, -.04, .85), ciotola(.04, .06, 1.0, COCCIO2, '#c9963a'), pesce(.28, .1, .8), sacco(.3, -.1, .6, cima='#d9b44a'))
mappa('in_mappa_vita', citta=((-.08, -.02, ROSSO), (.14, .08, OCRA), (-.22, .14, LAPIS), (.24, -.14, OCRA)), fiumi=(((-.16, -.3), (.02, -.1), (-.08, .12), (-.02, .3)), ((.44, -.22), (.16, -.06), (.02, -.1))), monti=((-.34, -.14, .8), (.34, .2, .5)), suolo=MONSONE)
O('in_vet_studiosi', '#1f3a2a', libro(-.27, 0, 1.0), lente(.02, .03, 1.15), sigillo(.28, .02, .8))
O('in_ipotesi', PIETRA2, stele(-.22, -.02, 1.0, TUFO), lente(.04, .1, .9), libro(.28, 0, .9, INDACO))
O('in_scoperta', SABBIA, fotocamera(-.27, .04, .95), buco(.16, .03, 1.1), sigillo(.37, .14, .5), d=.6)
O('in_urna', LEGNO2, vaso(-.14, 0, 1.25, '#a8482f', NERO), buco(.24, .04, .75))
O('in_scavo', SABBIA, buco(-.17, .04, 1.2), mattoni(.22, -.07, .85, LATERIZIO), vaso(.34, .12, .5, '#c9805a', NERO), d=.6)
mappa('in_mappa_scoperte', citta=((-.1, -.1, ROSSO), (.04, .14, ROSSO), (.2, -.14, LAPIS)), fiumi=(((.06, -.3), (-.04, -.06), (.1, .1), (-.06, .3)),), monti=((-.3, -.18, .8), (.32, -.2, .6)), mare=((-.3, .24, .36, .16),), suolo=PIANA)

# nelle sale
O('in_mattoni', SABBIA, mattoni(0, 0, 1.8, LATERIZIO), w=.75, d=.55)
O('in_zebu', PIANA, zebu(-.04, 0, 1.5), w=.75, d=.45)
O('in_capra', PIANA, bestia(-.04, 0, 1.55, CREMA, 'capra'), w=.75, d=.45)
O('in_dado', '#4a1d3a', dado(-.08, .02, 1.6), dado(.14, -.05, 1.2), w=.65, d=.45)
O('in_sigillo', NERO, sigillo(0, 0, 1.9), w=.65, d=.45)
O('in_fotocamera', LEGNO2, fotocamera(0, 0, 1.3), w=.65, d=.45)

# ---------- i Veda e il Buddha ----------
O('ve_vet_dei', '#6a1f2a', fuoco(-.28, 0, .85), coppa(.02, .04, 1.0, ORO, '#d9e0a0'), fascio(.28, 0, .85))
O('ve_indoveda', TUFO, fascio(-.26, 0, 1.0), lente(-.01, .1, .9), stele(.25, -.02, .95, PIETRA))
O('ve_steppe', PIANA, yurta(-.32, -.04, .8), carro(-.02, .05, .7), bacile(.24, .04, .8, '#6a5a3a', ACQUA), albero(.38, -.1, .6), d=.56)
O('ve_carro', '#7a4a1a', carro(-.08, 0, 1.1), bestia(.3, .04, .55, '#8a4a24'))
O('ve_fuoco', LATERIZIO, fuoco(0, -.02, 1.05), fig(-.28, .06, 1.0, CREMA, 'rasato'), fig(.28, .06, 1.0, ZAFFERANO, capelli=NERO), d=.56)
mappa('ve_mappa_steppe', citta=((-.34, -.18, LAPIS), (-.12, -.06, OCRA), (.04, .04, OCRA), (.28, .14, ROSSO)), monti=((-.06, -.18, .9), (.16, -.14, 1.0), (.34, -.12, .7)), fiumi=(((.04, -.02), (.2, .1), (.44, .18)),), suolo=PIANA)
O('ve_corte', '#4a1d3a', fig(-.24, -.02, 1.25, SETA, 'corona', NERO), fig(.08, .06, 1.05, CREMA, 'rasato'), fig(.3, -.05, 1.05, ZAFFERANO, capelli=NERO), d=.56)
O('ve_domanda', PIETRA2, fascio(-.22, 0, 1.15), lente(.18, .04, 1.25))
O('ve_viaggio', MONSONE, fig(-.27, .04, 1.1, ZAFFERANO, 'rasato'), albero(.02, -.08, .9), casa(.3, .02, .7, CREMA, '#a8804a'), d=.56)
O('ve_corna', LEGNO2, bestia(-.23, 0, .85, CREMA, 'toro'), mucchio(.04, .1, .55, ORO), bestia(.24, -.03, .85, '#8a4a24', 'toro'))
O('ve_scuola', ERBA, albero(-.24, -.08, 1.15), fig(-.16, .1, .9, CREMA, capelli=NERO), fig(.12, .08, .7, ZAFFERANO), fig(.32, .0, .7, ZAFFERANO), d=.58)
mappa('ve_mappa_scuole', citta=((-.3, -.1, ROSSO), (-.06, .0, OCRA), (.16, .08, LAPIS), (.34, .02, ORO)), fiumi=(((-.42, -.24), (-.14, -.06), (.14, .0), (.44, .14)), ((-.4, .14), (-.1, .08), (.14, .0))), monti=((-.02, -.22, .8), (.24, -.2, .9)), suolo=MONSONE)
O('ve_monaco', '#8a5a1a', ciotola(-.27, .02, 1.05, NERO), stoffe(.03, 0, .8, (ZAFFERANO, OCRA, ZAFFERANO)), loto(.31, .04, .9))
O('ve_buddha_upanishad', TUFO, fascio(-.25, 0, 1.0), ruotadharma(.2, 0, 1.15))
O('ve_vita', ERBA, albero(-.25, -.09, 1.1), fig(-.06, .08, .9, ZAFFERANO, 'aureola'), ruotadharma(.18, -.02, .75), stupa(.37, -.05, .6), d=.58)
O('ve_ciotola', '#4a1d3a', ciotola(-.1, 0, 2.0, NERO, '#efe3c8'), loto(.26, .07, .75))
O('ve_stupa', PIETRA2, stupa(-.2, -.02, 1.15), vaso(.18, .04, .7, '#b8a27a'), coppa(.36, -.07, .7, ORO))
mappa('ve_mappa_buddha', citta=((-.24, -.14, ROSSO), (-.02, .06, ORO), (.16, .14, LAPIS), (.28, -.04, OCRA)), fiumi=(((-.44, .04), (-.12, .0), (.12, .08), (.44, .12)),), monti=((-.1, -.22, .9), (.14, -.22, 1.0), (.36, -.2, .7)), suolo=MONSONE)
O('ve_voti', '#3a3a1a', loto(-.33, -.04, .75), impronte(-.13, .08, .65), ciotola(.14, -.03, .6, BRONZO), fascio(.31, .05, .6), ruotadharma(.08, .12, .5))
O('ve_destino', PIETRA2, ruota(-.2, 0, 1.25, CUOIO, 12), ruotadharma(.2, .02, .95))
O('ve_mahavira', ERBA, albero(-.24, -.09, 1.15, 'pino'), fig(.06, .07, 1.05, CREMA, 'aureola'), loto(.3, .0, .85), d=.56)
O('ve_moneta', '#6a1f2a', moneta(-.2, .03, 1.4), moneta(.08, -.05, 1.1), moneta(.28, .07, 1.2), lente(.34, -.14, .5))
O('ve_scopetta', TUFO, fascio(-.22, 0, .6, CREMA), stoffe(.04, 0, .6, (CREMA, CREMA, CREMA)), ciotola(.3, .05, .7, LEGNO))
mappa('ve_mappa_giaina', citta=((-.14, .04, ROSSO), (.08, -.06, OCRA), (.26, .1, LAPIS), (-.34, .16, OCRA)), fiumi=(((-.42, -.08), (-.12, -.04), (.14, .04), (.44, -.02)),), monti=((-.24, -.2, .7), (.1, -.22, .8)), suolo=PIANA)
O('ve_magadha', MATTONE, mura(-.24, -.1, 1.0, LATERIZIO, 4, True), fig(.08, .06, 1.15, SETA, 'corona', NERO), elefante(.33, -.04, .6), d=.56)
O('ve_repubblica', LEGNO2, fig(-.32, .06, .9, CREMA, capelli=NERO), fig(-.13, -.08, .9, INDACO, capelli=NERO), fig(.06, .06, .9, ZAFFERANO, capelli=NERO), fig(.31, -.03, 1.15, SETA, 'corona', NERO))
O('ve_elefante_guerra', SABBIA, elefante(-.1, 0, 1.15), lancia(.28, .06, .85), scudo(.36, -.08, .75))
O('ve_dinastie', '#4a1d3a', fig(-.28, 0, 1.15, SETA, 'corona', NERO), fig(0, .02, 1.15, INDACO, 'corona', CAPELLI), fig(.28, 0, 1.15, ZAFFERANO, 'corona', NERO))
O('ve_palo', SABBIA, mura(-.24, -.06, 1.15, LEGNO, 5), colonna(.18, .04, .9, LEGNO2, leone=False), buco(.34, -.1, .5))
mappa('ve_mappa_magadha', citta=((.0, .02, ROSSO), (.18, .08, ORO), (-.2, -.08, OCRA), (.3, -.08, LAPIS), (-.32, .14, LAPIS)), fiumi=(((-.44, -.14), (-.14, -.04), (.12, .04), (.44, .14)), ((-.1, -.28), (.0, -.04))), monti=((-.02, -.22, .8), (-.28, -.22, .7)), suolo=MONSONE)

# nelle sale
O('ve_mucca', PIANA, bestia(-.04, 0, 1.55, CREMA, 'toro'), w=.75, d=.45)
O('ve_alba', ERBA, monte(-.14, -.02, 1.3, neve=False, col='#7a6a4a'), monte(.16, .06, .9, neve=False, col='#6a7a4a'), moneta(.04, -.16, 1.4, ORO), w=.8, d=.55)
O('ve_rosario', TUFO, collana(0, 0, 2.1, CUOIO, '#c9963a'), w=.65, d=.45)
O('ve_musica', '#6a1f2a', tamburo(-.14, 0, 1.4), campana(.18, .02, .95, '#b0803a'), w=.75, d=.45)
O('ve_loto', MARE_S, loto(0, 0, 2.1), w=.65, d=.5)
O('ve_incenso', '#4a1d3a', incensiere(0, 0, 1.8), w=.65, d=.45)

# ---------- l'impero Maurya ----------
def _conchiglia(k, x, y, z, s):
    for i in range(6):
        t = i / 5
        k.S((.085 - .065 * t) * s, '#f2e2c8', (x - .08 * s + .17 * s * t, y + (.07 - .04 * t) * s, z), (1, .9, .9), 2)
        k.metti(k.anello((.08 - .06 * t) * s, .006 * s, ris=16), '#c98a6a', (x - .08 * s + .17 * s * t, y + (.07 - .04 * t) * s, z), (0, PI / 2, 0))


conchiglia = cosa(_conchiglia)

O('ma_vet_alessandro', '#3a2a5a', elmo(-.27, 0, 1.0, ORO, 'cresta'), spada(-.02, .08, .85), scudo(.24, -.03, .9, '#b0803a'), moneta(.35, .13, .5, ARGENTO, 'testa'))
O('ma_greco_indiano', PIETRA2, elmo(-.23, 0, 1.15, BRONZO, 'cresta'), fascio(.2, .02, 1.05))
O('ma_flotta', MARE_S, nave(-.18, .05, .85), barca(.24, -.1, .75), barca(.28, .14, .6), d=.6)
O('ma_idaspe', SABBIA, elefante(-.26, -.03, .85), bestia(.24, .04, .75, '#8a4a24'), fig(.22, .04, .7, CREMA, 'elmo', y=.24))
O('ma_moneta_elefante', '#4a1d3a', moneta(-.14, 0, 2.0, ARGENTO, 'elefante'), moneta(.24, .07, 1.1, ARGENTO, 'testa'))
mappa('ma_mappa_alessandro', citta=((-.36, -.08, LAPIS), (-.16, -.04, OCRA), (.06, .0, ROSSO), (.08, .2, ORO)), fiumi=(((.06, -.28), (.12, -.06), (.02, .1), (.08, .3)), ((.28, -.24), (.2, -.06), (.08, .02))), monti=((-.2, -.2, .9), (.0, -.22, 1.0)), mare=((-.26, .24, .44, .16),), suolo='#d9bf88')
O('ma_vet_impero', '#7a4a1a', moneta(-.31, .02, 1.0, ARGENTO, 'elefante'), ruotadharma(-.07, -.06, .75), spada(.12, .1, .75), scudo(.3, -.05, .85, '#6a4a2a'))
O('ma_arthashastra', TUFO, fascio(-.24, 0, 1.1), rotolo(.2, .03, 1.0))
O('ma_chandragupta', '#6a1f2a', fig(-.16, .02, 1.4, SETA, 'corona', NERO), spada(.1, .1, .8), fig(.3, -.04, 1.0, CREMA, 'rasato'))
O('ma_kumhrar', SABBIA, colonna(-.3, -.08, .85, TUFO, leone=False), colonna(-.06, -.08, .85, TUFO, leone=False), colonna(.18, -.08, .85, TUFO, leone=False), buco(.3, .12, .7), d=.6)
O('ma_palibothra', MARE_S, mura(-.2, -.06, 1.2, LEGNO, 5), torre(.25, -.08, .85), casa(.28, .12, .45), d=.58)
mappa('ma_mappa_impero', citta=((.14, -.02, ROSSO), (-.08, -.04, OCRA), (-.3, -.18, LAPIS), (.0, .18, ORO), (.32, .06, OCRA)), fiumi=(((-.3, -.26), (-.04, -.08), (.16, .02), (.44, .1)),), monti=((-.02, -.24, .8), (.24, -.22, .9)), mare=((-.34, .22, .26, .2), (.34, .24, .26, .18)), suolo=PIANA)
O('ma_vet_dharma', '#3a4a2a', ruotadharma(-.27, -.02, .95), loto(.02, .05, .95), stupa(.29, -.03, .85))
O('ma_editti', PIETRA2, colonna(-.24, -.02, 1.05, TUFO, leone=False), stele(.16, .02, 1.05, TUFO, righe=7))
O('ma_viaggio_bodhi', MARE_S, nave(-.16, .04, .9), albero(.26, -.06, .75), vaso(.28, .14, .45, ORO))
O('ma_sarnath', '#6a3a22', colonna(-.08, 0, 1.15), ruotadharma(.27, .06, .65))
O('ma_bodhi', ERBA, albero(-.08, -.06, 1.35), mura(-.1, .14, .55, PIETRA, 4), fig(.3, .06, .9, ZAFFERANO, 'rasato'), d=.58)
mappa('ma_mappa_dharma', citta=((-.02, .02, ORO), (.18, .06, ROSSO), (-.26, -.12, OCRA), (.04, .22, LAPIS), (.34, -.14, OCRA), (-.3, .14, LAPIS)), monti=((.0, -.22, .8),), fiumi=(((-.24, -.2), (.06, -.04), (.44, .1)),), mare=((0, .28, .94, .06),), suolo=MONSONE)
O('ma_vet_dopo', '#3a3a4a', moneta(-.27, .03, 1.0), elmo(.0, -.04, .85, BRONZO, 'punta'), vaso(.28, .0, .85, NERO))
O('ma_kalinga', TUFO, elefante(-.22, 0, .85), nave(.22, .03, .65))
O('ma_kharavela', '#4a4440', blocco(-.3, 0, .7, PIETRA), stele(-.02, -.04, 1.15, PIETRA, righe=8), buco(.3, .07, .7))
O('ma_eliodoro', SABBIA, colonna(-.14, -.02, 1.15, PIETRA, leone=False), fig(.18, .04, 1.05, CREMA, 'elmo'), stele(.37, -.08, .45))
O('ma_moneta_nave', MARE_S, moneta(-.2, 0, 1.7, BRONZO2), nave(.22, 0, .75))
mappa('ma_mappa_dopo', citta=((-.24, -.14, LAPIS), (.14, -.04, OCRA), (-.08, .12, ROSSO), (.24, .14, ORO)), monti=((-.18, -.22, .8), (.1, -.22, .9)), fiumi=(((-.1, -.2), (.12, -.08), (.44, .02)), ((-.3, .06), (.0, .08), (.26, .18))), mare=((-.36, .22, .22, .2), (.36, .22, .22, .2)), suolo=PIANA)
O('ma_vet_tamil', '#4a1d3a', vaso(-.28, 0, .9, NERO, ROSSO), conchiglia(.02, .06, 1.1), collana(.28, .04, .9, CREMA, ORO))
O('ma_poesie', TUFO, fascio(-.23, 0, 1.1), albero(.14, -.04, .6, 'fiori', '#e79ab0'), tamburo(.32, .08, .65))
O('ma_dutugemunu', ERBA, fig(-.26, .06, 1.05, SETA, 'corona', NERO), stupa(.02, -.07, 1.05, CREMA), elefante(.33, .07, .55), d=.58)
O('ma_jambai', PIETRA2, blocco(-.24, 0, 1.0, PIETRA), stele(.06, -.02, .9, TUFO), lente(.32, .07, .9))
O('ma_pepe', MARE_S, nave(-.18, .04, .9), sacco(.24, -.04, .8, cima=NERO), sacco(.33, .11, .55, cima=NERO), mucchio(.1, .16, .45, CUOIO))
mappa('ma_mappa_tamil', citta=((-.08, -.04, ROSSO), (.06, .06, OCRA), (-.06, .16, LAPIS), (.3, .18, ORO)), terre=((-.02, -.12, .26, .17), (.0, .1, .13, .13), (.3, .18, .09, .09)), monti=((-.1, -.14, .7),))

# nelle sale
O('ma_ruota', '#3a2a5a', ruotadharma(0, 0, 1.8), w=.65, d=.45)
O('ma_conchiglia', MARE_S, conchiglia(0, 0, 2.0), w=.65, d=.45)
O('ma_palma', SABBIA, albero(0, 0, 1.25, 'palma'), w=.65, d=.45)
