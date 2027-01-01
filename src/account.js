// ================= ACCOUNT E SINCRONIZZAZIONE (Supabase, via REST) =================
const SB={url:"",key:""}; // compilati in config.js al momento della build
const SESSK="chrono_sess";
let sess=null;try{sess=JSON.parse(localStorage.getItem(SESSK)||"null")}catch(e){}
const cloudOn=()=>!!(SB.url&&SB.key);
const setSess=s=>{sess=s;try{s?localStorage.setItem(SESSK,JSON.stringify(s)):localStorage.removeItem(SESSK)}catch(e){}};
async function sbFetch(path,opt={},retry=true){
 const h=Object.assign({apikey:SB.key,"Content-Type":"application/json"},opt.headers||{});
 if(sess&&!opt.noAuth)h.Authorization="Bearer "+sess.access_token;
 const r=await fetch(SB.url+path,Object.assign({},opt,{headers:h}));
 if(r.status==401&&retry&&sess&&sess.refresh_token&&!opt.noAuth){
  const t=await fetch(SB.url+"/auth/v1/token?grant_type=refresh_token",{method:"POST",headers:{apikey:SB.key,"Content-Type":"application/json"},body:JSON.stringify({refresh_token:sess.refresh_token})});
  if(t.ok){const j=await t.json();setSess({access_token:j.access_token,refresh_token:j.refresh_token,email:sess.email,uid:sess.uid});return sbFetch(path,opt,false)}
  setSess(null)}
 return r}
const stripAll=A=>{const o={cur:A.cur,del:A.del||{},days:A.days||{},chars:{}};Object.keys(A.chars).forEach(id=>{const c=Object.assign({},A.chars[id]);delete c.vm;delete c.vf;o.chars[id]=c});return o};
function mergeAll(a,b){const del=Object.assign({},a.del||{},b.del||{}),chars={},bc=b.chars||{};
 new Set([...Object.keys(a.chars),...Object.keys(bc)]).forEach(id=>{if(del[id])return;const x=a.chars[id],y=bc[id];chars[id]=!x?y:!y?x:((y.xp||0)>(x.xp||0)?Object.assign({},y,{vm:x.vm,vf:x.vf}):Object.assign({},x));
  if(x&&y){const c=chars[id];c.seen=Object.assign({},x.seen||{},y.seen||{});c.best=Math.max(x.best||0,y.best||0);if(x.days||y.days){const dd=Object.assign({},x.days||{});Object.keys(y.days||{}).forEach(k=>{dd[k]=Math.max(dd[k]||0,y.days[k])});c.days=dd}if(x.mpt||y.mpt){const mp=Object.assign({},x.mpt||{});Object.keys(y.mpt||{}).forEach(k=>{mp[k]=Math.max(mp[k]||0,y.mpt[k])});c.mpt=mp}if(x.mbad||y.mbad){const mb=Object.assign({},x.mbad||{});Object.keys(y.mbad||{}).forEach(k=>{mb[k]=Math.max(mb[k]||0,y.mbad[k])});c.mbad=mb}}});
 const days=Object.assign({},a.days||{});Object.keys(b.days||{}).forEach(k=>{days[k]=Math.max(days[k]||0,b.days[k])});
 return{days,cur:a.cur&&chars[a.cur]?a.cur:(b.cur&&chars[b.cur]?b.cur:Object.keys(chars)[0]||null),prev:a.prev,chars,del}}
let pushT=0;
const errHttp=(m,r)=>{const e=new Error(m);e.status=r.status;return e};
// perché non si collega: senza stato HTTP è la rete, altrimenti è il server che rifiuta
const errRete=e=>{const s=e&&e.status;return !s?"Connessione non riuscita. Controlla la rete e riprova.":s==401||s==403?`Il server non permette di accedere ai dati (errore ${s}). I progressi restano su questo dispositivo.`:`Il server ha risposto con un errore (${s}). I progressi restano su questo dispositivo, riprova più tardi.`};
async function cloudSave(){if(!(Object.keys(ALL.chars).length||Object.keys(ALL.del||{}).length))return;
 const r=await sbFetch("/rest/v1/progress?on_conflict=user_id",{method:"POST",headers:{Prefer:"resolution=merge-duplicates,return=minimal"},body:JSON.stringify({user_id:sess.uid,data:stripAll(ALL),updated_at:new Date().toISOString()})});
 if(!r.ok)throw errHttp("scrittura",r)}
function cloudPush(){if(!cloudOn()||!sess||!(Object.keys(ALL.chars).length||Object.keys(ALL.del||{}).length))return;clearTimeout(pushT);pushT=setTimeout(async()=>{
 try{await cloudSave()}catch(e){}if(typeof statsPush=="function")statsPush()},1500)}
async function cloudPull(){ // true se i dati locali sono cambiati (serve ricaricare)
 const r=await sbFetch("/rest/v1/progress?select=data&user_id=eq."+sess.uid);if(!r.ok)throw errHttp("lettura",r);
 const rows=await r.json(),r0=rows[0]&&rows[0].data;let rem=null;
 if(r0&&r0.chars)rem=r0;else if(r0&&r0.nome){r0._id=r0._id||"c1";rem={chars:{[r0._id]:r0},cur:r0._id,del:{}}}
 if(!rem){cloudPush();return false}
 const m=mergeAll(ALL,rem),ch=JSON.stringify(stripAll(m))!=JSON.stringify(stripAll(ALL));
 if(ch){ALL=m;persist();if(JSON.stringify(stripAll(m))!=JSON.stringify(stripAll(rem)))cloudPush();return true}
 if(JSON.stringify(stripAll(m))!=JSON.stringify(stripAll(rem)))cloudPush();return false}
async function authCall(mode,email,pw){
 const url=mode=="signup"?"/auth/v1/signup":"/auth/v1/token?grant_type=password";
 const r=await sbFetch(url,{method:"POST",noAuth:true,body:JSON.stringify({email,password:pw})});const j=await r.json().catch(()=>({}));
 if(!r.ok){const m=(j.msg||j.error_description||j.message||"").toLowerCase();
  throw new Error(/invalid login/.test(m)?"Email o password non corrette.":/already|registered/.test(m)?"Esiste già un account con questa email: usa «Accedi».":/password/.test(m)?"La password deve avere almeno 6 caratteri.":/email.*(confirm|verif)/.test(m)?"Prima conferma l'email: controlla la posta.":"Operazione non riuscita. Riprova.")}
 if(!j.access_token)return null; // serve conferma email
 setSess({access_token:j.access_token,refresh_token:j.refresh_token,email,uid:j.user.id});return true}
const NATIVE=!!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform());
const APPCB="io.github.grelde.chronoeroi://login";
const capP=n=>NATIVE&&window.Capacitor.Plugins&&window.Capacitor.Plugins[n];
// nell'app: niente scorrimento della pagina mentre si gira nel museo
if(NATIVE){document.documentElement.classList.add("native");const st=document.createElement("style");st.textContent="html.native:has(#app .hint),html.native:has(#app .hint) body{overflow:hidden;height:100%;overscroll-behavior:none}";document.head.appendChild(st)}
// nell'app: comportamento da app vera (niente zoom né selezione, tasto indietro, barra di stato)
if(NATIVE){try{const vp=document.querySelector('meta[name="viewport"]');if(vp)vp.setAttribute("content","width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover");
const st2=document.createElement("style");st2.textContent="html.native,html.native body{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}html.native input,html.native textarea{-webkit-user-select:text;user-select:text}html.native img{-webkit-user-drag:none}";document.head.appendChild(st2);
document.addEventListener("contextmenu",e=>{if(!/^(INPUT|TEXTAREA)$/.test(e.target.tagName))e.preventDefault()});
const sb=capP("StatusBar");if(sb){sb.setStyle({style:"LIGHT"}).catch(()=>{});sb.setBackgroundColor({color:"#fff8ec"}).catch(()=>{});sb.setOverlaysWebView({overlay:false}).catch(()=>{})}
let lastBack=0;const app=capP("App");if(app)app.addListener("backButton",()=>{const o=document.getElementById("ov");
if(o&&o.style.display&&o.style.display!="none"){const x=o.querySelector("#x");if(x)x.click();else if(typeof closeOv=="function")closeOv();return}
const now=Date.now();if(now-lastBack<2000){app.exitApp()}else{lastBack=now;if(typeof toast=="function")toast("Premi di nuovo «indietro» per uscire")}})}catch(e){}}
// pagina ponte: se Supabase rimanda al sito (redirect dell'app non autorizzato), il sito restituisce i dati di accesso all'app
const APPWEB="https://grelde.github.io/chrono-eroi/?app=1";
if(!NATIVE&&/[?&]app=1/.test(location.search)&&/access_token=/.test(location.hash)){const h=location.hash.slice(1);const go=APPCB+"#"+h;
 const show=()=>{document.body.innerHTML=`<div style="font:18px system-ui,sans-serif;text-align:center;padding:60px 20px;color:#333"><div style="font-size:48px">✅</div><p><b>Accesso riuscito.</b></p><p>Torna nell'app Chrono Eroi per continuare.</p><a href="${go}" style="display:inline-block;margin-top:12px;padding:14px 22px;border-radius:14px;background:#7c3aed;color:#fff;font-weight:700;text-decoration:none">Torna all'app</a></div>`};if(document.readyState=="loading")document.addEventListener("DOMContentLoaded",show);else show();
 setTimeout(()=>{location.href=go},300);throw new Error("ponte app")}
function googleLogin(){
 const br=capP("Browser"); // nell'app Android: login in una scheda interna, poi si torna nell'app
 if(br){br.open({url:SB.url+"/auth/v1/authorize?provider=google&redirect_to="+encodeURIComponent(APPWEB)});return}
 location.href=SB.url+"/auth/v1/authorize?provider=google&redirect_to="+encodeURIComponent(location.origin+location.pathname)}
// ritorno dall'accesso con Google: i dati arrivano nell'indirizzo (#access_token=...)
async function finishOAuth(h){if(!cloudOn()||!/access_token=/.test(h))return;
 const q=new URLSearchParams(h);const at=q.get("access_token"),rt=q.get("refresh_token");
 try{const r=await fetch(SB.url+"/auth/v1/user",{headers:{apikey:SB.key,Authorization:"Bearer "+at}});if(!r.ok)return;const u=await r.json();
  setSess({access_token:at,refresh_token:rt,email:u.email,uid:u.id});const ch=await cloudPull();if(ch)location.reload();else{cloudPush();if(typeof accountScreen=="function"&&S.nome)accountScreen()}}catch(e){}}
if(/access_token=/.test(location.hash)){const h=location.hash.slice(1);history.replaceState(null,"",location.pathname+location.search);finishOAuth(h)}
if(capP("App")){const onUrl=url=>{if(url&&url.indexOf(APPCB)==0){const br=capP("Browser");if(br)br.close().catch(()=>{});finishOAuth((url.split("#")[1]||url.split("?")[1]||""))}};
 try{capP("App").addListener("appUrlOpen",e=>onUrl(e.url));capP("App").getLaunchUrl().then(r=>onUrl(r&&r.url)).catch(()=>{})}catch(e){}}
function accountScreen(after){
 const close=()=>{closeOv();if(after)after()};
 if(!cloudOn()){openOv(`<h2>👤 Account</h2><div class="card">L'accesso con email non è ancora attivo in questa versione. I tuoi progressi restano salvati su questo dispositivo.</div><button class="btn" id="ax">Chiudi</button>`);$("#ax").onclick=close;return}
 if(sess){openOv(`<h2>👤 Account</h2><div class="card">Sei collegato come <b>${sess.email}</b>.<br>I progressi si salvano da soli e li ritrovi su ogni dispositivo.</div><button class="btn" id="asy">🔄 Sincronizza ora</button><button class="btn ghost" id="alo">Esci dall'account</button><button class="btn" id="ax">Chiudi</button><div id="afb"></div>`);
  $("#ax").onclick=close;$("#alo").onclick=()=>{setSess(null);if(typeof setNick=="function")setNick(null);accountScreen(after)};
  $("#asy").onclick=async()=>{$("#afb").textContent="Sincronizzo…";try{const ch=await cloudPull();if(ch){location.reload();return}if(!sess){accountScreen(after);return}await cloudSave();cloudPush();$("#afb").textContent="✅ Tutto sincronizzato."}catch(e){$("#afb").textContent=errRete(e)}};return}
 let mode="login";
 const draw=(msg)=>{openOv(`<h2>👤 ${mode=="login"?"Accedi":"Crea un account"}</h2><div class="card"><p style="margin:0 0 8px">Con un account i tuoi progressi si salvano online e puoi continuare da telefono, tablet o computer.</p>
  <b>Email</b><input style="display:block;width:100%;box-sizing:border-box;padding:12px;margin:4px 0 12px;border:2px solid #e3dccf;border-radius:12px;font-size:1rem" type="email" id="em" autocomplete="email" placeholder="nome@esempio.it"><b>Password</b><input style="display:block;width:100%;box-sizing:border-box;padding:12px;margin:4px 0 12px;border:2px solid #e3dccf;border-radius:12px;font-size:1rem" type="password" id="pw" autocomplete="${mode=="login"?"current-password":"new-password"}" placeholder="almeno 6 caratteri"></div>
  <div id="afb">${msg||""}</div><button class="btn ghost" id="agg" style="display:flex;align-items:center;justify-content:center;gap:8px"><span style="font-weight:900;color:#4285f4;font-size:1.2rem">G</span> Continua con Google</button><div class="center" style="margin:6px;color:var(--mut)">oppure con email</div><button class="btn" id="ago">${mode=="login"?"Accedi":"Registrati"}</button><button class="btn ghost" id="asw">${mode=="login"?"Non hai un account? Registrati":"Hai già un account? Accedi"}</button><button class="btn ghost" id="ax">Non ora</button>`);
  $("#agg").onclick=googleLogin;$("#ax").onclick=close;$("#asw").onclick=()=>{mode=mode=="login"?"signup":"login";draw()};
  $("#ago").onclick=async()=>{const em=$("#em").value.trim(),pw=$("#pw").value;if(!/^\S+@\S+\.\S+$/.test(em)||pw.length<6){$("#afb").innerHTML=`<div class="fb bad">Inserisci un'email valida e una password di almeno 6 caratteri.</div>`;return}
   $("#ago").disabled=true;$("#afb").textContent="Un attimo…";
   try{const ok=await authCall(mode,em,pw);
    if(ok===null){mode="login";draw(`<div class="fb ok">📧 Ti abbiamo scritto: apri il link nell'email per confermare, poi torna qui e accedi.</div>`);return}
    const ch=await cloudPull();if(ch){location.reload();return}cloudPush();close()}
   catch(e){$("#ago").disabled=false;$("#afb").innerHTML=`<div class="fb bad">${e.message=="lettura"?"Accesso riuscito, ma non riesco a leggere i progressi. "+errRete(e):e.message}</div>`}}};
 draw()}
if(cloudOn()&&sess)cloudPull().then(ch=>{if(ch&&getComputedStyle($("#ov")).display=="none")location.reload()}).catch(()=>{});
