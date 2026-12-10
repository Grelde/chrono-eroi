// ===== Oggetti della sala 1 dell'Egitto (il Nilo e le piramidi) =====
Object.assign(INTRUSI,{
 regolo:{t:"Scova l'intruso: i costruttori delle piramidi",rounds:[
  [["Scalpello di rame","Martello di dolerite","Cuneo di legno","Martello pneumatico"],"Il martello pneumatico è un'invenzione moderna: gli Egizi lavoravano la pietra con scalpelli di rame, sfere di dolerite e cunei di legno."],
  [["Djoser","Snefru","Cheope","Ramses II"],"Ramses II regnò più di mille anni dopo: Djoser, Snefru e Cheope costruirono le grandi piramidi dell'Antico Regno."],
  [["Calcare di Tura","Granito di Assuan","Calcare di Giza","Cemento armato"],"Il cemento armato è dell'Ottocento: le piramidi sono di calcare locale, calcare bianco di Tura e granito di Assuan."],
  [["Cubito","Palmo","Dito","Metro"],"Il metro fu inventato in Francia nel Settecento: gli Egizi misuravano in cubiti, palmi e dita."]]}
});
ORDERS.blocco={t:"Il viaggio di un blocco del rivestimento",items:["Gli scalpellini staccano il blocco nella cava di Tura","Il blocco viene caricato su una barca","La barca attraversa il Nilo e i canali","Il blocco arriva al lago di Cheope","Una squadra lo tira su una slitta lungo la rampa","Il blocco viene lisciato e messo al suo posto"]};
MG.regolo=["intruso"];MG.blocco=["order"];
Object.assign(UQ,{
 regolo:[`In quanti palmi si divideva il cubito reale egizio?`,`Sette`,[`Due`,`Dieci`,`Cento`]],
 blocco:[`Da dove veniva il calcare bianco del rivestimento delle piramidi di Giza?`,`Da Tura, sull'altra riva del Nilo`,[`Da Roma`,`Dalla Grecia`,`Dal Mar Rosso`]]
});
