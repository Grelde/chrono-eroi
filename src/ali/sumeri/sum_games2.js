// ===== Oggetti della sala 2 dei Sumeri (la scrittura e la scuola) =====
Object.assign(INTRUSI,{
 statuadudu:{t:"Scova l'intruso: scribi e scrittura",rounds:[
  [["Stilo di canna","Argilla","Busta d'argilla","Penna d'oca"],"La penna d'oca si usò in Europa molti secoli dopo: lo scriba sumero lavorava con stilo di canna, argilla e buste d'argilla."],
  [["Logogramma","Sillaba","Determinativo","Lettera A dell'alfabeto latino"],"L'alfabeto latino arrivò molto più tardi: logogrammi, sillabe e determinativi sono i modi di usare i segni cuneiformi."],
  [["Sila","Siclo","Mina","Chilogrammo"],"Il chilogrammo è una misura moderna: sila (per l'orzo), siclo e mina (per i pesi) erano misure mesopotamiche."],
  [["Nisaba","Nabu","Enki","Atena"],"Atena era una dea greca: Nisaba e Nabu proteggevano gli scribi, Enki era il dio della saggezza."]]}
});
ORDERS.tavolettatonda={t:"Come nasce una tavoletta",items:["Si raccoglie l'argilla sulla riva del fiume","Si tolgono i sassolini e la si impasta","Si dà la forma alla tavoletta","Si taglia la punta dello stilo di canna","Si imprimono i segni nell'argilla umida","Si lascia seccare al sole o si cuoce nel forno"]};
DIGS.bustaargilla=["📜","Hai liberato la tavoletta nascosta nella busta d'argilla!"];
SORT.tabellina={t:"Si divide esattamente per 60?",bins:["✅ Divide 60","❌ Non divide 60"],items:[["12",0],["15",0],["20",0],["7",1],["11",1],["13",1]]};
DIFFS.pesoanatra={t:"Trova le differenze: il banco del mercante",a:["⚖️","🦆","🌾","🧺","🪙","🦆","🐑","🌾","🧺","⚖️","🐟","🦆","🌾","🐑","🧺","🦆"],d:[[4,"💎"],[6,"🐐"],[10,"🐢"],[15,"🐓"]],ex:"Al mercato si pesava l'argento sulla bilancia con pesi di pietra, spesso a forma di anatra: il prezzo di orzo, pecore e pesce si poteva esprimere in sicli d'argento."};
PLACES.behistun={t:"Metti al posto giusto: dove si scriveva in cuneiforme",rounds:[
 {n:"Le scuole del cuneiforme",bg:["#f3ecdd","#d8c6a1"],s:[["🏛️","Nippur, in Mesopotamia",70,70],["🏔️","Hattusa, in Anatolia",30,22],["🌊","Ugarit, sulla costa siriana",18,56]],d:[["🌴",88,40],["🐪",50,40]],
  f:[["🏠","La Casa F, una scuola in una casa",0],["🛡️","La capitale degli Ittiti",1],["📚","Vocabolari in quattro lingue",2]],
  ex:"A Nippur la Casa F conservava circa 1.400 tavolette scolastiche; Hattusa era la capitale degli Ittiti, dove si studiavano anche testi mesopotamici; a Ugarit gli scribi usavano vocabolari in sumerico, accadico, hurrita e ugaritico."},
 {n:"L'aula dell'edubba",bg:["#efe5d2","#cdb78f"],s:[["💧","La vasca dell'argilla",18,66],["🪑","Le panche degli allievi",50,40],["🧺","Le ceste delle tavolette",82,66]],d:[["🪟",50,10]],
  f:[["🟫","Argilla da impastare",0],["✍️","Un allievo che copia il modello",1],["🏷️","Tavolette con l'etichetta",2]],
  ex:"Nelle scuole trovate a Nippur e Ur c'erano vasche dove si bagnava e riciclava l'argilla, panche dove gli allievi sedevano a copiare, e ceste o scaffali per conservare le tavolette."},
 {n:"La parete di Behistun",bg:["#e9e2d6","#bfae93"],s:[["🗣️","Persiano antico",20,40],["🗣️","Elamita",50,64],["🗣️","Babilonese",80,40]],d:[["⛰️",50,12]],
  f:[["🔑","La lingua decifrata per prima",0],["🏞️","La lingua dell'Elam, in Iran",1],["🧱","La lingua di Babilonia, in accadico",2]],
  ex:"A Behistun il testo di Dario è in tre lingue: il persiano antico, con pochi segni, fu decifrato per primo; poi vennero l'elamita, la lingua dell'Elam, e il babilonese, cioè l'accadico, che aprì la strada a tutto il cuneiforme mesopotamico."}
]};
MG.statuadudu=["intruso"];MG.tavolettatonda=["order"];MG.bustaargilla=["dig"];MG.tabellina=["sort"];MG.pesoanatra=["diff"];MG.behistun=["place"];
Object.assign(UQ,{
 statuadudu:[`Chi era Dudu, raffigurato nella statuetta di Girsu?`,`Uno scriba e sacerdote del dio Ningirsu`,[`Un re di Babilonia`,`Un faraone`,`Un mercante greco`]],
 tavolettatonda:[`Come si cancellava un errore sull'argilla umida?`,`Lisciando il segno e riscrivendolo`,[`Con una gomma`,`Con l'inchiostro bianco`,`Non si poteva`]],
 bustaargilla:[`Che cosa si faceva con la busta d'argilla in caso di lite?`,`La si rompeva davanti al giudice per leggere il testo interno`,[`La si gettava nel fiume`,`La si vendeva`,`La si cuoceva di nuovo`]],
 tabellina:[`Perché i Sumeri contavano volentieri a sessanta?`,`Perché 60 si divide in moltissimi modi`,[`Perché avevano sessanta dita`,`Perché era il numero del re`,`Perché era il più piccolo`]],
 pesoanatra:[`Perché nei mercati sumeri si pesava l'argento?`,`Perché non esistevano ancora le monete`,[`Perché era leggerissimo`,`Per gioco`,`Perché era vietato contarlo`]],
 behistun:[`Quale re fece incidere l'iscrizione di Behistun?`,`Dario I di Persia`,[`Hammurabi`,`Shulgi`,`Giulio Cesare`]]
});
