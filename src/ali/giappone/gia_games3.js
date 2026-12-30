// ===== Oggetti della sala 3 dell'ala del Giappone antico (Yayoi: riso e metalli) =====
Object.assign(INTRUSI,{
 vetrinayayoi:{t:"Scova l'intruso: al tempo degli Yayoi",rounds:[
  [["Zappa di legno","Coltello di pietra","Magazzino su pali","Trattore"],"Gli Yayoi coltivavano con attrezzi di legno e pietra: il trattore arriva quasi duemila anni dopo."],
  [["Campana dōtaku","Specchio di bronzo","Spada di bronzo","Orologio a cucù"],"Campane, specchi e spade erano di bronzo; l'orologio a cucù è europeo e molto più recente."],
  [["Riso","Miglio","Legumi","Mais"],"Riso, miglio e legumi si coltivavano; il mais viene dalle Americhe."],
  [["Itazuke","Nabatake","Toro","Pompei"],"Itazuke, Nabatake e Toro hanno restituito risaie o coltivazioni antiche in Giappone; Pompei è in Italia."]]}
});
SORT.pietraometallo={t:"Legno e pietra o metallo?",bins:["🪵 Legno o pietra","⚒️ Bronzo o ferro"],items:[["Coltello da mietitura a mezzaluna",0],["Campana dōtaku",1],["Zappa per la risaia",0],["Specchio di rango",1],["Scala ricavata da un tronco",0],["Assi per rinforzare gli argini",0],["Spada per le cerimonie",1]]};
ORDERS.annoriso={t:"Metti in ordine: un anno in risaia",items:["Si preparano il campo e i canali","Si allaga la risaia","Si semina o si trapianta","Si tolgono le erbacce e si controlla l'acqua","Si mietono le spighe","Il riso asciutto va in magazzino"]};
DIGS.scavotoro=["🌾","Hai scavato a Toro! Nel 1943, durante lavori per una fabbrica militare, riaffiorarono legni antichi. Dal 1947 gli scavi trovarono capanne, magazzini e più di cinquanta risaie con argini di terra, assi e pali."];
DIFFS.officinabronzo={t:"Trova le differenze: l'officina del bronzo",a:["🔥","🪨","🔔","🏺","🔥","🪨","🔔","🏺","🔥","🪨","🔔","🏺","🔥","🪨","🔔","🏺"],d:[[2,"📱"],[5,"🔋"],[8,"💡"],[15,"🕶️"]],ex:"In un'officina Yayoi c'erano fuoco, stampi, bronzo e vasi: niente telefoni, batterie, lampadine o occhiali da sole."};
PLACES.mappagiappone3={t:"Metti al posto giusto: il viaggio del riso",rounds:[
 {n:"Dal continente al Giappone",bg:["#dceaf2","#4a7a52"],s:[["🚣","Corea",18,34],["🌾","Kyūshū",40,70],["🏡","Shizuoka",76,42]],d:[["🏔️",82,82]],
  f:[["⛵","La via principale per cui arriva la coltura del riso",0],["🥇","Le prime risaie del Giappone, come a Itazuke",1],["🪵","Il villaggio di Toro con le sue risaie",2]],
  ex:"Il riso arriva soprattutto dalla penisola di Corea, compare nel nord di Kyūshū e si diffonde verso est, fino a villaggi come Toro."},
 {n:"Nello stesso tempo",bg:["#efe6d0","#a8773f"],s:[["🏛️","Roma",18,40],["🐉","Cina",55,32],["🏔️","Perù",40,72]],d:[["❄️",88,12]],
  f:[["⚔️","Cresce l'impero di Augusto e dei suoi successori",0],["📜","Governa la dinastia Han",1],["🐒","Sul deserto si disegnano le linee di Nazca",2]],
  ex:"Mentre gli Yayoi coltivano riso, Roma è un impero, in Cina regnano gli Han e in Perù i Nazca tracciano le loro linee."}
]};
MG.vetrinayayoi=["intruso"];MG.pietraometallo=["sort"];MG.annoriso=["order"];MG.scavotoro=["dig"];MG.officinabronzo=["diff"];MG.mappagiappone3=["place"];
Object.assign(UQ,{
 vetrinayayoi:[`Che cosa coltivavano gli Yayoi in campi allagati?`,`Il riso`,[`Il mais`,`Le patate`,`Il cacao`]],
 pietraometallo:[`Di che cosa sono fatte le campane dōtaku?`,`Di bronzo`,[`Di legno`,`Di vetro`,`Di terracotta`]],
 annoriso:[`A che cosa serve un argine?`,`A trattenere l'acqua`,[`A cuocere il riso`,`A fondere il bronzo`,`A tessere`]],
 scavotoro:[`In quale città si trova il sito di Toro?`,`Shizuoka`,[`Kyoto`,`Sapporo`,`Nagasaki`]],
 officinabronzo:[`Il bronzo è una lega di…`,`Rame e stagno`,[`Ferro e sabbia`,`Oro e sale`,`Argilla e acqua`]],
 mappagiappone3:[`Da dove arriva soprattutto la coltura del riso?`,`Dalla penisola di Corea`,[`Dal Perù`,`Dall'Egitto`,`Dall'Australia`]]
});
