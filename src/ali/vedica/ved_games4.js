// ===== Oggetti della sala 4 dell'ala India dei Veda (Mahavira e i nuovi pensatori) =====
Object.assign(INTRUSI,{
 cinquevoti:{t:"Scova l'intruso: Mahavira e i nuovi pensatori",rounds:[
  [["Ahimsa","Satya","Aparigraha","Ashvamedha"],"Ahimsa, satya e aparigraha sono voti giainisti; l'ashvamedha era il grande sacrificio del cavallo dei re vedici."],
  [["Makkhali Gosala","Ajita","Sanjaya","Ramses"],"Gosala, Ajita e Sanjaya erano maestri erranti al tempo del Buddha; Ramses era un faraone egizio."],
  [["Sandhi","Sutra","Radice","Piramide"],"Sandhi, sutra e radici sono parole della grammatica di Panini; la piramide no."],
  [["Vaishali","Rajagriha","Shravasti","Cartagine"],"Vaishali, Rajagriha e Shravasti erano città del Gange; Cartagine era nel Nord Africa."]]}
});
SORT.pensatoriodestino={t:"Giainismo o altri maestri?",bins:["🕊️ Mahavira","🌀 Altri shramana"],items:[["Non fare del male a nessun essere",0],["La verità ha molte facce",0],["Il karma è polvere sull'anima",0],["Tutto è già deciso dal destino",1],["Con la morte tutto finisce",1],["Rispondere sempre con un dubbio",1]]};
ORDERS.vitadimahavira={t:"Metti in ordine: la vita di Mahavira",items:["Nasce a Kundagrama vicino a Vaishali","Lascia tutto a trent'anni","Cammina con Makkhali Gosala","Raggiunge la conoscenza sotto un albero di sal","Insegna per circa trent'anni","Raggiunge il nirvana a Pawapuri"]};
DIGS.monetapunzonata=["🪙","Hai liberato una moneta punzonata d'argento! Non ha volti né scritte, solo simboli impressi uno per uno: un sole, una ruota, un albero. Monete come questa circolavano nelle città del Gange al tempo del Buddha e di Mahavira."];
DIFFS.scopettagiaina={t:"Trova le differenze: il cammino del monaco giainista",a:["🧹","🦶","🐜","🌿","💧","🕊️","🧹","🦶","🐜","🌿","💧","🕊️","🧹","🦶","🐜","🌿"],d:[[2,"🍖"],[8,"🏹"],[11,"🪤"],[13,"🔥"]],ex:"Il monaco giainista spazza il cammino per non schiacciare formiche, rispetta piante, acqua e uccelli: niente carne, archi, trappole o fuochi che possano uccidere esseri viventi."};
PLACES.mappavedica4={t:"Metti al posto giusto: luoghi e idee",rounds:[
 {n:"I luoghi di Mahavira",bg:["#e6ecd4","#94a874"],s:[["👶","Kundagrama",22,24],["🌳","Fiume Rijuvalika",50,48],["🪔","Pawapuri",78,72]],d:[["🐘",86,14]],
  f:[["🐘","La nascita e i sogni di Trishala",0],["✨","La conoscenza perfetta sotto il sal",1],["🪔","Il nirvana ricordato a Diwali",2]],
  ex:"Mahavira nacque a Kundagrama, raggiunse la conoscenza vicino al fiume Rijuvalika e il nirvana a Pawapuri."},
 {n:"Vaishali e i maestri",bg:["#f3e6d0","#c9a26a"],s:[["🥭","Il boschetto di Amrapali",22,72],["🏛️","La sala delle assemblee",50,48],["🪨","Le grotte di Barabar",78,24]],d:[["⛵",14,14]],
  f:[["🎁","Il dono al Buddha",0],["🗳️","I nobili Licchavi decidono",1],["🌀","I rifugi degli Ajivika",2]],
  ex:"Amrapali donò il suo boschetto al Buddha; nella sala delle assemblee decidevano i Licchavi; Ashoka scavò le grotte di Barabar per gli Ajivika."},
 {n:"Il mondo di Panini",bg:["#e0e8f0","#8aa4b8"],s:[["🏔️","Gandhara",22,24],["🏫","Takshashila",50,48],["📜","Le iscrizioni di Ashoka",78,72]],d:[["🐫",86,80]],
  f:[["👶","La terra natale di Panini",0],["🎓","La città dei maestri",1],["✍️","Le prime scritture: kharoshthi e brahmi",2]],
  ex:"Panini nacque in Gandhara; Takshashila era la città dei maestri; le iscrizioni di Ashoka usano kharoshthi e brahmi."}
]};
MG.cinquevoti=["intruso"];MG.pensatoriodestino=["sort"];MG.vitadimahavira=["order"];MG.monetapunzonata=["dig"];MG.scopettagiaina=["diff"];MG.mappavedica4=["place"];
Object.assign(UQ,{
 cinquevoti:[`Quanti sono i grandi voti dei monaci giainisti?`,`Cinque`,[`Tre`,`Otto`,`Dieci`]],
 pensatoriodestino:[`Come si chiamava l'idea del destino degli Ajivika?`,`Niyati`,[`Ahimsa`,`Sandhi`,`Nirvana`]],
 vitadimahavira:[`Dove raggiunse il nirvana Mahavira?`,`Pawapuri`,[`Kushinagar`,`Lumbini`,`Takshashila`]],
 monetapunzonata:[`Come si chiamava una moneta punzonata comune?`,`Karshapana`,[`Dracma`,`Denaro`,`Shekel`]],
 scopettagiaina:[`Che cosa vuol dire ahimsa?`,`Non violenza`,[`Verità`,`Ricchezza`,`Coraggio`]],
 mappavedica4:[`Come si chiama la grammatica di Panini?`,`Ashtadhyayi`,[`Mahabhashya`,`Dhatupatha`,`Nirukta`]]
});
