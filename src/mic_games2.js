// ===== Oggetti della sala 2 dell'ala Minoici e Micenei (Thera e il mare) =====
Object.assign(INTRUSI,{
 vetrinathera:{t:"Scova l'intruso: Thera e il mare",rounds:[
  [["Akrotiri","Fira","Therasia","Cnosso"],"Akrotiri, Fira e Therasia sono luoghi dell'arcipelago di Thera (Santorini); Cnosso è il grande palazzo di Creta."],
  [["Pescatore","Scimmie blu","Primavera","Dea dei serpenti"],"Il Pescatore, le scimmie blu e la Primavera sono affreschi di Akrotiri; le dee dei serpenti sono statuette trovate a Cnosso."],
  [["Pomice","Cenere","Lapilli","Papiro"],"Pomice, cenere e lapilli escono da un vulcano; il papiro è una pianta del Nilo usata per scrivere."],
  [["Senenmut","Rekhmira","Amenuser","Schliemann"],"Senenmut, Rekhmira e Amenuser erano alti funzionari egizi con i Keftiu dipinti nelle tombe; Schliemann è un archeologo dell'Ottocento."]]}
});
SORT.theraoegitto={t:"Akrotiri o Egitto?",bins:["🌋 Akrotiri","𓂀 Egitto"],items:[["Il giovane pescatore con i pesci",0],["La flotta che salpa tra delfini",0],["Gigli rossi e rondini in volo",0],["La tomba di Rekhmira a Tebe",1],["Uomini di Keftiu che portano vasi in dono",1],["Un elenco di luoghi con Amnisos e Kydonia",1]]};
ORDERS.eruzionethera={t:"Metti in ordine: l'eruzione di Thera",items:["Terremoti danneggiano le case di Akrotiri","Gli abitanti fuggono portando via i beni","Cade una pioggia di pomice chiara","Correnti di cenere calda seppelliscono la città","Il centro dell'isola sprofonda nella caldera","Marinatos inizia a scavare nel 1967"]};
DIGS.stambeccooro=["🐐","Hai liberato lo stambecco d'oro di Akrotiri! È una statuetta piccola, alta pochi centimetri, ed è quasi l'unico oggetto d'oro trovato nella città. Fu scoperto nel 1999 dentro una cassetta di legno, a sua volta chiusa in un contenitore d'argilla, in un ambiente dove c'era un mucchio di corna di stambecco. Gli abitanti, fuggendo prima dell'eruzione, avevano portato via quasi tutti i preziosi: forse questo fu dimenticato o nascosto. Il suo uso è discusso: forse un oggetto sacro."];
DIFFS.affreschiakrotiri={t:"Trova le differenze: gli affreschi di Akrotiri",a:["🐒","🌺","🐦","⛵","🐒","🌺","🐦","⛵","🐒","🌺","🐦","⛵","🐒","🌺","🐦","⛵"],d:[[2,"✈️"],[5,"📱"],[11,"🚂"],[12,"🎮"]],ex:"Negli affreschi di Akrotiri ci sono scimmie, fiori, rondini e navi a remi e a vela: niente aerei, telefoni, treni o videogiochi."};
PLACES.mappathera1={t:"Metti al posto giusto: Thera e il mare",rounds:[
 {n:"L'isola di Thera",bg:["#e4e4dc","#9a8f80"],s:[["🏺","Akrotiri",34,82],["🏘️","Fira",62,40],["🏝️","Therasia",16,30]],d:[["🗽",88,88]],
  f:[["🎨","La città sepolta con gli affreschi",0],["🏛️","Il capoluogo di oggi, con il museo della Thera preistorica",1],["🌿","L'isola dove si trovarono gli arbusti studiati nel 2023",2]],
  ex:"Akrotiri è nel sud dell'isola; Fira, il capoluogo moderno, è sul bordo della caldera; Therasia è l'isola a ovest, resto dell'antico anello."},
 {n:"Le rotte dei Keftiu",bg:["#e2e6e8","#7f98a6"],s:[["🐂","Creta",34,36],["⛵","Delta del Nilo",66,72],["𓉐","Tebe",80,92]],d:[["🗼",10,88]],
  f:[["🏛️","La terra dei Keftiu, con Cnosso e Festo",0],["🌊","Le lagune dove arrivavano le navi dall'Egeo",1],["🖌️","La città delle tombe con i Keftiu dipinti",2]],
  ex:"Creta era la terra dei Keftiu; le navi dall'Egeo giungevano nel delta del Nilo; a Tebe le tombe di Senenmut, Amenuser e Rekhmira mostrano i Keftiu."},
 {n:"Gli scavi di Marinatos",bg:["#e8e2d4","#a8926a"],s:[["🏝️","Cefalonia",10,36],["⚔️","Termopili",44,14],["🌋","Akrotiri",76,88]],d:[["🎡",88,30]],
  f:[["👶","L'isola ionia dove nacque nel 1901",0],["🛡️","Il passo che studiò nel 1939",1],["⛏️","La città che scavò dal 1967",2]],
  ex:"Marinatos nacque a Lixouri, a Cefalonia; nel 1939 scavò alle Termopili; dal 1967 scavò Akrotiri, a Thera, dove morì nel 1974."}
]};
MG.vetrinathera=["intruso"];MG.theraoegitto=["sort"];MG.eruzionethera=["order"];MG.stambeccooro=["dig"];MG.affreschiakrotiri=["diff"];MG.mappathera1=["place"];
Object.assign(UQ,{
 vetrinathera:[`Come si chiama oggi l'isola di Thera?`,`Santorini`,[`Rodi`,`Cipro`,`Malta`]],
 theraoegitto:[`Come chiamavano gli Egizi la gente di Creta?`,`Keftiu`,[`Hyksos`,`Nubiani`,`Ittiti`]],
 eruzionethera:[`Come si chiama la grande conca nata quando il centro dell'isola sprofondò?`,`Caldera`,[`Delta`,`Laguna`,`Fiordo`]],
 stambeccooro:[`Perché ad Akrotiri si sono trovati pochissimi oggetti d'oro?`,`Gli abitanti fuggirono portandoli via`,[`L'oro non esisteva`,`Li rubò Marinatos`,`Si sciolsero nella lava`]],
 affreschiakrotiri:[`In quale casa c'erano i pescatori e il fregio della flotta?`,`Nella Casa occidentale`,[`Nell'edificio Delta`,`Nel palazzo di Cnosso`,`Nella tomba di Rekhmira`]],
 mappathera1:[`In che anno iniziò lo scavo di Akrotiri?`,`Nel 1967`,[`Nel 1939`,`Nel 1900`,`Nel 1974`]]
});
