// ===== Oggetti della sala 5 dell'ala India dei Veda (Magadha, il regno del Gange) =====
Object.assign(INTRUSI,{
 regnimagadha:{t:"Scova l'intruso: Magadha e i suoi re",rounds:[
  [["Bimbisara","Ajatashatru","Udayin","Ciro"],"Bimbisara, Ajatashatru e Udayin furono re di Magadha della dinastia Haryanka; Ciro fu re di Persia."],
  [["Kosala","Avanti","Anga","Atene"],"Kosala, Avanti e Anga erano regni dell'India del nord vinti o affrontati da Magadha; Atene era una città greca."],
  [["Rajagriha","Pataliputra","Champa","Babilonia"],"Rajagriha, Pataliputra e Champa erano città di Magadha e dei suoi domini; Babilonia era in Mesopotamia."],
  [["Catapulta","Carro con mazze","Elefanti","Galee"],"Catapulte, carri con mazze ed elefanti erano armi di Magadha; le galee erano navi da guerra del Mediterraneo."]]}
});
SORT.repubblicaoregno={t:"Repubblica o regno?",bins:["🗳️ Repubblica","👑 Regno"],items:[["I Vajji di Vaishali",0],["I Malla di Kushinagar",0],["Gli Shakya di Kapilavastu",0],["Magadha di Bimbisara",1],["Kosala di Pasenadi",1],["Avanti di Pradyota",1]]};
ORDERS.daiharyankaainanda={t:"Metti in ordine: i re di Magadha",items:["Bimbisara conquista Anga","Ajatashatru conquista Vaishali","Udayin sposta la capitale sul Gange (secondo alcune fonti)","Shishunaga vince Avanti","Mahapadma Nanda diventa unico sovrano","Chandragupta abbatte l'ultimo Nanda"]};
DIGS.palopataliputra=["🪵","Hai liberato un grosso palo di legno! Pali come questo, trovati negli scavi di Patna, facevano parte delle palizzate che difendevano Pataliputra. La città nata dal forte di Ajatashatru sul Gange era protetta soprattutto da mura di legno."];
DIFFS.elefanteguerra={t:"Trova le differenze: l'esercito dei Nanda",a:["🐘","🐎","🛞","🗡️","🏹","🛡️","🐘","🐎","🛞","🗡️","🏹","🛡️","🐘","🐎","🛞","🗡️"],d:[[1,"🚲"],[6,"🚂"],[10,"🔫"],[15,"✈️"]],ex:"L'esercito dei Nanda aveva elefanti, cavalli, carri, spade, archi e scudi: niente biciclette, treni, fucili o aerei, inventati più di duemila anni dopo."};
PLACES.mappavedica5={t:"Metti al posto giusto: Magadha cresce",rounds:[
 {n:"La capitale tra i colli",bg:["#e6ecd4","#94a874"],s:[["🎋","Il Veluvana",22,72],["🪨","La grotta di Sattapanni",50,24],["🧱","Le mura di pietra",78,48]],d:[["⛵",86,84]],
  f:[["🎁","Il dono di Bimbisara al Buddha",0],["📜","Il primo concilio",1],["🛡️","La difesa tra i cinque colli",2]],
  ex:"A Rajagriha Bimbisara donò il Veluvana al Buddha, i monaci tennero il primo concilio davanti alla grotta di Sattapanni e mura di pietra univano i cinque colli."},
 {n:"Le conquiste sul Gange",bg:["#f3e6d0","#c9a26a"],s:[["⛵","Champa",78,48],["🏛️","Vaishali",50,22],["🏰","Pataligrama",34,62]],d:[["🐫",12,14]],
  f:[["👑","Anga vinta da Bimbisara",0],["🗳️","La repubblica vinta da Ajatashatru",1],["🌊","Il forte alla foce del Son",2]],
  ex:"Bimbisara conquistò Anga con Champa; Ajatashatru vinse i Vajji di Vaishali e fortificò Pataligrama sul Gange."},
 {n:"Fino ai confini dei Nanda",bg:["#e0e8f0","#8aa4b8"],s:[["🐘","Kalinga",72,74],["🌀","Avanti",24,66],["🏞️","Fiume Beas",20,20]],d:[["🗿",86,16]],
  f:[["🪨","L'iscrizione di Hathigumpha",0],["⚔️","Il regno vinto da Shishunaga",1],["🛑","Qui si fermò Alessandro",2]],
  ex:"L'iscrizione di Hathigumpha ricorda un re Nanda a Kalinga; Shishunaga vinse Avanti; al fiume Beas si fermò l'esercito di Alessandro."}
]};
MG.regnimagadha=["intruso"];MG.repubblicaoregno=["sort"];MG.daiharyankaainanda=["order"];MG.palopataliputra=["dig"];MG.elefanteguerra=["diff"];MG.mappavedica5=["place"];
Object.assign(UQ,{
 regnimagadha:[`Come si chiamava la prima capitale di Magadha?`,`Rajagriha`,[`Pataliputra`,`Vaishali`,`Ujjain`]],
 repubblicaoregno:[`Chi governava la confederazione dei Vajji?`,`Un'assemblea di nobili Licchavi`,[`Un re`,`Un faraone`,`I monaci`]],
 daiharyankaainanda:[`Quale titolo ebbe Mahapadma Nanda?`,`Ekarat`,[`Faraone`,`Shrenika`,`Kunika`]],
 palopataliputra:[`Come si chiama oggi Pataliputra?`,`Patna`,[`Delhi`,`Varanasi`,`Rajgir`]],
 elefanteguerra:[`Dove si fermò l'esercito di Alessandro?`,`Al fiume Beas`,[`Al Gange`,`A Pataliputra`,`All'Indo`]],
 mappavedica5:[`Chi divise in otto parti le reliquie del Buddha?`,`Il brahmano Drona`,[`Ajatashatru`,`Ananda`,`Vassakara`]]
});
