// Quadri, affreschi e mosaici disegnati su canvas nello stile dell'epoca (per ora: Preistoria, Roma, Egitto e Sumeri).
// Sono disegni nostri ispirati all'arte delle grotte, alla pittura romana, egizia e sumera, non copie di opere esistenti.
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

// ---------- Egitto: pittura delle tombe (figure di profilo, fondo chiaro, fasce colorate) ----------
function tomba(c,r,col='#e6cf9a'){fondo(c,col,r,'#1f3a6b');for(let x=30,i=0;x<354;x+=18,i++){c.fillStyle=['#b5432c','#1f3a6b','#2a9d8f','#d9a441'][i%4];c.fillRect(x,30,16,14);c.fillRect(x,368,16,14)}}
// persona in piedi: testa di profilo, spalle di fronte, gambe di lato. v = verso (1 destra, -1 sinistra)
function figura(c,x,y,s,v,{pelle='#b9653a',veste='#fff8e8',testa='parrucca',braccio=1}={}){c.save();c.translate(x,y);c.scale(v*s,s);
 linea(c,pelle,11,[-6,-70,-14,0,0,0]);linea(c,pelle,11,[8,-70,18,0,32,0]);poli(c,veste,[-20,-74,22,-74,30,-34,-18,-40]);
 poli(c,pelle,[-28,-132,28,-132,12,-72,-12,-72]);poli(c,veste,[-13,-110,13,-110,14,-74,-14,-74]);linea(c,'#d9a441',8,[-18,-128,0,-119,18,-128]);
 linea(c,pelle,9,braccio?[22,-128,44,-108,64,-124]:[22,-128,30,-94,28,-66]);linea(c,pelle,9,[-24,-128,-30,-94,-22,-66]);
 c.fillStyle=pelle;c.fillRect(-6,-145,12,16);disco(c,3,-158,17,pelle);poli(c,pelle,[16,-166,27,-154,16,-148]);
 if(testa=='parrucca'){poli(c,'#1c1410',[-18,-134,-19,-166,-4,-178,16,-172,19,-164,2,-162,-2,-134])}
 else if(testa=='nemes'){poli(c,'#d9a441',[-22,-126,-18,-170,0,-180,18,-170,16,-162,0,-160,-2,-128]);for(let i=0;i<4;i++)linea(c,'#1f3a6b',4,[-18,-164+i*10,-3,-164+i*10])}
 else if(testa=='corona'){poli(c,'#b5432c',[-16,-166,-18,-204,-10,-204,-6,-176,18,-168]);poli(c,'#fff8e8',[-8,-170,-2,-212,6,-216,10,-170])}
 else if(testa=='sciacallo'){disco(c,3,-158,19,'#1c1410');poli(c,'#1c1410',[12,-170,44,-154,14,-146]);poli(c,'#1c1410',[-10,-168,-12,-200,2,-172]);poli(c,'#1c1410',[0,-172,6,-202,12,-170])}
 disco(c,8,-160,4,'#fff8e8');disco(c,9,-160,2.2,'#111');linea(c,'#111',2,[3,-165,17,-164]);c.restore()}
const onde=(c,y0,y1,col,chiaro)=>{c.fillStyle=col;c.fillRect(28,y0,328,y1-y0);for(let y=y0+12;y<y1-4;y+=17){const p=[30,y];for(let x=44;x<356;x+=14)p.push(x,y+((x/14|0)%2?-6:5));linea(c,chiaro,3,p)}};
const piramide=(c,x,y,w,h)=>{poli(c,'#d9a441',[x-w,y,x,y-h,x+w,y]);poli(c,'#b8801f',[x,y-h,x+w,y,x+w*.25,y])};
const palma=(c,x,y,h)=>{linea(c,'#8a5a2b',9,[x,y,x+4,y-h]);for(const a of[-2.9,-2.3,-1.6,-.9,-.3])linea(c,'#3f7d3a',7,[x+4,y-h,x+4+Math.cos(a)*38,y-h+Math.sin(a)*26,x+4+Math.cos(a)*62,y-h+Math.sin(a)*26+22])};
function geroglifico(c,x,y,i,col){c.save();c.translate(x,y);const g=[()=>uccello(c,0,0,.55,col,col),()=>{c.strokeStyle=col;c.lineWidth=4;c.beginPath();c.ellipse(0,0,13,7,0,0,7);c.stroke();disco(c,0,0,4,col)},()=>{linea(c,col,4,[-12,4,-6,-4,0,4,6,-4,12,4])},()=>{c.strokeStyle=col;c.lineWidth=4;c.beginPath();c.ellipse(0,-8,6,8,0,0,7);c.stroke();linea(c,col,4,[0,0,0,13]);linea(c,col,4,[-9,2,9,2])},
 ()=>disco(c,0,0,10,col),()=>{c.fillStyle=col;c.fillRect(-4,-13,8,26)},()=>poli(c,col,[-12,9,0,-11,12,9]),()=>{ovale(c,0,2,8,11,col);linea(c,col,3,[-10,-6,10,-6]);disco(c,0,-11,5,col)},()=>linea(c,col,4,[-11,10,-11,-6,2,-12,12,-2,0,4,10,10])][i%9];g();c.restore()}
Object.assign(scene,{
 papiri(c,r){tomba(c,r);onde(c,300,364,'#2a6f9e','#8fd0e0');for(let i=0;i<7;i++){const x=56+i*46,h=150+r()*80;linea(c,'#3f7d3a',7,[x,320,x+(r()-.5)*18,320-h]);const y=320-h;for(let j=0;j<9;j++){const a=-2.6+j*.26;linea(c,j%2?'#4f9a48':'#6f9a48',3,[x,y,x+Math.cos(a)*30,y+Math.sin(a)*30])}}
  uccello(c,104,96,1.1,'#1f3a6b','#fff8e8');uccello(c,262,128,.9,'#b5432c','#d9a441');uccello(c,190,74,.8,'#5a3d24','#e9ddc2')},
 offerta(c,r){tomba(c,r);c.fillStyle='#5a3415';c.fillRect(28,344,328,8);figura(c,92,342,1.15,1,{testa:'parrucca'});c.fillStyle='#8a5a2b';c.fillRect(214,262,104,10);linea(c,'#8a5a2b',9,[266,272,266,344]);
  for(let i=0;i<4;i++)ovale(c,228+i*26,250,14,9,'#c4883a');ovale(c,250,230,16,10,'#e8c060');ovale(c,290,232,11,18,'#7c3a6e');poli(c,'#b5502e',[318,344,310,296,322,284,334,296,326,344]);for(let i=0;i<6;i++)geroglifico(c,70+i*50,78,i*2,'#3a2a10')},
 barca(c,r){tomba(c,r);onde(c,286,364,'#2a6f9e','#8fd0e0');c.fillStyle='#a9733a';c.beginPath();c.moveTo(48,236);c.quadraticCurveTo(70,300,192,300);c.quadraticCurveTo(316,300,340,228);c.quadraticCurveTo(300,276,192,274);c.quadraticCurveTo(86,276,48,236);c.fill();
  c.fillStyle='#fff8e8';c.beginPath();c.moveTo(128,78);c.quadraticCurveTo(212,110,128,190);c.fill();linea(c,'#5a3415',7,[128,272,128,66]);figura(c,218,274,.62,1,{braccio:1});figura(c,276,272,.55,1);for(const x of[92,128,164])linea(c,'#5a3415',5,[x,270,x-34,336]);disco(c,296,92,30,'#d94a2b')},
 caccia(c,r){tomba(c,r,'#ecdcae');onde(c,306,364,'#2a6f9e','#8fd0e0');figura(c,112,306,1.05,1,{veste:'#fff8e8'});c.strokeStyle='#5a3415';c.lineWidth=6;c.beginPath();c.arc(176,176,46,-1.2,1.2);c.stroke();linea(c,'#111',2,[193,133,193,219]);linea(c,'#5a3415',4,[150,176,240,176]);
  for(const[x,y,a]of[[270,120,'#1f3a6b'],[312,176,'#b5432c'],[258,214,'#5a3d24']])uccello(c,x,y,.95,a,'#e9ddc2');for(let x=230;x<356;x+=16){linea(c,'#3f7d3a',5,[x,330,x+4,262+r()*20]);disco(c,x+4,262+r()*20,8,'#4f9a48')}},
 orto(c,r){tomba(c,r,'#e9d9a6');c.fillStyle='#2a6f9e';c.fillRect(112,150,160,124);onde(c,150,150,'#2a6f9e','#8fd0e0');for(let y=166;y<270;y+=17){const p=[114,y];for(let x=128;x<272;x+=14)p.push(x,y+((x/14|0)%2?-5:4));linea(c,'#8fd0e0',3,p)}
  for(const[x,y]of[[150,188],[230,212],[178,246]]){ovale(c,x,y,17,7,'#d9a441');poli(c,'#d9a441',[x-13,y,x-28,y-9,x-28,y+9]);disco(c,x+9,y-2,2,'#111')}for(const x of[62,322]){palma(c,x,190,92);palma(c,x,350,92)}for(const x of[140,192,244]){palma(c,x,128,44);palma(c,x,358,44)}},
 anubi(c,r){tomba(c,r);c.fillStyle='#5a3415';c.fillRect(28,348,328,8);c.fillStyle='#d9a441';c.fillRect(150,256,170,18);for(const x of[160,306])linea(c,'#d9a441',10,[x,272,x,348]);disco(c,160,248,17,'#1f3a6b');ovale(c,240,240,74,17,'#fff8e8');for(let i=0;i<7;i++)linea(c,'#c9b48a',3,[190+i*18,226,184+i*18,254]);
  figura(c,98,348,1.12,1,{testa:'sciacallo'});for(let i=0;i<5;i++)geroglifico(c,170+i*36,96,i+3,'#3a2a10');disco(c,238,156,24,'#d94a2b');for(const q of[-1,1])linea(c,'#2a9d8f',10,[238+q*24,160,238+q*74,142,238+q*100,160])},
 mietitura(c,r){tomba(c,r);c.fillStyle='#b98a4a';c.fillRect(28,326,328,38);for(let x=178;x<356;x+=13){linea(c,'#b8801f',3,[x,328,x+3,222]);ovale(c,x+4,214,5,14,'#d9a441',.15)}figura(c,108,330,1.1,1,{braccio:1});c.strokeStyle='#8a8f99';c.lineWidth=6;c.beginPath();c.arc(186,210,22,-1.6,1.4);c.stroke();
  for(let i=0;i<6;i++)geroglifico(c,66+i*52,80,i+1,'#3a2a10')},
 musica(c,r){tomba(c,r,'#e4c488');c.fillStyle='#5a3415';c.fillRect(28,344,328,8);figura(c,104,344,1.05,1,{veste:'#fff8e8'});c.strokeStyle='#8a5a2b';c.lineWidth=9;c.beginPath();c.moveTo(196,344);c.quadraticCurveTo(212,210,160,176);c.stroke();for(let i=0;i<6;i++)linea(c,'#fff8e8',1.5,[166+i*6,182+i*5,196,330]);
  figura(c,274,344,1.05,-1,{pelle:'#d79a74'});linea(c,'#5a3415',5,[206,212,236,240]);for(const x of[104,274])ovale(c,x,150,8,13,'#fff8e8')},
 // --- i quattro dipinti della sala ---
 nilo(c,r){tomba(c,r,'#ecdcae');for(const x of[92,150])piramide(c,x,164,42,56);disco(c,290,96,28,'#d94a2b');c.fillStyle='#6f9a48';c.fillRect(28,164,328,200);onde(c,204,316,'#2a6f9e','#8fd0e0');for(const x of[58,104,316,344])palma(c,x,204,58);
  c.fillStyle='#a9733a';c.beginPath();c.moveTo(118,240);c.quadraticCurveTo(190,288,268,232);c.quadraticCurveTo(190,258,118,240);c.fill();c.fillStyle='#fff8e8';c.beginPath();c.moveTo(192,176);c.quadraticCurveTo(236,206,192,244);c.fill();linea(c,'#5a3415',4,[192,254,192,172]);ovale(c,120,298,34,9,'#3f7d3a');disco(c,148,292,9,'#3f7d3a');for(let x=40;x<350;x+=22){linea(c,'#d9a441',3,[x,364,x+2,332]);ovale(c,x+3,330,4,9,'#d9a441')}},
 geroglifici(c,r){tomba(c,r,'#e6cf9a');for(let k=0;k<6;k++){const x=62+k*52;linea(c,'#8a5a2b',2,[x+26,56,x+26,356]);for(let i=0;i<8;i++)geroglifico(c,x,76+i*38,(k*4+i*7+(r()*3|0)),['#1c1410','#b5432c','#1f3a6b','#2f7d32'][(i+k)%4])}
  c.strokeStyle='#d9a441';c.lineWidth=5;c.beginPath();c.roundRect(94,60,42,148,21);c.stroke()},
 akhenaton(c,r){tomba(c,r,'#d9c08a');disco(c,192,92,36,'#e8c040');for(let i=0;i<9;i++){const x=70+i*31;linea(c,'#b8801f',2.5,[192,116,x,208]);disco(c,x,208,4.5,'#b8801f')}c.fillStyle='#8a6a3a';c.fillRect(28,344,328,8);
  figura(c,92,344,1.05,1,{testa:'corona'});figura(c,292,344,1,-1,{pelle:'#d79a74',testa:'nemes'});figura(c,166,344,.55,1,{pelle:'#d79a74',braccio:0});figura(c,222,344,.45,-1,{pelle:'#d79a74',braccio:0})},
 djoser(c,r){tomba(c,r,'#bcd9e0');c.fillStyle='#e0bf7a';c.fillRect(28,286,328,78);for(let i=0;i<6;i++){const w=148-i*21,y=286-i*32;c.fillStyle='#d9b27a';c.fillRect(192-w,y-32,w*2,32);c.fillStyle='#b98f55';c.fillRect(192,y-32,w,32);linea(c,'#8a6a3a',2,[192-w,y-32,192+w,y-32])}disco(c,312,86,24,'#f5c542');for(const x of[56,330])palma(c,x,340,66);figura(c,120,358,.4,1,{braccio:1})},
 // --- papiri e rilievi (per le lastre sugli espositori) ---
 pianta(c,r){tomba(c,r,'#e9d9a6');const p=(x,y,w,h)=>{c.strokeStyle='#7a1f16';c.lineWidth=5;c.strokeRect(x,y,w,h)};p(92,62,200,290);p(116,86,152,82);p(116,190,152,138);for(let i=0;i<3;i++){p(124+i*50,98,36,44)}for(let y=210;y<320;y+=28)for(let x=138;x<260;x+=36)disco(c,x,y,7,'#1c1410');for(const y of[168,330]){c.fillStyle='#e9d9a6';c.fillRect(174,y-5,36,30)}for(let i=0;i<5;i++)geroglifico(c,60,100+i*56,i*2+1,'#1c1410')},
 punt(c,r){tomba(c,r,'#d9c08a');onde(c,306,364,'#2a6f9e','#8fd0e0');c.fillStyle='#8a5a2b';c.beginPath();c.moveTo(44,262);c.quadraticCurveTo(120,330,270,288);c.quadraticCurveTo(150,290,44,262);c.fill();linea(c,'#5a3415',6,[156,290,156,90]);c.fillStyle='#fff8e8';c.fillRect(96,104,120,62);
  for(const[x,h]of[[290,150],[336,110]]){palma(c,x,300,h)}poli(c,'#c9a06a',[278,300,296,252,314,300]);linea(c,'#c9a06a',6,[282,300,282,326]);for(const x of[84,122,200])ovale(c,x,268,17,13,'#7a4a22');disco(c,158,86,13,'#8b5e2e');disco(c,163,82,3,'#111');linea(c,'#8b5e2e',5,[150,96,134,118,146,128])},
 qadesh(c,r){tomba(c,r,'#e0c088');c.fillStyle='#8a6a3a';c.fillRect(28,330,328,8);for(const x of[250,310]){figura(c,x,330,.62,-1,{veste:'#7b2d8e',braccio:1})}
  for(const[a,b]of[[150,176],[172,210],[222,212],[238,256]])linea(c,'#6b3a22',8,[a,268,b,326]);ovale(c,196,262,52,25,'#6b3a22');linea(c,'#6b3a22',22,[228,250,254,206]);ovale(c,266,204,23,12,'#6b3a22',.5);linea(c,'#d9a441',7,[232,240,250,196]);disco(c,268,200,3,'#111');
  poli(c,'#b5432c',[60,252,120,240,126,310,72,310]);c.strokeStyle='#d9a441';c.lineWidth=7;c.beginPath();c.arc(98,308,30,0,7);c.stroke();for(let i=0;i<3;i++){const a=i*1.05;linea(c,'#d9a441',4,[98-Math.cos(a)*28,308-Math.sin(a)*28,98+Math.cos(a)*28,308+Math.sin(a)*28])}
  figura(c,96,262,.78,1,{testa:'corona',braccio:1});c.strokeStyle='#5a3415';c.lineWidth=5;c.beginPath();c.arc(146,166,38,-1.2,1.2);c.stroke();linea(c,'#5a3415',3,[132,166,232,166]);for(let i=0;i<6;i++)linea(c,'#5a3415',2.5,[200+i*24,70+(i%3)*18,230+i*24,96+(i%3)*18])},
 abbott(c,r){fondo(c,'#d9bf88',r,'#5a3415');for(let i=0;i<13;i++){let x=330;const y=62+i*23;while(x>60){const w=8+r()*24;linea(c,i==0||i==7?'#a8382c':'#2a1a0a',3,[x,y+(r()-.5)*8,x-w*.5,y+(r()-.5)*12,x-w,y+(r()-.5)*8]);x-=w+7}}},
 ostrakon(c,r){fondo(c,'#3a2a1a',r,'#1c1410');poli(c,'#e2cfa0',[60,96,150,52,290,74,338,170,318,300,224,362,98,336,48,226]);c.save();figura(c,160,300,1.15,1,{pelle:'#c9785a',braccio:1});c.restore();for(let x=80;x<320;x+=30)linea(c,'rgba(168,56,44,.45)',1.5,[x,96,x,316]);for(let y=120;y<320;y+=30)linea(c,'rgba(168,56,44,.45)',1.5,[80,y,310,y])},
});
// ---------- Sumeri: mosaici di conchiglia su lapislazzuli, rilievi su pietra e argilla ----------
function lapis(c,r){fondo(c,'#1f3a6b',r,'#5a3415');for(let i=0;i<420;i++){c.fillStyle=['#2a4a86','#182f5a','#3a5a96'][r()*3|0];c.fillRect(30+r()*320,30+r()*348,9,9)}for(const y of[36,366]){for(let x=36,i=0;x<350;x+=16,i++)poli(c,i%2?'#b5432c':'#efe3c8',[x,y,x+8,y-8,x+16,y,x+8,y+8])}}
const fascia2=(c,y)=>{c.fillStyle='#b5432c';c.fillRect(30,y,324,6);c.fillStyle='#efe3c8';c.fillRect(30,y+6,324,3)};
// omino sumero: gonna a ciocche, testa rasata, occhio grande, mani giunte o con un carico
function sumero(c,x,y,s,v,{col='#efe3c8',carico=0,barba=0}={}){c.save();c.translate(x,y);c.scale(v*s,s);
 linea(c,col,7,[-6,-30,-8,0,2,0]);linea(c,col,7,[7,-30,10,0,20,0]);poli(c,col,[-14,-58,14,-58,19,-22,-19,-22]);for(let i=-16;i<18;i+=7)linea(c,'#8a6a3a',1.5,[i*.8,-50,i,-24]);
 poli(c,col,[-16,-88,16,-88,9,-56,-9,-56]);linea(c,col,6,carico?[12,-84,26,-72,20,-102]:[12,-82,24,-66,10,-70]);disco(c,3,-101,13,col);poli(c,col,[13,-108,24,-97,13,-94]);disco(c,7,-103,4.5,'#fff8e8');disco(c,8,-103,2.4,'#111');
 if(barba)poli(c,'#3a2a1a',[0,-96,18,-94,8,-70,-2,-80]);if(carico){ovale(c,18,-112,16,10,'#c9a06a');disco(c,12,-120,6,'#8a5a2b');disco(c,24,-121,6,'#8a5a2b')}c.restore()}
const toro=(c,x,y,s,col)=>{c.save();c.translate(x,y);c.scale(s,s);for(const d of[-30,-18,18,30])linea(c,col,8,[d,-22,d+2,0]);ovale(c,0,-34,42,21,col);disco(c,42,-54,15,col);linea(c,col,16,[28,-42,42,-54]);linea(c,'#d9a441',4,[40,-66,34,-80,44,-86]);linea(c,'#d9a441',4,[48,-66,58,-78,52,-86]);disco(c,47,-56,3,'#111');linea(c,col,4,[-40,-42,-50,-14]);c.restore()};
const pecora=(c,x,y,col)=>{for(const d of[-12,-4,8,15])linea(c,col,4,[x+d,y-12,x+d,y]);ovale(c,x,y-18,20,12,col);disco(c,x+21,y-28,7,col);disco(c,x+23,y-29,1.6,'#111');c.strokeStyle='#d9a441';c.lineWidth=2.5;c.beginPath();c.arc(x+18,y-31,5,0,5);c.stroke()};
const cuneo=(c,x,y,a,col)=>{c.save();c.translate(x,y);c.rotate(a);poli(c,col,[-4,-4,5,0,-4,4]);linea(c,col,1.6,[4,0,11,0]);c.restore()};
const scrittura=(c,r,x0,y0,x1,y1,col,passo=24)=>{for(let y=y0;y<y1;y+=passo){linea(c,col,1,[x0-8,y+10,x1,y+10]);for(let x=x0;x<x1-6;x+=15)cuneo(c,x+r()*4,y-2+r()*4,[0,1.57,.8,-.8][r()*4|0],col)}};
const canne=(c,r,x0,x1,base,h)=>{for(let x=x0;x<x1;x+=13){const t=base-h*(.6+r()*.4);linea(c,'#6f9a48',3,[x,base,x+(r()-.5)*14,t]);ovale(c,x+(r()-.5)*10,t,3.5,11,'#c9a24a')}};
Object.assign(scene,{
 corteo(c,r){lapis(c,r);for(const y of[148,252,356]){fascia2(c,y)}for(let i=0;i<5;i++)sumero(c,66+i*63,147,.82,1,{carico:i%2});toro(c,110,251,.85,'#efe3c8');sumero(c,190,251,.82,-1);pecora(c,254,249,'#efe3c8');pecora(c,314,249,'#d9b98a');for(let i=0;i<5;i++)sumero(c,66+i*63,355,.82,1,{col:i%2?'#d9b98a':'#efe3c8'})},
 banchetto(c,r){lapis(c,r);fascia2(c,324);for(const[x,v]of[[96,1],[288,-1]]){c.fillStyle='#d9a441';c.fillRect(x-26,276,40,8);for(const d of[-22,8])linea(c,'#d9a441',5,[x+d,282,x+d,324]);sumero(c,x,300,1.3,v,{barba:v<0});ovale(c,x+v*34,196,7,9,'#d9a441')}ovale(c,192,282,24,34,'#c4883a');c.fillStyle='#c4883a';c.fillRect(182,236,20,18);for(const q of[-1,1])linea(c,'#d9a441',3,[192+q*6,240,192+q*70,190]);for(let i=0;i<7;i++)uccello(c,66+i*44,82+(i%2)*26,.5,'#efe3c8','#d9b98a')},
 carri(c,r){lapis(c,r);fascia2(c,214);fascia2(c,356);for(const[y,x]of[[213,96],[355,150]]){for(const q of[0,1]){const h=x+70+q*34;for(const d of[-26,-10,20,34])linea(c,q?'#d9b98a':'#efe3c8',6,[h+d*.7,y-42,h+d,y]);ovale(c,h,y-50,34,17,q?'#d9b98a':'#efe3c8');linea(c,q?'#d9b98a':'#efe3c8',14,[h+22,y-56,h+40,y-86]);ovale(c,h+50,y-88,15,9,q?'#d9b98a':'#efe3c8',.5);disco(c,h+50,y-90,2.5,'#111')}c.fillStyle='#b5432c';c.fillRect(x-44,y-62,60,34);for(const d of[-30,8]){disco(c,x+d,y-18,18,'#d9a441');disco(c,x+d,y-18,6,'#5a3415')}sumero(c,x-20,y-40,.7,1);linea(c,'#d9a441',3,[x-10,y-92,x+40,y-124])}},
 gregge(c,r){lapis(c,r);fascia2(c,180);fascia2(c,356);for(let i=0;i<5;i++)pecora(c,64+i*62,179,i%2?'#d9b98a':'#efe3c8');toro(c,120,355,1.1,'#efe3c8');toro(c,268,355,1.1,'#d9b98a');for(let i=0;i<6;i++){const x=70+i*48;linea(c,'#d9a441',3,[x,270,x,208]);for(let j=0;j<4;j++)ovale(c,x+(j%2?5:-5),214+j*8,3,7,'#d9a441',j%2?.5:-.5)}},
 ziggurat(c,r){fondo(c,'#e2cfa0',r,'#5a3415');disco(c,296,84,26,'#f5c542');let y=306;for(const[w,h]of[[150,62],[108,52],[68,44]]){c.fillStyle='#c9785a';c.fillRect(192-w,y-h,w*2,h);for(let x=192-w+10;x<192+w-8;x+=24){c.fillStyle='#b05f42';c.fillRect(x,y-h+6,10,h-8)}y-=h}c.fillStyle='#1f3a6b';c.fillRect(160,y-40,64,40);c.fillStyle='#d9a441';c.fillRect(183,y-26,18,26);poli(c,'#e6d3a8',[168,344,184,244,200,244,216,344]);for(let i=0;i<9;i++)linea(c,'#8a6a3a',2,[170+i*1.4,338-i*11,214-i*1.4,338-i*11]);c.fillStyle='#d9b27a';c.fillRect(28,306,128,58);c.fillRect(228,306,128,58);for(const x of[60,324])palma(c,x,352,86)},
 // --- i tre dipinti della sala ---
 paludi(c,r){fondo(c,'#cfe0dc',r,'#5a3415');c.fillStyle='#2a6f9e';c.fillRect(28,218,328,146);for(let y=234;y<360;y+=18){const p=[30,y];for(let x=44;x<356;x+=14)p.push(x,y+((x/14|0)%2?-4:3));linea(c,'#8fd0e0',2,p)}canne(c,r,34,130,250,150);canne(c,r,268,354,262,170);
  c.fillStyle='#c4883a';c.beginPath();c.moveTo(104,262);c.quadraticCurveTo(192,332,296,246);c.quadraticCurveTo(196,296,104,262);c.fill();sumero(c,178,290,.72,1,{col:'#b9653a'});linea(c,'#5a3415',4,[204,240,246,322]);for(const[x,y]of[[118,100],[222,82],[272,132]])uccello(c,x,y,.9,'#5a3d24','#e9ddc2');for(const[x,y]of[[110,330],[246,342]]){ovale(c,x,y,19,8,'#b8c0cc');poli(c,'#b8c0cc',[x-16,y,x-32,y-9,x-32,y+9])}},
 apkallu(c,r){fondo(c,'#cdb892',r,'#5a4a38');const s='#8a7454',d='#6b5638';c.fillStyle=s;poli(c,s,[150,344,166,214,218,214,238,344]);for(let y=238;y<330;y+=22)linea(c,d,3,[158,y,230,y]);linea(c,s,16,[170,336,164,352,196,352]);linea(c,s,16,[214,336,224,352,252,352]);poli(c,s,[150,132,234,132,214,218,168,218]);disco(c,196,108,28,s);poli(c,d,[182,112,216,112,206,176,186,168]);
  c.fillStyle=d;c.beginPath();c.moveTo(174,96);c.quadraticCurveTo(178,30,214,44);c.quadraticCurveTo(232,52,240,78);c.lineTo(222,82);c.quadraticCurveTo(232,160,200,250);c.lineTo(140,286);c.lineTo(160,240);c.quadraticCurveTo(128,180,174,96);c.fill();for(let y=110;y<260;y+=16)for(let x=150;x<186;x+=14){c.strokeStyle='#cdb892';c.lineWidth=1.6;c.beginPath();c.arc(x+(y%32?7:0)-(y-110)*.08,y,7,0,3.14);c.stroke()}disco(c,212,62,5,'#fff8e8');disco(c,213,62,2.4,'#111');disco(c,204,102,4,'#111');
  linea(c,s,13,[220,146,262,166,276,128]);ovale(c,280,116,11,17,d);linea(c,s,13,[164,146,128,196,150,226]);c.strokeStyle=d;c.lineWidth=4;c.strokeRect(122,222,40,36);scrittura(c,r,56,70,128,130,d,22)},
 listareale(c,r){fondo(c,'#d9bf88',r,'#5a3415');c.fillStyle='#c9a26a';c.beginPath();c.roundRect(52,44,280,322,22);c.fill();c.strokeStyle='#8a6a3a';c.lineWidth=3;for(const x of[145,238]){c.beginPath();c.moveTo(x,52);c.lineTo(x,358);c.stroke()}for(const x of[70,163,256])scrittura(c,r,x,70,x+66,350,'#4a2c14',21)},
 // --- rilievi e mosaici per le lastre ---
 stendardo(c,r){scene.corteo(c,r)},
 naramsin(c,r){fondo(c,'#b98f55',r,'#5a3415');poli(c,'#d9b27a',[46,362,120,58,268,58,338,362]);poli(c,'#8a6a3a',[196,180,252,72,320,362,250,362]);disco(c,150,92,13,'#e8c060');disco(c,214,86,10,'#e8c060');sumero(c,196,178,1.1,1,{col:'#5a3415',barba:1});for(const q of[-1,1])linea(c,'#5a3415',4,[197+q*7,66,197+q*18,52]);for(let i=0;i<4;i++)sumero(c,96+i*30,330-i*42,.62,1,{col:'#6b4a24'});for(let i=0;i<2;i++)sumero(c,286-i*18,330-i*40,.55,-1,{col:'#3a2a1a'})},
});
// ---------- Preistoria: pitture sulla roccia e tavole da museo ----------
function roccia(c,r,base='#c79a63'){c.fillStyle=base;c.fillRect(0,0,W,H);for(let i=0;i<160;i++){ovale(c,r()*W,r()*H,12+r()*46,8+r()*28,['rgba(90,55,25,.09)','rgba(255,230,180,.1)','rgba(60,35,20,.07)'][r()*3|0],r()*3)}
 for(let i=0;i<2200;i++){c.fillStyle=r()<.5?'rgba(70,40,15,.14)':'rgba(255,240,205,.14)';c.fillRect(r()*W,r()*H,2,2)}
 c.strokeStyle='#5a3f28';c.lineWidth=18;c.strokeRect(9,9,W-18,H-18)}
const OCRA_R='#93381f',OCRA_G='#b9701f',CARB='#2a1a10';
// animali delle grotte: corpo a macchia di colore, contorno e zampe a carboncino
function bisonte(c,x,y,s,v,col=OCRA_R){c.save();c.translate(x,y);c.scale(v*s,s);for(const[a,b]of[[-44,-50],[-24,-30],[30,26],[48,50]])linea(c,CARB,7,[a,10,(a+b)/2,34,b,52]);
 ovale(c,-6,0,58,30,col,-.08);ovale(c,26,-14,36,34,col);ovale(c,56,4,18,20,CARB,.3);ovale(c,22,-24,26,18,'rgba(42,26,16,.55)');for(let i=0;i<9;i++)linea(c,CARB,2.5,[2+i*6,-42+Math.abs(i-4)*2,6+i*6,-54+Math.abs(i-4)*3]);
 linea(c,CARB,4,[58,-12,72,-28,66,-38]);linea(c,CARB,4,[48,-14,54,-32,46,-40]);linea(c,CARB,4,[-62,-4,-78,8,-74,30]);disco(c,60,-2,2.6,'#e9d2a0');c.restore()}
function cavallo(c,x,y,s,v,col=OCRA_G){c.save();c.translate(x,y);c.scale(v*s,s);for(const[a,b]of[[-34,-52],[-20,-22],[24,30],[36,58]])linea(c,CARB,5,[a,6,(a+b)/2,28,b,50]);
 ovale(c,0,0,44,23,col);ovale(c,-4,8,30,12,'rgba(240,215,165,.75)');linea(c,col,22,[28,-8,52,-36]);ovale(c,62,-38,18,9,col,.55);linea(c,CARB,8,[22,-22,34,-40,50,-50]);linea(c,CARB,3,[52,-48,54,-60]);disco(c,60,-42,2.4,CARB);linea(c,CARB,7,[-42,-6,-58,6,-62,30]);c.restore()}
function cervo(c,x,y,s,v,col=OCRA_R){c.save();c.translate(x,y);c.scale(v*s,s);for(const[a,b]of[[-28,-46],[-14,-18],[18,30],[28,52]])linea(c,col,4,[a,4,b,40]);
 ovale(c,0,0,34,15,col);linea(c,col,11,[24,-4,40,-30]);ovale(c,46,-32,11,7,col,.4);for(const q of[0,1]){linea(c,col,3,[40,-36,30-q*12,-62,40-q*14,-78]);linea(c,col,2.5,[33-q*10,-56,20-q*12,-66]);linea(c,col,2.5,[33-q*12,-68,46-q*12,-76])}c.restore()}
function mammutP(c,x,y,s,v,col='#5a3418'){c.save();c.translate(x,y);c.scale(v*s,s);for(const a of[-38,-14,20,40])linea(c,col,15,[a,14,a,54]);ovale(c,-6,-8,56,38,col);disco(c,40,-30,27,col);
 linea(c,col,14,[54,-26,70,-4,68,30,78,44]);linea(c,'#f0e2c0',6,[52,-10,62,20,88,18,98,-4]);ovale(c,28,-26,9,15,CARB,.2);disco(c,50,-36,3,'#f0e2c0');for(let i=0;i<34;i++){const a=-52+i*3;linea(c,CARB,1.6,[a,12+Math.sin(i)*6,a-2,32+Math.sin(i*2)*5])}c.restore()}
// cacciatore a stecco, con arco o lancia
function omino(c,x,y,s,v,col=CARB,arma='lancia'){c.save();c.translate(x,y);c.scale(v*s,s);linea(c,col,5,[-16,0,-4,-26,0,-30]);linea(c,col,5,[18,-2,8,-20,0,-30]);linea(c,col,7,[0,-30,4,-62]);disco(c,6,-73,8,col);
 if(arma=='arco'){linea(c,col,4,[3,-56,26,-56]);linea(c,col,4,[3,-54,-10,-48,8,-56]);c.strokeStyle=col;c.lineWidth=3;c.beginPath();c.arc(14,-56,22,-1.25,1.25);c.stroke();linea(c,col,2,[-6,-56,36,-56])}
 else{linea(c,col,4,[3,-56,20,-64,16,-76]);linea(c,col,4,[3,-54,18,-46]);linea(c,col,3,[-12,-66,50,-86]);poli(c,col,[50,-90,62,-90,51,-82])}c.restore()}
function mano(c,x,y,a,col){c.save();c.translate(x,y);c.rotate(a);const g=c.createRadialGradient(0,0,6,0,0,52);g.addColorStop(0,col);g.addColorStop(.6,col);g.addColorStop(1,'rgba(150,60,30,0)');disco(c,0,0,52,g);
 const p='#d9b27a';ovale(c,0,10,17,19,p);for(const[b,l]of[[-1.05,30],[-.42,37],[0,40],[.4,36]])linea(c,p,8.5,[Math.sin(b)*10,4+0*l,Math.sin(b)*l,6-Math.cos(b)*l]);linea(c,p,9,[-10,18,-31,2]);c.restore()}
const punti=(c,x,y,n,dx,col)=>{for(let i=0;i<n;i++)disco(c,x+i*dx,y,4,col)};
// la carta del mondo a macchie, con le frecce degli spostamenti
function mondo(c,r){fondo(c,'#9ec7d6',r,'#5a3415');const t='#d9c58a';poli(c,t,[44,120,120,92,156,130,126,168,96,178,80,150]);poli(c,t,[108,190,140,208,132,262,116,312,100,250]);
 poli(c,t,[172,176,226,170,256,204,238,240,224,296,204,300,192,238,166,214]);poli(c,t,[176,116,196,94,262,84,338,104,346,146,316,154,304,196,284,170,268,198,250,166,218,158,190,158]);poli(c,t,[296,262,340,254,346,292,306,300]);ovale(c,182,104,8,14,t)}
const freccia=(c,col,p)=>{linea(c,col,5,p);const n=p.length,a=Math.atan2(p[n-1]-p[n-3],p[n-2]-p[n-4]);poli(c,col,[p[n-2]+Math.cos(a)*12,p[n-1]+Math.sin(a)*12,p[n-2]+Math.cos(a+2.4)*10,p[n-1]+Math.sin(a+2.4)*10,p[n-2]+Math.cos(a-2.4)*10,p[n-1]+Math.sin(a-2.4)*10])};
Object.assign(scene,{
 bisonti(c,r){roccia(c,r);bisonte(c,132,150,1.25,1);bisonte(c,262,284,1.05,-1,'#7a2c18');cervo(c,82,312,.7,1,CARB);punti(c,244,92,6,15,OCRA_R)},
 mani(c,r){roccia(c,r,'#d9b27a');for(const[x,y,a,col]of[[96,112,-.25,'#93381f'],[236,88,.2,'#5a2a1a'],[306,196,-.1,'#93381f'],[150,226,.3,'#b9701f'],[84,316,-.3,'#5a2a1a'],[252,310,.15,'#93381f']])mano(c,x,y,a,col);punti(c,156,366,7,14,CARB)},
 cavalli(c,r){roccia(c,r);cavallo(c,124,128,1.15,1);cavallo(c,214,226,1.25,1,'#8a4a20');cavallo(c,130,322,.95,1,CARB);punti(c,268,330,5,14,CARB);linea(c,CARB,3,[300,90,300,150]);linea(c,CARB,3,[316,90,316,150])},
 caccia_rupestre(c,r){roccia(c,r,'#d2a066');cervo(c,262,150,.95,1);cervo(c,292,262,.8,1,'#7a2c18');cervo(c,190,92,.6,1,CARB);omino(c,80,180,.95,1,CARB,'arco');omino(c,106,278,1.05,1);omino(c,70,356,.85,1,OCRA_R,'arco');omino(c,170,340,.9,1)},
 mammut_dipinto(c,r){roccia(c,r,'#b98a5a');mammutP(c,158,196,1.5,1);mammutP(c,276,320,.6,-1,'#7a4a24');omino(c,66,356,.75,1);omino(c,112,362,.7,1)},
 danza(c,r){roccia(c,r,'#e0b87c');for(let i=0;i<6;i++){const x=66+i*50,y=214+(i%2)*16;linea(c,OCRA_R,5,[x-14,y+44,x,y+12,x+14,y+44]);linea(c,OCRA_R,7,[x,y+12,x,y-22]);disco(c,x,y-34,9,OCRA_R);linea(c,OCRA_R,4,[x-24,y-30+(i%2)*26,x,y-14,x+24,y-4-(i%2)*26])}
  disco(c,296,92,26,OCRA_G);cavallo(c,110,94,.6,1,CARB);punti(c,60,322,14,20,CARB)},
 uri(c,r){roccia(c,r);bisonte(c,186,176,1.6,-1,'#5a2a14');cervo(c,104,318,.8,1);cavallo(c,278,320,.7,-1);punti(c,60,62,5,16,CARB)},
 grotta(c,r){scene.bisonti(c,r)},
 // tavole illustrate, come quelle dei musei di storia naturale
 giungla(c,r){fondo(c,'#bfe0d8',r,'#5a3415');disco(c,296,88,24,'#f7d066');poli(c,'#8a6a5a',[40,250,120,130,156,142,226,252]);poli(c,'#e8642c',[120,130,156,142,146,166,132,150]);for(const[x,y,s]of[[132,108,14],[146,84,19],[168,64,24]])disco(c,x,y,s,'#cfc8c0');
  c.fillStyle='#6f9a48';c.fillRect(28,250,328,134);for(const[x,h]of[[62,150],[318,168],[278,96]]){linea(c,'#6b4a24',9,[x,330,x+3,330-h]);for(const a of[-2.9,-2.3,-1.6,-.9,-.3])linea(c,'#2f6b35',6,[x+3,330-h,x+3+Math.cos(a)*36,330-h+Math.sin(a)*22,x+3+Math.cos(a)*52,330-h+Math.sin(a)*22+24])}
  const d='#4f7a3a';for(const x of[150,178,226,250])linea(c,d,14,[x,300,x,346]);ovale(c,200,294,66,34,d);linea(c,d,22,[246,284,276,228,284,196]);ovale(c,296,190,22,13,d,.2);disco(c,302,186,3,'#111');linea(c,d,14,[140,296,102,312,64,292]);for(let i=0;i<40;i++){const x=34+r()*316;linea(c,'#3f7d3a',3,[x,384,x+(r()-.5)*16,352-r()*18])}},
 fondale(c,r){fondo(c,'#2f7d96',r,'#123a4a');c.fillStyle='#c9b27a';c.fillRect(28,318,328,66);for(let i=0;i<7;i++){const x=44+i*48;linea(c,'#5a9a5a',6,[x,340,x+12,290,x-6,250,x+8,212-r()*50])}
  const amm=(x,y,R,col)=>{for(let i=0;i<34;i++){const t=i/33,a=t*12.5,d=R*(.05+.7*t*t);disco(c,x+Math.cos(a)*d,y+Math.sin(a)*d,R*(.06+.22*t),i%2?col:'#a8824a')}};amm(132,132,56,'#e0c68a');amm(282,226,36,'#d9a05a');
  for(const[x,y]of[[110,340],[250,352]]){ovale(c,x,y,32,19,'#5a4a3a');for(let i=-2;i<3;i++)linea(c,'#b8a080',2.5,[x+i*10,y-16,x+i*11,y+16]);linea(c,'#b8a080',3,[x-26,y,x+26,y])}for(const[x,y]of[[240,88],[300,122],[70,226]]){ovale(c,x,y,20,9,'#f0b040');poli(c,'#f0b040',[x-16,y,x-30,y-10,x-30,y+10]);disco(c,x+10,y-2,2,'#111')}},
 villaggio(c,r){fondo(c,'#d9c39a',r,'#5a3415');c.fillStyle='#b99a64';c.fillRect(28,262,328,122);for(const[x,y,w]of[[50,170,88],[138,140,96],[234,184,84],[80,262,100],[200,268,110]]){c.fillStyle='#c9875a';c.fillRect(x,y,w,72);c.fillStyle='#a8683e';c.fillRect(x,y,w,12);c.fillStyle='#3a2416';c.fillRect(x+w*.4,y+36,18,36);linea(c,'#8a5a2b',3,[x+w-18,y+8,x+w-18,y+64]);for(let i=0;i<4;i++)linea(c,'#8a5a2b',2,[x+w-24,y+18+i*13,x+w-12,y+18+i*13])}
  for(let x=44;x<352;x+=12){linea(c,'#b8801f',2.5,[x,380,x+2,352]);ovale(c,x+3,350,3,8,'#e0b040')}omino(c,190,262,.6,1,'#4a2c14');disco(c,308,76,22,'#e8903a')},
 // gli oggetti appesi in sala 1
 ere(c,r){fondo(c,'#efe3c0',r,'#5a3415');const col=['#8a6a9a','#5a8aa8','#6f9a48','#d9a441','#c4572f'];let y=52;[92,62,78,54,26].forEach((h,i)=>{c.fillStyle=col[i];c.fillRect(62,y,88,h);linea(c,'#5a3415',2,[62,y,326,y]);const m=y+h/2;
   if(i==0){ovale(c,222,m,30,17,'#5a4a3a');for(let k=-2;k<3;k++)linea(c,'#efe3c0',2,[222+k*9,m-14,222+k*10,m+14])}if(i==1){for(let k=0;k<24;k++){const a=k*.5,d=2+k*.9;disco(c,222+Math.cos(a)*d,m+Math.sin(a)*d,2+k*.16,'#5a4a3a')}}
   if(i==2){ovale(c,222,m+8,34,15,'#3f6a34');linea(c,'#3f6a34',9,[248,m+4,268,m-22]);ovale(c,274,m-26,11,7,'#3f6a34');linea(c,'#3f6a34',7,[192,m+8,168,m+18]);for(const x of[206,236])linea(c,'#3f6a34',7,[x,m+14,x,m+30])}if(i==3)mammutP(c,220,m,.42,1);if(i==4)omino(c,220,m+12,.34,1);y+=h});linea(c,'#5a3415',4,[62,52,62,y,150,y,150,52,62,52])},
 iridio(c,r){fondo(c,'#bcd9e0',r,'#5a3415');const strati=[[90,'#d9b27a'],[132,'#b98a5a'],[176,'#a06a44'],[214,'#2a2430'],[232,'#d9a441'],[276,'#8a6a4a'],[324,'#6b5040']];for(const[y,col]of strati){const p=[28,384,28,y];for(let x=28;x<=356;x+=41)p.push(x,y+(r()-.5)*9);p.push(356,384);poli(c,col,p)}
  linea(c,'#e8e0f0',3,[28,214,356,214]);for(let i=0;i<30;i++)disco(c,40+r()*308,220+r()*8,1.8,'#fff8e8');for(let i=0;i<5;i++){const x=70+i*58;linea(c,'#f0e2c0',6,[x,296+(i%2)*22,x+26,290+(i%2)*26])}
  disco(c,268,76,22,'#e8642c');disco(c,268,76,12,'#f7d066');for(let i=0;i<5;i++)linea(c,'rgba(232,100,44,.7)',6-i,[280+i*6,62-i*2,330+i*4,36+i*8])},
 migrazioni(c,r){mondo(c,r);disco(c,212,240,9,'#b3222f');for(const p of[[212,238,226,196,250,180],[250,180,214,132],[250,180,296,140,330,122],[330,122,356,104],[250,182,292,196,320,276],[108,132,120,196,122,272]])freccia(c,'#b3222f',p);freccia(c,'#b3222f',[360,112,300,96,140,92,110,112]);punti(c,60,352,12,24,'#5a3415')},
 viaggio(c,r){mondo(c,r);for(const[i,p]of[[212,240,240,196,262,176],[262,176,300,214,322,272],[262,176,210,128],[262,176,312,116],[312,116,124,108],[124,116,108,200,118,284]].entries())freccia(c,['#b3222f','#7b2d8e'][i%2],p);disco(c,212,240,9,'#1c1410');omino(c,64,356,.75,1);omino(c,104,360,.7,1);omino(c,140,356,.55,1)},
 gerico(c,r){fondo(c,'#cfe4ea',r,'#5a3415');disco(c,82,88,24,'#f5c542');poli(c,'#d9b27a',[28,150,130,112,230,148,356,118,356,384,28,384]);
  c.fillStyle='#b98f62';c.fillRect(28,232,328,120);for(let y=236,k=0;y<348;y+=20,k++)for(let x=28-(k%2)*18;x<356;x+=36){ovale(c,Math.max(40,Math.min(344,x+18)),y+8,16,9,['#a87a50','#c9a070','#9a7048'][r()*3|0])}
  c.fillStyle='#c9a070';c.fillRect(206,140,92,212);for(let y=146,k=0;y<346;y+=18,k++)for(let x=214+(k%2)*12;x<292;x+=26)ovale(c,x,y+7,12,8,['#a87a50','#b98f62'][r()*2|0]);c.fillStyle='#a87a50';c.fillRect(198,128,108,16);c.fillStyle='#3a2416';c.fillRect(238,312,28,40);
  for(const x of[70,118]){c.fillStyle='#c9875a';c.fillRect(x,204,38,28);c.fillStyle='#3a2416';c.fillRect(x+14,214,10,18)}for(let x=36;x<352;x+=14){linea(c,'#b8801f',2.5,[x,384,x+2,362]);ovale(c,x+3,360,3,7,'#e0b040')}omino(c,150,232,.45,1)},
 stonehenge(c,r){fondo(c,'#f0b878',r,'#5a3415');c.fillStyle='#e8903a';c.fillRect(28,28,328,70);disco(c,192,198,46,'#f7d066');c.fillStyle='#6f8a48';c.fillRect(28,282,328,102);
  const pietra=(x,y,w,h,col)=>{poli(c,col,[x,y,x+w,y+2,x+w-2,y-h,x+3,y-h+3]);poli(c,'rgba(40,30,30,.25)',[x+w*.66,y,x+w,y+2,x+w-2,y-h,x+w*.66,y-h])};
  for(const[x,h]of[[62,92],[112,106],[244,106],[300,90]])pietra(x,292,24,h,'#8b8478');for(const x of[150,210])pietra(x,306,30,136,'#a49c8e');poli(c,'#a49c8e',[142,170,248,172,246,148,145,146]);poli(c,'#8b8478',[62,200,138,186,137,168,62,182]);poli(c,'#8b8478',[244,186,326,202,324,182,246,168]);
  pietra(96,356,58,22,'#7a746a');pietra(258,348,44,30,'#7a746a');for(let i=0;i<60;i++){const x=34+r()*316;linea(c,'#4f6a34',2,[x,376,x+(r()-.5)*8,362])}},
});
export const QUADRI={preistoria:['bisonti','mani','cavalli','caccia_rupestre','giungla','mammut_dipinto','danza','uri','fondale','villaggio'],
 sumeri:['corteo','paludi','banchetto','ziggurat','carri','gregge'],
 roma:['tempio','giardino','natura','ritratto','marina','vesuvio','lupa','aquila','biga','vasi'],
 egitto:['papiri','offerta','barca','caccia','orto','anubi','mietitura','musica']};
export function dipingi(c,nome){const r=caso(1+[...nome].reduce((a,x)=>a*31+x.charCodeAt(0)&0xffffff,7));scene[nome](c,r);if(!['cane','pesce','ostrakon','bisonti','mani','cavalli','caccia_rupestre','mammut_dipinto','danza','uri','grotta'].includes(nome))crepe(c,r)}
export const DIPINTO_W=W,DIPINTO_H=H;
