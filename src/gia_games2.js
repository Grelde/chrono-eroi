// ===== Oggetti della sala 2 dell'ala del Giappone antico (villaggi, dogū e cerchi di pietre) =====
Object.assign(INTRUSI,{
 vetrinasannai:{t:"Scova l'intruso: il villaggio di Sannai-Maruyama",rounds:[
  [["Capanna semi-interrata","Casa lunga","Magazzino su pali","Castello di pietra"],"A Sannai c'erano capanne, case lunghe e magazzini su pali; non castelli."],
  [["Giada","Ambra","Ossidiana","Porcellana"],"Giada, ambra e ossidiana arrivavano con gli scambi; la porcellana non esisteva ancora."],
  [["Castagne","Noci","Zucca a fiasco","Mais"],"Castagne, noci e zucche erano usate a Sannai; il mais viene dalle Americhe."],
  [["Ōyu","Komakino","Isedōtai","Stonehenge"],"Ōyu, Komakino e Isedōtai sono cerchi di pietre giapponesi; Stonehenge è in Inghilterra."]]}
});
SORT.trovatoimmaginato={t:"Trovato o immaginato?",bins:["✅ Trovato dagli scavi","❓ È un'ipotesi"],items:[["Sei grandi buche con legno di castagno",0],["La costruzione era una torre di guardia",1],["Migliaia di figurine di argilla",0],["I dogū servivano a guarire",1],["Due cerchi di pietre a Ōyu",0],["C'era un capo del villaggio",1],["Tombe di neonati dentro i vasi",0]]};
ORDERS.storiasannai={t:"Metti in ordine: la storia di Sannai-Maruyama",items:["Nasce il villaggio","Il villaggio viene lasciato","Un registro cita figurine di argilla (1623)","Partono i lavori per lo stadio (1992)","Emergono le basi dei sei pali (1994)","Il sito entra nell'UNESCO (2021)"]};
DIGS.scavosannai=["🪵","Hai scavato a Sannai-Maruyama! Nel 1994, mentre si preparava uno stadio di baseball, emersero le basi di grandi pali di castagno, larghi circa un metro. La prefettura fermò il cantiere e il villaggio fu salvato."];
DIFFS.bottegadogu={t:"Trova le differenze: il banco dei dogū",a:["🗿","🏺","🪨","🔥","🗿","🏺","🪨","🔥","🗿","🏺","🪨","🔥","🗿","🏺","🪨","🔥"],d:[[1,"💻"],[4,"🤖"],[10,"🔩"],[13,"🎧"]],ex:"Chi modellava dogū usava argilla, pietre, fuoco e mani: niente computer, robot, viti o cuffie."};
PLACES.mappagiappone2={t:"Metti al posto giusto: villaggi e cerchi",rounds:[
 {n:"Nel nord del Giappone",bg:["#dceaf2","#4a7a52"],s:[["🛖","Aomori",58,52],["🪨","Akita",34,70],["⭕","Hokkaidō",68,24]],d:[["🏜️",12,16]],
  f:[["🪵","Il grande villaggio di Sannai-Maruyama",0],["🌞","I due cerchi di pietre di Ōyu",1],["🌍","I cerchi di terra di Kiusu",2]],
  ex:"Sannai-Maruyama è ad Aomori, i cerchi di Ōyu in Akita, i cerchi di terra di Kiusu in Hokkaidō."},
 {n:"Nello stesso tempo",bg:["#efe6d0","#a8773f"],s:[["🔺","Egitto",18,58],["🧱","Valle dell'Indo",58,54],["📜","Mesopotamia",36,34]],d:[["❄️",88,10]],
  f:[["👑","Si costruisce la piramide di Cheope",0],["🏙️","Crescono Harappa e Mohenjo-daro",1],["✍️","Si scrive in cuneiforme su tavolette",2]],
  ex:"Quando Sannai era abitato, l'Egitto costruiva piramidi, l'Indo città ordinate e la Mesopotamia scriveva in cuneiforme."}
]};
MG.vetrinasannai=["intruso"];MG.trovatoimmaginato=["sort"];MG.storiasannai=["order"];MG.scavosannai=["dig"];MG.bottegadogu=["diff"];MG.mappagiappone2=["place"];
Object.assign(UQ,{
 vetrinasannai:[`In quale prefettura si trova Sannai-Maruyama?`,`Aomori`,[`Kyoto`,`Osaka`,`Nagasaki`]],
 trovatoimmaginato:[`Che cosa è certo della grande struttura a pali?`,`Le sei buche e il legno`,[`Che era una torre`,`La sua altezza`,`Il suo nome antico`]],
 storiasannai:[`Che cosa si stava costruendo quando Sannai fu salvato?`,`Uno stadio di baseball`,[`Un aeroporto`,`Una ferrovia`,`Una diga`]],
 scavosannai:[`Di che legno erano i grandi pali?`,`Castagno`,[`Bambù`,`Ulivo`,`Palma`]],
 bottegadogu:[`Che cosa vuol dire dogū?`,`Figura di terra`,[`Segno di corda`,`Cumulo di conchiglie`,`Campana di bronzo`]],
 mappagiappone2:[`Dove si trovano i cerchi di pietre di Ōyu?`,`In Akita`,[`A Kyoto`,`In Sicilia`,`A Okinawa`]]
});
