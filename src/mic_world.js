// ===== Minoici e Micenei (Creta e Grecia nell'età del bronzo, 1900 - 1100 a.C. circa), ala aperta il 16/12 =====
// 5 sale da 3 livelli (verde, giallo, rosso): micenei (Creta e i palazzi minoici), micenei2 (Thera e il mare),
// micenei3 (Micene e le tombe d'oro), micenei4 (Pilo e la Lineare B), micenei5 (Troia, il crollo e la memoria).
// Lezioni scritte, per id dell'insegnante (le altre restano lessons:[])
const MIC_LES=()=>({minosse:MINOSSE,saltatrice:SALTATRICE,scribalineara:SCRIBALINEARA,pescatore:PESCATORE,keftiu:KEFTIU,marinatos:MARINATOS,agamennone:AGAMENNONE,damamicene:DAMAMICENE,schliemann:SCHLIEMANN,nestore:NESTORE,guerrierogrifone:GUERRIEROGRIFONE,ventris:VENTRIS,omero:OMERO,attarissiya:ATTARISSIYA,eroelefkandi:EROELEFKANDI});
const MIC_NPCS=LK=>{const T=(id,room,gx,gy,name,sub,look,f)=>Object.assign({id,room,gx,gy,name,sub,lessons:(MIC_LES()[id]||[]),look},f?{f:true}:{});
const V=(id,room,gx,gy,name,chat,look,f)=>Object.assign({id,room,gx,gy,name,chat,look},f?{f:true}:{});
const sk1="#d8a878",sk2="#c99a6a",sk3="#e2b48a",sk4="#f1c27d";
return [
 V("eleni","micenei",9,20.2,"Guida Eleni",["Benvenuto nell'Egeo dell'età del bronzo! Cinque sale: Creta e i palazzi minoici, Thera e il mare, Micene e le tombe d'oro, Pilo e la Lineare B, Troia, il crollo e la memoria.","In ogni sala i tre livelli ripropongono lo stesso periodo con domande sempre più difficili: verde, giallo, rosso.","Questa storia va dai primi palazzi di Creta, verso il 1900 a.C., fino alla fine dei regni micenei, dopo il 1200 a.C., e al loro ricordo nei poemi di Omero."],LK(sk1,"#111","long","dress","#be123c","#fde68a","none"),1),
 // sala 1 · Creta e i palazzi minoici
 T("minosse","micenei",6,10,"Minosse, re di Cnosso nel mito","Il re del labirinto",LK(sk2,"#111","long","tunic","#be123c","#facc15","crown")),
 T("saltatrice","micenei",10,6,"Saltatrice del toro","I giochi con il toro",LK(sk3,"#111","long","tunic","#f5f5f4","#be123c","band"),1),
 T("scribalineara","micenei",10,14,"Scriba della Lineare A","Una scrittura ancora muta",LK(sk2,"#111","long","tunic","#0e7490","#f5f5f4","none")),
 // sala 2 · Thera e il mare
 T("pescatore","micenei2",6,10,"Pescatore di Akrotiri","La città sotto la cenere",LK(sk2,"#111","short","tunic","#0369a1","#f5f5f4","none")),
 T("keftiu","micenei2",10,6,"Inviato keftiu in Egitto","I Cretesi del faraone",LK(sk2,"#111","long","tunic","#b45309","#f5f5f4","band")),
 T("marinatos","micenei2",10,14,"Spyridon Marinatos, archeologo","Lo scavo di Akrotiri",LK(sk4,"#e7e5e4","short","tunic","#57534e","#f5f5f4","none")),
 // sala 3 · Micene e le tombe d'oro
 T("agamennone","micenei3",6,10,"Agamennone, re di Micene nel mito","Il re dei re",LK(sk2,"#3a2a1a","long","tunic","#7f1d1d","#facc15","crown")),
 T("damamicene","micenei3",10,6,"La dama di Micene","Gli affreschi della cittadella",LK(sk3,"#111","long","dress","#1d4ed8","#facc15","band"),1),
 T("schliemann","micenei3",10,14,"Heinrich Schliemann, archeologo","L'oro delle tombe a fossa",LK(sk4,"#5a3a1a","short","tunic","#334155","#f5f5f4","none")),
 // sala 4 · Pilo e la Lineare B
 T("nestore","micenei4",6,10,"Nestore, re di Pilo nel mito","Il palazzo di Nestore",LK(sk2,"#f5f5f4","long","tunic","#15803d","#facc15","crown")),
 T("guerrierogrifone","micenei4",10,6,"Il guerriero del grifone","Una tomba intatta",LK(sk2,"#3a2a1a","long","tunic","#a16207","#f5f5f4","band")),
 T("ventris","micenei4",10,14,"Michael Ventris, architetto","La Lineare B decifrata",LK(sk4,"#5a3a1a","short","tunic","#1e3a8a","#f5f5f4","none")),
 // sala 5 · Troia, il crollo e la memoria
 T("omero","micenei5",6,10,"Omero, il poeta","Il ricordo di Troia",LK(sk2,"#f5f5f4","long","toga","#f5f5f4","#a16207","none")),
 T("attarissiya","micenei5",10,6,"Attarissiya, signore di Ahhiya","Gli Achei nei testi ittiti",LK(sk2,"#111","long","tunic","#7c2d12","#facc15","band")),
 T("eroelefkandi","micenei5",10,14,"L'eroe di Lefkandi","Dopo il crollo",LK(sk2,"#3a2a1a","long","tunic","#44403c","#facc15","none")),
 // visitatori: 3 per sala, solo curiosità
 V("vm_irene","micenei",14,6.5,"Irene, archeologa",[`Cnosso è il più grande palazzo minoico di Creta.`,`L'archeologo inglese Arthur Evans iniziò a scavare a Cnosso nel 1900.`,`Il nome «minoici» lo inventò Evans, prendendolo dal re Minosse del mito.`],LK(sk4,"#5a3a1a","bob","dress","#be123c","#f5f5f4","none"),1),
 V("vm_nikos","micenei",6,14,"Nikos, guida",[`A Creta c'erano altri palazzi oltre a Cnosso: Festo, Malia e Zakros.`,`Il disco di Festo è un disco di argilla con segni stampati, trovato nel 1908.`,`Nessuno è ancora riuscito a leggere con sicurezza il disco di Festo.`],LK(sk2,"#111","short","tunic","#0e7490","#e7e5e4","none")),
 V("vm_paola","micenei",2.8,10.5,"Paola, storica delle religioni",[`Le «corna di consacrazione» erano un simbolo sacro dei Minoici.`,`L'ascia a doppia lama, la labrys, era un altro simbolo sacro di Creta.`,`Secondo il mito, nel labirinto di Cnosso era chiuso il Minotauro.`],LK(sk4,"#3a2a1a","long","dress","#7c3aed","#f5f5f4","none"),1),
 V("vm_dimitri","micenei2",14,6.5,"Dimitri, vulcanologo",[`Akrotiri, sull'isola di Thera (oggi Santorini), fu sepolta da una grande eruzione nell'età del bronzo.`,`Ad Akrotiri non si sono trovati corpi di vittime: forse gli abitanti fuggirono in tempo.`,`La data dell'eruzione è discussa: molti studiosi propongono il XVII secolo a.C.`],LK(sk2,"#111","short","tunic","#44403c","#f5f5f4","none")),
 V("vm_ester","micenei2",6,14,"Ester, egittologa",[`In alcune tombe egizie stranieri chiamati Keftiu portano doni al faraone.`,`Molti studiosi pensano che Keftiu fosse il nome egizio di Creta.`,`Gli scavi di Akrotiri iniziarono nel 1967.`],LK(sk4,"#5a3a1a","long","dress","#b45309","#f5f5f4","none"),1),
 V("vm_luca","micenei2",2.8,10.5,"Luca, studente",[`Lo storico greco Tucidide scrive che Minosse fu il primo a dominare il mare con una flotta.`,`Gli affreschi di Akrotiri mostrano pescatori, navi, scimmie e rondini.`,`I Minoici commerciavano con l'Egitto, Cipro e le città della costa siriana.`],LK(sk1,"#111","short","tunic","#0369a1","#f5f5f4","none")),
 V("vm_sara","micenei3",14,6.5,"Sara, architetta",[`La Porta dei Leoni era l'ingresso principale della cittadella di Micene.`,`Le mura di Micene sono dette «ciclopiche»: i Greci pensavano che le avessero alzate i Ciclopi.`,`Il Tesoro di Atreo è una grande tomba a tholos, cioè con una cupola di pietra.`],LK(sk4,"#3a2a1a","bob","dress","#be123c","#f5f5f4","none"),1),
 V("vm_giorgio","micenei3",6,14,"Giorgio, restauratore",[`Nel 1876 Heinrich Schliemann scavò le tombe a fossa di Micene.`,`La maschera d'oro detta «di Agamennone» è più antica dell'epoca in cui il mito colloca la guerra di Troia.`,`La maschera è oggi al Museo archeologico nazionale di Atene.`],LK(sk2,"#111","short","tunic","#a16207","#e7e5e4","none")),
 V("vm_elena","micenei3",2.8,10.5,"Elena, linguista",[`I Micenei parlavano una forma antica di greco.`,`Micene sorge nell'Argolide, nel Peloponneso.`,`Un secondo circolo di tombe, il Circolo B, fu scoperto nel 1951.`],LK(sk4,"#5a3a1a","long","dress","#1d4ed8","#f5f5f4","none"),1),
 V("vm_marta","micenei4",14,6.5,"Marta, archeologa",[`Il palazzo di Pilo fu scoperto nel 1939 dall'archeologo americano Carl Blegen.`,`A Pilo si sono trovate più di mille tavolette in Lineare B.`,`Le tavolette di argilla si conservarono perché l'incendio che distrusse il palazzo le cosse.`],LK(sk4,"#3a2a1a","bob","dress","#15803d","#f5f5f4","none"),1),
 V("vm_paolo","micenei4",6,14,"Paolo, filologo",[`Nel 1952 Michael Ventris dimostrò che la Lineare B scriveva il greco.`,`Ventris lavorò poi con il filologo John Chadwick.`,`Nelle tavolette in Lineare B compaiono già dèi come Zeus, Era e Poseidone.`],LK(sk2,"#111","short","tunic","#1e3a8a","#f5f5f4","none")),
 V("vm_rita","micenei4",2.8,10.5,"Rita, curatrice",[`La tomba del «guerriero del grifone» fu scoperta vicino a Pilo nel 2015.`,`Nelle tavolette il re miceneo è chiamato wanax.`,`Nel palazzo di Pilo c'è ancora una vasca da bagno in terracotta.`],LK(sk4,"#5a3a1a","long","dress","#a16207","#f5f5f4","none"),1),
 V("vm_tommaso","micenei5",14,6.5,"Tommaso, archeologo",[`Gli studiosi identificano Troia con la collina di Hisarlik, in Turchia.`,`Schliemann iniziò a scavare a Hisarlik all'inizio degli anni Settanta dell'Ottocento.`,`Nei testi ittiti compare un paese chiamato Ahhiyawa, che molti studiosi collegano agli Achei.`],LK(sk2,"#111","short","tunic","#7c2d12","#e7e5e4","none")),
 V("vm_nadia","micenei5",6,14,"Nadia, storica",[`Verso il 1200 a.C. molti palazzi micenei furono distrutti o abbandonati.`,`Le cause del crollo sono discusse: guerre, terremoti, siccità, crisi dei commerci.`,`Dopo il crollo dei palazzi la Lineare B smise di essere usata.`],LK(sk4,"#3a2a1a","long","dress","#44403c","#f5f5f4","none"),1),
 V("vm_franco","micenei5",2.8,10.5,"Franco, insegnante",[`A Lefkandi, sull'isola di Eubea, fu trovato un grande edificio del X secolo a.C.`,`L'Iliade e l'Odissea furono messe per iscritto secoli dopo i fatti che raccontano.`,`L'alfabeto greco nacque dall'alfabeto dei Fenici.`],LK(sk1,"#111","short","tunic","#0e7490","#f5f5f4","none"))
];};
const MIC_SEQ=()=>["minosse","saltatrice","scribalineara","pescatore","keftiu","marinatos","agamennone","damamicene","schliemann","nestore","guerrierogrifone","ventris","omero","attarissiya","eroelefkandi"].map(id=>[id,NPCS.find(n=>n.id==id).lessons]);
const MIC_OBJS=(OBJ,OBJW)=>[
 OBJ("vetrinacnosso","micenei","🔍","Vetrina di Cnosso",`Chi c'entra con la Creta minoica?`),
 OBJ("mitoostoriacreta","micenei","🗂️","Mito o storia?",`Minosse e il palazzo vero.`),
 OBJ("storiacnosso","micenei","⏳","Novemila anni di Cnosso",`Dalle prime case agli scavi di Evans.`),
 OBJ("discofesto","micenei","💿","Scavo di un disco d'argilla",`Che cosa c'è sulla spirale?`),
 OBJ("saltotoro","micenei","🐂","L'affresco del toro",`Tori, saltatori e fiori.`),
 OBJ("mappacreta1","micenei","🗺️","Plastico di Creta",`Cnosso, Festo e Zakros.`),
 OBJ("vetrinathera","micenei2","🔍","Vetrina di Thera",`Chi c'entra con l'isola del vulcano?`),
 OBJ("theraoegitto","micenei2","🗂️","Akrotiri o Egitto?",`Affreschi e tombe dipinte.`),
 OBJ("eruzionethera","micenei2","⏳","Il giorno del vulcano",`Dai terremoti alla caldera.`),
 OBJ("stambeccooro","micenei2","🐐","Scavo nella pomice",`Un tesoro dimenticato?`),
 OBJ("affreschiakrotiri","micenei2","🐒","Le pareti dipinte",`Scimmie, fiori e navi.`),
 OBJ("mappathera1","micenei2","🗺️","Plastico di Thera",`Akrotiri, Creta e l'Egitto.`),
 OBJ("vetrinamicene","micenei3","🔍","Vetrina di Micene",`Chi c'entra con la città dei leoni?`),
 OBJ("mitoostoriamicene","micenei3","🗂️","Mito o storia?",`Atridi, Ciclopi e archeologi.`),
 OBJ("vitaschliemann","micenei3","⏳","La vita di Schliemann",`Dal naufragio alle tombe d'oro.`),
 OBJ("mascheraoro","micenei3","🎭","Scavo nel Circolo A",`Di chi è quel volto d'oro?`),
 OBJ("portaleoni","micenei3","🦁","La Porta dei Leoni",`Leoni, colonne e massi.`),
 OBJ("mappamicene1","micenei3","🗺️","Plastico dell'Argolide",`Micene, Tirinto e Argo.`),
 OBJ("vetrinapilo","micenei4","🔍","Vetrina di Pilo",`Chi c'entra con il palazzo di Nestore?`),
 OBJ("parolelineareb","micenei4","🗂️","Parole in Lineare B",`Persone o cose?`),
 OBJ("decifrazione","micenei4","⏳","Cinquant'anni per leggere",`Da Evans alla tavoletta dei tripodi.`),
 OBJ("agatapilo","micenei4","💎","Scavo nella tomba del grifone",`Una perla qualunque?`),
 OBJ("archiviopilo","micenei4","📜","L'archivio del palazzo",`Pecore, vasi e cavalli.`),
 OBJ("mappapilo1","micenei4","🗺️","Plastico della Messenia",`Pilo, Cnosso e la strada di Ventris.`),
 OBJ("vetrinatroia","micenei5","🔍","Vetrina di Troia",`Chi c'entra con la collina di Hisarlik?`),
 OBJ("omeroottiti","micenei5","📜","Omero o gli Ittiti?",`Poemi o tavolette?`),
 OBJ("crolloetabronzo","micenei5","⏳","Dai carri al centauro",`Cinque secoli in ordine.`),
 OBJ("centaurolefkandi","micenei5","🐎","Scavo nel cimitero di Toumba",`Una testa qui, un corpo là.`),
 OBJ("popolidelmare","micenei5","⛵","I rilievi di Medinet Habu",`Navi a testa d'uccello.`),
 OBJ("mappatroia1","micenei5","🗺️","Plastico dell'Egeo",`Troia, il crollo e Lefkandi.`)
];
const MIC_KIND={vetrinacnosso:["case",2],mitoostoriacreta:["plinth",3],saltotoro:["case",6],storiacnosso:["case",5],discofesto:["case",9],mappacreta1:["stand",11],vetrinathera:["case",2],theraoegitto:["plinth",3],affreschiakrotiri:["case",6],eruzionethera:["case",5],stambeccooro:["case",9],mappathera1:["stand",11],vetrinamicene:["case",2],mitoostoriamicene:["plinth",3],portaleoni:["case",6],vitaschliemann:["case",5],mascheraoro:["case",9],mappamicene1:["stand",11],vetrinapilo:["case",2],parolelineareb:["plinth",3],archiviopilo:["case",6],decifrazione:["case",5],agatapilo:["case",9],mappapilo1:["stand",11],vetrinatroia:["case",2],omeroottiti:["plinth",3],popolidelmare:["case",6],crolloetabronzo:["case",5],centaurolefkandi:["case",9],mappatroia1:["stand",11]};
