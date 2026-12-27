// ===== Oggetti della sala 5 dell'ala Celti (contro Roma) =====
Object.assign(INTRUSI,{
 vetrinaresistenza:{t:"Scova l'intruso: i Celti contro Roma",rounds:[
  [["Vercingetorige","Critognato","Vercassivellauno","Annibale"],"Vercingetorige, Critognato e Vercassivellauno combatterono ad Alesia; Annibale era cartaginese."],
  [["Camulodunum","Londinium","Verulamium","Gergovia"],"Camulodunum, Londinium e Verulamium furono colpite dalla rivolta di Boudicca; Gergovia è in Gallia."],
  [["Torque","Carro","Fionda","Fucile"],"Torque, carri e fionde sono del mondo celtico; il fucile è moderno."],
  [["Tacito","Cassio Dione","Cesare","Wheeler"],"Tacito, Cassio Dione e Cesare sono autori antichi; Wheeler è un archeologo del Novecento."]]}
});
SORT.galloromano={t:"Con i Galli o con Boudicca?",bins:["🇫🇷 Gallia, 52 a.C.","🇬🇧 Britannia, 60 d.C."],items:[["Alesia",0],["Gergovia",0],["La terra bruciata",0],["Camulodunum",1],["Gli Iceni",1],["Londinium in fiamme",1]]};
ORDERS.storiaboudicca={t:"Metti in ordine: la rivolta di Boudicca",items:["Claudio invade la Britannia","Muore il re Prasutago","I Romani prendono i beni degli Iceni","Cade Camulodunum","Brucia Londinium","La battaglia finale"]};
DIGS.scavomaiden=["🥇","Hai scavato a Maiden Castle, nel Dorset! Sotto i bastioni ci sono millenni di storia: un recinto neolitico, un grande tumulo, poi la fortezza dell'età del ferro con case, granai e officine del ferro. Wheeler vi lavorò dal 1934 al 1937."];
DIFFS.campobattaglia={t:"Trova le differenze: l'accampamento",a:["🛡️","⚔️","🔥","🐎","🛡️","⚔️","🔥","🐎","🛡️","⚔️","🔥","🐎","🛡️","⚔️","🔥","🐎"],d:[[0,"📱"],[5,"🔫"],[10,"💡"],[15,"🚁"]],ex:"Nell'accampamento antico c'erano scudi, spade, fuochi e cavalli: niente telefoni, fucili, lampadine o elicotteri."};
PLACES.mappaceltiroma={t:"Metti al posto giusto: Celti e Roma",rounds:[
 {n:"La Gallia di Vercingetorige",bg:["#e8e4d4","#7a6a48"],s:[["⛰️","Gergovia",40,66],["🏰","Alesia",62,36],["🏙️","Avarico",44,42]],d:[["🌴",88,86]],
  f:[["💪","La vittoria dei Galli",0],["🏳️","La resa a Cesare",1],["🔥","La città non bruciata, poi presa",2]],
  ex:"A Gergovia i Galli vinsero, ad Alesia Vercingetorige si arrese e Avarico fu presa da Cesare."},
 {n:"La Britannia di Boudicca",bg:["#dce9ee","#4a6b55"],s:[["🏛️","Colchester",74,62],["🌉","Londra",62,72],["🌾","Norfolk",70,44]],d:[["🐫",12,20]],
  f:[["🛕","La colonia con il tempio di Claudio",0],["⛵","La città dei mercanti sul Tamigi",1],["👑","La terra degli Iceni",2]],
  ex:"Camulodunum è l'odierna Colchester, Londinium è Londra e gli Iceni vivevano nel Norfolk."}
]};
MG.vetrinaresistenza=["intruso"];MG.galloromano=["sort"];MG.storiaboudicca=["order"];MG.scavomaiden=["dig"];MG.campobattaglia=["diff"];MG.mappaceltiroma=["place"];
Object.assign(UQ,{
 vetrinaresistenza:[`In quale città si arrese Vercingetorige?`,`Alesia`,[`Gergovia`,`Avarico`,`Bibracte`]],
 galloromano:[`Di quale popolo era regina Boudicca?`,`Iceni`,[`Arverni`,`Edui`,`Carnuti`]],
 storiaboudicca:[`Quale imperatore invase la Britannia nel 43 d.C.?`,`Claudio`,[`Nerone`,`Augusto`,`Adriano`]],
 scavomaiden:[`Chi scavò Maiden Castle negli anni Trenta?`,`Mortimer Wheeler`,[`Gerhard Bersu`,`P.V. Glob`,`Paul Vouga`]],
 campobattaglia:[`Chi raccontò la guerra in Gallia?`,`Cesare`,[`Tacito`,`Plinio`,`Strabone`]],
 mappaceltiroma:[`Come si chiama oggi Camulodunum?`,`Colchester`,[`York`,`Bath`,`Londra`]]
});
