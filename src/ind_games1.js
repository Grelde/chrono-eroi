// ===== Oggetti della sala 1 dell'ala Civiltà dell'Indo (i primi villaggi) =====
Object.assign(INTRUSI,{
 villaggiindo:{t:"Scova l'intruso: dai villaggi alle città",rounds:[
  [["Mehrgarh","Amri","Kot Diji","Babilonia"],"Mehrgarh, Amri e Kot Diji sono siti della valle dell'Indo; Babilonia era in Mesopotamia."],
  [["Orzo","Grano","Zebù","Mais"],"Orzo, grano e zebù erano la base di Mehrgarh; il mais viene dall'America e arrivò in Asia solo dopo il 1500 d.C."],
  [["Steatite","Lapislazzuli","Turchese","Plastica"],"Steatite, lapislazzuli e turchese servivano per le perline di Mehrgarh; la plastica è un materiale moderno."],
  [["Il campo arato di Kalibangan","Le strade diritte di Rehman Dheri","Le mura di Kot Diji","I palazzi d'oro dei re dell'Indo"],"Campo arato, strade diritte e mura sono scoperte del primo harappano; nell'Indo non si sono trovati palazzi d'oro di re."]]}
});
SORT.mehrgarhkotdiji={t:"Mehrgarh o Kot Diji?",bins:["🌾 Mehrgarh (dal 7000 a.C.)","🏺 Kot Diji (3300-2600 a.C.)"],items:[["I denti forati col trapano ad arco",0],["I cesti spalmati di bitume",0],["I fili di cotone nella perlina di rame",0],["Le giare con la fascia scura sull'orlo",1],["Le mura di calcare e mattoni con i bastioni",1],["Lo strato di cenere del 2600 a.C.",1]]};
ORDERS.dalvillaggioallacitta={t:"Metti in ordine: dal villaggio alla città",items:["Nasce il villaggio di Mehrgarh (verso il 7000 a.C.)","Arriva la ceramica a Mehrgarh (verso il 5500 a.C.)","Comincia la cultura di Amri (verso il 3600 a.C.)","Rehman Dheri, il rettangolo murato (verso il 3300 a.C.)","Il campo arato di Kalibangan (verso il 2800 a.C.)","Nascono le città harappane (verso il 2600 a.C.)"]};
DIGS.dentemehrgarh=["🦷","Hai liberato un molare di Mehrgarh! Ha tra 7.500 e 9.000 anni e un piccolo buco fatto con il trapano ad arco. I bordi del buco sono lisci: il paziente continuò a masticare per mesi o anni dopo la cura."];
DIFFS.giarakotdiji={t:"Trova le differenze: la bottega del vasaio di Kot Diji",a:["🏺","🔥","🐟","🌾","🪨","🐂","🏺","🔥","🐟","🌾","🪨","🐂","🏺","🔥","🐟","🌾"],d:[[2,"🍕"],[6,"📱"],[10,"🚜"],[13,"💡"]],ex:"Nella bottega ci sono giare, il fuoco del forno, decorazioni a squame di pesce, orzo, selce e zebù: niente pizza, telefoni, trattori o lampadine!"};
PLACES.mappaindo1={t:"Metti al posto giusto: i primi villaggi dell'Indo",rounds:[
 {n:"I villaggi di agricoltori",bg:["#ece2cc","#b99a6a"],s:[["🌾","Mehrgarh, ai piedi del Belucistan",22,72],["🏘️","Nausharo, poco lontano",50,48],["⛰️","Il passo del Bolan",78,24]],d:[["🐫",86,74]],
  f:[["🦷","I denti forati col trapano",0],["🏺","La cittadina che continua Mehrgarh",1],["🛤️","La strada verso l'Afghanistan e l'Iran",2]],
  ex:"A Mehrgarh si trovarono i denti forati; quando fu abbandonata la vita continuò a Nausharo; il passo del Bolan collega la valle dell'Indo con le terre a ovest."},
 {n:"Il primo harappano",bg:["#e6dcc8","#a88e6a"],s:[["🏺","Kot Diji, nel Sindh",22,72],["📐","Rehman Dheri, a nord",50,48],["🪨","Le colline di Rohri",78,24]],d:[["🐘",14,20]],
  f:[["🧱","Le mura di calcare con i bastioni",0],["🛣️","Il rettangolo murato con strade diritte",1],["🔪","La selce per le lame di tutta la valle",2]],
  ex:"Kot Diji aveva mura di calcare e mattoni; Rehman Dheri era un insediamento pianificato; le colline di Rohri rifornivano di selce molte città."},
 {n:"Lungo i fiumi",bg:["#e0e8dc","#8aa486"],s:[["🌊","Amri, sulla riva destra dell'Indo",22,72],["🚜","Kalibangan, sul Ghaggar",50,48],["✏️","Harappa, sul Ravi",78,24]],d:[["⛵",86,70]],
  f:[["🎨","I vasi dipinti dal 3600 a.C.",0],["〰️","Il campo arato con solchi incrociati",1],["🔣","I segni incisi sui cocci della fase di Ravi",2]],
  ex:"Amri dà il nome a una cultura dal 3600 a.C.; a Kalibangan c'è il campo arato di circa 2800 a.C.; ad Harappa i cocci della fase di Ravi hanno segni forse antenati della scrittura."}
]};
MG.villaggiindo=["intruso"];MG.mehrgarhkotdiji=["sort"];MG.dalvillaggioallacitta=["order"];MG.dentemehrgarh=["dig"];MG.giarakotdiji=["diff"];MG.mappaindo1=["place"];
Object.assign(UQ,{
 villaggiindo:[`Quale animale fu addomesticato nell'Asia del sud, a Mehrgarh o nei dintorni?`,`Lo zebù`,[`Il cavallo`,`Il cammello`,`Il gatto`]],
 mehrgarhkotdiji:[`Chi scavò Kot Diji nel 1955 e nel 1957?`,`Fazal Ahmed Khan`,[`John Marshall`,`Jean-François Jarrige`,`Luigi Pio Tessitori`]],
 dalvillaggioallacitta:[`Verso quale anno nascono le città harappane?`,`2600 a.C.`,[`7000 a.C.`,`1500 a.C.`,`326 a.C.`]],
 dentemehrgarh:[`Quanti denti forati furono descritti su Nature nel 2006?`,`Undici`,[`Due`,`Cento`,`Mille`]],
 giarakotdiji:[`Che cosa è dipinto sull'orlo delle giare di Kot Diji?`,`Una larga fascia scura`,[`Una scritta`,`Un ritratto di re`,`Un elefante`]],
 mappaindo1:[`Quale italiano notò per primo il sito di Kalibangan?`,`Luigi Pio Tessitori`,[`Marco Polo`,`Giuseppe Tucci`,`Alfredo Coppa`]]
});
