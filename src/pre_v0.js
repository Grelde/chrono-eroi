// Helper compatto per scrivere lezioni (sala 5)
const MK=(t,d,nOld,txt,f,h,mid,cur,ord,sc,x)=>({t,d,nOld,txt,
 f:f.map(a=>Q(a[0],a[1],a[2],a[3]||("Risposta: "+a[1]+"."))),
 h:(h||[]).map(a=>Q(a[0],a[1],a[2],a[3]||("Risposta: "+a[1]+"."))),
 mid:{t:mid[0],txt:[mid[1],mid[2]]},cur,ord:{items:ord,ex:"In ordine."},
 sc:{q:sc[0],ok:sc[1],bad:sc[2].split("|"),ex:sc[3]||("Risposta: "+sc[1]+".")},
 xs:[{k:"ind",c:x[0],ok:x[1],bad:x[2].split("|"),ex:"Era: "+x[1]+"."},LEG(x[3],x[4]),MEM(x[5])]});
