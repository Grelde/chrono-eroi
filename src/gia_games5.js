// ===== Oggetti della sala 5 dell'ala del Giappone antico (Himiko e il paese di Wa) =====
Object.assign(INTRUSI,{
 vetrinawa:{t:"Scova l'intruso: la corte di Himiko",rounds:[
  [["Specchi di bronzo","Sigillo d'oro","Seta bianca","Occhiali da sole"],"Specchi, sigillo e seta sono tra i doni di Wei; gli occhiali da sole no."],
  [["Torri","Palizzate","Guardie","Semafori"],"Il testo cita torri, palizzate e guardie intorno a Himiko; i semafori sono moderni."],
  [["Himiko","Iyo","Zhang Zheng","Giulio Cesare"],"Himiko, Iyo e l'inviato Zhang Zheng stanno nelle cronache su Wa; Giulio Cesare no."],
  [["Yamatai","Kunakoku","Na","Sparta"],"Yamatai, Kunakoku e Na sono paesi di Wa; Sparta è in Grecia."]]}
});
SORT.fontioipotesi={t:"Lo dice il testo o è un'ipotesi?",bins:["📜 Lo dice la cronaca","❓ È un'ipotesi"],items:[["Himiko aveva un fratello che l'aiutava",0],["Hashihaka è la tomba di Himiko",1],["Wei donò cento specchi",0],["Il palazzo di Himiko era a Makimuku",1],["Dopo Himiko divenne regina Iyo",0],["Yoshinogari era Yamatai",1],["Il popolo di Wa si tatuava",0]]};
ORDERS.storiahimiko={t:"Metti in ordine: la storia di Himiko",items:["Guerre tra i paesi di Wa","Himiko diventa regina","Prima ambasceria a Wei (238)","Guerra con Kunakoku (247)","Muore la regina","Iyo diventa regina"]};
DIGS.scavomakimuku=["🏛️","Hai scavato a Makimuku, in Nara! Nel 2009 sono emersi i segni di un grande edificio su pali. Alcuni studiosi pensano a un palazzo legato a Himiko, ma nessun oggetto porta il suo nome."];
DIFFS.doniwei={t:"Trova le differenze: i doni di Wei",a:["🪞","🗡️","🧵","🪙","🪞","🗡️","🧵","🪙","🪞","🗡️","🧵","🪙","🪞","🗡️","🧵","🪙"],d:[[0,"📱"],[5,"🔫"],[10,"🎧"],[15,"💳"]],ex:"Tra i doni c'erano specchi, spade, sete e oro: niente telefoni, pistole, cuffie o carte di credito."};
PLACES.mappagiappone5={t:"Metti al posto giusto: da Wa a Wei",rounds:[
 {n:"Il viaggio degli inviati",bg:["#dceaf2","#4a7a52"],s:[["🏯","Corte di Wei",18,36],["🚣","Daifang, in Corea",48,62],["🌸","Wa",78,40]],d:[["🏜️",90,82]],
  f:[["👑","La regina Himiko manda gli inviati",2],["📦","La sede cinese dove fanno tappa",1],["🥇","Il sigillo d'oro viene concesso",0]],
  ex:"Gli inviati partono da Wa, passano dal Daifang in Corea e raggiungono la corte di Wei, che concede il sigillo d'oro."},
 {n:"Nello stesso tempo",bg:["#efe6d0","#a8773f"],s:[["🏛️","Roma",16,40],["🦁","Persia",48,58],["🌽","Maya",80,36]],d:[["❄️",88,82]],
  f:[["🛡️","Gli imperatori si succedono in fretta nel III secolo",0],["🔥","Nasce l'impero dei Sasanidi",1],["📅","Le città costruiscono piramidi e scrivono date",2]],
  ex:"Al tempo di Himiko Roma vive il III secolo, in Persia salgono i Sasanidi e le città maya erigono piramidi e scrivono date."}
]};
MG.vetrinawa=["intruso"];MG.fontioipotesi=["sort"];MG.storiahimiko=["order"];MG.scavomakimuku=["dig"];MG.doniwei=["diff"];MG.mappagiappone5=["place"];
Object.assign(UQ,{
 vetrinawa:[`Quanti specchi di bronzo donò Wei?`,`Cento`,[`Due`,`Diecimila`,`Nessuno`]],
 fontioipotesi:[`Che cosa è ancora discusso?`,`Dove fosse Yamatai`,[`Che i testi cinesi citino Himiko`,`Che Wei fosse in Cina`,`Che Wa fosse in Giappone`]],
 storiahimiko:[`Chi diventò regina dopo Himiko?`,`Iyo`,[`Cleopatra`,`Zenobia`,`Nefertiti`]],
 scavomakimuku:[`In quale zona si trova Makimuku?`,`A Sakurai, in Nara`,[`A Saga`,`Ad Aomori`,`A Shizuoka`]],
 doniwei:[`Quale titolo diede Wei a Himiko?`,`Regina di Wa amica di Wei`,[`Imperatrice di Roma`,`Faraona`,`Zarina`]],
 mappagiappone5:[`Dove faceva tappa chi andava da Wa a Wei?`,`Nel Daifang, in Corea`,[`A Roma`,`In India`,`In Egitto`]]
});
