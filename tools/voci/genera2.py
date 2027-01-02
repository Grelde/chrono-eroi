#!/usr/bin/env python3
"""Genera le voci Gemini accorpando più letture (stessa voce) in una richiesta, poi le divide.
Una richiesta contiene fino a ~8000 caratteri (circa 9 minuti di audio); il limite di Google è di 100 richieste al giorno,
quindi in un giorno si fanno ~1000 letture. La divisione usa faster-whisper (HF_HUB_DISABLE_XET=1 per scaricare il modello).
Uso: HF_HUB_DISABLE_XET=1 GEMINI_API_KEY=... python3 tools/voci/genera2.py unita.json [max_richieste]
Riprende da solo (salta i file già presenti). Output: voci/<f|m>/<chiave>.mp3"""
import os,sys,json,base64,subprocess,time,threading,urllib.request,urllib.error
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from dividi import dividi
from concurrent.futures import ThreadPoolExecutor
KEY=os.environ['GEMINI_API_KEY'];MODEL=os.environ.get("MODEL","gemini-3.8-flash-tts");GAP=float(os.environ.get("GAP","6.5"))
MAXCH=int(os.environ.get("MAXCH","8000"));MAXU=int(os.environ.get("MAXU","30"))
VOICE={"f":"Leda","m":"Orus"}
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..","..","voci")
nxt=[0.0];tl=threading.Lock();asr=threading.Lock();done=[0]
def chiama(txt,voice):
    body={"contents":[{"parts":[{"text":txt}]}],"generationConfig":{"responseModalities":["AUDIO"],"speechConfig":{"voiceConfig":{"prebuiltVoiceConfig":{"voiceName":voice}}}}}
    for tent in range(6):
        with tl:
            w=nxt[0]-time.time();nxt[0]=max(nxt[0],time.time())+GAP
        if w>0:time.sleep(w)
        r=urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent",json.dumps(body).encode(),{"Content-Type":"application/json","x-goog-api-key":KEY})
        try:
            d=json.load(urllib.request.urlopen(r,timeout=900))
            return base64.b64decode(d['candidates'][0]['content']['parts'][0]['inlineData']['data'])
        except urllib.error.HTTPError as e:
            msg=e.read().decode()[:300]
            if e.code==429 and "per_day" in msg:print("LIMITE GIORNALIERO",flush=True);return "LIMITE"
            if e.code==403:print("ERRORE 403 (pagamento?)",msg,flush=True);return "LIMITE"
            time.sleep(10*(tent+1))
        except Exception:time.sleep(5*(tent+1))
    return None
def scrivi(k,pcm):
    f=os.path.join(OUT,k+".mp3");os.makedirs(os.path.dirname(f),exist_ok=True)
    pcm=pcm[:-int(0.05*24000)*2] if len(pcm)>24000*2 else pcm
    subprocess.run(["ffmpeg","-loglevel","error","-y","-f","s16le","-ar","24000","-ac","1","-i","-","-codec:a","libmp3lame","-b:a","24k",f+".tmp.mp3"],input=pcm,check=True)
    os.replace(f+".tmp.mp3",f)
def lavora(batch):
    testi=[t for k,t in batch];voice=VOICE[batch[0][0][0]]
    pcm=chiama("\n\n".join(testi),voice)
    if pcm=="LIMITE":return "LIMITE"
    if not pcm or len(pcm)/48000<sum(map(len,testi))/15/2:print("FALLITO lotto",batch[0][0],flush=True);return None
    pcm=pcm[:-int(0.22*24000)*2]  # rumore finale del modello
    with asr:r=dividi(pcm,testi) if len(batch)>1 else ([pcm],None)
    if not r:print("ALLINEAMENTO NON RIUSCITO",batch[0][0],len(batch),"letture",flush=True);return None
    for (k,t),seg in zip(batch,r[0]):scrivi(k,seg)
    with tl:
        done[0]+=len(batch);print(done[0],"letture pronte",flush=True)
if __name__=="__main__":
    unita=json.load(open(sys.argv[1]));lim=int(sys.argv[2]) if len(sys.argv)>2 else None
    todo=[(k,t) for k,t in unita.items() if not os.path.exists(os.path.join(OUT,k+".mp3"))]
    batches=[]
    for g in "fm":
        cur=[];n=0
        for k,t in [x for x in todo if x[0][0]==g]:
            if cur and (n+len(t)>MAXCH or len(cur)>=MAXU):batches.append(cur);cur=[];n=0
            cur.append((k,t));n+=len(t)
        if cur:batches.append(cur)
    if lim:batches=batches[:lim]
    print(len(todo),"letture da generare in",len(batches),"richieste",flush=True)
    with ThreadPoolExecutor(int(os.environ.get("PAR","3"))) as ex:res=list(ex.map(lavora,batches))
    print("finito",flush=True)
