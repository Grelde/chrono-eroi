// Prato: terreno a chiazze e fili d'erba veri (istanziati a riquadri, mossi dal vento).
import * as THREE from 'three';

const TINTE={
 verde:{base:'#6f9f45',fili:['#5b8a37','#689a40','#7fab4c','#8db457','#a3b95e','#76a046'],piede:'#4d7530',punta:'#a9c766',scuro:'#c4d8c0',secco:'#fff0b8'},
 bosco:{base:'#61863f',fili:['#4d7233','#5b823b','#6d9246','#7f9c4e','#97a257','#678a40'],piede:'#3f602a',punta:'#95ae5a',scuro:'#c2d4bd',secco:'#ffe9ae'}};
const tempo={value:0};
export const ventoErba=t=>{tempo.value=t};

const caso=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const liscio=t=>t*t*(3-2*t),h2=(x,z)=>{const s=Math.sin(x*127.1+z*311.7)*43758.5453;return s-Math.floor(s)};
// rumore morbido sul terreno (stessa formula nello shader): chiazze rade, secche o folte
function chiazza(x,z){const ix=Math.floor(x),iz=Math.floor(z),u=liscio(x-ix),v=liscio(z-iz),a=h2(ix,iz),b=h2(ix+1,iz),c=h2(ix,iz+1),d=h2(ix+1,iz+1);
 return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}

// disegno del terreno, ripetibile senza giunte
export function disegnaPrato(x,w,h,nome){const T=TINTE[nome],r=caso(29);x.fillStyle=T.base;x.fillRect(0,0,w,h);x.lineCap='round';
 const bordi=(px,py,m,fn)=>{for(const dx of px<m?[0,w]:px>w-m?[0,-w]:[0])for(const dy of py<m?[0,h]:py>h-m?[0,-h]:[0])fn(px+dx,py+dy)};
 for(let i=0;i<90;i++){const px=r()*w,py=r()*h,R=30+r()*80,c=T.fili[r()*T.fili.length|0];bordi(px,py,R,(a,b)=>{const g=x.createRadialGradient(a,b,0,a,b,R);g.addColorStop(0,c+'66');g.addColorStop(1,c+'00');x.fillStyle=g;x.fillRect(a-R,b-R,2*R,2*R)})}
 for(let i=0;i<11000;i++){const px=r()*w,py=r()*h,a=-Math.PI/2+(r()-.5)*2.6,L=6+r()*15;x.strokeStyle=T.fili[r()*T.fili.length|0];x.lineWidth=1.2+r()*2;x.globalAlpha=.55+r()*.4;
  bordi(px,py,24,(u,v)=>{x.beginPath();x.moveTo(u,v);x.quadraticCurveTo(u+Math.cos(a)*L*.4,v+Math.sin(a)*L*.7,u+Math.cos(a)*L,v+Math.sin(a)*L);x.stroke()})}
 x.globalAlpha=1}

// grandi variazioni di tono calcolate sulla posizione nel mondo: la ripetizione del disegno non si nota
export function macchie(mat,nome){const T=TINTE[nome];mat.onBeforeCompile=s=>{s.uniforms.uScuro={value:new THREE.Color(T.scuro)};s.uniforms.uSecco={value:new THREE.Color(T.secco)};
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vPrato;').replace('#include <begin_vertex>','#include <begin_vertex>\nvPrato=(modelMatrix*vec4(position,1.)).xz;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec2 vPrato;uniform vec3 uScuro;uniform vec3 uSecco;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float chiazza(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}`).replace('#include <map_fragment>',`#include <map_fragment>
diffuseColor.rgb*=mix(vec3(1.),uScuro,smoothstep(.42,.8,chiazza(vPrato*.16)));
diffuseColor.rgb*=mix(vec3(1.),uSecco,smoothstep(.55,.85,chiazza(vPrato*.085+31.7))*.55);
diffuseColor.rgb*=.93+.14*chiazza(vPrato*.9+7.);`)};
 mat.customProgramCacheKey=()=>'prato'+nome;return mat}

// un ciuffo: fili curvi che si assottigliano, scuri al piede e chiari in punta.
// Le normali guardano in alto (prende la luce come il terreno).
const ciuffi=new Map();
function ciuffo(nome){if(!ciuffi.has(nome)){const T=TINTE[nome],r=caso(71),P=[],N=[],C=[],I=[],a=new THREE.Color(T.piede),b=new THREE.Color(T.punta),m=a.clone().lerp(b,.45);
 for(let i=0;i<9;i++){const g=i*2.4+r(),dist=.02+r()*.15,bx=Math.cos(g)*dist,bz=Math.sin(g)*dist,alt=.17+r()*.2,piega=.04+r()*.13,lar=.018+r()*.012,dx=Math.cos(g+r()-.5),dz=Math.sin(g+r()-.5);
  const p=(t,lato)=>[bx+dx*piega*t*t-dz*lar*(1-t*.75)*lato,alt*t*(1-.18*t),bz+dz*piega*t*t+dx*lar*(1-t*.75)*lato];
  const v=[[p(0,-1),a],[p(0,1),a],[p(.55,-1),m],[p(.55,1),m],[p(1,0),b]];
  const n=P.length/3;for(const[q,col]of v){P.push(...q);N.push(0,1,0);C.push(col.r,col.g,col.b)}I.push(...[0,1,3,0,3,2,2,3,4].map(k=>n+k))}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);g.userData.keep=1;ciuffi.set(nome,g)}
 return ciuffi.get(nome)}

let matFili=null;
function materiale(){if(matFili)return matFili;matFili=new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,side:THREE.DoubleSide});matFili.userData.keep=1;
 matFili.onBeforeCompile=s=>{s.uniforms.uTempo=tempo;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uTempo;').replace('#include <begin_vertex>',`#include <begin_vertex>
vec2 q=instanceMatrix[3].xz;float onda=sin(uTempo*1.7+q.x*.45+q.y*.3)+.5*sin(uTempo*3.1+q.x*1.3-q.y*.9);
transformed.xz+=vec2(.8,.6)*onda*transformed.y*transformed.y*.28;`);
  // anche il retro dei fili prende la luce dall'alto
  s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal*=faceDirection;')};
 matFili.customProgramCacheKey=()=>'fili';return matFili}

// semina l'erba nel rettangolo [x0,z0,x1,z1]; libero(x,z) dice dove il terreno è scoperto
export function semina(nome,[x0,z0,x1,z1],libero,densita=2.2){const gruppo=new THREE.Group(),r=caso(137),LATO=14,o=new THREE.Object3D(),c=new THREE.Color();
 for(let cx=x0;cx<x1;cx+=LATO)for(let cz=z0;cz<z1;cz+=LATO){const m=[],col=[];
  for(let i=0,n=LATO*LATO*densita;i<n;i++){const x=cx+r()*LATO,z=cz+r()*LATO,folto=chiazza(x*.16,z*.16),secco=chiazza(x*.085+31.7,z*.085+31.7),s=.75+r()*.55+folto*folto*1.05,giro=r()*6.28,luce=.86+r()*.28;
   if(x>x1||z>z1||r()>.3+folto*.9||!libero(x,z))continue;
   o.position.set(x,-.035,z);o.rotation.y=giro;o.scale.set(s,s*(.8+r()*.5),s);o.updateMatrix();m.push(o.matrix.clone());
   const y=Math.max(0,secco-.55)*1.6;col.push(c.setRGB(luce*(1+y*.5),luce*(1+y*.15),luce*(1-y*.25)).clone())}
  if(!m.length)continue;const im=new THREE.InstancedMesh(ciuffo(nome),materiale(),m.length);m.forEach((q,i)=>{im.setMatrixAt(i,q);im.setColorAt(i,col[i])});
  im.computeBoundingSphere();im.receiveShadow=true;im.userData.dyn=1;gruppo.add(im)}
 return gruppo}
