// ===== Controllo aggiornamenti nell'app (Android e desktop) =====
// Legge la versione dalle note della release «app-latest» (scritte da apps.yml solo quando le app sono pronte)
// e, se è più nuova di VERSION, propone di scaricare l'app aggiornata.
const UPD={api:"https://api.github.com/repos/Grelde/chrono-eroi/releases/tags/app-latest",
 apk:"https://github.com/Grelde/chrono-eroi/releases/download/app-latest/ChronoEroi-android.apk",
 page:"https://github.com/Grelde/chrono-eroi/releases/tag/app-latest"};
const IS_DESK=/Electron/i.test(navigator.userAgent);
const verNum=v=>String(v||"0").split(".").map(x=>parseInt(x)||0);
const verNewer=(a,b)=>{const x=verNum(a),y=verNum(b);for(let i=0;i<3;i++){if((x[i]||0)!=(y[i]||0))return (x[i]||0)>(y[i]||0)}return false};
function updOpen(){const url=NATIVE?UPD.apk:UPD.page;const br=capP("Browser");if(br)br.open({url}).catch(()=>window.open(url,"_blank"));else window.open(url,"_blank")}
function updBanner(v,force){const old=document.getElementById("updbar");if(old)old.remove();const d=document.createElement("div");d.id="updbar";
 d.style.cssText="position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:99999;background:#fff;border:2px solid #7c3aed;border-radius:16px;box-shadow:0 8px 24px rgba(0,0,0,.25);padding:12px 14px;max-width:92vw;width:380px;font:15px system-ui,sans-serif;color:#222";
 d.innerHTML=`<div style="font-weight:700;margin-bottom:4px">⬆️ È disponibile la versione ${v}</div><div style="font-size:13px;color:#555;margin-bottom:10px">Stai usando la ${VERSION}. ${NATIVE?"Scarica la nuova app e installala sopra questa (se Android la rifiuta, disinstalla la vecchia solo dopo che in Account «Sincronizza ora» risponde «Tutto sincronizzato», altrimenti perdi i progressi).":"Scarica la nuova versione dalla pagina delle app."}</div><div style="display:flex;gap:8px;justify-content:flex-end"><button id="updno" style="padding:8px 12px;border-radius:10px;border:1px solid #ccc;background:#f4f4f5;font-weight:600">Più tardi</button><button id="updyes" style="padding:8px 14px;border-radius:10px;border:0;background:#7c3aed;color:#fff;font-weight:700">Scarica</button></div>`;
 document.body.appendChild(d);d.querySelector("#updyes").onclick=()=>{updOpen();d.remove()};d.querySelector("#updno").onclick=()=>{if(!force)localStorage.setItem("updSkip",v);d.remove()}}
async function latestApp(){try{const r=await fetch(UPD.api,{headers:{Accept:"application/vnd.github+json"},cache:"no-store"});if(!r.ok)return null;const j=await r.json();
 const m=/Versione:?\s*v?([0-9]+\.[0-9]+\.[0-9]+)/i.exec(j.body||"");return m?m[1]:null}catch(e){return null}}
async function checkUpdate(manual){if(!NATIVE&&!IS_DESK)return null;try{const v=await latestApp();if(!v)return null;
 if(verNewer(v,VERSION)){if(manual||localStorage.getItem("updSkip")!=v)updBanner(v,manual);return v}return ""}catch(e){return null}}
setTimeout(()=>checkUpdate(false),5000);

// Scheda «App Chrono Eroi» nel menù: sul sito link per scaricare l'app, nell'app controllo aggiornamenti
const UPD_DL=[["🤖","Android",UPD.apk],["🪟","Windows","https://github.com/Grelde/chrono-eroi/releases/download/app-latest/ChronoEroi-win-x64.exe"],["🍎","Mac","https://github.com/Grelde/chrono-eroi/releases/download/app-latest/ChronoEroi-mac-universal.dmg"],["🐧","Linux","https://github.com/Grelde/chrono-eroi/releases/download/app-latest/ChronoEroi-linux-x86_64.AppImage"]];
function appCardHtml(){const app=NATIVE||IS_DESK;
 return `<div class="card" id="appcard"><b>📲 App Chrono Eroi</b><p style="font-size:.85rem;margin:4px 0">${app?`Stai usando l'app, versione ${VERSION}.`:`Puoi giocare anche con l'app per Android o per computer: con l'account i progressi restano gli stessi.`}</p>
 <button class="btn ghost" id="upd">⬆️ Controlla aggiornamenti</button><p class="center" id="updmsg" style="color:var(--mut);font-size:.8rem;margin:4px 0"></p>
 ${app?`<button class="btn ghost" id="upddl">⬇️ Scarica l'ultima versione</button>`:`<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">${UPD_DL.map(d=>`<a class="btn ghost" style="text-align:center;text-decoration:none;margin:0" href="${d[2]}" target="_blank" rel="noopener">${d[0]} ${d[1]}</a>`).join("")}</div><p style="font-size:.75rem;color:var(--mut);margin:6px 0 0">Su Android, se il telefono lo chiede, consenti l'installazione da questa fonte.</p>`}</div>`}
function appCardWire(){const b=document.getElementById("upd");if(!b)return;const msg=document.getElementById("updmsg");const app=NATIVE||IS_DESK;
 b.onclick=async()=>{msg.textContent="Controllo…";if(app){const v=await checkUpdate(true);msg.textContent=v?"Nuova versione "+v+" disponibile.":v===""?"Hai già l'ultima versione.":"Non riesco a controllare ora: riprova più tardi."}
  else{const v=await latestApp();msg.textContent=v?"Ultima versione dell'app: "+v+". Il sito è sempre aggiornato (versione "+VERSION+").":"Non riesco a controllare ora: riprova più tardi."}};
 const d=document.getElementById("upddl");if(d)d.onclick=updOpen}
