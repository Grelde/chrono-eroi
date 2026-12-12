// ===== Esame finale di ogni livello (persona) =====
// Regole utente (11/12): dopo l'ultima lezione c'è un esame con domande prese da tutte le lezioni,
// senza spiegazione all'inizio o a metà. Si può fare solo con almeno l'80% in tutte le lezioni.
const EX_N=20,EX_PASS=80;
function examMissing(n){S.pct=S.pct||{};return n.lessons.map((l,i)=>({i,p:S.les[n.id+i]?S.pct[n.id+i]:null})).filter(x=>x.p==null||x.p<EX_PASS)}
function examOpen(n){return n.lessons.length>=2&&!examMissing(n).length}
function examCardHTML(n){if(!n.lessons||n.lessons.length<2)return"";S.exam=S.exam||{};const best=S.exam[n.id],miss=examMissing(n);
 const st=best!=null?`<br><small>Miglior risultato: <b>${best}%</b> ${best>=EX_PASS?"· 🎓 Superato":""}</small>`:"";
 if(!miss.length)return `<button class="opt" id="exm" style="background:#fff3c4;border-color:#e0b100"><b>🎓 Esame finale di ${n.name}</b><br><small>${EX_N} domande da tutte le ${n.lessons.length} lezioni, senza spiegazioni. Serve almeno l'${EX_PASS}% per superarlo.</small>${st}</button>`;
 const list=miss.slice(0,15).map(x=>x.i+1).join(", ");
 return `<div class="opt" style="opacity:.75;cursor:default"><b>🔒 Esame finale di ${n.name}</b><br><small>Si apre quando hai almeno l'${EX_PASS}% in tutte le lezioni. Da completare o migliorare: ${miss.length==n.lessons.length?"tutte le lezioni":"lezion"+(miss.length==1?"e ":"i ")+list}.</small>${st}</div>`}
function examPick(n){const out=[],seen=new Set(),add=(f,i)=>{if(f&&!seen.has(f[0])){seen.add(f[0]);out.push({f,i})}};
 const hardShare=n.tier==2?.4:n.tier==1?.3:0;
 shuffle(n.lessons.map((l,i)=>i)).forEach(i=>{const l=n.lessons[i],useH=l.h&&l.h.length&&Math.random()<hardShare;add(shuffle(useH?l.h:l.f)[0],i)});
 let guard=0;while(out.length<EX_N&&guard++<500){const i=Math.random()*n.lessons.length|0,l=n.lessons[i],useH=l.h&&l.h.length&&Math.random()<hardShare;add(shuffle(useH?l.h:l.f)[0],i)}
 return shuffle(out).slice(0,EX_N)}
let exam=null;
function examStart(n){if(!examOpen(n))return lessonList(n);TTS.stop();
 openOv(`<div class="npcrow">${portHTML(n.id)}<div class="bubble"><b>${n.name}</b><br>È il momento dell'esame finale, ${S.nome}! ${EX_N} domande su tutte le mie lezioni. Niente spiegazioni e niente aiuti: le risposte giuste le vedrai solo alla fine. Per superarlo serve almeno l'${EX_PASS}%.</div></div><button class="btn green" id="a">🎓 Comincia l'esame</button><button class="btn ghost" id="b">Non ancora</button>`);
 $("#a").onclick=()=>{exam={n,qs:examPick(n),k:0,ok:0,wrong:[]};examQ()};$("#b").onclick=()=>lessonList(n)}
function examQ(){const {n,qs,k}=exam;if(k>=qs.length)return examEnd();const {f}=qs[k],opts=shuffle([f[1],...shuffle(f[2]).slice(0,3)]);
 openOv(`<div class="top"><button class="chip" id="x">✕</button><div style="flex:1"><div class="bar"><i style="width:${k/qs.length*100}%"></i></div></div><span class="chip">🎓 ${k+1}/${qs.length}</span></div>
 <div class="npcrow">${portHTML(n.id)}<div class="bubble"><span class="tag" style="background:#fff3c4;color:#8a6200">🎓 Esame</span><span class="tag">Lezione ${qs[k].i+1}</span><br>${f[0]}</div></div>
 <div class="optlist">${opts.map((o,j)=>`<button class="opt" data-o="${j}">${o}</button>`).join("")}</div><div id="fb"></div><button class="btn" id="nx" style="display:none">Avanti</button>`);
 $("#x").onclick=()=>{if(confirm("Vuoi davvero abbandonare l'esame? Il risultato non verrà salvato.")){exam=null;lessonList(n)}};
 if(S.voice)TTS.say(f[0],null,n.f);
 document.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{if(b.disabled)return;document.querySelectorAll("[data-o]").forEach(x=>x.disabled=true);
  const ok=opts[+b.dataset.o]==f[1];b.classList.add(ok?"ok":"bad");if(typeof studyTick=="function")studyTick();if(ok)exam.ok++;else exam.wrong.push({q:f[0],a:opts[+b.dataset.o],c:f[1],i:qs[k].i});
  $("#fb").innerHTML=`<div class="fb ${ok?"ok":"bad"} pop">${ok?"✅ Giusto":"❌ Sbagliato"}</div>`;TTS.stop();
  const nx=$("#nx");nx.style.display="block";nx.textContent=k+1<qs.length?"Avanti":"Vedi il risultato";nx.onclick=()=>{exam.k++;examQ()}})}
function examEnd(){const {n,qs,ok,wrong}=exam,pct=Math.round(ok/qs.length*100),pass=pct>=EX_PASS;S.exam=S.exam||{};
 const firstPass=pass&&!(S.exam[n.id]>=EX_PASS);S.exam[n.id]=Math.max(S.exam[n.id]||0,pct);save();if(firstPass){addXP(50);if(typeof markDay=="function"&&!todayOk())markDay()}
 const nb=pass&&typeof badgeCheck=="function"?badgeCheck(n):"";
 openOv(`<div class="npcrow">${portHTML(n.id)}<div class="bubble"><b>${n.name}</b><br>${pass?`Complimenti, ${S.nome}! Hai superato l'esame finale.`:`Non ci siamo ancora, ${S.nome}. Ripassa le lezioni in cui hai sbagliato e riprova.`}</div></div>
 <div class="center big pop">${pass?"🎓":"📚"}</div>${nb}<div class="card center">Risultato: <b>${pct}%</b> (${ok} su ${qs.length})<div class="bar" style="margin:6px 0"><i style="width:${pct}%"></i></div>${pass?(firstPass?"Esame superato! <b>+50 XP</b>":"Esame superato!"):`Serve almeno l'${EX_PASS}%.`}</div>
 ${wrong.length?`<div class="card"><b>📝 Le risposte sbagliate</b>${wrong.map(w=>`<div style="margin-top:8px;font-size:.92rem"><b>${w.q}</b><br>❌ ${w.a}<br>✅ ${w.c} <small>(lezione ${w.i+1})</small></div>`).join("")}</div>`:""}
 ${pass?"":`<button class="btn green" id="r">🔁 Riprova l'esame</button>`}<button class="btn ghost" id="b">Elenco lezioni</button><button class="btn ghost" id="c">Torna al museo</button>`);
 if(S.voice)TTS.say(pass?"Esame superato! Complimenti.":"Esame non superato. Ripassa e riprova.",null,n.f);
 exam=null;if($("#r"))$("#r").onclick=()=>examStart(n);$("#b").onclick=()=>lessonList(n);$("#c").onclick=closeOv}
