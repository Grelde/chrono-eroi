// ===== Hindu Kush: Battriana, Gandhara e Kushan (329 a.C. - 375 d.C. circa), ala aperta il 15/12 =====
// 5 sale da 3 livelli (verde, giallo, rosso): hindukush (Alessandro in Battriana), hindukush2 (i re greci della Battriana),
// hindukush3 (i re indo-greci), hindukush4 (Saka, Parti e l'arte del Gandhara), hindukush5 (l'impero Kushan).
// Lezioni scritte, per id dell'insegnante (le altre restano lessons:[])
const HK_LES=()=>({rossane:ROSSANE,spitamene:SPITAMENE,apama:APAMA,diodoto:DIODOTO,eutidemo:EUTIDEMO,clearco:CLEARCO,menandro:MENANDRO,nagasena:NAGASENA,eucratide:EUCRATIDE,maues:MAUES,gondofare:GONDOFARE,scultoregandhara:SCULTOREGANDHARA,kujula:KUJULA,kanishka:KANISHKA,ashvaghosha:ASHVAGHOSHA});
const HK_NPCS=LK=>{const T=(id,room,gx,gy,name,sub,look,f)=>Object.assign({id,room,gx,gy,name,sub,lessons:(HK_LES()[id]||[]),look},f?{f:true}:{});
const V=(id,room,gx,gy,name,chat,look,f)=>Object.assign({id,room,gx,gy,name,chat,look},f?{f:true}:{});
const sk1="#c99a6a",sk2="#e2b48a",sk3="#b07a4e",sk4="#e8c49a";
return [
 V("laila","hindukush",9,20.2,"Guida Laila",["Benvenuto tra le montagne dell'Hindu Kush! Cinque sale: Alessandro in Battriana, i re greci della Battriana, i re indo-greci, Saka, Parti e l'arte del Gandhara, l'impero Kushan.","In ogni sala i tre livelli ripropongono lo stesso periodo con domande sempre più difficili: verde, giallo, rosso.","Questa storia va dal 329 a.C., quando Alessandro arriva in Battriana, fino al IV secolo d.C., quando finisce la potenza dei Kushan. Siamo tra gli attuali Afghanistan, Pakistan, Uzbekistan e Tagikistan."],LK(sk2,"#111","long","dress","#1d4e89","#fde68a","none"),1),
 // sala 1 · Alessandro in Battriana
 T("rossane","hindukush",6,10,"Rossane, principessa battriana","La moglie di Alessandro",LK(sk4,"#111","long","dress","#9d174d","#fde68a","crown"),1),
 T("spitamene","hindukush",10,6,"Spitamene, capo sogdiano","La resistenza ad Alessandro",LK(sk2,"#111","long","tunic","#78350f","#a3a3a3","helmet")),
 T("apama","hindukush",10,14,"Apama, regina","Una battriana tra i Seleucidi",LK(sk4,"#111","long","dress","#1d4e89","#d4a017","crown"),1),
 // sala 2 · I re greci della Battriana
 T("diodoto","hindukush2",6,10,"Diodoto, re di Battriana","Un regno greco indipendente",LK("#e8c49a","#5a3a1a","short","toga","#1d4e89","#f5f5f4","band")),
 T("eutidemo","hindukush2",10,6,"Eutidemo, re di Battriana","L'assedio di Battra",LK("#e8c49a","#3a2a1a","short","lorica","#7f1d1d","#d4a017","band")),
 T("clearco","hindukush2",10,14,"Clearco, filosofo","Le massime di Delfi ad Ai Khanum",LK("#e8c49a","#f5f5f4","short","toga","#f5f5f4","#3b82f6","none")),
 // sala 3 · I re indo-greci
 T("menandro","hindukush3",6,10,"Menandro, re indo-greco","Il re Milinda",LK("#e2b48a","#3a2a1a","short","lorica","#1e40af","#d4a017","band")),
 T("nagasena","hindukush3",10,6,"Nagasena, monaco","Le domande del re",LK(sk3,"#111","bald","tunic","#ea580c","#f59e0b","none")),
 T("eucratide","hindukush3",10,14,"Eucratide, re di Battriana","La moneta più grande",LK("#e8c49a","#5a3a1a","short","lorica","#065f46","#d4a017","helmet")),
 // sala 4 · Saka, Parti e l'arte del Gandhara
 T("maues","hindukush4",6,10,"Maues, re saka","I nomadi della steppa",LK(sk2,"#111","long","tunic","#92400e","#d4a017","crown")),
 T("gondofare","hindukush4",10,6,"Gondofare, re indo-partico","Taxila e la leggenda di Tommaso",LK(sk2,"#111","long","tunic","#4c1d95","#d4a017","crown")),
 T("scultoregandhara","hindukush4",10,14,"Scultore del Gandhara","Il Buddha di pietra",LK(sk1,"#111","short","tunic","#a8a29e","#57534e","none")),
 // sala 5 · L'impero Kushan
 T("kujula","hindukush5",6,10,"Kujula Kadfise, re kushan","Dagli Yuezhi all'impero",LK(sk2,"#111","long","tunic","#7f1d1d","#d4a017","crown")),
 T("kanishka","hindukush5",10,6,"Kanishka, imperatore kushan","Il re dei re",LK(sk2,"#111","long","tunic","#1d4e89","#d4a017","crown")),
 T("ashvaghosha","hindukush5",10,14,"Ashvaghosha, poeta","La vita del Buddha in versi",LK(sk3,"#111","bald","tunic","#ea580c","#f59e0b","none")),
 // visitatori: 3 per sala, solo curiosità
 V("vk_omar","hindukush",14,6.5,"Omar, archeologo",[`Alessandro arrivò in Battriana nel 329 a.C.`,`La capitale della Battriana era Battra, vicino all'attuale Balkh, in Afghanistan.`,`Uno storico antico chiamò la Battriana «l'impero delle mille città».`],LK(sk2,"#111","short","tunic","#57534e","#e7e5e4","none")),
 V("vk_nadia","hindukush",6,14,"Nadia, guida di montagna",[`L'Hindu Kush è una catena di montagne tra Afghanistan e Pakistan, alta più di settemila metri.`,`Alessandro attraversò l'Hindu Kush in primavera, con la neve ancora alta.`,`La Roccia sogdiana fu presa da soldati che salirono di notte la parete con corde e paletti di ferro.`],LK(sk4,"#111","bob","dress","#0e7490","#f5f5f4","none"),1),
 V("vk_luca","hindukush",2.8,10.5,"Luca, storico",[`Rossane era figlia di Ossiarte, un nobile battriano.`,`Alessandro sposò Rossane nel 327 a.C.`,`Spitamene guidò la resistenza della Sogdiana contro Alessandro per quasi due anni.`],LK("#f1c27d","#5a3a1a","short","tunic","#1e3a8a","#f5f5f4","none")),
 V("vk_farid","hindukush2",14,6.5,"Farid, numismatico",[`I re greci della Battriana coniavano monete d'argento con ritratti molto realistici.`,`Diodoto si rese indipendente dai re Seleucidi intorno al 250 a.C.`,`Eutidemo resistette due o tre anni all'assedio di Battra da parte di Antioco III.`],LK(sk2,"#111","short","tunic","#a16207","#f5f5f4","none")),
 V("vk_irene","hindukush2",6,14,"Irene, archeologa",[`Ai Khanum, nel nord dell'Afghanistan, era una città greca con teatro, palestra e grande palazzo.`,`Ai Khanum fu individuata dopo che il re dell'Afghanistan vide un capitello corinzio nel 1961.`,`Gli archeologi francesi scavarono Ai Khanum dal 1964 al 1978.`],LK("#f1c27d","#5a3a1a","long","dress","#65a30d","#f5f5f4","none"),1),
 V("vk_tommaso","hindukush2",2.8,10.5,"Tommaso, insegnante di filosofia",[`Ad Ai Khanum c'era un'iscrizione con le massime del santuario di Delfi, in Grecia.`,`Secondo l'iscrizione, un certo Clearco le aveva copiate a Delfi e portate fin lì.`,`Una massima dice: «Da bambino sii educato, da giovane padrone di te, da adulto giusto, da vecchio saggio».`],LK("#f1c27d","#3a2a1a","short","tunic","#334155","#f5f5f4","none")),
 V("vk_pema","hindukush3",14,6.5,"Pema, monaca",[`Il re Menandro è chiamato Milinda nei testi buddhisti.`,`Le «Domande di Milinda» raccontano un dialogo tra il re e il monaco Nagasena.`,`Plutarco racconta che alla morte di Menandro le città si divisero le sue ceneri.`],LK(sk3,"#111","bald","dress","#b91c1c","#f59e0b","none"),1),
 V("vk_marta","hindukush3",6,14,"Marta, numismatica",[`Eucratide fece coniare la più grande moneta d'oro dell'antichità, da 20 stateri.`,`Molte monete indo-greche hanno scritte in greco da un lato e in kharoshthi dall'altro.`,`La capitale di Menandro era Sagala, oggi Sialkot, in Pakistan.`],LK("#f1c27d","#5a3a1a","bob","dress","#7c3aed","#f5f5f4","none"),1),
 V("vk_dev","hindukush3",2.8,10.5,"Dev, studente",[`I re indo-greci regnarono nel nord-ovest dell'India per circa due secoli.`,`Eliodoro, ambasciatore di un re indo-greco, fece alzare una colonna a Besnagar, nell'India centrale.`,`I re indo-greci furono più di trenta: molti li conosciamo solo dalle monete.`],LK(sk1,"#111","short","tunic","#0f766e","#f5f5f4","none")),
 V("vk_rahim","hindukush4",14,6.5,"Rahim, archeologo",[`Taxila, in Pakistan, è patrimonio dell'umanità dell'UNESCO.`,`Sirkap, a Taxila, era una città con le strade a griglia, ampliata da Saka e Parti.`,`Il re indo-partico Gondofare è nominato negli Atti di Tommaso, un testo cristiano antico.`],LK(sk2,"#111","short","tunic","#78350f","#e7e5e4","none")),
 V("vk_bianca","hindukush4",6,14,"Bianca, restauratrice",[`L'arte del Gandhara mescola lo stile greco-romano con i temi buddhisti.`,`Alcune delle prime statue del Buddha in forma umana vennero dal Gandhara e da Mathura.`,`Molte statue del Gandhara sono di scisto grigio o di stucco.`],LK("#f1c27d","#5a3a1a","long","dress","#be185d","#f5f5f4","none"),1),
 V("vk_hamid","hindukush4",2.8,10.5,"Hamid, bibliotecario",[`I testi buddhisti in lingua gandhari, su corteccia di betulla, sono tra i manoscritti buddhisti più antichi.`,`Erano scritti in kharoshthi, una scrittura che si legge da destra a sinistra.`,`Molti di questi rotoli furono trovati dentro vasi di terracotta.`],LK(sk2,"#111","short","tunic","#1e3a8a","#f5f5f4","none")),
 V("vk_lin","hindukush5",14,6.5,"Lin, sinologa",[`I Kushan discendevano dagli Yuezhi, un popolo cacciato dalla Cina occidentale dagli Xiongnu.`,`Le cronache cinesi chiamano Guishuang una delle cinque tribù degli Yuezhi.`,`Kujula Kadfise riunì le cinque tribù sotto il suo potere.`],LK("#f1d0a8","#111","bob","dress","#b91c1c","#fde68a","none"),1),
 V("vk_sami","hindukush5",6,14,"Sami, epigrafista",[`L'iscrizione di Rabatak, trovata nel 1993 in Afghanistan, elenca i re kushan.`,`Kanishka usò la lingua battriana scritta con l'alfabeto greco.`,`Molti studiosi pongono il primo anno di regno di Kanishka intorno al 127 d.C.`],LK(sk1,"#111","short","tunic","#57534e","#e7e5e4","none")),
 V("vk_giada","hindukush5",2.8,10.5,"Giada, guida del museo",[`Al museo di Mathura c'è una statua di Kanishka a cui manca la testa.`,`Lo stupa di Kanishka, vicino a Peshawar, fu descritto dai pellegrini cinesi come altissimo.`,`Nel III secolo i Kushan furono sconfitti dai re persiani Sasanidi.`],LK("#f1c27d","#5a3a1a","long","dress","#0e7490","#f5f5f4","none"),1)
];};
const HK_SEQ=()=>["rossane","spitamene","apama","diodoto","eutidemo","clearco","menandro","nagasena","eucratide","maues","gondofare","scultoregandhara","kujula","kanishka","ashvaghosha"].map(id=>[id,NPCS.find(n=>n.id==id).lessons]);
const HK_OBJS=(OBJ,OBJW)=>[
 OBJ("popolibattriana","hindukush","🔍","Vetrina della Battriana",`Chi c'entra con Alessandro in Battriana?`),
 OBJ("macedoneoasiatico","hindukush","🗂️","Due mondi a confronto",`Macedoni o gente dell'Asia centrale?`),
 OBJ("alessandroinbattriana","hindukush","⏳","Due anni di guerra",`Da Besso alle nozze con Rossane.`),
 OBJ("monetaseleuco","hindukush","🪙","Scavo di una moneta",`Che cosa c'è sulla moneta di Seleuco?`),
 OBJ("zatteraoxus","hindukush","🛶","La traversata dell'Oxus",`Pelli, fieno e cavalli.`),
 OBJ("mappahindukush1","hindukush","🗺️","Plastico della Battriana",`Battra, Maracanda e Susa.`),
 OBJ("grecibattriana","hindukush2","🔍","Vetrina dei re greci",`Chi c'entra con la Battriana greca?`),
 OBJ("diodotooeutidemo","hindukush2","🗂️","Due re a confronto",`Diodoto o Eutidemo?`),
 OBJ("reibattriana","hindukush2","⏳","Un secolo di re greci",`Da Diodoto ai nomadi.`),
 OBJ("tetradrammaeutidemo","hindukush2","🪙","Scavo di una tetradracma",`Chi c'è sulla moneta di Eutidemo?`),
 OBJ("teatroaikhanum","hindukush2","🎭","Una giornata ad Ai Khanum",`Teatro, colonne e papiri.`),
 OBJ("mappahindukush2","hindukush2","🗺️","Plastico della Battriana greca",`Battra, l'Ario e Ai Khanum.`),
 OBJ("reiindogreci","hindukush3","🔍","Vetrina dei re indo-greci",`Chi c'entra con i Greci dell'India?`),
 OBJ("menandrooeucratide","hindukush3","🗂️","Due re rivali",`Menandro o Eucratide?`),
 OBJ("carrodinagasena","hindukush3","🛞","Il carro di Nagasena",`Quale parte è il carro?`),
 OBJ("ventistateri","hindukush3","🪙","Scavo di una moneta gigante",`Venti stateri d'oro.`),
 OBJ("monetabilingue","hindukush3","🦉","Monete in due lingue",`Greco e kharoshthi.`),
 OBJ("mappahindukush3","hindukush3","🗺️","Plastico dell'India greca",`Sagala, Kapisa e il Jhelum.`),
 OBJ("popoligandhara","hindukush4","🔍","Vetrina di Saka e Parti",`Chi c'entra con Saka, Parti e Gandhara?`),
 OBJ("sakaoparti","hindukush4","🗂️","Due re venuti da ovest",`Maues o Gondofare?`),
 OBJ("attiditommaso","hindukush4","📖","Gli Atti di Tommaso",`Un palazzo in cielo.`),
 OBJ("reliquiariobimaran","hindukush4","🏺","Scavo di un reliquiario d'oro",`Che cosa c'era nello stupa di Bimaran?`),
 OBJ("buddhagandhara","hindukush4","🧘","La bottega dello scultore",`Scisto, loto e ruota.`),
 OBJ("mappahindukush4","hindukush4","🗺️","Plastico del Gandhara",`Taxila, Hadda e Bamiyan.`),
 OBJ("tribuyuezhi","hindukush5","🔍","Vetrina dell'impero Kushan",`Chi c'entra con i Kushan?`),
 OBJ("kujulaokanishka","hindukush5","🗂️","Il fondatore e l'imperatore",`Kujula o Kanishka?`),
 OBJ("reikushan","hindukush5","⏳","Due secoli di re kushan",`Da Kujula a Vasudeva.`),
 OBJ("pietrarabatak","hindukush5","🪨","Scavo di una pietra scritta",`Che cosa dice Kanishka?`),
 OBJ("monetekushan","hindukush5","🪙","Monete d'oro kushan",`Re, fuoco, sole e luna.`),
 OBJ("mappahindukush5","hindukush5","🗺️","Plastico dell'impero Kushan",`Dalla Battriana a Mathura.`)
];
const HK_KIND={popolibattriana:["case",2],macedoneoasiatico:["plinth",3],zatteraoxus:["case",6],alessandroinbattriana:["case",5],monetaseleuco:["case",9],mappahindukush1:["stand",11],grecibattriana:["case",2],diodotooeutidemo:["plinth",3],teatroaikhanum:["case",6],reibattriana:["case",5],tetradrammaeutidemo:["case",9],mappahindukush2:["stand",11],reiindogreci:["case",2],menandrooeucratide:["plinth",3],monetabilingue:["case",6],carrodinagasena:["case",5],ventistateri:["case",9],mappahindukush3:["stand",11],popoligandhara:["case",2],sakaoparti:["plinth",3],buddhagandhara:["case",6],attiditommaso:["case",5],reliquiariobimaran:["case",9],mappahindukush4:["stand",11],tribuyuezhi:["case",2],kujulaokanishka:["plinth",3],monetekushan:["case",6],reikushan:["case",5],pietrarabatak:["case",9],mappahindukush5:["stand",11]};
