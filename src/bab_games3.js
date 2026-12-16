// ===== Oggetti della sala 3 dell'ala Babilonesi (Marduk, re e sapienti) =====
Object.assign(INTRUSI,{
 vetrinamarduk:{t:"Scova l'intruso: Marduk, re e sapienti",rounds:[
  [["Nabucodonosor I","Esagil-kin-apli","Sin-leqi-unninni","Ramses II"],"Nabucodonosor I, Esagil-kin-apli e Sin-leqi-unninni vissero in Babilonia tra il 1300 e il 1000 a.C. circa; Ramses II era un faraone d'Egitto."],
  [["Sakikku","Alamdimmû","Manuale dell'esorcista","Iliade"],"Sakikku, Alamdimmû e Manuale dell'esorcista erano testi dei sapienti babilonesi; l'Iliade è un poema greco."],
  [["Apsu","Tiamat","Kingu","Zeus"],"Apsu, Tiamat e Kingu sono personaggi dell'Enuma elish; Zeus è un dio greco."],
  [["Esagil","Ezida","Ekur","Colosseo"],"Esagil (Marduk a Babilonia), Ezida (Nabu a Borsippa) ed Ekur (Enlil a Nippur) erano templi mesopotamici; il Colosseo è romano."]]}
});
SORT.nabucodonosoroesagil={t:"Il re o il sapiente?",bins:["👑 Nabucodonosor I","📜 Esagil-kin-apli"],items:[["Riportò a Babilonia la statua di Marduk",0],["Vinse gli Elamiti presso il fiume Ulai",0],["Partì da Der nel caldo dell'estate",0],["Ordinò il Sakikku in quaranta tavolette",1],["Fu l'ummanu del re Adad-apla-iddina",1],["Curò anche l'Alamdimmû, il libro dei volti",1]]};
ORDERS.ritornomarduk={t:"Metti in ordine: il ritorno di Marduk",items:["Gli Elamiti portano la statua di Marduk a Susa","Nasce la seconda dinastia di Isin","Nabucodonosor I diventa re","Il primo tentativo fallisce per una malattia","Battaglia presso il fiume Ulai","Marduk torna nell'Esagil"]};
DIGS.kudurrushittimarduk=["🪨","Hai liberato il kudurru di Shitti-Marduk! È una pietra di confine del tempo di Nabucodonosor I. Racconta la campagna contro l'Elam: si partì da Der in piena estate, le asce bruciavano come fuoco e le strade scottavano. Shitti-Marduk, capo cassita dei carri, combatté in prima fila, e per premio il re liberò le sue terre da tasse e obblighi."];
DIFFS.tavolettesakikku={t:"Trova le differenze: lo scaffale dell'esorcista",a:["📜","🏺","🕯️","🐖","📜","🏺","🕯️","🐖","📜","🏺","🕯️","🐖","📜","🏺","🕯️","🐖"],d:[[2,"💡"],[7,"🐼"],[9,"🥤"],[12,"📱"]],ex:"Sullo scaffale dell'esorcista c'erano tavolette, vasi di unguento, lampade a olio e il maiale dei presagi: niente lampadine, panda, bicchieri di plastica o telefoni."};
PLACES.mappababilonia3={t:"Metti al posto giusto: Marduk, re e sapienti",rounds:[
 {n:"La guerra contro l'Elam",bg:["#ece4cf","#b49a66"],s:[["🏙️","Babilonia",46,50],["🏯","Der",66,38],["🏔️","Susa",86,56]],d:[["🗼",10,12]],
  f:[["👑","La capitale dove tornò la statua di Marduk",0],["🔥","La città di confine da cui partì l'esercito d'estate",1],["⚔️","La capitale elamita dove era prigioniero Marduk",2]],
  ex:"Nabucodonosor I partì da Der, al confine con l'Elam, vinse presso il fiume Ulai vicino a Susa e riportò Marduk a Babilonia."},
 {n:"Le città dei sapienti",bg:["#e8e2d4","#a8946c"],s:[["📚","Borsippa",42,58],["🌙","Uruk",64,78],["⛩️","Nippur",56,64]],d:[["🗽",88,88]],
  f:[["📜","La città di Nabu da cui veniva Esagil-kin-apli",0],["🏛️","La città di Gilgamesh dove lavorò Sin-leqi-unninni",1],["🛕","La città di Enlil dove Nabucodonosor I lavorò al tempio",2]],
  ex:"Esagil-kin-apli veniva da Borsippa, città di Nabu; Sin-leqi-unninni era di Uruk; a Nippur Nabucodonosor I lavorò al tempio di Enlil."},
 {n:"Dove sono arrivati i testi",bg:["#e4e4d6","#8e9a78"],s:[["🦁","Ninive",44,10],["🏺","Assur",48,24],["🏰","Sippar",40,42]],d:[["🎡",86,86]],
  f:[["📚","La biblioteca di Assurbanipal con il Gilgamesh",0],["📖","Da qui viene il manoscritto più antico dell'Enuma elish",1],["☀️","La città di Shamash, a nord di Babilonia",2]],
  ex:"A Ninive c'era la biblioteca di Assurbanipal; ad Assur sono stati trovati il manoscritto più antico dell'Enuma elish e il Manuale dell'esorcista; Sippar era la città del dio Sole."}
]};
MG.vetrinamarduk=["intruso"];MG.nabucodonosoroesagil=["sort"];MG.ritornomarduk=["order"];MG.kudurrushittimarduk=["dig"];MG.tavolettesakikku=["diff"];MG.mappababilonia3=["place"];
Object.assign(UQ,{
 vetrinamarduk:[`Che cosa vuol dire Enuma elish?`,`Quando in alto`,[`Colui che vide l'abisso`,`Superiore a tutti i re`,`Se il malato`]],
 nabucodonosoroesagil:[`In quante tavolette Esagil-kin-apli ordinò il Sakikku?`,`Quaranta`,[`Sette`,`Dodici`,`Cento`]],
 ritornomarduk:[`Presso quale fiume Nabucodonosor I sconfisse gli Elamiti?`,`Ulai`,[`Nilo`,`Giordano`,`Oronte`]],
 kudurrushittimarduk:[`Da quale città partì l'esercito di Nabucodonosor I?`,`Der`,[`Ur`,`Mari`,`Ninive`]],
 tavolettesakikku:[`Quale animale di molti colori annunciava l'idropisia nel Sakikku?`,`Il maiale`,[`Il cavallo`,`Il leone`,`Il cane`]],
 mappababilonia3:[`Di quale città era Sin-leqi-unninni?`,`Uruk`,[`Babilonia`,`Borsippa`,`Susa`]]
});
