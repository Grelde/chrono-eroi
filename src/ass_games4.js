// ===== Oggetti della sala 4 degli Assiri (palazzi e re) =====
Object.assign(INTRUSI,{
 letterenimrud:{t:"Scova l'intruso: l'impero di Tiglat-Pileser III",rounds:[
  [["Province più piccole","Esercito permanente","Stazioni di posta","Monete d'oro"],"Le prime monete arriveranno un secolo dopo, in Lidia: province, esercito permanente e posta del re sono le riforme di Tiglat-Pileser III."],
  [["Arpad","Damasco","Tushpa","Atene"],"Arpad e Damasco caddero, Tushpa fu assediata; Atene era lontanissima e fuori dai suoi orizzonti."],
  [["Pulu","Pul","Tiglat-Pileser","Sargon"],"Pulu (lista di Babilonia), Pul (Bibbia) e Tiglat-Pileser sono lo stesso re; Sargon II è un altro re, venuto dopo."],
  [["Tasse","Cavalli","Nemici avvistati","Partite di calcio"],"Le lettere di Nimrud parlano di tasse, cavalli inviati e nemici avvistati: di calcio, ovviamente, no."]]}
});
SORT.lamassukhorsabad={t:"Sargon II o Sennacherib?",bins:["🐂 Sargon II","🏛️ Sennacherib"],items:[["Fonda Dur-Sharrukin",0],["Scrive una lettera al dio Assur",0],["Muore in battaglia nel Tabal",0],["Il palazzo senza rivali di Ninive",1],["L'acquedotto di Jerwan",1],["Ezechia «come un uccello in gabbia»",1]]};
ORDERS.rilievilachish={t:"Metti in ordine l'assedio di Lachish",items:["Ezechia smette di pagare il tributo","L'esercito assiro arriva a Lachish","I soldati costruiscono la rampa","Gli arieti salgono fino alle mura","La città cade e gli abitanti partono","Sennacherib fa scolpire la sala a Ninive"]};
DIGS.prismataylor=["🔷","Hai liberato un prisma d'argilla a sei facce di Sennacherib! Il più famoso, il prisma di Taylor, fu comprato a Baghdad nel 1830 e racconta otto campagne, compresa quella contro Ezechia."];
DIFFS.duescribi={t:"Trova le differenze: i due scribi contano il bottino",a:["✍️","🧱","📜","🐑","🐫","✍️","📜","🧱","🐐","🏺","✍️","🐑","🧱","📜","🐫","🏺"],d:[[2,"📱"],[5,"🖊️"],[9,"🎁"],[14,"🚗"]],ex:"Nei rilievi di Tiglat-Pileser III due scribi contano il bottino: uno scrive in cuneiforme con lo stilo sull'argilla, l'altro in aramaico su un rotolo di pelle. L'aramaico, con 22 lettere, diventò la lingua comune dell'impero."};
PLACES.mappapalazzi={t:"Metti al posto giusto: palazzi e re",rounds:[
 {n:"Al tempo di Tiglat-Pileser III",bg:["#f1e7d6","#cbb08a"],s:[["🏔️","Tushpa, sul lago di Van",22,72],["🏰","Damasco",50,48],["🌟","Babilonia",78,24]],d:[["🐪",86,74]],
  f:[["🗿","L'immagine del re davanti alla rocca",0],["🌳","La città cade nel 732 a.C.",1],["🤝","La mano di Marduk presa nel 729 a.C.",2]],
  ex:"Davanti a Tushpa Tiglat-Pileser III lasciò la sua immagine; Damasco cadde nel 732 a.C.; a Babilonia prese la mano di Marduk e divenne re con il nome di Pulu."},
 {n:"Al tempo di Sargon II",bg:["#ece6e0","#bda998"],s:[["🐂","Dur-Sharrukin",22,72],["⛰️","Musasir, nelle montagne",50,48],["🏝️","Kition, a Cipro",78,24]],d:[["🛶",12,22]],
  f:[["🚪","Sette porte e tori alati",0],["🛡️","Il tesoro del dio Haldi",1],["🪨","La stele di pietra nera",2]],
  ex:"Dur-Sharrukin aveva sette porte e lamassu giganti; a Musasir Sargon prese il tesoro di Haldi; a Kition, a Cipro, pose una stele nel 707 a.C."},
 {n:"Al tempo di Sennacherib",bg:["#e3ebe9","#9fb8b2"],s:[["🏛️","Ninive",22,72],["🌉","Jerwan",50,48],["🏹","Lachish, in Giuda",78,24]],d:[["⛵",14,20]],
  f:[["👑","Il palazzo senza rivali",0],["💧","L'acquedotto di due milioni di blocchi",1],["🪜","La rampa d'assedio più antica",2]],
  ex:"A Ninive Sennacherib costruì il palazzo senza rivali; a Jerwan l'acquedotto portava l'acqua dalle montagne; a Lachish è stata ritrovata la sua rampa d'assedio."}
]};
MG.letterenimrud=["intruso"];MG.lamassukhorsabad=["sort"];MG.rilievilachish=["order"];MG.prismataylor=["dig"];MG.duescribi=["diff"];MG.mappapalazzi=["place"];
Object.assign(UQ,{
 letterenimrud:[`Chi trovò le lettere di Nimrud nel 1952?`,`Max Mallowan`,[`Austen Henry Layard`,`Paul-Émile Botta`,`Walter Andrae`]],
 lamassukhorsabad:[`Quante zampe hanno i lamassu di Khorsabad?`,`Cinque`,[`Quattro`,`Sei`,`Otto`]],
 rilievilachish:[`In quale città Sennacherib fece scolpire la sala di Lachish?`,`Ninive`,[`Babilonia`,`Gerusalemme`,`Kalhu`]],
 prismataylor:[`Quante facce ha il prisma di Taylor?`,`Sei`,[`Tre`,`Otto`,`Una`]],
 duescribi:[`Quante lettere ha l'alfabeto aramaico?`,`22`,[`300`,`5`,`100`]],
 mappapalazzi:[`Come si chiamava la città fondata da Sargon II?`,`Dur-Sharrukin`,[`Kar-Tukulti-Ninurta`,`Kalhu`,`Tushpa`]]
});
