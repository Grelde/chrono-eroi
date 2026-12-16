// ===== Oggetti della sala 4 dell'ala Minoici e Micenei (Pilo e la Lineare B) =====
Object.assign(INTRUSI,{
 vetrinapilo:{t:"Scova l'intruso: Pilo",rounds:[
  [["Megaron","Archivio","Vasca da bagno","Porta dei Leoni"],"Megaron, archivio e vasca da bagno si trovano nel palazzo di Pilo; la Porta dei Leoni è a Micene."],
  [["Nestore","Antiloco","Telemaco","Minosse"],"Nestore, suo figlio Antiloco e Telemaco, che lo visita nell'Odissea, sono legati a Pilo nel mito; Minosse è il re di Creta."],
  [["Kober","Bennett","Chadwick","Schliemann"],"Kober, Bennett e Chadwick lavorarono alla decifrazione della Lineare B; Schliemann scavò Troia e Micene."],
  [["Agata","Anelli d'oro","Elmo di zanne","Maschera d'oro"],"Agata, anelli d'oro ed elmo di zanne vengono dalla tomba del guerriero del grifone; le maschere d'oro vengono dal Circolo A di Micene."]]}
});
SORT.parolelineareb={t:"Che cosa vuol dire?",bins:["👥 Persone e titoli","🏺 Luoghi e cose"],items:[["wa-na-ka (wanax, il re)",0],["ra-wa-ke-ta (lawagetas)",0],["da-mo (damos, la comunità)",0],["ko-no-so (Cnosso)",1],["pu-ro (Pilo)",1],["ti-ri-po-de (tripodi)",1]]};
ORDERS.decifrazione={t:"Metti in ordine: la decifrazione della Lineare B",items:["Evans mostra le tavolette al giovane Ventris","Blegen trova l'archivio di Pilo","Alice Kober scopre i terzetti","Bennett pubblica le tavolette di Pilo","Ventris annuncia il greco alla radio","La tavoletta dei tripodi conferma la scoperta"]};
DIGS.agatapilo=["💎","Hai liberato l'agata della battaglia di Pilo! È una pietra a forma di mandorla, lunga circa 3,5 centimetri, con montature d'oro, trovata nel 2015 nella tomba del guerriero del grifone. Era coperta di calcare e sembrava una perla qualunque: dopo circa un anno di pulizia, nel 2017, rivelò una battaglia. Un guerriero ha già abbattuto un nemico e affonda la spada nel collo di un secondo, che porta uno scudo a forma di otto; un terzo giace a terra. Alcuni dettagli si vedono bene solo con una lente: come l'artigiano, forse cretese, riuscisse a farli è ancora discusso."];
DIFFS.archiviopilo={t:"Trova le differenze: l'archivio di Pilo",a:["📜","🐑","🏺","🐎","📜","🐑","🏺","🐎","📜","🐑","🏺","🐎","📜","🐑","🏺","🐎"],d:[[1,"💻"],[7,"🚜"],[10,"📱"],[12,"🖨️"]],ex:"Gli scribi di Pilo contavano su tavolette d'argilla pecore, vasi e cavalli: niente computer, trattori, telefoni o stampanti."};
PLACES.mappapilo1={t:"Metti al posto giusto: Pilo e la Lineare B",rounds:[
 {n:"Il regno di Pilo",bg:["#e6ead8","#8a9a6c"],s:[["🏛️","Palazzo di Nestore",40,26],["⚓","Pilo moderna",34,80],["🦅","Tomba del grifone",46,32]],d:[["🗽",88,88]],
  f:[["📜","La collina di Englianos con l'archivio",0],["🌊","La cittadina sulla baia, 17 km più a sud",1],["⚔️","La tomba a fossa scoperta nel 2015",2]],
  ex:"Il palazzo è sulla collina di Englianos; la tomba del guerriero del grifone è poco lontano; la Pilo moderna si trova circa 17 km più a sud, sulla baia."},
 {n:"Archivi in Lineare B",bg:["#ece4d4","#a08c6c"],s:[["🐂","Cnosso",60,86],["🏛️","Pilo",16,52],["🦁","Micene",44,36]],d:[["🗼",88,12]],
  f:[["🗺️","Il palazzo di Creta dove si leggeva ko-no-so",0],["🔥","Il palazzo cotto dall'incendio, con circa mille tavolette nel 1939",1],["👑","La cittadella della Porta dei Leoni",2]],
  ex:"Le tavolette in Lineare B vengono da Cnosso, a Creta, da Pilo, in Messenia, da Micene e da altri luoghi come Tebe."},
 {n:"La strada della decifrazione",bg:["#e4e6ec","#7d8aa2"],s:[["📻","Londra",72,44],["🗽","New York",12,40],["🎓","Cambridge",76,30]],d:[["🎡",44,88]],
  f:[["🏛️","La città della mostra del 1936 e della BBC",0],["🗂️","La città dove Alice Kober studiava i terzetti",1],["📚","L'università di John Chadwick",2]],
  ex:"A Londra Ventris incontrò Evans nel 1936 e parlò alla BBC nel 1952; a New York lavorava Alice Kober; a Cambridge insegnava John Chadwick."}
]};
MG.vetrinapilo=["intruso"];MG.parolelineareb=["sort"];MG.decifrazione=["order"];MG.agatapilo=["dig"];MG.archiviopilo=["diff"];MG.mappapilo1=["place"];
Object.assign(UQ,{
 vetrinapilo:[`Chi scoprì il palazzo di Pilo nel 1939?`,`Carl Blegen`,[`Heinrich Schliemann`,`Arthur Evans`,`Jack Davis`]],
 parolelineareb:[`Come si chiamava il re nelle tavolette in Lineare B?`,`Wanax`,[`Lawagetas`,`Damos`,`Potnia`]],
 decifrazione:[`In che anno Ventris annunciò alla radio che la Lineare B era greco?`,`Nel 1952`,[`Nel 1936`,`Nel 1939`,`Nel 1956`]],
 agatapilo:[`In che anno fu scoperta la tomba del guerriero del grifone?`,`Nel 2015`,[`Nel 1939`,`Nel 2017`,`Nel 1952`]],
 archiviopilo:[`Perché le tavolette di Pilo si sono conservate?`,`L'incendio del palazzo le cosse`,[`Erano di pietra`,`Erano chiuse in vasi d'oro`,`Le salvò Blegen dal fuoco`]],
 mappapilo1:[`Chi scoprì i «terzetti» della Lineare B?`,`Alice Kober`,[`Emmett Bennett`,`John Chadwick`,`Sharon Stocker`]]
});
