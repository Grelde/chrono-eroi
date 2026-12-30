// ===== Oggetti della sala 5 dell'ala Civiltà dell'Indo (Fine e riscoperta) =====
Object.assign(INTRUSI,{
 studiosiindo:{t:"Scova l'intruso: gli scopritori dell'Indo",rounds:[
  [["R. D. Banerji","Daya Ram Sahni","John Marshall","Champollion"],"Banerji, Sahni e Marshall scavarono o annunciarono le città dell'Indo; Champollion decifrò i geroglifici egizi."],
  [["Iravatham Mahadevan","Asko Parpola","Rajesh Rao","Michael Ventris"],"Mahadevan, Parpola e Rao hanno studiato i segni dell'Indo; Ventris lesse la Lineare B di Creta e della Grecia."],
  [["Mortimer Wheeler","George Dales","Madho Sarup Vats","Howard Carter"],"Wheeler, Dales e Vats lavorarono sui siti dell'Indo; Howard Carter scoprì la tomba di Tutankhamon in Egitto."],
  [["Fiumi che cambiano corso","Monsoni più deboli","Commerci in calo","Un grande massacro"],"Fiumi, monsoni e commerci sono tra le cause della fine delle città; il grande massacro immaginato da Wheeler non ci fu."]]}
});
SORT.fattoipotesi={t:"Fatto certo o ipotesi?",bins:["✅ Fatto certo","❓ Ipotesi"],items:[["La scrittura andava da destra a sinistra",0],["Il segno della giara è il più frequente",0],["Mohenjo-daro fu annunciata nel 1924",0],["La lingua dell'Indo era dravidica",1],["I pavoni del cimitero H portavano le anime",1],["Il segno della giara è un titolo",1]]};
ORDERS.scopertaindo={t:"Metti in ordine: la riscoperta dell'Indo",items:["Charles Masson vede le rovine di Harappa","Cunningham pubblica il primo sigillo","Sahni scava a Harappa e Banerji a Mohenjo-daro","Marshall annuncia la scoperta","Mahadevan pubblica il catalogo dei segni","Lo studio di Rao usa il computer sui segni"]};
DIGS.urnacimiteroh=["⚱️","Hai liberato un'urna del cimitero H di Harappa! È dipinta di rosso e nero con pavoni, stelle e piante. Appartiene alla fase finale, dopo il 1900 a.C., quando anche i modi di seppellire stavano cambiando."];
DIFFS.scavoindo={t:"Trova le differenze: uno scavo di cento anni fa",a:["⛏️","🧺","📏","📓","🏺","🧱","⛏️","🧺","📏","📓","🏺","🧱","⛏️","🧺","📏","📓"],d:[[2,"📱"],[5,"🚁"],[9,"💻"],[15,"🛰️"]],ex:"Cento anni fa si scavava con picconi, ceste, metri, quaderni: niente telefoni, elicotteri, computer portatili o satelliti, che gli archeologi usano solo oggi."};
PLACES.mappaindo5={t:"Metti al posto giusto: fine e riscoperta",rounds:[
 {n:"I luoghi della riscoperta",bg:["#ece2cc","#b99a6a"],s:[["🏛️","Harappa, nel Punjab",22,72],["🛕","Mohenjo-daro, nel Sindh",50,48],["📰","Londra",78,24]],d:[["🐫",86,74]],
  f:[["⚱️","Il cimitero H scavato da Vats",0],["⛩️","Lo stupa sotto cui scavò Banerji",1],["🗞️","L'annuncio di Marshall nel 1924",2]],
  ex:"A Harappa c'è il cimitero H; a Mohenjo-daro lo stupa dove scavò Banerji; a Londra uscì sul giornale l'annuncio di Marshall."},
 {n:"Le cause della fine",bg:["#e6ecd4","#94a874"],s:[["🌊","I fiumi",22,72],["🌧️","Il clima",50,48],["⛵","I commerci",78,24]],d:[["🐘",14,20]],
  f:[["🏜️","Il Ghaggar-Hakra si impoverisce",0],["🪨","La stalagmite del Meghalaya",1],["📜","I testi che nominano meno Meluhha",2]],
  ex:"Il Ghaggar-Hakra mostra i fiumi che cambiano; la stalagmite i monsoni più deboli; i testi mesopotamici il calo dei commerci."},
 {n:"Gli studiosi dei segni",bg:["#e0e8f0","#8aa4b8"],s:[["🇮🇳","Mahadevan, Tamil Nadu",22,72],["🇫🇮","Parpola, Finlandia",50,48],["💻","Rao, informatica",78,24]],d:[["⛵",86,8]],
  f:[["📘","Il catalogo del 1977",0],["📷","Il Corpus fotografico",1],["📈","Lo studio sulla prevedibilità dei segni",2]],
  ex:"Mahadevan pubblicò il catalogo del 1977; Parpola il Corpus fotografico; Rao lo studio del 2009 sulla prevedibilità."}
]};
MG.studiosiindo=["intruso"];MG.fattoipotesi=["sort"];MG.scopertaindo=["order"];MG.urnacimiteroh=["dig"];MG.scavoindo=["diff"];MG.mappaindo5=["place"];
Object.assign(UQ,{
 studiosiindo:[`Chi dimostrò che il massacro di Mohenjo-daro non ci fu?`,`George Dales`,[`Mortimer Wheeler`,`John Marshall`,`Charles Masson`]],
 fattoipotesi:[`In dravidico, che cosa vuol dire min?`,`Pesce e stella`,[`Acqua e fuoco`,`Re e regina`,`Sole e luna`]],
 scopertaindo:[`In che anno Mahadevan pubblicò il suo catalogo dei segni?`,`1977`,[`1924`,`2004`,`1875`]],
 urnacimiteroh:[`Chi scavò il cimitero H di Harappa?`,`Madho Sarup Vats`,[`R. D. Banerji`,`George Dales`,`Asko Parpola`]],
 scavoindo:[`Su quale giornale fu annunciata la scoperta nel 1924?`,`Illustrated London News`,[`The Times of India`,`Science`,`Corriere della Sera`]],
 mappaindo5:[`Come si chiama l'età geologica che prende il nome da una grotta indiana?`,`Meghalayano`,[`Giurassico`,`Olocene antico`,`Cambriano`]]
});
