// ===== Oggetti della sala 1 degli Assiri (Assur e i mercanti) =====
DIGS.bustakanesh=["📨","Hai liberato una busta d'argilla di Kanesh ancora chiusa! Dentro c'è una lettera: «Dì a Lamassi: così parla Pushu-ken...». Sopra, il nome del destinatario e il sigillo del mittente."];
SORT.caricoasino={t:"Il carico degli asini: verso Kanesh o verso Assur?",bins:["➡️ Verso Kanesh","⬅️ Verso Assur"],items:[["Stagno dall'est",0],["Stoffe tessute ad Assur",0],["Stoffe di Babilonia",0],["Argento a peso",1],["Oro",1],["Lettere con i conti della vendita",1]]};
ORDERS.viaggiocarovana={t:"Metti in ordine il viaggio di una carovana",items:["Gli investitori mettono oro nel sacco","Ad Assur si compra stagno e si tessono stoffe","I pacchi vengono sigillati e caricati sugli asini neri","Sei settimane di strada, pagando i pedaggi","A Kanesh il palazzo prende la sua parte","Le merci si vendono e l'argento torna ad Assur"]};
DIFFS.pesiassur={t:"Trova le differenze: il banco dell'argento al karum",a:["⚖️","🪨","📜","🫏","⚖️","🧶","🪨","📜","🫏","⚖️","🧶","🪨","📜","🫏","🧶","⚖️"],d:[[2,"💶"],[5,"👕"],[11,"🔋"],[13,"🚗"]],ex:"Al karum di Kanesh non c'erano monete: l'argento si pesava sulla bilancia con pesi di pietra (un siclo era circa 8 grammi). Le stoffe e lo stagno arrivavano sugli asini neri e ogni affare finiva scritto su una tavoletta."};
Object.assign(INTRUSI,{
 sigillokanesh:{t:"Scova l'intruso: il mondo dei mercanti di Assur",rounds:[
  [["Stagno","Stoffe","Argento","Patate"],"Le patate arrivarono dall'America più di tremila anni dopo: stagno, stoffe e argento erano le merci dei mercanti di Assur."],
  [["Assur","Kanesh","Mari","Roma"],"Roma non esisteva ancora: Assur, Kanesh e Mari sono città che compaiono in questa sala."],
  [["Pushu-ken","Lamassi","Ahaha","Cleopatra"],"Cleopatra visse in Egitto molto più tardi: Pushu-ken, Lamassi e la figlia Ahaha erano una famiglia di Assur."],
  [["Karum","Naruqqum","Limmum","Moneta"],"Le monete non esistevano ancora: karum (porto dei mercanti), naruqqum (sacco degli investitori) e limmum (funzionario che dava il nome all'anno) sono parole di Assur."]]}
});
PLACES.mappakanesh={t:"Metti al posto giusto: da Assur a Kanesh e al regno di Shamshi-Adad",rounds:[
 {n:"La via dello stagno",bg:["#f2e8d5","#d1b48a"],s:[["⛰️","A est, oltre i monti dell'Iran",22,72],["🏛️","Assur, sul Tigri",50,48],["🏔️","Kanesh, in Anatolia",78,24]],d:[["🌊",14,20]],
  f:[["🪨","Lo stagno parte da qui",0],["🧵","Qui si tessono stoffe e si caricano gli asini",1],["🪙","Qui si vende per argento",2]],
  ex:"Lo stagno arrivava da est, dall'Iran e forse dall'Asia centrale; ad Assur le donne tessevano stoffe e i mercanti caricavano gli asini; a Kanesh, in Anatolia, le merci si vendevano per argento e oro."},
 {n:"Kanesh, oggi Kültepe",bg:["#ecebe0","#b9b38f"],s:[["🏘️","La città bassa del karum",22,72],["🔥","Lo strato bruciato",50,48],["🏰","La collina del palazzo",78,24]],d:[["🌳",86,74]],
  f:[["📜","Le case dei mercanti con gli archivi",0],["🧱","Le tavolette cotte dall'incendio",1],["👑","Il principe anatolico",2]],
  ex:"I mercanti vivevano nella città bassa, dove stavano anche i loro archivi; l'incendio di circa il 1835 a.C. cosse le tavolette; sulla collina c'era il palazzo del principe di Kanesh."},
 {n:"Il regno di Shamshi-Adad",bg:["#e6ecef","#9fb3bf"],s:[["🌊","Mari, sull'Eufrate",22,72],["🌾","Shubat-Enlil, nel Khabur",50,48],["🏞️","Ekallatum, sul Tigri",78,24]],d:[["🐫",12,22]],
  f:[["👦","Yasmah-Addu, il figlio minore",0],["👑","Shamshi-Adad, la capitale",1],["⚔️","Ishme-Dagan, il figlio guerriero",2]],
  ex:"Yasmah-Addu governava Mari a ovest, Ishme-Dagan Ekallatum a est; al centro Shamshi-Adad regnava da Shubat-Enlil, oggi Tell Leilan."}
]};
MG.bustakanesh=["dig"];MG.caricoasino=["sort"];MG.viaggiocarovana=["order"];MG.pesiassur=["diff"];MG.sigillokanesh=["intruso"];MG.mappakanesh=["place"];
Object.assign(UQ,{
 bustakanesh:[`Come comincia una lettera dei mercanti di Assur?`,`«Dì a...: così parla...»`,[`«Caro amico»`,`«C'era una volta»`,`«Gentile signore»`]],
 caricoasino:[`Che cosa tornava ad Assur da Kanesh?`,`Argento e oro`,[`Stagno`,`Stoffe di Babilonia`,`Asini nuovi`]],
 viaggiocarovana:[`Come si chiamava il «sacco» degli investitori?`,`Naruqqum`,[`Karum`,`Limmum`,`Kutanum`]],
 pesiassur:[`Come si pagava a Kanesh?`,`Con argento pesato sulla bilancia`,[`Con monete d'oro`,`Con banconote`,`Con conchiglie`]],
 sigillokanesh:[`Che cosa vuol dire karum?`,`Porto, banchina dei mercanti`,[`Sacco d'oro`,`Re dell'universo`,`Tempio del dio`]],
 mappakanesh:[`Come si chiama oggi la collina di Kanesh?`,`Kültepe`,[`Tell Leilan`,`Tell Hariri`,`Giza`]]
});
