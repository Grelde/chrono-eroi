// ===== Oggetti della sala 3 dell'ala Civiltà dell'Indo (Sigilli e commerci) =====
Object.assign(INTRUSI,{
 sigilliindo:{t:"Scova l'intruso: sigilli e scrittura dell'Indo",rounds:[
  [["Unicorno","Zebù","Elefante","Cammello"],"Unicorno, zebù ed elefante compaiono sui sigilli dell'Indo; il cammello non è tra gli animali dei sigilli."],
  [["Sigillo quadrato","Cretula","Tavoletta di rame","Moneta d'argento"],"Sigilli, cretule e tavolette di rame sono oggetti dell'Indo; le monete arriveranno più di mille anni dopo."],
  [["Mohenjo-daro","Harappa","Dholavira","Akkad"],"A Mohenjo-daro, Harappa e Dholavira si sono trovati sigilli o scritte dell'Indo; Akkad era la capitale di Sargon in Mesopotamia."],
  [["Scritte brevi","Lingua sconosciuta","Nessuna scritta in due lingue","Stele di Rosetta"],"Scritte brevi, lingua sconosciuta e assenza di testi bilingui rendono l'Indo indecifrato; la stele di Rosetta servì per i geroglifici egizi."]]}
});
SORT.pesiomonete={t:"C'era nel mondo del mercante di Lothal?",bins:["✅ Sì","❌ No"],items:[["Pesi cubici di selce",0],["Bilance a due piatti",0],["Perline di corniola incise",0],["Monete d'argento",1],["Carta e inchiostro",1],["Cavalli che tirano i carri",1]]};
ORDERS.commerciotempo={t:"Metti in ordine: il commercio di Meluhha",items:["Perline di corniola nelle tombe reali di Ur (2600-2400 a.C.)","Sargon vanta le navi di Meluhha ad Akkad (verso il 2300 a.C.)","Gudea riceve corniola da Meluhha (verso il 2100 a.C.)","Meluhha sparisce quasi dai testi (dopo il 1900 a.C.)","Ea-nasir compra rame a Dilmun (verso il 1750 a.C.)","Gli Assiri chiamano Meluhha la Nubia (VII secolo a.C.)"]};
DIGS.sigillounicorno=["🦄","Hai liberato un sigillo con l'unicorno! È un quadratino di steatite cotta, con l'animale di profilo, uno strano supporto davanti e una fila di segni in alto. Sul retro c'è una sporgenza forata: si portava con un cordino."];
DIFFS.portolothal={t:"Trova le differenze: il porto di Lothal",a:["⛵","📦","🐚","⚖️","🔴","🧱","⛵","📦","🐚","⚖️","🔴","🧱","⛵","📦","🐚","⚖️"],d:[[2,"🪙"],[6,"🚢"],[10,"🐪"],[15,"📱"]],ex:"Nel porto di Lothal c'erano barche, carichi sigillati, conchiglie, pesi, corniola e mattoni: niente monete, navi a vapore, cammelli o telefoni."};
PLACES.mappaindo3={t:"Metti al posto giusto: le rotte di Meluhha",rounds:[
 {n:"Le tappe del viaggio",bg:["#dfe9ee","#7ea3b5"],s:[["🏞️","Meluhha, la valle dell'Indo",22,72],["⛰️","Magan, l'Oman",50,48],["🏝️","Dilmun, il Bahrain",78,24]],d:[["🐋",86,74]],
  f:[["🔴","La corniola e i sigilli quadrati",0],["🟤","Il rame delle montagne",1],["⚖️","Il mercato con i pesi dell'Indo",2]],
  ex:"Da Meluhha partivano corniola e sigilli; Magan, l'Oman, era la terra del rame; a Dilmun si pesava con pesi legati a quelli dell'Indo."},
 {n:"Prove in Mesopotamia",bg:["#ece4d0","#b5a07a"],s:[["👑","Ur",22,72],["🗣️","Akkad",50,48],["🏛️","Lagash",78,24]],d:[["🐫",14,20]],
  f:[["📿","Le perline nelle tombe reali",0],["⛵","Le navi al molo di Sargon",1],["🏘️","Il villaggio di Meluhha",2]],
  ex:"A Ur le tombe reali avevano perline dell'Indo; Sargon vantava le navi straniere al molo di Akkad; vicino a Lagash c'era un villaggio di Meluhha."},
 {n:"Lothal, città di mercanti",bg:["#e8e0d0","#a8906a"],s:[["⚓","Il grande bacino",22,72],["📦","Il magazzino",50,48],["🔥","Il laboratorio di perline",78,24]],d:[["🐘",86,8]],
  f:[["⛵","Le barche che forse entravano dal canale",0],["🧾","Le cretule cotte dall'incendio",1],["🔴","La corniola scaldata e forata",2]],
  ex:"Nel bacino forse entravano le barche; nel magazzino bruciato si sono conservate le cretule; nel laboratorio si scaldava e forava la corniola."}
]};
MG.sigilliindo=["intruso"];MG.pesiomonete=["sort"];MG.commerciotempo=["order"];MG.sigillounicorno=["dig"];MG.portolothal=["diff"];MG.mappaindo3=["place"];
Object.assign(UQ,{
 sigilliindo:[`Quanti segni ha l'insegna di Dholavira?`,`Dieci`,[`Due`,`Cento`,`Quattrocento`]],
 pesiomonete:[`Come crescono i primi pesi dell'Indo?`,`Raddoppiando`,[`Di dieci in dieci`,`Dimezzando`,`A caso`]],
 commerciotempo:[`Quale re si vantò delle navi di Meluhha ad Akkad?`,`Sargon`,[`Gudea`,`Hammurabi`,`Ea-nasir`]],
 sigillounicorno:[`Di che pietra sono i sigilli dell'Indo?`,`Steatite`,[`Marmo`,`Selce`,`Corniola`]],
 portolothal:[`Chi scavò Lothal tra il 1955 e il 1960?`,`S. R. Rao`,[`Mortimer Wheeler`,`Leonard Woolley`,`Ernest Mackay`]],
 mappaindo3:[`Che mestiere aveva Shu-ilishu?`,`Interprete`,[`Re`,`Navigatore`,`Scriba di sigilli`]]
});
