// ===== Oggetti della sala 1 dell'ala Hindu Kush (Alessandro in Battriana) =====
Object.assign(INTRUSI,{
 popolibattriana:{t:"Scova l'intruso: Alessandro in Battriana",rounds:[
  [["Battra","Maracanda","Alessandria Eschate","Pataliputra"],"Battra, Maracanda e Alessandria Eschate erano in Battriana e Sogdiana; Pataliputra era la capitale dei Maurya sul Gange."],
  [["Saci","Massageti","Dahae","Macedoni"],"Saci, Massageti e Dahae erano nomadi a cavallo della steppa; i Macedoni erano l'esercito di Alessandro."],
  [["Rossane","Apama","Statira","Avvaiyar"],"Rossane, Apama e Statira si sposarono con Alessandro o con i suoi compagni; Avvaiyar era una poetessa tamil."],
  [["Oxus","Iaxarte","Zeravshan","Tevere"],"Oxus, Iaxarte e Zeravshan sono fiumi dell'Asia centrale; il Tevere scorre a Roma."]]}
});
SORT.macedoneoasiatico={t:"Macedone o dell'Asia centrale?",bins:["🛡️ Macedoni","🏔️ Asia centrale"],items:[["Seleuco",0],["Cratero",0],["Ceno",0],["Spitamene",1],["Ossiarte",1],["Apama",1]]};
ORDERS.alessandroinbattriana={t:"Metti in ordine: Alessandro in Battriana",items:["Besso uccide il re Dario","Alessandro attraversa l'Hindu Kush nella neve","Spitamene consegna Besso","Spitamene sconfigge Farnuche vicino a Maracanda","Ceno vince Spitamene a Gabai","Alessandro sposa Rossane"]};
DIGS.monetaseleuco=["🪙","Hai liberato una moneta di Seleuco! Alcune sue monete d'argento mostrano un carro tirato da elefanti: erano gli elefanti avuti da Chandragupta, che lo aiutarono a vincere a Ipso nel 301 a.C. Seleuco era il marito di Apama, la figlia di Spitamene."];
DIFFS.zatteraoxus={t:"Trova le differenze: la traversata dell'Oxus",a:["🛶","🌊","🐎","🛡️","🛶","🌊","🐎","🛡️","🛶","🌊","🐎","🛡️","🛶","🌊","🐎","🛡️"],d:[[2,"🚂"],[5,"🏄"],[11,"🎈"],[12,"🚤"]],ex:"Per passare l'Oxus i soldati di Alessandro usarono le pelli delle tende piene di fieno, con cavalli e scudi: niente treni, surfisti, palloncini o motoscafi."};
PLACES.mappahindukush1={t:"Metti al posto giusto: Alessandro in Battriana",rounds:[
 {n:"La marcia di Alessandro",bg:["#e8e4d4","#a8a07a"],s:[["🏔️","Alessandria del Caucaso",44,78],["🏛️","Battra",42,46],["🛶","Oxus",50,30]],d:[["🐘",84,84]],
  f:[["🏗️","La città ai piedi dei monti",0],["👑","La capitale presa",1],["🌾","Le zattere di pelle",2]],
  ex:"Alessandria del Caucaso, vicino a Begram, fu fondata prima di passare i monti; Battra era la capitale della Battriana; l'Oxus fu attraversato con pelli piene di fieno."},
 {n:"La rivolta di Spitamene",bg:["#ece6cc","#b8a870"],s:[["🏰","Alessandria Eschate",72,18],["🕌","Maracanda",54,46],["💧","Zeravshan",34,54]],d:[["⛵",16,88]],
  f:[["🛡️","La città più lontana",0],["⚔️","L'assedio e la trappola",1],["🔥","Le terre devastate",2]],
  ex:"Alessandria Eschate sullo Iaxarte era la città più lontana; vicino a Maracanda Spitamene sconfisse Farnuche; lungo lo Zeravshan Alessandro devastò le terre dei ribelli."},
 {n:"Il regno di Seleuco e Apama",bg:["#e4e8dc","#90a080"],s:[["💍","Susa",62,62],["🏛️","Babilonia",46,52],["🐘","Apamea",18,36]],d:[["🏔️",88,14]],
  f:[["💐","Le nozze alla persiana",0],["📅","L'inizio di una nuova era",1],["🏛️","La città con il nome della regina",2]],
  ex:"A Susa Seleuco sposò Apama nel 324 a.C.; dal ritorno a Babilonia nel 312 a.C. si contò l'era seleucide; Apamea sull'Oronte portava il nome della regina."}
]};
MG.popolibattriana=["intruso"];MG.macedoneoasiatico=["sort"];MG.alessandroinbattriana=["order"];MG.monetaseleuco=["dig"];MG.zatteraoxus=["diff"];MG.mappahindukush1=["place"];
Object.assign(UQ,{
 popolibattriana:[`Come si chiama oggi Maracanda?`,`Samarcanda`,[`Balkh`,`Khujand`,`Kabul`]],
 macedoneoasiatico:[`Chi era il padre di Rossane?`,`Ossiarte`,[`Spitamene`,`Besso`,`Artabazo`]],
 alessandroinbattriana:[`Con quale nome si fece re Besso?`,`Artaserse V`,[`Dario IV`,`Ciro II`,`Serse III`]],
 monetaseleuco:[`Quanti elefanti ebbe Seleuco da Chandragupta?`,`Cinquecento`,[`Cinquanta`,`Cinquemila`,`Trecento`]],
 zatteraoxus:[`Come si chiama oggi l'Oxus?`,`Amu Darya`,[`Syr Darya`,`Zeravshan`,`Indo`]],
 mappahindukush1:[`Quale città di oggi sorge dove c'era Alessandria Eschate?`,`Khujand`,[`Samarcanda`,`Begram`,`Kunduz`]]
});
