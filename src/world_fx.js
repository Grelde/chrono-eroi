// ===== Esterno con giardini, finestre, % per argomento, mappa =====
const hsh=(i,j)=>{let h=(i*73856093)^(j*19349663);h=(h^(h>>>13))*1274126177;return(h^(h>>>16))>>>0};
const GARD={indo:{a:"#9fbf6a",b:"#95b560",t:["🌳","🌴","🌳"],f:["🪷","🌼","🪨"]},vedica:{a:"#9fbf6a",b:"#95b560",t:["🌳","🌴","🌳"],f:["🪷","🌼","🪨"]},maurya:{a:"#9fbf6a",b:"#95b560",t:["🌳","🌴","🌳"],f:["🪷","🌼","🪨"]},hindukush:{a:"#a7bf7a",b:"#9db570",t:["🌲","🌳","🌲"],f:["🌼","🪨","🌸"]},babilonesi:{a:"#9fbf6a",b:"#95b560",t:["🌴","🌳","🌴"],f:["🌾","🌼","🪨"]},micenei:{a:"#a9bf72",b:"#9fb568",t:["🫒","🌲","🫒"],f:["🌸","🌼","🪨"]},fenici:{a:"#a9bf72",b:"#9fb568",t:["🌲","🌴","🌲"],f:["🌼","🐚","🪨"]},han:{a:"#8fbf6a",b:"#85b560",t:["🌳","🎋","🌲"],f:["🌸","🪷","🪨"]},cina:{a:"#8fbf6a",b:"#85b560",t:["🌳","🎋","🌲"],f:["🌸","🪷","🪨"]},assiri:{a:"#9fbf6a",b:"#95b560",t:["🌳","🌴","🌳"],f:["🌾","🌼","🪨"]},roma:{a:"#7fb85c",b:"#74ad54",t:["🌳","🌲","🌳"],f:["🌷","🌼","🌹"]},egitto:{a:"#e8d49b",b:"#e0c98c",t:["🌴","🌴","🌵"],f:["🪨","🌵","🌾"]},preistoria:{a:"#6fa152",b:"#659749",t:["🌲","🌿","🌴"],f:["🍄","🌾","🪨"]},sumeri:{a:"#cdbb7e",b:"#c3b072",t:["🌴","🌴","🌾"],f:["🌾","🪨","🌾"]},def:{a:"#86c064",b:"#7bb65a",t:["🌳","🌲","🌳"],f:["🌷","🌼","🌸"]}};
function gardenPal(){const f=fam();return GARD[f]||GARD.def}
// disegna prato e piante attorno all'edificio; restituisce gli elementi davanti all'edificio da ordinare con gli altri
function drawGarden(c,L){
 const g=gardenPal(),M=24,x0=cam.x-70,x1=cam.x+W+70,y0=cam.y-120,y1=cam.y+H+80,front=[];
 for(let i=-M;i<NX+M;i++)for(let j=-M;j<NY+M;j++){
  const LY=LAY[room];if(LY?[...LY.rooms,...LY.cors].some(r=>i+.5>r.x0&&i+.5<r.x1&&j+.5>r.z0&&j+.5<r.z1):(i>=0&&i<NX&&j>=0&&j<NY))continue;
  const cx0=px(i+.5,j+.5),cy0=py(i+.5,j+.5);if(cx0<x0||cx0>x1||cy0<y0||cy0>y1)continue;
  if(room=="ext"&&j<3&&i>-6&&i<NX+6)continue;
  const h=hsh(i+50,j+50);
  const path=(i>=0&&i<NX&&j>=NY&&j<NY+3)||(j>=0&&j<NY&&i>=NX&&i<NX+2.5)&&false;
  const dx=i<0?-i:i>=NX?i-NX+1:0,dy=j<0?-j:j>=NY?j-NY+1:0,dm=LY?Math.min(...[...LY.rooms,...LY.cors].map(r=>Math.ceil(Math.max(r.x0-i-1,i-r.x1+1,r.z0-j-1,j-r.z1+1,0)))):Math.max(dx,dy),ex=room=="ext",road=ex&&j>=12&&j<16,stone=ex?(road||(j==11)):dm<=3;
  const col=road?((i+j)%2?"#50535b":"#494c54"):stone&&ex?"#cfc9ba":stone?(((i>>1)+(j>>1))%2?"#ddd5c3":"#d2cab7"):((i+j)%2?g.a:g.b);
  poly(c,[[px(i,j),py(i,j)],[px(i+1,j),py(i+1,j)],[px(i+1,j+1),py(i+1,j+1)],[px(i,j+1),py(i,j+1)]],col);
  const fr=i>=NX||j>=NY;if(!ex&&dm==4){const hd=()=>isoBox(c,i+.5,j+.5,.52,15,"#2f9a45");if((i+j)%9!=0){if(fr)L.push({d:i+j+.5,f:hd});else hd()}continue}
  if(stone||path)continue;
  const near2=(i>=-2&&i<NX+2&&j>=-2&&j<NY+2);
  const r=h%100,d=i+j+.5,x=px(i+.5,j+.5),y=py(i+.5,j+.5);
  let it=null;
  if(!near2&&r<9)it=[g.t[h%3],125];else if(near2&&r<5)it=["🌿",50];else if(r<17)it=[g.f[h%3],30];
  if(!it)continue;
  const f=()=>{c.fillStyle="#000";c.textAlign="center";c.font=it[1]+"px serif";c.fillText(it[0],x,y-2);c.textAlign="left"};
  if(fr)L.push({d,f});else f()}
 // fontana nel prato davanti all'ingresso
 return front}
function winSpots(){const out=[];if(room=="ext"||LAY[room])return out;const isMap=!!REGS[room],lens={R:NX,L:NY};
 ["R","L"].forEach(wall=>{const dp=DOORS.filter(d=>d.room==room&&d.wall==wall).map(d=>d.p);
  for(let g=3.6;g<lens[wall]-1;g+=3.2){if(dp.some(p=>Math.abs(p-g)<1.8))continue;if(isMap&&wall=="L"&&[0,1,2,3].some(k=>g>16+OFF*k&&g<25+OFF*k))continue;out.push([wall,g])}});return out}
// finestre trasparenti: dentro il vetro si ridisegna il giardino che c'è dietro
function drawWindows(c){
 const ws=winSpots();if(!ws.length)return;
 const quad=(wall,g,hw,z1,z2)=>{const A=wall=="R"?[g-hw,0]:[0,g-hw],B=wall=="R"?[g+hw,0]:[0,g+hw];return[P3(A[0],A[1],z1*WZ),P3(B[0],B[1],z1*WZ),P3(B[0],B[1],z2*WZ),P3(A[0],A[1],z2*WZ)]};
 ws.forEach(([wall,g])=>wallQuad(c,wall,g,.64,30,104,"#5a3f1f"));
 c.save();c.beginPath();ws.forEach(([wall,g])=>{const q=quad(wall,g,.52,35,99);q.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath()});c.clip();
 c.fillStyle=gardenPal().a;c.fillRect(cam.x-50,cam.y-150,W+100,H+300);drawGarden(c,[]);
 c.fillStyle="rgba(200,230,255,.16)";c.fillRect(cam.x-50,cam.y-150,W+100,H+300);c.restore();
 ws.forEach(([wall,g])=>{
  const q=quad(wall,g,.52,35,99);poly(c,[q[0],q[1],[q[1][0]+(q[2][0]-q[1][0])*.35,q[1][1]+(q[2][1]-q[1][1])*.35],[q[0][0]+(q[3][0]-q[0][0])*.55,q[0][1]+(q[3][1]-q[0][1])*.55]],"rgba(255,255,255,.14)");
  wallQuad(c,wall,g,.52,66,69,"#5a3f1f");wallQuad(c,wall,g,.035,35,99,"#5a3f1f");wallQuad(c,wall,g,.74,28,33,"#efe6d2")})}
function drawBeams(c){winSpots().forEach(([wall,g])=>{const q=wall=="R"?[[g-.5,0],[g+.5,0],[g+2.8,3.4],[g+1.8,3.4]]:[[0,g-.5],[0,g+.5],[3.4,g+2.8],[3.4,g+1.8]];poly(c,q.map(p=>P3(p[0],p[1],0)),"rgba(255,246,205,.2)")})}
function wainscot(c){[["R",NX],["L",NY]].filter(w=>!(room=="ext"&&w[0]=="L")).forEach(([wall,len])=>{wallQuad(c,wall,len/2,len/2,0,32,"rgba(70,45,20,.16)");wallQuad(c,wall,len/2,len/2,32,36,"rgba(255,255,255,.4)");wallQuad(c,wall,len/2,len/2,0,5,"rgba(60,40,20,.25)")})}
// ----- completamento per argomento -----
const SECS=MWINGS.map(w=>({id:w[0],name:w[1],emoji:w[2],n:w[6],arm:w[3]}));
function lvPct(ids){let d=0,t=0;ids.forEach(id=>{const n=NPCS.find(x=>x.id==id);if(n){d+=lesDone(n);t+=Math.max(n.lessons.length,15)}else t+=15});return t?Math.round(d/t*100):0}
const secPct=s=>LV_ORDER[s]?lvPct(LV_ORDER[s]):0;
// ----- mappa vista dall'alto: pianta vera delle sale, clic per andarci -----
let mapTab=null;
const isoP=(gx,gy)=>[gx-gy,(gx+gy)/2];
function mapGo(f,gx,gy,label){
 if(!S.briefed){toast("📣 Prima ascolta la professoressa!");return}
 if(room!=f)enterRoom(f);
 // cerca un punto libero vicino a quello scelto
 let best=null;for(let r=0;r<9&&!best;r+=.5)for(let a=0;a<16&&!best;a++){const x=gx+Math.cos(a/16*6.283)*r,y=gy+Math.sin(a/16*6.283)*r;if(!blocked(x,y)&&!(typeof npcAt=="function"&&npcAt(x,y)))best=[x,y]}
 if(best){hero.gx=best[0];hero.gy=best[1]}hero.path=[];hero.tx=null;pending=null;lastReg=regKey(room,hero.gx,hero.gy);snapCam();closeOv();if(label)toast("📍 "+label)}
// pianta unica del museo: le ali hanno la forma vera delle loro sale (LAYDEF) e si incastrano come pezzi di Tetris intorno all'atrio
const WCOL={cina:"#b91c1c",han:"#1f3a5f",indo:"#b45309",vedica:"#c2410c",maurya:"#1e3a8a",hindukush:"#1d4e89",preistoria:"#c8743a",sumeri:"#2563eb",assiri:"#0f766e",babilonesi:"#1d4ed8",micenei:"#be123c",fenici:"#7e22ce",egitto:"#d9a21b",grecia:"#3b8fd9",roma:"#d6334a",medioevo:"#9b4dca",persia:"#8a5a12",arabia:"#b08d3c",etruschi:"#a0522d",norreni:"#4b6584",steppe:"#6b8e23",marcopolo:"#c0392b",kush:"#8e5b2a",mali:"#c27c0e",kilwa:"#16838f",olmechi:"#5d6d3a",maya:"#2e8b57",aztechi:"#b03a2e",inca:"#9c6b1f"};
// MAPPA. Vista d'insieme: la croce del museo in scala (unità di gioco), con una scheda per ogni ala accanto alla sua porta.
// Vista di un'ala: le sue sale come caselle, nella forma vera (LAYDEF). Tocca una scheda per aprire l'ala, una sala per andarci.
let mapV=null,mapWing=null;
const mapEsc=t=>String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;");
const mapWrap=(t,n,max=3)=>{const w=String(t).split(" "),L=[""];w.forEach(x=>{if((L[L.length-1]+" "+x).trim().length>n&&L[L.length-1])L.push(x);else L[L.length-1]=(L[L.length-1]+" "+x).trim()});if(L.length>max){L[max-1]=L.slice(max-1).join(" ");L.length=max;if(L[max-1].length>n)L[max-1]=L[max-1].slice(0,n-1)+"…"}return L};
const mR=(x,y,w,h,f,st,sw,ex="")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${st?`stroke="${st}" stroke-width="${sw}"`:""} ${ex}/>`;
const mT=(x,y,t,fs,ex="")=>`<text x="${x}" y="${y}" font-size="${fs}" ${ex}>${t}</text>`;
const mOL='stroke="rgba(0,0,0,.4)" stroke-width=".35" paint-order="stroke"';
// rettangolo della scheda di un'ala: lungo 10 sulla parete, profondo D verso l'esterno della croce
const wingCard=d=>{const D=d.sec=="preistoria"?8:13,ln=d.line,lo=d.p-5;return d.wall=="L"?[ln-D,lo,D,10]:d.wall=="R"?[lo,ln-D,10,D]:d.wall=="E"?[ln,lo,D,10]:[lo,ln,10,D]};
function museumPlan(){
 const N=HALL_N,out=[],hd=DOORS.filter(d=>d.room=="hall"&&d.sec);
 const cross=`M${HA0} 0H${HA1}V${HC0}H${HC1}V${HA0}H${N}V${HA1}H${HC1}V${HC1}H${HA1}V${N}H${HA0}V${HC1}H${HC0}V${HA1}H0V${HA0}H${HC0}V${HC0}H${HA0}Z`;
 out.push(mR(-16,-16,N+32,N+32,"#dcebd2"));
 // giardini negli angoli
 for(let i=0;i<40;i++){const x=(i*37%N),y=(i*61%N);if(hallIn(x,y,-14))continue;out.push(mT(x,y,i%2?"🌳":"🌿",3.2,'text-anchor="middle" opacity=".55"'))}
 out.push(`<path d="${cross}" fill="#f3e9d2" stroke="#3d3d3d" stroke-width="1.1"/>`);
 // tappeto e fontana
 out.push(mR(HA0+6,1,4,N-2,"#b3222f33")+mR(1,HA0+6,N-2,4,"#b3222f33")+`<circle cx="56" cy="56" r="4.4" fill="#8fd0f0" stroke="#b39a6a" stroke-width=".5"/>`+mT(56,57.4,"⛲",4,'text-anchor="middle"'));
 // bracci cliccabili (si va nel punto di mezzo del braccio)
 ARMS.forEach(a=>{const [x,z]=a.mid,vert=a.id=="n"||a.id=="s",bx=vert?[HA0,a.id=="n"?0:HC1,16,HC0]:[a.id=="w"?0:HC1,HA0,HC0,16];
  out.push(`<g class="mgo" data-f="hall" data-x="${x}" data-z="${z}" data-l="${mapEsc(a.name)}" style="cursor:pointer">${mR(...bx,"rgba(0,0,0,0)")}`+(vert?mT(x,a.id=="n"?HC0-2:HC1+4.6,mapEsc(a.emoji+" "+a.name.toUpperCase()),1.9,`text-anchor="middle" font-weight="800" fill="${a.col}"`):mT(a.id=="w"?HC0-2:HC1+2,HA0+3.4,mapEsc(a.emoji+" "+a.name.toUpperCase()),1.9,`text-anchor="${a.id=="w"?"end":"start"}" font-weight="800" fill="${a.col}"`))+"</g>")});
 out.push(`<g class="mgo" data-f="hall" data-x="${HALL_SPAWN[0]}" data-z="${HALL_SPAWN[1]}" data-l="Rotonda del museo" style="cursor:pointer">${mR(HC0+.6,HC0+.6,HC1-HC0-1.2,HC1-HC0-1.2,"rgba(0,0,0,0)")}${mT(56,HC1-3,"ROTONDA",2.2,'text-anchor="middle" font-weight="800" fill="#b8a27a" letter-spacing=".6"')}${mT(46,67.2,"🛎️",3,'text-anchor="middle"')}</g>`);
 OBJS.filter(o=>o.room=="hall"&&o.k!="wall").forEach(o=>out.push(`<circle cx="${o.gx}" cy="${o.gy}" r="1.6" fill="${S.found&&S.found[o.id]?"#ffe27a":"#fff8e8"}" stroke="#b39a6a" stroke-width=".3"/>`+mT(o.gx,o.gy+.7,o.emoji,1.9,'text-anchor="middle"')));
 // schede delle ali
 hd.forEach(d=>{const sc=SECS.find(x=>x.id==d.sec);if(!sc)return;const [x,y,w,h]=wingCard(d),open=!d.locked&&LAY[sc.id],col=WCOL[sc.id]||"#888",cx=x+w/2,cy=y+h/2,here=room==sc.id;
  const pct=open?secPct(sc.id):0,lines=mapWrap(sc.name,w>h?13:10);
  let g=`<g class="mgo" data-w="${open?sc.id:""}" data-l="${mapEsc(sc.name)}" style="cursor:pointer">`+mR(x,y,w,h,open?col:"#dfd9cf","#3d3d3d",.6,'rx="1.2"');
  if(open)g+=mR(x+.6,y+.6,w-1.2,h-1.2,"none","rgba(255,255,255,.55)",.35,'rx=".8"');
  // passaggio verso la porta
  const pd=d.wall=="L"?[d.line-1,d.p-1.3,1.4,2.6]:d.wall=="R"?[d.p-1.3,d.line-1,2.6,1.4]:d.wall=="E"?[d.line-.4,d.p-1.3,1.4,2.6]:[d.p-1.3,d.line-.4,2.6,1.4];g+=mR(...pd,open?col:"#cfc8bc");
  const fc=open?"#fff":"#6f6a60",top=cy-(lines.length*1.9+5.2)/2;
  g+=mT(cx,top+3,sc.emoji,3.4,'text-anchor="middle"');
  lines.forEach((l,j)=>g+=mT(cx,top+5.4+j*1.9,mapEsc(l),1.55,`text-anchor="middle" font-weight="800" fill="${fc}" ${open?mOL:""}`));
  g+=mT(cx,top+5.6+lines.length*1.9,open?pct+"%":"🔒 presto",1.4,`text-anchor="middle" fill="${fc}" ${open?mOL:""}`);
  if(here)g+=mT(x+w-1.8,y+3.4,"📍",3.2,'text-anchor="middle" class="pin"');
  out.push(g+"</g>")});
 if(room=="hall")out.push(mT(hero.gx,hero.gy,"📍",4.4,'text-anchor="middle" class="pin"'));
 const X0=-16,Y0=-16,Wd=N+32,Hd=N+32;
 return {svg:`<svg viewBox="${X0} ${Y0} ${Wd} ${Hd}" width="${Wd*4}" height="${Hd*4}" style="display:block;background:#dcebd2;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;transform-origin:0 0">${out.join("")}</svg>`,X0,Y0,Wd,Hd}}
// pianta di una sola ala: caselle nella forma vera delle sale
function wingPlan(id){
 const C=30,out=[],cl=[],sc=SECS.find(x=>x.id==id),L=LAY[id],col=WCOL[id]||"#888",dirs=LAYDEF[id]||"";
 const tit=k=>(THEMES[k]&&THEMES[k].title||"").replace(/^[^·]*·\s*/,"");
 let x=0,y=0;const cs=[[0,0]];[...dirs].forEach(d=>{d=="x"?x++:y++;cs.push([x,y])});
 const gap=(a,b,c,w=8)=>{const [ax,ay]=a,[bx,by]=b;if(ax!=bx){const X=Math.max(ax,bx)*C,Y=ay*C+C/2;return mR(X-1.4,Y-w/2,2.8,w,c)}const Y=Math.max(ay,by)*C,X=ax*C+C/2;return mR(X-w/2,Y-1.4,w,2.8,c)};
 // porta verso il museo, a sinistra della prima sala
 out.push(`<g class="mgo" data-f="hall" data-back="1" style="cursor:pointer">${mR(-13,C/2-7,11,14,"#f3e9d2","#3d3d3d",.8,'rx="1.5"')}${mT(-7.5,C/2-.6,"🏛️",5,'text-anchor="middle"')}${mT(-7.5,C/2+4.6,"MUSEO",2.2,'text-anchor="middle" font-weight="800" fill="#6f6a60"')}</g>`);
 cl.push(mR(-2,C/2-3,2.6,6,"#f3e9d2"));
 L.rooms.forEach((r,i)=>{const [cx,cy]=cs[i]||cs[cs.length-1],X=cx*C,Y=cy*C,num=sc.n*100+i+1;
  const inside=o=>o.room==id&&inR(r,o.gx,o.gy,-.3),tea=NPCS.filter(n=>inside(n)&&n.lessons&&n.lv),here=room==id&&inR(r,hero.gx,hero.gy,-.01);
  const q=tea.length?lvPct(tea.map(n=>n.id)):0,ob=OBJS.filter(o=>inside(o)&&o.k!="wall"),fd=ob.filter(o=>S.found&&S.found[o.id]).length;
  let g=`<g class="mgo" data-f="${id}" data-x="${(r.x0+r.x1)/2}" data-z="${r.z0+(r.z1-r.z0)*.8}" data-l="${num} · ${mapEsc(tit(r.key))}" style="cursor:pointer">`+mR(X,Y,C,C,col+(i%2?"c8":"f0"),"#3d3d3d",.8);
  if(here)g+=mR(X+1.6,Y+1.6,C-3.2,C-3.2,"none","#fff",1,'stroke-dasharray="2.5 1.6"');
  g+=mT(X+2,Y+5,num,4,`font-weight="800" fill="#fff" ${mOL}`);
  const lines=mapWrap(tit(r.key),14);
  lines.forEach((l,j)=>g+=mT(X+C/2,Y+C/2+1+j*3.3-(lines.length-1)*1.65,mapEsc(l),2.8,`text-anchor="middle" font-weight="700" fill="#fff" ${mOL}`));
  tea.forEach((n,j)=>g+=`<circle cx="${X+C/2+(j-(tea.length-1)/2)*3.4}" cy="${Y+C-6.4}" r="1.3" fill="${lvCol(n)}" stroke="#fff" stroke-width=".45"/>`);
  g+=mT(X+C/2,Y+C-1.8,`${q}% · 🔎${fd}/${ob.length}`,2.4,`text-anchor="middle" fill="#fff" ${mOL}`);
  if(here)g+=mT(X+C-4,Y+11,"📍",6,'text-anchor="middle" class="pin"');
  out.push(g+"</g>");if(i<L.rooms.length-1&&cs[i+1])cl.push(gap(cs[i],cs[i+1],col))});
 {const mine=new Set(cs.slice(0,L.rooms.length).map(String));let e="";cs.slice(0,L.rooms.length).forEach(([x,y])=>{if(!mine.has([x,y-1]+""))e+=`M${x*C} ${y*C}h${C}`;if(!mine.has([x,y+1]+""))e+=`M${x*C} ${(y+1)*C}h${C}`;if(!mine.has([x-1,y]+""))e+=`M${x*C} ${y*C}v${C}`;if(!mine.has([x+1,y]+""))e+=`M${(x+1)*C} ${y*C}v${C}`});cl.unshift(`<path d="${e}" stroke="#3d3d3d" stroke-width="2" fill="none" stroke-linecap="square"/>`)}
 if(room==id&&!L.rooms.some(r=>inR(r,hero.gx,hero.gy,-.01))){const [cx,cy]=cs[0];out.push(mT(cx*C+C/2,cy*C+C/2,"📍",7,'text-anchor="middle" class="pin"'))}
 const mx=Math.max(...cs.map(q=>q[0])),my=Math.max(...cs.map(q=>q[1])),m=6,X0=-16-m,Y0=-m-8,Wd=(mx+1)*C+16+2*m,Hd=(my+1)*C+8+2*m;
 out.unshift(mT(0,-3,mapEsc((sc.emoji||"")+" "+sc.name.toUpperCase())+" · "+secPct(id)+"%",4,`font-weight="800" fill="${col}"`));
 return {svg:`<svg viewBox="${X0} ${Y0} ${Wd} ${Hd}" width="${Wd*4}" height="${Hd*4}" style="display:block;background:#fbeef0;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;transform-origin:0 0">${out.join("")}${cl.join("")}</svg>`,X0,Y0,Wd,Hd}}
function mapScreen(back,wing){
 if(wing===undefined)wing=LAY[room]&&SECS.some(x=>x.id==room)?room:null;mapWing=wing;
 const P=wing?wingPlan(wing):museumPlan();
 const leg=wing?`<p style="font-size:.75rem;color:var(--mut);margin:6px 0 8px">Pallini: insegnanti (verde, giallo, rosso = livello). 🔎 = reperti scoperti nella sala. 📍 = dove ti trovi. Tocca una sala per andarci.</p>`
  :`<div style="display:flex;flex-wrap:wrap;gap:8px;margin:6px 0;font-size:.75rem">${ARMS.map(a=>`<span><i style="display:inline-block;width:10px;height:10px;border-radius:2px;background:${a.col}"></i> ${a.emoji} ${a.name}</span>`).join("")}</div><p style="font-size:.75rem;color:var(--mut);margin:0 0 8px">Il museo è a croce: un braccio per ogni parte del mondo, le ali in ordine di tempo dalla rotonda verso il fondo. Tocca un'ala per vedere le sue sale, un braccio per andarci.</p>`;
 openOv(`<h2>🗺️ ${wing?"Mappa dell'ala":"Mappa del museo"}</h2>
 <div style="display:flex;gap:6px;align-items:center;margin-bottom:6px">${wing?`<button class="mz" data-z="-1" style="border:2px solid #c9b98f;background:#fff8e8;border-radius:10px;padding:4px 10px">🏛️ Tutto il museo</button>`:""}<button class="mz" data-z="1.4" style="border:2px solid #c9b98f;background:#fff8e8;border-radius:10px;padding:4px 10px">➕</button><button class="mz" data-z=".714" style="border:2px solid #c9b98f;background:#fff8e8;border-radius:10px;padding:4px 10px">➖</button><button class="mz" data-z="0" style="border:2px solid #c9b98f;background:#fff8e8;border-radius:10px;padding:4px 10px">⤢</button><small style="color:var(--mut)">Trascina · due dita per ingrandire</small></div>
 <div id="mapw" style="position:relative;overflow:hidden;height:62vh;border-radius:12px;border:3px solid #e2c9cf;background:${wing?"#fbeef0":"#dcebd2"};touch-action:none;user-select:none;-webkit-user-select:none">${P.svg}</div>
 ${leg}<button class="btn" id="mc">Chiudi</button>`);
 const wr=$("#mapw"),sv=wr.querySelector("svg"),W0=P.Wd*4,H0=P.Hd*4;
 const fit=()=>Math.min(wr.clientWidth/W0,wr.clientHeight/H0);
 let v={s:mapV&&mapV.w==wing?mapV.s:fit()*(wing?1:1.6),x:0,y:0};
 const clamp=()=>{const mn=fit()*.8,mx=fit()*8;v.s=Math.max(mn,Math.min(mx,v.s));const w=W0*v.s,h=H0*v.s,cw=wr.clientWidth,ch=wr.clientHeight;
  v.x=w<cw?(cw-w)/2:Math.min(cw*.25,Math.max(cw*.75-w,v.x));v.y=h<ch?(ch-h)/2:Math.min(ch*.25,Math.max(ch*.75-h,v.y))};
 const apply=()=>{clamp();sv.style.transform=`translate(${v.x}px,${v.y}px) scale(${v.s})`;mapV={...v,w:wing}};
 const zoomAt=(f,cx,cy)=>{const ns=v.s*f;v.x=cx-(cx-v.x)*ns/v.s;v.y=cy-(cy-v.y)*ns/v.s;v.s=ns;apply()};
 {// centra la vista su dove ti trovi
  const pin=sv.querySelector(".pin");let px0=P.Wd/2,py0=P.Hd/2;if(pin){px0=+pin.getAttribute("x")-P.X0;py0=+pin.getAttribute("y")-P.Y0}
  v.x=wr.clientWidth/2-px0*4*v.s;v.y=wr.clientHeight/2-py0*4*v.s}
 apply();
 const pts=new Map();let st=null,moved=0;
 const mid=()=>{const a=[...pts.values()];return a.length<2?a[0]:{x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2,d:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)}};
 const rel=e=>{const b=wr.getBoundingClientRect();return {x:e.clientX-b.left,y:e.clientY-b.top}};
 wr.addEventListener("pointerdown",e=>{pts.set(e.pointerId,rel(e));moved=0;st={m:mid(),x:v.x,y:v.y,s:v.s}});
 wr.addEventListener("pointermove",e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,rel(e));const m=mid();if(!st)return;
  if(pts.size>=2&&st.m.d){const f=m.d/st.m.d;v.s=st.s*f;v.x=m.x-(st.m.x-st.x)*f;v.y=m.y-(st.m.y-st.y)*f;moved=1;apply()}
  else{const dx=m.x-st.m.x,dy=m.y-st.m.y;if(Math.abs(dx)+Math.abs(dy)>6)moved=1;if(moved){v.x=st.x+dx;v.y=st.y+dy;apply()}}});
 const up=e=>{pts.delete(e.pointerId);if(pts.size)st={m:mid(),x:v.x,y:v.y,s:v.s};else st=null};
 ["pointerup","pointercancel"].forEach(t=>wr.addEventListener(t,up));
 wr.addEventListener("wheel",e=>{e.preventDefault();const p=rel(e);zoomAt(e.deltaY>0?.88:1.14,p.x,p.y)},{passive:false});
 wr.addEventListener("click",e=>{if(moved){e.stopPropagation();e.preventDefault();moved=0}},true);
 document.querySelectorAll(".mz").forEach(b=>b.onclick=()=>{const z=+b.dataset.z;if(z<0){mapScreen(back,null);return}if(!z){v={s:fit(),x:0,y:0};apply();return}zoomAt(z,wr.clientWidth/2,wr.clientHeight/2)});
 document.querySelectorAll(".mgo").forEach(g=>g.onclick=()=>{
  if(g.dataset.w!==undefined){if(g.dataset.w)mapScreen(back,g.dataset.w);else toast("🔒 "+g.dataset.l+": quest'ala aprirà presto!");return}
  const f=g.dataset.f;
  if(f=="ext"){enterRoom("ext");closeOv();return}
  if(f=="hall"&&g.dataset.back){if(!S.briefed){toast("📣 Prima ascolta la professoressa!");return}const d=DOORS.find(x=>x.room=="hall"&&x.portal==wing);mapGo("hall",d?d.gx+(d.wall=="L"?1.6:d.wall=="E"?-1.6:0):HALL_SPAWN[0],d?d.gy+(d.wall=="R"?1.6:d.wall=="F"?-1.6:0):HALL_SPAWN[1],"Museo");return}
  mapGo(f,+g.dataset.x,+g.dataset.z,g.dataset.l)});
 $("#mc").onclick=()=>closeOv()}

function drawRoad(c){for(let i=-24;i<NX+24;i+=2){const A=[[i,13.45],[i+1,13.45],[i+1,13.6],[i,13.6]];poly(c,A.map(p=>P3(p[0],p[1],0)),"#f2d64b")}}
function drawFacade(c){
 const D=14,X0=-4,X1=NX+4,top=WH+13,col="#e3d9c3";
 // l'edificio ha un volume: facciata allargata, lato destro e tetto
 poly(c,[P3(0,0,WH-1),P3(NX,0,WH-1),P3(NX,0,top),P3(0,0,top)],THEMES.ext.wr);
 poly(c,[P3(X0,0,0),P3(0,0,0),P3(0,0,top),P3(X0,0,top)],col);poly(c,[P3(NX,0,0),P3(X1,0,0),P3(X1,0,top),P3(NX,0,top)],col);
 poly(c,[P3(X1,-D,0),P3(X1,0,0),P3(X1,0,top),P3(X1,-D,top)],shade(col,.72),"rgba(0,0,0,.2)");
 for(let k=0;k<4;k++){const y=-2.5-k*3,a=P3(X1,y-.9,28),b=P3(X1,y+.9,28),d=P3(X1,y+.9,62),e=P3(X1,y-.9,62);poly(c,[a,b,d,e],"#7aa8c9","#5a3f1f")}
 [[-3.5,-1],[NX+1,NX+3.5]].forEach(([a,b])=>{poly(c,[P3(a,0,28),P3(b,0,28),P3(b,0,62),P3(a,0,62)],"#9bc3e0","#5a3f1f")});
 poly(c,[P3(X0,0,top),P3(X1,0,top),P3(X1,0,top+8),P3(X0,0,top+8)],"#b8a98a","rgba(0,0,0,.2)");
 poly(c,[P3(X1,-D,top),P3(X1,0,top),P3(X1,0,top+8),P3(X1,-D,top+8)],shade("#b8a98a",.72));
 poly(c,[P3(X0,-D,top+8),P3(X1,-D,top+8),P3(X1,0,top+8),P3(X0,0,top+8)],"#b9553d","rgba(0,0,0,.25)");
 for(let k=1;k<6;k++){const y=-D*k/6;poly(c,[P3(X0,y,top+8),P3(X1,y,top+8)],null,"rgba(0,0,0,.18)");c.beginPath();c.moveTo(...P3(X0,y,top+8));c.lineTo(...P3(X1,y,top+8));c.strokeStyle="rgba(0,0,0,.18)";c.stroke()}
 // cartellone sul tetto, inclinato come la facciata
 const post=g=>poly(c,[P3(g-.08,0,top+8),P3(g+.08,0,top+8),P3(g+.08,0,top+30),P3(g-.08,0,top+30)],"#4a3a2a");
 post(3.6);post(8.4);
 c.save();c.translate(px(6,0),py(6,0)-top-34);c.transform(1,.5,0,1,0,0);
 c.fillStyle="rgba(0,0,0,.25)";c.fillRect(-100,-12,206,46);
 c.fillStyle="#5a3f1f";c.fillRect(-104,-30,208,48);c.fillStyle="#1f5b3a";c.fillRect(-98,-24,196,36);
 c.strokeStyle="#f1c40f";c.lineWidth=2;c.strokeRect(-95,-21,190,30);
 c.font="bold 15px Georgia,serif";c.textAlign="center";c.textBaseline="middle";c.fillStyle="#f6d860";c.fillText("MUSEO DELLA STORIA",0,-6);c.textBaseline="alphabetic";c.restore();c.textAlign="left"}
// recinto del piazzale, bus e taxi con proporzioni credibili rispetto alle persone
function boxZ(c,x0,x1,y0,y1,z0,z1,col){
 poly(c,[P3(x0,y1,z0),P3(x1,y1,z0),P3(x1,y1,z1),P3(x0,y1,z1)],shade(col,.85),"rgba(0,0,0,.2)");
 poly(c,[P3(x1,y0,z0),P3(x1,y1,z0),P3(x1,y1,z1),P3(x1,y0,z1)],shade(col,.66),"rgba(0,0,0,.2)");
 poly(c,[P3(x0,y0,z1),P3(x1,y0,z1),P3(x1,y1,z1),P3(x0,y1,z1)],shade(col,1.06),"rgba(0,0,0,.15)")}
function column(c,gx,gy,h){const x=px(gx,gy),y=py(gx,gy);
 c.fillStyle="rgba(0,0,0,.18)";c.beginPath();c.ellipse(x+3,y+2,15,6,0,0,7);c.fill();
 boxZ(c,gx-.3,gx+.3,gy-.3,gy+.3,0,6,"#e8e0cf");
 const g=c.createLinearGradient(x-11,0,x+11,0);g.addColorStop(0,"#f4eee0");g.addColorStop(.6,"#e2d9c4");g.addColorStop(1,"#bfb49b");c.fillStyle=g;c.fillRect(x-10,y-6-h,20,h);
 c.strokeStyle="rgba(0,0,0,.1)";c.lineWidth=1;for(let k=-5;k<=5;k+=5){c.beginPath();c.moveTo(x+k,y-6);c.lineTo(x+k,y-6-h);c.stroke()}
 boxZ(c,gx-.36,gx+.36,gy-.36,gy+.36,h+6,h+13,"#efe8d6")}
function extItems(c,L){
 L.push({d:6.6,f:()=>{[[1.7,4],[1.25,8],[.8,12]].forEach(([y,h],k)=>isoRect(c,5,7,0,y,h,k?"#e6dece":"#d9d0be"))}});
 const post=(gx,gy)=>L.push({d:gx+gy,f:()=>isoBox(c,gx,gy,.28,26,"#d8d0c0")});
 const wall=(gx,gy,ax)=>L.push({d:gx+gy,f:()=>ax?isoRect(c,gx-.35,gx+.35,gy-.12,gy+.12,13,"#cfc7b6"):isoRect(c,gx-.12,gx+.12,gy-.35,gy+.35,13,"#cfc7b6")});
 for(let j=.5;j<11;j+=.7)wall(.1,j,0),wall(13.9,j,0);
 for(let i=.5;i<14;i+=.7){if(i<5.2||i>8.8)wall(i,11.1,1)}
 [0,3.5,7,10.5].forEach(j=>{post(.1,j+.2);post(13.9,j+.2)});[0,2.8,5.4,8.6,11.2,14].forEach(i=>post(i,11.1));
 const car=(x0,x1,y0,y1,h,col,glass,roof)=>L.push({d:x1+y1,f:()=>{
  c.fillStyle="rgba(0,0,0,.2)";c.beginPath();c.ellipse(px((x0+x1)/2,(y0+y1)/2),py((x0+x1)/2,(y0+y1)/2),(x1-x0)*30,(y1-y0)*14,0,0,7);c.fill();
  isoRect(c,x0,x1,y0,y1,h,col);
  poly(c,[P3(x0+.2,y1,h*.45),P3(x1-.2,y1,h*.45),P3(x1-.2,y1,h*.85),P3(x0+.2,y1,h*.85)],glass);
  poly(c,[P3(x1,y0+.15,h*.45),P3(x1,y1-.15,h*.45),P3(x1,y1-.15,h*.85),P3(x1,y0+.15,h*.85)],shade(glass,.75));
  [x0+1.1,x1-1.1].forEach(wx=>{c.fillStyle="#222";c.beginPath();c.ellipse(px(wx,y1),py(wx,y1),h*.2,h*.13,0,0,7);c.fill()})}});
 car(1.5,7.5,14.1,15.6,80,"#f5c542","#bfe3f7");
 L.push({d:13+13.3,f:()=>{const x0=9,x1=12.6,y0=12.2,y1=13.4;c.fillStyle="rgba(0,0,0,.2)";c.beginPath();c.ellipse(px(10.8,12.8),py(10.8,12.8),100,22,0,0,7);c.fill();boxZ(c,x0,x1,y0,y1,6,28,"#f1d12e");boxZ(c,x0+.9,x1-.8,y0+.1,y1-.1,28,46,"#f1d12e");
  poly(c,[P3(x0+1.05,y1-.1,31),P3(x1-.95,y1-.1,31),P3(x1-.95,y1-.1,43),P3(x0+1.05,y1-.1,43)],"#bfe3f7","rgba(0,0,0,.25)");poly(c,[P3(x1-.8,y0+.2,31),P3(x1-.8,y1-.2,31),P3(x1-.8,y1-.2,43),P3(x1-.8,y0+.2,43)],"#8fb8d4");
  boxZ(c,10.4,11,12.6,13,46,52,"#fff8c0");[x0+.8,x1-.8].forEach(wx=>{c.fillStyle="#222";c.beginPath();c.ellipse(px(wx,y1),py(wx,y1)-4,10,8,0,0,7);c.fill();c.fillStyle="#999";c.beginPath();c.ellipse(px(wx,y1),py(wx,y1)-4,4,3,0,0,7);c.fill()});c.fillStyle="#222";c.font="bold 9px system-ui";c.textAlign="center";c.fillText("TAXI",px(11,13.3),py(11,13.3)-34);c.textAlign="left"}});
}

// grafica 2D di riserva per i periodi con sale collegate da svolte
function drawRoomLay(c){const L=LAY[room],fm=fam(),R=[...L.rooms,...L.cors],x0=cam.x-60,x1=cam.x+W+60,y0c=cam.y-60,y1c=cam.y+H+60;
 R.forEach(r=>{const th=THEMES[r.key];for(let i=Math.floor(r.x0);i<Math.ceil(r.x1);i++)for(let j=Math.floor(r.z0);j<Math.ceil(r.z1);j++){const cx0=px(i+.5,j+.5),cy0=py(i+.5,j+.5);if(cx0<x0||cx0>x1||cy0<y0c||cy0>y1c)continue;
  const a=Math.max(i,r.x0),b=Math.min(i+1,r.x1),e=Math.max(j,r.z0),f=Math.min(j+1,r.z1);let col=(i+j)%2?th.a:th.b;
  if(r.ax){const mid=r.ax=="z"?(r.x0+r.x1)/2:(r.z0+r.z1)/2,v=r.ax=="z"?i+.5:j+.5;if(Math.abs(v-mid)<2.2)col=(i+j)%2?"#b3222f":"#a41e2a"}
  poly(c,[P3(a,e,0),P3(b,e,0),P3(b,f,0),P3(a,f,0)],col,"rgba(0,0,0,.07)")}});
 const sp=(a,b,o)=>{o=[...o].sort((u,v)=>u[0]-v[0]);const out=[];let cc=a;o.forEach(([p,q])=>{if(p>cc)out.push([cc,p]);cc=Math.max(cc,q)});if(b>cc)out.push([cc,b]);return out};
 const seg=(wall,line,p,q,th)=>{const A=wall=="R"?[p,line]:[line,p],B=wall=="R"?[q,line]:[line,q];poly(c,[P3(A[0],A[1],0),P3(B[0],B[1],0),P3(B[0],B[1],WH),P3(A[0],A[1],WH)],wall=="R"?th.wr:th.wl,"rgba(0,0,0,.15)")};
 L.rooms.forEach(r=>{const th=THEMES[r.key],oR=L.cors.filter(q=>q.ax=="z"&&Math.abs(q.z1-r.z0)<.01).map(q=>[q.x0,q.x1]),oL=L.cors.filter(q=>q.ax=="x"&&Math.abs(q.x1-r.x0)<.01).map(q=>[q.z0,q.z1]);
  sp(r.x0,r.x1,oR).forEach(([p,q])=>seg("R",r.z0,p,q,th));sp(r.z0,r.z1,oL).forEach(([p,q])=>seg("L",r.x0,p,q,th))});
 L.cors.forEach(q=>{const th=THEMES[q.key];if(q.ax=="z")seg("L",q.x0,q.z0,q.z1,th);else seg("R",q.z0,q.x0,q.x1,th)});
 OBJS.filter(o=>o.room==room&&o.k=="wall").forEach(o=>{if(near==o||hover==o)wallQuad(c,o.wall=="R"?"P":"Q",o.p,1.15,32,104,"rgba(255,226,120,.9)",undefined,o.wl||0);paintAt(c,o.wall=="R"?"P":"Q",o.p,0,o,fm,false,o.wl||0)});
 drawDoors2(c)}
