// ================= MUSEO ISOMETRICO: DATI =================
const LK=(skin,hair,style,outfit,c1,c2,head)=>({skin,hair,style,outfit,c1,c2,head});
const L_PROF=LK("#e8b88a","#6b3a1e","long","dress","#3b82f6","#1d4ed8","none"),L_LUCA=LK("#f2c7a0","#3a2a1a","short","tunic","#22c55e","#fff8","none"),L_SOFIA=LK("#d9a273","#1a1a1a","long","tunic","#f59e0b","#fff8","none");
// MUSEO A CROCE: una rotonda al centro (40-72) e quattro bracci larghi 16 (48-64), uno per ogni parte del mondo.
const HALL_N=112,HC0=40,HC1=72,HA0=48,HA1=64,HALL_SPAWN=[59.8,59.8];
// piani del museo: ogni piano è una croce uguale, con la scala nella rotonda
const HALLS=["hall","hall1"],isHall=r=>HALLS.includes(r),FLOORS=[{id:"hall",name:"Piano terra",sub:"Antichità, fino al 500 d.C.",emoji:"🏛️"},{id:"hall1",name:"Primo piano",sub:"Medioevo, dal 500 al 1500",emoji:"🏰"}];
const floorOf=id=>{const w=MWINGS.find(x=>x[0]==id);return w&&w[7]?"hall1":"hall"};
const hallIn=(x,z,m=0)=>(x>HC0+m&&x<HC1-m&&z>HC0+m&&z<HC1-m)||(x>HA0+m&&x<HA1-m&&z>m&&z<HALL_N-m)||(z>HA0+m&&z<HA1-m&&x>m&&x<HALL_N-m);
// posti delle porte in ogni braccio: [parete, linea, posizione]; prima la parete alta, poi quella bassa di fronte, dalla rotonda verso il fondo; l'ultimo è in fondo al braccio
const ARMS=[
 {id:"n",name:"Vicino Oriente ed Egitto",emoji:"🌙",col:"#b7791f",mid:[56,20],slots:[["L",48,27],["E",64,27],["L",48,16],["E",64,16],["L",48,5],["E",64,5],["R",0,56]]},
 {id:"w",name:"Europa e Mediterraneo",emoji:"🏛️",col:"#2f6fb3",mid:[20,56],slots:[["R",48,27],["F",64,27],["R",48,16],["F",64,16],["R",48,5],["F",64,5],["L",0,56]]},
 {id:"e",name:"Asia",emoji:"🐉",col:"#b91c1c",mid:[92,56],slots:[["R",48,85],["F",64,85],["R",48,96],["F",64,96],["R",48,107],["F",64,107],["E",112,56]]},
 {id:"s",name:"Africa e Americhe",emoji:"🌍",col:"#15803d",mid:[56,92],slots:[["L",48,85],["E",64,85],["L",48,96],["E",64,96],["L",48,107],["E",64,107],["F",112,56]]}];
// ali: [id, nome, emoji, braccio ("c" = rotonda), posto, id della porta, numero sulla mappa]
const MWINGS=[["preistoria","Preistoria","🦴","c",0,"d0",1,0],
 // piano terra: antichità (fino al 500 d.C. circa)
 ["sumeri","Sumeri","🧱","n",0,"d9",2,0],["egitto","Antico Egitto","🔺","n",1,"d2",3,0],["assiri","Assiri","🦁","n",2,"h2",4,0],["babilonesi","Babilonesi","🌟","n",3,"h3",5,0],["fenici","Fenici","⛵","n",4,"h4",8,0],["persia","Persiani","👑","n",5,"h13",16,0],["arabia","Arabia: Saba e l'incenso","🐪","n",6,"h14",17,0],
 ["micenei","Minoici e Micenei","🐂","w",0,"h5",7,0],["grecia","Grecia classica","🦉","w",1,"h15",18,0],["etruschi","Etruschi","🏺","w",2,"h16",19,0],["roma","Roma","🏛️","w",3,"d1",9,0],["sciti","Sciti e popoli delle steppe","🐎","w",4,"h27",30,0],["celti","Celti e Nord Europa","🛡️","w",5,"h28",31,0],
 ["indo","Civiltà dell'Indo","🧱","e",0,"h9",11,0],["cina","Cina antica","🐉","e",1,"h7",6,0],["vedica","India: Veda e Buddha","☸️","e",2,"h10",12,0],["maurya","India: Maurya e regni del sud","🦁","e",3,"h11",13,0],["han","Cina: Qin e Han","🏯","e",4,"h8",10,0],["hindukush","Hindu Kush: Battriana, Gandhara e Kushan","🏔️","e",5,"h12",14,0],["giappone","Giappone antico","🗾","e",6,"h29",32,0],
 ["nok","Africa antica: Nok e Meroe","⚒️","s",0,"h20",23,0],["aksum","Aksum: il Corno d'Africa","🏹","s",1,"h30",33,0],["olmechi","Olmechi","🗿","s",2,"h23",26,0],["chavin","Ande: Chavín e Paracas","🐆","s",3,"h31",34,0],
 // primo piano: Medioevo (500 - 1500 d.C. circa)
 ["norreni","Popoli del Nord","🪓","w",0,"h17",20,1],["steppe","Rus e regno di Perm","❄️","w",1,"h18",21,1],["medioevo","Medioevo e Rinascimento","🏰","w",2,"h6",15,1],
 ["marcopolo","I viaggi di Marco Polo","🧭","e",0,"h19",22,1],
 ["mali","Impero del Mali","🕌","s",0,"h21",24,1],["kilwa","Kilwa e l'Oceano Indiano","🐚","s",1,"h22",25,1],["maya","Maya","🌽","s",2,"h24",27,1],["aztechi","Aztechi","🦅","s",3,"h25",28,1],["inca","Inca","🦙","s",4,"h26",29,1]];
const OPEN_W=["preistoria","sumeri","egitto","assiri","babilonesi","fenici","persia","sciti","celti","nok","giappone","micenei","etruschi","roma","indo","cina","vedica","maurya","han","hindukush"];
const armOf=id=>{const w=MWINGS.find(x=>x[0]==id);return w?ARMS.find(a=>a.id==w[3])||null:null};
const NPCS=[
 {id:"prof",room:"ext",gx:6,gy:6,name:"Prof.ssa Rossi",f:true,chat:"prof",look:L_PROF},
 {id:"luca",room:"ext",gx:3,gy:9,name:"Luca",chat:["Hai visto che edificio enorme?! Dicono che dentro ci siano intere epoche.","Io spero ci sia l'armatura di un gladiatore!"],look:L_LUCA},
 {id:"sofia",room:"ext",gx:9,gy:8,name:"Sofia",f:true,chat:["Non vedo l'ora di vedere le mummie!","Ho già ripassato tutto sull'antico Egitto. Chiedimi pure!"],look:L_SOFIA},
 {id:"luca2",room:"hall",gx:56,gy:30,name:"Luca",chat:["Dicono che nella Sala di Roma ci sia un vero senatore che fa le domande!","Cerca gli oggetti che si illuminano: nascondono curiosità."],look:L_LUCA},
 {id:"sofia2",room:"hall",gx:90,gy:58,name:"Sofia",f:true,chat:["Hai visto? Hanno aperto l'ala dei Sumeri, quelli che hanno inventato la scrittura!","Medioevo e Rinascimento sono ancora chiusi: aprono presto!"],look:L_SOFIA},
 {id:"gaio",room:"roma",gx:6,gy:10,name:"Senatore Gaio",sub:"Dalle origini alla Repubblica",lessons:GAIO,look:LK("#e2b48a","#aaa","short","toga","#f5f3ee","#7b2d8e","laurel")},
 {id:"lucio",room:"roma2",gx:6,gy:10,name:"Centurione Lucio",sub:"Le legioni e le conquiste",lessons:LUCIO,look:LK("#d9a273","#3a2a1a","short","lorica","#b3282d","#b8c0cc","helmet")},
 {id:"cesare",room:"roma3",gx:10,gy:6,name:"Giulio Cesare",sub:"Cesare e la fine della Repubblica",lessons:CESARE,look:LK("#e2b48a","#777","short","toga","#6a1b9a","#f1c40f","laurel")},
 {id:"claudia",room:"roma5",gx:10,gy:6,name:"Vestale Claudia",f:true,sub:"Religione e cristianesimo",lessons:CLAUDIA,look:LK("#e8b88a","#5a3a22","long","dress","#f5f3ee","#d4a017","band")},
 {id:"livia",room:"roma4",gx:10,gy:6,name:"Matrona Livia",f:true,sub:"La vita nell'Impero",lessons:LIVIA,look:LK("#e8b88a","#4a2a1a","long","dress","#b5476b","#f1c40f","band")},

 {id:"thana",room:"roma",gx:10,gy:6,name:"Thana, l'etrusca",f:true,sub:"Re ed Etruschi",lessons:THANA,look:LK("#e8b88a","#2a1a0a","long","dress","#b45309","#d4a017","none")},
 {id:"fabio",room:"roma",gx:10,gy:14,name:"Console Fabio",sub:"La Repubblica",lessons:FABIO,look:LK("#e2b48a","#666","short","toga","#f5f3ee","#7b2d8e","none")},
 {id:"duilio",room:"roma2",gx:10,gy:6,name:"Ammiraglio Duilio",sub:"Le guerre puniche",lessons:DUILIO,look:LK("#d9a273","#3a2a1a","short","lorica","#1d4ed8","#9aa3ae","helmet")},
 {id:"catone",room:"roma2",gx:10,gy:14,name:"Senatore Catone",sub:"Province e cultura greca",lessons:CATONE,look:LK("#e2b48a","#bbb","short","toga","#efe6d2","#7b2d8e","none")},
 {id:"cicerone",room:"roma3",gx:10,gy:14,name:"Cicerone, l'oratore",sub:"La crisi della Repubblica",lessons:CICERONE,look:LK("#e2b48a","#555","short","toga","#f5f3ee","#6a1b9a","none")},
 {id:"vitruvio",room:"roma4",gx:10,gy:14,name:"Architetto Vitruvio",sub:"Strade, acquedotti e città",lessons:VITRUVIO,look:LK("#d9a273","#3a2a1a","short","tunic","#b45309","#fff8","none")},
 {id:"costantino",room:"roma5",gx:10,gy:14,name:"Imperatore Costantino",sub:"La tarda antichità",lessons:COSTANTINO,look:LK("#e2b48a","#4a3220","short","toga","#7b2d8e","#d4a017","laurel")},
 {id:"v_davide",room:"roma",gx:14,gy:6.5,name:"Davide, studente",chat:[`Il Natale di Roma si festeggia il 21 aprile: secondo la tradizione la città fu fondata nel 753 a.C.`,`La parola «repubblica» viene dal latino «res publica», cioè «cosa pubblica».`,`Roma nacque su sette colli vicino a un guado del Tevere.`],look:LK("#e2b48a","#3a2a1a","short","tunic","#2563eb","#fff8","none")},
 {id:"v_paola",room:"roma",gx:6,gy:14,name:"Paola, insegnante",f:true,chat:[`Gli Etruschi vivevano nell'attuale Toscana e nel Lazio settentrionale.`,`Le Dodici Tavole, intorno al 450 a.C., furono le prime leggi scritte dei Romani.`,`I consoli erano due e restavano in carica un anno.`],look:LK("#e8b88a","#6b3a1e","bob","dress","#db2777","#fff8","none")},
 {id:"v_chiara",room:"roma",gx:2.8,gy:10.5,name:"Chiara, in gita scolastica",f:true,chat:[`Secondo la leggenda Romolo e Remo furono allattati da una lupa.`,`Il fascio littorio, un fascio di verghe con un'ascia, simboleggiava il potere dei magistrati.`,`In latino «plebe» indicava il popolo comune.`],look:LK("#e8b88a","#a0522d","long","dress","#f59e0b","#fff8","band")},
 {id:"v_marcello",room:"roma2",gx:14,gy:6.5,name:"Marcello, collezionista",chat:[`Le guerre puniche furono tre: la prima iniziò nel 264 a.C.`,`Annibale attraversò le Alpi con gli elefanti.`,`Cartagine fu distrutta nel 146 a.C.`],look:LK("#d9a273","#222","short","tunic","#7c3aed","#fff8","none")},
 {id:"v_sara",room:"roma2",gx:6,gy:14,name:"Sara, guida turistica",f:true,chat:[`La via Appia, costruita nel 312 a.C., univa Roma a Capua.`,`Nella battaglia navale di Milazzo, nel 260 a.C., i Romani usarono il corvo, un ponte d'abbordaggio.`,`Una legione contava alcune migliaia di soldati.`],look:LK("#c68642","#222","long","dress","#16a34a","#fff8","none")},
 {id:"v_tito",room:"roma2",gx:2.8,gy:10.5,name:"Tito, ragazzo",chat:[`La Sicilia fu la prima provincia romana, nel 241 a.C., alla fine della prima guerra punica.`,`Dopo la vittoria su Cartagine Roma divenne la potenza dominante del Mediterraneo.`,`Molti schiavi arrivarono a Roma grazie alle conquiste.`],look:LK("#e2b48a","#4a3220","short","tunic","#ef4444","#fff8","none")},
 {id:"v_lucia",room:"roma3",gx:14,gy:6.5,name:"Lucia, studentessa",f:true,chat:[`Spartaco guidò una rivolta di schiavi e gladiatori dal 73 al 71 a.C.`,`Cesare attraversò il Rubicone nel 49 a.C.: secondo la tradizione disse «alea iacta est», il dado è tratto.`,`Cesare fu ucciso alle Idi di marzo, il 15 marzo del 44 a.C.`],look:LK("#e8b88a","#4a2a1a","long","dress","#0ea5e9","#fff8","none")},
 {id:"v_fabrizio",room:"roma3",gx:6,gy:14,name:"Fabrizio, storico",chat:[`I fratelli Gracchi cercarono di dare terra ai poveri nel II secolo a.C.`,`Cicerone fu console nel 63 a.C.`,`Dal 58 al 50 a.C. Cesare conquistò la Gallia.`],look:LK("#e2b48a","#777","short","toga","#efe6d2","#3a7a5a","none")},
 {id:"v_nadia",room:"roma3",gx:2.8,gy:10.5,name:"Nadia, fotografa",f:true,chat:[`Il calendario giuliano durò, con piccole correzioni, fino al 1582.`,`Cleopatra ebbe un figlio con Cesare, Cesarione.`,`Luglio ricorda Giulio Cesare e agosto ricorda Augusto.`],look:LK("#c9966b","#111","bob","dress","#84cc16","#fff8","none")},
 {id:"v_luigi",room:"roma4",gx:14,gy:6.5,name:"Luigi, turista",chat:[`Il Colosseo fu inaugurato nell'80 d.C.`,`L'Impero raggiunse la massima estensione con Traiano, nel 117 d.C.`,`La cupola del Pantheon, di circa 126 d.C., è ancora oggi la più grande in calcestruzzo non armato.`],look:LK("#e2b48a","#3a2a1a","short","tunic","#0891b2","#fff8","none")},
 {id:"v_anita",room:"roma4",gx:6,gy:14,name:"Anita, studentessa di latino",f:true,chat:[`Pompei fu sepolta dall'eruzione del Vesuvio nel 79 d.C.`,`Le terme erano luoghi d'incontro, oltre che per lavarsi.`,`Le strade romane si estendevano per decine di migliaia di chilometri.`],look:LK("#e8b88a","#6b3a1e","long","dress","#a855f7","#fff8","band")},
 {id:"v_enea",room:"roma4",gx:2.8,gy:10.5,name:"Enea, ingegnere",chat:[`Gli acquedotti romani funzionavano con una leggera pendenza, senza pompe.`,`I Romani usavano un calcestruzzo con pozzolana che indurisce anche sott'acqua.`,`Il Pont du Gard, in Francia, è un acquedotto romano alto circa 50 metri.`],look:LK("#a8693f","#111","short","tunic","#78716c","#fff8","none")},
 {id:"v_gianna",room:"roma5",gx:14,gy:6.5,name:"Gianna, guida",f:true,chat:[`Nel 313 l'editto di Milano concesse ai cristiani la libertà di culto.`,`Costantino fondò Costantinopoli nel 330.`,`L'ultimo imperatore d'Occidente, Romolo Augustolo, fu deposto nel 476.`],look:LK("#e8b88a","#2a1a0a","long","dress","#b45309","#fff8","none")},
 {id:"v_sandro",room:"roma5",gx:6,gy:14,name:"Sandro, archeologo",chat:[`Alla morte di Teodosio, nel 395, l'Impero fu diviso in Oriente e Occidente.`,`Il cristianesimo divenne religione di Stato nel 380, con l'editto di Tessalonica.`,`Le Terme di Caracalla furono inaugurate nel 216.`],look:LK("#d9a273","#555","short","tunic","#1d4ed8","#fff8","none")},
 {id:"v_giorgia",room:"roma5",gx:2.8,gy:10.5,name:"Giorgia, restauratrice",f:true,chat:[`Al Colosseo si svolsero giochi fino al VI secolo.`,`L'Impero d'Oriente, detto bizantino, durò fino al 1453.`,`Per Greci e Romani «barbaro» indicava chi non parlava la loro lingua.`],look:LK("#f0c9a0","#c9a227","long","dress","#e11d48","#fff8","none")},
 {id:"augusto",room:"roma4",gx:6,gy:10,name:"Imperatore Augusto",sub:"Il principato di Augusto",lessons:AUGUSTO,look:LK("#e2b48a","#8a6a3a","short","toga","#f5f3ee","#d4a017","laurel")},
 {id:"spartaco",room:"roma3",gx:6,gy:10,name:"Gladiatore Spartaco",sub:"Schiavi e gladiatori",lessons:SPARTACO,look:LK("#d9a273","#2a1a0a","short","lorica","#8b5a2b","#9aa3ae","none")},
 {id:"galeno",room:"roma5",gx:6,gy:10,name:"Medico Galeno",sub:"Medicina e scienza",lessons:GALENO,look:LK("#e2b48a","#999","short","toga","#efe6d2","#3a7a5a","none")},
 {id:"marta",room:"roma",gx:9,gy:20.2,name:"Guida Marta",f:true,chat:["Benvenuto a Roma! Cinque sale: origini, conquiste, crisi della Repubblica, Impero e tarda antichità.","In ogni sala i tre livelli ripropongono lo stesso periodo con domande sempre più difficili: verde, giallo, rosso.","Oltre alle teche, guarda anche i quadri e gli stendardi alle pareti: alcuni si possono esaminare."],look:LK("#e8b88a","#6b3a1e","long","dress","#e5484d","#b91c1c","none")},
 {id:"omar",room:"egitto",gx:9,gy:20.2,name:"Guida Omar",chat:["Benvenuto nell'antico Egitto! Cinque sale: il Nilo e le piramidi, dei e aldilà, il Nuovo Regno, Ramses e gli artigiani, l'ultimo Egitto.","In ogni sala i tre livelli ripropongono lo stesso periodo con domande sempre più difficili: verde, giallo, rosso.","Alcuni dipinti sui muri nascondono informazioni utili: avvicinati e vedi se si illuminano."],look:LK("#a8693f","#1a1a1a","short","tunic","#14b8a6","#fff8","none")},
 {id:"isi",room:"egitto",gx:6,gy:10,name:"Isi la contadina",f:true,sub:"Il Nilo e le origini",lessons:ISI,look:LK("#c68642","#111","long","dress","#e8d9b0","#2a9d8f","none")},
 {id:"nefer",room:"egitto",gx:10,gy:6,name:"Scriba Nefer",sub:"La scrittura geroglifica",lessons:NEFER,game:"glyph",look:LK("#c68642","#1a1a1a","bob","kilt","#f4f1ea","#d4a017","none")},
 {id:"imhotep",room:"egitto",gx:10,gy:14,name:"Architetto Imhotep",sub:"Le piramidi",lessons:IMHOTEP,game:"obelisk",look:LK("#c68642","#1a1a1a","bald","kilt","#f4f1ea","#d4a017","nemes")},
 {id:"meret",room:"egitto2",gx:6,gy:10,name:"Sacerdotessa Meret",f:true,sub:"Dei e religione",lessons:MERET,game:"cloze",look:LK("#c68642","#111","long","dress","#f4f1ea","#d4a017","band")},
 {id:"hori",room:"egitto2",gx:10,gy:6,name:"Sacerdote Hori",sub:"Mummie e aldilà",lessons:HORI,look:LK("#c68642","#111","bald","kilt","#f4f1ea","#d4a017","none")},
 {id:"senusret",room:"egitto2",gx:10,gy:14,name:"Faraone Senusret",sub:"Il Medio Regno",lessons:SENUSRET,look:LK("#c68642","#1a1a1a","short","kilt","#f4f1ea","#1d4ed8","nemes")},
 {id:"amosis",room:"egitto3",gx:6,gy:10,name:"Generale Amosis",sub:"Hyksos, carri e conquiste",lessons:AMOSIS,look:LK("#c68642","#1a1a1a","short","kilt","#f4f1ea","#b8860b","helmet")},
 {id:"hatshepsut",room:"egitto3",gx:10,gy:6,name:"Regina Hatshepsut",f:true,sub:"Regine, commerci e templi",lessons:HATSHEPSUT,look:LK("#c68642","#111","bob","dress","#f4f1ea","#d4a017","nemes")},
 {id:"akhenaton",room:"egitto3",gx:10,gy:14,name:"Faraone Akhenaton",sub:"Aton e Tutankhamon",lessons:AKHENATON,look:LK("#c68642","#1a1a1a","bald","kilt","#f4f1ea","#2a9d8f","crown")},
 {id:"ramses",room:"egitto4",gx:6,gy:10,name:"Faraone Ramses",sub:"Ramses II e l'impero",lessons:RAMSES,look:LK("#c68642","#1a1a1a","bald","kilt","#f4f1ea","#d4a017","nemes")},
 {id:"paneb",room:"egitto4",gx:10,gy:6,name:"Artigiano Paneb",sub:"Gli operai della Valle dei Re",lessons:PANEB,look:LK("#b0703c","#111","short","kilt","#e8d9b0","#8b5a2b","none")},
 {id:"paser",room:"egitto4",gx:10,gy:14,name:"Sindaco Paser",sub:"Ladri di tombe e crisi",lessons:PASER,look:LK("#c68642","#222","bald","kilt","#f4f1ea","#7c3aed","none")},
 {id:"taharqa",room:"egitto5",gx:6,gy:10,name:"Re Taharqa",sub:"Nubiani, Persiani e Greci",lessons:TAHARQA,look:LK("#6b3f1f","#111","short","kilt","#f4f1ea","#d4a017","crown")},
 {id:"eratostene",room:"egitto5",gx:10,gy:6,name:"Eratostene di Alessandria",sub:"Alessandria, città della scienza",lessons:ERATOSTENE,look:LK("#e2b48a","#ccc","short","toga","#f5f3ee","#1d4ed8","none")},
 {id:"cleopatra",room:"egitto5",gx:10,gy:14,name:"Cleopatra",f:true,sub:"I Tolomei e l'ultima regina",lessons:CLEOPATRA,look:LK("#c68642","#111","bob","dress","#f4f1ea","#d4a017","crown")},
 {id:"v_amira",room:"egitto",gx:14,gy:6.5,name:"Amira, egittologa",f:true,chat:[`Il Nilo è uno dei fiumi più lunghi del mondo: scorre da sud verso nord e sfocia nel Mediterraneo.`,`L'Egitto fu unificato intorno al 3100 a.C.: la tradizione lega l'impresa a un re chiamato Narmer o Menes.`,`La Grande Piramide di Cheope fu costruita intorno al 2560 a.C.`],look:LK("#c68642","#111","long","dress","#0ea5e9","#fff8","none")},
 {id:"v_bruno",room:"egitto",gx:6,gy:14,name:"Bruno, turista",chat:[`Le piramidi di Giza si trovano vicino al Cairo, la capitale dell'Egitto di oggi.`,`La Sfinge di Giza ha il corpo di leone e la testa di un re.`,`Gli Egizi chiamavano il loro paese «Kemet», la terra nera, per il colore del limo del Nilo.`],look:LK("#e2b48a","#6b3a1e","short","tunic","#f97316","#fff8","none")},
 {id:"v_ludovica",room:"egitto",gx:2.8,gy:10.5,name:"Ludovica, studentessa",f:true,chat:[`Il papiro era una pianta che cresceva nelle paludi del Nilo.`,`I geroglifici furono usati per più di tremila anni.`,`Gli scribi erano tra le poche persone che sapevano leggere e scrivere.`],look:LK("#f0c9a0","#a0522d","long","dress","#22c55e","#fff8","none")},
 {id:"v_karim",room:"egitto2",gx:14,gy:6.5,name:"Karim, guida",chat:[`Ra era il dio del Sole, Osiride il dio dell'aldilà, Iside la sua sposa.`,`Per preparare una mummia servivano circa settanta giorni.`,`Anubi, il dio con la testa di sciacallo, proteggeva le tombe e le mummie.`],look:LK("#a8693f","#111","short","tunic","#0f766e","#fff8","none")},
 {id:"v_elisa",room:"egitto2",gx:6,gy:14,name:"Elisa, restauratrice",f:true,chat:[`Il Medio Regno durò circa dal 2050 al 1650 a.C.`,`Gli amuleti a forma di scarabeo erano tra i più diffusi in Egitto.`,`I gatti erano legati alla dea Bastet: a volte venivano anche mummificati.`],look:LK("#e8b88a","#2a1a0a","bob","dress","#e11d48","#fff8","none")},
 {id:"v_pietro",room:"egitto2",gx:2.8,gy:10.5,name:"Pietro, fotografo",chat:[`Il Libro dei morti era una raccolta di formule per aiutare il defunto nell'aldilà.`,`Nel Medio Regno i re costruirono fortezze in Nubia, lungo il Nilo.`,`I templi erano la casa degli dei: solo i sacerdoti potevano entrare nella parte più interna.`],look:LK("#d9a273","#333","short","tunic","#64748b","#fff8","none")},
 {id:"v_noemi",room:"egitto3",gx:14,gy:6.5,name:"Noemi, archeologa",f:true,chat:[`Il Nuovo Regno iniziò intorno al 1550 a.C., dopo la cacciata degli Hyksos.`,`Hatshepsut fu una delle poche donne a regnare come faraone.`,`Tutankhamon morì a circa diciannove anni.`],look:LK("#c9966b","#111","long","dress","#b45309","#fff8","none")},
 {id:"v_sergio",room:"egitto3",gx:6,gy:14,name:"Sergio, appassionato di cavalli",chat:[`Il carro da guerra trainato da cavalli si diffuse in Egitto al tempo degli Hyksos.`,`Il faraone Thutmose III condusse molte campagne militari in Siria e Palestina.`,`La tomba di Tutankhamon fu scoperta da Howard Carter nel 1922.`],look:LK("#e2b48a","#555","short","tunic","#1d4ed8","#fff8","none")},
 {id:"v_irene",room:"egitto3",gx:2.8,gy:10.5,name:"Irene, insegnante",f:true,chat:[`Akhenaton volle adorare soprattutto un solo dio, il disco solare Aton.`,`La regina Nefertiti era la sposa di Akhenaton.`,`La Valle dei Re, vicino a Luxor, ospita le tombe di molti faraoni del Nuovo Regno.`],look:LK("#e8b88a","#6b3a1e","bob","dress","#7c3aed","#fff8","none")},
 {id:"v_dario",room:"egitto4",gx:14,gy:6.5,name:"Dario, ingegnere",chat:[`Negli anni Sessanta i templi di Abu Simbel furono tagliati a blocchi e rimontati più in alto, per salvarli dalle acque della diga di Assuan.`,`Ramses II regnò per circa sessantasei anni.`,`Nella battaglia di Qadesh, intorno al 1274 a.C., Ramses II affrontò gli Ittiti.`],look:LK("#d9a273","#222","short","tunic","#0891b2","#fff8","none")},
 {id:"v_bianca",room:"egitto4",gx:6,gy:14,name:"Bianca, pittrice",f:true,chat:[`Il villaggio di Deir el-Medina ospitava gli artigiani che scavavano e decoravano le tombe della Valle dei Re.`,`Gli artigiani scrivevano appunti e disegni su cocci e schegge di pietra chiamati ostraca.`,`Il blu egizio è uno dei più antichi pigmenti artificiali conosciuti.`],look:LK("#f0c9a0","#c9a227","long","dress","#2563eb","#fff8","none")},
 {id:"v_ugo",room:"egitto4",gx:2.8,gy:10.5,name:"Ugo, scrittore",chat:[`Il primo sciopero di cui abbiamo notizia avvenne sotto Ramses III, quando gli operai non ricevettero le razioni.`,`Il trattato di pace tra Egizi e Ittiti è uno dei più antichi trattati conosciuti.`,`Intorno al 1177 a.C. Ramses III respinse i «Popoli del mare».`],look:LK("#e2b48a","#888","short","tunic","#78350f","#fff8","none")},
 {id:"v_hana",room:"egitto5",gx:14,gy:6.5,name:"Hana, studentessa",f:true,chat:[`Alessandro Magno conquistò l'Egitto nel 332 a.C. e fondò Alessandria.`,`La Biblioteca di Alessandria voleva raccogliere tutti i libri del mondo conosciuto.`,`Il Faro di Alessandria era una delle sette meraviglie del mondo antico.`],look:LK("#c68642","#111","long","dress","#db2777","#fff8","none")},
 {id:"v_mattia",room:"egitto5",gx:6,gy:14,name:"Mattia, numismatico",chat:[`Dopo Alessandro, l'Egitto fu governato dalla dinastia greca dei Tolomei.`,`Cleopatra VII fu l'ultima sovrana dell'Egitto dei Tolomei.`,`Nel 30 a.C. l'Egitto diventò una provincia romana.`],look:LK("#e2b48a","#3a2a1a","short","tunic","#15803d","#fff8","none")},
 {id:"v_greta",room:"egitto5",gx:2.8,gy:10.5,name:"Greta, viaggiatrice",f:true,chat:[`Intorno al 730 a.C. i re di Kush, nell'attuale Sudan, conquistarono l'Egitto.`,`In Sudan ci sono più piramidi che in Egitto: le costruirono i re di Kush.`,`Nel 525 a.C. i Persiani conquistarono l'Egitto.`],look:LK("#f0c9a0","#e0b060","long","dress","#f59e0b","#fff8","none")}
];
NPCS.push(...PRE_NPCS(LK));NPCS.push(...SUM_NPCS(LK));NPCS.push(...ASS_NPCS(LK));NPCS.push(...CIN_NPCS(LK));NPCS.push(...HAN_NPCS(LK));NPCS.push(...IND_NPCS(LK));NPCS.push(...HK_NPCS(LK));NPCS.push(...BAB_NPCS(LK));NPCS.push(...MIC_NPCS(LK));NPCS.push(...FEN_NPCS(LK));NPCS.push(...ETR_NPCS(LK));NPCS.push(...PER_NPCS(LK));NPCS.push(...SCI_NPCS(LK));NPCS.push(...CELT_NPCS(LK));NPCS.push(...NOK_NPCS(LK));NPCS.push(...GIA_NPCS(LK));
NPCS.push(
 {id:"g_piano1",room:"hall1",gx:62,gy:45,name:"Bianca, guida del primo piano",f:true,chat:["Benvenuto al primo piano! Qui c'è il Medioevo, più o meno dal 500 al 1500 dopo Cristo.","I bracci sono gli stessi del piano terra: Vicino Oriente, Europa, Asia, Africa e Americhe.","Le ali di questo piano apriranno una dopo l'altra. Per tornare all'antichità, prendi la scala 🪜 qui nella rotonda."],look:LK("#f1c27d","#5a3a1a","long","dress","#1e3a8a","#facc15","none")},
 {id:"vh1_ugo",room:"hall1",gx:26,gy:57,name:"Ugo, appassionato di castelli",chat:["Non vedo l'ora che apra l'ala del Medioevo: voglio vedere i castelli e i cavalieri!","Sai che i Vichinghi arrivarono in America circa cinquecento anni prima di Colombo?"],look:LK("#e2b48a","#3a2a1a","short","tunic","#334155","#f5f5f4","none")},
 {id:"recep",room:"hall",gx:46,gy:66.8,name:"Marta, reception",chat:["Benvenuto al Museo della Storia! Ecco il tuo biglietto 🎟️: vale per tutte le sale.","Il museo è a croce: dalla rotonda partono quattro bracci, uno per ogni parte del mondo, con le ali in ordine di tempo. Parti dalla Preistoria, qui nella rotonda!","Il museo ha due piani: qui al piano terra c'è l'antichità; con la scala 🪜 nella rotonda sali al primo piano, dove c'è il Medioevo.","Le porte con il lucchetto aprono presto: altre ali sono in preparazione."],look:LK("#e2b48a","#3a2a1a","bob","dress","#2a6fd6","#f1c40f")},
 {id:"vh_anna",room:"hall",gx:43,gy:64.5,name:"Anna, in fila",f:true,chat:["Ho appena fatto il biglietto: sono venuta per vedere i dinosauri!","Dicono che la Preistoria duri quasi tutta la storia dell'umanità: la scrittura è arrivata molto dopo."],look:LK("#c98f65","#5a2a14","long","dress","#c2410c","#fff")},
 {id:"vh_marco",room:"hall",gx:51,gy:61,name:"Marco, 8 anni",chat:["Voglio vedere le mummie! Sai che gli antichi Egizi le facevano per conservare i morti?","Io ho preso la mappa del museo: ha la forma di una croce!"],look:LK("#e2b48a","#2a1a0a","short","tunic","#22c55e","#fff")},
 {id:"vh_elisa",room:"hall",gx:62,gy:48,name:"Elisa, guida",f:true,chat:["Ogni braccio del museo è una parte del mondo: più vai verso il fondo, più ti avvicini ai giorni nostri.","Se ti perdi, la mappa 🗺️ in alto ti mostra dove sei."],look:LK("#d9a273","#1a1a1a","bob","dress","#7b2d8e","#f1c40f")},
 {id:"vh_piero",room:"hall",gx:22,gy:55,name:"Nonno Piero",chat:["Alla mia età ho visto tante cose, ma un fossile vero ancora no!","Una volta la storia si studiava solo sui libri: qui si passeggia dentro!"],look:LK("#e2b48a","#cccccc","bald","tunic","#8a6a3a","#fff")},
 {id:"vh_giulia",room:"hall",gx:56,gy:88,name:"Giulia, turista",f:true,chat:["Vengo da lontano per vedere Roma antica: il Colosseo poteva ospitare circa cinquantamila spettatori.","Questo braccio è per Africa e Americhe: le ali apriranno presto!"],look:LK("#8d5a3a","#1a1a1a","long","tunic","#ec4899","#fff")}
);
NPCS.forEach(n=>{n.kind="npc";n.ax=-34;n.hx=n.gx;n.hy=n.gy;n.wr=n.id=="recep"?.4:n.id=="prof"||n.id=="marta"||n.id=="omar"?1.1:2;n.wait=Math.random()*3;n.tx=null;n.mv=false;n.flip=false});
const OBJ=(id,room,emoji,name,txt)=>({id,room,gx:0,gy:0,emoji,name,txt,kind:"obj",ax:-30,k:"case"});
const OBJS=[
 OBJ("armatura","roma2","🛡️","Armatura del legionario",`Questa è una lorica segmentata, l'armatura dei legionari romani: strisce di ferro sovrapposte e legate con cuoio, che proteggevano il torace lasciando libertà di movimento. Il legionario portava anche elmo, scudo rettangolare e una spada corta, il gladio. Sapeva anche costruire strade e accampamenti!`),
 OBJ("anfora","roma","🏺","Anfora romana",`Le anfore servivano a trasportare olio, vino e salse di pesce. Hanno due manici e il fondo a punta, così si potevano impilare sulle navi. Dai cocci di anfora gli archeologi capiscono quali merci viaggiavano nell'Impero.`),
 OBJ("monete","roma","🪙","Denario d'argento",`Il denario era la moneta d'argento romana. Sulle monete comparivano il volto dei governanti e simboli del potere: erano anche un modo per far conoscere l'imperatore in tutto l'Impero.`),
 OBJ("tavoletta","roma","📜","Tavoletta cerata",`I Romani scrivevano appunti su tavolette ricoperte di cera, con uno stilo di metallo appuntito. Con l'estremità piatta si cancellava per riscrivere. Per i testi importanti si usavano invece i rotoli di papiro.`),
 OBJ("lupa","roma","🐺","La Lupa Capitolina",`La lupa che allatta due gemelli è il simbolo di Roma e ricorda la leggenda di Romolo e Remo. La lupa di bronzo è molto antica, mentre i due gemelli furono aggiunti molti secoli dopo.`),
 OBJ("aquila","roma2","🦅","L'aquila legionaria",`Ogni legione aveva la sua aquila, un'insegna dorata portata in battaglia da un soldato speciale, l'aquilifero. Perdere l'aquila era un disonore gravissimo.`),
 OBJ("sarcofago","egitto2","⚰️","Sarcofago decorato",`Gli Egizi credevano nella vita dopo la morte. Il corpo del defunto veniva mummificato e deposto in un sarcofago decorato con immagini e formule magiche, per proteggerlo nel viaggio verso l'aldilà.`),
 OBJ("papiro","egitto","📜","Rotolo di papiro",`Il papiro è una pianta che cresce lungo il Nilo. Con i suoi steli gli Egizi facevano fogli su cui scrivevano con inchiostro e un pennino di canna. Dal nome papiro deriva la parola carta in molte lingue.`),
 OBJ("scarabeo","egitto2","🪲","Scarabeo sacro",`Lo scarabeo era un simbolo sacro: spingendo la sua palla di terra ricordava il sole che attraversa il cielo. Gli Egizi lo usavano come amuleto di rinascita e protezione.`),
 OBJ("gatto","egitto2","🐈‍⬛","Il gatto sacro",`Per gli Egizi i gatti erano animali sacri, legati alla dea Bastet. Proteggevano i granai dai topi e far del male a un gatto era un reato gravissimo.`),
 OBJ("canopi","egitto2","🏺","Vasi canopi",`Nella mummificazione gli organi interni venivano conservati in quattro vasi, detti canopi, posti accanto al sarcofago del defunto.`),
 OBJ("bilancia","egitto2","⚖️","La pesatura del cuore",`Secondo gli Egizi, nell'aldilà il cuore del defunto veniva pesato su una bilancia contro la piuma della dea Maat, simbolo di verità e giustizia. Se il cuore era leggero come la piuma, il defunto poteva entrare nel regno di Osiride.`),
 OBJ("busto","roma4","🗿","Busto di Augusto",`Augusto, il primo imperatore, si faceva ritrarre sempre giovane e sereno. I suoi ritratti furono copiati in tutto l'Impero per far sentire a tutti la sua presenza.`),
 OBJ("pugnale","roma3","🗡️","Il pugnale dei congiurati",`Cesare fu ucciso nel 44 a.C. da un gruppo di senatori, tra cui Bruto e Cassio. Secondo gli storici fu colpito con 23 pugnalate, nella sala dove si riuniva il Senato.`),
 OBJ("calendario","roma3","📅","Il calendario giuliano",`Giulio Cesare riformò il calendario nel 46 a.C.: l'anno di 365 giorni con un giorno in più ogni quattro anni. Il mese di luglio prende il nome da lui.`),
 OBJ("colosseo","roma4","🏟️","Plastico del Colosseo",`Il Colosseo fu inaugurato nell'80 d.C. e poteva ospitare circa cinquantamila spettatori. Vi si svolgevano combattimenti di gladiatori e altri spettacoli.`),
 OBJ("alloro","roma3","🌿","Corona di alloro",`La corona di alloro era il premio dei vincitori e dei generali trionfanti. Cesare ottenne il permesso di indossarla sempre.`),
 OBJ("acquedotto","roma4","🌉","Modello di acquedotto",`I Romani costruirono acquedotti con lunghe file di archi per portare l'acqua dalle sorgenti alle città. L'acqua scorreva grazie a una leggera pendenza, senza pompe.`),
 OBJ("maschera","egitto3","👤","Maschera funeraria",`Sul volto delle mummie dei faraoni si metteva una maschera, spesso d'oro, che ritraeva il defunto in forma ideale. La più famosa è quella di Tutankhamon.`),
 OBJ("corona","egitto","👑","La doppia corona",`I faraoni portavano la doppia corona, che univa la corona rossa del Basso Egitto e quella bianca dell'Alto Egitto: simbolo di un Egitto unito.`),
 OBJ("piramide","egitto","📓","Taccuino della spedizione francese",`Nel 1798 Napoleone arrivò in Egitto con l'esercito e con più di cento studiosi, che disegnarono e misurarono piramidi, templi e la Sfinge. La piramide di Cheope era alta in origine circa 146 metri. Prima della battaglia, Napoleone, nel 1798, disse ai suoi soldati: «Dall'alto di queste piramidi quaranta secoli vi contemplano».`),
 OBJ("barca","egitto","⛵","La barca solare",`Gli Egizi credevano che il dio Sole Ra attraversasse il cielo su una barca. Accanto alla piramide di Cheope fu sepolta una vera barca, per accompagnare il faraone nel suo viaggio.`),
 OBJ("rosetta","egitto5","🪨","La Stele di Rosetta",`Scoperta nel 1799, riporta lo stesso testo in tre scritture: geroglifico, demotico e greco. Grazie a lei Champollion riuscì a decifrare i geroglifici nel 1822.`),
 OBJ("usekh","egitto3","📿","Collana usekh",`L'usekh era un largo collare di perline e metalli preziosi indossato da faraoni e nobili come ornamento e protezione.`),
 OBJ("elefante","roma2","🐘","Elefante da guerra",`Statuetta di un elefante da guerra di Annibale. Gli elefanti spaventavano soldati e cavalli che non li avevano mai visti, ma soffrivano il freddo: dopo le Alpi e la Trebbia ne sopravvisse quasi solo uno.`),
 OBJ("fichi","roma2","🧺","Il cesto di fichi di Catone",`Si racconta che Catone portò in Senato dei fichi freschissimi venuti da Cartagine, a soli tre giorni di nave: Cartagine era vicina e ricca, quindi per lui ancora pericolosa. Per questo chiudeva ogni discorso con «Carthago delenda est».`),
 OBJ("catene","roma3","⛓️","Catene di uno schiavo",`Nella Roma della tarda Repubblica gli schiavi erano moltissimi. Nel 73 a.C. a Capua settanta gladiatori guidati dal trace Spartaco fuggirono da una scuola di gladiatori: la loro rivolta coinvolse decine di migliaia di schiavi.`),
 OBJ("rostri","roma3","⚓","Il rostro di una nave",`Il rostro era lo sperone di bronzo sulla prua delle navi da guerra, usato per sfondare le navi nemiche. I Romani appesero i rostri delle navi catturate alla tribuna degli oratori nel Foro, che per questo si chiamò «Rostri»: da lì parlavano oratori come Cicerone.`),
 OBJ("plastico","roma4","🏘️","Plastico di una città romana",`Le città romane avevano luoghi precisi per ogni attività: il foro per la politica e gli affari, le terme per lavarsi e incontrarsi, l'anfiteatro per gli spettacoli, la domus per la vita di famiglia.`),
OBJ("mosaico","roma4","🐕","Mosaico «Cave canem»",`Nelle case romane i pavimenti erano decorati con mosaici fatti di migliaia di tessere colorate. A Pompei, all'ingresso di una casa, un mosaico avverte: «Cave canem», attenti al cane!`),
OBJ("ferri","roma5","🩺","Ferri del chirurgo",`A Rimini, nella «Domus del Chirurgo», gli archeologi hanno trovato circa centocinquanta strumenti di un medico del III secolo d.C.: bisturi, pinze, sonde e forbici, molto simili a quelli di oggi.`),
OBJ("solido","roma5","🪙","Solido d'oro di Costantino",`Costantino fece coniare il «solido», una moneta con una quantità d'oro fissa. Era così affidabile che rimase stabile per circa settecento anni.`),
OBJ("pesce","roma5","🐟","Mosaico paleocristiano",`I primi cristiani si riconoscevano con simboli come il pesce, l'ancora e la colomba. In greco «pesce» si dice «ichthýs»: le lettere sono le iniziali di «Gesù Cristo, Figlio di Dio, Salvatore».`),
OBJ("plastico5","roma5","⛺","Plastico di un forte romano",`Nella tarda antichità l'Impero si difendeva con forti e mura. In ogni forte c'erano torri, magazzini per il grano e un piccolo ospedale per i soldati, il valetudinarium.`),
OBJ("mura","roma5","🧱","Mura aureliane",`Nel 271 d.C. l'imperatore Aureliano fece costruire intorno a Roma mura lunghe circa 19 chilometri, con centinaia di torri. In gran parte sono ancora in piedi.`),
OBJ("regolo","egitto","📏","Regolo del cubito",`Un regolo lungo un cubito reale, circa 52 centimetri, diviso in 7 palmi e 28 dita. Con misure come questa gli architetti tracciarono la base della piramide di Cheope: 440 cubiti per lato.`),
OBJ("blocco","egitto","🪨","Blocco di calcare di Tura",`Un blocco di calcare bianco e fine delle cave di Tura. Lisciato con cura, rivestiva le piramidi di Giza e le faceva brillare al sole. Nel Medioevo molti di questi blocchi furono usati per costruire il Cairo.`),
OBJ("amuleti","egitto2","📿","Collana di amuleti",`Una collana di amuleti in faience azzurra e corniola: l'ankh della vita, il pilastro djed della stabilità, l'occhio udjat della salute e lo scarabeo della rinascita. Proteggeva chi la portava, da vivo e da morto.`),
OBJ("meketre","egitto2","🛶","Modellino di Meketre",`Una barca di legno dipinto con i rematori, dalla tomba del funzionario Meketre, a Tebe (Medio Regno). Insieme a granai, panetterie e stalle, doveva servire al defunto per l'eternità.`),
OBJ("pianta","egitto2","📜","Pianta di un tempio",`Una pianta di tempio disegnata su papiro: il pilone, il cortile aperto, la sala ipostila con le colonne e, in fondo, il santuario buio con il naos del dio.`),
OBJ("uncino","egitto2","🪝","Uncino dell'imbalsamatore",`Un lungo uncino di bronzo, uno degli attrezzi degli imbalsamatori. Con strumenti come questo si toglieva il cervello passando dal naso, all'inizio dei settanta giorni della mummificazione.`),
OBJ("lettera","egitto3","🧱","Tavoletta di Amarna",`Una lettera d'argilla scritta in accadico con il cuneiforme: un re straniero chiama il faraone «fratello» e gli chiede oro. Ad Amarna, nel 1887, ne furono trovate circa 380.`),
OBJ("punt","egitto3","🐒","Rilievo della spedizione a Punt",`Copia di un rilievo del tempio di Hatshepsut a Deir el-Bahari: le navi della regina tornano da Punt, sulla costa del Mar Rosso, cariche di alberi della mirra, incenso, ebano e babbuini.`),
OBJ("asciaoro","egitto3","🪓","Ascia d'oro di Ahmose",`Un'ascia da cerimonia con la lama decorata d'oro e il nome del faraone Ahmose, trovata nel 1859 nella sepoltura della regina Ahhotep. Ahmose cacciò gli Hyksos e diede inizio al Nuovo Regno.`),
OBJ("amarna","egitto3","📐","Plastico di Amarna",`Un modello della città di Akhenaton, con il grande tempio di Aton aperto al sole e la bottega dello scultore Thutmose; accanto, la pianta della tomba di Tutankhamon.`),
OBJ("ostrakon","egitto4","🪨","Ostrakon del disegnatore",`Una scheggia di calcare su cui un disegnatore di Deir el-Medina provò a schizzare il profilo di un re, con la griglia rossa e le correzioni in nero. Gli operai usavano questi cocci come quaderni.`),
OBJ("qadesh","egitto4","🏹","Rilievo della battaglia di Qadesh",`Copia di una scena del Ramesseo: Ramses II sul carro tira con l'arco contro i carri ittiti, mentre i nemici cadono nel fiume Oronte. È la battaglia del 1274 a.C., raccontata come una vittoria.`),
OBJ("deirmedina","egitto4","🏘️","Plastico di Deir el-Medina",`Un modello del villaggio degli operai, con le case strette e attaccate; accanto, la sezione di una tomba reale in costruzione e il tempio grande di Abu Simbel.`),
OBJ("abbott","egitto4","📜","Papiro Abbott",`Copia del papiro che racconta l'inchiesta del sedicesimo anno di Ramses IX: il sindaco Paser accusa il rivale Pauraa, e una commissione ispeziona le tombe dei re per cercare i segni dei ladri.`),
OBJ("sfingetaharqa","egitto5","🦁","La sfinge di Taharqa",`Sfinge di granito trovata a Kawa, in Sudan: ha il corpo di leone e il volto del faraone Taharqa, con i tratti dei re di Kush e due serpenti urei sulla fronte, uno per l'Egitto e uno per Kush.`),
OBJ("athlit","egitto5","⚓","Il rostro di Athlit",`Rostro di bronzo di una nave da guerra, trovato nel 1980 in mare ad Athlit, in Israele. È del II secolo a.C., pesa circa 465 kg e forse apparteneva a una nave dei Tolomei: navi così si speronavano anche ad Azio.`),
OBJ("gnomone","egitto5","☀️","Lo gnomone di Eratostene",`Un'asta verticale che fa ombra al sole. Misurando l'ombra ad Alessandria a mezzogiorno del giorno più lungo, Eratostene calcolò che la Terra gira per circa 250.000 stadi, circa 40.000 chilometri.`),
OBJ("monetacleo","egitto5","🪙","La moneta di Cleopatra",`Moneta di bronzo coniata ad Alessandria con il ritratto di Cleopatra VII, naso aquilino e capelli raccolti; sull'altro lato l'aquila, simbolo dei Tolomei.`),
OBJ("h_bifacciale","hall","🪨","Amigdala di selce",`Una pietra a forma di mandorla, scheggiata con cura su entrambi i lati: i nostri antenati fabbricarono strumenti così per più di un milione di anni. Nell'ala della Preistoria scoprirai chi li faceva e come.`),
OBJ("h_mattone","hall","🧱","Mattone con il nome del re",`Un mattone cotto con un timbro in caratteri cuneiformi: i re sumeri facevano stampare il proprio nome sui mattoni dei templi, perché gli dei lo ricordassero per sempre. Nell'ala dei Sumeri vedrai nascere la scrittura.`),
OBJ("h_gatto","hall","🐈","Statuetta di gatto in bronzo",`Gli Egizi amavano i gatti e veneravano la dea Bastet, con la testa di gatta. Nell'ultimo millennio prima di Cristo si offrivano ai templi migliaia di statuette come questa. Nell'ala dell'Antico Egitto ti aspettano piramidi e faraoni.`),
OBJ("h_leoni","hall","🦁","Calco della caccia al leone",`Nei palazzi di Ninive il re assiro Assurbanipal si fece ritrarre mentre caccia i leoni, verso il 645 a.C.: i rilievi oggi sono al British Museum. Nell'ala degli Assiri scoprirai i loro palazzi, le loro guerre e la loro grande biblioteca.`),
OBJ("h_ishtar","hall","🐉","Mattone smaltato della Porta di Ishtar",`La Porta di Ishtar, voluta dal re Nabucodonosor II a Babilonia verso il 575 a.C., era coperta di mattoni blu lucidi con draghi e tori. Una sua ricostruzione si trova oggi a Berlino. L'ala dei Babilonesi aprirà presto.`),
OBJ("h_ding","hall","⚱️","Calderone di bronzo ding",`Un ding è un vaso di bronzo a tre o quattro zampe per cuocere la carne delle offerte agli antenati. Per i re cinesi i ding erano il simbolo del potere: il più grande giunto fino a noi pesa più di 800 chili. Nell\'ala della Cina antica conoscerai gli Shang e gli Zhou.`),
OBJ("h_alfabeto","hall","🔤","Le lettere dei Fenici",`I Fenici scrivevano con un alfabeto di 22 lettere, tutte consonanti. I Greci lo copiarono aggiungendo le vocali, e da quello greco nacque l'alfabeto latino che usi anche tu. L'ala dei Fenici aprirà presto.`),
OBJ("h_anfora","hall","🏺","Anfora a figure nere",`Ad Atene, nel VI secolo a.C., i vasai dipingevano figure nere sull'argilla arancione; verso il 530 a.C. inventarono anche le figure rosse. Sui vasi vedi dei, eroi e atleti. L'ala di Grecia e Persia aprirà presto.`),
OBJ("h_elmo","hall","🪖","Elmo da legionario",`I legionari romani portavano un elmo di metallo con le paraguance e una tesa sulla nuca per proteggersi dai colpi. Nell'ala di Roma scoprirai come una piccola città diventò un impero.`),
OBJ("h_miniatura","hall1","📖","Pagina miniata",`Nel Medioevo i libri si copiavano a mano, su pergamena, spesso nei monasteri, e si decoravano con lettere dorate e piccole pitture chiamate miniature. L'ala del Medioevo e del Rinascimento aprirà presto.`),
OBJ("mappa","hall","🗺️","Mappa del museo",`Il museo ha due piani: al piano terra l'antichità, al primo piano il Medioevo; la scala è qui nella rotonda. Ogni piano ha la forma di una croce: dalla rotonda centrale partono quattro bracci, uno per ogni parte del mondo (Vicino Oriente ed Egitto, Europa, Asia, Africa e Americhe), e in ogni braccio le ali sono in ordine di tempo. La Preistoria, che riguarda tutti, è qui nella rotonda. In ogni sala parla con le persone per fare le lezioni e cerca gli oggetti che si illuminano!`)
];

const OBJW=(id,room,wall,wi,emoji,name,txt)=>{const p=2+3.2*wi;return{id,room,wall,wi,p,emoji,name,txt,kind:"obj",k:"wall",gx:wall=="R"?p:1.3,gy:wall=="R"?1.3:p,ax:0}};
OBJS.push(...PRE_OBJS(OBJ,OBJW));OBJS.push(...SUM_OBJS(OBJ,OBJW));OBJS.push(...ASS_OBJS(OBJ,OBJW));OBJS.push(...CIN_OBJS(OBJ,OBJW));OBJS.push(...HAN_OBJS(OBJ,OBJW));OBJS.push(...IND_OBJS(OBJ,OBJW));OBJS.push(...HK_OBJS(OBJ,OBJW));OBJS.push(...BAB_OBJS(OBJ,OBJW));OBJS.push(...MIC_OBJS(OBJ,OBJW));OBJS.push(...FEN_OBJS(OBJ,OBJW));OBJS.push(...ETR_OBJS(OBJ,OBJW));OBJS.push(...PER_OBJS(OBJ,OBJW));OBJS.push(...SCI_OBJS(OBJ,OBJW));OBJS.push(...CELT_OBJS(OBJ,OBJW));OBJS.push(...NOK_OBJS(OBJ,OBJW));OBJS.push(...GIA_OBJS(OBJ,OBJW));
OBJS.push(
 OBJW("colli","roma","R",1,"🗺️","Mappa dei sette colli",`Questa mappa mostra i sette colli di Roma: Palatino, Campidoglio, Quirinale, Viminale, Esquilino, Celio e Aventino. Le prime case sorsero proprio qui, vicino al Tevere.`),
 OBJW("fasci","roma","L",1,"🪓","I fasci littori",`I fasci erano fasci di verghe legate intorno a un'ascia, portati dai littori che accompagnavano i magistrati: simbolo del potere di comandare e di punire. Un console era scortato da dodici littori.`),
 OBJW("mappaimpero","roma4","R",1,"🗺️","Mappa dell'Impero",`Alla sua massima estensione, con l'imperatore Traiano nel 117 d.C., l'Impero Romano si estendeva dalla Britannia al Medio Oriente e circondava tutto il Mediterraneo, che i Romani chiamavano Mare Nostrum.`),
 OBJW("commentari","roma3","L",1,"📖","I commentari di Cesare",`Cesare fu anche scrittore: nei suoi commentari raccontò la guerra in Gallia. L'opera inizia con la celebre frase: «Gallia est omnis divisa in partes tres», cioè la Gallia è tutta divisa in tre parti.`),
 OBJW("nilo","egitto","R",1,"🌊","Dipinto del Nilo",`Il Nilo straripava ogni anno e lasciava sulle rive un limo fertile: per questo l'Egitto è chiamato il dono del Nilo: lo scrisse lo storico greco Erodoto. Le piene scandivano il calendario dei contadini.`),
 OBJW("geroglifici","egitto","L",1,"👁️","Muro di geroglifici",`I geroglifici sono centinaia di segni: alcuni indicano suoni, altri intere parole o idee. Si potevano scrivere in righe o in colonne, in una direzione o nell'altra.`),
 OBJW("tut","egitto3","R",1,"☀️","Rilievo della famiglia di Akhenaton",`Akhenaton e Nefertiti giocano con le figlie sotto il disco di Aton, i cui raggi finiscono con piccole mani che porgono l'ankh. Scene così affettuose erano una novità dell'arte di Amarna.`),
 OBJW("djoser","egitto","R",3,"🔺","La piramide a gradoni",`La più antica piramide, a gradoni, fu costruita per il faraone Djoser dall'architetto Imhotep, a Saqqara, circa quattromilaseicento anni fa.`)
);
const DOORS=[
// porte delle ali: generate dalla tabella MWINGS (rotonda e quattro bracci)
 ...MWINGS.map(([id,name,emoji,arm,si,did,num,fl])=>{const [wall,line,p]=arm=="c"?["R",HC0,44]:ARMS.find(a=>a.id==arm).slots[si],op=OPEN_W.includes(id);
  return {id:did,room:fl?"hall1":"hall",wall,line,p,name:op?name:name+" (presto)",portal:op?id:undefined,locked:!op,emoji,sec:id,arm}}),
 {id:"st0",room:"hall",wall:"R",line:HC0,p:68,name:"Scala al primo piano · Medioevo",portal:"hall1",emoji:"🪜"},
 {id:"st1",room:"hall1",wall:"R",line:HC0,p:68,name:"Scala al piano terra · Antichità",portal:"hall",emoji:"🪜"},
 {id:"d5",room:"ext",wall:"R",p:6,name:"Ingresso del museo",portal:"hall",emoji:"🏛️",needs:"briefed"},
 {id:"d6",room:"roma",wall:"L",p:10,name:"Torna al museo",portal:"hall",emoji:"🚪"},
 {id:"d7",room:"egitto",wall:"L",p:10,name:"Torna al museo",portal:"hall",emoji:"🚪"},
 {id:"d8",room:"preistoria",wall:"L",p:10,name:"Torna al museo",portal:"hall",emoji:"🚪"},
 {id:"d10",room:"sumeri",wall:"L",p:10,name:"Torna al museo",portal:"hall",emoji:"🚪"},
 {id:"d11",room:"assiri",wall:"L",p:10,name:"Torna al museo",portal:"hall",emoji:"🚪"},
 {id:"d12",room:"cina",wall:"L",p:10,name:"Torna al museo",portal:"hall",emoji:"🚪"},
 {id:"d13",room:"han",wall:"L",p:10,name:"Torna al museo",portal:"hall",emoji:"🚪"},
 {id:"d14",room:"indo",wall:"L",p:10,name:"Torna al museo",portal:"hall",emoji:"🚪"},
 {id:"d15",room:"vedica",wall:"L",p:10,name:"Torna al museo",portal:"hall",emoji:"🚪"},
 {id:"d16",room:"maurya",wall:"L",p:10,name:"Torna al museo",portal:"hall",emoji:"🚪"},
 {id:"d17",room:"hindukush",wall:"L",p:10,name:"Torna al museo",portal:"hall",emoji:"🚪"},
 {id:"d18",room:"babilonesi",wall:"L",p:10,name:"Torna al museo",portal:"hall",emoji:"🚪"},
 {id:"d19",room:"micenei",wall:"L",p:10,name:"Torna al museo",portal:"hall",emoji:"🚪"},
 {id:"d20",room:"fenici",wall:"L",p:10,name:"Torna al museo",portal:"hall",emoji:"🚪"},
 {id:"d21",room:"etruschi",wall:"L",p:10,name:"Torna al museo",portal:"hall",emoji:"🚪"},
 {id:"d22",room:"persia",wall:"L",p:10,name:"Torna al museo",portal:"hall",emoji:"🚪"},
 {id:"d23",room:"sciti",wall:"L",p:10,name:"Torna al museo",portal:"hall",emoji:"🚪"},
 {id:"d24",room:"celti",wall:"L",p:10,name:"Torna al museo",portal:"hall",emoji:"🚪"},
 {id:"d25",room:"nok",wall:"L",p:10,name:"Torna al museo",portal:"hall",emoji:"🚪"},
 {id:"d26",room:"giappone",wall:"L",p:10,name:"Torna al museo",portal:"hall",emoji:"🚪"}
];
DOORS.forEach(d=>{if(d.portal=="hall"&&d.room!="ext"&&!isHall(d.room))d.portal=floorOf(d.room);d.kind="door";const ln=d.line!=null?d.line:d.wall=="E"||d.wall=="F"?HALL_N:0;d.ln=ln;d.gx=d.wall=="L"?ln+.8:d.wall=="E"?ln-.8:d.p;d.gy=d.wall=="R"?ln+.8:d.wall=="F"?ln-.8:d.p;d.ax=-45});
const THEMES={
 ext:{a:"#c9cfc0",b:"#bcc3b2",wr:"#d8cdb8",wl:"#cfc3ac",title:"PIAZZALE DEL MUSEO"},
 hall:{a:"#d6c9ae",b:"#c9bb9d",wr:"#e3d9c6",wl:"#d9ceb8",title:"ATRIO DEL MUSEO"},
 hall1:{a:"#cfc6b8",b:"#c2b8a7",wr:"#dcd3c4",wl:"#d0c6b5",title:"PRIMO PIANO · MEDIOEVO"},
 hall_n:{a:"#d6c9ae",b:"#c9bb9d",wr:"#e3d9c6",wl:"#d9ceb8",title:"VICINO ORIENTE ED EGITTO"},
 hall_w:{a:"#d6c9ae",b:"#c9bb9d",wr:"#e3d9c6",wl:"#d9ceb8",title:"EUROPA E MEDITERRANEO"},
 hall_e:{a:"#d6c9ae",b:"#c9bb9d",wr:"#e3d9c6",wl:"#d9ceb8",title:"ASIA"},
 hall_s:{a:"#d6c9ae",b:"#c9bb9d",wr:"#e3d9c6",wl:"#d9ceb8",title:"AFRICA E AMERICHE"},
 roma:{a:"#ece6d8",b:"#ddd5c2",wr:"#f1e3c9",wl:"#e8d6b6",title:"ROMA · LE ORIGINI E LA REPUBBLICA"},
 egitto:{a:"#ecd195",b:"#e0c07b",wr:"#e8c887",wl:"#d9b66e",title:"EGITTO · IL NILO E LE PIRAMIDI"},
 roma_c:{a:"#e2d9c8",b:"#d3c8b2",wr:"#ece0cc",wl:"#e0d2ba",title:"ROMA · CORRIDOIO"},
 egitto_c:{a:"#e5cb94",b:"#d8b878",wr:"#e2c280",wl:"#d3b068",title:"EGITTO · CORRIDOIO"},
 roma2:{a:"#e6dccb",b:"#d6c9b0",wr:"#efdcc4",wl:"#e0cbb0",title:"ROMA · LE CONQUISTE"},
 roma3:{a:"#e6d8c8",b:"#d6c6ae",wr:"#ecd5c4",wl:"#dec6b2",title:"ROMA · LA CRISI DELLA REPUBBLICA"},
 roma4:{a:"#e9dccb",b:"#d9c9b0",wr:"#f0d9c0",wl:"#e3ccb0",title:"ROMA · L'IMPERO"},
 roma5:{a:"#ddd3c6",b:"#cdc2b2",wr:"#e0d0bf",wl:"#d2c0aa",title:"ROMA · LA TARDA ANTICHITÀ"},
 preistoria:{a:"#b9a58a",b:"#a8937a",wr:"#8f7a62",wl:"#816d57",title:"PREISTORIA · PRIMA DELL'UOMO"},
 preistoria_c:{a:"#a89478",b:"#9a8669",wr:"#85715a",wl:"#786550",title:"PREISTORIA · CORRIDOIO"},
 preistoria3:{a:"#a9a38a",b:"#98927a",wr:"#7e7a62",wl:"#6f6b55",title:"PREISTORIA · I CACCIATORI DELL'ERA GLACIALE"},
 preistoria4:{a:"#b3a57e",b:"#a2966f",wr:"#85785a",wl:"#766a4e",title:"PREISTORIA · AGRICOLTURA E ALLEVAMENTO"},
 preistoria5:{a:"#b0a089",b:"#9f8f78",wr:"#85735f",wl:"#74644f",title:"PREISTORIA · VILLAGGI, METALLI E GRANDE VIAGGIO"},
 preistoria2:{a:"#b5a07f",b:"#a58f6e",wr:"#8a7357",wl:"#7a654c",title:"PREISTORIA · LE ORIGINI UMANE"},
 egitto2:{a:"#e2c487",b:"#d4b06c",wr:"#dcb87a",wl:"#cda660",title:"EGITTO · DEI, ALDILÀ E MEDIO REGNO"},
 egitto3:{a:"#e9cf9a",b:"#dcbc80",wr:"#e6c78e",wl:"#d6b374",title:"EGITTO · IL NUOVO REGNO"},
 egitto4:{a:"#e4c890",b:"#d6b577",wr:"#dfc085",wl:"#cfab68",title:"EGITTO · RAMSES E GLI ARTIGIANI"},
 egitto5:{a:"#e6d3a8",b:"#d8c18e",wr:"#e2cb98",wl:"#d2b880",title:"EGITTO · L'ULTIMO EGITTO"},
 sumeri:{a:"#d9c3a0",b:"#cbb38e",wr:"#c9a57a",wl:"#bb966a",title:"SUMERI · LE PRIME CITTÀ"},
 sumeri_c:{a:"#cfb894",b:"#c1a983",wr:"#bf9b70",wl:"#b08c62",title:"SUMERI · CORRIDOIO"},
 sumeri2:{a:"#dcc9a8",b:"#cdb994",wr:"#cdae86",wl:"#bf9f76",title:"SUMERI · LA SCRITTURA E LA SCUOLA"},
 sumeri3:{a:"#d6bf9c",b:"#c8af89",wr:"#c49c72",wl:"#b58d64",title:"SUMERI · RE, TEMPLI E GUERRE"},
 sumeri4:{a:"#dfc8a2",b:"#d0b88e",wr:"#cfa978",wl:"#c19a6a",title:"SUMERI · L'IMPERO DI ACCAD"},
 sumeri5:{a:"#d3c2a4",b:"#c5b391",wr:"#c3a682",wl:"#b49774",title:"SUMERI · LA RINASCITA DI UR"},
 assiri:{a:"#d9d3c4",b:"#ccc5b4",wr:"#b8b2a2",wl:"#aaa493",title:"ASSIRI · ASSUR E I MERCANTI"},
 assiri_c:{a:"#d2cbbb",b:"#c5bdac",wr:"#aea896",wl:"#a09a88",title:"ASSIRI · CORRIDOIO"},
 assiri2:{a:"#dcd6c8",b:"#cfc8b8",wr:"#bdb6a5",wl:"#afa896",title:"ASSIRI · IL REGNO DI MEZZO"},
 assiri3:{a:"#d6cfbf",b:"#c9c1af",wr:"#b4ac99",wl:"#a69e8b",title:"ASSIRI · LA MACCHINA DA GUERRA"},
 assiri4:{a:"#ded8ca",b:"#d1cabb",wr:"#c1baa8",wl:"#b3ac99",title:"ASSIRI · PALAZZI E RE"},
 assiri5:{a:"#d4cec2",b:"#c7c0b2",wr:"#b2ab9c",wl:"#a49d8e",title:"ASSIRI · ASSURBANIPAL E LA CADUTA"},
 cina:{a:"#e3d6bf",b:"#d6c8ae",wr:"#b8433a",wl:"#a63a32",title:"CINA ANTICA · IL FIUME GIALLO E LE PRIME CULTURE"},
 cina_c:{a:"#dccfb6",b:"#cfc1a6",wr:"#a8463d",wl:"#963e36",title:"CINA ANTICA · CORRIDOIO"},
 cina2:{a:"#e0d4c0",b:"#d3c6af",wr:"#9a5b2e",wl:"#8a5028",title:"CINA ANTICA · GLI SHANG E LE OSSA ORACOLARI"},
 cina3:{a:"#e5dac6",b:"#d8ccb5",wr:"#2f5d50",wl:"#285247",title:"CINA ANTICA · I ZHOU E IL MANDATO DEL CIELO"},
 cina4:{a:"#e8dfcf",b:"#dbd1bf",wr:"#7a3b3b",wl:"#6b3333",title:"CINA ANTICA · CONFUCIO E LAOZI"},
 cina5:{a:"#ddd2c0",b:"#d0c4b0",wr:"#3d3d4d",wl:"#343443",title:"CINA ANTICA · GLI STATI COMBATTENTI"},
 han:{a:"#e2dccb",b:"#d5ceba",wr:"#1f3a5f",wl:"#1a3252",title:"CINA QIN E HAN · IL PRIMO IMPERATORE"},
 han_c:{a:"#dbd4c2",b:"#cec6b2",wr:"#2a4466",wl:"#243b59",title:"CINA QIN E HAN · CORRIDOIO"},
 han2:{a:"#e6ddc9",b:"#d9cfb8",wr:"#8a2b2b",wl:"#7a2525",title:"CINA QIN E HAN · LA NASCITA DEGLI HAN"},
 han3:{a:"#e8dcc4",b:"#dbcfb4",wr:"#a0662a",wl:"#8f5a24",title:"CINA QIN E HAN · L'IMPERATORE WU E LA VIA DELLA SETA"},
 han4:{a:"#e4ddd0",b:"#d7cfc0",wr:"#4a3a6a",wl:"#40325c",title:"CINA QIN E HAN · WANG MANG E GLI HAN ORIENTALI"},
 han5:{a:"#ddd6c6",b:"#d0c8b6",wr:"#2f4f3f",wl:"#284436",title:"CINA QIN E HAN · SCIENZA E FINE DEGLI HAN"},
 indo_c:{a:"#e8d8bc",b:"#dccaa8",wr:"#9a3412",wl:"#872d0f",title:"CIVILTÀ DELL'INDO · CORRIDOIO"},
 indo:{a:"#e8d8bc",b:"#dccaa8",wr:"#9a3412",wl:"#872d0f",title:"CIVILTÀ DELL'INDO · I PRIMI VILLAGGI"},
 indo2:{a:"#e6d4b4",b:"#d9c5a2",wr:"#a16207",wl:"#8d5606",title:"CIVILTÀ DELL'INDO · HARAPPA E MOHENJO-DARO"},
 indo3:{a:"#e8d8bc",b:"#dccaa8",wr:"#92400e",wl:"#80380c",title:"CIVILTÀ DELL'INDO · SIGILLI E COMMERCI"},
 indo4:{a:"#e6d4b4",b:"#d9c5a2",wr:"#78350f",wl:"#692e0d",title:"CIVILTÀ DELL'INDO · LA VITA DI OGNI GIORNO"},
 indo5:{a:"#e8d8bc",b:"#dccaa8",wr:"#57534e",wl:"#4c4944",title:"CIVILTÀ DELL'INDO · FINE E RISCOPERTA"},
 vedica_c:{a:"#efe2c6",b:"#e3d4b4",wr:"#b45309",wl:"#9e4907",title:"INDIA · VEDA E BUDDHA · CORRIDOIO"},
 vedica:{a:"#efe2c6",b:"#e3d4b4",wr:"#b45309",wl:"#9e4907",title:"INDIA · VEDA E BUDDHA · GLI INNI DEL RIGVEDA"},
 vedica2:{a:"#ecdcc0",b:"#e0ceae",wr:"#c2410c",wl:"#aa390a",title:"INDIA · VEDA E BUDDHA · RE E UPANISHAD"},
 vedica3:{a:"#efe2c6",b:"#e3d4b4",wr:"#ca8a04",wl:"#b17903",title:"INDIA · VEDA E BUDDHA · IL BUDDHA"},
 vedica4:{a:"#ecdcc0",b:"#e0ceae",wr:"#9a3412",wl:"#872d0f",title:"INDIA · VEDA E BUDDHA · MAHAVIRA E I NUOVI PENSATORI"},
 vedica5:{a:"#efe2c6",b:"#e3d4b4",wr:"#7f1d1d",wl:"#6f1919",title:"INDIA · VEDA E BUDDHA · MAGADHA, IL REGNO DEL GANGE"},
 maurya_c:{a:"#e6dcc8",b:"#dacfb8",wr:"#7f1d1d",wl:"#6f1919",title:"INDIA · MAURYA E REGNI DEL SUD · CORRIDOIO"},
 maurya:{a:"#e6dcc8",b:"#dacfb8",wr:"#7f1d1d",wl:"#6f1919",title:"INDIA · MAURYA E REGNI DEL SUD · ALESSANDRO SULL'INDO"},
 maurya2:{a:"#e4dccc",b:"#d8cfbc",wr:"#991b1b",wl:"#861717",title:"INDIA · MAURYA E REGNI DEL SUD · CHANDRAGUPTA E CHANAKYA"},
 maurya3:{a:"#e6dcc8",b:"#dacfb8",wr:"#1e3a8a",wl:"#1a3379",title:"INDIA · MAURYA E REGNI DEL SUD · ASHOKA"},
 maurya4:{a:"#e4dccc",b:"#d8cfbc",wr:"#155e75",wl:"#125266",title:"INDIA · MAURYA E REGNI DEL SUD · I REGNI DOPO I MAURYA"},
 maurya5:{a:"#e6dcc8",b:"#dacfb8",wr:"#065f46",wl:"#05533d",title:"INDIA · MAURYA E REGNI DEL SUD · IL SUD TAMIL E SRI LANKA"},
 hindukush_c:{a:"#e2dccf",b:"#d6cfbf",wr:"#1d4e89",wl:"#19437a",title:"HINDU KUSH · CORRIDOIO"},
 hindukush:{a:"#e4ddd0",b:"#d8d0c0",wr:"#1d4e89",wl:"#19437a",title:"HINDU KUSH · ALESSANDRO IN BATTRIANA"},
 hindukush2:{a:"#e8e0cc",b:"#dcd3bc",wr:"#7f1d1d",wl:"#6f1919",title:"HINDU KUSH · I RE GRECI DELLA BATTRIANA"},
 hindukush3:{a:"#e6dcc8",b:"#dacfb8",wr:"#a16207",wl:"#8f5605",title:"HINDU KUSH · I RE INDO-GRECI"},
 hindukush4:{a:"#e2ddd6",b:"#d6d0c6",wr:"#57534e",wl:"#4a4642",title:"HINDU KUSH · SAKA, PARTI E L'ARTE DEL GANDHARA"},
 hindukush5:{a:"#e6dcc8",b:"#dacfb8",wr:"#0e7490",wl:"#0c6680",title:"HINDU KUSH · L'IMPERO KUSHAN"},
 babilonesi_c:{a:"#e6dccb",b:"#dacfbb",wr:"#1d4ed8",wl:"#1a43bd",title:"BABILONESI · CORRIDOIO"},
 babilonesi:{a:"#e8dcc6",b:"#dccfb6",wr:"#1d4ed8",wl:"#1a43bd",title:"BABILONESI · HAMMURABI E L'ANTICA BABILONIA"},
 babilonesi2:{a:"#e6dcc8",b:"#dacfb8",wr:"#92400e",wl:"#7f380c",title:"BABILONESI · I CASSITI"},
 babilonesi3:{a:"#e4dccc",b:"#d8cfbc",wr:"#1e3a8a",wl:"#1a3278",title:"BABILONESI · MARDUK, RE E SAPIENTI"},
 babilonesi4:{a:"#e2dcd0",b:"#d6cfc0",wr:"#0369a1",wl:"#035d8c",title:"BABILONESI · L'IMPERO DI NABUCODONOSOR"},
 babilonesi5:{a:"#e6dcc8",b:"#dacfb8",wr:"#334155",wl:"#2b3747",title:"BABILONESI · NABONIDO E LA FINE"},
 micenei_c:{a:"#ece0d2",b:"#e0d3c3",wr:"#be123c",wl:"#a50f34",title:"MINOICI E MICENEI · CORRIDOIO"},
 micenei:{a:"#efe2cc",b:"#e3d5bd",wr:"#be123c",wl:"#a50f34",title:"MINOICI E MICENEI · CRETA E I PALAZZI MINOICI"},
 micenei2:{a:"#e8e2d4",b:"#dcd5c6",wr:"#0369a1",wl:"#035d8c",title:"MINOICI E MICENEI · THERA E IL MARE"},
 micenei3:{a:"#ece0c8",b:"#e0d3b8",wr:"#a16207",wl:"#8c5506",title:"MINOICI E MICENEI · MICENE E LE TOMBE D'ORO"},
 micenei4:{a:"#e6e0cc",b:"#dad3bd",wr:"#15803d",wl:"#126e35",title:"MINOICI E MICENEI · PILO E LA LINEARE B"},
 micenei5:{a:"#e6dcc8",b:"#dacfb8",wr:"#44403c",wl:"#3a3633",title:"MINOICI E MICENEI · TROIA, IL CROLLO E LA MEMORIA"},
 fenici_c:{a:"#ebe2ee",b:"#dfd4e3",wr:"#7e22ce",wl:"#6b1cb0",title:"FENICI · CORRIDOIO"},
 fenici:{a:"#ece2d0",b:"#e0d5c0",wr:"#7e22ce",wl:"#6b1cb0",title:"FENICI · LE CITTÀ DELLA COSTA"},
 fenici2:{a:"#ede0ea",b:"#e1d2de",wr:"#86198f",wl:"#72157a",title:"FENICI · PORPORA E ALFABETO"},
 fenici3:{a:"#e2e6ea",b:"#d5dade",wr:"#0369a1",wl:"#035d8c",title:"FENICI · NAVI E COLONIE"},
 fenici4:{a:"#ece4cc",b:"#e0d7bc",wr:"#a16207",wl:"#8c5506",title:"FENICI · CARTAGINE"},
 fenici5:{a:"#e8dcd2",b:"#dccfc4",wr:"#7f1d1d",wl:"#6b1818",title:"FENICI · TIRO, ANNIBALE E LA FINE"},
 etruschi_c:{a:"#efe3d6",b:"#e3d5c6",wr:"#a0522d",wl:"#8c4727",title:"ETRUSCHI · CORRIDOIO"},
 etruschi:{a:"#ebe0cc",b:"#dfd3bc",wr:"#a0522d",wl:"#8c4727",title:"ETRUSCHI · VILLANOVIANI E ORIGINI"},
 etruschi2:{a:"#e6e0d0",b:"#dad3c1",wr:"#1f2937",wl:"#19222e",title:"ETRUSCHI · CITTÀ E COMMERCI"},
 etruschi3:{a:"#efe0d0",b:"#e3d2c0",wr:"#b45309",wl:"#9c4808",title:"ETRUSCHI · TOMBE E PITTURE"},
 etruschi4:{a:"#e4e2d6",b:"#d8d5c8",wr:"#0f766e",wl:"#0d655e",title:"ETRUSCHI · DÈI E ARUSPICI"},
 etruschi5:{a:"#ead9d4",b:"#decbc5",wr:"#7f1d1d",wl:"#6b1818",title:"ETRUSCHI · ROMA E LA FINE"},
 persia_c:{a:"#f1e6d2",b:"#e6d9c2",wr:"#8a5a12",wl:"#754c0f",title:"PERSIANI · CORRIDOIO"},
 persia:{a:"#efe4cc",b:"#e3d7bc",wr:"#8a5a12",wl:"#754c0f",title:"PERSIANI · MEDI E CIRO"},
 persia2:{a:"#e6e2d2",b:"#dad5c3",wr:"#1e3a8a",wl:"#192f71",title:"PERSIANI · DARIO E L'IMPERO"},
 persia3:{a:"#ece4d8",b:"#e0d6c8",wr:"#57534e",wl:"#4a4642",title:"PERSIANI · PERSEPOLI"},
 persia4:{a:"#f0e2d4",b:"#e4d3c3",wr:"#b91c1c",wl:"#9c1818",title:"PERSIANI · IL FUOCO E ZARATHUSTRA"},
 persia5:{a:"#e4e0d6",b:"#d8d3c8",wr:"#0f766e",wl:"#0d655e",title:"PERSIANI · GUERRE GRECHE E LA FINE"},
 sciti_c:{a:"#e8e2c4",b:"#dcd5b2",wr:"#a16207",wl:"#8a5406",title:"SCITI · CORRIDOIO"},
 sciti:{a:"#e6e3c2",b:"#dad7b3",wr:"#a16207",wl:"#8a5406",title:"SCITI · CAVALIERI DELLA STEPPA"},
 sciti2:{a:"#efe6c8",b:"#e3d9b8",wr:"#b45309",wl:"#99480a",title:"SCITI · ORO E KURGAN"},
 sciti3:{a:"#dfe8ea",b:"#d1dde0",wr:"#0e7490",wl:"#0c6479",title:"SCITI · PAZYRYK E L'ALTAI"},
 sciti4:{a:"#e3e6d2",b:"#d6dac3",wr:"#1d6f5a",wl:"#195f4d",title:"SCITI · GRECI E SCITI SUL MAR NERO"},
 sciti5:{a:"#eadfd2",b:"#decfbf",wr:"#9f1239",wl:"#86102f",title:"SCITI · SARMATI, DONNE GUERRIERE E LA FINE"},
 celti_c:{a:"#e3e8d8",b:"#d6dcc9",wr:"#166534",wl:"#12552b",title:"CELTI · CORRIDOIO"},
 celti:{a:"#e2e8da",b:"#d5ddcb",wr:"#166534",wl:"#12552b",title:"CELTI · HALLSTATT, IL SALE E I PRINCIPI"},
 celti2:{a:"#e9e2d4",b:"#ddd4c2",wr:"#1f5f6b",wl:"#1a505a",title:"CELTI · LA TÈNE"},
 celti3:{a:"#dde8d6",b:"#d0ddc7",wr:"#4d7c0f",wl:"#41690d",title:"CELTI · LA BRITANNIA"},
 celti4:{a:"#dce2dc",b:"#ced6ce",wr:"#4a5540",wl:"#3d4735",title:"CELTI · DRUIDI E TORBIERE"},
 celti5:{a:"#eadfd6",b:"#ded0c4",wr:"#8b1e2d",wl:"#751926",title:"CELTI · CONTRO ROMA"},
 nok_c:{a:"#efe2d3",b:"#e3d4c3",wr:"#9a3412",wl:"#832c0f",title:"AFRICA ANTICA · CORRIDOIO"},
 nok:{a:"#efe1cf",b:"#e4d3be",wr:"#9a3412",wl:"#832c0f",title:"AFRICA ANTICA · I NOK, LE STATUE DI TERRACOTTA"},
 nok2:{a:"#e6e0d6",b:"#d9d2c6",wr:"#57534e",wl:"#474340",title:"AFRICA ANTICA · I NOK, FERRO E VILLAGGI"},
 nok3:{a:"#efe6cc",b:"#e3d9bc",wr:"#92610a",wl:"#7a5108",title:"AFRICA ANTICA · KUSH, DA NAPATA A MEROE"},
 nok4:{a:"#eadfd2",b:"#decfbf",wr:"#7c2d12",wl:"#69260f",title:"AFRICA ANTICA · MEROE, PIRAMIDI E SCRITTURA"},
 nok5:{a:"#e2e4ec",b:"#d4d7e2",wr:"#1e3a8a",wl:"#193175",title:"AFRICA ANTICA · LE CANDACE, ROMA E AKSUM"},
 giappone_c:{a:"#f4e4e6",b:"#ead6d9",wr:"#9d174d",wl:"#831843",title:"GIAPPONE ANTICO · CORRIDOIO"},
 giappone:{a:"#efe6d8",b:"#e4d9c6",wr:"#9d174d",wl:"#831843",title:"GIAPPONE ANTICO · I JŌMON E LA CERAMICA"},
 giappone2:{a:"#e3e8da",b:"#d6ddca",wr:"#3f6212",wl:"#365314",title:"GIAPPONE ANTICO · VILLAGGI E DOGŪ"},
 giappone3:{a:"#e1ebe4",b:"#d2dfd7",wr:"#0f766e",wl:"#115e59",title:"GIAPPONE ANTICO · IL RISO DEGLI YAYOI"},
 giappone4:{a:"#e8e2d9",b:"#dcd4c8",wr:"#57534e",wl:"#474340",title:"GIAPPONE ANTICO · FOSSATI E CAMPANE"},
 giappone5:{a:"#efe3e3",b:"#e3d4d4",wr:"#991b1b",wl:"#7f1d1d",title:"GIAPPONE ANTICO · HIMIKO E IL PAESE DI WA"}
};
const BANNER={giappone_c:"🚪 Corridoio del Giappone",giappone:"🏺 Giappone · I Jōmon",giappone2:"🗿 Giappone · Villaggi e dogū",giappone3:"🌾 Giappone · Il riso",giappone4:"🔔 Giappone · Fossati e campane",giappone5:"👑 Giappone · Himiko",nok_c:"🚪 Corridoio dell'Africa antica",nok:"⚒️ Africa · I Nok e le terrecotte",nok2:"🔥 Africa · I Nok, ferro e villaggi",nok3:"🏹 Africa · Il regno di Kush",nok4:"🔺 Africa · Meroe",nok5:"👑 Africa · Le candace, Roma e Aksum",preistoria_c:"🚪 Corridoio della Preistoria",preistoria:"🦴 Preistoria · Prima dell'uomo",preistoria2:"🔥 Preistoria · Le origini umane",preistoria3:"🏹 Preistoria · I cacciatori dell'era glaciale",preistoria4:"🌾 Preistoria · Agricoltura e allevamento",preistoria5:"🏺 Preistoria · Villaggi, metalli e grande viaggio",roma_c:"🚪 Corridoio di Roma",egitto_c:"🚪 Corridoio dell'Egitto",roma:"🏛️ Roma · Le origini e la Repubblica",roma2:"🏛️ Roma · Le conquiste",roma3:"🏛️ Roma · La crisi della Repubblica",roma4:"🏛️ Roma · L'Impero",roma5:"🏛️ Roma · La tarda antichità",egitto:"🔺 Egitto · Il Nilo e le piramidi",egitto2:"🔺 Egitto · Dei, aldilà e Medio Regno",egitto3:"🔺 Egitto · Il Nuovo Regno",egitto4:"🔺 Egitto · Ramses e gli artigiani",egitto5:"🔺 Egitto · L'ultimo Egitto",hall:"🏛️ Corridoio del museo",hall1:"🏰 Primo piano · Medioevo",ext:"🚌 Piazzale del museo",sumeri_c:"🚪 Corridoio dei Sumeri",sumeri:"🌾 Sumeri · Le prime città",sumeri2:"✍️ Sumeri · La scrittura e la scuola",sumeri3:"👑 Sumeri · Re, templi e guerre",sumeri4:"🏹 Sumeri · L'impero di Accad",sumeri5:"⚖️ Sumeri · La rinascita di Ur",assiri_c:"🚪 Corridoio degli Assiri",assiri:"🐪 Assiri · Assur e i mercanti",assiri2:"✉️ Assiri · Il regno di mezzo",assiri3:"🏹 Assiri · La macchina da guerra",assiri4:"🏰 Assiri · Palazzi e re",assiri5:"📚 Assiri · Assurbanipal e la caduta",cina_c:"🚪 Corridoio della Cina antica",cina:"🏺 Cina antica · Il Fiume Giallo e le prime culture",cina2:"🦴 Cina antica · Gli Shang e le ossa oracolari",cina3:"🐉 Cina antica · I Zhou e il Mandato del Cielo",cina4:"📜 Cina antica · Confucio e Laozi",cina5:"⚔️ Cina antica · Gli Stati combattenti",han_c:"🚪 Corridoio della Cina Qin e Han",han:"🏯 Qin e Han · Il Primo imperatore",han2:"🐉 Qin e Han · La nascita degli Han",han3:"🐫 Qin e Han · L'imperatore Wu e la Via della seta",han4:"📜 Qin e Han · Wang Mang e gli Han orientali",han5:"🌏 Qin e Han · Scienza e fine degli Han",indo_c:"🚪 Corridoio: Civiltà dell'Indo",indo:"🌾 Civiltà dell'Indo · I primi villaggi",indo2:"🧱 Civiltà dell'Indo · Harappa e Mohenjo-daro",indo3:"🔏 Civiltà dell'Indo · Sigilli e commerci",indo4:"🧵 Civiltà dell'Indo · La vita di ogni giorno",indo5:"⛏️ Civiltà dell'Indo · Fine e riscoperta",vedica_c:"🚪 Corridoio: India: Veda e Buddha",vedica:"🔥 India: Veda e Buddha · Gli inni del Rigveda",vedica2:"👑 India: Veda e Buddha · Re e Upanishad",vedica3:"☸️ India: Veda e Buddha · Il Buddha",vedica4:"🕊️ India: Veda e Buddha · Mahavira e i nuovi pensatori",vedica5:"🏯 India: Veda e Buddha · Magadha, il regno del Gange",maurya_c:"🚪 Corridoio: India: Maurya e regni del sud",maurya:"⚔️ India: Maurya e regni del sud · Alessandro sull'Indo",maurya2:"📜 India: Maurya e regni del sud · Chandragupta e Chanakya",maurya3:"🦁 India: Maurya e regni del sud · Ashoka",maurya4:"🐘 India: Maurya e regni del sud · I regni dopo i Maurya",maurya5:"🐚 India: Maurya e regni del sud · Il sud tamil e Sri Lanka",hindukush_c:"🚪 Corridoio: Hindu Kush",hindukush:"⚔️ Hindu Kush · Alessandro in Battriana",hindukush2:"🏛️ Hindu Kush · I re greci della Battriana",hindukush3:"🪙 Hindu Kush · I re indo-greci",hindukush4:"🗿 Hindu Kush · Saka, Parti e l'arte del Gandhara",hindukush5:"👑 Hindu Kush · L'impero Kushan",babilonesi_c:"🚪 Corridoio: Babilonesi",babilonesi:"⚖️ Babilonesi · Hammurabi e l'antica Babilonia",babilonesi2:"🐎 Babilonesi · I Cassiti",babilonesi3:"🐉 Babilonesi · Marduk, re e sapienti",babilonesi4:"🦁 Babilonesi · L'impero di Nabucodonosor",babilonesi5:"🌙 Babilonesi · Nabonido e la fine",micenei_c:"🚪 Corridoio: Minoici e Micenei",micenei:"🐂 Minoici e Micenei · Creta e i palazzi minoici",micenei2:"🌋 Minoici e Micenei · Thera e il mare",micenei3:"👑 Minoici e Micenei · Micene e le tombe d'oro",micenei4:"📜 Minoici e Micenei · Pilo e la Lineare B",micenei5:"🐴 Minoici e Micenei · Troia, il crollo e la memoria",fenici_c:"🚪 Corridoio: Fenici",fenici:"🌲 Fenici · Le città della costa",fenici2:"🐚 Fenici · Porpora e alfabeto",fenici3:"⛵ Fenici · Navi e colonie",fenici4:"🌙 Fenici · Cartagine",fenici5:"🐘 Fenici · Tiro, Annibale e la fine",etruschi_c:"🚪 Corridoio: Etruschi",etruschi:"🏺 Etruschi · Villanoviani e origini",etruschi2:"⚱️ Etruschi · Città e commerci",etruschi3:"🎨 Etruschi · Tombe e pitture",etruschi4:"⚡ Etruschi · Dèi e aruspici",etruschi5:"🏛️ Etruschi · Roma e la fine",persia_c:"🚪 Corridoio: Persiani",persia:"👑 Persiani · Medi e Ciro",persia2:"🛣️ Persiani · Dario e l'impero",persia3:"🏛️ Persiani · Persepoli",persia4:"🔥 Persiani · Il fuoco e Zarathustra",persia5:"🏹 Persiani · Guerre greche e la fine",sciti_c:"🚪 Corridoio: Sciti",sciti:"🐎 Sciti · Cavalieri della steppa",sciti2:"🥇 Sciti · Oro e kurgan",sciti3:"🧊 Sciti · Pazyryk e l'Altai",sciti4:"⚓ Sciti · Greci e Sciti sul Mar Nero",sciti5:"🏹 Sciti · Sarmati, donne guerriere e la fine",celti_c:"🚪 Corridoio: Celti",celti:"🧂 Celti · Hallstatt, il sale e i principi",celti2:"⚔️ Celti · La Tène",celti3:"🛖 Celti · La Britannia dell'età del ferro",celti4:"🌿 Celti · Druidi, dèi e torbiere",celti5:"🛡️ Celti · Contro Roma"};
let room="ext";
const SIGNS=[];const ents=()=>[...DOORS,...NPCS,...OBJS,...SIGNS].filter(e=>e.room==room);
const lesDone=n=>n.lessons.filter((l,i)=>S.les[n.id+i]).length;
const lesOpen=(n,i)=>i==0||!!S.les[n.id+(i-1)];
// ================= PROIEZIONE ISOMETRICA =================
let W=900,H=520;const OX=450,OY=150,WH=84;const WZ=.72;const cam={x:0,y:0};let NX=12,NY=12;const DIMS={ext:[14,16],hall:[HALL_N,HALL_N],hall1:[HALL_N,HALL_N],roma:[18,107.6],egitto:[18,40.4],preistoria:[18,107.6]};const OFF=22.4;const REGS={roma:[[18,"roma"],[22.4,"roma_c"],[40.4,"roma2"],[44.8,"roma_c"],[62.8,"roma3"],[67.2,"roma_c"],[85.2,"roma4"],[89.6,"roma_c"],[999,"roma5"]],egitto:[[18,"egitto"],[22.4,"egitto_c"],[40.4,"egitto2"],[44.8,"egitto_c"],[62.8,"egitto3"],[67.2,"egitto_c"],[85.2,"egitto4"],[89.6,"egitto_c"],[999,"egitto5"]],preistoria:[[18,"preistoria"],[22.4,"preistoria_c"],[40.4,"preistoria2"],[44.8,"preistoria_c"],[62.8,"preistoria3"],[67.2,"preistoria_c"],[85.2,"preistoria4"],[89.6,"preistoria_c"],[999,"preistoria5"]]};
// sale di un periodo: non più in fila, ma collegate con svolte (x = verso destra, z = verso il basso dello schermo)
const SC=1.5,RS=18*SC,GAP=4.4,LAYDEF={roma:"zxzx",preistoria:"xzzx",egitto:"xzxz",sumeri:"zxxz",assiri:"zzxx",cina:"xzxz",han:"xzxz",indo:"zxzx",vedica:"xzxz",maurya:"zxzx",hindukush:"xzxz",babilonesi:"zxzx",micenei:"zxzx",fenici:"xzxz",etruschi:"xzzx",persia:"zxxz",sciti:"xzzx",celti:"zxzx",nok:"xzxz",giappone:"zxzx"},LAY={};
// catalogo delle sale: non più cinque quadrati uguali. G = sala d'onore con colonne, Q = sala quadrata, L = galleria lunga, O = sala ottagonale, S = salottino
const RTYPE={G:{w:33,h:33,t:"grand"},Q:{w:27,h:27,t:"quad"},L:{w:39,h:21,t:"gallery"},O:{w:30,h:30,t:"octa",c:7},S:{w:24,h:24,t:"small"}};
const ROOMSEQ={preistoria:"GQLOS",sumeri:"OLQGS",egitto:"GLOQS",assiri:"LGQSO",babilonesi:"GOLQS",cina:"OQLSG",micenei:"SLGOQ",fenici:"LQOGS",etruschi:"QGOSL",persia:"GLSQO",sciti:"OGLSQ",celti:"QOGLS",nok:"LOQSG",giappone:"GQOLS",roma:"GLQOS",han:"QOGLS",indo:"LSGQO",vedica:"OGSLQ",maurya:"GQSOL",hindukush:"QLOSG"};
Object.entries(LAYDEF).forEach(([f,dirs])=>{const seq=(ROOMSEQ[f]||"QQQQQ").padEnd(dirs.length+1,"Q");
 // la galleria è lunga nella direzione in cui si entra (la prima sala: in cui si esce)
 const size=i=>{const T=RTYPE[seq[i]]||RTYPE.Q,ax=i?dirs[i-1]:dirs[0]||"x";return T.t=="gallery"&&ax=="z"?{w:T.h,h:T.w,t:T.t}:{w:T.w,h:T.h,t:T.t,c:T.c}};
 const rooms=[{key:f,ox:0,oz:0,k:1,...size(0)}],cors=[];
 [...dirs].forEach((d,i)=>{const p=rooms[i],n=size(i+1);let ox,oz;
  if(d=="z"){const cx=p.ox+p.w/2;cors.push({x0:cx-3,x1:cx+3,z0:p.oz+p.h,z1:p.oz+p.h+GAP,ax:"z",key:f+"_c"});ox=cx-n.w/2;oz=p.oz+p.h+GAP}
  else{const cz=p.oz+p.h/2;cors.push({x0:p.ox+p.w,x1:p.ox+p.w+GAP,z0:cz-3,z1:cz+3,ax:"x",key:f+"_c"});ox=p.ox+p.w+GAP;oz=cz-n.h/2}
  rooms.push({key:f+(i+2),ox,oz,k:i+2,...n})});
 // tutto spostato in modo che niente stia a coordinate negative
 const mx=Math.min(...rooms.map(r=>r.ox)),mz=Math.min(...rooms.map(r=>r.oz));rooms.forEach(r=>{r.ox-=mx;r.oz-=mz});cors.forEach(c=>{c.x0-=mx;c.x1-=mx;c.z0-=mz;c.z1-=mz});
 rooms.forEach(r=>{r.x0=r.ox;r.z0=r.oz;r.x1=r.ox+r.w;r.z1=r.oz+r.h;r.c=r.c||0});
 LAY[f]={rooms,cors,NX:Math.max(...rooms.map(r=>r.x1)),NY:Math.max(...rooms.map(r=>r.z1))};DIMS[f]=[LAY[f].NX,LAY[f].NY]});
// una sala ottagonale ha gli angoli tagliati: m = margine
const inCut=(r,gx,gy,m)=>{if(!r.c)return false;const c=r.c+m*1.414,a=gx-r.x0,b=gy-r.z0,A=r.x1-gx,B=r.z1-gy;return a+b<c||A+b<c||a+B<c||A+B<c};
// colonne della sala d'onore (tra le file di vetrine)
const colsOf=r=>r.t=="grand"?[[.33,.33],[.78,.33],[.33,.78],[.78,.78]].map(([u,v])=>[r.x0+u*r.w,r.z0+v*r.h]):[];
const inR=(r,gx,gy,m)=>gx>r.x0+m&&gx<r.x1-m&&gy>r.z0+m&&gy<r.z1-m;
const regKey=(r,gx,gy)=>{const L=LAY[r];if(!L)return r;if(gy===undefined){gy=gx;gx=L.rooms[0].x0+9}
 const a=L.rooms.find(q=>inR(q,gx,gy,-.01))||L.cors.find(q=>inR(q,gx,gy,-.01));if(a)return a.key;
 let b=L.rooms[0],bd=1e9;L.rooms.forEach(q=>{const d=Math.hypot(Math.max(q.x0-gx,0,gx-q.x1),Math.max(q.z0-gy,0,gy-q.z1));if(d<bd){bd=d;b=q}});return b.key};
const walkLay=(gx,gy)=>{const L=LAY[room];if(!L)return true;return L.rooms.some(r=>inR(r,gx,gy,.35)&&!inCut(r,gx,gy,.35))||L.cors.some(c=>c.ax=="z"?gx>c.x0+.35&&gx<c.x1-.35&&gy>c.z0-1&&gy<c.z1+1:gx>c.x0-1&&gx<c.x1+1&&gy>c.z0+.35&&gy<c.z1-.35)};
const bannerOf=o=>BANNER[regKey(o.room,o.gx,o.gy)];
// i quattro angoli fuori dalla croce (servono al 2D e ai blocchi)
const PART={};PART.hall=PART.hall1=[[0,HA0,0,HC0],[0,HC0,HC0,HA0],[HA1,HALL_N,0,HC0],[HC1,HALL_N,HC0,HA0],[0,HC0,HA1,HC1],[0,HA0,HC1,HALL_N],[HC1,HALL_N,HA1,HC1],[HA1,HALL_N,HC1,HALL_N]];
const fam=()=>room;
const px=(gx,gy)=>OX+(gx-gy)*32,py=(gx,gy)=>OY+(gx+gy)*16;
const toGround=(x,y)=>{const a=(x-OX)/32,b=(y-OY)/16;return[(a+b)/2,(b-a)/2]};
const hero={gx:6,gy:10.5,tx:null,ty:null,flip:false,mv:false,stk:0};
const keys=new Set();let pending=null,near=null,hover=null,raf=0,last=0,cv,cx;
const doorPts=d=>{const ln=d.line!=null?d.line:d.wall=="E"?DIMS[d.room][0]:d.wall=="F"?DIMS[d.room][1]:0,g=d.wall=="E"||d.wall=="L"?[[ln,d.p-.75],[ln,d.p+.75]]:[[d.p-.75,ln],[d.p+.75,ln]];return g.map(([a,b])=>[px(a,b),py(a,b)])};
const anchor=e=>{if(e.k=="wall"){const gx=e.wall=="L"?(e.wl||0):e.p,gy=e.wall=="R"?(e.wl||0):e.wall=="P"?(e.po||OFF):e.p;return[px(gx,gy),py(gx,gy)-(e.wall=="P"?26:50)]}if(e.kind=="door"){const[A,B]=doorPts(e);return[(A[0]+B[0])/2,(A[1]+B[1])/2-45]}return[px(e.gx,e.gy),py(e.gx,e.gy)+e.ax]};
const radius=e=>e.k=="wall"?44:e.kind=="door"?52:e.kind=="obj"?34:38;
const unlockedDoor=d=>!d.locked&&(!d.needs||S[d.needs]);

// ================= LAYOUT: DECORI E OGGETTI SELEZIONABILI =================
const KIND={monetacleo:["case",2],athlit:["plinth",6],sfingetaharqa:["plinth",11],gnomone:["stand",9],ostrakon:["case",2],qadesh:["case",6],deirmedina:["plinth",11],abbott:["case",9],lettera:["case",6],punt:["case",8],asciaoro:["case",4],amarna:["plinth",11],meketre:["case",2],amuleti:["case",6],uncino:["case",10],pianta:["plinth",3],regolo:["case",9],blocco:["plinth",11],ferri:["case",0],solido:["case",4],pesce:["case",7],plastico5:["plinth",11],mura:["plinth",6],elefante:["plinth",4],fichi:["case",7],catene:["stand",6],rostri:["plinth",11],plastico:["plinth",4],mosaico:["case",2],armatura:["stand",1],anfora:["plinth",3],monete:["case",5],tavoletta:["case",6],lupa:["plinth",8],aquila:["stand",10],
 busto:["plinth",0],pugnale:["case",2],calendario:["case",4],colosseo:["stand",7],alloro:["case",9],acquedotto:["plinth",11],maschera:["case",1],corona:["plinth",3],piramide:["stand",5],barca:["case",6],rosetta:["plinth",8],usekh:["case",10],sarcofago:["plinth",0],papiro:["case",2],scarabeo:["case",4],gatto:["plinth",7],canopi:["case",9],bilancia:["stand",11],mappa:["plinth",0]};
Object.assign(KIND,PRE_KIND);Object.assign(KIND,SUM_KIND);Object.assign(KIND,ASS_KIND);Object.assign(KIND,CIN_KIND);Object.assign(KIND,HAN_KIND);Object.assign(KIND,IND_KIND);Object.assign(KIND,HK_KIND);Object.assign(KIND,BAB_KIND);Object.assign(KIND,MIC_KIND);Object.assign(KIND,FEN_KIND);Object.assign(KIND,ETR_KIND);Object.assign(KIND,PER_KIND);Object.assign(KIND,SCI_KIND);Object.assign(KIND,CELT_KIND);Object.assign(KIND,NOK_KIND);Object.assign(KIND,GIA_KIND);
const POOL={giappone:["🏺","🌰","🐚","🦌","🐗","🐟","🔥","🛶","🌳","🌊","⭐"],giappone2:["🗿","🏺","🌰","🪨","🛖","🌙","☀️","🌳","🐕","💍","⭐"],giappone3:["🌾","🏺","⚒️","🪵","🛖","🐗","💧","☀️","🔔","🌳","⭐"],giappone4:["🔔","⚔️","🏹","🛡️","🌾","🏺","🪞","🔥","🌙","💍","⭐"],giappone5:["👑","🪞","🔔","📜","⛵","🏺","💍","🌸","☀️","🌙","⭐"],nok:["🏺","🌾","🔥","⚒️","🐒","🐘","🐍","🥁","📿","🌳","⭐"],nok2:["⚒️","🔥","🪨","🌾","🫘","🌳","🏺","🛖","🐘","🌙","🏹","⭐"],nok3:["🏹","👑","🔺","🐂","🪙","🌊","🏺","🦁","⛰️","☀️","🐘","⭐"],nok4:["🔺","📜","⚒️","👑","🦁","💍","🏺","🐘","☀️","🌙","🪙","⭐"],nok5:["👑","🏹","🛡️","🦅","🗿","🔺","⚔️","🐘","🐫","📜","🌙","⭐"],han:["🏯","⚔️","🐎","🪙","🧱","📜","🏹","🛡️","⚖️","🐉","🏺","⭐"],han2:["🏮","🐉","🍵","🧵","🏺","🥢","🎋","🌸","🪷","📜","🐎","🍚"],han3:["🐫","🐎","🧵","🏜️","🪙","📜","🏹","🌄","🍇","🏯","🧭","⭐"],han4:["📜","🖌️","🪙","🏮","🌾","🐉","🏯","🎋","☸️","🍵","📚","🌙"],han5:["🌏","🔭","⭐","🌿","⚕️","🐯","🦌","⚔️","🏹","🏯","🐉","🌙"],indo:["🧱","🐂","🏺","💧","🌾","🦬","🐘","🪙","⚖️","🐟","🌙","⭐"],indo2:["🌾","🐂","🧱","🏺","🐐","💧","🌙","⭐","🪨","🌿","🐟","🔥"],indo3:["🧱","🐂","🏺","💧","🌾","🦬","🐘","🪙","⚖️","🐟","🌙","⭐"],indo4:["🧵","🌾","🐟","🐂","🏺","🎲","🐘","💍","🌿","⭐","🌙","🪙"],indo5:["⛏️","📷","🗺️","🔏","🏺","🧱","📜","🌊","🌙","⭐","🦬","🐘"],vedica:["🔥","🐄","🐎","🛞","🌄","📿","🌿","🎶","🌊","🌙","☀️","⭐"],vedica2:["👑","🔥","📿","🌿","🐄","🌳","🎶","🌙","☀️","⭐","🪷","🐎"],vedica3:["☸️","🌳","🪷","🙏","🦌","🐘","🪙","🏯","📿","🌙","⭐","🌿"],vedica4:["🕊️","🪷","🌳","📿","🙏","📜","🌙","⭐","☀️","🌿","🐘","🔥"],vedica5:["🏯","🐘","⚔️","🪙","👑","🌾","🛡️","🌊","🌙","⭐","🏹","📜"],maurya:["🐘","⚔️","🏹","🛡️","🏯","📜","🐎","🪙","👑","🌾","⭐","🌙"],maurya2:["📜","👑","🐘","🏯","🪙","⚖️","🌾","⭐","🌙","🐎","🛡️","🏹"],maurya3:["🦁","☸️","🪷","🏛️","📜","🌳","🐘","⛵","🙏","🌙","⭐","🌿"],maurya4:["🐘","🏯","🪙","⛵","🏹","👑","📜","🪷","🌙","⭐","🌿","⚔️"],maurya5:["🐚","⛵","🐘","🪷","🌴","📜","🙏","🦚","🌙","⭐","🌊","🪙"],hindukush:["🏔️","⚔️","🐎","🛡️","🏹","🪨","🌾","🏺","👑","⭐","🌙","🔥"],hindukush2:["🏛️","🪙","🎭","📜","🏺","🍇","🦉","⚔️","👑","🌿","⭐","🏹"],hindukush3:["🪙","☸️","🐘","🏛️","📜","👑","🪷","🦁","⚖️","🌙","⭐","🌿"],hindukush4:["🗿","☸️","🐎","🏹","📜","🪷","🏺","🕍","🪙","🌙","⭐","🌿"],hindukush5:["👑","🐪","🪙","☸️","🏔️","🐎","🔥","📜","🪷","🏺","⭐","🌙"],babilonesi:["⚖️","📜","🧱","🌾","👑","🏺","🌟","🌙","🐂","💧","🔏","⭐"],babilonesi2:["🐎","🪨","👑","🏺","📜","🌾","🌟","🌙","🧱","🏹","⭐","🐂"],babilonesi3:["🐉","📜","⭐","🌙","⚕️","🧱","👑","🌟","🔥","🏺","🐂","💧"],babilonesi4:["🦁","🐉","🧱","🌿","👑","🏺","🌟","📜","💧","🐂","⭐","🌙"],babilonesi5:["🌙","⭐","🔭","📜","👑","🏺","🧱","🐉","🌟","🐫","🌿","💧"],micenei:["🐂","🏺","🪓","🐬","👑","🌿","🐍","📜","🌸","⛵","⭐","🌙"],micenei2:["🌋","🐟","⛵","🐬","🐒","🌸","🏺","🦢","🌊","🪨","☀️","🐚"],micenei3:["👑","🦁","🗡️","🛡️","🏺","🪨","🐴","🌙","⭐","💀","🏹","🌿"],micenei4:["📜","🦅","🛁","🐑","🏺","⚔️","💍","🌾","🐂","🫒","🍷","🏛️"],micenei5:["🐴","🛡️","🔥","⚓","🏺","📜","⚔️","🌊","🏚️","🌙","⭐","🌾"],fenici:["🌲","⛵","🏺","👑","🪵","⚓","🐚","📜","🌊","⭐","🫒","🏛️"],fenici2:["🐚","🟣","🔤","📜","🧵","👘","🏺","✒️","🌊","⭐","🪶","🔍"],fenici3:["⛵","⚓","🌊","⭐","🧭","🐟","🏝️","🏺","🪙","🐬","🌙","🗺️"],fenici4:["🌙","🏛️","⚓","🌾","🫒","🐘","🪙","🏺","☀️","⛵","🌿","🔺"],fenici5:["🐘","⚔️","🛡️","🔥","⛰️","⛵","🏛️","📜","🌊","🏚️","🌙","⭐"],etruschi:["🏺","🔨","🛖","⚱️","🪖","🔥","🌾","🐎","⛰️","🌙","⭐","🪨"],etruschi2:["⚱️","🪙","⛵","🏛️","⚒️","🍷","🫒","📜","🧭","🐟","⭐","🌊"],etruschi3:["🎨","🐆","🎶","🍇","🛏️","🪦","🏺","🐬","🌿","🕯️","🌙","⭐"],etruschi4:["⚡","🐑","📜","🔮","🕊️","🌩️","🏛️","🔥","🌙","⭐","🌿","🪶"],etruschi5:["🏛️","⚔️","🛡️","🐺","🏰","📜","⛵","🗣️","🌿","🏚️","🌙","⭐"],persia:["👑","🐑","🏹","🐎","⛰️","🏰","🌾","📜","🌙","⭐","🪨","🛡️"],persia2:["🛣️","🐎","🪙","📜","⛵","🗺️","⚖️","🏛️","🌙","⭐","🐫","🧭"],persia3:["🏛️","🦁","🐂","🪨","📜","🍞","🍷","🌿","🌙","⭐","🏺","🦅"],persia4:["🔥","☀️","📜","🌿","🕯️","🐕","💧","⭐","🌙","🪶","🏔️","🌾"],persia5:["🏹","⚔️","🛡️","⛵","🐎","🏛️","🔥","📜","🌊","🌙","⭐","🏚️"],celti:["🧂", "⛏️", "👑", "🏺", "🔥", "🛖", "🐂", "🌲", "⛰️", "🛡️", "⭐", "🌿"],celti2:["⚔️", "🛡️", "🔨", "🔥", "🐗", "🌀", "🏺", "🐎", "⭐", "🌙", "🌿", "🪙"],celti3:["🛖", "🐑", "🌾", "⛵", "🪨", "🌧️", "🌿", "🐂", "⭐", "🌙", "🏺", "⚓"],celti4:["🌿", "🌳", "💧", "🪨", "🦌", "🌙", "⭐", "🔥", "🏺", "🐂", "🍃", "🪵"],celti5:["🛡️", "⚔️", "🐎", "🏛️", "🔥", "🐗", "🦅", "🌿", "⭐", "🌙", "🏺", "🪙"],sciti:["🐎","🏹","🌾","🛖","🥛","⭐","🌙","🪨","🦅","🛡️","🐂","🌿"],sciti2:["🥇","🦌","🐆","💍","🏺","⚱️","⭐","🌙","🪨","🏹","🐎","🔱"],sciti3:["🧊","🏔️","🐎","🧵","🦌","🌿","⭐","🌙","🐉","🪶","🔥","🏺"],sciti4:["⚓","🌾","🏛️","⛵","🏺","🌊","⭐","🌙","🐟","🪙","📜","🍇"],sciti5:["🏹","⚔️","🐎","🛡️","🌙","⭐","🏚️","🐺","🦅","🔥","🪶","🏺"],cina:["🏺","🌾","🍚","🪨","🐟","🐖","🌿","🔥","🐕","🪵","💧","🌙"],cina2:["🦴","🐢","🔥","🏺","🐘","🐎","🛞","🗡️","🪙","🌙","☀️","🐉"],cina3:["🐉","☀️","🏺","🐎","🛞","🎶","📜","🌾","🏯","🌙","⭐","🦅"],cina4:["📜","🎶","🍵","🌸","🎋","🏯","☯️","🐉","🌙","⭐","🪷","🐢"],cina5:["⚔️","🏹","🛡️","🐎","🧱","🔔","🐉","📜","🎋","🏯","🪙","⭐"],assiri:["🐪","🫏","🧵","🪙","🏺","📜","⚖️","🌾","🐑","🪨","✉️","🧶"],assiri2:["✉️","👑","🦁","🏹","🐎","📜","🌳","🏺","⚖️","🛡️","🐂","🌙"],assiri3:["🏹","🛡️","🐎","⚔️","🏰","🦁","🪖","🐂","🌊","🏺","⭐","🪨"],assiri4:["🏰","🐂","🦁","🌳","💧","🏺","👑","🪨","🌙","⭐","🐎","📜"],assiri5:["📚","🦁","🏹","🍇","🌳","👑","🔥","🏺","🐎","🌙","⭐","📜"],preistoria:["🦴","🐚","🪨","🌿","🥚","🦕","🪶","🌋","🍃","🐾","🔶","🌴"],preistoria2:["🦴","🪨","🔥","🏹","🐘","🪶","🎨","🌿","🐾","🦌","🍖","💀"],preistoria3:["🌾","🐑","🐐","🛶","🎣","🌱","🥣","🐕","🏹","🌿","🪓","🦌"],preistoria4:["🏺","🪨","⚒️","🧵","🛖","🪙","🐂","🌾","🪵","🔨","🌿","🧶"],preistoria5:["🏺","🪨","⚒️","🧭","🛖","🪙","🛶","🌾","🪵","🔨","🌿","🗿"],roma3:["🗿","📜","⚔️","🌿","🏺","🪙","🛡️","🦅","⚖️","🔱","📅","🪓"],roma4:["🗿","🏟️","⚔️","🌿","📜","🏺","🪙","🛡️","🦅","⚖️","🔱","📅"],roma5:["🗿","⛪","⚔️","🌿","📜","🏺","🪙","🛡️","🦅","⚖️","✝️","📅"],roma2:["🗿","🏟️","⚔️","🌿","📜","🏺","🪙","🛡️","🦅","⚖️","🔱","📅"],egitto2:["⚱️","🐍","🦅","👁️","🌾","🕯️","🌙","☀️","🐊","🪶","🌿","🔑"],egitto3:["🏹","🐎","🛡️","🪷","🦅","🐍","🏺","☀️","⚱️","🐈","🍇","🌿"],egitto4:["🔨","🪓","🏺","🎨","🧱","📜","🐍","🦅","👁️","🪨","🧺","⚖️"],egitto5:["📜","🏛️","🌍","🐬","⛵","🪙","🐍","🦅","🏺","📐","🐫","🌊"],roma:["🏺","⚱️","🪙","📜","🗿","🛡️","⚔️","🪖","🐺","🦅","🔱","⚖️"],egitto:["🌾","🐊","🦅","🪨","🌊","🐍","👁️","🦛","🌿","🐄","🪶","🐟"],hall:["🗿","🏺","🖼️"],ext:["🌳","🪴"],sumeri:["🌾","🐑","🐄","🐟","🌴","🏺","🧱","🛶","🫘","🍺","🪨","🐂"],sumeri2:["✍️","🧱","🔢","📏","🪶","🏺","🌾","🐑","🍺","🪨","📐","🫙"],sumeri3:["👑","⚔️","🛡️","🐂","🎵","💍","🏺","🪙","🦁","🌙","⭐","🪨"],sumeri4:["🏹","👑","🦅","⭐","🏺","🪨","🌙","⚔️","🛡️","🐎","🪙","🌾"],sumeri5:["⚖️","🧱","👑","🏺","🌾","🐑","🌙","🪙","🛶","🔥","🪨","🦁"]};
const SOLIDS={},DECOR={};
const slotsFor=()=>{const s=[];[4,8,12,16].forEach(a=>[4,8,12,16].forEach(b=>{if(!(Math.abs(a-10)<3&&Math.abs(b-10)<3))s.push([a,b])}));return s};
// reperti dell'atrio: un assaggio di ogni ala, davanti alla sua porta
const HALLPOS={mappa:[55,67.5,"stand"],h_bifacciale:[41.8,45.5,"case"],h_mattone:[50.5,33,"plinth"],h_gatto:[61.5,33,"plinth"],h_leoni:[50.5,21.5,"stand"],h_ishtar:[61.5,21.5,"stand"],h_alfabeto:[50.5,10.5,"case"],h_ding:[79,61.5,"plinth"],h_anfora:[33,61.5,"plinth"],h_elmo:[21.5,61.5,"case"],h_miniatura:[4,51,"case"]};
OBJS.forEach(o=>{if(o.k=="wall")return;if(isHall(o.room)){const h=HALLPOS[o.id]||[20,5,"stand"];[o.gx,o.gy]=[h[0],h[1]];o.k=h[2];return}const[k,i]=KIND[o.id];o.k=k;{const s=slotsFor()[i];o.gx=s[0];o.gy=s[1]}});
Object.values(LAY).flatMap(L=>L.rooms.map(q=>q.key)).forEach(r=>{const sl=slotsFor(),used=OBJS.filter(o=>o.room==r).map(o=>o.gx+","+o.gy);DECOR[r]=[];
 const ue=new Set(OBJS.filter(o=>o.room==r).map(o=>o.emoji)),pool=POOL[r].filter((e,j,A)=>!ue.has(e)&&A.indexOf(e)==j);let pi=0;
 sl.forEach(([a,b],i)=>{if(used.includes(a+","+b))return;if(pi>=pool.length)return;DECOR[r].push({gx:a,gy:b,k:["case","plinth","case","stand"][i%4],emoji:pool[pi++]})});
 [[2,2],[2,17],[17,2],[17,17]].forEach(([a,b],i)=>DECOR[r].push({gx:a,gy:b,k:"plant",emoji:"🪴"}));
 [[6,10],[14,10],[10,6],[10,14]].forEach(([a,b],i)=>{});
 DECOR[r].push({gx:10,gy:10,k:"bench",emoji:""});
});
DECOR.hall1=[...[[41.8,41.8],[70.2,41.8],[70.2,70.2],[41.8,70.2],[49.8,1.8],[62.2,1.8],[1.8,49.8],[1.8,62.2],[110.2,49.8],[110.2,62.2],[49.8,110.2],[62.2,110.2]].map(([gx,gy])=>({gx,gy,k:"plant",emoji:"🪴"})),...[[56,21.5],[21.5,56],[90.5,56],[56,90.5]].map(([gx,gy])=>({gx,gy,k:"bench",emoji:""}))];
DECOR.hall=[
 // piante agli angoli della rotonda e in fondo ai bracci, panche al centro dei bracci, reception e fontana nella rotonda
 ...[[41.8,41.8],[70.2,41.8],[70.2,70.2],[41.8,70.2],[49.8,1.8],[62.2,1.8],[1.8,49.8],[1.8,62.2],[110.2,49.8],[110.2,62.2],[49.8,110.2],[62.2,110.2]].map(([gx,gy])=>({gx,gy,k:"plant",emoji:"🪴"})),
 ...[[56,21.5],[21.5,56],[90.5,56],[56,90.5]].map(([gx,gy])=>({gx,gy,k:"bench",emoji:""})),
 {gx:44.7,gy:68.6,k:"desk",emoji:""},{gx:46,gy:68.6,k:"desk",emoji:"🎟️"},{gx:47.3,gy:68.6,k:"desk",emoji:""}];
DECOR.ext=[{gx:1.5,gy:4,k:"plant",emoji:"🌳"},{gx:12.5,gy:4,k:"plant",emoji:"🌳"},{gx:1.5,gy:9.5,k:"plant",emoji:"🌳"},{gx:12.5,gy:9.5,k:"plant",emoji:"🌳"},{gx:4,gy:7.5,k:"bench",emoji:""},{gx:10,gy:7.5,k:"bench",emoji:""},{gx:2.5,gy:4,k:"plinth",emoji:"🗿"},{gx:11.5,gy:4,k:"plinth",emoji:"🏺"}];
DECOR.roma_c=[];DECOR.egitto_c=[];DECOR.preistoria_c=[];DECOR.sumeri_c=[];DECOR.assiri_c=[];DECOR.cina_c=[];DECOR.han_c=[];DECOR.indo_c=[];DECOR.vedica_c=[];DECOR.maurya_c=[];DECOR.hindukush_c=[];DECOR.babilonesi_c=[];DECOR.micenei_c=[];DECOR.fenici_c=[];DECOR.etruschi_c=[];DECOR.persia_c=[];DECOR.sciti_c=[];DECOR.celti_c=[];DECOR.nok_c=[];DECOR.giappone_c=[];
// fusione: le seconde stanze diventano la seconda parte della stessa mappa
NPCS.forEach(n=>{n.rm0=n.room});
// sale più grandi del 50%: si allargano le posizioni di persone, oggetti e arredi (coordinate della singola sala)
Object.keys(LAY).forEach(f=>{const keys=LAY[f].rooms.map(r=>r.key);
 NPCS.filter(n=>keys.includes(n.room)).forEach(n=>{if(n.room==f&&n.gy>18&&n.gy<22.4&&n.gx>5&&n.gx<13)n.guide=1;n.gx*=SC;n.gy*=SC;n.hx*=SC;n.hy*=SC});
 OBJS.filter(o=>keys.includes(o.room)).forEach(o=>{o.gx*=SC;o.gy*=SC;if(o.k=="wall")o.p*=SC});
 keys.forEach(k=>{(DECOR[k]||[]).forEach(d=>{d.gx*=SC;d.gy*=SC})});
 DOORS.filter(d=>d.room==f).forEach(d=>{d.p*=SC;d.gx=d.wall=="R"?d.p:.8;d.gy=d.wall=="R"?.8:d.p})});
// dalla sala quadrata 27x27 alla sala vera (misura e posto): le coordinate della singola sala si allargano o si stringono
const toRoom=(r,lx,lz)=>[r.x0+lx*r.w/27,r.z0+lz*r.h/27];
const toWall=(r,o)=>{const L=o.wall=="R"?r.w:r.h,c=r.c?r.c+1.2:0;let p=o.p*L/27;if(c)p=c+(o.p/27)*(L-2*c);o.p=(o.wall=="R"?r.x0:r.z0)+p;o.wl=o.wall=="R"?r.z0:r.x0;if(o.wall=="R"){o.gx=o.p}else{o.gy=o.p}};
// Preistoria: grandi allestimenti al centro di ogni sala (mai dinosauri insieme agli esseri umani)
{const SET={preistoria:[["trex",15,15],["eggs",21.5,21.5]],preistoria2:[["camp",15,15]],preistoria3:[["mammoth",15,15]],preistoria4:[["hut",15,15]],preistoria5:[["trilithon",15,15]],roma:[["colli",15,15]],roma2:[["ship",15,15]],roma3:[["statue",15,15]],roma4:[["colosseo",15,15]],roma5:[["colossus",15,15]],egitto:[["giza",15,15]],egitto2:[["anubis",15,15]],egitto3:[["chariot",15,15]],egitto4:[["abusimbel",15,15]],egitto5:[["faro",15,15]],sumeri:[["ziggurat",15,15]],assiri:[["lamassu",15,15]]};
 const INFO={trex:["🦖","Tirannosauro","Il Tyrannosaurus rex viveva in Nord America tra circa 68 e 66 milioni di anni fa. Era lungo fino a 12 metri e il suo morso era tra i più potenti di tutti gli animali di terra mai esistiti. Nessun essere umano lo ha mai visto: noi siamo arrivati più di 65 milioni di anni dopo!"],
  eggs:["🥚","Uova di dinosauro","Tutti i dinosauri nascevano da uova, come gli uccelli di oggi. Anche i più giganteschi uscivano da uova non più grandi di un pallone da calcio: un uovo troppo grande avrebbe avuto un guscio così spesso da non lasciar respirare il piccolo."],
  camp:["🔥","Il fuoco dei primi uomini","I nostri antenati usavano già il fuoco circa un milione di anni fa: le tracce più antiche sono nella grotta di Wonderwerk, in Sudafrica. Il fuoco dava calore e luce, teneva lontani gli animali e permetteva di cuocere il cibo, più facile da masticare e digerire."],
  mammoth:["🦣","Mammut lanoso","Il mammut lanoso era alto circa 3 metri, coperto di pelo lungo e aveva zanne ricurve lunghe fino a 4 metri. Gli ultimi mammut vissero sull'isola di Wrangel, nel mare Artico, fino a circa 4.000 anni fa: quando in Egitto c'erano già le piramidi!"],
  hut:["🛖","Capanna del villaggio","Con l'agricoltura le persone smisero di spostarsi in continuazione e costruirono villaggi. Le capanne avevano pali di legno, pareti di rami intrecciati coperti di fango e tetti di paglia o canne."],
  trilithon:["🗿","Menhir e triliti","Un trilite è fatto di due grandi pietre in piedi con una terza appoggiata sopra. A Stonehenge, in Inghilterra, le pietre più grandi pesano circa 25 tonnellate: il monumento fu costruito in più fasi a partire da circa 5.000 anni fa, senza ruote né macchine."]};
 INFO.colli=["🏛️","Plastico dei sette colli","Roma nacque su un gruppo di colli vicino a un'ansa del Tevere, nel punto in cui il fiume si poteva guadare grazie all'Isola Tiberina. I sette colli sono Palatino, Campidoglio, Aventino, Quirinale, Viminale, Esquilino e Celio. Sul Campidoglio sorgeva il grande tempio di Giove; le mura che li circondavano sono dette serviane."];
 INFO.ship=["⛵","Quinquereme con il corvo","Nella prima guerra punica i Romani, che non avevano esperienza di mare, costruirono una flotta copiando una nave cartaginese arenata. Per vincere aggiunsero il «corvo», una passerella con un uncino che si agganciava alla nave nemica: così i legionari potevano combattere come sulla terraferma. Nel 260 a.C. Gaio Duilio vinse a Milazzo."];
 INFO.statue=["🗣️","Statua di un oratore","Nella Roma della tarda Repubblica le parole contavano quanto le spade: i politici parlavano al popolo dai Rostri, la tribuna del Foro decorata con i rostri, cioè i becchi di bronzo delle navi nemiche catturate. Cicerone fu il più grande oratore romano: le sue orazioni si studiano ancora oggi."];
 INFO.colosseo=["🏟️","Plastico del Colosseo","L'Anfiteatro Flavio, detto Colosseo, fu inaugurato nell'80 d.C. dall'imperatore Tito con cento giorni di giochi. Poteva ospitare circa 50.000 spettatori, che entravano da 80 ingressi, quasi tutti numerati come i biglietti di oggi. Il nome «Colosseo» viene forse da una statua colossale di Nerone che si trovava lì vicino."];
 INFO.colossus=["🗿","Il colosso di Costantino","Della statua gigantesca dell'imperatore Costantino, alta circa 12 metri, restano la testa, alta circa 2,6 metri, una mano, un piede e altri pezzi, oggi nel cortile dei Musei Capitolini. Costantino fu il primo imperatore a favorire i cristiani e fondò una nuova capitale, Costantinopoli, nel 330 d.C."];
 INFO.giza=["🔺","Le piramidi di Giza","Le tre grandi piramidi di Giza furono costruite per i faraoni Cheope, Chefren e Micerino, tra circa il 2560 e il 2500 a.C. La più grande, quella di Cheope, era alta in origine circa 146 metri. Davanti a loro veglia la Grande Sfinge, con il corpo di leone e la testa di un re."];
 INFO.anubis=["🐕","Anubi, guardiano delle tombe","Anubi era il dio con la testa di sciacallo che proteggeva le tombe e guidava i morti nell'aldilà. Nella tomba di Tutankhamon fu trovata una statua di Anubi accucciato su uno scrigno dorato, messa a guardia della stanza del tesoro."];
 INFO.chariot=["🏹","Carro da guerra egizio","Il carro leggero trainato da due cavalli si diffuse in Egitto al tempo degli Hyksos, verso il XVII secolo a.C. Nel Nuovo Regno divenne l'arma più prestigiosa: su ogni carro salivano un auriga e un arciere. Nella tomba di Tutankhamon ne sono stati trovati sei."];
 INFO.abusimbel=["👑","Ramses II ad Abu Simbel","Ad Abu Simbel, in Nubia, Ramses II fece scolpire nella roccia un grande tempio con quattro sue statue sedute alte circa 20 metri. Negli anni Sessanta il tempio fu tagliato in blocchi e rimontato più in alto, per salvarlo dalle acque del lago creato dalla diga di Assuan."];
 INFO.faro=["🔥","Il Faro di Alessandria","Costruito sull'isola di Faro all'inizio del III secolo a.C., sotto i primi Tolomei, era alto forse più di 100 metri e in cima ardeva un fuoco per guidare le navi. Era una delle sette meraviglie del mondo antico; crollò per i terremoti nel Medioevo. Dal suo nome viene la parola «faro»."];
 INFO.lamassu=["🐂","Il toro alato (lamassu)","I lamassu erano spiriti protettori con corpo di toro o di leone, ali d'aquila e testa umana con la barba e una tiara con le corna. Coppie di lamassu alti più di quattro metri sorvegliavano le porte dei palazzi assiri, come a Khorsabad, la città di Sargon II, verso il 710 a.C. Visti di fronte stanno fermi, visti di lato camminano: per questo hanno cinque zampe."];
 INFO.ziggurat=["🧱","La ziggurat di Ur","Una ziggurat era una grande torre a gradoni, fatta di mattoni, con un piccolo tempio in cima: per i Sumeri era il punto d'incontro tra la terra e il cielo. Quella di Ur fu costruita verso il 2100 a.C. dal re Ur-Nammu per il dio della Luna, Nanna. Il nucleo è di mattoni crudi, il rivestimento di mattoni cotti legati con il bitume."];
 const RAD={lamassu:2.0,ziggurat:3.2,trex:4.2,mammoth:4.2,eggs:1.9,camp:2.6,hut:3.2,trilithon:1.3,colli:3.5,ship:3.3,statue:1.0,colosseo:3.2,colossus:2.2,giza:3.2,anubis:1.6,chariot:1.6,abusimbel:1.4,faro:1.7};
 Object.entries(SET).forEach(([k,list])=>{list.forEach(([kind,x,z])=>{const I=INFO[kind];SIGNS.push({id:"sg_"+kind,kind:"sign",room:k,gx:x+(kind=="eggs"?-1.2:1.4),gy:z+RAD[kind]+1.0,emoji:I[0],name:I[1],txt:I[2],ax:-40})})});
 Object.entries(SET).forEach(([k,list])=>{DECOR[k]=(DECOR[k]||[]).filter(d=>d.k!="bench");list.forEach(([kind,x,z])=>DECOR[k].push({gx:x,gy:z,k:kind,emoji:{trex:"🦖",eggs:"🥚",camp:"🔥",mammoth:"🦣",hut:"🛖",trilithon:"🗿",colli:"🏛️",ship:"⛵",statue:"🗣️",colosseo:"🏟️",colossus:"🗿",giza:"🔺",anubis:"🐕",chariot:"🏹",abusimbel:"👑",faro:"🔥",lamassu:"🐂",ziggurat:"🧱"}[kind]}))})}
Object.keys(LAY).forEach(f=>{
 LAY[f].rooms.forEach((r,i)=>{const src=i?f+r.k:f,mv=o=>{const[a,b]=toRoom(r,o.gx,o.gy);o.gx=a;o.gy=b};
  NPCS.filter(n=>n.room==src&&!n.moved).forEach(n=>{const g=n.guide;mv(n);const[a,b]=toRoom(r,n.hx,n.hy);n.hx=a;n.hy=b;n.room=f;n.moved=1});
  SIGNS.filter(o=>o.room==src&&!o.moved).forEach(o=>{mv(o);o.room=f;o.moved=1});
  OBJS.filter(o=>o.room==src&&!o.moved).forEach(o=>{if(o.k=="wall")toWall(r,o);else mv(o);o.room=f;o.moved=1});
  const dd=(DECOR[src]||[]).map(d=>{const[a,b]=toRoom(r,d.gx,d.gy);return{...d,gx:a,gy:b}});if(i)DECOR[f]=DECOR[f].concat(dd);else DECOR[f]=dd;
  if(!i)DOORS.filter(d=>d.room==f).forEach(d=>{const L=d.wall=="R"?r.w:r.h;d.p=(d.wall=="R"?r.x0:r.z0)+d.p*L/27;d.line=d.wall=="R"?r.z0:r.x0;d.gx=d.wall=="R"?d.p:d.line+.8;d.gy=d.wall=="R"?d.line+.8:d.p});
  // sala ottagonale: niente negli angoli tagliati; sala d'onore: niente addosso alle colonne
  const out=o=>{let t=0;while(t<40&&inCut(r,o.gx,o.gy,1.6)){const cx=(r.x0+r.x1)/2,cz=(r.z0+r.z1)/2,d=Math.hypot(cx-o.gx,cz-o.gy)||1;o.gx+=(cx-o.gx)/d*.5;o.gy+=(cz-o.gy)/d*.5;t++}
   colsOf(r).forEach(([x,z])=>{const d=Math.hypot(o.gx-x,o.gy-z);if(d<2.2){const k=(2.2-d)/(d||1);o.gx+=(o.gx-x)*k+(d?0:2.2);o.gy+=(o.gy-z)*k}})};
  const inside=o=>o.room==f&&inR(r,o.gx,o.gy,-.01);
  NPCS.filter(inside).forEach(n=>{out(n);n.hx=n.gx;n.hy=n.gy});SIGNS.filter(inside).forEach(out);OBJS.filter(o=>inside(o)&&o.k!="wall").forEach(out);
  DECOR[f]=DECOR[f].filter(d=>!(d.k=="plant"&&inR(r,d.gx,d.gy,-.01)&&inCut(r,d.gx,d.gy,1)));DECOR[f].filter(d=>inR(r,d.gx,d.gy,-.01)).forEach(out)})
 // niente oggetti appesi dentro i passaggi: se dietro la parete c'e' un corridoio, sposta l'oggetto lungo la parete
 {const L=LAY[f],cor=(x,z)=>L.cors.some(c=>x>c.x0-.2&&x<c.x1+.2&&z>c.z0-.2&&z<c.z1+.2)&&!L.rooms.some(r=>inR(r,x,z,0)),
  hole=(o,p)=>[-1.6,0,1.6].some(d=>o.wall=="L"?cor((o.wl||0)-.6,p+d):cor(p+d,(o.wl||0)-.6));
  OBJS.filter(o=>o.room==f&&o.k=="wall").forEach(o=>{if(!hole(o,o.p))return;for(let k=1;k<30;k++)for(const sg of[1,-1]){const q=o.p+sg*k*.5;if(!hole(o,q)&&!OBJS.some(u=>u!==o&&u.room==f&&u.k=="wall"&&u.wall==o.wall&&u.wl==o.wl&&Math.abs(u.p-q)<2.5)){const d=q-o.p;o.p=q;if(o.wall=="L")o.gy+=d;else o.gx+=d;return}}})}
 // le guide nel primo corridoio, accostate alla parete per non bloccare il passaggio
 {const c=LAY[f].cors[0];NPCS.filter(n=>n.room==f&&n.guide).forEach(n=>{if(c.ax=="z"){n.gx=n.hx=c.x0+1;n.gy=n.hy=(c.z0+c.z1)/2}else{n.gx=n.hx=(c.x0+c.x1)/2;n.gy=n.hy=c.z0+1}n.wr=Math.min(n.wr||1,.6)})}
});
// ingombri alla misura vera dei mobili 3D (+0,4 per il corpo della persona)
const solidOf=(k,gx,gy)=>k=="case"||k=="plinth"?{gx,gy,hw:1.15,hh:1.15}:k=="bench"?{gx,gy,hw:1.5,hh:.8}:k=="desk"?{gx,gy,hw:1.15,hh:1.25}:k=="trex"||k=="mammoth"?{gx,gy,hw:4.8,hh:2.2}:k=="lamassu"?{gx,gy,hw:3.2,hh:2.0}:k=="eggs"?{gx,gy,r:1.9}:k=="camp"?{gx,gy,r:2.6}:k=="hut"?{gx,gy,r:3.2}:k=="trilithon"?{gx,gy,hw:3.2,hh:1.3}:k=="colli"?{gx,gy,r:3.6}:k=="ship"?{gx,gy,hw:2.1,hh:4.2}:k=="statue"?{gx,gy,hw:1.3,hh:1.3}:k=="colosseo"?{gx,gy,r:3.3}:k=="colossus"?{gx,gy,hw:2.9,hh:1.4}:k=="giza"||k=="ziggurat"?{gx,gy,hw:3.1,hh:3.1}:k=="anubis"?{gx,gy,hw:1.3,hh:2.3}:k=="chariot"?{gx,gy,hw:2.2,hh:1.5}:k=="abusimbel"?{gx,gy,hw:1.5,hh:1.3}:k=="faro"?{gx,gy,hw:1.6,hh:1.6}:k=="plant"?{gx,gy,r:.75}:{gx,gy,r:.8};
["ext","hall","hall1",...Object.keys(LAY)].forEach(r=>{SOLIDS[r]=[...(DECOR[r]||[]).map(d=>r=="ext"&&d.k=="plant"?{gx:d.gx,gy:d.gy,r:.6}:solidOf(d.k,d.gx,d.gy)),...OBJS.filter(o=>o.room==r&&o.k!="wall").map(o=>solidOf(o.k,o.gx,o.gy)),...SIGNS.filter(o=>o.room==r).map(o=>({gx:o.gx,gy:o.gy,r:.55}))]});
SOLIDS.hall.push({gx:56,gy:56,r:5});SOLIDS.hall1.push({gx:56,gy:56,r:5});
{const F=SOLIDS.ext;[5.3,6,6.7].forEach(g=>F.push({gx:g,gy:.9,r:.5}));for(let j=.3;j<11.3;j+=.7){F.push({gx:.1,gy:j,r:.55});F.push({gx:13.9,gy:j,r:.55})}for(let i=.3;i<14;i+=.7){if(i<5.4||i>8.6)F.push({gx:i,gy:11.1,r:.55})}}
// colonne delle sale d'onore
Object.keys(LAY).forEach(f=>LAY[f].rooms.forEach(r=>colsOf(r).forEach(([gx,gy])=>SOLIDS[f].push({gx,gy,r:1}))));
// nessuno parte dentro un reperto: chi ci cade dentro si sposta di lato
NPCS.forEach(n=>{(SOLIDS[n.room]||[]).forEach(s=>{if(s.hw&&Math.abs(s.gx-n.gx)<s.hw&&Math.abs(s.gy-n.gy)<s.hh){n.gy=n.hy=s.gy+(n.gy<s.gy?-1:1)*(s.hh+.4)}})});
const blocked=(gx,gy)=>!walkLay(gx,gy)||(SOLIDS[room]||[]).some(s=>s.hw?Math.abs(s.gx-gx)<s.hw&&Math.abs(s.gy-gy)<s.hh:Math.hypot(s.gx-gx,s.gy-gy)<s.r)||(PART[room]||[]).some(r=>gx>r[0]-.35&&gx<r[1]+.35&&gy>r[2]-.35&&gy<r[3]+.35);
// oggetti collegati alle lezioni (domanda che si risolve solo con l'informazione dell'oggetto)
CESARE[0].fr=["vici","alea"];
CESARE[0].txt.splice(1,0,`Cesare è rimasto famoso anche per due frasi. Attraversando il fiume Rubicone, nel 49 a.C., disse «Alea iacta est», che significa «il dado è tratto»: ormai non si poteva più tornare indietro. Dopo la rapida vittoria di Zela, nel 47 a.C., scrisse al Senato: «Veni, vidi, vici», cioè «venni, vidi, vinsi».`);
GAIO[4].txt.push(`Da allora gli atti ufficiali dello Stato portavano la formula «Senatus Populusque Romanus», cioè «il Senato e il popolo romano». In sigla: SPQR.`);
GAIO[8].txt.push(`A Roma c'era chi non si fidava più di Cartagine: il senatore Catone il Censore concludeva ogni suo discorso con la frase «Carthago delenda est», cioè «Cartagine deve essere distrutta».`);GAIO[4].fr=["spqr"];GAIO[8].fr=["carth"];
CESARE[0].oq={obj:"pugnale",f:[`Da quante pugnalate, secondo gli storici, fu colpito Cesare?`,`23`,[`3`,`12`,`100`],`Secondo gli storici Cesare fu colpito da 23 pugnalate.`]};
GAIO[4].oq={obj:"fasci",f:[`Da quanti littori era scortato un console?`,`Dodici`,[`Due`,`Sette`,`Cento`],`Un console era scortato da dodici littori.`]};
GAIO[0].oq={obj:"lupa",f:[`Nella statua della Lupa Capitolina, quali elementi furono aggiunti molti secoli dopo?`,`I due gemelli`,[`La lupa`,`Il basamento`,`Le mura`],`Nella statua la lupa è molto antica, mentre i due gemelli furono aggiunti molti secoli dopo.`]};
GAIO[1].oq={obj:"anfora",f:[`Perché le anfore romane avevano il fondo a punta?`,`Per impilarle meglio sulle navi`,[`Per metterle sul fuoco`,`Per farle rotolare`,`Per decorarle`],`Il fondo a punta permetteva di impilare le anfore sulle navi.`]};
GAIO[6].oq={obj:"tavoletta",f:[`Con quale strumento si scriveva sulle tavolette cerate?`,`Lo stilo`,[`La penna d'oca`,`Il pennello`,`Il carboncino`],`Sulle tavolette cerate si scriveva con uno stilo di metallo.`]};
GAIO[7].oq={obj:"armatura",f:[`Come si chiamava la spada corta dei legionari romani?`,`Gladio`,[`Sciabola`,`Katana`,`Lancia`],`La spada corta del legionario si chiamava gladio.`]};
GAIO[8].oq={obj:"aquila",f:[`Come si chiamava il soldato che portava l'aquila della legione?`,`Aquilifero`,[`Centurione`,`Gladiatore`,`Tribuno`],`Il soldato che portava l'aquila si chiamava aquilifero.`]};
GAIO[9].oq={obj:"monete",f:[`Di quale metallo era il denario romano?`,`Argento`,[`Oro`,`Ferro`,`Piombo`],`Il denario era una moneta d'argento.`]};

// Cartagine e Annibale (lezioni 9-10 di Gaio) passano a Lucio, sala 2: la sala 1 resta su origini e prima Repubblica
NPCS.find(n=>n.id=="lucio").lessons.unshift(...GAIO.splice(8,2));

// sequenze didattiche per sezione: le persone delle stanze successive ripassano le lezioni precedenti
const SEQ=[["gaio",GAIO],["thana",THANA],["fabio",FABIO],["lucio",NPCS.find(n=>n.id=="lucio").lessons],["duilio",DUILIO],["catone",CATONE],["spartaco",SPARTACO],["cesare",CESARE],["cicerone",CICERONE],["augusto",AUGUSTO],["livia",LIVIA],["vitruvio",VITRUVIO],["galeno",GALENO],["claudia",CLAUDIA],["costantino",COSTANTINO],["isi",ISI],["nefer",NEFER],["imhotep",IMHOTEP],["meret",MERET],["hori",HORI],["senusret",SENUSRET],["amosis",AMOSIS],["hatshepsut",HATSHEPSUT],["akhenaton",AKHENATON],["ramses",RAMSES],["paneb",PANEB],["paser",PASER],["taharqa",TAHARQA],["eratostene",ERATOSTENE],["cleopatra",CLEOPATRA],["elena",ELENA],["bruni",BRUNI],["noor",NOOR],["paolo",PAOLO],["tadesse",TADESSE],["amina",AMINA],["tok",TOK],["lia",LIA],["dag",DAG],["yara",YARA],["marek",MAREK],["nuria",NURIA],["bran",BRAN],["otzi",OTZI],["kemal",KEMAL],...SUM_SEQ(),...ASS_SEQ(),...CIN_SEQ(),...HAN_SEQ(),...IND_SEQ(),...HK_SEQ(),...BAB_SEQ(),...MIC_SEQ(),...FEN_SEQ(),...ETR_SEQ(),...PER_SEQ(),...SCI_SEQ(),...CELT_SEQ(),...NOK_SEQ(),...GIA_SEQ()];
function prevLessons(n,i){const flat=[];SEQ.forEach(([pid,ls])=>ls.forEach((l,k)=>flat.push({key:pid+k,les:l,who:NPCS.find(x=>x.id==pid).name,room:NPCS.find(x=>x.id==pid).rm0})));
 const idx=flat.findIndex(x=>x.key==n.id+i);return idx<0?[]:flat.slice(0,idx).filter(x=>x.room==flat[idx].room)}
