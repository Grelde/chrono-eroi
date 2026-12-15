// ===== Oggetti della sala 2 dell'ala India dei Maurya (Chandragupta e Chanakya) =====
Object.assign(INTRUSI,{
 imperomaurya:{t:"Scova l'intruso: il primo impero Maurya",rounds:[
  [["Chandragupta","Chanakya","Bindusara","Nabucodonosor"],"Chandragupta, Chanakya e Bindusara appartengono al primo impero Maurya; Nabucodonosor era un re di Babilonia."],
  [["Seleuco","Megastene","Deimaco","Mahavira"],"Seleuco, Megastene e Deimaco erano greci in rapporto con i Maurya; Mahavira era il grande maestro giainista."],
  [["Arthashastra","Indica","Editti","Iliade"],"Arthashastra, Indica ed editti di Ashoka sono fonti sui Maurya; l'Iliade è il poema di Omero sulla guerra di Troia."],
  [["Pataliputra","Taxila","Junagadh","Cartagine"],"Pataliputra, Taxila e Junagadh erano nell'impero Maurya; Cartagine era nel Nord Africa."]]}
});
SORT.grecooarthashastra={t:"Lo dice Megastene o l'Arthashastra?",bins:["🏛️ Megastene","📜 Arthashastra"],items:[["Le mura di legno con 570 torri",0],["Le formiche che scavano l'oro",0],["Sette gruppi di persone",0],["I sette elementi del regno",1],["Il cerchio dei re vicini",1],["Le regole sui servi chiamati dasa",1]]};
ORDERS.chandraguptatempo={t:"Metti in ordine: la vita di Chandragupta",items:["Chandragupta incontra Chanakya","Conquista il nord-ovest","Prende Pataliputra ai Nanda","Fa pace con Seleuco","Megastene arriva a corte","Secondo i giainisti diventa monaco"]};
DIGS.colonnakumhrar=["🪵","Hai liberato una trave di legno di sal! A Patna, scavando a Bulandi Bagh, gli archeologi hanno trovato lunghe file di pali di legno: sono resti della palizzata di Pataliputra, proprio le mura di legno descritte da Megastene."];
DIFFS.palibothramura={t:"Trova le differenze: le mura di Palibothra",a:["🏯","🪵","🐘","🌊","🏯","🪵","🐘","🌊","🏯","🪵","🐘","🌊","🏯","🪵","🐘","🌊"],d:[[1,"🧱"],[6,"🚗"],[9,"🏗️"],[15,"🚢"]],ex:"Palibothra aveva torri e mura di legno, elefanti e un fossato pieno d'acqua: niente mattoni industriali, automobili, gru o navi a vapore."};
PLACES.mappamaurya2={t:"Metti al posto giusto: l'impero di Chandragupta",rounds:[
 {n:"Palibothra",bg:["#eee4cc","#b89a60"],s:[["🪵","Le mura di legno",22,30],["🏛️","Il palazzo del re",54,50],["🌊","Il fossato",82,70]],d:[["🏔️",14,84]],
  f:[["🗼","Le 570 torri",0],["👑","Le udienze di Chandragupta",1],["🐊","L'acqua intorno alla città",2]],
  ex:"Megastene descrisse le mura di legno con 570 torri e 64 porte, il palazzo dove il re dava udienza e il grande fossato pieno d'acqua."},
 {n:"Dall'Indo al Gujarat",bg:["#e6ecd4","#94a874"],s:[["🏫","Taxila",20,20],["🤝","L'accordo con Seleuco",50,46],["💧","Il lago Sudarshana",80,76]],d:[["⛵",86,16]],
  f:[["📚","Il maestro Chanakya",0],["🐘","I 500 elefanti",1],["🪨","La diga di Pushyagupta",2]],
  ex:"Chanakya era legato a Taxila; con Seleuco Chandragupta scambiò terre e 500 elefanti; il governatore Pushyagupta fece costruire il lago Sudarshana nel Gujarat."},
 {n:"La fine a sud",bg:["#e0e8f0","#8aa4b8"],s:[["🏙️","Pataliputra",24,24],["🚶","Il viaggio verso sud",54,50],["⛰️","Chandragiri",80,74]],d:[["🐫",14,80]],
  f:[["👑","Il trono lasciato al figlio",0],["🧘","Il maestro Bhadrabahu",1],["🕯️","Il digiuno finale",2]],
  ex:"Secondo i racconti giainisti, Chandragupta lasciò il trono a Bindusara, seguì il maestro Bhadrabahu verso sud e morì digiunando sulla collina di Chandragiri."}
]};
MG.imperomaurya=["intruso"];MG.grecooarthashastra=["sort"];MG.chandraguptatempo=["order"];MG.colonnakumhrar=["dig"];MG.palibothramura=["diff"];MG.mappamaurya2=["place"];
Object.assign(UQ,{
 imperomaurya:[`Come chiamavano i greci Chandragupta?`,`Sandrocotto`,[`Amitrochates`,`Agrammes`,`Taxiles`]],
 grecooarthashastra:[`In che anno fu ritrovato il manoscritto dell'Arthashastra?`,`1905`,[`1846`,`1924`,`1500`]],
 chandraguptatempo:[`Quanti elefanti diede Chandragupta a Seleuco?`,`500`,[`50`,`9.000`,`5`]],
 colonnakumhrar:[`Come chiamavano i greci Pataliputra?`,`Palibothra`,[`Methora`,`Patala`,`Nicea`]],
 palibothramura:[`Quante torri aveva Palibothra secondo Megastene?`,`570`,[`64`,`12`,`1.000`]],
 mappamaurya2:[`Su quale collina morì Chandragupta secondo i giainisti?`,`Chandragiri`,[`Barabar`,`Rajagriha`,`Junagadh`]]
});
