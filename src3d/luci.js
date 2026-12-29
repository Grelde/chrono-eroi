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

let alone=null;
function texAlone(){if(alone)return alone;const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
  const g=x.createRadialGradient(64,64,0,64,64,64);[[0,1],[.25,.7],[.5,.36],[.75,.11],[1,0]].forEach(([s,a])=>g.addColorStop(s,`rgba(255,255,255,${a})`));
  x.fillStyle=g;x.fillRect(0,0,128,128);alone=new THREE.CanvasTexture(c);alone.userData.keep=1;return alone}
const MAT=new Map();
function matAlone(tipo){if(!MAT.has(tipo)){const t=TIPI[tipo],m=new THREE.MeshBasicMaterial({color:t.c,map:texAlone(),transparent:true,opacity:t.a,blending:THREE.AdditiveBlending,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-4});m.userData.keep=1;MAT.set(tipo,m)}return MAT.get(tipo)}
const PIANI=new Map();
const piano=r=>{if(!PIANI.has(r)){const g=new THREE.PlaneGeometry(r*2,r*2);g.userData.keep=1;PIANI.set(r,g)}return PIANI.get(r)};
const quad=(tipo,r)=>{const m=new THREE.Mesh(piano(r),matAlone(tipo));m.renderOrder=2;return m};

export function creaLuci(scene,quante){
  const pool=[],fonti=[];
  for(let i=0;i<quante;i++){const l=new THREE.PointLight(0xffffff,0,8,2);pool.push(l);scene.add(l)}
  return{
    svuota(){fonti.length=0;pool.forEach(l=>l.intensity=0)},
    accese(si){pool.forEach(l=>l.visible=si)},
    fonti,
    // luce in (x,y,z); o.terra/o.muro = dove disegnare gli aloni (muro: {x,y,z,ry})
    fonte(root,tipo,x,y,z,o={}){const t=TIPI[tipo];
      fonti.push({x,y,z,t,ph:(x*12.9+z*7.7)%6.28,d:0});
      if(t.terra&&o.terra!==false){const q=quad(tipo,t.terra);q.rotation.x=-Math.PI/2;q.position.set(x,.1,z);root.add(q)}
      if(t.muro&&o.muro){const q=quad(tipo,t.muro);q.rotation.y=o.muro.ry||0;q.position.set(o.muro.x,o.muro.y,o.muro.z);root.add(q)}},
    frame(tempo,cx,cz){
      for(const f of fonti)f.d=Math.hypot(f.x-cx,f.z-cz)-f.t.v;
      fonti.sort((a,b)=>a.d-b.d);
      // la prima esclusa fa da soglia: chi le si avvicina si spegne piano, cosi' non ci sono scatti
      const soglia=fonti.length>quante?fonti[quante].d:1e9,margine=Math.max(1.5,soglia*.3);
      for(let i=0;i<quante;i++){const l=pool[i],f=fonti[i];if(!f){l.intensity=0;continue}
        const k=Math.max(0,Math.min(1,(soglia-f.d)/margine));
        const tr=f.t.fl?1+f.t.fl*(Math.sin(tempo*11+f.ph)*.07+Math.sin(tempo*27+f.ph*3)*.05):1;
        l.position.set(f.x,f.y,f.z);l.color.setHex(f.t.c);l.distance=f.t.d;l.intensity=f.t.i*k*tr}}
  };
}
