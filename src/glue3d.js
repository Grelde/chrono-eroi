// immagini e date accanto alle porte dei periodi nell'atrio
const PER3={persia:["550 – 330 a.C.",["👑","🏹","🛣️","🔥"]],arabia:["Saba e Himyar",["🐪","🌿","🏺","🌙"]],etruschi:["IX – I secolo a.C.",["🏺","🐺","🪦","🍇"]],norreni:["793 – 1066 d.C.",["🪓","⛵","🛡️","🐉"]],steppe:["IX – XVI secolo d.C.",["❄️","🛶","🦌","⛪"]],sciti:["IX – I secolo a.C.",["🐎","🏹","🦌","🥇"]],celti:["800 a.C. – I sec. d.C.",["🛡️","🌿","🪨","🐗"]],giappone:["Jōmon e Yayoi",["🗾","🏺","🌾","🦌"]],nok:["1500 a.C. – IV sec. d.C.",["⚒️","🗿","🔺","🌳"]],aksum:["I – VII secolo d.C.",["🏹","🪙","⛪","🐘"]],chavin:["900 – 200 a.C.",["🐆","⛰️","🧵","🐍"]],marcopolo:["1271 – 1295 d.C.",["🧭","🐫","📜","🏯"]],kush:["Kerma, Meroe, Aksum",["🏹","🔺","👑","🐘"]],mali:["XIII – XVII secolo",["🕌","🪙","📚","🐪"]],kilwa:["Costa swahili",["🐚","⛵","🪙","🌊"]],olmechi:["1500 – 400 a.C.",["🗿","🌽","🐆","⚽"]],maya:["250 – 900 d.C.",["🌽","📅","🛕","🍫"]],aztechi:["1325 – 1521 d.C.",["🦅","🌵","☀️","🛶"]],inca:["1438 – 1533 d.C.",["🦙","⛰️","🧶","☀️"]],indo:["7000 – 1900 a.C.",["🧱","🐂","🏺","🔏"]],vedica:["1500 – 322 a.C.",["☸️","🔥","🪷","📿"]],maurya:["326 – 1 a.C.",["🦁","🐘","☸️","📜"]],hindukush:["329 a.C. – 375 d.C.",["🏔️","🪙","🗿","👑"]],han:["221 a.C. – 220 d.C.",["🏯","🐎","📜","🧭"]],cina:["1600 – 221 a.C.",["🐉","🏺","📜","🔔"]],preistoria:["Prima della scrittura",["🦣","🔥","🪨","🦴"]],sumeri:["3500 – 2000 a.C.",["🧱","✍️","🌾","🐂"]],egitto:["3100 – 30 a.C.",["🔺","🪲","🐊","👁️"]],assiri:["2000 – 612 a.C.",["🦁","🏹","🐎","📚"]],babilonesi:["1900 – 539 a.C.",["⚖️","🐉","⭐","🌙"]],micenei:["1900 – 1100 a.C.",["🐂","🏺","👑","📜"]],fenici:["1200 – 146 a.C.",["⛵","🐚","🔤","🌊"]],grecia:["800 – 30 a.C.",["🏺","🦉","🎭","🏅"]],roma:["753 a.C. – 476 d.C.",["🏛️","🦅","⚔️","🛞"]],medioevo:["476 – 1600 d.C.",["🏰","🛡️","📖","🎨"]]};
// ===== Aggancio della grafica 3D (W3D) al gioco: il canvas 2D diventa lo strato dei testi =====
let G3=false,g3dirty=true;const g3fc=new Map();
const gfxPref=()=>{try{return localStorage.getItem("gfx")||"auto"}catch(e){return"auto"}};
const g3want=()=>typeof W3D!="undefined"&&!/[?&]2d\b/.test(location.search)&&gfxPref()!="2d";
function g3quality(){const g=gfxPref();if(g=="auto"){W3D.auto=true}else{W3D.auto=false;W3D.setQ(+g)}}
function g3init(wr){G3=false;if(!g3want())return;try{if(W3D.attach(wr)){G3=true;g3dirty=true;g3quality();fitQ();cv.style.position="relative";cv.style.zIndex=1;zoomUI(wr)}}catch(e){console.warn(e);G3=false}}
function spec3(){
 const regs=[{y:NY,key:room,carpet:null}];
 const doors=DOORS.filter(d=>d.room==room).map(d=>{const lk=!unlockedDoor(d),dn=d.portal&&LV_ORDER[d.portal]?d.name+" · "+secPct(d.portal)+"%":d.name,r={id:d.id,wall:d.wall,p:d.p,line:d.line,locked:lk,label:(lk?"🔒 ":d.emoji+" ")+dn};
  const sc=isHall(room)&&typeof SECS!="undefined"&&(SECS.find(x=>x.id==(d.sec||d.portal))||SECS.find(x=>d.name.includes(x.name))),pe=sc&&PER3[sc.id];
  if(pe){const c=(typeof WCOL!="undefined"&&WCOL[sc.id])||"#8a6a3a",nm=sc.name;r.label=(lk?"🔒 ":d.emoji+" ")+nm+(d.portal&&LV_ORDER[d.portal]?" · "+secPct(d.portal)+"%":"");r.per={c,bg:c+"ee",era:pe[0]+(lk?" · apre presto":""),em:pe[1]}}
  return r});
 return{room,NX,NY,fam:fam(),ext:room=="ext",regs,cross:isHall(room)?{N:HALL_N,c0:HC0,c1:HC1,a0:HA0,a1:HA1,col:room=="hall1"?"#1e3a8a":"#b3222f",arms:ARMS.map(a=>({id:a.id,name:a.name,emoji:a.emoji,col:a.col}))}:null,themes:THEMES,part:[],doors,lay:LAY[room]||null,
  decor:(DECOR[room]||[]).map(d=>({...d})),
  objs:OBJS.filter(o=>o.room==room).map(o=>({id:o.id,k:o.k,gx:o.gx,gy:o.gy,emoji:o.emoji,name:o.name,wall:o.wall,wi:o.wi,p:o.p,po:o.po,wl:o.wl||0})),
  npcs:NPCS.filter(n=>n.room==room).map(n=>({id:n.id,name:n.name,look:staffLook(n),lv:n.lv,tier:n.tier})),
  signs:SIGNS.filter(o=>o.room==room).map(o=>({id:o.id,gx:o.gx,gy:o.gy,name:o.name})),
  usedEm:(()=>{const u={};[...OBJS.filter(o=>o.room==room),...(DECOR[room]||[])].forEach(o=>{const k=regKey(room,o.gx,o.gy);(u[k]=u[k]||[]).push(o.emoji)});return u})(),
  hero:{look:heroLook(),name:S.nome}}}
// ingombri che decide il 3D (vetrine doppie, lampade a terra): si aggiungono a quelli della sala
const SOLID0={};
function g3solidi(){const base=SOLID0[room]||(SOLID0[room]=(SOLIDS[room]||[]).slice());SOLIDS[room]=base.concat(W3D.solidi||[]);unstick()}
function g3face(id,o){let f=g3fc.get(id);if(!f){f={x:o.gx,y:o.gy,f:Math.PI/4};g3fc.set(id,f)}const dx=o.gx-f.x,dy=o.gy-f.y;if(dx*dx+dy*dy>1e-6){f.f=Math.atan2(dx,dy);f.x=o.gx;f.y=o.gy}return f.f}
function g3marker(n){if(n.id=="prof"&&!S.briefed)return"❗";return n.chat?"💬":n.game&&!n.lessons.length?"🎮":!n.lessons.length?"⏳":lesDone(n)==n.lessons.length?"✅":"❗"}
function draw3(t,dt){
 if(W3D.room!==room||g3dirty){W3D.build(spec3());g3solidi();g3dirty=false;g3fc.clear()}
 const wr=cv.parentNode;if(wr&&(wr.clientWidth!=g3.w||wr.clientHeight!=g3.h)){g3.w=wr.clientWidth;g3.h=wr.clientHeight;W3D.resize()}
 const npcs=NPCS.filter(n=>n.room==room).map(n=>{let face=g3face(n.id,n);if(!n.mv&&near==n)face=Math.atan2(hero.gx-n.gx,hero.gy-n.gy);
  return{id:n.id,gx:n.gx,gy:n.gy,mv:!!n.mv,face,wave:near==n&&!n.mv,marker:g3marker(n)}});
 let hf=g3face("hero",hero);if(!hero.mv&&pending&&pending.kind=="npc"&&near==pending)hf=Math.atan2(pending.gx-hero.gx,pending.gy-hero.gy);
 const act=near||hover;
 W3D.frame({t,hero:{gx:hero.gx,gy:hero.gy,mv:!!hero.mv,face:hf},npcs,hl:act&&act.kind!="door"?act.id:null},dt);
 // strato dei testi
 const c=cx;c.setTransform(QS,0,0,QS,0,0);c.clearRect(0,0,W,H);c.textAlign="left";
 const sc=(gx,gz,h)=>{const p=W3D.project(gx,gz,h),r=cv.getBoundingClientRect();return[p[0]/r.width*W,p[1]/r.height*H]};
 if(near&&near.kind=="obj"){let a=near.k=="wall"?W3D.where(near.id):null;const[x,y]=a?sc(a[0],a[2],a[1]+1.4):sc(near.gx,near.gy,3.6);
  c.font="bold 12px system-ui";c.textAlign="center";const lb=`🔎 ${near.name}`,w=c.measureText(lb).width+14;c.fillStyle="#000c";c.beginPath();c.roundRect(x-w/2,y-16,w,20,6);c.fill();c.fillStyle="#fff";c.fillText(lb,x,y-2);c.textAlign="left"}
 if(hero.tx!=null&&!pending){const[x,y]=sc(hero.tx,hero.ty,.05);c.strokeStyle="#7c4dffcc";c.lineWidth=3;c.beginPath();c.ellipse(x,y,14,7,0,0,7);c.stroke()}
 drawHudPills(c)}
const g3={w:0,h:0};
// staff riconoscibile: camice per gli scienziati, pelli per i personaggi della preistoria, divisa per guide e reception; tutti col cartellino
const PELT=["tok","lia","dag","marek","nuria","bran","otzi"],COAT=["elena","bruni","noor","paolo","tadesse","amina","yara","kemal"];
function staffLook(n){const L={...n.look};
 if(PELT.includes(n.id)){L.outfit="pelt";L.staff="teacher"}
 else if(COAT.includes(n.id)){L.outfit="coat";L.staff="teacher"}
 else if(/^Guida /.test(n.name)||n.id=="recep"){L.outfit="uniform";L.staff="guide";if(L.head=="crown"||L.head=="laurel")L.head="none"}
 else if(n.lessons&&n.lessons.length!==undefined&&!n.chat||n.id=="prof")L.staff="teacher";
 return L}

// zoom: rotellina, pizzico con due dita e pulsanti + / − (il livello resta salvato)
function zoomBy(f){const z=W3D.zoom(f);try{localStorage.setItem("zoom3",z)}catch(e){}g3dirty=true}
let PINCH=null;
function zoomUI(wr){try{const z=localStorage.getItem("zoom3");if(z)W3D.setZoom(z)}catch(e){}
 cv.addEventListener("wheel",e=>{e.preventDefault();zoomBy(e.deltaY>0?1.1:.9)},{passive:false});
 const pts=new Map(),dist=()=>{const[a,b]=[...pts.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
 cv.addEventListener("pointerdown",e=>{pts.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pts.size>=2){e.stopImmediatePropagation();if(pts.size==2)PINCH=dist();hero.tx=null;hero.path=[];pending=null}},true);
 cv.addEventListener("pointermove",e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pts.size==2&&PINCH){const d=dist();if(d>8&&Math.abs(d/PINCH-1)>.04){zoomBy(PINCH/d);PINCH=d}}});
 const up=e=>{pts.delete(e.pointerId);if(pts.size<2)setTimeout(()=>{if(pts.size<2)PINCH=null},250)};["pointerup","pointercancel","pointerleave"].forEach(t=>cv.addEventListener(t,up));
 const bx=document.createElement("div");bx.id="zoombox";bx.innerHTML='<button aria-label="Avvicina" data-z=".85">＋</button><button aria-label="Allontana" data-z="1.18">－</button>';
 bx.onclick=e=>{const b=e.target.closest("button");if(b){e.stopPropagation();zoomBy(+b.dataset.z)}};bx.onpointerdown=e=>e.stopPropagation();wr.appendChild(bx)}
