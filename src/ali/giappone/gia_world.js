// ===== Giappone antico: Jōmon e Yayoi (circa 14000 a.C. - III secolo d.C.), ala aperta il 29/12 =====
// 5 sale da 3 livelli (verde, giallo, rosso): giappone (i Jōmon e la ceramica), giappone2 (villaggi, dogū e cerchi di pietre),
// giappone3 (Yayoi: riso e metalli), giappone4 (villaggi fortificati e campane di bronzo), giappone5 (Himiko e il paese di Wa).
// Tutte le cinque sale sono scritte (ala completa).
const GIA_LES=()=>({raccoglitrice:GIA_RACC,vasaia:GIA_VASAIA,morse:GIA_MORSE,ragazzosannai:GIA_RAGAZZO,custodedogu:GIA_CUSTODE,archeosannai:GIA_ARCHEOSANNAI,risicoltore:GIA_RISICOLTORE,bronzista:GIA_BRONZISTA,archeotoro:GIA_ARCHEOTORO,guerrieroyayoi:GIA_GUERRIERO,capoyayoi:GIA_CAPOYAYOI,archeoyoshi:GIA_ARCHEOYOSHI,inviatowa:GIA_INVIATO,himiko:GIA_HIMIKO,cronistawei:GIA_CRONISTA});
const GIA_IDS=["raccoglitrice","vasaia","morse","ragazzosannai","custodedogu","archeosannai","risicoltore","bronzista","archeotoro","guerrieroyayoi","capoyayoi","archeoyoshi","inviatowa","himiko","cronistawei"];
const GIA_NPCS=LK=>{const T=(id,room,gx,gy,name,sub,look,f)=>Object.assign({id,room,gx,gy,name,sub,lessons:(GIA_LES()[id]||[]),look},f?{f:true}:{});
const V=(id,room,gx,gy,name,chat,look,f)=>Object.assign({id,room,gx,gy,name,chat,look},f?{f:true}:{});
const sk="#f0c9a0",sk2="#e2b48a",sk3="#f1c27d";
return [
 V("haruka","giappone",9,20.2,"Guida Haruka",["Benvenuto nel Giappone antico! Cinque sale: i Jōmon e i loro vasi, i villaggi e le figurine dogū, l'arrivo del riso con gli Yayoi, i villaggi fortificati e la regina Himiko.", "In ogni sala i tre livelli ripropongono lo stesso periodo con domande sempre più difficili: verde, giallo, rosso.", "Tutte e cinque le sale sono aperte: parti da quella che vuoi e, se non sei sicuro, segui l'ordine del tempo."],LK(sk,"#111111","long","dress","#be185d","#fce7f3","band"),1),
 T("raccoglitrice","giappone",6,10,"Ragazza Jōmon","Il bosco, il mare e la capanna",LK(sk2,"#111111","long","dress","#8a5a2a","#f5f5f4","none"),1),
 T("vasaia","giappone",10,6,"La vasaia Jōmon","La ceramica segnata con la corda",LK(sk2,"#1a1008","long","tunic","#a0461f","#fde68a","band"),1),
 T("morse","giappone",10,14,"Edward S. Morse, naturalista","Il cumulo di conchiglie di Ōmori",LK(sk3,"#6b4a2a","short","tunic","#334155","#f5f5f4","none")),
 T("ragazzosannai","giappone2",6,10,"Ragazzo di Sannai-Maruyama","Il grande villaggio",LK(sk2,"#111111","short","tunic","#4d6b2f","#f5f5f4","none")),
 T("custodedogu","giappone2",10,6,"La custode dei dogū","Figurine e cerchi di pietre",LK(sk2,"#111111","long","dress","#7c2d12","#facc15","band"),1),
 T("archeosannai","giappone2",10,14,"L'archeologa di Sannai","Scavare un villaggio",LK(sk3,"#3a2a1a","long","tunic","#1f2937","#f5f5f4","none"),1),
 T("risicoltore","giappone3",6,10,"Contadino Yayoi","La risaia",LK(sk,"#111111","short","tunic","#166534","#f5f5f4","none")),
 T("bronzista","giappone3",10,6,"La bronzista","Bronzo e ferro",LK(sk,"#111111","long","tunic","#92610a","#f5f5f4","band"),1),
 T("archeotoro","giappone3",10,14,"L'archeologo di Toro","Le risaie ritrovate",LK(sk3,"#3a2a1a","short","tunic","#334155","#f5f5f4","none")),
 T("guerrieroyayoi","giappone4",6,10,"Guardiano del villaggio","Fossati e torri",LK(sk2,"#111111","short","tunic","#7f1d1d","#d4a017","band")),
 T("capoyayoi","giappone4",10,6,"La capovillaggio","Le campane di bronzo",LK(sk,"#111111","long","dress","#1d4ed8","#facc15","crown"),1),
 T("archeoyoshi","giappone4",10,14,"L'archeologo di Yoshinogari","La scoperta di un grande sito",LK(sk3,"#9ca3af","short","tunic","#4a3a2a","#f5f5f4","none")),
 T("inviatowa","giappone5",6,10,"Inviato di Wa","Il viaggio fino alla Cina",LK(sk2,"#111111","short","tunic","#4a3a22","#d4a017","none")),
 T("himiko","giappone5",10,6,"La regina Himiko","Il paese di Wa",LK(sk,"#111111","long","dress","#be123c","#facc15","crown"),1),
 T("cronistawei","giappone5",10,14,"Il cronista cinese","Le cronache di Wei",LK(sk3,"#111111","bald","toga","#f5f5f4","#be185d","none")),
 V("vgi_ken","giappone",6,14,"Ken, studente",["Jōmon vuol dire segno di corda.", "I cocci più antichi del Giappone hanno circa sedicimila anni.", "I Jōmon non coltivavano grandi campi."],LK(sk,"#111111","short","tunic","#1d4ed8","#f5f5f4","none")),
 V("vgi_yuki","giappone",2.8,10.5,"Yuki, restauratrice",["Molti vasi arrivano a noi in cocci.", "Il disegno della corda si riconosce anche su un pezzo piccolo.", "Prima di incollare, si fotografa ogni frammento."],LK(sk2,"#3a2a1a","long","dress","#a16207","#f5f5f4","none"),1),
 V("vgi_taro","giappone",14,6.5,"Taro, pescatore",["Kaizuka vuol dire cumulo di conchiglie.", "Il salmone risale i fiumi del nord in autunno.", "Con una piroga si arrivava fino alle isole."],LK(sk3,"#3a2a1a","short","tunic","#0f766e","#f5f5f4","none")),
 V("vgi_mei","giappone2",14,6.5,"Mei, guida",["Sannai-Maruyama è il più grande villaggio Jōmon trovato finora.", "Si trova ad Aomori, nel nord dell'isola di Honshū.", "Dal 2021 fa parte del patrimonio UNESCO."],LK(sk,"#111111","long","dress","#3f6212","#f5f5f4","none"),1),
 V("vgi_sora","giappone2",6,14,"Sora, curioso",["Dogū vuol dire figura di terra.", "Molte figurine sono state trovate rotte.", "Perché fossero fatte non lo sa nessuno con certezza."],LK(sk2,"#1a1008","short","tunic","#1d4ed8","#f5f5f4","none")),
 V("vgi_nao","giappone2",2.8,10.5,"Nao, studentessa",["A Ōyu ci sono due grandi cerchi di pietre.", "Le pietre venivano da un fiume a qualche chilometro di distanza.", "Un gruppo di pietre è chiamato meridiana."],LK(sk3,"#3a2a1a","long","dress","#a16207","#f5f5f4","none"),1),
 V("vgi_hana","giappone3",14,6.5,"Hana, coltivatrice",["Yayoi è il nome di un quartiere di Tokyo.", "Lì nel 1884 fu trovato un vaso di questo periodo.", "Il nome del quartiere è passato a tutta un'epoca."],LK(sk,"#111111","long","dress","#166534","#f5f5f4","none"),1),
 V("vgi_riku","giappone3",6,14,"Riku, curioso",["Dōtaku è una campana di bronzo.", "Molte erano sepolte lontano dai villaggi.", "Nessuno sa con certezza perché."],LK(sk2,"#1a1008","short","tunic","#1d4ed8","#f5f5f4","none")),
 V("vgi_aoi","giappone3",2.8,10.5,"Aoi, studentessa",["A Toro ci sono capanne ricostruite e risaie.", "Si può provare ad accendere il fuoco con un archetto.", "E si cuoce il riso rosso in vasi come quelli antichi."],LK(sk3,"#3a2a1a","long","dress","#a16207","#f5f5f4","none"),1),
 V("vgi_emi","giappone4",14,6.5,"Emi, guida",["Yoshinogari si trova a Saga, nel nord del Kyūshū.", "Lo scavo completo cominciò nel 1986.", "Le torri che si vedono nel parco sono ricostruzioni."],LK(sk,"#111111","long","dress","#3f6212","#f5f5f4","none"),1),
 V("vgi_haru","giappone4",6,14,"Haru, curioso",["Il fossato esterno di Yoshinogari è lungo circa due chilometri e mezzo.", "La sua sezione ha la forma di una V.", "Racchiude circa quaranta ettari."],LK(sk2,"#1a1008","short","tunic","#1d4ed8","#f5f5f4","none")),
 V("vgi_rin","giappone4",2.8,10.5,"Rin, studentessa",["Nel 57 d.C. il re di Na ricevette un sigillo d'oro.", "Fu ritrovato nel Settecento sull'isola di Shika.", "Oggi è conservato a Fukuoka."],LK(sk3,"#3a2a1a","long","dress","#a16207","#f5f5f4","none"),1),
 V("vgi_kaede","giappone5",14,6.5,"Kaede, guida",["Di Himiko parlano i testi cinesi.", "La fonte principale è quella di Wei, scritta verso il 297.", "Di lei non abbiamo ritratti certi."],LK(sk,"#111111","long","dress","#3f6212","#f5f5f4","none"),1),
 V("vgi_yuto","giappone5",6,14,"Yuto, curioso",["Wa è il nome antico che i cinesi davano al Giappone.", "Verso il 757 i giapponesi cambiarono il carattere.", "Il nuovo carattere vuol dire armonia."],LK(sk2,"#1a1008","short","tunic","#1d4ed8","#f5f5f4","none")),
 V("vgi_mio","giappone5",2.8,10.5,"Mio, studentessa",["Il tumulo di Hashihaka è lungo circa 278 metri.", "Ha la forma di un buco di serratura.", "Che sia la tomba di Himiko è solo un'ipotesi."],LK(sk3,"#3a2a1a","long","dress","#a16207","#f5f5f4","none"),1)
];};
const GIA_SEQ=()=>GIA_IDS.map(id=>[id,NPCS.find(n=>n.id==id).lessons]);
const GIA_OBJS=(OBJ,OBJW)=>[
 OBJ("vetrinajomon","giappone","🔍","Vetrina dei Jōmon","Chi non c'entra?"),
 OBJ("stagionijomon","giappone","🗂️","Bosco o acqua?","Da dove arriva il cibo."),
 OBJ("bottegavasaio","giappone","🏺","La capanna della vasaia","Argilla, corda e fuoco."),
 OBJ("nascitavaso","giappone","⏳","Nasce un vaso","Dall'argilla al falò."),
 OBJ("scavoomori","giappone","🐚","Scavo a Ōmori","Sotto le conchiglie."),
 OBJ("mappagiappone1","giappone","🗺️","Plastico del Giappone","Le terre dei Jōmon."),
 OBJ("vetrinasannai","giappone2","🔍","Vetrina del villaggio","Chi non c'entra?"),
 OBJ("trovatoimmaginato","giappone2","🗂️","Trovato o immaginato?","Dati e ipotesi."),
 OBJ("bottegadogu","giappone2","🗿","Il banco dei dogū","Argilla e piccole figure."),
 OBJ("storiasannai","giappone2","⏳","La storia del villaggio","Dalle case all'UNESCO."),
 OBJ("scavosannai","giappone2","🪵","Scavo a Sannai-Maruyama","Che cosa c'è nelle buche?"),
 OBJ("mappagiappone2","giappone2","🗺️","Plastico del nord","Villaggi e cerchi."),
 OBJ("vetrinayayoi","giappone3","🔍","Vetrina degli Yayoi","Chi non c'entra?"),
 OBJ("pietraometallo","giappone3","🗂️","Pietra o metallo?","Di che cosa è fatto."),
 OBJ("officinabronzo","giappone3","🔔","L'officina del bronzo","Fuoco, stampi e campane."),
 OBJ("annoriso","giappone3","⏳","Un anno in risaia","Dal campo al magazzino."),
 OBJ("scavotoro","giappone3","🌾","Scavo a Toro","Legni nel fango."),
 OBJ("mappagiappone3","giappone3","🗺️","Plastico del riso","Il viaggio di un chicco."),
 OBJ("vetrinadifese","giappone4","🔍","Vetrina delle difese","Chi non c'entra?"),
 OBJ("difesaosegno","giappone4","🗂️","Difesa o prestigio?","A che cosa serviva."),
 OBJ("torrevedetta","giappone4","🗼","La torre di vedetta","Che cosa vede la guardia."),
 OBJ("storiayoshinogari","giappone4","⏳","La storia di Yoshinogari","Dal villaggio al parco."),
 OBJ("scavoyoshinogari","giappone4","🏺","Scavo a Yoshinogari","Le file di giare."),
 OBJ("mappagiappone4","giappone4","🗺️","Plastico dei villaggi","Siti e messaggeri."),
 OBJ("vetrinawa","giappone5","🔍","Vetrina di Wa","Chi non c'entra?"),
 OBJ("fontioipotesi","giappone5","🗂️","Cronaca o ipotesi?","Che cosa sappiamo davvero."),
 OBJ("doniwei","giappone5","🪞","I doni di Wei","Specchi, spade e seta."),
 OBJ("storiahimiko","giappone5","⏳","La storia di Himiko","Dalla guerra a Iyo."),
 OBJ("scavomakimuku","giappone5","🏛️","Scavo a Makimuku","Un grande edificio."),
 OBJ("mappagiappone5","giappone5","🗺️","Plastico del viaggio","Da Wa a Wei.")
];
const GIA_KIND={vetrinajomon:["case",2],stagionijomon:["plinth",3],bottegavasaio:["case",6],nascitavaso:["case",5],scavoomori:["case",9],mappagiappone1:["stand",11],vetrinasannai:["case",2],trovatoimmaginato:["plinth",3],bottegadogu:["case",6],storiasannai:["case",5],scavosannai:["case",9],mappagiappone2:["stand",11],vetrinayayoi:["case",2],pietraometallo:["plinth",3],officinabronzo:["case",6],annoriso:["case",5],scavotoro:["case",9],mappagiappone3:["stand",11],vetrinadifese:["case",2],difesaosegno:["plinth",3],torrevedetta:["case",6],storiayoshinogari:["case",5],scavoyoshinogari:["case",9],mappagiappone4:["stand",11],vetrinawa:["case",2],fontioipotesi:["plinth",3],doniwei:["case",6],storiahimiko:["case",5],scavomakimuku:["case",9],mappagiappone5:["stand",11]};
