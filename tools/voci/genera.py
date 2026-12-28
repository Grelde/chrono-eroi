#!/usr/bin/env python3
"""Genera le voci Gemini (Leda=donne, Orus=uomini) per i testi estratti da estrai.js.
Uso: GEMINI_API_KEY=... python3 tools/voci/genera.py unita.json [limite]
Riprende da dove era rimasto (salta i file già presenti). Output: voci/<f|m>/<chiave>.mp3"""
import os,sys,json,base64,subprocess,time,urllib.request,urllib.error,threading
from concurrent.futures import ThreadPoolExecutor
KEY=os.environ['GEMINI_API_KEY'];MODEL=os.environ.get("MODEL","gemini-3.8-flash-tts");GAP=float(os.environ.get("GAP","6.5"));nxt=[0.0];tl=threading.Lock()
VOICE={"f":"Leda","m":"Orus"}
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..","..","voci")
unita=json.load(open(sys.argv[1]));lim=int(sys.argv[2]) if len(sys.argv)>2 else None
todo=[(k,t) for k,t in unita.items() if not os.path.exists(os.path.join(OUT,k+".mp3"))]
if lim:todo=todo[:lim]
print(len(todo),"da generare",flush=True);done=[0];lock=threading.Lock()
def call(txt,voice):
    body={"contents":[{"parts":[{"text":txt}]}],"generationConfig":{"responseModalities":["AUDIO"],"speechConfig":{"voiceConfig":{"prebuiltVoiceConfig":{"voiceName":voice}}}}}
    for tent in range(8):
        with tl:  # limite di richieste al minuto: una partenza ogni GAP secondi
            w=nxt[0]-time.time();nxt[0]=max(nxt[0],time.time())+GAP
        if w>0:time.sleep(w)
        r=urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent",json.dumps(body).encode(),{"Content-Type":"application/json","x-goog-api-key":KEY})
        try:
            d=json.load(urllib.request.urlopen(r,timeout=180))
            return base64.b64decode(d['candidates'][0]['content']['parts'][0]['inlineData']['data'])
        except urllib.error.HTTPError as e:
            if e.code in(429,500,503):time.sleep(10*(tent+1));continue
            raise
        except Exception:time.sleep(5*(tent+1))
    return None
def job(kt):
    k,t=kt;pcm=call(t,VOICE[k[0]])
    # durata minima plausibile: ~ 1 s ogni 14 caratteri, accettiamo almeno metà
    if not pcm or len(pcm)/48000<len(t)/14/2:print("FALLITO",k,flush=True);return
    f=os.path.join(OUT,k+".mp3");os.makedirs(os.path.dirname(f),exist_ok=True)
    pcm=pcm[:-int(0.22*24000)*2]  # il modello aggiunge un rumore negli ultimi 0,2 s
    subprocess.run(["ffmpeg","-loglevel","error","-y","-f","s16le","-ar","24000","-ac","1","-i","-","-codec:a","libmp3lame","-b:a","24k",f+".tmp.mp3"],input=pcm,check=True)
    os.replace(f+".tmp.mp3",f)
    with lock:
        done[0]+=1
        if done[0]%20==0:print(done[0],"/",len(todo),flush=True)
with ThreadPoolExecutor(int(os.environ.get("PAR","4"))) as ex:list(ex.map(job,todo))
print("finito",flush=True)
