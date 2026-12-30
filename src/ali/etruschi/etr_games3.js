// ===== Oggetti della sala 3 dell'ala Etruschi (Tombe e pitture) =====
Object.assign(INTRUSI,{
 vetrinatombe:{t:"Scova l'intruso: tombe e pitture",rounds:[
  [["Tomba dei Leopardi","Tomba degli Auguri","Tomba dei Tori","Tomba François"],"Le tombe dei Leopardi, degli Auguri e dei Tori sono a Tarquinia; la Tomba François è a Vulci."],
  [["Charun","Vanth","Tuchulcha","Menrva"],"Charun, Vanth e Tuchulcha sono figure dell'aldilà etrusco; Menrva era una dea, simile ad Atena."],
  [["Ocra","Calcite","Blu egizio","Vernice acrilica"],"Ocra, calcite e blu egizio erano colori usati nelle tombe; la vernice acrilica è un'invenzione del Novecento."],
  [["Samuel Ainsley","Barone Kestner","Luciano Bonaparte","Thefarie Velianas"],"Ainsley, Kestner e Luciano Bonaparte esplorarono l'Etruria nell'Ottocento; Thefarie era un re etrusco di Caere."]]}
});
SORT.festaoaldila={t:"Tomba della festa o dell'aldilà?",bins:["🎉 Festa (VI-V sec. a.C.)","👹 Aldilà (IV sec. a.C.)"],items:[["Danzatori e suonatori",0],["Caccia e pesca",0],["Giochi atletici",0],["Charun con il martello",1],["Vanth con la torcia",1],["Aita e Phersipnei",1]]};
ORDERS.storiatarquinia={t:"Metti in ordine: le tombe di Tarquinia",items:["Si dipinge la Tomba dei Tori","Si dipinge la Tomba degli Auguri","Si dipinge la seconda parte della Tomba dell'Orco","Il barone Kestner scopre la Tomba del Barone","George Dennis pubblica il suo libro sull'Etruria","La necropoli diventa patrimonio UNESCO"]};
DIGS.tombadellorco=["👩","Hai liberato il volto di Velia! Nella Tomba dell'Orco, a Tarquinia, scoperta nel 1868, una dama di profilo con una corona di foglie partecipa a un banchetto: qualcuno l'ha chiamata «la Monna Lisa dell'antichità». Il suo nome, Velia Velcha o Velia Spurinna, è discusso. La tomba ha due parti: la prima è del V secolo a.C., la seconda di circa il 325 a.C. e mostra l'aldilà, con Aita e Phersipnei, il demone Tuchulcha e un ciclope che, scambiato per il dio Orco, ha dato il nome alla tomba."];
DIFFS.tombaleopardi={t:"Trova le differenze: la Tomba dei Leopardi",a:["🐆","🍷","🎶","🌿","🐆","🍷","🎶","🌿","🐆","🍷","🎶","🌿","🐆","🍷","🎶","🌿"],d:[[2,"🎸"],[5,"📱"],[11,"💡"],[13,"🍕"]],ex:"Nella Tomba dei Leopardi ci sono due leopardi, coppie a banchetto con coppe di vino, suonatori di flauto doppio e rami d'alloro: niente chitarre elettriche, telefoni, lampadine o pizza."};
PLACES.mappatombe1={t:"Metti al posto giusto: tombe e viaggi",rounds:[
 {n:"Le città delle tombe",bg:["#ece4d0","#9a7b55"],s:[["🐒","Chiusi",66,20],["🎨","Tarquinia",30,50],["🛕","Cerveteri",50,82]],d:[["🗼",88,84]],
  f:[["🐵","La città della Tomba della Scimmia, nell'interno",0],["🐆","La città dei Monterozzi, con circa 200 tombe dipinte",1],["⛰️","La città dei grandi tumuli e della Tomba dei Rilievi",2]],
  ex:"Chiusi è nell'interno, al confine tra Toscana e Umbria; Tarquinia e Cerveteri sono vicino alla costa del Lazio, Cerveteri più a sud."},
 {n:"Dentro la Tomba dell'Orco",bg:["#e8dccb","#7a5a3a"],s:[["👩","Velia",22,40],["👁️","Il ciclope",60,78],["👑","Aita e Phersipnei",80,24]],d:[["🎸",14,84]],
  f:[["🌿","La dama con la corona di foglie, nell'Orco I",0],["🚪","Il gigante con un occhio solo, all'ingresso dell'Orco II",1],["🐺","I signori dell'oltretomba, sulla parete di fondo dell'Orco II",2]],
  ex:"Velia è nella prima parte della tomba; il ciclope accoglie chi entra nella seconda, che finisce con i signori dell'oltretomba."},
 {n:"I viaggi di George Dennis",bg:["#e9e4d6","#8a8a6a"],s:[["🎩","Londra",16,20],["⚓","Smirne",84,48],["🏛️","Bengasi",54,84]],d:[["🎡",20,84]],
  f:[["📖","La città dove nacque nel 1814 e morì nel 1898",0],["🏺","Il porto da cui scavò a Sardi, oggi Izmir",1],["🏜️","La città della Cirenaica dove fu vice-console",2]],
  ex:"Londra è in Inghilterra, Smirne in Turchia, Bengasi in Libia."}
]};
MG.vetrinatombe=["intruso"];MG.festaoaldila=["sort"];MG.storiatarquinia=["order"];MG.tombadellorco=["dig"];MG.tombaleopardi=["diff"];MG.mappatombe1=["place"];
Object.assign(UQ,{
 vetrinatombe:[`Su quale collina sono le tombe dipinte di Tarquinia?`,`Monterozzi`,[`Banditaccia`,`Palatino`,`Celio`]],
 festaoaldila:[`Quale demone etrusco porta un martello?`,`Charun`,[`Vanth`,`Tuchulcha`,`Aita`]],
 storiatarquinia:[`In che anno uscì il libro di George Dennis?`,`1848`,[`1827`,`1868`,`2004`]],
 tombadellorco:[`In che anno fu scoperta la Tomba dell'Orco?`,`1868`,[`1827`,`1848`,`1964`]],
 tombaleopardi:[`Quale strumento suonano spesso i musici delle tombe?`,`Il flauto doppio`,[`Il violino`,`Il tamburo`,`L'arpa`]],
 mappatombe1:[`Come si chiama oggi Smirne?`,`Izmir`,[`Istanbul`,`Ankara`,`Bengasi`]]
});
