# Chrono Eroi

Gioco per imparare la storia (museo isometrico, lezioni con voce, esercizi e mini giochi). Pagina unica, nessuna dipendenza.

- `src/`: sorgenti. Per rigenerare `index.html`: `python3 src/build.py`
- `index.html`: gioco pronto (è quello pubblicato sul sito)
- Rilasci: tag `vX.Y.Z` su `main`; vedi `CHANGELOG.md`

## Account e salvataggio (Supabase)
1. Crea un progetto gratuito su supabase.com
2. SQL Editor: incolla ed esegui `supabase.sql`
3. Authentication > URL Configuration: imposta Site URL su https://grelde.github.io/chrono-eroi/
4. Inserisci Project URL e la chiave publishable/anon in `src/config.js`, poi `python3 src/build.py`
