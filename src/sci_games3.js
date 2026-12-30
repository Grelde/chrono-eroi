// ===== Oggetti della sala 3 dell'ala Sciti (Pazyryk e l'Altai) =====
Object.assign(INTRUSI,{
 vetrinapazyryk:{t:"Scova l'intruso: nomadi dell'Altai",rounds:[
  [["Feltro","Tappeto","Maschera di cervo","Papiro"],"Feltro, tappeto e maschera di cervo vengono dai kurgan dell'Altai; il papiro è egizio."],
  [["Pazyryk","Ukok","Arzhan","Olbia"],"Pazyryk, Ukok e Arzhan sono siti dei nomadi dell'Asia centrale; Olbia è una città greca sul Mar Nero."],
  [["Cervo","Grifone","Cavallo","Elefante"],"Cervo, grifone e cavallo compaiono nell'arte dell'Altai; l'elefante no."],
  [["Rudenko","Polosmak","Gryaznov","Mozolevskij"],"Rudenko, Polosmak e Gryaznov hanno scavato in Altai; Mozolevskij scavò in Ucraina."]]}
});
SORT.feltrovestiti={t:"Lana e feltro o seta importata?",bins:["🧶 Lana e feltro","🧵 Seta importata"],items:[["Gonna rossa a strisce",0],["Stivali di feltro bianco",0],["Camicia gialla di tussah",1],["Coperta da sella",0],["Stoffa che arriva dalla Cina",1],["Cappello alto di feltro",0]]};
ORDERS.scavoghiaccio={t:"Metti in ordine: scavare una tomba di ghiaccio",items:["Si individua il kurgan","Si tolgono le pietre","Si scioglie il ghiaccio con acqua calda","Si disegna e si fotografa ogni oggetto","Gli oggetti partono per Leningrado","Si pubblicano i risultati"]};
DIGS.scavoukok=["🥇","Hai trovato la Principessa di Ukok! Nell'estate del 1993, sull'altopiano di Ukok, l'archeologa Natalia Polosmak aprì un kurgan e trovò una camera di larice piena di ghiaccio. Dentro riposava una donna di venti-trent'anni con una camicia di seta gialla, una gonna rossa, stivali di feltro bianco, un copricapo altissimo e tatuaggi di cervi. Vicino a lei c'erano sei cavalli. Dal 2012 è nel museo di Gorno-Altaisk."];
DIFFS.bottegafeltro={t:"Trova le differenze: la tenda dei nomadi",a:["🐎","🧶","🔥","🥛","🐎","🧶","🔥","🥛","🐎","🧶","🔥","🥛","🐎","🧶","🔥","🥛"],d:[[2,"🔌"],[7,"📱"],[10,"🖥️"],[13,"🚗"]],ex:"Nella tenda di un nomade c'erano cavalli, lana, fuoco e latte: niente prese elettriche, telefoni, computer o automobili."};
PLACES.mappaaltai={t:"Metti al posto giusto: l'Altai dei nomadi",rounds:[
 {n:"Le tombe",bg:["#e3e8d6","#7a8a6a"],s:[["🦌","Arzhan",70,26],["🐎","Pazyryk",46,52],["❄️","Ukok",28,80]],d:[["🎡",86,84]],
  f:[["🏺","Il kurgan più antico, in Tuva (VIII-VII secolo a.C.)",0],["🧶","La valle dei grandi kurgan di Rudenko, con il tappeto",1],["👸","L'altopiano della Principessa, a sud, sul confine",2]],
  ex:"Arzhan è in Tuva, a nord-est; Pazyryk è nel cuore dell'Altai; Ukok è l'altopiano meridionale, vicino ai confini con Kazakistan, Cina e Mongolia."},
 {n:"I paesi dell'Altai",bg:["#e8e3cf","#8a7a4a"],s:[["🇷🇺","Russia",50,22],["🇰🇿","Kazakistan",14,60],["🇲🇳","Mongolia",84,58]],d:[["🎢",50,88]],
  f:[["❄️","Il paese a nord, con la Siberia",0],["🐎","Il paese a ovest, con le grandi steppe",1],["🏔️","Il paese a est, dei cavalieri",2]],
  ex:"L'Altai si trova dove si incontrano Russia (a nord), Kazakistan (a ovest) e Mongolia (a est); a sud c'è anche la Cina."},
 {n:"Il viaggio dei reperti",bg:["#e6dccb","#6f5a3a"],s:[["🏛️","Leningrado",14,24],["🔬","Novosibirsk",56,42],["🏔️","Gorno-Altaisk",70,76]],d:[["🎠",86,18]],
  f:[["🖼️","Dove andarono i reperti di Rudenko, oggi San Pietroburgo",0],["🔬","Dove rimase la Principessa fino al 2012",1],["🏠","Dove la Principessa è tornata, nell'Altai",2]],
  ex:"San Pietroburgo (Leningrado) è a ovest; Novosibirsk è in Siberia; Gorno-Altaisk è la città dell'Altai, più a sud-est."}
]};
MG.vetrinapazyryk=["intruso"];MG.feltrovestiti=["sort"];MG.scavoghiaccio=["order"];MG.scavoukok=["dig"];MG.bottegafeltro=["diff"];MG.mappaaltai=["place"];
Object.assign(UQ,{
 vetrinapazyryk:[`Quale animale è il simbolo più diffuso nell'arte dei nomadi dell'Altai?`,`Il cervo`,[`Il leone`,`L'elefante`,`Il gatto`]],
 feltrovestiti:[`Da dove venivano le stoffe di seta ricamata trovate a Pazyryk?`,`Dalla Cina`,[`Dall'Egitto`,`Da Roma`,`Dal Messico`]],
 scavoghiaccio:[`Con che cosa si scioglieva il ghiaccio nei kurgan?`,`Con acqua calda e vapore`,[`Con il fuoco`,`Con il sale`,`Con le ruspe`]],
 scavoukok:[`In che anno fu trovata la Principessa di Ukok?`,`1993`,[`1949`,`1971`,`2012`]],
 bottegafeltro:[`Come si fa il feltro?`,`Si calpestano fibre di lana bagnate`,[`Si fondono metalli`,`Si cuoce l'argilla`,`Si taglia il legno`]],
 mappaaltai:[`In quale città dell'Altai è tornata la Principessa di Ukok nel 2012?`,`Gorno-Altaisk`,[`Novosibirsk`,`Mosca`,`Kiev`]]
});
