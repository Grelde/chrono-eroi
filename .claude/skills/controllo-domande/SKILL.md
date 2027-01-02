---
name: controllo-domande
description: Usare per controllare o correggere le domande e le lezioni di Chrono Eroi (repo Grelde/chrono-eroi).
---
# Controllo domande

Il gioco ha oltre 70.000 domande: non rileggerle tutte. Prima lo script, poi le fonti solo per i dati dubbi.
Un'ala per volta, poi riassumere e fermarsi.

## 1. Controlli automatici
```
python3 src/build.py
NODE_PATH=$(npm root -g) node tools/lezioni/controlla.js <ala> --avvisi
```
`<ala>` è il nome delle stanze senza numero (roma, giappone, nok...). `--tutto` mostra elenchi completi.
- ERRORI: da correggere tutti.
- AVVISI: guardare gli esempi e correggere quelli veri. "Errata che contiene quella giusta": controllare che non dica la stessa cosa.
- La giusta non si deve riconoscere dalla lunghezza: se lo script lo segnala, allungare le errate, non accorciare la giusta. Nessuna errata deve voler dire quello che dice la giusta.

## 2. Fatti
Estrarre con uno script solo le domande dell'ala con: date, numeri, misure, "primo", "più grande", "unico", attribuzioni, scopritori.
Controllare sulle fonti (WebSearch, Wikipedia) solo quelle incerte o discordi. Se le fonti discordano, scegliere una e scrivere "circa" o "secondo molti studiosi".

## 3. Correggere
Modificare i file in `src/ali/<ala>/` (mai `index.html` a mano). Stessa correzione in testo della lezione, domanda, abbinamenti e giochi di sala.

## 4. Chiudere
Ricostruire, rilanciare lo script, nuova voce in `CHANGELOG.md`, PR.
Nel riassunto dire quante domande sono state controllate sulle fonti e quante solo dallo script.
