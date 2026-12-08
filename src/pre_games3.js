// ===== Preistoria: oggetti delle sale 2-5 (domande di sblocco e mini giochi) =====
Object.assign(UQ,{
 erectus:[`Che cosa significa Homo erectus?`,`Uomo eretto`,[`Uomo di pietra`,`Uomo del fuoco`,`Uomo di mare`]],
 bifacciale:[`Che forma ha un bifacciale?`,`A mandorla, con il bordo tagliente`,[`Rotonda e liscia`,`Quadrata`,`A spirale`]],
 flauto:[`Con quale osso fu fatto il flauto di Hohle Fels?`,`Di avvoltoio`,[`Di mammut`,`Di cavallo`,`Di balena`]],
 venere:[`Quanto è alta circa la Venere di Willendorf?`,`Circa 11 centimetri`,[`Circa 11 metri`,`Circa 1 metro`,`Circa 1 centimetro`]],
 grano:[`Con che cosa si mieteva il grano?`,`Con falcetti dalla lama di selce`,[`Con falci d'acciaio`,`Con trattori`,`Con le mani nude`]],
 cane:[`Da quale animale discende il cane?`,`Dal lupo`,[`Dall'orso`,`Dalla volpe`,`Dal leone`]],
 vaso:[`Che cosa rende duro e impermeabile un vaso di argilla?`,`La cottura nel fuoco`,[`L'asciugatura al sole`,`Il lavaggio`,`La pittura`]],
 fusaiolo:[`A che cosa serve il fusaiolo?`,`A filare le fibre`,[`A tagliare il grano`,`A cuocere il pane`,`A pescare`]],
 gerico:[`Che cosa c'era dentro la torre di Gerico?`,`Una scala di pietra di 22 gradini`,[`Un tesoro`,`Un forno`,`Una piscina`]],
 menhir:[`Che cos'è un menhir?`,`Una pietra alta piantata in piedi`,[`Una tomba con lastra`,`Un cerchio di pietre`,`Una casa di pietra`]],
 stonehenge:[`Da dove vengono le pietre blu di Stonehenge?`,`Dal Galles`,[`Dalla Francia`,`Dalla Scozia`,`Dall'Italia`]],
 ascia:[`Di che materiale era la lama dell'ascia di Ötzi?`,`Rame`,[`Ferro`,`Pietra`,`Vetro`]],
 canoa:[`Che cosa evita che una canoa a bilanciere si ribalti?`,`Il galleggiante laterale`,[`Una vela di ferro`,`Un motore`,`Una zavorra d'oro`]],
 impronte:[`In quale Stato si trovano le impronte di White Sands?`,`Nel New Mexico, negli Stati Uniti`,[`In Cile`,`In Australia`,`In Egitto`]],
 viaggio:[`Dove nacque Homo sapiens?`,`In Africa`,[`In Australia`,`In America`,`In Asia`]]
});
Object.assign(SORT,{
 bifacciale:{t:"A che cosa serviva?",bins:["✅ Serviva","❌ Non serviva"],items:[["Tagliare la carne",0],["Scavare radici",0],["Lavorare il legno",0],["Scrivere un messaggio",1],["Guidare un'auto",1],["Accendere la luce",1]]},
 fusaiolo:{t:"Fibra animale o vegetale?",bins:["🐑 Animale","🌿 Vegetale"],items:[["Lana di pecora",0],["Pelo di capra",0],["Lino",1],["Ortica",1],["Pelle conciata",0],["Canapa",1]]},
 ascia:{t:"Che cosa portava Ötzi?",bins:["✅ Aveva con sé","❌ Non aveva"],items:[["Ascia di rame",0],["Arco di tasso",0],["Pugnale di selce",0],["Scarpe imbottite d'erba",0],["Spada di ferro",1],["Telefono",1]]}});
Object.assign(ORDERS,{
 grano:{t:"Dal seme al pane",items:["Si semina il grano","Il grano cresce nei campi","Si miete con il falcetto","Si macina tra due pietre","Si impasta e si cuoce la focaccia"]},
 menhir:{t:"Come si innalza un menhir",items:["Si scava una buca","Si trascina la pietra con slitte e corde","Si fa scivolare la base nella buca","Si tira con le corde","Si blocca con pietre e terra"]},
 viaggio:{t:"Dal più antico al più recente",items:["Homo sapiens nasce in Africa (300.000 anni fa)","Lascia l'Africa (circa 60.000 anni fa)","Arriva in Australia (almeno 50.000 anni fa)","Arriva nelle Americhe (oltre 15.000 anni fa)","Raggiunge Hawaii e Nuova Zelanda (circa 1.000-700 anni fa)"]}});
Object.assign(DIGS,{
 erectus:["💀","Hai scoperto un cranio di Homo erectus!"],
 vaso:["🏺","Hai scoperto i frammenti di un vaso!"],
 impronte:["👣","Hai scoperto una pista di impronte!"]});
Object.assign(MG,{flauto:["puzzle"],venere:["puzzle"],cane:["puzzle"],gerico:["puzzle"],stonehenge:["puzzle"],canoa:["puzzle"]});
["bifacciale","fusaiolo","ascia"].forEach(k=>MG[k]=["sort"]);["grano","menhir","viaggio"].forEach(k=>MG[k]=["order"]);["erectus","vaso","impronte"].forEach(k=>MG[k]=["dig"]);
