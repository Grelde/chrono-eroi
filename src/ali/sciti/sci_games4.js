// ===== Oggetti della sala 4 dell'ala Sciti (Greci e Sciti sul Mar Nero) =====
Object.assign(INTRUSI,{
 vetrinamarnero:{t:"Scova l'intruso: Greci sul Mar Nero",rounds:[
  [["Olbia","Pantikapaion","Chersoneso","Cartagine"],"Olbia, Pantikapaion e Chersoneso sono città greche sul Mar Nero; Cartagine è fenicia, in Africa."],
  [["Grano","Pesce salato","Pelli","Spezie indiane"],"Grano, pesce salato e pelli partivano da Olbia; le spezie indiane non erano fra le sue merci."],
  [["Erodoto","Strabone","Plutarco","Minns"],"Erodoto, Strabone e Plutarco sono autori antichi; Minns è uno studioso moderno."],
  [["Delfino","Gorgone","Cervo scita","Aquila romana"],"Il delfino e la Gorgone compaiono sulle monete di Olbia; il cervo è uno dei simboli dei nomadi; l'aquila romana appartiene a un altro mondo."]]}
});
SORT.mercatoolbia={t:"Esportato da Olbia o importato?",bins:["🌾 Esportato da Olbia","🏺 Importato a Olbia"],items:[["Grano",0],["Pesce salato",0],["Pelli",0],["Vino greco",1],["Olio d'oliva",1],["Vasi dipinti ateniesi",1]]};
ORDERS.storiaolbia={t:"Metti in ordine: la storia di Olbia",items:["I coloni di Mileto si stabiliscono a Berezan","Nasce la città di Olbia","Zopirione assedia Olbia (330 a.C. circa)","Olbia accetta il dominio di Scilur","I Geti saccheggiano la città","Olbia viene abbandonata nel IV secolo d.C."]};
DIGS.scavoolbia=["🥇","Hai trovato l'agorà di Olbia! Dal 1901 al 1915 l'archeologo Boris Farmakovsky scavò la città greca alla foce del Bug: portò alla luce la piazza del mercato, i templi, le case e le mura. Olbia fu fondata nel VII secolo a.C. dai coloni di Mileto e abbandonata nel IV secolo d.C. Oggi le sue rovine si stanno erodendo nel Mar Nero."];
DIFFS.bottegaolbia={t:"Trova le differenze: il porto di Olbia",a:["⚓","🏺","🌾","🐟","⚓","🏺","🌾","🐟","⚓","🏺","🌾","🐟","⚓","🏺","🌾","🐟"],d:[[3,"🔌"],[5,"📱"],[8,"🖥️"],[14,"🚗"]],ex:"Nel porto di Olbia c'erano ancore, anfore, grano e pesce: niente prese elettriche, telefoni, computer o automobili."};
PLACES.mappamarnero={t:"Metti al posto giusto: il Mar Nero dei Greci",rounds:[
 {n:"Le città",bg:["#dfe8d6","#6a8a7a"],s:[["⚓","Olbia",36,28],["🥇","Pantikapaion",74,54],["🏛️","Mileto",22,86]],d:[["🎡",88,20]],
  f:[["🌾","La città greca alla foce del Bug, fondata da Mileto",0],["🏰","L'antica Kerch, in Crimea, capitale del regno del Bosforo",1],["🌊","La città madre di Olbia, in Asia Minore",2]],
  ex:"Olbia è sulla costa nord-occidentale; Pantikapaion è in Crimea; Mileto è in Asia Minore, a sud del Mar Nero."},
 {n:"I fiumi",bg:["#e3e6d0","#7a8a5a"],s:[["🌊","Danubio",14,56],["🌾","Dnepr",50,26],["🐎","Don",86,30]],d:[["🎢",50,88]],
  f:[["🌊","L'Istro degli antichi, a ovest",0],["⚓","Il Borysthenes, sul cui estuario sorgeva Olbia",1],["🐎","Il Tanais, a est, verso il Mar d'Azov",2]],
  ex:"Il Danubio sfocia a ovest, il Dnepr (Borysthenes) al centro-nord, il Don (Tanais) a est."},
 {n:"Il mare",bg:["#dce6e8","#5a7a8a"],s:[["🚢","Bosforo",24,84],["🪸","Crimea",56,50],["🐟","Mar d'Azov",82,28]],d:[["🎠",88,84]],
  f:[["🚢","La porta d'uscita verso l'Egeo, a sud-ovest",0],["⛰️","La grande penisola al centro del mare",1],["🐟","Il mare basso a nord-est, collegato al Mar Nero",2]],
  ex:"Il Bosforo è l'uscita a sud-ovest; la Crimea è la penisola al centro; il Mar d'Azov è a nord-est."}
]};
MG.vetrinamarnero=["intruso"];MG.mercatoolbia=["sort"];MG.storiaolbia=["order"];MG.scavoolbia=["dig"];MG.bottegaolbia=["diff"];MG.mappamarnero=["place"];
Object.assign(UQ,{
 vetrinamarnero:[`Quale città greca fondò Olbia?`,`Mileto`,[`Atene`,`Sparta`,`Corinto`]],
 mercatoolbia:[`Quale prodotto Olbia esportava soprattutto?`,`Il grano`,[`Il vino`,`L'olio`,`La seta`]],
 storiaolbia:[`Chi saccheggiò Olbia nel I secolo a.C.?`,`I Geti`,[`I Persiani`,`I Romani`,`I Fenici`]],
 scavoolbia:[`Chi scavò Olbia dal 1901 al 1915?`,`Boris Farmakovsky`,[`Sergej Rudenko`,`Ellis Minns`,`Natalia Polosmak`]],
 bottegaolbia:[`Come si chiamava il Dnepr per i Greci?`,`Borysthenes`,[`Istro`,`Tanais`,`Nilo`]],
 mappamarnero:[`Quale stretto è la porta d'uscita dal Mar Nero verso l'Egeo?`,`Il Bosforo`,[`I Dardanelli`,`Gibilterra`,`Messina`]]
});
