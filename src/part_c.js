// ================= MINIGIOCO: OBELISCO =================
function gObelisk(n){
 let hearts=3,placed=0;const order=shuffle(OBE.map((_,i)=>i));
 const render=(info)=>{
  openOv(`<div class="top"><button class="chip" id="x">✕</button><b>🗿 Monta l'obelisco</b><span class="chip">${"❤️".repeat(hearts)}</span></div>
  <p class="center" style="margin:4px">Tocca i pezzi dal basso verso l'alto: prima il più largo!</p>
  <div class="stack" id="st">${OBE.slice(0,placed).map((o,i)=>o.n=="Punta"?`<div class="blk py pop" style="width:${o.w}px">★</div>`:`<div class="blk" style="width:${o.w}px">${o.n}</div>`).join("")}</div>
  <div class="card" style="min-height:50px">${info||"Quale pezzo va per primo?"}</div>
  <div class="tray">${order.filter(i=>i>=placed).map(i=>OBE[i].n=="Punta"?`<div class="blk py" data-i="${i}" style="width:${OBE[i].w}px">★</div>`:`<div class="blk" data-i="${i}" style="width:${OBE[i].w}px">${OBE[i].n}</div>`).join("")}</div>`);
  $("#x").onclick=closeOv;
  document.querySelectorAll(".tray .blk").forEach(b=>b.onclick=()=>{
   const i=+b.dataset.i;
   if(i==placed){placed++;if(placed==OBE.length)return win();render(`✅ ${OBE[i].f}`)}
   else{hearts--;b.classList.add("shake");if(hearts<=0)return lose();setTimeout(()=>render("❌ No: prima va quello più largo che resta! Hai perso una vita."),300)}});
 };
 const win=()=>{S.games.obelisk=(S.games.obelisk||0)+1;const g=S.games.obelisk==1?40:15;addXP(g);
  openOv(`<div class="stack" style="min-height:300px">${OBE.map(o=>o.n=="Punta"?`<div class="blk py" style="width:${o.w}px">★</div>`:`<div class="blk" style="width:${o.w}px">${o.n}</div>`).join("")}</div><div class="center big pop">🎉</div><h3 class="center">Obelisco completato! +${g} XP</h3><p class="center">${OBE[5].f}</p><button class="btn" id="a">Rigioca</button><button class="btn ghost" id="b">Torna al mondo</button>`);
  $("#a").onclick=()=>gObelisk(n);$("#b").onclick=closeOv;if(S.voice)TTS.say("Obelisco completato! Bravo "+S.nome,null,n.f)};
 const lose=()=>{openOv(`<div class="center big">💔</div><h3 class="center">L'obelisco è crollato!</h3><p class="center">Ricorda: si parte dal pezzo più largo.</p><button class="btn" id="a">Riprova</button><button class="btn ghost" id="b">Esci</button>`);$("#a").onclick=()=>gObelisk(n);$("#b").onclick=closeOv};
 render();
}
// ================= MINIGIOCO: PAROLA MANCANTE =================
function gCloze(n){
 const sec=/^egitto/.test(n.room)?"e":"r";const qs=shuffle(CLOZE.filter(q=>q[3]==sec)).slice(0,8);let i=0,ok=0,wrong=[],second=false;
 const next=()=>{
  if(i>=qs.length){if(!second&&wrong.length){second=true;qs.push(...wrong);wrong=[];return next()}return end()}
  const q=qs[i],opts=shuffle([q[1],...q[2]]);
  openOv(`<div class="top"><button class="chip" id="x">✕</button><div style="flex:1"><div class="bar"><i style="width:${i/qs.length*100}%"></i></div></div><span class="chip">📜 ${ok}</span></div>
  <div class="npcrow">${portHTML(n.id)}<div class="bubble">${second&&i>=8?`<span class="tag rep">🔁 Ripetizione</span><br>`:""}<b style="font-size:1.1rem">${q[0].replace("___",`<u>&nbsp;&nbsp;&nbsp;?&nbsp;&nbsp;&nbsp;</u>`)}</b></div></div>
  <div>${opts.map((o,k)=>`<button class="opt" data-o="${k}">${o}</button>`).join("")}</div><div id="fb"></div><button class="btn" id="nx" style="display:none">Continua</button>`);
  $("#x").onclick=closeOv;
  document.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const good=opts[+b.dataset.o]==q[1];
   document.querySelectorAll(".opt").forEach(o=>{o.disabled=true;if(opts[+o.dataset.o]==q[1])o.classList.add("ok")});
   if(good){ok++;addXP(5)}else{b.classList.add("bad","shake");if(!second&&i<8)wrong.push(q)}
   $("#fb").innerHTML=`<div class="fb ${good?"ok":"bad"} pop">${good?"✅ Giusto! +5 XP":"❌ Era: "+q[1]}<br><i>${q[0].replace("___",q[1])}</i></div>`;
   const nx=$("#nx");nx.style.display="block";nx.onclick=()=>{i++;next()}});
 };
 const end=()=>{S.games.cloze=(S.games.cloze||0)+1;save();openOv(`<div class="center big pop">📜</div><h3 class="center">Papiro completato!</h3><p class="center">Parole indovinate: ${ok}</p><button class="btn" id="a">Rigioca</button><button class="btn ghost" id="b">Torna al mondo</button>`);$("#a").onclick=()=>gCloze(n);$("#b").onclick=closeOv};
 next();
}
// ================= MINIGIOCO: GEROGLIFICI =================
function gGlyph(n){
 const g2=Object.fromEntries(GL.map(([g,l])=>[l,g])),enc=w=>[...w].map(l=>g2[l]).join(" ");
 openOv(`<div class="top"><button class="chip" id="x">✕</button><b>✍️ Geroglifici</b><span></span></div>
 <div class="npcrow">${portHTML(n.id)}<div class="bubble">Gli Egizi scrivevano con disegnini chiamati geroglifici. Ecco una versione semplificata: ogni segno è una lettera. Imparali e poi proviamo!</div></div>
 <div class="legend">${GL.map(([g,l])=>`<div>${g} = <b>${l}</b></div>`).join("")}</div><button class="btn" id="go">Iniziamo!</button>`);
 $("#x").onclick=closeOv;$("#go").onclick=()=>round(0,0);
 const ws=shuffle(GWORDS).slice(0,6);
 function round(r,score){
  if(r>=ws.length)return end(score);
  const w=ws[r],decode=r%2==0,showLeg=r<3;
  const leg=`<details ${showLeg?"open":""} style="margin:8px 0"><summary>Legenda</summary><div class="legend">${GL.map(([g,l])=>`<div>${g}=<b>${l}</b></div>`).join("")}</div></details>`;
  if(decode){
   const alts=new Set([w]);const letters=[...w];let tries=0;while(alts.size<4&&tries++<50){const a=shuffle(letters).join("");alts.add(a)}
   while(alts.size<4)alts.add(shuffle(GWORDS)[0]);
   const opts=shuffle([...alts]);
   openOv(`<div class="top"><button class="chip" id="x">✕</button><div style="flex:1"><div class="bar"><i style="width:${r/ws.length*100}%"></i></div></div><span class="chip">⭐ ${score}</span></div>
   <p class="center"><b>Che parola c'è scritta?</b></p><div class="glyphs">${enc(w)}</div>${leg}
   <div>${opts.map(o=>`<button class="opt" data-w="${o}">${o}</button>`).join("")}</div><div id="fb"></div><button class="btn" id="nx" style="display:none">Continua</button>`);
   $("#x").onclick=closeOv;
   document.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const ok=b.dataset.w==w;document.querySelectorAll(".opt").forEach(o=>{o.disabled=true;if(o.dataset.w==w)o.classList.add("ok")});
    if(ok)addXP(8);else b.classList.add("bad","shake");$("#fb").innerHTML=`<div class="fb ${ok?"ok":"bad"} pop">${ok?"✅ Bravo! +8 XP":"❌ Era "+w}</div>`;
    const nx=$("#nx");nx.style.display="block";nx.onclick=()=>round(r+1,score+(ok?1:0))});
  }else{
   let cur=[];
   const draw=()=>{$("#cur").textContent=cur.map(l=>g2[l]).join(" ")||"…"};
   openOv(`<div class="top"><button class="chip" id="x">✕</button><div style="flex:1"><div class="bar"><i style="width:${r/ws.length*100}%"></i></div></div><span class="chip">⭐ ${score}</span></div>
   <p class="center"><b>Scrivi in geroglifici la parola:</b></p><div class="glyphs" style="font-family:inherit;letter-spacing:4px;font-weight:800">${w}</div>
   <div class="glyphs" id="cur">…</div>${leg}<div class="gp">${GL.map(([g,l])=>`<button data-l="${l}">${g}</button>`).join("")}</div>
   <div class="row2"><button class="btn ghost" id="del">⌫ Cancella</button><button class="btn" id="chk">Controlla</button></div><div id="fb"></div><button class="btn" id="nx" style="display:none">Continua</button>`);
   $("#x").onclick=closeOv;
   document.querySelectorAll(".gp button").forEach(b=>b.onclick=()=>{if(cur.length<w.length+2){cur.push(b.dataset.l);draw()}});
   $("#del").onclick=()=>{cur.pop();draw()};
   $("#chk").onclick=()=>{const ok=cur.join("")==w;if(ok)addXP(8);$("#fb").innerHTML=`<div class="fb ${ok?"ok":"bad"} pop">${ok?"✅ Perfetto! +8 XP":"❌ La risposta giusta era: "+enc(w)}</div>`;
    $("#chk").style.display="none";$("#del").style.display="none";document.querySelectorAll(".gp button").forEach(b=>b.disabled=true);
    const nx=$("#nx");nx.style.display="block";nx.onclick=()=>round(r+1,score+(ok?1:0))};
  }
 }
 function end(score){S.games.glyph=(S.games.glyph||0)+1;save();openOv(`<div class="center big pop">✍️</div><h3 class="center">Ottimo scriba, ${S.nome}!</h3><p class="center">Parole giuste: ${score}/${ws.length}</p><button class="btn" id="a">Rigioca</button><button class="btn ghost" id="b">Torna al mondo</button>`);$("#a").onclick=()=>gGlyph(n);$("#b").onclick=closeOv}
}
S.nome?screenWorld():screenCreate();
