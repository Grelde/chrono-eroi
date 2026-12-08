// ===== Più personaggi, ognuno con i propri progressi =====
function newChar(){save();ALL.prev=ALL.cur;ALL.cur=null;persist();location.reload()}
function switchChar(id){const o=S,t=ALL.chars[id];if(!t)return;save();t.voice=o.voice;t.vm=o.vm;t.vf=o.vf;ALL.cur=id;persist();location.reload()}
function delChar(id){ALL.del=ALL.del||{};ALL.del[id]=Date.now();delete ALL.chars[id];if(ALL.cur==id)ALL.cur=Object.keys(ALL.chars)[0]||null;persist();
 if(typeof cloudPush=="function")cloudPush();setTimeout(()=>location.reload(),300)}
function charsScreen(back){
 const ids=Object.keys(ALL.chars);let ask=null;
 const draw=()=>{openOv(`<h2>👥 I miei personaggi</h2><p style="margin:0 0 8px">Ogni personaggio ha i suoi progressi: livello, punti, lezioni e oggetti scoperti.</p>
  ${ids.map(id=>{const c=ALL.chars[id],lv=Math.floor((c.xp||0)/LVL_XP)+1,les=Object.keys(c.les||{}).length,cur=id==ALL.cur;return `<div class="card" style="display:flex;align-items:center;gap:10px;${cur?"border:2px solid var(--pri)":""}"><canvas width="56" height="70" data-id="${id}"></canvas><div style="flex:1"><b>${c.nome}</b> ${cur?"· in gioco":""}<br><small>Livello ${lv} · ${c.xp||0} XP · ${les} lezioni</small></div>${cur?"":`<button class="chip" data-go="${id}">▶️ Gioca</button>`}<button class="chip" data-del="${id}">${ask==id?"Sicuro?":"🗑️"}</button></div>`}).join("")||`<div class="card">Non hai ancora nessun personaggio.</div>`}
  <button class="btn green" id="nw">➕ Nuovo personaggio</button><button class="btn ghost" id="ax">Chiudi</button>`);
  document.querySelectorAll("canvas[data-id]").forEach(cv=>{const c=ALL.chars[cv.dataset.id],x=cv.getContext("2d");person(x,28,66,{skin:SKINS[c.skin],hair:HAIRS[c.hair][0],style:c.sex=="f"?"long":"short",outfit:c.sex=="f"?"dress":"tunic",c1:TUNICS[c.tunic],c2:"#fff8",head:"none"},0,false,1.1)});
  document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>switchChar(b.dataset.go));
  document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{if(ask==b.dataset.del){delChar(ask)}else{ask=b.dataset.del;draw()}});
  $("#nw").onclick=newChar;$("#ax").onclick=()=>{closeOv();if(back)back()}};
 draw()}
