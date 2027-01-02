// ===== Fenici (città della costa, porpora, alfabeto, colonie e Cartagine, 1200 - 146 a.C. circa), ala aperta il 17/12 =====
// 5 sale da 3 livelli (verde, giallo, rosso): fenici (Le città della costa), fenici2 (Porpora e alfabeto),
// fenici3 (Navi e colonie), fenici4 (Cartagine), fenici5 (Tiro, Annibale e la fine).
// Lezioni scritte, per id dell'insegnante (le altre restano lessons:[])
const FEN_LES=()=>({hiram:HIRAM,wenamun:WENAMUN,ahiram:AHIRAM,tintora:TINTORA,cadmo:CADMO,barthelemy:BARTHELEMY,marinaio:MARINAIO,annone:ANNONE,whitaker:WHITAKER,elissa:ELISSA,magone:MAGONE,sacerdotessa:SACERDOTESSA,annibale:ANNIBALE,azemilco:AZEMILCO,polibio:POLIBIO});
const FEN_NPCS=LK=>{const T=(id,room,gx,gy,name,sub,look,f)=>Object.assign({id,room,gx,gy,name,sub,lessons:(FEN_LES()[id]||[]),look},f?{f:true}:{});
const V=(id,room,gx,gy,name,chat,look,f)=>Object.assign({id,room,gx,gy,name,chat,look},f?{f:true}:{});
const sk1="#d8a878",sk2="#c99a6a",sk3="#e2b48a",sk4="#f1c27d";
return [
 V("batnoam","fenici",9,20.2,"Guida Batnoam",["Benvenuto tra i Fenici, il popolo del mare! Cinque sale: Le città della costa, Porpora e alfabeto, Navi e colonie, Cartagine, Tiro, Annibale e la fine.","In ogni sala i tre livelli ripropongono lo stesso periodo con domande sempre più difficili: verde, giallo, rosso.","Questa storia va dalle città della costa del Libano, verso il 1200 a.C., fino alla distruzione di Cartagine nel 146 a.C. Il mio nome era quello di una regina madre di Biblo."],LK(sk1,"#111","long","dress","#7e22ce","#fde68a","none"),1),
 // sala 1 · Le città della costa
 T("hiram","fenici",6,10,"Hiram, re di Tiro","Cedri e alleanze",LK(sk2,"#111","long","tunic","#7e22ce","#facc15","crown")),
 T("wenamun","fenici",10,6,"Wenamun, inviato egizio","Un viaggio a Biblo",LK(sk2,"#111","short","tunic","#f5f5f4","#0e7490","none")),
 T("ahiram","fenici",10,14,"Ahiram, re di Biblo","Le prime lettere",LK(sk2,"#3a2a1a","long","tunic","#7c2d12","#facc15","crown")),
 // sala 2 · Porpora e alfabeto
 T("tintora","fenici2",6,10,"Tintora di porpora","Il colore dei re",LK(sk3,"#111","long","dress","#7e22ce","#f5f5f4","band"),1),
 T("cadmo","fenici2",10,6,"Cadmo, principe nel mito","Le lettere in Grecia",LK(sk2,"#111","long","tunic","#1d4ed8","#facc15","band")),
 T("barthelemy","fenici2",10,14,"Jean-Jacques Barthélemy, abate","L'alfabeto decifrato",LK(sk4,"#e7e5e4","short","toga","#1f2937","#f5f5f4","none")),
 // sala 3 · Navi e colonie
 T("marinaio","fenici3",6,10,"Marinaio di Tiro","Rotte e stelle",LK(sk2,"#111","short","tunic","#0369a1","#f5f5f4","none")),
 T("annone","fenici3",10,6,"Annone il navigatore","Il periplo dell'Africa",LK(sk2,"#111","long","tunic","#b45309","#facc15","band")),
 T("whitaker","fenici3",10,14,"Joseph Whitaker, archeologo","L'isola di Mozia",LK(sk4,"#5a3a1a","short","tunic","#334155","#f5f5f4","none")),
 // sala 4 · Cartagine
 T("elissa","fenici4",6,10,"Elissa, regina nel mito","La fondazione di Cartagine",LK(sk3,"#111","long","dress","#7e22ce","#facc15","crown"),1),
 T("magone","fenici4",10,6,"Magone, agronomo","Campi e ricchezza",LK(sk2,"#e7e5e4","long","tunic","#15803d","#f5f5f4","none")),
 T("sacerdotessa","fenici4",10,14,"Sacerdotessa di Tanit","Gli dèi di Cartagine",LK(sk3,"#111","long","dress","#f5f5f4","#7e22ce","band"),1),
 // sala 5 · Tiro, Annibale e la fine
 T("annibale","fenici5",6,10,"Annibale Barca, generale","Il nemico di Roma",LK(sk2,"#111","short","tunic","#7f1d1d","#facc15","band")),
 T("azemilco","fenici5",10,6,"Azemilco, re di Tiro","Tiro contro Alessandro",LK(sk2,"#3a2a1a","long","tunic","#7e22ce","#facc15","crown")),
 T("polibio","fenici5",10,14,"Polibio, storico","La fine di Cartagine",LK(sk4,"#e7e5e4","short","toga","#f5f5f4","#1d4ed8","none")),
 // visitatori: 3 per sala, solo curiosità
 V("vf_rania","fenici",14,6.5,"Rania, archeologa",[`Le principali città fenicie erano Tiro, Sidone, Biblo e Arwad, sulla costa dell'attuale Libano.`,`La Tiro antica era costruita su un'isola vicina alla costa.`,`«Fenici» è il nome che davano loro i Greci: loro stessi si chiamavano di solito con il nome della propria città.`],LK(sk4,"#3a2a1a","bob","dress","#7e22ce","#f5f5f4","none"),1),
 V("vf_karim","fenici",6,14,"Karim, guida",[`Il cedro del Libano era un legno pregiato che i Fenici vendevano all'Egitto e alla Mesopotamia.`,`Secondo la Bibbia, Hiram re di Tiro mandò cedri e artigiani a Salomone per il tempio di Gerusalemme.`,`Il racconto di Wenamun narra di un inviato egizio andato a Biblo a comprare legno di cedro, verso il 1080 a.C.`],LK(sk2,"#111","short","tunic","#0e7490","#e7e5e4","none")),
 V("vf_lea","fenici",2.8,10.5,"Lea, epigrafista",[`Il sarcofago di Ahiram, re di Biblo, porta una delle più antiche iscrizioni nell'alfabeto fenicio.`,`Biblo è una delle città abitate da più tempo al mondo.`,`Biblo prese il nome greco dalla parola «biblos», papiro, perché da lì passava il commercio del papiro.`],LK(sk4,"#5a3a1a","long","dress","#b45309","#f5f5f4","none"),1),
 V("vf_omar","fenici2",14,6.5,"Omar, chimico",[`La porpora di Tiro si ricavava da molluschi marini chiamati murici.`,`Per tingere poca stoffa servivano migliaia di molluschi: per questo la porpora costava moltissimo.`,`Il nome greco dei Fenici, Phoinikes, è forse legato al colore rosso porpora.`],LK(sk2,"#111","short","tunic","#7e22ce","#f5f5f4","none")),
 V("vf_greta","fenici2",6,14,"Greta, maestra",[`L'alfabeto fenicio aveva 22 lettere, tutte consonanti.`,`I Fenici scrivevano da destra a sinistra.`,`Dall'alfabeto fenicio derivano l'alfabeto greco e poi quello latino, che usiamo anche noi.`],LK(sk4,"#5a3a1a","bob","dress","#1d4ed8","#f5f5f4","none"),1),
 V("vf_pietro","fenici2",2.8,10.5,"Pietro, studente",[`Lo storico greco Erodoto racconta che fu Cadmo, venuto dalla Fenicia, a portare le lettere in Grecia.`,`Nel 1758 l'abate francese Jean-Jacques Barthélemy decifrò l'alfabeto fenicio.`,`Barthélemy usò un'iscrizione in greco e in fenicio trovata a Malta, i cippi di Melqart.`],LK(sk1,"#111","short","tunic","#15803d","#f5f5f4","none")),
 V("vf_nora","fenici3",14,6.5,"Nora, navigatrice",[`Cadice, in Spagna, fu fondata dai Fenici: il suo nome antico era Gadir.`,`I Fenici fondarono colonie a Cipro, a Malta, in Sicilia, in Sardegna e in Spagna.`,`Mozia era una colonia fenicia su una piccola isola vicino a Marsala, in Sicilia.`],LK(sk4,"#3a2a1a","long","dress","#0369a1","#f5f5f4","none"),1),
 V("vf_samir","fenici3",6,14,"Samir, marinaio",[`Le navi fenicie da carico erano larghe e panciute; i Greci le chiamavano «gauloi».`,`I marinai fenici si orientavano di notte guardando le stelle.`,`Erodoto racconta che marinai fenici, mandati dal faraone Necao, fecero il giro dell'Africa: è discusso.`],LK(sk2,"#111","short","tunic","#0e7490","#f5f5f4","none")),
 V("vf_chiara","fenici3",2.8,10.5,"Chiara, guida a Mozia",[`Il periplo di Annone racconta un viaggio cartaginese lungo la costa occidentale dell'Africa.`,`Joseph Whitaker riscoprì Mozia nel 1888 e la scavò per la prima volta nel 1906-1907.`,`Nel 1979 a Mozia fu trovata una grande statua di marmo: il Giovane di Mozia.`],LK(sk4,"#5a3a1a","bob","dress","#a16207","#f5f5f4","none"),1),
 V("vf_youssef","fenici4",14,6.5,"Youssef, archeologo",[`Secondo la tradizione, Cartagine fu fondata nell'814 a.C. da coloni venuti da Tiro.`,`Il nome Cartagine viene dal fenicio Qart-hadasht, cioè «città nuova».`,`La leggenda dice che la fondatrice fu la principessa Elissa, che i Romani chiamavano Didone.`],LK(sk2,"#111","short","tunic","#7c2d12","#e7e5e4","none")),
 V("vf_amina","fenici4",6,14,"Amina, architetta",[`Cartagine aveva due porti: uno per le navi da commercio e uno rotondo per le navi da guerra.`,`Le rovine di Cartagine si trovano vicino a Tunisi, in Tunisia.`,`Il sito di Cartagine è patrimonio dell'umanità UNESCO dal 1979.`],LK(sk4,"#3a2a1a","long","dress","#0e7490","#f5f5f4","none"),1),
 V("vf_bruno","fenici4",2.8,10.5,"Bruno, agronomo",[`Gli dèi più importanti di Cartagine erano Baal Hammon e la dea Tanit.`,`Il trattato di agricoltura del cartaginese Magone fu tradotto in latino per ordine del Senato romano.`,`Il simbolo di Tanit è una figura semplice fatta da un triangolo, una linea e un cerchio.`],LK(sk1,"#111","short","tunic","#15803d","#f5f5f4","none")),
 V("vf_lucia","fenici5",14,6.5,"Lucia, storica",[`Nel 332 a.C. Alessandro Magno conquistò Tiro dopo un assedio di circa sette mesi.`,`Per arrivare all'isola di Tiro, Alessandro fece costruire una diga nel mare.`,`Quella diga c'è ancora oggi: da allora Tiro non è più un'isola.`],LK(sk4,"#5a3a1a","long","dress","#7e22ce","#f5f5f4","none"),1),
 V("vf_matteo","fenici5",6,14,"Matteo, insegnante",[`Le guerre tra Roma e Cartagine si chiamano guerre puniche, da «Poeni», il nome latino dei Fenici.`,`Nel 218 a.C. Annibale attraversò le Alpi con il suo esercito e alcuni elefanti.`,`Nel 216 a.C. Annibale sconfisse i Romani a Canne.`],LK(sk2,"#111","short","tunic","#7f1d1d","#f5f5f4","none")),
 V("vf_irene","fenici5",2.8,10.5,"Irene, scrittrice",[`Nel 146 a.C. i Romani distrussero Cartagine.`,`Lo storico greco Polibio assistette alla caduta di Cartagine accanto al generale romano Scipione Emiliano.`,`Il sale sparso dai Romani sulle rovine di Cartagine è una leggenda nata in epoca moderna.`],LK(sk3,"#111","long","dress","#1d4ed8","#f5f5f4","none"),1)
];};
const FEN_SEQ=()=>["hiram","wenamun","ahiram","tintora","cadmo","barthelemy","marinaio","annone","whitaker","elissa","magone","sacerdotessa","annibale","azemilco","polibio"].map(id=>[id,NPCS.find(n=>n.id==id).lessons]);
const FEN_OBJS=(OBJ,OBJW)=>[
 OBJ("vetrinatiro","fenici","🔍","Vetrina di Tiro",`Chi c'entra con le città fenicie?`),
 OBJ("cedroopapiro","fenici","🗂️","Cedro o papiro?",`Che cosa veniva dalla Fenicia e che cosa dall'Egitto?`),
 OBJ("viaggiowenamun","fenici","⏳","Il viaggio di Wenamun",`Da Tebe a Biblo, e ritorno.`),
 OBJ("sarcofagoahiram","fenici","⚱️","Scavo nella necropoli di Biblo",`Che cosa c'è nella tomba del re?`),
 OBJ("portobiblo","fenici","⛵","Il porto di Biblo",`Navi, cedri e mercanti.`),
 OBJ("mappafenicia1","fenici","🗺️","Plastico della costa fenicia",`Biblo, Sidone e Tiro.`),
 OBJ("vetrinaporpora","fenici2","🔍","Vetrina della porpora",`Chi c'entra con la porpora e l'alfabeto?`),
 OBJ("mitoostoriacadmo","fenici2","🗂️","Mito o storia?",`Cadmo, il drago e le lettere vere.`),
 OBJ("viaggioalfabeto","fenici2","⏳","Il viaggio dell'alfabeto",`Dal deserto egizio fino a noi.`),
 OBJ("cippimelqart","fenici2","🏛️","Scavo a Malta",`Che cosa c'è scritto sulla colonnina?`),
 OBJ("bottegaporpora","fenici2","🐚","La bottega della porpora",`Murici, sale e fuoco.`),
 OBJ("mappaporpora1","fenici2","🗺️","Plastico di porpora e alfabeto",`Sidone, Tiro, Delfi e Malta.`),
 OBJ("vetrinamozia","fenici3","🔍","Vetrina di Mozia",`Chi c'entra con navi e colonie?`),
 OBJ("madrioecolonie","fenici3","🗂️","Città madre o colonia?",`Da Tiro a Gadir.`),
 OBJ("viaggioannone","fenici3","⏳","Il viaggio di Annone",`Da Cartagine all'isola di Kerne.`),
 OBJ("giovanemozia","fenici3","🗿","Scavo a Mozia",`Che cosa c'è tra le macerie?`),
 OBJ("navefenicia","fenici3","⛵","Una nave fenicia",`Vele, remi e testa di cavallo.`),
 OBJ("mappacolonie1","fenici3","🗺️","Plastico delle colonie",`Mozia, Gadir, Kerne e Kition.`),
 OBJ("vetrinacartagine","fenici4","🔍","Vetrina di Cartagine",`Chi c'entra con la città di Elissa?`),
 OBJ("leggendaostoriafenici","fenici4","🗂️","Leggenda o storia?",`Pelle di bue, porti e frammenti.`),
 OBJ("viaggioelissa","fenici4","⏳","La leggenda di Elissa",`Da Tiro al rogo.`),
 OBJ("segnotanit","fenici4","🪨","Scavo di una stele",`Che segno c'è sulla pietra?`),
 OBJ("portocartagine","fenici4","⚓","I porti di Cartagine",`Navi, rimesse e magazzini.`),
 OBJ("mappacartagine1","fenici4","🗺️","Plastico di Cartagine",`Tiro, Byrsa, Kerkouane e Siracusa.`),
 OBJ("vetrinapuniche","fenici5","🔍","Vetrina delle guerre puniche",`Chi c'entra con Tiro, Annibale e la fine?`),
 OBJ("romaocartagine","fenici5","🗂️","Romano o cartaginese?",`Da Scipione a Maarbale.`),
 OBJ("viaggioannibale","fenici5","⏳","Il viaggio di Annibale",`Dal giuramento all'esilio.`),
 OBJ("statereazemilco","fenici5","🪙","Scavo a Tiro",`Che cosa brilla tra le pietre?`),
 OBJ("assediotiro","fenici5","🏰","L'assedio di Tiro",`Mura, navi e una nave di fuoco.`),
 OBJ("mappaannibale1","fenici5","🗺️","Plastico delle ultime guerre",`Sagunto, Canne, Tiro e Cartagine.`)
];
const FEN_KIND={vetrinatiro:["case",2],cedroopapiro:["plinth",3],portobiblo:["case",6],viaggiowenamun:["case",5],sarcofagoahiram:["case",9],mappafenicia1:["stand",11],vetrinaporpora:["case",2],mitoostoriacadmo:["plinth",3],bottegaporpora:["case",6],viaggioalfabeto:["case",5],cippimelqart:["case",9],mappaporpora1:["stand",11],vetrinamozia:["case",2],madrioecolonie:["plinth",3],navefenicia:["case",6],viaggioannone:["case",5],giovanemozia:["case",9],mappacolonie1:["stand",11],vetrinacartagine:["case",2],leggendaostoriafenici:["plinth",3],portocartagine:["case",6],viaggioelissa:["case",5],segnotanit:["case",9],mappacartagine1:["stand",11],vetrinapuniche:["case",2],romaocartagine:["plinth",3],assediotiro:["case",6],viaggioannibale:["case",5],statereazemilco:["case",9],mappaannibale1:["stand",11]};
