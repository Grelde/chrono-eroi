// ===== Oggetti della sala 3 dell'ala India dei Veda (Il Buddha) =====
Object.assign(INTRUSI,{
 oggettimonaco:{t:"Scova l'intruso: il mondo del Buddha",rounds:[
  [["Ciotola","Tre vesti","Filtro per l'acqua","Corona d'oro"],"Ciotola, tre vesti e filtro erano tra i pochi oggetti di un monaco o una monaca; la corona d'oro era del palazzo che Siddhartha lasciò."],
  [["Lumbini","Bodh Gaya","Sarnath","Babilonia"],"Lumbini, Bodh Gaya e Sarnath sono luoghi della vita del Buddha; Babilonia è in Mesopotamia."],
  [["Ananda","Sariputta","Mahapajapati","Yajnavalkya"],"Ananda, Sariputta e Mahapajapati furono discepoli del Buddha; Yajnavalkya era il saggio delle Upanishad, più antico."],
  [["Anicca","Dukkha","Anatta","Atman"],"Anicca, dukkha e anatta sono le tre caratteristiche insegnate dal Buddha; l'atman, il sé eterno, è l'idea delle Upanishad che il Buddha rifiutava."]]}
});
SORT.buddhaoupanishad={t:"Upanishad o Buddha?",bins:["🧘 Upanishad","☸️ Buddha"],items:[["Il sé eterno, l'atman",0],["Tu sei quello",0],["Neti neti, non così",0],["Non c'è un sé fisso",1],["Le quattro nobili verità",1],["La via di mezzo",1]]};
ORDERS.vitadelbuddha={t:"Metti in ordine: la vita del Buddha",items:["Nasce nel giardino di Lumbini","Vede i quattro incontri","Lascia il palazzo a ventinove anni","Si risveglia a Bodh Gaya","Fa il primo discorso a Sarnath","Muore a Kushinagar"]};
DIGS.ciotolamonaco=["🥣","Hai liberato una ciotola per l'elemosina! Ogni mattina monaci e monache la portavano di casa in casa e mangiavano ciò che ricevevano, una volta al giorno, prima di mezzogiorno. Era uno dei pochissimi oggetti che possedevano."];
DIFFS.stupareliquie={t:"Trova le differenze: lo stupa delle reliquie",a:["🛕","🪷","☸️","🕯️","🌳","🙏","🛕","🪷","☸️","🕯️","🌳","🙏","🛕","🪷","☸️","🕯️"],d:[[1,"🏰"],[7,"⚔️"],[10,"💰"],[15,"🎮"]],ex:"Intorno a uno stupa si trovano fiori di loto, la ruota del Dharma, lampade, alberi e pellegrini che pregano: niente castelli, spade, sacchi di monete o videogiochi."};
PLACES.mappavedica3={t:"Metti al posto giusto: i luoghi del Buddha",rounds:[
 {n:"I grandi luoghi",bg:["#e6ecd4","#94a874"],s:[["👶","Lumbini",22,24],["🌳","Bodh Gaya",78,72],["☸️","Sarnath",50,48]],d:[["⛰️",86,14]],
  f:[["🌸","La nascita nel giardino",0],["✨","Il risveglio sotto l'albero",1],["🦌","Il primo discorso nel parco delle gazzelle",2]],
  ex:"Il Buddha nacque a Lumbini, si risvegliò a Bodh Gaya e fece il primo discorso a Sarnath; morì poi a Kushinagar."},
 {n:"Persone accanto al Buddha",bg:["#f3e6d0","#c9a26a"],s:[["👩","Mahapajapati",22,72],["🧑","Ananda",50,48],["🔨","Cunda",78,24]],d:[["🐘",14,18]],
  f:[["🚶‍♀️","Il cammino delle cinquecento donne",0],["📜","Così ho udito",1],["🍲","L'ultimo pasto",2]],
  ex:"Mahapajapati guidò le donne fino a Vesali; Ananda ricordò i discorsi, «così ho udito»; il fabbro Cunda offrì l'ultimo pasto."},
 {n:"Dopo il Buddha",bg:["#e0e8f0","#8aa4b8"],s:[["🏔️","Rajagriha",22,72],["🏙️","Vesali",50,48],["🌴","Sri Lanka",78,24]],d:[["🐫",86,80]],
  f:[["🗣️","Il primo concilio",0],["🪙","Il secondo concilio sul denaro",1],["🍃","I testi scritti su foglie di palma",2]],
  ex:"Il primo concilio fu vicino a Rajagriha, il secondo a Vesali circa cent'anni dopo; in Sri Lanka i testi furono scritti nel I secolo a.C."}
]};
MG.oggettimonaco=["intruso"];MG.buddhaoupanishad=["sort"];MG.vitadelbuddha=["order"];MG.ciotolamonaco=["dig"];MG.stupareliquie=["diff"];MG.mappavedica3=["place"];
Object.assign(UQ,{
 oggettimonaco:[`Quali sono i tre gioielli del buddhismo?`,`Buddha, Dharma e sangha`,[`Oro, argento e rame`,`Fuoco, acqua e terra`,`Re, sacerdote e guerriero`]],
 buddhaoupanishad:[`Come si chiama l'insegnamento del Buddha sul non-sé?`,`Anatta`,[`Atman`,`Akshara`,`Brahman`]],
 vitadelbuddha:[`A quanti anni circa morì il Buddha?`,`Ottanta`,[`Trentacinque`,`Cinquanta`,`Cento`]],
 ciotolamonaco:[`Quante volte al giorno mangiavano monaci e monache?`,`Una, prima di mezzogiorno`,[`Tre`,`Cinque`,`Solo di notte`]],
 stupareliquie:[`In quante parti furono divise le ceneri del Buddha?`,`Otto`,[`Due`,`Tre`,`Cento`]],
 mappavedica3:[`In quale città il Buddha fece il primo discorso?`,`Sarnath`,[`Lumbini`,`Kushinagar`,`Rajagriha`]]
});
