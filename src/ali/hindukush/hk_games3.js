// ===== Oggetti della sala 3 dell'ala Hindu Kush (I re indo-greci) =====
Object.assign(INTRUSI,{
 reiindogreci:{t:"Scova l'intruso: i re indo-greci",rounds:[
  [["Menandro","Eucratide","Stratone","Mitridate"],"Menandro, Eucratide e Stratone erano re greci; Mitridate I era il re dei Parti."],
  [["Carro","Lampada","Leone in gabbia","Cavallo di legno"],"Carro, lampada e leone in gabbia sono similitudini delle Domande di Milinda; il cavallo di legno è quello di Troia."],
  [["Atena col fulmine","Dioscuri al galoppo","Ruota a otto raggi","Lupa con i gemelli"],"Atena, i Dioscuri e la ruota compaiono sulle monete di Menandro ed Eucratide; la lupa è un simbolo di Roma."],
  [["Sagala","Kapisa","Taxila","Cartagine"],"Sagala, Kapisa e Taxila erano città dei re greci in India e ai piedi dell'Hindu Kush; Cartagine era in Africa."]]}
});
SORT.menandrooeucratide={t:"Menandro o Eucratide?",bins:["🦉 Menandro","🐎 Eucratide"],items:[["Atena Alkidemos sulle monete",0],["Il dialogo con Nagasena",0],["La capitale Sagala",0],["I Dioscuri al galoppo",1],["La moneta da 20 stateri",1],["Il titolo di Grande Re",1]]};
ORDERS.carrodinagasena={t:"Metti in ordine: il dialogo del carro",items:["Il re arriva su un carro","Nagasena chiede: il timone è il carro?","Il re risponde no a ogni parte","«Carro» sembra solo un suono vuoto","Il re: è il nome di tutte le parti insieme","Anche Nagasena è solo un nome"]};
DIGS.ventistateri=["🪙","Hai liberato la moneta da venti stateri di Eucratide! Pesa 169,2 grammi d'oro e misura 58 millimetri: è la moneta d'oro più grande dell'antichità. Su un lato il re con l'elmo, sull'altro i Dioscuri al galoppo. Fu trovata a Bukhara e oggi è a Parigi."];
DIFFS.monetabilingue={t:"Trova le differenze: monete in due lingue",a:["🦉","⚡","🛡️","📜","🦉","⚡","🛡️","📜","🦉","⚡","🛡️","📜","🦉","⚡","🛡️","📜"],d:[[3,"💵"],[4,"🦆"],[10,"🎮"],[13,"🔋"]],ex:"Sulle monete di Menandro c'erano Atena con lo scudo e il fulmine e scritte in greco e kharoshthi: niente banconote, papere, videogiochi o batterie."};
PLACES.mappahindukush3={t:"Metti al posto giusto: i re indo-greci",rounds:[
 {n:"Il regno di Menandro",bg:["#e8e4d4","#a8a07a"],s:[["🏔️","Alessandria del Caucaso",22,30],["🏛️","Sagala",70,58],["⚱️","Bajaur",42,36]],d:[["⛵",88,88]],
  f:[["🏡","Vicino al villaggio di Kalasi",0],["👑","La capitale del re",1],["📜","L'unica iscrizione del re",2]],
  ex:"Menandro nacque forse a Kalasi vicino ad Alessandria del Caucaso; la sua capitale era Sagala, forse Sialkot; a Bajaur fu trovato il reliquiario con il suo nome."},
 {n:"Le guerre di Eucratide",bg:["#ece6cc","#b8a870"],s:[["🐘","Kapisa",30,44],["💧","Jhelum",66,52],["🏹","Aria (Herat)",10,30]],d:[["🗽",88,14]],
  f:[["🪙","La moneta con Zeus e l'elefante",0],["⚔️","Il limite delle conquiste, forse",1],["🐎","La provincia presa dai Parti",2]],
  ex:"A Kapisa Eucratide coniò la moneta con Zeus e l'elefante; forse arrivò al Jhelum; a ovest perse l'Aria contro i Parti di Mitridate."},
 {n:"Dove viaggiò la memoria",bg:["#e4e8dc","#90a080"],s:[["🏯","Pataliputra",86,62],["💎","Bangkok",90,90],["🏛️","Parigi",6,10]],d:[["🗿",40,86]],
  f:[["🧘","I maestri di Nagasena",0],["🟢","Il Buddha di smeraldo",1],["🪙","La moneta da 20 stateri",2]],
  ex:"A Pataliputra viveva Dhammarakkhita, maestro di Nagasena secondo il libro; a Bangkok è venerato il Buddha di smeraldo della leggenda; a Parigi è la moneta da 20 stateri."}
]};
MG.reiindogreci=["intruso"];MG.menandrooeucratide=["sort"];MG.carrodinagasena=["order"];MG.ventistateri=["dig"];MG.monetabilingue=["diff"];MG.mappahindukush3=["place"];
Object.assign(UQ,{
 reiindogreci:[`Come chiamano Menandro i testi buddhisti?`,`Milinda`,[`Mahinda`,`Minadra`,`Malinda`]],
 menandrooeucratide:[`Chi racconta che Eucratide fu ucciso dal figlio?`,`Giustino`,[`Plutarco`,`Strabone`,`Polibio`]],
 carrodinagasena:[`Quale insegnamento spiega il carro di Nagasena?`,`Il non-sé`,[`Il sé eterno`,`La guerra giusta`,`Il destino`]],
 ventistateri:[`Dove si trova oggi la moneta da venti stateri?`,`A Parigi`,[`A Bukhara`,`A Kabul`,`A Londra`]],
 monetabilingue:[`Con quale alfabeto è scritta la lingua indiana sulle monete di Menandro?`,`Kharoshthi`,[`Brahmi`,`Greco`,`Latino`]],
 mappahindukush3:[`Quale città di oggi identificano molti con Sagala?`,`Sialkot`,[`Kabul`,`Herat`,`Patna`]]
});
