// ===== Oggetti della sala 1 dell'ala Celti (Hallstatt: il sale e i principi) =====
Object.assign(INTRUSI,{
 vetrinasale:{t:"Scova l'intruso: la miniera del sale",rounds:[
  [["Piccone di bronzo","Sacco di cuoio","Schegge di legno per far luce","Lampadina"],"Piccone, sacco e schegge accese servivano ai minatori; la lampadina è di tremila anni dopo."],
  [["Orzo","Miglio","Fave","Patate"],"Orzo, miglio e fave erano nella zuppa dei minatori; le patate arrivarono in Europa dall'America molti secoli dopo."],
  [["Hallstatt","Hochdorf","Heuneburg","Cnosso"],"Hallstatt, Hochdorf e la Heuneburg sono luoghi dell'età del ferro a nord delle Alpi; Cnosso è a Creta."],
  [["Torque","Fibula","Corno per bere","Orologio"],"Torque, fibula e corno per bere erano del mondo di Hallstatt; l'orologio da polso è moderno."]]}
});
SORT.saleotomba={t:"Miniera o tomba del principe?",bins:["⛏️ Miniera di Hallstatt","👑 Tomba di Hochdorf"],items:[["Piccone di bronzo",0],["Sacco per portare il sale",0],["Scala di legno",0],["Divano di bronzo con le ruote",1],["Calderone con i leoni",1],["Carro a quattro ruote",1]]};
ORDERS.viasale={t:"Metti in ordine: il viaggio del sale",items:["Il minatore traccia un solco a cuore","Stacca la lastra di sale","La carica sulle spalle","Sale per il pozzo fino all'aperto","La scambia con un mercante","Il sale conserva la carne per l'inverno"]};
DIGS.scavohochdorf=["🥇","Hai scavato il tumulo di Hochdorf! Vicino a Stoccarda, nel 1978 e 1979, l'archeologo Jörg Biel aprì la camera di un signore sepolto intorno al 530 a.C. Non era stata saccheggiata: c'erano un divano di bronzo, un grande calderone per l'idromele, un carro a quattro ruote, corni per bere e ornamenti d'oro."];
DIFFS.galleriasale={t:"Trova le differenze: la galleria del sale",a:["⛏️","🪵","🔥","🧂","⛏️","🪵","🔥","🧂","⛏️","🪵","🔥","🧂","⛏️","🪵","🔥","🧂"],d:[[1,"📱"],[6,"💡"],[11,"🚜"],[12,"🔌"]],ex:"In una galleria dell'età del ferro c'erano picconi, legno, fuoco e sale: niente telefoni, lampadine, trattori o prese elettriche."};
PLACES.mappahallstatt1={t:"Metti al posto giusto: il mondo di Hallstatt",rounds:[
 {n:"Luoghi dei signori",bg:["#dfe8d8","#5f7f5a"],s:[["⛰️","Alpi",70,78],["🏰","Alto Danubio",48,40],["🍇","Francia orientale",16,44]],d:[["🏜️",86,18]],
  f:[["🧂","La miniera di sale di Hallstatt",0],["🧱","La rocca della Heuneburg con il muro di mattoni",1],["🏺","La signora di Vix con il grande cratere",2]],
  ex:"Hallstatt è tra le Alpi austriache, la Heuneburg sull'alto Danubio, Vix nell'est della Francia."},
 {n:"Da dove arrivano le merci",bg:["#e3e6ea","#6a7f95"],s:[["❄️","Mar Baltico",54,12],["⛵","Massalia",24,78],["🏛️","Atene",82,70]],d:[["🌵",10,20]],
  f:[["🟠","L'ambra color miele",0],["🍷","La città greca che porta il vino lungo il Rodano",1],["🏺","La città delle ceramiche dipinte",2]],
  ex:"L'ambra viene dal Baltico, il vino passa da Massalia (oggi Marsiglia), molte ceramiche dipinte vengono da Atene."}
]};
MG.vetrinasale=["intruso"];MG.saleotomba=["sort"];MG.viasale=["order"];MG.scavohochdorf=["dig"];MG.galleriasale=["diff"];MG.mappahallstatt1=["place"];
Object.assign(UQ,{
 vetrinasale:[`Di che metallo erano i picconi dei minatori di Hallstatt?`,`Bronzo`,[`Acciaio`,`Oro`,`Piombo`]],
 saleotomba:[`Che cosa conteneva il calderone di Hochdorf?`,`Idromele`,[`Olio`,`Acqua di mare`,`Latte`]],
 viasale:[`Che forma aveva il solco scavato per staccare il sale?`,`Di cuore`,[`Di stella`,`Di croce`,`Di luna`]],
 scavohochdorf:[`Chi diresse lo scavo di Hochdorf?`,`Jörg Biel`,[`Ramsauer`,`Schliemann`,`Carter`]],
 galleriasale:[`Con che cosa si faceva luce in miniera?`,`Con schegge di legno accese`,[`Con lampadine`,`Con specchi`,`Con candele di cera colorata`]],
 mappahallstatt1:[`Come si chiama oggi Massalia?`,`Marsiglia`,[`Napoli`,`Barcellona`,`Genova`]]
});
