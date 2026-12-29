// ===== Oggetti della sala 1 dell'ala del Giappone antico (i Jōmon) =====
Object.assign(INTRUSI,{
 vetrinajomon:{t:"Scova l'intruso: il mondo dei Jōmon",rounds:[
  [["Ghiande","Castagne","Salmone","Patate"],"Ghiande, castagne e salmone nutrivano i Jōmon; la patata viene dalle Americhe."],
  [["Arco di legno","Amo d'osso","Ascia di pietra","Spada di ferro"],"Arco, ami e asce di pietra sono attrezzi Jōmon; il ferro arriva dopo."],
  [["Cervo","Cinghiale","Cane","Cammello"],"Cervo, cinghiale e cane vivevano con i Jōmon; il cammello no."],
  [["Honshū","Kyūshū","Hokkaidō","Sicilia"],"Honshū, Kyūshū e Hokkaidō sono isole giapponesi; la Sicilia è in Italia."]]}
});
SORT.stagionijomon={t:"Dal bosco o dall'acqua?",bins:["🌳 Dal bosco","🌊 Dall'acqua"],items:[["Ghiande",0],["Castagne",0],["Cinghiale",0],["Cervo",0],["Salmone",1],["Vongole",1],["Ostriche",1],["Noci",0]]};
ORDERS.nascitavaso={t:"Metti in ordine: nasce un vaso Jōmon",items:["Si prepara l'argilla con la sabbia","Si sovrappongono i rotoli","Si lisciano le pareti","Si preme la corda","Si lascia asciugare","Si cuoce nel falò"]};
DIGS.scavoomori=["🐚","Hai scavato a Ōmori! Nel 1877 Edward Morse vi trovò, tra le conchiglie, cocci di ceramica, strumenti di pietra e di osso, ossa di animali e ossa umane. Fu uno dei primi scavi scientifici del Giappone."];
DIFFS.bottegavasaio={t:"Trova le differenze: la capanna della vasaia",a:["🏺","🪵","🔥","🐚","🏺","🪵","🔥","🐚","🏺","🪵","🔥","🐚","🏺","🪵","🔥","🐚"],d:[[2,"💡"],[5,"📱"],[8,"🚲"],[15,"🔌"]],ex:"Nella capanna di una vasaia Jōmon c'erano argilla, legna, fuoco e conchiglie: niente lampadine, telefoni, biciclette o prese elettriche."};
PLACES.mappagiappone1={t:"Metti al posto giusto: il Giappone dei Jōmon",rounds:[
 {n:"Nelle isole",bg:["#dceaf2","#3f7ea6"],s:[["🏺","Aomori",72,20],["🐚","Ōmori (Tokyo)",66,52],["🔥","Valle dello Shinano",48,40]],d:[["🏜️",14,16]],
  f:[["🧱","Odai Yamamoto, con i cocci più antichi",0],["📓","Il cumulo di conchiglie scavato da Morse",1],["🔥","La terra dei vasi a fiamma",2]],
  ex:"I cocci più antichi vengono da Aomori, Morse scavò a Ōmori, i vasi a fiamma sono della valle dello Shinano."},
 {n:"Nello stesso tempo",bg:["#efe6d0","#a8773f"],s:[["🔺","Valle del Nilo",16,60],["🧱","Mesopotamia",34,40],["🐘","Valle dell'Indo",58,56]],d:[["❄️",88,10]],
  f:[["👑","I faraoni costruiscono le piramidi",0],["📜","Nasce la scrittura cuneiforme",1],["🏙️","Crescono Harappa e Mohenjo-daro",2]],
  ex:"Mentre i Jōmon modellavano vasi, sul Nilo sorgevano le piramidi, in Mesopotamia si scriveva e sull'Indo crescevano le città."}
]};
MG.vetrinajomon=["intruso"];MG.stagionijomon=["sort"];MG.nascitavaso=["order"];MG.scavoomori=["dig"];MG.bottegavasaio=["diff"];MG.mappagiappone1=["place"];
Object.assign(UQ,{
 vetrinajomon:[`Quale cibo non mangiavano i Jōmon?`,`La patata`,[`Le ghiande`,`Il salmone`,`Le castagne`]],
 stagionijomon:[`Da dove venivano le vongole?`,`Dall'acqua`,[`Dal bosco`,`Dai campi di grano`,`Dal commercio con Roma`]],
 nascitavaso:[`Come si chiama la tecnica dei rotoli di argilla?`,`Colombino`,[`Tornio`,`Affresco`,`Sbalzo`]],
 scavoomori:[`Chi scavò a Ōmori nel 1877?`,`Edward Morse`,[`Howard Carter`,`Bernard Fagg`,`John Garstang`]],
 bottegavasaio:[`Dove cuocevano i vasi i Jōmon?`,`In un fuoco all'aperto`,[`In un forno elettrico`,`In un forno di porcellana`,`Al sole soltanto`]],
 mappagiappone1:[`In quale paese di oggi vivevano i Jōmon?`,`Giappone`,[`Cina`,`India`,`Perù`]]
});
