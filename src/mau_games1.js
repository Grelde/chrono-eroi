// ===== Oggetti della sala 1 dell'ala India dei Maurya (Alessandro sull'Indo) =====
Object.assign(INTRUSI,{
 alessandroindia:{t:"Scova l'intruso: Alessandro e l'India",rounds:[
  [["Poro","Ambhi","Abisare","Ramses"],"Poro, Ambhi e Abisare erano re del nord-ovest dell'India al tempo di Alessandro; Ramses era un faraone egizio."],
  [["Idaspe","Acesine","Beas","Tevere"],"Idaspe, Acesine e Beas sono fiumi del Punjab; il Tevere scorre a Roma."],
  [["Nearco","Onesicrito","Efestione","Chanakya"],"Nearco, Onesicrito ed Efestione erano compagni di Alessandro; Chanakya era il consigliere indiano di Chandragupta."],
  [["Patala","Taxila","Bucefala","Cartagine"],"Patala, Taxila e Bucefala erano città toccate da Alessandro in India; Cartagine era nel Nord Africa."]]}
});
SORT.grecooindiano={t:"Mondo greco o mondo indiano?",bins:["🏛️ Mondo greco","🐘 Mondo indiano"],items:[["La sarissa, lancia lunghissima",0],["Il cavallo Bucefalo",0],["La corona d'oro di Susa",0],["Gli elefanti di Poro",1],["La scrittura kharoshthi",1],["I sapienti nudi di Taxila",1]]};
ORDERS.idaspetempo={t:"Metti in ordine: Alessandro in India",items:["Alessandro attraversa l'Hindu Kush","Ambhi lo accoglie a Taxila","L'esercito attraversa l'Idaspe nella tempesta","Poro chiede di essere trattato da re","I soldati si fermano al fiume Beas","Nearco parte dalla foce dell'Indo"]};
DIGS.monetaelefante=["🪙","Hai liberato una grande moneta d'argento! Da una parte un cavaliere macedone attacca un elefante con due guerrieri indiani, dall'altra Alessandro con un fulmine in mano. Fu coniata a Babilonia pochi anni dopo la spedizione: forse ricorda la battaglia contro Poro."];
DIFFS.flottanearco={t:"Trova le differenze: il mare di Nearco",a:["⛵","🌊","🐋","🐟","🦀","🐚","⛵","🌊","🐋","🐟","🦀","🐚","⛵","🌊","🐋","🐟"],d:[[0,"🚤"],[8,"🛳️"],[11,"⛽"],[14,"🚁"]],ex:"La flotta di Nearco aveva vele e remi e incontrava balene, pesci, granchi e conchiglie: niente motoscafi, navi a vapore, benzina o elicotteri."};
PLACES.mappamaurya1={t:"Metti al posto giusto: Alessandro sull'Indo",rounds:[
 {n:"La battaglia dell'Idaspe",bg:["#e6ecd4","#94a874"],s:[["🏝️","L'isola boscosa",24,24],["🐘","Lo schieramento di Poro",54,58],["🏙️","Nicea",80,30]],d:[["🐫",12,84]],
  f:[["⛈️","La traversata nella tempesta",0],["🗼","Gli elefanti come torri",1],["🏆","La città della vittoria",2]],
  ex:"Alessandro attraversò vicino a un'isola boscosa durante la tempesta; Poro schierò gli elefanti come torri; sul campo di battaglia nacque Nicea."},
 {n:"Taxila e i saggi",bg:["#f3e6d0","#c9a26a"],s:[["🌉","Il ponte di barche sull'Indo",20,64],["🏘️","Bhir Mound",52,40],["🧘","Il bosco dei saggi",80,22]],d:[["⛵",86,84]],
  f:[["🚶","L'arrivo di Alessandro",0],["🧱","Il nucleo antico della città",1],["🌿","I sapienti nudi",2]],
  ex:"Alessandro passò l'Indo su un ponte di barche; Bhir Mound è la Taxila più antica; fuori città vivevano i sapienti nudi."},
 {n:"Il viaggio di Nearco",bg:["#e0e8f0","#8aa4b8"],s:[["🏛️","Susa",18,22],["🐟","La costa del Makran",50,62],["🌊","Patala",82,40]],d:[["🏔️",56,14]],
  f:[["👑","La corona d'oro",0],["🐋","Gli Ittiofagi e le balene",1],["🌙","Il delta e le maree",2]],
  ex:"Nearco partì da Patala, nel delta dell'Indo, incontrò Ittiofagi e balene sulla costa del Makran e fu premiato a Susa con una corona d'oro."}
]};
MG.alessandroindia=["intruso"];MG.grecooindiano=["sort"];MG.idaspetempo=["order"];MG.monetaelefante=["dig"];MG.flottanearco=["diff"];MG.mappamaurya1=["place"];
Object.assign(UQ,{
 alessandroindia:[`Come si chiama oggi il fiume Idaspe?`,`Jhelum`,[`Gange`,`Beas`,`Chenab`]],
 grecooindiano:[`Come chiamavano i greci i saggi di Taxila?`,`Gimnosofisti`,[`Trierarchi`,`Satrapi`,`Ittiofagi`]],
 idaspetempo:[`In quale anno si combatté la battaglia dell'Idaspe?`,`326 a.C.`,[`323 a.C.`,`334 a.C.`,`321 a.C.`]],
 monetaelefante:[`Che cosa rispose Poro ad Alessandro?`,`Trattami da re`,[`Lasciami andare`,`Dammi il tuo cavallo`,`Voglio la Grecia`]],
 flottanearco:[`Da quale città del delta partì la flotta di Nearco?`,`Patala`,[`Taxila`,`Susa`,`Bucefala`]],
 mappamaurya1:[`Come si chiamava la città fondata in onore del cavallo di Alessandro?`,`Bucefala`,[`Nicea`,`Patala`,`Taxila`]]
});
