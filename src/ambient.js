
// ================= SUONI AMBIENTALI =================
// Tutto generato con Web Audio: nessun file da scaricare, funziona anche offline e nell'app.
const AMB=(()=>{
 const rnd=(a,b)=>a+Math.random()*(b-a),pickR=a=>a[Math.random()*a.length|0];
 const BUF=new WeakMap();
 // rumore di base (bianco, rosa, bruno) in un anello senza scatti
 function noise(c,col){let m=BUF.get(c);if(!m)BUF.set(c,m={});if(m[col])return m[col];
  const n=c.sampleRate*6,f=c.sampleRate/2|0,x=new Float32Array(n+f);let b0=0,b1=0,b2=0,br=0;
  for(let i=0;i<n+f;i++){const w=Math.random()*2-1;
   if(col=="white")x[i]=w*.5;else if(col=="pink"){b0=.99765*b0+w*.099;b1=.963*b1+w*.2965;b2=.57*b2+w*1.0527;x[i]=(b0+b1+b2+w*.1848)*.16}else{br=(br+.02*w)/1.02;x[i]=br*3.2}}
  const b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);d.set(x.subarray(0,n));
  for(let i=0;i<f;i++){const k=i/f;d[i]=x[i]*Math.sqrt(k)+x[n+i]*Math.sqrt(1-k)}
  return m[col]=b}
 // fondo continuo: rumore filtrato che si gonfia e si sgonfia piano
 function bed(sc,{col="pink",type="lowpass",f=800,q=.7,g=.1,rate=0,depth=0,sweep=0}){const c=sc.c;
  const s=c.createBufferSource();s.buffer=noise(c,col);s.loop=true;
  const fl=c.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;
  const gn=c.createGain();gn.gain.value=g;s.connect(fl).connect(gn).connect(sc.out);s.start(c.currentTime,rnd(0,5));sc.src.push(s);
  if(rate){const o=c.createOscillator(),a=c.createGain(),a2=c.createGain();o.frequency.value=rate*rnd(.8,1.2);a.gain.value=g*depth;a2.gain.value=sweep;o.connect(a).connect(gn.gain);o.connect(a2).connect(fl.frequency);o.start();sc.src.push(o)}}
 function pan(sc,p){if(!sc.c.createStereoPanner)return sc.out;const n=sc.c.createStereoPanner();n.pan.value=p;n.connect(sc.out);return n}
 // una nota: frequenza (con eventuale scivolata), attacco, coda
 function tone(sc,out,t,f,{to,d=.2,g=.1,a=.01,type="sine"}={}){const c=sc.c,o=c.createOscillator(),gn=c.createGain();o.type=type;
  o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);
  gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(g,t+a);gn.gain.exponentialRampToValueAtTime(.0001,t+a+d);
  o.connect(gn).connect(out);o.start(t);o.stop(t+a+d+.05)}
 // un soffio di rumore (scoppiettio, goccia, onda, passo)
 function puff(sc,out,t,{col="white",type="bandpass",f=2000,q=1,g=.1,a=.002,d=.05}){const c=sc.c,s=c.createBufferSource(),fl=c.createBiquadFilter(),gn=c.createGain();
  s.buffer=noise(c,col);fl.type=type;fl.frequency.value=f;fl.Q.value=q;gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(g,t+a);gn.gain.exponentialRampToValueAtTime(.0001,t+a+d);
  s.connect(fl).connect(gn).connect(out);s.start(t,rnd(0,4));s.stop(t+a+d+.05)}
 // ---- versi e rumori che capitano ogni tanto ----
 const ev=(every,fn,first)=>({every,fn,first});
 const birds=(every=[1.5,5],g=.05)=>ev(every,(sc,t)=>{const o=pan(sc,rnd(-.8,.8)),f=rnd(2200,4200),n=2+Math.random()*5|0,k=pickR([1.35,.72,1.12]),gap=rnd(.09,.17);for(let i=0;i<n;i++)tone(sc,o,t+i*gap,f*rnd(.95,1.05),{to:f*k,d:rnd(.05,.1),g:g*rnd(.5,1)})},.6);
 const crickets=(g=.018,f=4400)=>ev([.5,1.4],(sc,t)=>{const o=pan(sc,rnd(-.7,.7)),ff=f*rnd(.96,1.04);for(let i=0;i<4;i++)tone(sc,o,t+i*.055,ff,{d:.03,a:.006,g})},.2);
 const cicadas=(g=.014)=>ev([3,8],(sc,t)=>{const o=pan(sc,rnd(-.8,.8)),n=30+Math.random()*30|0;for(let i=0;i<n;i++)puff(sc,o,t+i*.045,{f:6200,q:9,g:g*4*Math.sin(Math.PI*(i+1)/(n+1)),d:.03})},1);
 const fire=(g=.12)=>ev([.04,.35],(sc,t)=>puff(sc,pan(sc,rnd(-.3,.3)),t,{f:rnd(1200,4500),q:rnd(1,4),g:g*Math.pow(Math.random(),2),d:rnd(.008,.035)}),0);
 const drops=(every=[.6,2.5],g=.05)=>ev(every,(sc,t)=>{const f=rnd(700,1500);tone(sc,pan(sc,rnd(-.6,.6)),t,f,{to:f*1.9,d:.09,g:g*rnd(.4,1),a:.004})},.3);
 const chimes=(every=[3,9],notes=[1047,1175,1319,1568,1760],g=.03)=>ev(every,(sc,t)=>{const o=pan(sc,rnd(-.6,.6)),n=1+Math.random()*3|0;for(let i=0;i<n;i++){const f=pickR(notes),tt=t+i*rnd(.15,.45);tone(sc,o,tt,f,{d:2.2,g});tone(sc,o,tt,f*2.76,{d:.8,g:g*.35})}},1.5);
 const gong=(every=[18,35],f=146,g=.07)=>ev(every,(sc,t)=>[[1,1,6],[2.04,.45,4],[2.98,.25,2.5]].forEach(([m,k,d])=>tone(sc,sc.out,t,f*m,{d,g:g*k,a:.03})),4);
 const gulls=(every=[5,13],g=.035)=>ev(every,(sc,t)=>{const o=pan(sc,rnd(-.8,.8)),n=2+Math.random()*3|0;for(let i=0;i<n;i++){const tt=t+i*.38;tone(sc,o,tt,950,{to:1500,d:.08,g:g*.6,type:"triangle"});tone(sc,o,tt+.08,1500,{to:900,d:.22,g,type:"triangle"})}},2);
 const crows=(every=[6,15],g=.022)=>ev(every,(sc,t)=>{const o=pan(sc,rnd(-.8,.8)),lp=sc.c.createBiquadFilter();lp.type="bandpass";lp.frequency.value=1100;lp.Q.value=1.5;lp.connect(o);const n=2+Math.random()*2|0;for(let i=0;i<n;i++)tone(sc,lp,t+i*.42,rnd(520,600),{to:380,d:.24,g:g*3,a:.03,type:"sawtooth"})},2.5);
 const owl=(every=[9,20],g=.05)=>ev(every,(sc,t)=>{const o=pan(sc,rnd(-.7,.7));[[0,.2],[.45,.12],[.65,.45]].forEach(([dt,d])=>tone(sc,o,t+dt,390,{to:360,d,g,a:.05}))},3);
 const drum=(every=[8,16],g=.13)=>ev(every,(sc,t)=>{const o=pan(sc,rnd(-.4,.4));[0,.28,.56,.7,1.12].forEach((dt,i)=>tone(sc,o,t+dt,i%2?150:105,{to:60,d:.22,g:g*(i?.7:1),a:.008}))},3.5);
 const knock=(every=[7,12],g=.09)=>ev(every,(sc,t)=>{const o=pan(sc,.4);puff(sc,o,t,{f:900,q:8,g:g*3,d:.07});tone(sc,o,t,520,{to:430,d:.12,g})},2);
 const hooves=(every=[10,22],g=.1)=>ev(every,(sc,t)=>{const o=pan(sc,rnd(-.6,.6));for(let i=0;i<8;i++)for(const [dt,k] of [[0,.6],[.09,.8],[.18,1]])puff(sc,o,t+i*.36+dt,{col:"brown",type:"lowpass",f:500,g:g*3*k*Math.sin(Math.PI*(i+.5)/8),d:.07})},4);
 const hammer=(every=[6,14],g=.03)=>ev(every,(sc,t)=>{const o=pan(sc,rnd(-.8,.8)),f=rnd(1700,2100),n=2+Math.random()*3|0;for(let i=0;i<n;i++){puff(sc,o,t+i*.5,{f:3500,q:2,g,d:.02});tone(sc,o,t+i*.5,f,{d:.25,g:g*.7,a:.002})}},3);
 // brusio di gente: tante sillabe sfocate
 const chatter=(g=.035,every=[.07,.25])=>ev(every,(sc,t)=>puff(sc,pan(sc,rnd(-.9,.9)),t,{col:"pink",f:rnd(250,900),q:rnd(3,7),g:g*rnd(.3,1),a:.04,d:rnd(.08,.22)}),0);
 // ---- fondi ----
 const wind=(g=.1,f=450)=>({col:"pink",type:"bandpass",f,q:.8,g,rate:.09,depth:.7,sweep:f*.45});
 const water=(g=.05,f=1400)=>({col:"pink",type:"bandpass",f,q:.6,g,rate:.6,depth:.2,sweep:250});
 const sea=(g=.3)=>({col:"brown",f:700,g,rate:.11,depth:.85,sweep:450});
 const rain=(g=.07)=>({col:"white",type:"bandpass",f:3200,q:.5,g,rate:.05,depth:.3});
 const room_=(g=.1)=>({col:"brown",f:260,g});
 const fountain=(g=.07)=>({col:"white",type:"bandpass",f:2600,q:.7,g,rate:1.7,depth:.18,sweep:300});
 // ---- un paesaggio per ogni zona del museo ----
 const Z={
  ext:[[wind(.06,500),fountain(.025)],[birds([1,4]),drops([.5,1.5],.02)]],
  hall:[[room_(.09)],[chatter(.022),chimes([14,30],[523,659,784],.012)]],
  hall1:[[room_(.09),wind(.02,300)],[chatter(.018),gong([25,45],220,.035)]],
  preistoria:[[wind(.07,350)],[fire(.14),owl([12,26],.035),crickets(.008)]],
  sumeri:[[water(.05,900),wind(.04)],[birds([3,9],.035),hammer([9,20],.02)]],
  assiri:[[wind(.08,400)],[drum([10,22],.09),hammer([7,16]),crows([14,30])]],
  babilonesi:[[water(.045,1100),room_(.05)],[birds([3,9],.035),chimes([9,20],[440,523,659,698],.022),chatter(.012,[.2,.7])]],
  egitto:[[wind(.1,380),water(.025,800)],[birds([5,14],.03),crickets(.008,3800),chimes([14,28],[587,698,880],.018)]],
  persia:[[wind(.05,500),fountain(.035)],[birds([3,9],.035),chimes([8,18],[659,740,880,988,1175],.022)]],
  indo:[[water(.06,1000)],[birds([2,6],.04),drops([1,4],.03),chatter(.01,[.3,.9])]],
  vedica:[[wind(.035)],[birds([1.5,5],.04),fire(.06),chimes([12,24],[392,587,784],.02)]],
  maurya:[[water(.03,900),wind(.04)],[birds([2,7],.04),gong([14,28],174,.06)]],
  hindukush:[[wind(.16,600),wind(.07,1100)],[crows([10,24],.016),chimes([9,18],[880,988,1319],.016)]],
  cina:[[wind(.03),water(.02,1200)],[chimes([4,11]),gong([20,40]),crickets(.008)]],
  han:[[wind(.05,500)],[chimes([6,14],[587,659,880,988],.025),hooves([14,28],.07),gong([22,44],196,.05)]],
  giappone:[[water(.035,1600),wind(.03)],[knock(),cicadas(),drops([1,3],.03),birds([6,14],.03)]],
  micenei:[[sea(.28),wind(.035)],[gulls()]],
  fenici:[[sea(.24),water(.015,1800)],[gulls([4,10]),hammer([9,18],.02),drum([22,40],.05)]],
  etruschi:[[wind(.035)],[birds([2,6],.04),crickets(.012),cicadas(.008),hammer([12,26],.018)]],
  roma:[[room_(.07),fountain(.028)],[chatter(.04),hooves([14,30],.08),birds([5,12],.03),hammer([10,22],.02)]],
  sciti:[[wind(.15,420)],[hooves([7,16],.11),crows([12,28])]],
  celti:[[rain(.045),wind(.07,350)],[drops([.15,.6],.02),crows([9,20]),owl([18,35],.03)]],
  nok:[[wind(.035)],[cicadas(.018),crickets(.012,5200),birds([2.5,7],.045),drum([14,28],.1)]]};
 // le zone hanno più o meno lo stesso volume
 const TRIM={ext:3.02,hall:1.26,hall1:1.11,preistoria:2.69,sumeri:3.24,assiri:2.26,babilonesi:2.57,egitto:1.95,persia:3.27,indo:3.72,vedica:5.25,maurya:2.11,hindukush:1.2,cina:2.0,han:2.32,giappone:4.62,micenei:0.45,fenici:0.53,etruschi:4.62,roma:2.07,sciti:1.36,celti:2.0,nok:3.85};
 // una scena suona dentro il suo volume, così si passa da una zona all'altra in dissolvenza
 function scene(c,dest,zone){const [beds,evs]=Z[zone]||Z.hall,out=c.createGain(),sc={c,out,zone,src:[],ev:[]},trim=c.createGain();trim.gain.value=TRIM[zone]||2;out.connect(trim).connect(dest);
  beds.forEach(b=>bed(sc,b));sc.ev=evs.map(e=>({...e,at:c.currentTime+(e.first??1)*rnd(.6,1.4)}));return sc}
 const pump=(sc,until)=>sc.ev.forEach(e=>{if(e.at<sc.c.currentTime)e.at=sc.c.currentTime;while(e.at<until){e.fn(sc,e.at);e.at+=rnd(e.every[0],e.every[1])}});
 // ---- regia ----
 let c=null,master,cur=null,fnt=null;
 const pref=()=>{try{const v=localStorage.getItem("amb");return v==null?"2":v}catch(e){return "2"}};
 const zoneOf=()=>(typeof LAY!="undefined"&&LAY[room]?regKey(room,hero.gx,hero.gy):room).replace(/_c$/,"").replace(/^(?!hall1)(.*?)\d+$/,"$1");
 const speaking=()=>!!(TTS.au&&!TTS.au.paused)||(TTS.ok&&speechSynthesis.speaking);
 const active=()=>S.voice&&pref()!="0"&&!document.hidden&&!!document.getElementById("world");
 function tick(){if(!c)return;
  if(!active()){if(c.state=="running"){master.gain.setTargetAtTime(0,c.currentTime,.05);if(!tick.z)tick.z=setTimeout(()=>{tick.z=0;if(!active())c.suspend()},300)}return}
  if(c.state!="running"){c.resume().catch(()=>{});return}
  const now=c.currentTime,z=zoneOf();
  if(!cur||cur.zone!=z){const old=cur;
   if(old){old.out.gain.setTargetAtTime(0,now,.45);setTimeout(()=>{old.src.forEach(s=>{try{s.stop()}catch(e){}});old.out.disconnect()},2500)}
   cur=scene(c,master,z);cur.out.gain.setValueAtTime(0,now);cur.out.gain.setTargetAtTime(1,now,.6);
   // nell'atrio la fontana della rotonda si sente di più quando ci si avvicina
   fnt=null;if(z=="hall"||z=="hall1"){const s={c,out:c.createGain(),src:cur.src};s.out.gain.value=0;s.out.connect(cur.out);bed(s,fountain(.11));fnt=s.out}}
  if(fnt){const d=Math.hypot(hero.gx-HALL_N/2,hero.gy-HALL_N/2);fnt.gain.setTargetAtTime(Math.max(0,Math.min(1,(24-d)/20)),now,.2)}
  // voce dell'insegnante: il sottofondo quasi sparisce; finestra aperta: si abbassa
  const duck=speaking()?.1:paused?.35:1;
  master.gain.setTargetAtTime(duck*(pref()=="1"?.4:1),now,duck<1?.12:.5);
  pump(cur,now+1.5)}
 // il browser lascia partire l'audio solo dopo un tocco o un tasto
 function wake(){if(!active())return;const A=window.AudioContext||window.webkitAudioContext;if(!A)return;
  if(!c){c=new A();master=c.createGain();master.gain.value=0;master.connect(c.destination);setInterval(tick,200)}
  if(c.state!="running")c.resume().catch(()=>{})}
 ["pointerup","keydown","click"].forEach(e=>addEventListener(e,wake,true));
 document.addEventListener("visibilitychange",()=>tick());
 return{pref,set(v){try{localStorage.setItem("amb",v)}catch(e){}wake();tick()},zones:Object.keys(Z),scene,pump,
  get state(){return{ctx:c&&c.state,zone:cur&&cur.zone,vol:master&&master.gain.value}}}
})();
