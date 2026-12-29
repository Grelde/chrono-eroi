// ===== Oggetti della sala 5 dell'ala Africa antica (Kush contro Roma) =====
Object.assign(INTRUSI,{
 vetrinaguerra:{t:"Scova l'intruso: la guerra con Roma",rounds:[
  [["Amanirenas","Akinidad","Teriteqas","Boudicca"],"Amanirenas, Akinidad e Teriteqas sono di Kush; Boudicca guidò i Britanni."],
  [["Syene","Elefantina","Philae","Cartagine"],"Syene, Elefantina e Philae furono prese dai Kushiti; Cartagine è in Tunisia."],
  [["Arco","Lancia","Scudo di pelle","Cannone"],"Arco, lancia e scudo di pelle armavano Kush; il cannone è molto più tardo."],
  [["Augusto","Petronio","Cornelio Gallo","Carlo Magno"],"Augusto, Petronio e Gallo sono del tempo della guerra; Carlo Magno visse otto secoli dopo."]]}
});
SORT.kushroma={t:"Kush o Roma?",bins:["🏹 Kush","🦅 Roma"],items:[["La candace Amanirenas",0],["Il prefetto Petronio",1],["La stele di Hamadab",0],["L'imperatore Augusto",1],["Il principe Akinidad",0],["Il prefetto Cornelio Gallo",1]]};
ORDERS.guerrakush={t:"Metti in ordine: la guerra con Roma",items:["Roma prende l'Egitto","I Kushiti attaccano Syene","Petronio avanza fino a Napata","Gli ambasciatori incontrano Augusto a Samo","Garstang trova la testa di Augusto"]};
DIGS.scalameroe=["⛏️","Hai scavato sotto la scala di un tempio a Meroe! Nel dicembre 1910 la spedizione di John Garstang trovò qui una testa di bronzo dell'imperatore Augusto. Forse era un trofeo di guerra, messo lì perché tutti lo calpestassero: è un'interpretazione ragionevole, non una certezza."];
DIFFS.campokush={t:"Trova le differenze: il posto di guardia",a:["🏹","🛡️","🔥","🌴","🏹","🛡️","🔥","🌴","🏹","🛡️","🔥","🌴","🏹","🛡️","🔥","🌴"],d:[[2,"🔭"],[4,"🔫"],[9,"⏰"],[15,"🚁"]],ex:"Una sentinella di Kush non aveva telescopi, pistole, sveglie o elicotteri."};
PLACES.plasticopace={t:"Metti al posto giusto: la guerra e la pace",rounds:[
 {n:"Lungo il Nilo",bg:["#efe2c4","#b07a3a"],s:[["🏛️","Syene (Assuan)",52,18],["⛰️","Napata",30,56],["🔺","Meroe",66,78]],d:[["🌊",88,44]],
  f:[["⚔️","La città dove caddero le statue di Augusto",0],["🙏","La città sacra raggiunta da Petronio",1],["👑","Il luogo dove fu sepolta la testa di bronzo",2]],
  ex:"Le statue caddero a Syene, Petronio arrivò a Napata, la testa fu sepolta a Meroe."},
 {n:"Nel Mediterraneo e oltre",bg:["#e3e6ea","#6a7f95"],s:[["🏝️","Samo",58,20],["🏛️","Londra",16,16],["⛰️","Aksum",72,76]],d:[["❄️",90,8]],
  f:[["🤝","Gli ambasciatori incontrano Augusto",0],["🏺","Dove si trova oggi la testa di bronzo",1],["✝️","Il regno di Ezana",2]],
  ex:"La pace fu trattata a Samo, la testa è al British Museum di Londra, Ezana regnava ad Aksum."}
]};
MG.vetrinaguerra=["intruso"];MG.kushroma=["sort"];MG.guerrakush=["order"];MG.scalameroe=["dig"];MG.campokush=["diff"];MG.plasticopace=["place"];
Object.assign(UQ,{
 vetrinaguerra:[`Quale candace guidò la guerra contro Roma?`,`Amanirenas`,[`Amanitore`,`Cleopatra`,`Shanakdakheto`]],
 kushroma:[`Chi guidò il contrattacco romano?`,`Petronio`,[`Cesare`,`Antonio`,`Traiano`]],
 guerrakush:[`Dove si trattò la pace con Augusto?`,`A Samo`,[`A Roma`,`A Meroe`,`A Cartagine`]],
 scalameroe:[`Che cosa trovò Garstang sotto la scala di un tempio?`,`Una testa di bronzo di Augusto`,[`Una stele in latino`,`Una nave`,`Una corona di ferro`]],
 campokush:[`Di che cosa era lo scudo dei soldati di Kush?`,`Di pelle di bue`,[`Di acciaio`,`Di vetro`,`Di marmo`]],
 plasticopace:[`In quale museo si trova oggi la testa di Augusto di Meroe?`,`Al British Museum`,[`Al Louvre`,`Al museo di Jos`,`Al Museo di Kerma`]]
});
