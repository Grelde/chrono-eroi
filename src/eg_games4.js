// ===== Oggetti della sala 4 dell'Egitto (Ramses e gli artigiani) =====
Object.assign(INTRUSI,{
 ostrakon:{t:"Scova l'intruso: il villaggio degli operai",rounds:[
  [["Scalpello di rame","Mazzuolo di legno","Lampada a olio","Martello pneumatico"],"Il martello pneumatico è un attrezzo moderno: gli operai scavavano con scalpelli di rame e mazzuoli di legno, alla luce di lampade a olio."],
  [["Fare la birra","Puntura di scorpione","Imbalsamare il fratello","Partita di calcio"],"Il calcio fu inventato migliaia di anni dopo: nel registro delle assenze ci sono la birra, gli scorpioni e i lutti."],
  [["Ocra rossa","Nero di fuliggine","Blu egizio","Vernice spray"],"La vernice spray è moderna: i pittori usavano ocra, nero di fuliggine e il blu egizio, un colore artificiale fatto con sabbia, rame e natron."],
  [["Meretseger","Amenhotep I","Ahmose-Nefertari","Giove"],"Giove è un dio romano: Meretseger, Amenhotep I e Ahmose-Nefertari erano i protettori degli operai di Deir el-Medina."]]}
});
DIFFS.qadesh={t:"Trova le differenze: la battaglia di Qadesh",a:["🏹","🐎","🛡️","🏹","🐎","⛺","🗡️","🐎","🌊","🐎","🏹","🛡️","🗡️","⛺","🐎","🌴"],d:[[1,"🐫"],[5,"🏰"],[8,"🐊"],[15,"🌵"]],ex:"Nelle scene di Qadesh si vedono i carri egizi e ittiti trainati dai cavalli, gli arcieri, gli scudi, il campo egizio con le tende e il fiume Oronte in cui cadono i nemici."};
PLACES.deirmedina={t:"Metti al posto giusto: operai, tombe e templi",rounds:[
 {n:"Una casa di Deir el-Medina",bg:["#f3e6cc","#d2b98d"],s:[["🪔","Prima stanza con l'altare",16,58],["🪵","Stanza principale con la colonna",50,40],["🔥","Cucina sul retro",84,58]],d:[["🧱",4,22],["🧱",96,22],["🌙",50,10]],
  f:[["🙏","Le offerte agli antenati",0],["🪑","La panca per gli ospiti",1],["🍞","La macina e il forno",2]],
  ex:"Nella prima stanza c'era un piccolo altare per gli antenati e la protezione delle nascite; nella stanza principale, la più alta, la colonna e la panca per gli ospiti; sul retro la cucina all'aperto con il forno e la macina."},
 {n:"Al lavoro in una tomba reale",bg:["#ece0c8","#b9a17a"],s:[["🕳️","Fondo: roccia da scavare",84,58],["🧱","Pareti appena scavate",50,58],["⬜","Pareti già lisce",16,58]],d:[["🪔",30,22],["🪔",70,22],["🧺",50,88]],
  f:[["⛏️","I tagliapietre",0],["🪣","Gli stuccatori con il gesso",1],["🖌️","I disegnatori con il colore rosso",2]],
  ex:"I tagliapietre avanzavano in fondo al corridoio; dietro di loro gli stuccatori lisciavano le pareti con il gesso; sulle pareti già lisce i disegnatori tracciavano la griglia e le figure in rosso."},
 {n:"Il tempio grande di Abu Simbel",bg:["#f6e3c0","#d6a86a"],s:[["🏔️","Facciata nella montagna",16,58],["🌗","Sala con i pilastri",50,58],["🌑","Santuario in fondo",84,40]],d:[["🌊",4,88],["🌴",96,22],["🌅",50,10]],
  f:[["🪨","I quattro colossi seduti di Ramses",0],["🧍","Ramses come Osiride sui pilastri",1],["☀️","Il sole del 22 febbraio sulle statue",2]],
  ex:"Sulla facciata scavata nella montagna siedono quattro colossi di Ramses alti circa 20 metri; nella prima sala i pilastri mostrano il re come Osiride; due volte l'anno il sole arriva fino al santuario e illumina le statue, tranne quella di Ptah."}
]};
ORDERS.abbott={t:"Dal furto al processo",items:["Amenpanefer scava un tunnel nella piramide","I ladri dividono l'oro in otto parti","Paser accusa Pauraa davanti al visir","La commissione ispeziona dieci tombe reali","Gli operai festeggiano davanti alla casa di Paser","I ladri vengono arrestati e confessano","Il tribunale del visir li condanna"]};
MG.ostrakon=["intruso"];MG.qadesh=["diff"];MG.deirmedina=["place"];MG.abbott=["order"];
Object.assign(UQ,{
 ostrakon:[`Su che cosa scrivevano i loro appunti gli operai di Deir el-Medina?`,`Su schegge di calcare e cocci, gli ostraca`,[`Su fogli di carta`,`Su tavolette di cera`,`Sul vetro`]],
 qadesh:[`Contro chi combatté Ramses II a Qadesh?`,`Contro gli Ittiti`,[`Contro i Romani`,`Contro gli Hyksos`,`Contro i Persiani`]],
 deirmedina:[`Che lavoro facevano gli abitanti di Deir el-Medina?`,`Scavavano e decoravano le tombe dei re`,[`Costruivano navi`,`Facevano i soldati`,`Pescavano nel mare`]],
 abbott:[`Chi accusò il sindaco Pauraa di non sorvegliare le tombe?`,`Paser, il sindaco di Tebe est`,[`Ramses II`,`Il re ittita`,`Howard Carter`]]
});
