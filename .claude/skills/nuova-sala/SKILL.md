---
name: nuova-sala
description: Usare per scrivere una nuova sala o aprire una nuova ala del museo di Chrono Eroi (repo Grelde/chrono-eroi).
---
# Nuova sala di Chrono Eroi

## Regole
- Una sala alla volta, poi ci si ferma. La successiva solo se richiesta.
- Sala finita e provata: si pubblica (PR + squash su main) senza chiedere.
- Una sala = 3 insegnanti (verde, giallo, rosso) x 15 lezioni = 45 lezioni, più 6 giochi di sala e 3 visitatori.
- Stesso periodo nei tre livelli, difficoltà crescente. Lingua: italiano.
- Repository pubblico: niente dati personali o nomi di progetto in commit e PR.

## Non rileggere tutto
Partire da `main` aggiornato. Modello da copiare: l'ultima ala completa (`src/ali/giappone/`). Cercare con grep il nome dell'ala modello; non aprire `index.html`, `game.js`, `world3d.bundle.js`.

## Lezioni
1. Argomenti: 15 titoli per insegnante, senza ripetere le altre sale. Controllare sulle fonti date, numeri e nomi mentre si scrive.
2. Scrivere un testo per insegnante nel formato di `python3 tools/lezioni/mk.py --help`, fuori dal repo.
3. `python3 tools/lezioni/mk.py *.txt` crea `src/ali/<ala>/<prefisso>_<x>.js`.
- Domande comprensibili da sole (escono in ordine casuale): niente "Perché?" o "Dove?" senza soggetto.
- **La risposta giusta non si deve indovinare senza aver letto la lezione.** Le 3 errate: lunghe quanto la giusta (mai giusta oltre 1,3 volte la più lunga delle errate e di almeno 8 caratteri), stesso tono e stessa forma, plausibili. Nel complesso la giusta è la più lunga circa 1 volta su 3.
- Ogni errata dev'essere falsa senza dubbi: non la giusta allungata, accorciata, tra virgolette o detta con altre parole.
- La risposta giusta non sta nella domanda; nessuna domanda ripetuta nella lezione.
- Indicare le fonti nelle righe `//`.

## Agganci
Sala in un'ala esistente:
- `src/build.py`: aggiungere i file, solo col nome (lezioni prima di `<ala>_world.js`, giochi dopo quelli esistenti).
- `src/ali/<ala>/<prefisso>_world.js`: `<ALA>_LES`, `_IDS`, `_NPCS` (insegnanti e visitatori), `_OBJS`, `_KIND`.
- `src/ali/<ala>/<prefisso>_games<n>.js`: INTRUSI, SORT, ORDERS, DIGS, DIFFS, PLACES, MG, UQ.

Ala nuova, in più:
- cartella `src/ali/<ala>/`; prefisso e nome in `ALI` (`src/build.py`, `tools/lezioni/mk.py`) e nella tabella di `src/CONTEXT.md`.
- `src/world_iso.js`: elenco ali, OPEN_W, push di NPCS/OBJS, porta di ritorno, temi sale, BANNER, LAYDEF, ROOMSEQ, KIND, POOL, DECOR, SEQ.
- `src/levels.js` (LV_ORDER), `src/badges.js`, `src/world_fx.js` (GARD, WCOL), `src/ui_skin.js` (BGS, BGTINT).
- `src/ambient.js` (paesaggio sonoro in `Z`, volume in `TRIM`), `src3d/ambienti.js` (`STILI`, vedi `docs/grafica-ambienti.md`), `src3d/world3d.js` (colori ed emoji).
- Gli id di persone e oggetti sono unici in tutto il gioco.
- Se cambia `src3d/`: ricostruire `world3d.bundle.js` con esbuild (`--bundle --minify --legal-comments=eof --format=iife`).

## Provare e pubblicare
1. Nuova voce `## vX.Y.0` in cima a `CHANGELOG.md` (controllare il numero su main: si pubblica in parallelo).
2. `python3 src/build.py`
3. `NODE_PATH=$(npm root -g) node tools/lezioni/controlla.js <ala> --avvisi`: zero errori nuovi.
4. Aprire `index.html` con Playwright: entrare nella sala, avviare una lezione e un gioco, nessun errore JavaScript.
5. Commit anche di `index.html`, PR, squash. Se main è avanzato: riallineare, ricostruire, rinumerare.
