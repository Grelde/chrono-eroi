(async()=>{const l=await(await fetch('http://127.0.0.1:9222/json')).json();const ws=new WebSocket(l.find(t=>t.type=='page').webSocketDebuggerUrl);
ws.onopen=()=>ws.send(JSON.stringify({id:1,method:'Runtime.evaluate',params:{expression:process.argv[2],awaitPromise:true,returnByValue:true}}));
ws.onmessage=e=>{const r=JSON.parse(e.data);if(r.id!=1)return;console.log(JSON.stringify(r.result));ws.close();process.exit(r.result&&!r.result.exceptionDetails?0:1)};
setTimeout(()=>process.exit(1),20000)})().catch(e=>{console.error(e);process.exit(1)});
