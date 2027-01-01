# Chrono Eroi: mappa del progetto

Gioco per imparare la storia (museo, lezioni, esercizi, mini giochi). Un solo `index.html`, costruito da `src/`. Sito e app usano quello. Lingua: italiano. Repository pubblico: niente dati personali.

## Dove andare

| Cosa devi fare | Leggi |
|---|---|
| Nuova sala o nuova ala | `.claude/skills/nuova-sala/SKILL.md` |
| Controllare o correggere domande | `.claude/skills/controllo-domande/SKILL.md` |
| Trovare un file in `src/` (motore, ali) | `src/CONTEXT.md` |
| Aspetto 3D degli ambienti | `docs/grafica-ambienti.md` |
| Ordine storico e ali future | `docs/ROADMAP.md` |
| Voci delle lezioni | `tools/voci/` (audio in `voci/`) |
| App Android e desktop | `app/`, `.github/workflows/apps.yml` |
| Account e salvataggio | `README.md`, `supabase.sql` |

## Non aprire per intero (costano moltissimi token)

- `index.html`, `game.js`, `src3d/world3d.bundle.js`, `src3d/modelli.js`: generati. Mai modificarli a mano.
- `src3d/abiti.js`, `tools/blender/museo.blend`, `prototype3d.html`, `voci/`.
- `CHANGELOG.md`: bastano le prime righe (`head -20`).
- File delle lezioni in `src/ali/<ala>/`: cercare con grep, aprire solo quello che serve.

## Costruire e provare

1. Voce nuova in cima a `CHANGELOG.md`: `## vX.Y.Z` (da lì viene la versione).
2. `python3 src/build.py` (se cambi `src3d/`, prima rifare il bundle: `npm i esbuild three@0.188.0 fflate@0.8.2`, poi `esbuild src3d/world3d.js --bundle --minify --legal-comments=eof --format=iife --outfile=src3d/world3d.bundle.js`)
3. `NODE_PATH=$(npm root -g) node tools/lezioni/controlla.js <ala> --avvisi`
4. Commit di sorgenti e `index.html`, PR verso `main`. Il merge pubblica il sito.
