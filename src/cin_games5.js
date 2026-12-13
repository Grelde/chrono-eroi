// ===== Oggetti della sala 5 della Cina antica (gli Stati combattenti) =====
Object.assign(INTRUSI,{
 settestati:{t:"Scova l'intruso: gli Stati combattenti",rounds:[
  [["Han","Zhao","Wei","Chu"],"Han, Zhao e Wei nacquero dalla divisione di Jin; Chu era il grande Stato del sud."],
  [["Sun Bin","Tian Ji","Il re Wei di Qi","Pang Juan"],"Sun Bin, Tian Ji e il re Wei servivano lo Stato di Qi; Pang Juan era il generale di Wei, sconfitto a Maling."],
  [["Shang Yang","Han Fei","Li Si","Qu Yuan"],"Shang Yang, Han Fei e Li Si erano legisti; Qu Yuan era un poeta di Chu."],
  [["Il Li Sao","Il Tianwen","I Nove canti","L'Arte della guerra"],"Li Sao, Tianwen e Nove canti sono poesie dei Canti di Chu; l'Arte della guerra è il libro di Sunzi."]]}
});
SORT.guerralegge={t:"L'arte della guerra o la legge di Qin?",bins:["⚔️ Sunzi e Sun Bin","⚖️ Shang Yang"],items:[["Le cinque spie",0],["La corsa dei cavalli di Tian Ji",0],["I fuochi che diminuiscono a Maling",0],["Il palo alla porta del mercato",1],["I gruppi di cinque e dieci famiglie",1],["Le tasse doppie per le famiglie unite",1]]};
ORDERS.versoil221={t:"Metti in ordine: verso l'unificazione",items:["Le riforme di Shang Yang a Qin (356 a.C.)","L'agguato di Maling (342 a.C.)","Il re Wuling crea la cavalleria (307 a.C.)","Bai Qi conquista Ying (278 a.C.)","La battaglia di Changping (260 a.C.)","Il re Zheng diventa Primo imperatore (221 a.C.)"]};
DIGS.misurinoshang=["⚖️","Hai liberato il misurino di Shang Yang! È un piccolo contenitore di bronzo del 344 a.C. con il suo nome inciso: serviva a misurare il grano in modo uguale in tutto Qin. Sotto il fondo c'è un editto del Primo imperatore del 221 a.C."];
DIFFS.barchedrago={t:"Trova le differenze: la Festa delle barche drago",a:["🐉","🚣","🥁","🌊","🍙","🎏","🌿","🐉","🚣","🥁","🌊","🍙","🎏","🌿","🐉","🚣"],d:[[2,"🎸"],[6,"🍕"],[11,"🛥️"],[14,"🎆"]],ex:"Alla festa del quinto mese ci sono barche drago, rematori, tamburi, il fiume, gli zongzi, bandiere e foglie: niente chitarre elettriche, pizze, motoscafi o fuochi d'artificio moderni!"};
PLACES.mappastaticombattenti={t:"Metti al posto giusto: gli Stati combattenti",rounds:[
 {n:"Le battaglie",bg:["#ece6d6","#b9a684"],s:[["🌳","Maling",22,72],["🏹","Guiling",50,48],["⚔️","Changping",78,24]],d:[["🐉",86,74]],
  f:[["🔥","I fuochi che diminuivano ogni giorno",0],["🏃","Pang Juan torna di corsa a salvare la sua capitale",1],["📚","Zhao Kuo che conosceva solo i libri",2]],
  ex:"A Maling Pang Juan cadde nell'agguato dopo l'inganno dei fuochi; a Guiling fu sconfitto mentre tornava a difendere la capitale di Wei; a Changping Zhao Kuo fu circondato da Bai Qi."},
 {n:"Le scoperte",bg:["#e6e0ee","#a092b8"],s:[["🎋","Yinqueshan, nello Shandong",22,72],["⚖️","Shuihudi, nello Hubei",50,48],["🧣","Changsha, nell'Hunan",78,24]],d:[["⛵",14,20]],
  f:[["📜","L'Arte della guerra su bambù",0],["🐂","Le leggi di Qin del funzionario Xi",1],["🌙","Il manoscritto di seta con i dodici mesi",2]],
  ex:"A Yinqueshan, nel 1972, i libri di Sunzi e di Sun Bin; a Shuihudi, nel 1975, le leggi di Qin; a Changsha, nel 1942, il manoscritto di seta di Zidanku."},
 {n:"Le capitali",bg:["#e2ece4","#88a890"],s:[["🏛️","Xianyang, capitale di Qin",22,72],["🚣","Ying, capitale di Chu",50,48],["👶","Handan, capitale di Zhao",78,24]],d:[["🐢",86,70]],
  f:[["🗡️","Il pugnale nascosto nella mappa",0],["😢","Il lamento di Qu Yuan per la città perduta",1],["💰","Il principe ostaggio e la merce rara",2]],
  ex:"A Xianyang Jing Ke tentò di uccidere il re Zheng; Ying fu presa da Bai Qi nel 278 a.C.; a Handan Lü Buwei incontrò il principe Yiren, e lì nacque Zheng."}
]};
MG.settestati=["intruso"];MG.guerralegge=["sort"];MG.versoil221=["order"];MG.misurinoshang=["dig"];MG.barchedrago=["diff"];MG.mappastaticombattenti=["place"];
Object.assign(UQ,{
 settestati:[`Quale Stato era a nord-est, vicino all'attuale Pechino?`,`Yan`,[`Chu`,`Qin`,`Han`]],
 guerralegge:[`Chi fece piantare il palo alla porta del mercato?`,`Shang Yang`,[`Sunzi`,`Sun Bin`,`Qu Yuan`]],
 versoil221:[`Quale Stato fu l'ultimo ad arrendersi a Qin, nel 221 a.C.?`,`Qi`,[`Chu`,`Yan`,`Zhao`]],
 misurinoshang:[`In quale museo è conservato il misurino di Shang Yang?`,`Museo di Shanghai`,[`Museo dell'Hubei`,`Museo di Anyang`,`Museo di Changsha`]],
 barchedrago:[`Come si chiamano i dolcetti di riso avvolti in foglie della festa?`,`Zongzi`,[`Jiaozi`,`Torte della luna`,`Baozi`]],
 mappastaticombattenti:[`In che anno fu combattuta la battaglia di Changping?`,`260 a.C.`,[`342 a.C.`,`278 a.C.`,`221 a.C.`]]
});
