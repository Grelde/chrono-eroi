// ===== Oggetti della sala 1 dell'ala Fenici (Le città della costa) =====
Object.assign(INTRUSI,{
 vetrinatiro:{t:"Scova l'intruso: le città della costa",rounds:[
  [["Tiro","Sidone","Biblo","Micene"],"Tiro, Sidone e Biblo sono città fenicie; Micene è una città micenea in Grecia."],
  [["Hiram","Zakar-Baal","Rib-Hadda","Ramesse XI"],"Hiram, Zakar-Baal e Rib-Hadda furono re di città fenicie; Ramesse XI era un faraone egizio."],
  [["Cedro","Porpora","Papiro","Legno di cipresso"],"Il papiro è un prodotto egizio, che l'Egitto mandava a Biblo; cedro, cipresso e porpora venivano dalla Fenicia."],
  [["Montet","Golenishchev","Virolleaud","Schliemann"],"Montet, Golenishchev e Virolleaud sono legati a Biblo e a Wenamun; Schliemann scavò Troia e Micene."]]}
});
SORT.cedroopapiro={t:"Chi mandava che cosa?",bins:["🌲 Dalla Fenicia","🏺 Dall'Egitto"],items:[["Tronchi di cedro",0],["Travi di cipresso",0],["Legno per la barca di Amon",0],["500 rotoli di papiro",1],["Abiti di lino reale",1],["Cesti di pesce e lenticchie",1]]};
ORDERS.viaggiowenamun={t:"Metti in ordine: il viaggio di Wenamun",items:["Wenamun parte da Tebe","Smendes gli trova una nave a Tanis","Viene derubato a Dor","Zakar-Baal gli dice di andarsene","Arriva il pagamento dall'Egitto","Il vento lo porta ad Alashiya"]};
DIGS.sarcofagoahiram=["⚱️","Hai liberato il sarcofago di Ahiram! È una grande cassa di pietra lunga circa tre metri, trovata a Biblo nella tomba V della necropoli reale, scavata da Pierre Montet dopo la frana del 1922. Quattro leoni reggono la cassa; sui lati un re siede su un trono con sfingi alate e riceve un fiore di loto. Sul bordo e sul coperchio corre un'iscrizione di 38 parole: il più antico esempio noto di alfabeto fenicio completo, con 22 lettere tutte consonanti. La data è discussa: di solito si propone il 1000 a.C. circa. Oggi è al Museo nazionale di Beirut."];
DIFFS.portobiblo={t:"Trova le differenze: il porto di Biblo",a:["⛵","🌲","🐂","🏺","⛵","🌲","🐂","🏺","⛵","🌲","🐂","🏺","⛵","🌲","🐂","🏺"],d:[[2,"🚚"],[5,"🏗️"],[8,"🛳️"],[15,"📦"]],ex:"Al porto di Biblo i tronchi di cedro arrivavano trascinati dai buoi e partivano su navi a vela: niente camion, gru, navi a vapore o scatoloni di cartone."};
PLACES.mappafenicia1={t:"Metti al posto giusto: le città della costa",rounds:[
 {n:"La costa fenicia",bg:["#e9e4d6","#8a8a6a"],s:[["📜","Biblo",48,18],["🏺","Sidone",40,52],["🪨","Tiro",34,82]],d:[["🗽",88,88]],
  f:[["🌲","La città antichissima del papiro e del cedro, la più a nord",0],["🐚","La città più importante prima di Tiro",1],["👑","La città-isola di Hiram, la più a sud",2]],
  ex:"Da nord a sud: Biblo, Sidone e Tiro, sulla costa dell'attuale Libano. Ancora più a nord c'era l'isola di Arwad."},
 {n:"Il viaggio di Wenamun",bg:["#ece4d0","#a08c62"],s:[["🏛️","Tebe",56,90],["💰","Dor",46,44],["🌲","Biblo",58,12]],d:[["🗼",10,10]],
  f:[["🌞","La città del tempio di Amon a Karnak",0],["🦹","Il porto dei Tjeker dove fu derubato",1],["🌲","La città del re Zakar-Baal",2]],
  ex:"Wenamun scese il Nilo da Tebe a Tanis, poi navigò lungo la costa: Dor, e infine Biblo."},
 {n:"Hiram e Salomone",bg:["#efe6d2","#a8905c"],s:[["🪨","Tiro",30,20],["🛕","Gerusalemme",52,52],["⛵","Ezion-Gheber",58,90]],d:[["🎡",88,12]],
  f:[["👑","La città-isola del re Hiram",0],["🌲","La città del tempio costruito con il cedro",1],["🌊","Il porto sul mar Rosso da cui partiva la flotta per Ofir",2]],
  ex:"Tiro è sulla costa, Gerusalemme nell'interno, Ezion-Gheber in fondo al mar Rosso, vicino all'attuale Aqaba."}
]};
MG.vetrinatiro=["intruso"];MG.cedroopapiro=["sort"];MG.viaggiowenamun=["order"];MG.sarcofagoahiram=["dig"];MG.portobiblo=["diff"];MG.mappafenicia1=["place"];
Object.assign(UQ,{
 vetrinatiro:[`Che cosa vuol dire il nome fenicio di Tiro?`,`Roccia`,[`Mare`,`Porpora`,`Città nuova`]],
 cedroopapiro:[`Quanti rotoli di papiro mandò l'Egitto a Biblo secondo Wenamun?`,`500`,[`5`,`50`,`5.000`]],
 viaggiowenamun:[`Chi era il re di Biblo nel racconto di Wenamun?`,`Zakar-Baal`,[`Hiram`,`Beder`,`Ahiram`]],
 sarcofagoahiram:[`Quante lettere aveva l'alfabeto fenicio?`,`22`,[`26`,`30`,`12`]],
 portobiblo:[`Da quale parola greca viene il nome di Biblo?`,`Biblos, papiro`,[`Phoinix, porpora`,`Polis, città`,`Kedros, cedro`]],
 mappafenicia1:[`Con quale re d'Israele si alleò Hiram di Tiro?`,`Salomone`,[`Saul`,`Nabucodonosor`,`Ramesse`]]
});
