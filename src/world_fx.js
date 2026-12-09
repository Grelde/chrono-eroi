// ===== Esterno con giardini, finestre, % per argomento, mappa =====
const hsh=(i,j)=>{let h=(i*73856093)^(j*19349663);h=(h^(h>>>13))*1274126177;return(h^(h>>>16))>>>0};
const GARD={roma:{a:"#7fb85c",b:"#74ad54",t:["🌳","🌲","🌳"],f:["🌷","🌼","🌹"]},egitto:{a:"#e8d49b",b:"#e0c98c",t:["🌴","🌴","🌵"],f:["🪨","🌵","🌾"]},preistoria:{a:"#6fa152",b:"#659749",t:["🌲","🌿","🌴"],f:["🍄","🌾","🪨"]},def:{a:"#86c064",b:"#7bb65a",t:["🌳","🌲","🌳"],f:["🌷","🌼","🌸"]}};
function gardenPal(){const f=fam();return GARD[f]||GARD.def}
// disegna prato e piante attorno all'edificio; restituisce gli elementi davanti all'edificio da ordinare con gli altri
function drawGarden(c,L){
 const g=gardenPal(),M=24,x0=cam.x-70,x1=cam.x+W+70,y0=cam.y-120,y1=cam.y+H+80,front=[];
 for(let i=-M;i<NX+M;i++)for(let j=-M;j<NY+M;j++){
  if(i>=0&&i<NX&&j>=0&&j<NY)continue;
  const cx0=px(i+.5,j+.5),cy0=py(i+.5,j+.5);if(cx0<x0||cx0>x1||cy0<y0||cy0>y1)continue;
  const h=hsh(i+50,j+50);
  const path=(i>=0&&i<NX&&j>=NY&&j<NY+3)||(j>=0&&j<NY&&i>=NX&&i<NX+2.5)&&false;
  const dx=i<0?-i:i>=NX?i-NX+1:0,dy=j<0?-j:j>=NY?j-NY+1:0,dm=Math.max(dx,dy),ex=room=="ext",road=ex&&j>=12&&j<16,stone=ex?(road||(j==11)):dm<=3;
  const col=road?((i+j)%2?"#50535b":"#494c54"):stone&&ex?"#cfc9ba":stone?(((i>>1)+(j>>1))%2?"#ddd5c3":"#d2cab7"):((i+j)%2?g.a:g.b);
  poly(c,[[px(i,j),py(i,j)],[px(i+1,j),py(i+1,j)],[px(i+1,j+1),py(i+1,j+1)],[px(i,j+1),py(i,j+1)]],col);
  const fr=i>=NX||j>=NY;if(!ex&&dm==4){const hd=()=>isoBox(c,i+.5,j+.5,.52,15,"#2f9a45");if((i+j)%9!=0){if(fr)L.push({d:i+j+.5,f:hd});else hd()}continue}
  if(stone||path)continue;
  const near2=(i>=-2&&i<NX+2&&j>=-2&&j<NY+2);
  const r=h%100,d=i+j+.5,x=px(i+.5,j+.5),y=py(i+.5,j+.5);
  let it=null;
  if(!near2&&r<9)it=[g.t[h%3],64];else if(near2&&r<5)it=["🌿",30];else if(r<17)it=[g.f[h%3],22];
  if(!it)continue;
  const f=()=>{c.fillStyle="#000";c.textAlign="center";c.font=it[1]+"px serif";c.fillText(it[0],x,y-2);c.textAlign="left"};
  if(fr)L.push({d,f});else f()}
 // fontana nel prato davanti all'ingresso
 return front}
function winSpots(){const out=[];if(room=="ext")return out;const isMap=!!REGS[room],lens={R:NX,L:NY};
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
const SECS=[{id:"preistoria",name:"Preistoria",emoji:"🦴",n:1},{id:"mesopotamia",name:"Mesopotamia e Fenici",emoji:"🏺",n:2},{id:"egitto",name:"Antico Egitto",emoji:"🔺",n:3},{id:"grecia",name:"Grecia e Persia",emoji:"🏺",n:4},{id:"roma",name:"Roma",emoji:"🏛️",n:5},{id:"medioevo",name:"Medioevo e Rinascimento",emoji:"🏰",n:6}];
function lvPct(ids){let d=0,t=0;ids.forEach(id=>{const n=NPCS.find(x=>x.id==id);if(n){d+=lesDone(n);t+=Math.max(n.lessons.length,15)}else t+=15});return t?Math.round(d/t*100):0}
const secPct=s=>LV_ORDER[s]?lvPct(LV_ORDER[s]):0;
function mapScreen(back){
 const cur=LV_ORDER[room]?room:null;
 const card=s=>{const open=!!LV_ORDER[s.id],p=open?secPct(s.id):0,here=cur==s.id;
  const sale=open?[0,1,2,3,4].map(k=>{const ids=LV_ORDER[s.id].slice(k*3,k*3+3);if(!ids.length)return"";const q=lvPct(ids);return `<i title="Sala ${k+1}: ${q}%" style="flex:1;height:10px;border-radius:3px;background:linear-gradient(90deg,#22c55e ${q}%,#e5e0d4 ${q}%)"></i>`}).join(""):"";
  return `<div style="background:${open?"#fff8e8":"#e9e6df"};border:2px solid ${here?"#7c4dff":"#c9b98f"};border-radius:12px;padding:8px;opacity:${open?1:.7}">
  <div style="font-size:1.5rem">${s.emoji}${here?" 📍":""}</div><b style="font-size:.85rem">${s.n}. ${s.name}</b>
  ${open?`<div class="bar" style="margin:6px 0"><i style="width:${p}%"></i></div><small>${p}% completato</small><div style="display:flex;gap:3px;margin-top:5px">${sale}</div>`:`<div><small>🔒 in arrivo</small></div>`}</div>`};
 openOv(`<h2>🗺️ Mappa del museo</h2><div style="background:#d9efc4;border-radius:14px;padding:10px;border:3px solid #8bbf6a">
 <div style="text-align:center;font-size:.8rem;color:#4a6b35">🌳 Giardino 🌷 · ⛲ · 🌳</div>
 <div style="display:grid;grid-template-columns:1fr 34px 1fr;gap:6px;margin:8px 0;align-items:stretch">
 <div style="display:grid;gap:6px">${SECS.filter(s=>s.n%2).map(card).join("")}</div>
 <div style="background:#c9b98f;border-radius:8px;display:flex;align-items:center;justify-content:center;writing-mode:vertical-rl;font-weight:bold;letter-spacing:2px;font-size:.8rem">ATRIO${room=="hall"?" 📍":""}</div>
 <div style="display:grid;gap:6px">${SECS.filter(s=>!(s.n%2)).map(card).join("")}</div></div>
 <div style="text-align:center;background:#d8d0c0;border-radius:8px;padding:6px;font-size:.85rem">🚪 Ingresso${room=="ext"?" 📍":""}</div></div>
 <p style="font-size:.8rem;color:var(--mut)">Le barre piccole sono le 5 sale di ogni periodo. 📍 = dove ti trovi.</p><button class="btn" id="mc">Chiudi</button>`);
 $("#mc").onclick=()=>closeOv()}

function drawRoad(c){for(let i=-24;i<NX+24;i+=2){const A=[[i,13.45],[i+1,13.45],[i+1,13.6],[i,13.6]];poly(c,A.map(p=>P3(p[0],p[1],0)),"#f2d64b")}}
function drawFacade(c){
 poly(c,[0,1].map(k=>0).length?[P3(0,0,WH),P3(NX,0,WH),P3(NX,0,WH+13),P3(0,0,WH+13)]:[],"#b8a98a","rgba(0,0,0,.2)");
 poly(c,[P3(0,0,WH+13),P3(NX,0,WH+13),P3(NX,0,WH+19),P3(0,0,WH+19)],"#8a7b5e");
 // colonne
 [2.2,3.6,8.4,9.8,12.4].forEach(g=>{poly(c,[P3(g-.25,0,0),P3(g+.25,0,0),P3(g+.25,0,WH),P3(g-.25,0,WH)],"#efe8d6","rgba(0,0,0,.18)")});
 // scalini davanti all'ingresso
 isoRect(c,4.6,7.4,0,1.2,5,"#e2dacb");isoRect(c,4.9,7.1,0,.6,10,"#d6cdbb");
 // insegna
 const x=px(6,0),y=py(6,0)-WH-9;c.font="bold 17px Georgia,serif";c.textAlign="center";const w=c.measureText("MUSEO DELLA STORIA").width+22;
 c.fillStyle="#3b2a1a";c.beginPath();c.roundRect(x-w/2,y-17,w,26,6);c.fill();c.fillStyle="#f1c40f";c.fillText("MUSEO DELLA STORIA",x,y+2);c.textAlign="left"}
