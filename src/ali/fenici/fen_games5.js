// ===== Oggetti della sala 5 dell'ala Fenici (Tiro, Annibale e la fine) =====
Object.assign(INTRUSI,{
 vetrinapuniche:{t:"Scova l'intruso: Tiro, Annibale e la fine",rounds:[
  [["Trebbia","Trasimeno","Canne","Maratona"],"Trebbia, Trasimeno e Canne furono vittorie di Annibale in Italia; Maratona è una battaglia tra Greci e Persiani."],
  [["Diga","Nave di fuoco","Ariete","Corvo"],"Diga, nave di fuoco e arieti furono usati nell'assedio di Tiro; il corvo era il ponte delle navi romane nella prima guerra punica."],
  [["Scipione Emiliano","Catone","Massinissa","Azemilco"],"Scipione Emiliano, Catone e Massinissa ebbero un ruolo nella terza guerra punica; Azemilco fu re di Tiro due secoli prima."],
  [["Storie","Costituzione mista","Anaciclosi","Pelle di bue"],"Storie, costituzione mista e anaciclosi sono legate a Polibio; la pelle di bue appartiene alla leggenda di Elissa."]]}
});
SORT.romaocartagine={t:"Romano o cartaginese?",bins:["🦅 Romano","🐘 Cartaginese"],items:[["Scipione Emiliano",0],["Fabio Massimo",0],["Catone",0],["Annibale",1],["Asdrubale",1],["Maarbale",1]]};
ORDERS.viaggioannibale={t:"Metti in ordine: il viaggio di Annibale",items:["Il giuramento davanti all'altare","L'assedio di Sagunto","L'attraversamento delle Alpi","La vittoria di Canne","La sconfitta di Zama","L'esilio presso il re Prusia"]};
DIGS.statereazemilco=["🪙","Hai trovato uno statere d'argento di Azemilco, l'ultimo re di Tiro prima di Alessandro! È una monetina larga circa due centimetri. Su un lato Melqart cavalca un ippocampo, un cavallo marino con la coda di pesce, sopra le onde. Sull'altro lato c'è una civetta con il bastone e il flagello dei faraoni egizi. Dei piccoli numeri fenici indicano l'anno del regno: grazie a loro sappiamo che queste monete furono coniate dal 347 al 332 a.C., l'anno in cui Tiro cadde."];
DIFFS.assediotiro={t:"Trova le differenze: l'assedio di Tiro",a:["🏰","🌊","⛵","🔥","🏰","🌊","⛵","🔥","🏰","🌊","⛵","🔥","🏰","🌊","⛵","🔥"],d:[[2,"🚢"],[5,"🚁"],[11,"💣"],[12,"🏗️"]],ex:"Nell'assedio di Tiro c'erano mura, mare, navi a vela e a remi e la nave di fuoco: niente navi a vapore, elicotteri, bombe o gru moderne."};
PLACES.mappaannibale1={t:"Metti al posto giusto: Tiro, Annibale e la fine",rounds:[
 {n:"La marcia di Annibale",bg:["#ece6d6","#8e7a5a"],s:[["🏰","Sagunto",14,62],["🏔️","Alpi",46,18],["⚔️","Canne",80,52]],d:[["🗽",88,90]],
  f:[["🛡️","La città alleata di Roma assediata nel 219 a.C.",0],["🐘","Le montagne attraversate in autunno con gli elefanti",1],["🌙","La pianura della Puglia della vittoria a mezzaluna",2]],
  ex:"Annibale partì dalla Spagna, dove era Sagunto, superò le Alpi e scese fino a Canne, nel sud Italia."},
 {n:"Tiro e Alessandro",bg:["#e2ecf0","#5e7e8e"],s:[["🏝️","Tiro",70,50],["🚩","Sidone",74,20],["⚔️","Isso",86,8]],d:[["🎡",20,88]],
  f:[["🌉","La città-isola unita alla costa dalla diga",0],["⛵","La città dove Alessandro radunò la sua flotta",1],["👑","Il luogo della vittoria su Dario III nel 333 a.C.",2]],
  ex:"Da nord a sud: Isso, dove Alessandro vinse Dario, poi Sidone e infine Tiro, assediata nel 332 a.C."},
 {n:"Roma e Cartagine",bg:["#efe6d8","#9a8460"],s:[["🏛️","Roma",46,14],["🐘","Zama",30,78],["🔥","Cartagine",52,70]],d:[["🗼",86,86]],
  f:[["🦅","La città di Catone e Scipione",0],["🛡️","Il luogo della sconfitta di Annibale nel 202 a.C.",1],["⚓","La città distrutta nel 146 a.C.",2]],
  ex:"Roma è in Italia; Zama e Cartagine sono in Africa, nell'attuale Tunisia."}
]};
MG.vetrinapuniche=["intruso"];MG.romaocartagine=["sort"];MG.viaggioannibale=["order"];MG.statereazemilco=["dig"];MG.assediotiro=["diff"];MG.mappaannibale1=["place"];
Object.assign(UQ,{
 vetrinapuniche:[`Che cosa vuol dire «Hannibal ad portas»?`,`Annibale è alle porte`,[`Annibale è partito`,`Annibale ha vinto`,`Annibale è a casa`]],
 romaocartagine:[`Quale soprannome aveva Fabio Massimo?`,`Il Temporeggiatore`,[`L'Africano`,`Il Fulmine`,`Il Grande`]],
 viaggioannibale:[`Quanti anni aveva circa Annibale quando fece il giuramento?`,`Circa nove`,[`Circa venti`,`Circa due`,`Circa quaranta`]],
 statereazemilco:[`In che anno Alessandro conquistò Tiro?`,`Nel 332 a.C.`,[`Nel 146 a.C.`,`Nel 333 a.C.`,`Nel 202 a.C.`]],
 assediotiro:[`Che cosa fece costruire Alessandro per raggiungere l'isola di Tiro?`,`Una diga`,[`Un tunnel`,`Un ponte sospeso`,`Una torre`]],
 mappaannibale1:[`Che cosa dicono gli storici del sale sparso su Cartagine?`,`È una leggenda moderna`,[`È scritto da Polibio`,`Lo ordinò Catone`,`Si vede ancora oggi`]]
});
