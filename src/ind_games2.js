// ===== Oggetti della sala 2 dell'ala Civiltà dell'Indo (Harappa e Mohenjo-daro) =====
Object.assign(INTRUSI,{
 cittaindo:{t:"Scova l'intruso: le città dell'Indo",rounds:[
  [["Mohenjo-daro","Harappa","Ganweriwala","Ninive"],"Mohenjo-daro, Harappa e Ganweriwala sono grandi città dell'Indo; Ninive era una capitale degli Assiri."],
  [["Pozzi","Fognature","Grande vasca","Piramide"],"Pozzi, fognature e Grande vasca sono opere di Mohenjo-daro; nell'Indo non ci sono piramidi."],
  [["Dadi di terracotta","Carretti giocattolo","Fischietti a uccellino","Monete d'oro"],"Dadi, carretti e fischietti si trovano nelle città dell'Indo; le monete arriveranno molti secoli dopo."],
  [["Ernest Mackay","Mortimer Wheeler","Robert Raikes","Howard Carter"],"Mackay, Wheeler e Raikes studiarono Mohenjo-daro; Howard Carter scoprì la tomba di Tutankhamon in Egitto."]]}
});
SORT.cittadellabassa={t:"Sulla cittadella o nella città bassa?",bins:["🏯 Cittadella","🏘️ Città bassa"],items:[["La Grande vasca",0],["La grande sala che Wheeler chiamò granaio",0],["Lo stupa costruito molti secoli dopo",0],["Le botteghe dei perlai",1],["Le case con il cortile",1],["Il ritrovamento della ragazza che danza",1]]};
ORDERS.mohenjodarotempo={t:"Metti in ordine: la storia di Mohenjo-daro",items:["Costruzione delle piattaforme e della città (verso il 2500 a.C.)","Massimo splendore con pozzi e fognature curati","Fognature trascurate e case divise (verso il 1900 a.C.)","Mackay trova la ragazza che danza (1926)","India e Pakistan si dividono i reperti (1947)","Mohenjo-daro patrimonio dell'UNESCO (1980)"]};
DIGS.reisacerdotestatua=["🗿","Hai liberato il «re sacerdote»! È una statuina di steatite di circa 17 centimetri, con la barba, una fascia sulla fronte e un mantello a trifogli che un tempo erano pieni di pasta rossa. Nessuno sa chi rappresenti davvero."];
DIFFS.stradaindo={t:"Trova le differenze: una strada di Mohenjo-daro",a:["🧱","🏠","🐂","🏺","💧","🛞","🧱","🏠","🐂","🏺","💧","🛞","🧱","🏠","🐂","🏺"],d:[[3,"🚗"],[7,"🗼"],[11,"🚲"],[14,"🐎"]],ex:"Nelle strade di Mohenjo-daro c'erano mattoni, case, zebù, vasi, pozzi e carri con ruote piene: niente auto, torri moderne, biciclette o cavalli, che nell'Indo non sono attestati con sicurezza."};
PLACES.mappaindo2={t:"Metti al posto giusto: le città dell'Indo",rounds:[
 {n:"Mohenjo-daro",bg:["#ece2cc","#b99a6a"],s:[["🛁","La cittadella",22,72],["🏘️","La città bassa",50,48],["🌊","Il fiume Indo",78,24]],d:[["🐫",86,74]],
  f:[["💦","La Grande vasca con il bitume",0],["💃","La ragazza che danza di bronzo",1],["🌾","Le piene che portano limo",2]],
  ex:"Sulla cittadella c'era la Grande vasca; nella città bassa Mackay trovò la ragazza che danza; l'Indo portava acqua, limo e piene."},
 {n:"Le grandi città",bg:["#e6dcc8","#a88e6a"],s:[["🚂","Harappa, sul Ravi",22,72],["🏜️","Ganweriwala, nel Cholistan",50,48],["🏝️","Dholavira, nel Gujarat",78,24]],d:[["🐘",14,20]],
  f:[["🧱","I mattoni finiti sotto la ferrovia",0],["⏳","La grande città del deserto",1],["⛵","La città su un'isola",2]],
  ex:"I mattoni di Harappa servirono per la ferrovia Lahore-Multan; Ganweriwala si trova nel deserto del Cholistan; Dholavira sorge su un'isola del Gujarat."},
 {n:"I musei di oggi",bg:["#e0e8dc","#8aa486"],s:[["🗿","Karachi, in Pakistan",22,72],["💃","New Delhi, in India",50,48],["🏛️","Parigi, dove nessuna delle due si trova",78,24]],d:[["⛵",86,70]],
  f:[["🧔","Il «re sacerdote»",0],["💍","La ragazza che danza",1],["❓","Né l'una né l'altra statua",2]],
  ex:"Il «re sacerdote» è al Museo nazionale del Pakistan a Karachi; la ragazza che danza al Museo nazionale di New Delhi; nessuna delle due è in un museo europeo."}
]};
MG.cittaindo=["intruso"];MG.cittadellabassa=["sort"];MG.mohenjodarotempo=["order"];MG.reisacerdotestatua=["dig"];MG.stradaindo=["diff"];MG.mappaindo2=["place"];
Object.assign(UQ,{
 cittaindo:[`Quanti pozzi aveva circa Mohenjo-daro?`,`Settecento`,[`Sette`,`Settanta`,`Settemila`]],
 cittadellabassa:[`Quanto è lunga circa la Grande vasca?`,`Dodici metri`,[`Due metri`,`Cento metri`,`Mezzo metro`]],
 mohenjodarotempo:[`In che anno Mohenjo-daro divenne patrimonio dell'UNESCO?`,`1980`,[`1926`,`1947`,`2006`]],
 reisacerdotestatua:[`Di che pietra è il «re sacerdote»?`,`Steatite`,[`Marmo`,`Granito`,`Basalto`]],
 stradaindo:[`Quali sono le proporzioni dei mattoni dell'Indo?`,`1:2:4`,[`1:1:1`,`1:3:9`,`2:3:5`]],
 mappaindo2:[`Chi trovò la ragazza che danza nel 1926?`,`Ernest Mackay`,[`Mortimer Wheeler`,`John Marshall`,`Robert Raikes`]]
});
