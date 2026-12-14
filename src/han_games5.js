// ===== Oggetti della sala 5 dell'ala Qin e Han (scienza e fine degli Han) =====
Object.assign(INTRUSI,{
 finehan:{t:"Scova l'intruso: scienza e fine degli Han",rounds:[
  [["Il vaso dei terremoti","La sfera armillare mossa dall'acqua","Il carro che segna le miglia","La bussola magnetica per navigare"],"Vaso dei terremoti, sfera armillare e carro che segna le miglia sono legati a Zhang Heng; la bussola per navigare arrivò secoli dopo."],
  [["La tigre","Il cervo","L'orso","Il drago"],"Tigre, cervo e orso sono tra i cinque animali della ginnastica di Hua Tuo, con la scimmia e l'uccello; il drago no."],
  [["Liu Bei","Sun Quan","Yuan Shao","Zhang Heng"],"Liu Bei, Sun Quan e Yuan Shao erano signori della guerra rivali di Cao Cao; Zhang Heng era un astronomo morto decenni prima."],
  [["Guandu","Chibi","Il Monte del Lupo Bianco","Kunyang"],"Guandu, Chibi e il Monte del Lupo Bianco sono battaglie di Cao Cao; Kunyang fu la vittoria di Liu Xiu nel 23 d.C."]]}
});
SORT.storiaromanzo={t:"Storia vera o solo romanzo?",bins:["📜 Storia vera","📖 Solo nel romanzo"],items:[["La battaglia delle Scogliere Rosse",0],["Cao Cao porta l'imperatore a Xu",0],["Hua Tuo muore in prigione",0],["Hua Tuo opera il braccio di Guan Yu",1],["Hua Tuo vuole aprire la testa di Cao Cao con un'ascia",1],["Zhuge Liang raccoglie frecce con barche di paglia",1]]};
ORDERS.ultimihan={t:"Metti in ordine: gli ultimi anni degli Han",items:["Zhang Heng presenta il vaso dei terremoti (132 d.C.)","La rivolta dei Turbanti gialli (184 d.C.)","Dong Zhuo entra a Luoyang (189 d.C.)","La battaglia di Guandu (200 d.C.)","La battaglia delle Scogliere Rosse (208 d.C.)","Cao Pi fonda la dinastia Wei (220 d.C.)"]};
DIGS.vasoterremoti=["🐉","Hai liberato un drago del vaso dei terremoti! Zhang Heng presentò lo strumento nel 132 d.C.: otto draghi tenevano in bocca palline di bronzo e, alla scossa, una cadeva nella bocca di un rospo. L'originale è perduto: quelli nei musei sono ricostruzioni."];
DIFFS.cinqueanimali={t:"Trova le differenze: il gioco dei cinque animali",a:["🐯","🦌","🐻","🐒","🐦","🌳","☀️","🐯","🦌","🐻","🐒","🐦","🌳","☀️","🐯","🦌"],d:[[2,"🚲"],[5,"📱"],[11,"🎧"],[13,"⌚"]],ex:"Nel parco di Hua Tuo ci sono tigre, cervo, orso, scimmia, uccello, alberi e sole: niente biciclette, telefoni, cuffie o orologi da polso!"};
PLACES.mappahan5={t:"Metti al posto giusto: scienza e fine degli Han",rounds:[
 {n:"La vita di Zhang Heng",bg:["#ece6d6","#b9a684"],s:[["🏡","Nanyang",22,72],["🔭","Luoyang",50,48],["🏔️","Longxi, a ovest",78,24]],d:[["⛵",86,74]],
  f:[["👶","La nascita nel 78 d.C.",0],["🐉","Il vaso presentato all'imperatore",1],["🌋","Il terremoto del 138 segnalato dal drago",2]],
  ex:"Zhang Heng nacque a Nanyang; a Luoyang fu Gran astronomo e presentò il vaso; nel 138 il drago segnalò il terremoto di Longxi."},
 {n:"La vita di Hua Tuo",bg:["#e6e0ee","#a092b8"],s:[["🌿","Qiao, oggi Bozhou",22,72],["🏯","Xu, la corte di Cao Cao",50,48],["🗾","Il Giappone",78,24]],d:[["🐫",14,20]],
  f:[["🐯","Le feste dei cinque animali",0],["📕","Il libro bruciato in prigione",1],["💤","L'anestesia di Hanaoka nel 1804",2]],
  ex:"A Bozhou si festeggia Hua Tuo con i cinque animali; alla corte di Cao Cao fu imprigionato; in Giappone Hanaoka Seishu si ispirò al mafeisan."},
 {n:"Le battaglie di Cao Cao",bg:["#e2ece4","#88a890"],s:[["🔥","Guandu, sul Fiume Giallo",22,72],["🐺","Il Monte del Lupo Bianco",50,48],["⛵","Chibi, sul Fiume Azzurro",78,24]],d:[["🐢",86,70]],
  f:[["🌾","I rifornimenti bruciati a Wuchao",0],["🏹","La vittoria sui Wuhuan",1],["🚣","Le barche in fiamme di Huang Gai",2]],
  ex:"A Guandu Cao Cao bruciò i rifornimenti di Yuan Shao; al Monte del Lupo Bianco vinse i Wuhuan; a Chibi la sua flotta fu bruciata."}
]};
MG.finehan=["intruso"];MG.storiaromanzo=["sort"];MG.ultimihan=["order"];MG.vasoterremoti=["dig"];MG.cinqueanimali=["diff"];MG.mappahan5=["place"];
Object.assign(UQ,{
 finehan:[`In che anno finì la dinastia Han?`,`220 d.C.`,[`184 d.C.`,`9 d.C.`,`105 d.C.`]],
 storiaromanzo:[`In che secolo fu scritto il romanzo I Tre Regni?`,`XIV secolo`,[`III secolo`,`X secolo`,`XIX secolo`]],
 ultimihan:[`Chi guidava la rivolta dei Turbanti gialli?`,`Zhang Jue`,[`Dong Zhuo`,`Yuan Shao`,`Liu Bei`]],
 vasoterremoti:[`Quanti draghi aveva il vaso di Zhang Heng?`,`Otto`,[`Due`,`Dodici`,`Cinque`]],
 cinqueanimali:[`Chi inventò il gioco dei cinque animali?`,`Hua Tuo`,[`Zhang Heng`,`Cao Cao`,`Zhang Zhongjing`]],
 mappahan5:[`Come si chiamava la bevanda che addormentava i malati di Hua Tuo?`,`Mafeisan`,[`Tsusensan`,`Shuowen`,`Wuqinxi`]]
});
