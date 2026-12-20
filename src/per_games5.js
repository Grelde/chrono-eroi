// ===== Oggetti della sala 5 dell'ala Persiani (Guerre greche e la fine) =====
Object.assign(INTRUSI,{
 vetrinaguerre:{t:"Scova l'intruso: le guerre persiane",rounds:[
  [["Termopili","Salamina","Platea","Canne"],"Termopili, Salamina e Platea furono battaglie contro Serse; Canne fu la vittoria di Annibale sui Romani."],
  [["Serse","Mardonio","Idarne","Leonida"],"Serse, Mardonio e Idarne combattevano per la Persia; Leonida era il re di Sparta alle Termopili."],
  [["Granico","Isso","Gaugamela","Maratona"],"Granico, Isso e Gaugamela furono vittorie di Alessandro; Maratona fu la vittoria ateniese del 490 a.C."],
  [["Sisigambi","Statira","Besso","Temistocle"],"Sisigambi, Statira e Besso fanno parte della storia di Dario III; Temistocle era l'ateniese di Salamina."]]}
});
SORT.persianiogreci={t:"Da che parte combatteva?",bins:["🦁 Con la Persia","🦉 Contro la Persia"],items:[["Artemisia di Alicarnasso",0],["Idarne, capo degli Immortali",0],["Memnone di Rodi",0],["Leonida di Sparta",1],["Temistocle di Atene",1],["Aminia, il trierarca che inseguì Artemisia",1]]};
ORDERS.storiaguerre={t:"Metti in ordine: dai Greci ad Alessandro",items:["Maratona (490 a.C.)","I ponti sull'Ellesponto (480 a.C.)","Le Termopili (480 a.C.)","Salamina (480 a.C.)","Platea (479 a.C.)","Gaugamela (331 a.C.)"]};
DIGS.elmomaratona=["🪖","Hai trovato un elmo di bronzo! Nel 1940, negli scavi del santuario di Olimpia, gli archeologi tedeschi trovarono un elmo corinzio con un'iscrizione: «Milziade lo dedicò a Zeus». Milziade era il generale ateniese di Maratona, e forse dedicò l'elmo dopo quella vittoria, ma non è sicuro. A Olimpia fu trovato anche un elmo persiano con la scritta «Gli Ateniesi a Zeus, presi ai Medi»: un bottino delle guerre contro la Persia."];
DIFFS.triremesalamina={t:"Trova le differenze: la flotta di Salamina",a:["🚣","⛵","🌊","🛡️","🚣","⛵","🌊","🛡️","🚣","⛵","🌊","🛡️","🚣","⛵","🌊","🛡️"],d:[[2,"🚤"],[5,"🛳️"],[11,"🧭"],[12,"📻"]],ex:"Le triremi andavano a remi e a vela, con scudi lungo i fianchi: niente motoscafi né navi da crociera, e bussole e radio arrivarono molti secoli dopo!"};
PLACES.mappaguerre1={t:"Metti al posto giusto: le battaglie della Persia",rounds:[
 {n:"Serse in Grecia",bg:["#e6eef2","#5a7d94"],s:[["🏔️","Termopili",38,24],["🌊","Salamina",54,64],["🌾","Platea",44,48]],d:[["🏛️",70,80]],
  f:[["🛡️","Il passo dove resistettero Leonida e i suoi",0],["🚢","Lo stretto della grande battaglia navale",1],["⚔️","La pianura della vittoria greca del 479 a.C.",2]],
  ex:"Le Termopili sono un passo tra monti e mare nella Grecia centrale; Salamina è un'isola davanti ad Atene; Platea è in Beozia, a nord-ovest di Atene."},
 {n:"Alessandro contro Dario",bg:["#efe6d2","#9a7b48"],s:[["🏞️","Granico",18,22],["🏖️","Isso",48,62],["🐫","Gaugamela",82,36]],d:[["🗿",82,82]],
  f:[["🐎","Il fiume della prima vittoria, nel 334 a.C.",0],["🌊","La pianura stretta tra mare e monti, nel 333 a.C.",1],["🛞","La pianura spianata per i carri falcati, nel 331 a.C.",2]],
  ex:"Il Granico è nel nord-ovest della Turchia, Isso nel sud-est vicino alla Siria, Gaugamela nel nord dell'Iraq vicino a Erbil."},
 {n:"Le città di Artemisia",bg:["#e9e2d8","#7d6a8a"],s:[["👑","Alicarnasso",30,76],["🏛️","Efeso",30,42],["🛣️","Sardi",58,36]],d:[["⛵",80,72]],
  f:[["⚓","La città dove regnava Artemisia",0],["🧒","Dove portò i figli di Serse",1],["🏇","La capitale della Lidia, inizio della Via Reale",2]],
  ex:"Alicarnasso è l'attuale Bodrum; Efeso è più a nord sulla costa; Sardi è all'interno, all'inizio della Via Reale verso Susa."}
]};
MG.vetrinaguerre=["intruso"];MG.persianiogreci=["sort"];MG.storiaguerre=["order"];MG.elmomaratona=["dig"];MG.triremesalamina=["diff"];MG.mappaguerre1=["place"];
Object.assign(UQ,{
 vetrinaguerre:[`Quanti erano gli Immortali secondo Erodoto?`,`10.000`,[`300`,`1.000`,`100.000`]],
 persianiogreci:[`Di quale città era regina Artemisia?`,`Alicarnasso`,[`Atene`,`Sparta`,`Susa`]],
 storiaguerre:[`In che anno fu combattuta la battaglia di Salamina?`,`480 a.C.`,[`490 a.C.`,`479 a.C.`,`331 a.C.`]],
 elmomaratona:[`Chi tradì Dario III e lo lasciò morire?`,`Besso`,[`Memnone`,`Mazeo`,`Parmenione`]],
 triremesalamina:[`Che cosa fece Artemisia per sfuggire all'ateniese che la inseguiva?`,`Speronò una nave della sua flotta`,[`Si arrese`,`Saltò in mare`,`Bruciò la sua nave`]],
 mappaguerre1:[`Dove fu sconfitto per l'ultima volta Dario III in battaglia?`,`Gaugamela`,[`Isso`,`Granico`,`Platea`]]
});
