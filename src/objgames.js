// ================= MINI GIOCHI DEGLI OGGETTI =================
// sblocco: domanda sull'informazione letta
const UQ={
 armatura:[`Come si chiamava l'armatura dei legionari fatta di strisce di ferro?`,`Lorica segmentata`,[`Cotta di maglia`,`Corazza di bronzo`,`Toga`]],
 anfora:[`Quali merci trasportavano le anfore?`,`Olio, vino e salse di pesce`,[`Oro e gemme`,`Armi`,`Papiri`]],
 monete:[`Che cosa compariva sulle monete romane?`,`Il volto dei governanti e simboli del potere`,[`Solo numeri`,`Mappe d'Italia`,`Animali domestici`]],
 tavoletta:[`Come si cancellava ciò che era scritto sulle tavolette cerate?`,`Con l'estremità piatta dello stilo`,[`Con l'acqua`,`Con un panno bagnato`,`Con il fuoco`]],
 lupa:[`Che cosa ricorda la Lupa Capitolina?`,`La leggenda di Romolo e Remo`,[`La battaglia di Zama`,`La fondazione di Cartagine`,`La caduta di Troia`]],
 aquila:[`Che cosa era un disonore gravissimo per una legione?`,`Perdere l'aquila`,[`Vincere una battaglia`,`Costruire una strada`,`Cambiare comandante`]],
 colli:[`Quanti colli mostra la mappa?`,`Sette`,[`Cinque`,`Dieci`,`Dodici`]],
 fasci:[`Che cosa simboleggiavano i fasci littori?`,`Il potere di comandare e di punire`,[`La pace`,`La ricchezza`,`L'amicizia`]],
 busto:[`Come si faceva ritrarre Augusto?`,`Sempre giovane e sereno`,[`Vecchio e stanco`,`In armatura da gladiatore`,`Con la barba lunga`]],
 pugnale:[`Da quante pugnalate fu colpito Cesare, secondo gli storici?`,`23`,[`3`,`12`,`100`]],
 calendario:[`Quanti giorni aveva l'anno del calendario giuliano?`,`365`,[`300`,`360`,`400`]],
 colosseo:[`Circa quanti spettatori poteva ospitare il Colosseo?`,`Cinquantamila`,[`Mille`,`Cinquecento`,`Un milione`]],
 alloro:[`A chi spettava la corona di alloro?`,`Ai vincitori e ai generali trionfanti`,[`Ai poeti ciechi`,`Ai commercianti`,`Ai senatori anziani`]],
 acquedotto:[`Come scorreva l'acqua negli acquedotti?`,`Grazie a una leggera pendenza`,[`Con pompe elettriche`,`Portata dagli schiavi`,`Con mulini a vento`]],
 mappaimpero:[`Come chiamavano il Mediterraneo i Romani?`,`Mare Nostrum`,[`Mare Rosso`,`Oceano Atlantico`,`Mare Magnum`]],
 commentari:[`Quale guerra raccontano i commentari di Cesare?`,`Quella in Gallia`,[`Quella contro Cartagine`,`Quella contro Troia`,`Quella in Egitto`]],
 sarcofago:[`Che cosa si faceva al corpo del defunto?`,`Veniva mummificato`,[`Veniva bruciato`,`Veniva gettato nel Nilo`,`Veniva lasciato nel deserto`]],
 papiro:[`Con quale pianta si faceva il papiro?`,`Una pianta che cresce lungo il Nilo`,[`Il cotone`,`L'olivo`,`La palma da datteri`]],
 scarabeo:[`Che cosa ricordava lo scarabeo che spinge la sua palla?`,`Il sole che attraversa il cielo`,[`La luna piena`,`Il vento del deserto`,`Una piramide`]],
 gatto:[`A quale dea erano legati i gatti?`,`Bastet`,[`Maat`,`Iside`,`Hathor`]],
 canopi:[`Quanti vasi canopi si usavano?`,`Quattro`,[`Due`,`Sette`,`Dodici`]],
 bilancia:[`Contro che cosa veniva pesato il cuore del defunto?`,`La piuma della dea Maat`,[`Una moneta d'oro`,`Un sasso`,`Una spada`]],
 nilo:[`Perché il Nilo era così importante?`,`Le piene lasciavano un limo fertile`,[`Produceva oro`,`Teneva lontani i nemici`,`Dava il sale`]],
 geroglifici:[`Che cosa indicano i geroglifici?`,`Suoni, parole o idee`,[`Solo numeri`,`Solo animali`,`Solo nomi di dei`]],
 maschera:[`Di che materiale era spesso la maschera funeraria dei faraoni?`,`Oro`,[`Carta`,`Argilla`,`Ferro`]],
 corona:[`Quali due corone univa la doppia corona?`,`Quella rossa del Basso Egitto e quella bianca dell'Alto Egitto`,[`Quella blu e quella verde`,`Quella d'oro e quella d'argento`,`Quella di Roma e quella di Atene`]],
 piramide:[`Quanto era alta in origine la piramide di Cheope?`,`Circa 146 metri`,[`Circa 20 metri`,`Circa 500 metri`,`Circa 1000 metri`]],
 barca:[`Su che cosa il dio Ra attraversava il cielo?`,`Su una barca`,[`Su un carro`,`Su un cammello`,`Su un'aquila`]],
 rosetta:[`In quante scritture è scritto il testo della Stele di Rosetta?`,`Tre`,[`Una`,`Due`,`Cinque`]],
 usekh:[`Da chi era indossato l'usekh?`,`Da faraoni e nobili`,[`Solo dagli schiavi`,`Solo dai soldati`,`Dai bambini piccoli`]],
 tut:[`Quando fu scoperta la tomba di Tutankhamon?`,`Nel 1922`,[`Nel 1099`,`Nel 1799`,`Nel 1989`]],
 djoser:[`Da quale architetto fu progettata la piramide a gradoni di Djoser?`,`Imhotep`,[`Cleopatra`,`Cesare`,`Annibale`]]
};
// quale mini gioco per ogni oggetto
const MG={armatura:["dress","legionario"],anfora:["puzzle"],monete:["phrase"],tavoletta:["phrase"],lupa:["puzzle"],aquila:["phrase"],colli:["puzzle"],fasci:["phrase"],
 busto:["puzzle"],pugnale:["phrase"],calendario:["puzzle"],colosseo:["puzzle"],alloro:["phrase"],acquedotto:["puzzle"],mappaimpero:["puzzle"],commentari:["phrase"],
 sarcofago:["puzzle"],papiro:["phrase"],scarabeo:["puzzle"],gatto:["puzzle"],canopi:["puzzle"],bilancia:["phrase"],nilo:["puzzle"],geroglifici:["glyph"],
 maschera:["puzzle"],corona:["dress","faraone"],piramide:["phrase"],barca:["puzzle"],rosetta:["puzzle"],usekh:["puzzle"],tut:["puzzle"],djoser:["puzzle"]};
const PHRASES={
 vici:["roma",`Veni, vidi, ___`,`vici`,[`vinci`,`venti`,`vale`],`«Venni, vidi, vinsi»: la frase di Cesare dopo la rapida vittoria di Zela, nel 47 a.C.`],
 alea:["roma",`Alea iacta ___`,`est`,[`sunt`,`erat`,`esse`],`«Il dado è tratto»: Cesare la pronunciò attraversando il Rubicone, nel 49 a.C.`],
 spqr:["roma",`Senatus Populusque ___`,`Romanus`,[`Latinus`,`Etruscus`,`Graecus`],`«Il Senato e il popolo romano»: in sigla SPQR, era la firma ufficiale dello Stato.`],
 carth:["roma",`Carthago ___ est`,`delenda`,[`magna`,`victa`,`condita`],`«Cartagine deve essere distrutta»: con queste parole Catone chiudeva ogni suo discorso al Senato.`],
 gallia:["roma",`Gallia est omnis divisa in partes ___`,`tres`,[`duas`,`septem`,`decem`],`«La Gallia è tutta divisa in tre parti»: la frase con cui Cesare apre i suoi commentari.`],
 nilo:["egitto",`L'Egitto è un dono del ___`,`Nilo`,[`Sole`,`deserto`,`faraone`],`Lo scrisse lo storico greco Erodoto: senza il Nilo l'Egitto sarebbe un deserto.`],
 secoli:["egitto",`Dall'alto di queste piramidi quaranta ___ vi contemplano`,`secoli`,[`faraoni`,`soldati`,`dei`],`Lo disse Napoleone ai suoi soldati prima della battaglia delle Piramidi, nel 1798.`],
 piuma:["egitto",`Il cuore del defunto era pesato contro una ___`,`piuma`,[`moneta`,`pietra`,`spada`],`Nel Libro dei Morti il cuore veniva pesato contro la piuma della dea Maat.`]};
// cosa insegna ogni oggetto (frase imparata quando lo si esamina)
const PH_OBJ={commentari:"gallia",nilo:"nilo",bilancia:"piuma",piramide:"secoli"};
function learnPh(id){S.frasi=S.frasi||[];if(!S.frasi.includes(id)){S.frasi.push(id);save();return true}return false}
const DRESS={
 legionario:{t:"Vesti il legionario",ok:"Il legionario è pronto per marciare!",look:{skin:"#d9a273",hair:"#3a2a1a",style:"short"},slots:[
  {n:"Testa",o:[["🪖","Galea, l'elmo romano",1,"helmet"],["👑","Corona d'oro",0,"crown"],["🎩","Cilindro",0,"none"]]},
  {n:"Corpo",o:[["🦺","Lorica segmentata",1,"lorica"],["🧥","Cappotto di pelliccia",0,"tunic"],["👕","Maglietta",0,"tunic"]]},
  {n:"Scudo",o:[["🛡️","Scutum, grande scudo rettangolare",1],["🥘","Coperchio di pentola",0],["🏸","Racchetta",0]]},
  {n:"Arma",o:[["🗡️","Gladio, spada corta",1],["🔫","Pistola ad acqua",0],["🪄","Bacchetta magica",0]]},
  {n:"Piedi",o:[["🥾","Caligae, sandali chiodati",1],["👟","Scarpe da ginnastica",0],["🩴","Infradito",0]]}]},
 faraone:{t:"Vesti il faraone",ok:"Il faraone è pronto per governare l'Egitto!",look:{skin:"#c68642",hair:"#111",style:"bald"},slots:[
  {n:"Testa",o:[["👑","Nemes, il copricapo a righe",1,"nemes"],["👨‍🍳","Cappello da cuoco",0,"none"],["🪖","Elmo da legionario",0,"helmet"]]},
  {n:"Veste",o:[["🩳","Shendyt, gonnellino di lino",1,"kilt"],["🧥","Giacca di pelle",0,"tunic"],["🥋","Toga romana",0,"toga"]]},
  {n:"Collo",o:[["📿","Collare usekh",1],["👔","Cravatta",0],["🧣","Sciarpa di lana",0]]},
  {n:"Insegne",o:[["🌾","Pastorale e flagello",1],["☂️","Ombrello",0],["🏑","Mazza da hockey",0]]},
  {n:"Piedi",o:[["🩴","Sandali di papiro",1],["⛷️","Scarponi da sci",0],["🧦","Calzini",0]]}]}};
// ---- pausa tra un mini gioco e l'altro (regola utente 27/12): finito un mini gioco, servono 5 lezioni prima del prossimo ----
const MG_PAUSA=5;
const mgAttesa=()=>S.mgWait>0?S.mgWait:0;
const mgTra=()=>mgAttesa()==1?"1 lezione":mgAttesa()+" lezioni";
// ogni gioco finito (vinto o perso, anche quelli dei personaggi) vale per la missione, prima che parta la pausa
function mgFatto(){if(typeof dBump=="function")dBump("mg");S.mgWait=MG_PAUSA;save()}
const mgAvviso=()=>`<div class="card center">⏳ Il prossimo mini gioco si apre quando finisci ancora <b>${mgTra()}</b>.</div>`;
function mgPausa(){ // true (e spiega perché) se i mini giochi sono in pausa
 if(!mgAttesa())return false;
 openOv(`${ogHeader("⏳ Mini giochi in pausa")}<p class="center">Hai appena giocato!</p>${mgAvviso()}<button class="btn" id="ok">Va bene</button>`);
 $("#x").onclick=$("#ok").onclick=closeOv;return true}
function ogHeader(title){return `<div class="top"><button class="chip" id="x">✕</button><b>${title}</b><span></span></div>`}
function unlockQuiz(o){
 const q=UQ[o.id],opts=shuffle([q[1],...q[2]]);
 openOv(`${ogHeader("🔒 Sblocca il mini gioco")}<div class="card"><b>${q[0]}</b></div><div>${opts.map((x,k)=>`<button class="opt" data-o="${k}">${x}</button>`).join("")}</div><div id="fb"></div><button class="btn ghost" id="b">📖 Rileggi le informazioni</button>`);
 $("#x").onclick=closeOv;$("#b").onclick=()=>inspect(o);
 document.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const ok=opts[+b.dataset.o]==q[1];
  document.querySelectorAll(".opt").forEach(x=>{x.disabled=true;if(opts[+x.dataset.o]==q[1])x.classList.add("ok")});
  if(ok){S.unlock[o.id]=1;save();$("#fb").innerHTML=`<div class="fb ok pop">✅ Giusto! Mini gioco sbloccato!</div>${mgAttesa()?mgAvviso():`<button class="btn green" id="go">🎮 Gioca ora</button>`}`;if($("#go"))$("#go").onclick=()=>playObj(o)}
  else{b.classList.add("bad","shake");$("#fb").innerHTML=`<div class="fb bad pop">❌ Non è la risposta giusta. Rileggi le informazioni sull'oggetto e riprova!</div>`}});
}
function playObj(o){const g=MG[o.id];if(g[0]=="puzzle")puzzleGame(o);else if(g[0]=="phrase")phraseGame(o);else if(g[0]=="dress")dressGame(o,g[1]);else glyphFromObj(o)}
function glyphFromObj(o){gGlyph(NPCS.find(n=>n.id=="nefer"))}
function ogDone(o,title,msg,xp){
 const first=!S.games["og_"+o.id];S.games["og_"+o.id]=(S.games["og_"+o.id]||0)+1;save();const g=first?xp:Math.ceil(xp/4);addXP(g);mgFatto();
 openOv(`<div class="center big pop">🏆</div><h2 class="center">${title}</h2><p class="center">${msg}</p><div class="card center">+${g} XP${first?"":" (ripetizione)"}</div>${mgAvviso()}<button class="btn" id="b">Torna al museo</button>`);
 $("#b").onclick=closeOv;if(S.voice)TTS.say(msg,null,false)}
// ---- puzzle: rimetti in ordine l'immagine ----
function puzzleGame(o){
 const T=3,SZ=288,TS=SZ/T,src=document.createElement("canvas");src.width=src.height=SZ;const c=src.getContext("2d"),fm=o.room;
 const g=c.createLinearGradient(0,0,SZ,SZ);if(fm=="egitto"){g.addColorStop(0,"#9fd4f2");g.addColorStop(.55,"#fbe9c6");g.addColorStop(1,"#e0b86a")}else{g.addColorStop(0,"#9fd4f2");g.addColorStop(.55,"#f1e3c9");g.addColorStop(1,"#c9a36a")}
 c.fillStyle=g;c.fillRect(0,0,SZ,SZ);c.fillStyle="#0002";for(let i=0;i<SZ;i+=24){c.fillRect(0,i,SZ,2)}
 c.strokeStyle="#7a5a1f";c.lineWidth=8;c.strokeRect(4,4,SZ-8,SZ-8);
 c.fillStyle="#000";c.textAlign="center";c.font="150px serif";c.fillText(o.emoji,SZ/2,SZ/2+42);
 c.font="28px serif";["⭐","✦","⭐","✦"].forEach((s,i)=>c.fillText(s,i%2?SZ-32:32,i<2?46:SZ-50));
 c.fillStyle="#2b2438";c.font="bold 17px system-ui";c.fillText(o.name,SZ/2,SZ-20);
 let perm=[...Array(9).keys()];do{perm=shuffle(perm)}while(perm.every((v,i)=>v==i));
 let sel=null,moves=0;
 openOv(`${ogHeader("🧩 Rimetti in ordine l'immagine")}<p class="center" style="margin:4px">Tocca due pezzi per scambiarli. Mosse: <b id="mv">0</b></p><div class="center"><canvas id="pz" width="${SZ}" height="${SZ}" style="width:100%;max-width:340px;border-radius:12px;touch-action:manipulation"></canvas></div>`);
 $("#x").onclick=closeOv;const cv2=$("#pz"),cc=cv2.getContext("2d");
 const draw=()=>{cc.clearRect(0,0,SZ,SZ);perm.forEach((t,p)=>{const dx=(p%T)*TS,dy=(p/T|0)*TS,sx=(t%T)*TS,sy=(t/T|0)*TS;cc.drawImage(src,sx,sy,TS,TS,dx,dy,TS,TS);cc.strokeStyle="#fff";cc.lineWidth=2;cc.strokeRect(dx,dy,TS,TS);
   if(sel==p){cc.strokeStyle="#7c4dff";cc.lineWidth=5;cc.strokeRect(dx+2,dy+2,TS-4,TS-4)}})};
 draw();
 cv2.onclick=e=>{const r=cv2.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*SZ,y=(e.clientY-r.top)/r.height*SZ,p=(y/TS|0)*T+(x/TS|0);
  if(sel==null)sel=p;else if(sel==p)sel=null;else{[perm[sel],perm[p]]=[perm[p],perm[sel]];sel=null;moves++;$("#mv").textContent=moves}
  draw();if(perm.every((v,i)=>v==i)){sel=null;draw();setTimeout(()=>ogDone(o,"Immagine ricomposta!",`Hai rimesso in ordine «${o.name}» in ${moves} mosse.`,15),500)}};
}
// ---- frasi famose ----
function phraseGame(o){
 const mine=(S.frasi||[]).filter(k=>PHRASES[k]&&PHRASES[k][0]==o.room);
 if(!mine.length){openOv(`${ogHeader("💬 Completa la frase famosa")}<div class="card">📚 Non conosci ancora nessuna frase famosa di questa sezione. Le frasi si imparano ascoltando le persone (nelle loro lezioni) e leggendo le informazioni di alcuni oggetti. Torna quando ne avrai imparata qualcuna!</div><button class="btn" id="x">Chiudi</button>`);$("#x").onclick=closeOv;return}
 const pool=shuffle(mine).slice(0,3).map(k=>PHRASES[k].slice(1));let i=0,ok=0;
 const next=()=>{
  if(i>=pool.length){const xp=ok*5;return ogDone(o,"Frasi completate!",`Frasi giuste: ${ok} su ${pool.length}.`,Math.max(xp,5))}
  const p=pool[i],opts=shuffle([p[1],...p[2]]);
  openOv(`${ogHeader("💬 Completa la frase famosa")}<div class="bar" style="margin:6px 0"><i style="width:${i/pool.length*100}%"></i></div><div class="card center" style="font-size:1.25rem"><b>${p[0].replace("___","<u>&nbsp;&nbsp;&nbsp;&nbsp;?&nbsp;&nbsp;&nbsp;&nbsp;</u>")}</b></div><div>${opts.map((x,k)=>`<button class="opt" data-o="${k}">${x}</button>`).join("")}</div><div id="fb"></div><button class="btn" id="nx" style="display:none">Continua</button>`);
  $("#x").onclick=closeOv;
  document.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const good=opts[+b.dataset.o]==p[1];document.querySelectorAll(".opt").forEach(x=>{x.disabled=true;if(opts[+x.dataset.o]==p[1])x.classList.add("ok")});
   if(good)ok++;else b.classList.add("bad","shake");$("#fb").innerHTML=`<div class="fb ${good?"ok":"bad"} pop">${good?"✅ Giusto!":"❌ Non proprio."} ${p[3]}</div>`;
   if(S.voice)TTS.say(p[0].replace("___",p[1])+". "+p[3],null,false);const nx=$("#nx");nx.style.display="block";nx.onclick=()=>{TTS.stop();i++;next()}});
 };next();
}
// ---- vestire un personaggio ----
function dressGame(o,which){
 const D=DRESS[which],pick=D.slots.map(()=>null);
 const look=()=>{const L={skin:D.look.skin,hair:D.look.hair,style:D.look.style,outfit:"tunic",c1:"#9aa3ae",c2:"#d4a017",head:"none"};
  D.slots.forEach((s,k)=>{const ch=pick[k]==null?null:s.o[pick[k]];if(!ch||!ch[3])return;
   if(s.n=="Testa"){L.head=ch[3]==="none"?"none":ch[3];if(L.head=="helmet"){L.c1="#b3282d"}}
   if(s.n=="Corpo"||s.n=="Veste"){L.outfit=ch[3]}});
  if(L.outfit=="lorica"){L.c1="#b3282d";L.c2="#b8c0cc"}if(L.outfit=="kilt"){L.c1="#f4f1ea";L.c2="#d4a017"}if(L.outfit=="toga"){L.c1="#f5f3ee";L.c2="#7b2d8e"}
  if(which=="faraone"&&pick[0]==null)L.style="bald";if(which=="cacciatore"&&L.outfit=="tunic"){L.c1="#8b5a2b";L.c2="#5a3a1c"}return L};
 let checked=false;
 const render=()=>{
  openOv(`${ogHeader("👗 "+D.t)}<div class="center"><canvas id="dp" width="220" height="230" style="background:linear-gradient(#cfe8ff,#f3e6c8);border-radius:14px"></canvas></div>
  ${D.slots.map((s,k)=>`<div class="card" style="padding:8px"><b>${s.n}</b>${s.o.map((x,j)=>`<button class="opt" data-k="${k}" data-j="${j}" style="padding:9px;margin:5px 0;${pick[k]==j?"border-color:var(--pri);background:#efe9ff":""}${checked&&pick[k]==j?(x[2]?";border-color:var(--ok);background:#e6f7ea":";border-color:var(--bad);background:#fde8e8"):""}">${x[0]} ${x[1]}</button>`).join("")}</div>`).join("")}
  <div id="fb"></div><button class="btn" id="chk" ${pick.includes(null)?"disabled":""}>✔️ Controlla</button>`);
  $("#x").onclick=closeOv;
  const c=$("#dp").getContext("2d");person(c,110,200,look(),0,false,2.5);
  c.font="40px serif";c.textAlign="center";c.fillStyle="#000";
  D.slots.forEach((s,k)=>{if(pick[k]==null||s.n=="Testa"||s.n=="Corpo"||s.n=="Veste")return;const em=s.o[pick[k]][0],pos={Scudo:[36,120],Arma:[186,120],Piedi:[110,222],Collo:[34,92],Insegne:[186,120]}[s.n]||[40,60];c.fillText(em,pos[0],pos[1])});
  document.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{pick[+b.dataset.k]=+b.dataset.j;checked=false;render()});
  $("#chk").onclick=()=>{checked=true;const wrong=D.slots.filter((s,k)=>!s.o[pick[k]][2]);
   if(!wrong.length)return ogDone(o,D.ok,"Tutti i pezzi sono corretti: ottimo lavoro!",15);
   render();$("#fb").innerHTML=`<div class="fb bad pop">❌ ${wrong.length==1?"C'è un pezzo sbagliato":"Ci sono "+wrong.length+" pezzi sbagliati"} (in rosso). Cambia le scelte e ricontrolla! Rileggi le informazioni sull'oggetto, se ti serve.</div>`;
   document.querySelector("#chk").scrollIntoView({block:"center"})};
 };render();
}
