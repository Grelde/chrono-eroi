// ===== Oggetti della sala 1 dell'ala Qin e Han (il Primo imperatore) =====
Object.assign(INTRUSI,{
 unificazioneqin:{t:"Scova l'intruso: l'impero dei Qin",rounds:[
  [["Una sola scrittura","Le stesse misure","Le stesse monete","Diciotto regni per i generali"],"I Qin unificarono scrittura, misure e monete; i diciotto regni furono creati da Xiang Yu dopo la loro caduta."],
  [["Li Si","Zhao Gao","Meng Tian","Chen Sheng"],"Li Si, Zhao Gao e Meng Tian servivano l'impero; Chen Sheng guidò la prima grande rivolta contro i Qin."],
  [["Il canale Lingqu","Le mura contro gli Xiongnu","Il palazzo di Epang","La pagoda di porcellana"],"Canale, mura e palazzo di Epang furono opere dei Qin; la pagoda di porcellana fu costruita molti secoli dopo."],
  [["Huhai","Fusu","Ziying","Xiang Yu"],"Huhai e Fusu erano figli del Primo imperatore e Ziying l'ultimo sovrano dei Qin; Xiang Yu era il condottiero di Chu che li combatté."]]}
});
SORT.riformerivolta={t:"Le riforme di Li Si o la rivolta di Chen Sheng?",bins:["⚖️ Li Si","🔥 Chen Sheng"],items:[["Una sola scrittura per tutto l'impero",0],["Le commende al posto dei regni",0],["Il rogo dei libri del 213 a.C.",0],["La pioggia di Dazexiang",1],["Il biglietto nella pancia del pesce",1],["Il regno di Zhang Chu",1]]};
ORDERS.ascesacadutaqin={t:"Metti in ordine: i quindici anni dei Qin",items:["Il re Zheng diventa Primo imperatore (221 a.C.)","Il rogo dei libri (213 a.C.)","La morte a Shaqiu (210 a.C.)","La rivolta di Chen Sheng (209 a.C.)","La battaglia di Julu (207 a.C.)","La resa di Ziying (206 a.C.)"]};
DIGS.arciereinginocchiato=["🏹","Hai liberato l'arciere inginocchiato! È una delle statue meglio conservate dell'esercito di terracotta, trovata nella fossa 2: tiene le mani pronte a reggere la balestra, e sotto le scarpe si vedono ancora i punti della suola."];
DIFFS.esercitoterracotta={t:"Trova le differenze: l'esercito di terracotta",a:["💂","🐎","🏹","🛡️","⚔️","🏺","💂","🐎","🏹","🛡️","⚔️","🏺","💂","🐎","🏹","🛡️"],d:[[1,"🚲"],[5,"📷"],[9,"🔫"],[14,"🎧"]],ex:"Nelle fosse ci sono soldati, cavalli, archi e balestre, scudi, armi di bronzo e vasi: niente biciclette, macchine fotografiche, fucili o cuffie!"};
PLACES.mappaqin={t:"Metti al posto giusto: l'impero dei Qin",rounds:[
 {n:"Le grandi opere",bg:["#ece6d6","#b9a684"],s:[["🧱","Le mura del nord",22,72],["🚤","Il canale Lingqu, al sud",50,48],["⛰️","Il monte Li, vicino a Xianyang",78,24]],d:[["🐟",86,74]],
  f:[["🐎","Meng Tian contro i nomadi Xiongnu",0],["🌾","Le barche del grano verso il sud",1],["💂","Ottomila soldati di terracotta",2]],
  ex:"A nord Meng Tian costruì le mura contro gli Xiongnu; il canale Lingqu portava barche e grano verso il sud; vicino al monte Li c'è la tomba con l'esercito di terracotta."},
 {n:"I viaggi dell'imperatore",bg:["#e6e0ee","#a092b8"],s:[["🏔️","Il monte Tai",22,72],["💥","Bolangsha",50,48],["🐟","Shaqiu",78,24]],d:[["⛵",14,20]],
  f:[["🙏","Le cerimonie al Cielo e alla Terra",0],["🔨","Il martello che colpì il carro sbagliato",1],["🤫","La morte tenuta segreta",2]],
  ex:"Sul monte Tai l'imperatore fece cerimonie solenni; a Bolangsha Zhang Liang tentò di ucciderlo; a Shaqiu morì nel 210 a.C. e la notizia fu nascosta."},
 {n:"La fine dei Qin",bg:["#e2ece4","#88a890"],s:[["🌧️","Dazexiang",22,72],["🍲","Julu",50,48],["🐴","Zhidao",78,24]],d:[["🐢",86,70]],
  f:[["⏰","Novecento uomini in ritardo",0],["⚓","Le barche affondate e le pentole rotte",1],["🤍","Il carro bianco dell'ultimo re",2]],
  ex:"A Dazexiang cominciò la rivolta di Chen Sheng; a Julu Xiang Yu vinse l'esercito di Zhang Han; a Zhidao Ziying si arrese a Liu Bang."}
]};
MG.unificazioneqin=["intruso"];MG.riformerivolta=["sort"];MG.ascesacadutaqin=["order"];MG.arciereinginocchiato=["dig"];MG.esercitoterracotta=["diff"];MG.mappaqin=["place"];
Object.assign(UQ,{
 unificazioneqin:[`In quante commende fu diviso l'impero nel 221 a.C.?`,`Trentasei`,[`Diciotto`,`Sette`,`Cento`]],
 riformerivolta:[`In che anno scoppiò la rivolta di Chen Sheng?`,`209 a.C.`,[`221 a.C.`,`213 a.C.`,`206 a.C.`]],
 ascesacadutaqin:[`Quanti anni durò la dinastia del Primo imperatore?`,`Quindici`,[`Cinquanta`,`Tre`,`Cento`]],
 arciereinginocchiato:[`Quale arma reggeva l'arciere inginocchiato?`,`La balestra`,[`La lancia`,`La spada`,`Lo scudo`]],
 esercitoterracotta:[`In che anno alcuni contadini trovarono l'esercito di terracotta?`,`1974`,[`1900`,`1949`,`2002`]],
 mappaqin:[`Chi tentò di uccidere l'imperatore a Bolangsha?`,`Zhang Liang`,[`Jing Ke`,`Chen Sheng`,`Zhao Gao`]]
});
