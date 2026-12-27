// ===== Oggetti della sala 4 dell'ala Celti (druidi e torbiere) =====
Object.assign(INTRUSI,{
 vetrinadruidi:{t:"Scova l'intruso: druidi e torbiere",rounds:[
  [["Vischio","Quercia","Bosco","Cactus"],"Vischio, quercia e bosco sono legati ai druidi; il cactus no."],
  [["Taranis","Esus","Cernunnos","Anubi"],"Taranis, Esus e Cernunnos sono divinità celtiche; Anubi è egizio."],
  [["Tollund","Grauballe","Haraldskaer","Tutankhamon"],"Tollund, Grauballe e Haraldskaer vengono dalle torbiere danesi; Tutankhamon da una tomba egizia."],
  [["Cesare","Plinio","Tacito","Un libro scritto dai druidi"],"Cesare, Plinio e Tacito scrissero dei druidi; i druidi non lasciarono libri."]]}
});
SORT.certooipotesi={t:"Si sa o si suppone?",bins:["✅ Si sa","❓ Si suppone"],items:[["Tollund fu trovato nel 1950",0],["Il calderone di Gundestrup è d'argento",0],["Cesare scrisse dei druidi",0],["Tollund fu un dono agli dèi",1],["Il calderone fu fatto nel sud-est d'Europa",1],["Il falcetto del vischio era di bronzo dorato",1]]};
ORDERS.viaggiotollund={t:"Metti in ordine: la storia dell'uomo di Tollund",items:["Vive nell'età del ferro","Viene deposto nella torbiera","Due fratelli tagliano la torba","Arriva il professor Glob","La testa viene conservata","È esposto a Silkeborg"]};
DIGS.scavotorbiera=["🥇","Hai scavato con cautela in una torbiera! Freddo, acqua acida e poco ossigeno fermano i batteri: per questo dopo duemila anni si possono trovare pelle, capelli e stoffe di lana. Le ossa invece in parte si sciolgono."];
DIFFS.boscosacro={t:"Trova le differenze: il bosco sacro",a:["🌳","🍃","🔥","🦌","🌳","🍃","🔥","🦌","🌳","🍃","🔥","🦌","🌳","🍃","🔥","🦌"],d:[[1,"📱"],[6,"💡"],[11,"🚗"],[12,"🏢"]],ex:"Nel bosco sacro c'erano querce, foglie, fuochi e animali: niente telefoni, lampadine, automobili o palazzi."};
PLACES.mappatorbiere={t:"Metti al posto giusto: torbiere e druidi",rounds:[
 {n:"Corpi nelle torbiere",bg:["#e3e6d6","#5f6f45"],s:[["🌾","Danimarca",58,30],["🌷","Olanda",40,52],["☘️","Irlanda",14,48]],d:[["🌴",84,82]],
  f:[["😌","L'uomo di Tollund",0],["👧","La ragazza di Yde",1],["🦴","L'uomo di Cashel",2]],
  ex:"Tollund è in Danimarca, Yde in Olanda e Cashel in Irlanda."},
 {n:"Luoghi dei druidi",bg:["#dce9e2","#3f6b52"],s:[["🏝️","Anglesey",34,44],["🇫🇷","Coligny",62,70],["💧","Bath",40,62]],d:[["🏜️",86,84]],
  f:[["⚔️","L'isola attaccata dai Romani",0],["📅","Il calendario di bronzo",1],["♨️","La sorgente della dea Sulis",2]],
  ex:"Anglesey è al largo del Galles, Coligny in Francia e Bath in Inghilterra."}
]};
MG.vetrinadruidi=["intruso"];MG.certooipotesi=["sort"];MG.viaggiotollund=["order"];MG.scavotorbiera=["dig"];MG.boscosacro=["diff"];MG.mappatorbiere=["place"];
Object.assign(UQ,{
 vetrinadruidi:[`Quale pianta, secondo Plinio, onoravano i druidi?`,`Il vischio`,[`Il papiro`,`Il cactus`,`Il riso`]],
 certooipotesi:[`In quale anno fu trovato l'uomo di Tollund?`,`1950`,[`1850`,`1891`,`1984`]],
 viaggiotollund:[`In quale museo è esposto l'uomo di Tollund?`,`Silkeborg`,[`Louvre`,`British Museum`,`Museo Egizio`]],
 scavotorbiera:[`Perché le torbiere conservano i corpi?`,`Acqua acida e poco ossigeno`,[`Sole forte e sabbia`,`Ghiaccio e neve`,`Sale di miniera`]],
 boscosacro:[`Come chiamavano i Celti un luogo sacro nel bosco?`,`Nemeton`,[`Forum`,`Agorà`,`Ziggurat`]],
 mappatorbiere:[`In quale paese fu trovato il calderone di Gundestrup?`,`Danimarca`,[`Grecia`,`Spagna`,`Egitto`]]
});
