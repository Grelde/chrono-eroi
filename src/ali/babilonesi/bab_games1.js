// ===== Oggetti della sala 1 dell'ala Babilonesi (Hammurabi e l'antica Babilonia) =====
Object.assign(INTRUSI,{
 vetrinahammurabi:{t:"Scova l'intruso: Hammurabi e la sua Babilonia",rounds:[
  [["Larsa","Mari","Eshnunna","Menfi"],"Larsa, Mari ed Eshnunna furono prese da Hammurabi; Menfi era una città dell'Egitto."],
  [["Awilum","Mushkenum","Wardum","Senatore"],"Awilum, mushkenum e wardum (schiavo) sono i tre gruppi delle leggi di Hammurabi; il senatore è romano."],
  [["Ur-Nammu","Lipit-Ishtar","Eshnunna","Giustiniano"],"Ur-Nammu, Lipit-Ishtar ed Eshnunna hanno raccolte di leggi più antiche di Hammurabi; Giustiniano è un imperatore romano di duemila anni dopo."],
  [["Shamash","Aya","Mamu","Atena"],"Shamash, sua moglie Aya e Mamu, considerata loro figlia, erano divinità di Sippar; Atena è una dea greca."]]}
});
SORT.hammurabiosamsuiluna={t:"Hammurabi o Samsu-iluna?",bins:["⚖️ Hammurabi","☀️ Samsu-iluna"],items:[["Prese Larsa e vinse Rim-Sin",0],["Fece scrivere la stele delle leggi",0],["Fermò un fiume con una diga contro Eshnunna",0],["Sconfisse Rim-Sin II e Iluni",1],["Abbatté le mura di Ur e di Uruk",1],["Combatté contro i Cassiti nell'anno 9",1]]};
ORDERS.regnohammurabi={t:"Metti in ordine: da Hammurabi a Samsu-iluna",items:["Hammurabi cancella i debiti","L'Elam è respinto","Larsa cade","Mari è presa","Samsu-iluna governa con il padre","Scoppia la grande rivolta"]};
DIGS.stelecodice=["🪨","Hai liberato la stele delle leggi di Hammurabi! È di basalto nero, alta 2,25 metri, con circa 4.000 righe in cuneiforme accadico: prologo, 282 leggi ed epilogo. In cima Hammurabi sta davanti a Shamash. Fu portata a Susa come bottino dal re elamita Shutruk-Nakhunte; gli archeologi francesi la trovarono in tre pezzi tra il 1901 e il 1902. Dal 1904 è al Louvre."];
DIFFS.gagumsippar={t:"Trova le differenze: una casa del gagum di Sippar",a:["📜","🌾","🏠","☀️","📜","🌾","🏠","☀️","📜","🌾","🏠","☀️","📜","🌾","🏠","☀️"],d:[[2,"📱"],[5,"🚲"],[8,"🖨️"],[15,"💡"]],ex:"In una casa del gagum c'erano tavolette, orzo e il sole di Shamash: niente telefoni, biciclette, stampanti o lampadine."};
PLACES.mappababilonia1={t:"Metti al posto giusto: la Babilonia di Hammurabi",rounds:[
 {n:"Le conquiste di Hammurabi",bg:["#ece4cf","#b49a66"],s:[["🏙️","Babilonia",48,46],["🛡️","Larsa",70,74],["🏰","Mari",18,22]],d:[["🗼",88,12]],
  f:[["⚖️","La città del re delle leggi",0],["👑","Il regno di Rim-Sin, caduto verso il 1763 a.C.",1],["📜","La città di Zimri-Lim, presa verso il 1761 a.C.",2]],
  ex:"Babilonia era la città di Hammurabi; Larsa, il regno di Rim-Sin, cadde verso il 1763 a.C.; Mari, sull'Eufrate a nord-ovest, fu presa verso il 1761 a.C."},
 {n:"Sippar e i vicini",bg:["#e8e2d4","#a8946c"],s:[["☀️","Sippar",40,34],["💧","Eshnunna",62,26],["🏔️","Susa",86,50]],d:[["🗽",10,86]],
  f:[["🏠","La città del gagum delle naditu",0],["🌊","La città sul Diyala vinta con l'acqua",1],["🪨","La capitale dell'Elam dove finì la stele",2]],
  ex:"Sippar, città di Shamash, aveva il gagum delle naditu; Eshnunna, sul fiume Diyala, fu vinta da Hammurabi anche con l'acqua; Susa, capitale dell'Elam, è dove fu trovata la stele."},
 {n:"La crisi di Samsu-iluna",bg:["#e4e4d6","#8e9a78"],s:[["🧱","Uruk",66,66],["🌙","Ur",74,80],["🌾","Paese del Mare",88,88]],d:[["🎡",12,14]],
  f:[["🐂","Le mura di Gilgamesh abbattute",0],["📉","Città dove i documenti si interrompono dopo la rivolta",1],["🛶","Il regno delle paludi di Iluma-ilum",2]],
  ex:"Samsu-iluna abbatté le mura di Uruk e di Ur nell'anno 11; i documenti di Ur si fermano dopo la rivolta; nelle paludi del sud Iluma-ilum fondò il Paese del Mare."}
]};
MG.vetrinahammurabi=["intruso"];MG.hammurabiosamsuiluna=["sort"];MG.regnohammurabi=["order"];MG.stelecodice=["dig"];MG.gagumsippar=["diff"];MG.mappababilonia1=["place"];
Object.assign(UQ,{
 vetrinahammurabi:[`Come si chiamava il padre di Hammurabi?`,`Sin-muballit`,[`Sumu-la-El`,`Abi-eshuh`,`Rim-Sin`]],
 hammurabiosamsuiluna:[`Che cosa vuol dire il nome Samsu-iluna?`,`Il Sole è il nostro dio`,[`Porta del dio`,`Serva di Mamu`,`Fortezza del re`]],
 regnohammurabi:[`Verso quale anno cadde Larsa?`,`1763 a.C.`,[`1595 a.C.`,`1158 a.C.`,`1712 a.C.`]],
 stelecodice:[`Quante leggi contiamo sulla stele di Hammurabi?`,`282`,[`12`,`1000`,`26`]],
 gagumsippar:[`Quante naditu vivevano circa nel gagum di Sippar?`,`200`,[`20`,`2000`,`7`]],
 mappababilonia1:[`Chi fondò il Paese del Mare?`,`Iluma-ilum`,[`Iluni`,`Rim-Sin II`,`Puzur-Sin`]]
});
