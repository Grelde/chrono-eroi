// ===== Oggetti della sala 5 dell'ala Babilonesi (Nabonido e la fine) =====
Object.assign(INTRUSI,{
 vetrinanabonido:{t:"Scova l'intruso: Nabonido e la fine",rounds:[
  [["Nabonido","Baldassarre","Ennigaldi-Nanna","Ramses II"],"Nabonido, il figlio Baldassarre e la figlia Ennigaldi erano della stessa famiglia; Ramses II era un faraone d'Egitto."],
  [["Tayma","Harran","Ur","Atene"],"Tayma, Harran e Ur furono luoghi della vita di Nabonido e di sua figlia; Atene no."],
  [["Oannes","Xisuthros","Thalatth","Ercole"],"Oannes, Xisuthros e Thalatth compaiono nei racconti di Beroso; Ercole è un eroe greco."],
  [["Giuseppe Flavio","Eusebio","Giorgio Sincello","Dante"],"Giuseppe Flavio, Eusebio e Sincello conservarono frammenti di Beroso; Dante visse molto dopo e non lo copiò."]]}
});
SORT.mitoostoria={t:"Mito o storia in Beroso?",bins:["🐟 Mito","📜 Storia"],items:[["Oannes esce dal mare e insegna la scrittura",0],["Dieci re regnano 432.000 anni",0],["Xisuthros seppellisce i libri a Sippar",0],["Il regno di Nabonassar nel 747 a.C.",1],["Ciro conquista Babilonia",1],["Nabonido regna diciassette anni",1]]};
ORDERS.finebabilonia={t:"Metti in ordine: la fine di Babilonia",items:["Nabonido diventa re","Nabonido parte per Tayma","Ennigaldi diventa entu a Ur","Ciro conquista Babilonia","Alessandro Magno muore a Babilonia","Beroso scrive la Babyloniaca"]};
DIGS.museoennigaldi=["🏺","Hai liberato la stanza della collezione di Ennigaldi! Nel 1925 Leonard Woolley trovò a Ur, vicino al palazzo della grande sacerdotessa, oggetti di quasi due millenni: un frammento di statua del re Shulgi, un cono di un re di Larsa, un kudurru cassita e una testa di mazza antichissima. Accanto c'erano cilindri d'argilla che li descrivevano: forse le prime etichette da museo. Se fosse davvero un museo è ancora discusso."];
DIFFS.cielocaldeo={t:"Trova le differenze: il cielo dei Caldei",a:["🌙","⭐","🪐","🌒","🌙","⭐","🪐","🌒","🌙","⭐","🪐","🌒","🌙","⭐","🪐","🌒"],d:[[2,"🛸"],[5,"💡"],[8,"🎈"],[15,"🛰️"]],ex:"Gli astronomi babilonesi osservavano Luna, stelle e pianeti a occhio nudo: niente dischi volanti, lampadine, palloncini o satelliti."};
PLACES.mappababilonia5={t:"Metti al posto giusto: Nabonido e la fine",rounds:[
 {n:"I viaggi di Nabonido",bg:["#ece4cf","#b49a66"],s:[["🌙","Harran",34,10],["🏙️","Babilonia",62,46],["🌴","Tayma",22,82]],d:[["🗼",90,90]],
  f:[["👵","La città di Adad-guppi e del tempio Ehulhul",0],["🏛️","La capitale governata da Baldassarre",1],["🐪","L'oasi d'Arabia dove il re visse dieci anni",2]],
  ex:"Nabonido veniva da Harran, città del dio Luna; lasciò Babilonia al figlio Baldassarre e visse dieci anni nell'oasi di Tayma."},
 {n:"Ennigaldi e la Luna",bg:["#e8e2d4","#a8946c"],s:[["🏺","Ur",72,78],["⚔️","Opis",58,26],["🏔️","Carmania",92,70]],d:[["🗽",10,12]],
  f:[["🌕","La città della ziggurat e del giparu di Ennigaldi",0],["🛡️","Dove i Persiani vinsero nel 539 a.C.",1],["🏕️","Dove Ciro mandò Nabonido, secondo Beroso",2]],
  ex:"Ennigaldi era entu a Ur; a Opis, sul Tigri, vinse Ciro; secondo Beroso Nabonido finì i suoi giorni in Carmania."},
 {n:"Il mondo di Beroso",bg:["#e4e4d6","#8e9a78"],s:[["📜","Babilonia",60,50],["🏝️","Kos",10,20],["🏛️","Seleucia",56,40]],d:[["🎡",88,88]],
  f:[["⛩️","Dove Beroso era sacerdote dell'Esagil",0],["✨","L'isola greca della sua scuola, secondo Vitruvio",1],["👑","La nuova capitale dei Seleucidi sul Tigri",2]],
  ex:"Beroso fu sacerdote a Babilonia; Vitruvio lo mette a Kos; Seleucia sul Tigri prese a poco a poco il posto di Babilonia."}
]};
MG.vetrinanabonido=["intruso"];MG.mitoostoria=["sort"];MG.finebabilonia=["order"];MG.museoennigaldi=["dig"];MG.cielocaldeo=["diff"];MG.mappababilonia5=["place"];
Object.assign(UQ,{
 vetrinanabonido:[`Quale dio amava di più Nabonido?`,`Sin, il dio Luna`,[`Marduk`,`Ishtar`,`Adad`]],
 mitoostoria:[`Come si chiamava l'uomo pesce di Beroso?`,`Oannes`,[`Xisuthros`,`Kingu`,`Humbaba`]],
 finebabilonia:[`In che anno Ciro conquistò Babilonia?`,`539 a.C.`,[`612 a.C.`,`323 a.C.`,`605 a.C.`]],
 museoennigaldi:[`In che anno Woolley trovò la collezione di Ennigaldi?`,`1925`,[`1899`,`1849`,`1972`]],
 cielocaldeo:[`Come chiamavano i Greci i sapienti babilonesi?`,`Caldei`,[`Persiani`,`Fenici`,`Sciti`]],
 mappababilonia5:[`In quale oasi visse Nabonido per dieci anni?`,`Tayma`,[`Siwa`,`Palmira`,`Gerico`]]
});
