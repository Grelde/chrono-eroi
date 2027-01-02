// Controlli automatici sulle lezioni del gioco costruito (index.html).
// Uso: python3 src/build.py && node tools/lezioni/controlla.js [ala ...] [--avvisi] [--tutto]
//   ala: id delle stanze senza numero (giappone, nok, roma...). Senza argomenti: tutto il gioco.
//   Senza --avvisi mostra gli errori e solo il conteggio degli avvisi. --tutto non taglia gli elenchi.
const {chromium}=require('playwright');const path=require('path');
const args=process.argv.slice(2),wings=args.filter(a=>!a.startsWith('--'));
const WARN=args.includes('--avvisi'),ALL=args.includes('--tutto');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const boot=[];
p.on('pageerror',e=>boot.push(e.message));
await p.goto('file://'+path.resolve(__dirname,'../../index.html'));await p.waitForTimeout(3000);
if(boot.length){console.log('ERRORI JavaScript all\'avvio:\n'+boot.join('\n'));process.exit(1)}
const r=await p.evaluate(wings=>{const E={},W={},add=(o,k,v)=>(o[k]=o[k]||[]).push(v);
 const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/[^\p{L}\p{N}+\-<>=%°½¼¾]+/gu,' ').trim();
 const seenId={};const inWing=x=>!wings.length||wings.includes((x.rm0||x.room||'').replace(/\d*(_c)?$/,''));
 for(const x of [...NPCS,...OBJS]){const prima=seenId[x.id];if(prima&&(inWing(x)||inWing(prima)))add(E,'id doppio',`${x.id} (${prima.room}, ${x.room})`);seenId[x.id]=x}
 let nl=0,nq=0,nt=0,lunghe=0;
 for(const n of NPCS){const wing=(n.rm0||n.room||'').replace(/\d+$/,'');if(wings.length&&!wings.includes(wing))continue;
  const L=n.lessons||[];if(!L.length)continue;nt++;
  if(n.lv&&L.length!=15)add(E,'insegnante senza 15 lezioni',`${n.id}: ${L.length}`);
  const titles=new Set();
  L.forEach((l,i)=>{const at=`${n.id} L${i+1}`;nl++;
   if(titles.has(norm(l.t)))add(E,'titolo ripetuto',`${at} «${l.t}»`);titles.add(norm(l.t));
   if(!l.txt||!l.txt.length||l.txt.some(t=>!t||!t.trim()))add(E,'testo mancante',at);
   const qs=[...(l.f||[]),...(l.h||[])];if(l.sc)qs.push([l.sc.q,l.sc.ok,l.sc.bad,l.sc.ex]);
   if((l.f||[]).length<6)add(E,'meno di 6 domande',at);
   const here=new Set();
   // una domanda presente sia tra le normali (f) sia tra le difficili (h) non è un errore: il gioco la fa una volta sola
   for(const q of qs){const [t,ok,bad]=q;nq++;const w=`${at} «${t}»`;
    if(!t||!ok||!Array.isArray(bad)||!bad.length||bad.some(x=>!x||!x.trim())){add(E,'domanda incompleta',w);continue}
    const opts=[ok,...bad].map(norm);
    if(new Set(opts).size!=opts.length)add(E,'risposte uguali tra loro',`${w}: ${[ok,...bad].join(' | ')}`);
    if(bad.length<3)add(W,'meno di 3 risposte errate',w);
    const k=((l.h||[]).includes(q)?'h:':'f:')+norm(t);if(here.has(k))add(E,'domanda ripetuta nella lezione',w);here.add(k);
    const no=norm(ok);if(no.length>3&&(' '+norm(t)+' ').includes(' '+no+' '))add(W,'risposta scritta nella domanda',`${w} → ${ok}`);
    const max=Math.max(...bad.map(x=>x.length));if(ok.length>max*1.3&&ok.length-max>=8)add(E,'la risposta giusta si riconosce dalla lunghezza',`${w} → ${ok} / ${bad.join(' | ')}`);
    if(ok.length>max)lunghe++;
    if(no.length>8&&bad.some(x=>(' '+norm(x)+' ').includes(' '+no+' ')))add(W,'errata che contiene quella giusta',`${w} → ${ok} / ${bad.join(' | ')}`);}
   if(l.ord&&(l.ord.items.length<3||new Set(l.ord.items.map(norm)).size!=l.ord.items.length))add(E,'ordine con voci mancanti o doppie',at);
   for(const x of l.xs||[]){
    if(x.k=='ind'&&[x.ok,...x.bad].map(norm).some((v,i,a)=>a.indexOf(v)!=i))add(E,'indovinello con risposte uguali',at);
    if(x.k=='mem'&&[0,1].some(j=>new Set(x.p.map(c=>norm(c[j]))).size!=x.p.length))add(W,'memory con due carte uguali (il gioco le accetta, ma confondono)',at);
    if(x.k=='leg'&&x.s.some(s=>!s[0]||!['S','L'].includes(s[1])))add(E,'vero/leggenda senza S o L',at)}
  })}
 for(const o of OBJS){const wing=(o.rm0||o.room||'').replace(/\d+$/,'');if(wings.length&&!wings.includes(wing))continue;
  if(MG[o.id]&&!UQ[o.id])add(W,'gioco di sala senza domanda in UQ',o.id);
  if(UQ[o.id]&&new Set([UQ[o.id][1],...UQ[o.id][2]].map(norm)).size!=UQ[o.id][2].length+1)add(E,'UQ con risposte uguali',o.id)}
 return{E,W,nl,nq,nt,lunghe}},wings);
console.log(`${r.nt} insegnanti, ${r.nl} lezioni, ${r.nq} domande controllate; giusta la più lunga: ${Math.round(100*r.lunghe/(r.nq||1))}%`);
for(const [name,o,show] of [['ERRORI',r.E,true],['AVVISI (da guardare a mano)',r.W,WARN]]){
 const tot=Object.values(o).reduce((s,a)=>s+a.length,0);console.log(`\n${name}: ${tot}`);
 for(const [k,a] of Object.entries(o)){console.log(`- ${k}: ${a.length}`);if(show)for(const v of ALL?a:a.slice(0,15))console.log('    '+v)}}
if(!Object.keys(r.E).length&&wings.length&&!r.nt){console.log('Nessuna ala con questo nome.');process.exit(1)}
await b.close();process.exit(Object.keys(r.E).length?1:0)})();
