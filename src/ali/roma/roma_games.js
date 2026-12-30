// ===== Nuovi mini giochi: «Scova l'intruso» e «Trova le differenze» (primi oggetti: Roma, sale 2 e 3) =====
// intruso: ogni turno ha 4 voci, l'ultima scritta è l'intruso (vengono mescolate), poi la spiegazione
const INTRUSI={
 fichi:{t:"Scova l'intruso: le guerre puniche",rounds:[
  [["Annibale","Asdrubale","Amilcare Barca","Scipione"],"Scipione era romano: gli altri erano generali cartaginesi della famiglia Barca."],
  [["Milazzo","Egadi","Zama","Alesia"],"Alesia è la battaglia di Cesare in Gallia (52 a.C.): le altre sono battaglie delle guerre puniche."],
  [["Elefanti","Corvo","Quinquereme","Testuggine di carri armati"],"I carri armati non esistevano: elefanti, corvo e quinqueremi sono armi delle guerre puniche."],
  [["Sagunto","Cartagena","Cartagine","Atene"],"Atene non c'entra: Sagunto, Cartagena e Cartagine sono luoghi delle guerre tra Roma e Cartagine."]]},
 catene:{t:"Scova l'intruso: schiavi e gladiatori",rounds:[
  [["Spartaco","Crisso","Enomao","Pompeo"],"Pompeo era un generale romano: Spartaco, Crisso ed Enomao guidarono la rivolta dei gladiatori."],
  [["Reziario","Mirmillone","Trace","Legato"],"Il legato era un ufficiale dell'esercito: reziario, mirmillone e trace erano tipi di gladiatori."],
  [["Capua","Vesuvio","Lucania","Britannia"],"La Britannia è lontanissima: la rivolta di Spartaco passò da Capua, dal Vesuvio e dalla Lucania."],
  [["Rete","Tridente","Spada corta","Arco lungo inglese"],"L'arco lungo inglese è medievale: rete, tridente e spada corta erano armi dei gladiatori."]]}
};
// differenze: due quadri 4x4 di figure; a destra alcune caselle sono cambiate (indice, nuova figura)
const DIFFS={
 elefante:{t:"Trova le differenze: l'esercito di Annibale",a:["🏔️","🏔️","❄️","🏔️","🐘","⛺","🐘","🌲","🛡️","🐎","⚔️","🐘","🌲","🔥","🛡️","🐎"],d:[[2,"☀️"],[6,"🐪"],[9,"🐂"],[13,"💧"]],ex:"Annibale passò le Alpi in autunno, tra neve e ghiaccio, con circa 37 elefanti e migliaia di cavalieri."},
 rostri:{t:"Trova le differenze: il Foro romano",a:["🏛️","🏛️","🦅","🏛️","📜","🗣️","📜","⚖️","🧑‍⚖️","🪙","🧑‍⚖️","🏺","🌿","🗿","🌿","🏛️"],d:[[2,"🕊️"],[5,"🤐"],[9,"💎"],[14,"🌹"]],ex:"Nel Foro gli oratori come Cicerone parlavano dalla tribuna dei Rostri, davanti al popolo e ai giudici."}
};
Object.assign(UQ,{
 elefante:[`Con quanti elefanti partì circa Annibale dalla Spagna?`,`Circa 37`,[`Circa 3`,`Circa 370`,`Nessuno`]],
 fichi:[`Che cosa voleva dimostrare Catone mostrando i fichi in Senato?`,`Che Cartagine era vicina, ricca e pericolosa`,[`Che i fichi romani erano migliori`,`Che Cartagine era povera`,`Che bisognava fare pace`]],
 catene:[`Da quale città partì la rivolta di Spartaco?`,`Da Capua`,[`Da Cartagine`,`Da Atene`,`Da Alessandria`]],
 rostri:[`Che cosa erano i Rostri del Foro?`,`La tribuna degli oratori, decorata con prue di navi nemiche`,[`Il mercato del pesce`,`La prigione`,`Il tempio di Giove`]]
});
Object.keys(INTRUSI).forEach(k=>MG[k]=["intruso"]);Object.keys(DIFFS).forEach(k=>MG[k]=["diff"]);
const _play1=playObj;
playObj=function(o){const g=MG[o.id][0];if(g=="intruso")return intrusoGame(o);if(g=="diff")return diffGame(o);_play1(o)};
function intrusoGame(o){const D=INTRUSI[o.id],R=shuffle(D.rounds.map(r=>r));let k=0,err=0;
 const draw=()=>{const [it,ex]=R[k],odd=it[3],opts=shuffle(it.slice());
  openOv(`${ogHeader("🕵️ "+D.t)}<div class="card center"><small>Turno ${k+1} di ${R.length}: tre voci vanno d'accordo, una no. Tocca l'intruso!</small></div>
  <div class="igrid">${opts.map(x=>`<button class="opt icard" data-v="${x.replace(/"/g,"&quot;")}">${x}</button>`).join("")}</div><div id="fb"></div><button class="btn" id="nx" style="display:none">Avanti</button><div class="center"><small>Errori: ${err}</small></div>`);
  $("#x").onclick=closeOv;
  document.querySelectorAll(".icard").forEach(b=>b.onclick=()=>{if(b.dataset.v==odd){document.querySelectorAll(".icard").forEach(c=>{c.disabled=true;if(c===b)c.classList.add("ok")});
    $("#fb").innerHTML=`<div class="fb ok pop">✅ Trovato! ${ex}</div>`;const nx=$("#nx");nx.style.display="block";nx.onclick=()=>{k++;if(k>=R.length)return ogDone(o,"Detective della storia!",err?`Hai trovato tutti gli intrusi con ${err} errori.`:"Tutti gli intrusi al primo colpo!",err?10:15);draw()}}
   else{err++;b.classList.add("bad","shake");b.disabled=true;$("#fb").innerHTML=`<div class="fb bad pop">❌ «${b.dataset.v}» va d'accordo con gli altri: cerca ancora!</div>`}})};
 draw()}
function diffGame(o){const D=DIFFS[o.id],B=D.a.slice();D.d.forEach(([i,e])=>B[i]=e);const found=new Set();let err=0;
 const cell=(arr,i,side)=>`<button class="dcell${side=="b"&&found.has(i)?" dfound":""}${side=="a"&&found.has(i)?" dmark":""}" data-${side}="${i}">${arr[i]}</button>`;
 const draw=()=>{openOv(`${ogHeader("🔍 "+D.t)}<div class="card center"><small>I due quadri sembrano uguali, ma nel secondo ci sono <b>${D.d.length}</b> differenze. Toccale nel quadro a destra! Trovate: <b>${found.size}/${D.d.length}</b> · Errori: ${err}/5</small></div>
  <div class="dwrap"><div class="dframe"><div class="dlab">Originale</div><div class="dgrid">${D.a.map((_,i)=>cell(D.a,i,"a")).join("")}</div></div><div class="dframe"><div class="dlab">Copia</div><div class="dgrid">${B.map((_,i)=>cell(B,i,"b")).join("")}</div></div></div><div id="fb"></div>`);
  $("#x").onclick=closeOv;
  document.querySelectorAll("[data-b]").forEach(b=>b.onclick=()=>{const i=+b.dataset.b;if(found.has(i))return;
   if(D.d.some(x=>x[0]==i)){found.add(i);if(found.size==D.d.length)return ogDone(o,"Occhio di falco!",`${D.ex}`,err?10:15);draw();$("#fb").innerHTML=`<div class="fb ok pop">✅ Ecco una differenza: ${D.a[i]} è diventato ${B[i]}!</div>`}
   else{err++;if(err>=5){mgFatto();openOv(`${ogHeader("🔍 "+D.t)}<div class="center big">🙈</div><p class="center">Troppi tocchi a vuoto! Guarda bene casella per casella.</p>${mgAvviso()}<button class="btn" id="a">Torna al museo</button>`);$("#x").onclick=$("#a").onclick=closeOv;return}
    draw();$("#fb").innerHTML=`<div class="fb bad pop">❌ Questa casella è uguale all'originale.</div>`}})};
 draw()}

// ===== «Metti al posto giusto»: 2-3 figure da sistemare nel punto giusto di una scena (tocca la figura, poi il posto; oppure trascinala) =====
// scena: bg = [cielo, terreno]; s = posti [emoji, nome, x%, y%]; f = figure [emoji, nome, indice del posto]; ex = spiegazione
const PLACES={
 plastico:{t:"Metti al posto giusto: una città romana",rounds:[
  {n:"Il Foro romano",bg:["#cfe8f7","#e9d8b4"],s:[["svg:temple","Curia",18,36],["svg:rostra","Rostri",50,60],["svg:hall","Basilica",82,36]],d:[["🌳",4,30],["🌲",34,30],["🏺",66,80],["🌳",96,28],["🕊️",62,12]],
   f:[["🗣️","L'oratore",1],["📜","Seneca, senatore e filosofo",0],["⚖️","Il giudice",2]],
   ex:"L'oratore parlava al popolo dalla tribuna dei Rostri; i senatori come Seneca si riunivano nella Curia; nella basilica coperta si svolgevano i processi."},
  {n:"Le terme",bg:["#dbeafe","#d6c7b0"],s:[["🔥","Praefurnium",18,62],["♨️","Calidario",50,36],["🤼","Palestra",82,62]],d:[["💧",34,70],["🌿",4,30],["🏺",66,84],["🌿",96,30]],
   f:[["🪵","Lo schiavo fornaciaio",0],["🧖","Il bagnante",1],["🤸","Il lottatore",2]],
   ex:"Lo schiavo alimentava con la legna il forno, il praefurnium; il bagnante sudava nel calidario caldissimo; il lottatore si allenava nella palestra."},
  {n:"Il Colosseo",bg:["#e0f2fe","#e7cfa0"],s:[["🏟️","Arena",50,64],["🎖️","Prime file",20,40],["🧱","Gradinate in alto",80,24]],d:[["🦁",80,80],["🌤️",8,12],["🚩",36,14]],
   f:[["⚔️","Il gladiatore",0],["🟣","Il senatore",1],["🧺","Il popolano",2]],
   ex:"Il gladiatore combatteva nell'arena; gli spettatori sedevano per classe sociale: i senatori nelle prime file, il popolo sulle gradinate più alte."},
  {n:"La domus",bg:["#fdf2d8","#e5c79a"],s:[["📜","Tablino",50,32],["🕯️","Larario",16,58],["🍇","Triclinio",84,58]],d:[["⛲",50,84],["🌿",4,26],["🏺",30,84],["🌿",96,26]],
   f:[["🙇","Il cliente in toga",0],["🌿","La matrona con l'incenso",1],["🛋️","L'ospite a cena",2]],
   ex:"Il cliente veniva ricevuto dal patrono nel tablino; la matrona offriva incenso agli dei di casa nel larario; gli ospiti cenavano sdraiati nel triclinio."}
 ]}
};
DIFFS.mosaico={t:"Trova le differenze: il mosaico di una domus",a:["🐕","🏛️","🌿","🏺","🍇","🐟","🕊️","🌿","🍞","🏺","⛲","🌸","🫒","🐦","🍇","🐕"],d:[[0,"🐈"],[5,"🦑"],[9,"🪣"],[13,"🦜"]],ex:"All'ingresso della Casa del Poeta Tragico, a Pompei, un mosaico mostra un cane alla catena con la scritta «Cave canem»: attenti al cane!"};
MG.mosaico=["diff"];
Object.assign(UQ,{
 plastico:[`Come si chiamano le due strade principali di una città romana?`,`Cardo e decumano`,[`Via Appia e via Aurelia`,`Foro e basilica`,`Statumen e rudus`]],
 mosaico:[`Come si chiamava la sala da pranzo della domus, con tre letti?`,`Il triclinio`,[`L'atrio`,`Il tablino`,`Il peristilio`]]
});
Object.keys(PLACES).forEach(k=>MG[k]=["place"]);
const _play2=playObj;
playObj=function(o){if(MG[o.id]&&MG[o.id][0]=="place")return placeGame(o);_play2(o)};
const PSVG={temple:'<svg viewBox="0 0 60 50" width="58" height="48"><path d="M4 18 30 4 56 18Z" fill="#e9dcc3" stroke="#8a6a3a" stroke-width="2"/><rect x="6" y="18" width="48" height="4" fill="#d9c9a8"/>'+[10,20,30,40,50].map(x=>`<rect x="${x-2.5}" y="22" width="5" height="20" fill="#f5efe2" stroke="#8a6a3a"/>`).join("")+'<rect x="3" y="42" width="54" height="6" fill="#d9c9a8" stroke="#8a6a3a"/></svg>',
 hall:'<svg viewBox="0 0 70 50" width="66" height="46"><rect x="3" y="10" width="64" height="7" fill="#d9c9a8" stroke="#8a6a3a" stroke-width="2"/>'+[8,16,24,32,40,48,56,64].map(x=>`<rect x="${x-2}" y="17" width="4" height="25" fill="#f5efe2" stroke="#8a6a3a"/>`).join("")+'<rect x="2" y="42" width="66" height="6" fill="#d9c9a8" stroke="#8a6a3a"/></svg>',
 rostra:'<svg viewBox="0 0 70 44" width="66" height="42"><rect x="6" y="16" width="58" height="22" fill="#e9dcc3" stroke="#8a6a3a" stroke-width="2"/><path d="M14 22l-8 5 8 5Z M36 22l-8 5 8 5Z M58 22l-8 5 8 5Z" fill="#a16207"/><rect x="4" y="12" width="62" height="5" fill="#d9c9a8" stroke="#8a6a3a"/><circle cx="35" cy="7" r="4" fill="#b45309"/></svg>'};
const picon=e=>e.startsWith("svg:")?PSVG[e.slice(4)]:e;
function placeGame(o){const D=PLACES[o.id];let k=0,err=0;
 const draw=()=>{const R=D.rounds[k],done=new Set();let sel=null;
  const figs=shuffle(R.f.map((f,i)=>i));
  openOv(`${ogHeader("📍 "+D.t)}<div class="card center"><small>Scena ${k+1} di ${D.rounds.length}: <b>${R.n}</b>. Tocca una figura e poi il posto dove stava (o trascinala lì). Errori: <b id="perr">${err}</b>/5</small></div>
  <div class="pscene" style="background:linear-gradient(${R.bg[0]} 0 46%,${R.bg[1]} 46%)">${(R.d||[]).map(d=>`<div class="pdeco" style="left:${d[1]}%;top:${d[2]}%">${d[0]}</div>`).join("")}${R.s.map((s,i)=>`<div class="pspot" data-s="${i}" style="left:${s[2]}%;top:${s[3]}%"><div class="pe">${picon(s[0])}</div><div class="pl">${s[1]}</div><div class="pd" data-s="${i}"></div></div>`).join("")}</div>
  <div class="ptray">${figs.map(i=>`<button class="pfig" data-f="${i}"><span class="pe">${R.f[i][0]}</span>${R.f[i][1]}</button>`).join("")}</div><div id="fb"></div><button class="btn" id="nx" style="display:none">Avanti</button>`);
  $("#x").onclick=closeOv;
  const pick=b=>{document.querySelectorAll(".pfig").forEach(c=>c.classList.toggle("sel",c===b));sel=b?+b.dataset.f:null};
  const drop=si=>{if(sel==null||done.has(sel))return;const f=R.f[sel],b=document.querySelector(`.pfig[data-f="${sel}"]`);
   if(f[2]==si){done.add(sel);const sp=document.querySelector(`.pspot[data-s="${si}"]`);sp.classList.add("ok");sp.querySelector(".pd").textContent=f[0];b.classList.add("used");pick(null);
    $("#fb").innerHTML=`<div class="fb ok pop">✅ Giusto: ${f[1].charAt(0).toLowerCase()+f[1].slice(1)} stava qui, ${R.s[si][1].toLowerCase()=="arena"?"nell'arena":"nel posto «"+R.s[si][1]+"»"}.</div>`;
    if(done.size==R.f.length){$("#fb").innerHTML=`<div class="fb ok pop">✅ Scena completata! ${R.ex}</div>`;const nx=$("#nx");nx.style.display="block";nx.onclick=()=>{k++;if(k>=D.rounds.length)return ogDone(o,"Regista della storia!",err?`Hai sistemato tutte le figure con ${err} errori.`:"Tutte le figure al posto giusto al primo colpo!",err?10:15);draw()}}}
   else{err++;b.classList.add("shake");setTimeout(()=>b.classList.remove("shake"),400);$("#perr").textContent=err;
    if(err>=5){mgFatto();openOv(`${ogHeader("📍 "+D.t)}<div class="center big">🤔</div><p class="center">Troppi errori! Ripensa a che cosa si faceva in ogni luogo.</p>${mgAvviso()}<button class="btn" id="a">Torna al museo</button>`);$("#x").onclick=$("#a").onclick=closeOv;return}
    $("#fb").innerHTML=`<div class="fb bad pop">❌ ${f[1]} non stava nel posto «${R.s[si][1]}». Prova un altro posto!</div>`}};
  document.querySelectorAll(".pspot").forEach(sp=>sp.onclick=()=>drop(+sp.dataset.s));
  document.querySelectorAll(".pfig").forEach(b=>{b.onclick=()=>{if(!b.classList.contains("used"))pick(b)};
   b.onpointerdown=e=>{if(b.classList.contains("used"))return;pick(b);const g=b.cloneNode(true);g.className="pfig pghost";document.body.appendChild(g);const mv=ev=>{g.style.left=ev.clientX+"px";g.style.top=ev.clientY+"px"};mv(e);let moved=false;
    const om=ev=>{moved=true;mv(ev)},up=ev=>{removeEventListener("pointermove",om);removeEventListener("pointerup",up);g.remove();if(!moved)return;const t=document.elementFromPoint(ev.clientX,ev.clientY),sp=t&&t.closest(".pspot");if(sp)drop(+sp.dataset.s)};
    addEventListener("pointermove",om);addEventListener("pointerup",up)}})};
 draw()}
