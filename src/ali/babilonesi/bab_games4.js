// ===== Oggetti della sala 4 dell'ala Babilonesi (L'impero di Nabucodonosor) =====
Object.assign(INTRUSI,{
 vetrinaishtar:{t:"Scova l'intruso: la Babilonia di Nabucodonosor",rounds:[
  [["Porta di Ishtar","Via processionale","Etemenanki","Colosseo"],"Porta di Ishtar, Via processionale ed Etemenanki erano nella Babilonia di Nabucodonosor; il Colosseo è a Roma."],
  [["Toro","Drago mushhushshu","Leone","Elefante"],"Tori, draghi e leoni erano gli animali smaltati della Porta di Ishtar e della Via processionale; non c'erano elefanti."],
  [["Ascalona","Gerusalemme","Tiro","Atene"],"Ascalona, Gerusalemme e Tiro furono attaccate da Nabucodonosor; Atene era lontana dalle sue campagne."],
  [["Beroso","Diodoro Siculo","Strabone","Virgilio"],"Beroso, Diodoro e Strabone scrissero dei giardini o di Babilonia; Virgilio fu un poeta romano che non ne parla."]]}
});
SORT.storiaoleggenda={t:"Storia o leggenda?",bins:["📜 Storia documentata","🌿 Leggenda o tradizione"],items:[["Le razioni d'olio per il re di Giuda",0],["La Porta di Ishtar con mattoni azzurri",0],["La battaglia di Carchemish nel 605 a.C.",0],["I giardini costruiti per la nostalgia di Amytis",1],["I sette anni di follia del re",1],["I due re amici in prigione",1]]};
ORDERS.reggiodinabucodonosor={t:"Metti in ordine: il regno di Nabucodonosor",items:["Battaglia di Carchemish","Distruzione di Ascalona","Battaglia contro l'Egitto","Resa di Ioiachin","Distruzione di Gerusalemme","Liberazione di Ioiachin"]};
DIGS.tavolettarazioni=["📜","Hai liberato una tavoletta delle razioni! Fu trovata vicino alla Porta di Ishtar negli scavi di Robert Koldewey e scritta verso il 592 a.C. Dice: 10 sila d'olio per Ia-ku-u-ki-nu, re di Giuda, e 2 sila e mezzo per i suoi cinque figli. Nelle stesse liste ci sono artigiani greci, falegnami fenici e 126 uomini di Tiro. Oggi è a Berlino."];
DIFFS.portaishtar={t:"Trova le differenze: la Porta di Ishtar",a:["🐂","🐉","🦁","🟦","🐂","🐉","🦁","🟦","🐂","🐉","🦁","🟦","🐂","🐉","🦁","🟦"],d:[[1,"🦖"],[4,"🐄"],[11,"🟥"],[14,"🐈"]],ex:"Sulla Porta di Ishtar c'erano tori di Adad e draghi di Marduk su mattoni azzurri; i leoni di Ishtar erano lungo la Via processionale. Niente dinosauri, mucche da latte, mattoni rossi o gatti."};
PLACES.mappababilonia4={t:"Metti al posto giusto: l'impero di Nabucodonosor",rounds:[
 {n:"Le campagne del re",bg:["#ece4cf","#b49a66"],s:[["⚔️","Carchemish",40,14],["🏚️","Ascalona",12,58],["🌊","Tiro",16,38]],d:[["🗼",90,90]],
  f:[["👑","Dove il principe vinse gli Egizi nel 605 a.C.",0],["🔥","La città dei Filistei distrutta nel 604 a.C.",1],["⛵","La città sull'isola assediata tredici anni",2]],
  ex:"Carchemish è sull'Eufrate, Ascalona sulla costa dei Filistei, Tiro su un'isola vicino alla costa fenicia."},
 {n:"Dall'esilio alla città splendida",bg:["#e8e2d4","#a8946c"],s:[["🕍","Gerusalemme",16,66],["🏙️","Babilonia",64,62],["🌾","Al-Yahudu",70,72]],d:[["🗽",88,12]],
  f:[["⛰️","La capitale di Giuda, presa nel 597 a.C.",0],["🦁","La città della Porta di Ishtar",1],["🏡","Il villaggio degli esuli, la città di Giuda",2]],
  ex:"Ioiachin si arrese a Gerusalemme, visse a Babilonia; molti esuli vivevano in villaggi come Al-Yahudu."},
 {n:"I giardini cercati",bg:["#e4e4d6","#8e9a78"],s:[["🏔️","Ecbatana",88,34],["🌳","Babilonia",60,60],["🦅","Ninive",50,12]],d:[["🎡",10,90]],
  f:[["👸","La capitale dei Medi dove forse nacque Amytis",0],["🏛️","Dove li colloca Beroso",1],["💧","Dove li colloca l'ipotesi di Dalley",2]],
  ex:"Amytis veniva da Ecbatana; Beroso mette i giardini a Babilonia; Stephanie Dalley pensa a Ninive e a Sennacherib."}
]};
MG.vetrinaishtar=["intruso"];MG.storiaoleggenda=["sort"];MG.reggiodinabucodonosor=["order"];MG.tavolettarazioni=["dig"];MG.portaishtar=["diff"];MG.mappababilonia4=["place"];
Object.assign(UQ,{
 vetrinaishtar:[`Di quale dio era simbolo il drago mushhushshu?`,`Marduk`,[`Adad`,`Ishtar`,`Nabu`]],
 storiaoleggenda:[`Quale storico babilonese è l'unica fonte antica su Amytis?`,`Beroso`,[`Erodoto`,`Diodoro`,`Strabone`]],
 reggiodinabucodonosor:[`Per quanti anni regnò Nabucodonosor II?`,`43`,[`3`,`15`,`100`]],
 tavolettarazioni:[`Quanti sila d'olio riceveva Ioiachin nelle tavolette?`,`10`,[`1`,`100`,`2`]],
 portaishtar:[`In quale città si trova oggi la Porta di Ishtar ricostruita?`,`Berlino`,[`Parigi`,`Londra`,`Roma`]],
 mappababilonia4:[`Chi ha proposto che i giardini fossero a Ninive?`,`Stephanie Dalley`,[`Robert Koldewey`,`George Smith`,`Erodoto`]]
});
