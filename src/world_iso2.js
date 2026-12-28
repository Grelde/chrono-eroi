function viewSize(){const p=innerWidth<720&&innerHeight>innerWidth;return p?[600,760]:innerHeight<500?[680,400]:innerWidth>1300&&innerHeight>800?[1200,694]:[900,520]}
function wrapStyle(){const r=innerHeight<500?80:130;return `aspect-ratio:${W}/${H};width:min(100%,calc((100vh - ${r}px)*${W/H}));width:min(100%,calc((100dvh - ${r}px)*${W/H}))`}
let QS=1;function fitQ(){const wr=document.getElementById("wrap"),c=document.getElementById("world");if(!wr||!c)return;QS=Math.max(1,Math.min(typeof G3!="undefined"&&G3?2:3,Math.round(wr.clientWidth*(devicePixelRatio||1)/W*4)/4));if(c.width!=Math.round(W*QS)){c.width=Math.round(W*QS);c.height=Math.round(H*QS)}}
function setView(){const[w,h]=viewSize();if(w==W&&h==H)return;W=w;H=h;const wr=document.getElementById("wrap"),c=document.getElementById("world");if(wr)wr.setAttribute("style",wrapStyle());if(c){c.width=W;c.height=H}if(c){fitQ();snapCam()}}
addEventListener("resize",()=>{setView();fitQ()});addEventListener("orientationchange",()=>setTimeout(setView,200));
function screenWorld(){
 cancelAnimationFrame(raf);[W,H]=viewSize();
 app.innerHTML=`<div class="top" id="hud"></div><div id="wrap" style="${wrapStyle()}"><canvas id="world" width="${W}" height="${H}"></canvas></div><button class="btn" id="talk" style="display:none"></button>
 <div class="hint">Tocca dove vuoi andare (o usa frecce / WASD). Esplora il museo: alcuni oggetti, anche appesi alle pareti, nascondono informazioni utili per le lezioni. Avvicinati: quando un oggetto si illumina, puoi esaminarlo.</div>`;
 hud();cv=$("#world");cx=cv.getContext("2d");fitQ();g3init($("#wrap"));
 const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W+cam.x,(e.clientY-r.top)/r.height*H+cam.y]};
 const hit=(x,y)=>{let b=null,bd=1e9;ents().forEach(n=>{const[ax,ay]=anchor(n),d=Math.hypot(ax-x,ay-y);if(d<radius(n)&&d<bd){bd=d;b=n}});return b};
 cv.addEventListener("pointermove",e=>{hover=null});
 cv.addEventListener("pointerleave",()=>hover=null);
 cv.addEventListener("pointerdown",e=>{if(paused)return;hover=null;
  if(G3){const r=W3D.pick(e.clientX,e.clientY),n=r.ent?ents().find(q=>q.id==r.ent.id):null;if(n){pending=n;setTarget(n.gx,n.gy)}else if(r.ground){pending=null;setTarget(Math.max(.7,Math.min(NX-.7,r.ground[0])),Math.max(.7,Math.min(NY-.7,r.ground[1])))}return}
  const[x,y]=pos(e),n=hit(x,y);
  if(n){pending=n;setTarget(n.gx,n.gy)}else{pending=null;const[g,h]=toGround(x,y);setTarget(Math.max(.7,Math.min(NX-.7,g)),Math.max(.7,Math.min(NY-.7,h)))}});
 $("#talk").onclick=()=>near&&interact(near);
 last=performance.now();raf=requestAnimationFrame(loop);
}
addEventListener("keydown",e=>{if(/^(input|textarea|select)$/i.test(e.target.tagName)||!$("#wrap"))return;const k=e.key.toLowerCase();
 if(["arrowup","arrowdown","arrowleft","arrowright","w","a","s","d"].includes(k)){if(!paused){keys.add(k);e.preventDefault()}}
 if((k=="e"||k==" "||k=="enter")&&!paused&&near){e.preventDefault();interact(near)}});
addEventListener("keyup",e=>keys.delete(e.key.toLowerCase()));
function setTarget(tx,ty){hero.tx=tx;hero.ty=ty;hero.path=planPath(hero.gx,hero.gy,tx,ty)}
function regIdx(gy){const R=REGS[room];return R?R.findIndex(x=>gy<x[0]):0}
const npcAt=(gx,gy,ig,r)=>NPCS.some(n=>n.room==room&&n!==ig&&Math.hypot(n.gx-gx,n.gy-gy)<(r||.85));
function planPath(sx,sy,tx,ty){
 const RN=NPCS.filter(n=>n.room==room&&n!==pending);
 const S=.5,Wc=Math.ceil(NX/S),Hc=Math.ceil(NY/S),ok=(i,j)=>i>=1&&j>=1&&i<Wc-1&&j<Hc-1&&!blocked((i+.5)*S,(j+.5)*S)&&!RN.some(n=>Math.hypot(n.gx-(i+.5)*S,n.gy-(j+.5)*S)<.85);
 const cell=(x,y)=>[Math.floor(x/S),Math.floor(y/S)];let[si,sj]=cell(sx,sy),[gi,gj]=cell(tx,ty);
 if(!ok(gi,gj)){let best=null,bd=1e9;for(let r=1;r<8&&!best;r++)for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){if(Math.max(Math.abs(a),Math.abs(b))!=r)continue;const i=gi+a,j=gj+b;if(ok(i,j)){const dd=a*a+b*b;if(dd<bd){bd=dd;best=[i,j]}}}if(!best)return[];[gi,gj]=best}
 const N=Wc*Hc,key=(i,j)=>j*Wc+i,G=new Float32Array(N).fill(1e9),FROM=new Int32Array(N).fill(-1),CL=new Uint8Array(N),OKC=new Int8Array(N);
 const okc=(i,j)=>{const k=key(i,j);if(!OKC[k])OKC[k]=ok(i,j)?1:-1;return OKC[k]>0};
 const h=(i,j)=>{const dx=Math.abs(i-gi),dy=Math.abs(j-gj);return Math.max(dx,dy)+.414*Math.min(dx,dy)};
 const hp=[],push=(f,k)=>{hp.push([f,k]);let n=hp.length-1;while(n){const q=(n-1)>>1;if(hp[q][0]<=hp[n][0])break;[hp[q],hp[n]]=[hp[n],hp[q]];n=q}},
  pop=()=>{const top=hp[0],last=hp.pop();if(hp.length){hp[0]=last;let n=0;for(;;){const l=2*n+1,r=l+1;let m=n;if(l<hp.length&&hp[l][0]<hp[m][0])m=l;if(r<hp.length&&hp[r][0]<hp[m][0])m=r;if(m==n)break;[hp[m],hp[n]]=[hp[n],hp[m]];n=m}}return top};
 const sk=key(si,sj),gk=key(gi,gj);G[sk]=0;push(h(si,sj),sk);let found=false,it=0;
 while(hp.length&&it++<60000){const[,ck]=pop();if(CL[ck])continue;if(ck==gk){found=true;break}CL[ck]=1;const ci=ck%Wc,cj=(ck/Wc)|0;
  for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){if(!a&&!b)continue;const ni=ci+a,nj=cj+b;if(ni<0||nj<0||ni>=Wc||nj>=Hc)continue;const nk=key(ni,nj);if(CL[nk]||!okc(ni,nj))continue;
   if(a&&b&&(!okc(ci+a,cj)||!okc(ci,cj+b)))continue;
   const ng=G[ck]+(a&&b?1.414:1);if(ng<G[nk]){G[nk]=ng;FROM[nk]=ck;push(ng+h(ni,nj),nk)}}}
 const from={get:k=>{const f=FROM[key(k[0],k[1])];return f<0?undefined:[f%Wc,(f/Wc)|0]}};
 if(!found)return[];
 let pts=[],cur=[gi,gj];while(cur&&!(cur[0]==si&&cur[1]==sj)){pts.push([(cur[0]+.5)*S,(cur[1]+.5)*S]);cur=from.get(cur)}
 pts.reverse();
 const los=(a,b)=>{const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.2);for(let k=1;k<n;k++){const qx=a[0]+(b[0]-a[0])*k/n,qy=a[1]+(b[1]-a[1])*k/n;if(blocked(qx,qy)||RN.some(m=>Math.hypot(m.gx-qx,m.gy-qy)<.85))return false}return true};
 const out=[];let from0=[sx,sy],idx=0;
 while(idx<pts.length){let far=idx;for(let k=pts.length-1;k>idx;k--){if(los(from0,pts[k])){far=k;break}}out.push(pts[far]);from0=pts[far];idx=far+1}
 return out}
let lastReg="";
// punto libero più vicino (spirale): evita che l'eroe resti dentro banchi, vetrine o altri solidi
function freeSpot(gx,gy){if(!blocked(gx,gy))return [gx,gy];for(let r=.25;r<70;r+=r<14?.25:1)for(let a=0;a<24;a++){const x=Math.max(.5,Math.min(NX-.5,gx+Math.cos(a/24*6.283)*r)),y=Math.max(.5,Math.min(NY-.5,gy+Math.sin(a/24*6.283)*r));if(!blocked(x,y)&&!NPCS.some(n=>n.room==room&&Math.hypot(n.gx-x,n.gy-y)<.9))return [x,y]}return [gx,gy]}
function unstick(){if(blocked(hero.gx,hero.gy)){const f=freeSpot(hero.gx,hero.gy);hero.gx=f[0];hero.gy=f[1];hero.path=[];hero.tx=null;return true}return false}
function enterRoom(r){const prev=room;room=r;[NX,NY]=DIMS[r];pending=null;hero.tx=null;hero.path=[];keys.clear();hover=null;
 const dd=DOORS.find(x=>x.room==r&&x.portal==prev);
 if(dd){const ln=dd.line!=null?dd.line:dd.wall=="E"?NX:dd.wall=="F"?NY:0;hero.gx=dd.wall=="L"?ln+2.4:dd.wall=="E"?ln-2.4:dd.p;hero.gy=dd.wall=="R"?ln+2.4:dd.wall=="F"?ln-2.4:dd.p}else if(isHall(r)){[hero.gx,hero.gy]=HALL_SPAWN}else{hero.gx=NX/2;hero.gy=r=="ext"?10:NY-1.5}
 unstick();lastReg=regKey(r,hero.gx,hero.gy);snapCam()}
function snapCam(){const t=camTarget();cam.x=t[0];cam.y=t[1];if(typeof G3!="undefined"&&G3)W3D.snap()}
function camTarget(){const x=px(hero.gx,hero.gy)-W/2,y=py(hero.gx,hero.gy)-H*.55;
 const minX=OX-NY*32-30,maxX=OX+NX*32+30-W,minY=OY-WH-40-(room=="ext"?240:0),maxY=OY+(NX+NY)*16+40-H;
 return[maxX<minX?(minX+maxX)/2:Math.max(minX,Math.min(maxX,x)),maxY<minY?(minY+maxY)/2:Math.max(minY,Math.min(maxY,y))]}
function interact(n){
 if(n.kind=="door"){if(n.locked){toast("🔒 Questa sala aprirà presto!");return}if(n.needs&&!S[n.needs]){toast("📣 Prima ascolta la professoressa!");return}enterRoom(n.portal);return}
 if(n.kind=="obj"){inspect(n);return}
 if(n.kind=="sign"){readSign(n);return}
 talk(n)}
function readSign(o){keys.clear();hero.tx=null;
 openOv(`<div class="center big pop">${o.emoji}</div><h2 class="center">${o.name}</h2><div class="card lesson" style="font-size:1.05rem;line-height:1.55"><span class="s">💡 ${o.txt}</span></div>${TTS.ok?`<button class="btn" id="sp">🔊 Ascolta</button>`:""}<button class="btn ghost" id="x">Chiudi</button>`);
 $("#x").onclick=()=>{TTS.stop();closeOv()};const sp=$("#sp");if(sp)sp.onclick=()=>TTS.say(o.name+". "+o.txt,null,false);if(S.voice)TTS.say(o.name+". "+o.txt,null,false)}
function inspect(o){
 const first=!S.found[o.id];if(first){S.found[o.id]=1;save();addXP(4)}if(typeof dOnce=="function")dOnce("obj",o.id);
 const newPh=PH_OBJ[o.id]&&learnPh(PH_OBJ[o.id]);
 const here=OBJS.filter(x=>x.room==o.room&&regKey(o.room,x.gx,x.gy)==regKey(o.room,o.gx,o.gy)),tot=here.length,got=here.filter(x=>S.found[x.id]).length,mg=MG[o.id]&&UQ[o.id];
 const done=S.games["og_"+o.id];
 openOv(`<div class="center big pop">${o.emoji}</div><h2 class="center">${o.name}</h2><div class="card lesson" style="font-size:1.05rem;line-height:1.55"><span class="s">${o.txt}</span></div>
 <div class="center" style="margin:6px">${first?"🔎 Nuovo oggetto scoperto! +4 XP · ":""}${PH_OBJ[o.id]?"💬 Frase imparata! · ":""}Scoperti in questa sala: ${got}/${tot}</div>
 ${mg?`<button class="btn green" id="mg">${S.unlock[o.id]?(mgAttesa()?"⏳ Mini gioco tra "+mgTra():"🎮 Gioca al mini gioco"+(done?" (già completato ✓)":"")):"🔒 Sblocca il mini gioco"}</button>`:""}
 ${TTS.ok?`<button class="btn" id="sp">🔊 Ascolta</button>`:""}<button class="btn ghost" id="x">Chiudi</button>`);
 $("#x").onclick=closeOv;const sp=$("#sp");if(sp)sp.onclick=()=>TTS.say(o.name+". "+o.txt,null,false);
 if($("#mg"))$("#mg").onclick=()=>{TTS.stop();if(!S.unlock[o.id])unlockQuiz(o);else if(!mgPausa())playObj(o)};
 if(S.voice)TTS.say(o.name+". "+o.txt,null,false);
}
function moveScreen(sx,sy,dist){const dg=(sx/32+sy/16)/2*dist,dh=(sy/16-sx/32)/2*dist,cl=(v,m)=>Math.max(.5,Math.min(m-.5,v));
 let ng=cl(hero.gx+dg,NX),nh=cl(hero.gy+dh,NY);
 const bl=(a,b)=>blocked(a,b)||NPCS.some(n=>{if(n.room!=room||n===pending)return false;const d1=Math.hypot(n.gx-a,n.gy-b);return d1<.85&&d1<Math.hypot(n.gx-hero.gx,n.gy-hero.gy)});
 if(!bl(ng,nh)){hero.gx=ng;hero.gy=nh;return true}
 if(!bl(ng,hero.gy)){hero.gx=ng;return true}
 if(!bl(hero.gx,nh)){hero.gy=nh;return true}
 unstick();
 return false}
function npcStep(dt){
 NPCS.forEach(n=>{if(n.room!=room)return;
  const dh=Math.hypot(n.gx-hero.gx,n.gy-hero.gy);
  if(dh<2.4){n.mv=false;n.tx=null;n.wait=1.5;n.flip=px(hero.gx,hero.gy)<px(n.gx,n.gy);return}
  if(n.tx==null){n.mv=false;n.wait-=dt;if(n.wait<=0){
    for(let k=0;k<12;k++){const a=n.hx+(Math.random()*2-1)*n.wr,b=n.hy+(Math.random()*2-1)*n.wr;
     let ok=a>1&&b>1&&a<NX-1&&b<NY-1&&Math.hypot(a-hero.gx,b-hero.gy)>1.6;
     for(let s=0;ok&&s<=8;s++)if(blocked(n.gx+(a-n.gx)*s/8,n.gy+(b-n.gy)*s/8))ok=false;
     if(ok){n.tx=a;n.ty=b;break}}
    if(n.tx==null)n.wait=1}return}
  const ex=n.tx-n.gx,ey=n.ty-n.gy,sx=(ex-ey)*32,sy=(ex+ey)*16,d=Math.hypot(sx,sy);
  if(d<6){n.tx=null;n.mv=false;n.wait=2+Math.random()*5;return}
  const st=Math.min(d,55*dt);let moved=false;
  for(const an of [0,.7,-.7,1.4,-1.4]){const ca=Math.cos(an),sa=Math.sin(an),ux=(sx*ca-sy*sa)/d,uy=(sx*sa+sy*ca)/d,ng=n.gx+(ux/32+uy/16)/2*st,nh=n.gy+(uy/16-ux/32)/2*st;
   if(blocked(ng,nh)||Math.hypot(ng-hero.gx,nh-hero.gy)<1.1||NPCS.some(o=>{if(o===n||o.room!=room)return false;const d1=Math.hypot(o.gx-ng,o.gy-nh);return d1<1.15&&d1<Math.hypot(o.gx-n.gx,o.gy-n.gy)}))continue;
   n.gx=ng;n.gy=nh;n.mv=true;moved=true;if(Math.abs(ux)>.05)n.flip=ux<0;break}
  if(!moved){n.tx=null;n.mv=false;n.wait=.6+Math.random()}})}
function loop(now){
 const dt=Math.min(.05,(now-last)/1000);last=now;
 if(!paused){
  let dx=0,dy=0;
  if(keys.has("arrowleft")||keys.has("a"))dx--;if(keys.has("arrowright")||keys.has("d"))dx++;
  if(keys.has("arrowup")||keys.has("w"))dy--;if(keys.has("arrowdown")||keys.has("s"))dy++;
  hero.mv=false;
  if(dx||dy){hero.tx=null;hero.path=[];pending=null;const l=Math.hypot(dx,dy);hero.mv=moveScreen(dx/l,dy/l,170*dt);if(dx)hero.flip=dx<0}
  else if(hero.tx!=null){const wp=hero.path&&hero.path.length?hero.path[0]:null,tx=wp?wp[0]:hero.tx,ty=wp?wp[1]:hero.ty,ex=tx-hero.gx,ey=ty-hero.gy,sx=(ex-ey)*32,sy=(ex+ey)*16,d=Math.hypot(sx,sy);
   if(d<8){if(wp)hero.path.shift();else hero.tx=null}else{const ox=hero.gx,oy=hero.gy,want=Math.min(d,170*dt);if(moveScreen(sx/d,sy/d,want)){hero.mv=true;if(Math.abs(sx)>2)hero.flip=sx<0;const got=Math.hypot(hero.gx-ox,hero.gy-oy)*30;if(got<want*.35){if(++hero.stk>12){hero.stk=0;if((hero.rp=(hero.rp||0)+1)<=3)hero.path=planPath(hero.gx,hero.gy,hero.tx,hero.ty);else{hero.tx=null;hero.path=[];hero.rp=0}}}else{hero.stk=0;hero.rp=0}}else if((hero.rp=(hero.rp||0)+1)<=3){hero.path=planPath(hero.gx,hero.gy,hero.tx,hero.ty)}else{hero.tx=null;hero.path=[];hero.rp=0}}}
  {const rk=regKey(room,hero.gx,hero.gy);if(rk!=lastReg)lastReg=rk}
  npcStep(dt);near=null;let bd=1.6;ents().forEach(n=>{const d=Math.hypot(n.gx-hero.gx,n.gy-hero.gy)-(n.kind=="obj"&&n.k!="wall"?.6:0);if(d<bd){bd=d;near=n}});
  const tb=$("#talk");if(tb){tb.style.display=near?"block":"none";if(near)tb.textContent=near.kind=="door"?(near.locked?"🔒 "+near.name:"🚪 "+near.name):near.kind=="sign"?`📋 Leggi: ${near.name}`:near.kind=="obj"?`🔎 Osserva: ${near.name}`:`💬 Parla con ${near.name}`}
  if(pending&&near==pending&&!hero.mv){const p=pending;pending=null;interact(p)}
 }
 const ct=camTarget();cam.x+=(ct[0]-cam.x)*Math.min(1,dt*6);cam.y+=(ct[1]-cam.y)*Math.min(1,dt*6);
 if(cx){if(G3)draw3(now/1000,dt);else draw(now/1000)}raf=requestAnimationFrame(loop);
}
// ---- disegno ----
const poly=(c,pts,fill,stroke)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=1;c.stroke()}};
const shade=(hex,k)=>{const n=parseInt(hex.slice(1),16),r=Math.max(0,Math.min(255,(n>>16)*k|0)),g=Math.max(0,Math.min(255,(n>>8&255)*k|0)),b=Math.max(0,Math.min(255,(n&255)*k|0));return`rgb(${r},${g},${b})`};
function isoBox(c,gx,gy,w,h,col){
 const P=(a,b,z)=>[px(a,b),py(a,b)-(z||0)];
 poly(c,[P(gx-w,gy+w),P(gx+w,gy+w),P(gx+w,gy+w,h),P(gx-w,gy+w,h)],shade(col,.82),"rgba(0,0,0,.22)");
 poly(c,[P(gx+w,gy-w),P(gx+w,gy+w),P(gx+w,gy+w,h),P(gx+w,gy-w,h)],shade(col,.65),"rgba(0,0,0,.22)");
 poly(c,[P(gx-w,gy-w,h),P(gx+w,gy-w,h),P(gx+w,gy+w,h),P(gx-w,gy+w,h)],col,"rgba(0,0,0,.18)")}
const P3=(a,b,z)=>[px(a,b),py(a,b)-(z||0)];
function wallQuad(c,wall,g,hw,z1,z2,fill,stroke,po){po=po??OFF;z1*=WZ;z2*=WZ;const A=wall=="R"?[g-hw,0]:wall=="P"?[g-hw,po]:wall=="Q"?[po,g-hw]:[0,g-hw],B=wall=="R"?[g+hw,0]:wall=="P"?[g+hw,po]:wall=="Q"?[po,g+hw]:[0,g+hw];poly(c,[P3(A[0],A[1],z1),P3(B[0],B[1],z1),P3(B[0],B[1],z2),P3(A[0],A[1],z2)],fill,stroke)}
function paintAt(c,wall,g,i,wo,fm,low,po){po=po??OFF;
 const PAINT=["#8aa7c7","#c79a6a","#7fae8a","#b46d6d","#a79ac7","#d9c27a"],EM={roma:["🏛️","🏺","🗿","⚔️","🌿","🦅"],egitto:["👁️","🐍","🦅","🪲","🔺","🌊"],preistoria:["🦴","🌋","🌿","🦕","🪨","🔥"],sumeri:["🧱","🌾","🐂","🌙","⭐","🏺"],hall:["🖼️","🌄","🏰","🎨","📜","🌳"],ext:["","","","","",""]};
 const z1=low?12:38,z2=low?52:98,hw=low?.42:.95;
 wallQuad(c,wall,g,hw,z1,z2,fm=="egitto"||fm=="preistoria"||fm=="sumeri"?"#7a5a1f":"#6b4a1f",undefined,po);wallQuad(c,wall,g,hw*.86,z1+4,z2-5,fm=="egitto"?"#e9d9a6":fm=="preistoria"?"#d8c7a3":fm=="sumeri"?"#dcc6a0":PAINT[i%6],undefined,po);
 const gx=wall=="L"?0:wall=="Q"?po:g,gy=wall=="R"?0:wall=="P"?po:g,x=px(gx,gy),y=py(gx,gy);c.fillStyle="#000";c.font=(low?18:24)+"px serif";c.textAlign="center";c.fillText(wo?wo.emoji:EM[fm][i%6],x,y-(low?26:44)+ (low?8:0));c.textAlign="left"}
function wallDecor(c){
 const th0=THEMES[regKey(room,0)],fm=fam(),isMap=!!REGS[room];
 const lens={R:NX,L:NY};
 ["R","L"].forEach(wall=>{
  if(room=="ext"&&wall=="L")return;
  const dp=DOORS.filter(d=>d.room==room&&d.wall==wall).map(d=>d.p);
  for(let g=2,i=0;g<lens[wall]-1;g+=3.2,i++){
   if(dp.some(p=>Math.abs(p-g)<2))continue;
   if(isMap&&wall=="L"&&[0,1,2,3].some(k=>g>17+OFF*k&&g<24+OFF*k))continue;
   const wo=OBJS.find(o=>o.room==room&&o.k=="wall"&&o.wall==wall&&o.wi==i),k=wo?0:(i+(wall=="R"?0:2))%3;
   if(wo&&(near==wo||hover==wo))wallQuad(c,wall,g,1.15,32,104,"rgba(255,226,120,.9)");
   if(room=="ext"){wallQuad(c,wall,g,.9,28,88,"#6b5b43");wallQuad(c,wall,g,.78,32,84,"#9bc3e0");continue}
   if(k==0||(fm=="egitto"||fm=="preistoria")&&k==1){paintAt(c,wall,g,i,wo,fm,false)}
   else if(k==1){wallQuad(c,wall,g,.55,24,108,["#7b2d8e","#b3282d","#2a6fd6"][i%3]);wallQuad(c,wall,g,.55,24,32,"#d4a017")}
   else{const x=px(wall=="L"?0:g,wall=="R"?0:g),y=py(wall=="L"?0:g,wall=="R"?0:g);c.fillStyle="#d4a017";c.beginPath();c.arc(x,y-46,14,0,7);c.fill();c.fillStyle="#000";c.font="18px serif";c.textAlign="center";c.fillText(fm=="egitto"?"☀️":fm=="preistoria"?"🦴":"🛡️",x,y-40);c.textAlign="left"}
  }});
 drawWindows(c);
 (room=="ext"?[[0,0,NX,0]]:[[0,0,NX,0],[0,0,0,NY]]).forEach(([a,b,a2,b2])=>{poly(c,[P3(a,b,0),P3(a2,b2,0),P3(a2,b2,12),P3(a,b,12)],shade(th0.wr,.8));poly(c,[P3(a,b,WH-8),P3(a2,b2,WH-8),P3(a2,b2,WH),P3(a,b,WH)],shade(th0.wr,.85))});
 const st=fm=="roma"?["#7b2d8e",WH-24,WH-16]:fm=="egitto"?["#2a9d8f",WH-24,WH-14]:fm=="preistoria"?["#c2410c",WH-24,WH-14]:fm=="sumeri"?["#1e40af",WH-24,WH-14]:null;
 if(st)[[0,0,NX,0],[0,0,0,NY]].forEach(([a,b,a2,b2])=>poly(c,[P3(a,b,st[1]),P3(a2,b2,st[1]),P3(a2,b2,st[2]),P3(a,b,st[2])],st[0]));
}
function isoRect(c,x0,x1,y0,y1,h,col){
 poly(c,[P3(x0,y1,0),P3(x1,y1,0),P3(x1,y1,h),P3(x0,y1,h)],shade(col,.85));
 poly(c,[P3(x1,y0,0),P3(x1,y1,0),P3(x1,y1,h),P3(x1,y0,h)],shade(col,.66));
 poly(c,[P3(x0,y0,h),P3(x1,y0,h),P3(x1,y1,h),P3(x0,y1,h)],shade(col,1.08))}
function drawSlab(c,x0,x1,y0,y1,fm){
 const th=THEMES[regKey(room,y1+.5)],h=62;isoRect(c,x0,x1,y0,y1,h,fm=="egitto"?"#d8c08a":fm=="preistoria"?"#a89478":fm=="sumeri"?"#c9b08a":"#d9d0c0");
 const PG=[1.2,2.6,4,5.2,13,14.4,15.8,17];
 PG.forEach((g,i)=>{if(g<x0||g>=x1)return;const wo=OBJS.find(o=>o.room==room&&o.k=="wall"&&o.wall=="P"&&(o.po||OFF)==y1&&Math.abs(o.p-g)<.05);
  if(wo&&(near==wo||hover==wo))wallQuad(c,"P",g,.6,8,56,"rgba(255,226,120,.95)",undefined,y1);paintAt(c,"P",g,i,wo,fm,true,y1)})}
function drawDoors2(c){
 DOORS.filter(d=>d.room==room).forEach(d=>{const[A,B]=doorPts(d),lk=!unlockedDoor(d),hh=64;
  const mid=[(A[0]+B[0])/2,(A[1]+B[1])/2-hh-18];
  c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(A[0],A[1]-hh);c.quadraticCurveTo(mid[0],mid[1]-8,B[0],B[1]-hh);c.lineTo(B[0],B[1]);c.closePath();c.fillStyle=lk?"#777":"#5a3a1c";c.fill();
  c.beginPath();c.moveTo(A[0]+6,A[1]);c.lineTo(A[0]+6,A[1]-hh+4);c.quadraticCurveTo(mid[0],mid[1]+2,B[0]-6,B[1]-hh+4);c.lineTo(B[0]-6,B[1]);c.closePath();c.fillStyle=lk?"#999":"#24150a";c.fill();
  c.textAlign="center";c.fillStyle="#000";c.font="24px serif";c.fillText(lk?"🔒":d.emoji,mid[0],mid[1]+22);
  c.font="bold 12px system-ui";const dn=d.portal&&LV_ORDER[d.portal]?d.name+" · "+secPct(d.portal)+"%":d.name,w=c.measureText(dn).width+14;c.fillStyle="#000b";c.beginPath();c.roundRect(mid[0]-w/2,mid[1]-14,w,19,6);c.fill();c.fillStyle="#fff";c.fillText(dn,mid[0],mid[1]);c.textAlign="left"});}
function drawRoom(c,t){
 if(LAY[room]){drawRoomLay(c);return}
 const map=!!REGS[room],R=map?REGS[room]:[[NY,room]],th0=THEMES[R[0][1]],fm=fam();
 let y0=0;if(room!="ext")R.forEach(r=>{const y1=Math.min(r[0],NY),th=THEMES[r[1]];poly(c,[P3(0,y0,0),P3(0,y1,0),P3(0,y1,WH),P3(0,y0,WH)],th.wl);y0=y1});
 poly(c,[P3(0,0,0),P3(NX,0,0),P3(NX,0,WH),P3(0,0,WH)],th0.wr);
 wainscot(c);wallDecor(c);if(room=="ext")drawFacade(c);
 c.strokeStyle="#0003";c.lineWidth=2;c.beginPath();c.moveTo(px(0,0),py(0,0));c.lineTo(px(0,0),py(0,0)-WH);c.stroke();

 drawDoors2(c);
 const x0=cam.x-60,x1=cam.x+W+60,y0c=cam.y-40,y1c=cam.y+H+40;
 for(let i=0;i<NX;i++)for(let j=0;j<NY;j++){const cx0=px(i+.5,j+.5),cy0=py(i+.5,j+.5);if(cx0<x0||cx0>x1||cy0<y0c||cy0>y1c)continue;
  const key=regKey(room,i+.5,j+.5),th=THEMES[key];const pt=key.endsWith("_c")?0:(key.length*7+(+(key.match(/\d$/)||[1])[0]))%3;let col=(pt==0?(i+j)%2:pt==1?i%2:((i>>1)+(j>>1))%2)?th.a:th.b;
  if(room=="ext"){if(j>=12)col=((i+j)%2?"#50535b":"#494c54");else if(j==11)col="#cfc9ba";else col=((i>>1)+(j>>1))%2?"#ddd6c4":"#d3ccb9"}
  if(isHall(room)){const ci=i+.5,cj=j+.5;if(!hallIn(ci,cj))col=(i+j)%2?"#8fcf6c":"#82c460";else if(Math.hypot(ci-56,cj-56)<4.6)col="#58b8e8";else if(Math.abs(ci-56)<2||Math.abs(cj-56)<2)col=(i+j)%2?"#b3222f":"#a41e2a"}if(room=="ext"&&(i>=5&&i<8))col=(i+j)%2?"#d9d3c3":"#cdc6b4";
  if(key.endsWith("_c")&&i>=6&&i<12)col=key.startsWith("roma")?((i+j)%2?"#b3222f":"#a41e2a"):key.startsWith("pre")?((i+j)%2?"#9a4a2a":"#8c4122"):((i+j)%2?"#2a9d8f":"#248a7e");
  if((key.startsWith("roma")&&!key.endsWith("_c")||key=="egitto"||key.startsWith("preistoria")&&!key.endsWith("_c")||key=="sumeri")&&i>=8&&i<10&&j>=8&&j<10)col=key.startsWith("roma")?"#7b2d8e":key=="egitto"?"#2a9d8f":key=="sumeri"?"#1e40af":"#c2410c";
  poly(c,[[px(i,j),py(i,j)],[px(i+1,j),py(i+1,j)],[px(i+1,j+1),py(i+1,j+1)],[px(i,j+1),py(i,j+1)]],col,"rgba(0,0,0,.07)")}
 drawBeams(c);
 if(room=="ext"){drawRoad(c);return}
 const thb=THEMES[regKey(room,NY-.5)];
 poly(c,[P3(0,NY,0),P3(NX,NY,0),P3(NX,NY,-12),P3(0,NY,-12)],shade(thb.b,.6));
 poly(c,[P3(NX,0,0),P3(NX,NY,0),P3(NX,NY,-12),P3(NX,0,-12)],shade(thb.b,.45));
}
// elementi del museo
function drawItem(c,k,gx,gy,emoji,t,act){
 const x=px(gx,gy),y=py(gx,gy);c.fillStyle="rgba(0,0,0,.16)";c.beginPath();c.ellipse(x+2,y+2,k=="bench"?38:22,k=="bench"?15:9,0,0,7);c.fill();c.fillStyle="#000";c.textAlign="center";
 if(k=="plant"){c.font=(emoji=="🌳"?"90":"40")+"px serif";c.fillText(emoji||"🪴",x,y-4);return}
 if(k=="bench"){[-.7,.7].forEach(o=>isoBox(c,gx+o,gy,.1,10,"#5a3f1f"));boxZ(c,gx-.95,gx+.95,gy-.4,gy+.4,10,15,"#c28a4a");boxZ(c,gx-.95,gx+.95,gy-.45,gy-.32,15,32,"#a9733a");return}
 if(k=="desk"){isoBox(c,gx,gy,.66,26,"#a8672a");poly(c,[[px(gx-.66,gy+.66),py(gx-.66,gy+.66)-26],[px(gx+.66,gy+.66),py(gx+.66,gy+.66)-26],[px(gx+.66,gy+.66),py(gx+.66,gy+.66)-30],[px(gx-.66,gy+.66),py(gx-.66,gy+.66)-30]],"#f1d9a8");
  if(emoji){c.font="28px serif";c.fillText(emoji,x,y-38);c.font="bold 11px system-ui";const w=c.measureText("RECEPTION").width+12;c.fillStyle="#2a6fd6";c.beginPath();c.roundRect(x-w/2,y-18,w,15,4);c.fill();c.fillStyle="#fff";c.fillText("RECEPTION",x,y-7)}return}
 if(k=="case"){isoBox(c,gx,gy,.5,20,"#6d5d4b");
   c.fillStyle="#000";c.font="30px serif";c.fillText(emoji,x,y-26);
   const P=(a,b,z)=>[px(a,b),py(a,b)-z],w=.5;
   poly(c,[P(gx-w,gy+w,20),P(gx+w,gy+w,20),P(gx+w,gy+w,64),P(gx-w,gy+w,64)],"rgba(190,230,255,.28)","rgba(255,255,255,.6)");
   poly(c,[P(gx+w,gy-w,20),P(gx+w,gy+w,20),P(gx+w,gy+w,64),P(gx+w,gy-w,64)],"rgba(150,200,235,.3)","rgba(255,255,255,.5)");
   poly(c,[P(gx-w,gy-w,64),P(gx+w,gy-w,64),P(gx+w,gy+w,64),P(gx-w,gy+w,64)],"rgba(220,240,255,.35)","rgba(255,255,255,.6)");return}
 if(k=="plinth"){isoBox(c,gx,gy,.45,30,"#b9ae98");c.fillStyle="#000";c.font="44px serif";c.fillText(emoji,x,y-32);return}
 // stand
 isoBox(c,gx,gy,.42,10,"#5a4a38");c.fillStyle="#6b5a45";c.fillRect(x-3,y-62,6,52);c.fillStyle="#000";c.font="46px serif";c.fillText(emoji,x,y-42);
}
function draw(t){
 const c=cx;c.setTransform(QS,0,0,QS,0,0);c.textAlign="left";
 c.fillStyle=gardenPal().a;c.fillRect(0,0,W,H)
 c.save();c.translate(-Math.round(cam.x),-Math.round(cam.y));
 const L=[];c.save();drawGarden(c,L);c.restore();
 drawRoom(c,t);
 if(room=="ext")extItems(c,L);
 (PART[room]||[]).forEach(r=>{for(let x=r[0];x<r[1]-1e-6;x+=1){const xe=Math.min(x+1,r[1]);L.push({d:x+r[2],f:()=>drawSlab(c,x,xe,r[2],r[3],fam())})}});
 (DECOR[room]||[]).forEach(d=>L.push({d:d.gx+d.gy,f:()=>drawItem(c,d.k,d.gx,d.gy,d.emoji,t)}));
 ents().forEach(n=>{
  if(n.kind=="door")return;
  const x=px(n.gx,n.gy),y=py(n.gx,n.gy),act=near==n||hover==n;
  if(n.k=="wall")return;
  if(n.kind=="sign"){L.push({d:n.gx+n.gy,f:()=>drawItem(c,"stand",n.gx,n.gy,"📋",t)});return}
  if(n.kind=="obj"){L.push({d:n.gx+n.gy,f:()=>{
    if(act){const pulse=.5+.5*Math.sin(t*4);c.fillStyle=`rgba(255,226,120,${.45+.25*pulse})`;c.beginPath();c.ellipse(x,y-2,44,21,0,0,7);c.fill()}
    drawItem(c,n.k,n.gx,n.gy,n.emoji,t,act);
    if(act){c.font="bold 12px system-ui";c.textAlign="center";const lb=`🔎 ${n.name}`,w=c.measureText(lb).width+14;c.fillStyle="#000c";c.beginPath();c.roundRect(x-w/2,y-96,w,20,6);c.fill();c.fillStyle="#fff";c.fillText(lb,x,y-82)}
    c.textAlign="left"}})}
  else L.push({d:n.gx+n.gy,f:()=>{
   if(act&&near==n){c.fillStyle="rgba(255,226,120,.3)";c.beginPath();c.ellipse(x,y,26,11,0,0,7);c.fill()}
   c.fillStyle="rgba(0,0,0,.2)";c.beginPath();c.ellipse(x,y+1,15,6,0,0,7);c.fill();person(c,x,y,n.look,t+n.hx,n.mv,1,n.flip);
   c.textAlign="center";c.font="bold 12px system-ui";const w=c.measureText(n.name).width+12;c.fillStyle="#000a";c.fillRect(x-w/2,y+6,w,17);c.fillStyle="#fff";c.fillText(n.name,x,y+18);if(n.lv){c.fillStyle=lvCol(n);c.beginPath();c.arc(x-w/2-9,y+14.5,8,0,7);c.fill();c.strokeStyle="#fff";c.lineWidth=2;c.stroke();c.fillStyle=n.lv>5&&n.lv<=10?"#3a2a00":"#fff";c.font="bold 10px system-ui";c.fillText(n.lv,x-w/2-9,y+18);}
   let m=n.chat?"💬":n.game&&!n.lessons.length?"🎮":!n.lessons.length?"⏳":lesDone(n)==n.lessons.length?"✅":"❗";
   if(n.id=="prof"&&!S.briefed)m="❗";c.fillStyle="#000";c.font="22px serif";c.fillText(m,x,y-86+Math.sin(t*3+n.hx)*3);c.textAlign="left"}})});
 L.push({d:hero.gx+hero.gy,f:()=>{const x=px(hero.gx,hero.gy),y=py(hero.gx,hero.gy);c.fillStyle="rgba(0,0,0,.2)";c.beginPath();c.ellipse(x,y+1,15,6,0,0,7);c.fill();person(c,x,y,heroLook(),t,hero.mv,1.05,hero.flip);c.textAlign="center";c.font="bold 12px system-ui";c.fillStyle="#2b2438";c.fillText(S.nome,x,y-86);c.textAlign="left"}});
 L.sort((a,b)=>a.d-b.d).forEach(o=>o.f());
 OBJS.filter(o=>o.room==room&&o.k=="wall"&&(near==o||hover==o)).forEach(o=>{const[x,y]=anchor(o);c.font="bold 12px system-ui";c.textAlign="center";const lb=`🔎 ${o.name}`,w=c.measureText(lb).width+14;c.fillStyle="#000c";c.beginPath();c.roundRect(x-w/2,y-62,w,20,6);c.fill();c.fillStyle="#fff";c.fillText(lb,x,y-48);c.textAlign="left"});
 if(hero.tx!=null&&!pending){c.strokeStyle="#7c4dffcc";c.lineWidth=3;c.beginPath();c.ellipse(px(hero.tx,hero.ty),py(hero.tx,hero.ty),14,7,0,0,7);c.stroke()}
 c.restore();
 drawHudPills(c);
 c.textAlign="left";
}
function drawHudPills(c){
 c.font="bold 15px system-ui";c.fillStyle="#000a";c.textAlign="center";const rk=regKey(room,hero.gx,hero.gy),tt=THEMES[rk].title+(LV_ORDER[room]?" · "+secPct(room)+"%":"");const tw=c.measureText(tt).width+20;c.beginPath();c.roundRect(W/2-tw/2,8,tw,24,8);c.fill();c.fillStyle="#fff";c.fillText(tt,W/2,25);
 const here=OBJS.filter(o=>o.room==room&&regKey(room,o.gx,o.gy)==rk);if(here.length){const s=`🔎 Oggetti scoperti: ${here.filter(o=>S.found[o.id]).length}/${here.length}`;c.font="13px system-ui";const w=c.measureText(s).width+18;c.fillStyle="#000a";c.beginPath();c.roundRect(W/2-w/2,36,w,22,8);c.fill();c.fillStyle="#fff";c.fillText(s,W/2,51)}
 c.textAlign="left"}
// ================= STORIA D'APERTURA =================
function dialog(lines,onEnd){
 let i=0;const show=()=>{
  if(i>=lines.length){TTS.stop();onEnd&&onEnd();return}
  const l=lines[i++],who=l.who?NPCS.find(n=>n.id==l.who):null;
  openOv(`<div class="npcrow">${who?portHTML(who.id):`<div class="port" style="display:flex;align-items:center;justify-content:center;font-size:3rem">${l.em||"🚌"}</div>`}<div class="bubble"><b>${who?who.name:"Narratore"}</b><br>${l.txt.replace(/\{n\}/g,S.nome)}</div></div><button class="btn" id="nx">${i<lines.length?"Avanti ▶":"Ok"}</button>`);
  $("#nx").onclick=show;if(S.voice)TTS.say(l.txt.replace(/\{n\}/g,S.nome),null,who?!!who.f:false)};
 show()}
function story(){
 room="ext";[NX,NY]=DIMS.ext;hero.gx=6;hero.gy=10.5;snapCam();
 dialog([
  {em:"🚌",txt:"Oggi è il grande giorno: la gita scolastica al Museo della Storia! Il pullman si ferma davanti all'ingresso e tutta la classe scende nel piazzale."},
  {who:"prof",txt:"Eccoci arrivati, ragazzi! Scendete con ordine e restate vicini."},
  {who:"luca",txt:"Ehi {n}, hai visto che edificio enorme? Dicono che dentro ci siano intere epoche!"},
  {who:"sofia",txt:"Io non vedo l'ora! Andiamo a parlare con la prof, di sicuro ha qualcosa da dirci."}
 ],()=>{S.intro=true;save();closeOv();screenWorld()});
}
function profTalk(n){
 if(!S.briefed)dialog([
  {who:"prof",txt:"Bene {n}, ascoltami! Oggi non sarà una visita noiosa: ogni sala del museo è un mondo da esplorare."},
  {who:"prof",txt:"Nelle sale troverete persone che vi insegneranno la storia con lezioni ed esercizi."},
  {who:"prof",txt:"Attenzione: tra tutte le teche e i quadri, alcuni oggetti nascondono informazioni importanti. Avvicinatevi o passateci sopra con il mouse: se si illuminano, potete esaminarli. Se non li trovate, potreste non saper rispondere ad alcune domande delle lezioni. Se li trovate, guadagnate punti extra!"},
  {who:"prof",txt:"Quando avrete finito io vi aspetto qui. Ora entrate pure: l'ingresso è aperto. Buon divertimento!"}
 ],()=>{S.briefed=true;save();closeOv();toast("🚪 Ora puoi entrare nel museo!")});
 else dialog([{who:"prof",txt:"Che aspetti, {n}? Entra e divertiti! Ricorda di cercare gli oggetti che brillano."}],closeOv);
}
