// ===== Badge delle ali (regola utente 11/12) =====
// Un'ala si passa superando l'esame finale di tutti i suoi livelli. Il badge dipende dalla media delle
// percentuali di risposte giuste di tutte le lezioni dell'ala: bronzo 80-89, argento 90-99, oro 100.
const WINGS={preistoria:{n:"Preistoria",bg:["#c9a27a","#7a5533"]},egitto:{n:"Antico Egitto",bg:["#f3d79a","#c58f2c"]},roma:{n:"Antica Roma",bg:["#d9634f","#8c2a1e"]},sumeri:{n:"Sumeri",bg:["#7fb2e8","#1e3a8a"]},cina:{n:"Cina antica",bg:["#f2b8a8","#991b1b"]},han:{n:"Cina Qin e Han",bg:["#a8c0e0","#1f3a5f"]},indo:{n:"Civiltà dell'Indo",bg:["#f2c48d","#b45309"]},vedica:{n:"India: Veda e Buddha",bg:["#f6c08a","#c2410c"]},maurya:{n:"India: Maurya e regni del sud",bg:["#9db4e8","#1e3a8a"]},hindukush:{n:"Hindu Kush",bg:["#9ec5e8","#1d4e89"]},babilonesi:{n:"Babilonesi",bg:["#93b4f5","#1d4ed8"]},micenei:{n:"Minoici e Micenei",bg:["#f5a3b5","#be123c"]},fenici:{n:"Fenici",bg:["#d8b4fe","#7e22ce"]},etruschi:{n:"Etruschi",bg:["#f4b183","#a0522d"]},persia:{n:"Persiani",bg:["#f2d48a","#8a5a12"]},assiri:{n:"Assiri",bg:["#7fd1c3","#0f5f56"]}};
const TIERS=[null,{k:"bronzo",n:"Bronzo",c:["#f0b37e","#b0703a","#7a4a22"]},{k:"argento",n:"Argento",c:["#f4f6f8","#b8c0c8","#7d8791"]},{k:"oro",n:"Oro",c:["#fff2a8","#f2c230","#a87b0a"]}];
const wingOf=n=>{const r=(n.rm0||n.room||"").replace(/\d+$/,"");return WINGS[r]?r:null};
const wingNpcs=w=>NPCS.filter(n=>n.lessons&&n.lessons.length>1&&wingOf(n)==w);
function wingStat(w){S.pct=S.pct||{};S.exam=S.exam||{};const L=wingNpcs(w);let sum=0,cnt=0,done=0;
 L.forEach(n=>n.lessons.forEach((l,i)=>{cnt++;const p=S.les[n.id+i]?S.pct[n.id+i]:null;if(p!=null){sum+=p;done++}}));
 const ex=L.filter(n=>S.exam[n.id]>=EX_PASS).length;return{levels:L.length,ex,lessons:cnt,done,avg:cnt?Math.round(sum/cnt*10)/10:0}}
const tierOf=p=>p>=100?3:p>=90?2:p>=80?1:0;
function wingTier(w){const s=wingStat(w);return s.levels&&s.ex==s.levels?tierOf(s.avg):0}
function emblem(w){ // disegni a tema per ogni periodo
 if(w=="egitto")return `<circle cx="60" cy="44" r="9" fill="#fff6c9" stroke="#8a5a00" stroke-width="2"/><path d="M28 82 L50 50 L72 82Z" fill="#e7b75a" stroke="#6b4300" stroke-width="2.5"/><path d="M50 50 L58 82 L72 82Z" fill="#b9862f"/><path d="M58 82 L74 58 L92 82Z" fill="#e7b75a" stroke="#6b4300" stroke-width="2.5"/><path d="M74 58 L80 82 L92 82Z" fill="#b9862f"/><path d="M22 84 Q60 90 98 84" stroke="#2f7fb3" stroke-width="3" fill="none"/>`;
 if(w=="indo"||w=="vedica"||w=="maurya"||w=="hindukush")return `<g stroke="#5a2a0a" stroke-width="2"><circle cx="60" cy="62" r="24" fill="#f59e0b"/><g fill="#c2410c"><path d="M60 40 L66 58 L60 64 L54 58Z"/><path d="M60 84 L66 66 L60 60 L54 66Z"/><path d="M38 62 L56 56 L62 62 L56 68Z"/><path d="M82 62 L64 56 L58 62 L64 68Z"/></g><circle cx="60" cy="62" r="5" fill="#fde68a"/></g>`;
 if(w=="persia")return `<path d="M36 78 h48 v-8 h-48Z" fill="#8a5a12"/><path d="M38 70 l4 -30 l9 14 l9 -22 l9 22 l9 -14 l4 30Z" fill="#facc15" stroke="#5a3a0a" stroke-width="2"/><circle cx="60" cy="32" r="4" fill="#1e3a8a"/>`;
 if(w=="etruschi")return `<path d="M44 30 h32 l-4 10 q14 10 10 30 q-4 16 -22 18 q-18 -2 -22 -18 q-4 -20 10 -30Z" fill="#c2622d" stroke="#3a1a0a" stroke-width="2"/><path d="M40 58 h40" stroke="#1f1a17" stroke-width="5"/><path d="M48 50 l6 -6 l6 6 l6 -6 l6 6" fill="none" stroke="#1f1a17" stroke-width="2"/>`;
 if(w=="fenici")return `<path d="M22 72 h76 l-10 14 h-56Z" fill="#7e22ce" stroke="#3b0764" stroke-width="2"/><path d="M58 70 V30" stroke="#3b0764" stroke-width="3"/><path d="M60 32 q22 14 0 34Z" fill="#f5f5f4" stroke="#3b0764" stroke-width="2"/><path d="M56 36 q-18 12 0 28Z" fill="#e9d5ff" stroke="#3b0764" stroke-width="2"/>`;
 if(w=="micenei")return `<path d="M24 84 h72 v-10 h-72Z" fill="#be123c" stroke="#5f0a1f" stroke-width="2"/><path d="M30 74 V40 q0 -8 8 -4 q8 6 8 20 V62 h28 V56 q0 -14 8 -20 q8 -4 8 4 V74Z" fill="#f5f5f4" stroke="#5f0a1f" stroke-width="2"/><circle cx="60" cy="56" r="5" fill="#facc15"/>`;
 if(w=="babilonesi")return `<path d="M30 86 V44 h60 V86Z" fill="#1d4ed8" stroke="#0b1f5c" stroke-width="2"/><path d="M48 86 V62 q12 -16 24 0 V86Z" fill="#0b1f5c"/><g fill="#facc15">${[36,48,60,72,84].map(x=>`<circle cx="${x}" cy="52" r="3"/>`).join("")}</g><path d="M34 74 l6 -4 l6 4 M74 74 l6 -4 l6 4" stroke="#facc15" stroke-width="2.5" fill="none"/>`;
 if(w=="han")return `<g fill="#c9a86a" stroke="#4a3a1a" stroke-width="2"><path d="M26 84 V60 h68 V84Z"/><path d="M22 60 L60 40 L98 60Z" fill="#1f3a5f"/><path d="M40 84 V68 h10 V84 M70 84 V68 h10 V84" fill="#7a5a2a"/></g>`;
 if(w=="cina")return `<g fill="#b45309" stroke="#5a2e0a" stroke-width="2"><path d="M34 52 h52 l-4 22 q-22 8 -44 0z"/><path d="M40 52 v-10 M80 52 v-10" stroke-width="5" stroke-linecap="round"/><path d="M42 74 l-4 12 M60 77 v12 M78 74 l4 12" stroke-width="5" stroke-linecap="round"/></g><path d="M44 62 q16 -8 32 0" fill="none" stroke="#fde68a" stroke-width="2.5"/>`; // calderone ding di bronzo
 if(w=="assiri")return `<g fill="#e6dac0" stroke="#5a4a2a" stroke-width="2"><path d="M28 84 V50 h8 v-6 h8 v6 h8 v-6 h8 v6 h8 v-6 h8 v6 h8 v-6 h8 v6 h4 V84Z"/></g><path d="M50 84 V66 q10 -12 20 0 V84Z" fill="#5b4a34"/><rect x="28" y="56" width="64" height="4" fill="#2f6f8f"/><g fill="#fff3d6"><path d="M38 30 q22 -14 44 0 q-22 6 -44 0z"/><circle cx="60" cy="31" r="4"/></g>`; // mura merlate e disco alato
 if(w=="sumeri")return `<path d="M30 84 H90 V74 H82 V64 H74 V54 H46 V64 H38 V74 H30Z" fill="#e2c48e" stroke="#6b4a1f" stroke-width="2"/><rect x="54" y="44" width="12" height="10" fill="#f0d9a8" stroke="#6b4a1f" stroke-width="1.5"/><path d="M60 84 V58" stroke="#6b4a1f" stroke-width="2"/><g fill="#fff3d6"><path d="M40 30 l6 3 -6 3z"/><path d="M48 26 l6 3 -6 3z"/><path d="M68 30 l6 3 -6 3z"/><path d="M58 22 l3 7 3 -7z"/></g>`; // ziggurat e cunei di scrittura
 if(w=="roma")return `<g fill="#3f8a3a" stroke="#1f4d1c" stroke-width="1">${[0,1,2,3,4,5].map(i=>{const a=(200-i*24)*Math.PI/180,x=60+33*Math.cos(a),y=66-33*Math.sin(a);return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="4" ry="8" transform="rotate(${(-i*24+20).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/><ellipse cx="${(120-x).toFixed(1)}" cy="${y.toFixed(1)}" rx="4" ry="8" transform="rotate(${(i*24-20).toFixed(0)} ${(120-x).toFixed(1)} ${y.toFixed(1)})"/>`}).join("")}</g><text x="60" y="70" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="14" fill="#fff3d6">SPQR</text>`;
 return `<g fill="#9b3b1f"><ellipse cx="60" cy="68" rx="15" ry="17"/><rect x="40" y="38" width="7" height="26" rx="3.5" transform="rotate(-18 43 52)"/><rect x="49" y="32" width="7" height="28" rx="3.5" transform="rotate(-6 52 46)"/><rect x="58" y="30" width="7" height="30" rx="3.5"/><rect x="67" y="34" width="7" height="28" rx="3.5" transform="rotate(8 70 48)"/><rect x="73" y="54" width="7" height="22" rx="3.5" transform="rotate(48 76 64)"/></g><g fill="#5a2a12"><circle cx="30" cy="36" r="2"/><circle cx="92" cy="40" r="2.5"/><circle cx="88" cy="86" r="2"/><circle cx="32" cy="84" r="2.5"/></g>`} // mano in negativo, come nelle grotte
function badgeSVG(w,t,size=110){const T=TIERS[t]||{c:["#ddd","#aaa","#777"]},W=WINGS[w],id="b"+w+t+(Math.random()*1e6|0),grey=!t;
 return `<svg viewBox="0 0 120 150" width="${size}" height="${size*1.25}" style="${grey?"filter:grayscale(1);opacity:.45":""}"><defs><radialGradient id="${id}m" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${T.c[0]}"/><stop offset=".6" stop-color="${T.c[1]}"/><stop offset="1" stop-color="${T.c[2]}"/></radialGradient><radialGradient id="${id}i" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="${W.bg[0]}"/><stop offset="1" stop-color="${W.bg[1]}"/></radialGradient></defs>
 <path d="M38 96 L28 148 L46 138 L56 150 L60 104Z" fill="#7c3aed"/><path d="M82 96 L92 148 L74 138 L64 150 L60 104Z" fill="#5b21b6"/>
 <circle cx="60" cy="62" r="52" fill="url(#${id}m)" stroke="${T.c[2]}" stroke-width="3"/><circle cx="60" cy="62" r="42" fill="url(#${id}i)" stroke="${T.c[2]}" stroke-width="2"/>
 <g transform="translate(0,-2)">${emblem(w)}</g></svg>`}
let badgeShown=null;
// da chiamare dopo un esame o una lezione: restituisce l'HTML del nuovo badge (o "")
function badgeCheck(n){const w=n&&wingOf(n);if(!w)return"";S.badges=S.badges||{};const t=wingTier(w),old=S.badges[w]||0;if(t<=old)return"";
 S.badges[w]=t;save();addXP([0,100,150,250][t]-[0,100,150,250][old]);const s=wingStat(w);
 return `<div class="card center pop" style="background:#f6f0ff">${badgeSVG(w,t,120)}<br><b>🏅 ${old?"Badge migliorato":"Nuovo badge"}: ${WINGS[w].n} · ${TIERS[t].n}</b><br><small>Hai superato tutti gli esami dell'ala con una media del ${s.avg}% nelle ${s.lessons} lezioni. +${[0,100,150,250][t]-[0,100,150,250][old]} XP</small>${t<3?`<br><small>${t==1?"Porta la media al 90% per l'argento.":"Porta tutte le lezioni al 100% per l'oro."}</small>`:""}</div>`}
function badgesCardHTML(){S.badges=S.badges||{};
 return `<div class="card"><b>🏅 I badge delle ali</b><br><small>Supera l'esame finale di tutti i livelli di un'ala. Il metallo dipende dalla media di risposte giuste di tutte le lezioni: bronzo 80-89%, argento 90-99%, oro 100%.</small>
 <div style="display:flex;justify-content:space-around;flex-wrap:wrap;margin-top:8px">${Object.keys(WINGS).filter(w=>wingNpcs(w).length).map(w=>{const t=S.badges[w]||0,s=wingStat(w);
 return `<div style="text-align:center;width:150px">${badgeSVG(w,t,80)}<br><b>${WINGS[w].n}</b><br><small>${t?TIERS[t].n:"Non ancora"} · esami ${s.ex}/${s.levels}<br>media ${s.avg}%</small></div>`}).join("")}</div></div>`}
// ===== Badge del mese (regola utente 12/12) =====
// Riconoscimento alla costanza: un solo badge per mese (senza metalli). Ogni missione giornaliera completata
// vale 1 punto (regola utente 12/12); con MON_GOAL punti nel mese arriva il badge. Per eroe: S.mpt["AAAA-MM"]=punti, S.mbad["AAAA-MM"]=1.
const MON_GOAL=30,MON_XP=100,MESI=["gennaio","febbraio","marzo","aprile","maggio","giugno","luglio","agosto","settembre","ottobre","novembre","dicembre"];
const monKey=(d=new Date())=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0");
const monName=k=>{const[y,m]=k.split("-");return MESI[+m-1]+" "+y};
const monCount=k=>(S.mpt||{})[k]||0;
function monthSVG(k,got,size=80){const id="m"+k+(got?1:0)+(Math.random()*1e6|0),m=+k.split("-")[1];
 return `<svg viewBox="0 0 120 150" width="${size}" height="${size*1.25}" style="${got?"":"filter:grayscale(1);opacity:.45"}"><defs><radialGradient id="${id}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#a5f3fc"/><stop offset=".6" stop-color="#22b8cf"/><stop offset="1" stop-color="#0e7490"/></radialGradient></defs>
 <path d="M38 96 L28 148 L46 138 L56 150 L60 104Z" fill="#f59e0b"/><path d="M82 96 L92 148 L74 138 L64 150 L60 104Z" fill="#d97706"/>
 <circle cx="60" cy="62" r="52" fill="url(#${id})" stroke="#0e7490" stroke-width="3"/><rect x="30" y="34" width="60" height="56" rx="8" fill="#fff" stroke="#0e7490" stroke-width="2.5"/><rect x="30" y="34" width="60" height="16" rx="8" fill="#e0533d"/><rect x="30" y="44" width="60" height="6" fill="#e0533d"/>
 <rect x="42" y="28" width="5" height="12" rx="2.5" fill="#555"/><rect x="73" y="28" width="5" height="12" rx="2.5" fill="#555"/>
 <text x="60" y="47" text-anchor="middle" font-size="10" font-weight="700" fill="#fff" font-family="sans-serif">${MESI[m-1].slice(0,3).toUpperCase()}</text><text x="60" y="80" text-anchor="middle" font-size="24" font-weight="800" fill="#333" font-family="sans-serif">${k.slice(2,4)}</text></svg>`}
// chiamata quando una missione giornaliera è completata: +1 punto nel mese; a MON_GOAL punti assegna il badge
function monthPoint(){const k=monKey();S.mpt=S.mpt||{};S.mbad=S.mbad||{};S.mpt[k]=(S.mpt[k]||0)+1;const c=S.mpt[k];
 if(c>=MON_GOAL&&!S.mbad[k]){S.mbad[k]=1;S.mnew=k;addXP(MON_XP);setTimeout(()=>toast("📆 Badge di "+monName(k)+" ottenuto! "+c+" missioni giornaliere completate questo mese. +"+MON_XP+" XP"),2400)}
 else if(!S.mbad[k])setTimeout(()=>toast("📆 +1 punto per il badge del mese: "+c+"/"+MON_GOAL),2400)}
// a fine lezione: mostra la card del badge del mese appena ottenuto (una volta)
function monthCheck(){const k=S.mnew;if(!k)return"";delete S.mnew;save();
 return `<div class="card center pop" style="background:#e6f7fb">${monthSVG(k,1,100)}<br><b>📆 Badge di ${monName(k)}!</b><br><small>Premio alla costanza: hai completato ${monCount(k)} missioni giornaliere questo mese. +${MON_XP} XP</small></div>`}
// ===== Medagliere =====
// assegna le medaglie già meritate ma non ancora registrate (es. medie migliorate senza un nuovo esame)
function badgeSync(){Object.keys(WINGS).forEach(w=>{const n=wingNpcs(w)[0];if(n&&wingTier(w)>((S.badges||{})[w]||0)){const t=wingTier(w);badgeCheck(n);toast("🏅 Medaglia "+TIERS[t].n.toLowerCase()+": "+WINGS[w].n+"!")}})}
// c'è qualcosa da rigiocare? lezioni fatte sotto il 100% o esami pronti
function canImprove(w){S.pct=S.pct||{};S.exam=S.exam||{};return wingNpcs(w).some(n=>(!(S.exam[n.id]>=EX_PASS)&&examOpen(n))||n.lessons.some((l,i)=>S.les[n.id+i]&&(S.pct[n.id+i]||0)<100))}
function medalScreen(back){delete S.mnew;badgeSync();S.badges=S.badges||{};S.mbad=S.mbad||{};const k=monKey(),c=monCount(k);
 const wings=Object.keys(WINGS).filter(w=>wingNpcs(w).length).map(w=>{const t=S.badges[w]||0,s=wingStat(w);
  const hint=t==3?"🏆 Massimo raggiunto!":s.ex<s.levels?`Supera ancora ${s.levels-s.ex} esami finali.`:t==0?"Porta la media all'80% per il bronzo.":t==1?"Porta la media al 90% per l'argento.":"Porta tutte le lezioni al 100% per l'oro.";
  return `<div class="card" style="display:flex;gap:10px;align-items:center">${badgeSVG(w,t,70)}<div style="flex:1"><b>${WINGS[w].n}</b> · ${t?TIERS[t].n:"non ancora"}<br><small>${typeof wingTitle=="function"?(wingTitle(w)?"🎓 <b>"+titleTxt(w,wingTitle(w))+"</b> · ":"")+titleHint(w)+"<br>":""}Esami ${s.ex}/${s.levels} · lezioni fatte ${s.done}/${s.lessons} · media ${s.avg}%</small><div class="bar" style="margin:4px 0"><i style="width:${s.avg}%"></i></div><small>${hint}</small>${t<3&&canImprove(w)?`<button class="btn ghost" data-rp="${w}" style="margin-top:6px">🔁 Rigioca per migliorare</button>`:""}</div></div>`}).join("");
 const past=Object.keys(S.mbad).filter(x=>x!=k&&S.mbad[x]).sort().reverse();
 openOv(`<div class="top"><button class="chip" id="mb">←</button><b>🏅 Medagliere di ${S.nome}</b><span></span></div>
 <div class="card"><small>Badge d'ala: supera l'esame finale di tutti i livelli dell'ala. Il metallo dipende dalla media di risposte giuste di tutte le lezioni: bronzo 80-89%, argento 90-99%, oro 100%. Rigiocando puoi migliorarlo.</small></div>${wings}
 <h3>📆 Badge del mese</h3><div class="card" style="display:flex;gap:10px;align-items:center">${monthSVG(k,S.mbad[k],70)}<div style="flex:1"><b>${monName(k)}</b> · ${S.mbad[k]?"ottenuto ✅":"in corso"}<br><small>Punti del mese: <b>${Math.min(c,MON_GOAL)}/${MON_GOAL}</b>${c>MON_GOAL?" (in tutto "+c+")":""}</small><div class="bar" style="margin:4px 0"><i style="width:${Math.min(100,c/MON_GOAL*100)}%"></i></div><small>Un riconoscimento alla costanza: ogni missione giornaliera 🎯 completata vale 1 punto. Con ${MON_GOAL} punti nello stesso mese ottieni il badge.</small></div></div>
 ${past.length?`<div class="card"><b>Mesi passati</b> · ${past.length} ${past.length==1?"badge":"badge"}<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:6px">${past.map(x=>`<div style="text-align:center;width:90px">${monthSVG(x,1,56)}<br><small>${monName(x)}<br>${monCount(x)} punti</small></div>`).join("")}</div></div>`:""}
 <button class="btn ghost" id="mfr">👥 Amici e imprese</button><button class="btn" id="mc">Chiudi</button>`);$("#mfr").onclick=()=>friendsScreen(()=>medalScreen(back));
 $("#mb").onclick=$("#mc").onclick=()=>{closeOv();if(back)back()};
 document.querySelectorAll("[data-rp]").forEach(b=>b.onclick=()=>replayScreen(b.dataset.rp,back))}
// lezioni dell'ala da migliorare: prima gli esami mancanti, poi le lezioni con la percentuale più bassa
function replayScreen(w,back){S.pct=S.pct||{};const L=wingNpcs(w),ex=L.filter(n=>!(S.exam[n.id]>=EX_PASS)&&examOpen(n)),ls=[];
 L.forEach(n=>n.lessons.forEach((l,i)=>{if(S.les[n.id+i]&&(S.pct[n.id+i]||0)<100)ls.push({n,i,l,p:S.pct[n.id+i]||0})}));ls.sort((a,b)=>a.p-b.p);
 openOv(`<div class="top"><button class="chip" id="rb">←</button><b>🔁 ${WINGS[w].n}: da migliorare</b><span></span></div>
 ${ex.length?`<h3>🎓 Esami pronti</h3>${ex.map(n=>`<button class="opt" data-ex="${n.id}"><b>🎓 Esame finale di ${n.name}</b><br><small>${n.sub||""}</small></button>`).join("")}`:""}
 <h3>📚 Lezioni sotto il 100%</h3>${ls.length?ls.slice(0,40).map(x=>`<button class="opt" data-n="${x.n.id}" data-i="${x.i}"><b>${x.p<EX_PASS?"🔴":x.p<90?"🟠":"🟡"} ${x.p}% · ${x.n.name}, lezione ${x.i+1}</b><br><small>${x.l.t}</small></button>`).join("")+(ls.length>40?`<div class="card center"><small>…e altre ${ls.length-40}</small></div>`:""):`<div class="card center">Tutte le lezioni fatte sono al 100%! 🌟</div>`}
 <button class="btn" id="rc">Torna al medagliere</button>`);
 $("#rb").onclick=$("#rc").onclick=()=>medalScreen(back);
 document.querySelectorAll("[data-ex]").forEach(b=>b.onclick=()=>examStart(NPCS.find(n=>n.id==b.dataset.ex)));
 document.querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>lessonIntro(NPCS.find(n=>n.id==b.dataset.n),+b.dataset.i))}
