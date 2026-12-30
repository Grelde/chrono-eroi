// ===== Oggetti della sala 3 dell'ala Minoici e Micenei (Micene e le tombe d'oro) =====
Object.assign(INTRUSI,{
 vetrinamicene:{t:"Scova l'intruso: Micene",rounds:[
  [["Porta dei Leoni","Tesoro di Atreo","Circolo A","Porta di Ishtar"],"Porta dei Leoni, Tesoro di Atreo e Circolo A sono a Micene; la Porta di Ishtar è a Babilonia."],
  [["Agamennone","Menelao","Clitemnestra","Ettore"],"Agamennone, Menelao e Clitemnestra appartengono alla famiglia degli Atridi; Ettore era il principe di Troia."],
  [["Schliemann","Stamatakis","Mylonas","Marinatos"],"Schliemann, Stamatakis e Mylonas scavarono a Micene; Marinatos scavò soprattutto ad Akrotiri, su Thera."],
  [["Maschera d'oro","Rhyton dell'assedio","Pugnale intarsiato","Disco di Festo"],"Maschera, rhyton dell'assedio e pugnali intarsiati vengono dalle tombe di Micene; il disco di Festo viene da Creta."]]}
});
SORT.mitoostoriamicene={t:"Mito o storia?",bins:["📖 Mito","🏛️ Storia"],items:[["Agamennone sacrifica Ifigenia ad Aulide",0],["I Ciclopi alzano le mura di Micene",0],["Oreste è giudicato da Atena",0],["Schliemann scava il Circolo A nel 1876",1],["La Porta dei Leoni è costruita verso il 1250 a.C.",1],["Argo conquista Micene nel 468 a.C.",1]]};
ORDERS.vitaschliemann={t:"Metti in ordine: la vita di Schliemann",items:["Nasce a Neubukow nel 1822","Naufraga sulla Dorothea","Fa fortuna in Russia","Sposa Sophia","Trova il tesoro detto di Priamo","Scava il Circolo A di Micene"]};
DIGS.mascheraoro=["🎭","Hai liberato la maschera d'oro detta «di Agamennone»! È una lamina d'oro sottile, lavorata a sbalzo, alta circa 25 centimetri, con un viso barbuto e i baffi. Heinrich Schliemann la trovò nel 1876 nella tomba V del Circolo A di Micene. Ma la maschera è del XVI secolo a.C., tre o quattrocento anni prima dell'epoca in cui il mito pone la guerra di Troia: non può essere di Agamennone. Negli anni '70 del Novecento alcuni studiosi sospettarono che fosse un falso; oggi quasi tutti la ritengono autentica. È al Museo archeologico nazionale di Atene."];
DIFFS.portaleoni={t:"Trova le differenze: la Porta dei Leoni",a:["🦁","🏛️","🪨","🗡️","🦁","🏛️","🪨","🗡️","🦁","🏛️","🪨","🗡️","🦁","🏛️","🪨","🗡️"],d:[[3,"🔫"],[6,"🏗️"],[9,"🚁"],[15,"⌚"]],ex:"A Micene c'erano leoni scolpiti, colonne, massi ciclopici e spade di bronzo: niente pistole, gru, elicotteri o orologi."};
PLACES.mappamicene1={t:"Metti al posto giusto: Micene e dintorni",rounds:[
 {n:"La pianura di Argo",bg:["#ece6d4","#a8946a"],s:[["🦁","Micene",50,18],["🧱","Tirinto",60,70],["🏺","Argo",40,56]],d:[["🗽",88,90]],
  f:[["👑","La cittadella della Porta dei Leoni",0],["⛰️","La cittadella vicina al mare, con mura ciclopiche",1],["⚔️","La città che conquistò Micene nel 468 a.C.",2]],
  ex:"Micene domina la pianura da nord; Tirinto è più a sud, vicino al mare; Argo è nel mezzo della pianura e conquistò Micene nel 468 a.C."},
 {n:"Gli scavi di Schliemann",bg:["#e8e4d8","#94886c"],s:[["🏰","Troia",86,22],["🎭","Micene",30,70],["🌾","Orcomeno",36,40]],d:[["🗼",10,10]],
  f:[["💎","La collina di Hisarlik, scavata dal 1870",0],["🥇","Il Circolo A, scavato nel 1876",1],["🏛️","Il Tesoro di Minia, scavato nel 1880",2]],
  ex:"Troia è in Turchia, sulla collina di Hisarlik; Micene è nel Peloponneso; Orcomeno è in Beozia, nella Grecia centrale."},
 {n:"La vita di Schliemann",bg:["#e2e6ea","#7f8ea0"],s:[["👶","Neubukow",34,24],["💰","San Pietroburgo",72,10],["⚰️","Napoli",40,80]],d:[["🎡",90,88]],
  f:[["🏠","Il paese dove nacque nel 1822",0],["🔵","La città dove commerciava indaco",1],["🌋","La città dove morì nel 1890",2]],
  ex:"Schliemann nacque a Neubukow, nel nord della Germania; si arricchì a San Pietroburgo, in Russia; morì a Napoli il 26 dicembre 1890."}
]};
MG.vetrinamicene=["intruso"];MG.mitoostoriamicene=["sort"];MG.vitaschliemann=["order"];MG.mascheraoro=["dig"];MG.portaleoni=["diff"];MG.mappamicene1=["place"];
Object.assign(UQ,{
 vetrinamicene:[`Come si chiama il recinto di tombe a fossa scavato da Schliemann?`,`Circolo A`,[`Circolo B`,`Tesoro di Atreo`,`Centro di culto`]],
 mitoostoriamicene:[`Perché le mura di Micene sono dette «ciclopiche»?`,`I Greci pensavano le avessero costruite i Ciclopi`,[`Le costruì un re di nome Ciclope`,`Sono rotonde come un occhio`,`Vengono da un'isola chiamata Ciclope`]],
 vitaschliemann:[`Chi indicò a Schliemann la collina di Hisarlik?`,`Frank Calvert`,[`Wilhelm Dörpfeld`,`Panagiotis Stamatakis`,`Arthur Evans`]],
 mascheraoro:[`In quale tomba del Circolo A fu trovata la maschera «di Agamennone»?`,`Nella tomba V`,[`Nella tomba I`,`Nella tomba II`,`Nel Tesoro di Atreo`]],
 portaleoni:[`Verso quando fu costruita la Porta dei Leoni?`,`Verso il 1250 a.C.`,[`Verso il 1600 a.C.`,`Verso il 468 a.C.`,`Verso il 2400 a.C.`]],
 mappamicene1:[`In che anno Schliemann scavò Tirinto con Dörpfeld?`,`Nel 1884`,[`Nel 1876`,`Nel 1870`,`Nel 1890`]]
});
