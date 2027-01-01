# src: sorgenti del gioco

`build.py` incolla i file in un ordine fisso e scrive `../index.html`. Un file nuovo va aggiunto lì, altrimenti non entra nel gioco.

## Ali: `ali/<ala>/` (il prefisso del file dice l'ala)

Il nome dell'ala è quello da passare a `controlla.js`. Un'ala nuova va aggiunta a questa tabella e ad `ALI` in `build.py` e `tools/lezioni/mk.py`. In `build.py` i file si citano solo col nome.

| Prefisso | Nome ala | Prefisso | Nome ala |
|---|---|---|---|
| `pre_` | preistoria | `fen_` | fenici |
| `sum_` | sumeri | `etr_` | etruschi |
| `bab_` | babilonesi | `per_` | persia |
| `ass_` | assiri | `sci_` | sciti |
| `eg_` | egitto | `celt_` | celti |
| `mic_` | micenei | `gia_` | giappone |
| `roma_` | roma | `nok_` | nok |
| `cin_` | cina | `ind_` | indo |
| `han_` | han | `ved_` | vedica |
| `hk_` | hindukush | `mau_` | maurya |

In `ali/<ala>/`: `<prefisso>_<lettera>*.js` lezioni, `<prefisso>_games*.js` giochi di sala, `<prefisso>_world.js` persone e oggetti (dove manca, stanno in `world_iso.js`). Fuori da `ali/` restano il motore e le prime lezioni di Roma (`content.js`, `gaio_plus.js`, `gaio_xs.js`).

## Motore e interfaccia

| File | Contenuto |
|---|---|
| `head.html` | pagina e stile |
| `world_iso.js`, `world_iso2.js` | dati del museo (sale, persone, oggetti) e disegno isometrico |
| `world_fx.js`, `glue3d.js`, `ui_skin.js` | giardini e mappa, collegamento al 3D, aspetto delle schermate |
| `part_a.js`, `part_b.js`, `part_c.js`, `engine2.js`, `engine3.js` | schermate, lezioni, dialoghi, esercizi |
| `levels.js`, `exam.js`, `badges.js`, `daily.js`, `friends.js`, `chars.js` | livelli, esami, badge, serie giornaliera, amici, più personaggi |
| `extras.js`, `objgames.js`, `hall_games.js` | curiosità e mini giochi |
| `sfondi.js` | scenari disegnati dietro le domande |
| `ambient.js`, `celebra.js` | suoni, festa per le risposte giuste |
| `account.js`, `config.js`, `update.js`, `widget.js` | account, aggiornamenti app, widget Android |

Il 3D sta in `../src3d/`: se cambia, ricostruire `world3d.bundle.js` con esbuild (vedi la skill nuova-sala).
