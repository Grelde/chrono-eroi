// ===== Oggetti della sala 1 dell'ala Etruschi (Villanoviani e origini) =====
Object.assign(INTRUSI,{
 vetrinavillanova:{t:"Scova l'intruso: Villanoviani e origini",rounds:[
  [["Urna biconica","Urna a capanna","Elmo sull'urna","Piramide"],"Urne biconiche, urne a capanna ed elmi usati come coperchi sono tipici dei Villanoviani; la piramide è egizia."],
  [["Tarquinia","Veio","Vulci","Micene"],"Tarquinia, Veio e Vulci nacquero su villaggi villanoviani; Micene è una città micenea in Grecia."],
  [["Erodoto","Dionigi di Alicarnasso","Livio","Champollion"],"Erodoto, Dionigi e Livio proposero teorie sulle origini degli Etruschi; Champollion decifrò i geroglifici egizi."],
  [["Gozzadini","Pallottino","Giglioli","Schliemann"],"Gozzadini, Pallottino e Giglioli studiarono gli Etruschi e i Villanoviani; Schliemann scavò Troia e Micene."]]}
});
SORT.lidiaoitalia={t:"Da dove venivano? Chi lo diceva?",bins:["⛵ Dalla Lidia (Erodoto)","🏞️ Nati in Italia (Dionigi)"],items:[["Una carestia colpì la Lidia",0],["Il re Atys tirò a sorte",0],["Tirreno guidò le navi",0],["La loro lingua non somiglia a nessun'altra",1],["Hanno dèi e leggi diversi dai Lidi",1],["Lo storico lidio Xanto non nomina Tirreno",1]]};
ORDERS.origininellastoria={t:"Metti in ordine: 2.700 anni di domande sulle origini",items:["Esiodo nomina i Tirreni accanto ai Latini","Erodoto racconta il viaggio di Tirreno","Dionigi scrive che sono nati in Italia","Gozzadini scava le tombe di Villanova","Pallottino propone la teoria della formazione","Uno studio sul DNA antico indica un popolo locale"]};
DIGS.urnabiconica=["⚱️","Hai liberato una tomba a pozzo villanoviana! In una buca rivestita di pietre c'è un'urna biconica: sembra fatta di due coni uniti, ed è modellata a mano in impasto, un'argilla grezza cotta a bassa temperatura. È decorata con motivi geometrici incisi e chiusa da una ciotola rovesciata; in alcune tombe di guerrieri, invece, il coperchio è un elmo. Dentro ci sono le ceneri del morto e accanto una fibula di bronzo e un rasoio a mezzaluna. Tombe come questa, del IX-VIII secolo a.C., furono scavate per la prima volta da Giovanni Gozzadini a Villanova, vicino a Bologna, tra il 1853 e il 1855."];
DIFFS.villaggiovillanoviano={t:"Trova le differenze: un villaggio villanoviano",a:["🛖","🔥","🐖","⚒️","🛖","🌾","🐑","⚱️","🛖","🔥","🐖","⚒️","🛖","🌾","🐑","⚱️"],d:[[1,"🔦"],[6,"📺"],[10,"🚜"],[14,"🏢"]],ex:"Nel villaggio villanoviano c'erano capanne, fuochi, campi di farro e animali come maiali e pecore: niente torce elettriche, televisori, trattori o palazzi."};
PLACES.mappavillanoviana1={t:"Metti al posto giusto: Villanoviani e origini",rounds:[
 {n:"I Villanoviani in Italia",bg:["#ece4d0","#9a7b55"],s:[["⚱️","Villanova (Bologna)",54,26],["🪖","Tarquinia",36,66],["🏛️","Veio",50,80]],d:[["🗼",90,86]],
  f:[["⛏️","Il luogo dove Gozzadini scavò 193 tombe",0],["🎨","La città delle urne con l'elmo e poi delle tombe dipinte",1],["🏛️","La città vicinissima a Roma",2]],
  ex:"Villanova è vicino a Bologna, al Nord; Tarquinia è sulla costa del Lazio; Veio a pochi chilometri da Roma."},
 {n:"Tre teorie sulle origini",bg:["#efe6d2","#a8905c"],s:[["⛵","Lidia",88,62],["🏔️","Alpi dei Reti",44,22],["🏞️","Etruria",34,50]],d:[["🗽",10,92]],
  f:[["📜","Da qui venivano, secondo Erodoto",0],["❄️","Qui salirono, secondo Livio, alcuni Etruschi cacciati dai Galli",1],["🌱","Qui nacquero, secondo Dionigi e poi Pallottino",2]],
  ex:"La Lidia è in Asia Minore, ad est; le Alpi sono a nord; l'Etruria è nell'Italia centrale, tra l'Arno e il Tevere."},
 {n:"I luoghi di Pallottino",bg:["#e9e4d6","#8a8a6a"],s:[["🖼️","Tarquinia",30,26],["⚓","Pyrgi",44,64],["☀️","Veio",68,80]],d:[["🎡",88,10]],
  f:[["🎓","La città della sua tesi di laurea del 1931",0],["📜","Il porto di Caere dove nel 1964 trovò le lamine d'oro",1],["🏺","La città dell'Apollo di terracotta",2]],
  ex:"Tarquinia e Pyrgi sono sulla costa del Lazio settentrionale; Veio è nell'interno, vicino a Roma."}
]};
MG.vetrinavillanova=["intruso"];MG.lidiaoitalia=["sort"];MG.origininellastoria=["order"];MG.urnabiconica=["dig"];MG.villaggiovillanoviano=["diff"];MG.mappavillanoviana1=["place"];
Object.assign(UQ,{
 vetrinavillanova:[`Chi scavò per primo le tombe di Villanova?`,`Giovanni Gozzadini`,[`Massimo Pallottino`,`George Dennis`,`Heinrich Schliemann`]],
 lidiaoitalia:[`Secondo Erodoto, chi guidò i Lidi in Italia?`,`Tirreno`,[`Atys`,`Xanto`,`Enea`]],
 origininellastoria:[`In che anno Pallottino pubblicò L'origine degli Etruschi?`,`1947`,[`1909`,`1964`,`1853`]],
 urnabiconica:[`Che cosa vuol dire urna «biconica»?`,`Fatta come due coni uniti`,[`Con due manici`,`Di due colori`,`Con due coperchi`]],
 villaggiovillanoviano:[`Di che cosa era fatto il tetto delle capanne villanoviane?`,`Di paglia o canne`,[`Di tegole`,`Di lastre di pietra`,`Di bronzo`]],
 mappavillanoviana1:[`Come si chiamavano gli Etruschi tra loro, secondo Dionigi?`,`Rasenna`,[`Tirreni`,`Tusci`,`Pelasgi`]]
});
