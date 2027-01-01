// ===== Oggetti della sala 2 dell'ala Qin e Han (la nascita degli Han) =====
Object.assign(INTRUSI,{
 guerrachuhan:{t:"Scova l'intruso: la nascita degli Han",rounds:[
  [["Zhang Liang","Xiao He","Han Xin","Fan Zeng"],"Zhang Liang, Xiao He e Han Xin erano i tre eroi di Liu Bang; Fan Zeng era il consigliere di Xiang Yu."],
  [["Hongmen","Gaixia","Il fiume Wu","Bolangsha"],"Hongmen, Gaixia e il fiume Wu sono luoghi della guerra tra Chu e Han; a Bolangsha Zhang Liang aveva attaccato il Primo imperatore anni prima."],
  [["La cetra se","La veste di garza","Lo stendardo a T","Il sigillo dell'imperatrice"],"Cetra, veste e stendardo vengono da Mawangdui; il sigillo di giada fu trovato vicino a Changling."],
  [["Cao Shen","Chen Ping","Zhou Bo","Lü Chan"],"Cao Shen, Chen Ping e Zhou Bo servirono i Liu; Lü Chan era un nipote dell'imperatrice, fatto re e poi ucciso nel 180 a.C."]]}
});
SORT.liubangxiangyu={t:"Liu Bang o Xiang Yu?",bins:["🐉 Liu Bang","⚔️ Xiang Yu"],items:[["La legge dei tre articoli",0],["Il canto del grande vento",0],["Assediato a Baideng",0],["Le pentole rotte a Julu",1],["L'addio alla dama Yu",1],["Il barcaiolo del fiume Wu",1]]};
ORDERS.nascitahan={t:"Metti in ordine: la nascita degli Han",items:["Il banchetto di Hongmen (206 a.C.)","La pace del canale di Hong (203 a.C.)","L'assedio di Gaixia (202 a.C.)","L'assedio di Baideng (200 a.C.)","La morte di Liu Bang (195 a.C.)","La morte dell'imperatrice Lü (180 a.C.)"]};
DIGS.sigilloimperatrice=["🔏","Hai liberato il sigillo dell'imperatrice! È un piccolo sigillo di giada bianca, largo meno di tre centimetri, con una tigre accovacciata sopra. Lo trovò nel 1968 un ragazzo che tornava da scuola, vicino al tumulo di Changling."];
DIFFS.tavolamawangdui={t:"Trova le differenze: la tavola della dama Xin Zhui",a:["🥢","🍚","🍶","🐟","🍐","🎵","🏺","🥢","🍚","🍶","🐟","🍐","🎵","🏺","🥢","🍚"],d:[[3,"🍔"],[6,"📱"],[10,"🥤"],[13,"🎮"]],ex:"Sulla tavola di Mawangdui c'erano bacchette, riso, vino, pesce, frutta, musica e vasi: niente panini, telefoni, bibite in lattina o videogiochi!"};
PLACES.mappahan2={t:"Metti al posto giusto: la nascita degli Han",rounds:[
 {n:"La guerra di Chu e Han",bg:["#ece6d6","#b9a684"],s:[["🍷","Hongmen",22,72],["🎶","Gaixia",50,48],["🛶","Il fiume Wu",78,24]],d:[["🐟",86,74]],
  f:[["🗡️","La danza con la spada",0],["🌙","I canti di Chu nella notte",1],["🐴","Il cavallo regalato al barcaiolo",2]],
  ex:"A Hongmen Xiang Zhuang danzò con la spada per colpire Liu Bang; a Gaixia Xiang Yu sentì i canti di Chu; al fiume Wu regalò il cavallo e morì."},
 {n:"Le tre tombe di Mawangdui",bg:["#e6e0ee","#a092b8"],s:[["👘","Tomba 1, la dama Xin Zhui",22,72],["🔏","Tomba 2, il marchese Li Cang",50,48],["📜","Tomba 3, il figlio",78,24]],d:[["⛵",14,20]],
  f:[["🍈","I semi di melone",0],["🥉","I sigilli di bronzo dorato",1],["☄️","La carta delle comete",2]],
  ex:"Nella tomba di Xin Zhui c'era il corpo con i semi di melone; in quella di Li Cang i sigilli dei suoi titoli; in quella del figlio la biblioteca con le comete."},
 {n:"L'impero dei primi Han",bg:["#e2ece4","#88a890"],s:[["🏯","Chang'an, la capitale",22,72],["🏔️","Baideng, a nord",50,48],["🌴","Nanyue, a sud",78,24]],d:[["🐢",86,70]],
  f:[["🧱","Le mura con dodici porte",0],["🐎","I cavalli divisi per colore",1],["⚒️","Il divieto di vendere ferro",2]],
  ex:"Chang'an ebbe mura con dodici porte; a Baideng Liu Bang fu circondato dai cavalieri di Modu; a Nanyue Zhao Tuo si arrabbiò per il divieto del ferro."}
]};
MG.guerrachuhan=["intruso"];MG.liubangxiangyu=["sort"];MG.nascitahan=["order"];MG.sigilloimperatrice=["dig"];MG.tavolamawangdui=["diff"];MG.mappahan2=["place"];
Object.assign(UQ,{
 guerrachuhan:[`Quali canti si sentirono di notte a Gaixia?`,`I canti di Chu`,[`I canti di Qin`,`I canti di Zhao`,`I canti degli Xiongnu`]],
 liubangxiangyu:[`Quante leggi lasciò Liu Bang nel 206 a.C.?`,`Tre`,[`Una`,`Diciotto`,`Cento`]],
 nascitahan:[`Quale capitale scelse Liu Bang?`,`Chang'an`,[`Pengcheng`,`Pei`,`Xianyang`]],
 sigilloimperatrice:[`Quale animale c'è sopra il sigillo dell'imperatrice?`,`Una tigre`,[`Un drago`,`Un cavallo`,`Un serpente`]],
 tavolamawangdui:[`Quanto pesa la veste di garza di Mawangdui?`,`49 grammi`,[`490 grammi`,`4 chili`,`9 grammi`]],
 mappahan2:[`In che anno fu aperta la tomba di Xin Zhui?`,`1972`,[`1949`,`1983`,`2002`]]
});
