// ===== Oggetti della sala 4 dell'ala Civiltà dell'Indo (La vita di ogni giorno) =====
Object.assign(INTRUSI,{
 perlineindo:{t:"Scova l'intruso: perline e gioielli dell'Indo",rounds:[
  [["Corniola","Agata","Lapislazzuli","Plastica"],"Corniola, agata e lapislazzuli erano pietre da perline nell'Indo; la plastica è un materiale moderno."],
  [["Punta di ernestite","Archetto","Sabbia fine","Trapano elettrico"],"Punte di ernestite, archetto e sabbia servivano a forare le perline; il trapano elettrico è un'invenzione moderna."],
  [["Chanhu-daro","Lothal","Mohenjo-daro","Akkad"],"A Chanhu-daro, Lothal e Mohenjo-daro si lavoravano o si sono trovate perline dell'Indo; Akkad era la capitale di Sargon in Mesopotamia."],
  [["Steatite","Faïence","Oro","Ferro"],"Steatite, faïence e oro si usavano per le perline dell'Indo; il ferro non era ancora in uso nelle città dell'Indo."]]}
});
SORT.rakhidholavira={t:"Rakhigarhi o Dholavira?",bins:["🧬 Rakhigarhi","🪨 Dholavira"],items:[["Il primo DNA antico dell'Indo",0],["La tomba della coppia",0],["Una città vicino a Delhi",0],["I serbatoi scavati nella roccia",1],["Le tombe della memoria senza corpo",1],["La grande insegna di dieci segni",1]]};
ORDERS.dalcottoneallastoffa={t:"Metti in ordine: dal cotone alla stoffa",items:["Si semina il cotone","Si raccolgono le capsule","Si tolgono i semi","Si fila con il fuso e la fusaiola","Si tesse la tela al telaio","Si porta la stoffa avvolta come veste"]};
DIGS.ormecanegatto=["🐾","Hai liberato il mattone di Chanhu-daro! Nell'argilla ancora morbida si vedono le orme di un gatto e quelle, più profonde, di un cane che forse lo inseguiva. Una scena di più di quattromila anni fa, rimasta impressa per caso."];
DIFFS.cucinaindo={t:"Trova le differenze: una cucina dell'Indo",a:["🔥","🏺","🌾","🫘","🐟","🥣","🔥","🏺","🌾","🫘","🐟","🥣","🔥","🏺","🌾","🫘"],d:[[1,"🍅"],[8,"🥔"],[11,"☕"],[14,"🍫"]],ex:"In una cucina dell'Indo c'erano focolari, giare, cereali, legumi, pesce e ciotole: niente pomodori, patate, caffè o cioccolato, che arrivarono dall'America o dall'Africa molto più tardi."};
PLACES.mappaindo4={t:"Metti al posto giusto: la vita di ogni giorno",rounds:[
 {n:"I luoghi della sala",bg:["#ece2cc","#b99a6a"],s:[["🔴","Chanhu-daro, nel Sindh",22,72],["🧬","Rakhigarhi, in Haryana",50,48],["🪨","Dholavira, nel Kutch",78,24]],d:[["🐫",86,74]],
  f:[["🐾","Il mattone con le orme di cane e gatto",0],["💑","La tomba della coppia",1],["💧","I serbatoi scavati nella roccia",2]],
  ex:"A Chanhu-daro c'è il mattone con le orme; a Rakhigarhi la tomba della coppia e la donna del DNA; a Dholavira i serbatoi nella roccia."},
 {n:"Nei campi",bg:["#e6ecd4","#94a874"],s:[["🌾","Kalibangan, nel Rajasthan",22,72],["🐂","Banawali, in Haryana",50,48],["🌿","Rojdi, nel Gujarat",78,24]],d:[["🐘",14,20]],
  f:[["〰️","Il campo arato con i solchi incrociati",0],["🪵","Il modellino di aratro in terracotta",1],["🌱","Tanto miglio coltivato",2]],
  ex:"A Kalibangan c'è il campo arato del 2800 a.C.; a Banawali il modellino di aratro; a Rojdi si coltivava molto miglio."},
 {n:"Il lavoro dell'archeologo",bg:["#e0e8f0","#8aa4b8"],s:[["🔬","Al microscopio",22,72],["🧪","Nel laboratorio del DNA",50,48],["🏺","Analizzando le pentole",78,24]],d:[["⛵",86,8]],
  f:[["🧵","Le fibre di seta selvatica nelle perline",0],["🦴","La rocca petrosa della donna di Rakhigarhi",1],["🥩","I lipidi di carne e latticini",2]],
  ex:"Al microscopio si riconobbe la seta selvatica; dalla rocca petrosa si lesse il DNA; dalle pentole si estrassero i lipidi dei cibi."}
]};
MG.perlineindo=["intruso"];MG.rakhidholavira=["sort"];MG.dalcottoneallastoffa=["order"];MG.ormecanegatto=["dig"];MG.cucinaindo=["diff"];MG.mappaindo4=["place"];
Object.assign(UQ,{
 perlineindo:[`In onore di chi è chiamata l'ernestite?`,`Ernest Mackay`,[`Ernest Hemingway`,`Mortimer Wheeler`,`S. R. Rao`]],
 rakhidholavira:[`Su quante persone di Rakhigarhi fu provato il DNA?`,`Sessantuno`,[`Una`,`Dieci`,`Mille`]],
 dalcottoneallastoffa:[`Come si chiama il peso rotondo che fa girare il fuso?`,`Fusaiola`,[`Trama`,`Ordito`,`Macina`]],
 ormecanegatto:[`Di quali animali sono le orme sul mattone di Chanhu-daro?`,`Un cane e un gatto`,[`Un toro e una capra`,`Due uccelli`,`Un elefante e un topo`]],
 cucinaindo:[`A che cosa somigliano i forni a pozzetto di Kalibangan?`,`Ai tandoor di oggi`,[`Ai forni a microonde`,`Ai camini europei`,`Alle pizzerie a legna`]],
 mappaindo4:[`Chi scavò Dholavira tra il 1990 e il 2005?`,`R. S. Bisht`,[`S. R. Rao`,`Vasant Shinde`,`Ernest Mackay`]]
});
