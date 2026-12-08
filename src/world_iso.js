// ================= MUSEO ISOMETRICO: DATI =================
const LK=(skin,hair,style,outfit,c1,c2,head)=>({skin,hair,style,outfit,c1,c2,head});
const L_PROF=LK("#e8b88a","#6b3a1e","long","dress","#3b82f6","#1d4ed8","none"),L_LUCA=LK("#f2c7a0","#3a2a1a","short","tunic","#22c55e","#fff8","none"),L_SOFIA=LK("#d9a273","#1a1a1a","long","tunic","#f59e0b","#fff8","none");
const NPCS=[
 {id:"prof",room:"ext",gx:6,gy:6,name:"Prof.ssa Rossi",f:true,chat:"prof",look:L_PROF},
 {id:"luca",room:"ext",gx:3,gy:9,name:"Luca",chat:["Hai visto che edificio enorme?! Dicono che dentro ci siano intere epoche.","Io spero ci sia l'armatura di un gladiatore!"],look:L_LUCA},
 {id:"sofia",room:"ext",gx:9,gy:8,name:"Sofia",f:true,chat:["Non vedo l'ora di vedere le mummie!","Ho già ripassato tutto sull'antico Egitto. Chiedimi pure!"],look:L_SOFIA},
 {id:"luca2",room:"hall",gx:5,gy:8,name:"Luca",chat:["Dicono che nella Sala di Roma ci sia un vero senatore che fa le domande!","Cerca gli oggetti che si illuminano: nascondono curiosità."],look:L_LUCA},
 {id:"sofia2",room:"hall",gx:9,gy:8,name:"Sofia",f:true,chat:["La porta a destra porta all'Egitto, quella a sinistra a Roma. O forse è il contrario?","Medioevo e Rinascimento sono ancora chiusi: aprono presto!"],look:L_SOFIA},
 {id:"gaio",room:"roma",gx:6,gy:10,name:"Senatore Gaio",sub:"Dalle origini alla Repubblica",lessons:GAIO,look:LK("#e2b48a","#aaa","short","toga","#f5f3ee","#7b2d8e","laurel")},
 {id:"lucio",room:"roma",gx:10,gy:6,name:"Centurione Lucio",sub:"L'esercito romano",lessons:[],look:LK("#d9a273","#3a2a1a","short","lorica","#b3282d","#b8c0cc","helmet")},
 {id:"cesare",room:"roma2",gx:6,gy:10,name:"Giulio Cesare",sub:"Cesare e l'Impero",lessons:CESARE,look:LK("#e2b48a","#777","short","toga","#6a1b9a","#f1c40f","laurel")},
 {id:"claudia",room:"roma",gx:10,gy:14,name:"Vestale Claudia",f:true,sub:"La religione romana",lessons:[],look:LK("#e8b88a","#5a3a22","long","dress","#f5f3ee","#d4a017","band")},
 {id:"livia",room:"roma",gx:14,gy:10,name:"Matrona Livia",f:true,sub:"La vita quotidiana",lessons:[],look:LK("#e8b88a","#4a2a1a","long","dress","#b5476b","#f1c40f","band")},

 {id:"augusto",room:"roma2",gx:10,gy:6,name:"Imperatore Augusto",sub:"Il principato di Augusto",lessons:[],look:LK("#e2b48a","#8a6a3a","short","toga","#f5f3ee","#d4a017","laurel")},
 {id:"spartaco",room:"roma2",gx:10,gy:14,name:"Gladiatore Spartaco",sub:"Gladiatori e Colosseo",lessons:[],look:LK("#d9a273","#2a1a0a","short","lorica","#8b5a2b","#9aa3ae","none")},
 {id:"galeno",room:"roma2",gx:14,gy:10,name:"Medico Galeno",sub:"Medicina e scienza",lessons:[],look:LK("#e2b48a","#999","short","toga","#efe6d2","#3a7a5a","none")},
 {id:"marta",room:"roma",gx:9,gy:20.2,name:"Guida Marta",f:true,chat:["Benvenuto a Roma! A sinistra la sala delle origini, a destra quella dell'Impero.","Le lezioni dell'Impero fanno domande anche sulle origini: studia prima con il Senatore Gaio!","Oltre alle teche, guarda anche i quadri e gli stendardi alle pareti: alcuni si possono esaminare."],look:LK("#e8b88a","#6b3a1e","long","dress","#e5484d","#b91c1c","none")},
 {id:"omar",room:"egitto",gx:9,gy:20.2,name:"Guida Omar",chat:["Benvenuto nell'antico Egitto! A destra la sala della scrittura e degli dei, poi quella dei faraoni.","Alcuni dipinti sui muri nascondono informazioni utili: avvicinati e vedi se si illuminano.","Nel corridoio senti il silenzio? Gli Egizi costruivano tombe per l'eternità!"],look:LK("#a8693f","#1a1a1a","short","tunic","#14b8a6","#fff8","none")},
 {id:"nefer",room:"egitto",gx:6,gy:10,name:"Scriba Nefer",sub:"La scrittura geroglifica",lessons:[],game:"glyph",look:LK("#c68642","#1a1a1a","bob","kilt","#f4f1ea","#d4a017","none")},
 {id:"imhotep",room:"egitto2",gx:14,gy:10,name:"Architetto Imhotep",sub:"Piramidi e obelischi",lessons:[],game:"obelisk",look:LK("#c68642","#1a1a1a","bald","kilt","#f4f1ea","#d4a017","nemes")},
 {id:"meret",room:"egitto",gx:14,gy:10,name:"Sacerdotessa Meret",f:true,sub:"Dei e religione",lessons:[],game:"cloze",look:LK("#c68642","#111","long","dress","#f4f1ea","#d4a017","band")},
 {id:"hori",room:"egitto",gx:10,gy:6,name:"Sacerdote Hori",sub:"I templi e gli dei",lessons:[],look:LK("#c68642","#111","bald","kilt","#f4f1ea","#d4a017","none")},
 {id:"isi",room:"egitto",gx:10,gy:14,name:"Isi la contadina",f:true,sub:"La vita lungo il Nilo",lessons:[],look:LK("#c68642","#111","long","dress","#e8d9b0","#2a9d8f","none")},
 {id:"cleopatra",room:"egitto2",gx:6,gy:10,name:"Cleopatra",f:true,sub:"L'ultima regina d'Egitto",lessons:[],look:LK("#c68642","#111","bob","dress","#f4f1ea","#d4a017","crown")},
 {id:"amosis",room:"egitto2",gx:10,gy:14,name:"Generale Amosis",sub:"Guerre e carri",lessons:[],look:LK("#c68642","#1a1a1a","short","kilt","#f4f1ea","#b8860b","helmet")},
 {id:"ramses",room:"egitto2",gx:10,gy:6,name:"Faraone Ramses",sub:"I faraoni",lessons:[],look:LK("#c68642","#1a1a1a","bald","kilt","#f4f1ea","#d4a017","nemes")}
];
NPCS.push(...PRE_NPCS(LK));
NPCS.forEach(n=>{n.kind="npc";n.ax=-34;n.hx=n.gx;n.hy=n.gy;n.wr=n.id=="prof"||n.id=="marta"||n.id=="omar"?1.1:2;n.wait=Math.random()*3;n.tx=null;n.mv=false;n.flip=false});
const OBJ=(id,room,emoji,name,txt)=>({id,room,gx:0,gy:0,emoji,name,txt,kind:"obj",ax:-30,k:"case"});
const OBJS=[
 OBJ("armatura","roma","🛡️","Armatura del legionario",`Questa è una lorica segmentata, l'armatura dei legionari romani: strisce di ferro sovrapposte e legate con cuoio, che proteggevano il torace lasciando libertà di movimento. Il legionario portava anche elmo, scudo rettangolare e una spada corta, il gladio. Sapeva anche costruire strade e accampamenti!`),
 OBJ("anfora","roma","🏺","Anfora romana",`Le anfore servivano a trasportare olio, vino e salse di pesce. Hanno due manici e il fondo a punta, così si potevano impilare sulle navi. Dai cocci di anfora gli archeologi capiscono quali merci viaggiavano nell'Impero.`),
 OBJ("monete","roma","🪙","Denario d'argento",`Il denario era la moneta d'argento romana. Sulle monete comparivano il volto dei governanti e simboli del potere: erano anche un modo per far conoscere l'imperatore in tutto l'Impero.`),
 OBJ("tavoletta","roma","📜","Tavoletta cerata",`I Romani scrivevano appunti su tavolette ricoperte di cera, con uno stilo di metallo appuntito. Con l'estremità piatta si cancellava per riscrivere. Per i testi importanti si usavano invece i rotoli di papiro.`),
 OBJ("lupa","roma","🐺","La Lupa Capitolina",`La lupa che allatta due gemelli è il simbolo di Roma e ricorda la leggenda di Romolo e Remo. La lupa di bronzo è molto antica, mentre i due gemelli furono aggiunti molti secoli dopo.`),
 OBJ("aquila","roma","🦅","L'aquila legionaria",`Ogni legione aveva la sua aquila, un'insegna dorata portata in battaglia da un soldato speciale, l'aquilifero. Perdere l'aquila era un disonore gravissimo.`),
 OBJ("sarcofago","egitto","⚰️","Sarcofago decorato",`Gli Egizi credevano nella vita dopo la morte. Il corpo del defunto veniva mummificato e deposto in un sarcofago decorato con immagini e formule magiche, per proteggerlo nel viaggio verso l'aldilà.`),
 OBJ("papiro","egitto","📜","Rotolo di papiro",`Il papiro è una pianta che cresce lungo il Nilo. Con i suoi steli gli Egizi facevano fogli su cui scrivevano con inchiostro e un pennino di canna. Dal nome papiro deriva la parola carta in molte lingue.`),
 OBJ("scarabeo","egitto","🪲","Scarabeo sacro",`Lo scarabeo era un simbolo sacro: spingendo la sua palla di terra ricordava il sole che attraversa il cielo. Gli Egizi lo usavano come amuleto di rinascita e protezione.`),
 OBJ("gatto","egitto","🐈‍⬛","Il gatto sacro",`Per gli Egizi i gatti erano animali sacri, legati alla dea Bastet. Proteggevano i granai dai topi e far del male a un gatto era un reato gravissimo.`),
 OBJ("canopi","egitto","🏺","Vasi canopi",`Nella mummificazione gli organi interni venivano conservati in quattro vasi, detti canopi, posti accanto al sarcofago del defunto.`),
 OBJ("bilancia","egitto","⚖️","La pesatura del cuore",`Secondo gli Egizi, nell'aldilà il cuore del defunto veniva pesato su una bilancia contro la piuma della dea Maat, simbolo di verità e giustizia. Se il cuore era leggero come la piuma, il defunto poteva entrare nel regno di Osiride.`),
 OBJ("busto","roma2","🗿","Busto di Augusto",`Augusto, il primo imperatore, si faceva ritrarre sempre giovane e sereno. I suoi ritratti furono copiati in tutto l'Impero per far sentire a tutti la sua presenza.`),
 OBJ("pugnale","roma2","🗡️","Il pugnale dei congiurati",`Cesare fu ucciso nel 44 a.C. da un gruppo di senatori, tra cui Bruto e Cassio. Secondo gli storici fu colpito con 23 pugnalate, nella sala dove si riuniva il Senato.`),
 OBJ("calendario","roma2","📅","Il calendario giuliano",`Giulio Cesare riformò il calendario nel 46 a.C.: l'anno di 365 giorni con un giorno in più ogni quattro anni. Il mese di luglio prende il nome da lui.`),
 OBJ("colosseo","roma2","🏟️","Plastico del Colosseo",`Il Colosseo fu inaugurato nell'80 d.C. e poteva ospitare circa cinquantamila spettatori. Vi si svolgevano combattimenti di gladiatori e altri spettacoli.`),
 OBJ("alloro","roma2","🌿","Corona di alloro",`La corona di alloro era il premio dei vincitori e dei generali trionfanti. Cesare ottenne il permesso di indossarla sempre.`),
 OBJ("acquedotto","roma2","🌉","Modello di acquedotto",`I Romani costruirono acquedotti con lunghe file di archi per portare l'acqua dalle sorgenti alle città. L'acqua scorreva grazie a una leggera pendenza, senza pompe.`),
 OBJ("maschera","egitto2","🎭","Maschera funeraria",`Sul volto delle mummie dei faraoni si metteva una maschera, spesso d'oro, che ritraeva il defunto in forma ideale. La più famosa è quella di Tutankhamon.`),
 OBJ("corona","egitto2","👑","La doppia corona",`I faraoni portavano la doppia corona, che univa la corona rossa del Basso Egitto e quella bianca dell'Alto Egitto: simbolo di un Egitto unito.`),
 OBJ("piramide","egitto2","🔺","Piramide in miniatura",`La piramide di Cheope a Giza era alta in origine circa 146 metri e per quasi quattromila anni fu l'edificio più alto del mondo. Napoleone, nel 1798, disse ai suoi soldati: «Dall'alto di queste piramidi quaranta secoli vi contemplano».`),
 OBJ("barca","egitto2","⛵","La barca solare",`Gli Egizi credevano che il dio Sole Ra attraversasse il cielo su una barca. Accanto alla piramide di Cheope fu sepolta una vera barca, per accompagnare il faraone nel suo viaggio.`),
 OBJ("rosetta","egitto2","🪨","La Stele di Rosetta",`Scoperta nel 1799, riporta lo stesso testo in tre scritture: geroglifico, demotico e greco. Grazie a lei Champollion riuscì a decifrare i geroglifici nel 1822.`),
 OBJ("usekh","egitto2","📿","Collana usekh",`L'usekh era un largo collare di perline e metalli preziosi indossato da faraoni e nobili come ornamento e protezione.`),
 OBJ("mappa","hall","🗺️","Mappa del museo",`Il museo ha una sala per ogni epoca. Per ora sono aperte Preistoria, Egitto e Roma: Medioevo e Rinascimento apriranno presto. In ogni sala parla con le persone per fare le lezioni e cerca gli oggetti che si illuminano!`)
];

const OBJW=(id,room,wall,wi,emoji,name,txt)=>{const p=2+3.2*wi;return{id,room,wall,wi,p,emoji,name,txt,kind:"obj",k:"wall",gx:wall=="R"?p:1.3,gy:wall=="R"?1.3:p,ax:0}};
OBJS.push(...PRE_OBJS(OBJ,OBJW));
OBJS.push(
 OBJW("colli","roma","R",1,"🗺️","Mappa dei sette colli",`Questa mappa mostra i sette colli di Roma: Palatino, Campidoglio, Quirinale, Viminale, Esquilino, Celio e Aventino. Le prime case sorsero proprio qui, vicino al Tevere.`),
 OBJW("fasci","roma","L",1,"🪓","I fasci littori",`I fasci erano fasci di verghe legate intorno a un'ascia, portati dai littori che accompagnavano i magistrati: simbolo del potere di comandare e di punire. Un console era scortato da dodici littori.`),
 OBJW("mappaimpero","roma2","R",1,"🗺️","Mappa dell'Impero",`Alla sua massima estensione, con l'imperatore Traiano nel 117 d.C., l'Impero Romano si estendeva dalla Britannia al Medio Oriente e circondava tutto il Mediterraneo, che i Romani chiamavano Mare Nostrum.`),
 OBJW("commentari","roma2","L",1,"📖","I commentari di Cesare",`Cesare fu anche scrittore: nei suoi commentari raccontò la guerra in Gallia. L'opera inizia con la celebre frase: «Gallia est omnis divisa in partes tres», cioè la Gallia è tutta divisa in tre parti.`),
 OBJW("nilo","egitto","R",1,"🌊","Dipinto del Nilo",`Il Nilo straripava ogni anno e lasciava sulle rive un limo fertile: per questo l'Egitto è chiamato il dono del Nilo: lo scrisse lo storico greco Erodoto. Le piene scandivano il calendario dei contadini.`),
 OBJW("geroglifici","egitto","L",1,"👁️","Muro di geroglifici",`I geroglifici sono centinaia di segni: alcuni indicano suoni, altri intere parole o idee. Si potevano scrivere in righe o in colonne, in una direzione o nell'altra.`),
 OBJW("tut","egitto2","R",1,"🎭","Ritratto di Tutankhamon",`Tutankhamon salì al trono ancora bambino, a circa nove anni, e morì giovane. La sua tomba, scoperta nel 1922 da Howard Carter, era quasi intatta.`),
 OBJW("djoser","egitto2","L",1,"🔺","La piramide a gradoni",`La più antica piramide, a gradoni, fu costruita per il faraone Djoser dall'architetto Imhotep, a Saqqara, circa quattromilaseicento anni fa.`)
);
const DOORS=[
 {id:"d0",room:"hall",wall:"R",p:5.5,name:"① Preistoria",portal:"preistoria",emoji:"🦴"},
 {id:"h2",room:"hall",wall:"R",p:8.5,name:"② Mesopotamia e Fenici (presto)",locked:true,emoji:"🏺"},
 {id:"d2",room:"hall",wall:"R",p:11.5,name:"③ Antico Egitto",portal:"egitto",emoji:"🔺"},
 {id:"h4",room:"hall",wall:"L",p:5.5,name:"④ Grecia e Persia (presto)",locked:true,emoji:"🏺"},
 {id:"d1",room:"hall",wall:"L",p:8.5,name:"⑤ Roma",portal:"roma",emoji:"🏛️"},
 {id:"h6",room:"hall",wall:"L",p:11.5,name:"⑥ Medioevo e Rinascimento (presto)",locked:true,emoji:"🏰"},
 {id:"d5",room:"ext",wall:"R",p:6,name:"Ingresso del museo",portal:"hall",emoji:"🏛️",needs:"briefed"},
 {id:"d6",room:"roma",wall:"L",p:10,name:"Torna all'atrio",portal:"hall",emoji:"🚪"},
 {id:"d7",room:"egitto",wall:"L",p:10,name:"Torna all'atrio",portal:"hall",emoji:"🚪"},
 {id:"d8",room:"preistoria",wall:"L",p:10,name:"Torna all'atrio",portal:"hall",emoji:"🚪"}
];
DOORS.forEach(d=>{d.kind="door";d.gx=d.wall=="R"?d.p:.8;d.gy=d.wall=="R"?.8:d.p;d.ax=-45});
const THEMES={
 ext:{a:"#c9cfc0",b:"#bcc3b2",wr:"#d8cdb8",wl:"#cfc3ac",title:"PIAZZALE DEL MUSEO"},
 hall:{a:"#d6c9ae",b:"#c9bb9d",wr:"#e3d9c6",wl:"#d9ceb8",title:"ATRIO DEL MUSEO"},
 roma:{a:"#ece6d8",b:"#ddd5c2",wr:"#f1e3c9",wl:"#e8d6b6",title:"ROMA · LE ORIGINI"},
 egitto:{a:"#ecd195",b:"#e0c07b",wr:"#e8c887",wl:"#d9b66e",title:"EGITTO · SCRITTURA E DEI"},
 roma_c:{a:"#e2d9c8",b:"#d3c8b2",wr:"#ece0cc",wl:"#e0d2ba",title:"ROMA · CORRIDOIO"},
 egitto_c:{a:"#e5cb94",b:"#d8b878",wr:"#e2c280",wl:"#d3b068",title:"EGITTO · CORRIDOIO"},
 roma2:{a:"#e6d8c8",b:"#d6c6ae",wr:"#ecd5c4",wl:"#dec6b2",title:"ROMA · L'IMPERO"},
 preistoria:{a:"#b9a58a",b:"#a8937a",wr:"#8f7a62",wl:"#816d57",title:"PREISTORIA · PRIMA DELL'UOMO"},
 preistoria_c:{a:"#a89478",b:"#9a8669",wr:"#85715a",wl:"#786550",title:"PREISTORIA · CORRIDOIO"},
 preistoria3:{a:"#a9a38a",b:"#98927a",wr:"#7e7a62",wl:"#6f6b55",title:"PREISTORIA · I CACCIATORI DELL'ERA GLACIALE"},
 preistoria4:{a:"#b3a57e",b:"#a2966f",wr:"#85785a",wl:"#766a4e",title:"PREISTORIA · AGRICOLTURA E ALLEVAMENTO"},
 preistoria5:{a:"#b0a089",b:"#9f8f78",wr:"#85735f",wl:"#74644f",title:"PREISTORIA · VILLAGGI, METALLI E GRANDE VIAGGIO"},
 preistoria2:{a:"#b5a07f",b:"#a58f6e",wr:"#8a7357",wl:"#7a654c",title:"PREISTORIA · LE ORIGINI UMANE"},
 egitto2:{a:"#e2c487",b:"#d4b06c",wr:"#dcb87a",wl:"#cda660",title:"EGITTO · FARAONI E PIRAMIDI"}
};
const BANNER={preistoria_c:"🚪 Corridoio della Preistoria",preistoria:"🦴 Preistoria · Prima dell'uomo",preistoria2:"🔥 Preistoria · Le origini umane",preistoria3:"🏹 Preistoria · I cacciatori dell'era glaciale",preistoria4:"🌾 Preistoria · Agricoltura e allevamento",preistoria5:"🏺 Preistoria · Villaggi, metalli e grande viaggio",roma_c:"🚪 Corridoio di Roma",egitto_c:"🚪 Corridoio dell'Egitto",roma:"🏛️ Roma · Le origini",roma2:"🏛️ Roma · L'Impero",egitto:"🔺 Egitto · Scrittura e dei",egitto2:"🔺 Egitto · Faraoni e piramidi",hall:"🏛️ Atrio del museo",ext:"🚌 Piazzale del museo"};
let room="ext";
const ents=()=>[...DOORS,...NPCS,...OBJS].filter(e=>e.room==room);
const lesDone=n=>n.lessons.filter((l,i)=>S.les[n.id+i]).length;
const lesOpen=(n,i)=>i==0||!!S.les[n.id+(i-1)];
// ================= PROIEZIONE ISOMETRICA =================
const W=900,H=520,OX=450,OY=150,WH=115;const cam={x:0,y:0};let NX=12,NY=12;const DIMS={ext:[12,12],hall:[14,14],roma:[18,40.4],egitto:[18,40.4],preistoria:[18,107.6]};const OFF=22.4;const REGS={roma:[[18,"roma"],[22.4,"roma_c"],[99,"roma2"]],egitto:[[18,"egitto"],[22.4,"egitto_c"],[99,"egitto2"]],preistoria:[[18,"preistoria"],[22.4,"preistoria_c"],[40.4,"preistoria2"],[44.8,"preistoria_c"],[62.8,"preistoria3"],[67.2,"preistoria_c"],[85.2,"preistoria4"],[89.6,"preistoria_c"],[999,"preistoria5"]]};
const regKey=(r,gy)=>{const R=REGS[r];return R?R.find(x=>gy<x[0])[1]:r};const bannerOf=o=>BANNER[regKey(o.room,o.gy)];
const PART={roma:[[0,6.5,18,22.4],[11.5,18,18,22.4]],egitto:[[0,6.5,18,22.4],[11.5,18,18,22.4]],preistoria:[0,22.4,44.8,67.2].flatMap(o=>[[0,6.5,18+o,22.4+o],[11.5,18,18+o,22.4+o]])};
const fam=()=>room;
const px=(gx,gy)=>OX+(gx-gy)*32,py=(gx,gy)=>OY+(gx+gy)*16;
const toGround=(x,y)=>{const a=(x-OX)/32,b=(y-OY)/16;return[(a+b)/2,(b-a)/2]};
const hero={gx:6,gy:10.5,tx:null,ty:null,flip:false,mv:false};
const keys=new Set();let pending=null,near=null,hover=null,raf=0,last=0,cv,cx;
const doorPts=d=>{const g=d.wall=="R"?[[d.p-.75,0],[d.p+.75,0]]:[[0,d.p-.75],[0,d.p+.75]];return g.map(([a,b])=>[px(a,b),py(a,b)])};
const anchor=e=>{if(e.k=="wall"){const gx=e.wall=="L"?0:e.p,gy=e.wall=="R"?0:e.wall=="P"?(e.po||OFF):e.p;return[px(gx,gy),py(gx,gy)-(e.wall=="P"?32:68)]}if(e.kind=="door"){const[A,B]=doorPts(e);return[(A[0]+B[0])/2,(A[1]+B[1])/2-45]}return[px(e.gx,e.gy),py(e.gx,e.gy)+e.ax]};
const radius=e=>e.k=="wall"?44:e.kind=="door"?52:e.kind=="obj"?34:38;
const unlockedDoor=d=>!d.locked&&(!d.needs||S[d.needs]);

// ================= LAYOUT: DECORI E OGGETTI SELEZIONABILI =================
const KIND={armatura:["stand",1],anfora:["plinth",3],monete:["case",5],tavoletta:["case",6],lupa:["plinth",8],aquila:["stand",10],
 busto:["plinth",0],pugnale:["case",2],calendario:["case",4],colosseo:["stand",7],alloro:["case",9],acquedotto:["plinth",11],maschera:["case",1],corona:["plinth",3],piramide:["stand",5],barca:["case",6],rosetta:["plinth",8],usekh:["case",10],sarcofago:["plinth",0],papiro:["case",2],scarabeo:["case",4],gatto:["plinth",7],canopi:["case",9],bilancia:["stand",11],mappa:["plinth",0]};
Object.assign(KIND,PRE_KIND);
const POOL={preistoria:["🦴","🐚","🪨","🌿","🥚","🦕","🪶","🌋","🍃","🐾","🔶","🌴"],preistoria2:["🦴","🪨","🔥","🏹","🐘","🪶","🎨","🌿","🐾","🦌","🍖","💀"],preistoria3:["🌾","🐑","🐐","🛶","🎣","🌱","🥣","🐕","🏹","🌿","🪓","🦌"],preistoria4:["🏺","🪨","⚒️","🧵","🛖","🪙","🐂","🌾","🪵","🔨","🌿","🧶"],preistoria5:["🏺","🪨","⚒️","🧭","🛖","🪙","🛶","🌾","🪵","🔨","🌿","🗿"],roma2:["🗿","🏟️","⚔️","🌿","📜","🏺","🪙","🛡️","🦅","⚖️","🔱","📅"],egitto2:["👑","🔺","🪲","🏺","🦅","🗿","⚱️","🐍","👁️","📿","🪙","📜"],roma:["🏺","⚱️","🪙","📜","🗿","🛡️","⚔️","🪖","🐺","🦅","🔱","⚖️"],egitto:["⚱️","🏺","🐈‍⬛","🪲","📜","🗿","⚖️","🐍","🦅","👁️","🔺","🪙"],hall:["🗿","🏺","🖼️"],ext:["🌳","🪴"]};
const SOLIDS={},DECOR={};
const slotsFor=()=>{const s=[];[4,8,12,16].forEach(a=>[4,8,12,16].forEach(b=>{if(!(Math.abs(a-10)<3&&Math.abs(b-10)<3))s.push([a,b])}));return s};
OBJS.forEach(o=>{if(o.k=="wall")return;const[k,i]=KIND[o.id];o.k=k;if(o.room=="hall"){o.gx=7;o.gy=1.6;o.k="stand"}else{const s=slotsFor()[i];o.gx=s[0];o.gy=s[1]}});
["roma","roma2","egitto","egitto2","preistoria","preistoria2","preistoria3","preistoria4","preistoria5"].forEach(r=>{const sl=slotsFor(),used=OBJS.filter(o=>o.room==r).map(o=>o.gx+","+o.gy);DECOR[r]=[];
 sl.forEach(([a,b],i)=>{if(used.includes(a+","+b))return;DECOR[r].push({gx:a,gy:b,k:["case","plinth","case","stand"][i%4],emoji:POOL[r][(i*5+3)%POOL[r].length]})});
 [[2,2],[2,17],[17,2],[17,17]].forEach(([a,b],i)=>DECOR[r].push({gx:a,gy:b,k:"plant",emoji:"🪴"}));
 [[6,10],[14,10],[10,6],[10,14]].forEach(([a,b],i)=>{});
 DECOR[r].push({gx:10,gy:10,k:"bench",emoji:""});
});
DECOR.hall=[{gx:3,gy:7,k:"bench",emoji:""},{gx:11,gy:7,k:"bench",emoji:""},{gx:2,gy:12,k:"plant",emoji:"🪴"},{gx:12,gy:12,k:"plant",emoji:"🪴"},{gx:2,gy:2.5,k:"plant",emoji:"🪴"},{gx:12,gy:2.5,k:"plant",emoji:"🪴"},{gx:4,gy:11,k:"plinth",emoji:"🗿"},{gx:10,gy:11,k:"plinth",emoji:"🗿"}];
DECOR.ext=[{gx:2,gy:3,k:"plant",emoji:"🌳"},{gx:10,gy:3,k:"plant",emoji:"🌳"},{gx:2,gy:11,k:"plant",emoji:"🌳"},{gx:10,gy:11,k:"plant",emoji:"🌳"},{gx:3,gy:6,k:"bench",emoji:""},{gx:9,gy:6,k:"bench",emoji:""}];
DECOR.roma_c=[];DECOR.egitto_c=[];DECOR.preistoria_c=[];
// fusione: le seconde stanze diventano la seconda parte della stessa mappa
NPCS.forEach(n=>{n.rm0=n.room});
["roma","egitto","preistoria"].forEach(f=>{
 (f=="preistoria"?[["2",OFF],["3",2*OFF],["4",3*OFF],["5",4*OFF]]:[["2",OFF]]).forEach(([sfx,off])=>{
  NPCS.filter(n=>n.room==f+sfx).forEach(n=>{n.room=f;n.gy+=off;n.hy+=off});
  OBJS.filter(o=>o.room==f+sfx).forEach(o=>{o.room=f;
   if(o.k=="wall"){if(o.wall=="R"){o.wall="P";o.po=off;o.gy=off+1.3}else{o.wi+=7*(off/OFF);o.p+=off;o.gy=o.p}}else o.gy+=off});
  DECOR[f]=DECOR[f].concat(DECOR[f+sfx].map(d=>({...d,gy:d.gy+off})))})
});
["ext","hall","roma","egitto","preistoria"].forEach(r=>{SOLIDS[r]=[...(DECOR[r]||[]).map(d=>({gx:d.gx,gy:d.gy,r:d.k=="bench"?.9:d.k=="plant"?.5:.62})),...OBJS.filter(o=>o.room==r&&o.k!="wall").map(o=>({gx:o.gx,gy:o.gy,r:.62}))]});
const blocked=(gx,gy)=>(SOLIDS[room]||[]).some(s=>Math.hypot(s.gx-gx,s.gy-gy)<s.r)||(PART[room]||[]).some(r=>gx>r[0]-.35&&gx<r[1]+.35&&gy>r[2]-.35&&gy<r[3]+.35);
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

// sequenze didattiche per sezione: le persone delle stanze successive ripassano le lezioni precedenti
const SEQ=[["gaio",GAIO],["cesare",CESARE],["elena",ELENA],["bruni",BRUNI],["noor",NOOR],["paolo",PAOLO],["tadesse",TADESSE],["amina",AMINA],["tok",TOK],["lia",LIA],["dag",DAG],["yara",YARA],["marek",MAREK],["nuria",NURIA],["bran",BRAN],["otzi",OTZI],["kemal",KEMAL]];
function prevLessons(n,i){const flat=[];SEQ.forEach(([pid,ls])=>ls.forEach((l,k)=>flat.push({key:pid+k,les:l,who:NPCS.find(x=>x.id==pid).name,room:NPCS.find(x=>x.id==pid).rm0})));
 const idx=flat.findIndex(x=>x.key==n.id+i);return idx<0?[]:flat.slice(0,idx).filter(x=>x.room==flat[idx].room)}
