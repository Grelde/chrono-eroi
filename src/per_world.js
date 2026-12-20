// ===== Persiani (impero achemenide, 550 - 330 a.C. circa), ala aperta il 20/12 =====
// 5 sale da 3 livelli (verde, giallo, rosso): persia (Medi e Ciro), persia2 (Dario e l'impero),
// persia3 (Persepoli), persia4 (Il fuoco e Zarathustra), persia5 (Guerre greche e la fine).
// Ciro a Babilonia è già raccontato nell'ala Babilonesi; i Persiani in Gandhara nell'ala Hindu Kush: qui si va più a fondo, senza ripetere a lungo.
// Lezioni scritte, per id dell'insegnante (le altre restano lessons:[])
const PER_LES=()=>({mitradate:MITRADATE,ciro:CIRO,senofonte:SENOFONTE,messaggero:MESSAGGERO,dario:DARIO,scilace:SCILACE,scalpellino:SCALPELLINO,irdabama:IRDABAMA,herzfeld:HERZFELD,mago:MAGO,zarathustra:ZARATHUSTRA,anquetil:ANQUETIL,immortale:IMMORTALE,artemisia:ARTEMISIA,dario3:DARIO3});
const PER_NPCS=LK=>{const T=(id,room,gx,gy,name,sub,look,f)=>Object.assign({id,room,gx,gy,name,sub,lessons:(PER_LES()[id]||[]),look},f?{f:true}:{});
const V=(id,room,gx,gy,name,chat,look,f)=>Object.assign({id,room,gx,gy,name,chat,look},f?{f:true}:{});
const sk1="#e2b48a",sk2="#d8a878",sk3="#f1c27d",sk4="#c99a6a";
return [
 V("parisa","persia",9,20.2,"Guida Parisa",["Benvenuto tra i Persiani! Cinque sale: Medi e Ciro, Dario e l'impero, Persepoli, Il fuoco e Zarathustra, Guerre greche e la fine.","In ogni sala i tre livelli ripropongono lo stesso periodo con domande sempre più difficili: verde, giallo, rosso.","L'impero dei Persiani si chiama achemenide, dal nome di Achemene, l'antenato della famiglia dei re."],LK(sk2,"#111","long","dress","#8a5a12","#facc15","none"),1),
 // sala 1 · Medi e Ciro
 T("mitradate","persia",6,10,"Mitradate, pastore dei Medi","L'infanzia di Ciro",LK(sk4,"#2a1a0a","short","tunic","#78350f","#d6d3d1","none")),
 T("ciro","persia",10,6,"Ciro il Grande","Il primo re dei re",LK(sk2,"#111","long","tunic","#8a5a12","#facc15","crown")),
 T("senofonte","persia",10,14,"Senofonte, scrittore greco","Ciro visto dai Greci",LK(sk3,"#9ca3af","short","toga","#f5f5f4","#1d4ed8","none")),
 // sala 2 · Dario e l'impero
 T("messaggero","persia2",6,10,"Messaggero della Via Reale","Strade e cavalli",LK(sk4,"#111","short","tunic","#b45309","#f5f5f4","none")),
 T("dario","persia2",10,6,"Dario I, re dei re","Satrapie, monete e leggi",LK(sk2,"#111","long","tunic","#7e22ce","#facc15","crown")),
 T("scilace","persia2",10,14,"Scilace di Carianda, navigatore","Dall'Indo all'Egitto",LK(sk3,"#3a2a1a","short","tunic","#1d4ed8","#f5f5f4","none")),
 // sala 3 · Persepoli
 T("scalpellino","persia3",6,10,"Scalpellino di Persepoli","Pietre e rilievi",LK(sk4,"#2a1a0a","short","tunic","#a8a29e","#78350f","none")),
 T("irdabama","persia3",10,6,"Irdabama, donna d'affari","Le tavolette dei magazzini",LK(sk1,"#2a1a0a","long","dress","#0f766e","#facc15","band"),1),
 T("herzfeld","persia3",10,14,"Ernst Herzfeld, archeologo","Gli scavi di Persepoli",LK(sk3,"#9ca3af","bald","tunic","#334155","#f5f5f4","none")),
 // sala 4 · Il fuoco e Zarathustra
 T("mago","persia4",6,10,"Mago del fuoco","Il fuoco sacro",LK(sk2,"#e7e5e4","long","tunic","#f5f5f4","#b91c1c","band")),
 T("zarathustra","persia4",10,6,"Zarathustra, profeta","Il bene e il male",LK(sk3,"#e7e5e4","long","tunic","#f5f5f4","#facc15","none")),
 T("anquetil","persia4",10,14,"Anquetil-Duperron, studioso","Alla ricerca dell'Avesta",LK(sk3,"#5a3a1a","short","tunic","#1f2937","#f5f5f4","none")),
 // sala 5 · Guerre greche e la fine
 T("immortale","persia5",6,10,"Immortale, soldato del re","L'esercito persiano",LK(sk4,"#111","short","tunic","#1e3a8a","#facc15","band")),
 T("artemisia","persia5",10,6,"Artemisia di Alicarnasso, regina","A Salamina con Serse",LK(sk1,"#2a1a0a","long","dress","#7f1d1d","#facc15","crown"),1),
 T("dario3","persia5",10,14,"Dario III, ultimo re","Contro Alessandro",LK(sk2,"#111","long","tunic","#7e22ce","#facc15","crown")),
 // visitatori: 3 per sala, solo curiosità
 V("vp_nima","persia",14,6.5,"Nima, storico",[`L'impero achemenide durò circa 220 anni: dal 550 a.C., quando Ciro vinse i Medi, al 330 a.C., quando cadde davanti ad Alessandro Magno.`,`Ciro conquistò la Lidia del ricchissimo re Creso intorno al 547 a.C. e Babilonia nel 539 a.C.`,`I Persiani venivano dalla regione di Pars, nel sud-ovest dell'attuale Iran: da lì viene il nome «Persia».`],LK(sk2,"#111","short","tunic","#8a5a12","#f5f5f4","none")),
 V("vp_laleh","persia",6,14,"Laleh, guida a Pasargade",[`Pasargade fu la prima capitale di Ciro.`,`Lì si trova ancora la tomba di Ciro: una piccola casa di pietra sopra sei grandi gradini.`,`Oggi Pasargade è patrimonio dell'umanità UNESCO.`],LK(sk1,"#2a1a0a","long","dress","#0f766e","#f5f5f4","none"),1),
 V("vp_marco","persia",2.8,10.5,"Marco, studente",[`Lo storico greco Erodoto racconta che Ciro, da neonato, doveva essere ucciso per ordine del nonno Astiage, re dei Medi.`,`Secondo il racconto, un pastore lo salvò e lo crebbe come suo figlio.`,`Erodoto stesso dice di conoscere altre versioni della storia: è una leggenda.`],LK(sk3,"#5a3a1a","short","tunic","#15803d","#f5f5f4","none")),
 V("vp_shirin","persia2",14,6.5,"Shirin, geografa",[`La Via Reale andava da Sardi, in Asia Minore, fino a Susa, una delle capitali dei Persiani.`,`Secondo Erodoto era lunga circa 2.500 chilometri e aveva 111 stazioni di posta.`,`Erodoto calcolava circa novanta giorni di viaggio a piedi.`],LK(sk1,"#111","long","dress","#b45309","#f5f5f4","none"),1),
 V("vp_kian","persia2",6,14,"Kian, numismatico",[`Dario I fece coniare una moneta d'oro chiamata darico.`,`Insieme al darico d'oro c'era una moneta d'argento, il siclo.`,`L'impero era diviso in province governate dai satrapi: Erodoto ne elenca 20.`],LK(sk2,"#2a1a0a","short","tunic","#7e22ce","#f5f5f4","none")),
 V("vp_giulia","persia2",2.8,10.5,"Giulia, navigatrice",[`Erodoto racconta che Dario mandò il navigatore Scilace a esplorare il fiume Indo.`,`Il viaggio, dall'Indo fino all'Egitto girando intorno all'Arabia, sarebbe durato trenta mesi.`,`Alcuni studiosi dubitano che il viaggio sia avvenuto davvero così.`],LK(sk3,"#5a3a1a","bob","dress","#1d4ed8","#f5f5f4","none"),1),
 V("vp_reza","persia3",14,6.5,"Reza, architetto",[`Persepoli fu fatta costruire da Dario I e ingrandita dai re dopo di lui.`,`La grande sala delle udienze si chiama Apadana: sulle scale sono scolpiti popoli di tutto l'impero che portano doni al re.`,`Nel 330 a.C. Persepoli fu bruciata dall'esercito di Alessandro Magno.`],LK(sk2,"#111","short","tunic","#334155","#f5f5f4","none")),
 V("vp_mina","persia3",6,14,"Mina, archivista",[`Negli anni Trenta del Novecento a Persepoli furono trovate migliaia di tavolette d'argilla.`,`Sono quasi tutte scritte in elamita, con la scrittura cuneiforme; alcune sono in aramaico.`,`Registrano razioni di cibo, viaggi e pagamenti: ci raccontano la vita di ogni giorno nel palazzo.`],LK(sk1,"#2a1a0a","long","dress","#0f766e","#f5f5f4","none"),1),
 V("vp_ugo","persia3",2.8,10.5,"Ugo, viaggiatore",[`Da Susa a Persepoli c'erano 23 tappe e circa 550 chilometri, secondo le tavolette di Persepoli.`,`I viaggiatori del re ricevevano un documento che dava diritto a cibo nelle stazioni lungo la strada.`,`Vicino a Persepoli, a Naqsh-e Rostam, ci sono le tombe di Dario I e di altri re, scavate nella roccia.`],LK(sk4,"#111","short","tunic","#78350f","#f5f5f4","none")),
 V("vp_ava","persia4",14,6.5,"Ava, insegnante",[`I re achemenidi pregavano soprattutto Ahura Mazda, il «Signore saggio».`,`Nelle iscrizioni di Dario si legge che il re regna «per volere di Ahura Mazda».`,`Il fuoco era sacro: rappresentava la purezza e la verità.`],LK(sk3,"#2a1a0a","long","dress","#b91c1c","#f5f5f4","none"),1),
 V("vp_dario","persia4",6,14,"Dario, studente",[`Erodoto racconta che i Magi erano una tribù dei Medi.`,`I Magi erano sacerdoti esperti di riti e di sogni.`,`Secondo il Vangelo di Matteo, dei Magi venuti da oriente portarono doni a Gesù appena nato.`],LK(sk2,"#111","short","tunic","#15803d","#f5f5f4","none")),
 V("vp_sara","persia4",2.8,10.5,"Sara, linguista",[`I testi sacri della religione di Zarathustra formano l'Avesta.`,`La lingua dell'Avesta, l'avestico, è antichissima e parente del sanscrito dell'India.`,`Ancora oggi esistono fedeli di Zarathustra, in Iran e in India, dove sono chiamati Parsi.`],LK(sk1,"#5a3a1a","bob","dress","#7e22ce","#f5f5f4","none"),1),
 V("vp_bruno","persia5",14,6.5,"Bruno, storico militare",[`Nel 490 a.C. gli Ateniesi fermarono i Persiani a Maratona.`,`Nel 480 a.C. Serse invase la Grecia: ci furono le battaglie delle Termopili e di Salamina.`,`Nel 479 a.C., a Platea, i Greci vinsero di nuovo e i Persiani lasciarono la Grecia.`],LK(sk4,"#cccccc","bald","tunic","#334155","#f5f5f4","none")),
 V("vp_nora","persia5",6,14,"Nora, guida",[`Erodoto racconta che i soldati scelti del re, gli Immortali, erano sempre 10.000.`,`Quando uno moriva o si ammalava, un altro prendeva subito il suo posto: per questo sembravano immortali.`,`Il nome «Immortali» lo usa Erodoto; non sappiamo come li chiamassero i Persiani.`],LK(sk1,"#2a1a0a","long","dress","#1e3a8a","#f5f5f4","none"),1),
 V("vp_leo","persia5",2.8,10.5,"Leo, appassionato di Alessandro",[`Alessandro Magno vinse Dario III a Isso nel 333 a.C. e a Gaugamela nel 331 a.C.`,`Nel 330 a.C. Dario III fu ucciso dai suoi stessi uomini, guidati dal satrapo Besso.`,`Con la morte di Dario III finì l'impero achemenide.`],LK(sk3,"#5a3a1a","short","tunic","#b91c1c","#f5f5f4","none"))
];};
const PER_SEQ=()=>["mitradate","ciro","senofonte","messaggero","dario","scilace","scalpellino","irdabama","herzfeld","mago","zarathustra","anquetil","immortale","artemisia","dario3"].map(id=>[id,NPCS.find(n=>n.id==id).lessons]);
const PER_OBJS=(OBJ,OBJW)=>[
 OBJ("vetrinaciro","persia","🔍","Vetrina di Ciro",`Chi c'entra con i Medi e Ciro?`),
 OBJ("erodotoosenofonte","persia","🗂️","Erodoto o Senofonte?",`Chi racconta che cosa?`),
 OBJ("giardinopasargade","persia","🌹","Il giardino di Pasargade",`Alberi, fiori e canali.`),
 OBJ("storiaciro","persia","⏳","La vita di Ciro",`Da Anshan alla tomba.`),
 OBJ("tombaciro","persia","🏛️","Scavo a Pasargade",`Che cosa c'è sopra i sei gradini?`),
 OBJ("mappaciro1","persia","🗺️","Plastico di Ciro",`Sardi, Ecbatana, i Diecimila.`),
 OBJ("vetrinadario","persia2","🔍","Vetrina di Dario",`Chi c'entra con l'impero?`),
 OBJ("ciroodario","persia2","🗂️","Ciro o Dario?",`Chi ha fatto che cosa?`),
 OBJ("stazioneposta","persia2","🐎","Stazione di posta",`Cavalli freschi sulla Via Reale.`),
 OBJ("storiadario","persia2","⏳","La vita di Dario",`Dall'Egitto a Naqsh-e Rostam.`),
 OBJ("scavodarico","persia2","🪙","Scavo a Sardi",`Che cosa luccica nella terra?`),
 OBJ("mappadario1","persia2","🗺️","Plastico di Dario",`Via Reale, Indo, grandi opere.`),
 OBJ("vetrinapersepoli","persia3","🔍","Vetrina di Persepoli",`Chi c'entra con la terrazza?`),
 OBJ("muraotesoro","persia3","🗂️","Mura o tesoro?",`Due archivi di tavolette.`),
 OBJ("scalaapadana","persia3","🐫","La scala dei popoli",`Doni per il re dei re.`),
 OBJ("storiapersepoli","persia3","⏳","La storia di Persepoli",`Da Dario all'UNESCO.`),
 OBJ("lamineapadana","persia3","📜","Scavo sotto l'Apadana",`Che cosa c'è negli angoli?`),
 OBJ("mappapersepoli1","persia3","🗺️","Plastico di Persepoli",`Terrazza, Fars, Herzfeld.`),
 OBJ("vetrinafuoco","persia4","🔍","Vetrina del fuoco",`Chi c'entra con Zarathustra?`),
 OBJ("beneomale","persia4","🗂️","Bene o male?",`Da che parte sta?`),
 OBJ("templofuoco","persia4","🔥","Il tempio del fuoco",`La fiamma che non si spegne.`),
 OBJ("storiaavesta","persia4","⏳","Il viaggio dell'Avesta",`Dalle Gatha a Rask.`),
 OBJ("placcaoxus","persia4","✨","Scavo sull'Oxus",`Che cosa luccica nel fiume?`),
 OBJ("mappazarathustra1","persia4","🗺️","Plastico del fuoco",`Battriana, Surat, Udvada.`),
 OBJ("vetrinaguerre","persia5","🔍","Vetrina delle guerre",`Chi non c'entra?`),
 OBJ("persianiogreci","persia5","🗂️","Da che parte?",`Con la Persia o contro?`),
 OBJ("triremesalamina","persia5","🚣","La flotta di Salamina",`Guarda bene le navi.`),
 OBJ("storiaguerre","persia5","⏳","Dai Greci ad Alessandro",`Da Maratona a Gaugamela.`),
 OBJ("elmomaratona","persia5","🪖","Scavo a Olimpia",`Che cosa c'è sotto la terra?`),
 OBJ("mappaguerre1","persia5","🗺️","Plastico delle battaglie",`Termopili, Isso, Efeso.`)
];
const PER_KIND={vetrinaciro:["case",2],erodotoosenofonte:["plinth",3],giardinopasargade:["case",6],storiaciro:["case",5],tombaciro:["case",9],mappaciro1:["stand",11],vetrinadario:["case",2],ciroodario:["plinth",3],stazioneposta:["case",6],storiadario:["case",5],scavodarico:["case",9],mappadario1:["stand",11],vetrinapersepoli:["case",2],muraotesoro:["plinth",3],scalaapadana:["case",6],storiapersepoli:["case",5],lamineapadana:["case",9],mappapersepoli1:["stand",11],vetrinafuoco:["case",2],beneomale:["plinth",3],templofuoco:["case",6],storiaavesta:["case",5],placcaoxus:["case",9],mappazarathustra1:["stand",11],vetrinaguerre:["case",2],persianiogreci:["plinth",3],triremesalamina:["case",6],storiaguerre:["case",5],elmomaratona:["case",9],mappaguerre1:["stand",11]};
