// ===== Calendario, obiettivi giornalieri e premi =====
const todayKey=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
// Missioni giornaliere (regola utente 12/12): ogni giorno 3 a caso tra queste; ognuna completata vale 1 punto per il badge del mese.
// need: "done" = serve almeno una lezione già fatta; "todo" = serve una lezione ancora da fare; "mg" = i mini giochi non sono in pausa.
// Regola utente 29/12: un gioco è richiesto solo se dall'ultimo sono passate almeno 5 lezioni.
const GOALS=[
 {id:"les5",t:"Completa 5 lezioni",k:"les",n:5},
 {id:"rev3",t:"Rispondi bene a 3 domande a sorpresa su lezioni già fatte",k:"rev",n:3,need:"done"},
 {id:"min10",t:"Studia per 10 minuti",k:"min",n:10},
 {id:"p100",t:"Completa 2 lezioni perfette (100% di risposte giuste)",k:"p100",n:2},
 {id:"p90",t:"Completa 3 lezioni con almeno il 90% di risposte giuste",k:"p90",n:3},
 {id:"p80",t:"Completa 4 lezioni con almeno l'80% di risposte giuste",k:"p80",n:4},
 {id:"obj3",t:"Esamina 3 oggetti diversi nel museo",k:"obj",n:3},
 {id:"mg2",t:"Gioca a 1 mini gioco",k:"mg",n:1,need:"mg"},
 {id:"vis2",t:"Parla con 2 visitatori del museo",k:"vis",n:2},
 {id:"imp1",t:"Rifai una lezione già fatta e migliora la percentuale",k:"imp",n:1,need:"done"},
 {id:"row10",t:"Rispondi bene a 10 domande di fila in una lezione",k:"row",n:1},
 {id:"new1",t:"Completa una lezione mai fatta prima",k:"new",n:1,need:"todo"},
 {id:"xp100",t:"Guadagna 100 punti XP",k:"xp",n:100}];
const REW={x2:{e:"✖️2",n:"Doppio dei punti",d:"Per una lezione, ogni punto XP guadagnato vale il doppio."},
 life:{e:"❤️",n:"Recupero vita",d:"Durante una lezione ti restituisce una vita."},
 skip:{e:"⏭️",n:"Salta domanda",d:"Durante una lezione salta una domanda senza penalità."}};
const goalOk=G=>!G.need||(G.need=="mg"?!mgAttesa():G.need=="done"?Object.keys(S.les||{}).length>0:NPCS.some(n=>(n.lessons||[]).some((l,i)=>!S.les[n.id+i])));
function daily(){const t=todayKey();
 if(!S.daily||S.daily.d!=t||S.daily.g.some(x=>!GOALS.find(q=>q.id==x.id))){let s=[...t].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);const nx=()=>(s=(s*1103515245+12345)>>>0);
  const pool=GOALS.filter(goalOk),g=[],used=new Set();while(g.length<3&&used.size<pool.length){const c=pool[nx()%pool.length];if(!used.has(c.id)){used.add(c.id);g.push(c.id)}}
  const rw=["x2","life","skip"];for(let i=2;i>0;i--){const j=nx()%(i+1);[rw[i],rw[j]]=[rw[j],rw[i]]}
  const keep=S.daily&&S.daily.d==t?S.daily.p:{}; // stesso giorno, missioni vecchie: si tiene quanto già fatto
  S.daily={d:t,g:g.map((id,i)=>({id,r:rw[i],done:false,claimed:false})),p:Object.assign({},keep)};save();if(Object.keys(keep).length)dBump("les",0)}
 S.inv=S.inv||{x2:0,life:0,skip:0};
 // missione del gioco assegnata mentre i giochi sono in pausa (es. salvata da prima): se ne prende un'altra
 const x=S.daily.g.find(x=>x.id=="mg2"&&!x.done);
 if(x&&mgAttesa()){const G=GOALS.find(q=>goalOk(q)&&!S.daily.g.some(y=>y.id==q.id));if(G){x.id=G.id;save();dBump("les",0)}}
 return S.daily}
function dBump(k,n=1){if(!S.nome)return;const D=daily();D.p[k]=(D.p[k]||0)+n;
 D.g.forEach(x=>{const G=GOALS.find(q=>q.id==x.id);if(!x.done&&(D.p[G.k]||0)>=G.n){x.done=true;if(typeof monthPoint=="function")monthPoint();toast("🎯 Missione completata: "+G.t+"! Ritira il premio da 🎯")}});save();if(typeof achTick=="function")achTick()}
// conta una sola volta al giorno la stessa cosa (oggetto, visitatore)
function dOnce(k,id){if(!S.nome)return;const D=daily();D.once=D.once||{};if(D.once[k+":"+id])return;D.once[k+":"+id]=1;dBump(k)}
// tempo di studio: ogni risposta aggiunge il tempo dalla risposta precedente (al massimo 2 minuti, per non contare le pause)
let studyLast=0;
function studyTick(){const now=Date.now(),dt=studyLast?Math.min(now-studyLast,120000):20000;studyLast=now;if(!S.nome)return;const D=daily();
 const before=Math.floor((D.p.sec||0)/60);D.p.sec=(D.p.sec||0)+dt/1000;const m=Math.floor(D.p.sec/60)-before;if(m>0)dBump("min",m);else save()}
// «Domande a sorpresa»: 3 domande prese a caso dalle lezioni già fatte
let rq=null;
function revQuiz(back){const pool=[];NPCS.forEach(n=>(n.lessons||[]).forEach((l,i)=>{if(S.les[n.id+i])(l.f||[]).forEach(f=>pool.push({n,i,f}))}));
 if(!pool.length){toast("Fai prima almeno una lezione!");return}rq={qs:shuffle(pool).slice(0,3),k:0,ok:0,back};studyLast=Date.now();revQ()}
function revQ(){const {qs,k}=rq;if(k>=qs.length){const r=rq;rq=null;
  openOv(`<div class="center big pop">${r.ok==3?"🌟":"❓"}</div><div class="card center"><b>Domande a sorpresa: ${r.ok}/3 giuste</b><br><small>${r.ok<3?"Riprova: ogni risposta giusta conta per la missione.":"Ottima memoria!"}</small></div><button class="btn green" id="ra">❓ Altre 3 domande</button><button class="btn ghost" id="rb">Torna alle missioni</button>`);
  $("#ra").onclick=()=>revQuiz(r.back);$("#rb").onclick=()=>goalsScreen(r.back);return}
 const {n,i,f}=qs[k],opts=shuffle([f[1],...shuffle(f[2]).slice(0,3)]);
 openOv(`<div class="top"><button class="chip" id="x">✕</button><div style="flex:1"><div class="bar"><i style="width:${k/qs.length*100}%"></i></div></div><span class="chip">❓ ${k+1}/3</span></div>
 <div class="npcrow">${portHTML(n.id)}<div class="bubble"><span class="tag" style="background:#e6f7fb;color:#0e7490">❓ A sorpresa</span><span class="tag">${n.name}, lezione ${i+1}</span><br>${f[0]}</div></div>
 <div class="optlist">${opts.map((o,j)=>`<button class="opt" data-o="${j}">${o}</button>`).join("")}</div><div id="fb"></div><button class="btn" id="nx" style="display:none">Avanti</button>`);
 $("#x").onclick=()=>{const b=rq.back;rq=null;goalsScreen(b)};if(S.voice)TTS.say(f[0],null,n.f);
 document.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{if(b.disabled)return;document.querySelectorAll("[data-o]").forEach(x=>x.disabled=true);
  const ok=opts[+b.dataset.o]==f[1];b.classList.add(ok?"ok":"bad");studyTick();if(ok){rq.ok++;dBump("rev");addXP(2)}
  $("#fb").innerHTML=`<div class="fb ${ok?"ok":"bad"} pop">${ok?"✅ Giusto! +2 XP":"❌ Era: "+f[1]}${f[3]?"<br><small>"+f[3]+"</small>":""}</div>`;TTS.stop();
  const nx=$("#nx");nx.style.display="block";nx.onclick=()=>{rq.k++;revQ()}})}
function heroDays(){if(!S.days)S.days=Object.assign({},ALL.days||{});return S.days} // giorni con lezioni, per eroe (i vecchi dati globali vengono copiati la prima volta)
function markDay(){const D=heroDays(),t=todayKey(),first=!D[t];D[t]=(D[t]||0)+1;
 if(first){const n=streak();S.best=Math.max(S.best||0,n);setTimeout(()=>toast(n>1?"🔥 Serie di "+n+" giorni! Torna domani e fai almeno una lezione per allungarla.":"🔥 Serie iniziata! Domani fai almeno una lezione per farla crescere."),1200)}
 save()}
// Serie (streak), per ogni eroe: giorni con almeno una lezione completata (S.days).
// Regole utente: la serie ha 3 bonus (scudi 🛡️). Ogni giorno senza lezioni consuma un bonus e la serie resta;
// senza bonus, o con due giorni di fila senza lezioni, la serie finisce. 5 giorni di fila con lezioni
// ricaricano un bonus (massimo 3). Una serie nuova riparte con 3 bonus.
// Oggi non conta come giorno saltato finché non è finito.
const dKey=x=>x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0");
const BONUS_MAX=3,BONUS_RUN=5;
function todayOk(){return !!heroDays()[todayKey()]}
function streakState(){const B=heroDays(),ks=Object.keys(B).filter(k=>B[k]).sort(),st={n:0,bonus:BONUS_MAX,run:0,gap:0};
 if(!ks.length)return st;const [y,m,d]=ks[0].split("-").map(Number),x=new Date(y,m-1,d),t=todayKey();
 for(let i=0;i<4000;i++){const k=dKey(x);if(k>t)break;
  if(B[k]){if(!st.n)st.bonus=BONUS_MAX;st.n++;st.run++;st.gap=0;if(st.run%BONUS_RUN==0&&st.bonus<BONUS_MAX)st.bonus++}
  else if(k!=t&&st.n){st.run=0;st.gap++;if(st.gap>=2||st.bonus<=0){st.n=0;st.bonus=BONUS_MAX;st.gap=0}else st.bonus--}
  x.setDate(x.getDate()+1)}
 return st}
function streak(){return streakState().n}
// oggi è l'ultima occasione: un altro giorno saltato chiuderebbe la serie
function lastChance(){if(todayOk())return false;const s=streakState();return s.n>0&&(s.gap>=1||s.bonus<=0)}
function bonusHTML(s){s=s||streakState();return "🛡️".repeat(s.bonus)+`<span style="opacity:.3">${"🛡️".repeat(BONUS_MAX-s.bonus)}</span>`}
// Promemoria all'ingresso di un giorno nuovo (S.seen registra solo le visite, non conta per la serie)
function checkVisit(){if(!S.nome)return;S.seen=S.seen||{};const t=todayKey();if(S.seen[t])return;
 S.seen[t]=1;save();const n=streak();
 if(!todayOk())setTimeout(()=>toast(n>0?(lastChance()?"⚠️ "+S.nome+", "+(streakState().gap?"ieri non hai fatto lezioni":"non hai più bonus 🛡️")+": se salti oggi la serie di "+n+(n==1?" giorno":" giorni")+" finisce!":"🔥 "+S.nome+", hai una serie di "+n+(n==1?" giorno":" giorni")+": fai una lezione oggi per farla crescere!"):"🔥 Fai una lezione oggi per iniziare la tua serie di giorni!"),900);
 if(typeof hud=="function")hud()}
document.addEventListener("visibilitychange",()=>{if(!document.hidden)checkVisit()});setInterval(checkVisit,60000);
// Riepilogo a fine lezione: goalsSnap() fotografa le missioni all'inizio, goalsRecap() mostra le barre da lì al punto di adesso.
const goalVal=(D,G)=>Math.min(D.p[G.k]||0,G.n);
function goalsSnap(){if(!S.nome)return null;const D=daily();return{d:D.d,p:Object.assign({},D.p),done:D.g.filter(x=>x.done).map(x=>x.id)}}
function goalsRecap(snap){if(!S.nome)return"";const D=daily(),old=snap&&snap.d==D.d?snap:{p:{},done:[]};
 const rows=D.g.map(x=>{const G=GOALS.find(q=>q.id==x.id),p=goalVal(D,G),pc=v=>Math.floor(v/G.n*100),a=x.done&&old.done.includes(x.id)?100:pc(goalVal(old,G)),b=x.done?100:pc(p),now=x.done&&!old.done.includes(x.id);
  return `<div class="grow" style="margin-top:10px;text-align:left"><b style="font-size:.95rem">${x.done?"✅ ":""}${G.t}</b><div class="bar" style="margin:5px 0"><i data-to="${b}" style="width:${a}%;transition:width .9s ease"></i></div><small>${x.done?G.n:p}/${G.n}${G.k=="min"?" minuti":""} · ${b}%${now?" · <b>+1 punto per il badge del mese 📆</b>":x.done?" · punto già preso":b>a?` · <b>+${b-a}%</b>`:""}</small></div>`}).join("");
 const k=monKey(),wait=D.g.filter(x=>x.done&&!x.claimed).length;
 return `<div class="card" id="grec"><b>🎯 Obiettivi di oggi</b>${rows}<small style="display:block;margin-top:10px">📆 Badge del mese: <b>${Math.min(monCount(k),MON_GOAL)}/${MON_GOAL}</b> punti</small>${wait?`<small style="display:block">🎁 ${wait==1?"Hai un premio":"Hai "+wait+" premi"} da ritirare in 🎯 Missioni</small>`:""}</div>`}
function goalsAnim(){setTimeout(()=>document.querySelectorAll("#grec [data-to]").forEach(i=>i.style.width=i.dataset.to+"%"),500)}
function goalsScreen(back,mon){
 const D=daily(),days=heroDays(),now=new Date(),m=mon||new Date(now.getFullYear(),now.getMonth(),1);
 const first=(m.getDay()+6)%7,len=new Date(m.getFullYear(),m.getMonth()+1,0).getDate(),MN=["gennaio","febbraio","marzo","aprile","maggio","giugno","luglio","agosto","settembre","ottobre","novembre","dicembre"];
 let cells="";for(let i=0;i<first;i++)cells+="<div></div>";
 for(let d=1;d<=len;d++){const key=m.getFullYear()+"-"+String(m.getMonth()+1).padStart(2,"0")+"-"+String(d).padStart(2,"0"),n=days[key],sv=(S.seen||{})[key],isT=key==todayKey();
  cells+=`<div style="text-align:center;padding:5px 0;border-radius:10px;${n?"background:#ffe9d1;font-weight:800":""}${isT?";outline:2px solid var(--pri)":""}">${d}${n?"<br><small>🔥</small>":""}</div>`}
 const total=Object.values(days).filter(Boolean).length,inv=S.inv;
 openOv(`<h2>🎯 Missioni di oggi</h2><small>Ogni missione completata vale 1 punto per il badge del mese 📆 (${typeof monCount=="function"?monCount(monKey()):0}/${typeof MON_GOAL!="undefined"?MON_GOAL:30}).</small>
 ${D.g.map((x,i)=>{const G=GOALS.find(q=>q.id==x.id),R=REW[x.r],p=Math.min(D.p[G.k]||0,G.n);return `<div class="card"><b>${G.t}</b><div class="bar" style="margin:6px 0"><i style="width:${p/G.n*100}%"></i></div><small>${p}/${G.n}${G.k=="min"?" minuti":""} · Premio: ${R.e} ${R.n}</small>${G.k=="rev"&&!x.done?`<button class="btn ghost" data-rev="1">❓ Rispondi alle domande a sorpresa</button>`:""}${x.claimed?`<div class="center">✅ Ritirato</div>`:x.done?`<button class="btn green" data-claim="${i}">🎁 Ritira ${R.e} ${R.n}</button>`:""}</div>`}).join("")}
 <button class="btn ghost" id="mdl">🏅 Medagliere</button><div class="card"><b>🎒 I tuoi premi</b><br>${Object.keys(REW).map(k=>`<span title="${REW[k].d}" style="margin-right:10px">${REW[k].e} ${REW[k].n}: <b>${inv[k]||0}</b></span>`).join("<br>")}<p style="font-size:.85rem;margin:6px 0 0">Li usi con i pulsanti in alto durante una lezione.</p></div>
 <div class="card"><b>📅 Calendario</b> — 🔥 giorni in cui ${S.nome} ha completato almeno una lezione<br>🔥 Serie attuale: <b>${streak()}</b> ${streak()==1?"giorno":"giorni"}${todayOk()?" (oggi ✅)":lastChance()?" — ⚠️ fai una lezione oggi o la serie finisce":" — oggi manca ancora una lezione"}<br>Bonus: ${bonusHTML()} <small>(${streakState().bonus}/3)</small><br><small>Ogni giorno senza lezioni usa un bonus 🛡️; senza bonus, o con due giorni di fila saltati, la serie finisce. 5 giorni di fila con lezioni ricaricano un bonus (massimo 3).</small><br>Record: <b>${Math.max(S.best||0,streak())}</b> · Giorni con lezioni: <b>${total}</b>
 <div style="display:flex;justify-content:space-between;align-items:center;margin:8px 0"><button class="chip" id="pm">◀</button><b>${MN[m.getMonth()]} ${m.getFullYear()}</b><button class="chip" id="nm">▶</button></div>
 <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:3px;font-size:.85rem"><b style="text-align:center">L</b><b style="text-align:center">M</b><b style="text-align:center">M</b><b style="text-align:center">G</b><b style="text-align:center">V</b><b style="text-align:center">S</b><b style="text-align:center">D</b>${cells}</div></div>
 <button class="btn" id="ax">Chiudi</button>`);
 $("#ax").onclick=()=>{closeOv();if(back)back()};$("#mdl").onclick=()=>medalScreen(()=>goalsScreen(back,m));
 $("#pm").onclick=()=>goalsScreen(back,new Date(m.getFullYear(),m.getMonth()-1,1));$("#nm").onclick=()=>goalsScreen(back,new Date(m.getFullYear(),m.getMonth()+1,1));
 document.querySelectorAll("[data-rev]").forEach(b=>b.onclick=()=>revQuiz(back));document.querySelectorAll("[data-claim]").forEach(b=>b.onclick=()=>{const x=D.g[+b.dataset.claim];x.claimed=true;S.inv[x.r]=(S.inv[x.r]||0)+1;save();toast(REW[x.r].e+" "+REW[x.r].n+" aggiunto ai tuoi premi!");goalsScreen(back,m)})}
function pwHTML(){const i=S.inv||{},a=[];
 if(run.x2)a.push(`<span class="chip" style="background:#fff3c4">✖️2 attivo</span>`);else if(i.x2>0)a.push(`<button class="chip" data-pw="x2">✖️2 ×${i.x2}</button>`);
 if(i.life>0&&run.hearts<5)a.push(`<button class="chip" data-pw="life">❤️+ ×${i.life}</button>`);
 if(i.skip>0)a.push(`<button class="chip" data-pw="skip">⏭️ salta ×${i.skip}</button>`);
 return a.length?`<div style="display:flex;gap:6px;margin:4px 0;flex-wrap:wrap">${a.join("")}</div>`:""}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-pw]");if(!b||typeof run=="undefined"||!run)return;const k=b.dataset.pw;S.inv=S.inv||{};
 if(!(S.inv[k]>0))return;
 if(k=="x2"){run.x2=true;S.inv.x2--;save();b.outerHTML=`<span class="chip" style="background:#fff3c4">✖️2 attivo</span>`;toast("✖️2 attivo: punti doppi per questa lezione!")}
 else if(k=="life"){if(run.hearts>=5)return;run.hearts++;S.inv.life--;save();const h=$("#hh");if(h)h.textContent="❤️".repeat(run.hearts);if(S.inv.life<=0||run.hearts>=5)b.remove();toast("❤️ Vita recuperata!")}
 else if(k=="skip"){const nx=$("#nx");if(nx&&nx.style.display!="none"){toast("Puoi saltare solo prima di rispondere");return}S.inv.skip--;run.done++;run.skipped=(run.skipped||0)+1;save();toast("⏭️ Domanda saltata");nextItem()}});
