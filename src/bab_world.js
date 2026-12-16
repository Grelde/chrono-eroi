// ===== Babilonesi (1900 - 539 a.C. e oltre), ala aperta il 16/12 =====
// 5 sale da 3 livelli (verde, giallo, rosso): babilonesi (Hammurabi e l'antica Babilonia), babilonesi2 (i Cassiti),
// babilonesi3 (Marduk, re e sapienti), babilonesi4 (l'impero di Nabucodonosor), babilonesi5 (Nabonido e la fine).
// Lezioni scritte, per id dell'insegnante (le altre restano lessons:[])
const BAB_LES=()=>({hammurabi:HAMMURABI,amatmamu:AMATMAMU,samsuiluna:SAMSUILUNA,kurigalzu:KURIGALZU,burnaburiash:BURNABURIASH,melishipak:MELISHIPAK,nabucodonosor1:NABUCODONOSOR1,esagilkinapli:ESAGILKINAPLI,sinleqiunninni:SINLEQIUNNINNI,nabucodonosor2:NABUCODONOSOR2,ioiachin:IOIACHIN,amytis:AMYTIS,nabonido:NABONIDO,ennigaldi:ENNIGALDI,berosso:BEROSSO});
const BAB_NPCS=LK=>{const T=(id,room,gx,gy,name,sub,look,f)=>Object.assign({id,room,gx,gy,name,sub,lessons:(BAB_LES()[id]||[]),look},f?{f:true}:{});
const V=(id,room,gx,gy,name,chat,look,f)=>Object.assign({id,room,gx,gy,name,chat,look},f?{f:true}:{});
const sk1="#c99a6a",sk2="#d8a878",sk3="#b07a4e",sk4="#e2b48a";
return [
 V("nanaya","babilonesi",9,20.2,"Guida Nanaya",["Benvenuto a Babilonia! Cinque sale: Hammurabi e l'antica Babilonia, i Cassiti, Marduk, re e sapienti, l'impero di Nabucodonosor, Nabonido e la fine.","In ogni sala i tre livelli ripropongono lo stesso periodo con domande sempre più difficili: verde, giallo, rosso.","Questa storia va da Hammurabi, verso il 1800 a.C., fino al 539 a.C., quando Ciro di Persia entra a Babilonia, e alle ultime tavolette degli astronomi."],LK(sk4,"#111","long","dress","#1d4ed8","#facc15","none"),1),
 // sala 1 · Hammurabi e l'antica Babilonia
 T("hammurabi","babilonesi",6,10,"Hammurabi, re di Babilonia","Il re delle leggi",LK(sk2,"#111","long","tunic","#1d4ed8","#facc15","crown")),
 T("amatmamu","babilonesi",10,6,"Amat-Mamu, scriba di Sippar","Le donne naditu",LK(sk4,"#111","long","dress","#7c3aed","#f5f5f4","none"),1),
 T("samsuiluna","babilonesi",10,14,"Samsu-iluna, re di Babilonia","Il figlio di Hammurabi",LK(sk2,"#111","long","tunic","#7f1d1d","#facc15","crown")),
 // sala 2 · I Cassiti
 T("kurigalzu","babilonesi2",6,10,"Kurigalzu, re cassita","La città di Dur-Kurigalzu",LK(sk3,"#111","long","tunic","#92400e","#facc15","crown")),
 T("burnaburiash","babilonesi2",10,6,"Burna-Buriash, re cassita","Lettere al faraone",LK(sk3,"#111","long","tunic","#0f766e","#facc15","crown")),
 T("melishipak","babilonesi2",10,14,"Meli-Shipak, re cassita","Le pietre di confine",LK(sk3,"#111","long","tunic","#57534e","#facc15","crown")),
 // sala 3 · Marduk, re e sapienti
 T("nabucodonosor1","babilonesi3",6,10,"Nabucodonosor I, re di Babilonia","Il ritorno di Marduk",LK(sk2,"#111","long","tunic","#1e3a8a","#facc15","crown")),
 T("esagilkinapli","babilonesi3",10,6,"Esagil-kin-apli, studioso","Medici e presagi",LK(sk2,"#f5f5f4","long","tunic","#f5f5f4","#1d4ed8","none")),
 T("sinleqiunninni","babilonesi3",10,14,"Sin-leqi-unninni, scriba","Il Gilgamesh classico",LK(sk2,"#111","long","tunic","#a16207","#f5f5f4","none")),
 // sala 4 · L'impero di Nabucodonosor
 T("nabucodonosor2","babilonesi4",6,10,"Nabucodonosor II, re di Babilonia","La porta di Ishtar",LK(sk2,"#111","long","tunic","#1d4ed8","#facc15","crown")),
 T("ioiachin","babilonesi4",10,6,"Ioiachin, re di Giuda in esilio","Gli esuli a Babilonia",LK(sk4,"#3a2a1a","long","tunic","#f5f5f4","#1e3a8a","band")),
 T("amytis","babilonesi4",10,14,"Amytis, regina","I giardini pensili",LK(sk4,"#111","long","dress","#15803d","#facc15","crown"),1),
 // sala 5 · Nabonido e la fine
 T("nabonido","babilonesi5",6,10,"Nabonido, ultimo re di Babilonia","Il re del dio della luna",LK(sk2,"#f5f5f4","long","tunic","#334155","#facc15","crown")),
 T("ennigaldi","babilonesi5",10,6,"Ennigaldi-Nanna, sacerdotessa","Il primo museo",LK(sk4,"#111","long","dress","#f5f5f4","#1d4ed8","band"),1),
 T("berosso","babilonesi5",10,14,"Beroso, sacerdote e storico","Le stelle e la storia",LK(sk2,"#f5f5f4","long","toga","#f5f5f4","#a16207","none")),
 // visitatori: 3 per sala, solo curiosità
 V("vb_anna","babilonesi",14,6.5,"Anna, giurista",[`Il Codice di Hammurabi è inciso su una stele di pietra scura alta più di due metri.`,`La stele fu trovata a Susa, in Iran, tra il 1901 e il 1902.`,`Oggi la stele del Codice è al Louvre, a Parigi.`],LK("#f1c27d","#5a3a1a","bob","dress","#1e3a8a","#f5f5f4","none"),1),
 V("vb_karim","babilonesi",6,14,"Karim, archeologo",[`Hammurabi regnò più o meno dal 1792 al 1750 a.C.`,`Prima di Hammurabi Babilonia era una città di media importanza.`,`Hammurabi conquistò Mari, la città del re Zimri-Lim.`],LK(sk2,"#111","short","tunic","#57534e","#e7e5e4","none")),
 V("vb_sofia","babilonesi",2.8,10.5,"Sofia, storica",[`A Sippar le naditu erano donne consacrate al dio Shamash, che vivevano in un recinto chiamato gagum.`,`Molte naditu compravano terreni e facevano prestiti.`,`La prima dinastia di Babilonia finì verso il 1595 a.C., quando gli Ittiti saccheggiarono la città.`],LK("#f1c27d","#3a2a1a","long","dress","#be185d","#f5f5f4","none"),1),
 V("vb_reza","babilonesi2",14,6.5,"Reza, archeologo",[`I Cassiti governarono Babilonia per circa quattro secoli.`,`I Cassiti chiamavano la Babilonia Karduniash.`,`Dur-Kurigalzu, oggi Aqar Quf vicino a Baghdad, conserva i resti di una grande ziqqurat.`],LK(sk2,"#111","short","tunic","#78350f","#e7e5e4","none")),
 V("vb_laura","babilonesi2",6,14,"Laura, restauratrice",[`I kudurru erano pietre con i simboli degli dèi che ricordavano doni di terre.`,`I re cassiti scrissero ai faraoni d'Egitto: le loro lettere sono tra le lettere di Amarna.`,`Verso il 1158 a.C. il re elamita Shutruk-Nakhunte portò a Susa la stele di Hammurabi.`],LK("#f1c27d","#5a3a1a","long","dress","#65a30d","#f5f5f4","none"),1),
 V("vb_hadi","babilonesi2",2.8,10.5,"Hadi, studente",[`Il cavallo era molto importante per i Cassiti: i re mandavano cavalli in dono ai faraoni.`,`Sotto i Cassiti il babilonese divenne la lingua della diplomazia in tutto il Vicino Oriente.`,`La dinastia cassita finì verso il 1155 a.C. con un attacco degli Elamiti.`],LK(sk1,"#111","short","tunic","#0f766e","#f5f5f4","none")),
 V("vb_ilaria","babilonesi3",14,6.5,"Ilaria, filologa",[`Il poema Enuma elish racconta come Marduk diventò re degli dèi.`,`L'Enuma elish era recitato durante la festa del nuovo anno, l'akitu.`,`Sin-leqi-unninni è ricordato come autore della versione classica dell'Epopea di Gilgamesh.`],LK("#f1c27d","#3a2a1a","bob","dress","#7c3aed","#f5f5f4","none"),1),
 V("vb_omid","babilonesi3",6,14,"Omid, medico",[`Esagil-kin-apli raccolse un grande manuale per riconoscere le malattie dai sintomi.`,`Nella medicina babilonese lavoravano due figure: l'asu, che usava erbe e unguenti, e l'ashipu, che usava formule.`,`Nabucodonosor I riportò a Babilonia la statua di Marduk portata via dagli Elamiti.`],LK(sk2,"#111","short","tunic","#1e3a8a","#f5f5f4","none")),
 V("vb_marco","babilonesi3",2.8,10.5,"Marco, guida",[`Il grande tempio di Marduk a Babilonia si chiamava Esagila.`,`La ziqqurat di Babilonia si chiamava Etemenanki.`,`Marduk era chiamato anche Bel, cioè Signore.`],LK("#f1c27d","#5a3a1a","short","tunic","#a16207","#f5f5f4","none")),
 V("vb_greta","babilonesi4",14,6.5,"Greta, curatrice",[`Nabucodonosor II regnò dal 605 al 562 a.C.`,`La porta di Ishtar era decorata con mattoni smaltati blu, draghi e tori.`,`Una ricostruzione della porta di Ishtar si trova nel Pergamonmuseum di Berlino.`],LK("#f1c27d","#e2c08a","long","dress","#1d4ed8","#f5f5f4","none"),1),
 V("vb_david","babilonesi4",6,14,"David, storico",[`Nel 587 o 586 a.C. l'esercito di Nabucodonosor II distrusse Gerusalemme e il suo tempio.`,`Tavolette trovate a Babilonia elencano razioni di olio per Ioiachin, re di Giuda.`,`Gli esuli di Giuda vissero a Babilonia per alcuni decenni.`],LK(sk4,"#3a2a1a","short","tunic","#334155","#f5f5f4","none")),
 V("vb_lea","babilonesi4",2.8,10.5,"Lea, archeologa",[`I giardini pensili di Babilonia sono tra le sette meraviglie del mondo antico, ma a Babilonia non se n'è trovata traccia sicura.`,`Erodoto descrive Babilonia, ma non nomina i giardini pensili.`,`La studiosa Stephanie Dalley pensa che i giardini fossero in realtà a Ninive.`],LK("#f1c27d","#5a3a1a","long","dress","#15803d","#f5f5f4","none"),1),
 V("vb_samir","babilonesi5",14,6.5,"Samir, epigrafista",[`Nabonido fu l'ultimo re di Babilonia, dal 556 al 539 a.C.`,`Nabonido visse per circa dieci anni nell'oasi di Tayma, in Arabia.`,`Mentre era lontano governava il figlio Bel-shar-usur, il Baldassarre della Bibbia.`],LK(sk2,"#111","short","tunic","#57534e","#e7e5e4","none")),
 V("vb_chiara","babilonesi5",6,14,"Chiara, archeologa",[`Ennigaldi-Nanna, figlia di Nabonido, fu sacerdotessa del dio della luna a Ur.`,`A Ur l'archeologo Leonard Woolley trovò oggetti antichi raccolti con etichette: forse il primo museo.`,`Nel 539 a.C. Ciro di Persia entrò a Babilonia.`],LK("#f1c27d","#3a2a1a","bob","dress","#0e7490","#f5f5f4","none"),1),
 V("vb_ugo","babilonesi5",2.8,10.5,"Ugo, astronomo",[`Gli astronomi babilonesi annotarono il cielo nei «diari astronomici» per circa sei secoli.`,`Beroso, sacerdote di Babilonia, scrisse in greco una storia del suo paese verso il 280 a.C.`,`Le ultime tavolette cuneiformi conosciute sono del I secolo d.C.`],LK("#f1c27d","#5a3a1a","short","tunic","#1e3a8a","#f5f5f4","none"))
];};
const BAB_SEQ=()=>["hammurabi","amatmamu","samsuiluna","kurigalzu","burnaburiash","melishipak","nabucodonosor1","esagilkinapli","sinleqiunninni","nabucodonosor2","ioiachin","amytis","nabonido","ennigaldi","berosso"].map(id=>[id,NPCS.find(n=>n.id==id).lessons]);
const BAB_OBJS=(OBJ,OBJW)=>[
 OBJ("vetrinahammurabi","babilonesi","🔍","Vetrina di Hammurabi",`Chi c'entra con la prima Babilonia?`),
 OBJ("hammurabiosamsuiluna","babilonesi","🗂️","Padre e figlio",`Hammurabi o Samsu-iluna?`),
 OBJ("regnohammurabi","babilonesi","⏳","Dalla gloria alla crisi",`Dai debiti cancellati alla grande rivolta.`),
 OBJ("stelecodice","babilonesi","🪨","Scavo di una stele nera",`Che cosa c'è scritto sulla pietra?`),
 OBJ("gagumsippar","babilonesi","🏠","Una casa del gagum",`Tavolette, orzo e sole.`),
 OBJ("mappababilonia1","babilonesi","🗺️","Plastico della Babilonia di Hammurabi",`Babilonia, Sippar e Larsa.`),
 OBJ("vetrinacassiti","babilonesi2","🔍","Vetrina dei Cassiti",`Chi c'entra con i re cassiti?`),
 OBJ("kurigalzuoburnaburiash","babilonesi2","🗂️","Il costruttore e il diplomatico",`Kurigalzu o Burna-Buriash?`),
 OBJ("reicassiti","babilonesi2","⏳","Quattro secoli di re",`Da Kurigalzu all'ultimo re cassita.`),
 OBJ("kudurrulouvre","babilonesi2","🪨","Scavo di una pietra di confine",`Che cosa c'è sul kudurru?`),
 OBJ("donitrare","babilonesi2","🎁","I doni dei grandi re",`Cavalli, lapislazzuli e oro.`),
 OBJ("mappababilonia2","babilonesi2","🗺️","Plastico del mondo dei Cassiti",`Dur-Kurigalzu, Amarna e Susa.`),
 OBJ("vetrinamarduk","babilonesi3","🔍","Vetrina di Marduk",`Chi c'entra con re e sapienti?`),
 OBJ("nabucodonosoroesagil","babilonesi3","🗂️","Il re e il sapiente",`Nabucodonosor I o Esagil-kin-apli?`),
 OBJ("ritornomarduk","babilonesi3","⏳","Il viaggio di Marduk",`Da Susa all'Esagil.`),
 OBJ("kudurrushittimarduk","babilonesi3","🪨","Scavo della pietra di Shitti-Marduk",`Che cosa racconta il kudurru?`),
 OBJ("tavolettesakikku","babilonesi3","🐖","Lo scaffale dell'esorcista",`Tavolette, unguenti e presagi.`),
 OBJ("mappababilonia3","babilonesi3","🗺️","Plastico di re e sapienti",`Der, Borsippa e Uruk.`),
 OBJ("vetrinaishtar","babilonesi4","🔍","Vetrina della Porta di Ishtar",`Chi c'entra con la Babilonia di Nabucodonosor?`),
 OBJ("storiaoleggenda","babilonesi4","🗂️","Storia o leggenda?",`Documenti e racconti.`),
 OBJ("reggiodinabucodonosor","babilonesi4","⏳","Il lungo regno",`Da Carchemish alla liberazione di Ioiachin.`),
 OBJ("tavolettarazioni","babilonesi4","📜","Scavo della tavoletta delle razioni",`Che cosa riceveva il re di Giuda?`),
 OBJ("portaishtar","babilonesi4","🦁","Mattoni azzurri",`Tori, draghi e leoni.`),
 OBJ("mappababilonia4","babilonesi4","🗺️","Plastico dell'impero",`Carchemish, Gerusalemme, Ecbatana.`),
 OBJ("vetrinanabonido","babilonesi5","🔍","Vetrina dell'ultimo re",`Chi c'entra con la fine di Babilonia?`),
 OBJ("mitoostoria","babilonesi5","🗂️","Mito o storia?",`I racconti di Beroso.`),
 OBJ("finebabilonia","babilonesi5","⏳","Gli ultimi anni",`Da Nabonido a Beroso.`),
 OBJ("museoennigaldi","babilonesi5","🏺","Scavo del museo di Ur",`Che cosa raccolse Ennigaldi?`),
 OBJ("cielocaldeo","babilonesi5","🌙","Il cielo dei Caldei",`Luna, stelle e pianeti.`),
 OBJ("mappababilonia5","babilonesi5","🗺️","Plastico della fine",`Harran, Tayma e Kos.`)
];
const BAB_KIND={vetrinahammurabi:["case",2],hammurabiosamsuiluna:["plinth",3],gagumsippar:["case",6],regnohammurabi:["case",5],stelecodice:["case",9],mappababilonia1:["stand",11],vetrinacassiti:["case",2],kurigalzuoburnaburiash:["plinth",3],donitrare:["case",6],reicassiti:["case",5],kudurrulouvre:["case",9],mappababilonia2:["stand",11],vetrinamarduk:["case",2],nabucodonosoroesagil:["plinth",3],tavolettesakikku:["case",6],ritornomarduk:["case",5],kudurrushittimarduk:["case",9],mappababilonia3:["stand",11],vetrinaishtar:["case",2],storiaoleggenda:["plinth",3],portaishtar:["case",6],reggiodinabucodonosor:["case",5],tavolettarazioni:["case",9],mappababilonia4:["stand",11],vetrinanabonido:["case",2],mitoostoria:["plinth",3],cielocaldeo:["case",6],finebabilonia:["case",5],museoennigaldi:["case",9],mappababilonia5:["stand",11]};
