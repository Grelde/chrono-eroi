// ===== Oggetti della sala 1 dell'ala Persiani (Medi e Ciro) =====
Object.assign(INTRUSI,{
 vetrinaciro:{t:"Scova l'intruso: Medi e Ciro",rounds:[
  [["Astiage","Arpago","Mandane","Cleopatra"],"Astiage, Arpago e Mandane sono personaggi della leggenda di Ciro; Cleopatra visse molti secoli dopo, in Egitto."],
  [["Ecbatana","Sardi","Pasargade","Cartagine"],"Ecbatana, Sardi e Pasargade sono città della storia di Ciro; Cartagine era una città fenicia in Africa."],
  [["Erodoto","Senofonte","Ctesia","Virgilio"],"Erodoto, Senofonte e Ctesia scrissero in greco su Ciro; Virgilio era un poeta romano."],
  [["Cammelli","Lepre","Vino","Elefanti"],"Cammelli, lepre e vino compaiono nei racconti su Ciro; gli elefanti no."]]}
});
SORT.erodotoosenofonte={t:"Chi lo racconta: Erodoto o Senofonte?",bins:["📜 Erodoto","📘 Senofonte"],items:[["Ciro cresciuto da un pastore",0],["Ciro ucciso dall'esercito di Tomiri",0],["Il messaggio nascosto in una lepre",0],["Ciro muore in pace nel suo letto",1],["Lo zio Ciassarre, re dei Medi",1],["Il giardino di Ciro il Giovane a Sardi",1]]};
ORDERS.storiaciro={t:"Metti in ordine: la vita di Ciro",items:["Ciro diventa re di Anshan","Astiage è consegnato a Ciro","Ciro prende Sardi","Ciro prende Babilonia","Ciro muore","Alessandro fa restaurare la tomba di Ciro"]};
DIGS.tombaciro=["🏛️","Hai liberato la tomba di Ciro! A Pasargade, in Iran, c'è ancora una piccola stanza di pietra con il tetto a due spioventi, sopra sei grandi gradini. Qui fu sepolto Ciro il Grande, morto nel 530 a.C. Gli scrittori antichi raccontano che dentro c'erano un sarcofago d'oro, armi e gioielli. Nel 324 a.C. Alessandro Magno la trovò saccheggiata e ordinò ad Aristobulo di restaurarla. Pasargade oggi è patrimonio dell'umanità UNESCO."];
DIFFS.giardinopasargade={t:"Trova le differenze: il giardino di Pasargade",a:["🌳","💧","🌹","🏛️","🌳","💧","🌹","🏛️","🌳","💧","🌹","🏛️","🌳","💧","🌹","🏛️"],d:[[0,"🚗"],[5,"🚿"],[10,"📱"],[15,"🏢"]],ex:"Nei giardini di Ciro c'erano alberi, fiori, canali di pietra e padiglioni: niente auto, docce, telefoni o palazzi moderni."};
PLACES.mappaciro1={t:"Metti al posto giusto: il mondo di Ciro",rounds:[
 {n:"Le capitali conquistate",bg:["#ece4d0","#9a7b55"],s:[["🏰","Sardi",14,32],["👑","Ecbatana",58,26],["🌳","Pasargade",72,78]],d:[["🗼",88,50]],
  f:[["💰","La capitale di Creso, in Lidia",0],["⛰️","La capitale dei Medi, oggi Hamadan",1],["🏛️","La capitale-giardino di Ciro, in Pars",2]],
  ex:"Sardi è a ovest, in Asia Minore; Ecbatana è a nord, sui monti dell'Iran; Pasargade è a sud, nella regione di Pars."},
 {n:"La marcia dei Diecimila",bg:["#e3e8d6","#6f8a5a"],s:[["⚔️","Cunassa",58,80],["❄️","Armenia",66,40],["🌊","Trapezunte",44,18]],d:[["🎡",14,84]],
  f:[["💀","Dove morì Ciro il Giovane nel 401 a.C.",0],["🥶","Gli altipiani innevati attraversati in ritirata",1],["🏖️","La città greca sul mar Nero, dopo il grido «Thálatta!»",2]],
  ex:"I Diecimila partirono da Cunassa, vicino a Babilonia, salirono a nord attraverso l'Armenia e arrivarono a Trapezunte sul mar Nero."},
 {n:"Le fonti su Ciro",bg:["#e8dccb","#7a5a3a"],s:[["🏛️","Atene",14,40],["📜","Alicarnasso",26,64],["🏺","Babilonia",70,62]],d:[["🎧",86,20]],
  f:[["📘","La città di Senofonte",0],["✍️","La città dove nacque Erodoto",1],["🪨","La città dove fu trovato il Cilindro di Ciro",2]],
  ex:"Atene è in Grecia; Alicarnasso, oggi Bodrum, è sulla costa dell'Asia Minore; Babilonia è in Mesopotamia, molto più a est."}
]};
MG.vetrinaciro=["intruso"];MG.erodotoosenofonte=["sort"];MG.storiaciro=["order"];MG.tombaciro=["dig"];MG.giardinopasargade=["diff"];MG.mappaciro1=["place"];
Object.assign(UQ,{
 vetrinaciro:[`Come si chiamava il re dei Medi, nonno di Ciro nella leggenda?`,`Astiage`,[`Creso`,`Cambise`,`Arpago`]],
 erodotoosenofonte:[`Come si chiama il libro di Senofonte su Ciro il Grande?`,`Ciropedia`,[`Anabasi`,`Elleniche`,`Persikà`]],
 storiaciro:[`In che anno morì Ciro il Grande?`,`530 a.C.`,[`550 a.C.`,`490 a.C.`,`330 a.C.`]],
 tombaciro:[`Dove si trova la tomba di Ciro?`,`A Pasargade`,[`A Babilonia`,`A Sardi`,`Ad Atene`]],
 giardinopasargade:[`Quale parola italiana viene dal persiano «pairidaeza», giardino recintato?`,`Paradiso`,[`Palazzo`,`Parco`,`Paese`]],
 mappaciro1:[`Che cosa gridarono i Diecimila vedendo il mar Nero?`,`Il mare! Il mare!`,[`Vittoria!`,`Casa!`,`Il re!`]]
});
