// ===== Celti e Nord Europa (800 a.C. - I secolo d.C. circa), ala aperta il 25/12 =====
// 5 sale da 3 livelli (verde, giallo, rosso): celti (Hallstatt: il sale e i principi), celti2 (La Tène),
// celti3 (La Britannia dell'età del ferro), celti4 (Druidi, dèi e torbiere), celti5 (Celti contro Roma).
// Le sale si scrivono una alla volta: tutte le cinque sale sono scritte.
const CELT_LES=()=>({salinaro:CELT_SALINARO,hochdorf:CELT_HOCHDORF,ramsauer:CELT_RAMSAUER,forgiatore:CELT_FORGIATORE,brenno:CELT_BRENNO,vouga:CELT_VOUGA,contadina:CELT_CONTADINA,pitea:CELT_PITEA,bersu:CELT_BERSU,druido:CELT_DRUIDO,tollund:CELT_TOLLUND,glob:CELT_GLOB,vercingetorige:CELT_VERCINGETORIGE,boudicca:CELT_BOUDICCA,wheeler:CELT_WHEELER});
const CELT_NPCS=LK=>{const T=(id,room,gx,gy,name,sub,look,f)=>Object.assign({id,room,gx,gy,name,sub,lessons:(CELT_LES()[id]||[]),look},f?{f:true}:{});
const V=(id,room,gx,gy,name,chat,look,f)=>Object.assign({id,room,gx,gy,name,chat,look},f?{f:true}:{});
const sk1="#e2b48a",sk2="#d8a878",sk3="#f1c27d",sk4="#c99a6a";
return [
 V("brigid","celti",9,20.2,"Guida Brigid",["Benvenuto tra i Celti e i popoli del Nord! Cinque sale: Hallstatt, La Tène, la Britannia, druidi e torbiere, i Celti contro Roma.", "In ogni sala i tre livelli ripropongono lo stesso periodo con domande sempre più difficili: verde, giallo, rosso.", "Puoi studiare tutte e cinque le sale, nell'ordine che preferisci."],LK(sk1,"#c2410c","long","dress","#166534","#facc15","none"),1),
 T("salinaro","celti",6,10,"Giovane minatore di sale","La miniera di Hallstatt",LK(sk3,"#7a4a1a","short","tunic","#166534","#f5f5f4","none")),
 T("hochdorf","celti",10,6,"Il principe di Hochdorf","Banchetti, oro e potere",LK(sk2,"#5a3a1a","long","tunic","#7c2d12","#facc15","crown")),
 T("ramsauer","celti",10,14,"Johann Georg Ramsauer","Lo scavo del cimitero",LK(sk3,"#9ca3af","short","tunic","#334155","#f5f5f4","none")),
 T("forgiatore","celti2",6,10,"Fabbro di La Tène","Ferro, spade e torque",LK(sk2,"#3a2a1a","short","tunic","#1f2937","#f59e0b","none")),
 T("brenno","celti2",10,6,"Brenno, capo dei Galli","La marcia su Roma",LK(sk3,"#b45309","long","tunic","#7f1d1d","#facc15","crown")),
 T("vouga","celti2",10,14,"Paul Vouga, archeologo","Gli scavi di La Tène",LK(sk3,"#9ca3af","short","tunic","#334155","#f5f5f4","none")),
 T("contadina","celti3",6,10,"Contadina britanna","La casa rotonda",LK(sk1,"#b45309","long","dress","#15803d","#f5f5f4","none"),1),
 T("pitea","celti3",10,6,"Pitea di Massalia","Il viaggio verso il Nord",LK(sk3,"#5a3a1a","short","toga","#f5f5f4","#1d4ed8","none")),
 T("bersu","celti3",10,14,"Gerhard Bersu, archeologo","Little Woodbury",LK(sk3,"#cccccc","bald","tunic","#1f2937","#f5f5f4","none")),
 T("druido","celti4",6,10,"Druido","Boschi, acque e dèi",LK(sk3,"#e7e5e4","long","toga","#f5f5f4","#166534","none")),
 T("tollund","celti4",10,6,"L'uomo di Tollund","La torbiera danese",LK(sk4,"#5a3a1a","short","tunic","#4a3a2a","#8a6a3a","none")),
 T("glob","celti4",10,14,"P. V. Glob, archeologo","Il popolo delle paludi",LK(sk3,"#9ca3af","short","tunic","#1f2937","#f5f5f4","none")),
 T("vercingetorige","celti5",6,10,"Vercingetorige","Alesia contro Cesare",LK(sk2,"#b45309","long","tunic","#7f1d1d","#facc15","none")),
 T("boudicca","celti5",10,6,"Boudicca, regina degli Iceni","La rivolta in Britannia",LK(sk1,"#c2410c","long","dress","#166534","#facc15","band"),1),
 T("wheeler","celti5",10,14,"Mortimer Wheeler, archeologo","Gli scavi di Maiden Castle",LK(sk3,"#9ca3af","short","tunic","#334155","#f5f5f4","none")),
 V("vce_nora","celti",14,6.5,"Nora, geologa",["Il sale di Hallstatt si è formato da un antico mare che è evaporato milioni di anni fa.", "Il sale conserva cuoio, stoffe e legno che nella terra normale marcirebbero.", "Ancora oggi intorno a Hallstatt si producono sale e salamoia."],LK(sk1,"#3a2a1a","long","dress","#166534","#f5f5f4","none"),1),
 V("vce_luca","celti",6,14,"Luca, studente",["La parola «Celti» viene dal greco Keltoi.", "La prima età del ferro in Europa centrale si chiama cultura di Hallstatt.", "Hallstatt non era un regno: c'erano molti villaggi e molti signori diversi."],LK(sk2,"#3a2a1a","short","tunic","#1d4ed8","#f5f5f4","none")),
 V("vce_greta","celti",2.8,10.5,"Greta, orafa",["Il torque è un collare rigido d'oro, di bronzo o di ferro.", "La fibula è una spilla per chiudere il mantello: cambiava forma secondo le mode.", "L'ambra arrivava dalle coste del Baltico fino alle Alpi."],LK(sk3,"#3a2a1a","long","dress","#a16207","#f5f5f4","none"),1),
 V("vce_tom","celti2",14,6.5,"Tom, collezionista",["La Tène è un sito sul lago di Neuchâtel, in Svizzera.", "Lo stile di La Tène ama le linee curve, le spirali e gli animali fantastici.", "La cultura di La Tène va circa dal 450 a.C. alla conquista romana."],LK(sk4,"#3a2a1a","short","tunic","#7c3aed","#f5f5f4","none")),
 V("vce_ines","celti2",6,14,"Ines, fabbra",["Le spade si forgiavano scaldando e battendo il ferro molte volte.", "I Celti usavano il carro leggero a due ruote.", "Nel lago di La Tène si sono trovate molte armi."],LK(sk1,"#3a2a1a","long","dress","#9f1239","#f5f5f4","none"),1),
 V("vce_ugo","celti2",2.8,10.5,"Ugo, guida",["Intorno al 390 a.C. un esercito di Galli guidato da Brenno saccheggiò Roma.", "Gruppi celtici arrivarono fino a Delfi e in Anatolia.", "I Galati dell'Anatolia erano di origine celtica."],LK(sk2,"#3a2a1a","short","tunic","#166534","#f5f5f4","none")),
 V("vce_emma","celti3",14,6.5,"Emma, guida inglese",["In Britannia molte case dell'età del ferro erano rotonde, con il tetto di paglia.", "Sulle colline si costruivano recinti fortificati, gli hillfort.", "Le lingue celtiche vivono ancora in Galles, Irlanda, Scozia e Bretagna."],LK(sk3,"#3a2a1a","long","dress","#1d4ed8","#f5f5f4","none"),1),
 V("vce_piero","celti3",6,14,"Piero, marinaio",["Pitea di Massalia navigò verso il Nord nel IV secolo a.C.", "Il suo libro è andato perduto: ne conosciamo solo citazioni.", "Lo stagno della Cornovaglia serviva a fare il bronzo."],LK(sk4,"#3a2a1a","short","tunic","#a16207","#f5f5f4","none")),
 V("vce_anna","celti3",2.8,10.5,"Anna, ricercatrice",["Gli archeologi riconoscono una casa di legno scomparsa dalle buche dei pali.", "Il farro e l'orzo si conservavano in fosse scavate nel terreno.", "Si allevavano soprattutto pecore e buoi."],LK(sk1,"#3a2a1a","long","dress","#7c3aed","#f5f5f4","none"),1),
 V("vce_lars","celti4",14,6.5,"Lars, custode danese",["Le torbiere sono terreni umidi e acidi che conservano la pelle e le stoffe.", "L'uomo di Tollund fu trovato nel 1950 in Danimarca.", "Nelle torbiere si sono trovati anche oggetti offerti agli dèi."],LK(sk2,"#3a2a1a","short","tunic","#9f1239","#f5f5f4","none")),
 V("vce_sara","celti4",6,14,"Sara, studentessa",["Dei druidi scrivono soprattutto autori greci e romani, come Cesare.", "I druidi non mettevano per iscritto i loro insegnamenti.", "Il calderone di Gundestrup, d'argento, fu trovato in Danimarca nel 1891."],LK(sk3,"#3a2a1a","long","dress","#166534","#f5f5f4","none"),1),
 V("vce_elia","celti4",2.8,10.5,"Elia, botanico",["Il muschio di torbiera cresce in alto mentre sotto si accumula la torba.", "Plinio racconta che i druidi onoravano il vischio.", "Laghi, sorgenti e paludi erano luoghi di offerte."],LK(sk4,"#3a2a1a","short","tunic","#1d4ed8","#f5f5f4","none")),
 V("vce_carla","celti5",14,6.5,"Carla, professoressa",["Cesare conquistò la Gallia tra il 58 e il 50 a.C.", "Vercingetorige si arrese ad Alesia nel 52 a.C.", "Quello che sappiamo di queste guerre viene in gran parte dai vincitori."],LK(sk1,"#3a2a1a","long","dress","#a16207","#f5f5f4","none"),1),
 V("vce_marco","celti5",6,14,"Marco, appassionato",["I Romani invasero la Britannia nel 43 d.C. sotto l'imperatore Claudio.", "La rivolta di Boudicca scoppiò nel 60 o 61 d.C.", "Camulodunum, Londinium e Verulamium furono incendiate dai ribelli."],LK(sk2,"#3a2a1a","short","tunic","#7c3aed","#f5f5f4","none")),
 V("vce_iris","celti5",2.8,10.5,"Iris, viaggiatrice",["La Britannia a nord del vallo di Adriano rimase in gran parte fuori dall'impero.", "In Irlanda i Romani non portarono le legioni a conquistare.", "Molte storie celtiche furono scritte secoli dopo, da monaci."],LK(sk3,"#3a2a1a","long","dress","#9f1239","#f5f5f4","none"),1)
];};
const CELT_SEQ=()=>["salinaro", "hochdorf", "ramsauer", "forgiatore", "brenno", "vouga", "contadina", "pitea", "bersu", "druido", "tollund", "glob", "vercingetorige", "boudicca", "wheeler"].map(id=>[id,NPCS.find(n=>n.id==id).lessons]);
const CELT_OBJS=(OBJ,OBJW)=>[
 OBJ("vetrinasale","celti","🔍","Vetrina della miniera","Chi c'entra con il sale?"),
 OBJ("saleotomba","celti","🗂️","Miniera o tomba del principe?","Due mondi vicini."),
 OBJ("galleriasale","celti","🔥","La galleria del sale","Luce, piccone e sacco."),
 OBJ("viasale","celti","⏳","La via del sale","Dalla parete al banchetto."),
 OBJ("scavohochdorf","celti","🥇","Scavo a Hochdorf","Che cosa c'è sotto il tumulo?"),
 OBJ("mappahallstatt1","celti","🗺️","Plastico di Hallstatt","Alpi, fiumi e mare."),
 OBJ("vetrinalatene","celti2","🔍","Vetrina di La Tène","Chi c'entra con il ferro?"),
 OBJ("ferrobronzo","celti2","🗂️","Bottega o sacco di Roma?","Due storie di ferro."),
 OBJ("bottegaferro","celti2","🔥","La bottega del fabbro","Forno, martello e spade."),
 OBJ("saccoroma","celti2","⏳","I Galli a Roma","Da Chiusi al riscatto."),
 OBJ("scavolatene","celti2","🥇","Scavo a La Tène","Che cosa c'è nel fango?"),
 OBJ("mappalatene","celti2","🗺️","Plastico di La Tène","Laghi, città e santuari."),
 OBJ("vetrinabritannia","celti3","🔍","Vetrina britanna","Chi c'entra con la fattoria?"),
 OBJ("casaocampo","celti3","🗂️","In casa o nei campi?","La giornata di una contadina."),
 OBJ("fattoriabritanna","celti3","🛖","La fattoria britanna","Case, animali e fuoco."),
 OBJ("viaggiopitea","celti3","⏳","Il viaggio di Pitea","Da Massalia al nord."),
 OBJ("scavowoodbury","celti3","🥇","Scavo a Little Woodbury","Che cosa dicono le buche?"),
 OBJ("mappabritannia","celti3","🗺️","Plastico della Britannia","Stagno, scavi e viaggi."),
 OBJ("vetrinadruidi","celti4","🔍","Vetrina dei druidi","Chi non c'entra?"),
 OBJ("certooipotesi","celti4","🗂️","Si sa o si suppone?","Fatti e ipotesi."),
 OBJ("boscosacro","celti4","🌳","Il bosco sacro","Querce, fuochi e animali."),
 OBJ("viaggiotollund","celti4","⏳","La storia di Tollund","Dalla torbiera al museo."),
 OBJ("scavotorbiera","celti4","🥇","Scavo in torbiera","Che cosa si conserva?"),
 OBJ("mappatorbiere","celti4","🗺️","Plastico delle torbiere","Corpi, boschi e sorgenti."),
 OBJ("vetrinaresistenza","celti5","🔍","Vetrina delle guerre","Chi non c'entra?"),
 OBJ("galloromano","celti5","🗂️","Gallia o Britannia?","Due rivolte contro Roma."),
 OBJ("campobattaglia","celti5","⚔️","L'accampamento","Scudi, spade e cavalli."),
 OBJ("storiaboudicca","celti5","⏳","La rivolta di Boudicca","Dall'invasione alla battaglia."),
 OBJ("scavomaiden","celti5","🥇","Scavo a Maiden Castle","Che cosa c'è sotto i bastioni?"),
 OBJ("mappaceltiroma","celti5","🗺️","Plastico delle guerre","Gallia e Britannia.")
];
const CELT_KIND={vetrinasale:["case",2],saleotomba:["plinth",3],galleriasale:["case",6],viasale:["case",5],scavohochdorf:["case",9],mappahallstatt1:["stand",11],vetrinalatene:["case",2],ferrobronzo:["plinth",3],bottegaferro:["case",6],saccoroma:["case",5],scavolatene:["case",9],mappalatene:["stand",11],vetrinabritannia:["case",2],casaocampo:["plinth",3],fattoriabritanna:["case",6],viaggiopitea:["case",5],scavowoodbury:["case",9],mappabritannia:["stand",11],vetrinadruidi:["case",2],certooipotesi:["plinth",3],boscosacro:["case",6],viaggiotollund:["case",5],scavotorbiera:["case",9],mappatorbiere:["stand",11],vetrinaresistenza:["case",2],galloromano:["plinth",3],campobattaglia:["case",6],storiaboudicca:["case",5],scavomaiden:["case",9],mappaceltiroma:["stand",11]};
