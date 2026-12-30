// ===== Oggetti della sala 5 dell'ala Etruschi (Roma e la fine) =====
Object.assign(INTRUSI,{
 vetrinaroma:{t:"Scova l'intruso: Roma e gli Etruschi",rounds:[
  [["Orazio Coclite","Muzio Scevola","Clelia","Annibale"],"Orazio, Muzio e Clelia sono gli eroi romani delle leggende su Porsenna; Annibale era un generale cartaginese."],
  [["Veio","Volsinii","Falerii","Atene"],"Veio, Volsinii e Falerii erano città etrusche o vicine agli Etruschi conquistate da Roma; Atene era in Grecia."],
  [["Oche","Galli","Oro","Elefanti"],"Le oche, i Galli e l'oro fanno parte del racconto dell'assedio del Campidoglio; gli elefanti arrivarono in Italia con Pirro e Annibale, più tardi."],
  [["Toga","Calzari da senatore","Anello","Smartphone"],"L'Arringatore porta la toga, i calzari da senatore e un anello; lo smartphone non esisteva di certo!"]]}
});
SORT.leggendaostoria={t:"Leggenda o storia sicura?",bins:["✨ Leggenda","📜 Storia"],items:[["Muzio Scevola brucia la mano nel fuoco",0],["Le oche salvano il Campidoglio",0],["Camillo arriva e caccia i Galli",0],["Roma conquista Veio",1],["I Galli vincono sull'Allia",1],["Roma distrugge Volsinii nel 264 a.C.",1]]};
ORDERS.storiaconquista={t:"Metti in ordine: Etruschi e Roma",items:["Porsenna attacca Roma","Roma conquista Veio","I Galli vincono sull'Allia","Roma distrugge Volsinii","Gli Etruschi diventano cittadini romani","Si scrivono le ultime iscrizioni etrusche"]};
DIGS.arringatore=["🗣️","Hai liberato l'Arringatore! È una statua di bronzo alta quasi 1,80 metri, trovata nel 1566 vicino al lago Trasimeno. Rappresenta Aule Metele, un nobile etrusco vestito alla romana, con la toga corta e i calzari da senatore, che alza il braccio destro come per chiedere silenzio. Sul bordo della toga c'è un'iscrizione in lingua etrusca. Fu fatta tra la fine del II e l'inizio del I secolo a.C., quando gli Etruschi stavano diventando romani. Oggi è al Museo archeologico nazionale di Firenze."];
DIFFS.pontesublicio={t:"Trova le differenze: Orazio sul ponte",a:["🛡️","🌊","🪵","⚔️","🛡️","🌊","🪵","⚔️","🛡️","🌊","🪵","⚔️","🛡️","🌊","🪵","⚔️"],d:[[2,"🚗"],[5,"🚤"],[11,"🔫"],[12,"🚁"]],ex:"Il ponte Sublicio era fatto di legno e Orazio combatteva con spada e scudo: niente automobili, motoscafi, pistole o elicotteri."};
PLACES.mappaconquista1={t:"Metti al posto giusto: Roma contro gli Etruschi",rounds:[
 {n:"Le città della guerra",bg:["#ece4d0","#9a7b55"],s:[["👑","Chiusi",56,18],["🏰","Veio",44,58],["🐺","Roma",52,80]],d:[["🗼",88,30]],
  f:[["⚔️","La città di Porsenna, nell'interno della Toscana",0],["⛏️","La grande rivale, a circa 16 chilometri da Roma",1],["🦢","La città sul Tevere salvata dalle oche",2]],
  ex:"Chiusi è più a nord, vicino al confine tra Toscana e Umbria; Veio è appena a nord di Roma, che sta sul Tevere."},
 {n:"Laghi e colline d'Etruria",bg:["#e3e8d6","#6f8a5a"],s:[["🗿","Volterra",24,22],["🗣️","Lago Trasimeno",70,34],["🌋","Lago di Bolsena",48,70]],d:[["🎡",86,84]],
  f:[["🛡️","La città sulla collina assediata da Silla per circa due anni",0],["🔍","Il lago vicino al quale fu trovato l'Arringatore",1],["🏘️","Il lago dove fu ricostruita Volsinii dopo il 264 a.C.",2]],
  ex:"Volterra è a nord-ovest, verso il mare; il Trasimeno è a est, in Umbria; il lago di Bolsena è più a sud, vicino a Orvieto."},
 {n:"La statua dell'Arringatore",bg:["#e8dccb","#7a5a3a"],s:[["✋","Il braccio alzato",68,24],["💍","L'anello",30,52],["👞","I calzari",50,86]],d:[["🎧",86,70]],
  f:[["🤫","Il gesto per chiedere silenzio a chi ascolta",0],["🧑‍⚖️","Sulla mano sinistra, segno di un uomo importante",1],["🏛️","Le scarpe allacciate dei senatori romani",2]],
  ex:"Il braccio destro è alzato in alto; l'anello è sulla mano sinistra, più in basso; i calzari sono ai piedi."}
]};
MG.vetrinaroma=["intruso"];MG.leggendaostoria=["sort"];MG.storiaconquista=["order"];MG.arringatore=["dig"];MG.pontesublicio=["diff"];MG.mappaconquista1=["place"];
Object.assign(UQ,{
 vetrinaroma:[`Chi difese da solo il ponte Sublicio, secondo la leggenda?`,`Orazio Coclite`,[`Muzio Scevola`,`Camillo`,`Porsenna`]],
 leggendaostoria:[`Quali animali, secondo il racconto, svegliarono i difensori del Campidoglio?`,`Le oche`,[`I cani`,`I cavalli`,`I gatti`]],
 storiaconquista:[`Quale città etrusca, rivale di Roma, fu conquistata dopo un lungo assedio?`,`Veio`,[`Chiusi`,`Volterra`,`Tarquinia`]],
 arringatore:[`Dove fu trovata la statua dell'Arringatore?`,`Vicino al lago Trasimeno`,[`A Roma`,`Vicino a Piacenza`,`In Sicilia`]],
 pontesublicio:[`Di che materiale era fatto il ponte Sublicio?`,`Di legno`,[`Di pietra`,`Di ferro`,`Di bronzo`]],
 mappaconquista1:[`Di quale città era re Porsenna?`,`Chiusi`,[`Veio`,`Volsinii`,`Cere`]]
});
