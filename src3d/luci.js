// Practical lighting: ogni fonte di luce visibile (torcia, lampada, lampione, fuoco) illumina davvero.
// Le luci puntiformi vere sono poche e fisse (cambiare il numero ricompila gli shader): a ogni
// fotogramma vanno alle fonti piu' vicine a chi gioca. L'alone sul pavimento e sul muro, che
// costa quasi niente, c'e' invece per tutte.
import * as THREE from 'three';

// col, intensita', raggio d'azione, tremolio, vantaggio nella scelta (in metri),
// alone a terra (raggio), alone sul muro (raggio), forza dell'alone
const TIPI={
  torcia:     {c:0xff9a3c,i:16,d:9, fl:1,   v:1, terra:2.4,muro:1.5,a:.34},
  braciere:   {c:0xff8c30,i:26,d:11,fl:1,   v:3, terra:3.6,muro:0,  a:.36},
  quadro:     {c:0xffdfae,i:5,d:4.5,      v:0, terra:0,  muro:1.15,a:.2},
  applique:   {c:0xffd595,i:13, d:8,         v:1, terra:2.4,muro:1.6,a:.3},
  candelabro: {c:0xffd595,i:14,d:10,        v:2, terra:3.2,muro:0,  a:.3},
  lampione:   {c:0xffd08a,i:22,d:13,        v:3, terra:4.2,muro:0,  a:.3},
  faretto:    {c:0xfff0d0,i:20,d:8,         v:3, terra:2.6,muro:0,  a:.24},
  teca:       {c:0xfff1d0,i:3.5,d:3.4,      v:0, terra:1.5,muro:0,  a:.2},
  fontana:    {c:0x7fd4ff,i:16,d:10,        v:3, terra:0,  muro:0,  a:0},
  fuoco:      {c:0xff8a28,i:42,d:14,fl:1.4, v:6, terra:4.6,muro:0,  a:.38},
  faro:       {c:0xffb050,i:50,d:16,fl:.6,  v:6, terra:4.5,muro:0,  a:.2},
};

// col bagliore le trasparenze si sommano prima del tono finale e pesano di piu': aloni piu' leggeri
let forzaAloni=1;
let alone=null;
function texAlone(){if(alone)return alone;const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
  const g=x.createRadialGradient(64,64,0,64,64,64);[[0,1],[.25,.7],[.5,.36],[.75,.11],[1,0]].forEach(([s,a])=>g.addColorStop(s,`rgba(255,255,255,${a})`));
  x.fillStyle=g;x.fillRect(0,0,128,128);alone=new THREE.CanvasTexture(c);alone.userData.keep=1;return alone}
const MAT=new Map();
function matAlone(tipo){if(!MAT.has(tipo)){const t=TIPI[tipo],m=new THREE.MeshBasicMaterial({color:t.c,map:texAlone(),transparent:true,opacity:t.a*forzaAloni,blending:THREE.AdditiveBlending,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-4});m.userData.keep=1;MAT.set(tipo,m)}return MAT.get(tipo)}
const PIANI=new Map();
const piano=r=>{if(!PIANI.has(r)){const g=new THREE.PlaneGeometry(r*2,r*2);g.userData.keep=1;PIANI.set(r,g)}return PIANI.get(r)};
const quad=(tipo,r)=>{const m=new THREE.Mesh(piano(r),matAlone(tipo));m.renderOrder=2;return m};

// faretti sui piedistalli: cono finto e chiazza per tutti, SpotLight vere (con ombre) solo per i piu' vicini
let cono=null,matCono=null;
function creaCono(){if(cono)return;const c=document.createElement('canvas');c.width=4;c.height=128;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,128);
  [[0,.9],[.35,.5],[.75,.18],[1,0]].forEach(([s,a])=>g.addColorStop(s,`rgba(255,255,255,${a})`));x.fillStyle=g;x.fillRect(0,0,4,128);
  const t=new THREE.CanvasTexture(c);t.userData.keep=1;cono=new THREE.ConeGeometry(1.15,3.3,20,1,true);cono.userData.keep=1;
  matCono=new THREE.MeshBasicMaterial({color:0xffe3b0,map:t,transparent:true,opacity:.09*forzaAloni,blending:THREE.AdditiveBlending,depthWrite:false});matCono.userData.keep=1}
// quanto pesa ogni fonte scelta: la prima esclusa fa da soglia, cosi' non ci sono scatti
function scegli(lista,quante,cx,cz){for(const f of lista)f.d=Math.hypot(f.x-cx,f.z-cz)-(f.t?f.t.v:0);
  lista.sort((a,b)=>a.d-b.d);const soglia=lista.length>quante?lista[quante].d:1e9,margine=Math.max(1.5,soglia*.3);
  return d=>Math.max(0,Math.min(1,(soglia-d)/margine))}
// pulviscolo nell'aria attorno a chi gioca
function creaPolvere(scene,n){const L=30,H=4.5,base=new Float32Array(n*4),pos=new Float32Array(n*3);
  for(let i=0;i<n*4;i++)base[i]=Math.random();
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const p=new THREE.Points(g,new THREE.PointsMaterial({color:0xffe9c0,size:.09,map:texAlone(),transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false}));
  p.frustumCulled=false;p.visible=false;scene.add(p);const giro=(v,c)=>c-L/2+((v-c+L/2)%L+L)%L;
  return{p,muovi(t,cx,cz){for(let i=0;i<n;i++){const a=base[i*4],b=base[i*4+1],c=base[i*4+2],f=base[i*4+3]*6.28;
      pos[i*3]=giro(a*L+t*.12+Math.sin(t*.3+f)*.4,cx);pos[i*3+1]=.3+((b*H+t*.05)%H);pos[i*3+2]=giro(c*L+Math.cos(t*.23+f)*.4,cz)}
    g.attributes.position.needsUpdate=true}}}

export function creaLuci(scene,quante,mobile){
  const pool=[],fonti=[],piedi=[],spot=[],polvere=creaPolvere(scene,mobile?250:600);
  for(let i=0;i<(mobile?2:4);i++){const s=new THREE.SpotLight(0xffe6bd,0,8,.5,.6,2);s.shadow.mapSize.set(512,512);s.shadow.bias=-.0015;s.shadow.normalBias=.03;s.shadow.camera.near=.5;s.shadow.camera.far=8;spot.push(s);scene.add(s,s.target)}
  let interni=false,polveroso=true;
  for(let i=0;i<quante;i++){const l=new THREE.PointLight(0xffffff,0,8,2);pool.push(l);scene.add(l)}
  return{
    svuota(){fonti.length=0;piedi.length=0;pool.forEach(l=>l.intensity=0);spot.forEach(l=>l.intensity=0)},
    // qualita': 0 niente luci vere; 1 faretti senza ombre; 2 faretti con ombre
    livello(q){forzaAloni=q>=2?.35:1;MAT.forEach((m,tipo)=>{m.opacity=TIPI[tipo].a*forzaAloni});if(matCono)matCono.opacity=.09*forzaAloni;pool.forEach(l=>l.visible=q>=1);spot.forEach(l=>{l.visible=q>=1;l.castShadow=q>=2});polveroso=q>=1},
    ambiente(dentro){interni=dentro},
    piedistallo(root,x,z){creaCono();piedi.push({x,z,d:0});
      const c=new THREE.Mesh(cono,matCono);c.position.set(x,1.85,z);c.renderOrder=3;root.add(c);
      const q=quad('teca',1.5);q.rotation.x=-Math.PI/2;q.position.set(x,.11,z);root.add(q)},
    fonti,
    // luce in (x,y,z); o.terra/o.muro = dove disegnare gli aloni (muro: {x,y,z,ry})
    fonte(root,tipo,x,y,z,o={}){const t=TIPI[tipo];
      fonti.push({x,y,z,t,ph:(x*12.9+z*7.7)%6.28,d:0});
      if(t.terra&&o.terra!==false){const q=quad(tipo,t.terra);q.rotation.x=-Math.PI/2;q.position.set(x,.1,z);root.add(q)}
      if(t.muro&&o.muro){const q=quad(tipo,t.muro);q.rotation.y=o.muro.ry||0;q.position.set(o.muro.x,o.muro.y,o.muro.z);root.add(q)}},
    frame(tempo,cx,cz){
      const peso=scegli(fonti,quante,cx,cz),pesoS=scegli(piedi,spot.length,cx,cz);
      spot.forEach((s,i)=>{const f=piedi[i];if(!f){s.intensity=0;return}
        s.position.set(f.x+.35,4.6,f.z+.35);s.target.position.set(f.x,.6,f.z);s.intensity=40*pesoS(f.d)});
      polvere.p.visible=interni&&polveroso;if(polvere.p.visible)polvere.muovi(tempo,cx,cz);
      for(let i=0;i<quante;i++){const l=pool[i],f=fonti[i];if(!f){l.intensity=0;continue}
        const k=peso(f.d);
        const tr=f.t.fl?1+f.t.fl*(Math.sin(tempo*11+f.ph)*.07+Math.sin(tempo*27+f.ph*3)*.05):1;
        l.position.set(f.x,f.y,f.z);l.color.setHex(f.t.c);l.distance=f.t.d;l.intensity=f.t.i*k*tr}}
  };
}
