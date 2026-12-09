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
scene.add(new THREE.HemisphereLight(0xffffff,0xd7b98a,1.6));
const sun=new THREE.DirectionalLight(0xfff0d0,2.6);sun.position.set(-14,26,-8);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);const sc=sun.shadow.camera;sc.left=-24;sc.right=24;sc.top=24;sc.bottom=-24;sc.near=1;sc.far=90;sun.shadow.radius=4;sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;
scene.add(sun);scene.add(sun.target);
// ---------- materiali ----------
const gm=new THREE.DataTexture(new Uint8Array([90,90,90,255,170,170,170,255,225,225,225,255,255,255,255,255]),4,1,THREE.RGBAFormat);gm.minFilter=gm.magFilter=THREE.NearestFilter;gm.needsUpdate=true;
const M=(c,o={})=>new THREE.MeshToonMaterial({color:c,gradientMap:gm,...o});
const OUTM=new THREE.MeshBasicMaterial({color:0x3a2416,side:THREE.BackSide});OUTM.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position+normal*0.03;')};
let OLD=false;
const RB=(w,h,d,r=.08)=>new RoundedBoxGeometry(w,h,d,3,Math.min(r,w/2-.001,h/2-.001,d/2-.001));
function mesh(g,m,x,y,z,cast=true,rec=true,ol=OLD){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=rec;if(ol&&!m.transparent){const q=new THREE.Mesh(g,OUTM);o.add(q)}return o}
function tex(w,h,fn,rep){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(...rep)}return t}
function label(text,{bg='rgba(30,25,20,.82)',fg='#fff',size=30}={}){
 const c=document.createElement('canvas');const x=c.getContext('2d');x.font=`bold ${size}px system-ui,sans-serif`;const w=Math.ceil(x.measureText(text).width)+34;c.width=w;c.height=size+22;
 x.font=`bold ${size}px system-ui,sans-serif`;x.fillStyle=bg;x.beginPath();x.roundRect(0,0,c.width,c.height,16);x.fill();x.fillStyle=fg;x.textBaseline='middle';x.fillText(text,17,c.height/2+1);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:false,transparent:true}));s.scale.set(c.width/95,c.height/95,1);s.renderOrder=10;return s}
// ---------- terreno e giardino ----------
const grass=tex(512,512,(x,w,h)=>{x.fillStyle='#86c85a';x.fillRect(0,0,w,h);for(let i=0;i<2600;i++){x.fillStyle=`rgba(${60+Math.random()*50|0},${150+Math.random()*50|0},${50+Math.random()*30|0},.35)`;x.fillRect(Math.random()*w,Math.random()*h,3+Math.random()*5,3+Math.random()*5)}},[60,60]);
const ground=mesh(new THREE.PlaneGeometry(400,400),new THREE.MeshToonMaterial({map:grass,gradientMap:gm}),N/2,-.02,N/2,false,true);ground.rotation.x=-Math.PI/2;scene.add(ground);
const stone=tex(256,256,(x,w,h)=>{x.fillStyle='#d9d1bf';x.fillRect(0,0,w,h);x.strokeStyle='#bdb49f';x.lineWidth=3;for(let i=0;i<=4;i++){x.beginPath();x.moveTo(0,i*64);x.lineTo(w,i*64);x.stroke();x.beginPath();x.moveTo(i*64,0);x.lineTo(i*64,h);x.stroke()}},[10,10]);
const terr=mesh(RB(N+10,.3,N+10,.1),new THREE.MeshToonMaterial({map:stone,gradientMap:gm}),N/2,-.15,N/2,false,true);scene.add(terr);
OLD=true;let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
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
const floor=mesh(new THREE.PlaneGeometry(N,N),new THREE.MeshToonMaterial({map:floorT,gradientMap:gm}),N/2,0,N/2,false,true);floor.rotation.x=-Math.PI/2;scene.add(floor);
const carpetT=tex(128,512,(x,w,h)=>{x.fillStyle='#b3222f';x.fillRect(0,0,w,h);x.fillStyle='#e2b53c';x.fillRect(8,0,5,h);x.fillRect(w-13,0,5,h);x.fillStyle='rgba(255,255,255,.06)';for(let j=0;j<h;j+=16)x.fillRect(16,j,w-32,8)},[1,N/4]);
const carpet=mesh(RB(4.4,.06,N,.03),new THREE.MeshToonMaterial({map:carpetT,gradientMap:gm}),N/2,.03,N/2,false,true);scene.add(carpet);
const carpet2=mesh(RB(N-6,.06,4.4,.03),new THREE.MeshToonMaterial({color:0xb3222f,gradientMap:gm}),N/2+3,.031,13,false,true);scene.add(carpet2);
// bordo dell'edificio (basso, a spaccato)
const trimM=M(0xcdbf9f);
scene.add(mesh(RB(N+.9,.55,.7,.12),trimM,N/2,.28,N+.1));scene.add(mesh(RB(.7,.55,N+.9,.12),trimM,N+.1,.28,N/2));
// ---------- pareti con finestre e porte ----------
OLD=false;const wallM=M(0xf2e2c2,{roughness:.85}),woodM=M(0x8a5a2b,{roughness:.6}),capM=M(0xe8d3a8);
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
wall('z');wall('x');OLD=true;
// ---------- arredi ----------
const solids=[];const S=(x,z,r)=>solids.push({x,z,r});
function plant(x,z,s=1){const g=new THREE.Group();g.position.set(x,0,z);g.add(mesh(new THREE.CylinderGeometry(.42*s,.3*s,.7*s,14),M(0xc4572f),0,.35*s,0));
 [[0,1.1,0,.55],[-.35,.9,.15,.4],[.38,.95,-.1,.42],[0,1.6,0,.38]].forEach(([a,b,c,r])=>g.add(mesh(new THREE.IcosahedronGeometry(r*s,1),M(0x3f9d3a),a*s,b*s,c*s)));scene.add(g);S(x,z,.5*s)}
function bench(x,z,rot=0){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot;
 g.add(mesh(RB(2.2,.2,.8,.06),M(0xc28a4a),0,.55,0));g.add(mesh(RB(2.2,.7,.14,.05),M(0xa9733a),0,.95,-.36));
 [-.9,.9].forEach(a=>g.add(mesh(RB(.14,.55,.7,.03),M(0x4a3a2a),a,.28,0)));scene.add(g);S(x-.7,z,.65);S(x+.7,z,.65);S(x,z,.65)}
const spinners=[];
const gold=M(0xf5b800),bone=M(0xf6eed8),lapis=M(0x2a5bd7),redM=M(0xe6394a);
function showcase(x,z,kind,rot=0){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot;
 g.add(mesh(RB(1.7,1.0,1.7,.1),M(0x7a4a22),0,.5,0));g.add(mesh(RB(1.85,.14,1.85,.05),M(0xf1d9a8),0,1.02,0));
 const it=new THREE.Group();it.position.y=1.1;
 if(kind=='crown'){it.add(mesh(new THREE.CylinderGeometry(.46,.4,.34,20,1,true),gold,0,.25,0));for(let i=0;i<6;i++){const a=i/6*Math.PI*2;it.add(mesh(new THREE.ConeGeometry(.1,.3,8),gold,Math.cos(a)*.42,.58,Math.sin(a)*.42));it.add(mesh(new THREE.SphereGeometry(.07,8,8),redM,Math.cos(a)*.42,.76,Math.sin(a)*.42))}}
 if(kind=='helmet'){it.add(mesh(new THREE.SphereGeometry(.5,20,14,0,Math.PI*2,0,Math.PI*.55),M(0xc9d2dc),0,.4,0));it.add(mesh(RB(.1,.5,.9,.04),redM,0,.95,0));it.add(mesh(new THREE.TorusGeometry(.5,.05,6,18),M(0x9aa6b4),0,.42,0).rotateX(Math.PI/2))}
 if(kind=='ammonite'){for(let i=0;i<4;i++){const t=mesh(new THREE.TorusGeometry(.5-i*.1,.11,10,22,Math.PI*1.7),M(i%2?0xd99a3a:0xb8741f),0,.55,i*.06);t.rotation.z=i*.9;it.add(t)}}
 if(kind=='amphora'){it.add(mesh(new THREE.SphereGeometry(.5,18,14),M(0xd0551f),0,.55,0));it.add(mesh(new THREE.CylinderGeometry(.18,.3,.5,12),M(0xd0551f),0,1.1,0));[-1,1].forEach(q=>{const h=mesh(new THREE.TorusGeometry(.22,.05,6,12,Math.PI),M(0xb2411a),q*.22,1.1,0);h.rotation.z=q>0?-Math.PI/2:Math.PI/2;it.add(h)});it.add(mesh(new THREE.TorusGeometry(.5,.04,6,20),M(0x2a1a10),0,.55,0).rotateX(Math.PI/2))}
 if(kind=='spear'){const sp=new THREE.Group();sp.add(mesh(new THREE.CylinderGeometry(.04,.04,1.8,8),M(0x8a5a2b),0,0,0));sp.add(mesh(new THREE.ConeGeometry(.12,.42,10),M(0xdde3ea),0,1.1,0));sp.rotation.z=.5;sp.position.y=.8;it.add(sp)}
 if(kind=='scarab'){it.add(mesh(new THREE.SphereGeometry(.5,18,12),lapis,0,.5,0).translateY(0)).scale.set(1,.55,1.3);it.add(mesh(new THREE.SphereGeometry(.2,12,10),gold,0,.62,.55))}
 if(kind=='coin'){for(let i=0;i<4;i++)it.add(mesh(new THREE.CylinderGeometry(.34,.34,.06,20),gold,0,.1+i*.08,0))}
 g.add(it);spinners.push(it);
 g.add(mesh(RB(1.7,1.5,1.7,.1),new THREE.MeshPhysicalMaterial({color:0xcfeaff,transparent:true,opacity:.2,roughness:.05}),0,1.85,0,false,false,false));
 [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>g.add(mesh(new THREE.CylinderGeometry(.05,.05,1.5,6),M(0xe2d6b8),a*.84,1.85,b*.84,false)));
 scene.add(g);S(x,z,1.05)}
function dino(x,z){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=Math.PI/2;
 g.add(mesh(RB(8,.4,3.4,.12),M(0x8a6a3a),0,.2,0));g.add(mesh(RB(7.4,.1,2.8,.05),M(0xa9854d),0,.45,0));
 const B=(r,x,y,z2,sx=1,sy=1,sz=1)=>{const m=mesh(new THREE.SphereGeometry(r,14,10),bone,x,y,z2);m.scale.set(sx,sy,sz);g.add(m);return m};
 for(let i=0;i<14;i++){const px=-3.2+i*.42;B(.2-i*.004,px,2.7+Math.sin(i*.35)*.25-(i>9?(i-9)*.12:0),0)}
 for(let i=0;i<8;i++){const px=-1.4+i*.42,r=Math.sin(i/7*Math.PI)*.95+.4;const rb=mesh(new THREE.TorusGeometry(r,.07,6,14,Math.PI),bone,px,2.7,0);rb.rotation.z=Math.PI;rb.rotation.y=Math.PI/2;rb.scale.set(1,1,.7);rb.position.y=2.7;g.add(rb)}
 for(let i=0;i<10;i++)B(.2-i*.014,-3.5-i*.36,2.6-i*.18,0);
 const neck=[[-.8,3.0],[-1.0,3.35],[-1.2,3.7]];
 for(let i=0;i<8;i++)B(.22-i*.012,1.5+i*.28,2.7+i*.22,0);
 const sk=mesh(RB(1.3,.62,.7,.18),bone,4.1,5.1,0);g.add(sk);g.add(mesh(RB(1.1,.2,.6,.06),bone,4.2,4.72,0));
 for(let i=0;i<6;i++)g.add(mesh(new THREE.ConeGeometry(.06,.16,6),M(0xffffff),3.75+i*.18,4.78,.22).rotateX(Math.PI));
 [.7,-.7].forEach(zz=>{g.add(mesh(new THREE.CapsuleGeometry(.22,1.3,6,10),bone,0,1.3,zz).rotateZ(.25));g.add(mesh(new THREE.CapsuleGeometry(.16,.9,6,10),bone,-.5,.9,zz).rotateZ(-.4));g.add(mesh(RB(.9,.14,.4,.05),bone,.1,.55,zz))});
 const lb=label('Tirannosauro',{bg:'rgba(180,70,20,.9)',size:26});lb.position.set(0,6.4,0);g.add(lb);
 scene.add(g);for(let i=-3;i<=3;i++)S(x,z+i*.9,1.2)}
function sarco(x,z){const g=new THREE.Group();g.position.set(x,0,z);g.add(mesh(RB(2.4,.7,4.2,.1),M(0x7a4a22),0,.35,0));
 g.add(mesh(RB(1.4,.55,3.4,.25),gold,0,1.0,0));g.add(mesh(new THREE.SphereGeometry(.62,18,14),gold,0,1.45,-1.4).translateY(0));
 g.add(mesh(new THREE.SphereGeometry(.64,18,14,0,Math.PI*2,0,Math.PI*.55),lapis,0,1.5,-1.4));
 [-.18,.18].forEach(q=>g.add(mesh(new THREE.SphereGeometry(.07,8,8),M(0x1d1d1d),q,1.5,-.8)));
 for(let i=0;i<5;i++)g.add(mesh(RB(1.45,.06,.14,.02),lapis,0,1.29,-.7+i*.55));
 const lb=label('Sarcofago del faraone',{bg:'rgba(20,90,140,.9)',size:26});lb.position.set(0,3,0);g.add(lb);
 scene.add(g);for(let i=-2;i<=2;i++)S(x,z+i*.9,1.2)}
function globe(x,z){const g=new THREE.Group();g.position.set(x,0,z);g.add(mesh(new THREE.CylinderGeometry(.5,.7,.9,14),M(0x7a4a22),0,.45,0));
 const gt=tex(256,128,(c,w,h)=>{c.fillStyle='#3a9ae0';c.fillRect(0,0,w,h);c.fillStyle='#4cb85a';[[40,50,30,22],[110,40,26,30],[170,70,36,24],[220,45,20,18],[80,100,24,10]].forEach(([a,b,r,r2])=>{c.beginPath();c.ellipse(a,b,r,r2,.3,0,7);c.fill()})});
 const sp=mesh(new THREE.SphereGeometry(.85,24,18),new THREE.MeshToonMaterial({map:gt,gradientMap:gm}),0,1.9,0);g.add(sp);spinners.push(sp);
 g.add(mesh(new THREE.TorusGeometry(.95,.05,8,28),M(0xf5b800),0,1.9,0).rotateY(.5));scene.add(g);S(x,z,.9)}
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
[[2.5,2.5],[N-2.5,2.5],[2.5,N-2.5],[N-2.5,N-2.5],[3.5,13],[N-3.5,13]].forEach(([x,z])=>plant(x,z));
bench(9.5,9,0);bench(17.5,9,0);bench(9.5,19.5,Math.PI);bench(17.5,19.5,Math.PI);
showcase(4,21,'amphora',.5);showcase(22,21,'crown',-.5);showcase(9,4,'helmet');showcase(17,4,'ammonite');showcase(3.5,8,'coin',.3);showcase(22.5,8,'scarab',-.3);
dino(5,14.5);sarco(21,14.5);globe(13,9.2);desk(13,16.2);mapStand(13,2.2);
// quadri e stendardi alle pareti
function picture(axis,p,img){const w=1.3,h=1.7;const g=new THREE.Group();const t=tex(200,260,img);
 g.add(mesh(RB(w+.2,h+.2,.12,.04),M(0xb8801f),0,0,0,true,true,false));const pic=mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshToonMaterial({map:t,gradientMap:gm}),0,0,.07,false,true,false);g.add(pic);
 if(axis=='z'){g.position.set(p,2.0,.02)}else{g.position.set(.02,2.0,p);g.rotation.y=Math.PI/2}scene.add(g)}
const sky=(c,w,h,a,b)=>{const gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,a);gr.addColorStop(1,b);c.fillStyle=gr;c.fillRect(0,0,w,h)};
picture('z',5.05,(c,w,h)=>{sky(c,w,h,'#ffd27a','#ff8a4a');c.fillStyle='#e8b24a';c.beginPath();c.moveTo(20,200);c.lineTo(100,70);c.lineTo(180,200);c.fill();c.fillStyle='#fff5c2';c.beginPath();c.arc(150,60,26,0,7);c.fill();c.fillStyle='#c9892f';c.fillRect(0,200,w,60)});
picture('z',20.95,(c,w,h)=>{sky(c,w,h,'#7ad0ff','#d9f2ff');c.fillStyle='#8d6e63';c.beginPath();c.moveTo(0,200);c.lineTo(70,90);c.lineTo(130,170);c.lineTo(200,100);c.lineTo(200,260);c.lineTo(0,260);c.fill();c.fillStyle='#4cb85a';c.fillRect(0,210,w,50)});
picture('x',5.05,(c,w,h)=>{sky(c,w,h,'#bde0ff','#fff0c8');c.fillStyle='#e8e0d0';for(let i=0;i<5;i++)c.fillRect(30+i*30,70,14,120);c.fillStyle='#d9cdb4';c.fillRect(20,50,160,24);c.beginPath();c.moveTo(20,50);c.lineTo(100,10);c.lineTo(180,50);c.fill();c.fillStyle='#d9cdb4';c.fillRect(10,190,180,24)});
picture('x',20.95,(c,w,h)=>{sky(c,w,h,'#2a1f55','#7a4aa0');c.fillStyle='#fff7c2';c.beginPath();c.arc(60,70,24,0,7);c.fill();c.fillStyle='#14102e';c.beginPath();c.moveTo(0,200);c.lineTo(60,150);c.lineTo(110,185);c.lineTo(160,140);c.lineTo(200,190);c.lineTo(200,260);c.lineTo(0,260);c.fill()});
function banner(axis,p,col,sym){const g=new THREE.Group();const t=tex(120,320,(c,w,h)=>{c.fillStyle=col;c.fillRect(0,0,w,h);c.fillStyle='#f5b800';c.fillRect(0,0,w,14);c.fillRect(0,h-34,w,10);c.font='64px serif';c.textAlign='center';c.fillText(sym,w/2,150)});
 g.add(mesh(new THREE.PlaneGeometry(1,2.4),new THREE.MeshToonMaterial({map:t,gradientMap:gm,side:THREE.DoubleSide}),0,0,0,false,true,false));g.add(mesh(new THREE.CylinderGeometry(.05,.05,1.2,8),M(0x6b4a24),0,1.25,0,false,false,false).rotateZ(Math.PI/2));
 if(axis=='z'){g.position.set(p,2.1,.06)}else{g.position.set(.06,2.1,p);g.rotation.y=Math.PI/2}scene.add(g)}
banner('z',1.3,'#b3222f','🏛️');banner('z',N-1.3,'#2a6fd6','🔺');banner('x',1.3,'#2f9a45','🦴');banner('x',N-1.3,'#7b2d8e','🏰');
// ---------- persone ----------
const people=[];
function person(o){const g=new THREE.Group();
 const skin=M(o.skin),cl=M(o.cloth),hair=M(o.hair),up=new THREE.Group();g.add(up);
 const body=o.dress?mesh(new THREE.ConeGeometry(.6,1.3,18),cl,0,.8,0):mesh(new THREE.CapsuleGeometry(.36,.5,6,14),cl,0,1.0,0);up.add(body);
 if(o.dress){const tr=mesh(new THREE.TorusGeometry(.56,.06,6,18),M(o.trim||0xf5b800),0,.2,0);tr.rotation.x=Math.PI/2;up.add(tr);up.add(mesh(new THREE.TorusGeometry(.3,.05,6,14),M(o.trim||0xf5b800),0,1.28,0).rotateX(Math.PI/2))}
 else up.add(mesh(RB(.74,.12,.5,.04),M(0x3a3550),0,.82,0));
 const legs=[-1,1].map(q=>{const lg=new THREE.Group();lg.position.set(q*.17,.6,0);lg.add(mesh(new THREE.CylinderGeometry(.1,.11,.5,8),M(o.dress?o.skin:0x3a3550),0,-.27,0));lg.add(mesh(RB(.24,.14,.38,.06),M(0x5a3d2b),0,-.52,.07));g.add(lg);return lg});
 const arms=[-1,1].map(q=>{const a=new THREE.Group();a.position.set(q*.46,1.3,0);a.add(mesh(new THREE.CapsuleGeometry(.1,.38,4,8),o.dress||o.bare?skin:cl,0,-.28,0));a.add(mesh(new THREE.SphereGeometry(.12,10,8),skin,0,-.58,0));up.add(a);return a});
 const head=new THREE.Group();head.position.y=1.92;up.add(head);
 head.add(mesh(new THREE.SphereGeometry(.56,26,20),skin,0,0,0));
 const cap=mesh(new THREE.SphereGeometry(.6,26,16,0,Math.PI*2,0,Math.PI*(o.bald?.2:.52)),hair,0,.06,-.03);cap.rotation.x=-.3;head.add(cap);
 if(o.long){head.add(mesh(RB(1.05,1.0,.3,.14),hair,0,-.3,-.38))}
 if(!o.bald&&!o.long)for(let i=0;i<3;i++)head.add(mesh(new THREE.ConeGeometry(.14,.3,8),hair,-.2+i*.2,.58,.12).rotateX(.5));
 [-1,1].forEach(q=>{head.add(mesh(new THREE.SphereGeometry(.06,10,8),M(0x1d1d1d),q*.19,.04,.54,false,false,false));
  });
 {const mo=mesh(new THREE.TorusGeometry(.06,.015,6,12,Math.PI),M(0x8a3b2e),0,-.17,.55,false,false,false);mo.rotation.z=Math.PI;head.add(mo)}
 if(o.crown){head.add(mesh(new THREE.CylinderGeometry(.3,.36,.22,6),M(0xf5b800),0,.62,0))}
 g.position.set(o.x,0,o.z);scene.add(g);
 const lb=label(o.name,{size:26});lb.position.set(0,3.35,0);g.add(lb);
 const p={g,up,o,legs,arms,head,body,tx:null,tz:null,wait:Math.random()*3,ph:Math.random()*6,mv:false,hx:o.x,hz:o.z,line:0,hy:o.dress?.8:1.0};people.push(p);return p}
const L=(s,h,c,x={})=>({skin:s,hair:h,cloth:c,...x});
const NP=[
 {name:"Marta, reception",x:13,z:13.8,...L(0xe2b48a,0x3a2a1a,0x2a6fd6,{dress:1,long:1}),still:1,chat:['Benvenuto al Museo della Storia! Ecco il tuo biglietto 🎟️: vale per tutte le sale.','Ti consiglio di partire dalla Preistoria e proseguire in ordine, come un viaggio nel tempo.']},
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
 if(hits.length){let o=hits[0].object,p=null;while(o&&!p){p=people.find(q=>q.g===o);o=o.parent}if(p){say(p);return}}
 const t=new THREE.Vector3();if(ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0,1,0),0),t)){hero.path=plan(hero.g.position.x,hero.g.position.z,Math.max(.8,Math.min(N-.8,t.x)),Math.max(.8,Math.min(N-.8,t.z)));hero.tx=null}});
renderer.domElement.addEventListener('wheel',e=>{zoom=Math.max(.55,Math.min(1.6,zoom*(e.deltaY>0?1.08:.92)));e.preventDefault()},{passive:false});
let sayT=0;function say(p){const line=p.o.chat[p.line++%p.o.chat.length]||'...';$('say').textContent=p.o.name+': '+line;$('say').style.opacity=1;sayT=5}
const CELL=.5,GN=Math.round(N/CELL),MARG=.35;
const solidAt=(x,z,m)=>solids.some(q=>Math.hypot(q.x-x,q.z-z)<q.r+m);
const okc=(i,j)=>i>=1&&j>=1&&i<GN-1&&j<GN-1&&!solidAt((i+.5)*CELL,(j+.5)*CELL,MARG);
function plan(sx,sz,tx,tz){let si=Math.floor(sx/CELL),sj=Math.floor(sz/CELL),gi=Math.floor(tx/CELL),gj=Math.floor(tz/CELL);
 if(!okc(gi,gj)){let best=null,bd=1e9;for(let r=1;r<10&&!best;r++)for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){if(Math.max(Math.abs(a),Math.abs(b))!=r)continue;const i=gi+a,j=gj+b;if(okc(i,j)&&a*a+b*b<bd){bd=a*a+b*b;best=[i,j]}}if(!best)return[];[gi,gj]=best}
 const key=(i,j)=>j*GN+i,g=new Map([[key(si,sj),0]]),from=new Map(),open=[[si,sj]],closed=new Set();let found=false,it=0;
 const h=(i,j)=>{const dx=Math.abs(i-gi),dz=Math.abs(j-gj);return Math.max(dx,dz)+.414*Math.min(dx,dz)};
 while(open.length&&it++<6000){let bi=0,bf=1e9;open.forEach((n,k)=>{const f=g.get(key(n[0],n[1]))+h(n[0],n[1]);if(f<bf){bf=f;bi=k}});const[ci,cj]=open.splice(bi,1)[0];if(ci==gi&&cj==gj){found=true;break}closed.add(key(ci,cj));
  for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){if(!a&&!b)continue;const ni=ci+a,nj=cj+b;if(!okc(ni,nj)||closed.has(key(ni,nj)))continue;if(a&&b&&(!okc(ci+a,cj)||!okc(ci,cj+b)))continue;
   const ng=g.get(key(ci,cj))+(a&&b?1.414:1);if(!g.has(key(ni,nj))||ng<g.get(key(ni,nj))){g.set(key(ni,nj),ng);from.set(key(ni,nj),[ci,cj]);if(!open.some(n=>n[0]==ni&&n[1]==nj))open.push([ni,nj])}}}
 if(!found)return[];const pts=[];let cur=[gi,gj];while(cur&&!(cur[0]==si&&cur[1]==sj)){pts.push([(cur[0]+.5)*CELL,(cur[1]+.5)*CELL]);cur=from.get(key(cur[0],cur[1]))}pts.reverse();
 const los=(a,b)=>{const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.15);for(let k=1;k<n;k++)if(solidAt(a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n,MARG-.05))return false;return true};
 const out=[];let f0=[sx,sz],idx=0;while(idx<pts.length){let far=idx;for(let k=pts.length-1;k>idx;k--)if(los(f0,pts[k])){far=k;break}out.push(pts[far]);f0=pts[far];idx=far+1}return out}
function blocked(x,z,self){return solids.some(s=>Math.hypot(s.x-x,s.z-z)<s.r)||people.some(q=>q!==self&&Math.hypot(q.g.position.x-x,q.g.position.z-z)<.7)}
function move(p,dx,dz,dt,sp){const l=Math.hypot(dx,dz);if(l<1e-4){p.mv=false;return}dx/=l;dz/=l;const s=sp*dt,pos=p.g.position;let nx=pos.x+dx*s,nz=pos.z+dz*s;nx=Math.max(.6,Math.min(N-.6,nx));nz=Math.max(.6,Math.min(N-.6,nz));
 if(!blocked(nx,nz,p)){pos.x=nx;pos.z=nz;p.mv=true}else if(!blocked(nx,pos.z,p)){pos.x=nx;p.mv=true}else if(!blocked(pos.x,nz,p)){pos.z=nz;p.mv=true}else p.mv=false;
 if(p.mv){const a=Math.atan2(dx,dz);let d=a-p.g.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));p.g.rotation.y+=d*Math.min(1,dt*12)}}
const clock=new THREE.Clock(),camPos=new THREE.Vector3(),FWD=new THREE.Vector3(-1,0,-1).normalize(),RGT=new THREE.Vector3(1,0,-1).normalize();
function frame(){const dt=Math.min(.05,clock.getDelta()),t=clock.elapsedTime;
 let ix=0,iz=0;if(keys.has('arrowup')||keys.has('w')){ix+=FWD.x;iz+=FWD.z}if(keys.has('arrowdown')||keys.has('s')){ix-=FWD.x;iz-=FWD.z}if(keys.has('arrowright')||keys.has('d')){ix+=RGT.x;iz+=RGT.z}if(keys.has('arrowleft')||keys.has('a')){ix-=RGT.x;iz-=RGT.z}
 if(ix||iz){hero.path=[];move(hero,ix,iz,dt,6)}else if(hero.path&&hero.path.length){const w=hero.path[0],dx=w[0]-hero.g.position.x,dz=w[1]-hero.g.position.z;if(Math.hypot(dx,dz)<.2)hero.path.shift();else{move(hero,dx,dz,dt,6);if(!hero.mv)hero.path=[]}}else hero.mv=false;
 people.forEach(p=>{if(!p.hero){const pos=p.g.position;
   if(Math.hypot(pos.x-hero.g.position.x,pos.z-hero.g.position.z)<2.6){p.mv=false;p.tx=null;p.wait=1.2;const a=Math.atan2(hero.g.position.x-pos.x,hero.g.position.z-pos.z);let d=a-p.g.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));p.g.rotation.y+=d*Math.min(1,dt*6)}
   else if(p.tx==null){p.mv=false;p.wait-=dt;if(p.wait<=0&&!p.o.still){const a=p.hx+(Math.random()*2-1)*3,b=p.hz+(Math.random()*2-1)*3;p.path=plan(pos.x,pos.z,a,b);if(p.path.length){p.tx=1}p.wait=2+Math.random()*4}}
   else{const w=p.path&&p.path[0];if(!w){p.tx=null}else{const dx=w[0]-pos.x,dz=w[1]-pos.z;if(Math.hypot(dx,dz)<.2){p.path.shift();if(!p.path.length)p.tx=null}else{move(p,dx,dz,dt,1.6);if(!p.mv){p.tx=null;p.path=[]}}}}}
  const w=p.mv?Math.sin(t*10+p.ph)*.7:0,near=!p.hero&&Math.hypot(p.g.position.x-hero.g.position.x,p.g.position.z-hero.g.position.z)<2.6;
  p.legs[0].rotation.x=w;p.legs[1].rotation.x=-w;
  p.arms[0].rotation.x=-w*1.1;p.arms[0].rotation.z=.12+Math.sin(t*1.5+p.ph)*.03;
  p.arms[1].rotation.x=w*1.1;p.arms[1].rotation.z=-.12-Math.sin(t*1.5+p.ph)*.03;
  if(near&&!p.mv){p.arms[1].rotation.x=0;p.arms[1].rotation.z=-2.5+Math.sin(t*9)*.35}
  p.up.position.y=p.mv?Math.abs(Math.sin(t*10+p.ph))*.1:Math.sin(t*2+p.ph)*.02;
  p.up.rotation.z=p.mv?Math.sin(t*10+p.ph)*.05:0;p.head.rotation.y=near?Math.sin(t*2)*.15:Math.sin(t*.7+p.ph)*.12});

 // camera
 const hp=hero.g.position;camPos.lerp(new THREE.Vector3(hp.x,0,hp.z),Math.min(1,dt*4));
 const k=zoom;camera.position.set(camPos.x+20*k,camPos.y+22*k,camPos.z+20*k);camera.lookAt(camPos.x,1.2,camPos.z);
 sun.position.set(camPos.x-14,26,camPos.z-8);sun.target.position.set(camPos.x,0,camPos.z);
 if(sayT>0){sayT-=dt;if(sayT<=0)$('say').style.opacity=0}
 renderer.render(scene,camera);requestAnimationFrame(frame)}
resize();camPos.set(13,0,20);frame();window.__ready=true;
