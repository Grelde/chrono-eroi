// ===== Oggetti della sala 1 dell'ala Africa antica (i Nok: le statue di terracotta) =====
Object.assign(INTRUSI,{
 vetrinanok:{t:"Scova l'intruso: la terra dei Nok",rounds:[
  [["Miglio perlato","Frutto di canarium","Pesca africana","Patata"],"Miglio, canarium e pesca africana compaiono nei resti dei Nok; la patata viene dalle Americhe."],
  [["Occhi a triangolo","Pupille forate","Acconciature elaborate","Occhi di vetro azzurro"],"Occhi triangolari, pupille forate e acconciature sono tipici delle statue Nok; il vetro azzurro no."],
  [["Ugello d'argilla","Scoria di ferro","Carbone di legna","Moneta d'argento"],"Ugelli, scorie e carbone raccontano i forni del ferro; i Nok non avevano monete."],
  [["Nok","Taruga","Jemaa","Menfi"],"Nok, Taruga e Jemaa sono in Nigeria; Menfi è in Egitto."]]}
});
SORT.sapereipotesinok={t:"Si sa o si suppone?",bins:["✅ Lo mostrano gli scavi","❓ È un'ipotesi"],items:[["Il miglio era molto usato",0],["A Taruga c'erano forni per il ferro",0],["Le statue sono di terracotta",0],["Le statue erano ritratti di antenati",1],["I suoli impoveriti causarono il declino",1],["Gli artigiani viaggiavano tra i villaggi",1]]};
ORDERS.viaggiotesta={t:"Metti in ordine: la testa di Jemaa",items:["Un artigiano Nok modella la testa","La testa resta sepolta per secoli","Riemerge durante i lavori in miniera","Fa da spaventapasseri in un campo","Fagg la riconosce","Oggi è conservata in un museo"]};
DIGS.scavonok=["⚒️","Hai scavato a Taruga! Nel 1961 Bernard Fagg vi trovò ferro lavorato, scorie, pezzi di ugelli d'argilla, cocci e frammenti di terrecotte, con i resti di diversi forni. Era la prova che i Nok lavoravano il ferro già alcuni secoli prima di Cristo."];
DIFFS.bottegaargilla={t:"Trova le differenze: la bottega dell'argilla",a:["🏺","🪵","🔥","🗿","🏺","🪵","🔥","🗿","🏺","🪵","🔥","🗿","🏺","🪵","🔥","🗿"],d:[[1,"📱"],[6,"💡"],[11,"🚜"],[12,"🔌"]],ex:"Nella bottega di un modellatore Nok c'erano argilla, legna, fuoco e figure: niente telefoni, lampadine, trattori o prese elettriche."};
PLACES.mappanok1={t:"Metti al posto giusto: la terra dei Nok",rounds:[
 {n:"In Nigeria",bg:["#efe2c4","#a8773f"],s:[["🏘️","Villaggio di Nok",52,44],["🔥","Taruga",34,66],["🏛️","Lagos",14,82]],d:[["🏜️",82,14]],
  f:[["🐒","Il luogo delle prime terrecotte, che ha dato il nome",0],["⚒️","Il sito dei forni del ferro",1],["🗿","La città sul mare dove si conserva la testa di Jemaa",2]],
  ex:"Il villaggio di Nok ha dato il nome alla cultura, a Taruga c'erano i forni, la testa di Jemaa è nel museo di Lagos."},
 {n:"Nello stesso tempo",bg:["#e3e6ea","#6a7f95"],s:[["🔺","Valle del Nilo",74,46],["🏛️","Atene",60,16],["🐺","Roma",40,14]],d:[["❄️",10,10]],
  f:[["👑","I faraoni di Kush governano anche l'Egitto",0],["🦉","La città dei filosofi e del Partenone",1],["🏺","La repubblica che conquista l'Italia",2]],
  ex:"Mentre i Nok modellavano le statue, Kush regnava sul Nilo, Atene fioriva e Roma cresceva."}
]};
MG.vetrinanok=["intruso"];MG.sapereipotesinok=["sort"];MG.viaggiotesta=["order"];MG.scavonok=["dig"];MG.bottegaargilla=["diff"];MG.mappanok1=["place"];
Object.assign(UQ,{
 vetrinanok:[`Qual era il cereale principale dei Nok?`,`Il miglio perlato`,[`Il riso`,`Il mais`,`Il grano tenero`]],
 sapereipotesinok:[`Che cosa resta un'ipotesi sui Nok?`,`A che cosa servivano le statue`,[`Di che materiale erano`,`Che lavoravano il ferro`,`Che coltivavano il miglio`]],
 viaggiotesta:[`A che cosa serviva la testa di Jemaa prima di essere riconosciuta?`,`Da spaventapasseri`,[`Da peso`,`Da fontana`,`Da sedile`]],
 scavonok:[`Che cosa si trovò a Taruga?`,`Forni per il ferro`,[`Una biblioteca`,`Un teatro`,`Un porto`]],
 bottegaargilla:[`Come si chiama la tecnica dei cordoni di argilla?`,`Colombino`,[`Mosaico`,`Affresco`,`Sbalzo`]],
 mappanok1:[`In quale paese di oggi vivevano i Nok?`,`Nigeria`,[`Egitto`,`Sudan`,`Sudafrica`]]
});
