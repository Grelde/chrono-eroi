function person(c,x,y,o,t,mv,s,flip){
 c.save();c.translate(x,y);c.scale((flip?-1:1)*s,s);
 c.fillStyle="#0003";c.beginPath();c.ellipse(0,0,16,5,0,0,7);c.fill();
 const sw=mv?Math.sin(t*12)*4:0,long=o.outfit=="toga"||o.outfit=="dress";
 if(!long){c.fillStyle=o.skin;c.fillRect(-9+sw,-18,7,16);c.fillRect(2-sw,-18,7,16);c.fillStyle="#5a3d2b";c.fillRect(-10+sw,-3,9,3);c.fillRect(1-sw,-3,9,3)}
 else{c.fillStyle="#5a3d2b";c.fillRect(-9+sw,-3,8,3);c.fillRect(1-sw,-3,8,3)}
 const arm=()=>{c.fillStyle=o.skin;c.beginPath();c.arc(-16,-33+sw*.3,4.5,0,7);c.arc(16,-33-sw*.3,4.5,0,7);c.fill()};
 if(o.outfit=="tunic"){c.fillStyle=o.c1;c.beginPath();c.roundRect(-13,-46,26,30,5);c.fill();c.fillStyle=o.c2||"#fff8";c.fillRect(-13,-28,26,3);arm()}
 else if(o.outfit=="toga"){c.fillStyle=o.c1;c.beginPath();c.moveTo(-14,-46);c.lineTo(14,-46);c.lineTo(18,-4);c.lineTo(-18,-4);c.fill();c.fillStyle=o.c2;c.beginPath();c.moveTo(-14,-46);c.lineTo(-6,-46);c.lineTo(10,-4);c.lineTo(-2,-4);c.fill();arm()}
 else if(o.outfit=="lorica"){c.fillStyle=o.c2;c.fillRect(-13,-46,26,22);c.strokeStyle="#7a828f";for(let i=0;i<4;i++){c.beginPath();c.moveTo(-13,-42+i*5);c.lineTo(13,-42+i*5);c.stroke()}
  for(let i=0;i<5;i++){c.fillStyle=i%2?"#8e1c20":o.c1;c.fillRect(-13+i*5.2,-24,5.2,12)}arm()}
 else if(o.outfit=="kilt"){c.fillStyle=o.skin;c.fillRect(-12,-46,24,22);c.fillStyle=o.c1;c.beginPath();c.moveTo(-13,-26);c.lineTo(13,-26);c.lineTo(15,-12);c.lineTo(-15,-12);c.fill();c.fillStyle=o.c2;c.beginPath();c.ellipse(0,-44,12,5,0,0,Math.PI);c.fill();arm()}
 else if(o.outfit=="dress"){c.fillStyle=o.c1;c.beginPath();c.moveTo(-12,-46);c.lineTo(12,-46);c.lineTo(15,-3);c.lineTo(-15,-3);c.fill();c.fillStyle=o.c2;c.fillRect(-15,-8,30,5);c.beginPath();c.ellipse(0,-45,11,5,0,0,Math.PI);c.fill();arm()}
 c.fillStyle=o.skin;c.beginPath();c.arc(0,-56,11,0,7);c.fill();
 const st=o.style;c.fillStyle=o.hair;
 if(st!="bald"&&o.head!="helmet"&&o.head!="nemes"){c.beginPath();c.arc(0,-58,11.5,Math.PI,0);c.fill();
  if(st=="long")c.fillRect(-12,-58,4,22),c.fillRect(8,-58,4,22);
  if(st=="bob")c.fillRect(-12,-58,5,14),c.fillRect(7,-58,5,14)}
 if(o.head=="laurel"){c.strokeStyle=o.c2=="#f1c40f"?"#d4a017":"#3a8a3a";c.lineWidth=3;c.beginPath();c.arc(0,-58,11,Math.PI*1.05,Math.PI*1.95);c.stroke()}
 if(o.head=="helmet"){c.fillStyle=o.c2;c.beginPath();c.arc(0,-58,12.5,Math.PI,0);c.fill();c.fillRect(-12.5,-58,25,3);c.fillStyle=o.c1;c.beginPath();c.moveTo(-9,-69);c.quadraticCurveTo(0,-84,9,-69);c.fill()}
 if(o.head=="nemes"){c.fillStyle="#2a6fd6";c.beginPath();c.arc(0,-58,13,Math.PI,0);c.fill();c.fillRect(-13,-58,6,22);c.fillRect(7,-58,6,22);c.fillStyle="#d4a017";for(let i=0;i<4;i++){c.fillRect(-13,-56+i*5,6,2);c.fillRect(7,-56+i*5,6,2);}c.fillRect(-13,-64,26,2)}
 if(o.head=="band"){c.fillStyle="#d4a017";c.fillRect(-11,-64,22,3)}
 if(o.head=="crown"){c.fillStyle="#f1c40f";c.beginPath();c.moveTo(-9,-66);c.lineTo(-9,-76);c.lineTo(-4,-70);c.lineTo(0,-78);c.lineTo(4,-70);c.lineTo(9,-76);c.lineTo(9,-66);c.fill()}
 c.fillStyle="#222";c.beginPath();c.arc(-4,-56,1.6,0,7);c.arc(4,-56,1.6,0,7);c.fill();
 c.strokeStyle="#7a3b2e";c.lineWidth=1.2;c.beginPath();c.arc(0,-52,3,.2,Math.PI-.2);c.stroke();
 c.restore();
}
// ================= STATO =================
const LVL_XP=60;
const NEWS=()=>({nome:"",sex:"m",skin:0,hair:0,tunic:0,xp:0,les:{},found:{},unlock:{},intro:false,briefed:false,games:{},voice:true});
let ALL={cur:null,prev:null,chars:{},del:{}};
try{const y=JSON.parse(localStorage.getItem("chrono3")||"null");if(y&&y.chars)ALL=Object.assign(ALL,y);else{const x=JSON.parse(localStorage.getItem("chrono2")||"null");if(x&&x.nome){x._id="c1";ALL.chars.c1=x;ALL.cur="c1"}}}catch(e){}
let S=ALL.cur&&ALL.chars[ALL.cur]?Object.assign(NEWS(),ALL.chars[ALL.cur]):NEWS();
// v0.49: le lezioni 9-10 di Gaio (Cartagine, Annibale) ora sono le prime due di Lucio
if(!S.mig49){const L=S.les||{};if(L.gaio8){L.lucio0=L.gaio8;delete L.gaio8}if(L.gaio9){L.lucio1=L.gaio9;delete L.gaio9}S.mig49=1}
// v1.139: il tavolo dei Fenici aveva lo stesso id di quello degli Etruschi: chi l'aveva usato tiene i progressi su entrambi
if(!S.migLS){for(const[m,k]of[[S.found,""],[S.unlock,""],[S.games,"og_"]]){const v=m&&m[k+"leggendaostoria"];if(v)m[k+"leggendaostoriafenici"]=v}S.migLS=1}
if(S._id)ALL.chars[S._id]=S;
const persist=()=>{try{localStorage.setItem("chrono3",JSON.stringify(ALL))}catch(e){}};
const save=()=>{if(S.nome){if(!S._id)S._id="c"+Date.now().toString(36);ALL.chars[S._id]=S;ALL.cur=S._id}persist();if(typeof cloudPush=="function")cloudPush()};
const level=()=>Math.floor(S.xp/LVL_XP)+1;
const ACC=["none","band","helmet","crown"];
const heroLook=()=>({skin:SKINS[S.skin],hair:HAIRS[S.hair][0],style:S.sex=="f"?"long":"short",outfit:S.sex=="f"?"dress":"tunic",c1:TUNICS[S.tunic],c2:"#fff8",head:ACC[Math.min(level()-1,3)]});
const $=s=>document.querySelector(s),app=$("#app");
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function toast(m){const d=document.createElement("div");d.className="toast pop";d.textContent=m;document.body.appendChild(d);setTimeout(()=>d.remove(),2200)}
function addXP(n){const b=level();S.xp+=n;save();if(typeof dBump=="function")dBump("xp",n);hud();if(level()>b)toast(`🎉 Livello ${level()}! ${level()<=4?"Nuovo accessorio!":""}`)}
// ================= VOCE =================
const FEM=/elsa|isabella|alice|federica|paola|silvia|chiara|giulia|carla|emma|francesca|google italiano|female|donna|lucia|alessandra|ludovica|aurora|bianca/i,MAL=/cosimo|luca|diego|giorgio|marco|male|uomo|lorenzo|roberto|riccardo|matteo|paolo(?!a)/i,GOOD=/natural|neural|online|premium|enhanced|siri|google|multilingual/i;
const TTS={ok:typeof speechSynthesis!="undefined"&&typeof SpeechSynthesisUtterance!="undefined",
 prep(t){return t.replace(/a\.\s?C\./g,"avanti Cristo").replace(/d\.\s?C\./g,"dopo Cristo")},
 pick(fem){let vs=[];const pref=fem?S.vf:S.vm;try{vs=speechSynthesis.getVoices().filter(v=>v.lang&&v.lang.toLowerCase().replace("_","-").startsWith("it"))}catch(e){}
  if(!vs.length)return null;if(pref){const p=vs.find(v=>v.name==pref);if(p)return p}const sc=v=>(GOOD.test(v.name)?2:0)+((fem?FEM:MAL).test(v.name)?4:0)-((fem?MAL:FEM).test(v.name)?6:0)+(v.localService?0:1);
  return vs.sort((a,b)=>sc(b)-sc(a))[0]},
 key(t){let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return(a>>>0).toString(16).padStart(8,"0")+(b>>>0).toString(16).padStart(8,"0")},
 // voce pregenerata (Gemini): file voci/<f|m>/<chiave>.mp3, la chiave dipende dal testo; se manca si usa la voce del dispositivo
 base(){const h=location.hostname;return /github\.io$/.test(h)||(location.protocol=="http:"&&/^(localhost|127\.0\.0\.1)$/.test(h))?"":"https://grelde.github.io/chrono-eroi/"},
 url(txt,fem){return this.base()+"voci/"+(fem?"f":"m")+"/"+this.key(this.prep(txt.join("\n")))+".mp3"},
 stop(){this.tok=(this.tok||0)+1;try{if(this.au){this.au.onerror=this.au.ontimeupdate=this.au.onended=null;this.au.pause()}}catch(e){}this.au=null;try{if(this.ok)speechSynthesis.cancel()}catch(e){}},
 say(txt,end,fem){if(!this.ok){end&&end();return false}try{this.stop();const tk=this.tok;
  const parts=this.prep(txt).split(/(?<=[.!?;:])\s+|(?<=,)\s+/).filter(Boolean),v=this.pick(!!fem);
  const ok=v&&(fem?FEM:MAL).test(v.name),base=ok||(v&&GOOD.test(v.name))?1:(fem?1.18:.82);let k=0;
  const go=()=>{if(tk!==this.tok)return;if(k>=parts.length){end&&end();return}const p=parts[k++],u=new SpeechSynthesisUtterance(p);u.lang="it-IT";if(v)u.voice=v;
   const q=/[?]$/.test(p);u.pitch=base*(q?1.08:/[.]$/.test(p)?.97:1.02);u.rate=/,$/.test(p)?.92:.88;
   u.onend=()=>setTimeout(go,/[.!?]$/.test(p)?260:90);u.onerror=()=>end&&end();speechSynthesis.speak(u)};go();return true}catch(e){end&&end();return false}}};
try{speechSynthesis.onvoiceschanged=()=>{}}catch(e){}
// ================= OVERLAY =================
const ov=$("#ov"),box=$("#box");
let paused=false;
function openOv(h){if(typeof skinBox=="function")skinBox(curReg());box.innerHTML=h;ov.style.display="block";ov.scrollTop=0;paused=true;drawPorts()}
function closeOv(){TTS.stop();ov.style.display="none";paused=false;pending=null;keys.clear()}
function portHTML(id){const u=typeof port3=="function"?port3(id):null;if(u)return `<img class="port p3" data-p="${id}" src="${u}" alt="">`;return `<canvas class="port" width="192" height="224" data-p="${id}"></canvas>`}
function drawPorts(){document.querySelectorAll("canvas.port[data-p]").forEach(cv=>{const c=cv.getContext("2d");c.clearRect(0,0,192,224);const id=cv.dataset.p,look=id=="hero"?heroLook():NPCS.find(n=>n.id==id).look;person(c,96,214,look,0,false,2.6)})}
// ================= CREAZIONE PERSONAGGIO =================
function screenCreate(){
 app.innerHTML=`<h1 class="center">⏳ Chrono Eroi</h1><p class="center">Crea il tuo eroe e viaggia nella storia!</p>
 <div class="card"><div class="center"><canvas id="pv" width="160" height="190"></canvas></div>
 <p><b>Sei…</b></p><div id="o0" style="display:flex;gap:6px"></div><b>Nome dell'eroe</b><input type="text" id="nome" maxlength="16" placeholder="Es. Aurelia" value="${S.nome}">
 <p><b>Pelle</b></p><div class="opts" id="o1"></div><p><b>Capelli</b></p><div class="opts" id="o2"></div><p><b>Colore della veste</b></p><div class="opts" id="o3"></div></div>
 <button class="btn" id="go">Inizia l'avventura</button><button class="btn ghost" id="acc">🔑 Hai già un account? Accedi</button>${Object.keys(ALL.chars).length?`<button class="btn ghost" id="bk">👥 Torna ai miei personaggi</button>`:""}<p class="center" style="color:var(--mut);font-size:.8rem">Chrono Eroi · versione ${VERSION}</p>`;
 if($("#bk"))$("#bk").onclick=()=>{ALL.cur=(ALL.prev&&ALL.chars[ALL.prev])?ALL.prev:Object.keys(ALL.chars)[0];persist();location.reload()};
 $("#acc").onclick=()=>accountScreen();
 const draw=()=>{
  const c=$("#pv").getContext("2d");c.clearRect(0,0,160,190);person(c,80,178,heroLook(),0,false,2.3);
  $("#o0").innerHTML=[["m","👦 Un ragazzo"],["f","👧 Una ragazza"]].map(s=>`<button class="opt" data-sex="${s[0]}" style="flex:1;margin:3px;white-space:nowrap;text-align:center;${S.sex==s[0]?"border-color:var(--pri);background:#efe9ff":""}">${s[1]}</button>`).join("");
  document.querySelectorAll("[data-sex]").forEach(e=>e.onclick=()=>{S.sex=e.dataset.sex;draw()});
  $("#o1").innerHTML=SKINS.map((s,i)=>`<div class="sw ${i==S.skin?"sel":""}" data-k="skin" data-i="${i}" style="background:${s}"></div>`).join("");
  $("#o2").innerHTML=HAIRS.map((s,i)=>`<div class="sw ${i==S.hair?"sel":""}" data-k="hair" data-i="${i}" style="background:${s[0]}"></div>`).join("");
  $("#o3").innerHTML=TUNICS.map((s,i)=>`<div class="sw ${i==S.tunic?"sel":""}" data-k="tunic" data-i="${i}" style="background:${s}"></div>`).join("");
  document.querySelectorAll(".sw").forEach(e=>e.onclick=()=>{S[e.dataset.k]=+e.dataset.i;draw()});
 };draw();
 $("#nome").oninput=e=>{S.nome=e.target.value};
 $("#go").onclick=()=>{S.nome=$("#nome").value.trim();if(!S.nome){$("#nome").style.borderColor="var(--bad)";$("#nome").focus();return}save();screenWorld()};
}
