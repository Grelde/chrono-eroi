// ===== Nuovi mini giochi: classifica, scavo, ordine =====
const SORT={
 tirex:{t:"Carnivoro o erbivoro?",bins:["🥩 Carnivoro","🌿 Erbivoro"],items:[["T. rex",0],["Triceratopo",1],["Velociraptor",0],["Diplodocus",1],["Spinosaurus",0],["Stegosaurus",1]]},
 ammonite:{t:"Dinosauro o no?",bins:["🦖 Dinosauro","❌ Non dinosauro"],items:[["T. rex",0],["Pteranodon",1],["Triceratopo",0],["Ittiosauro",1],["Diplodocus",0],["Plesiosauro",1]]},
 zanna:{t:"Prima o dopo i dinosauri?",bins:["⏪ Prima dei dinosauri","⏩ Dopo i dinosauri"],items:[["Trilobite",0],["Dimetrodonte",0],["Mammut lanoso",1],["Smilodon",1],["Homo sapiens",1],["Ammonite primitiva",0]]},
 fuoco:{t:"A che cosa serviva il fuoco?",bins:["✅ Serviva","❌ Non serviva"],items:[["Scaldarsi",0],["Cuocere il cibo",0],["Tenere lontane le fiere",0],["Accendere la TV",1],["Ricaricare il telefono",1],["Fondere l'acciaio",1]]},
 selce:{t:"Età della pietra o epoca moderna?",bins:["🪨 Età della pietra","📱 Epoca moderna"],items:[["Scheggia di selce",0],["Lancia con punta di pietra",0],["Raschiatoio di pietra",0],["Smartphone",1],["Automobile",1],["Forbici di acciaio",1]]},
 ere:{t:"In quale era?",bins:["🦖 Mesozoico","🐘 Cenozoico"],items:[["T. rex",0],["Triceratopo",0],["Archaeopteryx",0],["Mammut lanoso",1],["Eohippus, il primo cavallo",1],["Smilodon",1]]}};
const DIGS={trilobite:["🪲","Hai scoperto un trilobite!"],uovo:["🥚","Hai scoperto un uovo di dinosauro!"],ambra:["🟠","Hai scoperto un pezzo di ambra!"],orma:["👣","Hai scoperto una pista di orme!"],lucy:["🦴","Hai scoperto lo scheletro di un antenato!"],neanderthal:["💀","Hai scoperto un cranio di Neanderthal!"]};
const ORDERS={
 iridio:{t:"Metti in ordine gli eventi",items:["L'asteroide colpisce la Terra","Polvere e fuliggine oscurano il cielo","Le piante non fanno più fotosintesi","Gli erbivori restano senza cibo","Scompaiono i grandi dinosauri"]},
 migrazioni:{t:"Dal più antico al più recente",items:["Lucy cammina in Africa (3 milioni di anni fa)","Compaiono i Neanderthal (400.000 anni fa)","Compare Homo sapiens (300.000 anni fa)","Scompaiono i Neanderthal (40.000 anni fa)"]}};
Object.keys(SORT).forEach(k=>MG[k]=["sort"]);Object.keys(DIGS).forEach(k=>MG[k]=["dig"]);Object.keys(ORDERS).forEach(k=>MG[k]=["order"]);
const _play0=playObj;
playObj=function(o){const g=MG[o.id][0];if(g=="sort")return sortGame(o);if(g=="dig")return digGame(o);if(g=="order")return orderGame(o);_play0(o)};
function sortGame(o){const D=SORT[o.id];let cards=shuffle(D.items.map((x,i)=>({l:x[0],b:x[1]}))),sel=null,err=0,left=cards.length;
 const draw=()=>{openOv(`${ogHeader("🗂️ "+D.t)}<div class="card center"><small>Tocca un cartellino, poi la scatola giusta.</small></div>
 <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px 0">${cards.map((c,i)=>`<button class="opt" data-c="${i}" style="width:auto;margin:0;padding:10px 14px;${sel===i?"border-color:var(--pri);background:#efe9ff":""}">${c.l}</button>`).join("")}</div>
 <div style="display:flex;gap:8px">${D.bins.map((b,k)=>`<button class="btn ghost" data-b="${k}" style="flex:1;margin:0;padding:18px 6px">${b}</button>`).join("")}</div><div id="fb"></div><div class="center"><small>Errori: ${err}</small></div>`);
  $("#x").onclick=closeOv;
  document.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{sel=+b.dataset.c;draw()});
  document.querySelectorAll("[data-b]").forEach(b=>b.onclick=()=>{if(sel==null){$("#fb").innerHTML=`<div class="fb bad">Scegli prima un cartellino.</div>`;return}
   const c=cards[sel];if(c.b==+b.dataset.b){celebraPiccola(b);cards.splice(sel,1);sel=null;left--;if(!left)return ogDone(o,"Classificazione perfetta!",err?`Hai fatto ${err} errori, ma hai finito: bravo!`:"Nessun errore!",err?10:15);draw()}else{err++;sel=null;draw();$("#fb").innerHTML=`<div class="fb bad pop">❌ Non è nella scatola giusta: riprova!</div>`}})};
 draw()}
function digGame(o){const W=6,H=5,N=W*H,pats=[[0,1,6,7,8,13],[1,2,3,8,9,14],[7,8,9,14,15,16],[6,7,12,13,18,19],[2,3,8,9,10,15]],p=pats[Math.random()*pats.length|0],off=(Math.random()*2|0)*6+[0,6,12][Math.random()*3|0]%1;
 const fos=new Set(p.map(x=>x+(Math.random()<.5?0:1)).filter(x=>x<N));while(fos.size<6){fos.add(Math.random()*N|0)}
 const nb=i=>{let n=0;const x=i%W,y=i/W|0;for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){if(!dx&&!dy)continue;const a=x+dx,b=y+dy;if(a<0||b<0||a>=W||b>=H)continue;if(fos.has(b*W+a))n++}return n};
 const dug=new Set();let br=16;
 const draw=()=>{const found=[...dug].filter(i=>fos.has(i)).length;
  openOv(`${ogHeader("⛏️ Scavo")}<div class="card center"><small>Tocca la sabbia con il pennello. 🦴 = un pezzo di fossile; il numero dice quanti pezzi sono nelle caselle vicine. Pennelli: <b>${br}</b> · Pezzi: <b>${found}/6</b></small></div>
  <div style="display:grid;grid-template-columns:repeat(${W},1fr);gap:4px;margin:10px 0">${Array.from({length:N},(_,i)=>{const d=dug.has(i);return `<button class="opt" data-i="${i}" style="margin:0;padding:12px 0;text-align:center;${d?(fos.has(i)?"background:#fff3c4":"background:#e9e2d0"):"background:#d9b779"}" ${d?"disabled":""}>${d?(fos.has(i)?"🦴":(nb(i)||"·")):"🟫"}</button>`}).join("")}</div><div id="fb"></div>`);
  $("#x").onclick=closeOv;
  document.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{dug.add(+b.dataset.i);br--;const f=[...dug].filter(i=>fos.has(i)).length;
   if(f==6)return ogDone(o,DIGS[o.id][1],`${DIGS[o.id][0]} Hai usato ${16-br} pennelli: scavare con pazienza dà i suoi frutti!`,br>=6?15:10);
   if(br<=0){mgFatto();openOv(`${ogHeader("⛏️ Scavo")}<div class="center big">🏜️</div><p class="center">I pennelli sono finiti: il fossile resta sotto la sabbia. La prossima volta fai più attenzione ai numeri!</p>${mgAvviso()}<button class="btn" id="a">Torna al museo</button>`);$("#x").onclick=$("#a").onclick=closeOv;return}
   draw()})};
 draw()}
function orderGame(o){const D=ORDERS[o.id];let step=0,err=0;const cards=shuffle(D.items.map((l,i)=>({l,i})));const done=new Set();
 const draw=()=>{openOv(`${ogHeader("🔢 "+D.t)}<div class="card center"><small>Tocca gli eventi nell'ordine giusto, dal primo all'ultimo.</small></div>${cards.map(c=>`<button class="opt" data-i="${c.i}" ${done.has(c.i)?"disabled":""} style="${done.has(c.i)?"background:#e6f7ea":""}">${done.has(c.i)?"✅ "+(c.i+1)+". ":""}${c.l}</button>`).join("")}<div id="fb"></div><div class="center"><small>Errori: ${err}</small></div>`);
  $("#x").onclick=closeOv;
  document.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(i==step){celebraPiccola(b);done.add(i);step++;if(step==D.items.length)return ogDone(o,"Ordine perfetto!",err?`Con ${err} errori, ma ci sei arrivato!`:"Nessun errore!",err?10:15);draw()}else{err++;draw();$("#fb").innerHTML=`<div class="fb bad pop">❌ Non è questo l'evento successivo: riprova!</div>`}})};
 draw()}
