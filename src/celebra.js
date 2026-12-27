// ================= FESTA PER LE RISPOSTE GIUSTE =================
// Ogni riquadro «.fb.ok» che compare accende la festa grande; i passi giusti dentro un gioco (coppie, ordine...) chiamano celebraPiccola().
const CEL_PAROLE=["Esatto!","Bravissimo!","Ottimo!","Perfetto!","Grande!","Che memoria!"];
const CEL_TEMI=[null,["⭐","🌟","✨"],["🏺","🏛️","👑","📜"],["🎉","🎊","💫"]]; // null = coriandoli
const CEL_COLORI=["#22c55e","#eab308","#ef4444","#7c4dff","#0ea5e9","#f97316"];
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
function celebra(){
 const t=Date.now();if(t-celUltima<400)return;celUltima=t;celSerie++;
 const layer=celLayer();layer.querySelectorAll(".celtxt").forEach(e=>e.remove());
 const b=document.createElement("div");b.className="celtxt";
 b.innerHTML=`<b>✔</b><span>${CEL_PAROLE[celN%CEL_PAROLE.length]}</span>${celSerie>=3?`<small>🔥 ${celSerie} di fila!</small>`:""}`;
 layer.appendChild(b);setTimeout(()=>b.remove(),1300);
 const w=innerWidth,h=innerHeight,tema=CEL_TEMI[celN%CEL_TEMI.length],forte=celSerie%5==0;celN++;
 celParticelle(w/2,h*.3,tema?22:46,tema,Math.min(w,520)*.5);
 if(forte){celParticelle(w*.15,h*.6,24,null,w*.3);celParticelle(w*.85,h*.6,24,null,w*.3)}
}
function celebraPiccola(el){const r=el&&el.getBoundingClientRect();if(r&&r.width)celParticelle(r.left+r.width/2,r.top+r.height/2,12,["✨","⭐"],70)}
new MutationObserver(ms=>{for(const m of ms)for(const e of m.addedNodes){
 if(e.nodeType!=1||e.id=="cel")continue;
 if(e.matches(".fb.ok")||e.querySelector(".fb.ok"))celebra();
 else if(e.matches(".fb.bad")||e.querySelector(".fb.bad"))celSerie=0;
}}).observe(document.body,{childList:true,subtree:true});
