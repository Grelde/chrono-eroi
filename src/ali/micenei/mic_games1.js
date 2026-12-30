// ===== Oggetti della sala 1 dell'ala Minoici e Micenei (Creta e i palazzi minoici) =====
Object.assign(INTRUSI,{
 vetrinacnosso:{t:"Scova l'intruso: Creta minoica",rounds:[
  [["Cnosso","Festo","Malia","Micene"],"Cnosso, Festo e Malia sono palazzi di Creta; Micene è una cittadella della Grecia continentale."],
  [["Pithos","Rhyton","Cretula","Papiro"],"Pithos (grande vaso), rhyton (vaso per riti) e cretula (argilla con sigillo) sono oggetti minoici; il papiro era il supporto di scrittura egizio."],
  [["Minosse","Pasifae","Arianna","Cleopatra"],"Minosse, Pasifae e Arianna sono personaggi del mito cretese; Cleopatra è una regina d'Egitto vera."],
  [["Labrys","Corna di consacrazione","Dea dei serpenti","Aquila romana"],"La doppia ascia, le corna di consacrazione e le dee dei serpenti appartengono al mondo religioso minoico; l'aquila è il simbolo delle legioni romane."]]}
});
SORT.mitoostoriacreta={t:"Mito o storia?",bins:["📖 Mito","🏛️ Storia"],items:[["Zeus porta Europa a Creta come toro",0],["Dedalo costruisce il Labirinto",0],["Teseo esce con il filo di Arianna",0],["Sul colle di Kephala si vive dal 7000 a.C.",1],["Kalokairinos scava i magazzini nel 1878",1],["Molti palazzi di Creta bruciano verso il 1450 a.C.",1]]};
ORDERS.storiacnosso={t:"Metti in ordine: la storia di Cnosso",items:["Prime case sul colle di Kephala","Nasce il primo palazzo","Un terremoto distrugge il primo palazzo","Il secondo palazzo raggiunge il massimo splendore","I Micenei comandano a Cnosso","Evans comincia a scavare"]};
DIGS.discofesto=["💿","Hai liberato il disco di Festo! È un disco di argilla cotta largo circa 16 centimetri, trovato il 3 luglio 1908 dall'archeologo italiano Luigi Pernier a Festo. Su entrambi i lati ha 242 segni, di 45 tipi diversi, disposti a spirale. I segni furono impressi con timbri, uno per ogni simbolo, nell'argilla ancora morbida: per questo qualcuno lo chiama un antenato della stampa. La sua data è discussa e nessuno lo ha mai decifrato. Oggi è al Museo archeologico di Heraklion."];
DIFFS.saltotoro={t:"Trova le differenze: il salto del toro",a:["🐂","🤸","🌸","🏺","🐂","🤸","🌸","🏺","🐂","🤸","🌸","🏺","🐂","🤸","🌸","🏺"],d:[[1,"⚽"],[6,"🚗"],[11,"📺"],[12,"🎧"]],ex:"Nel mondo dei saltatori minoici c'erano tori, fiori e vasi: niente palloni, automobili, televisori o cuffie."};
PLACES.mappacreta1={t:"Metti al posto giusto: i palazzi di Creta",rounds:[
 {n:"I grandi palazzi",bg:["#e8e4d2","#a89a6c"],s:[["🏛️","Cnosso",48,30],["🌾","Festo",36,64],["🌅","Zakros",90,46]],d:[["🗼",12,86]],
  f:[["🐂","Il palazzo più grande, con la sala del trono",0],["💿","Il palazzo del disco trovato nel 1908",1],["⛵","Il palazzo dell'est, rivolto verso il Levante",2]],
  ex:"Cnosso, vicino a Heraklion, era il palazzo più grande; Festo, nel sud, ha dato il disco del 1908; Zakros, all'estremità est, guardava verso il Levante e l'Egitto."},
 {n:"Archivi della Lineare A",bg:["#e6e2d6","#98906c"],s:[["📜","Hagia Triada",32,62],["🏺","Chania",12,28],["🔏","Malia",60,30]],d:[["🗽",86,88]],
  f:[["📚","La villa con metà dei testi in Lineare A",0],["🏙️","L'antica Kydonia, con 99 tavolette",1],["🏛️","Il palazzo della costa nord, a est di Cnosso",2]],
  ex:"Hagia Triada, vicino a Festo, ha dato circa metà dei testi in Lineare A; Chania, l'antica Kydonia, è nell'ovest; Malia è un palazzo sulla costa nord, a est di Cnosso."},
 {n:"Monti e santuari",bg:["#e4e6d6","#8e9a78"],s:[["⛰️","Monte Iuktas",49,40],["🕳️","Monte Ida",30,44],["🌋","Thera",62,6]],d:[["🎡",88,88]],
  f:[["🙏","Il santuario di vetta vicino a Cnosso",0],["🏺","Il monte della grotta di Kamares",1],["🏝️","L'isola a nord di Creta, oggi Santorini",2]],
  ex:"Il monte Iuktas, alto 811 metri, aveva il santuario di vetta di Cnosso; sul monte Ida c'è la grotta di Kamares; Thera, oggi Santorini, è l'isola a nord di Creta."}
]};
MG.vetrinacnosso=["intruso"];MG.mitoostoriacreta=["sort"];MG.storiacnosso=["order"];MG.discofesto=["dig"];MG.saltotoro=["diff"];MG.mappacreta1=["place"];
Object.assign(UQ,{
 vetrinacnosso:[`Che cos'è un pithos?`,`Un grande vaso per conservare`,[`Un vaso per versare nei riti`,`Un sigillo d'argilla`,`Un'ascia a doppia lama`]],
 mitoostoriacreta:[`Chi chiamò «minoici» gli antichi Cretesi?`,`Arthur Evans`,[`Omero`,`Tucidide`,`Minos Kalokairinos`]],
 storiacnosso:[`Verso quando fu costruito il primo palazzo di Cnosso?`,`1900 a.C.`,[`7000 a.C.`,`1450 a.C.`,`1350 a.C.`]],
 discofesto:[`Quanti segni ci sono sul disco di Festo?`,`242`,[`45`,`16`,`1.400`]],
 saltotoro:[`Dov'è oggi l'affresco del salto del toro?`,`Al Museo archeologico di Heraklion`,[`Al British Museum`,`Al Louvre`,`Ad Atene`]],
 mappacreta1:[`Quale parola della Lineare A vuol dire probabilmente «totale»?`,`KU-RO`,[`PO-TO`,`TO-SO`,`A-SA-SA-RA`]]
});
