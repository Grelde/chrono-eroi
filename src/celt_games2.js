// ===== Oggetti della sala 2 dell'ala Celti (La Tène) =====
Object.assign(INTRUSI,{
 vetrinalatene:{t:"Scova l'intruso: la bottega di La Tène",rounds:[
  [["Incudine","Tenaglie","Mantice","Trapano elettrico"],"Incudine, tenaglie e mantice sono del fabbro antico; il trapano elettrico è moderno."],
  [["Torque","Fibula","Braccialetto di vetro","Occhiali da sole"],"Torque, fibule e braccialetti di vetro sono ornamenti di La Tène; gli occhiali da sole no."],
  [["La Tène","Manching","Bibracte","Persepoli"],"La Tène, Manching e Bibracte sono luoghi del mondo celtico; Persepoli è in Persia."],
  [["Schwab","Desor","Vouga","Champollion"],"Schwab, Desor e Vouga sono legati a La Tène; Champollion decifrò i geroglifici."]]}
});
SORT.ferrobronzo={t:"Bottega del fabbro o sacco di Roma?",bins:["🔨 Bottega","🏛️ Sacco di Roma"],items:[["Mantice che soffia",0],["Incudine",0],["Scorie di ferro",0],["Oche del Campidoglio",1],["Bilancia con l'oro",1],["Battaglia dell'Allia",1]]};
ORDERS.saccoroma={t:"Metti in ordine: i Galli a Roma",items:["I Galli si presentano a Chiusi","Gli ambasciatori romani combattono","Battaglia dell'Allia","I Galli entrano a Roma","Le oche danno l'allarme","Si paga il riscatto in oro"]};
DIGS.scavolatene=["🥇","Hai scavato sulla riva del lago di Neuchâtel! A La Tène, dal 1857 in poi, sono usciti più di 4.500 oggetti: spade nei loro foderi, punte di lancia, attrezzi, finimenti per cavalli, anelli, stoffe e monete. Lo scavo sistematico del 1907-1917, guidato dal 1909 da Paul Vouga, svuotò un antico ramo del fiume Thielle."];
DIFFS.bottegaferro={t:"Trova le differenze: la bottega del fabbro",a:["🔨","🔥","🪵","⚔️","🔨","🔥","🪵","⚔️","🔨","🔥","🪵","⚔️","🔨","🔥","🪵","⚔️"],d:[[3,"🔫"],[5,"💡"],[8,"🪛"],[14,"🛢️"]],ex:"Il fabbro di La Tène aveva martello, fuoco, carbone di legna e spade: niente pistole, lampadine, cacciaviti o barili di petrolio."};
PLACES.mappalatene={t:"Metti al posto giusto: il mondo di La Tène",rounds:[
 {n:"Dalla Svizzera al mare",bg:["#dfe8e4","#4f7f86"],s:[["⛰️","Svizzera",44,40],["🌾","Pianura del Po",58,72],["🏛️","Roma",72,86]],d:[["🏜️",14,86]],
  f:[["⚔️","Il lago dove si trovarono spade e lance",0],["🛶","Dove si stabilirono Insubri e Senoni",1],["🦢","La città con le oche del Campidoglio",2]],
  ex:"La Tène è in Svizzera; i Galli d'Italia vivevano nella pianura del Po; il Campidoglio è a Roma."},
 {n:"Fin dove arrivarono",bg:["#e8e2d2","#8a7a52"],s:[["🏺","Delfi",38,62],["🏹","Galazia",82,56],["🧱","Manching",30,24]],d:[["🐧",80,14]],
  f:[["🔮","Il santuario dell'oracolo attaccato nel 279 a.C.",0],["🐎","La regione dell'Anatolia che prese il nome dai Celti",1],["🏘️","Il grande oppidum in Germania",2]],
  ex:"Delfi è in Grecia, la Galazia in Anatolia (oggi Turchia), Manching in Baviera."}
]};
MG.vetrinalatene=["intruso"];MG.ferrobronzo=["sort"];MG.saccoroma=["order"];MG.scavolatene=["dig"];MG.bottegaferro=["diff"];MG.mappalatene=["place"];
Object.assign(UQ,{
 vetrinalatene:[`Come si chiama il collare rigido dei Celti?`,`Torque`,[`Fibula`,`Umbone`,`Carnyx`]],
 ferrobronzo:[`Che cosa esce dal forno del ferro?`,`Un blocco spugnoso`,[`Ferro liquido in bottiglie`,`Una spada finita`,`Oro`]],
 saccoroma:[`Presso quale torrente i Galli vinsero i Romani?`,`Allia`,[`Rubicone`,`Metauro`,`Arno`]],
 scavolatene:[`Chi scoprì il sito di La Tène nel 1857?`,`Il pescatore Hans Kopp`,[`Paul Vouga`,`Johann Ramsauer`,`Édouard Desor`]],
 bottegaferro:[`Con che cosa il fabbro soffiava aria nel forno?`,`Con i mantici`,[`Con un ventilatore`,`Con il telaio`,`Con la tromba carnyx`]],
 mappalatene:[`Su quale lago si trova La Tène?`,`Neuchâtel`,[`Garda`,`Como`,`Costanza`]]
});
