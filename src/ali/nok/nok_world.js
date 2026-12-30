// ===== Africa antica: Nok e Meroe (1500 a.C. - IV secolo d.C. circa), ala aperta il 27/12 =====
// 5 sale da 3 livelli (verde, giallo, rosso): nok (le statue di terracotta), nok2 (ferro e villaggi),
// nok3 (Kush, da Napata a Meroe), nok4 (Meroe: piramidi, ferro e scrittura), nok5 (le candace, Roma e Aksum).
// Le sale si scrivono una alla volta: tutte le 5 sale.
const NOK_LES=()=>({coltivatrice:NOK_COLTIVATRICE,plasmatore:NOK_MODELLATORE,fagg:NOK_FAGG,fabbronok:NOK_FABBRO,cacciatorenok:NOK_CACCIATORE,botanica:NOK_BOTANICA,arcierekush:NOK_ARCIERE,arkamani:NOK_ARKAMANI,reisner:NOK_REISNER,scribameroe:NOK_SCRIBA,shanakdakheto:NOK_SHANAKDAKHETO,griffith:NOK_GRIFFITH,soldatokush:NOK_SOLDATO,amanirenas:NOK_AMANIRENAS,garstang:NOK_GARSTANG});
const NOK_IDS=["coltivatrice","plasmatore","fagg","fabbronok","cacciatorenok","botanica","arcierekush","arkamani","reisner","scribameroe","shanakdakheto","griffith","soldatokush","amanirenas","garstang"];
const NOK_NPCS=LK=>{const T=(id,room,gx,gy,name,sub,look,f)=>Object.assign({id,room,gx,gy,name,sub,lessons:(NOK_LES()[id]||[]),look},f?{f:true}:{});
const V=(id,room,gx,gy,name,chat,look,f)=>Object.assign({id,room,gx,gy,name,chat,look},f?{f:true}:{});
const sk1="#6b4226",sk2="#7a4a2b",sk3="#f1c27d",sk4="#8d5a36";
return [
 V("amara","nok",9,20.2,"Guida Amara",["Benvenuto nell'Africa antica! Cinque sale: i Nok e le loro statue, il ferro dei Nok, il regno di Kush, la città di Meroe, le regine di Kush contro Roma.", "In ogni sala i tre livelli ripropongono lo stesso periodo con domande sempre più difficili: verde, giallo, rosso.", "Tutte e cinque le sale sono pronte: parti dai Nok e arriva fino alle candaci."],LK(sk1,"#1a1008","long","dress","#9a3412","#facc15","band"),1),
 T("coltivatrice","nok",6,10,"Contadina Nok","Il miglio e il villaggio",LK(sk2,"#1a1008","long","dress","#a16207","#f5f5f4","none"),1),
 T("plasmatore","nok",10,6,"Il modellatore di terracotta","Le statue Nok",LK(sk1,"#1a1008","short","tunic","#9a3412","#f5f5f4","band")),
 T("fagg","nok",10,14,"Bernard Fagg, archeologo","La scoperta dei Nok",LK(sk3,"#5a3a1a","short","tunic","#334155","#f5f5f4","none")),
 T("fabbronok","nok2",6,10,"Fabbro Nok","Il forno del ferro",LK(sk1,"#1a1008","short","tunic","#1f2937","#f59e0b","none")),
 T("cacciatorenok","nok2",10,6,"Cacciatore Nok","La savana e il villaggio",LK(sk2,"#1a1008","short","tunic","#4a3a2a","#8a6a3a","band")),
 T("botanica","nok2",10,14,"L'archeobotanica","Leggere i semi",LK(sk3,"#3a2a1a","long","tunic","#166534","#f5f5f4","none"),1),
 T("arcierekush","nok3",6,10,"Arciere di Kush","La terra dell'arco",LK(sk1,"#1a1008","short","tunic","#7f1d1d","#facc15","band")),
 T("arkamani","nok3",10,6,"Re Arkamani","Meroe, la nuova capitale",LK(sk2,"#1a1008","short","tunic","#f5f5f4","#d4a017","crown")),
 T("reisner","nok3",10,14,"George Reisner, archeologo","Gli scavi in Sudan",LK(sk3,"#9ca3af","short","tunic","#334155","#f5f5f4","none")),
 T("scribameroe","nok4",6,10,"Scriba di Meroe","La scrittura meroitica",LK(sk4,"#1a1008","bald","toga","#f5f5f4","#9a3412","none")),
 T("shanakdakheto","nok4",10,6,"La regina Shanakdakheto","Templi e piramidi",LK(sk1,"#1a1008","long","dress","#7c2d12","#facc15","crown"),1),
 T("griffith","nok4",10,14,"F. Ll. Griffith, studioso","Decifrare i segni",LK(sk3,"#9ca3af","short","tunic","#1f2937","#f5f5f4","none")),
 T("soldatokush","nok5",6,10,"Soldato di Kush","La frontiera con Roma",LK(sk2,"#1a1008","short","tunic","#4a3a22","#d4a017","none")),
 T("amanirenas","nok5",10,6,"La candace Amanirenas","La guerra contro Roma",LK(sk1,"#1a1008","long","dress","#1d4ed8","#facc15","crown"),1),
 T("garstang","nok5",10,14,"John Garstang, archeologo","La testa di Augusto",LK(sk3,"#5a3a1a","short","tunic","#334155","#f5f5f4","none")),
 V("vnk_ada","nok",14,6.5,"Ada, studentessa",["I Nok vivevano nel centro dell'odierna Nigeria.", "La cultura Nok va circa dal 1500 a.C. all'inizio della nostra era.", "Il nome viene da un villaggio: non sappiamo come si chiamassero loro."],LK(sk1,"#1a1008","long","dress","#166534","#f5f5f4","none"),1),
 V("vnk_chidi","nok",6,14,"Chidi, vasaio",["La terracotta è argilla cotta nel fuoco.", "Le statue Nok sono spesso cave, così si cuociono meglio.", "Si costruivano sovrapponendo cordoni di argilla."],LK(sk2,"#1a1008","short","tunic","#1d4ed8","#f5f5f4","none")),
 V("vnk_rosa","nok",2.8,10.5,"Rosa, restauratrice",["Molte statue arrivano a noi in tanti pezzi.", "La superficie di molte terrecotte si è consumata.", "Prima di incollare, si disegna e si fotografa ogni frammento."],LK(sk3,"#3a2a1a","long","dress","#a16207","#f5f5f4","none"),1),
 V("vnk_dino","nok2",14,6.5,"Dino, curioso",["I Nok lavoravano il ferro già prima del 500 a.C. circa.", "Usarono per un periodo attrezzi di pietra e di ferro insieme.", "Il carbone di legna serviva a scaldare i forni."],LK(sk3,"#3a2a1a","short","tunic","#7c3aed","#f5f5f4","none")),
 V("vnk_efe","nok2",6,14,"Efe, agricoltrice",["Il miglio perlato sopporta bene la siccità.", "Il fagiolo dall'occhio si coltiva ancora oggi.", "I semi bruciacchiati si conservano a lungo nella terra."],LK(sk1,"#1a1008","long","dress","#9f1239","#f5f5f4","none"),1),
 V("vnk_gino","nok2",2.8,10.5,"Gino, guida",["Gli ugelli di argilla portavano aria nei forni.", "La scoria è lo scarto della fusione.", "A Taruga si trovarono resti di diversi forni."],LK(sk2,"#3a2a1a","short","tunic","#166534","#f5f5f4","none")),
 V("vnk_hana","nok3",14,6.5,"Hana, guida sudanese",["Il regno di Kush stava lungo il Nilo, a sud dell'Egitto, nell'odierno Sudan.", "I re di Kush governarono anche l'Egitto come XXV dinastia.", "Meroe si trova tra la quinta e la sesta cateratta del Nilo."],LK(sk4,"#1a1008","long","dress","#1d4ed8","#f5f5f4","none"),1),
 V("vnk_ivo","nok3",6,14,"Ivo, viaggiatore",["Napata, vicino alla montagna sacra del Gebel Barkal, fu una grande città di Kush.", "Gli arcieri di Kush erano famosi.", "Gli Egizi chiamavano Kush la terra a sud."],LK(sk3,"#3a2a1a","short","tunic","#a16207","#f5f5f4","none")),
 V("vnk_lia","nok3",2.8,10.5,"Lia, ricercatrice",["Verso il III secolo a.C. le sepolture reali si spostano a Meroe.", "Il Sudan ha moltissime piramidi antiche.", "Il dio leone Apedemak era venerato a Meroe."],LK(sk1,"#3a2a1a","long","dress","#7c3aed","#f5f5f4","none"),1),
 V("vnk_musa","nok4",14,6.5,"Musa, custode",["Le piramidi di Meroe sono più piccole e ripide di quelle di Giza.", "A Meroe si trovano grandi cumuli di scorie di ferro.", "Le regine avevano un ruolo importante nel regno."],LK(sk2,"#1a1008","short","tunic","#9f1239","#f5f5f4","none")),
 V("vnk_nina","nok4",6,14,"Nina, studentessa",["La scrittura meroitica ha due forme: geroglifica e corsiva.", "Oggi sappiamo leggere i suoni, ma capiamo poco la lingua.", "Griffith riconobbe il valore dei segni all'inizio del Novecento."],LK(sk3,"#3a2a1a","long","dress","#166534","#f5f5f4","none"),1),
 V("vnk_omar","nok4",2.8,10.5,"Omar, orafo",["Nelle tombe di Kush si sono trovati gioielli d'oro molto raffinati.", "La regione a est del Nilo era ricca d'oro.", "Meroe commerciava con l'Egitto e con il Mar Rosso."],LK(sk4,"#1a1008","short","tunic","#1d4ed8","#f5f5f4","none")),
 V("vnk_pia","nok5",14,6.5,"Pia, professoressa",["Candace è il titolo delle regine madri di Kush.", "Verso il 25 a.C. Kush e Roma si scontrarono al confine egiziano.", "La pace fu trattata con l'imperatore Augusto."],LK(sk1,"#3a2a1a","long","dress","#a16207","#f5f5f4","none"),1),
 V("vnk_remo","nok5",6,14,"Remo, appassionato",["A Meroe fu trovata una testa di bronzo di Augusto.", "Era sepolta sotto la soglia di un edificio.", "Oggi la testa è al British Museum."],LK(sk2,"#3a2a1a","short","tunic","#7c3aed","#f5f5f4","none")),
 V("vnk_sana","nok5",2.8,10.5,"Sana, viaggiatrice",["Aksum era un regno nell'odierna Etiopia ed Eritrea.", "Il re Ezana di Aksum, nel IV secolo, parlò di una campagna nella regione di Meroe.", "Dopo il IV secolo il regno di Meroe non esiste più."],LK(sk4,"#1a1008","long","dress","#9f1239","#f5f5f4","none"),1)
];};
const NOK_SEQ=()=>NOK_IDS.map(id=>[id,NPCS.find(n=>n.id==id).lessons]);
const NOK_OBJS=(OBJ,OBJW)=>[
 OBJ("vetrinanok","nok","🔍","Vetrina dei Nok","Chi non c'entra?"),
 OBJ("sapereipotesinok","nok","🗂️","Si sa o si suppone?","Fatti e ipotesi."),
 OBJ("bottegaargilla","nok","🏺","La bottega dell'argilla","Cordoni, fuoco e teste."),
 OBJ("viaggiotesta","nok","⏳","La testa di Jemaa","Dal campo al museo."),
 OBJ("scavonok","nok","⚒️","Scavo a Taruga","Che cosa c'è sotto terra?"),
 OBJ("mappanok1","nok","🗺️","Plastico dei Nok","La terra delle terrecotte."),
 OBJ("vetrinaferro","nok2","🔍","Vetrina dell'officina","Chi non c'entra?"),
 OBJ("ferropietra","nok2","🗂️","Ferro, pietra o argilla?","Tre materiali."),
 OBJ("officina","nok2","⚒️","L'officina del fabbro","Fuoco, legna e martelli."),
 OBJ("dalminerale","nok2","⏳","Dal minerale all'attrezzo","Il lavoro del ferro."),
 OBJ("scavovillaggio","nok2","🕳️","Scavo di una buca","Che cosa c'è dentro?"),
 OBJ("mappaferro","nok2","🗺️","Plastico del villaggio","Dal campo al laboratorio."),
 OBJ("vetrinakush","nok3","🔍","Vetrina di Kush","Chi non c'entra?"),
 OBJ("dovekush","nok3","🗂️","Kerma, Napata o Meroe?","Tre capitali."),
 OBJ("accampamentokush","nok3","🏹","Il campo degli arcieri","Archi, cavalli e tende."),
 OBJ("storiakush","nok3","⏳","La storia di Kush","Da Kerma a Meroe."),
 OBJ("scavobarkal","nok3","⛏️","Scavo al Gebel Barkal","Statue sotto terra."),
 OBJ("mappakush","nok3","🗺️","Plastico del Nilo","Capitali e potenze."),
 OBJ("vetrinameroe","nok4","🔍","Vetrina di Meroe","Chi non c'entra?"),
 OBJ("scritturameroe","nok4","🗂️","Parole di Meroe","Che cosa significano?"),
 OBJ("bancoscriba","nok4","📜","Il banco dello scriba","Rotoli, vasi e lucerne."),
 OBJ("leggeremeroe","nok4","⏳","Leggere il meroitico","Dai segni al computer."),
 OBJ("scavomeroe","nok4","⛏️","Scavo a Meroe","Scorie e iscrizioni."),
 OBJ("mappameroe","nok4","🗺️","Plastico di Meroe","Città, templi e musei."),
 OBJ("vetrinaguerra","nok5","🔍","Vetrina della guerra","Chi non c'entra?"),
 OBJ("kushroma","nok5","🗂️","Kush o Roma?","Due schieramenti."),
 OBJ("campokush","nok5","🛡️","Il posto di guardia","Archi, scudi e fuochi."),
 OBJ("guerrakush","nok5","⏳","La guerra con Roma","Dall'attacco alla pace."),
 OBJ("scalameroe","nok5","⛏️","Scavo sotto la scala","Che cosa c'è nascosto?"),
 OBJ("plasticopace","nok5","🗺️","Plastico della pace","Dal Nilo a Samo.")
];
const NOK_KIND={vetrinanok:["case",2],sapereipotesinok:["plinth",3],bottegaargilla:["case",6],viaggiotesta:["case",5],scavonok:["case",9],mappanok1:["stand",11],vetrinaferro:["case",2],ferropietra:["plinth",3],officina:["case",6],dalminerale:["case",5],scavovillaggio:["case",9],mappaferro:["stand",11],vetrinakush:["case",2],dovekush:["plinth",3],accampamentokush:["case",6],storiakush:["case",5],scavobarkal:["case",9],mappakush:["stand",11],vetrinameroe:["case",2],scritturameroe:["plinth",3],bancoscriba:["case",6],leggeremeroe:["case",5],scavomeroe:["case",9],mappameroe:["stand",11],vetrinaguerra:["case",2],kushroma:["plinth",3],campokush:["case",6],guerrakush:["case",5],scalameroe:["case",9],plasticopace:["stand",11]};
