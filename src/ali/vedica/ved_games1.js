// ===== Oggetti della sala 1 dell'ala India dei Veda (Inni, fuoco e cavalli) =====
Object.assign(INTRUSI,{
 deivedici:{t:"Scova l'intruso: il mondo del Rigveda",rounds:[
  [["Agni","Indra","Varuna","Giove"],"Agni, Indra e Varuna sono dèi del Rigveda; Giove è il re degli dèi romani."],
  [["Vishvamitra","Vasishtha","Ghosha","Omero"],"Vishvamitra, Vasishtha e Ghosha sono poeti del Rigveda; Omero è il poeta greco dell'Iliade."],
  [["Ghee","Latte","Orzo","Pomodoro"],"Ghee, latte e orzo erano cibi vedici; il pomodoro arrivò dall'America molti secoli dopo."],
  [["Parushni","Vipash","Shutudri","Nilo"],"Parushni, Vipash e Shutudri sono fiumi del Punjab nominati negli inni; il Nilo scorre in Egitto."]]}
});
SORT.indoovedico={t:"Civiltà dell'Indo o età del Rigveda?",bins:["🏛️ Civiltà dell'Indo","🔥 Età del Rigveda"],items:[["Città di mattoni cotti",0],["Sigilli con l'unicorno",0],["Carri a buoi con ruote piene",0],["Inni tramandati a memoria",1],["Carri leggeri con ruote a raggi",1],["Villaggi di legno e paglia",1]]};
ORDERS.dallesteppealgange={t:"Metti in ordine: dalle steppe al Gange",items:["Nelle steppe nasce il carro a raggi","Gruppi di allevatori si spostano verso sud","Nel Punjab si compongono gli inni","Sudas vince la battaglia dei dieci re","Bharata e Puru formano i Kuru","Il centro vedico si sposta verso il Gange"]};
DIGS.carrovedico=["🛞","Hai liberato una ruota a raggi! È leggera, fatta di legno curvato, ben diversa dalle ruote piene dei carri dell'Indo. Ruote così rendevano veloci i carri da guerra e da corsa cantati negli inni del Rigveda."];
DIFFS.ritualefuoco={t:"Trova le differenze: il rito del fuoco",a:["🔥","🥛","🌾","🍯","🐄","🎶","🔥","🥛","🌾","🍯","🐄","🎶","🔥","🥛","🌾","🍯"],d:[[3,"🏛️"],[6,"💡"],[10,"🪙"],[13,"📜"]],ex:"Lo yajna si faceva all'aperto con fuoco, latte, orzo, miele, vacche e canti: niente templi di pietra, lampadine, monete o rotoli scritti."};
PLACES.mappavedica1={t:"Metti al posto giusto: inni, fuoco e cavalli",rounds:[
 {n:"I fiumi degli inni",bg:["#e6ecd4","#94a874"],s:[["🌊","La Parushni, oggi Ravi",22,72],["🏞️","Il Vipash e lo Shutudri",50,48],["💧","La Sarasvati",78,24]],d:[["🐄",86,74]],
  f:[["⚔️","La battaglia dei dieci re",0],["🗣️","Vishvamitra parla ai fiumi",1],["🙏","La migliore dei fiumi, lodata come dea",2]],
  ex:"Sulla Parushni si combatté la battaglia dei dieci re; ai fiumi Vipash e Shutudri parlò Vishvamitra; la Sarasvati è lodata come la migliore dei fiumi."},
 {n:"Gli dèi",bg:["#f3e6d0","#c9a26a"],s:[["🔥","Agni",22,72],["⚡","Indra",50,48],["🌅","Ushas",78,24]],d:[["🐎",14,20]],
  f:[["🪔","Il messaggero che porta le offerte",0],["🐍","Il vincitore del serpente Vritra",1],["🚪","Colei che apre le porte del cielo",2]],
  ex:"Agni porta le offerte agli dèi; Indra sconfigge Vritra; Ushas, l'aurora, apre le porte del cielo."},
 {n:"Lontano dall'India",bg:["#e0e8f0","#8aa4b8"],s:[["🌾","Le steppe",22,72],["🏺","Il regno di Mitanni",50,48],["📖","L'Iran dell'Avesta",78,24]],d:[["⛵",86,8]],
  f:[["🛞","I carri a raggi di Sintashta",0],["📜","Il trattato con Indra e Varuna",1],["🍶","La bevanda sacra haoma",2]],
  ex:"Nelle steppe ci sono i carri di Sintashta; in Mitanni il trattato con gli dèi vedici; nell'Avesta iranico l'haoma, fratello del soma."}
]};
MG.deivedici=["intruso"];MG.indoovedico=["sort"];MG.dallesteppealgange=["order"];MG.carrovedico=["dig"];MG.ritualefuoco=["diff"];MG.mappavedica1=["place"];
Object.assign(UQ,{
 deivedici:[`A quale dio è dedicato il primo inno del Rigveda?`,`Agni`,[`Indra`,`Varuna`,`Soma`]],
 indoovedico:[`Quanti inni contiene il Rigveda?`,`1028`,[`108`,`10`,`10.000`]],
 dallesteppealgange:[`Quale popolo nacque dall'unione di Bharata e Puru?`,`I Kuru`,[`I Mitanni`,`I Tritsu`,`I Maurya`]],
 carrovedico:[`Quale cultura delle steppe ha alcuni dei carri a raggi più antichi?`,`Sintashta`,[`Harappa`,`Mitanni`,`Andronovo moderna`]],
 ritualefuoco:[`Come si chiama il burro chiarificato offerto nel fuoco?`,`Ghee`,[`Soma`,`Sura`,`Yava`]],
 mappavedica1:[`Come si chiama oggi il fiume Parushni?`,`Ravi`,[`Gange`,`Beas`,`Sutlej`]]
});
