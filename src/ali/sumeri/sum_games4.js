// ===== Oggetti della sala 4 dei Sumeri (l'impero di Accad) =====
Object.assign(INTRUSI,{
 sigilloaccadico:{t:"Scova l'intruso: l'impero di Accad",rounds:[
  [["Sargon","Rimush","Naram-Sin","Gilgamesh"],"Gilgamesh era un re leggendario di Uruk, molto più antico: Sargon, Rimush e Naram-Sin furono re di Accad."],
  [["Accadico","Sumerico","Elamita","Latino"],"Il latino nacque in Italia molti secoli dopo: accadico, sumerico ed elamita si scrivevano in cuneiforme ai tempi di Accad."],
  [["Dilmun","Magan","Meluhha","Cartagine"],"Cartagine fu fondata molto più tardi, sul Mediterraneo: Dilmun, Magan e Meluhha erano le terre del Golfo e dell'Indo da cui arrivavano le navi ad Accad."],
  [["Elmo con le corna","Segno dingir","Re delle quattro parti del mondo","Corona d'alloro"],"La corona d'alloro è un simbolo greco e romano: corna, segno dingir e titolo universale sono i segni della regalità divina di Naram-Sin."]]}
});
ORDERS.nomidanno={t:"Metti in ordine la storia dell'impero di Accad",items:["Sargon sconfigge Lugalzagesi","Regna Rimush","Regna Manishtushu","Naram-Sin vince la grande rivolta","Regna Shar-kali-sharri","«Chi era re? Chi non era re?»"]};
DIGS.discoenheduanna=["🌕","Hai liberato il disco della sacerdotessa Enheduanna!"];
SORT.vasomagan={t:"Fonte del tempo o racconto di dopo?",bins:["🪨 Del tempo di Accad","📜 Scritto secoli dopo"],items:[["Stele della Vittoria",0],["Statua di Bassetki",0],["Mattoni di Tell Brak",0],["Leggenda della nascita di Sargon",1],["Maledizione di Accad",1],["Leggenda di Cuta",1]]};
DIFFS.testabronzo={t:"Trova le differenze: la bottega del fonditore",a:["🔥","🫕","🪨","⚒️","🔥","🗿","🪨","🫕","⚒️","🔥","🪵","🗿","🫕","🪨","🔥","⚒️"],d:[[2,"💎"],[5,"👑"],[10,"🧺"],[13,"🔔"]],ex:"La testa di bronzo trovata a Ninive fu fusa con la tecnica a cera persa: si modellava la testa in cera, la si copriva d'argilla, si scioglieva la cera nel fuoco e si versava il metallo fuso nello stampo."};
PLACES.stelanaramsin={t:"Metti al posto giusto: la Stele della Vittoria",rounds:[
 {n:"La salita sulla montagna",bg:["#f1e3d7","#cfa98f"],s:[["🪖","In basso: i soldati che salgono",22,72],["⛰️","Sul pendio: i nemici sconfitti",50,48],["👑","In cima: il re",78,24]],d:[["🌳",88,70],["⭐",12,20]],
  f:[["🏹","Arcieri e lancieri di Accad",0],["🙏","Un Lullubi che chiede pietà",1],["🐂","Naram-Sin con l'elmo a corna",2]],
  ex:"Sulla Stele i soldati di Accad salgono in diagonale tra gli alberi; i Lullubi cadono o implorano; in cima Naram-Sin, il più grande di tutti, porta l'elmo a corna degli dei, sotto le stelle divine."},
 {n:"Da un mare all'altro",bg:["#e6eef2","#b9cbd4"],s:[["🌊","Mare Superiore (Mediterraneo)",18,30],["🏛️","Accad, nel centro dell'Iraq",52,52],["⛵","Mare Inferiore (Golfo)",80,72]],d:[["🏔️",80,22],["🏜️",20,76]],
  f:[["🌲","La Foresta dei Cedri",0],["👑","La capitale perduta",1],["⚔️","Le armi lavate nel mare",2]],
  ex:"I re di Accad si vantavano di regnare dal Mare Superiore, il Mediterraneo, vicino alla Foresta dei Cedri, fino al Mare Inferiore, il Golfo, dove Sargon lavò le armi. La capitale Accad era nel mezzo, ma non è ancora stata trovata."},
 {n:"I viaggi della stele",bg:["#efe8de","#c8b9a4"],s:[["🏛️","Sippar, in Mesopotamia",20,40],["🏯","Susa, in Elam",50,64],["🖼️","Il Louvre, a Parigi",80,40]],d:[["🐪",50,14]],
  f:[["🪨","La stele innalzata per Naram-Sin",0],["🏹","Il bottino di Shutruk-Nakhunte",1],["🎟️","I visitatori di oggi",2]],
  ex:"La stele fu innalzata in Mesopotamia, probabilmente a Sippar; verso il 1158 a.C. il re elamita Shutruk-Nakhunte la portò a Susa come bottino; dal 1898 gli archeologi francesi la portarono a Parigi, dove oggi è al Louvre."}
]};
MG.sigilloaccadico=["intruso"];MG.nomidanno=["order"];MG.discoenheduanna=["dig"];MG.vasomagan=["sort"];MG.testabronzo=["diff"];MG.stelanaramsin=["place"];
Object.assign(UQ,{
 sigilloaccadico:[`Come si chiamava la capitale fondata da Sargon?`,`Accad`,[`Ur`,`Babilonia`,`Ninive`]],
 nomidanno:[`Come si chiamavano gli anni al tempo di Accad?`,`Con il nome di un fatto importante`,[`Con un numero`,`Con il nome di un animale`,`Non avevano nome`]],
 discoenheduanna:[`Di chi era figlia Enheduanna?`,`Di Sargon di Accad`,[`Di Gilgamesh`,`Di Hammurabi`,`Di Puabi`]],
 vasomagan:[`Che cos'era Magan?`,`L'attuale Oman, ricco di rame`,[`La Grecia`,`L'Egitto`,`Una città della Siria`]],
 testabronzo:[`Dove fu trovata la testa di bronzo di un re accadico?`,`A Ninive`,[`A Roma`,`Ad Accad`,`A Susa`]],
 stelanaramsin:[`Quale popolo sconfisse Naram-Sin sulla Stele della Vittoria?`,`I Lullubi`,[`I Romani`,`Gli Egizi`,`I Fenici`]]
});
