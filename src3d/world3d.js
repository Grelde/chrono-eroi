import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import GIARDINO from './giardino.js';
// Motore 3D del museo: riceve dal gioco la descrizione della stanza e lo stato (persone, eroe) e disegna.
const api={ok:false,room:null};
let fades=[],renderer,scene,camera,sun,host,glc,root,hl,pickables=[],people=new Map(),hero=null,dynObjs=[],spinners=[];
const cam={x:0,z:0,zoom:1},tmp=new THREE.Vector3();
const gm=new THREE.DataTexture(new Uint8Array([90,90,90,255,170,170,170,255,225,225,225,255,255,255,255,255]),4,1,THREE.RGBAFormat);gm.minFilter=gm.magFilter=THREE.NearestFilter;gm.needsUpdate=true;
const col=c=>{if(typeof c=='string'&&c[0]=='#'&&c.length==5)c=c.slice(0,4);return new THREE.Color(c||'#cccccc')};
const mats=new Map();
const M=(c,o={})=>{const k=c+JSON.stringify(o);if(!mats.has(k)){const m=new THREE.MeshToonMaterial({color:col(c),gradientMap:gm,...o});m.userData.keep=1;mats.set(k,m)}return mats.get(k)};
const OUTM=new THREE.MeshBasicMaterial({color:0x3a2416,side:THREE.BackSide});OUTM.userData.keep=1;OUTM.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position+normal*0.03;')};
let OLD=false;
// piante fatte con i Geometry Nodes di Blender (tools/blender/giardino.py): si decodificano una volta sola
const gnc=new Map();const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;
function gnParts(nome){if(!gnc.has(nome))gnc.set(nome,GIARDINO[nome].map(p=>{const g=new THREE.BufferGeometry();
 g.setAttribute('position',new THREE.BufferAttribute(Float32Array.from(new Int16Array(bytes(p.p)),v=>v/1000),3));
 g.setAttribute('normal',new THREE.BufferAttribute(Float32Array.from(new Int8Array(bytes(p.n)),v=>v/127),3));
 g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(g.attributes.position.count*2),2));
 g.setIndex(new THREE.BufferAttribute(new Uint16Array(bytes(p.i)),1));g.userData.keep=1;return{g,c:p.c}}));return gnc.get(nome)}
const rbc=new Map();const RB=(w,h,d,r=.08)=>{const k=[w,h,d,r].join();if(!rbc.has(k)){const g=new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/2-.001,h/2-.001,d/2-.001));g.userData.keep=1;rbc.set(k,g)}return rbc.get(k)};
function mesh(g,m,x,y,z,cast=true,rec=true,ol=OLD){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=rec;if(ol&&!m.transparent)o.add(new THREE.Mesh(g,OUTM));return o}
function tex(w,h,fn,rep){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(...rep)}return t}
const lbCache=new Map();
// pavimenti diversi per sala (stessi colori del tema, disegno diverso)
function drawFloor(x,pv,th){const G='rgba(80,60,30,.22)';x.lineWidth=2;
 if(pv==2){for(let r=0;r<8;r++){x.fillStyle=r%2?th.a:th.b;x.fillRect(0,r*16,128,16);x.strokeStyle=G;x.strokeRect(0,r*16,128,16);const o=(r%2)*48;[o,o+64].forEach(q=>{x.beginPath();x.moveTo(q%128,r*16);x.lineTo(q%128,r*16+16);x.stroke()})}}
 else if(pv==3){x.fillStyle=th.a;x.fillRect(0,0,128,128);x.fillStyle=th.b;x.beginPath();x.moveTo(64,0);x.lineTo(128,64);x.lineTo(64,128);x.lineTo(0,64);x.closePath();x.fill();x.strokeStyle=G;x.stroke();x.fillStyle=th.a;x.fillRect(56,56,16,16)}
 else if(pv==4){for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.fillStyle=(i+j)%2?th.a:th.b;x.fillRect(i*32,j*32,32,32);x.strokeStyle=G;x.strokeRect(i*32+1,j*32+1,30,30)}}
 else{x.fillStyle=th.a;x.fillRect(0,0,128,128);x.strokeStyle=G;x.lineWidth=3;x.strokeRect(0,0,128,128);x.strokeRect(0,0,64,128);x.fillStyle=th.b;[[32,32],[96,96],[32,96],[96,32]].forEach(([a,b])=>{x.beginPath();x.arc(a,b,9,0,7);x.fill()})}}
function label(text,{bg='rgba(30,25,20,.82)',fg:fgc='#fff',size=26,sc=95,dot,dn}={}){const key=text+bg+size+(dot||'')+(dn||'');let t=lbCache.get(key);
 if(!t){const c=document.createElement('canvas'),x=c.getContext('2d');x.font=`bold ${size}px system-ui,sans-serif`;const pad=dot?size+8:0,w=Math.ceil(x.measureText(text).width)+30+pad;c.width=w;c.height=size+20;
  x.font=`bold ${size}px system-ui,sans-serif`;x.fillStyle=bg;x.beginPath();x.roundRect(0,0,c.width,c.height,15);x.fill();x.fillStyle=fgc;x.textBaseline='middle';x.fillText(text,15+pad,c.height/2+1);if(dot){x.fillStyle=dot;x.beginPath();x.arc(15+size/2,c.height/2,size*.5,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=2.5;x.stroke();x.fillStyle=dot=='#eab308'?'#3a2a00':'#fff';x.font=`bold ${size*.7|0}px system-ui,sans-serif`;x.textAlign='center';x.fillText(dn,15+size/2,c.height/2+1);x.textAlign='left'}
  const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.userData.keep=1;t={tx,w:c.width,h:c.height};lbCache.set(key,t)}
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t.tx,depthTest:false,transparent:true}));s.scale.set(t.w/sc,t.h/sc,1);s.renderOrder=10;return s}
const emCache=new Map();
function emojiTex(e){if(!emCache.has(e)){const t=tex(128,128,(c,w,h)=>{c.font='96px serif';c.textAlign='center';c.textBaseline='middle';c.fillText(e,w/2,h/2+6)});t.userData.keep=1;emCache.set(e,t)}return emCache.get(e)}
function emojiSprite(e,size){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:emojiTex(e),transparent:true}));s.scale.set(size,size,1);return s}
// ---------- inizializzazione ----------
api.attach=function(h){host=h;if(renderer){host.insertBefore(glc,host.firstChild);api.ok=true;api.resize();api.room=null;return true}try{
 renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});
 api.mobile=matchMedia('(pointer:coarse)').matches||innerWidth<760;api.q=api.mobile?1:2;renderer.setPixelRatio(Math.min(devicePixelRatio||1,api.mobile?1.5:2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
 glc=renderer.domElement;glc.id='gl3d';glc.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;display:block';host.insertBefore(glc,host.firstChild);
 const w=host.clientWidth||900,hh=host.clientHeight||520;renderer.setSize(w,hh,false);
 scene=new THREE.Scene();scene.background=new THREE.Color(0x86c85a);camera=new THREE.PerspectiveCamera(28,w/hh,1,400);
 scene.add(new THREE.HemisphereLight(0xffffff,0xd7b98a,1.6));
 sun=new THREE.DirectionalLight(0xfff0d0,2.6);sun.castShadow=true;sun.shadow.mapSize.set(api.mobile?1024:2048,api.mobile?1024:2048);const sc=sun.shadow.camera;sc.left=-26;sc.right=26;sc.top=26;sc.bottom=-26;sc.near=1;sc.far=100;sun.shadow.radius=4;sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;scene.add(sun,sun.target);
 hl=new THREE.Mesh(new THREE.RingGeometry(.9,1.25,32),new THREE.MeshBasicMaterial({color:0xffe27a,transparent:true,opacity:.85,side:THREE.DoubleSide,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));hl.rotation.x=-Math.PI/2;hl.renderOrder=5;hl.visible=false;scene.add(hl);
 api.ok=true;api.glc=glc}catch(e){console.warn('3D non disponibile',e);api.ok=false}return api.ok};
api.resize=function(){if(!api.ok)return;const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()};
api.detach=function(){if(glc&&glc.parentNode)glc.parentNode.removeChild(glc);api.room=null;if(renderer){renderer.dispose()}api.ok=false};
// ---------- persone ----------
function person(look,name,lv){const o={skin:look.skin,hair:look.hair,cloth:look.c1,sec:look.c2};const g=new THREE.Group(),up=new THREE.Group();g.add(up);
 const skin=M(o.skin),cl=M(o.cloth),hair=M(o.hair),out=look.outfit;
 let body,armM=cl;
 if(out=='dress'){body=mesh(new THREE.ConeGeometry(.6,1.3,18),cl,0,.8,0,true,true,true);up.add(body);const tr=mesh(new THREE.TorusGeometry(.56,.06,6,18),M(o.sec&&o.sec.length>5?o.sec:'#f5b800'),0,.2,0);tr.rotation.x=Math.PI/2;up.add(tr);armM=skin}
 else if(out=='toga'){body=mesh(new THREE.ConeGeometry(.66,1.45,18),cl,0,.78,0,true,true,true);up.add(body);const sash=mesh(new THREE.TorusGeometry(.4,.07,6,16,Math.PI*1.2),M(o.sec),0,1.25,0);sash.rotation.set(Math.PI/2.6,0,.6);up.add(sash);armM=cl}
 else if(out=='lorica'){body=mesh(new THREE.CapsuleGeometry(.36,.5,6,14),M(o.sec||'#b8c0cc'),0,1.0,0,true,true,true);up.add(body);const sk=mesh(new THREE.CylinderGeometry(.4,.52,.34,14,1,true),M(o.cloth),0,.62,0);up.add(sk);armM=skin}
 else if(out=='kilt'){body=mesh(new THREE.CapsuleGeometry(.34,.45,6,14),skin,0,1.05,0,true,true,true);up.add(body);up.add(mesh(new THREE.CylinderGeometry(.38,.5,.4,14),cl,0,.66,0));up.add(mesh(new THREE.TorusGeometry(.38,.07,6,14),M(o.sec&&o.sec.length>5?o.sec:'#f5b800'),0,1.38,0).rotateX(Math.PI/2));armM=skin}
 else if(out=='coat'){body=mesh(new THREE.CapsuleGeometry(.36,.5,6,14),cl,0,1.0,0,true,true,true);up.add(body);
  const ct=mesh(new THREE.CylinderGeometry(.43,.55,1.15,16,1,true,Math.PI*.62,Math.PI*1.76),M('#f7f7f2',{side:THREE.DoubleSide}),0,.95,0,true,true,false);up.add(ct);
  up.add(mesh(new THREE.TorusGeometry(.36,.07,6,14),M('#f7f7f2'),0,1.42,0).rotateX(Math.PI/2));armM=M('#f7f7f2')}
 else if(out=='pelt'){body=mesh(new THREE.CapsuleGeometry(.36,.5,6,14),M('#8a5a2b'),0,1.0,0,true,true,true);up.add(body);
  for(let i=0;i<9;i++){const a=i/9*Math.PI*2;up.add(mesh(new THREE.ConeGeometry(.12,.26,5),M('#6e4320'),Math.cos(a)*.38,.58,Math.sin(a)*.38).rotateX(Math.PI))}
  [[.15,1.15,.33],[-.2,.85,.34],[.25,.75,.3],[-.1,1.3,.3]].forEach(([x,y,z])=>up.add(mesh(new THREE.SphereGeometry(.07,6,5),M('#d9b98a'),x,y,z,false,false,false)));
  const st=mesh(new THREE.TorusGeometry(.42,.06,6,14,Math.PI),M('#5a3a1a'),0,1.12,0);st.rotation.set(0,Math.PI/2,.5);up.add(st);armM=skin}
 else if(out=='uniform'){body=mesh(new THREE.CapsuleGeometry(.36,.5,6,14),M('#1f3a6b'),0,1.0,0,true,true,true);up.add(body);
  [1.2,1.0,.8].forEach(y=>up.add(mesh(new THREE.SphereGeometry(.045,6,5),M('#f5b800'),0,y,.36,false,false,false)));
  up.add(mesh(new THREE.ConeGeometry(.2,.3,8),M('#d62839'),0,1.38,.25).rotateX(Math.PI));armM=M('#1f3a6b')}
 else{body=mesh(new THREE.CapsuleGeometry(.36,.5,6,14),cl,0,1.0,0,true,true,true);up.add(body);up.add(mesh(RB(.74,.12,.5,.04),M(0x6b4a24),0,.82,0));armM=cl}
 if(look.staff){up.add(mesh(RB(.24,.3,.05,.03),M('#ffffff'),-.17,1.12,.36,false,false,false));up.add(mesh(RB(.24,.08,.06,.02),M(look.staff=='guide'?'#d62839':'#2a6fd6'),-.17,1.24,.37,false,false,false));up.add(mesh(new THREE.CylinderGeometry(.008,.008,.5,4),M('#2a6fd6'),-.1,1.42,.3,false,false,false).rotateZ(.35))}
 const legSkin=out=='pelt'?skin:(out=='coat'||out=='uniform')?M(0x2e2e3a):(out=='tunic'||out=='kilt'||out=='lorica')?skin:(out=='dress'||out=='toga'?skin:M(0x3a3550));
 const legs=[-1,1].map(q=>{const lg=new THREE.Group();lg.position.set(q*.17,.6,0);lg.add(mesh(new THREE.CylinderGeometry(.1,.11,.5,8),legSkin,0,-.27,0));lg.add(mesh(RB(.24,.14,.38,.06),M(0x5a3d2b),0,-.52,.07));g.add(lg);return lg});
 const arms=[-1,1].map(q=>{const a=new THREE.Group();a.position.set(q*.46,1.3,0);a.add(mesh(new THREE.CapsuleGeometry(.1,.38,4,8),armM,0,-.28,0));a.add(mesh(new THREE.SphereGeometry(.12,10,8),skin,0,-.58,0));up.add(a);return a});
 const head=new THREE.Group();head.position.y=1.92;up.add(head);head.add(mesh(new THREE.SphereGeometry(.56,24,18),skin,0,0,0,true,true,true));
 const st=look.style,h=look.head;
 if(h!='helmet'&&h!='nemes'){const cap=mesh(new THREE.SphereGeometry(.6,24,14,0,Math.PI*2,0,Math.PI*(st=='bald'?.2:.52)),hair,0,.06,-.03);cap.rotation.x=-.3;head.add(cap);
  if(st=='long')head.add(mesh(RB(1.05,1.0,.3,.14),hair,0,-.3,-.38));if(st=='bob')head.add(mesh(RB(1.1,.6,.4,.16),hair,0,-.1,-.3))}
 [-1,1].forEach(q=>head.add(mesh(new THREE.SphereGeometry(.06,10,8),M(0x1d1d1d),q*.19,.04,.54,false,false,false)));
 {const mo=mesh(new THREE.TorusGeometry(.06,.015,6,12,Math.PI),M(0x8a3b2e),0,-.17,.55,false,false,false);mo.rotation.z=Math.PI;head.add(mo)}
 if(h=='crown')head.add(mesh(new THREE.CylinderGeometry(.3,.36,.22,6),M('#f5b800'),0,.66,0));
 if(h=='band')head.add(mesh(new THREE.TorusGeometry(.5,.05,6,18),M('#f5b800'),0,.28,0).rotateX(Math.PI/2));
 if(h=='laurel')head.add(mesh(new THREE.TorusGeometry(.5,.07,6,18,Math.PI*1.5),M('#3f9d3a'),0,.3,0).rotateX(Math.PI/2));
 if(h=='helmet'){head.add(mesh(new THREE.SphereGeometry(.62,22,14,0,Math.PI*2,0,Math.PI*.55),M(o.sec&&o.sec.length>5?o.sec:'#b8c0cc'),0,.04,0));head.add(mesh(RB(.1,.4,.8,.04),M(o.cloth),0,.7,0))}
 if(h=='nemes'){head.add(mesh(new THREE.SphereGeometry(.62,22,14,0,Math.PI*2,0,Math.PI*.6),M('#2a6fd6'),0,.04,0));[-1,1].forEach(q=>head.add(mesh(RB(.2,.9,.3,.06),M('#2a6fd6'),q*.5,-.35,-.05)));head.add(mesh(new THREE.TorusGeometry(.56,.04,6,18),M('#f5b800'),0,.3,0).rotateX(Math.PI/2))}
 const sh=mesh(new THREE.CircleGeometry(.6,16),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.22}),0,.02,0,false,false,false);sh.rotation.x=-Math.PI/2;g.add(sh);
 const lb=label(name,lv?{size:24,dot:['#22c55e','#eab308','#ef4444'][lv[1]||0],dn:lv[0]}:{size:24});lb.position.set(0,3.5,0);g.add(lb);
 const mk=new THREE.Sprite(new THREE.SpriteMaterial({transparent:true,depthTest:false}));mk.scale.set(1.1,1.1,1);mk.position.set(0,4.35,0);mk.renderOrder=11;mk.visible=false;g.add(mk);
 [g,up,head,...legs,...arms].forEach(mergeKids);
 const p={g,up,legs,arms,head,mk,mkE:'',ph:Math.random()*6,hy:0};return p}
// unisce le mesh figlie dirette di un gruppo (con i loro contorni) per materiale: meno chiamate di disegno per persona
function mergeKids(grp){const by=new Map(),del=[],m4=new THREE.Matrix4();
 grp.children.forEach(o=>{if(!o.isMesh||o.userData.pick)return;o.updateMatrix();
  const push=(mesh,mat)=>{const k=mesh.material.uuid+(mesh.castShadow?'c':'')+(mesh.receiveShadow?'r':'');let e=by.get(k);if(!e){e={m:mesh.material,c:mesh.castShadow,r:mesh.receiveShadow,gs:[]};by.set(k,e)}
   const ge=mesh.geometry.index?mesh.geometry.toNonIndexed():mesh.geometry.clone();Object.keys(ge.attributes).forEach(a=>{if(a!='position'&&a!='normal'&&a!='uv')ge.deleteAttribute(a)});if(!ge.attributes.uv)ge.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(ge.attributes.position.count*2),2));ge.applyMatrix4(mat);e.gs.push(ge)};
  push(o,o.matrix);o.children.forEach(ch=>{if(ch.isMesh){ch.updateMatrix();push(ch,m4.multiplyMatrices(o.matrix,ch.matrix).clone())}});del.push(o)});
 if(del.length<2)return;del.forEach(o=>grp.remove(o));
 by.forEach(e=>{const ge=mergeGeometries(e.gs,false);e.gs.forEach(x=>x.dispose());if(!ge)return;const me=new THREE.Mesh(ge,e.m);me.castShadow=e.c;me.receiveShadow=e.r;grp.add(me)})}
// unisce le mesh statiche per materiale e per zona: meno chiamate di disegno
function mergeStatic(){root.updateMatrixWorld(true);const groups=new Map(),del=[],v=new THREE.Vector3();
 root.traverse(o=>{if(!o.isMesh||o.userData.pick||o.userData.dyn||(o.parent&&o.parent.userData.nomerge)||!o.material||o.material.visible===false||o.geometry.attributes.position.count>40000)return;
  v.setFromMatrixPosition(o.matrixWorld);const big=o.geometry.parameters&&(o.geometry.parameters.width>60||o.geometry.parameters.height>60);
  const k=o.material.uuid+(o.castShadow?'c':'')+(o.receiveShadow?'r':'')+(big?'B':Math.floor(v.z/18)+'_'+Math.floor(v.x/30));
  let g=groups.get(k);if(!g){g={m:o.material,c:o.castShadow,r:o.receiveShadow,gs:[]};groups.set(k,g)}
  const ge=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();
  Object.keys(ge.attributes).forEach(a=>{if(a!='position'&&a!='normal'&&a!='uv')ge.deleteAttribute(a)});
  ge.applyMatrix4(o.matrixWorld);g.gs.push(ge);del.push(o)});
 del.forEach(o=>{o.parent.remove(o);if(!o.geometry.userData.keep)o.geometry.dispose()});
 groups.forEach(g=>{if(g.gs.length==1&&0)return;const ge=mergeGeometries(g.gs,false);g.gs.forEach(x=>x.dispose());if(!ge)return;const me=new THREE.Mesh(ge,g.m);me.castShadow=g.c;me.receiveShadow=g.r;root.add(me)})}
// ---------- costruzione stanza ----------
function clearRoom(){if(root){scene.remove(root);const ms=new Set(),gs=new Set();root.traverse(o=>{if(o.geometry&&!o.geometry.userData.keep)gs.add(o.geometry);const m=o.material;if(m)(Array.isArray(m)?m:[m]).forEach(x=>{if(!x.userData.keep)ms.add(x)})});gs.forEach(g=>g.dispose());ms.forEach(m=>{if(m.map&&!m.map.userData.keep)m.map.dispose();m.dispose()})}root=new THREE.Group();scene.add(root);pickables=[];fades=[];flames.length=0;people.clear();hero=null;spinners=[];dynObjs=[]}
const L_=(o,x,y,z)=>{o.position.set(x,y,z);return o};
api.build=function(spec){if(!api.ok)return;clearRoom();api.room=spec.room;api.spec=spec;
 const {NX,NY,fam,regs,part,doors,objs,decor,themes,ext}=spec,WALL=3.4,add=o=>{root.add(o);return o},DES=fam=='egitto'||fam=='sumeri';
 const grassC=ext||!DES?'#86c85a':'#e8d49b';
 scene.background=new THREE.Color(DES?0xe6d29a:fam=='preistoria'?0x6fa152:0x86c85a);
 // terreno
 OLD=false;
 const grass=tex(512,512,(x,w,h)=>{x.fillStyle=DES?'#e8d49b':fam=='preistoria'?'#6fa152':'#86c85a';x.fillRect(0,0,w,h);for(let i=0;i<2400;i++){x.fillStyle=DES?`rgba(210,${180+Math.random()*30|0},120,.3)`:`rgba(${60+Math.random()*50|0},${150+Math.random()*50|0},${50+Math.random()*30|0},.35)`;x.fillRect(Math.random()*w,Math.random()*h,3+Math.random()*5,3+Math.random()*5)}},[70,70]);
 const gp=mesh(new THREE.PlaneGeometry(500,500),new THREE.MeshToonMaterial({map:grass,gradientMap:gm}),NX/2,-.03,NY/2,false,true);gp.rotation.x=-Math.PI/2;add(gp);
 const stone=tex(256,256,(x,w,h)=>{x.fillStyle='#d9d1bf';x.fillRect(0,0,w,h);x.strokeStyle='#bdb49f';x.lineWidth=3;for(let i=0;i<=4;i++){x.beginPath();x.moveTo(0,i*64);x.lineTo(w,i*64);x.stroke();x.beginPath();x.moveTo(i*64,0);x.lineTo(i*64,h);x.stroke()}},[(NX+10)/4,(NY+10)/4]);
 // stanze e corridoi come rettangoli; pareti di fondo alte, bordi davanti bassi (a spaccato)
 const rects=[],segs=[],curbs=[],T0=.5;
 if(!ext){if(spec.lay){const L=spec.lay;
   L.rooms.forEach(r=>{rects.push({...r,room:1});
    const opR=[],opL=[],opF=[],opX=[];L.cors.forEach(c=>{if(c.ax=='z'&&Math.abs(c.z1-r.z0)<.01&&c.x0>=r.x0&&c.x1<=r.x1)opR.push([c.x0,c.x1]);if(c.ax=='x'&&Math.abs(c.x1-r.x0)<.01&&c.z0>=r.z0&&c.z1<=r.z1)opL.push([c.z0,c.z1]);
     if(c.ax=='z'&&Math.abs(c.z0-r.z1)<.01&&c.x0>=r.x0&&c.x1<=r.x1)opF.push([c.x0,c.x1]);if(c.ax=='x'&&Math.abs(c.x0-r.x1)<.01&&c.z0>=r.z0&&c.z1<=r.z1)opX.push([c.z0,c.z1])});
    const cc=r.c||0;segs.push({axis:'z',wall:'R',line:r.z0,a:r.x0+cc,b:r.x1-cc,key:r.key,open:opR},{axis:'x',wall:'L',line:r.x0,a:r.z0+cc,b:r.z1-cc,key:r.key,open:opL});
    curbs.push({axis:'z',line:r.z1,a:r.x0+cc,b:r.x1-cc+(cc?0:T0),open:opF,key:r.key},{axis:'x',line:r.x1,a:r.z0+cc,b:r.z1-cc,open:opX,key:r.key})});
   L.cors.forEach(c=>{rects.push({...c,cor:1});if(c.ax=='z'){segs.push({axis:'x',wall:'L',line:c.x0,a:c.z0,b:c.z1,key:c.key,open:[],cor:1});curbs.push({axis:'x',line:c.x1,a:c.z0,b:c.z1,open:[],key:c.key})}
    else{segs.push({axis:'z',wall:'R',line:c.z0,a:c.x0,b:c.x1,key:c.key,open:[],cor:1});curbs.push({axis:'z',line:c.z1,a:c.x0,b:c.x1,open:[],key:c.key})}})}
  else if(spec.cross){const X=spec.cross,N=X.N,c0=X.c0,c1=X.c1,a0=X.a0,a1=X.a1;
   // museo a croce: rotonda al centro e quattro bracci; pareti alte dietro (R, L), basse davanti (F, E) con le porte delle ali
   rects.push({x0:c0,z0:c0,x1:c1,z1:c1,key:'hall',room:1,hall:1},{x0:a0,z0:0,x1:a1,z1:c0,key:'hall_n',room:1,hall:1},{x0:0,z0:a0,x1:c0,z1:a1,key:'hall_w',room:1,hall:1},{x0:c1,z0:a0,x1:N,z1:a1,key:'hall_e',room:1,hall:1},{x0:a0,z0:c1,x1:a1,z1:N,key:'hall_s',room:1,hall:1});
   const S=(axis,wall,line,a,b,key,open=[])=>segs.push({axis,wall,line,a,b,key,open});
   const C=(axis,line,a,b,key,open=[])=>{const w=axis=='z'?'F':'E',f=doors.filter(d=>d.wall==w&&Math.abs((d.line||0)-line)<.01&&d.p>a&&d.p<b);curbs.push({axis,line,a,b:b+(axis=='z'?T0:0),key,open:[...open,...f.map(d=>[d.p-1.15,d.p+1.15])],fd:f})};
   S('z','R',c0,c0,c1,'hall_n',[[a0,a1]]);S('x','L',c0,c0,c1,'hall_w',[[a0,a1]]);C('z',c1,c0,c1,'hall',[[a0,a1]]);C('x',c1,c0,c1,'hall',[[a0,a1]]);
   S('x','L',a0,0,c0,'hall_n');S('z','R',0,a0,a1,'hall_n');C('x',a1,0,c0,'hall_n');
   S('z','R',a0,0,c0,'hall_w');S('x','L',0,a0,a1,'hall_w');C('z',a1,0,c0,'hall_w');
   S('z','R',a0,c1,N,'hall_e');C('z',a1,c1,N,'hall_e');C('x',N,a0,a1,'hall_e');
   S('x','L',a0,c1,N,'hall_s');C('x',a1,c1,N,'hall_s');C('z',N,a0,a1,'hall_s')}
  else{const r0=regs[0],RW=spec.ring?spec.ring.w:0;
   if(RW){[[0,0,NX,RW],[0,NY-RW,NX,NY],[0,RW,RW,NY-RW],[NX-RW,RW,NX,NY-RW]].forEach(([x0,z0,x1,z1])=>rects.push({x0,z0,x1,z1,key:r0.key,room:1,hall:1}))}
   else rects.push({x0:0,z0:0,x1:NX,z1:NY,key:r0.key,carpet:r0.carpet,rug:r0.rug,room:1,hall:1});
   segs.push({axis:'z',wall:'R',line:0,a:0,b:NX,key:r0.key,open:[]},{axis:'x',wall:'L',line:0,a:0,b:NY,key:r0.key,open:[]});
   const fds=doors.filter(d=>d.wall=='F'),eds=doors.filter(d=>d.wall=='E');curbs.push({axis:'z',line:NY,a:0,b:NX+T0,open:fds.map(d=>[d.p-1.15,d.p+1.15]),fd:fds,key:r0.key},{axis:'x',line:NX,a:0,b:NY,open:eds.map(d=>[d.p-1.15,d.p+1.15]),fd:eds,key:r0.key})}}
 const nearRect=(x,z,m)=>rects.some(r=>x>r.x0-m&&x<r.x1+m&&z>r.z0-m&&z<r.z1+m);
 let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 OLD=true;
 const plant=(g,nome,s)=>gnParts(nome).forEach(p=>{const m=mesh(p.g,M(p.c),0,0,0);m.scale.setScalar(s);g.add(m)});
 const bush=(x,z,s)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=(x*5.7+z*2.3)%6.28;plant(g,'cespuglio',s);add(g)};
 const tree=(x,z,s=1,kind=0)=>{const g=new THREE.Group();g.position.set(x,0,z);const gr=DES?'palm':kind;
  if(gr=='palm'){g.add(mesh(new THREE.CylinderGeometry(.2*s,.3*s,3.6*s,8),M(0x9a6a3a),0,1.8*s,0));for(let i=0;i<6;i++){const l=mesh(RB(.5*s,.08,2.2*s,.04),M(0x3f9d3a),Math.sin(i)*.9*s,3.6*s,Math.cos(i)*.9*s);l.rotation.y=i;l.rotation.x=.4;g.add(l)}}
  else{plant(g,kind==1?'pino':'quercia',s);g.rotation.y=(x*7.3+z*3.1)%6.28}
  add(g)};
 const flower=(x,z)=>{const c=[0xff6fa5,0xffd23f,0xffffff,0xc77dff][rnd()*4|0];const g=new THREE.Group();g.position.set(x,0,z);g.add(mesh(new THREE.CylinderGeometry(.03,.03,.4,6),M(0x3a8a3a),0,.2,0,false,false,false));g.add(mesh(new THREE.SphereGeometry(.14,10,8),M(c),0,.45,0,false,false,false));add(g)};
 const per=(NX+NY)*2;
 if(!ext&&!spec.lay&&!DES){const hm=M(0x2f9a45);for(let i=-4;i<NX+4;i++){for(const [x,z] of [[i,-4.5],[i,NY+4.5]])add(mesh(RB(1.05,1.1,1.05,.35),hm,x+.5,.55,z+.5))}
  for(let j=-4;j<NY+4;j++){for(const [x,z] of [[-4.5,j],[NX+4.5,j]])add(mesh(RB(1.05,1.1,1.05,.35),hm,x+.5,.55,z+.5))}}
 if(spec.lay){const nt=Math.min(140,(NX+30)*(NY+30)/90|0);for(let i=0;i<nt;i++){const x=-16+rnd()*(NX+32),z=-16+rnd()*(NY+32);if(nearRect(x,z,4.5))continue;tree(x,z,.9+rnd()*.7,rnd()<.3?1:0)}
  for(let i=0;i<220;i++){const x=-10+rnd()*(NX+20),z=-10+rnd()*(NY+20);if(nearRect(x,z,2.2)||DES)continue;flower(x,z)}
  if(!DES)for(let i=0;i<60;i++){const x=-10+rnd()*(NX+20),z=-10+rnd()*(NY+20);if(nearRect(x,z,2.6))continue;bush(x,z,.8+rnd()*.6)}}
 else{const nt=Math.min(90,22+per/4|0);
 for(let i=0;i<nt;i++){const a=rnd()*Math.PI*2,r=Math.max(NX,NY)*.5+12+rnd()*30;let x=NX/2+Math.cos(a)*(r+NX*.3*Math.abs(Math.cos(a))),z=NY/2+Math.sin(a)*(r*.8+NY*.45*Math.abs(Math.sin(a)));
  if(x>-7&&x<NX+7&&z>-7&&z<NY+7)continue;if(ext&&z<2)continue;tree(x,z,.9+rnd()*.7,rnd()<.3?1:0)}
 for(let i=0;i<Math.min(160,40+per);i++){const x=-14+rnd()*(NX+28),z=-14+rnd()*(NY+28);if(x>-5.5&&x<NX+5.5&&z>-5.5&&z<NY+5.5&&!ext)continue;if(ext&&(z<8||(x>-1&&x<NX+1&&z<14)))continue;if(DES)continue;flower(x,z)}}
 OLD=false;
 // pavimento per regione
 const floorTex=new Map(),ftex=k=>{if(!floorTex.has(k)){const th=themes[k]||themes[Object.keys(themes)[0]];const pv=(String(k).match(/(\d)$/)||[0,'1'])[1]|0;floorTex.set(k,tex(128,128,(x,w,h)=>{if(pv>1&&!/hall|ext/.test(k)){drawFloor(x,pv,th);return}[[0,0],[1,1]].forEach(([a,b])=>{x.fillStyle=th.a;x.fillRect(a*64,b*64,64,64)});[[1,0],[0,1]].forEach(([a,b])=>{x.fillStyle=th.b;x.fillRect(a*64,b*64,64,64)});x.strokeStyle='rgba(80,60,30,.18)';x.lineWidth=2;x.strokeRect(0,0,128,128);x.strokeRect(64,0,64,64);x.strokeRect(0,64,64,64)}))}const t=floorTex.get(k).clone();t.needsUpdate=true;return t};
 rects.forEach(r=>{const w=r.x1-r.x0,l=r.z1-r.z0,t=ftex(r.key);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(w/2,l/2);t.offset.set((r.x0%2)/2,(r.z0%2)/2);
  const f=mesh(new THREE.PlaneGeometry(w,l),new THREE.MeshToonMaterial({map:t,gradientMap:gm}),r.x0+w/2,0,r.z0+l/2,false,true);f.rotation.x=-Math.PI/2;add(f);
  const cc=r.carpet||(r.cor?{col:fam=='roma'?'#b3222f':fam=='preistoria'?'#9a4a2a':'#2a6fd6'}:null);
  if(cc){const ax=r.cor?r.ax:(cc.ax||'z'),cw=r.cor?4.4:cc.w,cl=ax=='z'?l+(r.cor?2:0):w+2,cx=r.cor||ax=='x'?r.x0+w/2:cc.x,cz=!r.cor&&ax=='x'&&cc.z!=null?cc.z:r.z0+l/2;
   const C=(a,b,c2,mm,dx)=>add(mesh(ax=='z'?RB(a,b,c2,.03):RB(c2,b,a,.03),mm,ax=='z'?cx+dx:cx,.03,ax=='z'?cz:cz+dx,false,true));
   C(cw,.06,cl,new THREE.MeshToonMaterial({color:col(cc.col),gradientMap:gm}),0);C(.18,.07,cl,M('#e2b53c'),-cw/2+.2);C(.18,.07,cl,M('#e2b53c'),cw/2-.2)}
  if(r.room&&!r.hall&&!ext){add(mesh(RB(2.4,.05,2.4,.05),M(fam=='roma'?'#7b2d8e':fam=='egitto'?'#2a9d8f':fam=='sumeri'?'#1e40af':fam=='assiri'?'#0f766e':fam=='cina'?'#b91c1c':fam=='han'?'#1f3a5f':fam=='indo'?'#b45309':fam=='vedica'?'#c2410c':fam=='maurya'?'#1e3a8a':fam=='hindukush'?'#1d4e89':fam=='babilonesi'?'#1d4ed8':fam=='micenei'?'#be123c':fam=='fenici'?'#7e22ce':fam=='etruschi'?'#a0522d':fam=='persia'?'#8a5a12':fam=='sciti'?'#a16207':fam=='celti'?'#166534':fam=='nok'?'#9a3412':'#c2410c'),(r.x0+r.x1)/2,.03,(r.z0+r.z1)/2,false,true))}
  if(!ext){const tz=mesh(RB(w+2.4,.3,l+2.4,.1),new THREE.MeshToonMaterial({map:stone,gradientMap:gm}),r.x0+w/2,-.17,r.z0+l/2,false,true);add(tz)}});
 // anello del corridoio: tappeto rosso lungo la linea di mezzo dei quattro lati e cortile con siepe, aiuole e fontana (tutto basso, per non coprire chi cammina dietro)
 if(spec.ring&&!ext){const RW=spec.ring.w,c0=RW/2,c1=NX-RW/2,cm=new THREE.MeshToonMaterial({color:col(spec.ring.col),gradientMap:gm}),gold=M('#e2b53c');
  [[c0,c1,c0,'x'],[c0,c1,c1,'x'],[c0,c1,c0,'z'],[c0,c1,c1,'z']].forEach(([a,b,pos,ax])=>{const L=b-a+4,m=(a+b)/2,g=(w,y,ll)=>ax=='x'?RB(ll,y,w,.03):RB(w,y,ll,.03),X=ax=='x'?m:pos,Z=ax=='x'?pos:m;
   add(mesh(g(4,.06,L),cm,X,.03,Z,false,true));[-1,1].forEach(sg=>add(mesh(g(.18,.07,L),gold,ax=='x'?X:X+sg*1.8,.03,ax=='x'?Z+sg*1.8:Z,false,true)))});
  const k0=RW,k1=NX-RW,hg=M(0x2f9a45);
  for(let i=k0;i<k1;i++){[[i+.5,k0+.5],[i+.5,k1-.5],[k0+.5,i+.5],[k1-.5,i+.5]].forEach(([x,z])=>add(mesh(RB(1.05,1.0,1.05,.35),hg,x,.5,z)))}
  const cx=(k0+k1)/2;{const pm=M(0xcdbf9f);add(mesh(new THREE.CylinderGeometry(4.2,4.4,.6,28),pm,cx,.3,cx,false,true));add(mesh(new THREE.CylinderGeometry(3.6,3.6,.62,28),M(0x58b8e8),cx,.31,cx,false,false));add(mesh(new THREE.CylinderGeometry(.4,.5,1.4,12),pm,cx,.9,cx,false,true))}
  OLD=true;for(let i=0;i<260;i++){const x=k0+1.5+rnd()*(k1-k0-3),z=k0+1.5+rnd()*(k1-k0-3);if(Math.hypot(x-cx,z-cx)<5.6)continue;flower(x,z)}OLD=false}
 // sale di forma diversa: angoli tagliati (ottagonale), colonne (sala d'onore), tappeto tondo (salottino), passatoia (galleria)
 if(spec.lay&&!ext){spec.lay.rooms.forEach(r=>{const th=themes[r.key]||themes[Object.keys(themes)[0]],cx=(r.x0+r.x1)/2,cz=(r.z0+r.z1)/2;
  if(r.c){const c=r.c,tri=(pts,h,colr)=>{const sh=new THREE.Shape();pts.forEach(([x,z],i)=>i?sh.lineTo(x,-z):sh.moveTo(x,-z));const g=new THREE.ExtrudeGeometry(sh,{depth:h,bevelEnabled:false});g.rotateX(-Math.PI/2);const o=new THREE.Mesh(g,M(colr));o.castShadow=true;o.receiveShadow=true;add(o);
    const cap=new THREE.Mesh(g.clone().scale(1,.06/h,1),M('#9a7a4a'));cap.position.y=h;add(cap)};
   const e=.5;tri([[r.x0-e,r.z0-e],[r.x0+c,r.z0-e],[r.x0-e,r.z0+c]],WALL,th.wl);tri([[r.x1-c,r.z0-e],[r.x1+e,r.z0-e],[r.x1+e,r.z0+c]],WALL,th.wr);tri([[r.x0-e,r.z1-c],[r.x0+c,r.z1+e],[r.x0-e,r.z1+e]],WALL,th.wl);tri([[r.x1+e,r.z1-c],[r.x1+e,r.z1+e],[r.x1-c,r.z1+e]],.9,th.wr);
   add(mesh(new THREE.CylinderGeometry(6.2,6.2,.05,8),M('#e2b53c'),cx,.03,cz,false,true)).rotation.y=Math.PI/8;add(mesh(new THREE.CylinderGeometry(5.8,5.8,.06,8),M(th.b),cx,.035,cz,false,true)).rotation.y=Math.PI/8}
  if(r.t=='grand'){[[.33,.33],[.78,.33],[.33,.78],[.78,.78]].forEach(([u,v])=>{const x=r.x0+u*(r.x1-r.x0),z=r.z0+v*(r.z1-r.z0),pm=M('#efe6d2');
    add(mesh(RB(1.3,.35,1.3,.06),M('#cdbf9f'),x,.18,z));add(mesh(new THREE.CylinderGeometry(.42,.5,WALL-.5,16),pm,x,.35+(WALL-.5)/2,z));add(mesh(RB(1.2,.3,1.2,.06),M('#cdbf9f'),x,WALL-.0,z))})}
  if(r.t=='small'){add(mesh(new THREE.CylinderGeometry(4.6,4.6,.05,32),M('#8b2c2c'),cx,.03,cz,false,true));add(mesh(new THREE.CylinderGeometry(4.2,4.2,.06,32),M('#c9a25a'),cx,.035,cz,false,true))}
  if(r.t=='gallery'){const lx=r.x1-r.x0>r.z1-r.z0,L=(lx?r.x1-r.x0:r.z1-r.z0)-6;add(mesh(lx?RB(L,.05,2.2,.02):RB(2.2,.05,L,.02),M('#2f5d8a'),cx,.03,cz,false,true))}})}
 // croce: tappeto rosso lungo i bracci, tappeto tondo e fontana nella rotonda, giardini negli angoli, insegne dei bracci
 if(spec.cross&&!ext){const X=spec.cross,N=X.N,m=(X.a0+X.a1)/2,cm=new THREE.MeshToonMaterial({color:col(X.col),gradientMap:gm}),gold=M('#e2b53c');
  [[1,X.c0+8,'z'],[X.c1-8,N-1,'z'],[1,X.c0+8,'x'],[X.c1-8,N-1,'x']].forEach(([a,b,ax])=>{const L=b-a,mm=(a+b)/2,g=(w,y,ll)=>ax=='x'?RB(ll,y,w,.03):RB(w,y,ll,.03),Xp=ax=='x'?mm:m,Zp=ax=='x'?m:mm;
   add(mesh(g(4,.06,L),cm,Xp,.03,Zp,false,true));[-1,1].forEach(sg=>add(mesh(g(.18,.07,L),gold,ax=='x'?Xp:Xp+sg*1.8,.03,ax=='x'?Zp+sg*1.8:Zp,false,true)))});
  add(mesh(new THREE.CylinderGeometry(11,11,.05,48),M('#b3222f'),m,.03,m,false,true));add(mesh(new THREE.CylinderGeometry(10.4,10.4,.06,48),M('#e2b53c'),m,.035,m,false,true));add(mesh(new THREE.CylinderGeometry(10.1,10.1,.07,48),M('#c43a3f'),m,.04,m,false,true));
  {const pm=M(0xcdbf9f);add(mesh(new THREE.CylinderGeometry(4.2,4.4,.6,28),pm,m,.3,m,false,true));add(mesh(new THREE.CylinderGeometry(3.6,3.6,.62,28),M(0x58b8e8),m,.31,m,false,false));add(mesh(new THREE.CylinderGeometry(.4,.5,1.4,12),pm,m,.9,m,false,true));add(mesh(new THREE.CylinderGeometry(1.3,1.1,.25,20),pm,m,1.6,m,false,true))}
  OLD=true;const inC=(x,z,g)=>(x>X.c0-g&&x<X.c1+g&&z>X.c0-g&&z<X.c1+g)||(x>X.a0-g&&x<X.a1+g)||(z>X.a0-g&&z<X.a1+g);
  for(let i=0;i<70;i++){const x=-3+rnd()*(N+6),z=-3+rnd()*(N+6);if(inC(x,z,5))continue;tree(x,z,.9+rnd()*.6,rnd()<.35?1:0)}
  for(let i=0;i<260;i++){const x=rnd()*N,z=rnd()*N;if(inC(x,z,2.2))continue;flower(x,z)}
  for(let i=0;i<90;i++){const x=rnd()*N,z=rnd()*N;if(inC(x,z,2.6))continue;bush(x,z,.8+rnd()*.6)}OLD=false;
  const lab=(t,x,z)=>{const lb=label(t,{size:26,sc:60,bg:'rgba(90,55,25,.9)'});lb.position.set(x,3.9,z);add(lb)};
  const ar=id=>(X.arms.find(a=>a.id==id)||{name:''});lab(ar('e').emoji+' '+ar('e').name.toUpperCase(),X.c1+.6,m);lab(ar('s').emoji+' '+ar('s').name.toUpperCase(),m,X.c1+.6)}
 // bordi bassi davanti (a spaccato)
 const trM=M('#cdbf9f');
 const spans=(a,b,open)=>{const o=[...open].sort((u,v)=>u[0]-v[0]),out=[];let c=a;o.forEach(([p,q])=>{if(p>c)out.push([c,p]);c=Math.max(c,q)});if(b>c)out.push([c,b]);return out};
 const usedW={};const pickEm=key=>{const fpool={han:['🏯','🐎','📜','🪙','🏹','⚔️','🧵','🐫','🏮','🖌️','🔭','🌏','🐉','🏺','🎋','🍵','⭐','🌙','🧭','🛡️','🌾','📚','🪷','☸️'],indo:['🪷','🐘','☸️','🧱','🦁','🐂','🏺','🌳','🙏','📿','🪙','🔥','🐄','🐎','🌾','🦚','⭐','🌙','🏯','📜','🌊','🌿','💧','⚖️'],vedica:['🪷','🐘','☸️','🧱','🦁','🐂','🏺','🌳','🙏','📿','🪙','🔥','🐄','🐎','🌾','🦚','⭐','🌙','🏯','📜','🌊','🌿','💧','⚖️'],maurya:['🪷','🐘','☸️','🧱','🦁','🐂','🏺','🌳','🙏','📿','🪙','🔥','🐄','🐎','🌾','🦚','⭐','🌙','🏯','📜','🌊','🌿','💧','⚖️'],persia:['👑','🏹','🛣️','🔥','🐎','🪙','📜','🏛️','🦁','🐂','🌹','⚔️','🛡️','⛵','☀️','🍞','🍷','🐫','🗺️','⚖️','🦅','🌾','🏺','⭐'],nok:['🏺','🌾','🔥','⚒️','🐒','🐘','🐍','🥁','📿','🌳','🏹','👑','🔺','📜','🪙','🦁','⭐','🌙','🌿','🪨','🫘','🐆','🏞️','☀️'],celti:['🧂', '⛏️', '👑', '🏺', '🔥', '🛖', '🐂', '🌲', '⛰️', '🛡️', '⚔️', '🌿', '🌳', '💧', '🦌', '🌙', '⭐', '🐗', '🌀', '🔨'],sciti:['🐎','🏹','🥇','🦌','🐆','🌾','🛖','🥛','🧊','🏔️','⚓','🏺','🦅','🛡️','🌙','⭐'],etruschi:['🏺','⚱️','🎨','🐆','🎶','🍇','⚡','🐑','🛖','🔨','🪖','🏛️','🐺','⚔️','🛡️','🍷','🫒','🌾','🪙','📜','🔥','🐬','🌿','🐎'],fenici:['⛵','⚓','🌲','🐚','🔤','📜','🏺','👑','🌊','⭐','🧭','🐟','🌙','🐘','⚔️','🛡️','🫒','🌾','🪙','🏛️','🔥','🪵','🐬','🧵'],micenei:['🐂','🏺','🪓','🐬','👑','🌿','🐍','📜','🌸','⛵','🌋','🐟','🐒','🦁','🗡️','🛡️','🐴','🦅','🫒','🍷','🔥','⚓','⭐','🌙'],babilonesi:['⚖️','🐉','🦁','🌙','⭐','🧱','📜','👑','🐎','🪨','🏺','🌾','🔭','🌿','🐂','💧','🔏','🌟','🔥','⚕️','🐫','🏹','🛡️','🌴'],hindukush:['🏔️','🪙','🗿','👑','☸️','🐎','🐪','🏛️','🏺','🍇','🦉','🏹','⚔️','📜','🪷','🌙','⭐','🔥','🌾','🛡️','🎭','🌿','🐘','💧'],cina:['🐉','🏺','🌾','🐢','🦴','🔔','📜','🎋','🌸','🪷','🏯','☯️','🐎','🛞','🌙','☀️','⭐','🐟','🍵','🎶','⚔️','🏹','🧱','🪙'],assiri:['🦁','🐂','🏹','🐎','🏰','🌳','👑','🛡️','📜','🌙','⭐','🦅','🐪','🍇','🪙','🏺','💧','🔥','🌾','📚','🌊','🪨','⚔️','🐑'],sumeri:['🧱','🌾','🐂','🌙','⭐','🏺','🐑','🐟','🌴','🛶','🦁','🪙','🎵','🍺','🐐','🦅','🔥','🌊','🪨','🐄','🏹','💍','🛡️','📏'],preistoria:['🦴','🌋','🌿','🦕','🪨','🔥','🐚','🦣','🐾','🏔️','🦌','🐟','🌾','🏹','🎨','🪶','🐘','🦬','🐺','🌲','🍄','🐗','🪵','🌙'],roma:['🏛️','🏺','🗿','⚔️','🌿','🦅','🏟️','📜','⚖️','🔱','🛡️','🪙','🍇','🫒','🐺','⛵','🏹','🌋','🐎','🍷'],egitto:['👁️','🐍','🦅','🪲','🔺','🌊','🐊','🐈','☀️','📜','🏺','🌾','🐪','⚱️','🪶','🌙','🦁','🐄'],hall:['🖼️','🌄','🏰','🎨','📜','🌳','🗺️','⛵','🌍','🏺']}[fam]||['🖼️'];
  const u=usedW[key]||(usedW[key]=new Set(((spec.usedEm||{})[key]||[]).concat(objs.filter(o=>o.k=='wall').map(o=>o.emoji))));const e=fpool.find(x=>!u.has(x));if(e)u.add(e);return e||null};
 // pareti davanti: alte come le altre (finestre, quadri, stendardi), diventano trasparenti quando il personaggio ci passa dietro
 const FPAL=['#8aa7c7','#c79a6a','#7fae8a','#b46d6d','#a79ac7','#d9c27a'],FEM={roma:['🏛️','🏺','🗿','⚔️','🌿','🦅'],egitto:['👁️','🐍','🦅','🪲','🔺','🌊'],assiri:['🦁','🐂','🏹','🏰','🌳','📚'],cina:['🐉','🏺','📜','🔔','🎋','🏯'],han:['🏯','🐎','📜','🧭','🐫','🏮'],indo:['🧱','🐂','🏺','🌾','🐘','💧'],vedica:['☸️','🪷','🔥','🌳','📿','🦚'],maurya:['🦁','🐘','☸️','📜','🏯','🐚'],hindukush:['🏔️','🪙','🗿','👑','☸️','🐪'],babilonesi:['🦁','🐉','⚖️','🌙','⭐','🧱'],micenei:['🐂','🐬','🦁','🏺','🐴','🌸'],fenici:['⛵','🐚','🌲','🏺','🐘','🌙'],etruschi:['🏺','🐆','🍇','⚡','🎶','🐺'],persia:['👑','🏹','🔥','🦁','🌹','🐎'],celti:['🧂','🛡️','👑','🌿','⛏️','🏺'],nok:['🏺','🌾','⚒️','👑','🔺','🏹'],sciti:['🐎','🏹','🥇','🦌','🌾','🛡️'],sumeri:['🧱','🌾','🐂','🌙','⭐','🏺'],preistoria:['🦴','🌋','🌿','🦕','🪨','🔥'],hall:['🖼️','🌄','🏰','🎨','📜','🌳']};
 curbs.forEach(cb=>{const th=themes[cb.key]||themes[Object.keys(themes)[0]],Z=cb.axis=='z',mats=[];
  const fm=(c,o={})=>{const m=new THREE.MeshToonMaterial({color:col(c),gradientMap:gm,transparent:true,...o});mats.push(m);return m};
  const mt=fm(Z?th.wr:th.wl),cap=fm('#9a7a4a'),jm=fm('#e2d6b8'),wd=fm('#8a5a2b'),sill=fm('#e8d3a8'),base=fm('#6b4a24'),gl=new THREE.MeshPhysicalMaterial({color:0xcfeaff,transparent:true,opacity:.22,roughness:.05,clearcoat:1});gl.userData.base=.22;mats.push(gl);
  const grp=new THREE.Group();grp.userData.nomerge=1;
  const at=(u,off)=>Z?[u,cb.line+off]:[cb.line+off,u],box=(L,H,D)=>Z?RB(L,H,D,.04):RB(D,H,L,.04);
  const pc=(p,q,y0,y1,m,d=.5,off=.25,sh=true)=>{if(q-p<.01)return;const[x,z]=at((p+q)/2,off);const o=new THREE.Mesh(box(q-p,y1-y0,d),m);o.position.set(x,(y0+y1)/2,z);o.castShadow=sh;o.receiveShadow=true;grp.add(o)};
  const busy=p=>cb.open.some(([a,b])=>p>a-1.4&&p<b+1.4)||(cb.fd||[]).some(d=>d.per&&Math.abs(p-d.p)<3.4),wins=[];
  if(cb.b-cb.a>5)for(let p=cb.a+3.6;p<cb.b-1;p+=3.2){if(!busy(p))wins.push([p-.85,p+.85])}
  const holes=[...cb.open,...wins];
  spans(cb.a,cb.b,holes).forEach(([p,q])=>pc(p,q,0,WALL,mt));
  spans(cb.a,cb.b,cb.open).forEach(([p,q])=>{pc(p,q,WALL,WALL+.22,cap,.75);pc(p,q,0,.28,base,.62,.25,false)});
  wins.forEach(([p,q])=>{const m=(p+q)/2,Lc=q-p;pc(p,q,0,1.0,mt);pc(p,q,2.45,WALL,mt);[[Lc,.1,0,1.0],[Lc,.1,0,2.45],[.1,1.45,0,1.72],[.1,1.45,-Lc/2+.05,1.72],[.1,1.45,Lc/2-.05,1.72]].forEach(([l,h,dx,y])=>pc(m+dx-l/2,m+dx+l/2,y-h/2,y+h/2,wd,.14,.25,false));
   pc(p,q,1.3,2.2,gl,.04,.25,false);grp.children[grp.children.length-1].scale.set(1,1.6,1);pc(p-.2,q+.2,.97,1.07,sill,.35,.62,false)});
  cb.open.forEach(([p,q])=>{pc(p,q,2.9,WALL,mt);pc(p,p+.45,0,3.05,jm,.85);pc(q-.45,q,0,3.05,jm,.85);pc(p-.15,q+.15,2.8,3.1,jm,.9)});
  // decorazioni sul lato interno (si vedono quando la parete diventa trasparente)
  let i=0;const ems=FEM[fam]||FEM.hall;
  for(let g=cb.a+2;g<cb.b-1;g+=3.2,i++){if(cb.open.some(([a,b])=>g>a-1&&g<b+1)||(cb.fd||[]).some(d=>Math.abs(g-d.p)<3.2))continue;const k=(i+1)%3,[x,z]=at(g,-.06),d=new THREE.Group();d.position.set(x,0,z);d.rotation.y=Z?Math.PI:-Math.PI/2;
   const em=k==1?null:pickEm(cb.key);if(k!=1&&!em)continue;if(k!=1){d.position.y=2.0;d.add(new THREE.Mesh(RB(1.7,1.8,.12,.04),fm('#b8801f')));const cv=new THREE.Mesh(new THREE.PlaneGeometry(1.5,1.6),fm(fam=='egitto'?'#e9d9a6':fam=='preistoria'?'#d8c7a3':fam=='sumeri'?'#dcc6a0':FPAL[i%6]));cv.position.z=.07;d.add(cv);
    const e=new THREE.Sprite(new THREE.SpriteMaterial({map:emojiTex(em),transparent:true}));e.scale.set(1.2,1.2,1);e.position.z=.2;mats.push(e.material);d.add(e)}
   else if(k==1){d.position.y=2.1;const b=new THREE.Mesh(new THREE.PlaneGeometry(1,2.4),fm(['#7b2d8e','#b3222f','#2a6fd6'][i%3],{side:THREE.DoubleSide}));d.add(b);const r=new THREE.Mesh(RB(1.1,.12,.1,.03),fm('#d4a017'));r.position.y=1.2;d.add(r)}
   else{d.position.y=2.3;const sh=new THREE.Mesh(new THREE.CylinderGeometry(.55,.55,.12,20),fm('#d4a017'));sh.rotation.x=Math.PI/2;d.add(sh);const e=new THREE.Sprite(new THREE.SpriteMaterial({map:emojiTex(fam=='assiri'?'🦁':fam=='cina'?'🐉':fam=='han'?'🏯':fam=='indo'?'🧱':fam=='vedica'?'☸️':fam=='maurya'?'🦁':fam=='hindukush'?'🏔️':fam=='babilonesi'?'🐉':fam=='micenei'?'🐂':fam=='fenici'?'⛵':fam=='etruschi'?'🏺':fam=='persia'?'👑':fam=='sciti'?'🐎':fam=='celti'?'🛡️':fam=='nok'?'🏺':fam=='sumeri'?'🌙':fam=='egitto'?'☀️':fam=='preistoria'?'🦴':'🛡️'),transparent:true}));e.scale.set(.7,.7,1);e.position.z=.2;mats.push(e.material);d.add(e)}
   grp.add(d)}
  // porte sul lato davanti del corridoio del museo
  (cb.fd||[]).forEach(d=>{const mid=d.p;pc(mid-1.0,mid+1.0,0,2.7,fm(d.locked?'#7a7a80':'#4a2c14'),.14,.32,false);
   const spr=(em,s,u,y,off)=>{const e=new THREE.Sprite(new THREE.SpriteMaterial({map:emojiTex(em),transparent:true}));e.scale.set(s,s,1);const[x,z]=at(u,off);e.position.set(x,y,z);mats.push(e.material);grp.add(e)};
   if(d.per){const P=d.per;pc(mid-1.35,mid+1.35,2.95,3.35,fm(P.c),.12,-.1,false);
    [-1,1].forEach((sg,k)=>{const u=mid+sg*1.72;pc(u-.46,u+.46,.78,2.73,fm(P.c),.1,-.06,false);pc(u-.38,u+.38,.86,2.65,fm(d.locked?'#e7e2da':'#fbf3df'),.04,-.13,false);spr(P.em[k],1.0,u,2.2,-.45);spr(P.em[k+2]||P.em[k],.62,u,1.2,-.45)});
    {const lb=label(d.label,{size:30,sc:58,bg:P.bg}),[x,z]=at(mid,-.6);lb.position.set(x,4.25,z);add(lb)}
    {const lb=label(P.era,{size:20,sc:66,bg:'rgba(30,25,20,.78)'}),[x,z]=at(mid,-.6);lb.position.set(x,3.72,z);add(lb)}}
   else{const lb=label(d.label,{size:24,sc:62}),[x,z]=at(mid,-.6);lb.position.set(x,4.0,z);add(lb)}
   {const[x,z]=at(mid,-.55);add(mesh(RB(2.6,.12,1.1,.05),M('#e6dcc6'),x,.06,z))}
   const pk=new THREE.Mesh(RB(2.4,3,1.6,.01),new THREE.MeshBasicMaterial({visible:false}));const[x,z]=at(mid,-.8);pk.position.set(x,1.5,z);pk.userData.pick={kind:'door',id:d.id};add(pk);pickables.push(pk);d.gx3=x;d.gy3=z});
  mats.forEach(m=>{if(m.userData.base==null)m.userData.base=m.opacity});
  add(grp);fades.push({grp,mats,axis:cb.axis,line:cb.line,a:cb.a,b:cb.b,op:1})});
 // pareti
 const glass=new THREE.MeshPhysicalMaterial({color:0xcfeaff,transparent:true,opacity:.22,roughness:.05,clearcoat:1,depthWrite:false});
 const woodM=M('#8a5a2b'),capM=M('#e8d3a8');
 const wins=[],T=.5;
 const wallSeg=seg=>{const {axis,line,a,b}=seg,Z=axis=='z',th=themes[seg.key]||themes[Object.keys(themes)[0]],wc=Z?th.wr:th.wl;
  const at=(u,off)=>Z?[u,line+off]:[line+off,u],box=(L,H,D,r)=>Z?RB(L,H,D,r):RB(D,H,L,r);
  const ds=doors.filter(d=>d.wall==seg.wall&&Math.abs((d.line||0)-line)<.01&&d.p>a&&d.p<b),cuts=[];
  ds.forEach(d=>cuts.push({a:d.p-1.15,b:d.p+1.15,door:d}));seg.open.forEach(([p,q])=>cuts.push({a:p,b:q,open:1}));
  const busy=p=>cuts.some(c=>{const m=c.door&&c.door.per?2.4:1.4;return p>c.a-m&&p<c.b+m});
  if(!seg.cor)for(let p=a+3.6;p<b-1;p+=3.2){if(busy(p))continue;cuts.push({a:p-.85,b:p+.85,win:1})}
  cuts.sort((u,v)=>u.a-v.a);seg.cuts=cuts;
  const put=(p,q,y0,y1)=>{if(q-p<.01)return;const m=(p+q)/2,[x,z]=at(m,-T/2);add(mesh(box(q-p,y1-y0,T,.06),M(wc),x,(y0+y1)/2,z))};
  let cur=a-(seg.wall=='R'&&!seg.cor?T:0);
  cuts.forEach(c=>{put(cur,c.a,0,WALL);cur=c.b;const mid=(c.a+c.b)/2,Lc=c.b-c.a;
   if(c.win){put(c.a,c.b,0,1.0);put(c.a,c.b,2.45,WALL);const fr=(l,h,dx,y)=>{const[x,z]=at(mid+dx,-T/2);add(mesh(box(l,h,.14,.03),woodM,x,y,z))};
    {const[x,z]=at(mid,-T/2);add(mesh(Z?new THREE.BoxGeometry(Lc,1.45,.04):new THREE.BoxGeometry(.04,1.45,Lc),glass,x,1.72,z,false,false,false))}
    fr(Lc,.1,0,1.0);fr(Lc,.1,0,2.45);fr(.1,1.45,0,1.72);fr(.1,1.45,-Lc/2+.05,1.72);fr(.1,1.45,Lc/2-.05,1.72);
    {const[x,z]=at(mid,0);add(mesh(box(Lc+.4,.1,.35,.04),capM,x,1.02,z))}wins.push([axis,mid])}
   if(c.open){put(c.a,c.b,2.9,WALL);OLD=true;
    const jb=(dx)=>{const[x,z]=at(mid+dx,-T/2+.05);add(mesh(box(.45,3.05,T+.35,.06),M('#e2d6b8'),x,1.52,z))};jb(-Lc/2+.15);jb(Lc/2-.15);
    {const[x,z]=at(mid,-T/2+.05);add(mesh(box(Lc+.3,.35,T+.4,.06),M('#e2d6b8'),x,2.95,z))}OLD=false;
    if(th.title){const lb=label(th.title.replace(/^[^·]*·\s*/,''),{size:22,sc:66,bg:'rgba(90,55,25,.88)'}),[x,z]=at(mid,.3);lb.position.set(x,3.7,z);add(lb)}}
   if(c.door){const d=c.door;put(c.a,c.b,2.75,WALL);OLD=true;
    {const[x,z]=at(mid,-T/2+.1);add(mesh(box(2.0,2.7,.14,.05),M(d.locked?'#7a7a80':'#4a2c14'),x,1.35,z))}
    const fr=(l,h,dx,y)=>{const[x,z]=at(mid+dx,-T/2+.02);add(mesh(box(l,h,.28,.04),M('#e2d6b8'),x,y,z))};
    fr(.2,2.9,-1.2,1.45);fr(.2,2.9,1.2,1.45);fr(2.6,.25,0,2.85);OLD=false;
    if(d.per){const P=d.per;{const lb=label(d.label,{size:30,sc:58,bg:P.bg}),[x,z]=at(mid,.4);lb.position.set(x,4.25,z);add(lb)}
     {const lb=label(P.era,{size:20,sc:66,bg:'rgba(30,25,20,.78)'}),[x,z]=at(mid,.4);lb.position.set(x,3.72,z);add(lb)}
     {const[x,z]=at(mid,.02);add(mesh(box(2.7,.42,.12,.04),M(P.c),x,3.12,z))}
     [-1,1].forEach((sg,k)=>{const u=mid+sg*1.72;{const[x,z]=at(u,.03);add(mesh(box(.92,1.95,.1,.04),M(P.c),x,1.75,z))}{const[x,z]=at(u,.09);add(mesh(box(.76,1.79,.04,.02),M(d.locked?'#e7e2da':'#fbf3df'),x,1.75,z))}
      const e=emojiSprite(P.em[k],1.0),[x,z]=at(u,.4);e.position.set(x,2.2,z);add(e);const e2=emojiSprite(P.em[k+2]||P.em[k],.62),[x2,z2]=at(u,.4);e2.position.set(x2,1.2,z2);add(e2)})}
    else{const lb=label(d.label,{size:24,sc:62}),[x,z]=at(mid,.4);lb.position.set(x,4.0,z);add(lb)}
    {const[x,z]=at(mid,.55);add(mesh(box(2.6,.12,1.1,.05),M('#e6dcc6'),x,.06,z))}
    const pk=new THREE.Mesh(box(2.4,3,1.6,.01),new THREE.MeshBasicMaterial({visible:false}));const[x,z]=at(mid,.8);pk.position.set(x,1.5,z);pk.userData.pick={kind:'door',id:d.id};add(pk);pickables.push(pk);d.gx3=x;d.gy3=z}});
  put(cur,b,0,WALL);
  spans(a-(seg.wall=='R'&&!seg.cor?T:0),b,seg.open).forEach(([p,q])=>{const Lt=q-p;{const[x,z]=at(p+Lt/2,.1);add(mesh(box(Lt,.28,.2,.04),M('#6b4a24'),x,.14,z))}{const[x,z]=at(p+Lt/2,-T/2);add(mesh(box(Lt,.22,T+.25,.06),M('#9a7a4a'),x,WALL+.05,z))}})};
 if(ext)buildExterior(spec,add,tree,doors,pickables);else segs.forEach(wallSeg);
 if(ext){}
 // pareti basse (partizioni tra le sale)
 OLD=true;(part||[]).forEach(r=>{const [x0,x1,ya,yb]=r;const th=themes[(regs.find(q=>ya<q.y)||regs[0]).key];add(mesh(RB(x1-x0,1.7,yb-ya,.1),M(th.wr),(x0+x1)/2,.85,(ya+yb)/2));add(mesh(RB(x1-x0+.12,.16,yb-ya+.12,.06),M(th.a),(x0+x1)/2,1.75,(ya+yb)/2))});OLD=true;
 // decorazioni alle pareti
 const PAINT=['#8aa7c7','#c79a6a','#7fae8a','#b46d6d','#a79ac7','#d9c27a'],EMF={roma:['🏛️','🏺','🗿','⚔️','🌿','🦅'],egitto:['👁️','🐍','🦅','🪲','🔺','🌊'],assiri:['🦁','🐂','🏹','🏰','🌳','📚'],cina:['🐉','🏺','📜','🔔','🎋','🏯'],han:['🏯','🐎','📜','🧭','🐫','🏮'],indo:['🧱','🐂','🏺','🌾','🐘','💧'],vedica:['☸️','🪷','🔥','🌳','📿','🦚'],maurya:['🦁','🐘','☸️','📜','🏯','🐚'],hindukush:['🏔️','🪙','🗿','👑','☸️','🐪'],babilonesi:['🦁','🐉','⚖️','🌙','⭐','🧱'],micenei:['🐂','🐬','🦁','🏺','🐴','🌸'],fenici:['⛵','🐚','🌲','🏺','🐘','🌙'],etruschi:['🏺','🐆','🍇','⚡','🎶','🐺'],persia:['👑','🏹','🔥','🦁','🌹','🐎'],celti:['🧂','🛡️','👑','🌿','⛏️','🏺'],nok:['🏺','🌾','⚒️','👑','🔺','🏹'],sciti:['🐎','🏹','🥇','🦌','🌾','🛡️'],sumeri:['🧱','🌾','🐂','🌙','⭐','🏺'],preistoria:['🦴','🌋','🌿','🦕','🪨','🔥'],hall:['🖼️','🌄','🏰','🎨','📜','🌳']};
 const place=(g3,axis,pos,h,ln=0)=>{g3.position.set(axis=='z'?pos:ln+.06,h,axis=='z'?ln+.06:pos);if(axis=='x')g3.rotation.y=Math.PI/2;if(axis=='p')g3.rotation.y=0;add(g3)};
 function picture(axis,pos,emoji,bg,wo,low,po){const g=new THREE.Group();const w=low?.9:1.5,h=low?.8:1.6;OLD=false;
  g.add(mesh(RB(w+.2,h+.2,.12,.04),M('#b8801f'),0,0,0,true,true,false));g.add(mesh(new THREE.PlaneGeometry(w,h),M(bg),0,0,.07,false,true,false));
  const e=emojiSprite(emoji,Math.min(w,h)*.8);e.position.set(0,0,.2);g.add(e);OLD=true;
  if(axis=='p'){g.position.set(pos,1.2,po+.06)}else{const ln=po||0;g.position.set(axis=='z'?pos:ln+.06,2.0,axis=='z'?ln+.06:pos);if(axis=='x')g.rotation.y=Math.PI/2}
  add(g);if(wo){const pk=new THREE.Mesh(new THREE.BoxGeometry(2,2.2,1.4),new THREE.MeshBasicMaterial({visible:false}));pk.position.copy(g.position);pk.userData.pick={kind:'obj',id:wo.id};add(pk);pickables.push(pk);dynObjs.push({id:wo.id,wall:true,x:g.position.x,y:g.position.y,z:g.position.z,axis})}}
 const segObjs=seg=>objs.filter(o=>o.k=='wall'&&o.wall==seg.wall&&Math.abs((o.wl||0)-seg.line)<.01&&o.p>seg.a&&o.p<seg.b);
 if(!ext)segs.forEach(seg=>segObjs(seg).forEach(o=>picture(seg.axis,o.p,o.emoji,fam=='egitto'?'#e9d9a6':fam=='preistoria'?'#d8c7a3':fam=='sumeri'?'#dcc6a0':'#d9c27a',o,false,seg.line)));
 if(!ext)segs.forEach(seg=>{const {axis,line,a,b}=seg,Z=axis=='z';let i=0;
  for(let g=a+2;g<b-1;g+=3.2,i++){if(seg.cuts.some(c=>!c.win&&g>c.a-(c.door&&c.door.per?2.3:1)&&g<c.b+(c.door&&c.door.per?2.3:1)))continue;
   if(segObjs(seg).some(o=>Math.abs(o.p-g)<1.7))continue;const wo=null,k=(i+(Z?0:2)+(seg.cor?1:0))%3,pf=fam=='egitto'||fam=='preistoria'||fam=='sumeri';
   if(k==1){const bb=new THREE.Group();bb.add(mesh(new THREE.PlaneGeometry(1,2.4),new THREE.MeshToonMaterial({color:col(['#7b2d8e','#b3222f','#2a6fd6'][i%3]),gradientMap:gm,side:THREE.DoubleSide}),0,0,0,false,true,false));bb.add(mesh(RB(1.1,.12,.1,.03),M('#d4a017'),0,1.2,0,false,false,false));place(bb,axis,g,2.1,line)}
   else{const em=pickEm(seg.key);if(em)picture(axis,g,em,fam=='egitto'?'#e9d9a6':fam=='preistoria'?'#d8c7a3':fam=='sumeri'?'#dcc6a0':PAINT[i%6],null,false,line)}}
  // oggetti a parete che non cadono su uno slot (per sicurezza)
 });
 // oggetti a parete sulle partizioni
 objs.filter(o=>o.k=='wall'&&o.wall=='P').forEach(o=>picture('p',o.p,o.emoji,'#d9c27a',o,true,o.po));
 // arredi
 const S=[]; // solido -> gestito dal gioco
 const plantF=(x,z,s=1,tree3)=>{const g=new THREE.Group();g.position.set(x,0,z);if(tree3){g.scale.setScalar(.5*s)}else{g.add(mesh(new THREE.CylinderGeometry(.42*s,.3*s,.7*s,14),M('#c4572f'),0,.35*s,0));[[0,1.1,0,.55],[-.35,.9,.15,.4],[.38,.95,-.1,.42],[0,1.6,0,.38]].forEach(([a,b,c,r])=>g.add(mesh(new THREE.IcosahedronGeometry(r*s,1),M('#3f9d3a'),a*s,b*s,c*s)))}add(g);return g};
 const bench=(x,z)=>{const g=new THREE.Group();g.position.set(x,0,z);g.add(mesh(RB(2.2,.2,.8,.06),M('#c28a4a'),0,.55,0));g.add(mesh(RB(2.2,.7,.14,.05),M('#a9733a'),0,.95,-.36));[-.9,.9].forEach(a=>g.add(mesh(RB(.14,.55,.7,.03),M('#4a3a2a'),a,.28,0)));add(g)};
 const glassM=new THREE.MeshPhysicalMaterial({color:0xcfeaff,transparent:true,opacity:.2,roughness:.05,depthWrite:false});
 // espositori: forme diverse a seconda dell'oggetto e dell'ala, per sale meno monotone
 const WOOD={roma:'#7a4a22',egitto:'#b08a4a',sumeri:'#8a6a3a',assiri:'#5b4636',cina:'#7f1d1d',han:'#3b2a1a',indo:'#7c3a12',vedica:'#7c3a12',maurya:'#3b2a1a',hindukush:'#4a3a2a',babilonesi:'#5b4636',micenei:'#6b3a2a',fenici:'#5b3a2a',etruschi:'#6b3a22',persia:'#5a3d1a',sciti:'#6b4a1f',celti:'#4a3a22',nok:'#6b3a1a',preistoria:'#6b4a2a'}[fam]||'#7a4a22';
 const TRIM={roma:'#d4a017',egitto:'#2a9d8f',sumeri:'#1e40af',assiri:'#0f766e',cina:'#d4a017',han:'#c9a15a',indo:'#d4a017',vedica:'#d4a017',maurya:'#c9a15a',hindukush:'#1d4e89',babilonesi:'#facc15',micenei:'#be123c',fenici:'#7e22ce',etruschi:'#c2622d',persia:'#c9a15a',sciti:'#d4a017',celti:'#166534',nok:'#c2622d',preistoria:'#c9a15a'}[fam]||'#d4a017';
 const BOOKC=fam=='cina'||fam=='han'||fam=='indo'||fam=='vedica'||fam=='maurya'||fam=='hindukush'?['#c9a86a','#b7925a','#d9bf88','#a8844e']:fam=='egitto'||fam=='sumeri'?['#d8c08a','#c9a86a','#e2cfa0','#b89a62']:['#b3222f','#2a6fd6','#3f9d3a','#d4a017','#7b2d8e','#c2410c'];
 const hid=t=>{let h=7;for(const c of String(t||''))h=(h*31+c.charCodeAt(0))>>>0;return h};
 const emo=(g,e,sz,y)=>{const sp=emojiSprite(e,sz);sp.position.set(0,y,0);g.add(sp);return sp};
 const VC={};const VAR=(kind,id,emoji)=>{if(!id||emoji=='🟠')return 0;VC[kind]=(VC[kind]||0)+1;const h=hid(fam)+VC[kind]*(kind=='case'?2:1)+(hid(id)%2);if(kind=='case')return h%5;if(kind=='plinth')return fam=='preistoria'?[0,1,2,3][h%4]:h%3;return h%4};
 const pedestal=(x,z,kind,emoji,name,id)=>{const g=new THREE.Group();g.position.set(x,0,z);const v=VAR(kind,id,emoji);
  if(kind=='case'&&v==1){ // libreria a due facce
   g.add(mesh(RB(1.66,2.6,.08,.02),M(WOOD),0,1.3,0));[-1,1].forEach(q=>g.add(mesh(RB(.08,2.7,.9,.03),M(WOOD),q*.85,1.35,0)));g.add(mesh(RB(1.8,.12,.95,.04),M(WOOD),0,2.7,0));[.45,1.15,1.85].forEach((y,r)=>{[1].forEach(sd=>{let xx=-.72;let k=0;while(xx<.66){const w=.09+((hid(id)>>(k%8))&3)*.03,hh=.42+((hid(id)>>((k+3)%9))&3)*.06;g.add(mesh(RB(w,hh,.34,.02),M(BOOKC[(k+r+(sd>0?2:0))%BOOKC.length]),xx+w/2,y+hh/2+.04,sd*.24,false));xx+=w+.02;k++}})});
   [.4,1.1,1.8,2.55].forEach(y=>g.add(mesh(RB(1.6,.06,.86,.02),M(TRIM),0,y,0,false)));emo(g,emoji,1.1,3.25)}
  else if(kind=='case'&&v==2){ // bacheca bassa con piano di vetro
   g.add(mesh(RB(1.8,.18,1.3,.05),M(WOOD),0,.85,0));[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>g.add(mesh(RB(.12,.8,.12,.03),M(WOOD),a*.78,.4,b*.52,false)));
   g.add(mesh(RB(1.7,.06,1.2,.02),M('#f1d9a8'),0,.97,0,false));g.add(mesh(RB(1.7,.35,1.2,.04),glassM,0,1.15,0,false,false,false));g.add(mesh(RB(1.8,.05,1.3,.02),M(TRIM),0,1.34,0,false));emo(g,emoji,1.1,1.85)}
  else if(kind=='case'&&v==3){ // vetrina rotonda
   g.add(mesh(new THREE.CylinderGeometry(.8,.9,1.0,20),M(WOOD),0,.5,0));g.add(mesh(new THREE.CylinderGeometry(.86,.86,.1,20),M(TRIM),0,1.03,0));
   g.add(mesh(new THREE.CylinderGeometry(.74,.74,1.3,20,1,true),glassM,0,1.75,0,false,false,false));g.add(mesh(new THREE.CylinderGeometry(.8,.8,.1,20),M(WOOD),0,2.43,0,false));emo(g,emoji,1.1,1.7)}
  else if(kind=='case'&&v==4){ // mobile a cassetti con teca
   g.add(mesh(RB(1.6,1.1,1.1,.06),M(WOOD),0,.55,0));[.25,.6,.95].forEach(y=>{g.add(mesh(RB(1.42,.28,.04,.02),M(WOOD),0,y,.56,false));g.add(mesh(new THREE.SphereGeometry(.05,8,6),M(TRIM),0,y,.6,false));g.add(mesh(RB(1.42,.28,.04,.02),M(WOOD),0,y,-.56,false));g.add(mesh(new THREE.SphereGeometry(.05,8,6),M(TRIM),0,y,-.6,false))});
   g.add(mesh(RB(1.2,.9,.9,.06),glassM,0,1.55,0,false,false,false));g.add(mesh(RB(1.3,.08,1.0,.03),M(TRIM),0,2.03,0,false));emo(g,emoji,1.0,1.55)}
  else if(kind=='plinth'&&v==1){ // colonna
   g.add(mesh(RB(1.2,.2,1.2,.04),M('#cfc6b3'),0,.1,0));g.add(mesh(new THREE.CylinderGeometry(.42,.48,1.1,16),M('#e2dac8'),0,.75,0));for(let i=0;i<8;i++){const a=i/8*Math.PI*2;g.add(mesh(new THREE.CylinderGeometry(.04,.04,1.05,5),M('#cfc6b3'),Math.cos(a)*.45,.75,Math.sin(a)*.45,false))}
   g.add(mesh(RB(1.1,.2,1.1,.04),M('#cfc6b3'),0,1.4,0));emo(g,emoji,1.7,2.35)}
  else if(kind=='plinth'&&v==2){ // base a gradini
   [[1.6,0],[1.25,.3],[.9,.6]].forEach(([w,y])=>g.add(mesh(RB(w,.3,w,.05),M(y==.3?WOOD:'#d8cfbb'),0,y+.15,0)));g.add(mesh(RB(1.0,.08,1.0,.03),M(TRIM),0,.94,0,false));emo(g,emoji,1.7,1.95)}
  else if(kind=='plinth'&&v==3){ // masso
   const r=mesh(new THREE.DodecahedronGeometry(.85,0),M('#8a8174'),0,.6,0);r.scale.set(1,.8,1);g.add(r);emo(g,emoji,1.7,2.0)}
  else if(kind!='case'&&kind!='plinth'&&v==1){ // cavalletto con tavola
   [[-.4,.25],[.4,.25],[0,-.45]].forEach(([a,b])=>{const l=mesh(new THREE.CylinderGeometry(.05,.05,2.2,6),M(WOOD),a*.7,1.05,b*.7,false);l.rotation.z=-a*.18;l.rotation.x=b*.22;g.add(l)});
   const bd=mesh(RB(1.3,1.0,.08,.03),M('#f6ecd2'),0,1.55,.12,false);bd.rotation.x=-.12;g.add(bd);g.add(mesh(RB(1.4,.08,.2,.02),M(WOOD),0,1.02,.2,false));emo(g,emoji,1.2,1.6)}
  else if(kind!='case'&&kind!='plinth'&&v==2){ // stendardo
   g.add(mesh(RB(.9,.2,.9,.06),M('#5a4a38'),0,.1,0));g.add(mesh(new THREE.CylinderGeometry(.06,.06,2.6,8),M(WOOD),0,1.4,0));g.add(mesh(new THREE.CylinderGeometry(.04,.04,1.3,6),M(TRIM),0,2.6,0,false).rotateZ(Math.PI/2));
   g.add(mesh(new THREE.PlaneGeometry(1.2,1.5),new THREE.MeshToonMaterial({color:col(TRIM),gradientMap:gm,side:THREE.DoubleSide}),0,1.85,.08,false,true,false));emo(g,emoji,1.1,1.9).position.z=.2}
  else if(kind!='case'&&kind!='plinth'&&v==3){ // stele di pietra
   g.add(mesh(RB(1.4,.25,.8,.06),M('#8a8174'),0,.12,0));g.add(mesh(RB(1.1,2.0,.35,.12),M('#bdb3a2'),0,1.25,0));for(let i=0;i<5;i++)g.add(mesh(RB(.8-(i%2)*.2,.05,.37,.01),M('#8a8174'),0,.55+i*.16,0,false));emo(g,emoji,1.2,1.85).position.z=.3}
  else{
  if(kind=='case'){g.add(mesh(RB(1.5,1.0,1.5,.1),M('#7a4a22'),0,.5,0));g.add(mesh(RB(1.65,.14,1.65,.05),M('#f1d9a8'),0,1.02,0));g.add(mesh(RB(1.5,1.3,1.5,.1),glassM,0,1.8,0,false,false,false));[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>g.add(mesh(new THREE.CylinderGeometry(.04,.04,1.3,6),M('#e2d6b8'),a*.74,1.8,b*.74,false)));
   if(emoji=='🟠'){g.add(mesh(RB(.5,.12,.5,.04),M('#2b2b2b'),0,1.15,0));const am=mesh(new THREE.IcosahedronGeometry(.42,2),new THREE.MeshPhysicalMaterial({color:0xf29a12,transparent:true,opacity:.78,roughness:.15,clearcoat:1,emissive:0x5a2a00}),0,1.55,0,false,false,false);am.scale.set(1.2,.85,1);g.add(am);const bug=new THREE.Group();bug.position.set(0,1.55,0);[[0,0,.13],[0,0,-.08]].forEach(([x,y,r])=>bug.add(mesh(new THREE.SphereGeometry(.09,8,6),M('#2a1a0a'),x,y,r,false,false,false)));[-1,1].forEach(q=>{const w=mesh(new THREE.SphereGeometry(.1,8,6),M('#d8e8f0'),q*.1,.04,0,false,false,false);w.scale.set(1.2,.2,.7);bug.add(w)});g.add(bug)}
   else{const e=emojiSprite(emoji,1.1);e.position.set(0,1.7,0);g.add(e)}}
  else if(kind=='plinth'){g.add(mesh(RB(1.3,1.3,1.3,.1),M('#cfc6b3'),0,.65,0));g.add(mesh(RB(1.5,.14,1.5,.05),M('#e2dac8'),0,1.35,0));const e=emojiSprite(emoji,1.7);e.position.set(0,2.35,0);g.add(e)}
  else{g.add(mesh(RB(.9,.2,.9,.06),M('#5a4a38'),0,.1,0));g.add(mesh(new THREE.CylinderGeometry(.07,.07,1.6,8),M('#6b5a45'),0,.9,0));const e=emojiSprite(emoji,1.7);e.position.set(0,2.1,0);g.add(e)}
}
  if(id&&((kind=='case'&&(v==1||v==2||v==4))||(kind!='case'&&kind!='plinth'&&v>0))){const rr=rects.find(r=>!r.hall&&x>=r.x0&&x<=r.x1&&z>=r.z0&&z<=r.z1);if(rr){const cx=(rr.x0+rr.x1)/2,cz=(rr.z0+rr.z1)/2,ex=Math.min(x-rr.x0,rr.x1-x),ez=Math.min(z-rr.z0,rr.z1-z),CX=(rr.x1-rr.x0)*.46,CZ=(rr.z1-rr.z0)*.46;const sx=Math.sign(cx-x)||1,sz=Math.sign(cz-z)||1;let a;if(ex<CX&&ez<CZ)a=Math.atan2(sx,sz);else if(ex<=ez)a=Math.atan2(sx,0);else a=Math.atan2(0,sz);g.rotation.y=a}}
  add(g);return g};
 decor.forEach(d=>{if(['trex','mammoth','eggs','camp','hut','trilithon','colli','ship','statue','colosseo','colossus','giza','anubis','chariot','abusimbel','faro','ziggurat','lamassu'].includes(d.k)){OLD=true;setPiece(d.k,d.gx,d.gy,add);OLD=false;return}if(d.k=='plant'){if(d.emoji=='🌳'){OLD=true;tree(d.gx,d.gy,.8,0);OLD=false}else plantF(d.gx,d.gy,1)}else if(d.k=='bench')bench(d.gx,d.gy);else if(d.k=='desk'){const g=new THREE.Group();g.position.set(d.gx,0,d.gy);g.add(mesh(RB(1.4,1.15,1.5,.12),M('#a8672a'),0,.58,0));g.add(mesh(RB(1.5,.16,1.7,.07),M('#f1d9a8'),0,1.2,.03));if(d.emoji){const e=emojiSprite(d.emoji,1.1);e.position.set(0,1.9,0);g.add(e);const lb=label('RECEPTION',{bg:'#2a6fd6',size:22});lb.position.set(0,.65,1);g.add(lb)}add(g)}else pedestal(d.gx,d.gy,d.k,d.emoji,null,(d.emoji||'')+d.k+d.gx+','+d.gy)});
 // vetrine doppie: ogni tanto due espositori vicini lungo la stessa parete (non negli angoli) diventano una sola grande vetrina
 const MRG=new Map();{const fl=objs.filter(o=>o.k!='wall'&&(o.k=='case'||o.k=='plinth')&&o.emoji!='🟠');const roomOf=o=>rects.find(r=>!r.hall&&r.room&&o.gx>=r.x0&&o.gx<=r.x1&&o.gy>=r.z0&&o.gy<=r.z1);
  const info=o=>{const r=roomOf(o);if(!r)return null;const ex=Math.min(o.gx-r.x0,r.x1-o.gx),ez=Math.min(o.gy-r.z0,r.z1-o.gy),W=r.x1-r.x0,D=r.z1-r.z0;return {r,ex,ez,corner:ex<W*.46&&ez<D*.46,tight:ex<W*.3&&ez<D*.3,wallX:ex<W*.3,wallZ:ez<D*.3}};
  fl.forEach((a,i)=>{if(MRG.has(a.id))return;const ia=info(a);if(!ia||ia.tight)return;for(const b of fl.slice(i+1)){if(MRG.has(b.id))continue;const ib=info(b);if(!ib||ib.tight||ib.r!==ia.r)continue;const d=Math.hypot(a.gx-b.gx,a.gy-b.gy);if(d<3.5||d>7.5)continue;
   const alongZ=Math.abs(a.gx-b.gx)<.6&&ia.wallX,alongX=Math.abs(a.gy-b.gy)<.6&&ia.wallZ;if(!alongZ&&!alongX)continue;{const r=ia.r,mx=(a.gx+b.gx)/2,mz=(a.gy+b.gy)/2;if(alongX?Math.abs(mx-(r.x0+r.x1)/2)>(r.x1-r.x0)*.2:Math.abs(mz-(r.z0+r.z1)/2)>(r.z1-r.z0)*.2)continue}if(hid(a.id+b.id)%2)continue;
   MRG.set(a.id,{lead:1,a,b,alongX});MRG.set(b.id,{lead:0});break}})}
 const bigCase=(m)=>{const {a,b,alongX}=m,cx=(a.gx+b.gx)/2,cz=(a.gy+b.gy)/2,L=Math.hypot(a.gx-b.gx,a.gy-b.gy)+1.8,g=new THREE.Group();g.position.set(cx,0,cz);if(!alongX)g.rotation.y=Math.PI/2;
  g.add(mesh(RB(L,1.0,1.5,.08),M(WOOD),0,.5,0));g.add(mesh(RB(L+.15,.14,1.65,.05),M('#f1d9a8'),0,1.02,0));g.add(mesh(RB(L,1.3,1.5,.08),glassM,0,1.8,0,false,false,false));g.add(mesh(RB(L+.1,.1,1.6,.03),M(TRIM),0,2.48,0,false));
  [[-1,-1],[1,-1],[-1,1],[1,1],[0,-1],[0,1]].forEach(([q,w])=>g.add(mesh(new THREE.CylinderGeometry(.04,.04,1.3,6),M('#e2d6b8'),q*(L/2-.03),1.8,w*.74,false)));add(g)};
 objs.filter(o=>o.k!='wall').forEach(o=>{const mg=MRG.get(o.id);let g;if(mg){if(mg.lead)bigCase(mg);g=new THREE.Group();g.position.set(o.gx,0,o.gy);const sp=emojiSprite(o.emoji,1.1);sp.position.set(0,1.7,0);g.add(sp);add(g)}else g=pedestal(o.gx,o.gy,o.k,o.emoji,o.name,o.id);const pk=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.1,3,10),new THREE.MeshBasicMaterial({visible:false}));pk.position.set(o.gx,1.5,o.gy);pk.userData.pick={kind:'obj',id:o.id};add(pk);pickables.push(pk);dynObjs.push({id:o.id,x:o.gx,y:0,z:o.gy})});
 // cartelli degli allestimenti: leggio con titolo, si può leggere avvicinandosi
 (spec.signs||[]).forEach(o=>{const g=new THREE.Group();g.position.set(o.gx,0,o.gy);OLD=true;g.add(mesh(new THREE.CylinderGeometry(.08,.1,1.1,8),M('#5a3d24'),0,.55,0));g.add(mesh(RB(.6,.08,.4,.03),M('#5a3d24'),0,.04,0));
  const bd=mesh(RB(1.1,.75,.08,.03),M('#6b4a24'),0,1.25,0);bd.rotation.x=-.6;g.add(bd);OLD=false;
  const pt=new THREE.Mesh(new THREE.PlaneGeometry(.95,.6),new THREE.MeshBasicMaterial({map:tex(256,160,(c,w,h)=>{c.fillStyle='#f6ecd2';c.fillRect(0,0,w,h);c.fillStyle='#5a3d24';c.font='bold 30px Georgia,serif';c.textAlign='center';c.fillText(o.name,w/2,52,w-16);c.fillStyle='#8a6a4a';for(let i=0;i<4;i++)c.fillRect(30,78+i*18,w-60-(i==3?70:0),6)})}));
  pt.position.set(0,1.25+.03,.05);pt.rotation.x=-.6;pt.translateZ(.05);g.add(pt);
  const pk=new THREE.Mesh(new THREE.CylinderGeometry(.8,.8,2,8),new THREE.MeshBasicMaterial({visible:false}));pk.position.y=1;pk.userData.pick={kind:'sign',id:o.id};g.add(pk);pickables.push(pk);
  add(g);dynObjs.push({id:o.id,x:o.gx,y:0,z:o.gy})});
 OLD=false;mergeStatic();
 // persone: create al primo frame
 spec.npcs.forEach(n=>{const p=person(n.look,n.name,n.lv?[n.lv,n.tier]:null);add(p.g);p.id=n.id;p.hy=n.hy||0;people.set(n.id,p);const pk=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,3.2,8),new THREE.MeshBasicMaterial({visible:false}));pk.position.y=1.6;pk.userData.pick={kind:'npc',id:n.id};p.g.add(pk);pickables.push(pk)});
 hero=person(spec.hero.look,spec.hero.name);add(hero.g);hero.id='hero';
 api.cam=cam;snapCam=true};
let snapCam=true;
// ---------- grandi allestimenti (Preistoria) ----------
function setPiece(kind,x,z,add){const g=new THREE.Group();g.position.set(x,0,z);const bone=M(0xf6eed8),plat=()=>{g.add(mesh(RB(3.6,.4,8.4,.12),M(0x8a6a3a),0,.2,0));g.add(mesh(RB(3.0,.1,7.8,.05),M(0xa9854d),0,.45,0))};
 const B=(r,px,py,pz,sx=1,sy=1,sz=1)=>{const m=mesh(new THREE.SphereGeometry(r,12,9),bone,px,py,pz);m.scale.set(sx,sy,sz);g.add(m);return m};
 const sign=(t,y)=>{const lb=label(t,{bg:'rgba(180,70,20,.9)',size:26});lb.position.set(0,y,0);g.add(lb)};
 if(kind=='trex'){plat();const s=new THREE.Group();s.rotation.y=-Math.PI/2;g.add(s);const b=(r,px,py,pz)=>{const m=mesh(new THREE.SphereGeometry(r,12,9),bone,px,py,pz);s.add(m)};
  for(let i=0;i<14;i++)b(.2-i*.004,-3.2+i*.42,2.7+Math.sin(i*.35)*.25-(i>9?(i-9)*.12:0),0);
  for(let i=0;i<8;i++){const r=Math.sin(i/7*Math.PI)*.95+.4,rb=mesh(new THREE.TorusGeometry(r,.07,6,14,Math.PI),bone,-1.4+i*.42,2.7,0);rb.rotation.z=Math.PI;rb.rotation.y=Math.PI/2;rb.scale.set(1,1,.7);s.add(rb)}
  for(let i=0;i<10;i++)b(.2-i*.014,-3.5-i*.36,2.6-i*.18,0);for(let i=0;i<8;i++)b(.22-i*.012,1.5+i*.28,2.7+i*.22,0);
  s.add(mesh(RB(1.3,.62,.7,.18),bone,4.1,5.1,0));s.add(mesh(RB(1.1,.2,.6,.06),bone,4.2,4.72,0));for(let i=0;i<6;i++)s.add(mesh(new THREE.ConeGeometry(.06,.16,6),M(0xffffff),3.75+i*.18,4.78,.22).rotateX(Math.PI));
  [.7,-.7].forEach(zz=>{s.add(mesh(new THREE.CapsuleGeometry(.22,1.3,6,10),bone,0,1.3,zz).rotateZ(.25));s.add(mesh(new THREE.CapsuleGeometry(.16,.9,6,10),bone,-.5,.9,zz).rotateZ(-.4));s.add(mesh(RB(.9,.14,.4,.05),bone,.1,.55,zz))});
  [.35,-.35].forEach(zz=>s.add(mesh(new THREE.CapsuleGeometry(.06,.35,4,6),bone,2.3,3.2,zz).rotateZ(-.9)));sign('🦖 Tirannosauro',6.6)}
 else if(kind=='mammoth'){plat();const s=new THREE.Group();s.rotation.y=-Math.PI/2;g.add(s);const b=(r,px,py,pz,sx=1,sy=1,sz=1)=>{const m=mesh(new THREE.SphereGeometry(r,12,9),bone,px,py,pz);m.scale.set(sx,sy,sz);s.add(m)};
  for(let i=0;i<12;i++)b(.22,-2.4+i*.42,3.6+Math.sin(i/11*Math.PI)*.5,0);
  for(let i=0;i<8;i++){const r=1.0+Math.sin(i/7*Math.PI)*.3,rb=mesh(new THREE.TorusGeometry(r,.08,6,14,Math.PI),bone,-1.5+i*.42,3.7,0);rb.rotation.z=Math.PI;rb.rotation.y=Math.PI/2;rb.scale.set(1,1,.8);s.add(rb)}
  [[-2,.8],[-2,-.8],[2,.8],[2,-.8]].forEach(([px,pz])=>{s.add(mesh(new THREE.CapsuleGeometry(.24,2.4,6,10),bone,px,1.75,pz))});
  s.add(mesh(new THREE.SphereGeometry(.8,14,10),bone,3.1,4.0,0));b(.4,3.6,3.2,0,1,1.5,1);
  [.45,-.45].forEach(zz=>{const t=mesh(new THREE.TorusGeometry(1.1,.12,8,16,Math.PI*1.1),M(0xfff8e8),4.2,2.6,zz);t.rotation.z=-1.1;s.add(t)});sign('🦣 Mammut lanoso',6.6)}
 else if(kind=='eggs'){g.add(mesh(new THREE.CylinderGeometry(1.7,1.9,.5,18),M(0x9a7a4a),0,.25,0));g.add(mesh(new THREE.TorusGeometry(1.5,.32,8,20),M(0xc9a15a),0,.55,0).rotateX(Math.PI/2));
  [[0,0,1.1],[.75,.35,.95],[-.7,.4,.95],[.15,-.8,.95]].forEach(([px,pz,s])=>{const e=mesh(new THREE.SphereGeometry(.55*s,16,12),M(0xefe3c8),px,.5+.75*s,pz);e.scale.set(1,1.35,1);g.add(e)});
  for(let i=0;i<6;i++){const sp=mesh(new THREE.SphereGeometry(.07,6,5),M(0x8a6a4a),Math.sin(i)*.4,1.6+Math.cos(i*2)*.4,.5);g.add(sp)}sign('🥚 Uova di dinosauro',3.6)}
 else if(kind=='camp'){g.add(mesh(new THREE.CylinderGeometry(2.6,2.6,.08,24),M(0x9b8466),0,.04,0));
  for(let i=0;i<10;i++){const a=i/10*Math.PI*2;g.add(mesh(new THREE.DodecahedronGeometry(.28),M(0x7d7468),Math.cos(a)*1.1,.2,Math.sin(a)*1.1))}
  [0,1.2,2.4].forEach(a=>{const l=mesh(new THREE.CylinderGeometry(.12,.12,1.4,8),M(0x6b4423),0,.3,0);l.rotation.z=Math.PI/2;l.rotation.y=a;g.add(l)});
  const f1=mesh(new THREE.ConeGeometry(.5,1.2,10),new THREE.MeshBasicMaterial({color:0xff8a1f}),0,.9,0,false,false,false),f2=mesh(new THREE.ConeGeometry(.3,.8,10),new THREE.MeshBasicMaterial({color:0xffe066}),0,.8,0,false,false,false);f1.userData.dyn=f2.userData.dyn=1;g.add(f1,f2);flames.push(f1,f2);
  [[-1.9,1.4],[1.9,-1.2]].forEach(([px,pz])=>g.add(mesh(RB(1.2,.35,.6,.12),M(0x8a6a3a),px,.18,pz)));
  sign('🔥 Il fuoco dei primi uomini',3.6)}
 else if(kind=='hut'){g.add(mesh(new THREE.CylinderGeometry(2.4,2.5,1.8,20),M(0xb08a5a),0,.9,0));g.add(mesh(new THREE.ConeGeometry(3.0,2.2,20),M(0xd8b45a),0,2.9,0));
  g.add(mesh(RB(1.0,1.5,.3,.1),M(0x3a2414),0,.75,2.35));for(let i=0;i<12;i++){const a=i/12*Math.PI*2;g.add(mesh(new THREE.CylinderGeometry(.08,.1,1.9,6),M(0x6b4423),Math.cos(a)*2.45,.95,Math.sin(a)*2.45))}
  for(let i=0;i<8;i++)g.add(mesh(new THREE.CylinderGeometry(.03,.03,.9,4),M(0xd9b24a),2.9+Math.sin(i)*.4,.45,-1.5+i*.4));sign('🛖 Capanna del villaggio',5.2)}
 else if(kind=='trilithon'){const st=M(0x9a958c);[-1.8,1.8].forEach(px=>g.add(mesh(RB(1.2,3.6,1.2,.15),st,px,1.8,0)));g.add(mesh(RB(5.0,.9,1.3,.15),st,0,4.05,0));
  g.add(mesh(RB(.9,2.6,.9,.2),st,3.3,1.3,-.6));g.add(mesh(RB(6.6,.15,2.4,.05),M(0x8bb070),0,.07,0,false,true));sign('🗿 Menhir e megaliti',5.4)}
 else if(kind=='colli'){// plastico della Roma dei re: Tevere, sette colli, mura serviane, tempio di Giove sul Campidoglio
  g.add(mesh(new THREE.CylinderGeometry(3.3,3.5,.7,32),M(0x8a6a3a),0,.35,0));g.add(mesh(new THREE.CylinderGeometry(3.15,3.15,.12,32),M(0x9fbf74),0,.76,0));
  {const cv=new THREE.CatmullRomCurve3([[-2.0,-2.4],[-2.75,-1.2],[-2.45,0],[-2.8,1.1],[-2.1,2.3]].map(([a,c])=>new THREE.Vector3(a,0,c)));const riv=new THREE.Mesh(new THREE.TubeGeometry(cv,24,.28,6),M(0x4f9fd9));riv.position.y=.82;riv.scale.y=.25;g.add(riv);g.add((o=>{o.scale.set(1.6,.4,.8);return o})(mesh(new THREE.SphereGeometry(.22,8,6),M(0x9fbf74),-2.5,.85,.2)))}
  [[-1.4,-1.2,.8],[-.2,-1.9,.7],[1.2,-1.6,.75],[1.8,-.2,.7],[1.2,1.4,.8],[-.3,1.5,.7],[-1.6,.4,.85]].forEach(([hx,hz,r],i)=>{const h=mesh(new THREE.SphereGeometry(r,14,10),M(i%2?0x7fa35a:0x8cb066),hx,.8,hz);h.scale.set(1,.55,1);g.add(h)});
  for(let i=0;i<28;i++){const a=i/28*Math.PI*2;g.add(mesh(RB(.5,.32,.18,.03),M(0xd9cbb0),Math.cos(a)*2.85,1.0,Math.sin(a)*2.85).rotateY(-a+Math.PI/2))}
  {const t=new THREE.Group();t.position.set(-1.6,1.25,.4);t.add(mesh(RB(.7,.12,.5,.03),M(0xf1e6cc),0,0,0));for(let i=0;i<4;i++)t.add(mesh(new THREE.CylinderGeometry(.04,.04,.35,6),M(0xf1e6cc),-.27+i*.18,.22,.2));t.add(mesh(new THREE.ConeGeometry(.5,.22,4),M(0xb5502e),0,.5,0).rotateY(Math.PI/4));g.add(t)}
  sign('🏛️ Plastico dei sette colli',3.4)}
 else if(kind=='ship'){// quinquereme con il corvo
  const w=M(0x7a4a22),w2=M(0x5a3415);g.add(mesh(RB(2.4,.4,6.6,.1),M(0x6b5a44),0,.2,0));
  const hull=mesh(RB(1.6,1.0,5.6,.4),w,0,1.0,0);g.add(hull);g.add(mesh(new THREE.ConeGeometry(.55,1.3,4),M(0xb8a24a),0,.75,3.35).rotateX(Math.PI/2));
  g.add(mesh(RB(1.3,.12,5.0,.04),M(0xc49a5c),0,1.55,0));for(let i=0;i<9;i++)[-1,1].forEach(q=>g.add(mesh(new THREE.CylinderGeometry(.03,.03,1.4,4),w2,q*1.15,1.05,-2+i*.5).rotateZ(q*.9)));
  g.add(mesh(new THREE.CylinderGeometry(.07,.07,3.0,6),w2,0,3.0,-.4));g.add(mesh(RB(2.2,1.5,.05,.02),M(0xe9dcc0),0,3.4,-.35));
  {const c=mesh(RB(.4,.06,1.6,.02),w2,0,2.2,2.2);c.rotation.x=-.6;g.add(c)}
  sign('⛵ Quinquereme con il corvo',4.8)}
 else if(kind=='statue'){// statua in toga
  g.add(mesh(RB(1.6,1.4,1.6,.08),M(0xe8dfcc),0,.7,0));g.add(mesh(RB(1.8,.16,1.8,.05),M(0xd5cab2),0,1.45,0));const mb=M(0xf3efe6);
  g.add(mesh(new THREE.CylinderGeometry(.35,.55,1.7,12),mb,0,2.4,0));g.add(mesh(new THREE.SphereGeometry(.42,12,10),mb,0,3.35,0));g.add(mesh(new THREE.SphereGeometry(.24,10,8),mb,0,3.95,0));
  {const ar=mesh(new THREE.CylinderGeometry(.09,.09,.8,6),mb,.42,3.35,.25);ar.rotation.x=-1.1;ar.rotation.z=-.3;g.add(ar)}
  {const sh=mesh(new THREE.TorusGeometry(.42,.08,6,14,Math.PI),mb,0,3.1,0);sh.rotation.z=.6;g.add(sh)}
  sign('🗣️ Statua di un oratore',5.0)}
 else if(kind=='colosseo'){// plastico del Colosseo
  g.add(mesh(new THREE.CylinderGeometry(3.0,3.2,.6,32),M(0x8a6a3a),0,.3,0));const tr=M(0xe6d3a8),dk=M(0x9a8462);
  for(let k=0;k<3;k++){const ring=mesh(new THREE.CylinderGeometry(2.5,2.5,.55,40,1,true),tr,0,.9+k*.55,0);ring.scale.set(1,1,.82);ring.material.side=THREE.DoubleSide;g.add(ring);
   for(let i=0;i<20;i++){const a=i/20*Math.PI*2;const ar=mesh(RB(.22,.32,.05,.05),dk,Math.cos(a)*2.52,.88+k*.55,Math.sin(a)*2.52*.82);ar.rotation.y=-a+Math.PI/2;g.add(ar)}}
  g.add((o=>{o.scale.set(1,1,.7);return o})(mesh(new THREE.CylinderGeometry(1.4,1.4,.05,28),M(0xd9c08a),0,.65,0)));
  sign('🏟️ Plastico del Colosseo',3.6)}
 else if(kind=='colossus'){// testa e mano della statua colossale di Costantino
  const mb=M(0xf0ebdf);g.add(mesh(RB(2.4,.9,2.4,.1),M(0xd5cab2),-1.2,.45,0));g.add(mesh(RB(1.8,.7,1.8,.1),M(0xd5cab2),1.7,.35,.4));
  const hd=mesh(new THREE.SphereGeometry(1.05,16,12),mb,-1.2,2.0,0);hd.scale.set(.85,1.15,.9);g.add(hd);
  g.add(mesh(new THREE.SphereGeometry(1.0,16,10,0,Math.PI*2,0,Math.PI*.45),M(0xe0d8c6),-1.2,2.35,-.05));
  [-.35,.35].forEach(q=>g.add(mesh(new THREE.SphereGeometry(.14,8,6),M(0x3a3a3a),-1.2+q,2.2,.85)));g.add(mesh(RB(.18,.4,.2,.05),mb,-1.2,1.9,.95));
  {const p=new THREE.Group();p.position.set(1.7,.7,.4);p.add(mesh(RB(.9,.5,1.0,.15),mb,0,.25,0));for(let i=0;i<4;i++)p.add(mesh(new THREE.CylinderGeometry(.11,.11,i==1?1.4:.9,8),mb,-.33+i*.22,i==1?1.1:.7,.3));g.add(p)}
  sign('🗿 Il colosso di Costantino',4.2)}
 else if(kind=='lamassu'){// toro alato assiro (lamassu) su un basamento, come alle porte di Khorsabad
  g.add(mesh(RB(5.6,.4,3.2,.15),M(0x8a6a3a),0,.2,0));g.add(mesh(RB(5.2,.1,2.8,.05),M(0xcfc6b0),0,.45,0));const st=M(0xd9cdb2),dk=M(0xb9aa88),bd=M(0x5a4a34);
  g.add(mesh(RB(3.4,1.5,1.2,.25),st,-.1,2.0,0));// corpo
  [[-1.3,.5],[-1.3,-.5],[1.2,.5],[1.2,-.5],[1.75,.2]].forEach(([x,z])=>g.add(mesh(RB(.42,1.3,.42,.08),st,x,1.0,z)));// cinque zampe
  g.add(mesh(RB(1.0,1.3,1.0,.2),st,1.8,3.0,0));// testa
  g.add(mesh(RB(.75,.9,.9,.12),bd,2.2,2.55,0));// barba
  g.add(mesh(new THREE.CylinderGeometry(.55,.6,.65,14),dk,1.8,3.95,0));g.add(mesh(new THREE.CylinderGeometry(.6,.6,.1,14),M(0xd4a017),1.8,4.3,0));// tiara con corna
  [-.45,.45].forEach(z=>{const w=mesh(RB(2.6,1.4,.12,.05),dk,-.6,3.25,z*1.25);w.rotation.z=.32;g.add(w);for(let i=0;i<4;i++){const f=mesh(RB(2.3-i*.35,.12,.14,.02),M(0x9c8c6c),-.6-i*.06,2.75+i*.32,z*1.3);f.rotation.z=.32;g.add(f)}});// ali piumate
  g.add(mesh(RB(.6,.25,.25,.05),bd,-1.95,1.85,0));// coda
  sign('🐂 Il toro alato (lamassu)',5.0)}
 else if(kind=='ziggurat'){// plastico della ziggurat di Ur: tre terrazze di mattoni, scale e tempietto in cima
  g.add(mesh(RB(6.2,.4,6.2,.15),M(0x8a6a3a),0,.2,0));g.add(mesh(RB(5.8,.1,5.8,.05),M(0xd8c28a),0,.45,0));const br=M(0xc9a26a),br2=M(0xb48a55),bl=M(0x2f5fa8);
  g.add(mesh(RB(4.6,.9,3.8,.08),br,0,.95,.2));g.add(mesh(RB(3.2,.7,2.6,.08),br2,0,1.75,0));g.add(mesh(RB(2.0,.6,1.6,.08),br,0,2.4,-.15));g.add(mesh(RB(1.0,.55,.8,.06),bl,0,2.95,-.2));
  g.add(mesh(RB(.6,.12,1.8,.03),M(0x9a7640),0,1.4,2.05).rotateX(-.55));[-1.6,1.6].forEach(q=>g.add(mesh(RB(.45,.12,1.4,.03),M(0x9a7640),q,1.25,2.0).rotateX(-.6)));
  for(let i=0;i<7;i++)g.add(mesh(RB(.08,.85,.06,.02),M(0x8a6a3a),-2.0+i*.66,.95,2.12));
  sign('🧱 La ziggurat di Ur',3.6)}
 else if(kind=='giza'){// plastico delle piramidi di Giza con la Sfinge
  g.add(mesh(RB(6.2,.4,6.2,.15),M(0x8a6a3a),0,.2,0));g.add(mesh(RB(5.8,.1,5.8,.05),M(0xe7c98a),0,.45,0));const st=M(0xe0bf7a),sh=M(0xc9a35c);
  [[-1.2,-1.1,1.55,2.5,st],[1.0,.2,1.4,2.3,sh],[2.0,1.9,.75,1.2,st]].forEach(([px,pz,r,h,m])=>{const p=mesh(new THREE.ConeGeometry(r,h,4),m,px,.5+h/2,pz);p.rotation.y=Math.PI/4;g.add(p)});
  {const sp=new THREE.Group();sp.position.set(-1.6,.5,1.9);sp.add(mesh(RB(.5,.35,1.3,.12),st,0,.2,0));sp.add(mesh(RB(.42,.5,.42,.1),st,0,.55,-.55));sp.add(mesh(RB(.6,.32,.12,.04),M(0x3d6fb0),0,.68,-.5));g.add(sp)}
  sign('🔺 Le piramidi di Giza',3.6)}
 else if(kind=='anubis'){// Anubi accucciato sul suo scrigno, come nella tomba di Tutankhamon
  const gold=M(0xd4a017),blk=M(0x1c1c1c);g.add(mesh(RB(2.0,1.2,3.0,.06),gold,0,.6,0));g.add(mesh(RB(2.1,.12,3.1,.04),M(0x3a2a10),0,1.25,0));
  for(let i=0;i<5;i++)g.add(mesh(RB(2.02,.08,.12,.02),M(0x2a7a8c),0,.6,-1.2+i*.6));
  const b=mesh(new THREE.SphereGeometry(.55,14,10),blk,0,1.75,.25);b.scale.set(.75,.75,1.5);g.add(b);
  g.add(mesh(new THREE.CylinderGeometry(.18,.22,.7,8),blk,0,2.15,-.45));const hd=mesh(new THREE.SphereGeometry(.26,12,9),blk,0,2.55,-.55);g.add(hd);
  {const sn=mesh(new THREE.ConeGeometry(.12,.45,8),blk,0,2.5,-.85);sn.rotation.x=-Math.PI/2;g.add(sn)}
  [-.12,.12].forEach(q=>g.add(mesh(new THREE.ConeGeometry(.08,.35,6),blk,q,2.88,-.5)));[-.25,.25].forEach(q=>g.add(mesh(RB(.14,.12,.7,.04),blk,q,1.42,-.5)));
  g.add(mesh(new THREE.TorusGeometry(.2,.04,6,12),gold,0,2.2,-.5).rotateX(Math.PI/2));
  sign('🐕 Anubi, guardiano delle tombe',3.6)}
 else if(kind=='chariot'){// carro da guerra del Nuovo Regno
  g.add(mesh(RB(4.4,.3,3.0,.1),M(0x8a6a3a),0,.15,0));const w=M(0x8b5a2b),gd=M(0xd4a017);
  [-.75,.75].forEach(q=>{const wh=mesh(new THREE.TorusGeometry(.6,.07,8,18),w,.4,.9,q);g.add(wh);for(let i=0;i<6;i++){const sp=mesh(new THREE.CylinderGeometry(.03,.03,1.2,4),w,.4,.9,q);sp.rotation.z=i*Math.PI/6;g.add(sp)}});
  g.add(mesh(new THREE.CylinderGeometry(.05,.05,1.7,6),w,.4,.9,0).rotateX(Math.PI/2));g.add(mesh(RB(.9,.12,1.2,.03),w,.4,1.0,0));
  g.add(mesh(RB(.1,.7,1.2,.03),gd,.0,1.4,0));[-.58,.58].forEach(q=>g.add(mesh(RB(.8,.6,.06,.02),gd,.4,1.35,q)));
  {const pl=mesh(new THREE.CylinderGeometry(.05,.05,2.4,6),w,-1.1,1.0,0);pl.rotation.z=Math.PI/2-.12;g.add(pl)}g.add(mesh(RB(.1,.1,1.6,.03),w,-2.2,1.15,0));
  g.add(mesh(new THREE.CylinderGeometry(.03,.03,1.4,4),w,.75,1.9,.4).rotateZ(.3));
  sign('🏹 Carro da guerra egizio',3.0)}
 else if(kind=='abusimbel'){// statua seduta di Ramses II, come ad Abu Simbel
  const st=M(0xd9b27a),dk=M(0xb98f55);g.add(mesh(RB(3.0,.5,2.6,.1),dk,0,.25,0));g.add(mesh(RB(2.2,2.0,1.4,.08),st,0,1.5,.5));
  g.add(mesh(RB(1.5,.9,1.2,.08),st,0,1.0,-.55));[-.35,.35].forEach(q=>g.add(mesh(RB(.4,1.0,.4,.06),st,q,.95,-1.05)));
  g.add(mesh(new THREE.CylinderGeometry(.55,.7,1.5,12),st,0,2.9,.25));g.add(mesh(new THREE.SphereGeometry(.42,14,10),st,0,3.95,.2));
  {const nm=mesh(new THREE.ConeGeometry(.62,.9,4),M(0x3d6fb0),0,4.05,.3);nm.rotation.y=Math.PI/4;nm.scale.set(1,1,.7);g.add(nm)}
  g.add(mesh(RB(.5,.42,.1,.03),M(0xe0bf7a),0,3.9,-.2));g.add(mesh(RB(.18,.55,.12,.03),dk,0,3.45,-.15));
  [-.62,.62].forEach(q=>g.add(mesh(RB(.3,.25,1.0,.05),st,q,2.25,-.2)));
  sign('👑 Ramses II ad Abu Simbel',5.2)}
 else if(kind=='faro'){// il Faro di Alessandria
  const st=M(0xf0e6d0),dk=M(0xc9b48a);g.add(mesh(RB(3.2,.4,3.2,.1),M(0x2f7fbf),0,.2,0));g.add(mesh(RB(2.4,.3,2.4,.08),dk,0,.55,0));
  g.add(mesh(RB(1.6,2.2,1.6,.06),st,0,1.8,0));for(let i=0;i<3;i++)[-.81,.81].forEach(q=>g.add(mesh(RB(.18,.26,.04,.02),M(0x4a3a2a),.0,1.2+i*.6,q)));
  g.add(mesh(new THREE.CylinderGeometry(.62,.72,1.5,8),st,0,3.65,0));g.add(mesh(new THREE.CylinderGeometry(.4,.45,.8,16),st,0,4.8,0));
  g.add(mesh(new THREE.SphereGeometry(.28,12,9),new THREE.MeshBasicMaterial({color:0xffa53a}),0,5.4,0));g.add(mesh(RB(1.7,.12,1.7,.03),dk,0,2.95,0));
  sign('🔥 Il Faro di Alessandria',6.2)}
 add(g)}
const flames=[];
// ---------- esterno: facciata del museo, strada, recinto ----------
function buildExterior(spec,add,tree,doors,pickablesRef){const {NX,NY}=spec;OLD=false;
 const road=M('#4a4d55'),curb=M('#cfc9ba');
 add(mesh(new THREE.PlaneGeometry(NX+60,NY),new THREE.MeshToonMaterial({color:0xd8d0be,gradientMap:gm}),NX/2,.01,NY/2,false,true).rotateX(-Math.PI/2));
 const plaza=tex(256,256,(x,w,h)=>{x.fillStyle='#ddd6c4';x.fillRect(0,0,w,h);x.fillStyle='#d1c9b5';x.fillRect(0,0,128,128);x.fillRect(128,128,128,128);x.strokeStyle='rgba(90,70,40,.2)';x.lineWidth=2;x.strokeRect(0,0,128,128);x.strokeRect(128,0,128,128);x.strokeRect(0,128,128,128);x.strokeRect(128,128,128,128)},[NX/2,11/2]);
 add(mesh(new THREE.PlaneGeometry(NX,11),new THREE.MeshToonMaterial({map:plaza,gradientMap:gm}),NX/2,.02,5.5,false,true).rotateX(-Math.PI/2));
 // strada (fascia lungo x, esce dal riquadro)
 add(mesh(RB(NX+80,.08,5,.02),road,NX/2,.04,13.5,false,true));
 add(mesh(RB(NX+80,.1,1,.02),curb,NX/2,.05,11.5,false,true));
 for(let i=-30;i<NX+30;i+=2.4)add(mesh(RB(1.2,.09,.14,.02),M('#f2d64b'),i,.09,13.5,false,false));
 // edificio: volume, tetto a due falde, finestre
 OLD=true;const H=7.4,D=14,X0=-4,X1=NX+4,wallC=M('#e3d9c3');
 add(mesh(RB(X1-X0,H,D,.1),wallC,(X0+X1)/2,H/2,-D/2));
 add(mesh(RB(X1-X0+.6,.5,D+.6,.08),M('#b8a98a'),(X0+X1)/2,H+.1,-D/2));
 [-1,1].forEach(s=>{const roof=mesh(RB(X1-X0+.8,.4,D/2+1.2,.06),M('#b9553d'),(X0+X1)/2,H+1.7,-D/2+s*(D/4)*.0+s*3.4);roof.rotation.x=s*.42;add(roof)});
 for(let g=X0+2;g<X1-1;g+=3.4){if(Math.abs(g-6)<2.2)continue;add(mesh(RB(1.7,2.3,.16,.05),M('#8a5a2b'),g,3.6,.04));add(mesh(new THREE.BoxGeometry(1.4,2.0,.08),M('#9bc3e0'),g,3.6,.1,false,false,false))}
 [-1.5,-4.5,-7.5].forEach(z=>add(mesh(RB(.16,2.3,1.7,.05),M('#8a5a2b'),X1+.04,3.6,z)));
 // ingresso
 const d=doors.find(q=>q.wall=='R');if(d){add(mesh(RB(2.2,3.4,.3,.05),M('#4a2c14'),d.p,1.7,.1));add(mesh(RB(2.8,.3,.5,.05),M('#e2d6b8'),d.p,3.5,.15));[-1.3,1.3].forEach(s=>add(mesh(RB(.3,3.5,.5,.05),M('#e2d6b8'),d.p+s,1.75,.15)));
  [[2.2,.5],[1.7,.9],[1.2,1.3]].forEach(([w,z],i)=>add(mesh(RB(3.4,.3+.3*(2-i),w,.04),M('#e6dece'),d.p,.15+.15*(2-i),w/2)));
  const lb=label(d.label,{size:22});lb.position.set(d.p,4.6,1.2);add(lb);
  const pk=new THREE.Mesh(new THREE.BoxGeometry(3,3.4,2.4),new THREE.MeshBasicMaterial({visible:false}));pk.position.set(d.p,1.7,1.2);pk.userData.pick={kind:'door',id:d.id};add(pk);pickablesRef.push(pk);d.gx3=d.p;d.gy3=.8}
 // cartellone sul tetto
 const bt=tex(512,96,(c,w,h)=>{c.fillStyle='#5a3f1f';c.fillRect(0,0,w,h);c.fillStyle='#1f5b3a';c.fillRect(8,8,w-16,h-16);c.strokeStyle='#f1c40f';c.lineWidth=4;c.strokeRect(14,14,w-28,h-28);c.fillStyle='#f6d860';c.font='bold 46px Georgia,serif';c.textAlign='center';c.textBaseline='middle';c.fillText('MUSEO DELLA STORIA',w/2,h/2+3)});
 add(mesh(new THREE.BoxGeometry(8,1.5,.25),new THREE.MeshToonMaterial({map:bt,gradientMap:gm}),6,H+1.6,.5));[-3.4,3.4].forEach(s=>add(mesh(RB(.18,1.2,.18,.03),M('#4a3a2a'),6+s,H+.6,.4)));
 // recinto del piazzale: muretto con pilastri e cancello
 const wallM=M('#cfc7b6');
 for(let j=0;j<11;j+=.7){add(mesh(RB(.3,.7,.8,.05),wallM,.1,.35,j+.4));add(mesh(RB(.3,.7,.8,.05),wallM,NX-.1,.35,j+.4))}
 for(let i=0;i<NX;i+=.7){if(i<5.2||i>8.8)add(mesh(RB(.8,.7,.3,.05),wallM,i+.4,.35,11.1))}
 [0,3.5,7,10.5].forEach(j=>{add(mesh(RB(.6,1.3,.6,.06),M('#d8d0c0'),.1,.65,j+.2));add(mesh(RB(.6,1.3,.6,.06),M('#d8d0c0'),NX-.1,.65,j+.2))});[0,2.8,5.4,8.6,11.2,13.9].forEach(i=>add(mesh(RB(.6,1.3,.6,.06),M('#d8d0c0'),i,.65,11.1)));
 // bus e taxi
 const car=(x,z,len,hh,colr,tag)=>{const g=new THREE.Group();g.position.set(x,0,z);g.add(mesh(RB(len,hh,2.2,.3),M(colr),0,hh/2+.6,0));g.add(mesh(new THREE.BoxGeometry(len*.8,hh*.35,2.24),M('#bfe3f7'),0,hh*.62+.6,0,false,false,false));
  [-len*.32,len*.32].forEach(wx=>[-1.1,1.1].forEach(wz=>{const w=mesh(new THREE.CylinderGeometry(.55,.55,.35,14),M('#222'),wx,.55,wz);w.rotation.x=Math.PI/2;g.add(w)}));
  if(tag)g.add(mesh(RB(.8,.3,.5,.05),M('#fff8c0'),0,hh+.9,0));add(g)};
 car(5,12.4,7.5,2.6,'#f5c542');car(11,14.8,4.2,1.5,'#f1d12e',1);
 // alberi decorativi
 OLD=true;[[1.5,4],[NX-1.5,4],[1.5,9.5],[NX-1.5,9.5]].forEach(([x,z])=>tree(x,z,.6));
 OLD=false}
// ---------- fotogramma ----------
const FW=new THREE.Vector3(-1,0,-1).normalize();
api.project=function(gx,gz,h){tmp.set(gx,h||0,gz).project(camera);const r=glc.getBoundingClientRect();return[(tmp.x*.5+.5)*r.width,(-tmp.y*.5+.5)*r.height,tmp.z]};
const ray=new THREE.Raycaster(),pv=new THREE.Vector2(),pl=new THREE.Plane(new THREE.Vector3(0,1,0),0);
api.pick=function(cx,cy){const r=glc.getBoundingClientRect();pv.set((cx-r.left)/r.width*2-1,-((cy-r.top)/r.height*2-1));ray.setFromCamera(pv,camera);
 const hits=ray.intersectObjects(pickables,false);let ent=null;if(hits.length)ent=hits[0].object.userData.pick;
 const g=new THREE.Vector3();const gr=ray.ray.intersectPlane(pl,g)?[g.x,g.z]:null;return{ent,ground:gr}};
const sp=(e)=>{};
const perf={acc:0,n:0,low:0};
function setQ(q){api.q=q;const pr=Math.min(devicePixelRatio||1,q>=2?2:q==1?1.5:1);renderer.setPixelRatio(pr);api.resize();
 renderer.shadowMap.enabled=q>=1;sun.castShadow=q>=1;scene.traverse(o=>{if(o.material&&o.material.needsUpdate!==undefined)o.material.needsUpdate=true});
 OUTM.visible=q>=1}
api.setQ=setQ;
api.frame=function(st,dt){if(!api.ok||!api.room)return;const t=st.t;
 perf.acc+=dt;perf.n++;if(perf.n>=90&&api.auto!==false){const avg=perf.acc/perf.n;perf.acc=0;perf.n=0;
  if(avg>.026&&api.q>0){perf.low++;if(perf.low>=1){setQ(api.q-1);perf.low=0}}else if(avg<.0175&&api.q<(api.mobile?1:2)&&api.up!==false){perf.ok=(perf.ok||0)+1;if(perf.ok>=4){setQ(api.q+1);perf.ok=0;api.up=false}}}
 const sync=(p,s,hero)=>{p.g.position.set(s.gx,0,s.gy);
  const target=s.face!=null?s.face:p.g.rotation.y;let d=target-p.g.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));p.g.rotation.y+=d*Math.min(1,dt*10);
  const w=s.mv?Math.sin(t*10+p.ph)*.7:0,near=!!s.wave;
  p.legs[0].rotation.x=w;p.legs[1].rotation.x=-w;p.arms[0].rotation.x=-w*1.1;p.arms[0].rotation.z=.12+Math.sin(t*1.5+p.ph)*.03;p.arms[1].rotation.x=w*1.1;p.arms[1].rotation.z=-.12-Math.sin(t*1.5+p.ph)*.03;
  if(near&&!s.mv){p.arms[1].rotation.x=0;p.arms[1].rotation.z=-2.5+Math.sin(t*9)*.35}
  p.up.position.y=s.mv?Math.abs(Math.sin(t*10+p.ph))*.1:Math.sin(t*2+p.ph)*.02;p.up.rotation.z=s.mv?Math.sin(t*10+p.ph)*.05:0;p.head.rotation.y=near?Math.sin(t*2)*.15:Math.sin(t*.7+p.ph)*.12;
  if(!hero){if(s.marker!==p.mkE){p.mkE=s.marker;if(s.marker){p.mk.material.map=emojiTex(s.marker);p.mk.material.needsUpdate=true;p.mk.visible=true}else p.mk.visible=false}if(p.mk.visible)p.mk.position.y=4.3+Math.sin(t*3+p.ph)*.12}};
 st.npcs.forEach(s=>{const p=people.get(s.id);if(p)sync(p,s,false)});sync(hero,st.hero,true);
 // evidenziazione
 hl.visible=false;if(st.hl){const o=dynObjs.find(q=>q.id==st.hl),pp=people.get(st.hl);if(o&&!o.wall){hl.position.set(o.x,.05,o.z);hl.visible=true;hl.scale.setScalar(1+Math.sin(t*5)*.08)}else if(pp){hl.position.set(pp.g.position.x,.05,pp.g.position.z);hl.visible=true;hl.scale.setScalar(.8+Math.sin(t*5)*.06)}}
 flames.forEach((f,i)=>{f.scale.set(1,1+Math.sin(t*9+i)*.18,1);f.rotation.y=t*2})
 // pareti davanti trasparenti
 {const hx=st.hero.gx,hz=st.hero.gy;fades.forEach(f=>{const u=f.axis=='z'?hx:hz,v=f.axis=='z'?hz:hx,behind=u>f.a-2&&u<f.b+2&&v<f.line+.4&&v>f.line-6.5;const tg=behind?.16:1;if(Math.abs(f.op-tg)>.005){f.op+=(tg-f.op)*Math.min(1,dt*8);f.mats.forEach(m=>{m.opacity=f.op*m.userData.base;m.depthWrite=f.op>.95&&m.userData.base>.9});f.grp.traverse(o=>{if(o.isMesh&&o.userData.cs==null)o.userData.cs=o.castShadow;if(o.isMesh)o.castShadow=o.userData.cs&&f.op>.5})}})}
 // camera
 const hp=st.hero;if(snapCam){cam.x=hp.gx;cam.z=hp.gy;snapCam=false}else{const k=Math.min(1,dt*4);cam.x+=(hp.gx-cam.x)*k;cam.z+=(hp.gy-cam.z)*k}
 const asp=camera.aspect,k=cam.zoom*(asp<1?1.25/Math.max(.62,asp)*.78+.2:1);
 camera.position.set(cam.x+20*k,22*k,cam.z+20*k);camera.lookAt(cam.x,1.2,cam.z);
 sun.position.set(cam.x-14,26,cam.z-8);sun.target.position.set(cam.x,0,cam.z);
 renderer.render(scene,camera)};
api.snap=()=>{snapCam=true};api.where=id=>{const o=dynObjs.find(q=>q.id==id);return o?[o.x,o.y,o.z]:null};api.gl=()=>renderer&&renderer.info;
api.zoom=d=>{cam.zoom=Math.max(.45,Math.min(1.6,cam.zoom*d));return cam.zoom};api.setZoom=z=>{cam.zoom=Math.max(.45,Math.min(1.6,+z||1))};
// ritratti 3D per le schermate (lezioni, dialoghi): stesso modello del museo, inquadrato a mezzo busto
let prR=null,prS=null,prC=null;const prCache=new Map();
api.portrait=(look,pose)=>{const key=JSON.stringify(look)+(pose||'');if(prCache.has(key))return prCache.get(key);
 try{if(!prR){const cv=document.createElement('canvas');cv.width=360;cv.height=420;prR=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,preserveDrawingBuffer:true});prR.setClearColor(0,0);prR.outputColorSpace=THREE.SRGBColorSpace;
   prS=new THREE.Scene();prS.add(new THREE.HemisphereLight(0xffffff,0xb9a58a,1.7));const d=new THREE.DirectionalLight(0xffffff,1.9);d.position.set(3,5,6);prS.add(d);const r=new THREE.DirectionalLight(0xfff0d8,.8);r.position.set(-4,3,-2);prS.add(r);
   prC=new THREE.PerspectiveCamera(30,360/420,.1,50)}
  const g=person(look,'',null).g;g.traverse(o=>{if(o.isSprite)o.visible=false;if(o.isMesh&&o.material&&o.material.transparent&&o.geometry.type=='CircleGeometry')o.visible=false});
  g.rotation.y=pose=='r'?0.45:-0.45;prS.add(g);prC.position.set(0,1.7,6.6);prC.lookAt(0,1.28,0);prR.render(prS,prC);
  const url=prR.domElement.toDataURL("image/png");prS.remove(g);prCache.set(key,url);return url}catch(e){console.warn("portrait",e);return null}};
api.scene=()=>scene;window.W3D=api;
