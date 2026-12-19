// ===== Oggetti della sala 4 dell'ala Etruschi (Dèi e aruspici) =====
Object.assign(INTRUSI,{
 vetrinadei:{t:"Scova l'intruso: dèi e aruspici",rounds:[
  [["Tinia","Uni","Menrva","Odino"],"Tinia, Uni e Menrva erano dèi etruschi; Odino era un dio dei popoli del Nord."],
  [["Fegato","Fulmini","Volo degli uccelli","Stelle cadenti nel telescopio"],"Fegato, fulmini e uccelli erano segni studiati dagli Etruschi; il telescopio fu inventato solo nel Seicento."],
  [["Cicerone","Ovidio","Giovanni Lido","George Dennis"],"Cicerone, Ovidio e Giovanni Lido raccontano la leggenda di Tagete; Dennis era un viaggiatore dell'Ottocento."],
  [["Svetonio","Plutarco","Valerio Massimo","Vitruvio"],"Svetonio, Plutarco e Valerio Massimo raccontano l'avvertimento di Spurinna; Vitruvio scrisse di architettura."]]}
});
SORT.etruscooromano={t:"Nome etrusco o romano?",bins:["🏺 Etrusco","🏛️ Romano"],items:[["Tinia",0],["Fufluns",0],["Nethuns",0],["Giove",1],["Bacco",1],["Nettuno",1]]};
ORDERS.storiaaruspici={t:"Metti in ordine: la storia degli aruspici",items:["Velthur Spurinna vince in Sicilia","Cesare riforma il calendario","Spurinna avverte Cesare","Claudio vuole riorganizzare gli aruspici","Teodosio vieta i sacrifici pagani","Un contadino trova il Fegato di Piacenza"]};
DIGS.fegatopiacenza=["🐑","Hai liberato il Fegato di Piacenza! È un modello di bronzo di un fegato di pecora, lungo circa 12 centimetri, trovato da un contadino il 26 settembre 1877 vicino a Gossolengo. Sulla parte superiore ha circa 40 caselle con i nomi degli dèi etruschi, spesso abbreviati: Tinia, Uni, Nethuns, Fufluns e molti altri. Il bordo ha 16 caselle, che alcuni collegano alle 16 parti in cui gli Etruschi dividevano il cielo. Forse serviva a insegnare ai giovani aruspici. Oggi è al Museo civico di Palazzo Farnese, a Piacenza."];
DIFFS.sacrificio={t:"Trova le differenze: il sacrificio davanti al tempio",a:["🐑","🔥","🏛️","🌿","🐑","🔥","🏛️","🌿","🐑","🔥","🏛️","🌿","🐑","🔥","🏛️","🌿"],d:[[1,"🔦"],[6,"🏢"],[8,"📱"],[15,"⌚"]],ex:"Davanti a un tempio etrusco c'erano l'altare con il fuoco, l'animale da sacrificare e rami sacri: niente torce elettriche, grattacieli, telefoni o orologi."};
PLACES.mappadei1={t:"Metti al posto giusto: dèi e aruspici",rounds:[
 {n:"I luoghi della disciplina",bg:["#ece4d0","#9a7b55"],s:[["🐑","Piacenza",30,16],["🛕","Orvieto",62,50],["🌱","Tarquinia",42,80]],d:[["🗼",88,84]],
  f:[["🔍","La città del fegato di bronzo trovato nel 1877",0],["🤝","Forse il luogo del santuario di Voltumna",1],["👶","Il campo dove, secondo la leggenda, uscì Tagete",2]],
  ex:"Piacenza è nella pianura del Po, molto a nord; Orvieto è nell'interno, in Umbria; Tarquinia è vicino alla costa del Lazio."},
 {n:"Dentro il tempio etrusco",bg:["#e8dccb","#7a5a3a"],s:[["🪜","La scala",50,84],["🏛️","Il portico con colonne",50,56],["🚪","Le tre celle",50,24]],d:[["🎸",86,84]],
  f:[["⬆️","Da qui si sale sull'alto basamento, solo sul davanti",0],["🏛️","Lo spazio con le colonne, davanti alle stanze",1],["🗝️","Le tre stanze sul fondo, forse per tre divinità",2]],
  ex:"Nel tempio tuscanico si sale dalla scala davanti, si passa il portico con le colonne e in fondo ci sono le celle."},
 {n:"Le idi di marzo a Roma",bg:["#e9e4d6","#8a8a6a"],s:[["🗡️","Curia di Pompeo",24,40],["👑","Campidoglio",50,56],["🗣️","Foro Romano",70,74]],d:[["🎡",86,16]],
  f:[["⚔️","La sala dove si riuniva il Senato il 15 marzo del 44 a.C.",0],["🏛️","Il colle del tempio di Giove, Giunone e Minerva",1],["📜","La piazza della vita politica, ai piedi del colle",2]],
  ex:"La Curia di Pompeo era nel Campo Marzio, a ovest del Campidoglio; il Foro Romano si apre ai piedi del colle, verso sud-est."}
]};
MG.vetrinadei=["intruso"];MG.etruscooromano=["sort"];MG.storiaaruspici=["order"];MG.fegatopiacenza=["dig"];MG.sacrificio=["diff"];MG.mappadei1=["place"];
Object.assign(UQ,{
 vetrinadei:[`Chi era il dio etrusco del cielo e dei fulmini?`,`Tinia`,[`Fufluns`,`Turms`,`Selvans`]],
 etruscooromano:[`Come si chiamava Bacco per gli Etruschi?`,`Fufluns`,[`Nethuns`,`Usil`,`Laran`]],
 storiaaruspici:[`Che giorno sono le idi di marzo?`,`Il 15 marzo`,[`Il 1° marzo`,`Il 13 marzo`,`Il 31 marzo`]],
 fegatopiacenza:[`In che anno fu trovato il Fegato di Piacenza?`,`1877`,[`1848`,`1964`,`1827`]],
 sacrificio:[`Quale animale veniva sacrificato più spesso per leggere il fegato?`,`La pecora`,[`Il cavallo`,`Il cane`,`Il pesce`]],
 mappadei1:[`Secondo la leggenda, dove uscì Tagete dalla terra?`,`Vicino a Tarquinia`,[`Vicino a Piacenza`,`Vicino a Roma`,`Vicino a Orvieto`]]
});
