// ===== Oggetti della sala 2 degli Assiri (il regno di mezzo) =====
Object.assign(INTRUSI,{
 letteraamarna:{t:"Scova l'intruso: l'età delle lettere di Amarna",rounds:[
  [["Egitto","Ittiti","Babilonia","Roma"],"Roma non esisteva ancora: Egitto, Ittiti e Babilonia erano tra i «grandi re» che si scrivevano nelle lettere di Amarna."],
  [["Carro","Cavalli","Lapislazzuli","Banconote"],"Le banconote arriveranno migliaia di anni dopo: carro, cavalli e lapislazzuli erano i doni di Assur-uballit al faraone."],
  [["Fratello","Padre","Figlio","Cliente"],"I re si chiamavano fratello, padre o figlio secondo il loro potere: «cliente» non c'entra."],
  [["Accadico","Cuneiforme","Argilla","Geroglifici"],"Le lettere di Amarna erano in accadico, in cuneiforme, su argilla, anche se arrivavano in Egitto: niente geroglifici."]]}
});
SORT.carroguerra={t:"Carro da guerra o carovana dei mercanti?",bins:["🏹 Carro da guerra","🫏 Carovana dei mercanti"],items:[["Due cavalli addestrati",0],["Ruote a raggi",0],["Un arciere a bordo",0],["Asini neri carichi",1],["Pacchi di stagno e stoffe",1],["Lettere sigillate per Kanesh",1]]};
ORDERS.epopeatukulti={t:"Metti in ordine la guerra di Tukulti-Ninurta contro Babilonia",items:["Assiri e Babilonesi giurano la pace","Tukulti-Ninurta accusa Kashtiliash di aver rotto il giuramento","Battaglia e vittoria assira","Kashtiliash arriva ad Assur in catene","La statua di Marduk parte per Assur","I nobili babilonesi si ribellano"]};
DIGS.prismatiglat=["🔷","Hai liberato un prisma d'argilla di Tiglat-Pileser I, sepolto nelle fondamenta del tempio di Anu e Adad! Nel 1857 quattro studiosi lo tradussero da soli e le traduzioni coincisero."];
DIFFS.altarenusku={t:"Trova le differenze: il tempio con l'altare di Nusku",a:["🧎","📜","🔥","🕯️","🧍","📜","🏺","🔥","🧎","🕯️","📜","🏺","🧍","🔥","🕯️","📜"],d:[[1,"📱"],[6,"🥫"],[9,"💡"],[14,"🔦"]],ex:"Sull'altare di Tukulti-Ninurta il re compare due volte, in piedi e in ginocchio, davanti al simbolo di Nusku: una tavoletta con lo stilo. Nusku era il dio del fuoco: niente lampadine né telefoni!"};
PLACES.mappamedio={t:"Metti al posto giusto: tre secoli di regno di mezzo",rounds:[
 {n:"Al tempo di Assur-uballit",bg:["#f1e7d6","#cbb08a"],s:[["🏔️","A nord-ovest: Mittani",22,72],["🏛️","Assur, sul Tigri",50,48],["🐊","Lontano a sud-ovest: l'Egitto",78,24]],d:[["🌴",86,74]],
  f:[["🚪","La porta d'argento e d'oro portata via",0],["👑","Il re del paese di Assur",1],["📨","Il faraone che riceve le lettere",2]],
  ex:"Mittani aveva portato via una porta preziosa da Assur; Assur-uballit liberò la città e si chiamò re del paese di Assur; scrisse al faraone in Egitto chiamandolo fratello."},
 {n:"Al tempo di Tukulti-Ninurta",bg:["#ece6e0","#bda998"],s:[["⚔️","Nihriya, a nord",22,72],["🏙️","Babilonia, a sud",50,48],["🏗️","Sull'altra riva del Tigri",78,24]],d:[["🐎",12,22]],
  f:[["🛡️","La vittoria sugli Ittiti",0],["🗿","La statua di Marduk portata via",1],["🏰","Kar-Tukulti-Ninurta",2]],
  ex:"A Nihriya Tukulti-Ninurta vinse il re ittita Tudhaliya IV; a Babilonia prese il re Kashtiliash e la statua di Marduk; sull'altra riva del Tigri costruì la sua città, dove poi fu ucciso."},
 {n:"Al tempo di Tiglat-Pileser",bg:["#e3ebe9","#9fb8b2"],s:[["⛰️","Le montagne di Nairi",22,72],["🌊","L'Eufrate",50,48],["⛵","Arvad, sul Mediterraneo",78,24]],d:[["🦁",14,20]],
  f:[["🐴","Tributo di cavalli dei piccoli re",0],["⛺","Gli Aramei inseguiti 28 volte",1],["🐋","La caccia al nahiru",2]],
  ex:"I re di Nairi pagarono tributo di cavalli; Tiglat-Pileser attraversò l'Eufrate 28 volte inseguendo gli Aramei; ad Arvad salì su una nave e uccise in mare un nahiru."}
]};
MG.letteraamarna=["intruso"];MG.carroguerra=["sort"];MG.epopeatukulti=["order"];MG.prismatiglat=["dig"];MG.altarenusku=["diff"];MG.mappamedio=["place"];
Object.assign(UQ,{
 letteraamarna:[`Come chiama Assur-uballit il faraone?`,`Fratello`,[`Padrone`,`Servo`,`Nemico`]],
 carroguerra:[`Da quanti cavalli era tirato un carro da guerra leggero?`,`Due`,[`Uno`,`Sei`,`Dodici`]],
 epopeatukulti:[`Quale statua portò via Tukulti-Ninurta da Babilonia?`,`Quella del dio Marduk`,[`Quella di Hammurabi`,`Quella di Zeus`,`Quella di Gilgamesh`]],
 prismatiglat:[`In che anno avvenne la prova di traduzione del prisma di Tiglat-Pileser I?`,`Nel 1857`,[`Nel 1922`,`Nel 1799`,`Nel 1968`]],
 altarenusku:[`Qual è il simbolo del dio Nusku?`,`Una tavoletta con lo stilo`,[`Un leone alato`,`Una spada`,`Una barca`]],
 mappamedio:[`A quale regno obbediva Assur prima di Assur-uballit?`,`Mittani`,[`Egitto`,`Roma`,`Persia`]]
});
