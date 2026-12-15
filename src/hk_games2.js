// ===== Oggetti della sala 2 dell'ala Hindu Kush (I re greci della Battriana) =====
Object.assign(INTRUSI,{
 grecibattriana:{t:"Scova l'intruso: i re greci della Battriana",rounds:[
  [["Diodoto","Eutidemo","Demetrio","Arsace"],"Diodoto, Eutidemo e Demetrio furono re greci della Battriana; Arsace fondò il regno dei Parti."],
  [["Teatro","Ginnasio","Heroon","Pagoda"],"Teatro, ginnasio e heroon c'erano ad Ai Khanum; la pagoda è un edificio dell'Asia orientale, più tardo."],
  [["Zeus col fulmine","Eracle con la clava","Apollo sull'omfalo","Lupa con i gemelli"],"Zeus, Eracle e Apollo compaiono sulle monete della Battriana; la lupa con i gemelli è un simbolo di Roma."],
  [["Polibio","Giustino","Strabone","Sima Qian"],"Polibio, Giustino e Strabone sono autori greci e romani che parlano della Battriana greca; Sima Qian era lo storico degli Han."]]}
});
SORT.diodotooeutidemo={t:"Diodoto o Eutidemo?",bins:["⚡ Diodoto","🏛️ Eutidemo"],items:[["Zeus che scaglia il fulmine",0],["Il titolo Soter",0],["Arsace scacciato",0],["Eracle con la clava",1],["L'assedio di Battra",1],["Il figlio Demetrio",1]]};
ORDERS.reibattriana={t:"Metti in ordine: i re greci della Battriana",items:["Si fonda Ai Khanum sull'Oxus","Diodoto si proclama re","Diodoto II si allea con Arsace","Eutidemo prende il potere","Antioco III assedia Battra","I nomadi saccheggiano Ai Khanum"]};
DIGS.tetradrammaeutidemo=["🪙","Hai liberato una tetradracma di Eutidemo! Pesa circa 16 grammi d'argento: su un lato il ritratto del re, sull'altro Eracle seduto su una roccia con la clava e la scritta «del re Eutidemo». I suoi ritratti vanno da giovane ad anziano: forse il re invecchia, forse cambia lo stile."];
DIFFS.teatroaikhanum={t:"Trova le differenze: una giornata ad Ai Khanum",a:["🎭","🏛️","📜","🏺","🎭","🏛️","📜","🏺","🎭","🏛️","📜","🏺","🎭","🏛️","📜","🏺"],d:[[1,"🏰"],[6,"💻"],[9,"🗽"],[15,"📱"]],ex:"Ad Ai Khanum c'erano teatro, colonne corinzie, papiri e vasi del tesoro: niente castelli medievali, computer, Statua della Libertà o telefoni."};
PLACES.mappahindukush2={t:"Metti al posto giusto: i re greci della Battriana",rounds:[
 {n:"Il regno di Diodoto",bg:["#e8e4d4","#a8a07a"],s:[["🏛️","Battra",42,52],["🌙","Ai Khanum",64,30],["🐎","Partia",14,44]],d:[["🐘",86,86]],
  f:[["👑","La capitale",0],["📜","La città delle massime",1],["🏹","Il regno di Arsace",2]],
  ex:"Battra, oggi Balkh, era la capitale; Ai Khanum sorgeva dove il Kokcha incontra l'Oxus; a ovest Arsace fondò il regno dei Parti."},
 {n:"La guerra di Antioco III",bg:["#ece6cc","#b8a870"],s:[["💧","Fiume Ario",18,58],["🛡️","Battra",46,48],["🐘","Verso l'India",76,78]],d:[["⛵",88,14]],
  f:[["⚔️","La battaglia del 208 a.C.",0],["🏰","Due o tre anni di assedio",1],["🤝","La strada dopo la pace",2]],
  ex:"Sull'Ario, oggi Hari Rud, Antioco III vinse Eutidemo; poi assediò Battra; fatta la pace, proseguì verso l'Hindu Kush e l'India."},
 {n:"Ai Khanum",bg:["#e4e8dc","#90a080"],s:[["🎭","Teatro",30,30],["📜","Recinto di Kineas",56,50],["👑","Palazzo",66,72]],d:[["🗽",12,86]],
  f:[["👏","Cinque o seimila spettatori",0],["🪨","La stele delle massime",1],["🏺","Il tesoro con le etichette",2]],
  ex:"Il teatro era scavato nella collina; nel recinto di Kineas Clearco pose le massime di Delfi; nel palazzo c'era il tesoro con i vasi etichettati."}
]};
MG.grecibattriana=["intruso"];MG.diodotooeutidemo=["sort"];MG.reibattriana=["order"];MG.tetradrammaeutidemo=["dig"];MG.teatroaikhanum=["diff"];MG.mappahindukush2=["place"];
Object.assign(UQ,{
 grecibattriana:[`Che cosa vuol dire il nome Diodoto?`,`Dono di Zeus`,[`Figlio del sole`,`Re dei re`,`Signore dei fiumi`]],
 diodotooeutidemo:[`Da quale città veniva Eutidemo, secondo Polibio?`,`Magnesia`,[`Battra`,`Soli`,`Susa`]],
 reibattriana:[`In che anno fu la battaglia dell'Ario?`,`208 a.C.`,[`323 a.C.`,`145 a.C.`,`250 a.C.`]],
 tetradrammaeutidemo:[`Quale eroe c'è sulle monete di Eutidemo?`,`Eracle`,[`Achille`,`Perseo`,`Ulisse`]],
 teatroaikhanum:[`Che cosa vuol dire Ai Khanum?`,`Signora Luna`,[`Città del Sole`,`Grande Re`,`Fiume d'oro`]],
 mappahindukush2:[`Come si chiama oggi Battra?`,`Balkh`,[`Kabul`,`Herat`,`Samarcanda`]]
});
