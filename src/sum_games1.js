// ===== Oggetti della sala 1 dei Sumeri (le prime città) =====
ORDERS.tavkushim={t:"Dai gettoni alla scrittura",items:["Si contano i beni con gettoni d'argilla","I gettoni si chiudono in una bolla sigillata","Le impronte dei gettoni si imprimono sulla bolla","Si usano tavolette con i soli segni dei numeri","Accanto ai numeri compaiono i segni delle cose e i nomi","Kushim firma il conto di 29.086 misure d'orzo"]};
PLACES.vasowarka={t:"Metti al posto giusto: il mondo di Uruk",rounds:[
 {n:"Le fasce del vaso di Warka",bg:["#f4ecdc","#d9c7a3"],s:[["🌊","In basso: acqua e natura",18,70],["🚶","Al centro: gli uomini",50,48],["🏛️","In cima: il tempio della dea",82,24]],d:[["🌴",8,30],["🌴",92,78]],
  f:[["🌾","Orzo e palme",0],["🧺","Portatori con cesti e giare",1],["🙋‍♀️","La dea Inanna che riceve i doni",2]],
  ex:"Il vaso si legge dal basso verso l'alto: l'acqua e le piante, poi le pecore e gli uomini che portano offerte, e in cima Inanna davanti al suo tempio. È l'ordine del mondo per i Sumeri."},
 {n:"La rete di Uruk",bg:["#e9eef0","#c6d3c9"],s:[["🏙️","Uruk, nella pianura del sud",62,76],["🧱","Habuba Kabira, in Siria",30,26],["🏔️","Godin Tepe, sui monti dell'Iran",84,34]],d:[["🌊",46,50],["🌊",54,62]],
  f:[["🏛️","Il recinto sacro dell'Eanna",0],["📐","Una città nuova con strade dritte",1],["🫏","Mercanti in un villaggio di montagna",2]],
  ex:"A Uruk c'era il grande recinto sacro dell'Eanna; Habuba Kabira, sull'Eufrate in Siria, fu costruita tutta in una volta come una colonia; a Godin Tepe, sui monti dell'Iran, i mercanti di Uruk vivevano dentro un villaggio locale."},
 {n:"Eridu e le sue acque",bg:["#e3efe6","#b7d3bd"],s:[["⛩️","Il tempio di Enki",50,30],["🌿","La palude",18,68],["🏠","Il villaggio",82,68]],d:[["🦆",8,40],["🌴",92,40]],
  f:[["🐟","Offerte di pesce per il dio",0],["🛶","Barche di canne per pescare",1],["🏡","Case con una grande sala centrale",2]],
  ex:"Nel tempio di Enki a Eridu sono state trovate molte lische di pesce, forse offerte al dio delle acque dolci; nelle paludi si pescava con barche di canne; nel villaggio le case di epoca Ubaid avevano una grande sala centrale con stanze ai lati."}
]};
Object.assign(INTRUSI,{
 damauruk:{t:"Scova l'intruso: le prime città",rounds:[
  [["Eridu","Uruk","Ur","Atene"],"Atene è una città greca: Eridu, Uruk e Ur sono antiche città sumere del sud della Mesopotamia."],
  [["Enki","Inanna","Anu","Giove"],"Giove è un dio romano: Enki, Inanna e Anu sono divinità sumere."],
  [["Ubaid","Uruk","Jemdet Nasr","Rinascimento"],"Il Rinascimento è un'epoca europea del Quattrocento e Cinquecento: Ubaid, Uruk e Jemdet Nasr sono periodi della Mesopotamia antica."],
  [["Vaso di Warka","Dama di Uruk","Stele della caccia","Maschera di Tutankhamon"],"La maschera di Tutankhamon viene dall'Egitto: il vaso, la Dama e la stele vengono tutti da Uruk."]]}
});
DIFFS.sigillosum={t:"Trova le differenze: l'impronta del sigillo",a:["🐂","🌾","🐂","🌾","🦁","🏛️","🦁","🏛️","🐑","🌾","🐑","🌾","🦁","🏛️","🦁","🏛️"],d:[[1,"🌴"],[6,"🐕"],[10,"🐐"],[15,"🏠"]],ex:"Un sigillo cilindrico, fatto rotolare sull'argilla, ripete sempre lo stesso disegno: per questo un'impronta diversa dal solito era subito notata. Le scene più comuni erano animali, spighe, templi e file di persone."};
SORT.stelecaccia={t:"Mito o archeologia?",bins:["📜 Racconto del mito","⛏️ Prova degli scavi"],items:[["Alulim regnò 28.800 anni",0],["Adapa ruppe l'ala del Vento del Sud",0],["I saggi vennero dall'acqua",0],["A Eridu ci sono circa 18 templi uno sopra l'altro",1],["A Uruk furono trovate migliaia di ciotole delle razioni",1],["Gli strati di fango di Ur e Kish sono di epoche diverse",1]]};
DIGS.falcettoubaid=["🌙","Hai scoperto un falcetto d'argilla cotta del periodo Ubaid!"];
MG.tavkushim=["order"];MG.vasowarka=["place"];MG.damauruk=["intruso"];MG.sigillosum=["diff"];MG.stelecaccia=["sort"];MG.falcettoubaid=["dig"];
Object.assign(UQ,{
 tavkushim:[`Che cosa registra la tavoletta di Kushim?`,`Misure d'orzo e un periodo di 37 mesi`,[`Una poesia d'amore`,`Le leggi di un re`,`Una mappa del mondo`]],
 vasowarka:[`Quale dea compare in cima al vaso di Warka?`,`Inanna`,[`Iside`,`Atena`,`Venere`]],
 damauruk:[`Che cosa accadde alla Dama di Uruk nel 2003?`,`Fu rubata dal Museo di Baghdad e poi ritrovata`,[`Fu venduta a un re`,`Fu portata sulla Luna`,`Fu dipinta d'oro`]],
 sigillosum:[`Come si usava un sigillo cilindrico?`,`Facendolo rotolare sull'argilla morbida`,[`Bagnandolo nell'inchiostro`,`Gettandolo nel fuoco`,`Soffiandoci dentro`]],
 stelecaccia:[`Che cosa fa il re-sacerdote sulla stele della caccia?`,`Colpisce i leoni con la lancia e con l'arco`,[`Pesca nel fiume`,`Costruisce una piramide`,`Scrive una tavoletta`]],
 falcettoubaid:[`Perché i contadini di Ubaid facevano falcetti d'argilla cotta?`,`Perché nella pianura mancava la pietra`,[`Perché erano più belli dell'oro`,`Perché il ferro era vietato`,`Per giocare`]]
});
