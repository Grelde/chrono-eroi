// ===== Oggetti della sala 5 di Roma (la tarda antichità) =====
Object.assign(INTRUSI,{
 ferri:{t:"Scova l'intruso: la medicina romana",rounds:[
  [["Bisturi","Pinze","Sonda","Siringa di plastica"],"La siringa di plastica è un'invenzione del Novecento: bisturi, pinze e sonde erano tra i ferri trovati nella Domus del Chirurgo di Rimini."],
  [["Sangue","Bile gialla","Bile nera","Vitamina C"],"Le vitamine furono scoperte solo nel Novecento: sangue, bile gialla, bile nera e flegma erano i quattro umori di Ippocrate e Galeno."],
  [["Galeno","Celso","Dioscoride","Annibale"],"Annibale era un generale cartaginese: Galeno, Celso e Dioscoride scrissero di medicina, chirurgia ed erbe."],
  [["Valetudinarium","Isola Tiberina","Pergamo","Cartagine"],"Cartagine non c'entra: a Pergamo Galeno curava i gladiatori, sull'isola Tiberina c'era il tempio di Esculapio, nei forti c'era il valetudinarium."]]},
 solido:{t:"Scova l'intruso: gli imperatori della tarda antichità",rounds:[
  [["Diocleziano","Massimiano","Galerio","Augusto"],"Augusto fu il primo imperatore, tre secoli prima: Diocleziano, Massimiano e Galerio facevano parte della tetrarchia."],
  [["Ponte Milvio","Editto di Milano","Concilio di Nicea","Battaglia di Zama"],"Zama è la vittoria di Scipione su Annibale (202 a.C.): le altre tre sono legate a Costantino (312, 313, 325 d.C.)."],
  [["Alarico","Attila","Odoacre","Spartaco"],"Spartaco era un gladiatore ribelle del I secolo a.C.: Alarico, Attila e Odoacre sono capi di popoli che arrivarono in Italia nel V secolo d.C."],
  [["Costantinopoli","Ravenna","Milano","Pompei"],"Pompei fu distrutta nel 79 d.C.: Costantinopoli, Ravenna e Milano furono capitali o residenze imperiali nella tarda antichità."]]}
});
DIFFS.pesce={t:"Trova le differenze: un mosaico paleocristiano",a:["🐟","🍞","🐟","🕊️","🌿","🍇","🌿","🐑","⚓","🌊","⚓","🌿","🕊️","🍞","🐟","🌿"],d:[[3,"🦅"],[7,"🐐"],[9,"🔥"],[13,"🧀"]],ex:"I primi cristiani usavano simboli come il pesce (ichthýs), l'ancora, la colomba, il pane e l'agnello, che troviamo nelle catacombe e nei mosaici delle prime chiese."};
PLACES.plastico5={t:"Metti al posto giusto: la tarda antichità",rounds:[
 {n:"Un forte delle legioni",bg:["#dfeaf3","#d9c8a4"],s:[["⚕️","Valetudinarium",18,58],["🧱","Torre",50,34],["🌾","Horreum",82,58]],d:[["🚩",36,14],["🌲",4,30],["🌲",96,30],["🛡️",66,84]],
  f:[["🩺","Il medico militare",0],["🏹","La sentinella",1],["🧺","Chi porta le scorte di grano",2]],
  ex:"Il medico curava i soldati malati nel valetudinarium, il primo ospedale; la sentinella sorvegliava dalla torre; il grano era conservato nell'horreum, il magazzino."},
 {n:"Una basilica cristiana",bg:["#f2ead8","#d8c3a0"],s:[["🚪","Nartece (ingresso)",16,62],["🕯️","Navata",50,62],["🪑","Abside (in fondo)",84,40]],d:[["🌿",4,26],["🕊️",50,14],["🌿",96,84],["✝️",70,16]],
  f:[["🧑‍🦳","Il vescovo",2],["🙏","I fedeli battezzati",1],["📖","I catecumeni",0]],
  ex:"Il vescovo sedeva nell'abside, in fondo alla chiesa; i fedeli stavano nella navata; i catecumeni, che si preparavano al battesimo, restavano nel nartece all'ingresso."},
 {n:"Le capitali dell'Impero",bg:["#d8ecf8","#c9d9a8"],s:[["svg:temple","Spalato",34,40],["🌊","Ravenna",14,72],["⚓","Costantinopoli",84,56]],d:[["⛵",56,80],["🏔️",54,26],["🐬",70,88]],
  f:[["👑","Diocleziano in pensione",0],["🛡️","Onorio che sfugge ai Goti",1],["✝️","Costantino che fonda la nuova Roma",2]],
  ex:"Diocleziano abdicò e si ritirò nel suo palazzo di Spalato; Onorio nel 402 spostò la capitale d'Occidente a Ravenna, protetta dalle paludi; Costantino inaugurò Costantinopoli nel 330."}
]};
ORDERS.mura={t:"Dal più antico al più recente",items:["Aureliano costruisce le mura di Roma","Diocleziano crea la tetrarchia","Costantino vince a Ponte Milvio","I Goti vincono ad Adrianopoli","Alarico saccheggia Roma","Odoacre depone Romolo Augustolo"]};
MG.ferri=["intruso"];MG.solido=["intruso"];MG.pesce=["diff"];MG.plastico5=["place"];MG.mura=["order"];
Object.assign(UQ,{
 ferri:[`Quanti strumenti medici sono stati trovati nella Domus del Chirurgo di Rimini?`,`Circa centocinquanta`,[`Due o tre`,`Circa dieci`,`Più di diecimila`]],
 solido:[`Per quanto tempo il solido d'oro di Costantino rimase stabile?`,`Circa settecento anni`,[`Pochi mesi`,`Dieci anni`,`Fino a oggi`]],
 pesce:[`Perché i primi cristiani usavano il simbolo del pesce?`,`Le lettere di «ichthýs» erano le iniziali di «Gesù Cristo, Figlio di Dio, Salvatore»`,[`Perché erano tutti pescatori`,`Perché il pesce era vietato ai Romani`,`Perché portava fortuna in battaglia`]],
 plastico5:[`Come si chiamava l'ospedale dei forti delle legioni?`,`Valetudinarium`,[`Horreum`,`Praefurnium`,`Triclinio`]],
 mura:[`Quale imperatore fece costruire le mura intorno a Roma nel 271 d.C.?`,`Aureliano`,[`Augusto`,`Romolo Augustolo`,`Nerone`]]
});
