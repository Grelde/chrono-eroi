// ===== Oggetti della sala 3 della Cina antica (I Zhou e il Mandato del Cielo) =====
Object.assign(INTRUSI,{
 mandatocielo:{t:"Scova l'intruso: i Zhou e il Cielo",rounds:[
  [["Tianming, il Mandato del Cielo","Tianzi, il Figlio del Cielo","Il sacrificio al Cielo","Il faraone figlio di un dio"],"Mandato del Cielo, titolo di Figlio del Cielo e sacrificio al Cielo sono idee dei Zhou; il faraone dio è dell'Egitto, e il re Zhou invece doveva meritarsi il favore del Cielo."],
  [["Guanshu","Caishu","Huoshu","Jiang Ziya"],"Guanshu, Caishu e Huoshu erano i Tre Sorveglianti che si ribellarono al duca di Zhou; Jiang Ziya era il fedele consigliere che ricevette Qi."],
  [["Duo shi","Jiu gao","Shao gao","Iliade"],"Duo shi, Jiu gao e Shao gao sono capitoli del Libro dei Documenti legati al duca di Zhou; l'Iliade è un poema greco."],
  [["Qi","Lu","Yan","Babilonia"],"Qi, Lu e Yan furono Stati dati dai primi Zhou a parenti e alleati; Babilonia è in Mesopotamia."]]}
});
SORT.duezhou={t:"Zhou dell'ovest o dell'est?",bins:["🌄 Zhou dell'ovest (1046-771 a.C.)","🌅 Zhou dell'est (dal 770 a.C.)"],items:[["La battaglia di Muye",0],["La reggenza del duca di Zhou",0],["I 14 anni del Gonghe",0],["Re Ping porta la corte a Luoyang",1],["Gli Annali di Primavera e Autunno di Lu",1],["Confucio sogna il duca di Zhou",1]]};
ORDERS.dinastiazhou={t:"Metti in ordine: i re dei Zhou dell'ovest",items:["Re Wu vince a Muye","Il duca di Zhou governa per re Cheng","Re Zhao non torna dal fiume Han","Re Li fugge a Zhi (842 a.C.)","Re Xuan combatte gli Xianyun","Re You muore al monte Li (771 a.C.)"]};
DIGS.piattolai=["🥘","Hai liberato il piatto di Lai! Lo trovarono alcuni contadini nel 2003 a Yangjiacun, in una buca con 27 bronzi: elenca dodici re dei Zhou, da Wen a Xuan, nello stesso ordine di Sima Qian."];
DIFFS.cortezhou={t:"Trova le differenze: una cerimonia alla corte dei Zhou",a:["🔔","⚱️","🥁","🐢","📜","🔔","🏯","🐎","⚱️","🎶","🥁","🐢","📜","🏯","🐎","🎶"],d:[[2,"📱"],[6,"🚗"],[11,"⌚"],[13,"🎮"]],ex:"Alla corte dei Zhou c'erano campane, ding di bronzo, tamburi, gusci per la divinazione, testi, palazzi, cavalli e musica rituale: niente telefoni, automobili, orologi da polso o videogiochi!"};
PLACES.mappazhou={t:"Metti al posto giusto: il regno dei Zhou",rounds:[
 {n:"La conquista",bg:["#e8ecd8","#9caf7a"],s:[["⛰️","Zhouyuan, sotto il monte Qi",22,72],["⚔️","Muye, vicino alla capitale Shang",50,48],["🏯","Chengzhou, sul fiume Luo",78,24]],d:[["🌊",86,74]],
  f:[["🐢","I gusci con le iscrizioni di Fengchu",0],["🛡️","La battaglia del 1046 a.C.",1],["🧭","La capitale al centro del mondo",2]],
  ex:"A Zhouyuan, terra degli antenati, i gusci di Fengchu; a Muye la vittoria di re Wu; a Chengzhou, l'attuale Luoyang, la capitale dell'est del duca di Zhou."},
 {n:"Le terre dei parenti",bg:["#e3e8ef","#8ea1b8"],s:[["🌊","Qi, sul mare dell'est",22,72],["📚","Lu, la terra del duca",50,48],["❄️","Yan, nel nord",78,24]],d:[["🏜️",14,20]],
  f:[["🎣","Lo Stato di Jiang Ziya",0],["👦","Lo Stato governato da Boqin",1],["🏹","Lo Stato del duca di Shao",2]],
  ex:"Qi andò a Jiang Ziya, Lu al duca di Zhou che lo fece governare al figlio Boqin, Yan al duca di Shao, vicino all'attuale Pechino."},
 {n:"La fine dei Zhou dell'ovest",bg:["#efe2dc","#b8938a"],s:[["🌋","Il monte Li",22,72],["🚣","Il fiume Han",50,48],["🏔️","Zhi, nello Shanxi",78,24]],d:[["🐉",86,70]],
  f:[["🗡️","La morte di re You nel 771 a.C.",0],["🫗","La barca incollata di re Zhao",1],["🏃","La fuga di re Li nell'842 a.C.",2]],
  ex:"Re You fu ucciso ai piedi del monte Li; re Zhao morì nel fiume Han; re Li fuggì a Zhi e non tornò più."}
]};
MG.mandatocielo=["intruso"];MG.duezhou=["sort"];MG.dinastiazhou=["order"];MG.piattolai=["dig"];MG.cortezhou=["diff"];MG.mappazhou=["place"];
Object.assign(UQ,{
 mandatocielo:[`Come si dice in cinese «Figlio del Cielo»?`,`Tianzi`,[`Tianming`,`Zongfa`,`Fengjian`]],
 duezhou:[`In che anno re Ping portò la corte a Luoyang?`,`770 a.C.`,[`1046 a.C.`,`841 a.C.`,`221 a.C.`]],
 dinastiazhou:[`Qual è la prima data sicura della storia cinese?`,`841 a.C.`,[`1046 a.C.`,`771 a.C.`,`722 a.C.`]],
 piattolai:[`Quanti re dei Zhou elenca il piatto di Lai?`,`Dodici`,[`Tre`,`Sette`,`Trenta`]],
 cortezhou:[`Quanti ding poteva usare il re secondo i testi sui riti?`,`Nove`,[`Tre`,`Cinque`,`Sette`]],
 mappazhou:[`Quale Stato ricevette Jiang Ziya?`,`Qi`,[`Lu`,`Yan`,`Song`]]
});
