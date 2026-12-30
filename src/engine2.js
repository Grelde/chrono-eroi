// ================= MONDO =================
const W=900,H=520;
const hero={x:450,y:440,tx:null,ty:null,flip:false,mv:false};
const keys=new Set();let pending=null,near=null,raf=0,last=0,cv,cx;
function hud(){const e=$("#hud");if(!e)return;if(typeof achTick=="function"&&S.nome&&!S.achInit)achTick();if(typeof checkVisit=="function"&&S.nome&&!(S.seen||{})[todayKey()]){checkVisit();return}const l=S.xp%LVL_XP;
 e.innerHTML=`<span class="chip">🧑 ${S.nome} · Liv. ${level()}</span><div style="flex:1;min-width:80px"><div class="bar xpbar"><i style="width:${l/LVL_XP*100}%"></i></div></div><span class="chip">⭐ ${S.xp}</span><button class="chip" id="sk" title="Serie: giorni di fila con almeno una lezione" style="${typeof todayOk=="function"&&!todayOk()?(lastChance()?"background:#fde2e2":"opacity:.55;filter:grayscale(1)"):""}">${typeof lastChance=="function"&&lastChance()?"⚠️":""}🔥 ${typeof streak=="function"?streak():0}</button><button class="chip" id="gb">🎯</button><button class="chip" id="md" title="Medagliere">🏅</button><button class="chip" id="mp">🗺️</button><button class="chip" id="vc">${S.voice?"🔊":"🔇"}</button><button class="chip" id="mn">⚙️</button>`;
 $("#vc").onclick=()=>{S.voice=!S.voice;if(!S.voice)TTS.stop();save();hud()};
 $("#mp").onclick=()=>mapScreen();$("#mn").onclick=menu;$("#gb").onclick=()=>goalsScreen();$("#md").onclick=()=>medalScreen();if(typeof achTick=="function"&&!S.achInit)achTick();$("#sk").onclick=()=>goalsScreen()}
function menu(){
 const iv=TTS.ok?speechSynthesis.getVoices().filter(v=>/^it/i.test((v.lang||"").replace("_","-"))):[];
 const sel=(id,cur)=>`<select id="${id}" style="width:100%;padding:10px;border-radius:10px;font-size:1rem"><option value="">Automatica</option>${iv.map(v=>`<option ${v.name==cur?"selected":""}>${v.name}</option>`).join("")}</select>`;
 openOv(`<h2>Menu</h2>${iv.length?`<div class="card"><b>🎙️ Voci</b><p style="font-size:.85rem;margin:4px 0">Scegli la voce più naturale tra quelle del tuo dispositivo (cerca nomi con "Natural", "Premium" o "Enhanced").</p>Voce maschile${sel("vm",S.vm)}<div style="height:8px"></div>Voce femminile${sel("vf",S.vf)}<button class="btn ghost" id="tv">▶️ Prova le voci</button></div>`:`<div class="card">Nessuna voce italiana trovata su questo dispositivo.</div>`}<div class="card"><b>🎶 Suoni del museo</b><select id="amb" style="width:100%;padding:10px;border-radius:10px;font-size:1rem;margin-top:6px">${[["2","Normali"],["1","Bassi"],["0","Spenti"]].map(([v,t])=>`<option value="${v}" ${AMB.pref()==v?"selected":""}>${t}</option>`).join("")}</select></div><div class="card"><b>🖥️ Grafica</b><select id="gfx" style="width:100%;padding:10px;border-radius:10px;font-size:1rem;margin-top:6px">${[["auto","Automatica (si adatta al dispositivo)"],["2","Alta"],["1","Media"],["0","Bassa (più veloce)"],["2d","Classica 2D"]].map(([v,t])=>`<option value="${v}" ${gfxPref()==v?"selected":""}>${t}</option>`).join("")}</select></div><button class="btn ghost" id="gl">🎯 Obiettivi e calendario</button><button class="btn ghost" id="ml">🏅 Medagliere</button><button class="btn ghost" id="fr">👥 Amici</button><button class="btn ghost" id="ac">👤 Account e salvataggio</button><button class="btn ghost" id="a">✏️ Modifica l'aspetto</button><button class="btn ghost" id="pg">👥 I miei personaggi</button>${typeof widgetCardHtml=="function"?widgetCardHtml():""}${appCardHtml()}<button class="btn" id="c">Chiudi</button><p class="center" style="color:var(--mut);font-size:.8rem">Chrono Eroi · versione ${VERSION}</p>`);
 appCardWire();if(typeof widgetCardWire=="function")widgetCardWire();
 if(iv.length){$("#vm").onchange=e=>{S.vm=e.target.value;save()};$("#vf").onchange=e=>{S.vf=e.target.value;save()};$("#tv").onclick=()=>{TTS.say("Salve, sono un legionario di Roma.",()=>TTS.say("E io sono una sacerdotessa d'Egitto.",null,true),false)}}
 $("#amb").onchange=e=>AMB.set(e.target.value);
 $("#gfx").onchange=e=>{const was=gfxPref();try{localStorage.setItem("gfx",e.target.value)}catch(_){}if((was=="2d")!=(e.target.value=="2d")){closeOv();screenWorld()}else if(G3)g3quality()};
 $("#gl").onclick=()=>goalsScreen(menu);$("#ml").onclick=()=>medalScreen(menu);$("#fr").onclick=()=>friendsScreen(menu);
 $("#ac").onclick=()=>accountScreen(menu);
 $("#a").onclick=()=>{closeOv();cancelAnimationFrame(raf);screenCreate()};
 $("#pg").onclick=()=>charsScreen(menu);
 $("#c").onclick=closeOv}
function screenWorld(){
 cancelAnimationFrame(raf);
 app.innerHTML=`<div class="top" id="hud"></div><div id="wrap"><canvas id="world" width="${W}" height="${H}"></canvas></div><button class="btn" id="talk" style="display:none"></button>
 <div class="hint">Tocca dove vuoi andare (o usa frecce / WASD). Entra nelle porte per visitare le sale; avvicinati alle persone per parlare.</div>`;
 hud();cv=$("#world");cx=cv.getContext("2d");
 cv.addEventListener("pointerdown",e=>{if(paused)return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W,y=(e.clientY-r.top)/r.height*H;
  const n=ents().find(n=>Math.abs(n.x-x)<(n.portal?55:35)&&y>n.y-(n.portal?100:92)&&y<n.y+28);
  if(n){pending=n;hero.tx=n.x;hero.ty=Math.min(500,n.y+34)}else{pending=null;hero.tx=x;hero.ty=Math.max(185,Math.min(500,y))}});
 $("#talk").onclick=()=>near&&interact(near);
 last=performance.now();raf=requestAnimationFrame(loop);
}
addEventListener("keydown",e=>{if(/^(input|textarea|select)$/i.test(e.target.tagName)||!$("#wrap"))return;const k=e.key.toLowerCase();
 if(["arrowup","arrowdown","arrowleft","arrowright","w","a","s","d"].includes(k)){if(!paused){keys.add(k);e.preventDefault()}}
 if((k=="e"||k==" "||k=="enter")&&!paused&&near){e.preventDefault();interact(near)}});
addEventListener("keyup",e=>keys.delete(e.key.toLowerCase()));
function enterRoom(r,from){room=r;pending=null;hero.tx=null;keys.clear();
 if(r=="hall"){const d=DOORS.find(d=>d.portal==from);hero.x=d?d.x:450;hero.y=275}else{hero.x=130;hero.y=455}
 toast(r=="hall"?"🏛️ Atrio del museo":r=="roma"?"🏛️ Sala di Roma antica":"🔺 Sala dell'Antico Egitto")}
function interact(n){
 if(n.portal){if(n.locked){toast("🔒 Questa sala aprirà presto!");return}enterRoom(n.portal,room=="hall"?null:room);return}
 talk(n)}
function loop(now){
 const dt=Math.min(.05,(now-last)/1000);last=now;
 if(!paused){
  let dx=0,dy=0;
  if(keys.has("arrowleft")||keys.has("a"))dx--;if(keys.has("arrowright")||keys.has("d"))dx++;
  if(keys.has("arrowup")||keys.has("w"))dy--;if(keys.has("arrowdown")||keys.has("s"))dy++;
  if(dx||dy){hero.tx=null;pending=null;const l=Math.hypot(dx,dy);dx/=l;dy/=l}
  else if(hero.tx!=null){const ex=hero.tx-hero.x,ey=hero.ty-hero.y,d=Math.hypot(ex,ey);if(d<6){hero.tx=null}else{dx=ex/d;dy=ey/d}}
  hero.mv=!!(dx||dy);
  if(hero.mv){hero.x=Math.max(20,Math.min(880,hero.x+dx*150*dt));hero.y=Math.max(185,Math.min(500,hero.y+dy*150*dt));if(dx)hero.flip=dx<0}
  near=null;let bd=62;ents().forEach(n=>{const d=Math.hypot(n.x-hero.x,(n.y+(n.portal?20:0))-hero.y);if(d<bd){bd=d;near=n}});
  const tb=$("#talk");if(tb){tb.style.display=near?"block":"none";if(near)tb.textContent=near.portal?(near.locked?"🔒 "+near.name:"🚪 "+(near.id=="back"?near.name:"Entra: "+near.name)):`💬 Parla con ${near.name}`}
  if(pending&&near==pending&&!hero.mv){const p=pending;pending=null;interact(p)}
 }
 if(cx)draw(now/1000);raf=requestAnimationFrame(loop);
}
function drawColumns(c,x0,x1,y,h){c.fillStyle="#fff";for(let x=x0;x<x1;x+=48){c.fillRect(x,y,18,h);c.fillStyle="#d9d3c4";c.fillRect(x+14,y,4,h);c.fillStyle="#fff"}}
function bgHall(c,t){
 c.fillStyle="#d9cfbf";c.fillRect(0,0,W,170);c.fillStyle="#b9ab94";c.fillRect(0,160,W,14);
 c.fillStyle="#cdbfa6";c.fillRect(0,170,W,350);
 c.fillStyle="#0000000f";for(let x=0;x<W;x+=60)for(let y=170;y<H;y+=60)if(((x+y)/60)%2==0)c.fillRect(x,y,60,60);
 c.fillStyle="#8e2b3a";c.fillRect(380,170,140,350);c.fillStyle="#d4a017";c.fillRect(380,170,5,350);c.fillRect(515,170,5,350);
 c.fillStyle="#3b2a1a";c.font="bold 26px Georgia,serif";c.textAlign="center";c.fillText("MUSEO DELLA STORIA",450,48);c.font="14px system-ui";c.fillText("Scegli una sala e entra dalla porta",450,70);c.textAlign="left";
 DOORS.forEach(d=>{const lk=d.locked;c.fillStyle=lk?"#6b6b6b":"#5a3a1c";c.beginPath();c.moveTo(d.x-38,172);c.lineTo(d.x-38,100);c.arc(d.x,100,38,Math.PI,0);c.lineTo(d.x+38,172);c.fill();
  c.fillStyle=lk?"#888":"#2a1a0c";c.beginPath();c.moveTo(d.x-28,172);c.lineTo(d.x-28,102);c.arc(d.x,102,28,Math.PI,0);c.lineTo(d.x+28,172);c.fill();
  c.font="26px serif";c.textAlign="center";c.fillText(lk?"🔒":d.emoji,d.x,92);
  c.font="bold 13px system-ui";const w=c.measureText(d.name).width+14;c.fillStyle="#000a";c.fillRect(d.x-w/2,d.y-30,w,20);c.fillStyle="#fff";c.fillText(d.name,d.x,d.y-15);c.textAlign="left"})
}
function bgRoma(c){
 let g=c.createLinearGradient(0,0,0,170);g.addColorStop(0,"#7ec4ee");g.addColorStop(1,"#d6eefc");c.fillStyle=g;c.fillRect(0,0,W,170);
 c.fillStyle="#e7e1d3";c.fillRect(0,170,W,350);c.strokeStyle="#0001";c.lineWidth=1;for(let x=0;x<W;x+=50){c.beginPath();c.moveTo(x,170);c.lineTo(x,520);c.stroke()}for(let y=170;y<520;y+=50){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}
 c.fillStyle="#f4f0e6";c.beginPath();c.moveTo(150,62);c.lineTo(450,8);c.lineTo(750,62);c.lineTo(750,72);c.lineTo(150,72);c.fill();c.fillRect(160,72,580,88);drawColumns(c,170,740,72,88);c.fillStyle="#cfc8b5";c.fillRect(150,158,600,14);
 c.font="38px serif";c.fillText("🌳",20,200);c.fillText("🌳",850,200);
 c.font="bold 16px system-ui";c.textAlign="center";c.fillStyle="#7b2d8e";c.fillText("SALA DI ROMA ANTICA",450,198);c.textAlign="left";
}
function bgEgitto(c){
 let g=c.createLinearGradient(0,0,0,170);g.addColorStop(0,"#8fd0f5");g.addColorStop(1,"#fbe9c6");c.fillStyle=g;c.fillRect(0,0,W,170);
 c.fillStyle="#eac98a";c.fillRect(0,170,W,350);
 c.fillStyle="#d9a95a";c.beginPath();c.moveTo(120,170);c.lineTo(260,30);c.lineTo(400,170);c.fill();c.fillStyle="#b88a40";c.beginPath();c.moveTo(260,30);c.lineTo(400,170);c.lineTo(260,170);c.fill();
 c.fillStyle="#d9a95a";c.beginPath();c.moveTo(380,170);c.lineTo(500,70);c.lineTo(620,170);c.fill();c.beginPath();c.moveTo(600,170);c.lineTo(740,20);c.lineTo(880,170);c.fill();c.fillStyle="#b88a40";c.beginPath();c.moveTo(740,20);c.lineTo(880,170);c.lineTo(740,170);c.fill();
 c.font="38px serif";c.fillText("🌴",20,175);c.fillText("🌴",860,200);c.fillText("🏺",420,205);
 c.fillStyle="#c9a35f";c.fillRect(0,170,W,6);
 c.font="bold 16px system-ui";c.textAlign="center";c.fillStyle="#8a5a10";c.fillText("SALA DELL'ANTICO EGITTO",450,198);c.textAlign="left";
}
function draw(t){
 const c=cx;c.textAlign="left";
 (room=="hall"?bgHall:room=="roma"?bgRoma:bgEgitto)(c,t);
 const L=[];
 if(room!="hall")ents().forEach(n=>{
  if(n.portal){L.push({y:n.y,f:()=>{c.fillStyle="#5a3a1c";c.beginPath();c.moveTo(n.x-30,n.y+6);c.lineTo(n.x-30,n.y-36);c.arc(n.x,n.y-36,30,Math.PI,0);c.lineTo(n.x+30,n.y+6);c.fill();c.font="20px serif";c.textAlign="center";c.fillText("🚪",n.x,n.y-18);c.font="bold 12px system-ui";c.fillStyle="#000a";c.fillRect(n.x-52,n.y+8,104,18);c.fillStyle="#fff";c.fillText(n.name,n.x,n.y+21);c.textAlign="left"}});return}
  L.push({y:n.y,f:()=>{person(c,n.x,n.y,n.look,t,false,1);
   c.textAlign="center";c.font="bold 13px system-ui";const w=c.measureText(n.name).width+12;c.fillStyle="#000a";c.fillRect(n.x-w/2,n.y+6,w,18);c.fillStyle="#fff";c.fillText(n.name,n.x,n.y+19);
   let m=n.game&&!n.lessons.length?"🎮":!n.lessons.length?"⏳":lesDone(n)==n.lessons.length?"✅":"❗";
   c.font="22px serif";c.fillText(m,n.x,n.y-84+Math.sin(t*3+n.x)*3);c.textAlign="left"}})});
 L.push({y:hero.y,f:()=>{person(c,hero.x,hero.y,heroLook(),t,hero.mv,1.05,hero.flip);c.textAlign="center";c.font="bold 12px system-ui";c.fillStyle="#2b2438";c.fillText(S.nome,hero.x,hero.y-86);c.textAlign="left"}});
 L.sort((a,b)=>a.y-b.y).forEach(o=>o.f());
 if(hero.tx!=null&&!pending){c.strokeStyle="#7c4dffaa";c.lineWidth=3;c.beginPath();c.ellipse(hero.tx,hero.ty,10,5,0,0,7);c.stroke()}
}
// ================= DIALOGO CON LE PERSONE =================
function talk(n){
 if(n.chat&&!(n.lessons&&n.lessons.length)&&typeof dOnce=="function")dOnce("vis",n.id);
 keys.clear();hero.tx=null;
 const L=n.lessons,has=L.length>0,d=lesDone(n);
 const hi=has?(d==L.length?`Complimenti ${S.nome}, hai superato tutte le mie lezioni!`:d?`Bentornato ${S.nome}! Riprendiamo da dove eravamo.`:`Salve, ${S.nome}! Sono ${n.name}. Ti insegnerò: ${n.sub}.`):n.game?`Salve, ${S.nome}! Sono ${n.name}. Vuoi giocare con me?`:`Salve, ${S.nome}! Sono ${n.name}. Sto ancora preparando le mie lezioni su "${n.sub}": torna presto!`;
 const gl={glyph:"✍️ Gioco: geroglifici",obelisk:"🗿 Gioco: monta l'obelisco",cloze:"📜 Gioco: parola mancante"};
 openOv(`<div class="npcrow">${portHTML(n.id)}<div class="bubble"><b>${n.name}</b><br>${hi}</div></div>
 ${has?`<div class="card"><b>${n.sub}</b><div class="bar" style="margin:6px 0"><i style="width:${d/L.length*100}%"></i></div><small>Lezioni superate: ${d}/${L.length}</small></div><button class="btn green" id="ls">📚 Scegli una lezione</button>`:""}
 ${n.game?`<button class="btn ${has?"ghost":"green"}" id="gm">${gl[n.game]}</button>`:""}<button class="btn ghost" id="x">Chiudi</button>`);
 $("#x").onclick=closeOv;if($("#ls"))$("#ls").onclick=()=>lessonList(n);
 if($("#gm"))$("#gm").onclick=()=>{if(!mgPausa())({glyph:gGlyph,obelisk:gObelisk,cloze:gCloze})[n.game](n)};
 if(S.voice&&!n.silent)TTS.say(hi,null,n.f);
}
const DL=["","🟢 Facile","🟡 Medio","🔴 Difficile"];
// l'etichetta segue il colore del livello dell'insegnante (verde, giallo, rosso)
const lesD=(n,l)=>n.lv?n.tier+1:l.d;
function lessonList(n){
 TTS.stop();
 openOv(`<div class="top"><button class="chip" id="b">←</button><b>${n.sub}</b><span></span></div>
 ${n.lessons.map((l,i)=>{const st=S.les[n.id+i],ok=lesOpen(n,i);return `<button class="opt" data-i="${i}" ${ok?"":"disabled"} style="${ok?"":"opacity:.5"}"><b>${ok?(st?"✅":"▶️"):"🔒"} Lezione ${i+1}: ${l.t}</b><br><small>${DL[lesD(n,l)]} · 15 esercizi ${st?"· "+"⭐".repeat(st)+(S.pct&&S.pct[n.id+i]!=null?" · "+S.pct[n.id+i]+"%":""):""}</small></button>`}).join("")}${typeof examCardHTML=="function"?examCardHTML(n):""}`);
 $("#b").onclick=()=>talk(n);
 document.querySelectorAll(".opt[data-i]").forEach(b=>b.onclick=()=>lessonIntro(n,+b.dataset.i));if($("#exm"))$("#exm").onclick=()=>examStart(n);
}
function lessonIntro(n,i){
 const l=n.lessons[i];
 const ob=l.oq?OBJS.find(o=>o.id==l.oq.obj):null;
 (l.fr||[]).forEach(learnPh);
 const frc=(l.fr&&l.fr.length)?`<div class="card" style="background:#e8f5ff">💬 <b>Frasi da ricordare</b> (ti serviranno nei mini giochi degli oggetti):<br>${l.fr.map(k=>"«"+PHRASES[k][1].replace("___",PHRASES[k][2])+"»").join("<br>")}</div>`:"";
 const pl=prevLessons(n,i),und=pl.filter(x=>!S.les[x.key]);
 const rvn=pl.length&&und.length?`<div class="card" style="background:#fde8e8">⚠️ <b>Attenzione:</b> in questa lezione ${n.name} ti farà anche domande sulle lezioni precedenti di ${[...new Set(und.map(x=>x.who))].join(" e ")}. Quelle che non hai ancora fatto (${und.length}) non potrai saperle: potrai rispondere «Non lo so»; se tiri a indovinare e ci azzecchi, ti farò altre domande su quella lezione.</div>`:pl.length?`<div class="card" style="background:#efe9ff">🧠 Ci saranno anche domande di ripasso sulle lezioni precedenti.</div>`:"";
 readLesson(n,l.t,l.txt,()=>startLesson(n,i),()=>lessonList(n),"✏️ Inizia i 15 esercizi",frc+rvn+(ob?`<div class="card" style="background:#fff8e1">🔎 <b>Oggetto collegato:</b> ${ob.name} (${bannerOf(ob)}). ${S.found[ob.id]?"✅ L'hai già esaminato: nella domanda dedicata avrai punti extra.":"Non l'hai ancora trovato: cercalo nella sala! Senza, potresti non saper rispondere a una domanda e non avrai i punti extra."}</div>`:""));
}
function readLesson(n,title,txt,onGo,onBack,goLabel,extra){
 const sents=[];const html=txt.map(p=>`<p>${p.split(/(?<=[.!?])\s+/).map(s=>{sents.push(s);return `<span class="s">${s}</span>`}).join(" ")}</p>`).join("");
 openOv(`<div class="npcrow">${portHTML(n.id)}<div class="bubble"><b>${title}</b><br><small>Premi Ascolta e ti leggo la lezione.</small></div></div>
 <div class="card lesson" style="font-size:1.05rem;line-height:1.55">${html}<p style="font-size:.8rem;color:var(--mut)">a.C. = avanti Cristo (prima della nascita di Cristo) · d.C. = dopo Cristo</p></div>${extra||""}
 <button class="btn" id="pl">🔊 Ascolta la lezione</button><button class="btn green" id="q">${goLabel}</button><button class="btn ghost" id="b">Indietro</button>`);
 const spans=[...document.querySelectorAll(".lesson .s")];let playing=false,i=0;
 const stop=()=>{playing=false;TTS.stop();spans.forEach(s=>s.classList.remove("cur"));const b=$("#pl");if(b)b.textContent="🔊 Ascolta la lezione"};
 const lens=sents.map(x=>x.length+8),tot=lens.reduce((a,b)=>a+b,0);
 const setCur=k=>{spans.forEach(s=>s.classList.remove("cur"));if(spans[k])spans[k].classList.add("cur")};
 const playFile=()=>{TTS.stop();const au=new Audio(TTS.url(txt,!!n.f));TTS.au=au;let started=false;
  const fb=()=>{if(TTS.ok)next();else{stop();toast("🔇 Per questa lezione l'audio non è ancora pronto")}};
  au.onerror=()=>{if(TTS.au!==au)return;TTS.au=null;if(playing&&!started)fb();else if(playing)stop()};
  au.ontimeupdate=()=>{started=true;const d=au.duration;if(!d||!isFinite(d))return;let f=au.currentTime/d*tot,c=0,k=0;while(k<lens.length-1&&c+lens[k]<f){c+=lens[k];k++}setCur(k)};
  au.onended=()=>{if(TTS.au===au){TTS.au=null;if(playing)stop()}};
  au.play().catch(()=>{if(TTS.au===au&&!started){TTS.au=null;if(playing)fb()}})};
 const next=()=>{if(!playing)return;if(i>=sents.length){stop();return}spans.forEach(s=>s.classList.remove("cur"));spans[i].classList.add("cur");TTS.say(sents[i],()=>{if(playing){i++;next()}},n.f)};
 const pl=$("#pl");if(pl)pl.onclick=()=>{if(playing){stop();return}playing=true;i=0;pl.textContent="⏹ Ferma";playFile()};
 $("#q").onclick=()=>{stop();onGo()};$("#b").onclick=()=>{stop();onBack()};
}
// ================= LEZIONE: 15 ESERCIZI MISTI =================
const PATTERN=["mc","mc","vf","mc","match","mc","cloze","vf","ord","mc","match","sc","vf","mc","mc"];
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
function blankIt(f){if(/^Risposta:/.test(f[3]))return null;const m=new RegExp("(?<![\\wàèéìòù])"+esc(f[1].toLowerCase())+"(?![\\wàèéìòù])").exec(f[3].toLowerCase());
 if(!m)return null;return f[3].slice(0,m.index)+"___"+f[3].slice(m.index+f[1].length)}
function makeItems(les,n,li){
 const k=les.nOld||les.f.length;
 const H=les.h&&n&&n.tier?shuffle(les.h).slice(0,n.tier==1?4:6):[];
 // la stessa domanda può stare tra le difficili e tra le normali: in una lezione va fatta una volta sola
 const F=[...H,...shuffle(les.f.slice(0,k)),...shuffle(les.f.slice(k))].filter((f,i,a)=>a.findIndex(x=>x[0]==f[0])==i);let c=0;
 const used=new Set();
 const take=()=>{let f=F.find(x=>!used.has(x));if(!f){used.clear();f=F[0]}used.add(f);return f};
 const takeClz=()=>{const f=F.find(x=>!used.has(x)&&blankIt(x));if(f)used.add(f);return f||null};
 // abbina: quattro domande con risposte diverse tra loro, altrimenti due caselle uguali confondono
 const takeMatch=()=>{const fs=[],k=s=>s.trim().toLowerCase();for(let g=0;fs.length<4&&g<60;g++){const f=take();if(!fs.some(x=>k(x[1])==k(f[1])||k(x[0])==k(f[0])))fs.push(f)}while(fs.length<4)fs.push(take());return fs};
 const items=PATTERN.map(t=>{
  if(t=="mc")return{t:"mc",f:take()};
  if(t=="vf"){const f=take(),tr=Math.random()<.5;return{t:"vf",f,tr,shown:tr?f[1]:shuffle(f[2])[0]}}
  if(t=="match"){return{t:"match",fs:takeMatch()}}
  if(t=="cloze"){const f=takeClz();return f?{t:"cloze",f,s:blankIt(f)}:{t:"mc",f:take()}}
  if(t=="ord")return les.ord&&!(les.xs&&les.xs.some(x=>x.k=="tl"))?{t:"ord",o:les.ord}:{t:"mc",f:take()};
  if(t=="sc"&&les.sc&&/ogni risposta va bene/.test(les.sc.ok))return{t:"rif",q:les.sc.q};
  if(t=="sc")return les.sc?{t:"mc",sc:true,f:[les.sc.q,les.sc.ok,les.sc.bad,les.sc.ex]}:{t:"mc",f:take()};
 });
 if(les.xs)[1,7,12].forEach((pos,j)=>{if(les.xs[j])items[pos]=xsToItem(les.xs[j])});
 if(les.oq)items[5]={t:"mc",f:les.oq.f,obj:les.oq.obj,oq:true};
 const pool=n?prevLessons(n,li):[];
 if(pool.length)[3,9,14].forEach(pos=>{const L=pool[Math.random()*pool.length|0],f=L.les.f[Math.random()*L.les.f.length|0];items[pos]={t:"mc",f,rev:{key:L.key,title:L.les.t,who:L.who,done:!!S.les[L.key]}}});
 // mini giochi dentro le lezioni (regola utente 29/12): uno solo, e almeno 5 lezioni senza tra uno e l'altro; gli altri diventano domande
 const tipo=it=>it.t=="xt"?it.k:it.t;
 const tipi=[...new Set(items.filter(isGioco).map(tipo))];
 const scelto=S.lgWait>0||!tipi.length?null:tipi[(S.lgN||0)%tipi.length];
 const avanzi=items.filter(it=>it.t=="match"&&scelto!="match").flatMap(it=>it.fs);
 let tenuto=false;
 return items.map(it=>{if(!isGioco(it))return it;if(!tenuto&&tipo(it)==scelto){tenuto=true;return it}
  if(it.t=="match"&&scelto=="match")return{t:"mc",f:take()};
  return{t:"mc",f:avanzi.shift()||take()}});
}
const LG_PAUSA=5,isGioco=it=>it.t=="xt"||it.t=="ord"||it.t=="match";
let run=null;
function startLesson(n,i){if(typeof studyLast!="undefined")studyLast=Date.now();const les=n.lessons[i];run={n,i,les,hearts:5,queue:makeItems(les,n,i),total:15,done:0,right:0,rep:0};run.gioco=run.queue.some(isGioco);run.gs=typeof goalsSnap=="function"?goalsSnap():null;nextItem()}
function hdr(){return `<div class="top"><button class="chip" id="x">✕</button><div style="flex:1"><div class="bar"><i style="width:${run.done/run.total*100}%"></i></div></div><span class="chip" id="hh">${"❤️".repeat(Math.max(0,run.hearts))||"💔"}</span></div>`+pwHTML()}
function bubbleHTML(it,body){const kind=it.lab?it.lab:it.t=="rif"?"💭 Pensaci un momento":it.sc?"🎭 Cosa avresti fatto?":it.t=="ord"?"🎮 Metti in ordine":it.t=="mc"?"Domanda":it.t=="vf"?"Vero o falso":it.t=="cloze"?"Completa la frase":"Abbina";
 return `<div class="npcrow">${portHTML(run.n.id)}<div class="bubble"><span class="tag">${DL[lesD(run.n,run.les)]}</span><span class="tag">${it.t=="match"?"🎮 ":""}${kind}</span>${it.oq?`<span class="tag" style="background:#fff3c4;color:#8a6200">🔎 Dall'oggetto</span>`:""}${it.rev?(it.rev.done?`<span class="tag rep">🧠 Ripasso</span>`:`<span class="tag" style="background:#fde8e8;color:#a3262a">🔒 Lezione precedente</span>`):""}${it.rep?`<span class="tag rep">🔁 Ripetizione</span>`:""}<br>${body}</div></div>`}
function finishItem(ok,msg,gain,it){
 const st=run;
 if(!it.rep){st.tot=(st.tot||0)+1;if(ok)st.ok1=(st.ok1||0)+1}
 if(typeof dBump=="function"){studyTick();if(ok)dBump("ok");if(!it.rep){st.row=ok?(st.row||0)+1:0;if(st.row==10)dBump("row")}}
 const g2=(ok&&gain&&st.x2)?gain*2:gain;
 if(ok){st.done++;st.right++;if(g2)addXP(g2)}else{st.hearts--;st.queue.splice(Math.min(3,st.queue.length),0,{...it,rep:true})}
 $("#hh").textContent="❤️".repeat(Math.max(0,st.hearts))||"💔";
 const cu=st.les.cur,showCu=ok&&cu&&(st.curI||0)<cu.length&&st.done%3==2?cu[st.curI=(st.curI||0)+1-1]:null;if(showCu)st.curI++;
 $("#fb").innerHTML=`<div class="fb ${ok?"ok":"bad"} pop">${msg}</div>`+(ok&&gain&&st.x2?`<div class="fb pop" style="background:#fff3c4;color:#7a5a00;margin-top:6px">✖️2 attivo: +${g2} XP in totale!</div>`:"")+(showCu?`<div class="fb pop" style="background:#e8f5ff;color:#0b4a7a;margin-top:6px">💡 <b>Lo sapevi che…</b> ${showCu}</div>`:"");
 if(S.voice){const sp=(ok?"":"Non proprio. "+(it.f?it.f[3]:""))+(showCu?" Lo sapevi che. "+showCu:"");if(sp.trim())TTS.say(sp.trim(),null,st.n.f);else TTS.stop()}
 const nx=$("#nx");nx.style.display="block";nx.onclick=()=>{TTS.stop();nextItem()};nx.scrollIntoView&&nx.scrollIntoView({block:"nearest"});
}
function nextItem(){
 const {n,les}=run;
 if(run.hearts<=0){openOv(`<div class="npcrow">${portHTML(n.id)}<div class="bubble"><b>${n.name}</b><br>Hai finito le vite, ${S.nome}. Rileggi la lezione e riprova: ce la farai!</div></div><div class="center big">💔</div><button class="btn" id="a">📖 Rileggi la lezione</button><button class="btn ghost" id="b">Esci</button>`);$("#a").onclick=()=>lessonIntro(n,run.i);$("#b").onclick=()=>lessonList(n);return}
 if(!run.queue.length)return winLesson();
 if(run.done>=7&&!run.midShown&&les.mid){run.midShown=true;return readLesson(n,"📖 A metà strada: "+les.mid.t,les.mid.txt,nextItem,()=>lessonList(n),"➡️ Continua gli esercizi",`<div class="card" style="background:#fff8e1">☕ Respira! Qui non ci sono domande: leggi (o ascolta) e poi riparti con il resto degli esercizi.</div>`)}
 const it=run.queue.shift(),f=it.f;
 if(it.t=="mc"||it.t=="cloze"){
  const opts=shuffle([f[1],...f[2]]),q=it.t=="mc"?`${it.big?`<div class="center big">${it.big}</div>`:""}<b>${f[0]}</b>`:`<b>${it.s.replace("___","<u>&nbsp;&nbsp;&nbsp;?&nbsp;&nbsp;&nbsp;</u>")}</b>`;
  const ob=it.oq?OBJS.find(o=>o.id==it.obj):null,on=ob?`<div class="fb" style="background:#fff8e1;color:#7a5a00;margin:6px 0">${S.found[ob.id]?`🔎 Hai esaminato «${ob.name}» nella sala: ricorda cosa diceva! Rispondendo bene ottieni punti extra.`:`🔎 Questa informazione era nell'oggetto «${ob.name}» (${bannerOf(ob)}), che non hai ancora trovato: potresti non saperlo!`}</div>`:"";
  const rv=it.rev?(it.rev.done?`<div class="fb" style="background:#efe9ff;color:#5a35c9;margin:6px 0">🧠 Ripasso della lezione «${it.rev.title}» (${it.rev.who}).</div>`:`<div class="fb" style="background:#fde8e8;color:#a3262a;margin:6px 0">🔒 Questa domanda riguarda la lezione «${it.rev.title}» di ${it.rev.who}, che non hai ancora fatto: non puoi saperlo! Puoi dire «Non lo so» senza perdere vite, oppure tirare a indovinare.</div>`):"";
  openOv(hdr()+bubbleHTML(it,q+(TTS.ok&&it.t=="mc"?` <button class="chip" id="sp">🔊</button>`:""))+on+rv+`<div class="optlist">${opts.map((o,k)=>`<button class="opt" data-o="${k}"><span class="ol">${"ABCD"[k]||""}</span><span class="ot">${o}</span></button>`).join("")}${it.rev&&!it.rev.done?`<button class="opt" data-idk="1" style="background:#f3f0fa;text-align:center">🤷 Non lo so</button>`:""}</div><div id="fb"></div><button class="btn" id="nx" style="display:none">Continua</button>`);
  $("#x").onclick=()=>lessonList(n);const sp=$("#sp");if(sp)sp.onclick=()=>TTS.say(f[0]+". "+opts.join(". "),null,n.f);
  if(S.voice&&it.t=="mc")TTS.say(f[0],null,n.f);
  document.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{TTS.stop();
   if(b.dataset.idk){document.querySelectorAll(".opt").forEach(o=>{o.disabled=true;if(opts[+o.dataset.o]==f[1])o.classList.add("ok")});run.done++;$("#fb").innerHTML=`<div class="fb bad pop">🤷 Non puoi saperlo: era nella lezione «${it.rev.title}» di ${it.rev.who}. La risposta era «${f[1]}». Vai a farla per rispondere la prossima volta!</div>`;const nx=$("#nx");nx.style.display="block";nx.onclick=()=>{TTS.stop();nextItem()};return}
   const ok=opts[+b.dataset.o]==f[1],gn=it.rep?3:(it.oq&&S.found[it.obj]?10:it.rev?(it.rev.done?4:5):5);
   document.querySelectorAll(".opt").forEach(o=>{o.disabled=true;if(opts[+o.dataset.o]==f[1])o.classList.add("ok")});if(!ok)b.classList.add("bad","shake");
   if(ok&&it.rev&&!it.rev.done&&!it.rep){const L=prevLessons(n,run.i).find(x=>x.key==it.rev.key);if(L){const others=shuffle(L.les.f.filter(x=>x!==f)).slice(0,2);others.forEach(x=>run.queue.push({t:"mc",f:x,rev:{key:it.rev.key,title:it.rev.title,who:it.rev.who,done:false},extraRev:true}));run.total+=others.length}}
   finishItem(ok,ok?`✅ Giusto! +${gn} XP${it.oq&&S.found[it.obj]&&!it.rep?" (con bonus oggetto!)":""}${it.rev&&!it.rev.done&&!it.rep?` Hai indovinato! Ti faccio altre domande su «${it.rev.title}».`:""}. ${f[3]}`:`❌ Non proprio. ${f[3]} Te la rifarò tra poco!`,gn,it)});
 }else if(it.t=="vf"){
  openOv(hdr()+bubbleHTML(it,`<b>«${f[0]}»<br>Risposta: ${it.shown}</b>`)+`<button class="opt" data-v="1">✅ Vero</button><button class="opt" data-v="0">❌ Falso</button><div id="fb"></div><button class="btn" id="nx" style="display:none">Continua</button>`);
  $("#x").onclick=()=>lessonList(n);
  document.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const ok=(b.dataset.v=="1")==it.tr;
   document.querySelectorAll(".opt").forEach(o=>{o.disabled=true;if((o.dataset.v=="1")==it.tr)o.classList.add("ok")});if(!ok)b.classList.add("bad","shake");
   finishItem(ok,ok?`✅ Giusto! +${it.rep?3:5} XP. ${f[3]}`:`❌ Non proprio. ${f[3]} Te la rifarò tra poco!`,it.rep?3:5,it)});
}else if(it.t=="rif"){
  // domanda di riflessione: non c'è una risposta giusta, non conta nella correttezza
  openOv(hdr()+bubbleHTML(it,`<b>${it.q}</b><br><small>Non c'è una risposta giusta o sbagliata: pensaci e poi continua.</small>`)+`<button class="btn" id="rf">✅ Ci ho pensato</button><div id="fb"></div><button class="btn" id="nx" style="display:none">Continua</button>`);
  $("#x").onclick=()=>lessonList(n);if(S.voice)TTS.say(it.q,null,n.f);
  $("#rf").onclick=()=>{$("#rf").style.display="none";finishItem(true,"👍 Bene! +3 XP",3,{...it,rep:true})};
 }else if(it.t=="xt"){runExtra(it)
 }else if(it.t=="ord"){
  const O=it.o;let tries=0;const cur=shuffle(O.items.map((_,k)=>k));
  openOv(hdr()+bubbleHTML(it,`<b>${O.q||"Metti in ordine gli eventi"}</b><br><small>Trascina le caselle (tieni premuto e sposta) in ordine: in alto il più antico.</small>`)+`<div id="ol" style="touch-action:none">${cur.map(k=>`<div class="opt ordi" data-k="${k}" style="display:flex;align-items:center;gap:10px;cursor:grab;touch-action:none;user-select:none"><span style="font-size:1.3rem">☰</span><span>${O.items[k]}</span></div>`).join("")}</div><div id="fb"></div><button class="btn" id="chk">✔️ Controlla l'ordine</button><button class="btn" id="nx" style="display:none">Continua</button>`);
  $("#x").onclick=()=>lessonList(n);
  const ol=$("#ol");let drag=null;
  ol.addEventListener("pointerdown",ev=>{const t=ev.target.closest(".ordi");if(!t||t.dataset.lock)return;drag=t;t.setPointerCapture(ev.pointerId);t.style.opacity=".7";t.style.boxShadow="0 6px 14px #0004";ev.preventDefault()});
  ol.addEventListener("pointermove",ev=>{if(!drag)return;const sib=[...ol.children];for(const s of sib){if(s===drag)continue;const r=s.getBoundingClientRect();if(ev.clientY>r.top&&ev.clientY<r.bottom){const before=sib.indexOf(drag)>sib.indexOf(s);ol.insertBefore(drag,before?s:s.nextSibling);break}}});
  const up=()=>{if(drag){drag.style.opacity="";drag.style.boxShadow="";drag=null}};ol.addEventListener("pointerup",up);ol.addEventListener("pointercancel",up);
  $("#chk").onclick=()=>{const els=[...ol.children];let bad=0;els.forEach((el,pos)=>{el.classList.remove("ok","bad");if(+el.dataset.k==pos)el.classList.add("ok");else{el.classList.add("bad");bad++}});
   if(!bad){els.forEach(el=>el.dataset.lock=1);$("#chk").style.display="none";finishItem(tries==0,tries==0?`✅ Ordine giusto! +${it.rep?3:5} XP. ${O.ex||""}`:`✅ Ci sei arrivato! ${O.ex||""} Te lo riproporrò per esercizio.`,tries==0?(it.rep?3:5):0,{...it,f:null});return}
   tries++;run.hearts--;$("#hh").textContent="❤️".repeat(Math.max(0,run.hearts))||"💔";
   if(run.hearts<=0){els.forEach(el=>el.dataset.lock=1);$("#chk").style.display="none";run.hearts++;finishItem(false,"❌ Hai finito le vite!",0,{...it,f:null});run.hearts=0;$("#hh").textContent="💔";return}
   if(tries>=2){els.forEach(el=>el.dataset.lock=1);$("#chk").style.display="none";O.items.forEach((_,k)=>{});[...ol.children].forEach(el=>el.remove());O.items.forEach((t,k)=>{const d=document.createElement("div");d.className="opt ok";d.innerHTML=`<b>${k+1}.</b> ${t}`;ol.appendChild(d)});finishItem(false,`❌ L'ordine giusto è questo. ${O.ex||""} Te lo rifarò tra poco!`,0,{...it,f:null});return}
   $("#fb").innerHTML=`<div class="fb bad pop">❌ ${bad==1?"Una casella è":"Alcune caselle sono"} fuori posto (in rosso). Spostale e ricontrolla!</div>`};
 }else{
  let sel=null,miss=0,got=0;const R=shuffle(it.fs.map((_,k)=>k));
  openOv(hdr()+bubbleHTML(it,`<b>Collega ogni domanda alla risposta giusta</b>`)+`<div id="ml">${it.fs.map((x,k)=>`<button class="opt" data-l="${k}" style="padding:10px;font-size:.92rem">${x[0]}</button>`).join("")}</div><div style="text-align:center;margin:4px">⬇️</div><div id="mr">${R.map(k=>`<button class="opt" data-r="${k}" style="padding:10px;font-size:.92rem">${it.fs[k][1]}</button>`).join("")}</div><div id="fb"></div><button class="btn" id="nx" style="display:none">Continua</button>`);
  $("#x").onclick=()=>lessonList(n);
  document.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{if(b.disabled)return;document.querySelectorAll("[data-l]").forEach(o=>o.style.outline="");sel=b.dataset.l;b.style.outline="3px solid var(--pri)"});
  document.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{if(b.disabled||sel==null)return;
   if(b.dataset.r==sel){b.classList.add("ok");b.disabled=true;const l=document.querySelector(`[data-l="${sel}"]`);l.classList.add("ok");l.disabled=true;l.style.outline="";sel=null;got++;
    if(got<4)celebraPiccola(b);
    if(got==4){const good=miss<=1;finishItem(good,good?`✅ Tutte collegate! +${it.rep?3:5} XP`:`❌ Troppi errori. Riproviamo tra poco!`,it.rep?3:5,{...it,f:null})}}
   else{miss++;run.hearts--;celebraNo();b.classList.add("bad","shake");setTimeout(()=>b.classList.remove("bad","shake"),400);$("#hh").textContent="❤️".repeat(Math.max(0,run.hearts))||"💔";
    if(run.hearts<=0){run.hearts++;finishItem(false,"❌ Hai finito le vite!",0,{...it,f:null});run.hearts=0;$("#hh").textContent="💔"}}});
 }
}
function winLesson(){
 const {n,i,les}=run,first=!S.les[n.id+i],stars=run.hearts>=5?3:run.hearts>=3?2:1;
 const bonus=first?20:5;addXP(bonus);S.les[n.id+i]=Math.max(S.les[n.id+i]||0,stars);
 const pct=run.tot?Math.round(run.ok1/run.tot*100):100;S.pct=S.pct||{};const oldP=S.pct[n.id+i];S.pct[n.id+i]=Math.max(S.pct[n.id+i]||0,pct);
 if(run.gioco){S.lgWait=LG_PAUSA;S.lgN=(S.lgN||0)+1}else if(S.lgWait>0)S.lgWait--;
 if(S.mgWait>0&&!--S.mgWait)setTimeout(()=>toast("🎮 I mini giochi sono di nuovo disponibili!"),1200);save();
 if(typeof markDay=="function"){markDay();dBump("les");if(pct>=80)dBump("p80");if(pct>=90)dBump("p90");if(pct>=100)dBump("p100");if(first)dBump("new");else if(oldP!=null&&pct>oldP)dBump("imp")}
 const nextOpen=i+1<n.lessons.length;
 openOv(`<div class="npcrow">${portHTML(n.id)}<div class="bubble"><b>${n.name}</b><br>Bravissimo, ${S.nome}! Hai superato la lezione "${les.t}".</div></div>
 <div class="center big pop">${"⭐".repeat(stars)}</div>${typeof badgeCheck=="function"?badgeCheck(n):""}${typeof monthCheck=="function"?monthCheck():""}<div class="card center">🎯 Correttezza: <b>${pct}%</b><br><small>${run.ok1||0} risposte giuste al primo tentativo su ${run.tot||0}${run.skipped?` (${run.skipped} saltate)`:""}</small><div class="bar" style="margin:6px 0"><i style="width:${pct}%"></i></div>${pct>=90?"Ottimo lavoro! 🌟":pct>=70?"Bene! Con un ripasso puoi fare ancora meglio.":"Rileggi la lezione e riprova: la prossima volta andrà meglio!"}</div>${typeof goalsRecap=="function"?goalsRecap(run.gs):""}<div class="card center">Vite rimaste: ${"❤️".repeat(run.hearts)}<br>Bonus lezione: <b>+${bonus} XP</b></div>
 ${nextOpen?`<button class="btn green" id="a">➡️ Lezione successiva</button>`:`<div class="card center">🏆 Hai finito tutte le lezioni di ${n.name}!</div>`}${typeof examOpen=="function"&&examOpen(n)&&!(S.exam&&S.exam[n.id]>=EX_PASS)?`<button class="btn green" id="ex">🎓 Fai l'esame finale</button>`:!nextOpen&&typeof examMissing=="function"&&examMissing(n).length?`<div class="card center">🔒 Esame finale: serve almeno l'${EX_PASS}% in tutte le lezioni. Ti mancano ${examMissing(n).length} ${examMissing(n).length==1?"lezione":"lezioni"}.</div>`:""}<button class="btn ghost" id="b">Elenco lezioni</button><button class="btn ghost" id="c">Torna al museo</button>`);
 if(typeof goalsAnim=="function")goalsAnim();
 if(S.voice)TTS.say("Bravissimo "+S.nome+"! Lezione superata.",null,n.f);
 if($("#a"))$("#a").onclick=()=>lessonIntro(n,i+1);$("#b").onclick=()=>lessonList(n);$("#c").onclick=closeOv;if($("#ex"))$("#ex").onclick=()=>examStart(n);
}
