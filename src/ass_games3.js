// ===== Oggetti della sala 3 degli Assiri (la macchina da guerra) =====
Object.assign(INTRUSI,{
 obelisconero:{t:"Scova l'intruso: i tributi dell'Obelisco nero",rounds:[
  [["Elefante","Scimmia","Cammello","Pinguino"],"Sull'Obelisco nero sfilano elefanti, scimmie e cammelli portati come tributo: nessun pinguino!"],
  [["Argento","Oro","Stagno","Plastica"],"Ieu portò argento, oro, stagno e vasi preziosi: la plastica non esisteva."],
  [["Ieu","Hazael","Gindibu","Cesare"],"Ieu, Hazael e Gindibu incrociarono Salmanassar III; Giulio Cesare visse otto secoli dopo."],
  [["Nero","Cinque riquadri","Cima a gradini","Ruote"],"L'obelisco è di pietra nera, ha cinque riquadri per lato e la cima a gradini: niente ruote."]]}
});
SORT.stelesemiramide={t:"Storia o leggenda?",bins:["📜 Sammuramat (storia)","🕊️ Semiramide (leggenda)"],items:[["Stele tra quelle dei re ad Assur",0],["In campagna oltre l'Eufrate con il figlio",0],["Nominata nella dedica delle statue di Nabu",0],["Figlia della dea pesce Derketo",1],["Nutrita dalle colombe",1],["Spedizione fino in India",1]]};
ORDERS.portebalawat={t:"Metti in ordine la storia delle porte di Balawat",items:["Salmanassar fa costruire grandi porte di legno a Imgur-Enlil","Le porte vengono rivestite di strisce di bronzo","Sulle strisce si incidono le campagne, fino al lago di Van","Il legno marcisce sotto terra","Nel 1878 Hormuzd Rassam ritrova le strisce","Le strisce arrivano al British Museum"]};
DIGS.stelebanchetto=["🍖","Hai liberato la Stele del banchetto di Assurnasirpal II! Racconta una festa di dieci giorni per 69.574 invitati all'inaugurazione del palazzo di Kalhu. La trovò Max Mallowan nel 1951."];
DIFFS.avorionimrud={t:"Trova le differenze: la bottega degli avori",a:["🦁","🌸","🐘","🪑","🌿","🦁","🛏️","🌸","🪑","🐘","🌿","🛏️","🌸","🦁","🪑","🌿"],d:[[2,"🧸"],[6,"🛋️"],[10,"🪴"],[13,"🐱"]],ex:"Gli artigiani fenici e siriani intagliavano nell'avorio leoni, sfingi e fiori di loto per decorare letti, sedie e troni. Arrivarono a Kalhu come tributo e bottino: a Nimrud ne sono stati trovati migliaia."};
PLACES.mappaguerra={t:"Metti al posto giusto: la macchina da guerra assira",rounds:[
 {n:"Al tempo di Assurnasirpal II",bg:["#f1e7d6","#cbb08a"],s:[["🏛️","Kalhu, sul Tigri",22,72],["🏞️","L'Eufrate",50,48],["🌊","Il Mediterraneo",78,24]],d:[["🐪",86,74]],
  f:[["🍖","Il banchetto per 69.574 invitati",0],["🐎","L'esercito attraversa il fiume su otri gonfiati",1],["🗡️","Le armi lavate nel mare",2]],
  ex:"A Kalhu Assurnasirpal inaugurò il palazzo con un banchetto enorme; i soldati attraversavano l'Eufrate su otri gonfiati; sulla costa lavò le armi nel Mediterraneo."},
 {n:"Al tempo di Salmanassar III",bg:["#ece6e0","#bda998"],s:[["🏔️","Urartu, lago di Van",22,72],["⚔️","Qarqar, in Siria",50,48],["🏰","Damasco",78,24]],d:[["🐘",12,22]],
  f:[["🔥","Arzashkun bruciata",0],["🐪","I mille cammelli di Gindibu",1],["🌳","I frutteti tagliati durante l'assedio",2]],
  ex:"Salmanassar bruciò Arzashkun in Urartu; a Qarqar affrontò i re siriani e i mille cammelli di Gindibu; a Damasco tagliò i frutteti ma la città resistette."},
 {n:"Al tempo di Sammuramat",bg:["#e3ebe9","#9fb8b2"],s:[["🏛️","Assur, la città santa",22,72],["🏞️","Oltre l'Eufrate",50,48],["📚","Kalhu, tempio di Nabu",78,24]],d:[["🕊️",14,20]],
  f:[["🪨","La stele tra quelle dei re",0],["🛡️","La campagna con il figlio",1],["🗿","Le statue dedicate per la vita della regina",2]],
  ex:"Ad Assur Sammuramat ebbe una stele tra quelle dei re; oltre l'Eufrate accompagnò Adad-nirari III (stele di Pazarcık); a Kalhu il governatore dedicò a Nabu statue per lei e per il re."}
]};
MG.obelisconero=["intruso"];MG.stelesemiramide=["sort"];MG.portebalawat=["order"];MG.stelebanchetto=["dig"];MG.avorionimrud=["diff"];MG.mappaguerra=["place"];
Object.assign(UQ,{
 obelisconero:[`Quale re d'Israele si inginocchia sull'Obelisco nero?`,`Ieu`,[`Davide`,`Salomone`,`Omri`]],
 stelesemiramide:[`Chi era il marito della vera Sammuramat?`,`Shamshi-Adad V`,[`Nino`,`Dario`,`Salmanassar III`]],
 portebalawat:[`Chi ritrovò le strisce di bronzo di Balawat nel 1878?`,`Hormuzd Rassam`,[`Max Mallowan`,`Walter Andrae`,`Edward Hincks`]],
 stelebanchetto:[`Per quanti giorni durò il banchetto di Assurnasirpal II?`,`Dieci`,[`Uno`,`Cento`,`Tre mesi`]],
 avorionimrud:[`Da quali artigiani venivano molti avori di Nimrud?`,`Fenici e siriani`,[`Romani`,`Cinesi`,`Vichinghi`]],
 mappaguerra:[`Dove si combatté nell'853 a.C. contro i re siriani?`,`A Qarqar`,[`A Babilonia`,`A Van`,`A Kanesh`]]
});
