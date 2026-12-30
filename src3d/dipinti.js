// Quadri, affreschi e mosaici disegnati su canvas nello stile dell'epoca (per ora: Roma).
// Sono disegni nostri ispirati alla pittura romana, non copie di opere esistenti.
const W=384,H=412;
const caso=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const disco=(c,x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
const ovale=(c,x,y,rx,ry,col,a=0)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,a,0,7);c.fill()};
const poli=(c,col,p)=>{c.fillStyle=col;c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.fill()};
const linea=(c,col,sp,p)=>{c.strokeStyle=col;c.lineWidth=sp;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.stroke()};
// intonaco macchiato e la cornice dipinta rosso-ocra degli affreschi
function fondo(c,col,r,bordo='#7a1f16'){c.fillStyle=col;c.fillRect(0,0,W,H);for(let i=0;i<900;i++){c.fillStyle=r()<.5?'rgba(90,50,20,.05)':'rgba(255,245,220,.07)';c.fillRect(r()*W,r()*H,3+r()*14,2+r()*8)}
 c.strokeStyle=bordo;c.lineWidth=20;c.strokeRect(10,10,W-20,H-20);c.strokeStyle='#d9a441';c.lineWidth=4;c.strokeRect(25,25,W-50,H-50)}
function crepe(c,r){for(let i=0;i<4;i++){let x=r()*W,y=r()*H;const p=[x,y];for(let k=0;k<6;k++){x+=(r()-.5)*40;y+=r()*24;p.push(x,y)}linea(c,'rgba(70,40,20,.22)',1.2,p)}}
const foglia=(c,x,y,a,l,col)=>ovale(c,x,y,l,l*.34,col,a);
const uccello=(c,x,y,s,col,petto)=>{ovale(c,x,y,17*s,10*s,col,-.25);ovale(c,x+3*s,y+3*s,11*s,6*s,petto,-.25);disco(c,x+15*s,y-8*s,7*s,col);poli(c,'#d9a441',[x+21*s,y-10*s,x+30*s,y-7*s,x+21*s,y-5*s]);poli(c,col,[x-13*s,y,x-34*s,y+10*s,x-10*s,y+7*s]);disco(c,x+17*s,y-10*s,1.6*s,'#111')};

const scene={
 tempio(c,r){fondo(c,'#cfe0dc',r);poli(c,'#c9a96a',[28,300,356,300,356,384,28,384]);for(let i=0;i<3;i++){c.fillStyle=i%2?'#e9ddc2':'#d9c9a6';c.fillRect(76-i*14,306+i*14,232+i*28,14)}
  for(let i=0;i<5;i++){const x=92+i*50;c.fillStyle='#f4eddc';c.fillRect(x-9,166,18,140);c.fillStyle='#cdbb92';c.fillRect(x+2,166,7,140);c.fillStyle='#f4eddc';c.fillRect(x-14,156,28,11);c.fillRect(x-14,300,28,8)}
  c.fillStyle='#e9ddc2';c.fillRect(70,132,244,24);poli(c,'#b5502e',[60,132,192,62,324,132]);poli(c,'#f4eddc',[92,126,192,76,292,126]);disco(c,192,108,13,'#d9a441');
  for(const x of[52,330]){ovale(c,x,238,19,66,'#2f6b35');ovale(c,x+5,230,11,52,'#4c8a44')}},
 giardino(c,r){fondo(c,'#2f6b74',r);for(let i=0;i<330;i++){const x=30+r()*324,y=130+r()*220;foglia(c,x,y,r()*6.3,13,['#1f4d2b','#356b34','#4f8a3c','#6f9a48'][r()*4|0])}
  for(let i=0;i<34;i++){const x=40+r()*304,y=150+r()*170,col=r()<.6?'#d94a2b':'#e8b02f';disco(c,x,y,8,col);disco(c,x-2,y-2,3,'#f6d98a')}
  uccello(c,112,104,1.25,'#5a3d24','#d9a441');uccello(c,262,82,1,'#1f3a6b','#e9ddc2');uccello(c,236,186,.95,'#b3222f','#e8b02f');
  c.fillStyle='#e9ddc2';c.fillRect(28,334,328,9);for(let x=34;x<356;x+=27){linea(c,'#e9ddc2',4,[x,384,x+25,343]);linea(c,'#e9ddc2',4,[x+25,384,x,343])}},
 natura(c,r){fondo(c,'#1c1410',r,'#8c2f1d');c.fillStyle='#b98a4a';c.fillRect(28,292,328,16);c.fillStyle='#8a5a2b';c.fillRect(28,308,328,76);
  ovale(c,132,236,62,58,'rgba(170,215,200,.75)');c.strokeStyle='#dff3ea';c.lineWidth=4;c.beginPath();c.ellipse(132,190,44,12,0,0,7);c.stroke();linea(c,'rgba(255,255,255,.65)',7,[94,222,100,262]);
  for(const[x,y,col]of[[112,248,'#8a2f5a'],[146,252,'#d94a2b'],[130,222,'#d9a441'],[158,226,'#6f8a3a']])disco(c,x,y,22,col);
  for(let i=0;i<20;i++)disco(c,240+(i%5)*17-(i/5|0)*5+r()*6,214+(i/5|0)*19+r()*5,12,i%3?'#7c3a6e':'#5b2a5e');foglia(c,244,190,-.4,34,'#4f8a3c');foglia(c,292,200,.5,28,'#356b34');linea(c,'#8a5a2b',5,[268,208,262,176]);
  for(const x of[206,330]){disco(c,x,278,19,'#e8b02f');disco(c,x-6,272,6,'#f6d98a')}},
 ritratto(c,r){fondo(c,'#b5432c',r,'#1c1410');disco(c,192,212,152,'#d9a441');disco(c,192,212,142,'#e9ddc2');c.save();c.beginPath();c.arc(192,212,142,0,7);c.clip();
  poli(c,'#4c6a3c',[84,360,110,276,192,246,274,276,300,360]);linea(c,'#d9a441',9,[138,268,192,310,246,268]);c.fillStyle='#d79a74';c.fillRect(170,226,44,48);
  ovale(c,192,162,86,82,'#4a2a18');ovale(c,192,184,56,68,'#e6ad86');for(let i=0;i<34;i++){const a=Math.PI+i/33*Math.PI;disco(c,192+Math.cos(a)*(58+r()*16),170+Math.sin(a)*(54+r()*16),13,i%2?'#5a3420':'#3f2414')}
  c.strokeStyle='#d9a441';c.lineWidth=7;c.beginPath();c.arc(192,170,62,Math.PI*1.1,Math.PI*1.9);c.stroke();
  for(const q of[-1,1]){ovale(c,192+q*23,180,12,7,'#fff8e8');disco(c,192+q*23,180,5.5,'#2a1a0a');linea(c,'#3f2414',4,[192+q*10,165,192+q*36,167]);disco(c,192+q*57,204,6,'#d9a441')}
  linea(c,'#b97a56',3.5,[192,176,187,208,197,210]);ovale(c,192,229,17,6,'#a8382c');
  linea(c,'#8a5a2b',8,[226,296,262,214]);disco(c,248,278,15,'#e6ad86');c.restore()},
 marina(c,r){fondo(c,'#bcd9d8',r);c.fillStyle='#2f6e8a';c.fillRect(28,226,328,158);for(let y=240;y<384;y+=18)for(let x=30+(y%36);x<348;x+=44)linea(c,y<300?'#9fd0d0':'#d8efe8',3,[x,y+4,x+10,y-2,x+20,y+4]);
  poli(c,'#a9b98a',[28,226,90,176,150,206,200,226]);poli(c,'#8a9a6a',[210,226,292,160,356,200,356,226]);
  linea(c,'#5a3d24',6,[196,268,196,96]);c.fillStyle='#e9ddc2';c.beginPath();c.moveTo(122,112);c.quadraticCurveTo(196,96,270,112);c.quadraticCurveTo(252,168,262,226);c.quadraticCurveTo(196,212,130,226);c.quadraticCurveTo(142,168,122,112);c.fill();for(const x of[160,196,232])linea(c,'#b5432c',11,[x,110,x,216]);linea(c,'#5a3d24',6,[118,112,274,112]);
  c.fillStyle='#7a4a22';c.beginPath();c.moveTo(72,262);c.quadraticCurveTo(100,330,210,326);c.lineTo(300,318);c.lineTo(350,300);c.lineTo(300,292);c.lineTo(300,268);c.quadraticCurveTo(180,286,72,262);c.fill();
  linea(c,'#d9a441',5,[92,286,296,290]);for(let x=104;x<292;x+=24){disco(c,x,296,6,'#e8b02f');linea(c,'#5a3d24',5,[x,310,x-20,356])}disco(c,302,296,8,'#fff8e8');disco(c,303,296,4,'#111')},
 vesuvio(c,r){fondo(c,'#e7d2a6',r);poli(c,'#8a7a4a',[28,330,118,190,192,86,262,196,356,330]);poli(c,'#6b7a3c',[28,330,118,190,166,214,226,176,262,196,356,330]);
  for(let i=0;i<150;i++){const t=r(),x=192+(r()-.5)*300*t,y=110+220*t;disco(c,x,y,3+r()*4,r()<.5?'#3f5a28':'#7a8a3c')}
  c.fillStyle='#b98a4a';c.fillRect(28,330,328,54);for(let x=38;x<350;x+=30){linea(c,'#5a3d24',4,[x,378,x,334]);for(let i=0;i<7;i++)disco(c,x+(i%3)*7-7,340+i*5,5,'#6a2a5e');foglia(c,x+6,334,-.3,12,'#4f8a3c')}
  linea(c,'rgba(120,100,80,.55)',7,[192,84,180,62,204,46,190,32])},
 lupa(c,r){fondo(c,'#8c2f1d',r,'#1c1410');c.fillStyle='#e9ddc2';c.fillRect(54,86,276,252);c.fillStyle='#c9a96a';c.fillRect(54,288,276,50);const b='#6b4a2a',b2='#8a6238';
  for(const x of[122,150,252,278])linea(c,b,14,[x,212,x+4,290]);ovale(c,196,198,100,42,b);ovale(c,258,190,42,44,b);linea(c,b,34,[266,188,292,140]);ovale(c,296,134,30,26,b);poli(c,b,[308,124,346,148,312,154]);poli(c,b,[276,116,280,82,296,112]);poli(c,b,[298,112,312,86,316,120]);disco(c,304,130,4,'#f6d860');linea(c,b,12,[100,192,72,214,74,262]);
  for(const x of[140,172,204])disco(c,x,240,8,b2);for(const[x,q]of[[150,1],[212,-1]]){ovale(c,x,266,20,27,'#d99a72');disco(c,x+q*8,232,17,'#e6ad86');ovale(c,x+q*8,222,17,10,'#5a3420');linea(c,'#d99a72',8,[x,262,x+q*26,238]);linea(c,'#d99a72',10,[x,282,x+q*24,292])}
  c.fillStyle='#7a1f16';c.font='bold 30px Georgia,serif';c.textAlign='center';c.fillText('ROMA',192,126)},
 aquila(c,r){fondo(c,'#7a1f16',r,'#1c1410');c.strokeStyle='#4f8a3c';c.lineWidth=5;c.beginPath();c.arc(192,206,128,0,7);c.stroke();for(let i=0;i<46;i++){const a=i/46*6.283;for(const q of[-1,1])foglia(c,192+Math.cos(a)*(128+q*12),206+Math.sin(a)*(128+q*12),a+1.57+q*.6,17,i%2?'#4f8a3c':'#6f9a48')}
  for(const q of[-1,1])for(let i=0;i<7;i++){const a=-.15+i*.17,l=108-Math.abs(i-3)*9;ovale(c,192+q*(14+Math.cos(a)*l*.5),190-Math.sin(a)*l*.5,l*.52,9,i%2?'#e8b02f':'#d4a017',-q*a)}
  ovale(c,192,206,28,48,'#d9a441');disco(c,192,148,19,'#e8b02f');poli(c,'#f6d860',[204,142,232,152,206,160]);disco(c,198,143,3.5,'#111');poli(c,'#d4a017',[172,246,192,292,212,246]);linea(c,'#f6d860',6,[140,268,244,268])},
 biga(c,r){fondo(c,'#d8a65a',r);c.fillStyle='#b5824a';c.fillRect(28,318,328,66);for(let i=0;i<80;i++)disco(c,28+r()*328,320+r()*60,2+r()*3,'#8a5a2b');
  const cavallo=(x,y,col,cr)=>{for(const[a,b]of[[-36,-52],[-20,-4],[30,44],[40,70]])linea(c,col,9,[x+a,y+20,x+b,y+58+(b>0?0:8)]);ovale(c,x,y,56,28,col,-.12);linea(c,col,24,[x+38,y-8,x+66,y-52]);ovale(c,x+80,y-58,24,13,col,.45);poli(c,col,[x+58,y-66,x+62,y-88,x+72,y-64]);linea(c,cr,9,[x+32,y-22,x+60,y-66]);linea(c,cr,12,[x-52,y-6,x-84,y+18]);disco(c,x+80,y-62,3,'#111')};
  cavallo(210,232,'#e9ddc2','#8a5a2b');cavallo(188,250,'#6b3a22','#2a1a0a');
  linea(c,'#5a3d24',6,[96,268,180,250]);ovale(c,150,222,17,30,'#b3222f',.25);disco(c,160,182,15,'#e6ad86');ovale(c,158,172,17,11,'#d9a441');linea(c,'#e6ad86',8,[158,208,204,212]);linea(c,'#2a1a0a',2,[204,212,268,194]);
  poli(c,'#a8382c',[72,238,140,228,150,300,88,304]);c.strokeStyle='#d9a441';c.lineWidth=8;c.beginPath();c.arc(104,306,38,0,7);c.stroke();for(let i=0;i<4;i++){const a=i*.785;linea(c,'#d9a441',5,[104-Math.cos(a)*36,306-Math.sin(a)*36,104+Math.cos(a)*36,306+Math.sin(a)*36])}},
 vasi(c,r){fondo(c,'#e3b86a',r);c.fillStyle='#8a5a2b';c.fillRect(28,310,328,20);c.fillStyle='#b5432c';c.fillRect(28,330,328,54);
  const anfora=(x,y,s,col)=>{ovale(c,x,y,34*s,58*s,col);c.fillStyle=col;c.fillRect(x-11*s,y-90*s,22*s,40*s);ovale(c,x,y-92*s,18*s,7*s,col);poli(c,col,[x-20*s,y+40*s,x,y+74*s,x+20*s,y+40*s]);for(const q of[-1,1]){c.strokeStyle=col;c.lineWidth=7*s;c.beginPath();c.moveTo(x+q*10*s,y-84*s);c.quadraticCurveTo(x+q*42*s,y-76*s,x+q*28*s,y-30*s);c.stroke()}c.fillStyle='#1c1410';c.fillRect(x-32*s,y-14*s,64*s,15*s);linea(c,'rgba(255,230,200,.6)',4*s,[x-22*s,y+8*s,x-14*s,y+36*s])};
  anfora(112,228,1.1,'#b5502e');anfora(268,242,.95,'#9a4430');anfora(194,270,.62,'#c4572f');for(let i=0;i<6;i++)foglia(c,60+i*54,62+(i%2)*14,i%2?.4:-.4,25,'#4f8a3c')},
 // --- mappe e libri degli oggetti alle pareti ---
 colli(c,r){pergamena(c,r,'I SETTE COLLI');linea(c,'#4f8fae',20,[86,86,120,140,96,196,128,262,110,330,140,372]);
  for(const[x,y,n]of[[212,108,'Quirinale'],[282,142,'Viminale'],[308,208,'Esquilino'],[288,286,'Celio'],[202,322,'Aventino'],[190,246,'Palatino'],[170,166,'Campidoglio']]){poli(c,'#8a9a5a',[x-34,y+14,x-8,y-20,x+8,y-20,x+34,y+14]);poli(c,'#a9b977',[x-20,y+14,x-4,y-14,x+8,y-20,x+2,y+14]);c.fillStyle='#4a2c14';c.font='bold 17px Georgia,serif';c.textAlign='center';c.fillText(n,x,y+32)}},
 impero(c,r){pergamena(c,r,'IMPERIUM');c.fillStyle='#6fa3b5';c.fillRect(40,92,304,268);const t='#d9b978',ro='#b5432c';
  const terra=(col,p)=>{poli(c,col,p);linea(c,'#6b4a24',2,p.concat(p[0],p[1]))};
  terra(ro,[40,212,60,196,104,200,112,168,96,140,128,120,170,132,196,150,238,142,284,160,318,156,344,172,344,206,298,204,276,226,250,208,232,224,214,196,196,190,212,232,226,252,208,250,182,212,150,184,126,206,104,254,62,262,40,240]);
  terra(ro,[104,104,120,84+10,140,100,132,124,110,126]);terra(t,[150,92,344,92,344,140,300,134,250,118,200,122,168,108]);
  terra(ro,[40,286,88,276,142,284,176,300,224,296,262,312,300,286,322,244,344,250,344,330,300,336,262,336,220,322,172,326,120,308,40,316]);terra(t,[40,316,120,308,172,326,220,322,262,336,344,330,344,360,40,360]);
  disco(c,178,190,7,'#f6d860');c.fillStyle='#fff8e8';c.font='bold 17px Georgia,serif';c.textAlign='left';c.fillText('ROMA',160,178);c.font='italic 18px Georgia,serif';c.fillText('Mare Nostrum',120,276)},
 fasci(c,r){fondo(c,'#8c2f1d',r,'#1c1410');disco(c,192,206,140,'#e9ddc2');for(let i=0;i<9;i++){const x=156+i*9;linea(c,i%2?'#8a5a2b':'#a9733a',9,[x,84,x,336])}
  poli(c,'#b8c0cc',[232,104,292,80,300,150,232,132]);linea(c,'#8a94a6',4,[286,86,296,144]);linea(c,'#5a3415',10,[236,92,236,336]);for(const y of[134,218,300]){linea(c,'#b3222f',14,[148,y,242,y+8]);linea(c,'#b3222f',9,[152,y+14,238,y-8])}},
 commentari(c,r){fondo(c,'#2f4a3c',r,'#1c1410');for(const[x,a]of[[0,-.05]]){c.save();c.translate(192,206);c.rotate(a);c.fillStyle='#f0e2bd';c.fillRect(-132,-136,264,272);
   for(const y of[-144,144]){c.fillStyle='#c9a96a';c.fillRect(-146,y-13,292,26);disco(c,-152,y,15,'#d9a441');disco(c,152,y,15,'#d9a441')}
   c.fillStyle='#7a1f16';c.font='bold 25px Georgia,serif';c.textAlign='center';c.fillText('C. IVLII CAESARIS',0,-92);c.fillText('COMMENTARII',0,-62);c.fillStyle='#2a1a0a';c.font='20px Georgia,serif';['GALLIA EST OMNIS','DIVISA IN PARTES TRES,','QUARUM UNAM INCOLUNT','BELGAE, ALIAM AQUITANI,','TERTIAM QUI IPSORUM','LINGUA CELTAE, NOSTRA','GALLI APPELLANTUR.'].forEach((t,i)=>c.fillText(t,0,-22+i*24));c.restore()}},
 // --- mosaici (per le lastre sugli espositori) ---
 cane(c,r){mosaico(c,r,'#e9ddc2',g=>{const n='#1c1410';for(const x of[120,152,232,262])linea(g,n,17,[x,232,x+(x>200?14:-6),308]);ovale(g,186,212,98,44,n,-.08);linea(g,n,34,[248,200,288,150]);ovale(g,296,142,36,27,n,.15);poli(g,n,[308,134,358,152,312,166]);poli(g,n,[272,124,270,86,296,118]);poli(g,n,[298,116,312,84,322,126]);linea(g,n,13,[96,200,56,166,62,128]);disco(g,306,136,6,'#f6f0dc');linea(g,'#b3222f',11,[262,166,292,186]);linea(g,'#8a8a92',5,[276,182,300,232,336,268]);poli(g,'#f6f0dc',[318,156,324,166,330,156])});scritta(c,'CAVE CANEM',44)},
 pesce(c,r){mosaico(c,r,'#e9ddc2',g=>{const p=(x,y,s,col,col2,v)=>{g.save();g.translate(x,y);g.scale(v*s,s);ovale(g,0,0,92,42,col);poli(g,col,[-78,0,-132,-42,-118,0,-132,42]);poli(g,col2,[-20,-36,26,-66,36,-34]);for(let i=0;i<4;i++)linea(g,col2,7,[-44+i*24,-26,-32+i*24,0,-44+i*24,26]);disco(g,56,-10,11,'#f6f0dc');disco(g,58,-10,5,'#111');linea(g,'#111',5,[84,12,62,18]);g.restore()};
  p(210,140,1,'#2f6e8a','#9fd0d0',1);p(172,276,.85,'#b5432c','#e8b02f',-1);for(let i=0;i<5;i++)disco(g,80+i*14,300-i*46,9,'#d9a441')});scritta(c,'ΙΧΘΥΣ',48)},
};
// le lettere restano intere: a tessere non si leggerebbero
function scritta(c,t,px){c.fillStyle='#e9ddc2';c.fillRect(36,326,W-72,56);c.fillStyle='#1c1410';c.font=`bold ${px}px Georgia,serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(t,W/2,356,W-84);c.textBaseline='alphabetic'}
function pergamena(c,r,titolo){fondo(c,'#e6d3a8',r,'#5a3415');c.fillStyle='#7a1f16';c.font='bold 30px Georgia,serif';c.textAlign='center';c.fillText(titolo,192,66)}
// il disegno ridotto a tessere, con le fughe
function mosaico(c,r,base,disegna){const s=document.createElement('canvas');s.width=W;s.height=H;const g=s.getContext('2d',{willReadFrequently:true});g.fillStyle=base;g.fillRect(0,0,W,H);disegna(g);
 const d=g.getImageData(0,0,W,H).data,T=9;c.fillStyle='#8a7a5a';c.fillRect(0,0,W,H);
 for(let y=0;y<H;y+=T)for(let x=0;x<W;x+=T){const i=((Math.min(H-1,y+4))*W+Math.min(W-1,x+4))*4,k=(r()-.5)*22;c.fillStyle=`rgb(${d[i]+k},${d[i+1]+k},${d[i+2]+k})`;c.fillRect(x+.6+r(),y+.6+r(),T-2,T-2)}
 c.strokeStyle='#1c1410';c.lineWidth=16;c.strokeRect(8,8,W-16,H-16);c.strokeStyle='#b5432c';c.lineWidth=7;c.strokeRect(22,22,W-44,H-44)}

export const QUADRI=['tempio','giardino','natura','ritratto','marina','vesuvio','lupa','aquila','biga','vasi'];
export function dipingi(c,nome){const r=caso(1+[...nome].reduce((a,x)=>a*31+x.charCodeAt(0)&0xffffff,7));scene[nome](c,r);if(nome!='cane'&&nome!='pesce')crepe(c,r)}
export const DIPINTO_W=W,DIPINTO_H=H;
