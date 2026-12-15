// ===== Oggetti della sala 5 dell'ala India dei Maurya (Il sud tamil e Lanka) =====
Object.assign(INTRUSI,{
 popolitamil:{t:"Scova l'intruso: il sud tamil e Lanka",rounds:[
  [["Chera","Chola","Pandya","Shunga"],"Chera, Chola e Pandya erano le tre grandi famiglie di re del paese tamil; gli Shunga regnavano nel nord dopo i Maurya."],
  [["Kurinji","Mullai","Neytal","Gayatri"],"Kurinji, mullai e neytal sono paesaggi della poesia tamil; la Gayatri è un inno del Rigveda."],
  [["Purananuru","Kuruntokai","Akananuru","Mahavamsa"],"Purananuru, Kuruntokai e Akananuru sono antologie del Sangam; il Mahavamsa è una cronaca di Lanka in pali."],
  [["Ruwanwelisaya","Mirisawetiya","Lovamahapaya","Hathigumpha"],"Ruwanwelisaya, Mirisawetiya e Lovamahapaya furono costruiti da Dutugemunu ad Anuradhapura; Hathigumpha è la grotta di Kharavela nel Kalinga."]]}
});
SORT.akamopuram={t:"Poesia akam o puram?",bins:["💗 Akam","⚔️ Puram"],items:[["Una donna veglia mentre il paese dorme",0],["L'amica consola la ragazza",0],["Il broncio nei campi di riso",0],["Il lamento per il re caduto",1],["Le lance rotte di Adhiyaman",1],["La pietra dell'eroe",1]]};
ORDERS.vitadutugemunu={t:"Metti in ordine: la storia di Dutugemunu",items:["Manda al padre gioielli da donna","Combatte e si riconcilia con il fratello Tissa","Assedia Vijithapura per quattro mesi","Vince in duello il re Elara","Onora Elara con un monumento","Muore guardando il Grande Stupa coperto di bianco"]};
DIGS.iscrizionejambai=["🪨","Hai liberato l'iscrizione di Jambai! Trovata nel 1981 nel Tamil Nadu, in tamil-brahmi, dice che un dono fu fatto da «Satiyaputo Atiyan Neduman Anci»: è Adhiyaman, il protettore di Avvaiyar. I Satiyaputra sono nominati anche negli editti di Ashoka."];
DIFFS.navipepe={t:"Trova le differenze: il porto di Muziris",a:["⛵","🌶️","🪙","🏺","⛵","🌶️","🪙","🏺","⛵","🌶️","🪙","🏺","⛵","🌶️","🪙","🏺"],d:[[1,"🍕"],[7,"📦"],[8,"🚢"],[14,"💵"]],ex:"A Muziris arrivavano navi a vela degli yavana con monete d'oro e anfore, e ripartivano cariche di pepe: niente pizza, scatoloni, navi moderne o banconote."};
PLACES.mappamaurya5={t:"Metti al posto giusto: il sud tamil e Lanka",rounds:[
 {n:"Il paese tamil",bg:["#e8eed4","#9cb070"],s:[["🏛️","Madurai",62,52],["🪨","Mangulam",70,40],["⛵","Muziris",26,48]],d:[["🏔️",50,10]],
  f:[["📚","L'accademia della leggenda",0],["✍️","L'iscrizione del re Pandya",1],["🌶️","Le navi del pepe",2]],
  ex:"Madurai, città dei Pandya, ospitava l'ultima accademia della leggenda; a Mangulam una grotta ha un'iscrizione che nomina un re Pandya; a Muziris le navi yavana caricavano pepe."},
 {n:"Le terre di Avvaiyar",bg:["#f0e6d4","#c0a070"],s:[["👑","Tagadur",40,34],["🪨","Jambai",58,30],["🌊","Puhar",78,62]],d:[["🐘",20,80]],
  f:[["🍏","Il frutto della lunga vita",0],["📜","Il nome di Adhiyaman nella pietra",1],["⚓","Il grande porto del Kaveri",2]],
  ex:"A Tagadur, oggi Dharmapuri, regnava Adhiyaman che donò il frutto ad Avvaiyar; a Jambai la pietra porta il suo nome; Puhar era il porto alla foce del Kaveri."},
 {n:"La Lanka di Dutugemunu",bg:["#dfeadf","#7fa88a"],s:[["🏯","Anuradhapura",44,22],["🏰","Vijithapura",62,46],["🌾","Ruhuna",54,82]],d:[["🐪",14,14]],
  f:[["☸️","Il Grande Stupa",0],["🐘","L'assedio dei tre fossati",1],["👶","Il regno dove nacque il principe",2]],
  ex:"Ad Anuradhapura Dutugemunu costruì il Ruwanwelisaya; Vijithapura cadde dopo quattro mesi d'assedio; il Ruhuna, nel sud, era il regno dove nacque."}
]};
MG.popolitamil=["intruso"];MG.akamopuram=["sort"];MG.vitadutugemunu=["order"];MG.iscrizionejambai=["dig"];MG.navipepe=["diff"];MG.mappamaurya5=["place"];
Object.assign(UQ,{
 popolitamil:[`Quale famiglia di re aveva Madurai come città?`,`I Pandya`,[`I Chera`,`I Chola`,`Gli Shunga`]],
 akamopuram:[`Quale parte delle poesie del Sangam è akam?`,`Circa tre quarti`,[`Un decimo`,`Nessuna`,`Tutte`]],
 vitadutugemunu:[`Come si chiamava l'elefante di Dutugemunu?`,`Kandula`,[`Mahapabbata`,`Airavata`,`Bucefalo`]],
 iscrizionejambai:[`In che anno fu trovata l'iscrizione di Jambai?`,`1981`,[`1883`,`1915`,`2004`]],
 navipepe:[`Come chiamavano i Tamil gli stranieri venuti da ovest?`,`Yavana`,[`Velir`,`Panar`,`Satiyaputra`]],
 mappamaurya5:[`Come si chiama oggi Tagadur?`,`Dharmapuri`,[`Madurai`,`Chennai`,`Thanjavur`]]
});
