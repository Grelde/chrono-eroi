// ===== Oggetti della sala 3 dell'ala Qin e Han (l'imperatore Wu e la Via della seta) =====
Object.assign(INTRUSI,{
 viadellaseta:{t:"Scova l'intruso: l'imperatore Wu e la Via della seta",rounds:[
  [["Wei Qing","Huo Qubing","Li Guangli","Xiang Yu"],"Wei Qing, Huo Qubing e Li Guangli erano generali dell'imperatore Wu; Xiang Yu era morto un secolo prima."],
  [["Dayuan","Daxia","Kangju","Nanyue"],"Dayuan, Daxia e Kangju erano paesi dell'Asia centrale visitati da Zhang Qian; Nanyue era il regno del sud conquistato nel 111 a.C."],
  [["Le cronache dei sovrani","Le tavole","Le biografie","Il Li Sao"],"Cronache, tavole e biografie sono parti delle Memorie storiche; il Li Sao è la poesia di Qu Yuan."],
  [["Wuwei","Zhangye","Dunhuang","Lelang"],"Wuwei, Zhangye e Dunhuang erano commende del corridoio di Hexi; Lelang era in Corea."]]}
});
SORT.merciviaseta={t:"Verso ovest o verso est?",bins:["➡️ Dalla Cina verso ovest","⬅️ Dall'ovest verso la Cina"],items:[["La seta",0],["La lacca",0],["Gli specchi di bronzo",0],["I cavalli celesti",1],["La vite e l'erba medica",1],["Il vetro",1]]};
ORDERS.imperowu={t:"Metti in ordine: il regno dell'imperatore Wu",items:["Liu Che diventa imperatore (141 a.C.)","Zhang Qian torna a Chang'an (126 a.C.)","Huo Qubing attraversa il corridoio di Hexi (121 a.C.)","Gli Han conquistano Nanyue (111 a.C.)","Il nuovo calendario Taichu (104 a.C.)","L'editto di Luntai (89 a.C.)"]};
DIGS.sigillodian=["🐍","Hai liberato il sigillo d'oro del re di Dian! Ha sopra un serpente arrotolato e la scritta «Sigillo del re di Dian». L'imperatore Wu lo regalò nel 109 a.C. e fu ritrovato nel 1956 a Shizhaishan, nello Yunnan: conferma il racconto di Sima Qian."];
DIFFS.carovana={t:"Trova le differenze: una carovana nel deserto",a:["🐫","🐎","🏜️","🧵","🍇","🌙","⛺","🐫","🐎","🏜️","🧵","🍇","🌙","⛺","🐫","🐎"],d:[[2,"🚂"],[5,"⌚"],[9,"🛵"],[12,"📡"]],ex:"Nelle carovane antiche c'erano cammelli, cavalli, sabbia, seta, uva, notti di luna e tende: niente treni, orologi da polso, motorini o antenne!"};
PLACES.mappaviaseta={t:"Metti al posto giusto: l'imperatore Wu e la Via della seta",rounds:[
 {n:"Il viaggio di Zhang Qian",bg:["#ece6d6","#b9a684"],s:[["⛺","Le terre degli Xiongnu",22,72],["🐎","Dayuan, la Fergana",50,48],["🏛️","Daxia, la Battriana",78,24]],d:[["🐟",86,74]],
  f:[["🎋","Il bastone di ambasciatore tenuto per dieci anni",0],["🗣️","Il re che diede guide e interpreti",1],["🎍","Il bambù di Qiong al mercato",2]],
  ex:"Tra gli Xiongnu Zhang Qian fu prigioniero più di dieci anni; il re di Dayuan gli diede guide; in un mercato di Daxia vide il bambù del Sichuan."},
 {n:"L'impero si allarga",bg:["#e6e0ee","#a092b8"],s:[["🏜️","Dunhuang, a ovest",22,72],["🌴","Nanyue, a sud",50,48],["🏯","Lelang, in Corea",78,24]],d:[["⛵",14,20]],
  f:[["🧱","Le mura fino alla porta di giada",0],["🛶","La conquista del 111 a.C.",1],["🏺","La lacca del Sichuan nelle tombe",2]],
  ex:"Dunhuang era una delle commende del corridoio di Hexi; Nanyue fu conquistata nel 111 a.C.; nelle tombe di Lelang c'erano lacche fatte nel Sichuan."},
 {n:"La vita di Sima Qian",bg:["#e2ece4","#88a890"],s:[["🐉","Longmen, sul fiume Giallo",22,72],["🏔️","Luoyang",50,48],["📚","Chang'an",78,24]],d:[["🐢",86,70]],
  f:[["👶","La nascita nella Porta del drago",0],["🤝","La promessa al padre morente",1],["🗄️","Le stanze di pietra degli archivi",2]],
  ex:"Sima Qian nacque a Longmen; a Luoyang promise al padre di finire la sua storia; a Chang'an lesse gli archivi imperiali."}
]};
MG.viadellaseta=["intruso"];MG.merciviaseta=["sort"];MG.imperowu=["order"];MG.sigillodian=["dig"];MG.carovana=["diff"];MG.mappaviaseta=["place"];
Object.assign(UQ,{
 viadellaseta:[`Per quanti anni regnò l'imperatore Wu?`,`Cinquantaquattro`,[`Quindici`,`Cento`,`Venti`]],
 merciviaseta:[`Come chiamavano i Romani i cinesi?`,`Seri`,[`Parti`,`Unni`,`Indi`]],
 imperowu:[`Quale moneta fece coniare l'imperatore Wu nel 118 a.C.?`,`Wuzhu`,[`Banliang`,`Denario`,`Dracma`]],
 sigillodian:[`In quale provincia si trovava il regno di Dian?`,`Yunnan`,[`Sichuan`,`Hunan`,`Shaanxi`]],
 carovana:[`Da quale valle venivano i cavalli celesti?`,`Fergana`,[`Valle del fiume Giallo`,`Valle dell'Ili`,`Valle del Nilo`]],
 mappaviaseta:[`Quanti capitoli hanno le Memorie storiche?`,`Centotrenta`,[`Tredici`,`Mille`,`Settanta`]]
});
