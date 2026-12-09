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
   else{err++;if(err>=5){openOv(`${ogHeader("🔍 "+D.t)}<div class="center big">🙈</div><p class="center">Troppi tocchi a vuoto! Guarda bene casella per casella e riprova.</p><button class="btn" id="a">Riprova</button>`);$("#x").onclick=closeOv;$("#a").onclick=()=>diffGame(o);return}
    draw();$("#fb").innerHTML=`<div class="fb bad pop">❌ Questa casella è uguale all'originale.</div>`}})};
 draw()}
