// ===== Oggetti della sala 5 dell'ala Hindu Kush (L'impero Kushan) =====
Object.assign(INTRUSI,{
 tribuyuezhi:{t:"Scova l'intruso: l'impero Kushan",rounds:[
  [["Guishuang","Xiumi","Dumi","Pahlava"],"Guishuang, Xiumi e Dumi erano tribù degli Yuezhi; Pahlava è il nome indiano dei Parti."],
  [["Nana","Miiro","Aurmuzd","Giove"],"Nana, Miiro e Aurmuzd sono dèi dell'iscrizione di Rabatak; Giove è un dio romano."],
  [["Kujula","Vima Takto","Vima Kadfise","Gondofare"],"Kujula, Vima Takto e Vima Kadfise sono antenati di Kanishka; Gondofare era un re indo-partico."],
  [["Buddhacarita","Saundarananda","Shariputraprakarana","Arthashastra"],"Buddhacarita, Saundarananda e Shariputraprakarana sono opere di Ashvaghosha; l'Arthashastra è un trattato sul governo."]]}
});
SORT.kujulaokanishka={t:"Kujula o Kanishka?",bins:["🐎 Kujula","👑 Kanishka"],items:[["Unì le cinque tribù",0],["Imitò le monete di Ermeo",0],["Morì a ottant'anni, dice la cronaca",0],["L'iscrizione di Rabatak",1],["Le monete con BODDO",1],["La statua senza testa di Mat",1]]};
ORDERS.reikushan={t:"Metti in ordine: i re kushan",items:["Kujula Kadfise","Vima Takto","Vima Kadfise","Kanishka","Huvishka","Vasudeva I"]};
DIGS.pietrarabatak=["🪨","Hai liberato l'iscrizione di Rabatak! È un blocco di pietra di 500-600 chili, trovato nel 1993 in una trincea nel nord dell'Afghanistan. È scritta in battriano con lettere greche: Kanishka nomina i suoi antenati, gli dèi come Nana e Miiro, e città dell'India come Pataliputra. Oggi è nel Museo nazionale dell'Afghanistan a Kabul."];
DIFFS.monetekushan={t:"Trova le differenze: le monete d'oro kushan",a:["👑","🔥","☀️","🌙","👑","🔥","☀️","🌙","👑","🔥","☀️","🌙","👑","🔥","☀️","🌙"],d:[[1,"💳"],[6,"🎧"],[11,"🛴"],[12,"📺"]],ex:"Sulle monete d'oro kushan ci sono il re, l'altare del fuoco, il sole Miiro e la luna Mao: niente carte di credito, cuffie, monopattini o televisori."};
PLACES.mappahindukush5={t:"Metti al posto giusto: l'impero Kushan",rounds:[
 {n:"Dalla fuga al regno",bg:["#e6e2d2","#a89c78"],s:[["🏜️","Battriana",30,28],["⛰️","Kabul",44,46],["🏛️","Pushkalavati",62,50]],d:[["🗼",90,90]],
  f:[["⛺","Dove arrivarono gli Yuezhi",0],["🗻","La Gaofu dei Cinesi",1],["🌸","La Puda dei Cinesi",2]],
  ex:"Gli Yuezhi arrivarono in Battriana verso il 135 a.C.; Kujula prese Gaofu, cioè Kabul, e Puda, probabilmente Pushkalavati nel Gandhara."},
 {n:"Le città di Kanishka",bg:["#ece4ce","#b49c68"],s:[["🪨","Rabatak",30,20],["🏯","Purushapura",50,44],["🗿","Mathura",80,72]],d:[["🗽",8,88]],
  f:[["📜","La pietra con gli antenati",0],["🏰","La capitale principale",1],["🧍","La statua senza testa, a Mat",2]],
  ex:"A Rabatak fu trovata l'iscrizione nel 1993; Purushapura, oggi Peshawar, era la capitale principale; vicino a Mathura, a Mat, c'è la statua di Kanishka."},
 {n:"Le parole del poeta",bg:["#e2e6da","#8a9a7c"],s:[["🐴","Saketa",64,64],["🐉","Luoyang",90,20],["🏔️","Tibet",70,26]],d:[["🎡",10,86]],
  f:[["👶","Dove forse nacque Ashvaghosha",0],["📖","Dove Lokakshema tradusse testi buddhisti",1],["🙏","La traduzione più fedele del Buddhacarita",2]],
  ex:"Ashvaghosha nacque forse a Saketa; a Luoyang il monaco kushan Lokakshema tradusse testi buddhisti; la traduzione tibetana del Buddhacarita è la più fedele."}
]};
MG.tribuyuezhi=["intruso"];MG.kujulaokanishka=["sort"];MG.reikushan=["order"];MG.pietrarabatak=["dig"];MG.monetekushan=["diff"];MG.mappahindukush5=["place"];
Object.assign(UQ,{
 tribuyuezhi:[`Come si chiamava la tribù di Kujula?`,`Guishuang`,[`Xiumi`,`Dumi`,`Xidun`]],
 kujulaokanishka:[`Quale studioso ha proposto il 127 d.C. per Kanishka?`,`Harry Falk`,[`Joe Cribb`,`Charles Masson`,`Alfred Foucher`]],
 reikushan:[`Quale re kushan coniò per primo monete d'oro?`,`Vima Kadfise`,[`Kujula Kadfise`,`Vima Takto`,`Huvishka`]],
 pietrarabatak:[`In quale lingua è scritta l'iscrizione di Rabatak?`,`Battriano`,[`Greco`,`Sanscrito`,`Cinese`]],
 monetekushan:[`Come è scritto il nome del Buddha sulle monete di Kanishka?`,`BODDO`,[`BUDDA`,`MIIRO`,`OESHO`]],
 mappahindukush5:[`Quanti canti ha il Buddhacarita?`,`28`,[`14`,`7`,`100`]]
});
