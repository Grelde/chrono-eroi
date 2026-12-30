// ===== Oggetti della sala 5 degli Assiri (Assurbanipal e la caduta) =====
Object.assign(INTRUSI,{
 bibliotecaninive:{t:"Scova l'intruso: la biblioteca di Assurbanipal",rounds:[
  [["Presagi","Dizionari","Epopea di Gilgamesh","Libri di carta"],"Nella biblioteca di Ninive c'erano tavolette d'argilla con presagi, liste di parole e poemi come Gilgamesh: la carta arriverà molti secoli dopo, dalla Cina."],
  [["Austen Henry Layard","Hormuzd Rassam","George Smith","Howard Carter"],"Layard e Rassam scavarono Ninive, George Smith lesse il racconto del diluvio; Howard Carter scoprì la tomba di Tutankhamon, in Egitto."],
  [["Sumerico","Accadico","Cuneiforme","Geroglifico"],"Assurbanipal si vantava di leggere il sumerico e l'accadico scritti in cuneiforme; i geroglifici erano la scrittura dell'Egitto."],
  [["Teumman","Shamash-shum-ukin","Gige","Giulio Cesare"],"Teumman, il fratello Shamash-shum-ukin e Gige di Lidia ebbero a che fare con Assurbanipal; Giulio Cesare visse sei secoli dopo."]]}
});
SORT.sardanapalo={t:"Storia vera o leggenda?",bins:["📜 Storia","🎭 Leggenda"],items:[["Assurbanipal sa leggere il sumerico",0],["Babilonia cade nel 648 a.C. dopo un lungo assedio",0],["Il trattato di Zakutu protegge il trono",0],["Sardanapalo è un re pigro che pensa solo al lusso",1],["Nitocris è sicuramente Naqia",1],["Nabucodonosor costruisce i giardini per la moglie meda",1]]};
ORDERS.cadutaninive={t:"Metti in ordine la fine dell'Assiria",items:["Nabopolassar diventa re a Babilonia (626 a.C.)","I Medi prendono Assur (614 a.C.)","Cade Ninive (612 a.C.)","Assur-uballit II abbandona Harran (610 a.C.)","Fallisce l'ultimo assedio di Harran (609 a.C.)","Battaglia di Carchemish (605 a.C.)"]};
DIGS.portahalzi=["🏹","Hai liberato una punta di freccia di bronzo dalla porta di Halzi! Negli scavi del 1989-1990 frecce come questa furono trovate tra gli scheletri dei difensori di Ninive, caduti nel 612 a.C."];
DIFFS.festagiardino={t:"Trova le differenze: la festa nel giardino",a:["🌴","🍇","👑","🍷","🌿","🪕","🍇","🌴","🐦","🍷","🌿","👑","🍇","🪕","🌴","🐦"],d:[[3,"🥤"],[7,"🎄"],[10,"🌵"],[13,"🎸"]],ex:"Nel rilievo del giardino Assurbanipal e la regina Libbali-sharrat bevono sotto le viti, tra palme, uccelli e musici con arpe: niente bibite in lattina, abeti di Natale, cactus americani o chitarre elettriche!"};
PLACES.mappacaduta={t:"Metti al posto giusto: Assurbanipal e la caduta",rounds:[
 {n:"Al tempo di Assurbanipal",bg:["#efe6d8","#c7ab86"],s:[["📚","Ninive",22,72],["🌊","Til-Tuba, sul fiume Ulai",50,48],["🏛️","Tebe d'Egitto",78,24]],d:[["🐪",86,74]],
  f:[["🧱","La biblioteca del re",0],["⚔️","La sconfitta di Teumman",1],["🗿","Due obelischi portati via nel 663 a.C.",2]],
  ex:"A Ninive Assurbanipal raccolse la sua biblioteca; a Til-Tuba, sull'Ulai, fu sconfitto Teumman; da Tebe, saccheggiata nel 663 a.C., partirono due obelischi."},
 {n:"Al tempo di Naqia ed Esarhaddon",bg:["#ece4ee","#b9a3c0"],s:[["🌟","Babilonia",22,72],["📜","Kalhu",50,48],["🐊","Menfi",78,24]],d:[["⛵",14,20]],
  f:[["🔄","Il numero capovolto: da 70 a 11",0],["✋","Il grande giuramento del 672 a.C.",1],["🏃","Taharqa fugge nel 671 a.C.",2]],
  ex:"Esarhaddon ricostruì Babilonia spiegando che Marduk aveva capovolto il 70 in 11; a Kalhu fece giurare i grandi nel 672 a.C.; a Menfi sconfisse Taharqa nel 671 a.C."},
 {n:"La caduta",bg:["#e8e2dc","#a99c90"],s:[["🔥","Ninive",22,72],["🌙","Harran",50,48],["⚔️","Carchemish",78,24]],d:[["🏹",86,70]],
  f:[["🚪","I difensori della porta di Halzi",0],["👑","L'ultimo re viene proclamato",1],["🐎","Nabucodonosor batte gli Egizi",2]],
  ex:"Alla porta di Halzi, a Ninive, caddero i difensori nel 612 a.C.; a Harran, città del dio Sin, fu proclamato Assur-uballit II; a Carchemish nel 605 a.C. Nabucodonosor sconfisse gli Egizi."}
]};
MG.bibliotecaninive=["intruso"];MG.sardanapalo=["sort"];MG.cadutaninive=["order"];MG.portahalzi=["dig"];MG.festagiardino=["diff"];MG.mappacaduta=["place"];
Object.assign(UQ,{
 bibliotecaninive:[`Chi lesse per primo il racconto del diluvio sulle tavolette di Ninive, nel 1872?`,`George Smith`,[`Austen Henry Layard`,`Howard Carter`,`Max Mallowan`]],
 sardanapalo:[`Quale pittore dipinse «La morte di Sardanapalo» nel 1827?`,`Eugène Delacroix`,[`Leonardo da Vinci`,`Vincent van Gogh`,`Pablo Picasso`]],
 cadutaninive:[`In che anno cadde Ninive?`,`612 a.C.`,[`539 a.C.`,`701 a.C.`,`476 d.C.`]],
 portahalzi:[`Che cosa fu trovato tra gli scheletri della porta di Halzi?`,`Punte di freccia`,[`Monete d'oro`,`Tavolette`,`Gioielli`]],
 festagiardino:[`Come si chiama la regina della festa nel giardino?`,`Libbali-sharrat`,[`Naqia`,`Sammuramat`,`Nitocris`]],
 mappacaduta:[`In quale città fu proclamato re Assur-uballit II?`,`Harran`,[`Assur`,`Babilonia`,`Menfi`]]
});
