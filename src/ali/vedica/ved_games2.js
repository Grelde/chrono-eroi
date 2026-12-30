// ===== Oggetti della sala 2 dell'ala India dei Veda (Re e Upanishad) =====
Object.assign(INTRUSI,{
 corteupanishad:{t:"Scova l'intruso: re e Upanishad",rounds:[
  [["Janaka","Gargi","Yajnavalkya","Ramses"],"Janaka, Gargi e Yajnavalkya discutono alla corte di Videha; Ramses era un faraone egizio."],
  [["Brahman","Atman","Akshara","Denaro"],"Brahman, atman e akshara sono idee delle Upanishad; il denaro non c'entra con la ricerca del sé."],
  [["Rigveda","Samaveda","Yajurveda","Iliade"],"Rigveda, Samaveda e Yajurveda sono tre dei quattro Veda; l'Iliade è un poema greco."],
  [["Brihadaranyaka","Chandogya","Katha","Avesta"],"Brihadaranyaka, Chandogya e Katha sono Upanishad; l'Avesta è il libro sacro dell'Iran antico."]]}
});
SORT.ritoodomanda={t:"Mondo dei riti o mondo delle Upanishad?",bins:["🔥 Riti dei Brahmana","🧘 Domande delle Upanishad"],items:[["Il grande sacrificio del cavallo",0],["La consacrazione del re",0],["Offerte esatte nel fuoco",0],["Neti neti, non questo",1],["Tu sei quello",1],["Chi è senza desideri non rinasce",1]]};
ORDERS.viaggioupanishad={t:"Metti in ordine: il viaggio delle Upanishad",items:["Si compongono gli inni del Rigveda","I Brahmana spiegano i riti","Alla corte di Janaka si discute del sé","Nel 1656 Dara Shukoh le traduce in persiano","Nel 1801-1802 esce la traduzione latina","Schopenhauer le legge e le loda"]};
DIGS.cornadoro=["🐄","Hai liberato un piccolo corno d'oro! Ricorda la gara di Janaka: mille vacche con dieci monete d'oro legate a ogni corno, in premio per il più sapiente. Yajnavalkya le fece portare via prima ancora di rispondere."];
DIFFS.scuolaforesta={t:"Trova le differenze: la scuola nella foresta",a:["🌳","🧘","🔥","🐄","🌿","📿","🌳","🧘","🔥","🐄","🌿","📿","🌳","🧘","🔥","🐄"],d:[[2,"📱"],[5,"🏰"],[9,"🪖"],[14,"🚗"]],ex:"Nelle scuole della foresta c'erano alberi, maestri seduti, il fuoco del rito, le vacche e i grani per contare le preghiere: niente telefoni, castelli, elmi o automobili."};
PLACES.mappavedica2={t:"Metti al posto giusto: re e Upanishad",rounds:[
 {n:"Da ovest a est",bg:["#e6ecd4","#94a874"],s:[["🏞️","La terra dei Kuru",22,32],["🌊","Il fiume Sadanira",50,48],["👑","Videha, regno di Janaka",78,64]],d:[["⛰️",14,80]],
  f:[["📚","Il centro dei riti del periodo vedico medio",0],["🔥","Il fiume che il fuoco di Agni attraversò",1],["🐄","La corte della gara delle mille vacche",2]],
  ex:"La terra dei Kuru era il centro dei riti; il Sadanira è il fiume attraversato dal fuoco di Videgha Mathava; a Videha regnava Janaka."},
 {n:"Chi ha detto che cosa",bg:["#f3e6d0","#c9a26a"],s:[["👩","Gargi",22,72],["🧔","Yajnavalkya",50,48],["👦","Uddalaka a Shvetaketu",78,24]],d:[["🐎",86,80]],
  f:[["🏹","Le due domande come frecce",0],["🚫","Neti neti, non questo",1],["🧂","Il sale sciolto nell'acqua",2]],
  ex:"Gargi lanciò due domande come frecce; Yajnavalkya disse neti neti; Uddalaka spiegò il «tu sei quello» con il sale nell'acqua."},
 {n:"Il viaggio dei testi",bg:["#e0e8f0","#8aa4b8"],s:[["🕌","La corte moghul",22,72],["⛪","La Francia",50,48],["🎓","La Germania",78,24]],d:[["⛵",14,14]],
  f:[["📜","Il Sirr-i-Akbar di Dara Shukoh",0],["🖋️","L'Oupnek'hat in latino",1],["💭","Schopenhauer, il lettore entusiasta",2]],
  ex:"Alla corte moghul Dara Shukoh fece tradurre le Upanishad in persiano; il francese Anquetil-Duperron le mise in latino; in Germania le lesse Schopenhauer."}
]};
MG.corteupanishad=["intruso"];MG.ritoodomanda=["sort"];MG.viaggioupanishad=["order"];MG.cornadoro=["dig"];MG.scuolaforesta=["diff"];MG.mappavedica2=["place"];
Object.assign(UQ,{
 corteupanishad:[`Di quale regno era re Janaka?`,`Videha`,[`Magadha`,`Kuru`,`Gandhara`]],
 ritoodomanda:[`Che cosa vuol dire neti neti?`,`Non questo, non questo`,[`Tu sei quello`,`Pace, pace`,`Sì, sì`]],
 viaggioupanishad:[`In quale lingua Dara Shukoh fece tradurre le Upanishad?`,`Persiano`,[`Latino`,`Greco`,`Cinese`]],
 cornadoro:[`Quante vacche mise in palio Janaka?`,`Mille`,[`Dieci`,`Cento`,`Diecimila`]],
 scuolaforesta:[`Come si chiamano i libri della foresta tra Brahmana e Upanishad?`,`Aranyaka`,[`Sutra`,`Purana`,`Shastra`]],
 mappavedica2:[`Quale fiume attraversò il fuoco di Agni portato da Videgha Mathava?`,`Sadanira`,[`Parushni`,`Indo`,`Narmada`]]
});
