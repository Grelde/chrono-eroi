// ===== Widget sulla schermata Home e promemoria della serie (solo app Android) =====
// La parte nativa è in app/mobile/native: riceve i giorni con lezioni e calcola la serie anche ad app chiusa.
const REMK="remHour",REMASK="remAsked";
const streakP=()=>capP("Streak");
const remHour=()=>{const v=parseInt(localStorage.getItem(REMK));return isNaN(v)?19:v};
let widgetSig="";
function widgetSync(){const p=streakP();if(!p||!S.nome)return;const B=heroDays();
 const data={name:S.nome,days:Object.keys(B).filter(k=>B[k]),hour:remHour()},sig=JSON.stringify(data);
 if(sig!=widgetSig){widgetSig=sig;p.sync(data).catch(()=>{widgetSig=""})}
 // il permesso per le notifiche si chiede una volta sola, quando c'è una serie da salvare
 if(data.hour>=0&&!localStorage.getItem(REMASK)&&streak()>0){localStorage.setItem(REMASK,"1");setTimeout(()=>p.askNotifications().catch(()=>{}),2500)}}
if(streakP()){setTimeout(widgetSync,1500);setInterval(widgetSync,3000);document.addEventListener("visibilitychange",widgetSync)}
function widgetCardHtml(){if(!streakP())return"";const h=remHour();
 return `<div class="card"><b>🔔 Promemoria della serie</b><p style="font-size:.85rem;margin:4px 0">Se hai una serie in corso e non hai ancora giocato, ti arriva una notifica.</p>
 <select id="remh" style="width:100%;padding:10px;border-radius:10px;font-size:1rem">${[[-1,"Spento"]].concat([12,13,14,15,16,17,18,19,20,21,22].map(x=>[x,"Alle "+x+":00"])).map(([v,t])=>`<option value="${v}" ${h==v?"selected":""}>${t}</option>`).join("")}</select>
 <p id="remmsg" style="color:#b91c1c;font-size:.8rem;margin:4px 0"></p><button class="btn ghost" id="wpin">➕ Aggiungi il widget alla Home</button></div>`}
function widgetCardWire(){const p=streakP(),sel=document.getElementById("remh");if(!p||!sel)return;
 const msg=document.getElementById("remmsg");
 const warn=r=>{msg.textContent=remHour()>=0&&r&&!r.notifications?"Le notifiche sono bloccate: attivale nelle impostazioni del telefono, alla voce Chrono Eroi.":""};
 p.status().then(warn).catch(()=>{});
 sel.onchange=()=>{localStorage.setItem(REMK,sel.value);widgetSync();if(+sel.value>=0){localStorage.setItem(REMASK,"1");p.askNotifications().then(warn).catch(()=>{})}else msg.textContent=""};
 document.getElementById("wpin").onclick=()=>p.pin().then(r=>{if(!r.ok)toast("Tieni premuto sulla Home, scegli «Widget» e poi «Chrono Eroi».")}).catch(()=>{})}
