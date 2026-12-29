// ===== Esercizi extra: Verità o leggenda, Indovina chi, Memory, Mappa, Bivio, Sfida lampo =====
const XLAB={who:"🗣️ Chi l'ha detto?",odd:"🔍 Trova l'intruso",word:"🔤 Parola-detective",img:"🖼️ Che cos'è?",tl:"⏳ Linea del tempo",leg:"⚖️ Verità o leggenda?",ind:"🕵️ Indovina chi sono",mem:"🃏 Memory",where:"🗺️ Dov'è successo?",biv:"🔀 Scegli tu",lamp:"⚡ Sfida lampo"};
function xsToItem(x){
 if(["who","odd","word","img"].includes(x.k))return{t:"mc",lab:XLAB[x.k],big:x.big,f:[x.k=="who"?"«"+x.q+"»":x.q,x.ok,x.bad,x.ex]};
 if(x.k=="tl")return{t:"ord",lab:XLAB.tl,o:{q:x.q,items:x.items,ex:x.ex}};
 return{t:"xt",k:x.k,lab:x.lab||XLAB[x.k],d:x};
}
function xShell(it,body){openOv(hdr()+bubbleHTML(it,body)+`<div id="xb"></div><div id="fb"></div><button class="btn" id="nx" style="display:none">Continua</button>`);$("#x").onclick=()=>lessonList(run.n)}
function runExtra(it){({leg:xLeg,ind:xInd,mem:xMem,where:xWhere,biv:xBiv,lamp:xLamp})[it.k](it)}
function xLeg(it){const d=it.d,ans=[];
 xShell(it,`<b>${d.h||"Fatto storico o leggenda?"}</b><br><small>${d.sm||"Classifica ogni frase: ciò che si racconta «secondo la tradizione» conta come leggenda."}</small>`);
 $("#xb").innerHTML=d.s.map((s,i)=>`<div class="card" style="padding:10px"><div>${s[0]}</div><div style="display:flex;gap:8px;margin-top:6px"><button class="opt" data-i="${i}" data-v="S" style="flex:1;text-align:center;margin:0">${d.l1||"📜 Fatto storico"}</button><button class="opt" data-i="${i}" data-v="L" style="flex:1;text-align:center;margin:0">${d.l2||"🐺 Leggenda"}</button></div></div>`).join("")+`<button class="btn" id="lc" disabled>✔️ Controlla</button>`;
 document.querySelectorAll("#xb .opt").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;ans[i]=b.dataset.v;document.querySelectorAll(`#xb .opt[data-i="${i}"]`).forEach(o=>{o.style.borderColor=o===b?"var(--pri)":"";o.style.background=o===b?"#efe9ff":""});$("#lc").disabled=ans.filter(Boolean).length<d.s.length});
 $("#lc").onclick=()=>{let ok=0;d.s.forEach((s,i)=>{if(ans[i]==s[1])ok++;document.querySelectorAll(`#xb .opt[data-i="${i}"]`).forEach(o=>{o.disabled=true;o.style.background="";o.style.borderColor="";if(o.dataset.v==s[1])o.classList.add("ok");else if(o.dataset.v==ans[i])o.classList.add("bad")})});
  $("#lc").style.display="none";const good=ok>=d.s.length-1;
  finishItem(good,good?`✅ ${ok} su ${d.s.length}! +${it.rep?3:5} XP. ${d.ex}`:`❌ Solo ${ok} su ${d.s.length}. ${d.ex} Te la rifarò tra poco!`,it.rep?3:5,it)}}
function xInd(it){const d=it.d,opts=shuffle([d.ok,...d.bad]);let k=1,done=false;
 xShell(it,`<b>Chi sono?</b><br><small>Meno indizi usi, più punti prendi!</small>`);
 const render=()=>{$("#xb").innerHTML=d.c.slice(0,k).map((c,i)=>`<div class="card" style="padding:10px">💡 Indizio ${i+1}: ${c}</div>`).join("")+(k<d.c.length?`<button class="btn ghost" id="mr">➕ Un altro indizio (meno punti)</button>`:"")+`<div>${opts.map((o,j)=>`<button class="opt" data-o="${j}">${o}</button>`).join("")}</div>`;
  if($("#mr"))$("#mr").onclick=()=>{k++;render()};
  document.querySelectorAll("#xb .opt").forEach(b=>b.onclick=()=>{if(done)return;done=true;const ok=opts[+b.dataset.o]==d.ok,gn=it.rep?3:6-k;
   document.querySelectorAll("#xb .opt").forEach(o=>{o.disabled=true;if(opts[+o.dataset.o]==d.ok)o.classList.add("ok")});if(!ok)b.classList.add("bad","shake");if($("#mr"))$("#mr").style.display="none";
   finishItem(ok,ok?`✅ Giusto con ${k} indizi! +${gn} XP. ${d.ex}`:`❌ Non proprio. ${d.ex} Te la rifarò tra poco!`,gn,it)})};render()}
function xMem(it){const d=it.d,cards=shuffle(d.p.flatMap((p,i)=>[{i,s:0,t:p[0]},{i,s:1,t:p[1]}])),seen=new Set();let first=null,lock=false,found=0,err=0;
 xShell(it,`<b>Trova le coppie</b><br><small>Tocca due caselle: se vanno insieme restano scoperte. Sbagliare è gratis, a meno che tu scelga due caselle che avevi già visto: allora è un errore (−1 vita).</small>`);
 $("#xb").innerHTML=`<div id="mn"></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${cards.map((c,k)=>`<button class="opt" data-c="${k}" style="min-height:72px;text-align:center;margin:0">❔</button>`).join("")}</div>`;
 const flipBack=(a,b)=>{[a,b].forEach(x=>{x.textContent="❔";x.style.background=""});first=null;lock=false};
 document.querySelectorAll("#xb [data-c]").forEach(b=>b.onclick=()=>{if(lock||b.disabled||b===first)return;const k=+b.dataset.c,c=cards[k];b.textContent=c.t;b.style.background="#efe9ff";
  if(!first){first=b;return}
  const fk=+first.dataset.c,a=cards[fk];
  if(a.s!=c.s&&d.p.some(p=>p[0]==(c.s?a:c).t&&p[1]==(c.s?c:a).t)){[first,b].forEach(x=>{x.disabled=true;x.classList.add("ok");x.style.background=""});first=null;found++;if(found<d.p.length)celebraPiccola(b);
   if(found==d.p.length){const good=err<=2;finishItem(good,good?`✅ Tutte le coppie! (${err} ${err==1?"errore":"errori"}) +${it.rep?3:5} XP`:`❌ Troppi errori (${err}). Ci riproviamo tra poco!`,it.rep?3:5,it)}return}
  const known=seen.has(fk)&&seen.has(k);seen.add(fk);seen.add(k);lock=true;const f=first;
  if(known){err++;run.hearts--;$("#hh").textContent="❤️".repeat(Math.max(0,run.hearts))||"💔";$("#mn").innerHTML=`<div class="fb bad pop">⚠️ Errore: avevi già visto entrambe le caselle. −1 vita.</div>`;f.classList.add("bad","shake");b.classList.add("bad","shake");
   setTimeout(()=>{f.classList.remove("bad","shake");b.classList.remove("bad","shake");flipBack(f,b)},900);
   if(run.hearts<=0){run.hearts++;finishItem(false,"❌ Hai finito le vite!",0,it);run.hearts=0;$("#hh").textContent="💔"}}
  else{$("#mn").innerHTML="";setTimeout(()=>flipBack(f,b),800)}})}
const MAPR=[{k:"spagna",n:"Spagna",c:[50,74],p:[[10,40],[95,35],[100,70],[80,108],[30,112],[8,80]]},{k:"gallia",n:"Gallia",c:[125,34],p:[[95,20],[150,8],[152,48],[102,62]]},
 {k:"italia",n:"Italia",c:[180,74],p:[[152,50],[178,46],[188,70],[206,95],[226,112],[212,119],[190,101],[172,86],[158,64]]},{k:"sicilia",n:"Sicilia",c:[176,134],p:[[162,128],[192,124],[196,142],[170,144]]},
 {k:"grecia",n:"Grecia",c:[258,82],p:[[230,50],[276,45],[286,86],[262,118],[240,96],[234,70]]},{k:"africa",n:"Africa",c:[160,196],p:[[8,172],[126,172],[130,152],[172,152],[176,172],[312,172],[312,226],[8,226]]}];
function xWhere(it){const d=it.d;xShell(it,`<b>${d.q}</b>`);
 $("#xb").innerHTML=`<div class="center"><canvas id="mp" width="320" height="230" style="width:100%;max-width:420px;border-radius:14px;touch-action:manipulation"></canvas></div>`;
 const cv=$("#mp"),c=cv.getContext("2d");let sel=null,done=false;
 const draw=()=>{c.fillStyle="#bfe3f5";c.fillRect(0,0,320,230);
  MAPR.forEach(r=>{c.beginPath();r.p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fillStyle=sel==r.k?(r.k==d.ok?"#9be2a9":"#f5a3a3"):(done&&r.k==d.ok?"#9be2a9":"#ead9a0");c.fill();c.strokeStyle="#a38b4a";c.lineWidth=2;c.stroke();
   c.fillStyle="#3b2f12";c.font="bold 13px system-ui";c.textAlign="center";c.fillText(r.n,r.c[0],r.c[1]+4)})};
 draw();
 cv.onpointerdown=e=>{if(done)return;const b=cv.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*320,y=(e.clientY-b.top)/b.height*230;
  const r=MAPR.map(m=>({m,d:Math.hypot(m.c[0]-x,m.c[1]-y)})).sort((a,b)=>a.d-b.d)[0].m;done=true;sel=r.k;draw();const ok=r.k==d.ok;
  finishItem(ok,ok?`✅ Giusto! +${it.rep?3:5} XP. ${d.ex}`:`❌ Non proprio: era ${MAPR.find(m=>m.k==d.ok).n}. ${d.ex} Te la rifarò tra poco!`,it.rep?3:5,it)}}
function xBiv(it){const d=it.d;let done=false;xShell(it,`<b>${d.s}</b><br><small>Scegli: poi scoprirai cosa accadde davvero.</small>`);
 $("#xb").innerHTML=d.c.map((c,i)=>`<button class="opt" data-i="${i}">${c[0]}</button>`).join("");
 document.querySelectorAll("#xb .opt").forEach(b=>b.onclick=()=>{if(done)return;done=true;const c=d.c[+b.dataset.i];
  document.querySelectorAll("#xb .opt").forEach(o=>{o.disabled=true;if(d.c[+o.dataset.i][2])o.classList.add("ok")});if(!c[2])b.classList.add("bad","shake");
  finishItem(c[2],(c[2]?`✅ Scelta giusta! +${it.rep?3:5} XP. `:`❌ `)+c[1]+(c[2]?"":" Te la rifarò tra poco!"),it.rep?3:5,it)})}
function xLamp(it){const Q=shuffle(run.les.f).slice(0,4);let i=0,ok=0,iv=null;
 xShell(it,`<b>Sfida lampo!</b><br><small>4 domande veloci, 10 secondi ciascuna. Serve rispondere bene ad almeno 3.</small>`);
 const stop=()=>{if(iv){clearInterval(iv);iv=null}};
 const fin=()=>{stop();const good=ok>=3;finishItem(good,good?`⚡ ${ok} su 4! +${it.rep?3:5} XP`:`❌ Solo ${ok} su 4. Ci riproviamo tra poco!`,it.rep?3:5,it)};
 const nq=()=>{if(i>=Q.length)return fin();const f=Q[i],opts=shuffle([f[1],...f[2]]);let t=100,ans=false;
  $("#xb").innerHTML=`<div class="bar" style="margin:6px 0"><i id="lb" style="width:100%;background:#f5a623"></i></div><div class="card"><b>${i+1}/4 · ${f[0]}</b></div>${opts.map((o,j)=>`<button class="opt" data-o="${j}">${o}</button>`).join("")}`;
  const next=()=>{stop();i++;setTimeout(nq,700)};
  stop();iv=setInterval(()=>{if(!$("#lb")){stop();return}t--;$("#lb").style.width=t+"%";if(t<=0&&!ans){ans=true;document.querySelectorAll("#xb .opt").forEach(o=>{o.disabled=true;if(opts[+o.dataset.o]==f[1])o.classList.add("ok")});next()}},100);
  document.querySelectorAll("#xb .opt").forEach(b=>b.onclick=()=>{if(ans)return;ans=true;const g=opts[+b.dataset.o]==f[1];if(g){ok++;celebraPiccola(b)}document.querySelectorAll("#xb .opt").forEach(o=>{o.disabled=true;if(opts[+o.dataset.o]==f[1])o.classList.add("ok")});if(!g){b.classList.add("bad","shake");celebraNo()}next()})};
 nq()}
