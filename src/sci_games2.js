// ===== Oggetti della sala 2 dell'ala Sciti (Oro e kurgan) =====
Object.assign(INTRUSI,{
 vetrinaoro:{t:"Scova l'intruso: oro e kurgan",rounds:[
  [["Torque","Rhyton","Pettorale","Sarcofago egizio"],"Torque, rhyton e pettorale sono oggetti sciti; il sarcofago egizio viene da un altro mondo."],
  [["Kul-Oba","Solokha","Chertomlyk","Pasargade"],"Kul-Oba, Solokha e Chertomlyk sono kurgan sciti; Pasargade è la città di Ciro, in Persia."],
  [["Elettro","Oro","Argento","Marmo"],"Elettro, oro e argento sono metalli usati dagli orafi del Bosforo; il marmo è una pietra."],
  [["Filippo II","Ateas","Ismenia","Idantirso"],"Filippo II, Ateas e Ismenia compaiono nelle storie del 339 a.C.; Idantirso visse ai tempi di Dario, molto prima."]]}
});
SORT.grecoscita={t:"Tecnica greca o gusto scita?",bins:["🏺 Tecnica greca","🐎 Gusto scita"],items:[["Granulazione e filigrana",0],["Fusione a cera persa",0],["Tralci e palmette",0],["Bere il vino puro",1],["Cervi e grifoni sugli scudi",1],["Placchette d'oro cucite sul feltro",1]]};
ORDERS.filippoateas={t:"Metti in ordine: Ateas e Filippo",items:["Ateas chiede aiuto a Filippo contro gli Istriani","Ateas rifiuta di pagare","Filippo assedia Bisanzio, nel 340 a.C.","Filippo vuole erigere la statua di Eracle","Ateas muore nella battaglia del 339 a.C.","Filippo manda 20.000 giumente in Macedonia"]};
DIGS.scavotovsta=["🥇","Hai trovato il pettorale di Tovsta Mohyla! Nel 1971, in un kurgan vicino a Pokrov, in Ucraina, l'archeologo Boris Mozolevskij scoprì una mezzaluna d'oro massiccio di circa trenta centimetri e di più di un chilo di peso. Ha tre fasce: la vita dei pastori, le piante, gli animali selvatici. Fu fatto nel IV secolo a.C., probabilmente da orafi greci per un cliente scita. Oggi è a Kiev."];
DIFFS.bottegaorafo={t:"Trova le differenze: la bottega dell'orafo",a:["🔥","🔨","🥇","💍","🔥","🔨","🥇","💍","🔥","🔨","🥇","💍","🔥","🔨","🥇","💍"],d:[[1,"🔌"],[6,"📱"],[9,"🖥️"],[14,"🚗"]],ex:"Nella bottega di un orafo antico c'erano forno, martelli, oro e gioielli: niente prese elettriche, telefoni, computer o automobili."};
PLACES.mappaoro1={t:"Metti al posto giusto: il mondo dell'oro scita",rounds:[
 {n:"Le città",bg:["#e6e8cf","#8a9a5a"],s:[["⚓","Olbia",28,66],["🥇","Pantikapaion",78,78],["🏰","Kamenskoe",52,32]],d:[["🗼",86,20]],
  f:[["🏛️","La città greca alla foce del Bug, presa di mira da Zopirione",0],["🥇","L'antica Kerch, capitale del regno del Bosforo",1],["🏰","Il grande insediamento fortificato sul Dnepr, forse la capitale di Ateas",2]],
  ex:"Olbia è sulla costa a ovest; Pantikapaion, oggi Kerch, è in Crimea; Kamenskoe è più a nord, sul fiume Dnepr."},
 {n:"I kurgan",bg:["#e3e8d6","#6f8a5a"],s:[["🥇","Kul-Oba",74,80],["💎","Solokha",44,56],["🦅","Tovsta Mohyla",50,26]],d:[["🎡",14,24]],
  f:[["🍷","Vicino a Kerch, con il vaso d'elettro",0],["⚔️","Il kurgan del pettine d'oro con tre guerrieri",1],["🌙","Il kurgan del pettorale, vicino a Pokrov",2]],
  ex:"Kul-Oba è in Crimea; Solokha e Tovsta Mohyla sono nell'Ucraina meridionale, la seconda più a nord, vicino al Dnepr."},
 {n:"La guerra di Filippo",bg:["#e8dccb","#7a5a3a"],s:[["🏛️","Pella",10,86],["⚓","Bisanzio",26,70],["🌊","Istria",44,44]],d:[["🎢",88,16]],
  f:[["👑","La capitale dei re di Macedonia",0],["🏰","La città assediata da Filippo nel 340 a.C., sul Bosforo",1],["⚔️","La colonia greca vicino alla foce del Danubio, in guerra con Ateas",2]],
  ex:"Pella è in Macedonia; Bisanzio è sul Bosforo; Istria è più a nord, vicino alla foce del Danubio."}
]};
MG.vetrinaoro=["intruso"];MG.grecoscita=["sort"];MG.filippoateas=["order"];MG.scavotovsta=["dig"];MG.bottegaorafo=["diff"];MG.mappaoro1=["place"];
Object.assign(UQ,{
 vetrinaoro:[`Di quale lega naturale di oro e argento è fatto il vaso di Kul-Oba?`,`Elettro`,[`Bronzo`,`Ottone`,`Peltro`]],
 grecoscita:[`Che cosa voleva dire «bere alla scita» per i Greci?`,`Bere il vino puro`,[`Bere latte`,`Bere acqua`,`Non bere affatto`]],
 filippoateas:[`In che anno morì Ateas nella battaglia contro Filippo?`,`339 a.C.`,[`513 a.C.`,`480 a.C.`,`44 a.C.`]],
 scavotovsta:[`In che anno fu scoperto il pettorale di Tovsta Mohyla?`,`1971`,[`1830`,`1912`,`1863`]],
 bottegaorafo:[`Come si chiama la tecnica di fusione con un modello di cera?`,`Fusione a cera persa`,[`Stampa`,`Incisione`,`Pittura`]],
 mappaoro1:[`In quale città dell'odierna Crimea si trovava Pantikapaion?`,`Kerch`,[`Sebastopoli`,`Odessa`,`Kiev`]]
});
