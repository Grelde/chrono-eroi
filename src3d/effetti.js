// Bagliore attorno alle fonti di luce (solo alla qualita' alta).
import * as THREE from 'three';
import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/examples/jsm/postprocessing/OutputPass.js';

export function creaBagliore(renderer,scene,camera){
  const bersaglio=new THREE.WebGLRenderTarget(1,1,{type:THREE.HalfFloatType,samples:4});
  const comp=new EffectComposer(renderer,bersaglio);
  comp.addPass(new RenderPass(scene,camera));
  // soglia ben sopra il bianco: brillano fiamme e lampade (colori spinti oltre 2), non muri, veicoli o vetrine
  comp.addPass(new UnrealBloomPass(new THREE.Vector2(256,256),.25,.4,2.2));
  comp.addPass(new OutputPass());
  const misura=new THREE.Vector2();
  return{misura(){renderer.getSize(misura);comp.setPixelRatio(renderer.getPixelRatio());comp.setSize(misura.x,misura.y)},disegna(){comp.render()}};
}
