// ===== Sciti e popoli delle steppe (IX - I secolo a.C. circa), ala aperta il 20/12 =====
// 5 sale da 3 livelli (verde, giallo, rosso): sciti (Cavalieri della steppa), sciti2 (Oro e kurgan),
// sciti3 (Pazyryk e l'Altai), sciti4 (Greci e Sciti sul Mar Nero), sciti5 (Sarmati, donne guerriere e la fine).
// Fonte antica principale: Erodoto, Storie, libro IV. Gli Sciti non scrivevano: tutto ciò che sappiamo viene da Greci, Persiani, Assiri e dagli scavi.
// Lezioni scritte, per id dell'insegnante (le altre restano lessons:[])
const SCI_LES=()=>({cavaliere:SCI_CAVALIERE,idantirso:SCI_IDANTIRSO,rostovtzeff:SCI_ROSTOVTZEFF,orafo:SCI_ORAFO,ateas:SCI_ATEAS,mozolevskij:SCI_MOZOLEVSKIJ,cavallaio:SCI_CAVALLAIO,ukok:SCI_UKOK,rudenko:SCI_RUDENKO,mercante:SCI_MERCANTE,erodoto:SCI_ERODOTO,minns:SCI_MINNS,guerriera:SCI_GUERRIERA,scilur:SCI_SCILUR,davis:SCI_DAVIS});
const SCI_NPCS=LK=>{const T=(id,room,gx,gy,name,sub,look,f)=>Object.assign({id,room,gx,gy,name,sub,lessons:(SCI_LES()[id]||[]),look},f?{f:true}:{});
const V=(id,room,gx,gy,name,chat,look,f)=>Object.assign({id,room,gx,gy,name,chat,look},f?{f:true}:{});
const sk1="#e2b48a",sk2="#d8a878",sk3="#f1c27d",sk4="#c99a6a";
return [
 V("kamila","sciti",9,20.2,"Guida Kamila",["Benvenuto tra gli Sciti! Cinque sale: Cavalieri della steppa, Oro e kurgan, Pazyryk e l'Altai, Greci e Sciti sul Mar Nero, Sarmati, donne guerriere e la fine.","In ogni sala i tre livelli ripropongono lo stesso periodo con domande sempre più difficili: verde, giallo, rosso.","Gli Sciti non scrivevano la loro storia: la conosciamo dai racconti dei Greci e dei Persiani e, soprattutto, dalle tombe che gli archeologi hanno scavato."],LK(sk1,"#2a1a0a","long","dress","#a16207","#facc15","none"),1),
 // sala 1 · Cavalieri della steppa
 T("cavaliere","sciti",6,10,"Giovane cavaliere scita","Vivere a cavallo",LK(sk4,"#2a1a0a","short","tunic","#a16207","#78350f","none")),
 T("idantirso","sciti",10,6,"Idantirso, re degli Sciti","Contro il re Dario",LK(sk2,"#3a2a1a","long","tunic","#7c2d12","#facc15","crown")),
 T("rostovtzeff","sciti",10,14,"Michail Rostovtzeff, storico","Greci e Iranici nella Russia del sud",LK(sk3,"#9ca3af","bald","tunic","#334155","#f5f5f4","none")),
 // sala 2 · Oro e kurgan
 T("orafo","sciti2",6,10,"Orafo greco del Bosforo","Gioielli per i re delle steppe",LK(sk3,"#3a2a1a","short","tunic","#b45309","#facc15","none")),
 T("ateas","sciti2",10,6,"Ateas, re degli Sciti","Il re vecchio e Filippo di Macedonia",LK(sk2,"#e7e5e4","long","tunic","#92400e","#facc15","crown")),
 T("mozolevskij","sciti2",10,14,"Boris Mozolevskij, archeologo","La Tolstaja Mogila",LK(sk3,"#5a3a1a","short","tunic","#1f2937","#f5f5f4","none")),
 // sala 3 · Pazyryk e l'Altai
 T("cavallaio","sciti3",6,10,"Cavallaio dell'Altai","Cavalli e feltri nel gelo",LK(sk4,"#111","short","tunic","#0e7490","#f5f5f4","none")),
 T("ukok","sciti3",10,6,"Principessa di Ukok","La donna dei tatuaggi",LK(sk1,"#2a1a0a","long","dress","#7c3aed","#facc15","band"),1),
 T("rudenko","sciti3",10,14,"Sergej Rudenko, archeologo","Gli scavi di Pazyryk",LK(sk3,"#9ca3af","short","tunic","#334155","#f5f5f4","none")),
 // sala 4 · Greci e Sciti sul Mar Nero
 T("mercante","sciti4",6,10,"Mercante di grano di Olbia","Grano, vino e schiavi",LK(sk3,"#5a3a1a","short","tunic","#1d6f5a","#f5f5f4","none")),
 T("erodoto","sciti4",10,6,"Erodoto, storico","Il viaggio nella Scizia",LK(sk3,"#cccccc","short","toga","#f5f5f4","#1d4ed8","none")),
 T("minns","sciti4",10,14,"Ellis Minns, studioso","Sciti e Greci, 1913",LK(sk3,"#9ca3af","short","tunic","#1f2937","#f5f5f4","none")),
 // sala 5 · Sarmati, donne guerriere e la fine
 T("guerriera","sciti5",6,10,"Guerriera sarmata","Arco e cavallo al femminile",LK(sk1,"#2a1a0a","long","dress","#9f1239","#facc15","band"),1),
 T("scilur","sciti5",10,6,"Scilur, re di Crimea","Il fascio di frecce",LK(sk2,"#e7e5e4","long","tunic","#7c2d12","#facc15","crown")),
 T("davis","sciti5",10,14,"Jeannine Davis-Kimball, archeologa","Le tombe di Pokrovka",LK(sk1,"#9ca3af","bob","dress","#0f766e","#f5f5f4","none"),1),
 // visitatori: 3 per sala, solo curiosità
 V("vs_arman","sciti",14,6.5,"Arman, allevatore",[`Gli antichi Sciti vivevano a cavallo: pascolavano mandrie di cavalli, pecore e buoi e si spostavano da un pascolo all'altro.`,`Le loro case erano carri coperti di feltro, trainati da buoi.`,`Erodoto racconta che bevevano il latte di giumenta.`],LK(sk4,"#111","short","tunic","#a16207","#f5f5f4","none")),
 V("vs_dana","sciti",6,14,"Dana, guida di steppa",[`La steppa è una pianura immensa, senza alberi, che va dall'Ucraina fino alla Mongolia.`,`Per migliaia di anni i popoli nomadi l'hanno attraversata a cavallo.`,`Gli Sciti erano di lingua iranica, parenti lontani dei Persiani.`],LK(sk1,"#2a1a0a","long","dress","#15803d","#f5f5f4","none"),1),
 V("vs_ivan","sciti",2.8,10.5,"Ivan, studente",[`Gli antichi Sciti non avevano scrittura: sono i Greci, gli Assiri e i Persiani a parlare di loro.`,`Gli Assiri li chiamavano Ishkuzai e i Persiani Saka.`,`Gli archeologi scavano le loro tombe, i kurgan, grandi tumuli di terra.`],LK(sk3,"#5a3a1a","short","tunic","#1d4ed8","#f5f5f4","none")),
 V("vs_lena","sciti2",14,6.5,"Lena, orafa",[`Gli Sciti amavano l'oro: lo mettevano su vestiti, armi e finimenti dei cavalli.`,`Il loro stile preferito è detto «stile animale»: cervi, felini e rapaci scolpiti o fusi in forme che si piegano e si intrecciano.`,`Molti gioielli furono fatti da artigiani greci della costa del Mar Nero.`],LK(sk1,"#5a3a1a","bob","dress","#b45309","#f5f5f4","none"),1),
 V("vs_taras","sciti2",6,14,"Taras, custode di museo",[`Un kurgan è un tumulo di terra sopra una tomba: alcuni sono alti più di venti metri.`,`Nelle tombe dei capi sciti si seppellivano cavalli, armi, coppe d'oro e talvolta anche servitori.`,`Molte tombe furono saccheggiate nei secoli, ma alcune sono arrivate intatte fino a noi.`],LK(sk2,"#111","short","tunic","#78350f","#f5f5f4","none")),
 V("vs_olga","sciti2",2.8,10.5,"Olga, restauratrice",[`Il pettorale d'oro della Tolstaja Mogila pesa più di un chilo.`,`Fu trovato nel 1971 in un kurgan in Ucraina e oggi si conserva a Kiev.`,`Mostra scene di vita dei pastori e animali che si azzuffano: un piccolo racconto fatto d'oro.`],LK(sk1,"#2a1a0a","long","dress","#7e22ce","#f5f5f4","none"),1),
 V("vs_aigul","sciti3",14,6.5,"Aigul, esploratrice dell'Altai",[`Le montagne dell'Altai si trovano tra Russia, Kazakistan, Mongolia e Cina.`,`Lì, nel terreno ghiacciato, si sono conservate cose che altrove scompaiono: stoffe, legno, cuoio e perfino la pelle.`,`Le tombe di Pazyryk risalgono a circa 2.500 anni fa.`],LK(sk1,"#111","long","dress","#0e7490","#f5f5f4","none"),1),
 V("vs_boris","sciti3",6,14,"Boris, restauratore",[`A Pazyryk fu trovato il tappeto a nodi più antico che si conosca.`,`Oggi si conserva all'Ermitage di San Pietroburgo.`,`Nelle tombe c'erano anche selle, feltri colorati e cavalli con maschere di cervo.`],LK(sk3,"#9ca3af","bald","tunic","#334155","#f5f5f4","none")),
 V("vs_nadia","sciti3",2.8,10.5,"Nadia, antropologa",[`Sul corpo di alcune persone sepolte a Pazyryk sono rimasti dei tatuaggi: animali fantastici, cervi e felini.`,`Erano un segno di posizione sociale, ma non conosciamo il loro significato preciso.`,`Erodoto racconta che gli Sciti facevano bagni di vapore con i semi di canapa; a Pazyryk sono stati trovati i recipienti per farlo.`],LK(sk1,"#5a3a1a","bob","dress","#7c3aed","#f5f5f4","none"),1),
 V("vs_pavlo","sciti4",14,6.5,"Pavlo, capitano di nave",[`Sulla costa nord del Mar Nero i Greci fondarono città come Olbia, Chersoneso e Pantikapaion.`,`Da quelle città partivano navi cariche di grano per Atene.`,`Grano, pesce salato, pelli e schiavi arrivavano dalle steppe; in cambio gli Sciti ricevevano vino, olio e oggetti d'argento.`],LK(sk4,"#111","short","tunic","#1d6f5a","#f5f5f4","none")),
 V("vs_sofia","sciti4",6,14,"Sofia, studiosa di greco",[`Nel libro quarto delle sue Storie, Erodoto racconta usi e leggende degli Sciti.`,`Alcune cose che scrive sono state confermate dagli scavi, altre no.`,`Per questo gli storici leggono Erodoto con attenzione: raccoglie racconti, ma non è sempre sicuro che siano veri.`],LK(sk1,"#2a1a0a","long","dress","#1d4ed8","#f5f5f4","none"),1),
 V("vs_gleb","sciti4",2.8,10.5,"Gleb, arciere",[`Ad Atene la polizia della città era fatta da arcieri sciti, comprati come schiavi dallo Stato.`,`Si chiamavano «toxotai» e portavano arco e faretra.`,`Erano pochi, qualche centinaio, ma tutti ad Atene li conoscevano.`],LK(sk3,"#111","short","tunic","#a16207","#f5f5f4","none")),
 V("vs_zara","sciti5",14,6.5,"Zara, archeologa",[`I Sarmati erano popoli iranici delle steppe, parenti degli Sciti, che a poco a poco presero il loro posto a nord del Mar Nero.`,`Erodoto racconta che i Sauromati, collegati ai Sarmati, discendevano dall'unione tra Sciti e Amazzoni.`,`Era una leggenda, ma nelle tombe sarmate sono davvero state trovate donne sepolte con armi.`],LK(sk1,"#2a1a0a","long","dress","#9f1239","#f5f5f4","none"),1),
 V("vs_mikhail","sciti5",6,14,"Mikhail, storico",[`Nel 513 a.C. circa il re persiano Dario attraversò il Danubio per attaccare gli Sciti, ma non riuscì a prenderli: si ritiravano e lasciavano la terra bruciata.`,`Nel IV secolo a.C. gli Sciti avevano un regno forte, con re come Ateas.`,`Dal III secolo a.C. gli Sciti persero potere e rimasero soprattutto in Crimea.`],LK(sk3,"#5a3a1a","short","tunic","#7c2d12","#f5f5f4","none")),
 V("vs_tanya","sciti5",2.8,10.5,"Tanya, appassionata di cavalli",[`Il cavallo è il vero protagonista della storia degli Sciti: senza il cavallo da sella non avrebbero potuto vivere nelle steppe.`,`Oggi in Asia centrale vivono ancora popoli di allevatori a cavallo.`,`Le stesse parole «Scizia» e «Sarmazia» hanno dato nome a regioni intere dell'Europa orientale.`],LK(sk1,"#111","bob","dress","#0f766e","#f5f5f4","none"),1)
];};
const SCI_SEQ=()=>["cavaliere","idantirso","rostovtzeff","orafo","ateas","mozolevskij","cavallaio","ukok","rudenko","mercante","erodoto","minns","guerriera","scilur","davis"].map(id=>[id,NPCS.find(n=>n.id==id).lessons]);
const SCI_OBJS=(OBJ,OBJW)=>[
 OBJ("vetrinacavalieri","sciti","🔍","Vetrina dei cavalieri",`Chi c'entra con la steppa?`),
 OBJ("scitiogreci","sciti","🗂️","Sciti o Greci?",`Due modi di vivere, vicini di casa.`),
 OBJ("carrocasa","sciti","🛖","Il campo del cavaliere",`Carri, cavalli e buoi.`),
 OBJ("campagnadario","sciti","⏳","La campagna di Dario",`Dal Bosforo al Danubio e ritorno.`),
 OBJ("scavokuloba","sciti","🥇","Scavo a Kul-Oba",`Che cosa luccica nel kurgan?`),
 OBJ("mappascizia1","sciti","🗺️","Plastico della Scizia",`Fiumi, ponti e musei.`),
 OBJ("vetrinaoro","sciti2","🔍","Vetrina dell'oro",`Chi c'entra con i kurgan?`),
 OBJ("grecoscita","sciti2","🗂️","Tecnica greca o gusto scita?",`Due mondi in un gioiello.`),
 OBJ("bottegaorafo","sciti2","🔥","La bottega dell'orafo",`Forno, martello e oro.`),
 OBJ("filippoateas","sciti2","⏳","Ateas e Filippo",`Dagli Istriani alla Dobrugia.`),
 OBJ("scavotovsta","sciti2","🥇","Scavo a Tovsta Mohyla",`Che cosa luccica nel kurgan?`),
 OBJ("mappaoro1","sciti2","🗺️","Plastico dell'oro scita",`Città, kurgan e guerra.`),
 OBJ("vetrinapazyryk","sciti3","🔍","Vetrina dell'Altai",`Chi c'entra con il ghiaccio?`),
 OBJ("feltrovestiti","sciti3","🗂️","Lana o seta?",`Che cosa indossava la Principessa.`),
 OBJ("bottegafeltro","sciti3","🧶","La tenda di feltro",`Cavalli, lana e fuoco.`),
 OBJ("scavoghiaccio","sciti3","⏳","Scavo nel ghiaccio",`Piano piano, senza rompere nulla.`),
 OBJ("scavoukok","sciti3","🥇","Scavo a Ukok",`Che cosa si nasconde nel ghiaccio?`),
 OBJ("mappaaltai","sciti3","🗺️","Plastico dell'Altai",`Monti, valli e confini.`),
 OBJ("vetrinamarnero","sciti4","🔍","Vetrina del Mar Nero",`Chi c'entra con le colonie?`),
 OBJ("mercatoolbia","sciti4","🗂️","Il mercato di Olbia",`Che cosa parte, che cosa arriva.`),
 OBJ("bottegaolbia","sciti4","⚓","Il porto di Olbia",`Ancore, anfore e grano.`),
 OBJ("storiaolbia","sciti4","⏳","La storia di Olbia",`Da Berezan ai Goti.`),
 OBJ("scavoolbia","sciti4","🥇","Scavo a Olbia",`Che cosa c'è sotto l'agorà?`),
 OBJ("mappamarnero","sciti4","🗺️","Plastico del Mar Nero",`Città, fiumi e stretti.`),
 OBJ("vetrinasarmati","sciti5","🔍","Vetrina dei Sarmati",`Chi c'entra con le donne guerriere?`),
 OBJ("armisarmati","sciti5","🗂️","Arma o ornamento?",`Che cosa c'è in una tomba.`),
 OBJ("tendasarmati","sciti5","🐎","Il campo dei Sarmati",`Cavalli, archi e latte.`),
 OBJ("fineSciti","sciti5","⏳","Gli ultimi Sciti",`Da Scilur ai Goti.`),
 OBJ("scavopokrovka","sciti5","🥇","Scavo a Pokrovka",`Che cosa c'è nella tomba?`),
 OBJ("mappasarmati","sciti5","🗺️","Plastico delle steppe",`Tribù, città e fiumi.`)
];
const SCI_KIND={vetrinacavalieri:["case",2],scitiogreci:["plinth",3],carrocasa:["case",6],campagnadario:["case",5],scavokuloba:["case",9],mappascizia1:["stand",11],vetrinaoro:["case",2],grecoscita:["plinth",3],bottegaorafo:["case",6],filippoateas:["case",5],scavotovsta:["case",9],mappaoro1:["stand",11],vetrinapazyryk:["case",2],feltrovestiti:["plinth",3],bottegafeltro:["case",6],scavoghiaccio:["case",5],scavoukok:["case",9],mappaaltai:["stand",11],vetrinamarnero:["case",2],mercatoolbia:["plinth",3],bottegaolbia:["case",6],storiaolbia:["case",5],scavoolbia:["case",9],mappamarnero:["stand",11],vetrinasarmati:["case",2],armisarmati:["plinth",3],tendasarmati:["case",6],fineSciti:["case",5],scavopokrovka:["case",9],mappasarmati:["stand",11]};
