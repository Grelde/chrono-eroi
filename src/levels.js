// ===== Livelli: ogni persona è un livello (15 lezioni); colori verde/giallo/rosso; domande d'ingresso =====
const LV_ORDER={
 roma:["gaio","thana","fabio","lucio","duilio","catone","spartaco","cesare","cicerone","augusto","livia","vitruvio","galeno","claudia","costantino"],
 egitto:["isi","nefer","imhotep","meret","hori","senusret","amosis","hatshepsut","akhenaton","ramses","paneb","paser","taharqa","eratostene","cleopatra"],
 indo:["contadinamehrgarh","dentistamehrgarh","vasaiokotdiji","reisacerdote","danzatrice","costruttore","scriba","mercantelothal","navigatore","perlaio","tessitrice","donnarakhigarhi","banerji","marshall","mahadevan"],
 vedica:["vishvamitra","ghosha","sudas","janaka","gargi","yajnavalkya","buddha","mahapajapati","ananda","mahavira","amrapali","panini","bimbisara","ajatashatru","mahapadma"],
 maurya:["poro","ambhi","nearco","chandragupta","chanakya","megastene","ashoka","mahinda","sanghamitta","pushyamitra","kharavela","simuka","tolkappiyar","avvaiyar","dutugemunu"],
 persia:["mitradate","ciro","senofonte","messaggero","dario","scilace","scalpellino","irdabama","herzfeld","mago","zarathustra","anquetil","immortale","artemisia","dario3"],
 giappone:["raccoglitrice","vasaia","morse","ragazzosannai","custodedogu","archeosannai","risicoltore","bronzista","archeotoro","guerrieroyayoi","capoyayoi","archeoyoshi","inviatowa","himiko","cronistawei"],
 nok:["coltivatrice", "plasmatore", "fagg", "fabbronok", "cacciatorenok", "botanica", "arcierekush", "arkamani", "reisner", "scribameroe", "shanakdakheto", "griffith", "soldatokush", "amanirenas", "garstang"],
 celti:["salinaro", "hochdorf", "ramsauer", "forgiatore", "brenno", "vouga", "contadina", "pitea", "bersu", "druido", "tollund", "glob", "vercingetorige", "boudicca", "wheeler"],
 sciti:["cavaliere","idantirso","rostovtzeff","orafo","ateas","mozolevskij","cavallaio","ukok","rudenko","mercante","erodoto","minns","guerriera","scilur","davis"],
 etruschi:["fabbro","dionigi","pallottino","larth","thefarie","claudio","pittore","velia","dennis","aruspice","tagete","spurinna","porsenna","camillo","metello"],
 fenici:["hiram","wenamun","ahiram","tintora","cadmo","barthelemy","marinaio","annone","whitaker","elissa","magone","sacerdotessa","annibale","azemilco","polibio"],
 micenei:["minosse","saltatrice","scribalineara","pescatore","keftiu","marinatos","agamennone","damamicene","schliemann","nestore","guerrierogrifone","ventris","omero","attarissiya","eroelefkandi"],
 babilonesi:["hammurabi","amatmamu","samsuiluna","kurigalzu","burnaburiash","melishipak","nabucodonosor1","esagilkinapli","sinleqiunninni","nabucodonosor2","ioiachin","amytis","nabonido","ennigaldi","berosso"],
 hindukush:["rossane","spitamene","apama","diodoto","eutidemo","clearco","menandro","nagasena","eucratide","maues","gondofare","scultoregandhara","kujula","kanishka","ashvaghosha"],
 han:["qinshihuang","lisi","chensheng","liubang","lvhou","xinzhui","hanwudi","zhangqian","simaqian","wangmang","banzhao","cailun","zhangheng","huatuo","caocao"],
 cina:["mei","jin","yu","fuhao","bin","zhang","wuzhou","zhougong","baosi","confucio","guanzhong","laozi","sunzi","shangyang","quyuan"],
 assiri:["pushuken","lamassi","shamshiadad","assuruballit","tukultininurta","tiglatpileser1","assurnasirpal","salmanassar","sammuramat","tiglatpileser3","sargon2","sennacherib","assurbanipal","naqia","assuruballit2"],
 sumeri:["ennu","kushim","adapa","ludingir","dudu","urutu","puabi","eannatum","gilgamesh","sargon","enheduanna","naramsin","urnammu","gudea","ibbisin"],
 preistoria:["elena","bruni","noor","paolo","tadesse","amina","tok","lia","dag","yara","marek","nuria","bran","otzi","kemal"]};
Object.entries(LV_ORDER).forEach(([sec,ids])=>ids.forEach((id,i)=>{const n=NPCS.find(x=>x.id==id);if(n){n.lv=i+1;n.sect=n.room;n.tier=i%3}}));
// il colore indica la difficoltà: nella Preistoria ogni sezione (sala) ha 3 livelli verde, giallo, rosso
const lvCol=n=>["#22c55e","#eab308","#ef4444"][n.tier||0];
const lvName=n=>["verde","giallo","rosso"][n.tier||0];
const lvChip=n=>n.lv?`<span class="tag" style="background:${lvCol(n)};color:${n.tier==1?"#3a2a00":"#fff"}">Livello ${n.lv} · ${lvName(n)}</span> `:"";
// livello precedente con lezioni (nella stessa sezione)
function prevLevel(n){if(!n.lv)return null;for(let k=n.lv-2;k>=0;k--){const p=NPCS.find(x=>x.id==LV_ORDER[n.sect][k]);if(p&&p.lessons.length)return p}return null}
function gateNeeded(n){if(!n.lv||!n.lessons||!n.lessons.length)return false;S.gate=S.gate||{};if(S.gate[n.id])return false;
 const p=prevLevel(n);if(!p)return false;if(S.les[p.id+(p.lessons.length-1)]){S.gate[n.id]=1;return false}return true}
function gateQuiz(n){const p=prevLevel(n),last=p.lessons[p.lessons.length-1],F=shuffle(last.f.slice(0,Math.max(3,last.nOld||last.f.length))).slice(0,3);let i=0,ok=0;
 const ask=()=>{if(i>=3){
   if(ok==3){S.gate[n.id]=1;save();openOv(`<div class="npcrow">${portHTML(n.id)}<div class="bubble"><b>${n.name}</b><br>Bravo, ${S.nome}! Conosci già ciò che insegna ${p.name}: puoi saltare al mio livello.</div></div><button class="btn green" id="go">Continua ➡️</button>`);$("#go").onclick=()=>{closeOv();talk(n)}}
   else openOv(`<div class="npcrow">${portHTML(n.id)}<div class="bubble"><b>${n.name}</b><br>Hai risposto bene a ${ok} domande su 3. Per arrivare da me ripassa prima con ${p.name}, poi torna: ti aspetto!</div></div><button class="btn" id="go">Riprova il test</button><button class="btn ghost" id="x">Chiudi</button>`),$("#go").onclick=()=>gateQuiz(n),$("#x").onclick=closeOv;return}
  const f=F[i],opts=shuffle([f[1],...f[2]]);
  openOv(`<div class="npcrow">${portHTML(n.id)}<div class="bubble"><b>${n.name}</b><br>${i==0?`Prima di cominciare, ${S.nome}, vediamo cosa sai dell'ultima lezione di ${p.name} («${last.t}»). Servono 3 risposte giuste su 3, altrimenti ripassa!`:""}<div style="margin-top:6px">${chip()}Domanda ${i+1} di 3</div></div></div><div class="card"><b>${f[0]}</b></div>${opts.map((o,k)=>`<button class="opt" data-o="${k}">${o}</button>`).join("")}<div id="fb"></div><button class="btn ghost" id="x">Chiudi</button>`);
  $("#x").onclick=closeOv;
  document.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const good=opts[+b.dataset.o]==f[1];document.querySelectorAll(".opt").forEach(x=>{x.disabled=true;if(opts[+x.dataset.o]==f[1])x.classList.add("ok")});if(good)ok++;else b.classList.add("bad");
   $("#fb").innerHTML=`<div class="fb ${good?"ok":"bad"} pop">${good?"✅ Giusto!":"❌ "+f[3]}</div><button class="btn" id="nx2">Avanti</button>`;$("#nx2").onclick=()=>{i++;ask()}})};
 const chip=()=>lvChip(n);ask()}
const _talk0=talk;
talk=function(n){if(gateNeeded(n))return gateQuiz(n);_talk0(n);const b=document.querySelector(".bubble");if(b&&n.lv)b.insertAdjacentHTML("afterbegin",lvChip(n)+"<br>")};
