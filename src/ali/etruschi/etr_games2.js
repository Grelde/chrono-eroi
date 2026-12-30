// ===== Oggetti della sala 2 dell'ala Etruschi (Città e commerci) =====
Object.assign(INTRUSI,{
 vetrinacommerci:{t:"Scova l'intruso: città e commerci",rounds:[
  [["Vulci","Caere","Populonia","Cartagine"],"Vulci, Caere e Populonia erano città etrusche; Cartagine era una città fenicia, alleata degli Etruschi."],
  [["Pyrgi","Gravisca","Regae","Ostia"],"Pyrgi, Gravisca e Regae erano porti etruschi; Ostia era il porto di Roma."],
  [["Bucchero","Vino in anfore","Brocche di bronzo","Seta cinese"],"Bucchero, vino e brocche di bronzo erano merci vendute dagli Etruschi; la seta cinese non arrivava nei loro mercati."],
  [["Tyrrhenika","Carchedoniaca","Tavola di Lione","Lamine di Pyrgi"],"Tyrrhenika, Carchedoniaca e tavola di Lione sono legate a Claudio; le lamine di Pyrgi ricordano Thefarie Velianas."]]}
});
SORT.esportoimporto={t:"Venduto o comprato dagli Etruschi?",bins:["📤 Lo vendevano","📥 Lo compravano"],items:[["Vino in anfore",0],["Vasi di bucchero",0],["Ferro di Populonia",0],["Vasi dipinti di Atene",1],["Avorio e uova di struzzo",1],["Scarabei egizi",1]]};
ORDERS.storiadicaere={t:"Metti in ordine: la storia di Caere",items:["Si chiude la tomba Regolini-Galassi","Battaglia di Alalia","Thefarie costruisce il tempio B a Pyrgi","Siracusa vince a Cuma","Dionisio I saccheggia Pyrgi","I Romani fondano una colonia a Pyrgi"]};
DIGS.tombafrancois=["🎨","Hai liberato una pittura della tomba François! Scoperta nel 1857 da Alessandro François nella necropoli di Vulci, la tomba ha pitture del IV secolo a.C. In questa scena un uomo chiamato Macstrna taglia le corde di un prigioniero, Caile Vipinas, mentre i compagni uccidono i nemici: tra loro c'è Cneve Tarchunies Rumach, «Gneo Tarquinio di Roma». È la conferma, dipinta dagli Etruschi stessi, della tradizione che l'imperatore Claudio raccontò al Senato: Servio Tullio, re di Roma, si chiamava Mastarna ed era stato compagno di Celio Vibenna. Oggi le pitture fanno parte della collezione Torlonia, a Roma."];
DIFFS.portopyrgi={t:"Trova le differenze: il porto di Pyrgi",a:["⛵","🏺","🏛️","🐚","⛵","🏺","🏛️","🐚","⛵","🏺","🏛️","🐚","⛵","🏺","🏛️","🐚"],d:[[3,"🚢"],[6,"🏗️"],[9,"🛢️"],[12,"🛥️"]],ex:"Nel porto di Pyrgi c'erano navi a vela e a remi, anfore di vino e il santuario con i templi: niente navi a vapore, gru, fusti di petrolio o motoscafi."};
PLACES.mappacommerci1={t:"Metti al posto giusto: città e commerci",rounds:[
 {n:"Le città del ferro e del mare",bg:["#ece4d0","#9a7b55"],s:[["⚒️","Populonia",30,24],["🏺","Vulci",46,56],["🛕","Caere",62,82]],d:[["🗼",90,14]],
  f:[["🔥","La città sul mare che fondeva il ferro dell'Elba",0],["🍷","La città di Larth, delle brocche di bronzo e dei vasi attici",1],["👑","La città di Thefarie, con il porto di Pyrgi",2]],
  ex:"Da nord a sud lungo la costa: Populonia, di fronte all'Elba; Vulci; Caere, vicino a Roma."},
 {n:"Amici e rivali sul mare",bg:["#efe6d2","#a8905c"],s:[["⚔️","Alalia",34,40],["🏛️","Marsiglia",14,14],["🐚","Cartagine",40,88]],d:[["🗽",88,86]],
  f:[["⚓","La città dei Focei in Corsica, dove si combatté verso il 540 a.C.",0],["🍇","La colonia focea in Francia",1],["🤝","La grande alleata fenicia degli Etruschi",2]],
  ex:"Marsiglia è in Provenza, Alalia sulla costa orientale della Corsica, Cartagine in Africa, nell'attuale Tunisia."},
 {n:"Il mondo di Claudio",bg:["#e9e4d6","#8a8a6a"],s:[["🏺","Lione",30,16],["🏛️","Roma",44,48],["📚","Alessandria",84,86]],d:[["🎡",12,86]],
  f:[["📜","La città dove nacque e dove fu trovata la sua tavola di bronzo",0],["⛰️","La città del colle Celio e del Senato",1],["📖","La città del Museo dove si leggevano le sue storie",2]],
  ex:"Lione è in Gallia, Roma in Italia, Alessandria in Egitto."}
]};
MG.vetrinacommerci=["intruso"];MG.esportoimporto=["sort"];MG.storiadicaere=["order"];MG.tombafrancois=["dig"];MG.portopyrgi=["diff"];MG.mappacommerci1=["place"];
Object.assign(UQ,{
 vetrinacommerci:[`Qual era il porto di Tarquinia?`,`Gravisca`,[`Pyrgi`,`Regae`,`Spina`]],
 esportoimporto:[`Di che colore è il bucchero?`,`Nero`,[`Rosso`,`Bianco`,`Verde`]],
 storiadicaere:[`In che anno Siracusa sconfisse gli Etruschi a Cuma?`,`474 a.C.`,[`540 a.C.`,`384 a.C.`,`509 a.C.`]],
 tombafrancois:[`Come si chiamava Servio Tullio in etrusco, secondo Claudio?`,`Mastarna`,[`Thefarie`,`Larth`,`Vibenna`]],
 portopyrgi:[`A quale dea Thefarie dedicò il tempio B?`,`Uni-Astarte`,[`Minerva`,`Thesan`,`Iside`]],
 mappacommerci1:[`In quale lingua Claudio scrisse la Tyrrhenika?`,`In greco`,[`In latino`,`In etrusco`,`In fenicio`]]
});
