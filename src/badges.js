// ===== Badge delle ali (regola utente 11/12) =====
// Un'ala si passa superando l'esame finale di tutti i suoi livelli. Il badge dipende dalla media delle
// percentuali di risposte giuste di tutte le lezioni dell'ala: bronzo 80-89, argento 90-99, oro 100.
const WINGS={preistoria:{n:"Preistoria",bg:["#c9a27a","#7a5533"]},egitto:{n:"Antico Egitto",bg:["#f3d79a","#c58f2c"]},roma:{n:"Antica Roma",bg:["#d9634f","#8c2a1e"]}};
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
// Conta le lezioni diverse superate (almeno l'80% di risposte giuste) nel mese, per eroe: S.mon["AAAA-MM"]={chiaveLezione:1}.
// Soglie: bronzo 15, argento 30, oro 50 lezioni. S.mbad["AAAA-MM"] = metallo ottenuto.
const MON_T=[0,15,30,50],MESI=["gennaio","febbraio","marzo","aprile","maggio","giugno","luglio","agosto","settembre","ottobre","novembre","dicembre"];
const monKey=(d=new Date())=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0");
const monName=k=>{const[y,m]=k.split("-");return MESI[+m-1]+" "+y};
const monCount=k=>Object.keys((S.mon||{})[k]||{}).length;
const monTier=c=>c>=MON_T[3]?3:c>=MON_T[2]?2:c>=MON_T[1]?1:0;
function monthSVG(k,t,size=80){const T=TIERS[t]||{c:["#ddd","#aaa","#777"]},id="m"+k+t+(Math.random()*1e6|0),m=+k.split("-")[1];
 return `<svg viewBox="0 0 120 150" width="${size}" height="${size*1.25}" style="${t?"":"filter:grayscale(1);opacity:.45"}"><defs><radialGradient id="${id}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${T.c[0]}"/><stop offset=".6" stop-color="${T.c[1]}"/><stop offset="1" stop-color="${T.c[2]}"/></radialGradient></defs>
 <path d="M38 96 L28 148 L46 138 L56 150 L60 104Z" fill="#0e7490"/><path d="M82 96 L92 148 L74 138 L64 150 L60 104Z" fill="#155e75"/>
 <circle cx="60" cy="62" r="52" fill="url(#${id})" stroke="${T.c[2]}" stroke-width="3"/><rect x="30" y="34" width="60" height="56" rx="8" fill="#fff" stroke="${T.c[2]}" stroke-width="2.5"/><rect x="30" y="34" width="60" height="16" rx="8" fill="#e0533d"/><rect x="30" y="44" width="60" height="6" fill="#e0533d"/>
 <rect x="42" y="28" width="5" height="12" rx="2.5" fill="#555"/><rect x="73" y="28" width="5" height="12" rx="2.5" fill="#555"/>
 <text x="60" y="47" text-anchor="middle" font-size="10" font-weight="700" fill="#fff" font-family="sans-serif">${MESI[m-1].slice(0,3).toUpperCase()}</text><text x="60" y="80" text-anchor="middle" font-size="24" font-weight="800" fill="#333" font-family="sans-serif">${k.slice(2,4)}</text></svg>`}
// da chiamare alla fine di una lezione: registra la lezione superata nel mese e restituisce l'HTML del badge nuovo (o "")
function monthCheck(n,i,pct){if(pct<EX_PASS)return"";const k=monKey();S.mon=S.mon||{};S.mbad=S.mbad||{};(S.mon[k]=S.mon[k]||{})[n.id+i]=1;
 const c=monCount(k),t=monTier(c),old=S.mbad[k]||0;save();
 if(t<=old)return c<MON_T[3]?`<div class="card center"><small>📆 Lezioni superate a ${MESI[new Date().getMonth()]}: <b>${c}</b> · prossimo badge del mese a ${MON_T[monTier(c)+1]}</small></div>`:"";
 S.mbad[k]=t;const xp=[0,50,80,120][t];addXP(xp);save();
 return `<div class="card center pop" style="background:#e6f7fb">${monthSVG(k,t,100)}<br><b>📆 Badge di ${monName(k)}: ${TIERS[t].n}</b><br><small>Hai superato ${c} lezioni diverse questo mese con almeno l'80%. +${xp} XP</small>${t<3?`<br><small>Arriva a ${MON_T[t+1]} per il ${TIERS[t+1].n.toLowerCase()}.</small>`:""}</div>`}
// ===== Medagliere =====
function medalScreen(back){S.badges=S.badges||{};S.mbad=S.mbad||{};const k=monKey(),c=monCount(k),nt=Math.min(3,monTier(c)+1);
 const wings=Object.keys(WINGS).filter(w=>wingNpcs(w).length).map(w=>{const t=S.badges[w]||0,s=wingStat(w);
  const hint=t==3?"🏆 Massimo raggiunto!":s.ex<s.levels?`Supera ancora ${s.levels-s.ex} esami finali.`:t==0?"Porta la media all'80% per il bronzo.":t==1?"Porta la media al 90% per l'argento.":"Porta tutte le lezioni al 100% per l'oro.";
  return `<div class="card" style="display:flex;gap:10px;align-items:center">${badgeSVG(w,t,70)}<div style="flex:1"><b>${WINGS[w].n}</b> · ${t?TIERS[t].n:"non ancora"}<br><small>Esami ${s.ex}/${s.levels} · lezioni fatte ${s.done}/${s.lessons} · media ${s.avg}%</small><div class="bar" style="margin:4px 0"><i style="width:${s.avg}%"></i></div><small>${hint}</small>${t<3&&s.done?`<button class="btn ghost" data-rp="${w}" style="margin-top:6px">🔁 Rigioca per migliorare</button>`:""}</div></div>`}).join("");
 const past=Object.keys(S.mbad).filter(x=>x!=k&&S.mbad[x]).sort().reverse();
 openOv(`<div class="top"><button class="chip" id="mb">←</button><b>🏅 Medagliere di ${S.nome}</b><span></span></div>
 <div class="card"><small>Badge d'ala: supera l'esame finale di tutti i livelli dell'ala. Il metallo dipende dalla media di risposte giuste di tutte le lezioni: bronzo 80-89%, argento 90-99%, oro 100%. Rigiocando puoi migliorarlo.</small></div>${wings}
 <h3>📆 Badge del mese</h3><div class="card" style="display:flex;gap:10px;align-items:center">${monthSVG(k,S.mbad[k]||0,70)}<div style="flex:1"><b>${monName(k)}</b> · ${S.mbad[k]?TIERS[S.mbad[k]].n:"in corso"}<br><small>Lezioni diverse superate con almeno l'80%: <b>${c}</b>${c<MON_T[3]?` · ${TIERS[nt].n.toLowerCase()} a ${MON_T[nt]}`:""}</small><div class="bar" style="margin:4px 0"><i style="width:${Math.min(100,c/MON_T[3]*100)}%"></i></div><small>Bronzo ${MON_T[1]} · Argento ${MON_T[2]} · Oro ${MON_T[3]}. Contano anche le lezioni rifatte, una volta al mese.</small></div></div>
 ${past.length?`<div class="card"><b>Mesi passati</b><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:6px">${past.map(x=>`<div style="text-align:center;width:90px">${monthSVG(x,S.mbad[x],56)}<br><small>${monName(x)}<br>${TIERS[S.mbad[x]].n} · ${monCount(x)}</small></div>`).join("")}</div></div>`:""}
 <button class="btn" id="mc">Chiudi</button>`);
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
