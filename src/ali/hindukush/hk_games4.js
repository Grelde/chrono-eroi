// ===== Oggetti della sala 4 dell'ala Hindu Kush (Saka, Parti e l'arte del Gandhara) =====
Object.assign(INTRUSI,{
 popoligandhara:{t:"Scova l'intruso: Saka, Parti e Gandhara",rounds:[
  [["Maues","Azes","Gondofare","Menandro"],"Maues e Azes erano re saka, Gondofare indo-partico; Menandro era un re greco."],
  [["Gundaforo","Gad","Abbane","Nagasena"],"Gundaforo, Gad e Abbane sono personaggi degli Atti di Tommaso; Nagasena è il monaco delle Domande di Milinda."],
  [["Ushnisha","Urna","Lobi lunghi","Elmo con corno di toro"],"Ushnisha, urna e lobi lunghi sono segni del Buddha; l'elmo con il corno di toro è quello di Eucratide."],
  [["Scisto","Stucco","Argilla","Plastica"],"Scisto, stucco e argilla erano i materiali degli scultori del Gandhara; la plastica è un'invenzione moderna."]]}
});
SORT.sakaoparti={t:"Maues o Gondofare?",bins:["🦁 Maues","🐎 Gondofare"],items:[["La regina Machene sulle monete",0],["La lamina di rame di Taxila",0],["Un figlio re greco, Artemidoro",0],["L'iscrizione di Takht-i-Bahi",1],["Gli Atti di Tommaso",1],["Il fratello Gad nella leggenda",1]]};
ORDERS.attiditommaso={t:"Metti in ordine: Tommaso e il re Gundaforo",items:["Agli apostoli tocca dividersi il mondo","Tommaso è venduto al mercante Abbane","Il re chiede un palazzo","Tommaso dona il denaro ai poveri","Gad vede il palazzo in cielo","Il re libera Tommaso"]};
DIGS.reliquiariobimaran=["🏺","Hai liberato il reliquiario di Bimaran! È d'oro, decorato con granati, e mostra il Buddha in piedi tra Brahma e Indra sotto piccoli archi. Lo trovò Charles Masson in Afghanistan nell'Ottocento, con monete di Azes: forse è della fine del I secolo a.C., ma la data è discussa. Oggi è al British Museum."];
DIFFS.buddhagandhara={t:"Trova le differenze: la bottega dello scultore",a:["🧘","🪷","☸️","🪨","🧘","🪷","☸️","🪨","🧘","🪷","☸️","🪨","🧘","🪷","☸️","🪨"],d:[[2,"📱"],[7,"🍕"],[9,"🚗"],[14,"⌚"]],ex:"Nella bottega dello scultore del Gandhara c'erano Buddha seduti, fiori di loto, ruote della dottrina e pietra di scisto: niente telefoni, pizze, automobili od orologi."};
PLACES.mappahindukush4={t:"Metti al posto giusto: Saka, Parti e Gandhara",rounds:[
 {n:"Il viaggio dei Saka",bg:["#e8e2d0","#b0a078"],s:[["🏜️","Sistan",14,70],["🏛️","Taxila",68,36],["🦁","Mathura",88,80]],d:[["🗼",50,10]],
  f:[["🐎","La terra dei Saka a sud-ovest",0],["👑","La città presa da Maues",1],["🗿","Il capitello dei leoni",2]],
  ex:"I Saka si stabilirono nel Sistan, che da loro prende il nome; Maues regnò a Taxila; a Mathura fu trovato il capitello dei leoni."},
 {n:"Il regno di Gondofare",bg:["#ece4cc","#b89c6c"],s:[["⛰️","Takht-i-Bahi",54,26],["🏘️","Sirkap",72,40],["🏰","Aracosia",28,66]],d:[["🗽",90,88]],
  f:[["📜","L'iscrizione dell'anno 26",0],["🧱","La città a griglia di Taxila",1],["👑","Il regno di Ortagne",2]],
  ex:"A Takht-i-Bahi c'è l'iscrizione che data Gondofare; Sirkap è la città di Taxila ampliata da Saka e Parti; Ortagne regnò in Drangiana e Aracosia dopo di lui."},
 {n:"Dove sono le opere",bg:["#e2e6dc","#8c9c80"],s:[["🗿","Bamiyan",14,28],["🎭","Hadda",38,40],["🧘","Jahanabad (Swat)",64,16]],d:[["🎡",86,86]],
  f:[["💥","I Buddha giganti distrutti nel 2001",0],["🙂","Le teste in stucco",1],["🇮🇹","Il Buddha restaurato dagli italiani",2]],
  ex:"A Bamiyan i Buddha giganti furono distrutti nel 2001; Hadda è famosa per le teste in stucco; a Jahanabad, nello Swat, la Missione italiana restaurò il Buddha colpito nel 2007."}
]};
MG.popoligandhara=["intruso"];MG.sakaoparti=["sort"];MG.attiditommaso=["order"];MG.reliquiariobimaran=["dig"];MG.buddhagandhara=["diff"];MG.mappahindukush4=["place"];
Object.assign(UQ,{
 popoligandhara:[`Come chiamano i Parti i testi in sanscrito?`,`Pahlava`,[`Yavana`,`Saka`,`Kamboja`]],
 sakaoparti:[`In quale anno di regno di Gondofare è datata l'iscrizione di Takht-i-Bahi?`,`Anno 26`,[`Anno 1`,`Anno 103`,`Anno 57`]],
 attiditommaso:[`In quale lingua furono scritti all'origine gli Atti di Tommaso?`,`Siriaco`,[`Latino`,`Sanscrito`,`Ebraico`]],
 reliquiariobimaran:[`Tra quali dèi sta il Buddha sul reliquiario di Bimaran?`,`Brahma e Indra`,[`Shiva e Vishnu`,`Zeus ed Era`,`Mitra e Anahita`]],
 buddhagandhara:[`Come si chiama il cerchio tra le sopracciglia del Buddha?`,`Urna`,[`Ushnisha`,`Mudra`,`Vajra`]],
 mappahindukush4:[`Chi guidava la Missione italiana che restaurò il Buddha di Jahanabad?`,`Luca Maria Olivieri`,[`Giuseppe Tucci`,`Alfred Foucher`,`Charles Masson`]]
});
