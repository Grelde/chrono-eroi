"""Divide un audio che contiene più letture consecutive (stesse voce) nelle singole letture.
Trascrive con faster-whisper (parole con tempi), allinea col testo noto e taglia nel punto di pausa tra una lettura e la successiva.
API: dividi(pcm_bytes, testi) -> lista di segmenti PCM (24 kHz, 16 bit mono) oppure None se l'allineamento non è affidabile."""
import re,difflib,array,unicodedata
_model=None
def _norm(w):
    w=unicodedata.normalize("NFKD",w.lower());w="".join(c for c in w if not unicodedata.combining(c))
    return re.sub(r"[^a-z0-9]","",w)
def _asr(pcm):
    global _model
    import numpy as np
    from faster_whisper import WhisperModel
    if _model is None:_model=WhisperModel("small",device="cpu",compute_type="int8")
    a=np.frombuffer(pcm,dtype=np.int16).astype(np.float32)/32768
    import numpy
    # 24 kHz -> 16 kHz
    idx=numpy.arange(0,len(a)*16000/24000)*24000/16000
    a16=numpy.interp(idx,numpy.arange(len(a)),a).astype(numpy.float32)
    segs,_=_model.transcribe(a16,language="it",word_timestamps=True,beam_size=1,condition_on_previous_text=False,vad_filter=False)
    out=[]
    for s in segs:
        for w in s.words:out.append((_norm(w.word),w.start,w.end))
    return [x for x in out if x[0]]
def dividi(pcm,testi):
    ref=[];bound=[]  # indice in ref della prima parola di ogni testo
    for t in testi:
        bound.append(len(ref));ref+= [x for x in (_norm(w) for w in t.split()) if x]
    hyp=_asr(pcm);hw=[h[0] for h in hyp]
    sm=difflib.SequenceMatcher(None,ref,hw,autojunk=False)
    m={}  # ref idx -> hyp idx
    for blk in sm.get_matching_blocks():
        for k in range(blk.size):m[blk.a+k]=blk.b+k
    if len(m)<0.9*len(ref):return None
    dur=len(pcm)/2/24000;cuts=[0.0]
    for b in bound[1:]:
        # ultima parola trovata prima di b e prima parola trovata da b in poi
        i=b-1
        while i>=0 and i not in m:i-=1
        j=b
        while j<len(ref) and j not in m:j+=1
        if i<0 or j>=len(ref):return None
        e=hyp[m[i]][2];s=hyp[m[j]][1]
        if s<e:return None
        cuts.append((e+s)/2)
    cuts.append(dur)
    a=array.array('h');a.frombytes(pcm)
    return [a[int(cuts[k]*24000):int(cuts[k+1]*24000)].tobytes() for k in range(len(testi))],cuts
