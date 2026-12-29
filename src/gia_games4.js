// ===== Oggetti della sala 4 dell'ala del Giappone antico (fossati, capi e campane) =====
Object.assign(INTRUSI,{
 vetrinadifese:{t:"Scova l'intruso: le difese del villaggio",rounds:[
  [["Fossato","Palizzata","Torre di vedetta","Ponte levatoio di ferro"],"Gli Yayoi usavano fossati, pali e torri di legno: il ponte levatoio di ferro è dei castelli medievali."],
  [["Arco","Lancia","Pugnale","Cannone"],"Archi, lance e pugnali erano armi Yayoi; il cannone arriva più di mille anni dopo."],
  [["Giara funeraria","Tumulo","Cassa di pietra","Piramide"],"Nel Kyūshū si seppelliva in giare, casse di pietra e tumuli; non in piramidi."],
  [["Yoshinogari","Tawayama","Itazuke","Stonehenge"],"Yoshinogari, Tawayama e Itazuke sono siti giapponesi; Stonehenge è in Inghilterra."]]}
});
SORT.difesaosegno={t:"Difesa o segno di prestigio?",bins:["🛡️ Per difendersi","👑 Per mostrare rango"],items:[["Fossato a V",0],["Perle di vetro venute da lontano",1],["Palizzata di pali",0],["Sigillo d'oro donato dall'imperatore",1],["Torre di vedetta",0],["Specchio nella tomba di un capo",1],["Ponte di tronchi che si toglie",0]]};
ORDERS.storiayoshinogari={t:"Metti in ordine: la storia di Yoshinogari",items:["Nasce un piccolo villaggio","Il villaggio si allarga con grandi fossati","Il villaggio viene abbandonato","Iniziano le indagini prima di una zona industriale (1983)","Comincia lo scavo completo (1986)","Diventa Sito storico speciale (1991)"]};
DIGS.scavoyoshinogari=["🏺","Hai scavato a Yoshinogari! Sono emerse più di duemila giare funerarie, in lunghe file. In alcuni scheletri c'erano punte di freccia: segni che quella vita non era sempre pacifica."];
DIFFS.torrevedetta={t:"Trova le differenze: dalla torre di vedetta",a:["🗼","🪵","🌾","🏹","🗼","🪵","🌾","🏹","🗼","🪵","🌾","🏹","🗼","🪵","🌾","🏹"],d:[[1,"🔭"],[6,"🚜"],[11,"🔫"],[12,"📡"]],ex:"Un guardiano Yayoi aveva occhi, voce e arco: niente cannocchiali, trattori, pistole o antenne."};
PLACES.mappagiappone4={t:"Metti al posto giusto: villaggi e messaggeri",rounds:[
 {n:"Siti e ritrovamenti",bg:["#dceaf2","#4a7a52"],s:[["🏯","Saga",42,70],["⛰️","Matsue",70,40],["🏝️","Isola di Shika",16,32]],d:[["🏜️",90,14]],
  f:[["🗼","Il grande villaggio di Yoshinogari",0],["⭕","Il colle di Tawayama con tre fossati",1],["🥇","Il sigillo d'oro del re di Na",2]],
  ex:"Yoshinogari è a Saga, Tawayama a Matsue, e il sigillo d'oro fu trovato sull'isola di Shika, vicino a Fukuoka."},
 {n:"Il viaggio dei messaggeri",bg:["#efe6d0","#a8773f"],s:[["🏡","Na (Kyūshū)",76,62],["🚣","Corea",48,30],["🐉","Corte Han",18,48]],d:[["❄️",88,10]],
  f:[["📦","Partono i messaggeri con i doni",0],["⛵","La tappa di mare sulla via per la Cina",1],["👑","L'imperatore Guangwu dona il sigillo",2]],
  ex:"Nel 57 d.C. i messaggeri di Na raggiunsero la corte degli Han, passando dal continente, e ricevettero un sigillo d'oro."}
]};
MG.vetrinadifese=["intruso"];MG.difesaosegno=["sort"];MG.storiayoshinogari=["order"];MG.scavoyoshinogari=["dig"];MG.torrevedetta=["diff"];MG.mappagiappone4=["place"];
Object.assign(UQ,{
 vetrinadifese:[`Che cosa circondava molti villaggi Yayoi?`,`Un fossato`,[`Un muro di cemento`,`Un deserto`,`Una ferrovia`]],
 difesaosegno:[`In che anno Na ricevette il sigillo d'oro?`,`57 d.C.`,[`57 a.C.`,`239 d.C.`,`1986`]],
 storiayoshinogari:[`Quando cominciò lo scavo completo di Yoshinogari?`,`1986`,[`1886`,`1943`,`2006`]],
 scavoyoshinogari:[`In che cosa si seppelliva spesso nel Kyūshū del nord?`,`In grandi giare`,[`In piramidi`,`In barche di ferro`,`In sacchi di seta`]],
 torrevedetta:[`Come si conosce la forma delle torri Yayoi?`,`Dai buchi dei pali`,[`Dalle fotografie`,`Dai loro diari`,`Dalle torri rimaste in piedi`]],
 mappagiappone4:[`In quale prefettura è Yoshinogari?`,`Saga`,[`Shizuoka`,`Aomori`,`Kyoto`]]
});
