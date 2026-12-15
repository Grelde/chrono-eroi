// ===== Oggetti della sala 3 dell'ala India dei Maurya (Ashoka e i messaggeri del dharma) =====
Object.assign(INTRUSI,{
 dharmaashoka:{t:"Scova l'intruso: Ashoka e il dharma",rounds:[
  [["Ashoka","Mahinda","Sanghamitta","Seleuco"],"Ashoka, Mahinda e Sanghamitta erano della stessa famiglia Maurya; Seleuco era il re greco che fece pace con Chandragupta."],
  [["Brahmi","Kharoshthi","Aramaico","Cuneiforme"],"Brahmi, kharoshthi e aramaico si trovano negli editti di Ashoka; il cuneiforme era la scrittura della Mesopotamia."],
  [["Sarnath","Lumbini","Bodh Gaya","Delfi"],"Sarnath, Lumbini e Bodh Gaya sono luoghi del Buddha visitati o onorati da Ashoka; Delfi era il santuario greco di Apollo."],
  [["Mihintale","Anuradhapura","Jambukola","Taxila"],"Mihintale, Anuradhapura e Jambukola sono luoghi di Lanka legati a Mahinda e Sanghamitta; Taxila è nel nord-ovest dell'India."]]}
});
SORT.editticronache={t:"Lo dicono gli editti o le cronache?",bins:["🪨 Editti di Ashoka","📜 Cronache di Lanka"],items:[["Centomila morti in Kalinga",0],["Restano solo due pavoni e un cervo",0],["Messaggeri presso cinque re greci",0],["Mahinda vola fino al monte Missaka",1],["L'indovinello del mango",1],["Sanghamitta spaventa i naga",1]]};
ORDERS.viaggiobodhi={t:"Metti in ordine: il viaggio del ramo sacro",items:["Il re di Lanka manda Arittha da Ashoka","Il ramo cade nel vaso d'oro a Bodh Gaya","Il ramo scende il Gange fino a Tamralipti","La nave sbarca a Jambukola","Il re Tissa entra in acqua ad accoglierlo","Il ramo è piantato nel parco Mahamegha"]};
DIGS.capitellosarnath=["🦁","Hai liberato il capitello dei leoni di Sarnath! Quattro leoni seduti schiena contro schiena stanno sopra una base con ruote, un elefante, un toro, un cavallo e un leone. Era in cima a una colonna di Ashoka; oggi è il simbolo dell'India e la sua ruota è sulla bandiera."];
DIFFS.alberobodhi={t:"Trova le differenze: l'albero di Anuradhapura",a:["🌳","🍃","🪷","🕯️","🌳","🍃","🪷","🕯️","🌳","🍃","🪷","🕯️","🌳","🍃","🪷","🕯️"],d:[[2,"🎈"],[7,"💡"],[9,"🍂"],[12,"🌴"]],ex:"Intorno al fico sacro i fedeli offrono fiori di loto e lumini: niente palloncini, lampadine elettriche, foglie d'autunno o palme da cocco al posto del fico."};
PLACES.mappamaurya3={t:"Metti al posto giusto: dal Kalinga a Lanka",rounds:[
 {n:"L'impero di Ashoka",bg:["#eee4cc","#b89a60"],s:[["🏔️","Kandahar",16,22],["🦁","Sarnath",54,38],["⚔️","Kalinga",76,66]],d:[["🐋",30,84]],
  f:[["📜","L'editto in greco e aramaico",0],["☸️","Il capitello dei leoni",1],["😢","La guerra del rimorso",2]],
  ex:"A Kandahar ci sono editti in greco e aramaico; a Sarnath il capitello dei leoni; in Kalinga, l'attuale Odisha, la guerra che fece pentire Ashoka."},
 {n:"I luoghi di Mahinda",bg:["#e6ecd4","#94a874"],s:[["🏛️","Vidisha",20,20],["⛰️","Mihintale",56,52],["🛕","Thuparama",82,76]],d:[["🐫",86,14]],
  f:[["👩","La madre Devi",0],["🥭","L'indovinello del mango",1],["🦴","La clavicola del Buddha",2]],
  ex:"Mahinda salutò la madre Devi a Vidisha, incontrò il re a Mihintale con l'indovinello del mango e vide costruire il Thuparama per la clavicola del Buddha."},
 {n:"Il viaggio di Sanghamitta",bg:["#e0e8f0","#8aa4b8"],s:[["🌳","Bodh Gaya",22,24],["⛵","Tamralipti",54,46],["🪷","Anuradhapura",80,76]],d:[["🏜️",12,80]],
  f:[["🏺","Il ramo nel vaso d'oro",0],["🌊","La partenza per mare",1],["🌕","La luna di Unduvap",2]],
  ex:"Il ramo fu preso a Bodh Gaya in un vaso d'oro, partì per mare da Tamralipti e fu piantato ad Anuradhapura, ricordato a Unduvap."}
]};
MG.dharmaashoka=["intruso"];MG.editticronache=["sort"];MG.viaggiobodhi=["order"];MG.capitellosarnath=["dig"];MG.alberobodhi=["diff"];MG.mappamaurya3=["place"];
Object.assign(UQ,{
 dharmaashoka:[`Come si chiama Ashoka nelle sue iscrizioni?`,`Devanampiya Piyadasi`,[`Amitrochates`,`Sandrocotto`,`Chandashoka`]],
 editticronache:[`Chi decifrò la scrittura brahmi nel 1837?`,`James Prinsep`,[`Champollion`,`Schwanbeck`,`Shamasastry`]],
 viaggiobodhi:[`In quale porto del nord di Lanka sbarcò il ramo?`,`Jambukola`,[`Tamralipti`,`Patala`,`Lothal`]],
 capitellosarnath:[`Che cosa c'è al centro della bandiera indiana?`,`La ruota del dharma`,[`Un leone`,`Un elefante`,`Un loto`]],
 alberobodhi:[`Come si chiama l'albero sacro di Anuradhapura?`,`Jaya Sri Maha Bodhi`,[`Ambasthala`,`Mahamegha`,`Thuparama`]],
 mappamaurya3:[`Come si chiama la luna piena di giugno che ricorda Mahinda?`,`Poson`,[`Unduvap`,`Vesak`,`Diwali`]]
});
