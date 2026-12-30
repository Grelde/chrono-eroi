// ===== Oggetti della sala 1 della Cina antica (Il Fiume Giallo e le prime culture) =====
Object.assign(INTRUSI,{
 giadeliangzhu:{t:"Scova l'intruso: le prime culture cinesi",rounds:[
  [["Cong","Disco bi","Uomo-dio con la bestia","Moneta d'oro"],"Il cong, il disco bi e la figura dell'uomo-dio con la bestia sono giade di Liangzhu; le monete d'oro arriveranno moltissimi secoli dopo."],
  [["Miglio","Riso","Maiali","Mais"],"Miglio, riso e maiali erano già allevati e coltivati in Cina nel Neolitico; il mais viene dalle Americhe e in Cina arriverà solo nel Cinquecento."],
  [["Banpo","Liangzhu","Taosi","Babilonia"],"Banpo, Liangzhu e Taosi sono siti della Cina antica che hai visto nella sala; Babilonia era in Mesopotamia."],
  [["Johan Gunnar Andersson","Xu Xusheng","Shi Xingeng","Howard Carter"],"Andersson scoprì Yangshao nel 1921, Shi Xingeng Liangzhu nel 1936, Xu Xusheng Erlitou nel 1959; Howard Carter scavò in Egitto."]]}
});
SORT.banpoliangzhu={t:"Banpo o Liangzhu?",bins:["🏺 Banpo","💎 Liangzhu"],items:[["Case rotonde semi-interrate con il fossato",0],["Vasi rossi dipinti con pesci e volti",0],["Miglio nel nord, sul Fiume Giallo",0],["Dischi bi e cong di giada",1],["Undici dighe per regolare l'acqua",1],["Campi di riso vicino al delta del Fiume Azzurro",1]]};
ORDERS.racconticina={t:"Metti in ordine: dalle prime culture agli Shang",items:["Villaggio di Banpo (verso il 4500 a.C.)","Città di Liangzhu (dal 3300 a.C.)","Osservatorio di Taosi (verso il 2100 a.C.)","Città di Erlitou (dal 1800 a.C. circa)","Mura Shang di Zhengzhou (verso il 1500 a.C.)","Gu Jiegang mette in dubbio la storia antica (1926)"]};
DIGS.dragoerlitou=["🐉","Hai liberato dalla terra il drago di turchese di Erlitou! Nel 2002 era posato sul corpo di un uomo adulto: più di 2.000 tessere, lungo circa 70 centimetri. Gli archeologi lo portarono via con tutto il blocco di terra per ricomporlo."];
DIFFS.vasibanpo={t:"Trova le differenze: il villaggio di Banpo",a:["🏺","🐟","🌾","🐖","🔥","🏺","🐕","🌾","🐟","🏠","🔥","🐖","🌾","🏺","🐕","🐟"],d:[[2,"🌽"],[6,"🦘"],[9,"🏢"],[13,"🥫"]],ex:"A Banpo c'erano vasi dipinti, pesci, miglio, maiali, cani, focolari e case rotonde: niente mais americano, canguri australiani, palazzi moderni o lattine!"};
PLACES.mappafiumegiallo={t:"Metti al posto giusto: le prime culture",rounds:[
 {n:"I villaggi del Neolitico",bg:["#efe6d0","#c9a96e"],s:[["🏺","Banpo, vicino a Xi'an",22,72],["🪺","Hemudu, vicino al mare",50,48],["🎶","Jiahu, nell'Henan",78,24]],d:[["🐟",86,74]],
  f:[["🛖","Case rotonde e vasi dipinti",0],["🌾","Palafitte e riso",1],["🦴","I flauti d'osso più antichi",2]],
  ex:"A Banpo, vicino a Xi'an, case rotonde e vasi dipinti; a Hemudu palafitte e riso; a Jiahu i flauti d'osso di gru."},
 {n:"Giada, mura e stelle",bg:["#e3ece0","#8fae86"],s:[["💎","Liangzhu, vicino a Hangzhou",22,72],["🔭","Taosi, nello Shanxi",50,48],["🏯","Shimao, nello Shaanxi",78,24]],d:[["⛰️",14,20]],
  f:[["🌊","Undici dighe e una città con le mura",0],["🌅","Un osservatorio per il sole",1],["🗿","Mura di pietra con volti scolpiti",2]],
  ex:"A Liangzhu dighe e mura; a Taosi l'osservatorio del sole; a Shimao mura di pietra con volti scolpiti."},
 {n:"Yu e i Xia",bg:["#ece2dc","#b39a8a"],s:[["🐉","Erlitou, vicino a Luoyang",22,72],["🌊","La gola di Jishi",50,48],["⛩️","Shaoxing",78,24]],d:[["🏺",86,70]],
  f:[["💠","Il drago di turchese",0],["⛰️","La frana sul Fiume Giallo",1],["🙏","Il mausoleo di Yu",2]],
  ex:"A Erlitou il drago di turchese; nella gola di Jishi la frana del diluvio studiato nel 2016; a Shaoxing il mausoleo di Yu."}
]};
MG.giadeliangzhu=["intruso"];MG.banpoliangzhu=["sort"];MG.racconticina=["order"];MG.dragoerlitou=["dig"];MG.vasibanpo=["diff"];MG.mappafiumegiallo=["place"];
Object.assign(UQ,{
 giadeliangzhu:[`Che forma ha il cong di giada?`,`Un tubo quadrato fuori e rotondo dentro`,[`Un disco piatto`,`Una sfera`,`Un drago`]],
 banpoliangzhu:[`Quale cereale si coltivava soprattutto a Banpo?`,`Il miglio`,[`Il riso`,`Il mais`,`Il grano duro`]],
 racconticina:[`Chi scoprì Erlitou nel 1959?`,`Xu Xusheng`,[`Andersson`,`Gu Jiegang`,`Su Bingqi`]],
 dragoerlitou:[`Di quante tessere di turchese è fatto il drago di Erlitou?`,`Più di 2.000`,[`Dieci`,`Duecento`,`Un milione`]],
 vasibanpo:[`Quale animale è dipinto spesso sui vasi di Banpo?`,`Il pesce`,[`Il cavallo`,`Il leone`,`L'elefante`]],
 mappafiumegiallo:[`Dove si trova l'osservatorio di Taosi?`,`Nello Shanxi`,[`A Hangzhou`,`A Roma`,`A Banpo`]]
});
