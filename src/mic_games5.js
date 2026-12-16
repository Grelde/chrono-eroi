// ===== Oggetti della sala 5 dell'ala Minoici e Micenei (Troia, il crollo e la memoria) =====
Object.assign(INTRUSI,{
 vetrinatroia:{t:"Scova l'intruso: Troia",rounds:[
  [["Dörpfeld","Blegen","Korfmann","Ventris"],"Dörpfeld, Blegen e Korfmann scavarono a Troia; Ventris decifrò la Lineare B."],
  [["Troia VI","Troia VIIa","Città bassa","Circolo A"],"Troia VI, Troia VIIa e la città bassa sono parti di Troia; il Circolo A è a Micene."],
  [["Wilusa","Millawanda","Ahhiyawa","Babilonia"],"Wilusa, Millawanda e Ahhiyawa compaiono nelle tavolette ittite sul mondo dell'Egeo; Babilonia è in Mesopotamia."],
  [["Anfora di Cipro","Pettorale d'oro","Centauro di terracotta","Maschera d'oro"],"Anfora, pettorale e centauro vengono da Lefkandi; le maschere d'oro vengono da Micene."]]}
});
SORT.omeroottiti={t:"Da dove lo sappiamo?",bins:["📜 Dai poemi di Omero","🧱 Dalle tavolette ittite"],items:[["Il cavallo di legno",0],["La lite tra Agamennone e Achille",0],["Il funerale di Patroclo",0],["I 100 carri di Attarissiya",1],["Il trattato di Alaksandu",1],["La lite per Wilusa",1]]};
ORDERS.crolloetabronzo={t:"Metti in ordine: da Attarissiya a Lefkandi",items:["Attarissiya attacca Madduwatta","Muwatalli II fa il trattato con Alaksandu","La lettera di Tawagalawa","Ramses III combatte i Popoli del mare","Si costruisce l'edificio di Toumba","Si modella il centauro di Lefkandi"]};
DIGS.centaurolefkandi=["🐎","Hai ricomposto il centauro di Lefkandi! È una statuetta di terracotta, metà uomo e metà cavallo, fatta intorno al 900 a.C.: uno dei più antichi centauri dell'arte greca. Gli archeologi trovarono la testa in una tomba del cimitero di Toumba e il corpo in un'altra, a circa tre metri di distanza: forse fu spezzato apposta e diviso tra due persone legate tra loro, ma è discusso. Sul ginocchio sinistro c'è un segno che alcuni leggono come la ferita di Chirone, il centauro saggio che educò Achille: anche questo è discusso. Oggi è esposto al Museo archeologico di Eretria."];
DIFFS.popolidelmare={t:"Trova le differenze: i rilievi di Medinet Habu",a:["⛵","🛡️","🏹","🐦","⛵","🛡️","🏹","🐦","⛵","🛡️","🏹","🐦","⛵","🛡️","🏹","🐦"],d:[[2,"🔫"],[5,"🚢"],[11,"🚁"],[14,"📡"]],ex:"Nei rilievi di Ramses III ci sono navi a vela con prue a testa d'uccello, scudi e archi: niente fucili, piroscafi, elicotteri o antenne."};
PLACES.mappatroia1={t:"Metti al posto giusto: Troia e il crollo",rounds:[
 {n:"Greci e Ittiti",bg:["#ece6d6","#a08a62"],s:[["🏰","Wilusa (Troia?)",22,22],["⚓","Millawanda (Mileto)",24,66],["👑","Hattusa",72,30]],d:[["🗽",90,90]],
  f:[["🐴","Il regno dell'Anatolia nord-occidentale forse uguale a Ilio",0],["🏺","La città della costa con la ceramica micenea",1],["🧱","La capitale ittita con gli archivi",2]],
  ex:"Wilusa, forse Troia, era a nord-ovest; Millawanda, cioè Mileto, sulla costa occidentale; Hattusa, la capitale ittita, al centro dell'Anatolia."},
 {n:"Il grande crollo",bg:["#efe2d2","#a8805c"],s:[["🔥","Pilo",8,40],["✉️","Ugarit",86,52],["🛶","Medinet Habu",70,92]],d:[["🗼",50,10]],
  f:[["🏛️","Il palazzo di Nestore bruciato con il suo archivio",0],["📨","La città siriana il cui re scrisse a Cipro delle navi nemiche",1],["🐦","Il tempio egizio con la battaglia contro i Popoli del mare",2]],
  ex:"Pilo è nel Peloponneso, Ugarit sulla costa della Siria, Medinet Habu a Tebe, in Egitto: il crollo toccò tutto il Mediterraneo orientale."},
 {n:"Lefkandi in Eubea",bg:["#e2e8e4","#6f8f84"],s:[["⚱️","Lefkandi (Toumba)",48,52],["🏙️","Calcide",34,34],["🏛️","Eretria",64,62]],d:[["🎡",86,14]],
  f:[["🐎","Il luogo dell'edificio di Toumba e del centauro",0],["🌉","La città sullo stretto, a nord-ovest di Lefkandi",1],["🏺","La città a sud-est, con il museo del centauro",2]],
  ex:"Lefkandi si trova sulla costa occidentale dell'Eubea, tra Calcide a nord-ovest ed Eretria a sud-est."}
]};
MG.vetrinatroia=["intruso"];MG.omeroottiti=["sort"];MG.crolloetabronzo=["order"];MG.centaurolefkandi=["dig"];MG.popolidelmare=["diff"];MG.mappatroia1=["place"];
Object.assign(UQ,{
 vetrinatroia:[`Chi guidò gli scavi di Troia dal 1988 al 2005?`,`Manfred Korfmann`,[`Carl Blegen`,`Wilhelm Dörpfeld`,`Frank Kolb`]],
 omeroottiti:[`Quante volte all'anno andava letto il trattato di Alaksandu?`,`Tre`,[`Una`,`Dodici`,`Mai`]],
 crolloetabronzo:[`Quale faraone combatté i Popoli del mare?`,`Ramses III`,[`Ramses II`,`Tutankhamon`,`Akhenaton`]],
 centaurolefkandi:[`Dove furono trovati la testa e il corpo del centauro?`,`In due tombe diverse`,[`Nella stessa tomba`,`A Troia`,`In mare`]],
 popolidelmare:[`A quale popolo sono collegati i Peleset?`,`Ai Filistei`,[`Agli Achei`,`Agli Ittiti`,`Agli Egizi`]],
 mappatroia1:[`Con quale città è identificata Millawanda?`,`Mileto`,[`Troia`,`Smirne`,`Hattusa`]]
});
