// ===== Oggetti della sala 3 dell'ala Celti (la Britannia) =====
Object.assign(INTRUSI,{
 vetrinabritannia:{t:"Scova l'intruso: la Britannia dell'età del ferro",rounds:[
  [["Orzo","Farro","Fave","Mais"],"Orzo, farro e fave si coltivavano in Britannia; il mais arrivò dall'America molti secoli dopo."],
  [["Fuso","Telaio","Pesi di argilla","Macchina da cucire"],"Fuso, telaio e pesi di argilla servivano a filare e tessere; la macchina da cucire è moderna."],
  [["Iceni","Briganti","Dumnoni","Aztechi"],"Iceni, Briganti e Dumnoni erano popoli della Britannia; gli Aztechi vivevano in Messico."],
  [["Thule","Belerion","Ictis","Galazia"],"Thule, Belerion e Ictis compaiono nel racconto di Pitea; la Galazia è in Anatolia."]]}
});
SORT.casaocampo={t:"In casa o fuori nei campi?",bins:["🛖 In casa","🌾 Nei campi"],items:[["Focolare",0],["Telaio",0],["Macina",0],["Aratro",1],["Falcetto per mietere",1],["Gregge al pascolo",1]]};
ORDERS.viaggiopitea={t:"Metti in ordine: il viaggio di Pitea",items:["Parte da Massalia","Raggiunge l'oceano Atlantico","Gira intorno alla Britannia","Sente parlare di Thule","Torna e scrive Sull'Oceano","Secoli dopo Strabone lo critica"]};
DIGS.scavowoodbury=["🥇","Hai scavato a Little Woodbury, vicino a Salisbury! Nelle estati del 1938 e 1939 Gerhard Bersu trovò le buche dei pali di una grande casa rotonda, larga fino a quindici metri, e circa centonovanta fosse per conservare il grano. Da allora si capì meglio come era fatta una fattoria dell'età del ferro."];
DIFFS.fattoriabritanna={t:"Trova le differenze: la fattoria britanna",a:["🐑","🌾","🔥","🛖","🐂","🐖","🧺","🐕","🐑","🌾","🔥","🛖","🐂","🐖","🧺","🐕"],d:[[2,"💡"],[7,"🤖"],[9,"🌽"],[12,"🚜"]],ex:"In una fattoria britanna c'erano pecore, buoi, maiali, cani, grano e fuoco: niente lampadine, robot, mais o trattori."};
PLACES.mappabritannia={t:"Metti al posto giusto: la Britannia",rounds:[
 {n:"L'isola di Pitea",bg:["#dce9ee","#3f6f8a"],s:[["⛏️","Cornovaglia",28,78],["🧊","Estremo nord",48,14],["⚓","Massalia",80,86]],d:[["🌵",86,30]],
  f:[["🪙","Qui si estraeva lo stagno",0],["🌞","Qui d'estate le notti sono brevissime",1],["⛵","Da qui partì Pitea",2]],
  ex:"Lo stagno veniva dalla Cornovaglia, le notti brevissime sono del nord e Pitea partì da Massalia, l'odierna Marsiglia."},
 {n:"Siti dell'età del ferro",bg:["#e6ecd8","#6f8a4a"],s:[["🏰","Dorset",40,76],["🛖","Vicino a Salisbury",58,66],["🏝️","Isola di Man",30,36]],d:[["🐫",84,20]],
  f:[["🛡️","La grande fortezza di Maiden Castle",0],["🕳️","La fattoria di Little Woodbury",1],["🔒","Dove Bersu fu internato",2]],
  ex:"Maiden Castle è nel Dorset, Little Woodbury vicino a Salisbury e l'Isola di Man sta tra Inghilterra e Irlanda."}
]};
MG.vetrinabritannia=["intruso"];MG.casaocampo=["sort"];MG.viaggiopitea=["order"];MG.scavowoodbury=["dig"];MG.fattoriabritanna=["diff"];MG.mappabritannia=["place"];
Object.assign(UQ,{
 vetrinabritannia:[`Che forma avevano di solito le case in Britannia?`,`Rotonda`,[`A piramide`,`A croce`,`A ferro di cavallo`]],
 casaocampo:[`Dove si conservava parte del grano?`,`In fosse nel terreno`,[`In barili di ferro`,`In fondo al fiume`,`Sugli alberi`]],
 viaggiopitea:[`Da quale città partì Pitea?`,`Massalia`,[`Atene`,`Cartagine`,`Roma`]],
 scavowoodbury:[`Chi scavò a Little Woodbury?`,`Gerhard Bersu`,[`Howard Carter`,`Paul Vouga`,`Johann Ramsauer`]],
 fattoriabritanna:[`Con che cosa si filava la lana?`,`Con il fuso`,[`Con l'aratro`,`Con la macina`,`Con il falcetto`]],
 mappabritannia:[`Come si chiama oggi la Belerion di Pitea?`,`Cornovaglia`,[`Scozia`,`Galles`,`Irlanda`]]
});
