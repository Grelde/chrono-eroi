// L'identita' di ogni ambiente: pavimento, fregio, zoccolo, tappeti e lesene. Tutto disegnato dal gioco, niente file.
import * as THREE from 'three';
import {rumore,frattale,caso,normali,liscio} from './superfici.js';

// p = disegno del pavimento, c = [colore, colore alternato, fuga, intarsio], n = fitta' del disegno
// fregio/motivo, z = zoccolo, m = [muro di fondo destro, sinistro], l = lesena, t = tappeto [fondo, bordo, emblema]
const S=(p,c,fregio,z,l,t,extra)=>({p,c,fregio,z,l,t,...extra});
export const STILI={
 hall:S('rombi',['#e4d6b8','#c3ab85','#8d7a5c','#a8842f'],'meandro','#7a5236','classica',['#8f2630','#d8ab45','stella']),
 ext:S('cotto',['#cbbfa6','#ab9e86','#6f6452','#9c5a3c'],'meandro','#8a7a60','classica',['#8f2630','#d8ab45','stella']),
 hall1:S('lastre',['#b9b0a0','#9d9484','#6d665a','#27406e'],'archi','#4d4a55','classica',['#1f3566','#c9a15a','stella']),
 roma:S('rombi',['#e2cfa8','#b98e66','#86684a','#9c3d2e'],'meandro','#8e3b2e','classica',['#8e2433','#d9a441','alloro'],{m:['#ecd3ab','#dcc096']}),
 egitto:S('lastre',['#dcae64','#c8944c','#8a6030','#1f8f86'],'geroglifici','#1f7a72','egizia',['#1c6f78','#e2b53c','sole']),
 preistoria:S('pietre',['#a59072','#877155','#66533c','#a5552f'],'rupestre','#6a543e','legno',['#8a5a34','#d9bd8e','spirale']),
 sumeri:S('cotto',['#c99a63','#b07e4c','#6e4a2a','#24519c'],'rosette','#24498f','mattoni',['#1f3f86','#d9a441','rosetta']),
 assiri:S('lastre',['#c6b99c','#ab9d80','#6f644e','#1f6b62'],'rosette','#1f6b62','mattoni',['#0f5f58','#d4b45a','rosetta']),
 babilonesi:S('cotto',['#cda878','#b48b5c','#6a5236','#1f57b8'],'merli','#1d4fa6','mattoni',['#173f94','#f0c43a','stella']),
 cina:S('lastre',['#b4b0a2','#979386','#5c5a52','#a8322a'],'nuvole','#6e2320','lacca',['#9e2a22','#e0b348','nuvola']),
 han:S('lastre',['#aaa89e','#8c8a82','#54534d','#27476f'],'nuvole','#233a58','lacca',['#1f3a62','#d3a84f','nuvola']),
 indo:S('cotto',['#c4825a','#a96a45','#6e3f28','#e6c48e'],'zigzag','#8a4522','mattoni',['#a85a1c','#efd29a','ruota']),
 vedica:S('cotto',['#cc8c58','#b47444','#70442a','#f0cf8a'],'loto','#9c3b14','legno',['#b23c10','#f0c45a','loto']),
 maurya:S('lastre',['#d8bf98','#c0a47c','#806a4c','#1e3a8a'],'loto','#22397c','classica',['#1c3478','#d6ac55','ruota']),
 hindukush:S('esagoni',['#b8ada0','#9a9086','#5e564e','#1d5a92'],'palmette','#1c4a76','classica',['#1b4f80','#cfa558','stella']),
 micenei:S('ciottoli',['#d8c7a6','#8f7d66','#52473a','#a6253c'],'spirali','#8c1d33','minoica',['#a01f38','#e8c46a','spirale']),
 fenici:S('ciottoli',['#d5c6b2','#8b7a78','#4e4448','#6b2a8c'],'onde','#54206e','classica',['#62207c','#d9b45c','onda']),
 etruschi:S('rombi',['#d49a6c','#b97c50','#70462c','#3b2418'],'onde','#7a3a1e','classica',['#8f3f1d','#e5c98c','alloro']),
 persia:S('esagoni',['#d3bf9a','#b9a47e','#77664a','#158c8c'],'palmette','#0f6d74','persiana',['#8a2a1c','#d9ad4a','stella']),
 sciti:S('assi',['#a87544','#8a5c32','#3f2814','#d4a017'],'zigzag','#5a3618','legno',['#7a2418','#e3b341','sole']),
 celti:S('pietre',['#9aa08c','#7f8672','#4c523f','#2f6b3a'],'nodi','#2d4a2e','legno',['#1f5c33','#c9a15a','spirale']),
 nok:S('cotto',['#bd7a4c','#9f5f37','#5a331c','#e8cfa0'],'zigzag','#6b341a','legno',['#8c3f1c','#e8c88c','rombo']),
 giappone:S('assi',['#d1a971','#bd9259','#6e4e2a','#8e2440'],'seigaiha','#5a2a2a','lacca',['#7d1f3a','#e6cfa0','onda']),
};
export const stileDi=fam=>STILI[fam]||STILI.hall;

const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const scala=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
const fr=x=>x-Math.floor(x);
let aniso=4;export const setAnisoAmb=a=>{aniso=a};
function canvasTex(c,srgb=true){const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=aniso;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.userData.keep=1;return t}
const tela=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};

// ---------- pavimenti: una piastrella di LATO unita' di gioco, per non vedere la ripetizione ----------
export const LATO=8;
const N=768;
// intarsio a stella, rosetta o rombo (x,y in -1..1)
const stella8=(x,y)=>Math.min(Math.max(Math.abs(x),Math.abs(y))-.68,(Math.abs(x)+Math.abs(y))-.96);
function disegno(st){const[a,b,g,acc]=st.c.map(rgb),p=st.p;
 // ogni funzione: (u,v) in 0..1 -> [colore, altezza, ruvidezza]
 const grana=(u,v)=>frattale(u,v,24,201,3)-.5,macchie=(u,v)=>frattale(u,v,5,202,4)-.5;
 const vena=(u,v,s)=>Math.pow(1-Math.abs(Math.sin((u*3+v*2+frattale(u,v,5,203+s,4)*2.4)*Math.PI*2)),9);
 const finisci=(u,v,col,h,fuga,ru)=>{const k=1+grana(u,v)*.16+macchie(u,v)*.2;return[mix(g,scala(col,k),fuga),h*fuga+grana(u,v)*.12,ru+(1-fuga)*.3]};
 const pietra=(u,v,col,id,d,largo,ru)=>{const f=liscio(largo*.25,largo,d),bordo=liscio(largo,largo*3.5,d),k=.9+.2*id,sbecco=rumore(u,v,90,90,206)>.8&&bordo<.7?.9:1;
  return finisci(u,v,scala(col,k*(.93+.07*bordo)*sbecco),.45+.55*bordo,f,ru)};
 if(p=='rombi')return(u,v)=>{const x=u*4,y=v*4,X=x+y,Y=x-y,i=Math.floor(X),j=Math.floor(Y),fx=fr(X),fy=fr(Y),d=Math.min(fx,1-fx,fy,1-fy),par=(i+j)&1,id=caso(((i%8)+8)%8,((j%8)+8)%8,7);
  let col=par?b:a;col=mix(col,scala(col,.8),vena(u,v,par)*.8);
  // tozzetti intarsiati agli incroci
  const qx=fr(x+.5)-.5,qy=fr(y+.5)-.5,q=Math.abs(qx)+Math.abs(qy);if(q<.11)return pietra(u,v,q<.07?acc:a,id,(.11-q)*.5,.008,.35);
  return pietra(u,v,col,id,Math.min(d*.7,(q-.11)*.7),.014,.34)};
 if(p=='lastre')return(u,v)=>{const R=5,r=Math.floor(v*R),off=caso(r,3,9),n=3+((r*2)%3),x=fr(u+off)*n,i=Math.floor(x),w=caso(i,r,11)*.3-.15,xx=x+(fr(x)<.5?0:0),fx=fr(xx),fy=fr(v*R),id=caso(i,r,13);
  const d=Math.min(Math.min(fx,1-fx)/n,Math.min(fy,1-fy)/R);let col=mix(a,b,liscio(.2,.8,id));col=mix(col,scala(col,.82),vena(u,v,r)*.45);
  const ix=(fx-.5)/n*16,iy=(fy-.5)/R*16;if(id>.82){const s=stella8(ix,iy);if(s<0)return pietra(u,v,s<-.3?mix(acc,a,.15):a,id,d,.004,.4)}
  return pietra(u,v,col,caso(i,r,17)+w,d,.006,.5)};
 if(p=='pietre')return(u,v)=>{const f=7,w=frattale(u,v,9,207,2)-.5,x=(u+w*.035)*f,y=(v+w*.03)*f,x0=Math.floor(x),y0=Math.floor(y);let d1=9,d2=9,id=0;
  for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const cx=x0+i,cy=y0+j,W=((cx%f)+f)%f,H=((cy%f)+f)%f,d=Math.hypot(cx+.15+.7*caso(W,H,21)-x,cy+.15+.7*caso(W,H,22)-y);if(d<d1){d2=d1;d1=d;id=caso(W,H,23)}else if(d<d2)d2=d}
  let col=mix(a,b,id);if(id>.9)col=mix(col,acc,.35);return pietra(u,v,col,id,(d2-d1)*.5/f,.012,.85)};
 if(p=='ciottoli')return(u,v)=>{const f=46,x=u*f,y=v*f,x0=Math.floor(x),y0=Math.floor(y);let d1=9,d2=9,id=0,px=0,py=0;
  for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const cx=x0+i,cy=y0+j,W=((cx%f)+f)%f,H=((cy%f)+f)%f,qx=cx+.2+.6*caso(W,H,31),qy=cy+.2+.6*caso(W,H,32),d=Math.hypot(qx-x,qy-y);if(d<d1){d2=d1;d1=d;id=caso(W,H,33);px=qx/f;py=qy/f}else if(d<d2)d2=d}
  // grandi fasce a mosaico: riquadri e filetti colorati
  const qx=Math.abs(fr(px*2)-.5),qy=Math.abs(fr(py*2)-.5),m=Math.max(qx,qy),r=Math.hypot(qx,qy);let col=a;
  if(m>.43)col=b;else if(m>.39)col=acc;else if(r<.17&&r>.12)col=acc;else if(r<.06)col=b;
  return pietra(u,v,col,id,(d2-d1)*.5/f,.0035,.55)};
 if(p=='cotto')return(u,v)=>{const n=8,r=Math.floor(v*n),x=u*n+(r%2)*.5,i=Math.floor(x)%n,fx=fr(x),fy=fr(v*n),id=caso(i,r,41),d=Math.min(fx,1-fx,fy,1-fy)/n;
  let col=mix(a,b,liscio(.25,.75,id));col=scala(col,1+(frattale(u,v,11,208,3)-.5)*.3);
  const x2=(fx-.5)*2,y2=(fy-.5)*2;
  if(caso(i,r,43)>.86){const rr=Math.hypot(x2,y2),t=Math.atan2(y2,x2),pet=.5+.14*Math.abs(Math.cos(t*4));if(rr<pet&&rr>.16)return pietra(u,v,acc,id,d,.005,.3);if(rr<.11)return pietra(u,v,acc,id,d,.005,.3);return pietra(u,v,col,id,Math.min(d,Math.abs(rr-pet)/n*.4),.005,.8)}
  return pietra(u,v,col,id,d,.007,.85)};
 if(p=='esagoni')return(u,v)=>{const nx=6,ny=8,x=u*nx,y=v*ny;let best=9,sec=9,I=0,J=0,cx=0,cy=0;
  for(let j=Math.floor(y)-1;j<=Math.floor(y)+1;j++){const o=(((j%2)+2)%2)*.5;for(let i=Math.floor(x-o)-1;i<=Math.floor(x-o)+1;i++){const X=i+o+.5,Y=j+.5,d=Math.hypot(X-x,(Y-y)*.866*nx/ny*1.155);if(d<best){sec=best;best=d;I=((i%nx)+nx)%nx;J=((j%ny)+ny)%ny;cx=x-X;cy=(y-Y)*.866}else if(d<sec)sec=d}}
  const id=caso(I,J,51);let col=mix(a,b,liscio(.3,.7,id));
  if(J%4==1&&I%3==0){const s=stella8(cx*2.6,cy*2.6);if(s<0)return pietra(u,v,s<-.28?acc:a,id,(sec-best)*.5/nx,.004,.3)}
  return pietra(u,v,col,id,(sec-best)*.5/nx,.006,.45)};
 // assi di legno
 return(u,v)=>{const n=14,i=Math.floor(u*n),fx=fr(u*n),lung=fr(v+caso(i,1,61))*2,k=Math.floor(lung),fy=fr(lung),id=caso(i,k,63),q=frattale(u,v,4,209+i%3,3);
  const vg=Math.abs(Math.sin((fx*2.2+q*5+id*7)*Math.PI*2)),fib=rumore(u,v,220,7,62);let col=mix(a,b,id);col=scala(col,.9+.14*vg+.16*(fib-.5));
  const nodo=Math.hypot((fx-.3-.4*caso(i,k,64))*.6,(fy-.5)*3);if(caso(i,k,65)>.6&&nodo<.12)col=scala(col,.62+nodo*2);
  const d=Math.min(Math.min(fx,1-fx)/n,Math.min(fy,1-fy)/2),ch=Math.hypot((fx-.5)/n,(Math.min(fy,1-fy)-.02)/2);
  if(ch<.0035)return[scala(g,.8),.2,.5];return finisci(u,v,col,.6+.4*liscio(.002,.012,d),liscio(.0006,.0032,d),.45)}}
const pavimenti=new Map();
export function pavimento(fam){let r=pavimenti.get(fam);if(r)return r;const f=disegno(stileDi(fam)),col=new ImageData(N,N),ru=new ImageData(N,N),h=new Float32Array(N*N);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const[c,alt,q]=f(x/N,y/N),i=y*N+x,j=i*4;h[i]=alt;col.data[j]=c[0]*255;col.data[j+1]=c[1]*255;col.data[j+2]=c[2]*255;col.data[j+3]=255;ru.data[j]=ru.data[j+1]=ru.data[j+2]=q*255;ru.data[j+3]=255}
 const fai=d=>{const c=tela(N,N);c.getContext('2d').putImageData(d,0,0);return c};
 r={map:canvasTex(fai(col)),normalMap:canvasTex(fai(normali(h,N,N,2.6)),false),roughnessMap:canvasTex(fai(ru),false)};pavimenti.set(fam,r);return r}

// ---------- motivi (disegnati in un quadrato di lato 1 centrato in 0) ----------
const TAU=Math.PI*2;
function motivo(c,nome,col,col2){c.strokeStyle=c.fillStyle=col;c.lineWidth=.07;c.lineCap='round';c.lineJoin='round';
 const L=(pts,chiudi)=>{c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(chiudi)c.closePath();c.stroke()},O=(x,y,r,pieno)=>{c.beginPath();c.arc(x,y,r,0,TAU);pieno?c.fill():c.stroke()},P=pts=>{c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.fill()};
 const petali=(n,r0,r1,w)=>{for(let i=0;i<n;i++){c.save();c.rotate(i*TAU/n);c.beginPath();c.ellipse(0,-(r0+r1)/2,w,(r1-r0)/2,0,0,TAU);c.fill();c.restore()}};
 const spirale=(x,y,r,giri,dir)=>{c.beginPath();for(let i=0;i<=60;i++){const t=i/60,a=dir*t*giri*TAU,rr=r*(1-t*.92);i?c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr):c.moveTo(x+rr,y)}c.stroke()};
 if(nome=='meandro')L([[-.5,.32],[.3,.32],[.3,-.32],[-.3,-.32],[-.3,.08],[.06,.08],[.06,-.1]]),L([[.3,.32],[.5,.32]]);
 else if(nome=='rosetta'||nome=='rosette'){petali(8,.08,.38,.075);c.fillStyle=col2;O(0,0,.1,1)}
 else if(nome=='stella'){P(Array.from({length:16},(_,i)=>{const r=i%2?.18:.4,a=i*TAU/16;return[Math.cos(a)*r,Math.sin(a)*r]}));c.fillStyle=col2;O(0,0,.09,1)}
 else if(nome=='loto'){for(const a of[-1.1,-.55,0,.55,1.1]){c.save();c.translate(0,.26);c.rotate(a);c.beginPath();c.ellipse(0,-.3,.085,.28-Math.abs(a)*.05,0,0,TAU);c.fill();c.restore()}L([[-.4,.36],[.4,.36]])}
 else if(nome=='ruota'){O(0,0,.36);O(0,0,.09,1);for(let i=0;i<12;i++){const a=i*TAU/12;L([[0,0],[Math.cos(a)*.36,Math.sin(a)*.36]])}}
 else if(nome=='sole'){O(0,0,.17,1);for(let i=0;i<12;i++){const a=i*TAU/12;L([[Math.cos(a)*.24,Math.sin(a)*.24],[Math.cos(a)*(i%2?.34:.42),Math.sin(a)*(i%2?.34:.42)]])}}
 else if(nome=='alloro'){for(const s of[-1,1])for(let i=0;i<6;i++){const a=.35+i*.4;c.save();c.translate(s*Math.sin(a)*.33,Math.cos(a)*.33);c.rotate(-s*a+s*.9);c.beginPath();c.ellipse(0,0,.11,.045,0,0,TAU);c.fill();c.restore()}O(0,0,.06,1)}
 else if(nome=='spirale'||nome=='spirali'){spirale(-.22,0,.24,2.2,1);spirale(.22,0,.24,2.2,-1);L([[-.22,.24],[.22,-.24]])}
 else if(nome=='onda'||nome=='onde'){c.beginPath();c.moveTo(-.5,.24);c.bezierCurveTo(-.2,.24,-.2,-.34,.14,-.3);c.bezierCurveTo(.42,-.26,.36,.14,.14,.08);c.bezierCurveTo(0,.04,.02,-.14,.16,-.1);c.stroke();L([[-.5,.36],[.5,.36]])}
 else if(nome=='nuvola'||nome=='nuvole'){spirale(-.14,.02,.22,1.7,1);spirale(.2,.06,.17,1.6,-1);spirale(.03,-.16,.15,1.5,1);L([[-.5,.28],[.5,.28]])}
 else if(nome=='zigzag'){L([[-.5,.2],[-.25,-.2],[0,.2],[.25,-.2],[.5,.2]]);c.fillStyle=col2;for(const x of[-.25,.25])O(x,.16,.07,1);O(0,-.18,.07,1)}
 else if(nome=='rombo'){L([[0,-.4],[.4,0],[0,.4],[-.4,0]],1);P([[0,-.18],[.18,0],[0,.18],[-.18,0]])}
 else if(nome=='merli'){P([[-.45,.34],[-.45,.02],[-.3,.02],[-.3,-.16],[-.15,-.16],[-.15,-.34],[.15,-.34],[.15,-.16],[.3,-.16],[.3,.02],[.45,.02],[.45,.34]]);c.fillStyle=col2;O(0,.08,.11,1)}
 else if(nome=='palmette'){for(let i=-3;i<=3;i++){c.save();c.translate(0,.3);c.rotate(i*.36);c.beginPath();c.ellipse(0,-.34,.045,.26-Math.abs(i)*.025,0,0,TAU);c.fill();c.restore()}spirale(-.3,.28,.13,1.4,1);spirale(.3,.28,.13,1.4,-1)}
 else if(nome=='archi'){c.beginPath();c.arc(0,.02,.32,Math.PI,0);c.lineTo(.32,.38);c.moveTo(-.32,.02);c.lineTo(-.32,.38);c.stroke();O(0,.02,.1,1);L([[-.5,.4],[.5,.4]])}
 else if(nome=='nodi'){for(const s of[-1,1]){c.beginPath();for(let i=0;i<=40;i++){const x=-.5+i/40,y=s*Math.sin(x*TAU*1.5)*.22;i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}O(-.167,0,.07,1);O(.167,0,.07,1)}
 else if(nome=='seigaiha'){for(const[x,y]of[[-.5,.1],[.5,.1],[0,.38],[0,-.18]])for(const r of[.28,.19,.1]){c.beginPath();c.arc(x,y,r,Math.PI,0);c.stroke()}}
 else if(nome=='rupestre'){const s=caso(Math.round(c.getTransform().e),3,5);if(s<.34){L([[-.3,.05],[.2,.02],[.34,-.18],[.44,-.14]]);L([[-.26,.05],[-.34,.34]]);L([[-.1,.04],[-.08,.34]]);L([[.1,.03],[.06,.34]]);L([[.2,.02],[.26,.34]]);L([[.34,-.18],[.28,-.34]])}
   else if(s<.67){O(0,.12,.13,1);for(let i=0;i<5;i++){const a=-2.5+i*.45;L([[0,.12],[Math.cos(a)*.34,.12+Math.sin(a)*.34]])}}
   else{O(0,-.24,.07,1);L([[0,-.16],[0,.1],[-.16,.34]]);L([[0,.1],[.16,.34]]);L([[-.2,-.02],[0,-.08],[.24,-.2]]);L([[.14,-.36],[.34,0]])}}}
const fregi=new Map();
// fascia in cima ai muri: 6 unita' per ripetizione, alta mezza
export function fregio(fam){let t=fregi.get(fam);if(t)return t;const st=stileDi(fam),W=1536,H=128,cv=tela(W,H),c=cv.getContext('2d');
 const chiaro=st.fregio=='rupestre'?'#c9a878':'#f1dfb0',segno=st.fregio=='geroglifici'?'#3a2410':st.fregio=='rupestre'?'#6e2a14':chiaro;
 const fondo=st.fregio=='geroglifici'?'#ecd9a4':st.fregio=='rupestre'?chiaro:st.z;c.fillStyle=fondo;c.fillRect(0,0,W,H);
 for(let i=0;i<5000;i++){c.fillStyle=`rgba(${i%2?'0,0,0':'255,255,255'},.05)`;c.fillRect(caso(i,1,3)*W,caso(i,2,3)*H,3,3)}
 const filo=(y,h,col)=>{c.fillStyle=col;c.fillRect(0,y,W,h)};
 filo(0,13,'#c99a3c');filo(13,4,'#6b4a1a');filo(H-13,13,'#c99a3c');filo(H-17,4,'#6b4a1a');filo(3,4,'#f5d98a');filo(H-10,4,'#f5d98a');
 if(st.fregio=='geroglifici'){const gl=[x=>{c.beginPath();c.ellipse(0,-.1,.14,.2,0,0,TAU);c.stroke();c.fillRect(-.03,.1,.06,.34);c.fillRect(-.18,.14,.36,.06)},()=>{c.beginPath();c.ellipse(0,0,.3,.13,0,0,TAU);c.stroke();c.beginPath();c.arc(0,0,.08,0,TAU);c.fill()},()=>{for(const y of[-.18,0,.18]){c.beginPath();for(let i=0;i<=8;i++){const X=-.3+i*.075,Y=y+(i%2?-.06:.04);i?c.lineTo(X,Y):c.moveTo(X,Y)}c.stroke()}},()=>{c.beginPath();c.moveTo(-.22,.34);c.lineTo(-.14,-.02);c.quadraticCurveTo(-.1,-.34,.1,-.3);c.lineTo(.28,-.24);c.lineTo(.1,-.18);c.quadraticCurveTo(.3,.14,.06,.2);c.lineTo(.12,.34);c.stroke()},()=>{c.beginPath();c.arc(0,-.02,.22,Math.PI,0);c.closePath();c.fill();c.fillRect(-.3,.12,.6,.07)},()=>{c.beginPath();c.moveTo(0,.36);c.quadraticCurveTo(-.2,-.1,.06,-.36);c.quadraticCurveTo(.2,-.06,0,.36);c.stroke()}];
   for(let i=0;i<24;i++){c.save();c.translate(32+i*64,H/2);c.scale(84,84);c.strokeStyle=c.fillStyle=i%5==2?'#1f6f8b':i%7==3?'#a3341f':segno;c.lineWidth=.065;gl[(i*5+2)%6]();c.restore();if(i%4==3){c.fillStyle='#c99a3c';c.fillRect(63+i*64,20,3,H-40)}}}
 else for(let i=0;i<16;i++){c.save();c.translate(48+i*96,H/2);c.scale(92,92);if(st.fregio=='meandro'&&i%2)c.scale(1,-1);motivo(c,st.fregio,segno,st.c[3]);c.restore()}
 t=canvasTex(cv);fregi.set(fam,t);return t}
const zoccoli=new Map();
// zoccolo: pannelli in rilievo, 1.6 unita' l'uno
export function zoccolo(fam){let t=zoccoli.get(fam);if(t)return t;const st=stileDi(fam),W=256,H=128,cv=tela(W,H),c=cv.getContext('2d'),a=rgb(st.z);
 const tinta=(k,al=1)=>`rgba(${a.map(v=>Math.min(255,v*255*k)|0).join()},${al})`;
 c.fillStyle=tinta(1);c.fillRect(0,0,W,H);
 if(st.p=='pietre'&&st.l=='legno'){for(let i=0;i<14;i++){const x=(i%7)*38+((i/7|0)*19),y=(i/7|0)*58+8;c.fillStyle=tinta(.8+caso(i,2,71)*.6);c.beginPath();c.roundRect(x,y,34+caso(i,1,71)*5,52,18);c.fill()}}
 else{const riq=(m,sc,ch)=>{c.lineWidth=5;c.strokeStyle=tinta(sc);c.beginPath();c.moveTo(m,H-m);c.lineTo(m,m);c.lineTo(W-m,m);c.stroke();c.strokeStyle=tinta(ch);c.beginPath();c.moveTo(W-m,m);c.lineTo(W-m,H-m);c.lineTo(m,H-m);c.stroke()};
  riq(14,.55,1.55);c.fillStyle=tinta(1.14);c.fillRect(26,26,W-52,H-52);riq(26,1.5,.6);c.save();c.translate(W/2,H/2);c.scale(62,62);motivo(c,'rombo','#d8b45a','#d8b45a');c.restore()}
 for(let i=0;i<900;i++){c.fillStyle=`rgba(${i%2?'0,0,0':'255,255,255'},.06)`;c.fillRect(caso(i,5,73)*W,caso(i,6,73)*H,2,5)}
 c.fillStyle='#caa24e';c.fillRect(0,0,W,7);c.fillStyle='rgba(0,0,0,.35)';c.fillRect(0,7,W,4);
 t=canvasTex(cv);zoccoli.set(fam,t);return t}
const tappeti=new Map();
// forma: 'tondo' | 'otto' | 'quadro' (medaglioni, con trasparenza fuori)
export function tappeto(fam,forma){const k=fam+forma;let t=tappeti.get(k);if(t)return t;const[f,b,em]=stileDi(fam).t,N=512,cv=tela(N,N),c=cv.getContext('2d');
 c.translate(N/2,N/2);const sagoma=r=>{c.beginPath();if(forma=='tondo')c.arc(0,0,r,0,TAU);else if(forma=='otto')for(let i=0;i<8;i++){const a=(i+.5)*TAU/8;c[i?'lineTo':'moveTo'](Math.cos(a)*r*1.04,Math.sin(a)*r*1.04)}else c.roundRect(-r,-r,2*r,2*r,14);c.closePath()};
 const strato=(r,col)=>{c.fillStyle=col;sagoma(r);c.fill()};
 strato(252,b);strato(240,f);strato(214,b);strato(208,f);
 const n=forma=='quadro'?20:28;for(let i=0;i<n;i++){const a=i*TAU/n;let x=Math.cos(a)*226,y=Math.sin(a)*226;if(forma=='quadro'){const m=Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a)));x/=m;y/=m}c.save();c.translate(x,y);c.rotate(a+TAU/4);c.scale(24,24);motivo(c,'rombo',b,b);c.restore()}
 strato(172,b);strato(164,f);
 for(let i=0;i<8;i++){c.save();c.rotate(i*TAU/8);c.translate(0,-134);c.scale(52,52);motivo(c,em=='alloro'?'rombo':em,b,'#f3e2b8');c.restore()}
 strato(96,b);c.fillStyle=f;c.beginPath();c.arc(0,0,84,0,TAU);c.fill();c.save();c.scale(150,150);motivo(c,em,b,'#f3e2b8');c.restore();
 // trama del tessuto
 c.globalCompositeOperation='source-atop';for(let i=0;i<16000;i++){c.fillStyle=`rgba(${i%2?'0,0,0':'255,255,255'},.09)`;c.fillRect(caso(i,1,81)*N-N/2,caso(i,2,81)*N-N/2,3,2)}
 t=canvasTex(cv);t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;tappeti.set(k,t);return t}
const passatoie=new Map();
// passatoia: si ripete lungo v (la lunghezza)
export function passatoia(fam,col){const k=fam+(col||'');let t=passatoie.get(k);if(t)return t;const[f0,b,em]=stileDi(fam).t,f=col||f0,W=256,H=256,cv=tela(W,H),c=cv.getContext('2d');
 c.fillStyle=f;c.fillRect(0,0,W,H);for(const x of[8,W-26]){c.fillStyle=b;c.fillRect(x,0,18,H);c.fillStyle=f;c.fillRect(x+6,0,6,H)}
 c.fillStyle=b;c.fillRect(34,0,4,H);c.fillRect(W-38,0,4,H);
 for(const y of[0,H/2,H])for(const x of[52,W-52]){c.save();c.translate(x,y);c.scale(20,20);motivo(c,'rombo',b,b);c.restore()}
 c.save();c.translate(W/2,H/2);c.globalAlpha=.85;c.scale(120,120);motivo(c,em=='alloro'?'rombo':em,b,'#f3e2b8');c.restore();
 for(let i=0;i<5000;i++){c.fillStyle=`rgba(${i%2?'0,0,0':'255,255,255'},.09)`;c.fillRect(caso(i,3,83)*W,caso(i,4,83)*H,2,4)}
 t=canvasTex(cv);passatoie.set(k,t);return t}

// ---------- ombre di contatto ----------
function sfumata(w,h,fn){const cv=tela(w,h),c=cv.getContext('2d'),d=c.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){d.data[(y*w+x)*4+3]=255*Math.max(0,Math.min(1,fn(x/(w-1),y/(h-1))))}c.putImageData(d,0,0);const t=new THREE.CanvasTexture(cv);t.userData.keep=1;return t}
const ombra=map=>{const m=new THREE.MeshBasicMaterial({map,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});m.userData.keep=1;return m};
let OMBRE=null;
export function ombre(){return OMBRE||(OMBRE={
 tonda:ombra(sfumata(128,128,(u,v)=>.62*(1-liscio(.35,1,Math.hypot(u-.5,v-.5)*2)))),
 quadra:ombra(sfumata(128,128,(u,v)=>{const x=Math.max(0,Math.abs(u-.5)*2-.5),y=Math.max(0,Math.abs(v-.5)*2-.5);return .6*(1-liscio(0,.5,Math.hypot(x,y)))})),
 // scura sul lato v=1 della tela (contro il muro), trasparente verso la sala
 bordo:ombra(sfumata(8,64,(u,v)=>.55*Math.pow(1-v,1.8)))})}
