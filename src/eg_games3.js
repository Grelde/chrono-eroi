// ===== Oggetti della sala 3 dell'Egitto (Nuovo Regno, Amarna, Tutankhamon) =====
Object.assign(INTRUSI,{
 lettera:{t:"Scova l'intruso: le lettere di Amarna",rounds:[
  [["Babilonia","Mitanni","Ittiti","Roma"],"Roma non esisteva ancora: fu fondata nel 753 a.C. I re di Babilonia, di Mitanni e degli Ittiti scrivevano invece al faraone."],
  [["Accadico","Cuneiforme","Argilla","Carta"],"La carta fu inventata in Cina molti secoli dopo: le lettere di Amarna sono tavolette d'argilla scritte in accadico con il cuneiforme."],
  [["Nefertiti","Tiye","Ankhesenamon","Cleopatra"],"Cleopatra visse più di mille anni dopo: Nefertiti, Tiye e Ankhesenamon erano regine della famiglia di Amarna."],
  [["Talatat","Stele di confine","Busto di Nefertiti","Colosseo"],"Il Colosseo è romano: talatat, stele di confine e il busto di Nefertiti vengono da Amarna."]]}
});
DIFFS.punt={t:"Trova le differenze: la spedizione a Punt",a:["⛵","🌳","🐒","🏠","🐄","🐟","🌳","⛵","🐒","🐢","🌿","🏠","🐟","🌳","🐄","🐆"],d:[[2,"🐧"],[5,"🦑"],[10,"🌵"],[14,"🐫"]],ex:"Nel tempio di Deir el-Bahari Hatshepsut fece scolpire la spedizione a Punt: navi sul Mar Rosso, alberi della mirra con le radici nelle ceste, babbuini, case su palafitte, buoi e pesci disegnati così bene che gli studiosi riconoscono le specie."};
PLACES.amarna={t:"Metti al posto giusto: Amarna e la tomba del re ragazzo",rounds:[
 {n:"Il grande tempio di Aton",bg:["#fbefc8","#e2c27e"],s:[["☀️","Altare sotto il sole",50,40],["🧱","Cortile delle tavole per offerte",16,58],["🚪","Porta d'ingresso",84,58]],d:[["🌴",4,22],["🌴",96,22],["🌞",50,10]],
  f:[["👑","Il re e la regina che offrono ad Aton",0],["🍞","I servitori con pane e fiori",1],["🛡️","Le guardie del tempio",2]],
  ex:"Nel tempio di Aton non c'era una stanza buia: il re e la regina offrivano sull'altare grande, sotto il sole, mentre i servitori riempivano di pane, carne e fiori centinaia di tavole nei cortili aperti."},
 {n:"La bottega dello scultore Thutmose",bg:["#efe6d6","#cbb89a"],s:[["🪨","Banco dei blocchi grezzi",16,58],["🎨","Tavolo dei colori",50,58],["📦","Ripostiglio dei modelli",84,40]],d:[["🏺",4,24],["🧺",96,86],["🪜",50,14]],
  f:[["⛏️","L'apprendista che sbozza la pietra",0],["🖌️","Il pittore che colora il gesso",1],["👸","Il busto di Nefertiti messo da parte",2]],
  ex:"Nella bottega gli apprendisti sbozzavano il calcare, poi il gesso veniva dipinto. Il busto di Nefertiti, un modello, fu trovato nel 1912 in una stanza della bottega, dove era stato lasciato quando la città fu abbandonata."},
 {n:"La tomba di Tutankhamon",bg:["#e8dcc4","#b89a6a"],s:[["🚪","Anticamera",16,58],["⚰️","Camera funeraria",50,40],["💎","Stanza del tesoro",84,58]],d:[["🪔",4,22],["🪔",96,22],["🪜",50,88]],
  f:[["🛞","I carri smontati",0],["👤","La mummia con la maschera d'oro",1],["🐺","La statua di Anubi di guardia",2]],
  ex:"Nell'anticamera Carter trovò letti, troni e carri smontati; nella camera funeraria la mummia con la maschera dentro tre bare e quattro tabernacoli; all'ingresso della stanza del tesoro una statua di Anubi accucciato faceva la guardia."}
]};
ORDERS.asciaoro={t:"Dagli Hyksos ad Amarna",items:["Seqenenra muore combattendo gli Hyksos","Kamose attacca gli Hyksos","Ahmose conquista Avaris","Thutmose I arriva all'Eufrate","Hatshepsut manda le navi a Punt","Thutmose III vince a Megiddo","Akhenaton fonda Amarna"]};
MG.lettera=["intruso"];MG.punt=["diff"];MG.amarna=["place"];MG.asciaoro=["order"];
Object.assign(UQ,{
 lettera:[`In che lingua sono scritte le lettere di Amarna?`,`In accadico, con il cuneiforme`,[`In latino`,`In greco`,`In geroglifici`]],
 punt:[`Che cosa riportarono da Punt le navi di Hatshepsut?`,`Alberi della mirra, incenso, ebano e babbuini`,[`Neve e ghiaccio`,`Cavalli e carri`,`Monete romane`]],
 amarna:[`Come si chiamava la città fondata da Akhenaton?`,`Akhetaton, oggi Amarna`,[`Alessandria`,`Menfi`,`Avaris`]],
 asciaoro:[`Quale faraone cacciò gli Hyksos dall'Egitto?`,`Ahmose`,[`Akhenaton`,`Cleopatra`,`Cheope`]]
});
UQ.tut=[`Che cosa porgono le mani dei raggi di Aton?`,`L'ankh, il segno della vita`,[`Una spada`,`Un papiro`,`Un pane`]];
