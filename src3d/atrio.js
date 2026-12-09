import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
const N=26,WALL=3.4;
const $=id=>document.getElementById(id);
const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
$('c').appendChild(renderer.domElement);
const scene=new THREE.Scene();scene.background=new THREE.Color(0x86c85a);
const camera=new THREE.PerspectiveCamera(28,1,1,300);
let zoom=1;
function resize(){const w=$('c').clientWidth,h=$('c').clientHeight;renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix()}
addEventListener('resize',resize);
// ---------- luci ----------
scene.add(new THREE.HemisphereLight(0xdff1ff,0xb89a6a,1.25));
const sun=new THREE.DirectionalLight(0xfff0d0,2.6);sun.position.set(-14,26,-8);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);const sc=sun.shadow.camera;sc.left=-24;sc.right=24;sc.top=24;sc.bottom=-24;sc.near=1;sc.far=90;sun.shadow.radius=4;sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;
scene.add(sun);scene.add(sun.target);
// ---------- materiali ----------
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.75,metalness:0,...o});
const RB=(w,h,d,r=.08)=>new RoundedBoxGeometry(w,h,d,3,Math.min(r,w/2-.001,h/2-.001,d/2-.001));
function mesh(g,m,x,y,z,cast=true,rec=true){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=rec;return o}
function tex(w,h,fn,rep){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(...rep)}return t}
function label(text,{bg='rgba(30,25,20,.82)',fg='#fff',size=30}={}){
 const c=document.createElement('canvas');const x=c.getContext('2d');x.font=`bold ${size}px system-ui,sans-serif`;const w=Math.ceil(x.measureText(text).width)+34;c.width=w;c.height=size+22;
 x.font=`bold ${size}px system-ui,sans-serif`;x.fillStyle=bg;x.beginPath();x.roundRect(0,0,c.width,c.height,16);x.fill();x.fillStyle=fg;x.textBaseline='middle';x.fillText(text,17,c.height/2+1);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:false,transparent:true}));s.scale.set(c.width/95,c.height/95,1);s.renderOrder=10;return s}
// ---------- terreno e giardino ----------
const grass=tex(512,512,(x,w,h)=>{x.fillStyle='#86c85a';x.fillRect(0,0,w,h);for(let i=0;i<2600;i++){x.fillStyle=`rgba(${60+Math.random()*50|0},${150+Math.random()*50|0},${50+Math.random()*30|0},.35)`;x.fillRect(Math.random()*w,Math.random()*h,3+Math.random()*5,3+Math.random()*5)}},[60,60]);
const ground=mesh(new THREE.PlaneGeometry(400,400),new THREE.MeshStandardMaterial({map:grass,roughness:1}),N/2,-.02,N/2,false,true);ground.rotation.x=-Math.PI/2;scene.add(ground);
const stone=tex(256,256,(x,w,h)=>{x.fillStyle='#d9d1bf';x.fillRect(0,0,w,h);x.strokeStyle='#bdb49f';x.lineWidth=3;for(let i=0;i<=4;i++){x.beginPath();x.moveTo(0,i*64);x.lineTo(w,i*64);x.stroke();x.beginPath();x.moveTo(i*64,0);x.lineTo(i*64,h);x.stroke()}},[10,10]);
const terr=mesh(RB(N+10,.3,N+10,.1),new THREE.MeshStandardMaterial({map:stone,roughness:.9}),N/2,-.15,N/2,false,true);scene.add(terr);
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
function tree(x,z,s=1,kind=0){const g=new THREE.Group();g.position.set(x,0,z);
 g.add(mesh(new THREE.CylinderGeometry(.22*s,.34*s,2.4*s,10),M(0x8a5a2b),0,1.2*s,0));
 const cols=[0x4fae3f,0x5cc24a,0x44a038];
 if(kind==1){for(let i=0;i<4;i++){g.add(mesh(new THREE.ConeGeometry((1.9-i*.38)*s,1.8*s,12),M(0x2f8f4a),0,(2.2+i*1.05)*s,0))}}
 else{[[0,3.4,0,1.9],[-1.1,2.8,.4,1.4],[1.1,2.9,-.3,1.5],[.2,4.3,.2,1.3]].forEach(([a,b,c,r],i)=>g.add(mesh(new THREE.IcosahedronGeometry(r*s,2),M(cols[i%3],{flatShading:false}),a*s,b*s,c*s)))}
 scene.add(g)}
function flower(x,z){const c=[0xff6fa5,0xffd23f,0xffffff,0xc77dff][rnd()*4|0];const g=new THREE.Group();g.position.set(x,0,z);g.add(mesh(new THREE.CylinderGeometry(.03,.03,.4,6),M(0x3a8a3a),0,.2,0,false));g.add(mesh(new THREE.SphereGeometry(.14,10,8),M(c),0,.45,0,false));scene.add(g)}
// siepe + alberi fuori dal terrazzo
const hedgeM=M(0x2f9a45,{roughness:.9});
for(let i=-4;i<N+4;i++){for(const [x,z] of [[i,-4.5],[i,N+4.5],[-4.5,i],[N+4.5,i]]){if(x>-3&&x<N+3||z>-3&&z<N+3)scene.add(mesh(RB(1.05,1.1,1.05,.35),hedgeM,x+.5,.55,z+.5))}}
for(let i=0;i<70;i++){const a=rnd()*Math.PI*2,r=N*.9+rnd()*34;const x=N/2+Math.cos(a)*r,z=N/2+Math.sin(a)*r;if(x>-6&&x<N+6&&z>-6&&z<N+6)continue;tree(x,z,.9+rnd()*.7,rnd()<.3?1:0)}
for(let i=0;i<140;i++){const x=-12+rnd()*(N+24),z=-12+rnd()*(N+24);if(x>-5.5&&x<N+5.5&&z>-5.5&&z<N+5.5)continue;flower(x,z)}
// ---------- pavimento e tappeto ----------
const floorT=tex(512,512,(x,w,h)=>{for(let i=0;i<8;i++)for(let j=0;j<8;j++){x.fillStyle=(i+j)%2?'#e3d4b4':'#d6c5a0';x.fillRect(i*64,j*64,64,64)}x.strokeStyle='rgba(120,95,55,.25)';x.lineWidth=2;for(let i=0;i<=8;i++){x.beginPath();x.moveTo(i*64,0);x.lineTo(i*64,h);x.stroke();x.beginPath();x.moveTo(0,i*64);x.lineTo(w,i*64);x.stroke()}},[N/8,N/8]);
const floor=mesh(new THREE.PlaneGeometry(N,N),new THREE.MeshStandardMaterial({map:floorT,roughness:.55}),N/2,0,N/2,false,true);floor.rotation.x=-Math.PI/2;scene.add(floor);
const carpetT=tex(128,512,(x,w,h)=>{x.fillStyle='#b3222f';x.fillRect(0,0,w,h);x.fillStyle='#e2b53c';x.fillRect(8,0,5,h);x.fillRect(w-13,0,5,h);x.fillStyle='rgba(255,255,255,.06)';for(let j=0;j<h;j+=16)x.fillRect(16,j,w-32,8)},[1,N/4]);
const carpet=mesh(RB(4.4,.06,N,.03),new THREE.MeshStandardMaterial({map:carpetT,roughness:.95}),N/2,.03,N/2,false,true);scene.add(carpet);
const carpet2=mesh(RB(N-6,.06,4.4,.03),new THREE.MeshStandardMaterial({color:0xb3222f,roughness:.95}),N/2+3,.031,13,false,true);scene.add(carpet2);
// bordo dell'edificio (basso, a spaccato)
const trimM=M(0xcdbf9f);
scene.add(mesh(RB(N+.9,.55,.7,.12),trimM,N/2,.28,N+.1));scene.add(mesh(RB(.7,.55,N+.9,.12),trimM,N+.1,.28,N/2));
// ---------- pareti con finestre e porte ----------
const wallM=M(0xf2e2c2,{roughness:.85}),woodM=M(0x8a5a2b,{roughness:.6}),capM=M(0xe8d3a8);
const DOORS=[{w:'z',p:7,t:'① Preistoria',on:1},{w:'z',p:13,t:'② Mesopotamia e Fenici (presto)'},{w:'z',p:19,t:'③ Antico Egitto',on:1},{w:'x',p:7,t:'④ Grecia e Persia (presto)'},{w:'x',p:13,t:'⑤ Roma',on:1},{w:'x',p:19,t:'⑥ Medioevo e Rinascimento (presto)'}];
const glass=new THREE.MeshPhysicalMaterial({color:0xcfeaff,transparent:true,opacity:.22,roughness:.05,metalness:0,clearcoat:1});
function wall(axis){ // axis 'z': parete lungo x a z=0 ; 'x': parete lungo z a x=0
 const T=.5,cuts=[];
 DOORS.filter(d=>d.w==axis).forEach(d=>cuts.push({a:d.p-1.15,b:d.p+1.15,door:d}));
 for(let p=3.4;p<N-1;p+=3.4){if(DOORS.some(d=>d.w==axis&&Math.abs(d.p-p)<2.4))continue;cuts.push({a:p-.85,b:p+.85,win:1})}
 cuts.sort((u,v)=>u.a-v.a);
 const put=(a,b,y0,y1,m=wallM)=>{if(b-a<.01)return;const L=b-a,H=y1-y0;const o=mesh(axis=='z'?RB(L,H,T,.06):RB(T,H,L,.06),m,axis=='z'?(a+b)/2:-T/2+.0,(y0+y1)/2,axis=='z'?-T/2:(a+b)/2);scene.add(o)};
 let cur=-T;
 cuts.forEach(c=>{put(cur,c.a,0,WALL);cur=c.b;
  if(c.win){put(c.a,c.b,0,1.0);put(c.a,c.b,2.45,WALL);const mid=(c.a+c.b)/2,L=c.b-c.a;
   const fr=(l,h,dx,y)=>{const g=axis=='z'?RB(l,h,.14,.03):RB(.14,h,l,.03);scene.add(mesh(g,woodM,axis=='z'?mid+dx:-T/2,y,axis=='z'?-T/2:mid+dx,true,true))};
   const pane=mesh(axis=='z'?new THREE.BoxGeometry(L,1.45,.04):new THREE.BoxGeometry(.04,1.45,L),glass,axis=='z'?mid:-T/2,1.72,axis=='z'?-T/2:mid,false,false);scene.add(pane);
   fr(L,.1,0,1.0);fr(L,.1,0,2.45);fr(.1,1.45,0,1.72);fr(.1,1.45,-L/2+.05,1.72);fr(.1,1.45,L/2-.05,1.72);fr(L+.3,.12,0,.98);
   const sill=axis=='z'?RB(L+.4,.1,.35,.04):RB(.35,.1,L+.4,.04);scene.add(mesh(sill,capM,axis=='z'?mid:.0,1.02,axis=='z'?.0:mid))}
  if(c.door){put(c.a,c.b,2.75,WALL);const mid=(c.a+c.b)/2,d=c.door;
   const leaf=mesh(axis=='z'?RB(2.0,2.7,.14,.05):RB(.14,2.7,2.0,.05),d.on?M(0x4a2c14):M(0x7a7a80),axis=='z'?mid:-T/2+.1,1.35,axis=='z'?-T/2+.1:mid);scene.add(leaf);
   const fr=(l,h,dx,y)=>scene.add(mesh(axis=='z'?RB(l,h,.28,.04):RB(.28,h,l,.04),M(0xe2d6b8),axis=='z'?mid+dx:-T/2+.02,y,axis=='z'?-T/2+.02:mid+dx));
   fr(.2,2.9,-1.2,1.45);fr(.2,2.9,1.2,1.45);fr(2.6,.25,0,2.85);
   const lb=label(d.t+(d.on?' · 0%':' 🔒'));lb.position.set(axis=='z'?mid:.3,3.9,axis=='z'?.3:mid);scene.add(lb);
   const step=mesh(RB(axis=='z'?2.6:1.1,.12,axis=='z'?1.1:2.6,.05),M(0xe6dcc6),axis=='z'?mid:.55,.06,axis=='z'?.55:mid);scene.add(step)}});
 put(cur,N,0,WALL);
 // zoccolo e cornice
 const L=N+T;scene.add(mesh(axis=='z'?RB(L,.28,.2,.04):RB(.2,.28,L,.04),M(0x6b4a24),axis=='z'?N/2:.1,.14,axis=='z'?.1:N/2));
 scene.add(mesh(axis=='z'?RB(L,.22,T+.25,.06):RB(T+.25,.22,L,.06),M(0x9a7a4a),axis=='z'?N/2:-T/2,WALL+.05,axis=='z'?-T/2:N/2));
}
wall('z');wall('x');
// ---------- arredi ----------
const solids=[];const S=(x,z,r)=>solids.push({x,z,r});
function plant(x,z,s=1){const g=new THREE.Group();g.position.set(x,0,z);g.add(mesh(new THREE.CylinderGeometry(.42*s,.3*s,.7*s,14),M(0xc4572f),0,.35*s,0));
 [[0,1.1,0,.55],[-.35,.9,.15,.4],[.38,.95,-.1,.42],[0,1.6,0,.38]].forEach(([a,b,c,r])=>g.add(mesh(new THREE.IcosahedronGeometry(r*s,1),M(0x3f9d3a),a*s,b*s,c*s)));scene.add(g);S(x,z,.5*s)}
function bench(x,z,rot=0){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot;
 g.add(mesh(RB(2.2,.2,.8,.06),M(0xc28a4a),0,.55,0));g.add(mesh(RB(2.2,.7,.14,.05),M(0xa9733a),0,.95,-.36));
 [-.9,.9].forEach(a=>g.add(mesh(RB(.14,.55,.7,.03),M(0x4a3a2a),a,.28,0)));scene.add(g);S(x-.7,z,.65);S(x+.7,z,.65);S(x,z,.65)}
function plinth(x,z,kind){const g=new THREE.Group();g.position.set(x,0,z);g.add(mesh(RB(1.3,1.3,1.3,.1),M(0xcfc6b3),0,.65,0));g.add(mesh(RB(1.5,.14,1.5,.05),M(0xe2dac8),0,1.35,0));
 if(kind=='bust'){g.add(mesh(new THREE.CylinderGeometry(.34,.42,.7,14),M(0xd8d2c4),0,1.8,0));g.add(mesh(new THREE.SphereGeometry(.34,18,14),M(0xe4dfd2),0,2.35,0))}
 if(kind=='amphora'){g.add(mesh(new THREE.SphereGeometry(.5,18,14),M(0xc4572f),0,1.95,0));g.add(mesh(new THREE.CylinderGeometry(.18,.3,.5,12),M(0xc4572f),0,2.5,0));g.add(mesh(new THREE.TorusGeometry(.26,.05,6,12),M(0xa8431f),0,2.5,0))}
 scene.add(g);S(x,z,.95)}
function fountain(x,z){const g=new THREE.Group();g.position.set(x,0,z);
 g.add(mesh(new THREE.CylinderGeometry(2.2,2.35,.7,28),M(0xd8cfbb),0,.35,0));const w=mesh(new THREE.CylinderGeometry(1.95,1.95,.05,28),new THREE.MeshPhysicalMaterial({color:0x58b8e8,roughness:.05,transparent:true,opacity:.85}),0,.62,0,false,true);g.add(w);
 g.add(mesh(new THREE.CylinderGeometry(.3,.4,1.5,14),M(0xcfc6b3),0,1.3,0));g.add(mesh(new THREE.CylinderGeometry(1,.4,.25,20),M(0xd8cfbb),0,1.95,0));g.add(mesh(new THREE.SphereGeometry(.3,14,12),M(0xe4dfd2),0,2.3,0));
 const jet=mesh(new THREE.CylinderGeometry(.04,.12,1.2,8),new THREE.MeshStandardMaterial({color:0x9ad9ff,transparent:true,opacity:.6}),0,2.7,0,false,false);g.add(jet);scene.add(g);S(x,z,2.4);g.userData.jet=jet;return g}
function desk(x,z){const g=new THREE.Group();g.position.set(x,0,z);
 g.add(mesh(RB(6.4,1.15,1.5,.12),M(0xa8672a),0,.58,0));g.add(mesh(RB(6.7,.16,1.8,.07),M(0xf1d9a8),0,1.2,.05));
 g.add(mesh(RB(2.2,.62,.1,.04),M(0x2a6fd6),0,.65,.78));
 const lb=label('RECEPTION',{bg:'#2a6fd6'});lb.position.set(0,.65,1.1);lb.scale.multiplyScalar(.55);g.add(lb);
 for(let i=0;i<3;i++)g.add(mesh(RB(.5,.07,.34,.02),M(0xe6394a),-1.9+i*.08,1.34+i*.07,.1));
 const tk=label('🎟️ Biglietti',{size:26});tk.position.set(1.8,2,0);tk.scale.multiplyScalar(.8);g.add(tk);
 scene.add(g);for(let i=-3;i<=3;i++)S(x+i*.9,z,.85)}
function mapStand(x,z){const g=new THREE.Group();g.position.set(x,0,z);g.add(mesh(new THREE.CylinderGeometry(.08,.1,1.9,8),M(0x4a3a2a),0,.95,0));
 const mt=tex(256,200,(c,w,h)=>{c.fillStyle='#4aa3df';c.fillRect(0,0,w,h);c.fillStyle='#5cc26a';c.beginPath();c.ellipse(80,90,50,36,.3,0,7);c.ellipse(170,110,40,50,-.2,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=8;c.strokeRect(4,4,w-8,h-8)});
 const b=mesh(RB(1.9,1.4,.12,.05),new THREE.MeshStandardMaterial({map:mt,roughness:.5}),0,2.2,0);b.rotation.x=-.25;g.add(b);scene.add(g);S(x,z,.6)}
[[2.5,2.5],[N-2.5,2.5],[2.5,N-2.5],[N-2.5,N-2.5],[4,13],[N-4,13]].forEach(([x,z])=>plant(x,z));
bench(8.5,8.5,0);bench(17.5,8.5,0);bench(8.5,19,Math.PI);bench(17.5,19,Math.PI);
plinth(4.5,21,'bust');plinth(21.5,21,'amphora');plinth(10,3.5,'amphora');plinth(16,3.5,'bust');
const fnt=fountain(5.5,14);desk(13,16.2);mapStand(13,2.2);
// ---------- persone ----------
const people=[];
function person(o){const g=new THREE.Group();
 const skin=M(o.skin),cl=M(o.cloth),hair=M(o.hair);
 const body=o.dress?mesh(new THREE.ConeGeometry(.52,1.25,16),cl,0,.75,0):mesh(new THREE.CapsuleGeometry(.3,.62,6,14),cl,0,.95,0);g.add(body);
 if(o.dress){const tr=mesh(new THREE.TorusGeometry(.5,.05,6,18),M(o.trim||0xf1c40f),0,.18,0);tr.rotation.x=Math.PI/2;g.add(tr)}
 const legs=[-1,1].map(s=>{const l=mesh(new THREE.CylinderGeometry(.1,.11,.55,8),M(o.dress?o.skin:0x3a3550),s*.15,.3,0);g.add(l);return l});
 const feet=[-1,1].map(s=>{const f=mesh(RB(.2,.1,.3,.04),M(0x5a3d2b),s*.15,.05,.06);g.add(f);return f});
 const head=mesh(new THREE.SphereGeometry(.4,22,18),skin,0,1.88,0);g.add(head);
 const cap=mesh(new THREE.SphereGeometry(.43,22,14,0,Math.PI*2,0,Math.PI*(o.bald?.22:.55)),hair,0,1.92,-.02);cap.rotation.x=-.25;g.add(cap);
 if(o.long){g.add(mesh(RB(.82,.8,.22,.1),hair,0,1.62,-.3))}
 [-1,1].forEach(s=>{g.add(mesh(new THREE.SphereGeometry(.055,8,8),M(0x1d1d1d),s*.15,1.9,.37,false));
  g.add(mesh(new THREE.CapsuleGeometry(.09,.38,4,8),cl,s*.42,1.0,0));g.add(mesh(new THREE.SphereGeometry(.09,8,8),skin,s*.42,.68,0))});
 {const mo=mesh(new THREE.TorusGeometry(.07,.015,4,10,Math.PI),M(0x8a3b2e),0,1.8,.38,false);mo.rotation.z=Math.PI;g.add(mo)}
 if(o.crown){g.add(mesh(new THREE.CylinderGeometry(.26,.3,.18,6),M(0xf1c40f),0,2.4,0))}
 g.position.set(o.x,0,o.z);scene.add(g);
 const lb=label(o.name,{size:26});lb.position.set(0,2.95,0);g.add(lb);
 const p={g,o,legs,feet,body,head,tx:null,tz:null,wait:Math.random()*3,ph:Math.random()*6,mv:false,hx:o.x,hz:o.z,line:0};people.push(p);return p}
const L=(s,h,c,x={})=>({skin:s,hair:h,cloth:c,...x});
const NP=[
 {name:'Marta, reception',x:13,z:13.8,...L(0xe2b48a,0x3a2a1a,0x2a6fd6,{dress:1,long:1}),still:1,chat:['Benvenuto al Museo della Storia! Ecco il tuo biglietto 🎟️: vale per tutte le sale.','Ti consiglio di partire dalla Preistoria e proseguire in ordine, come un viaggio nel tempo.']},
 {name:'Anna, in fila',x:10,z:18.5,...L(0xc98f65,0x5a2a14,0xc2410c,{dress:1,long:1}),chat:['Ho appena preso il biglietto: voglio vedere i dinosauri!']},
 {name:'Marco, 8 anni',x:16.5,z:18,...L(0xe2b48a,0x2a1a0a,0x22c55e),chat:['Voglio vedere le mummie!']},
 {name:'Elisa, guida',x:7,z:10.5,...L(0xd9a273,0x1a1a1a,0x7b2d8e,{dress:1}),chat:['Il museo è in ordine cronologico: dalla Preistoria in poi.']},
 {name:'Nonno Piero',x:20.5,z:10.5,...L(0xe2b48a,0xdddddd,0x8a6a3a,{bald:1}),chat:['Qui si passeggia dentro la storia!']},
 {name:'Giulia, turista',x:4.5,z:8,...L(0x8d5a3a,0x1a1a1a,0xec4899,{long:1}),chat:['Vengo da lontano per vedere Roma antica.']},
 {name:'Luca',x:9,z:11,...L(0xe2b48a,0x3a2a1a,0x16a34a),chat:['Cerca gli oggetti che si illuminano!']},
 {name:'Sofia',x:17,z:11.5,...L(0xc98f65,0x1a1a1a,0xf59e0b,{long:1}),chat:['Non vedo l\'ora di vedere le mummie!']}];
NP.forEach(o=>person(o));
const hero=person({name:'Giacomo',x:13,z:22,...L(0xe2b48a,0x6b3f1d,0xe0494a,{crown:1}),chat:[]});
hero.tx=null;hero.hero=1;
// ---------- controllo ----------
const keys=new Set();addEventListener('keydown',e=>keys.add(e.key.toLowerCase()));addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
const ray=new THREE.Raycaster(),pv=new THREE.Vector2();
renderer.domElement.addEventListener('pointerdown',e=>{const r=renderer.domElement.getBoundingClientRect();pv.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height*2-1));ray.setFromCamera(pv,camera);
 const hits=ray.intersectObjects(people.filter(p=>!p.hero).map(p=>p.g),true);
 if(hits.length){const p=people.find(q=>q.g===hits[0].object.parent||q.g.children.includes(hits[0].object));if(p){say(p);return}}
 const t=new THREE.Vector3();if(ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0,1,0),0),t)){hero.tx=Math.max(.8,Math.min(N-.8,t.x));hero.tz=Math.max(.8,Math.min(N-.8,t.z))}});
renderer.domElement.addEventListener('wheel',e=>{zoom=Math.max(.55,Math.min(1.6,zoom*(e.deltaY>0?1.08:.92)));e.preventDefault()},{passive:false});
let sayT=0;function say(p){const line=p.o.chat[p.line++%p.o.chat.length]||'...';$('say').textContent=p.o.name+': '+line;$('say').style.opacity=1;sayT=5}
function blocked(x,z,self){return solids.some(s=>Math.hypot(s.x-x,s.z-z)<s.r)||people.some(q=>q!==self&&Math.hypot(q.g.position.x-x,q.g.position.z-z)<.7)}
function move(p,dx,dz,dt,sp){const l=Math.hypot(dx,dz);if(l<1e-4){p.mv=false;return}dx/=l;dz/=l;const s=sp*dt,pos=p.g.position;let nx=pos.x+dx*s,nz=pos.z+dz*s;nx=Math.max(.6,Math.min(N-.6,nx));nz=Math.max(.6,Math.min(N-.6,nz));
 if(!blocked(nx,nz,p)){pos.x=nx;pos.z=nz;p.mv=true}else if(!blocked(nx,pos.z,p)){pos.x=nx;p.mv=true}else if(!blocked(pos.x,nz,p)){pos.z=nz;p.mv=true}else p.mv=false;
 if(p.mv){const a=Math.atan2(dx,dz);let d=a-p.g.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));p.g.rotation.y+=d*Math.min(1,dt*12)}}
const clock=new THREE.Clock(),camPos=new THREE.Vector3(),FWD=new THREE.Vector3(-1,0,-1).normalize(),RGT=new THREE.Vector3(1,0,-1).normalize();
function frame(){const dt=Math.min(.05,clock.getDelta()),t=clock.elapsedTime;
 let ix=0,iz=0;if(keys.has('arrowup')||keys.has('w')){ix+=FWD.x;iz+=FWD.z}if(keys.has('arrowdown')||keys.has('s')){ix-=FWD.x;iz-=FWD.z}if(keys.has('arrowright')||keys.has('d')){ix+=RGT.x;iz+=RGT.z}if(keys.has('arrowleft')||keys.has('a')){ix-=RGT.x;iz-=RGT.z}
 if(ix||iz){hero.tx=null;move(hero,ix,iz,dt,6)}else if(hero.tx!=null){const dx=hero.tx-hero.g.position.x,dz=hero.tz-hero.g.position.z;if(Math.hypot(dx,dz)<.15){hero.tx=null;hero.mv=false}else{move(hero,dx,dz,dt,6);if(!hero.mv)hero.tx=null}}else hero.mv=false;
 people.forEach(p=>{if(!p.hero){const pos=p.g.position;
   if(Math.hypot(pos.x-hero.g.position.x,pos.z-hero.g.position.z)<2.6){p.mv=false;p.tx=null;p.wait=1.2;const a=Math.atan2(hero.g.position.x-pos.x,hero.g.position.z-pos.z);let d=a-p.g.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));p.g.rotation.y+=d*Math.min(1,dt*6)}
   else if(p.tx==null){p.mv=false;p.wait-=dt;if(p.wait<=0&&!p.o.still){p.tx=p.hx+(Math.random()*2-1)*2.5;p.tz=p.hz+(Math.random()*2-1)*2.5;p.wait=2+Math.random()*4}}
   else{const dx=p.tx-pos.x,dz=p.tz-pos.z;if(Math.hypot(dx,dz)<.2){p.tx=null}else{move(p,dx,dz,dt,1.6);if(!p.mv)p.tx=null}}}
  const w=p.mv?Math.sin(t*11+p.ph)*.35:0,pos=p.g;
  p.legs[0].rotation.x=w;p.legs[1].rotation.x=-w;p.feet[0].position.z=.06+w*.3;p.feet[1].position.z=.06-w*.3;
  p.g.children[0].position.y=(p.o.dress?.75:.95)+(p.mv?Math.abs(Math.sin(t*11+p.ph))*.07:Math.sin(t*2+p.ph)*.012)});
 fnt.userData.jet.scale.y=1+Math.sin(t*5)*.08;
 // camera
 const hp=hero.g.position;camPos.lerp(new THREE.Vector3(hp.x,0,hp.z),Math.min(1,dt*4));
 const k=zoom;camera.position.set(camPos.x+20*k,camPos.y+22*k,camPos.z+20*k);camera.lookAt(camPos.x,1.2,camPos.z);
 sun.position.set(camPos.x-14,26,camPos.z-8);sun.target.position.set(camPos.x,0,camPos.z);
 if(sayT>0){sayT-=dt;if(sayT<=0)$('say').style.opacity=0}
 renderer.render(scene,camera);requestAnimationFrame(frame)}
resize();camPos.set(13,0,20);frame();window.__ready=true;
