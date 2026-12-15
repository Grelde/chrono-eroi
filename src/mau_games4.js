// ===== Oggetti della sala 4 dell'ala India dei Maurya (I regni dopo i Maurya) =====
Object.assign(INTRUSI,{
 dopoimaurya:{t:"Scova l'intruso: i regni dopo i Maurya",rounds:[
  [["Pushyamitra","Agnimitra","Bhagabhadra","Ashoka"],"Pushyamitra, Agnimitra e Bhagabhadra erano re Shunga; Ashoka era un re Maurya."],
  [["Simuka","Kanha","Satakarni","Kharavela"],"Simuka, Kanha e Satakarni erano re Satavahana; Kharavela era re del Kalinga."],
  [["Hathigumpha","Rani Gumpha","Ganesha Gumpha","Pandavleni"],"Hathigumpha, Rani Gumpha e Ganesha Gumpha sono grotte di Udayagiri, nel Kalinga; Pandavleni sono grotte vicino a Nasik."],
  [["Bharhut","Sanchi","Amaravati","Delfi"],"Bharhut, Sanchi e Amaravati sono grandi stupa buddhisti dell'India; Delfi era un santuario greco."]]}
});
SORT.kalingaosatavahana={t:"Kalinga di Kharavela o Satavahana di Simuka?",bins:["🐘 Kalinga","⛵ Satavahana"],items:[["La grotta dell'elefante",0],["Il Jina riportato a casa",0],["La città arata con gli asini",0],["Il passo di Naneghat",1],["La regina Naganika",1],["Le monete con le navi",1]]};
ORDERS.annikharavela={t:"Metti in ordine: gli anni di Kharavela",items:["Ripara la capitale dopo la tempesta","Manda l'esercito a ovest senza curarsi di Satakarni","Porta in città il canale dei Nanda","Minaccia Rajagriha e il re yavana si ritira","Riporta il Jina di Kalinga dal Magadha","Fa scavare grotte per i monaci sul colle Kumari"]};
DIGS.colonnaeliodoro=["🗿","Hai liberato la colonna di Eliodoro! A Besnagar, vicino a Vidisha, un ambasciatore greco di Taxila la fece alzare per il re Shunga Bhagabhadra, intorno al 110 a.C. In cima c'era Garuda: Eliodoro si dichiarava devoto di Vasudeva, cioè Krishna."];
DIFFS.monetanave={t:"Trova le differenze: il porto dei Satavahana",a:["⛵","🌊","🪙","🐚","⛵","🌊","🪙","🐚","⛵","🌊","🪙","🐚","⛵","🌊","🪙","🐚"],d:[[0,"🛳️"],[6,"💳"],[11,"🦑"],[13,"🏄"]],ex:"Nei porti dei Satavahana c'erano navi a vela, monete di piombo e rame e conchiglie: niente navi a vapore, carte di credito, calamari giganti o surfisti."};
PLACES.mappamaurya4={t:"Metti al posto giusto: i regni dopo i Maurya",rounds:[
 {n:"Il regno degli Shunga",bg:["#eee4cc","#b89a60"],s:[["🏙️","Pataliputra",76,24],["🗿","Vidisha",34,56],["🏛️","Bharhut",58,46]],d:[["🐋",14,84]],
  f:[["⚔️","La rassegna dell'esercito",0],["🦅","La colonna di Eliodoro",1],["🚪","La porta del regno degli Shunga",2]],
  ex:"A Pataliputra Pushyamitra prese il trono durante la rassegna; a Vidisha Eliodoro alzò la sua colonna; a Bharhut una porta ricorda il regno degli Shunga."},
 {n:"Il Kalinga di Kharavela",bg:["#e6ecd4","#94a874"],s:[["🐘","Hathigumpha",72,30],["🌪️","Kalinganagari",54,58],["🫏","Pithunda",30,78]],d:[["🏔️",16,16]],
  f:[["📜","L'iscrizione anno per anno",0],["🧱","Le mura riparate",1],["🌾","L'aratro degli asini",2]],
  ex:"Sopra la grotta Hathigumpha c'è l'iscrizione di Kharavela; la capitale Kalinganagari fu riparata dopo la tempesta; Pithunda, a sud, fu arata con gli asini."},
 {n:"Il Deccan dei Satavahana",bg:["#e0e8f0","#8aa4b8"],s:[["⛰️","Naneghat",22,40],["🏛️","Pratishthana",52,52],["🕳️","Nasik",36,22]],d:[["🐫",84,16]],
  f:[["🪙","Il passo della moneta",0],["👑","La capitale sulla Godavari",1],["🧘","Le grotte di Pandavleni",2]],
  ex:"Naneghat era il passo della moneta tra costa e altopiano; Pratishthana, oggi Paithan, era una capitale sulla Godavari; a Nasik ci sono le grotte di Pandavleni."}
]};
MG.dopoimaurya=["intruso"];MG.kalingaosatavahana=["sort"];MG.annikharavela=["order"];MG.colonnaeliodoro=["dig"];MG.monetanave=["diff"];MG.mappamaurya4=["place"];
Object.assign(UQ,{
 dopoimaurya:[`Chi fu l'ultimo re Maurya?`,`Brihadratha`,[`Bindusara`,`Devabhuti`,`Susharman`]],
 kalingaosatavahana:[`Che cosa vuol dire Naneghat?`,`Passo della moneta`,[`Grotta dell'elefante`,`Grande vittoria`,`Via del sud`]],
 annikharavela:[`A quanti anni fu incoronato Kharavela?`,`Ventiquattro`,[`Quindici`,`Nove`,`Trentasei`]],
 colonnaeliodoro:[`Di quale re greco era ambasciatore Eliodoro?`,`Antialcida`,[`Menandro`,`Seleuco`,`Demetrio`]],
 monetanave:[`Quale re Satavahana sconfisse il saka Nahapana?`,`Gautamiputra Satakarni`,[`Simuka`,`Kanha`,`Hala`]],
 mappamaurya4:[`Come si chiama oggi Pratishthana?`,`Paithan`,[`Patna`,`Nasik`,`Vidisha`]]
});
