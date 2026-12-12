// ===== Oggetti della sala 3 dei Sumeri (re, templi e guerre) =====
Object.assign(INTRUSI,{
 stelavvoltoi:{t:"Scova l'intruso: la guerra tra Lagash e Umma",rounds:[
  [["Eannatum","Enmetena","Urukagina","Ramses II"],"Ramses II era un faraone egizio, vissuto più di mille anni dopo: Eannatum, Enmetena e Urukagina furono sovrani di Lagash."],
  [["Lancia","Scudo rettangolare","Elmo di rame","Fucile"],"Il fucile è un'arma moderna: la falange di Lagash avanzava con lance, grandi scudi e elmi di rame."],
  [["Ningirsu","Enlil","Shara","Zeus"],"Zeus era un dio greco: Ningirsu proteggeva Lagash, Shara era il dio di Umma ed Enlil il grande dio di Nippur."],
  [["Rete degli dei","Avvoltoi","Giuramento","Coroncina d'alloro"],"La corona d'alloro è un simbolo greco e romano: sulla Stele degli Avvoltoi ci sono la rete di Ningirsu, gli avvoltoi e i giuramenti dei vinti."]]}
});
ORDERS.tavolagilgamesh={t:"Rimetti in ordine l'Epopea di Gilgamesh",items:["Gilgamesh, re prepotente, governa Uruk","Gli dei creano Enkidu dall'argilla","Gilgamesh ed Enkidu lottano e diventano amici","Uccidono Humbaba nella Foresta dei Cedri","Uccidono il Toro del Cielo","Enkidu muore","Gilgamesh ascolta il racconto del diluvio","Un serpente ruba la pianta della giovinezza"]};
DIGS.copricapopuabi=["👑","Hai liberato il copricapo d'oro della regina Puabi!"];
SORT.liraur={t:"Da dove venivano i materiali delle tombe di Ur?",bins:["🌍 Da lontano","🏞️ Dalla Mesopotamia"],items:[["Lapislazzuli",0],["Corniola rossa",0],["Oro",0],["Argilla",1],["Canne",1],["Bitume",1]]};
DIFFS.giocour={t:"Trova le differenze: il Gioco reale di Ur",a:["🟦","🌸","🟦","⚪","🟦","🌸","⚫","🟦","⚪","🟦","🌸","⚫","🟦","⚪","🎲","🟦"],d:[[1,"⭐"],[6,"🔴"],[11,"🟢"],[14,"🃏"]],ex:"Il Gioco reale di Ur ha 20 caselle decorate, con le rosette che danno un tiro in più. Si giocava con pedine bianche e nere e con dadi a forma di piramide a quattro punte; le regole le conosciamo da una tavoletta molto più tarda."};
PLACES.stendardour={t:"Metti al posto giusto: lo Stendardo di Ur",rounds:[
 {n:"Il lato della guerra",bg:["#dbe6f3","#9fb5d0"],s:[["🛞","In basso: i carri",22,72],["🛡️","Al centro: la fanteria",50,48],["👑","In alto: il re",78,24]],d:[["🔷",88,70],["🔷",12,24]],
  f:[["🫏","Carri trainati da asini",0],["🪖","Soldati con mantello e lancia",1],["⛓️","Prigionieri portati al re",2]],
  ex:"Lo Stendardo si legge dal basso verso l'alto: carri a quattro ruote trainati da equidi (asini o onagri, non cavalli), poi i soldati e i prigionieri, in cima il re, più grande di tutti."},
 {n:"Il lato della pace",bg:["#f1e8d4","#cdb88e"],s:[["🐂","In basso: gli animali e i doni",22,72],["🧺","Al centro: i portatori",50,48],["🍷","In alto: il banchetto",78,24]],d:[["🔷",88,70],["🔷",12,24]],
  f:[["🐑","Pecore e buoi",0],["🐟","Pesci e sacchi portati a spalla",1],["🎶","Un musicista con la lira",2]],
  ex:"Sul lato della pace salgono verso il banchetto animali, pesci e merci; in alto il re beve con i suoi ospiti, mentre un musicista suona una lira e un cantante lo accompagna."},
 {n:"I materiali del mosaico",bg:["#ece6dc","#b9ab92"],s:[["🔵","Lapislazzuli",20,40],["🔴","Calcare rosso",50,64],["⚪","Conchiglia",80,40]],d:[["🪵",50,12]],
  f:[["🌌","Il fondo blu",0],["🟥","I dettagli rossi",1],["🐚","Le figure bianche",2]],
  ex:"Il mosaico è fatto di conchiglia per le figure, lapislazzuli per il fondo blu e calcare rosso per i dettagli, fissati con bitume su una cassetta di legno. A che cosa servisse davvero, nessuno lo sa: «stendardo» fu un'ipotesi di Woolley."}
]};
MG.stelavvoltoi=["intruso"];MG.tavolagilgamesh=["order"];MG.copricapopuabi=["dig"];MG.liraur=["sort"];MG.giocour=["diff"];MG.stendardour=["place"];
Object.assign(UQ,{
 stelavvoltoi:[`Che cosa celebra la Stele degli Avvoltoi?`,`La vittoria di Eannatum di Lagash su Umma`,[`Il diluvio`,`La fondazione di Roma`,`Le nozze di Puabi`]],
 tavolagilgamesh:[`In quante tavolette è divisa la versione standard dell'Epopea?`,`Dodici`,[`Due`,`Cinque`,`Cento`]],
 copricapopuabi:[`Chi scavò la tomba di Puabi a Ur?`,`Leonard Woolley`,[`George Smith`,`Howard Carter`,`Henry Layard`]],
 liraur:[`Da dove veniva il lapislazzuli dei gioielli di Ur?`,`Dall'attuale Afghanistan`,[`Dalle paludi di Ur`,`Dall'Egitto`,`Dalla Grecia`]],
 giocour:[`Quante caselle ha il Gioco reale di Ur?`,`Venti`,[`Otto`,`Sessantaquattro`,`Cento`]],
 stendardour:[`Che cosa mostrano i due lati dello Stendardo di Ur?`,`Uno la guerra e l'altro la pace`,[`Il giorno e la notte`,`L'estate e l'inverno`,`Il cielo e il mare`]]
});
