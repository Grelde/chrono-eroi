#!/usr/bin/env python3
"""Lezioni compatte -> src/ali/<ala>/<nome>.js.  Uso: python3 tools/lezioni/mk.py lezioni.txt [...] [-o src]

Formato (un file = un insegnante = 15 lezioni; campi separati da ::):
  FILE gia_x.js            nome del file da creare
  CONST GIA_NOME           nome dell'elenco (va in <ALA>_LES del file world)
  LIV 1                    1 verde, 2 giallo, 3 rosso
  // testo                 commento copiato in testa (argomento, fonti)
  @ Titolo della lezione
  P paragrafo              3 righe P
  Q domanda :: giusta :: errata :: errata :: errata [:: spiegazione]      12 righe Q
  H ...come Q...           domande extra per giallo/rosso (facoltative)
  M titolo :: paragrafo :: paragrafo                    scheda a metà lezione
  C curiosità :: curiosità
  O primo :: secondo :: terzo :: quarto                  in ordine
  S situazione :: giusta :: errata :: errata :: errata [:: spiegazione]
  K indizio :: indizio :: indizio                        chi/che cosa è?
  A giusta :: errata :: errata :: errata                 risposta agli indizi K
  V frase :: S|L           3 righe V (S vero, L leggenda)
  E spiegazione delle frasi V
  N a=b :: c=d :: e=f :: g=h :: i=l                      abbinamenti
"""
import argparse, json, os, sys

ALI = {'pre': 'preistoria', 'sum': 'sumeri', 'bab': 'babilonesi', 'ass': 'assiri', 'eg': 'egitto', 'mic': 'micenei', 'roma': 'roma', 'cin': 'cina', 'han': 'han', 'hk': 'hindukush', 'fen': 'fenici', 'etr': 'etruschi', 'per': 'persia', 'sci': 'sciti', 'celt': 'celti', 'gia': 'giappone', 'nok': 'nok', 'ind': 'indo', 'ved': 'vedica', 'mau': 'maurya'}

J = lambda x: json.dumps(x, ensure_ascii=False, separators=(",", ":"))


def die(where, msg):
    sys.exit(f"{where}: {msg}")


def lesson(l, liv, where):
    def one(k):
        if len(l.get(k, [])) != 1:
            die(where, f"serve una riga {k}")
        return l[k][0]

    def quiz(k, row):
        if len(row) not in (5, 6):
            die(where, f"riga {k}: domanda, giusta, 3 errate, spiegazione facoltativa: {row[0]!r}")
        return [row[0], row[1], "|".join(row[2:5])] + row[5:]

    for k, n in (("P", 3), ("Q", 12), ("V", 3)):
        if len(l.get(k, [])) != n:
            die(where, f"righe {k}: {len(l.get(k, []))} invece di {n}")
    mid, cur, order, ind, ans, pairs = (one(k) for k in "MCOKAN")
    pairs = [p.split("=", 1) for p in pairs]
    if len(mid) != 3 or len(order) < 3 or len(ans) != 4 or any(len(p) != 2 for p in pairs):
        die(where, "riga M, O, A o N con il numero di campi sbagliato")
    if any(len(v) != 2 or v[1] not in ("S", "L") for v in l["V"]):
        die(where, "riga V: frase :: S oppure L")
    args = [l["title"], liv, 6, [p[0] for p in l["P"]],
            [quiz("Q", q) for q in l["Q"]],
            [quiz("H", q) for q in l.get("H", [])] or None,
            mid, cur, order, quiz("S", one("S")),
            [ind, ans[0], "|".join(ans[1:]), l["V"], " :: ".join(one("E")), pairs]]
    return "MK(" + ",".join(J(a) for a in args) + ")"


def convert(path, outdir):
    head, lessons, meta, cur = [], [], {}, None
    with open(path, encoding="utf-8") as fh:
        for n, raw in enumerate(fh, 1):
            line = raw.strip()
            if not line:
                continue
            if line.startswith("//"):
                head.append(line)
                continue
            key, _, rest = line.partition(" ")
            if key in ("FILE", "CONST", "LIV"):
                meta[key] = rest.strip()
            elif key == "@":
                cur = {"title": rest.strip(), "line": n}
                lessons.append(cur)
            elif cur is None or key not in "PQHMCOSKAVEN" or len(key) != 1:
                die(f"{path}:{n}", f"riga non riconosciuta: {line[:60]}")
            else:
                cur.setdefault(key, []).append([f.strip() for f in rest.split("::")])
    for k in ("FILE", "CONST", "LIV"):
        if k not in meta:
            die(path, f"manca {k}")
    if len(lessons) != 15:
        die(path, f"{len(lessons)} lezioni invece di 15")
    body = [lesson(l, int(meta["LIV"]), f"{path}:{l['line']} «{l['title']}»") for l in lessons]
    ala = ALI.get(meta["FILE"].split("_")[0])
    if ala and os.path.isdir(os.path.join(outdir, "ali")):
        outdir = os.path.join(outdir, "ali", ala)
        os.makedirs(outdir, exist_ok=True)
    out = os.path.join(outdir, meta["FILE"])
    with open(out, "w", encoding="utf-8") as fh:
        fh.write("\n".join(head + [f"const {meta['CONST']}=["]) + "\n" + ",\n".join(body) + "\n];\n")
    print("scritto", out)


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("files", nargs="+")
    ap.add_argument("-o", "--out", default=os.path.join(os.path.dirname(__file__), "..", "..", "src"))
    a = ap.parse_args()
    for f in a.files:
        convert(f, a.out)
