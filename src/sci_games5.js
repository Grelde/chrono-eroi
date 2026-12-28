// ===== Oggetti della sala 5 dell'ala Sciti (Sarmati, donne guerriere e la fine) =====
Object.assign(INTRUSI,{
 vetrinasarmati:{t:"Scova l'intruso: Sarmati e donne guerriere",rounds:[
  [["Roxolani","Iazigi","Alani","Fenici"],"Roxolani, Iazigi e Alani sono tribù sarmate; i Fenici sono un popolo del Mediterraneo."],
  [["Contus","Arco composito","Armatura a squame","Galea romana"],"Contus, arco composito e armatura a squame erano armi dei Sarmati; la galea è un elmo romano."],
  [["Scilur","Palakos","Roxolani","Minns"],"Scilur, Palakos e i Roxolani vivono nella storia della Crimea antica; Minns è uno studioso moderno."],
  [["Pokrovka","Neapoli Scitica","Olbia","Pazyryk"],"Pokrovka, Neapoli e Olbia sono siti delle steppe pontiche; Pazyryk è nell'Altai, molto più a est."]]}
});
SORT.armisarmati={t:"Arma o ornamento?",bins:["🏹 Armi","💍 Ornamenti"],items:[["Arco composito",0],["Contus, la lancia lunga",0],["Pugnale",0],["Specchio di bronzo",1],["Collana di perline",1],["Braccialetto",1]]};
ORDERS.fineSciti={t:"Metti in ordine: gli ultimi Sciti",items:["I Sarmati occupano le steppe","Gli Sciti si ritirano in Crimea","Scilur governa da Neapoli Scitica","Mitridate VI sconfigge Palakos","I Goti arrivano nelle steppe","Neapoli Scitica viene distrutta"]};
DIGS.scavopokrovka=["🥇","Hai trovato una tomba di Pokrovka! Negli anni Novanta l'archeologa Jeannine Davis-Kimball e il collega Leonid Jablonski scavarono nella Russia meridionale una necropoli di nomadi sauromati e sarmati, databile dal VI al II secolo a.C. circa. In alcune tombe trovarono donne sepolte con armi: forse le guerriere che hanno ispirato il mito delle Amazzoni."];
DIFFS.tendasarmati={t:"Trova le differenze: il campo dei Sarmati",a:["🐎","🏹","🔥","🥛","🐎","🏹","🔥","🥛","🐎","🏹","🔥","🥛","🐎","🏹","🔥","🥛"],d:[[1,"🔌"],[6,"📱"],[11,"🖥️"],[13,"🚗"]],ex:"Nel campo di un Sarmata c'erano cavalli, archi, fuoco e latte: niente prese elettriche, telefoni, computer o automobili."};
PLACES.mappasarmati={t:"Metti al posto giusto: le steppe dei Sarmati",rounds:[
 {n:"Le tribù",bg:["#e3e8d3","#7a8a5a"],s:[["🌾","Iazigi",12,70],["🐎","Roxolani",38,34],["⚔️","Alani",82,54]],d:[["🎡",60,88]],
  f:[["🏛️","Le tribù che si spostarono fino alla pianura del Tibisco, in Ungheria",0],["🌊","La tribù a ovest, vicino al Danubio",1],["🏔️","La tribù a est, verso il Don e il Caucaso",2]],
  ex:"Gli Iazigi arrivarono in Ungheria; i Roxolani stavano a ovest, vicino al Danubio; gli Alani a est, verso il Don e il Caucaso."},
 {n:"I luoghi degli Sciti",bg:["#e6e0cd","#8a7a4a"],s:[["⚓","Olbia",30,36],["🏰","Neapoli Scitica",46,64],["🥇","Pokrovka",82,28]],d:[["🎢",14,86]],
  f:[["⚓","La città greca alla foce del Bug",0],["🏰","La capitale di Scilur, in Crimea",1],["🏹","La necropoli delle donne con armi, vicino al Kazakistan",2]],
  ex:"Olbia è sulla costa a nord-ovest; Neapoli Scitica è in Crimea; Pokrovka è molto più a est, nella Russia meridionale."},
 {n:"I fiumi",bg:["#dfe6d6","#6a8a6a"],s:[["🌊","Danubio",12,62],["🐎","Don",60,34],["🌊","Volga",86,52]],d:[["🎠",40,88]],
  f:[["🌊","L'Istro degli antichi, a ovest",0],["🐎","Il Tanais, a est del Mar d'Azov",1],["🌊","Il grande fiume dell'est, dove arrivarono i Sarmati",2]],
  ex:"Il Danubio è a ovest; il Don si getta nel Mar d'Azov; il Volga è ancora più a est."}
]};
MG.vetrinasarmati=["intruso"];MG.armisarmati=["sort"];MG.fineSciti=["order"];MG.scavopokrovka=["dig"];MG.tendasarmati=["diff"];MG.mappasarmati=["place"];
Object.assign(UQ,{
 vetrinasarmati:[`Come si chiamava la lunga lancia dei Sarmati?`,`Contus`,[`Pilum`,`Gladio`,`Falcata`]],
 armisarmati:[`Di quali materiali era fatto l'arco composito?`,`Legno, corno e tendini`,[`Ferro`,`Bronzo`,`Oro`]],
 fineSciti:[`Chi sconfisse Palakos, figlio di Scilur?`,`Il generale Diofanto, per Mitridate VI`,[`Roma`,`Alessandro Magno`,`Dario`]],
 scavopokrovka:[`Chi scavò Pokrovka con Leonid Jablonski?`,`Jeannine Davis-Kimball`,[`Sergej Rudenko`,`Ellis Minns`,`Natalia Polosmak`]],
 tendasarmati:[`Che cosa beveva il latte di giumenta fermentato?`,`Il kumys`,[`Il vino`,`La birra`,`Il tè`]],
 mappasarmati:[`Chi sono i discendenti degli Alani?`,`Gli Osseti del Caucaso`,[`I Polacchi`,`I Greci`,`I Romani`]]
});
