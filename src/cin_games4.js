// ===== Oggetti della sala 4 della Cina antica (Confucio e Laozi) =====
Object.assign(INTRUSI,{
 centoscuole:{t:"Scova l'intruso: le cento scuole",rounds:[
  [["Confucio","Mencio","Xunzi","Laozi"],"Confucio, Mencio e Xunzi sono i grandi maestri confuciani; Laozi è il vecchio maestro della Via, il Dao."],
  [["Laozi","Zhuangzi","Il Daodejing","Mozi"],"Laozi, Zhuangzi e il Daodejing appartengono al daoismo; Mozi fondò la sua scuola dell'amore per tutti."],
  [["Ren, la bontà","Xiao, il rispetto dei genitori","Junzi, la persona nobile","Wuwei, agire senza forzare"],"Ren, xiao e junzi sono parole chiave di Confucio; il wuwei è un'idea di Laozi."],
  [["Il duca Huan di Qi","Il duca Wen di Jin","Il duca Mu di Qin","Zhuangzi"],"I duchi Huan, Wen e Mu furono ricordati come egemoni; Zhuangzi rifiutò perfino di fare il ministro."]]}
});
SORT.confuciolaozi={t:"Confucio o Laozi?",bins:["📚 Confucio","☯️ Laozi"],items:[["Ren, la bontà verso gli altri",0],["Una scuola aperta a chiunque",0],["I Dialoghi raccolti dagli allievi",0],["Wuwei, agire senza forzare",1],["L'acqua morbida che scava la pietra",1],["Il piccolo paese dove nessuno viaggia",1]]};
ORDERS.egemoni={t:"Metti in ordine: l'età delle Primavere e Autunni",items:["Il duca Huan sale al trono di Qi (685 a.C.)","Il raduno di Kuiqiu (651 a.C.)","La battaglia di Chengpu (632 a.C.)","Nasce Confucio (551 a.C.)","Zichan fonde le leggi nel bronzo (536 a.C.)","Yue conquista Wu (473 a.C.)"]};
DIGS.spadagoujian=["🗡️","Hai liberato la spada di Goujian! Fu trovata nel 1965 in una tomba dell'Hubei: è di bronzo, porta il nome del re di Yue in eleganti caratteri a forma di uccello ed è ancora affilata dopo 2.500 anni."];
DIFFS.accademiajixia={t:"Trova le differenze: una discussione all'Accademia di Jixia",a:["📜","🎋","🖌️","🍵","🏯","🪑","🐎","📜","🎋","🍵","🖌️","🏯","🪑","🐎","📜","🎋"],d:[[1,"💻"],[5,"📱"],[10,"🖨️"],[13,"🚲"]],ex:"All'Accademia di Jixia si discuteva tra rotoli di bambù, pennelli, tè, padiglioni, sedili e carri trainati da cavalli: niente computer, telefoni, stampanti o biciclette!"};
PLACES.mappaprimavere={t:"Metti al posto giusto: i maestri e gli egemoni",rounds:[
 {n:"Le città dei maestri",bg:["#ece6d6","#b9a684"],s:[["🏯","Qufu, nello Stato di Lu",22,72],["🌊","Linzi, capitale di Qi",50,48],["👑","Luoyang, la città del re",78,24]],d:[["🐉",86,74]],
  f:[["👨‍🏫","La scuola di Confucio",0],["🗣️","L'Accademia di Jixia",1],["🗄️","Gli archivi dove lavorava Laozi",2]],
  ex:"A Qufu, nello Stato di Lu, insegnava Confucio; a Linzi, capitale di Qi, c'era l'Accademia di Jixia; a Luoyang, secondo Sima Qian, Laozi custodiva gli archivi del re."},
 {n:"Gli egemoni",bg:["#e6e0ee","#a092b8"],s:[["🤝","Kuiqiu, il grande raduno",22,72],["⚔️","Chengpu, il campo di battaglia",50,48],["🐏","Qin, nell'ovest",78,24]],d:[["⛵",14,20]],
  f:[["🍖","La carne dei sacrifici mandata dal re",0],["🏃","La vittoria del duca Wen su Chu",1],["🐑","Le cinque pelli di montone",2]],
  ex:"A Kuiqiu il duca Huan si inchinò al dono del re; a Chengpu il duca Wen vinse Chu; a Qin il duca Mu riscattò Baili Xi per cinque pelli di montone."},
 {n:"I libri ritrovati",bg:["#e2ece4","#88a890"],s:[["🧣","Mawangdui, nell'Hunan",22,72],["🎋","Guodian, nell'Hubei",50,48],["⛰️","Il passo di Hangu",78,24]],d:[["🐢",86,70]],
  f:[["📜","Il Laozi scritto su seta",0],["🪵","Il Laozi più antico, su bambù",1],["🐃","Laozi sul bufalo che lascia il suo libro",2]],
  ex:"A Mawangdui il Laozi su seta del 168 a.C.; a Guodian i bambù del 300 a.C. circa; al passo di Hangu, secondo la leggenda, Laozi scrisse il libro per il guardiano Yinxi."}
]};
MG.centoscuole=["intruso"];MG.confuciolaozi=["sort"];MG.egemoni=["order"];MG.spadagoujian=["dig"];MG.accademiajixia=["diff"];MG.mappaprimavere=["place"];
Object.assign(UQ,{
 centoscuole:[`Quale filosofo sosteneva che la natura umana è cattiva e va corretta?`,`Xunzi`,[`Mencio`,`Laozi`,`Mozi`]],
 confuciolaozi:[`Come si chiama il libro attribuito a Laozi?`,`Daodejing`,[`Lunyu`,`Guanzi`,`Shijing`]],
 egemoni:[`Chi fu considerato il primo egemone?`,`Il duca Huan di Qi`,[`Il duca Wen di Jin`,`Il duca Mu di Qin`,`Goujian di Yue`]],
 spadagoujian:[`Di quale Stato era re Goujian?`,`Yue`,[`Wu`,`Chu`,`Qi`]],
 accademiajixia:[`In quale capitale si trovava l'Accademia di Jixia?`,`Linzi`,[`Qufu`,`Luoyang`,`Xianyang`]],
 mappaprimavere:[`In che anno fu scavata la tomba di Guodian?`,`1993`,[`1973`,`1899`,`1965`]]
});
