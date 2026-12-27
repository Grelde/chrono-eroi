// ===== Oggetti della sala 2 dell'ala Africa antica (i Nok: ferro e villaggi) =====
Object.assign(INTRUSI,{
 vetrinaferro:{t:"Scova l'intruso: l'officina del ferro",rounds:[
  [["Ugello d'argilla","Carbone di legna","Minerale di ferro","Fiamma ossidrica"],"Ugelli, carbone e minerale servivano al forno; la fiamma ossidrica è moderna."],
  [["Scoria","Pezzo di ugello","Parete di forno bruciata","Bottone di plastica"],"Scorie, ugelli e pareti bruciate restano di un'officina; la plastica è di oggi."],
  [["Canarium","Pesca africana","Vitex","Ananas"],"Canarium, pesca africana e Vitex compaiono nei resti Nok; l'ananas viene dalle Americhe."],
  [["Macina","Ascia levigata","Perlina di corniola","Orologio"],"Macine, asce e perline erano del mondo Nok; l'orologio no."]]}
});
SORT.ferropietra={t:"Ferro, pietra o argilla?",bins:["⚒️ Ferro","🪨 Pietra","🏺 Argilla"],items:[["Punta forgiata",0],["Lastra per macinare",1],["Ugello del forno",2],["Ascia levigata",1],["Bracciale battuto a colpi",0],["Vaso con linee a onde",2]]};
ORDERS.dalminerale={t:"Metti in ordine: dal minerale all'attrezzo",items:["Si taglia la legna","Si prepara il carbone","Si carica il forno con carbone e minerale","Si soffia aria dagli ugelli","Si batte la massa di ferro","Si usa e si affila l'attrezzo"]};
DIGS.scavovillaggio=["🕳️","Hai scavato una buca Nok! Dentro ci sono cocci, pietre, carboni e semi di miglio bruciati. Poteva essere una cava d'argilla, uno scarico o il luogo di un rito: per capirlo gli archeologi studiano che cosa c'è, come è disposto e perfino i minerali del terreno."];
DIFFS.officina={t:"Trova le differenze: l'officina del fabbro",a:["🔥","🪵","🪨","⚒️","🔥","🪵","🪨","⚒️","🔥","🪵","🪨","⚒️","🔥","🪵","🪨","⚒️"],d:[[2,"🔦"],[5,"⛽"],[8,"💡"],[15,"🔩"]],ex:"Nell'officina di un fabbro Nok c'erano fuoco, legna, pietre e martelli: niente torce elettriche, benzina, lampadine o bulloni."};
PLACES.mappaferro={t:"Metti al posto giusto: dal villaggio al laboratorio",rounds:[
 {n:"Nel villaggio",bg:["#e8ddc0","#8f7a45"],s:[["🛖","Capanne",40,44],["🌾","Campo",74,62],["🔥","Area dei forni",18,72]],d:[["🌊",88,14]],
  f:[["🏺","Il vaso dove cuoce la pappa",0],["🫘","Il fagiolo dall'occhio che cresce",1],["⚫","Un mucchio di scorie",2]],
  ex:"Si cucina vicino alle capanne, il fagiolo cresce nel campo, le scorie restano dove stanno i forni."},
 {n:"In laboratorio",bg:["#e3e6ea","#5f6f85"],s:[["💧","Vasca d'acqua",22,52],["🔬","Microscopio",52,40],["🧪","Analisi chimica",80,58]],d:[["🛡️",10,12]],
  f:[["🪵","Terra da far galleggiare",0],["🌾","Un chicco carbonizzato da riconoscere",1],["🏺","Un coccio con tracce di cera d'api",2]],
  ex:"La flottazione usa l'acqua, i semi si riconoscono al microscopio, i grassi nei cocci con la chimica."}
]};
MG.vetrinaferro=["intruso"];MG.ferropietra=["sort"];MG.dalminerale=["order"];MG.scavovillaggio=["dig"];MG.officina=["diff"];MG.mappaferro=["place"];
Object.assign(UQ,{
 vetrinaferro:[`Come si chiamano i tubi che portavano aria nel forno?`,`Ugelli`,[`Cordoni`,`Macine`,`Perline`]],
 ferropietra:[`Che cosa usavano i Nok insieme al ferro?`,`Attrezzi di pietra`,[`Attrezzi di bronzo romani`,`Plastica`,`Vetro soffiato`]],
 dalminerale:[`Che cosa esce dal forno prima della battitura?`,`Una massa spugnosa di ferro e scorie`,[`Una spada lucida`,`Un vaso`,`Acqua`]],
 scavovillaggio:[`Perché sulle prede dei Nok si sa poco?`,`Le ossa non si conservano in quel terreno`,[`Non c'erano animali`,`Le ossa sono in Egitto`,`Erano vietate`]],
 officina:[`Quale combustibile usava il fabbro?`,`Carbone di legna`,[`Benzina`,`Gas`,`Carbon fossile europeo`]],
 mappaferro:[`Come si chiama la tecnica che fa galleggiare i semi?`,`Flottazione`,[`Forgiatura`,`Stratigrafia`,`Levigatura`]]
});
