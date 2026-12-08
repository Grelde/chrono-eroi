// ===== Preistoria: domande di sblocco, mini giochi, vestizione =====
Object.assign(UQ,{
 ammonite:[`Con quali animali di oggi erano parenti le ammoniti?`,`Polpi e calamari`,[`Granchi e aragoste`,`Pesci`,`Meduse`]],
 trilobite:[`Quando vissero i trilobiti?`,`Molto prima dei dinosauri`,[`Insieme ai dinosauri`,`Dopo i dinosauri`,`Insieme ai primi uomini`]],
 uovo:[`Che cosa ci dicono le uova fossili sui dinosauri?`,`Che deponevano uova, spesso in nidi`,[`Che partorivano piccoli vivi`,`Che vivevano sempre in acqua`,`Che non avevano genitori`]],
 tirex:[`Dove visse il Tyrannosaurus rex?`,`In Nord America`,[`In Italia`,`In Antartide`,`In Australia`]],
 ambra:[`Che cos'è l'ambra?`,`Resina di albero diventata dura`,[`Un osso pietrificato`,`Una roccia lavica`,`Un guscio di conchiglia`]],
 orma:[`Che cosa si capisce da una pista di orme fossili?`,`Come camminava l'animale e quanto velocemente`,[`Di che colore era`,`Quanti anni aveva esattamente`,`Che cosa pensava`]],
 ere:[`In quale era vissero i dinosauri?`,`Mesozoico`,[`Paleozoico`,`Cenozoico`,`Era del bronzo`]],
 iridio:[`In quale città italiana si trova lo strato con l'iridio?`,`Gubbio`,[`Pisa`,`Bari`,`Trento`]],
 lucy:[`In quale continente fu trovata Lucy?`,`Africa`,[`Europa`,`Asia`,`America`]],
 neanderthal:[`Da quale valle prende il nome l'uomo di Neanderthal?`,`La valle di Neander, in Germania`,[`La valle del Nilo`,`La Valle d'Aosta`,`La valle del Rodano`]],
 selce:[`Perché si usava la selce per gli utensili?`,`Scheggiandola si ottengono bordi taglienti`,[`Perché brillava come l'oro`,`Perché non si rompeva mai`,`Perché era leggerissima`]],
 fuoco:[`A che cosa serviva il fuoco ai nostri antenati?`,`A scaldarsi, cuocere il cibo e tenere lontane le fiere`,[`A fondere il ferro`,`A scrivere`,`A fare il vetro`]],
 zanna:[`A che cosa serviva al mammut il lungo pelo?`,`A proteggersi dal freddo`,[`A nuotare meglio`,`A volare`,`A spaventare i T. rex`]],
 cacciatore:[`Come si vestivano i cacciatori del Paleolitico?`,`Con pelli di animali`,[`Con tessuti di lino`,`Con cotone`,`Con lana lavorata al telaio`]],
 grotta:[`Che cosa raffigurano più spesso le pitture delle grotte?`,`Animali come bisonti e cavalli`,[`Città e castelli`,`Navi a vela`,`Re e regine`]],
 migrazioni:[`Quando nacque, circa, la nostra specie, Homo sapiens?`,`Circa 300.000 anni fa`,[`Circa 66 milioni di anni fa`,`Circa 5.000 anni fa`,`Circa 2 miliardi di anni fa`]]
});
Object.assign(MG,{ammonite:["puzzle"],trilobite:["puzzle"],uovo:["puzzle"],tirex:["puzzle"],ambra:["puzzle"],orma:["puzzle"],ere:["puzzle"],iridio:["puzzle"],
 lucy:["puzzle"],neanderthal:["puzzle"],selce:["puzzle"],fuoco:["puzzle"],zanna:["puzzle"],cacciatore:["dress","cacciatore"],grotta:["puzzle"],migrazioni:["puzzle"]});
DRESS.cacciatore={t:"Vesti il cacciatore del Paleolitico",ok:"Il cacciatore è pronto per la caccia al mammut!",look:{skin:"#e0b08a",hair:"#4a2a1a",style:"long"},slots:[
 {n:"Veste",o:[["🦌","Pelli di animali cucite insieme",1,"tunic"],["👔","Camicia di cotone",0,"tunic"],["🥋","Toga romana",0,"toga"]]},
 {n:"Arma",o:[["🏹","Lancia con la punta di selce",1],["🔫","Pistola laser",0],["🗡️","Spada d'acciaio",0]]},
 {n:"Collo",o:[["🐚","Collana di conchiglie e denti",1],["👔","Cravatta",0],["📿","Collare usekh",0]]},
 {n:"Piedi",o:[["🥿","Pelli di animali legate ai piedi",1],["👟","Scarpe da ginnastica",0],["🩴","Infradito",0]]}]};
