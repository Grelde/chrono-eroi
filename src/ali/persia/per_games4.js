// ===== Oggetti della sala 4 dell'ala Persiani (Il fuoco e Zarathustra) =====
Object.assign(INTRUSI,{
 vetrinafuoco:{t:"Scova l'intruso: il fuoco e Zarathustra",rounds:[
  [["Barsom","Haoma","Padan","Toga"],"Barsom, haoma e padan appartengono ai riti dei magi; la toga era la veste dei Romani."],
  [["Vohu Manah","Asha Vahishta","Ameretat","Atena"],"Vohu Manah, Asha Vahishta e Ameretat sono Amesha Spenta; Atena è una dea greca."],
  [["Gatha","Yasna","Vendidad","Iliade"],"Gatha, Yasna e Vendidad fanno parte dell'Avesta; l'Iliade è il poema di Omero."],
  [["Surat","Pondicherry","Chandernagore","Siviglia"],"Surat, Pondicherry e Chandernagore sono città indiane del viaggio di Anquetil; Siviglia è in Spagna."]]}
});
SORT.beneomale={t:"Da che parte sta: bene o male?",bins:["☀️ Spenta Mainyu","🌑 Angra Mainyu"],items:[["Asha, la verità",0],["Buoni pensieri, buone parole, buone azioni",0],["Tenere pulita l'acqua dei fiumi",0],["Druj, la menzogna",1],["Invidia e rabbia",1],["Inganno e distruzione",1]]};
ORDERS.storiaavesta={t:"Metti in ordine: il viaggio dell'Avesta",items:["Zarathustra compone le Gatha","Dario invoca Ahura Mazda a Behistun","I Parsi arrivano in India","Anquetil sbarca a Pondicherry","Esce lo Zend-Avesta","Rask prova che l'avestico è una lingua vera"]};
DIGS.placcaoxus=["✨","Hai trovato una placca d'oro del Tesoro dell'Oxus! Questo tesoro di oggetti d'oro e d'argento del periodo achemenide fu trovato verso il 1877 vicino al fiume Oxus (Amu Darya), in Asia centrale, ed è oggi al British Museum di Londra. Tra gli oggetti ci sono decine di placchette d'oro con figure di uomini: alcuni tengono in mano un fascio di ramoscelli, il barsom, e hanno la bocca coperta, come i sacerdoti davanti al fuoco sacro."];
DIFFS.templofuoco={t:"Trova le differenze: il tempio del fuoco",a:["🔥","🪵","🕯️","🌿","🔥","🪵","🕯️","🌿","🔥","🪵","🕯️","🌿","🔥","🪵","🕯️","🌿"],d:[[1,"🗑️"],[4,"💡"],[10,"🎂"],[15,"🧯"]],ex:"Nel tempio del fuoco si usano fiamma viva, legna pulita, lampade a olio e ramoscelli sacri: niente rifiuti, lampadine, candeline da torta o estintori!"};
PLACES.mappazarathustra1={t:"Metti al posto giusto: il fuoco nel mondo",rounds:[
 {n:"Il mondo di Zarathustra",bg:["#ece4d0","#9a7b55"],s:[["🐫","Battriana",66,22],["🌊","Sistan",72,64],["🔥","Yazd",36,56]],d:[["🏛️",14,30]],
  f:[["⛰️","Una delle terre dove forse visse il profeta, a nord-est",0],["🏞️","L'altra ipotesi, con il lago della leggenda",1],["🏺","La città iraniana del tempio del fuoco famoso",2]],
  ex:"La Battriana è nel nord dell'Afghanistan, il Sistan al confine tra Iran e Afghanistan, Yazd nel centro dell'Iran."},
 {n:"Il viaggio di Anquetil",bg:["#e3e8d6","#6f8a5a"],s:[["🗼","Parigi",14,22],["⚓","Pondicherry",74,80],["📜","Surat",58,52]],d:[["🗻",86,20]],
  f:[["👶","Dove nacque e dove morì",0],["🇫🇷","La città francese dove sbarcò nel 1755",1],["🔥","Il porto dei Parsi dove studiò l'Avesta",2]],
  ex:"Anquetil partì da Parigi, sbarcò a Pondicherry sulla costa sud-orientale dell'India e trovò i Parsi a Surat, sulla costa occidentale."},
 {n:"I Parsi in India",bg:["#e8dccb","#7a5a3a"],s:[["🔥","Udvada",42,30],["🏙️","Mumbai",44,62],["⛵","Gujarat",30,18]],d:[["🐘",80,70]],
  f:[["🕯️","Il tempio con il fuoco Iranshah",0],["🏢","La città con la comunità parsi più grande",1],["🗺️","La regione dove arrivarono secondo la tradizione",2]],
  ex:"I Parsi arrivarono nel Gujarat; a Udvada custodiscono il fuoco Iranshah; oggi la comunità più grande vive a Mumbai."}
]};
MG.vetrinafuoco=["intruso"];MG.beneomale=["sort"];MG.storiaavesta=["order"];MG.placcaoxus=["dig"];MG.templofuoco=["diff"];MG.mappazarathustra1=["place"];
Object.assign(UQ,{
 vetrinafuoco:[`Come si chiama il panno con cui i sacerdoti si coprono la bocca davanti al fuoco?`,`Padan`,[`Barsom`,`Kusti`,`Haoma`]],
 beneomale:[`Che cosa vuol dire asha?`,`Verità e ordine giusto`,[`Menzogna e inganno`,`Il fuoco che brucia`,`L'acqua che scorre`]],
 storiaavesta:[`In che anno Anquetil-Duperron pubblicò lo Zend-Avesta?`,`1771`,[`1731`,`1805`,`1820`]],
 placcaoxus:[`Che cos'è il barsom?`,`Un fascio di ramoscelli sacri`,[`Una bevanda`,`Un panno bianco`,`Una moneta`]],
 templofuoco:[`Come si chiama il fuoco sacro di grado più alto?`,`Atash Behram`,[`Nowruz`,`Iranshah`,`Haoma`]],
 mappazarathustra1:[`Come si chiamano gli zoroastriani arrivati in India?`,`Parsi`,[`Magi`,`Medi`,`Sciti`]]
});
