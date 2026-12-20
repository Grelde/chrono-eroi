// Estrae i testi delle lezioni da leggere ad alta voce: node tools/voci/estrai.js [stanze] > unita.json
// stanze: elenco di prefissi di stanza separati da virgola (default roma,egitto,preistoria)
const {chromium}=require('playwright');const path=require('path');
const rooms=(process.argv[2]||'roma,egitto,preistoria').split(',');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+path.resolve(__dirname,'../../index.html'));await p.waitForTimeout(3000);
const r=await p.evaluate(rooms=>{const out={};
for(const n of NPCS){const rm=(n.rm0||n.room||"").replace(/\d+$/,"");if(!rooms.includes(rm))continue;
 for(const l of (n.lessons||[])){for(const t of [l.txt,l.mid&&l.mid.txt]){if(!t||!t.length)continue;const f=!!n.f;const k=(f?"f":"m")+"/"+TTS.key(TTS.prep(t.join("\n")));out[k]=TTS.prep(t.join("\n"))}}}
return out},rooms);
console.log(JSON.stringify(r));await b.close()})();
