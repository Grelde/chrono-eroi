// ===== Oggetti della sala 1 dell'ala Sciti (Cavalieri della steppa) =====
Object.assign(INTRUSI,{
 vetrinacavalieri:{t:"Scova l'intruso: cavalieri della steppa",rounds:[
  [["Cavallo","Arco","Carro di feltro","Piramide"],"Cavallo, arco e carro di feltro appartengono alla vita degli Sciti; la piramide è egizia."],
  [["Idantirso","Scopasi","Taxacis","Pericle"],"Idantirso, Scopasi e Taxacis erano re degli Sciti; Pericle era un uomo politico ateniese."],
  [["Tabiti","Papaios","Api","Zeus Ammone"],"Tabiti, Papaios e Api sono nomi di dèi degli Sciti; Zeus Ammone era onorato in Egitto, a Siwa."],
  [["Gorytos","Punta di bronzo","Arco corto","Spada romana"],"Gorytos, punta di bronzo e arco corto sono armi sciite; la spada romana è di un altro mondo."]]}
});
SORT.scitiogreci={t:"Sciti o Greci?",bins:["🐎 Sciti","🏛️ Greci"],items:[["Casa su un carro coperto di feltro",0],["Latte di giumenta",0],["Pantaloni e berretto a punta",0],["Arco corto da usare a cavallo",0],["Tempio di marmo con statue",1],["Anfore di vino e di olio",1]]};
ORDERS.campagnadario={t:"Metti in ordine: la campagna di Dario contro gli Sciti",items:["Dario passa il Bosforo sul ponte di Mandrocle","Dario costruisce il ponte sul Danubio","Gli Sciti si ritirano bruciando i raccolti","Dario riceve un uccello, un topo, una rana e cinque frecce","Dario si ritira di notte lasciando i fuochi accesi","Dario riattraversa il Danubio"]};
DIGS.scavokuloba=["🥇","Hai scavato nel kurgan di Kul-Oba! Il tumulo, vicino a Kerch in Crimea, fu aperto nel 1830. Dentro c'era una tomba piena di oggetti d'oro lavorati da artigiani greci per un capo scita: gioielli, una coppa, un vaso d'elettro con scene di vita degli Sciti. Oggi il tesoro è all'Ermitage di San Pietroburgo. Kerch era l'antica Pantikapaion, capitale del regno del Bosforo."];
DIFFS.carrocasa={t:"Trova le differenze: il campo scita",a:["🐎","🛖","🐂","🌾","🐎","🛖","🐂","🌾","🐎","🛖","🐂","🌾","🐎","🛖","🐂","🌾"],d:[[2,"🚗"],[6,"✈️"],[11,"📡"],[14,"🏢"]],ex:"Nel campo di un cavaliere scita c'erano cavalli, carri-casa coperti di feltro, buoi e pascoli: niente auto, aerei, antenne o grattacieli."};
PLACES.mappascizia1={t:"Metti al posto giusto: il mondo degli Sciti",rounds:[
 {n:"I grandi fiumi",bg:["#e6e8cf","#8a9a5a"],s:[["🌊","Danubio",14,62],["🌾","Dnepr",46,42],["🏹","Don",80,32]],d:[["⛰️",60,86]],
  f:[["🌉","Il fiume dove Dario fece costruire un ponte di barche",0],["🌾","Il fiume lungo il quale vivevano gli Sciti aratori",1],["💧","Il fiume che i Greci chiamavano Tanais",2]],
  ex:"Il Danubio è a ovest; il Dnepr, il Boristene degli antichi, è al centro; il Don, il Tanais, è più a est."},
 {n:"La marcia di Dario",bg:["#e3e8d6","#6f8a5a"],s:[["🌉","Bosforo",18,82],["🏰","Danubio",32,58],["🏃","Oaro",80,26]],d:[["🎡",52,84]],
  f:[["🛶","Dove Mandrocle costruì il primo ponte",0],["🪢","Dove i Greci sorvegliavano il ponte con la cinghia a sessanta nodi",1],["🏯","Dove Dario fece costruire otto fortezze, secondo Erodoto",2]],
  ex:"Dario passò il Bosforo, poi il Danubio, e inseguì gli Sciti verso est fino a un fiume chiamato Oaro."},
 {n:"Scavi e musei",bg:["#e8dccb","#7a5a3a"],s:[["🏛️","Olbia",30,68],["🥇","Kerch",72,74],["🖼️","San Pietroburgo",50,10]],d:[["🎢",86,20]],
  f:[["⚓","Città greca sulla costa, vicino alla foce del Dnepr e del Bug",0],["⚱️","L'antica Pantikapaion, vicino al kurgan di Kul-Oba",1],["👑","La città del museo dell'Ermitage",2]],
  ex:"Olbia e Kerch sono sulla costa del Mar Nero; San Pietroburgo, con l'Ermitage, è molto più a nord."}
]};
MG.vetrinacavalieri=["intruso"];MG.scitiogreci=["sort"];MG.campagnadario=["order"];MG.scavokuloba=["dig"];MG.carrocasa=["diff"];MG.mappascizia1=["place"];
Object.assign(UQ,{
 vetrinacavalieri:[`Come si chiama la custodia di cuoio per arco e frecce?`,`Gorytos`,[`Akinakes`,`Rhyton`,`Kurgan`]],
 scitiogreci:[`Che bevanda facevano i nomadi con il latte di cavalla?`,`Kumis`,[`Vino`,`Birra`,`Tè`]],
 campagnadario:[`Chi costruì il ponte sul Bosforo per Dario?`,`Mandrocle di Samo`,[`Istieo di Mileto`,`Milziade`,`Erodoto`]],
 scavokuloba:[`In che anno fu aperto il kurgan di Kul-Oba?`,`1830`,[`1930`,`1730`,`1969`]],
 carrocasa:[`Di che cosa erano coperti i carri-casa degli Sciti?`,`Di feltro`,[`Di marmo`,`Di vetro`,`Di tegole`]],
 mappascizia1:[`Come si chiama oggi il fiume che i Greci chiamavano Boristene?`,`Dnepr`,[`Danubio`,`Don`,`Volga`]]
});
