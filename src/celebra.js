// ================= FESTA PER LE RISPOSTE GIUSTE =================
// Ogni riquadro «.fb.ok» che compare accende la festa grande, ogni «.fb.bad.pop» il dispiacere di Tic; i passi giusti dentro un gioco (coppie, ordine...) chiamano celebraPiccola().
const CEL_PAROLE=["Esatto!","Bravissimo!","Ottimo!","Perfetto!","Grande!","Che memoria!"];
const CEL_TEMI=[null,["⭐","🌟","✨"],["🏺","🏛️","👑","📜"],["🎉","🎊","💫"]]; // null = coriandoli
const CEL_COLORI=["#22c55e","#eab308","#ef4444","#7c4dff","#0ea5e9","#f97316"];
// Tic, la clessidra mascotte del gioco: esulta a braccia alzate (salta, si capovolge, dondola) o si dispiace a braccia basse
const TIC_L='stroke="#3b2a1a" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
const TIC_SVG=`<svg class="tic" viewBox="0 0 240 244" aria-hidden="true"><path d="M88 222v14h-14M152 222v14h14" fill="none" ${TIC_L}/><path d="M62 120Q30 112 30 76M178 120q30-6 30-44" fill="none" ${TIC_L}/><circle cx="30" cy="72" r="10" fill="#fde68a" ${TIC_L}/><circle cx="208" cy="72" r="10" fill="#fde68a" ${TIC_L}/><path d="M62 48H178C178 100 140 108 140 126S178 152 178 204H62C62 152 100 144 100 126S62 100 62 48Z" fill="#dbf1ff" ${TIC_L}/><path d="M75 186Q120 150 165 186L168 201H72Z" fill="#f5b942"/><path d="M120 126V165" stroke="#f5b942" stroke-width="6"/><rect x="48" y="28" width="144" height="24" rx="12" fill="#7c4dff" ${TIC_L}/><rect x="48" y="198" width="144" height="24" rx="12" fill="#7c4dff" ${TIC_L}/><circle cx="100" cy="76" r="9" fill="#2b1d12"/><circle cx="103" cy="73" r="3" fill="#fff"/><circle cx="140" cy="76" r="9" fill="#2b1d12"/><circle cx="143" cy="73" r="3" fill="#fff"/><ellipse cx="82" cy="92" rx="9" ry="6" fill="#f87171" opacity=".6"/><ellipse cx="158" cy="92" rx="9" ry="6" fill="#f87171" opacity=".6"/><path d="M106 92q14 16 28 0Z" fill="#7f1d1d" ${TIC_L}/></svg>`;
const TIC_SVG_NO=`<svg class="tic" viewBox="0 0 240 244" aria-hidden="true"><path d="M88 222v14h-14M152 222v14h14" fill="none" ${TIC_L}/><path d="M62 120Q34 130 34 166M178 120q28 10 28 46" fill="none" ${TIC_L}/><circle cx="34" cy="170" r="10" fill="#fde68a" ${TIC_L}/><circle cx="206" cy="170" r="10" fill="#fde68a" ${TIC_L}/><path d="M62 48H178C178 100 140 108 140 126S178 152 178 204H62C62 152 100 144 100 126S62 100 62 48Z" fill="#dbf1ff" ${TIC_L}/><path d="M75 186Q120 150 165 186L168 201H72Z" fill="#f5b942"/><path d="M120 126V165" stroke="#f5b942" stroke-width="6"/><rect x="48" y="28" width="144" height="24" rx="12" fill="#7c4dff" ${TIC_L}/><rect x="48" y="198" width="144" height="24" rx="12" fill="#7c4dff" ${TIC_L}/><circle cx="100" cy="76" r="9" fill="#2b1d12"/><circle cx="103" cy="73" r="3" fill="#fff"/><circle cx="140" cy="76" r="9" fill="#2b1d12"/><circle cx="143" cy="73" r="3" fill="#fff"/><ellipse cx="82" cy="92" rx="9" ry="6" fill="#f87171" opacity=".6"/><ellipse cx="158" cy="92" rx="9" ry="6" fill="#f87171" opacity=".6"/><path d="M90 62l18-7M150 62l-18-7" fill="none" ${TIC_L}/><path d="M106 102q14-14 28 0" fill="none" ${TIC_L}/><path d="M152 84q9 13 0 17t0-17Z" fill="#38bdf8"/></svg>`;
const TIC_MOSSE=["salta","gira","dondola"];
const CEL_NO=["Quasi!","Ops!","Non mollare!","Sbagliando si impara!"];
let celNo=0,celUltimoNo=0;
let celSerie=0,celN=0,celUltima=0;
const celCalma=()=>window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
function celLayer(){let c=document.getElementById("cel");if(!c){c=document.createElement("div");c.id="cel";c.setAttribute("aria-hidden","true");document.body.appendChild(c)}return c}
function celParticelle(x,y,n,tema,raggio){
 if(celCalma())return;const layer=celLayer();
 for(let i=0;i<n;i++){const p=document.createElement("i");
  if(tema){p.textContent=tema[i%tema.length];p.style.fontSize=(16+Math.random()*16)+"px"}
  else{p.className="cor";p.style.background=CEL_COLORI[i%CEL_COLORI.length];if(i%3==0)p.style.borderRadius="50%"}
  p.style.left=x+"px";p.style.top=y+"px";layer.appendChild(p);
  const a=Math.random()*Math.PI*2,v=raggio*(.35+Math.random()*.65),dx=Math.cos(a)*v,dy=Math.sin(a)*v-raggio*.35,r=Math.random()*720-360;
  const an=p.animate([{transform:"translate(-50%,-50%) scale(.3)",opacity:1},{transform:`translate(${dx}px,${dy}px) rotate(${r/2}deg) scale(1)`,opacity:1,offset:.55},{transform:`translate(${dx*1.15}px,${dy+raggio*.9}px) rotate(${r}deg) scale(.8)`,opacity:0}],{duration:900+Math.random()*600,easing:"cubic-bezier(.2,.7,.4,1)",fill:"forwards"});
  an.onfinish=()=>p.remove()}
}
// ---- suono della risposta giusta: una scivolata in su e un tintinnio (Web Audio, nessun file). Si spegne col tasto 🔊.
let celAudio=null;
function celCtx(){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;
 if(!celAudio)celAudio=new A();if(celAudio.state!="running")celAudio.resume().catch(()=>{});return celAudio}
["pointerup","keydown"].forEach(e=>addEventListener(e,()=>{if(S.voice)celCtx()},true)); // il browser lascia partire l'audio solo dopo un tocco
function celNota(c,t,f,{to,d,g,type="sine"}){const o=c.createOscillator(),v=c.createGain();o.type=type;
 o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+.09);
 v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+.005);v.gain.exponentialRampToValueAtTime(.0001,t+.005+d);
 o.connect(v).connect(c.destination);o.start(t);o.stop(t+d+.03)}
function celSuono(){
 const c=S.voice&&celCtx();if(!c)return;const t=c.currentTime+.01;
 celNota(c,t,620,{to:1568,d:.13,g:.16,type:"triangle"});
 [[1568,.42,.2],[2349,.3,.09],[4327,.14,.035]].forEach(([f,d,g])=>celNota(c,t+.085,f,{d,g}))
}
function celebra(){
 const t=Date.now();if(t-celUltima<400)return;celUltima=t;celSerie++;celSuono();
 const layer=celLayer();layer.querySelectorAll(".celtxt").forEach(e=>e.remove());
 const b=document.createElement("div");b.className="celtxt";
 b.innerHTML=`<div class="${TIC_MOSSE[celN%TIC_MOSSE.length]}">${TIC_SVG}</div><span>${CEL_PAROLE[celN%CEL_PAROLE.length]}</span>${celSerie>=3?`<small>🔥 ${celSerie} di fila!</small>`:""}`;
 layer.appendChild(b);setTimeout(()=>b.remove(),1300);
 const w=innerWidth,h=innerHeight,tema=CEL_TEMI[celN%CEL_TEMI.length],forte=celSerie%5==0;celN++;
 celParticelle(w/2,h*.3,tema?22:46,tema,Math.min(w,520)*.5);
 if(forte){celParticelle(w*.15,h*.6,24,null,w*.3);celParticelle(w*.85,h*.6,24,null,w*.3)}
}
function celebraNo(){
 celSerie=0;const t=Date.now();if(t-celUltimoNo<400)return;celUltimoNo=t;
 const layer=celLayer();layer.querySelectorAll(".celtxt").forEach(e=>e.remove());
 const b=document.createElement("div");b.className="celtxt no";
 b.innerHTML=`<div class="scuoti">${TIC_SVG_NO}</div><span>${CEL_NO[celNo++%CEL_NO.length]}</span>`;
 layer.appendChild(b);setTimeout(()=>b.remove(),1300);
 celParticelleSabbia(innerWidth/2,b.offsetTop+110);
}
// granelli di sabbia che cadono da Tic
function celParticelleSabbia(x,y){
 if(celCalma())return;const layer=celLayer();
 for(let i=0;i<16;i++){const p=document.createElement("i");p.className="sab";p.style.left=(x+Math.random()*70-35)+"px";p.style.top=y+"px";layer.appendChild(p);
  const an=p.animate([{transform:"translate(-50%,0)",opacity:1},{transform:`translate(${Math.random()*30-15}px,${80+Math.random()*90}px)`,opacity:0}],{duration:600+Math.random()*500,delay:Math.random()*250,easing:"ease-in",fill:"both"});
  an.onfinish=()=>p.remove()}
}
function celebraPiccola(el){const r=el&&el.getBoundingClientRect();if(r&&r.width)celParticelle(r.left+r.width/2,r.top+r.height/2,12,["✨","⭐"],70)}
new MutationObserver(ms=>{for(const m of ms)for(const e of m.addedNodes){
 if(e.nodeType!=1||e.id=="cel")continue;
 if(e.matches(".fb.ok")||e.querySelector(".fb.ok"))celebra();
 else if(e.matches(".fb.bad.pop")||e.querySelector(".fb.bad.pop"))celebraNo(); // senza «pop» sono solo avvisi
}}).observe(document.body,{childList:true,subtree:true});
