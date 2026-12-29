// Personaggio di alta qualita' (campione: Senatore Gaio). Le forme arrivano da tools/blender/campione.py
// con colori e ruvidezza cotti sui vertici; qui ci sono materiali, montaggio e le piccole animazioni.
import * as THREE from 'three';
import DATI from './modelli_hd.js';
import {superficie,uvScatola} from './superfici.js';

const byte=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;
const GEO=new Map();
function geometria(liv,parte,mat){const k=liv+parte+mat;if(GEO.has(k))return GEO.get(k);const d=DATI.lod[liv][parte][mat];if(!d)return null;
  const p=new Int16Array(byte(d.p)),n=new Int8Array(byte(d.n)),c=new Uint8Array(byte(d.c)),g=new THREE.BufferGeometry();
  const pos=Float32Array.from(p,v=>v/8000),col=new Float32Array(c.length/4*3),ruv=new Float32Array(c.length/4);
  for(let i=0;i<ruv.length;i++){col[i*3]=c[i*4]/160;col[i*3+1]=c[i*4+1]/160;col[i*3+2]=c[i*4+2]/160;ruv[i]=c[i*4+3]/200}
  g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('normal',new THREE.BufferAttribute(Float32Array.from(n,v=>v/127),3));
  g.setAttribute('color',new THREE.BufferAttribute(col,3));g.setAttribute('ruv',new THREE.BufferAttribute(ruv,1));
  g.setIndex(new THREE.BufferAttribute(d.u?new Uint32Array(byte(d.i)):new Uint16Array(byte(d.i)),1));
  const out=uvScatola(g.toNonIndexed());g.dispose();out.userData.keep=1;GEO.set(k,out);return out}

// ruvidezza per vertice; sulla pelle anche una diffusione finta sotto la superficie (la luce "gira" calda oltre il bordo dell'ombra)
function ritocca(m,sottopelle){m.onBeforeCompile=sh=>{
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float ruv;varying float vRuv;').replace('#include <begin_vertex>','#include <begin_vertex>\nvRuv=ruv;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying float vRuv;').replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor*vRuv,.04,1.);');
  if(sottopelle){const riga='reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );';
    const chunk=THREE.ShaderChunk.lights_physical_pars_fragment.replace(riga,riga+'\n\treflectedLight.directDiffuse += directLight.color * material.diffuseContribution * RECIPROCAL_PI * vec3(.42,.13,.07) * max( 0.0, saturate( ( dot( geometryNormal, directLight.direction ) + .55 ) / 1.55 ) - dotNL );');
    sh.fragmentShader=sh.fragmentShader.replace('#include <lights_physical_pars_fragment>',chunk)}};
  m.customProgramCacheKey=()=>'hd'+(sottopelle?1:0);return m}

const MAT=new Map();
function materiale(nome,colore,o={}){const k=nome+colore;if(MAT.has(k))return MAT.get(k);const {trama,rilievo=1,sotto,...p}=o;
  const m=new THREE.MeshPhysicalMaterial({color:new THREE.Color(colore),vertexColors:true,roughness:.6,...p});
  if(trama){const t=superficie(trama);m.normalMap=t.normalMap;m.normalScale.set(rilievo,rilievo);m.userData.nm=t.normalMap}
  if(p.clearcoat)m.userData.cc=p.clearcoat;
  m.userData.keep=1;ritocca(m,sotto);MAT.set(k,m);return m}

const scurito=(c,k)=>'#'+new THREE.Color(c).multiplyScalar(k).getHexString();
function corredo(look){
  return{
    pelle:materiale('pelle',look.skin,{roughness:.56,trama:'p_pelle',rilievo:1.6,sotto:1,sheen:.3,sheenRoughness:.6,sheenColor:new THREE.Color('#ff9d80'),specularIntensity:.6}),
    capelli:materiale('capelli',scurito(look.hair,.82),{roughness:.5,trama:'p_capelli',rilievo:.7,specularIntensity:.55}),
    sopracciglia:materiale('sopracciglia',scurito(look.hair,.55),{roughness:.65}),
    stoffa:materiale('stoffa',look.c1,{roughness:.88,trama:'p_stoffa',rilievo:.55,sheen:.5,sheenRoughness:.8,sheenColor:new THREE.Color('#fff4e0')}),
    orlo:materiale('orlo',look.c2,{roughness:.8,trama:'p_stoffa',rilievo:.8,sheen:.6,sheenRoughness:.7,sheenColor:new THREE.Color(look.c2)}),
    filo:materiale('filo','#c9a45a',{roughness:.55,metalness:.4}),
    oro:materiale('oro','#e0ad3c',{roughness:.34,metalness:1,trama:'p_metallo',rilievo:.5}),
    cuoio:materiale('cuoio','#7a4527',{roughness:.62,trama:'p_cuoio',rilievo:.8}),
    suola:materiale('suola','#5a3a26',{roughness:.85,trama:'p_cuoio'}),
    ramo:materiale('ramo','#8a6a30',{roughness:.6}),
    foglie:materiale('foglie','#4f7f34',{roughness:.5,side:THREE.DoubleSide,clearcoat:.25,clearcoatRoughness:.35}),
    occhio:materiale('occhio','#ffffff',{roughness:.28,clearcoat:1,clearcoatRoughness:.04})}}

let CORNEA=null,LUCINA=null,OMBRA=null,BIANCO=null,GC=null,GL=null;
function accessori(){if(CORNEA)return;
  CORNEA=new THREE.MeshPhysicalMaterial({color:0x000000,roughness:.02,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,specularIntensity:1});CORNEA.userData.keep=1;
  BIANCO=new THREE.MeshBasicMaterial({color:0xffffff});BIANCO.userData.keep=1;
  GC=new THREE.SphereGeometry(.087,24,12,0,Math.PI*2,0,.66).rotateX(Math.PI/2);GC.userData.keep=1;
  GL=new THREE.SphereGeometry(.0095,8,6);GL.userData.keep=1;
  const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);
  g.addColorStop(0,'rgba(20,10,0,.62)');g.addColorStop(.45,'rgba(20,10,0,.34)');g.addColorStop(1,'rgba(20,10,0,0)');x.fillStyle=g;x.fillRect(0,0,64,64);
  const t=new THREE.CanvasTexture(c);t.userData.keep=1;OMBRA=new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false});OMBRA.userData.keep=1}

export function personaHD(look){accessori();const C=corredo(look),livelli=[[],[]];
  const g=new THREE.Group(),up=new THREE.Group();g.add(up);
  // monta una parte nel gruppo, nei due livelli di dettaglio; (ox,oy,oz) = perno
  const monta=(gruppo,parte,ox=0,oy=0,oz=0,ombra=true)=>{[0,1].forEach(l=>Object.keys(DATI.lod[l][parte]).forEach(nome=>{
    const m=new THREE.Mesh(geometria(l,parte,nome),C[nome]);m.position.set(-ox,-oy,-oz);m.castShadow=ombra&&nome!='filo'&&nome!='sopracciglia';m.receiveShadow=true;m.visible=l==0;livelli[l].push(m);gruppo.add(m)}))};
  const nuovo=(padre,x,y,z)=>{const o=new THREE.Group();o.position.set(x,y,z);padre.add(o);return o};
  const busto=nuovo(up,0,0,0);monta(busto,'busto');
  const head=nuovo(up,0,1.74,0);monta(head,'testa');
  const [a,b]=DATI.occhi,cy=(a[1]+b[1])/2,cz=(a[2]+b[2])/2;
  [a,b].forEach(o=>{const occhio=nuovo(head,o[0],o[1],o[2]);monta(occhio,'occhio',0,0,0,false);
    const cornea=new THREE.Mesh(GC,CORNEA);occhio.add(cornea);
    const l=new THREE.Mesh(GL,BIANCO);l.position.set(-.022,.024,.084);occhio.add(l);
    occhio.rotation.y=o[0]<0?.04:-.04});
  const su=nuovo(head,0,cy,cz);[0,1].forEach(i=>monta(su,'palpebra_s'+i,0,cy,cz,false));
  monta(head,'palpebre_giu',0,0,0,false);
  const legs=[-1,1].map(q=>{const l=nuovo(g,q*.15,.92,0);monta(l,'gamba');return l});
  const arms=[-1,1].map((q,i)=>{const o=nuovo(up,q*.36,1.62,-.005);monta(o,'braccio'+i);return o});
  const ombra=new THREE.Mesh(new THREE.PlaneGeometry(1.5,1.5),OMBRA);ombra.rotation.x=-Math.PI/2;ombra.position.y=.02;g.add(ombra);
  // ogni personaggio ha il suo ritmo: respiro, battito di ciglia, piccoli movimenti della testa e del peso
  const fase=Math.random()*20,passo=.92+Math.random()*.16;let prossimo=1+Math.random()*3,livello=0;
  const anima=(t,fermo)=>{const r=Math.sin((t+fase)*1.7*passo);
    busto.scale.set(1+r*.006,1+r*.004,1+r*.022);arms.forEach(o=>o.position.y=1.62+r*.006);head.position.y=1.74+r*.006;
    head.rotation.x=Math.sin((t+fase)*.53*passo)*.035+r*.008;head.rotation.z=Math.sin((t+fase)*.37)*.03;
    up.position.x=fermo?Math.sin((t+fase)*.45)*.018:0;
    if(t>prossimo+.16)prossimo=t+1.8+Math.random()*3.6;
    su.rotation.x=t>prossimo?Math.sin((t-prossimo)/.16*Math.PI)*.62:0};
  const dettaglio=l=>{if(l==livello)return;livello=l;livelli[0].forEach(m=>m.visible=l==0);livelli[1].forEach(m=>m.visible=l==1)};
  return{g,up,head,legs,arms,anima,dettaglio,saluto:2.55}}
