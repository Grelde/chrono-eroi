// ===== Oggetti della sala 3 dell'ala Persiani (Persepoli) =====
Object.assign(INTRUSI,{
 vetrinapersepoli:{t:"Scova l'intruso: Persepoli",rounds:[
  [["Apadana","Tachara","Hadish","Colosseo"],"Apadana, Tachara e Hadish sono edifici di Persepoli; il Colosseo è a Roma."],
  [["Lamasso","Capitello a doppio toro","Grifone","Gufo di Atena"],"Lamassu, capitelli con i tori e grifoni decorano Persepoli; il gufo era il simbolo di Atena ad Atene."],
  [["Irdabama","Parnakka","Artistone","Penelope"],"Irdabama, Parnakka e Artistone compaiono nelle tavolette di Persepoli; Penelope è un personaggio dell'Odissea."],
  [["Herzfeld","Schmidt","Krefter","Champollion"],"Herzfeld, Schmidt e Krefter lavorarono agli scavi di Persepoli; Champollion decifrò i geroglifici egizi."]]}
});
SORT.muraotesoro={t:"Quale archivio: fortificazione o tesoro?",bins:["🧱 Fortificazione","💰 Tesoro"],items:[["Trovate nelle mura nel marzo 1933",0],["Vanno circa dal 509 al 494 a.C.",0],["Parlano di Irdabama e dei suoi 480 lavoratori",0],["Vanno circa dal 492 al 458 a.C.",1],["Una parte della paga è in argento",1],["Trovate negli scavi di Erich Schmidt",1]]};
ORDERS.storiapersepoli={t:"Metti in ordine: la storia di Persepoli",items:["Dario comincia la terrazza","Serse costruisce la Porta di tutte le nazioni","Artaserse I finisce la sala delle cento colonne","Alessandro incendia i palazzi","Herzfeld trova le tavolette nelle mura","Persepoli diventa patrimonio UNESCO"]};
DIGS.lamineapadana=["📜","Hai trovato una lamina di fondazione! Nel settembre 1933 Ernst Herzfeld trovò sotto gli angoli dell'Apadana due scatole di pietra, ognuna con una lamina d'oro e una d'argento. Dario vi fece scrivere, in persiano antico, elamico e babilonese, che il suo regno andava dagli Sciti oltre la Sogdiana fino a Kush, e dall'India fino a Sardi. Sotto le scatole c'erano monete d'oro lidie e monete d'argento greche."];
DIFFS.scalaapadana={t:"Trova le differenze: la scala dei popoli",a:["🐫","🏺","🐂","🦁","🐫","🏺","🐂","🦁","🐫","🏺","🐂","🦁","🐫","🏺","🐂","🦁"],d:[[2,"🚜"],[7,"🐼"],[9,"🎁"],[12,"🛵"]],ex:"Sulla scala dell'Apadana i popoli portano cammelli, vasi, tori e leoncini: niente trattori, panda, pacchi regalo moderni o motorini."};
PLACES.mappapersepoli1={t:"Metti al posto giusto: Persepoli",rounds:[
 {n:"Sulla terrazza",bg:["#ece4d0","#9a7b55"],s:[["🐂","Porta di tutte le nazioni",22,20],["🏛️","Apadana",40,44],["💰","Tesoro",76,78]],d:[["⛲",14,84]],
  f:[["🚪","L'ingresso voluto da Serse, a nord-ovest",0],["👑","La sala delle udienze con 72 colonne",1],["🪙","Il magazzino delle ricchezze, a sud-est",2]],
  ex:"Si entrava dalla Porta di tutte le nazioni a nord-ovest; l'Apadana era vicino all'ingresso; il tesoro stava nell'angolo sud-est."},
 {n:"Il Fars",bg:["#e3e8d6","#6f8a5a"],s:[["🌳","Pasargade",36,18],["🏛️","Persepoli",54,46],["🏙️","Shiraz",44,80]],d:[["🌋",84,20]],
  f:[["👑","La capitale-giardino di Ciro",0],["🪨","La terrazza di Dario",1],["🍇","La città dove lavoravano i 480 di Irdabama",2]],
  ex:"Pasargade è più a nord, Persepoli al centro e Shiraz circa 60 km a sud-ovest di Persepoli."},
 {n:"La vita di Herzfeld",bg:["#e8dccb","#7a5a3a"],s:[["🏠","Celle",40,24],["🕌","Teheran",76,52],["🎓","Princeton",14,46]],d:[["🗻",60,84]],
  f:[["👶","Dove nacque nel 1879",0],["🏛️","Dove visse dal 1925 al 1934",1],["📚","Dove lavorò in esilio dal 1936",2]],
  ex:"Herzfeld nacque a Celle in Germania, visse a Teheran mentre scavava in Iran e, cacciato dai nazisti, lavorò a Princeton negli Stati Uniti."}
]};
MG.vetrinapersepoli=["intruso"];MG.muraotesoro=["sort"];MG.storiapersepoli=["order"];MG.lamineapadana=["dig"];MG.scalaapadana=["diff"];MG.mappapersepoli1=["place"];
Object.assign(UQ,{
 vetrinapersepoli:[`Quante colonne aveva l'Apadana?`,`72`,[`100`,`12`,`7`]],
 muraotesoro:[`In che anno furono trovate le tavolette della fortificazione?`,`1933`,[`1905`,`1979`,`1869`]],
 storiapersepoli:[`In che anno Alessandro incendiò Persepoli?`,`330 a.C.`,[`480 a.C.`,`518 a.C.`,`44 a.C.`]],
 lamineapadana:[`In quante lingue è scritta la lamina di Dario?`,`Tre`,[`Una`,`Due`,`Cinque`]],
 scalaapadana:[`Quante delegazioni si contano di solito sulla scala orientale dell'Apadana?`,`23`,[`3`,`72`,`100`]],
 mappapersepoli1:[`Chi costruì la Porta di tutte le nazioni?`,`Serse`,[`Ciro`,`Dario`,`Alessandro`]]
});
