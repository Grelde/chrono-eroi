// ===== Oggetti della sala 2 della Cina antica (Gli Shang) =====
Object.assign(INTRUSI,{
 ossaoracolari:{t:"Scova l'intruso: le ossa oracolari",rounds:[
  [["Scapola di bue","Piastrone di tartaruga","Bastoncino rovente","Foglio di carta"],"Per le domande agli antenati si usavano scapole di bue e piastroni di tartaruga, scaldati con un bastoncino rovente; la carta sarà inventata in Cina molti secoli dopo."],
  [["Preambolo","Domanda","Verifica","Ritornello"],"Un'iscrizione completa ha preambolo, domanda, pronostico del re e verifica; il ritornello è delle canzoni."],
  [["Wang Yirong","Liu E","Wang Guowei","Howard Carter"],"Wang Yirong riconobbe le ossa, Liu E pubblicò il primo libro, Wang Guowei confermò la lista dei re; Howard Carter scavava in Egitto."],
  [["Bin","Que","Zheng","Daji"],"Bin, Que e Zheng erano indovini di Wu Ding; Daji è la favorita di Di Xin nei racconti."]]}
});
SORT.shangsanxingdui={t:"Anyang o Sanxingdui?",bins:["🐂 Anyang (Shang)","👁️ Sanxingdui"],items:[["Migliaia di ossa con scritte",0],["La tomba intatta di Fu Hao",0],["Il calderone Houmuwu",0],["Maschere con gli occhi sporgenti",1],["Un albero di bronzo alto quasi 4 metri",1],["Nessuna scritta",1]]};
ORDERS.scoperteanyang={t:"Metti in ordine: come abbiamo ritrovato gli Shang",items:["Wang Yirong riconosce le «ossa di drago» (1899)","Liu E pubblica il primo libro sulle ossa (1903)","Wang Guowei conferma la lista dei re (1917)","Cominciano gli scavi di Anyang (1928)","Si trova la fossa YH127 (1936)","Si trova la tomba di Fu Hao (1976)"]};
DIGS.ascefuhao=["🪓","Hai liberato l'ascia yue di Fu Hao! Pesa circa 9 chili e porta inciso il suo nome: era il simbolo del comando della regina generale, trovata nella sua tomba intatta nel 1976."];
DIFFS.fonderiashang={t:"Trova le differenze: la fonderia di Yin",a:["🔥","🏺","🪵","⚒️","🐂","🔥","🏺","🪓","🪵","🐢","⚒️","🏺","🔥","🪓","🐂","🐢"],d:[[3,"🔧"],[7,"🔫"],[10,"🪛"],[14,"🚜"]],ex:"Nella fonderia di Yin c'erano fuoco, legna, vasi di bronzo, martelli, asce, buoi e tartarughe per i riti: niente chiavi inglesi, pistole, cacciaviti o trattori!"};
PLACES.mappashang={t:"Metti al posto giusto: l'età degli Shang",rounds:[
 {n:"La capitale Yin",bg:["#efe3d0","#c4a07a"],s:[["👑","La tomba di Fu Hao",22,72],["🐢","La fossa YH127",50,48],["⚱️","Il villaggio di Wuguan",78,24]],d:[["🔥",86,74]],
  f:[["🪓","Le asce con il nome della regina",0],["📜","17.000 ossa e gusci",1],["🏺","Il calderone Houmuwu",2]],
  ex:"Nella tomba di Fu Hao le asce con il suo nome; nella fossa YH127 più di 17.000 ossa e gusci; a Wuguan fu trovato il Houmuwu nel 1939."},
 {n:"Bronzi del sud e dell'ovest",bg:["#e2ebe0","#8faa8a"],s:[["🐏","Ningxiang, nell'Hunan",22,72],["👁️","Sanxingdui, nel Sichuan",50,48],["⛏️","Tonglüshan, nell'Hubei",78,24]],d:[["🌊",14,20]],
  f:[["🏺","Lo zun dei quattro arieti",0],["🎭","Le maschere dagli occhi sporgenti",1],["🪨","Le antiche miniere di rame",2]],
  ex:"A Ningxiang lo zun dei quattro arieti; a Sanxingdui le maschere dagli occhi sporgenti; a Tonglüshan le gallerie delle miniere di rame."},
 {n:"La fine degli Shang",bg:["#ece2dc","#b39a8a"],s:[["🦌","Yin, la capitale",22,72],["🌅","Il fiume Huai, a est",50,48],["🏯","Song, lo Stato degli eredi",78,24]],d:[["🐎",86,70]],
  f:[["🔥","La Terrazza dei Cervi",0],["⚔️","Le guerre contro gli Yi",1],["🙏","I riti per gli antenati Shang",2]],
  ex:"A Yin la Terrazza dei Cervi dell'ultimo re; verso il fiume Huai le guerre contro gli Yi; a Song i discendenti continuarono i riti degli Shang."}
]};
MG.ossaoracolari=["intruso"];MG.shangsanxingdui=["sort"];MG.scoperteanyang=["order"];MG.ascefuhao=["dig"];MG.fonderiashang=["diff"];MG.mappashang=["place"];
Object.assign(UQ,{
 ossaoracolari:[`Quale carattere cinese ha la forma della crepa e vuol dire «predire»?`,`卜 (bu)`,[`日 (ri)`,`月 (yue)`,`人 (ren)`]],
 shangsanxingdui:[`In quale provincia si trova Sanxingdui?`,`Sichuan`,[`Henan`,`Hunan`,`Shandong`]],
 scoperteanyang:[`In che anno Wang Guowei confermò la lista dei re Shang?`,`1917`,[`1899`,`1976`,`1046 a.C.`]],
 ascefuhao:[`Come si chiama l'ascia del comando di Fu Hao?`,`Yue`,[`Ge`,`Ding`,`Jue`]],
 fonderiashang:[`Quanto pesa circa il calderone Houmuwu?`,`833 chili`,[`8 chili`,`83 chili`,`8.300 chili`]],
 mappashang:[`Come si chiamava lo Stato dato ai discendenti degli Shang?`,`Song`,[`Lu`,`Qin`,`Chu`]]
});
