// ===== Oggetti della sala 5 dei Sumeri (la rinascita e la caduta di Ur) =====
Object.assign(INTRUSI,{
 lamentour:{t:"Scova l'intruso: la caduta di Ur",rounds:[
  [["Amorrei","Elamiti","Shimashki","Romani"],"I Romani vissero quasi duemila anni dopo: Amorrei, Elamiti e il regno di Shimashki premevano sui confini di Ur ai tempi di Ibbi-Sin."],
  [["Ningal","Nanna","Enlil","Zeus"],"Zeus è un dio greco: Ningal, Nanna ed Enlil sono gli dei che compaiono nel Lamento per Ur."],
  [["Ur","Isin","Larsa","Atene"],"Atene è in Grecia: Ur, Isin e Larsa erano le città che si contesero la Mesopotamia del sud dopo la caduta di Ur."],
  [["Lamento per Ur","Lamento per Sumer e Ur","Lamento per Nippur","Iliade"],"L'Iliade è un poema greco: gli altri sono lamenti sumerici per città distrutte."]]}
});
SORT.codiceurnammu={t:"Le leggi di Ur-Nammu: pena di morte o multa?",bins:["⚖️ Pena di morte","🪙 Multa in argento"],items:[["Omicidio",0],["Rapina",0],["Rompere un dente a un altro",1],["Tagliare il naso a un altro",1],["Falsa testimonianza",1],["Rompere un osso a un altro",1]]};
ORDERS.cilindrogudea={t:"Metti in ordine la storia dei cilindri di Gudea",items:["Gudea sogna un uomo enorme come il cielo","Va in barca dalla dea Nanshe","Nanshe spiega il sogno","Gudea purifica la città","Modella il primo mattone","Ningirsu entra nell'Eninnu"]};
DIGS.statuettacesto=["🧺","Hai liberato la statuetta di fondazione di Ur-Nammu: il re porta sulla testa il cesto con l'argilla per i mattoni!"];
DIFFS.statuagudea={t:"Trova le differenze: il tempio delle statue di Gudea",a:["🗿","🕯️","🏺","🗿","🌾","🕯️","🗿","🏺","🐍","🗿","🕯️","🌾","🏺","🗿","🐍","🕯️"],d:[[1,"💡"],[7,"🥤"],[8,"🐉"],[13,"🤖"]],ex:"Le statue di Gudea stavano nei templi, davanti agli dei, per pregare al posto suo giorno e notte. Erano di diorite nera, arrivata da Magan, e avevano un nome come le persone."};
PLACES.zigguratur={t:"Metti al posto giusto: Ur, dalla ziggurat alla caduta",rounds:[
 {n:"La ziggurat di Nanna",bg:["#f2e6d3","#cdae86"],s:[["🧱","Base: mattoni cotti e bitume",22,72],["🪜","Le tre grandi scale",50,48],["🌙","In cima: il tempio di Nanna",78,24]],d:[["🌴",88,72],["⭐",14,18]],
  f:[["🛡️","Il rivestimento che ripara dalla pioggia",0],["🚶","La processione che sale",1],["🙏","La casa del dio della luna",2]],
  ex:"Dentro la ziggurat c'erano mattoni crudi; fuori un rivestimento di mattoni cotti legati con il bitume, che la proteggeva dalla pioggia. Tre scale salivano alla prima terrazza; in cima c'era il tempio di Nanna, il dio della luna."},
 {n:"Il regno di Ur III",bg:["#e8eee4","#b8c8a8"],s:[["🌾","Province del centro",22,72],["🐑","Puzrish-Dagan, vicino a Nippur",50,48],["⛰️","Zone di confine verso i monti",78,24]],d:[["🌊",14,24]],
  f:[["🔄","Il bala, a turno ogni mese",0],["📋","Le tavolette degli animali",1],["🐂","La tassa in bestiame",2]],
  ex:"Le province del centro pagavano il bala, a rotazione; le zone di confine pagavano una tassa in bestiame; a Puzrish-Dagan, oggi Drehem, gli scribi registravano ogni animale che entrava e usciva."},
 {n:"La fine di Ur",bg:["#efe3dd","#c9a597"],s:[["🏜️","Dalle steppe a ovest",22,72],["🌾","A Isin, a nord di Ur",50,48],["🏔️","Dai monti dell'Iran, a est",78,24]],d:[["🔥",50,84]],
  f:[["⛺","I pastori amorrei",0],["👑","Ishbi-Erra con il grano",1],["⚔️","Kindattu e gli Elamiti",2]],
  ex:"Gli Amorrei premevano da ovest; a Isin Ishbi-Erra teneva il grano e si fece re; dai monti dell'Iran arrivarono Kindattu di Shimashki e gli Elamiti, che verso il 2004 a.C. presero Ur."}
]};
MG.lamentour=["intruso"];MG.codiceurnammu=["sort"];MG.cilindrogudea=["order"];MG.statuettacesto=["dig"];MG.statuagudea=["diff"];MG.zigguratur=["place"];
Object.assign(UQ,{
 lamentour:[`Chi piange per la sua città nel Lamento per Ur?`,`La dea Ningal`,[`Il re Gilgamesh`,`La dea Atena`,`Il re Sargon`]],
 codiceurnammu:[`Che cosa dice il prologo delle leggi di Ur-Nammu?`,`Che il debole non deve essere schiacciato dal forte`,[`Che il re è sempre il più ricco`,`Che le leggi valgono solo per i nobili`,`Che non servono tribunali`]],
 cilindrogudea:[`Quale tempio costruì Gudea dopo il sogno?`,`L'Eninnu, per il dio Ningirsu`,[`La ziggurat di Ur`,`Il Partenone`,`La piramide di Cheope`]],
 statuettacesto:[`Che cosa porta sulla testa Ur-Nammu nelle statuette di fondazione?`,`Un cesto per i mattoni`,[`Una corona d'alloro`,`Un elmo con le corna`,`Una brocca di vino`]],
 statuagudea:[`Di quale pietra sono molte statue di Gudea?`,`Di diorite nera`,[`Di marmo bianco`,`Di legno di cedro`,`Di oro massiccio`]],
 zigguratur:[`A quale dio era dedicata la ziggurat di Ur?`,`A Nanna, dio della luna`,[`A Marduk`,`A Ra`,`A Poseidone`]]
});
