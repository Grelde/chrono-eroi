// ===== Oggetti della sala 4 dell'ala Fenici (Cartagine) =====
Object.assign(INTRUSI,{
 vetrinacartagine:{t:"Scova l'intruso: Cartagine",rounds:[
  [["Elissa","Pigmalione","Iarba","Cleopatra"],"Elissa, Pigmalione e Iarba compaiono nella leggenda della fondazione di Cartagine; Cleopatra fu regina d'Egitto secoli dopo."],
  [["Suffeti","Consiglio degli anziani","Tribunale dei 104","Consoli"],"Suffeti, consiglio e tribunale dei 104 governavano Cartagine; i consoli erano i magistrati di Roma."],
  [["Baal Hammon","Tanit","Eshmun","Odino"],"Baal Hammon, Tanit ed Eshmun erano dèi venerati a Cartagine; Odino è un dio dei popoli del Nord."],
  [["Vigne","Oliveti","Melagrane","Patate"],"Vigne, oliveti e melagrane crescevano nelle campagne di Magone; le patate arrivarono dall'America molti secoli dopo."]]}
});
SORT.leggendaostoriafenici={t:"Leggenda o storia?",bins:["📜 Leggenda","🏛️ Storia"],items:[["Elissa compra la terra con una pelle di bue tagliata a strisce",0],["Elissa inganna i marinai con sacchi di sabbia",0],["Didone incontra Enea",0],["Cartagine ha due porti, uno per i mercanti e uno per la flotta",1],["Kerkouane viene abbandonata durante la prima guerra punica",1],["Il trattato di Magone viene tradotto in latino",1]]};
ORDERS.viaggioelissa={t:"Metti in ordine: la leggenda di Elissa",items:["Pigmalione uccide Acherbas","Elissa fugge da Tiro con il tesoro","Sosta a Cipro","La pelle di bue e la collina di Byrsa","Il re Iarba chiede di sposarla","Il rogo di Elissa"]};
DIGS.segnotanit=["🪨","Hai trovato una stele punica con il segno di Tanit! Il simbolo è fatto di un triangolo, una linea orizzontale e un cerchio in cima, come una figura con le braccia aperte. Lo chiamiamo «segno di Tanit», ma il suo legame con la dea è discusso: il simbolo non porta mai scritto il suo nome. Stele come questa erano offerte a Baal Hammon e, dal V secolo a.C., anche a Tanit, «volto di Baal». Il segno si trova in tutto il mondo punico, dalla Tunisia alla Sardegna, alla Sicilia e alla Spagna."];
DIFFS.portocartagine={t:"Trova le differenze: i porti di Cartagine",a:["⛵","🌊","🏛️","📦","⛵","🌊","🏛️","📦","⛵","🌊","🏛️","📦","⛵","🌊","🏛️","📦"],d:[[1,"🛳️"],[6,"🏢"],[11,"🚛"],[12,"🚤"]],ex:"Nei porti di Cartagine c'erano navi a vela e a remi, rimesse per le navi e magazzini: niente navi da crociera, grattacieli, camion o motoscafi."};
PLACES.mappacartagine1={t:"Metti al posto giusto: Cartagine",rounds:[
 {n:"Il viaggio di Elissa",bg:["#e8e2d4","#8e7a5a"],s:[["🪨","Tiro",88,48],["🏝️","Cipro",74,28],["🐂","Cartagine",26,62]],d:[["🗼",50,90]],
  f:[["👑","La città da cui fuggì Elissa",0],["🌸","L'isola della sosta, con i sacerdoti di Astarte",1],["🏙️","La città fondata con la pelle di bue",2]],
  ex:"Elissa partì da Tiro, sulla costa fenicia, si fermò a Cipro e arrivò in Africa, dove fondò Cartagine."},
 {n:"Dentro Cartagine",bg:["#ece6d6","#9a8460"],s:[["⛰️","Byrsa",36,30],["⚓","I due porti",58,72],["🏘️","Kerkouane",88,18]],d:[["🎡",12,86]],
  f:[["🏛️","La collina con il tempio di Eshmun",0],["⛵","Il porto dei mercanti e quello circolare della flotta",1],["🛁","La piccola città punica sul Capo Bon",2]],
  ex:"Byrsa era la collina al centro della città, i porti erano sulla costa a sud, Kerkouane sulla punta del Capo Bon."},
 {n:"Cartagine e il Mediterraneo",bg:["#e2ecf0","#5e7e8e"],s:[["🏙️","Cartagine",46,70],["⚔️","Siracusa",68,36],["🪨","Marsiglia",30,10]],d:[["🗽",88,88]],
  f:[["🐂","La città di Elissa e di Magone",0],["🔥","La città di Agatocle, che sbarcò in Africa nel 310 a.C.",1],["📜","Il porto dove fu trovata la tariffa dei sacrifici",2]],
  ex:"Cartagine è in Africa, Siracusa in Sicilia e Marsiglia sulla costa della Francia."}
]};
MG.vetrinacartagine=["intruso"];MG.leggendaostoriafenici=["sort"];MG.viaggioelissa=["order"];MG.segnotanit=["dig"];MG.portocartagine=["diff"];MG.mappacartagine1=["place"];
Object.assign(UQ,{
 vetrinacartagine:[`Quanti suffeti guidavano Cartagine ogni anno?`,`Due`,[`Uno`,`Tre`,`Dieci`]],
 leggendaostoriafenici:[`Come si chiamava il re africano che voleva sposare Elissa?`,`Iarba`,[`Pigmalione`,`Acherbas`,`Agatocle`]],
 viaggioelissa:[`Quale data indicò Timeo per la fondazione di Cartagine?`,`L'814 a.C.`,[`Il 753 a.C.`,`Il 146 a.C.`,`Il 1200 a.C.`]],
 segnotanit:[`Che cosa vuol dire pene Baal, il titolo di Tanit?`,`Volto di Baal`,[`Figlia di Baal`,`Casa di Baal`,`Nemica di Baal`]],
 portocartagine:[`Con quale dio romano fu identificato Baal Hammon?`,`Saturno`,[`Marte`,`Giove`,`Nettuno`]],
 mappacartagine1:[`Come chiamavano i Romani la melagrana?`,`Malum punicum`,[`Malum romanum`,`Pomum aureum`,`Ficus africana`]]
});
