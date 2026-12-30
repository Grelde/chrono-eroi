// ===== Oggetti della sala 2 dell'ala Fenici (Porpora e alfabeto) =====
Object.assign(INTRUSI,{
 vetrinaporpora:{t:"Scova l'intruso: porpora e alfabeto",rounds:[
  [["Murice","Sale","Recipiente di piombo","Papiro"],"Murici, sale e recipienti di stagno o piombo servivano per la porpora secondo Plinio; il papiro no."],
  [["Toga pretesta","Toga picta","Porfirogenito","Toga bianca semplice"],"Toga pretesta, toga picta e porfirogenito sono legati alla porpora; la toga bianca semplice non aveva porpora."],
  [["Aleph","Beth","Daleth","Omega"],"Aleph, beth e daleth sono lettere fenicie; omega è una lettera inventata dai Greci."],
  [["Agenore","Europa","Armonia","Annibale"],"Agenore, Europa e Armonia sono personaggi del mito di Cadmo; Annibale è un generale cartaginese storico."]]}
});
SORT.mitoostoriacadmo={t:"Mito o storia?",bins:["🐉 Mito","📜 Storia"],items:[["Cadmo semina i denti del drago",0],["Zeus rapisce Europa in forma di toro",0],["Cadmo e Armonia diventano serpenti",0],["I Greci adottano l'alfabeto fenicio",1],["I Greci aggiungono le vocali",1],["Barthélemy decifra il fenicio nel 1758",1]]};
ORDERS.viaggioalfabeto={t:"Metti in ordine: il viaggio dell'alfabeto",items:["Graffiti del Wadi el-Hol","Alfabeto a cuneo di Ugarit","Iscrizione fenicia di Ahiram","I Greci aggiungono le vocali","Nasce l'alfabeto latino","Barthélemy decifra il fenicio"]};
DIGS.cippimelqart=["🏛️","Hai trovato un cippo di Melqart! È una colonnina votiva di marmo bianco del II secolo a.C., trovata a Malta (il luogo preciso è discusso). Sulla base c'è un'iscrizione in fenicio e in greco: due fratelli, Abdosir e Osirshamar, in greco Dionysios e Sarapion, la offrono a Melqart, signore di Tiro. Grazie al confronto tra le due lingue, a cominciare dai nomi, nel 1758 l'abate Barthélemy riuscì a decifrare l'alfabeto fenicio. Uno dei due cippi fu donato alla Francia nel 1782 ed è al Louvre; l'altro è a Malta."];
DIFFS.bottegaporpora={t:"Trova le differenze: la bottega della porpora",a:["🐚","🔥","🧂","🧶","🐚","🔥","🧂","🧶","🐚","🔥","🧂","🧶","🐚","🔥","🧂","🧶"],d:[[1,"🧪"],[6,"🎨"],[11,"👕"],[12,"🧴"]],ex:"Nella bottega antica c'erano murici, fuoco, sale e lana: niente provette, tubetti di colore, magliette moderne o flaconi di plastica."};
PLACES.mappaporpora1={t:"Metti al posto giusto: porpora e alfabeto",rounds:[
 {n:"Le città della porpora",bg:["#ece2ee","#8a6a8e"],s:[["🐚","Sidone",42,22],["🔥","Sarepta",38,52],["👑","Tiro",34,84]],d:[["🗽",88,88]],
  f:[["🏔️","La città della collina di conchiglie, la più a nord",0],["🧶","Il luogo delle botteghe di Sidone, a metà strada",1],["🐕","La città del cane di Melqart, la più a sud",2]],
  ex:"Da nord a sud: Sidone, Sarepta (circa 14 km a sud di Sidone) e Tiro."},
 {n:"Il viaggio di Cadmo",bg:["#e6e8f0","#6a728e"],s:[["👑","Tiro",88,72],["🏛️","Delfi",20,38],["🐉","Tebe",38,46]],d:[["🗼",60,10]],
  f:[["⛵","La città di Agenore da cui parte Cadmo",0],["🔮","Il santuario dove parla la Pizia",1],["🐄","La città fondata dove si sdraiò la mucca",2]],
  ex:"Cadmo parte da Tiro, in Fenicia, interroga l'oracolo a Delfi e fonda Tebe in Beozia, poco a est di Delfi."},
 {n:"Le pietre di Barthélemy",bg:["#efe8da","#9a8a62"],s:[["🏛️","Malta",14,58],["📜","Kition",70,34],["⚱️","Sidone",88,48]],d:[["🎡",40,90]],
  f:[["🪨","L'isola dei cippi di Melqart",0],["🗿","La città di Cipro delle iscrizioni copiate da Pococke",1],["👦","La città del sarcofago del re bambino Eshmunazar",2]],
  ex:"Malta è al centro del Mediterraneo, Kition (oggi Larnaca) è sull'isola di Cipro, Sidone è sulla costa fenicia."}
]};
MG.vetrinaporpora=["intruso"];MG.mitoostoriacadmo=["sort"];MG.viaggioalfabeto=["order"];MG.cippimelqart=["dig"];MG.bottegaporpora=["diff"];MG.mappaporpora1=["place"];
Object.assign(UQ,{
 vetrinaporpora:[`Da quali animali si ricavava la porpora?`,`Dai murici, molluschi di mare`,[`Dai polpi`,`Dalle api`,`Dai coralli`]],
 mitoostoriacadmo:[`Secondo il mito, quale città greca fondò Cadmo?`,`Tebe`,[`Atene`,`Sparta`,`Corinto`]],
 viaggioalfabeto:[`Che cosa aggiunsero i Greci all'alfabeto fenicio?`,`Le vocali`,[`Le consonanti`,`I numeri`,`I disegni`]],
 cippimelqart:[`In quale anno Barthélemy decifrò l'alfabeto fenicio?`,`Nel 1758`,[`Nel 1822`,`Nel 1694`,`Nel 1855`]],
 bottegaporpora:[`Quanti murici usò Friedländer per circa 1,4 grammi di porpora?`,`12.000`,[`12`,`120`,`1.200.000`]],
 mappaporpora1:[`Che cosa vuol dire porfirogenito?`,`Nato nella porpora`,[`Nato a Tiro`,`Nato in mare`,`Nato povero`]]
});
