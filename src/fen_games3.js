// ===== Oggetti della sala 3 dell'ala Fenici (Navi e colonie) =====
Object.assign(INTRUSI,{
 vetrinamozia:{t:"Scova l'intruso: navi e colonie",rounds:[
  [["Gadir","Utica","Kition","Siracusa"],"Gadir, Utica e Kition erano colonie fenicie; Siracusa era una città greca, nemica di Mozia."],
  [["Chiglia","Sperone","Calafataggio","Elica"],"Chiglia, sperone e calafataggio sono legati alle navi antiche; l'elica arriva solo con le navi a motore."],
  [["Lixiti","Gorillai","Kerne","Lilibeo"],"Lixiti, Gorillai e Kerne compaiono nel periplo di Annone; Lilibeo è la città fondata dopo la fine di Mozia."],
  [["Kothon","Tofet","Porta nord","Colosseo"],"Kothon, tofet e porta nord si trovano a Mozia; il Colosseo è a Roma."]]}
});
SORT.madrioecolonie={t:"Città madre o colonia?",bins:["🏠 Città fenicia d'Oriente","⛵ Colonia d'Occidente"],items:[["Tiro",0],["Sidone",0],["Biblo",0],["Cartagine",1],["Gadir",1],["Mozia",1]]};
ORDERS.viaggioannone={t:"Metti in ordine: il viaggio di Annone",items:["Partenza da Cartagine","Passaggio delle Colonne d'Ercole","Fondazione di Thymiaterion","Gli interpreti del fiume Lixos","La colonia di Kerne","I Gorillai e il ritorno"]};
DIGS.giovanemozia=["🗿","Hai trovato il Giovane di Mozia! È una statua di marmo alta 1,81 metri, scoperta nell'ottobre 1979 tra le macerie della parte nord-est dell'isola. Il giovane porta una lunga tunica a pieghe sottili e una fascia sul petto; ha perso le braccia e parte delle gambe. La scolpì un artista greco della Sicilia verso il 470-450 a.C. (date discusse). Forse è un auriga vincitore, forse un personaggio cartaginese: il mistero resta aperto. Oggi è nel museo Whitaker, sull'isola."];
DIFFS.navefenicia={t:"Trova le differenze: una nave fenicia",a:["⛵","🌊","🐴","📦","⛵","🌊","🐴","📦","⛵","🌊","🐴","📦","⛵","🌊","🐴","📦"],d:[[0,"🚤"],[7,"🛢️"],[10,"⚓"],[13,"🧭"]],ex:"Una nave fenicia aveva vele, remi e la testa di cavallo a prua: niente motoscafi, barili di petrolio, ancore moderne o bussole."};
PLACES.mappacolonie1={t:"Metti al posto giusto: navi e colonie",rounds:[
 {n:"Le colonie d'Occidente",bg:["#e2ecf0","#5e7e8e"],s:[["🍇","Mozia",62,46],["🏝️","Nora",42,30],["🌊","Gadir",8,64]],d:[["🗽",88,88]],
  f:[["🏛️","L'isola nella laguna dello Stagnone, in Sicilia",0],["🪨","La città fenicia del sud della Sardegna",1],["⚓","La colonia oltre lo stretto di Gibilterra, oggi Cadice",2]],
  ex:"Da est a ovest: Mozia in Sicilia, Nora in Sardegna, Gadir in Spagna, sull'Atlantico."},
 {n:"Il viaggio di Annone",bg:["#ece6d6","#8e7a5a"],s:[["🏙️","Cartagine",80,12],["🏛️","Colonne d'Ercole",40,14],["🏝️","Kerne",18,70]],d:[["🗼",80,80]],
  f:[["⛵","La città da cui partì Annone",0],["🌊","Lo stretto dove finisce il Mediterraneo",1],["🧭","L'isoletta usata come base lungo la costa africana",2]],
  ex:"Annone partì da Cartagine, passò lo stretto di Gibilterra e scese lungo la costa atlantica fino a Kerne e oltre."},
 {n:"La città madre e le colonie vicine",bg:["#efe6d8","#9a8460"],s:[["🪨","Tiro",86,50],["🟫","Kition",78,24],["🌴","Utica",22,48]],d:[["🎡",50,88]],
  f:[["👑","La città madre di Cartagine",0],["⚒️","La città fenicia di Cipro, oggi Larnaca",1],["📜","Una delle colonie più antiche in Africa, vicino a Tunisi",2]],
  ex:"Tiro è sulla costa fenicia, Kition sull'isola di Cipro, Utica in Africa, vicino a Cartagine."}
]};
MG.vetrinamozia=["intruso"];MG.madrioecolonie=["sort"];MG.viaggioannone=["order"];MG.giovanemozia=["dig"];MG.navefenicia=["diff"];MG.mappacolonie1=["place"];
Object.assign(UQ,{
 vetrinamozia:[`Come chiamavano i Greci l'Orsa Minore, guida dei marinai fenici?`,`Phoinike`,[`Pleiades`,`Hyades`,`Arktos`]],
 madrioecolonie:[`Che cosa vuol dire Qart-hadasht, il nome fenicio di Cartagine?`,`Città nuova`,[`Città vecchia`,`Roccia`,`Porto d'oro`]],
 viaggioannone:[`Come si chiamava la montagna di fuoco vista da Annone?`,`Il Carro degli dèi`,[`L'Olimpo`,`Il Vesuvio`,`Il monte Atlante`]],
 giovanemozia:[`In quale anno fu trovato il Giovane di Mozia?`,`Nel 1979`,[`Nel 1906`,`Nel 1888`,`Nel 2012`]],
 navefenicia:[`Che cosa era scolpito sulla prua delle piccole barche fenicie?`,`Una testa di cavallo`,[`Un drago`,`Un leone`,`Una sirena`]],
 mappacolonie1:[`Quale tiranno greco assediò Mozia?`,`Dionisio I di Siracusa`,[`Alessandro Magno`,`Pericle`,`Gerone`]]
});
