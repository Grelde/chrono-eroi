// ===== Oggetti della sala 2 dell'ala Babilonesi (I Cassiti) =====
Object.assign(INTRUSI,{
 vetrinacassiti:{t:"Scova l'intruso: i Cassiti",rounds:[
  [["Kurigalzu","Burna-Buriash","Meli-Shipak","Hammurabi"],"Kurigalzu, Burna-Buriash e Meli-Shipak erano re cassiti; Hammurabi apparteneva alla dinastia amorrea, più antica."],
  [["Shuqamuna","Shumaliya","Harbe","Osiride"],"Shuqamuna, Shumaliya e Harbe erano dèi cassiti; Osiride era un dio egizio."],
  [["Kudurru","Sigillo cilindrico","Ziggurat di Aqar Quf","Moneta d'argento"],"Kudurru, sigilli e la ziggurat di Aqar Quf sono testimonianze dei Cassiti; ai loro tempi le monete non esistevano ancora."],
  [["Lapislazzuli","Cavalli","Carri","Papiro"],"Lapislazzuli, cavalli e carri erano doni che Babilonia mandava; il papiro era un prodotto dell'Egitto."]]}
});
SORT.kurigalzuoburnaburiash={t:"Kurigalzu o Burna-Buriash?",bins:["🏛️ Kurigalzu","✉️ Burna-Buriash"],items:[["Fondò Dur-Kurigalzu",0],["Costruì la ziggurat di Enlil ad Aqar Quf",0],["Si fece chiamare «colui che ha completato l'Ekur»",0],["Si lamentò dell'oro egizio nella lettera EA 10",1],["Chiamò gli Assiri «miei vassalli»",1],["Regnò 27 anni, fino al 1333 a.C.",1]]};
ORDERS.reicassiti={t:"Metti in ordine: i re cassiti",items:["Kurigalzu I","Kadashman-Enlil I","Burna-Buriash II","Kurigalzu II","Meli-Shipak","Enlil-nadin-ahi"]};
DIGS.kudurrulouvre=["🪨","Hai liberato un kudurru di Meli-Shipak! È una pietra calcarea alta circa 76 centimetri, scolpita verso il 1180 a.C.: registra un dono di quattro terreni a Marduk-apla-iddina. Ha circa 24 simboli divini in cinque fasce e terribili maledizioni contro chi ruba la terra. Gli Elamiti la portarono a Susa, dove fu trovata nel 1899; oggi è al Louvre."];
DIFFS.donitrare={t:"Trova le differenze: i doni tra grandi re",a:["🐎","💎","🏺","👑","🐎","💎","🏺","👑","🐎","💎","🏺","👑","🐎","💎","🏺","👑"],d:[[0,"🛵"],[5,"💳"],[10,"🥫"],[15,"🧢"]],ex:"Tra Babilonia ed Egitto viaggiavano cavalli, lapislazzuli, vasi e gioielli: niente motorini, carte di credito, lattine o cappellini."};
PLACES.mappababilonia2={t:"Metti al posto giusto: il mondo dei Cassiti",rounds:[
 {n:"Il regno di Karduniash",bg:["#ece4cf","#b49a66"],s:[["🏛️","Dur-Kurigalzu",36,30],["🏙️","Babilonia",50,50],["⛩️","Nippur",64,64]],d:[["🗼",88,12]],
  f:[["🧱","La città con la ziggurat di Aqar Quf",0],["👑","La capitale dove si incoronava il re",1],["📚","La città santa di Enlil, con i grandi archivi",2]],
  ex:"Dur-Kurigalzu, oggi Aqar Quf, aveva la ziggurat di Enlil; a Babilonia i re cassiti erano incoronati; Nippur, città di Enlil, conserva gran parte dei documenti cassiti."},
 {n:"Le lettere dei grandi re",bg:["#e8e2d4","#a8946c"],s:[["✉️","Amarna",18,78],["🏰","Hattusa",22,14],["🦁","Assur",58,22]],d:[["🗽",88,88]],
  f:[["📜","Dove sono state trovate le lettere ai faraoni",0],["💍","La capitale degli Ittiti dove andò una figlia del re",1],["⚔️","La città di Assur-uballit, il nuovo rivale",2]],
  ex:"Le lettere di Burna-Buriash furono trovate ad Amarna, in Egitto; una sua figlia sposò un re ittita di Hattusa; da Assur veniva il re Assur-uballit."},
 {n:"La fine dei Cassiti",bg:["#e4e4d6","#8e9a78"],s:[["🏔️","Susa",84,52],["🌙","Ur",70,82],["🩺","Isin",62,70]],d:[["🎡",10,14]],
  f:[["🪨","Dove l'Elam portò kudurru e statue",0],["🌛","La città di Sin dove lavorarono Kurigalzu e Meli-Shipak",1],["🐕","La città della dea Gula, che darà il nome alla nuova dinastia",2]],
  ex:"Gli Elamiti portarono a Susa kudurru, stele e la statua di Marduk; Ur era la città del dio Luna; da Isin, città di Gula, prese nome la dinastia dopo i Cassiti."}
]};
MG.vetrinacassiti=["intruso"];MG.kurigalzuoburnaburiash=["sort"];MG.reicassiti=["order"];MG.kudurrulouvre=["dig"];MG.donitrare=["diff"];MG.mappababilonia2=["place"];
Object.assign(UQ,{
 vetrinacassiti:[`Come chiamavano i Cassiti il loro regno?`,`Karduniash`,[`Elam`,`Mittani`,`Yamhad`]],
 kurigalzuoburnaburiash:[`Quante lettere di Amarna riguardano Burna-Buriash?`,`Nove`,[`Una`,`Venti`,`Cento`]],
 reicassiti:[`Chi fu l'ultimo re cassita?`,`Enlil-nadin-ahi`,[`Meli-Shipak`,`Zababa-shuma-iddin`,`Kurigalzu II`]],
 kudurrulouvre:[`In che anno fu trovato a Susa il kudurru di Meli-Shipak per Marduk-apla-iddina?`,`1899`,[`1902`,`1942`,`1887`]],
 donitrare:[`Quale pietra blu mandava Babilonia in Egitto?`,`Lapislazzuli`,[`Smeraldo`,`Rubino`,`Ossidiana`]],
 mappababilonia2:[`Quanto è alta oggi, circa, la ziggurat di Aqar Quf?`,`52 metri`,[`12 metri`,`150 metri`,`5 metri`]]
});
