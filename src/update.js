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
 d.innerHTML=`<div style="font-weight:700;margin-bottom:4px">⬆️ È disponibile la versione ${v}</div><div style="font-size:13px;color:#555;margin-bottom:10px">Stai usando la ${VERSION}. ${NATIVE?"Scarica la nuova app e installala sopra questa (se Android la rifiuta, disinstalla prima la vecchia: con l'account i progressi restano salvati).":"Scarica la nuova versione dalla pagina delle app."}</div><div style="display:flex;gap:8px;justify-content:flex-end"><button id="updno" style="padding:8px 12px;border-radius:10px;border:1px solid #ccc;background:#f4f4f5;font-weight:600">Più tardi</button><button id="updyes" style="padding:8px 14px;border-radius:10px;border:0;background:#7c3aed;color:#fff;font-weight:700">Scarica</button></div>`;
 document.body.appendChild(d);d.querySelector("#updyes").onclick=()=>{updOpen();d.remove()};d.querySelector("#updno").onclick=()=>{if(!force)localStorage.setItem("updSkip",v);d.remove()}}
async function checkUpdate(manual){if(!NATIVE&&!IS_DESK)return null;try{const r=await fetch(UPD.api,{headers:{Accept:"application/vnd.github+json"},cache:"no-store"});if(!r.ok)throw 0;const j=await r.json();
 const m=/Versione:?\s*v?([0-9]+\.[0-9]+\.[0-9]+)/i.exec(j.body||"");if(!m)return null;const v=m[1];
 if(verNewer(v,VERSION)){if(manual||localStorage.getItem("updSkip")!=v)updBanner(v,manual);return v}return ""}catch(e){return null}}
setTimeout(()=>checkUpdate(false),5000);
