#!/usr/bin/env python3
"""Ripara gli mp3 generati col vecchio metodo (istruzione parlata all'inizio, rumore negli ultimi 0,2 s).
Taglia la frase iniziale (primo silenzio >= 0,8 s entro i primi 7 s) e gli ultimi 0,22 s, senza ricodificare.
Uso: python3 tools/voci/ripara.py file.mp3... ; stampa i file dove non ha trovato l'istruzione."""
import sys,subprocess,array,math,os
W=0.05
def rms(a,sr,w=W):
    n=int(sr*w);return [math.sqrt(sum(x*x for x in a[i:i+n])/n) for i in range(0,len(a)-n,n)]
for f in sys.argv[1:]:
    p=subprocess.run(["ffmpeg","-loglevel","error","-i",f,"-f","s16le","-ar","24000","-ac","1","-"],capture_output=True).stdout
    a=array.array('h');a.frombytes(p);dur=len(a)/24000;r=rms(a,24000)
    start=0.0;i=0;lim=int(7/W)
    # primo silenzio lungo
    while i<min(lim,len(r)):
        if r[i]<400:
            j=i
            while j<len(r) and r[j]<400:j+=1
            if (j-i)*W>=0.8 and i*W>=0.8:start=max(j*W-0.2,0);break
            i=j
        else:i+=1
    if start==0:print("ISTRUZIONE NON TROVATA",f)
    out=f+".fix.mp3"
    subprocess.run(["ffmpeg","-loglevel","error","-y","-ss","%.3f"%start,"-i",f,"-t","%.3f"%(dur-start-0.22),"-c","copy",out],check=True)
    os.replace(out,f)
