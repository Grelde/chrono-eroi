// ===== Oggetti della sala 2 dell'Egitto (dei, aldilà e Medio Regno) =====
Object.assign(INTRUSI,{
 amuleti:{t:"Scova l'intruso: dei, amuleti e aldilà",rounds:[
  [["Ankh","Djed","Udjat","Quadrifoglio"],"Il quadrifoglio porta fortuna nelle tradizioni europee: ankh (vita), djed (stabilità) e udjat (salute) erano amuleti egizi."],
  [["Horus","Anubi","Thot","Zeus"],"Zeus è il re degli dei greci: Horus (falco), Anubi (sciacallo) e Thot (ibis) sono dei egizi."],
  [["Imseti","Hapi","Duamutef","Ammit"],"Ammit è la divoratrice dei cuori pesanti: Imseti, Hapi e Duamutef sono tre dei quattro figli di Horus che proteggono i vasi canopi."],
  [["Natron","Resina","Lino","Ghiaccio"],"Il ghiaccio non si usava: gli imbalsamatori seccavano il corpo con il natron, lo ungevano di resine e lo fasciavano con il lino."]]}
});
DIFFS.meketre={t:"Trova le differenze: i modellini di Meketre",a:["🍞","🍺","🛶","🌾","🐂","🪑","🏺","💍","🌾","🛶","🍞","🐟","🪑","🍺","🐂","🌿"],d:[[3,"🍇"],[6,"🧺"],[11,"🦆"],[14,"🐐"]],ex:"Nella tomba del funzionario Meketre, a Tebe, furono trovati modellini di legno dipinto: barche, granai, panetterie, birrerie, una stalla con i buoi e perfino la sua casa con il giardino."};
PLACES.pianta={t:"Metti al posto giusto: templi, aldilà e città",rounds:[
 {n:"Un tempio egizio",bg:["#f6e7c1","#d9bf8a"],s:[["🌞","Cortile aperto",16,58],["🌿","Sala ipostila",50,58],["🚪","Santuario (buio)",84,40]],d:[["🔺",4,22],["🔺",96,22],["🦅",50,14]],
  f:[["👨‍👩‍👧","La gente nei giorni di festa",0],["🎶","Le cantanti tra le colonne",1],["🧑‍🦲","Il sacerdote capo davanti al naos",2]],
  ex:"Nei giorni di festa la gente poteva arrivare nel cortile aperto; la sala ipostila, con le colonne a papiro, era per i sacerdoti e i cantori; nel santuario buio, davanti al naos, entravano solo il re e i grandi sacerdoti."},
 {n:"La pesatura del cuore",bg:["#efe2c8","#c9b38a"],s:[["⚖️","Bilancia",50,58],["🪑","Trono",86,40],["📜","Posto dello scriba",16,40]],d:[["🪶",36,20],["❤️",64,20],["🐊",50,88]],
  f:[["🐺","Anubi, che pesa il cuore",0],["👑","Osiride, il giudice",1],["✍️","Thot, che scrive il risultato",2]],
  ex:"Anubi controlla la bilancia con il cuore e la piuma di Maat; Osiride siede in trono come giudice; Thot, lo scriba degli dei, scrive il risultato. Ammit aspetta vicino alla bilancia."},
 {n:"La città di Kahun",bg:["#e9e2cf","#cdbb95"],s:[["🏘️","Case degli operai (ovest)",16,58],["🏡","Ville dei funzionari (nord)",50,28],["🔺","Piramide di Senusret II",86,58]],d:[["🌴",34,86],["🐐",66,86],["🌾",4,24]],
  f:[["🔨","L'operaio con la famiglia",0],["📜","Il funzionario con gli scribi",1],["👑","Il re sepolto",2]],
  ex:"A Kahun gli operai vivevano nelle piccole case uguali a ovest, i funzionari nelle grandi ville a nord; il re Senusret II era sepolto nella piramide di Lahun, per cui la città era nata."}
]};
ORDERS.uncino={t:"I settanta giorni dell'imbalsamatore",items:["Lavare il corpo con acqua e vino di palma","Togliere il cervello con l'uncino","Togliere gli organi dal fianco sinistro","Coprire il corpo di natron per quaranta giorni","Ungerlo con oli e resine","Fasciarlo con le bende e gli amuleti","Celebrare l'apertura della bocca"]};
MG.amuleti=["intruso"];MG.meketre=["diff"];MG.pianta=["place"];MG.uncino=["order"];
Object.assign(UQ,{
 amuleti:[`Che cosa rappresenta l'ankh?`,`La vita`,[`La morte`,`La guerra`,`La pioggia`]],
 meketre:[`Che cosa mostravano i modellini di legno del Medio Regno?`,`Barche, granai, panetterie e scene di lavoro`,[`Automobili e treni`,`Castelli medievali`,`Soltanto dei con la testa di animale`]],
 pianta:[`Quale parte del tempio era la più buia e segreta?`,`Il santuario con il naos`,[`Il cortile aperto`,`Il pilone`,`Il lago sacro`]],
 uncino:[`Quanto durava la mummificazione completa?`,`Settanta giorni`,[`Un giorno`,`Un anno`,`Sette giorni`]]
});
