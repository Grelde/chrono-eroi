// ===== Oggetti della sala 4 dell'ala Africa antica (Meroe: piramidi e scrittura) =====
Object.assign(INTRUSI,{
 vetrinameroe:{t:"Scova l'intruso: la città di Meroe",rounds:[
  [["Scoria di ferro","Carbone di legna","Forno per il ferro","Gas naturale"],"Scorie, carbone e forni raccontano il ferro di Meroe; il gas naturale non si usava."],
  [["Qore","Candace","Scriba","Doge"],"Qore (re), candace e scriba appartengono a Kush; il doge governava Venezia."],
  [["Meroe","Naga","Musawwarat","Petra"],"Meroe, Naga e Musawwarat sono nel patrimonio UNESCO in Sudan; Petra è in Giordania."],
  [["Avorio","Ebano","Oro","Patata"],"Avorio, ebano e oro viaggiavano da Meroe; la patata viene dalle Americhe."]]}
});
SORT.scritturameroe={t:"Che cosa vuol dire la parola?",bins:["💧 Natura","👑 Persone"],items:[["ato: acqua",0],["masa: sole",0],["qore: re",1],["kandi: donna",1],["bar: uomo",1],["Il Nilo",0]]};
ORDERS.leggeremeroe={t:"Metti in ordine: leggere il meroitico",items:["A Meroe nasce la scrittura meroitica","La lingua smette di essere parlata","I viaggiatori dell'Ottocento copiano le iscrizioni","Griffith assegna i suoni ai segni","I segni entrano nello standard Unicode"]};
DIGS.scavomeroe=["⛏️","Hai scavato a Meroe! Tra i resti ci sono cumuli di scorie di ferro, cocci dipinti e pietre con iscrizioni. Dal 1910 John Garstang vi portò alla luce un palazzo e diversi templi. Ogni oggetto va annotato nel punto esatto in cui si trova."];
DIFFS.bancoscriba={t:"Trova le differenze: il banco dello scriba",a:["📜","🏺","🪶","🪔","📜","🏺","🪶","🪔","📜","🏺","🪶","🪔","📜","🏺","🪶","🪔"],d:[[1,"💻"],[6,"🖊️"],[11,"💡"],[12,"📰"]],ex:"Uno scriba di Meroe non aveva computer, penne a sfera, lampadine o giornali."};
PLACES.mappameroe={t:"Metti al posto giusto: i luoghi di Meroe",rounds:[
 {n:"L'isola di Meroe",bg:["#efe2c4","#b07a3a"],s:[["🔺","Meroe",24,62],["🦁","Naga",72,70],["🐘","Musawwarat",62,30]],d:[["🌊",10,20]],
  f:[["⚒️","La città delle scorie di ferro e delle piramidi",0],["🏛️","Il tempio di Amon di Natakamani e Amanitore",1],["🧱","Il grande recinto di cortili e rampe",2]],
  ex:"A Meroe c'erano forni e piramidi, a Naga il tempio di Amon, a Musawwarat il Grande Recinto."},
 {n:"Dove sono oggi",bg:["#e3e6ea","#6a7f95"],s:[["🏛️","Berlino e Monaco",48,18],["🇬🇧","Londra",18,26],["🇸🇩","Sudan",62,74]],d:[["❄️",88,10]],
  f:[["💍","I gioielli portati via da Ferlini",0],["🗿","La testa di bronzo di Augusto trovata a Meroe",1],["🔺","Le piramidi",2]],
  ex:"I gioielli di Ferlini sono in Germania, la testa di Augusto al British Museum, le piramidi in Sudan."}
]};
MG.vetrinameroe=["intruso"];MG.scritturameroe=["sort"];MG.leggeremeroe=["order"];MG.scavomeroe=["dig"];MG.bancoscriba=["diff"];MG.mappameroe=["place"];
Object.assign(UQ,{
 vetrinameroe:[`Quale metallo si lavorava molto a Meroe?`,`Il ferro`,[`L'alluminio`,`Il titanio`,`Il platino`]],
 scritturameroe:[`Che cosa significa la parola qore?`,`Re`,[`Acqua`,`Dio`,`Sole`]],
 leggeremeroe:[`Chi assegnò i suoni ai segni meroitici all'inizio del Novecento?`,`F. Ll. Griffith`,[`Champollion`,`George Reisner`,`Giuseppe Ferlini`]],
 scavomeroe:[`Chi cominciò a scavare Meroe in modo sistematico dal 1910?`,`John Garstang`,[`Bernard Fagg`,`Flinders Petrie`,`Heinrich Schliemann`]],
 bancoscriba:[`Che cosa separa le parole nel meroitico?`,`Puntini in colonna`,[`Numeri`,`Disegni di animali`,`Nulla`]],
 mappameroe:[`Quale sito ha il Grande Recinto?`,`Musawwarat es-Sufra`,[`Kerma`,`El-Kurru`,`Napata`]]
});
