# Grafica degli ambienti

Personaggi, interfaccia, meccaniche, collisioni e posizioni non dipendono da questi file.

## Dove sta cosa
- `src3d/ambienti.js`: una riga per ambiente in `STILI` (pavimento, colori, fregio, zoccolo, lesene, tappeto) e il codice che disegna le texture e le ombre di contatto.
- `src3d/world3d.js`: monta pavimenti, zoccoli, fregi, lesene, tappeti e ombre.
- `tools/blender/*.py`: modelli (alberi, cespugli, erba, fioriere, lesene, finestre, porte, bivacco). Dopo una modifica: `python tools/blender/museo.py`.

## Aprire una nuova ala
Aggiungere in `STILI` una voce con il nome della famiglia dell'ala. Senza voce si usa lo stile dell'atrio.
- `p`: `rombi`, `lastre`, `pietre`, `ciottoli`, `cotto`, `esagoni`, `assi`
- `c`: colore, colore alternato, fuga, intarsio
- `fregio`: un motivo tra quelli di `motivo()` (oppure `geroglifici`)
- `l`: lesena `classica`, `egizia`, `legno`, `mattoni`, `lacca`, `minoica`, `persiana`
- `t`: fondo, bordo ed emblema del tappeto

## Costi
Le texture si disegnano alla prima visita di un ambiente e poi restano in memoria. Ombre di contatto, fregi e tappeti sono piani e costano pochi triangoli; il grosso in più viene dalla vegetazione (piazzale).
