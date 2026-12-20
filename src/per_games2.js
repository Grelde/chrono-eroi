// ===== Oggetti della sala 2 dell'ala Persiani (Dario e l'impero) =====
Object.assign(INTRUSI,{
 vetrinadario:{t:"Scova l'intruso: Dario e l'impero",rounds:[
  [["Darico","Siclo","Talento","Euro"],"Darico, siclo e talento erano monete o pesi dell'impero persiano; l'euro è la moneta di oggi."],
  [["Susa","Persepoli","Babilonia","Roma"],"Susa, Persepoli e Babilonia erano capitali del re dei re; Roma era ancora una piccola repubblica lontana."],
  [["Satrapo","Occhi del re","Messaggero","Senatore"],"Satrapi, «occhi del re» e messaggeri lavoravano per Dario; il senatore è una carica romana."],
  [["Aramaico","Elamico","Persiano antico","Inglese"],"Aramaico, elamico e persiano antico si scrivevano nell'impero; l'inglese nacque più di mille anni dopo."]]}
});
SORT.ciroodario={t:"Chi lo fece: Ciro o Dario?",bins:["👑 Ciro","🏹 Dario"],items:[["Conquistò Sardi e il regno di Creso",0],["Entrò in Babilonia nel 539 a.C.",0],["Fu sepolto a Pasargade",0],["Fece incidere la roccia di Behistun",1],["Fece coniare il darico d'oro",1],["Completò il canale tra Nilo e Mar Rosso",1]]};
ORDERS.storiadario={t:"Metti in ordine: la vita di Dario",items:["Dario porta la lancia di Cambise in Egitto","La congiura dei sette","L'iscrizione di Behistun","La spedizione contro gli Sciti","La rivolta ionica","La morte di Dario"]};
DIGS.scavodarico=["🪙","Hai trovato un darico! È una moneta d'oro di circa 8,4 grammi, con il re dei re che corre armato di arco e lancia. La fece coniare Dario I, forse verso il 515-500 a.C. (la data è discussa). I Greci la chiamavano «dareikós» e la ammiravano perché l'oro era quasi puro. Con un darico si pagava circa un mese di lavoro di un soldato. Accanto c'era il siclo d'argento, la moneta di tutti i giorni."];
DIFFS.stazioneposta={t:"Trova le differenze: una stazione della Via Reale",a:["🐎","🏠","💧","📜","🐎","🏠","💧","📜","🐎","🏠","💧","📜","🐎","🏠","💧","📜"],d:[[1,"🏨"],[6,"⛽"],[11,"✉️"],[12,"🚲"]],ex:"Nelle stazioni della Via Reale c'erano cavalli freschi, stalle, acqua e documenti sigillati: niente alberghi moderni, distributori di benzina, buste di carta o biciclette."};
PLACES.mappadario1={t:"Metti al posto giusto: l'impero di Dario",rounds:[
 {n:"La Via Reale",bg:["#ece4d0","#9a7b55"],s:[["🏰","Sardi",14,34],["🌉","Fiume Halys",36,30],["👑","Susa",76,72]],d:[["🗼",50,86]],
  f:[["🚩","Il punto di partenza a ovest, in Lidia",0],["🛡️","Il grande fiume con posti di guardia",1],["🏁","La capitale d'arrivo, dopo circa 2.500 km",2]],
  ex:"La Via Reale andava da Sardi, in Asia Minore, attraversava il fiume Halys e arrivava a Susa, vicino alla Mesopotamia: circa 2.500 km e 111 stazioni."},
 {n:"Il viaggio di Scilace",bg:["#dfe8e6","#4f7f7a"],s:[["⛰️","Gandhara",82,22],["🌊","Foce dell'Indo",80,64],["⚓","Suez",16,60]],d:[["❄️",44,16]],
  f:[["🚣","Dove partì la spedizione, forse vicino a Peshawar",0],["🐊","Dove il fiume entra nell'oceano",1],["🏁","L'arrivo nel trentesimo mese, in fondo al Mar Rosso",2]],
  ex:"Scilace partì dal Gandhara, scese l'Indo fino al mare, poi navigò verso ovest intorno all'Arabia fino al fondo del Mar Rosso, vicino a Suez."},
 {n:"Le grandi opere",bg:["#e8dccb","#7a5a3a"],s:[["🪨","Behistun",52,30],["🏛️","Persepoli",74,74],["🚢","Canale del Nilo",14,70]],d:[["🗽",30,22]],
  f:[["📝","La roccia con l'iscrizione in tre lingue",0],["🏺","La città cerimoniale nel Fars",1],["💧","La via d'acqua tra Nilo e Mar Rosso",2]],
  ex:"Behistun è sui monti Zagros, sulla strada per Ecbatana; Persepoli è nel Fars, a sud; il canale è in Egitto, a ovest dell'impero."}
]};
MG.vetrinadario=["intruso"];MG.ciroodario=["sort"];MG.storiadario=["order"];MG.scavodarico=["dig"];MG.stazioneposta=["diff"];MG.mappadario1=["place"];
Object.assign(UQ,{
 vetrinadario:[`Come si chiamavano le province dell'impero persiano?`,`Satrapie`,[`Nomi`,`Contee`,`Legioni`]],
 ciroodario:[`Secondo Erodoto, come chiamavano Dario i Persiani?`,`Bottegaio`,[`Padre`,`Padrone`,`Pastore`]],
 storiadario:[`In che anno Dario prese il trono?`,`522 a.C.`,[`559 a.C.`,`486 a.C.`,`490 a.C.`]],
 scavodarico:[`Di che metallo era il darico?`,`Oro`,[`Argento`,`Bronzo`,`Ferro`]],
 stazioneposta:[`Quante stazioni aveva la Via Reale secondo Erodoto?`,`111`,[`12`,`500`,`1.000`]],
 mappadario1:[`Da quale regione partì Scilace secondo gli studiosi?`,`Gandhara`,[`Caria`,`Lidia`,`Egitto`]]
});
