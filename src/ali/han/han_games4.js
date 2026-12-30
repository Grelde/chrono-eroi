// ===== Oggetti della sala 4 dell'ala Qin e Han (Wang Mang e gli Han orientali) =====
Object.assign(INTRUSI,{
 hanorientali:{t:"Scova l'intruso: Wang Mang e gli Han orientali",rounds:[
  [["La Foresta verde","Le Sopracciglia rosse","La battaglia di Kunyang","La battaglia di Gaixia"],"Foresta verde, Sopracciglia rosse e Kunyang appartengono alla caduta di Wang Mang; Gaixia fu la vittoria di Liu Bang nel 202 a.C."],
  [["Ban Biao","Ban Gu","Ban Zhao","Sima Qian"],"Ban Biao, Ban Gu e Ban Zhao scrissero il Libro degli Han; Sima Qian scrisse le Memorie storiche."],
  [["Corteccia d'albero","Stracci","Reti da pesca","Fili d'oro"],"Corteccia, stracci e reti da pesca erano i materiali poveri della carta di Cai Lun; i fili d'oro no."],
  [["Il mantice ad acqua","La carriola","Il timone a poppa","Il telescopio"],"Mantice ad acqua, carriola e timone a poppa erano conosciuti al tempo degli Han; il telescopio arrivò in Europa nel Seicento."]]}
});
SORT.ricettacarta={t:"Che cosa usò Cai Lun per la carta?",bins:["🧺 Lo usò","🚫 Non lo usò"],items:[["La corteccia d'albero",0],["Gli avanzi di canapa",0],["Gli stracci",0],["Le vecchie reti da pesca",0],["La seta nuova",1],["Le lamine d'oro",1]]};
ORDERS.dallaxinaglihan={t:"Metti in ordine: da Wang Mang agli Han orientali",items:["Wang Mang fonda la dinastia Xin (9 d.C.)","Il Fiume Giallo cambia strada (11 d.C. circa)","La battaglia di Kunyang (23 d.C.)","Liu Xiu diventa l'imperatore Guangwu (25 d.C.)","Cai Lun presenta la carta (105 d.C.)","Muore l'imperatrice Deng (121 d.C.)"]};
DIGS.calibrowangmang=["📏","Hai liberato il calibro di bronzo del tempo di Wang Mang! Ha una parte fissa e una che scorre, proprio come i calibri dei meccanici di oggi. Fu trovato nel 1992 a Yangzhou e porta una data del 9 d.C.: è tra i calibri più antichi del mondo."];
DIFFS.bottegacarta={t:"Trova le differenze: una bottega della carta",a:["🌳","💧","🧺","📜","🖌️","🔥","🏮","🌳","💧","🧺","📜","🖌️","🔥","🏮","🌳","💧"],d:[[3,"🖨️"],[6,"💡"],[10,"💻"],[13,"🔌"]],ex:"Nella bottega di Cai Lun c'erano alberi per la corteccia, acqua, ceste di stracci, fogli, pennelli, fuoco e lanterne: niente stampanti, lampadine, computer o prese elettriche!"};
PLACES.mappahan4={t:"Metti al posto giusto: Wang Mang e gli Han orientali",rounds:[
 {n:"La caduta di Wang Mang",bg:["#ece6d6","#b9a684"],s:[["⚔️","Kunyang",22,72],["🏯","Chang'an",50,48],["🏛️","Luoyang",78,24]],d:[["🐫",86,74]],
  f:[["⛈️","La tempesta che mise in fuga le bestie",0],["🗼","La torre Jiantai sull'acqua",1],["👑","La nuova capitale di Guangwu",2]],
  ex:"A Kunyang la tempesta aiutò Liu Xiu; a Chang'an Wang Mang morì sulla torre Jiantai; Guangwu portò la capitale a Luoyang nel 25 d.C."},
 {n:"La famiglia Ban",bg:["#e6e0ee","#a092b8"],s:[["📚","La Torre orientale di Luoyang",22,72],["🐯","Shanshan, nel deserto",50,48],["🚪","La porta di Yumen",78,24]],d:[["⛵",14,20]],
  f:[["📜","Le otto tavole finite da Ban Zhao",0],["🔥","L'attacco notturno di Ban Chao",1],["✉️","Il confine che Ban Chao sognava di passare vivo",2]],
  ex:"Nella Torre orientale Ban Zhao finì il Libro degli Han; a Shanshan Ban Chao entrò nella tana della tigre; alla porta di Yumen sperava di tornare."},
 {n:"Il viaggio della carta",bg:["#e2ece4","#88a890"],s:[["🏮","Luoyang",22,72],["🕌","Samarcanda",50,48],["💧","Fabriano",78,24]],d:[["🐢",86,70]],
  f:[["📄","La carta presentata nel 105 d.C.",0],["🧵","I cartai dopo la battaglia del Talas",1],["🔍","La filigrana",2]],
  ex:"A Luoyang Cai Lun presentò la carta; a Samarcanda, secondo la tradizione, la portarono prigionieri cinesi dopo il 751; a Fabriano nacque la filigrana."}
]};
MG.hanorientali=["intruso"];MG.ricettacarta=["sort"];MG.dallaxinaglihan=["order"];MG.calibrowangmang=["dig"];MG.bottegacarta=["diff"];MG.mappahan4=["place"];
Object.assign(UQ,{
 hanorientali:[`Quanto durò la dinastia Xin di Wang Mang?`,`Quattordici anni`,[`Cento anni`,`Due anni`,`Quattrocento anni`]],
 ricettacarta:[`In che anno Cai Lun presentò la carta all'imperatore?`,`105 d.C.`,[`9 d.C.`,`1450 d.C.`,`221 a.C.`]],
 dallaxinaglihan:[`Quale città fu la capitale degli Han orientali?`,`Luoyang`,[`Chang'an`,`Xianyang`,`Nanchino`]],
 calibrowangmang:[`In quale città fu trovato il calibro di bronzo?`,`Yangzhou`,[`Luoyang`,`Kunyang`,`Dunhuang`]],
 bottegacarta:[`Quale gruppo di materiali usò Cai Lun?`,`Corteccia, canapa, stracci e reti`,[`Seta e oro`,`Bambù e bronzo`,`Pietra e argilla`]],
 mappahan4:[`Quanti capitoli ha il Libro degli Han?`,`Cento`,[`Dieci`,`Centotrenta`,`Mille`]]
});
