// Superfici PBR del museo: colore, rilievo (normal map), ruvidezza e metallo, generati dal gioco (nessun file da scaricare).
// Il colore e' quasi bianco: moltiplica il colore del modello, cosi' ogni ala tiene le sue tinte.
import * as THREE from 'three';

const N=256;
export const caso=(x,y,s)=>{let h=Math.imul(x*374761393+y*668265263+s*1442695041,1274126177);h^=h>>>13;h=Math.imul(h,1274126177);return((h^h>>>16)>>>0)/4294967295};
// rumore a valori che si ripete ai bordi (u,v in 0..1)
export function rumore(u,v,fx,fy,s){const x=u*fx,y=v*fy,x0=Math.floor(x),y0=Math.floor(y),tx=x-x0,ty=y-y0,sx=tx*tx*(3-2*tx),sy=ty*ty*(3-2*ty),p=(i,j)=>caso((i%fx+fx)%fx,(j%fy+fy)%fy,s);
 const a=p(x0,y0),b=p(x0+1,y0),c=p(x0,y0+1),d=p(x0+1,y0+1);return a+(b-a)*sx+(c-a)*sy+(a-b-c+d)*sx*sy}
export const frattale=(u,v,f,s,o=4)=>{let r=0,a=.5;for(let i=0;i<o;i++){r+=a*rumore(u,v,f<<i,f<<i,s+i);a*=.5}return r/(1-Math.pow(.5,o))};
// celle (pietre, pelle, foglie): distanza dal centro piu' vicino e dal secondo
function celle(u,v,f,s){const x=u*f,y=v*f,x0=Math.floor(x),y0=Math.floor(y);let d1=9,d2=9,id=0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const cx=x0+i,cy=y0+j,w=(cx%f+f)%f,h=(cy%f+f)%f,d=Math.hypot(cx+caso(w,h,s)-x,cy+caso(w,h,s+7)-y);if(d<d1){d2=d1;d1=d;id=caso(w,h,s+3)}else if(d<d2)d2=d}return[d1,d2-d1,id]}
export const liscio=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
const mattoni=(u,v,nx,ny,g)=>{const r=Math.floor(v*ny),x=u*nx+(r%2)*.5,y=v*ny,fx=x-Math.floor(x),fy=y-Math.floor(y),d=Math.min(fx,1-fx,(Math.min(fy,1-fy))*nx/ny);return[liscio(0,g,d),caso(Math.floor(x)%nx,r,5)]};

// tipo: size = lato della piastrella in unita' di gioco, r = ruvidezza, m = metallo, rilievo = forza della normal map
// f(u,v) -> [altezza 0..1, chiaro 0..1, ruvidezza relativa 0..1]
const TIPI={
 legno:{size:1.6,cc:0.7,ccr:0.16,r:.68,rilievo:1.6,f:(u,v)=>{const q=frattale(u,v,3,1),g=Math.abs(Math.sin((u*9+q*2.6)*Math.PI*2)),fi=rumore(u,v,96,4,2);return[g*.35+fi*.4,.74+.2*g+.12*(fi-.5),.85+.15*(1-g)]}},
 corteccia:{size:1.1,r:.95,rilievo:5,f:(u,v)=>{const a=rumore(u,v,18,3,3),b=frattale(u,v,8,4),h=a*.7+b*.3;return[h,.55+.55*h,1]}},
 pietra:{size:2.2,r:.86,rilievo:3,f:(u,v)=>{const a=frattale(u,v,5,11,5),p=rumore(u,v,64,64,12),buco=liscio(.78,.9,p);return[a*.8-buco*.3,.8+.3*(a-.4)-buco*.14,1]}},
 arenaria:{size:2,r:.93,rilievo:2.6,f:(u,v)=>{const s=rumore(u,v+frattale(u,v,3,13)*.08,2,22,14),g=rumore(u,v,128,128,15);return[s*.5+g*.35,.82+.18*s+.14*(g-.5),1]}},
 marmo:{size:2.4,cc:1,ccr:0.06,r:.24,rilievo:.35,f:(u,v)=>{const q=frattale(u,v,4,21,5),ve=Math.pow(1-Math.abs(Math.sin((u*2+v+q*2.2)*Math.PI*2)),7);return[q,.98-.3*ve-.07*q,.8+ve]}},
 mattoni:{size:1.5,r:.9,rilievo:4,f:(u,v)=>{const[g,c]=mattoni(u,v,4,8,.07),n=frattale(u,v,16,23);return[g*.8+n*.2,(.6+.4*g)*(.84+.24*c)+.1*(n-.5),1]}},
 coccio:{size:1,cc:0.4,ccr:0.2,r:.72,rilievo:2,f:(u,v)=>{const a=frattale(u,v,6,31),p=rumore(u,v,90,90,32);return[a*.6+p*.25,.82+.3*(a-.45)+.08*(p-.5),.9+.2*p]}},
 intonaco:{size:3,r:.93,rilievo:1.3,f:(u,v)=>{const a=frattale(u,v,6,41),g=rumore(u,v,96,96,42);return[a*.6+g*.4,.92+.14*(a-.5)+.06*(g-.5),1]}},
 piastrelle:{size:2,cc:0.8,ccr:0.1,r:.42,rilievo:1.6,f:(u,v)=>{const x=u*2%1,y=v*2%1,d=Math.min(x,1-x,y,1-y),g=liscio(0,.025,d),n=frattale(u,v,5,43,5);return[g,(.72+.28*g)*(.95+.14*(n-.5)),1.9-g*.9+n*.2]}},
 stoffa:{size:.55,r:.95,rilievo:1.4,f:(u,v)=>{const a=Math.sin(u*Math.PI*96),b=Math.sin(v*Math.PI*96),t=(a*b+1)/2,n=frattale(u,v,5,51);return[t,.86+.14*t+.14*(n-.5),1]}},
 cuoio:{size:.8,cc:0.3,ccr:0.3,r:.6,rilievo:1.8,f:(u,v)=>{const[,b]=celle(u,v,14,53),h=liscio(0,.25,b);return[h,.8+.2*h,.9+.2*(1-h)]}},
 pelliccia:{size:.7,r:1,rilievo:3,f:(u,v)=>{const a=rumore(u,v+rumore(u,v,9,9,55)*.06,70,9,56),b=frattale(u,v,8,57);return[a*.8+b*.2,.6+.55*a,1]}},
 pelle:{size:.8,r:.58,rilievo:.45,f:(u,v)=>{const a=frattale(u,v,12,61),p=rumore(u,v,80,80,62);return[a*.5+p*.5,.96+.08*(a-.5),.95+.1*p]}},
 capelli:{size:.6,r:.5,rilievo:2.6,f:(u,v)=>{const a=rumore(u+rumore(u,v,6,6,63)*.05,v,90,6,64),b=rumore(u,v,40,3,65);return[a*.7+b*.3,.62+.5*a+.12*(b-.5),.8+.4*(1-a)]}},
 metallo:{size:1.2,cc:0.6,ccr:0.12,r:.34,m:.9,rilievo:.5,f:(u,v)=>{const g=rumore(u,v,128,3,71),n=frattale(u,v,6,72);return[g*.5+n*.5,.9+.14*(n-.5)+.1*(g-.5),.7+.8*n]}},
 ferro:{size:.8,r:.55,m:.75,rilievo:1.4,f:(u,v)=>{const n=frattale(u,v,10,73);return[n,.85+.3*(n-.5),.7+.6*n]}},
 foglie:{size:1,r:.78,rilievo:3.4,f:(u,v)=>{const[a,b,id]=celle(u,v,11,81),h=liscio(.75,.1,a);return[h,.66+.3*h+.28*(id-.4),1]}},
 erba:{size:3,r:.97,rilievo:2.4,f:(u,v)=>{const a=rumore(u,v,110,30,83),b=frattale(u,v,7,84);return[a*.6+b*.4,.7+.3*a+.3*(b-.4),1]}},
 paglia:{size:1,r:.9,rilievo:4,f:(u,v)=>{const a=rumore(u+rumore(u,v,5,5,85)*.04,v,64,5,86),b=rumore(u,v,128,9,87);return[a*.6+b*.4,.62+.3*a+.25*b,1]}},
 osso:{size:1.2,r:.6,rilievo:1.6,f:(u,v)=>{const a=frattale(u,v,7,91),[,b]=celle(u,v,7,92),c=1-liscio(0,.05,b);return[a*.7-c*.25,.92+.2*(a-.5)-c*.12,.9+.2*a]}},
 sabbia:{size:2,r:1,rilievo:2,f:(u,v)=>{const g=rumore(u,v,128,128,93),o=Math.sin((v*7+frattale(u,v,3,94))*Math.PI*2)*.5+.5;return[g*.5+o*.35,.88+.2*(g-.5)+.08*o,1]}},
 carta:{size:1.4,r:.9,rilievo:.8,f:(u,v)=>{const a=frattale(u,v,20,95);return[a,.95+.1*(a-.5),1]}},
 vernice:{size:2,cc:1,ccr:0.04,r:.3,m:.25,rilievo:.25,f:(u,v)=>{const a=frattale(u,v,8,96);return[a,.98+.04*(a-.5),.8+.4*a]}},
 asfalto:{size:2.5,r:.95,rilievo:2.4,f:(u,v)=>{const g=rumore(u,v,96,96,97),b=frattale(u,v,5,98);return[g,.75+.45*g+.2*(b-.5),1]}},
 roccia:{size:2,r:.92,rilievo:6,f:(u,v)=>{const a=frattale(u,v,4,101,6),[,b]=celle(u,v,5,102),c=1-liscio(0,.09,b);return[a-c*.3,.72+.5*(a-.35)-c*.12,1]}},
 liscio:{size:1,r:.55,rilievo:0},
 // personaggi: piastrelle piccole e dense (n pixel), a misura di un pupazzo alto tre unita'. Il colore puo' essere [r,g,b]
 p_stoffa:{n:512,size:.55,r:.9,rilievo:2.2,f:(u,v)=>{const x=u*28,y=v*28,sopra=(Math.floor(x)+Math.floor(y))&1,a=Math.sin((x%1)*Math.PI),b=Math.sin((y%1)*Math.PI),filo=sopra?a*.8+b*.2:b*.8+a*.2,n=frattale(u,v,6,111),piega=rumore(u,v,4,1,112);return[filo*.2+piega*1.6,.82+.14*filo+.1*(n-.5)+.18*(piega-.5),1]}},
 p_ricamo:{n:512,size:.34,cc:.25,ccr:.3,r:.6,rilievo:3,f:(u,v)=>{const a=(u*4)%1-.5,b=(v*4)%1-.5,d=Math.abs(a)+Math.abs(b),rombo=1-liscio(.03,.07,Math.abs(d-.34)),punto=1-liscio(.07,.11,d),m=Math.max(rombo,punto),filo=Math.sin((u+v)*Math.PI*128)*.5+.5;return[m*.8+filo*.2,.74+.26*m+.1*(filo-.5),1.1-.5*m]}},
 p_pelle:{n:512,size:1.3,r:.55,rilievo:.05,f:(u,v)=>{const a=frattale(u,v,3,121,3),p=rumore(u,v,150,150,122),l=liscio(.88,.95,rumore(u,v,60,60,123)),k=.97+.05*(p-.5)-.07*l;return[p,[k+.03*(a-.3),k-.07*(a-.5),k-.09*(a-.5)],.92+.16*a]}},
 p_capelli:{n:512,size:.7,cc:.35,ccr:.28,r:.45,rilievo:1.3,f:(u,v)=>{const o=rumore(u,v,5,3,131)*.05,a=rumore(u+o,v,110,4,132),b=rumore(u+o,v,38,2,133),c=rumore(u+o,v,14,3,134),h=a*.6+b*.4;return[h,.5+.42*a+.3*b+.2*(c-.5),.85+.3*(1-a)]}},
 p_cuoio:{n:512,size:.6,cc:.35,ccr:.28,r:.55,rilievo:2,f:(u,v)=>{const[,b]=celle(u,v,22,141),h=liscio(0,.22,b),n=frattale(u,v,5,142),x=(u*5)%1,y=(v*5)%1,cuc=Math.abs(y-.5)<.035&&x<.55?1:0;return[h*.7+cuc*.6,.72+.2*h+.3*(n-.5)+.25*cuc,.9+.2*(1-h)]}},
 p_metallo:{n:512,size:.8,cc:.7,ccr:.1,r:.28,m:.9,rilievo:.8,f:(u,v)=>{const[a]=celle(u,v,9,151),g=rumore(u,v,200,6,152),n=frattale(u,v,5,153);return[(1-a*a)*.5+g*.08,.92+.16*(n-.5)+.08*(g-.5),.6+.9*n]}},
 p_pelliccia:{n:512,size:.55,r:1,rilievo:4,f:(u,v)=>{const o=rumore(u,v,8,8,161)*.07,a=rumore(u,v+o,120,14,162),b=rumore(u+o,v,30,9,163),c=frattale(u,v,6,164);return[a*.7+b*.3,.42+.55*a+.35*b*c,1]}},
 lucido:{size:1,cc:1,ccr:0.03,r:.12,m:.1,rilievo:0},
 acqua:{size:2.5,cc:1,ccr:0.02,r:.08,rilievo:1.2,f:(u,v)=>{const a=frattale(u,v,6,103);return[a,.96+.14*(a-.5),1]}},
};

// cc/ccr = clearcoat: la mano di vernice o cera lucida sopra il materiale, e quanto e' opaca
// colore del modello -> tipo di superficie
const COLORI={
 metallo:'a8702c d4a017 f5b800 b8801f d9a838 b8a24a f0d58a b8c0cc b8bcc4 8a94a6 8a8f99 6a6e76 8a8a92 e8c040 8a6a2a e2b53c facc15 c9a15a',
 ferro:'3a3a42 5a2a12 3a3a44 3a3a40 4a3a2a',
 legno:'8a5a2b 7a4a22 c28a4a a9733a a8672a 8a5220 8a5a2e b97a36 6b4a24 6b4423 5a3d24 5a3415 8b5a2b c49a5c 4a2c14 5e3a1e 3a2414 7a3a1a 8a6a3a 6b5a44 6b5a45 9a7a4a a9854d c9a06a 3a2a10 f1d9a8 b08a5a 7f1d1d 3b2a1a 7c3a12 5b4636 6b3a2a 5b3a2a 6b3a22 5a3d1a 6b4a1f 4a3a22 6b3a1a 6b4a2a b08a4a 8a6a4a',
 corteccia:'9a6a3a 8a5a2e',
 pietra:'cfc6b3 e2dac8 b9ae97 cdbf9f b3a380 d8cfbb bdb3a2 cfc7b6 d8d0c0 d9cbb0 c9b99a d9cdb2 b9aa88 cfc6b0 d5cab2 c4b89e cfc0a0 e2d6b8 e6dece cfc4ac 9a8f78 e8d3a8 cdbb92 b8a98a 5a4a38 e6dcc6',
 roccia:'8a8174 9a958c 8f8a82 7d7468',
 arenaria:'e0bf7a d6b36c c9a35c c19a54 d9b27a b98f55 e6d3a8 9a8462 f0e6d0 c9b48a d9c08a e0c088',
 mattoni:'c9a26a b48a55 d8b880 c9785a',
 coccio:'b9553d c96546 9a4430 b5502e c4572f d86a3c e8b08a',
 marmo:'f3efe6 f0ebdf e8dfcc e0d8c6 efe6d2',
 intonaco:'e3d9c3',
 stoffa:'b3222f d62839 f7f7f2 1f3a6b 2a6fd6 ffffff dcdcd4',
 pelliccia:'6e4320 a9743f 8b5e2e 5a4a34',
 cuoio:'5a3a1a 5a3d2b 3a2618 6e4c34',
 foglie:'3f9d3a 4fae3f 5cc24a 44a038 2f8f4a 2a8043 3aa556 55b84a 6fd257 3f7d3a 6f9a48 5f9a48 2f7d32 2f9a45 3bae52 3a8a3a 4aa845',
 erba:'8bb070 9fbf74 7fa35a 8cb066',
 paglia:'d8b45a c9a24a b08a45 d9b24a e8c860',
 osso:'f6eed8 ddd0ae efe3c8 d9b98a fff8e8',
 sabbia:'e7c98a d8c28a 9b8466',
 carta:'f6ecd2 e9dcc0',
 vernice:'f5c542 f1d12e fff8c0 c0392b',
 lucido:'1c1c1c 2b2b2b 9bc3e0 bfe3f7 1d1d1d',
 acqua:'58b8e8 4f9fd9 2f7fbf bfe8ff',
};
const PER_COLORE={};for(const k in COLORI)COLORI[k].split(' ').forEach(c=>PER_COLORE[c]=k);
// colori con nome ('@legno', '@pelle'...) passati dal gioco
export const PER_NOME={legno:'legno',fregio:'metallo',porta:'legno',porta2:'legno',drappo:'stoffa',veste:'stoffa',sec:'stoffa',manica:'stoffa',gamba:'stoffa',polso:'stoffa',pelle:'pelle',capelli:'capelli',metallo:'metallo',petalo:'liscio',libro0:'cuoio',libro1:'cuoio',libro2:'cuoio',libro3:'cuoio'};
export const tipoDi=c=>{const h=typeof c=='number'?c.toString(16).padStart(6,'0'):String(c).replace('#','').toLowerCase();return PER_COLORE[h]||'liscio'};

const fatte={};let aniso=4;
export const setAniso=a=>{aniso=a};
function tela(dati,srgb,size){const c=document.createElement('canvas');c.width=c.height=dati.width;c.getContext('2d',{willReadFrequently:true}).putImageData(dati,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=aniso;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.repeat.set(1/size,1/size);t.userData.keep=1;return t}
// normal map da una griglia di altezze che si ripete
export function normali(h,w,hh,forza){const d=new ImageData(w,hh),p=(x,y)=>h[((y+hh)%hh)*w+(x+w)%w];
 for(let y=0;y<hh;y++)for(let x=0;x<w;x++){const dx=(p(x+1,y)-p(x-1,y))*forza,dy=(p(x,y+1)-p(x,y-1))*forza,l=Math.hypot(dx,dy,1),i=(y*w+x)*4;d.data[i]=128-127*dx/l;d.data[i+1]=128+127*dy/l;d.data[i+2]=128+127/l;d.data[i+3]=255}return d}
export function superficie(tipo){if(fatte[tipo])return fatte[tipo];const T=TIPI[tipo]||TIPI.liscio,out={tipo,size:T.size,roughness:T.r,metalness:T.m||0,cc:T.cc||0,ccr:T.ccr||0};
 if(T.f){const n=T.n||N,h=new Float32Array(n*n),col=new ImageData(n,n),ru=new ImageData(n,n),tono=v=>Math.round(255*Math.min(1,Math.max(0,v)));
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const[a,c,r]=T.f(x/n,y/n),i=y*n+x,j=i*4,rgb=Array.isArray(c)?c:null;h[i]=a;if(rgb){col.data[j]=tono(rgb[0]);col.data[j+1]=tono(rgb[1]);col.data[j+2]=tono(rgb[2])}else col.data[j]=col.data[j+1]=col.data[j+2]=tono(c);col.data[j+3]=255;
   const q=Math.round(255*Math.min(1,T.r*r));ru.data[j]=ru.data[j+1]=ru.data[j+2]=q;ru.data[j+3]=255}
  out.map=tela(col,true,T.size);out.normalMap=tela(normali(h,n,n,T.rilievo),false,T.size);out.roughnessMap=tela(ru,false,T.size);out.roughness=1}
 return fatte[tipo]=out}
// rilievo ricavato da un disegno gia' fatto (pavimenti): le fughe scure diventano solchi
export function rilievoDa(canvas,forza=2){const w=canvas.width,h=canvas.height,d=canvas.getContext('2d').getImageData(0,0,w,h).data,a=new Float32Array(w*h);for(let i=0;i<w*h;i++)a[i]=(d[i*4]*.3+d[i*4+1]*.6+d[i*4+2]*.1)/255;
 const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').putImageData(normali(a,w,h,forza),0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=aniso;return t}
// UV a scatola: ogni triangolo viene proiettato sul piano verso cui guarda (1 unita' UV = 1 unita' di gioco)
export function uvScatola(g,ox=0,oy=0,oz=0){const p=g.attributes.position,uv=new Float32Array(p.count*2),a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3();
 for(let i=0;i<p.count;i+=3){a.fromBufferAttribute(p,i);b.fromBufferAttribute(p,i+1).sub(a);c.fromBufferAttribute(p,i+2).sub(a);b.cross(c);const x=Math.abs(b.x),y=Math.abs(b.y),z=Math.abs(b.z);
  for(let k=i;k<i+3;k++){const X=p.getX(k)+ox,Y=p.getY(k)+oy,Z=p.getZ(k)+oz;let u,v;if(y>=x&&y>=z){u=X;v=Z}else if(x>=z){u=Z;v=Y}else{u=X;v=Y}uv[k*2]=u;uv[k*2+1]=v}}
 g.setAttribute('uv',new THREE.BufferAttribute(uv,2));return g}
