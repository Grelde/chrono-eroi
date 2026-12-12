// ===== Titoli, imprese e amici (regole utente 12/12) =====
// Titolo per ala: sale superate in ordine (tutti gli esami della sala passati e media delle sue lezioni >=80%):
// 1 Neofita, 2 Principiante, 3 Studioso, 4 Esperto, 5 Maestro; tutte e 5 le sale al 100% = Gran Maestro.
const TITLES=["","Neofita","Principiante","Studioso","Esperto","Maestro","Gran Maestro"];
function wingRooms(w){const R={};wingNpcs(w).forEach(n=>{const m=(n.rm0||n.room).match(/(\d+)$/),r=m?+m[1]:1;(R[r]=R[r]||[]).push(n)});return R}
function roomAvg(L){let sum=0,c=0;L.forEach(n=>n.lessons.forEach((l,i)=>{c++;sum+=S.les[n.id+i]?(S.pct[n.id+i]||0):0}));return c?sum/c:0}
function roomPassed(L,full){if(!L||!L.every(n=>S.exam[n.id]>=EX_PASS))return false;const a=roomAvg(L);return full?a>=100:a>=80}
function wingTitle(w){S.exam=S.exam||{};S.pct=S.pct||{};const R=wingRooms(w);let k=0;
 for(let r=1;r<=5;r++){if(roomPassed(R[r]))k=r;else break}
 if(k==5&&[1,2,3,4,5].every(r=>roomPassed(R[r],true)))k=6;return k}
const titleTxt=(w,k)=>TITLES[k]+" in "+WINGS[w].n;
function titleHint(w){const k=wingTitle(w),R=wingRooms(w);if(k==6)return"Hai il titolo più alto!";
 if(k==5)return"Porta tutte le lezioni delle 5 sale al 100% per diventare Gran Maestro.";
 const L=R[k+1]||[],ex=L.filter(n=>S.exam[n.id]>=EX_PASS).length;
 return `Per diventare ${TITLES[k+1]}: sala ${k+1}, esami ${ex}/${L.length}, media ${Math.round(roomAvg(L))}% (serve l'80%).`}
// riassunto pubblico dell'eroe attuale (lo vedono gli amici)
function pubOf(){const t={};Object.keys(WINGS).forEach(w=>{const k=wingTitle(w);if(k)t[w]=k});
 return{nome:S.nome,lv:level(),xp:S.xp,streak:streak(),best:Math.max(S.best||0,streak()),titles:t,badges:Object.assign({},S.badges||{}),
  months:Object.keys(S.mbad||{}).filter(k=>S.mbad[k]).length,lessons:Object.keys(S.les||{}).length,exams:Object.keys(S.exam||{}).filter(k=>S.exam[k]>=EX_PASS).length}}
// ----- Imprese (achievement): nascono dall'attività dell'eroe, si vedono nel proprio profilo e dagli amici -----
function achCheck(silent){if(!S.nome)return;if(typeof badgeSync=="function")badgeSync();S.achK=S.achK||{};S.exam=S.exam||{};const out=[];
 const add=(k,t)=>{if(S.achK[k])return;S.achK[k]=1;if(!silent)out.push(t)};
 const today=todayKey(),D=heroDays();
 if((D[today]||0)>10)add("l10:"+today,"oggi ha fatto più di 10 lezioni! 📚");
 if(S.daily&&S.daily.d==today&&(S.daily.p.xp||0)>=1000)add("x1000:"+today,"oggi ha guadagnato 1000 XP! ⭐");
 Object.keys(WINGS).forEach(w=>{const k=wingTitle(w);for(let j=1;j<=k;j++)add("tit:"+w+j,(S.sex=="f"?"è diventata ":"è diventato ")+titleTxt(w,j)+"! 🎓");
  const b=(S.badges||{})[w]||0;for(let j=1;j<=b;j++)add("bad:"+w+j,"ha vinto la medaglia "+["","di bronzo","d'argento","d'oro"][j]+" dell'ala "+WINGS[w].n+"! 🏅")});
 Object.keys(S.mbad||{}).forEach(m=>{if(S.mbad[m])add("mon:"+m,"ha ottenuto il badge di "+monName(m)+" per la costanza! 📆")});
 const best=Math.max(S.best||0,streak());[7,30,100,365].forEach(x=>{if(best>=x)add("str"+x,"ha una serie di "+x+" giorni di fila! 🔥")});
 for(let k=10;k<=level();k+=10)add("lv"+k,"ha raggiunto il livello "+k+"! 🚀");
 Object.keys(S.exam).forEach(id=>{if(S.exam[id]>=EX_PASS){const n=NPCS.find(x=>x.id==id);if(n)add("ex:"+id,"ha superato l'esame finale di "+n.name+"! 🎓")}});
 const pv=JSON.stringify(S.pub);S.pub=pubOf();const chg=pv!=JSON.stringify(S.pub);
 if(out.length){S.ach=S.ach||[];out.forEach(t=>S.ach.unshift({t:Date.now(),txt:t}));S.ach=S.ach.slice(0,60);
  out.forEach((t,i)=>setTimeout(()=>toast("🏆 "+S.nome+" "+t),3500+i*2500));feedPush(out)}
 if(out.length||chg||silent)save()}
let achBusy=false;function achTick(){if(achBusy||!S.nome)return;achBusy=true;try{if(!S.achInit){achCheck(true);S.achInit=1;save()}else achCheck()}finally{achBusy=false}}
// ----- Online: nome pubblico, chi segui, progressi e imprese degli amici -----
const NICKK="chrono_nick";let myNick=null;try{myNick=localStorage.getItem(NICKK)}catch(e){}
const setNick=n=>{myNick=n;try{n?localStorage.setItem(NICKK,n):localStorage.removeItem(NICKK)}catch(e){}};
async function feedPush(list){if(!cloudOn()||!sess||!myNick)return;
 try{await sbFetch("/rest/v1/feed",{method:"POST",headers:{Prefer:"return=minimal"},body:JSON.stringify(list.map(t=>({user_id:sess.uid,hero:S.nome,txt:t})))})}catch(e){}}
let statT=0;
function statsPush(){if(!cloudOn()||!sess||!myNick)return;clearTimeout(statT);statT=setTimeout(async()=>{
 const heroes=Object.values(ALL.chars).filter(c=>c.nome&&c.pub).map(c=>c._id==S._id?S.pub:c.pub);
 try{await sbFetch("/rest/v1/public_stats?on_conflict=user_id",{method:"POST",headers:{Prefer:"resolution=merge-duplicates,return=minimal"},body:JSON.stringify({user_id:sess.uid,data:{nick:myNick,heroes},updated_at:new Date().toISOString()})})}catch(e){}},2500)}
async function sbJson(path){const r=await sbFetch(path);if(!r.ok)throw new Error("rete "+r.status);return r.json()}
async function loadNick(){const j=await sbJson("/rest/v1/profiles?select=nick&user_id=eq."+sess.uid);setNick(j[0]?j[0].nick:null);return myNick}
const hEsc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fAgo=t=>{const m=Math.round((Date.now()-new Date(t))/60000);return m<1?"adesso":m<60?m+" min fa":m<1440?Math.round(m/60)+" h fa":Math.round(m/1440)+" g fa"};
function myAchHTML(){const A=(S.ach||[]).slice(0,8);return `<div class="card"><b>🏆 Le imprese di ${hEsc(S.nome)}</b>${A.length?A.map(a=>`<div style="margin-top:6px">${hEsc(S.nome)} ${hEsc(a.txt)} <small style="color:var(--mut)">· ${fAgo(a.t)}</small></div>`).join(""):`<br><small>Ancora nessuna: lezioni, esami, titoli e medaglie diventano imprese che i tuoi amici vedono.</small>`}</div>`}
function heroCard(h){const t=Object.keys(h.titles||{}).map(w=>WINGS[w]?`🎓 ${titleTxt(w,h.titles[w])}`:"").filter(Boolean),b=Object.keys(h.badges||{}).filter(w=>h.badges[w]&&WINGS[w]).map(w=>`🏅 ${WINGS[w].n} ${TIERS[h.badges[w]].n.toLowerCase()}`);
 return `<div style="margin-top:6px;padding:8px;border-radius:10px;background:#f7f4ff"><b>${hEsc(h.nome)}</b> · Liv. ${h.lv} · ⭐ ${h.xp} · 🔥 ${h.streak}<br><small>Lezioni ${h.lessons} · esami ${h.exams} · badge del mese ${h.months}</small>${t.length||b.length?`<br><small>${t.concat(b).join(" · ")}</small>`:""}</div>`}
async function friendsScreen(back){const close=()=>{closeOv();if(back)back()};
 const head=`<div class="top"><button class="chip" id="fb0">←</button><b>👥 Amici</b><span></span></div>`;
 if(!cloudOn()||!sess){openOv(head+`<div class="card">Per avere amici serve un account: così gli altri giocatori possono trovarti.</div>${myAchHTML()}<button class="btn green" id="fac">👤 Accedi o crea un account</button><button class="btn ghost" id="fcl">Chiudi</button>`);
  $("#fb0").onclick=$("#fcl").onclick=close;$("#fac").onclick=()=>accountScreen(()=>friendsScreen(back));return}
 openOv(head+`<div class="card center">Carico gli amici…</div>`);$("#fb0").onclick=close;
 try{if(!myNick)await loadNick()}catch(e){openOv(head+`<div class="card">Non riesco a collegarmi. Controlla la connessione e riprova.</div><button class="btn" id="fcl">Chiudi</button>`);$("#fb0").onclick=$("#fcl").onclick=close;return}
 if(!myNick)return nickScreen(back);
 let fol=[],fan=[],prof={},stats={},feed=[],mine=[],RX=[];
 try{const F=await sbJson("/rest/v1/follows?select=follower,followee&or=(follower.eq."+sess.uid+",followee.eq."+sess.uid+")");
  fol=F.filter(x=>x.follower==sess.uid).map(x=>x.followee);fan=F.filter(x=>x.followee==sess.uid).map(x=>x.follower);
  const ids=[...new Set(fol.concat(fan))];
  if(ids.length){(await sbJson("/rest/v1/profiles?select=user_id,nick&user_id=in.("+ids.join(",")+")")).forEach(p=>prof[p.user_id]=p.nick);
   const mu=ids.filter(id=>fol.includes(id)&&fan.includes(id));
   if(mu.length){(await sbJson("/rest/v1/public_stats?select=user_id,data&user_id=in.("+mu.join(",")+")")).forEach(s=>stats[s.user_id]=s.data);
}
   feed=await sbJson("/rest/v1/feed?select=id,user_id,hero,txt,created_at&user_id=in.("+mu.concat([sess.uid]).join(",")+")&order=created_at.desc&limit=60")}
  else feed=await sbJson("/rest/v1/feed?select=id,user_id,hero,txt,created_at&user_id=eq."+sess.uid+"&order=created_at.desc&limit=20");
  mine=feed.filter(f=>f.user_id==sess.uid).slice(0,15);feed=feed.filter(f=>f.user_id!=sess.uid).slice(0,40);
  const fids=feed.concat(mine).map(f=>f.id);if(fids.length)try{RX=await sbJson("/rest/v1/reactions?select=feed_id,user_id,emoji&feed_id=in.("+fids.join(",")+")")}catch(e){RX=[]}}
 catch(e){openOv(head+`<div class="card">Non riesco a leggere gli amici (${hEsc(e.message)}). Se l'errore continua, il database non ha ancora le tabelle degli amici.</div><button class="btn" id="fcl">Chiudi</button>`);$("#fb0").onclick=$("#fcl").onclick=close;return}
 const mutual=fol.filter(id=>fan.includes(id)),pend=fol.filter(id=>!fan.includes(id)),fans=fan.filter(id=>!fol.includes(id)),nk=id=>hEsc(prof[id]||"giocatore");
 openOv(head+`<div class="card">Il tuo nome da giocatore: <b>${hEsc(myNick)}</b><br><small>Segui altri giocatori. Quando vi seguite a vicenda diventate amici e vedete progressi, titoli e imprese l'uno dell'altro.</small></div>
 <div class="card"><b>🔎 Cerca un giocatore</b><div style="display:flex;gap:6px;margin-top:6px"><input id="fq" placeholder="nome da giocatore" style="flex:1;padding:10px;border:2px solid #e3dccf;border-radius:12px;font-size:1rem"><button class="chip" id="fgo">Cerca</button></div><div id="fres"></div></div>
 ${fans.length?`<div class="card"><b>🙋 Ti seguono</b>${fans.map(id=>`<div style="display:flex;align-items:center;gap:6px;margin-top:6px"><span style="flex:1">${nk(id)}</span><button class="chip" data-fo="${id}">➕ Segui anche tu</button></div>`).join("")}</div>`:""}
 <h3>🤝 Amici (${mutual.length})</h3>${mutual.length?mutual.map(id=>{const d=stats[id];return `<div class="card"><div style="display:flex;align-items:center"><b style="flex:1">👤 ${nk(id)}</b><button class="chip" data-un="${id}">Non seguire più</button></div>${d&&d.heroes&&d.heroes.length?d.heroes.map(heroCard).join(""):`<small>Nessun progresso pubblicato per ora.</small>`}</div>`}).join(""):`<div class="card"><small>Nessun amico ancora: cerca un giocatore e seguilo. Diventate amici quando ti segue anche lui.</small></div>`}
 ${pend.length?`<div class="card"><b>⏳ Segui, in attesa che ti seguano</b>${pend.map(id=>`<div style="display:flex;align-items:center;gap:6px;margin-top:6px"><span style="flex:1">${nk(id)}</span><button class="chip" data-un="${id}">Annulla</button></div>`).join("")}</div>`:""}
 <h3>📣 Imprese degli amici</h3>${feed.length?`<div class="card">${feed.map(f=>`<div style="margin:4px 0 12px">🏆 <b>${hEsc(f.hero)}</b> <small>(${nk(f.user_id)})</small> ${hEsc(f.txt)} <small style="color:var(--mut)">· ${fAgo(f.created_at)}</small><div id="rx${f.id}">${rxBar(f,RX,true,nk)}</div></div>`).join("")}</div>`:`<div class="card"><small>Qui compariranno le imprese dei tuoi amici.</small></div>`}
 ${mine.length?`<div class="card"><b>🏆 Le tue imprese</b>${mine.map(f=>`<div style="margin:6px 0"><b>${hEsc(f.hero)}</b> ${hEsc(f.txt)} <small style="color:var(--mut)">· ${fAgo(f.created_at)}</small><div>${rxBar(f,RX,false,nk)}</div></div>`).join("")}</div>`:myAchHTML()}<button class="btn ghost" id="fnk">✏️ Cambia nome da giocatore</button><button class="btn" id="fcl">Chiudi</button>`);
 $("#fb0").onclick=$("#fcl").onclick=close;$("#fnk").onclick=()=>nickScreen(back,true);
 const act=async(id,del)=>{try{await sbFetch(del?`/rest/v1/follows?follower=eq.${sess.uid}&followee=eq.${id}`:"/rest/v1/follows",del?{method:"DELETE"}:{method:"POST",headers:{Prefer:"resolution=ignore-duplicates,return=minimal"},body:JSON.stringify({follower:sess.uid,followee:id})});statsPush()}catch(e){}friendsScreen(back)};
 document.querySelectorAll("[data-rx]").forEach(b=>b.onclick=()=>rxToggle(b,RX,nk));
 const bind=()=>{document.querySelectorAll("[data-fo]").forEach(b=>b.onclick=()=>act(b.dataset.fo));document.querySelectorAll("[data-un]").forEach(b=>b.onclick=()=>act(b.dataset.un,true))};bind();
 const search=async()=>{const q=$("#fq").value.trim().replace(/[^A-Za-z0-9_.-]/g,"");if(q.length<2){$("#fres").innerHTML="<small>Scrivi almeno 2 lettere.</small>";return}
  try{const R=(await sbJson("/rest/v1/profiles?select=user_id,nick&nick=ilike.*"+encodeURIComponent(q)+"*&limit=10")).filter(p=>p.user_id!=sess.uid);
   $("#fres").innerHTML=R.length?R.map(p=>`<div style="display:flex;align-items:center;gap:6px;margin-top:6px"><span style="flex:1">${hEsc(p.nick)}</span>${fol.includes(p.user_id)?`<small>${fan.includes(p.user_id)?"🤝 amico":"⏳ già seguito"}</small>`:`<button class="chip" data-fo="${p.user_id}">➕ Segui</button>`}</div>`).join(""):"<small>Nessun giocatore trovato.</small>";bind()}
  catch(e){$("#fres").innerHTML="<small>Ricerca non riuscita. Riprova.</small>"}};
 $("#fgo").onclick=search;$("#fq").onkeydown=e=>{if(e.key=="Enter")search()}}
function nickScreen(back,change){openOv(`<h2>👥 Il tuo nome da giocatore</h2><div class="card">${change?"Scegli il nuovo nome.":"Per trovare amici scegli un nome pubblico: gli altri giocatori ti cercheranno così."}<br><small>Da 3 a 20 caratteri: lettere, numeri, punto, trattino, trattino basso. Non usare il tuo nome e cognome veri.</small>
 <input id="nk" maxlength="20" value="${hEsc(change?myNick:"")}" style="display:block;width:100%;box-sizing:border-box;padding:12px;margin-top:8px;border:2px solid #e3dccf;border-radius:12px;font-size:1rem"></div><div id="nfb"></div><button class="btn green" id="nok">Salva</button><button class="btn ghost" id="nx">Non ora</button>`);
 $("#nx").onclick=()=>{closeOv();if(back)back()};
 $("#nok").onclick=async()=>{const v=$("#nk").value.trim();if(!/^[A-Za-z0-9_.-]{3,20}$/.test(v)){$("#nfb").innerHTML=`<div class="fb bad">Da 3 a 20 caratteri: lettere, numeri, . - _</div>`;return}
  $("#nok").disabled=true;try{const r=await sbFetch(change?"/rest/v1/profiles?user_id=eq."+sess.uid:"/rest/v1/profiles",change?{method:"PATCH",headers:{Prefer:"return=minimal"},body:JSON.stringify({nick:v,updated_at:new Date().toISOString()})}:{method:"POST",headers:{Prefer:"return=minimal"},body:JSON.stringify({user_id:sess.uid,nick:v})});
   if(r.status==409){$("#nok").disabled=false;$("#nfb").innerHTML=`<div class="fb bad">Questo nome è già preso: provane un altro.</div>`;return}
   if(!r.ok)throw new Error(r.status);setNick(v);achTick();statsPush();friendsScreen(back)}
  catch(e){$("#nok").disabled=false;$("#nfb").innerHTML=`<div class="fb bad">Salvataggio non riuscito. Riprova.</div>`}}}
if(cloudOn()&&sess&&!myNick)setTimeout(()=>loadNick().then(()=>statsPush()).catch(()=>{}),3000);
// ----- Reazioni alle imprese degli amici (richiesta utente 12/12) -----
const REACTS=["👏","🎉","🔥","💪","😮"];
function rxBar(f,RX,can,nk){const R=RX.filter(r=>r.feed_id==f.id);
 const cnt=e=>R.filter(r=>r.emoji==e),who=e=>cnt(e).map(r=>r.user_id==sess.uid?"tu":nk(r.user_id)).join(", ");
 if(!can){const got=REACTS.filter(e=>cnt(e).length);return got.length?`<small>${got.map(e=>`<span title="${who(e)}" style="margin-right:8px">${e} ${cnt(e).length} <span style="color:var(--mut)">${who(e)}</span></span>`).join("")}</small>`:""}
 return `<div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:3px">${REACTS.map(e=>{const c=cnt(e),me=c.some(r=>r.user_id==sess.uid);
  return `<button class="chip" data-rx="${f.id}|${e}" title="${who(e)}" style="padding:2px 8px;font-size:.9rem;${me?"background:#ede4ff;outline:2px solid #7c3aed":"opacity:"+(c.length?1:.6)}">${e}${c.length?" "+c.length:""}</button>`}).join("")}</div>`}
async function rxToggle(b,RX,nk){if(b.disabled)return;const [id,e]=b.dataset.rx.split("|"),fid=+id,me=RX.findIndex(r=>r.feed_id==fid&&r.emoji==e&&r.user_id==sess.uid);
 b.disabled=true;let ok=false;
 try{const r=me>=0?await sbFetch(`/rest/v1/reactions?feed_id=eq.${fid}&user_id=eq.${sess.uid}&emoji=eq.${encodeURIComponent(e)}`,{method:"DELETE"}):await sbFetch("/rest/v1/reactions",{method:"POST",headers:{Prefer:"resolution=ignore-duplicates,return=minimal"},body:JSON.stringify({feed_id:fid,user_id:sess.uid,emoji:e})});ok=r.ok}catch(_){}
 if(!ok){b.disabled=false;toast("Reazione non riuscita. Riprova.");return}
 if(me>=0)RX.splice(me,1);else RX.push({feed_id:fid,user_id:sess.uid,emoji:e});
 const box=$("#rx"+fid);if(box){box.innerHTML=rxBar({id:fid},RX,true,nk);box.querySelectorAll("[data-rx]").forEach(x=>x.onclick=()=>rxToggle(x,RX,nk))}}
