// ===== Oggetti della sala 3 dell'ala Africa antica (il regno di Kush) =====
Object.assign(INTRUSI,{
 vetrinakush:{t:"Scova l'intruso: il regno di Kush",rounds:[
  [["Kerma","Napata","Meroe","Sparta"],"Kerma, Napata e Meroe sono centri di Kush; Sparta è in Grecia."],
  [["Piye","Taharqa","Tanutamani","Augusto"],"Piye, Taharqa e Tanutamani sono re di Kush; Augusto è un imperatore romano."],
  [["Oro","Avorio","Ebano","Cacao"],"Oro, avorio ed ebano passavano per la Nubia; il cacao viene dalle Americhe."],
  [["El-Kurru","Nuri","Meroe","Stonehenge"],"A El-Kurru, Nuri e Meroe ci sono tombe reali di Kush; Stonehenge è in Inghilterra."]]}
});
SORT.dovekush={t:"Kerma, Napata o Meroe?",bins:["🧱 Kerma","⛰️ Napata","🔺 Meroe"],items:[["La grande deffufa",0],["Il Gebel Barkal",1],["La tomba di Arkamani",2],["Ceramiche nere e rosse sottili",0],["Il grande tempio di Amon di Piye",1],["I cumuli di scorie di ferro",2]]};
ORDERS.storiakush={t:"Metti in ordine: la storia di Kush",items:["Fiorisce il regno di Kerma","I faraoni conquistano la Nubia","Piye conquista l'Egitto","Gli Assiri saccheggiano Tebe","Psammetico II manda un esercito in Nubia","Le tombe reali passano a Meroe"]};
DIGS.scavobarkal=["⛏️","Hai scavato al Gebel Barkal! Nel 1916 la spedizione di George Reisner trovò qui due depositi di statue di pietra spezzate: ritraevano Taharqa e quattro re venuti dopo. Chi le ruppe e perché? Si pensa a un momento di guerra o di cambio politico, ma resta un'ipotesi."];
DIFFS.accampamentokush={t:"Trova le differenze: il campo degli arcieri",a:["🏹","🐎","⛺","🔥","🏹","🐎","⛺","🔥","🏹","🐎","⛺","🔥","🏹","🐎","⛺","🔥"],d:[[0,"🔫"],[5,"🚲"],[10,"📻"],[15,"🧯"]],ex:"In un campo di Kush c'erano archi, cavalli, tende e fuochi: niente pistole, biciclette, radio o estintori."};
PLACES.mappakush={t:"Metti al posto giusto: lungo il Nilo",rounds:[
 {n:"Il Nilo di Kush",bg:["#efe2c4","#b07a3a"],s:[["🏛️","Tebe, in Egitto",50,14],["⛰️","Napata",32,56],["🔺","Meroe",66,78]],d:[["🏜️",82,30]],
  f:[["🐏","La montagna sacra ad Amon",1],["👰","La figlia di Kashta diventa Sposa del dio",0],["⚒️","La città con la tomba di Arkamani",2]],
  ex:"Tebe è in Egitto, a nord. Napata sta presso il Gebel Barkal. Meroe è più a sud, a monte."},
 {n:"Potenze lontane",bg:["#e3e6ea","#6a7f95"],s:[["🏹","Kush",46,76],["🦁","Assiria",82,26],["🏛️","Macedonia",30,14]],d:[["❄️",10,44]],
  f:[["🛡️","L'esercito che prende Menfi nel 671 a.C.",1],["👑","La terra d'origine dei Tolomei",2],["🏺","Il regno di Taharqa e Arkamani",0]],
  ex:"Gli Assiri venivano dalla Mesopotamia, i Tolomei dalla Macedonia; Kush stava a sud dell'Egitto."}
]};
MG.vetrinakush=["intruso"];MG.dovekush=["sort"];MG.storiakush=["order"];MG.scavobarkal=["dig"];MG.accampamentokush=["diff"];MG.mappakush=["place"];
Object.assign(UQ,{
 vetrinakush:[`Quale montagna era sacra al dio Amon?`,`Il Gebel Barkal`,[`L'Olimpo`,`Il Sinai`,`Il Kilimangiaro`]],
 dovekush:[`Dove si trova la tomba di Arkamani?`,`A Meroe`,[`A Giza`,`A Kerma`,`A Tebe`]],
 storiakush:[`Quale re di Kush raccontò la conquista dell'Egitto in una stele?`,`Piye`,[`Alara`,`Nastasen`,`Arkamani`]],
 scavobarkal:[`Chi trovò le statue spezzate al Gebel Barkal?`,`La spedizione di George Reisner`,[`Bernard Fagg`,`Diodoro Siculo`,`Champollion`]],
 accampamentokush:[`Come chiamavano gli Egizi la Nubia?`,`Terra dell'Arco`,[`Terra del Grano`,`Terra Rossa`,`Terra del Mare`]],
 mappakush:[`In che direzione scorre il Nilo?`,`Verso nord`,[`Verso sud`,`Verso est`,`Verso ovest`]]
});
