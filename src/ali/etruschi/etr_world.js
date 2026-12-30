// ===== Etruschi (dai Villanoviani alla romanizzazione, IX - I secolo a.C. circa), ala aperta il 19/12 =====
// 5 sale da 3 livelli (verde, giallo, rosso): etruschi (Villanoviani e origini), etruschi2 (Città e commerci),
// etruschi3 (Tombe e pitture), etruschi4 (Dèi e aruspici), etruschi5 (Roma e la fine).
// Nell'ala di Roma c'è già Thana, l'etrusca (introduzione e re etruschi di Roma): qui si va più a fondo, senza ripetere a lungo.
// Lezioni scritte, per id dell'insegnante (le altre restano lessons:[])
const ETR_LES=()=>({fabbro:FABBRO,dionigi:DIONIGI,pallottino:PALLOTTINO,larth:LARTH,thefarie:THEFARIE,claudio:CLAUDIO,pittore:PITTORE,velia:VELIA,dennis:DENNIS,aruspice:ARUSPICE,tagete:TAGETE,spurinna:SPURINNA,porsenna:PORSENNA,camillo:CAMILLO,metello:METELLO});
const ETR_NPCS=LK=>{const T=(id,room,gx,gy,name,sub,look,f)=>Object.assign({id,room,gx,gy,name,sub,lessons:(ETR_LES()[id]||[]),look},f?{f:true}:{});
const V=(id,room,gx,gy,name,chat,look,f)=>Object.assign({id,room,gx,gy,name,chat,look},f?{f:true}:{});
const sk1="#e2b48a",sk2="#d8a878",sk3="#f1c27d",sk4="#c99a6a";
return [
 V("ramtha","etruschi",9,20.2,"Guida Ramtha",["Benvenuto tra gli Etruschi! Cinque sale: Villanoviani e origini, Città e commerci, Tombe e pitture, Dèi e aruspici, Roma e la fine.","In ogni sala i tre livelli ripropongono lo stesso periodo con domande sempre più difficili: verde, giallo, rosso.","Questa storia va dai villaggi villanoviani, verso il 900 a.C., fino a quando gli Etruschi diventarono cittadini romani, nel I secolo a.C. Ramtha era un nome di donna etrusco."],LK(sk1,"#2a1a0a","long","dress","#a0522d","#fde68a","none"),1),
 // sala 1 · Villanoviani e origini
 T("fabbro","etruschi",6,10,"Fabbro villanoviano","Ferro e capanne",LK(sk4,"#2a1a0a","short","tunic","#78350f","#d6d3d1","none")),
 T("dionigi","etruschi",10,6,"Dionigi di Alicarnasso, storico","Da dove venivano?",LK(sk3,"#e7e5e4","short","toga","#f5f5f4","#1d4ed8","none")),
 T("pallottino","etruschi",10,14,"Massimo Pallottino, etruscologo","Come si studiano gli Etruschi",LK(sk3,"#9ca3af","short","tunic","#334155","#f5f5f4","none")),
 // sala 2 · Città e commerci
 T("larth","etruschi2",6,10,"Larth, mercante di Vulci","Bucchero e metalli",LK(sk2,"#111","short","tunic","#a0522d","#facc15","none")),
 T("thefarie","etruschi2",10,6,"Thefarie Velianas, re di Caere","Le lamine d'oro",LK(sk2,"#2a1a0a","long","tunic","#7f1d1d","#facc15","crown")),
 T("claudio","etruschi2",10,14,"Claudio, imperatore e studioso","La storia perduta degli Etruschi",LK(sk3,"#9ca3af","short","toga","#f5f5f4","#7e22ce","band")),
 // sala 3 · Tombe e pitture
 T("pittore","etruschi3",6,10,"Pittore di Tarquinia","Colori sulle pareti",LK(sk4,"#111","short","tunic","#b45309","#f5f5f4","none")),
 T("velia","etruschi3",10,6,"Velia, dama della Tomba dell'Orco","Banchetti nell'aldilà",LK(sk1,"#2a1a0a","long","dress","#0f766e","#facc15","band"),1),
 T("dennis","etruschi3",10,14,"George Dennis, viaggiatore","Alla scoperta delle necropoli",LK(sk3,"#5a3a1a","short","tunic","#1f2937","#f5f5f4","none")),
 // sala 4 · Dèi e aruspici
 T("aruspice","etruschi4",6,10,"Aruspice","Il fegato e i fulmini",LK(sk2,"#e7e5e4","long","tunic","#f5f5f4","#a0522d","band")),
 T("tagete","etruschi4",10,6,"Tagete, fanciullo nel mito","La disciplina etrusca",LK(sk3,"#e7e5e4","short","tunic","#facc15","#f5f5f4","none")),
 T("spurinna","etruschi4",10,14,"Spurinna, aruspice di Cesare","Gli Etruschi nella Roma di Cesare",LK(sk2,"#3a2a1a","short","toga","#f5f5f4","#a0522d","band")),
 // sala 5 · Roma e la fine
 T("porsenna","etruschi5",6,10,"Porsenna, re di Chiusi","Contro Roma",LK(sk2,"#2a1a0a","long","tunic","#7f1d1d","#facc15","crown")),
 T("camillo","etruschi5",10,6,"Marco Furio Camillo","La caduta di Veio",LK(sk3,"#3a2a1a","short","toga","#f5f5f4","#b91c1c","none")),
 T("metello","etruschi5",10,14,"Aulo Metello, l'Arringatore","Etruschi e Romani",LK(sk2,"#2a1a0a","short","toga","#f5f5f4","#a0522d","none")),
 // visitatori: 3 per sala, solo curiosità
 V("ve_sara","etruschi",14,6.5,"Sara, archeologa",[`Gli Etruschi vivevano nell'Italia centrale, soprattutto tra l'Arno e il Tevere: la Toscana prende il nome dal loro nome latino, Tusci.`,`La fase più antica della civiltà etrusca si chiama villanoviana, da Villanova, vicino a Bologna, dove il conte Giovanni Gozzadini scavò le prime tombe nell'Ottocento.`,`Le prime tracce di una cultura che si può chiamare etrusca risalgono a circa il 900 a.C.`],LK(sk3,"#3a2a1a","bob","dress","#a0522d","#f5f5f4","none"),1),
 V("ve_paolo","etruschi",6,14,"Paolo, genetista",[`Lo storico greco Erodoto scrisse che gli Etruschi venivano dalla Lidia, in Asia Minore.`,`Dionigi di Alicarnasso pensava invece che fossero sempre vissuti in Italia.`,`Uno studio sul DNA antico pubblicato nel 2021 ha trovato che gli Etruschi somigliavano ai loro vicini latini, senza tracce di un arrivo dall'Asia Minore.`],LK(sk1,"#111","short","tunic","#0e7490","#f5f5f4","none")),
 V("ve_giada","etruschi",2.8,10.5,"Giada, studentessa",[`I Villanoviani bruciavano i morti e mettevano le ceneri in un vaso a forma di due coni uniti: l'urna biconica.`,`A volte l'urna era coperta da un elmo o da una ciotola rovesciata.`,`Alcune urne hanno la forma di una piccola capanna: ci mostrano come erano le case di allora.`],LK(sk3,"#5a3a1a","long","dress","#15803d","#f5f5f4","none"),1),
 V("ve_tommaso","etruschi2",14,6.5,"Tommaso, guida",[`I Greci chiamavano gli Etruschi Tirreni: da loro prende il nome il mar Tirreno.`,`I Romani li chiamavano Etrusci o Tusci; loro stessi, secondo Dionigi di Alicarnasso, si chiamavano Rasenna.`,`Le città etrusche non formarono mai un solo Stato: ognuna aveva il suo governo.`],LK(sk2,"#111","short","tunic","#a0522d","#e7e5e4","none")),
 V("ve_bianca","etruschi2",6,14,"Bianca, ceramista",[`Dodici città etrusche formavano una lega che si riuniva al santuario di Fanum Voltumnae, probabilmente vicino all'attuale Orvieto.`,`Il bucchero è la ceramica tipica degli Etruschi: nera e lucida.`,`Gli Etruschi erano ricchi di metalli: ferro dall'isola d'Elba, rame e piombo dalle colline della Toscana.`],LK(sk3,"#2a1a0a","long","dress","#1f2937","#f5f5f4","none"),1),
 V("ve_ugo","etruschi2",2.8,10.5,"Ugo, epigrafista",[`Le lamine di Pyrgi sono tre lamine d'oro, due scritte in etrusco e una in fenicio, trovate nel 1964.`,`Furono scritte verso il 500 a.C. per Thefarie Velianas, che governava la città di Caere, l'attuale Cerveteri.`,`Il testo fenicio parla della dea Astarte, che nel testo etrusco si chiama Uni.`],LK(sk4,"#111","short","tunic","#7f1d1d","#f5f5f4","none")),
 V("ve_elena","etruschi3",14,6.5,"Elena, guida a Tarquinia",[`La necropoli dei Monterozzi, a Tarquinia, ha circa 6.000 tombe: circa 200 sono dipinte.`,`Le necropoli di Cerveteri e Tarquinia sono patrimonio dell'umanità UNESCO dal 2004.`,`A Cerveteri molte tombe sono coperte da grandi collinette rotonde di terra: i tumuli.`],LK(sk1,"#3a2a1a","bob","dress","#0f766e","#f5f5f4","none"),1),
 V("ve_rocco","etruschi3",6,14,"Rocco, restauratore",[`Il Sarcofago degli Sposi, di terracotta, viene da Cerveteri ed è al Museo nazionale etrusco di Villa Giulia, a Roma.`,`Sul coperchio marito e moglie sono sdraiati insieme, come a un banchetto.`,`Un sarcofago molto simile si trova al Louvre, a Parigi.`],LK(sk2,"#2a1a0a","short","tunic","#78350f","#f5f5f4","none")),
 V("ve_irma","etruschi3",2.8,10.5,"Irma, pittrice",[`Nella Tomba dei Leopardi, a Tarquinia, sono dipinti musicisti e un banchetto.`,`Molte tombe etrusche sono scavate nella roccia come case, con stanze, letti di pietra e soffitti che imitano le travi.`,`Nelle pitture le donne partecipano ai banchetti accanto agli uomini: gli scrittori greci se ne stupivano.`],LK(sk3,"#5a3a1a","long","dress","#b45309","#f5f5f4","none"),1),
 V("ve_dario","etruschi4",14,6.5,"Dario, archeologo",[`Il Fegato di Piacenza è un modello in bronzo di un fegato di pecora, trovato nel 1877 in un campo vicino a Gossolengo.`,`Sul fegato sono incisi i nomi di molti dèi etruschi, divisi in caselle.`,`Gli aruspici leggevano il volere degli dèi nel fegato degli animali sacrificati.`],LK(sk2,"#111","short","tunic","#334155","#f5f5f4","none")),
 V("ve_nina","etruschi4",6,14,"Nina, insegnante",[`Il dio più importante degli Etruschi era Tinia, simile allo Zeus dei Greci e al Giove dei Romani.`,`Uni era la sua sposa, come Era e Giunone; Menrva era come Atena e Minerva.`,`Gli Etruschi studiavano anche i fulmini: il punto del cielo da cui arrivavano diceva quale dio li mandava.`],LK(sk3,"#2a1a0a","long","dress","#7e22ce","#f5f5f4","none"),1),
 V("ve_ivo","etruschi4",2.8,10.5,"Ivo, studente",[`L'insieme delle regole religiose degli Etruschi si chiamava «disciplina etrusca».`,`Secondo il mito la insegnò Tagete, un fanciullo saggio sbucato da un solco in un campo vicino a Tarquinia.`,`Anche secoli dopo, i Romani chiamavano gli aruspici etruschi per interpretare i prodigi.`],LK(sk1,"#111","short","tunic","#15803d","#f5f5f4","none")),
 V("ve_carla","etruschi5",14,6.5,"Carla, storica",[`Secondo la tradizione, due re di Roma, Tarquinio Prisco e Tarquinio il Superbo, erano di famiglia etrusca.`,`Sempre secondo la tradizione, nel 509 a.C. i Romani cacciarono Tarquinio il Superbo e nacque la Repubblica.`,`Subito dopo Porsenna, re di Chiusi, fece guerra a Roma.`],LK(sk3,"#3a2a1a","bob","dress","#b91c1c","#f5f5f4","none"),1),
 V("ve_enzo","etruschi5",6,14,"Enzo, militare in pensione",[`Nel 474 a.C. la flotta di Siracusa sconfisse quella etrusca davanti a Cuma.`,`Nel 396 a.C. i Romani conquistarono Veio, grande città etrusca vicina a Roma.`,`La tradizione dice che l'assedio di Veio durò dieci anni, come quello di Troia.`],LK(sk4,"#cccccc","bald","tunic","#334155","#f5f5f4","none")),
 V("ve_alba","etruschi5",2.8,10.5,"Alba, linguista",[`Dopo la guerra sociale, all'inizio del I secolo a.C., gli Etruschi diventarono cittadini romani.`,`Piano piano smisero di parlare e scrivere la loro lingua, sostituita dal latino.`,`L'imperatore Claudio scrisse una storia degli Etruschi in 20 libri, oggi perduta.`],LK(sk1,"#5a3a1a","long","dress","#a0522d","#f5f5f4","none"),1)
];};
const ETR_SEQ=()=>["fabbro","dionigi","pallottino","larth","thefarie","claudio","pittore","velia","dennis","aruspice","tagete","spurinna","porsenna","camillo","metello"].map(id=>[id,NPCS.find(n=>n.id==id).lessons]);
const ETR_OBJS=(OBJ,OBJW)=>[
 OBJ("vetrinavillanova","etruschi","🔍","Vetrina di Villanova",`Chi c'entra con i Villanoviani e le origini?`),
 OBJ("lidiaoitalia","etruschi","🗂️","Lidia o Italia?",`Gli argomenti di Erodoto e di Dionigi.`),
 OBJ("origininellastoria","etruschi","⏳","Le domande sulle origini",`Da Esiodo al DNA antico.`),
 OBJ("urnabiconica","etruschi","⚱️","Scavo di una tomba a pozzo",`Che cosa c'è sotto le pietre?`),
 OBJ("villaggiovillanoviano","etruschi","🛖","Il villaggio villanoviano",`Capanne, fuochi e farro.`),
 OBJ("mappavillanoviana1","etruschi","🗺️","Plastico delle origini",`Villanova, Lidia, Alpi e Pyrgi.`),
 OBJ("vetrinacommerci","etruschi2","🔍","Vetrina dei commerci",`Chi c'entra con le città e i porti etruschi?`),
 OBJ("esportoimporto","etruschi2","🗂️","Venduto o comprato?",`Le merci di Larth.`),
 OBJ("storiadicaere","etruschi2","⏳","La storia di Caere",`Dalla tomba d'oro alla colonia romana.`),
 OBJ("tombafrancois","etruschi2","🎨","Scavo nella necropoli di Vulci",`Chi è dipinto sulla parete?`),
 OBJ("portopyrgi","etruschi2","⛵","Il porto di Pyrgi",`Navi, anfore e templi.`),
 OBJ("mappacommerci1","etruschi2","🗺️","Plastico dei commerci",`Populonia, Alalia, Lione.`),
 OBJ("vetrinatombe","etruschi3","🔍","Vetrina delle tombe",`Chi c'entra con le tombe dipinte?`),
 OBJ("festaoaldila","etruschi3","🗂️","Festa o aldilà?",`Danzatori o demoni?`),
 OBJ("storiatarquinia","etruschi3","⏳","La storia delle tombe di Tarquinia",`Dai Tori all'UNESCO.`),
 OBJ("tombadellorco","etruschi3","👩","Scavo nella Tomba dell'Orco",`Chi è la dama dipinta?`),
 OBJ("tombaleopardi","etruschi3","🐆","La Tomba dei Leopardi",`Banchetto e musica.`),
 OBJ("mappatombe1","etruschi3","🗺️","Plastico delle tombe",`Tarquinia, l'Orco, i viaggi di Dennis.`),
 OBJ("vetrinadei","etruschi4","🔍","Vetrina degli dèi",`Chi c'entra con dèi e aruspici?`),
 OBJ("etruscooromano","etruschi4","🗂️","Etrusco o romano?",`Tinia o Giove?`),
 OBJ("storiaaruspici","etruschi4","⏳","La storia degli aruspici",`Da Velthur al fegato di bronzo.`),
 OBJ("fegatopiacenza","etruschi4","🐑","Scavo in un campo di Gossolengo",`Che cosa ha trovato l'aratro?`),
 OBJ("sacrificio","etruschi4","🔥","Il sacrificio",`Altare, fuoco e pecora.`),
 OBJ("mappadei1","etruschi4","🗺️","Plastico degli dèi",`Piacenza, il tempio, le idi di marzo.`),
OBJ("vetrinaroma","etruschi5","🛡️","Vetrina degli eroi di Roma",`Orazio, Muzio, Clelia e le oche.`),
OBJ("leggendaostoria","etruschi5","✨","Tavolo della leggenda",`Che cosa è leggenda e che cosa è storia?`),
OBJ("pontesublicio","etruschi5","🪵","Quadro del ponte Sublicio",`Orazio contro l'esercito di Porsenna.`),
OBJ("storiaconquista","etruschi5","📜","Cronaca della conquista",`Da Porsenna alle ultime iscrizioni.`),
OBJ("arringatore","etruschi5","🗣️","Calco dell'Arringatore",`La statua di bronzo di Aule Metele.`),
OBJ("mappaconquista1","etruschi5","🗺️","Plastico della conquista",`Chiusi, Veio, Roma e i laghi d'Etruria.`)
];
const ETR_KIND={vetrinavillanova:["case",2],lidiaoitalia:["plinth",3],villaggiovillanoviano:["case",6],origininellastoria:["case",5],urnabiconica:["case",9],mappavillanoviana1:["stand",11],vetrinacommerci:["case",2],esportoimporto:["plinth",3],portopyrgi:["case",6],storiadicaere:["case",5],tombafrancois:["case",9],mappacommerci1:["stand",11],vetrinatombe:["case",2],festaoaldila:["plinth",3],tombaleopardi:["case",6],storiatarquinia:["case",5],tombadellorco:["case",9],mappatombe1:["stand",11],vetrinadei:["case",2],etruscooromano:["plinth",3],sacrificio:["case",6],storiaaruspici:["case",5],fegatopiacenza:["case",9],mappadei1:["stand",11],vetrinaroma:["case",2],leggendaostoria:["plinth",3],pontesublicio:["case",6],storiaconquista:["case",5],arringatore:["case",9],mappaconquista1:["stand",11]};
