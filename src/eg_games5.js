// ===== Oggetti della sala 5 dell'Egitto (Nubiani, Greci e l'ultima regina) =====
Object.assign(INTRUSI,{
 sfingetaharqa:{t:"Scova l'intruso: dal regno di Kush a Cleopatra",rounds:[
  [["Napata","Meroe","Gebel Barkal","Colosseo"],"Il Colosseo è a Roma: Napata, Meroe e la montagna sacra di Gebel Barkal sono luoghi del regno di Kush, nell'attuale Sudan."],
  [["Piye","Taharqa","Shabaka","Giulio Cesare"],"Giulio Cesare era un romano: Piye, Shabaka e Taharqa furono faraoni venuti da Kush, i «faraoni neri» della XXV dinastia."],
  [["Euclide","Archimede","Erofilo","Galileo"],"Galileo visse in Italia nel Seicento: Euclide, Erofilo e Archimede, amico di Eratostene, appartengono al mondo greco di Alessandria."],
  [["Giulio Cesare","Marco Antonio","Ottaviano","Napoleone"],"Napoleone arrivò in Egitto nel 1798: Cesare, Antonio e Ottaviano sono i tre Romani della vita di Cleopatra."]]}
});
DIFFS.athlit={t:"Trova le differenze: la battaglia di Azio",a:["🌊","⛵","🛡️","🌊","⚔️","⛵","🌊","🔥","⛵","🌊","🛡️","⛵","🌊","🔥","⚔️","🌊"],d:[[2,"🐟"],[7,"🐬"],[10,"🏹"],[13,"🌙"]],ex:"Ad Azio, il 2 settembre del 31 a.C., le navi di Agrippa, più leggere, circondarono le grandi navi di Antonio; molte furono incendiate, mentre le 60 navi di Cleopatra prendevano il largo con le vele spiegate."};
PLACES.gnomone={t:"Metti al posto giusto: Alessandria e i suoi sapienti",rounds:[
 {n:"La pianta di Alessandria",bg:["#e6eef3","#b9cfd9"],s:[["🏝️","Isola di Faro",50,16],["🏰","Quartiere dei palazzi sul porto",30,58],["⛰️","Collina a sud-ovest",80,70]],d:[["🌊",8,16],["🌊",92,16],["⛵",70,30]],
  f:[["🔥","Il Faro",0],["📜","Il Museo e la Biblioteca",1],["🐂","Il Serapeo, tempio di Serapide",2]],
  ex:"Il Faro sorgeva sull'isola di Faro, unita alla città dall'Eptastadio; il Museo e la grande Biblioteca stavano nel quartiere dei palazzi reali, vicino al porto; il Serapeo, con la biblioteca «figlia», era su una collina nella parte sud-ovest della città."},
 {n:"Eratostene misura la Terra",bg:["#fbf1d6","#e2c88e"],s:[["🕳️","Siene, il pozzo",16,58],["📏","Alessandria, l'asta",84,58],["📜","Il Museo, il calcolo",50,30]],d:[["🌞",50,8],["🌴",4,22],["🌴",96,22]],
  f:[["☀️","Il sole che illumina il fondo del pozzo",0],["🌓","L'ombra di un cinquantesimo di cerchio",1],["✍️","5.000 stadi per 50 = 250.000 stadi",2]],
  ex:"A Siene, a mezzogiorno del giorno più lungo, il sole illuminava il fondo di un pozzo; nello stesso momento ad Alessandria un'asta faceva un'ombra pari a un cinquantesimo di cerchio. Al Museo Eratostene moltiplicò per 50 la distanza tra le due città: circa 250.000 stadi."},
 {n:"Il tempio di Horus a Edfu",bg:["#f6e3c0","#d6a86a"],s:[["🚪","Il grande pilone d'ingresso",16,58],["🌿","Il cortile con le colonne",50,58],["🌑","Il santuario buio in fondo",84,40]],d:[["🌴",4,22],["🌴",96,22],["🌅",50,10]],
  f:[["🦅","I falchi di granito di Horus",0],["🪷","Colonne con capitelli a forma di fiori",1],["🛶","La barca sacra del dio",2]],
  ex:"Davanti al pilone di Edfu stanno i falchi di granito del dio Horus; nel cortile le colonne hanno capitelli a forma di piante e fiori; nel santuario più buio e segreto erano custoditi la statua del dio e la sua barca sacra per le processioni."}
]};
ORDERS.monetacleo={t:"La vita di Cleopatra",items:["Cleopatra diventa regina con il fratello","Entra nel palazzo di Cesare nascosta in un sacco","Nasce Cesarione","Incontra Antonio a Tarso","Le Donazioni di Alessandria","La battaglia di Azio","Ottaviano entra ad Alessandria"]};
MG.sfingetaharqa=["intruso"];MG.athlit=["diff"];MG.gnomone=["place"];MG.monetacleo=["order"];
Object.assign(UQ,{
 sfingetaharqa:[`Da quale regno veniva il faraone Taharqa?`,`Dal regno di Kush, nell'attuale Sudan`,[`Dalla Persia`,`Dalla Grecia`,`Da Roma`]],
 athlit:[`Chi vinse la battaglia navale di Azio nel 31 a.C.?`,`La flotta di Ottaviano, guidata da Agrippa`,[`Marco Antonio e Cleopatra`,`I Persiani`,`I Cartaginesi`]],
 gnomone:[`Che cosa misurò Eratostene usando l'ombra di un'asta?`,`La circonferenza della Terra`,[`L'altezza del Faro`,`La profondità del Nilo`,`Il peso del Sole`]],
 monetacleo:[`In che anno morì Cleopatra e l'Egitto divenne romano?`,`Nel 30 a.C.`,[`Nel 323 a.C.`,`Nel 476 d.C.`,`Nel 1799`]]
});
