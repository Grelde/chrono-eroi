// ===== Aspetto delle schermate (lezioni, dialoghi): ritratti 3D e sfondi del periodo =====
// ritratto 3D dello stesso modello che si vede nel museo; se il 3D non c'è resta il disegno 2D
function port3(id){if(typeof G3=="undefined"||!G3||typeof W3D=="undefined"||!W3D.portrait)return null;
 try{const look=id=="hero"?heroLook():staffLook(NPCS.find(n=>n.id==id));return W3D.portrait(look,id=="hero"?"r":"")}catch(e){return null}}
// scenari disegnati, uno per sala: si vedono dietro la parte alta della schermata
const BGS=(()=>{
 const sky=(a,b)=>`<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="600" height="260" fill="url(#s)"/>`;
 const hills=(c,y,amp)=>`<path d="M0 ${y} Q75 ${y-amp} 150 ${y} T300 ${y} T450 ${y} T600 ${y} V260 H0Z" fill="${c}"/>`;
 const cyp=(x,y,h)=>`<path d="M${x} ${y} q-9 -${h*.55} 0 -${h} q9 ${h*.45} 0 ${h}z" fill="#2f5d3a"/>`;
 const pine=(x,y)=>`<rect x="${x-2}" y="${y-38}" width="4" height="38" fill="#6b4a2b"/><ellipse cx="${x}" cy="${y-42}" rx="26" ry="10" fill="#3d6b3f"/>`;
 const cols=(x,y,n,w,h,c)=>Array.from({length:n},(_,i)=>`<rect x="${x+i*w*1.9}" y="${y-h}" width="${w}" height="${h}" fill="${c}"/>`).join("");
 const palm=(x,y,h)=>`<path d="M${x} ${y} q6 -${h/2} 2 -${h}" stroke="#7a5a32" stroke-width="5" fill="none"/>`+[-60,-20,20,60,100,-100].map(a=>`<ellipse cx="${x+2}" cy="${y-h}" rx="26" ry="6" fill="#3f8a3a" transform="rotate(${a} ${x+2} ${y-h}) translate(18 0)"/>`).join("");
 const sv=b=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 260" preserveAspectRatio="xMidYMax slice">${b}</svg>`;
 return{
  preistoria:sv(sky("#ffcf8a","#ffe9c4")+`<circle cx="480" cy="70" r="34" fill="#fff3c9"/>`+
   `<path d="M60 200 L160 70 L190 80 L290 200Z" fill="#6d4c41"/><path d="M160 70 L190 80 L182 92 L168 90Z" fill="#ff7043"/>`+[0,1,2].map(i=>`<circle cx="${175+i*14}" cy="${52-i*16}" r="${12+i*5}" fill="#9e9e9e" opacity=".55"/>`).join("")+
   hills("#8bc34a",205,26)+`<g fill="#4e6b3a"><ellipse cx="410" cy="182" rx="48" ry="20"/><path d="M440 176 q30 -20 34 -70 q2 -10 10 -8 q6 4 0 14 q-6 40 -32 72z"/><path d="M366 185 q-40 4 -66 -6 q30 0 64 -8z"/><rect x="380" y="190" width="9" height="26"/><rect x="430" y="190" width="9" height="26"/></g>`+
   palm(90,240,80)+palm(540,245,95)+hills("#689f38",238,14)),
  preistoria2:sv(sky("#ffd08a","#fff0cf")+`<circle cx="300" cy="150" r="70" fill="#ffb74d" opacity=".8"/>`+hills("#e0b46a",200,10)+
   [[90,200],[470,195],[300,205]].map(([x,y])=>`<path d="M${x} ${y} q2 -30 -8 -55 M${x} ${y} q2 -30 12 -55" stroke="#5d4030" stroke-width="5" fill="none"/><ellipse cx="${x}" cy="${y-58}" rx="44" ry="11" fill="#5f7d3a"/>`).join("")+hills("#cfa057",236,10)),
  preistoria3:sv(sky("#bfe1ff","#eef7ff")+`<path d="M0 190 L110 70 L190 150 L270 60 L380 170 L470 90 L600 190 V260 H0Z" fill="#90a4ae"/><path d="M110 70 L135 98 L118 96 L96 86Z M270 60 L298 92 L276 90 L250 84Z M470 90 L495 116 L474 112 L452 108Z" fill="#fff"/>`+
   `<g fill="#6d4c41"><ellipse cx="400" cy="196" rx="44" ry="28"/><circle cx="445" cy="180" r="20"/><path d="M455 190 q14 22 4 40" stroke="#6d4c41" stroke-width="9" fill="none"/><rect x="372" y="208" width="12" height="26"/><rect x="412" y="208" width="12" height="26"/></g><path d="M448 196 q26 6 30 -14" stroke="#fffde7" stroke-width="5" fill="none"/>`+hills("#eceff1",232,10)),
  preistoria4:sv(sky("#a7d8ff","#e9f6ff")+hills("#9ccc65",190,22)+`<g stroke="#c5a03f" stroke-width="3">${[0,1,2,3,4].map(i=>`<line x1="${330+i*14}" y1="${200+i*2}" x2="${430+i*14}" y2="${200+i*2}"/>`).join("")}</g>`+
   [[110,210],[190,215]].map(([x,y])=>`<rect x="${x-24}" y="${y-30}" width="48" height="30" fill="#bc8f5f"/><path d="M${x-32} ${y-28} L${x} ${y-62} L${x+32} ${y-28}Z" fill="#a1887f"/><circle cx="${x+4}" cy="${y-78}" r="7" fill="#bdbdbd" opacity=".6"/>`).join("")+hills("#7cb342",240,10)),
  preistoria5:sv(sky("#5b4b8a","#ffb27a")+`<circle cx="300" cy="200" r="46" fill="#ffd27a"/>`+hills("#5d7a45",208,8)+
   [[140,1],[240,0],[360,1],[460,0]].map(([x,t])=>`<rect x="${x-26}" y="${150+t*10}" width="16" height="${58-t*10}" fill="#546e7a"/><rect x="${x+10}" y="${150+t*10}" width="16" height="${58-t*10}" fill="#546e7a"/>${t?"":`<rect x="${x-30}" y="140" width="60" height="12" fill="#607d8b"/>`}`).join("")+hills("#4a6a38",238,6)),
  roma:sv(sky("#9fd3ff","#fff1d6")+hills("#a5c46a",190,30)+`<g fill="#f3e9d6"><path d="M240 110 L300 84 L360 110Z"/><rect x="236" y="110" width="128" height="8"/>${cols(242,178,6,10,60,"#f3e9d6")}<rect x="232" y="178" width="136" height="8"/></g>`+cyp(170,200,70)+cyp(190,205,55)+cyp(420,200,64)+pine(520,215)+hills("#7fa650",236,10)),
  roma2:sv(sky("#8fd0ff","#e8f7ff")+`<rect y="170" width="600" height="90" fill="#2f7fbf"/><path d="M0 182 q30 -6 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0" stroke="#9fd6ff" stroke-width="3" fill="none"/>`+
   `<g transform="translate(240 120)"><path d="M0 60 L130 60 L118 80 L14 80Z" fill="#7b4b2a"/><line x1="64" y1="60" x2="64" y2="0" stroke="#5a3a1a" stroke-width="4"/><path d="M66 6 L110 14 L110 50 L66 54Z" fill="#f4e3c1"/><path d="M130 60 l18 -6 l-10 12z" fill="#7b4b2a"/>${[0,1,2,3,4,5,6].map(i=>`<line x1="${20+i*14}" y1="78" x2="${12+i*14}" y2="96" stroke="#5a3a1a" stroke-width="2"/>`).join("")}</g>`+`<path d="M470 172 l40 -26 l40 26z" fill="#c8b48a"/><rect x="480" y="160" width="10" height="12" fill="#e0d2b0"/>`),
  roma3:sv(sky("#ffc58a","#fff0d8")+hills("#c9a66b",200,8)+`<g fill="#efe2c8">${cols(80,205,4,12,90,"#efe2c8")}<rect x="74" y="108" width="100" height="10"/>${cols(380,205,3,12,70,"#efe2c8")}<rect x="378" y="135" width="56" height="9"/><rect x="456" y="160" width="12" height="45"/></g>`+
   `<path d="M220 205 v-60 h120 v60 h-24 v-30 q-36 -30 -72 0 v30z" fill="#e3d2b0"/>`+cyp(540,215,60)+hills("#b8955c",238,6)),
  roma4:sv(sky("#9bd0ff","#fff3dc")+hills("#9cbf63",205,10)+`<g transform="translate(150 70)"><path d="M0 130 V30 Q150 -10 300 30 V130Z" fill="#d9b98a"/>${[0,1,2].map(r=>Array.from({length:12},(_,i)=>`<path d="M${14+i*23} ${120-r*32} v-14 q8 -10 16 0 v14z" fill="#8a6a45"/>`).join("")).join("")}<path d="M0 30 Q150 -10 300 30 v8 Q150 -2 0 38z" fill="#c9a877"/></g>`+pine(70,225)+pine(540,228)+hills("#86ab52",240,6)),
  roma5:sv(sky("#6f86c9","#ffd8a8")+`<g fill="#e9dcc0"><rect x="70" y="120" width="170" height="90"/><path d="M60 122 L155 80 L250 122Z"/>${[0,1,2,3].map(i=>`<rect x="${86+i*38}" y="140" width="14" height="30" fill="#c7b48f"/>`).join("")}</g>`+
   `<g transform="translate(330 100)" fill="#efe3c8"><rect width="200" height="110"/><rect y="-14" width="200" height="16" fill="#e0d0ae"/><path d="M80 110 v-56 q20 -28 40 0 v56z" fill="#8a7454"/><path d="M22 110 v-36 q14 -18 28 0 v36z M150 110 v-36 q14 -18 28 0 v36z" fill="#8a7454"/></g>`+hills("#7f9a58",236,6)),
  egitto:sv(sky("#ffd27f","#fff2d0")+`<circle cx="470" cy="70" r="30" fill="#fff6d5"/><path d="M60 200 L170 80 L280 200Z" fill="#e2b85c"/><path d="M170 80 L280 200 L210 200Z" fill="#c99a3f"/><path d="M250 200 L330 112 L410 200Z" fill="#e8c26a"/><path d="M330 112 L410 200 L360 200Z" fill="#cfa04a"/>`+
   `<rect y="200" width="600" height="60" fill="#e9cf8e"/><path d="M0 222 q150 -10 300 0 t300 0 V236 q-150 10 -300 0 t-300 0z" fill="#3d8fc4"/>`+palm(470,226,70)+palm(530,230,60)),
  sumeri:sv(sky("#ffcf8a","#fff4dc")+`<circle cx="500" cy="62" r="26" fill="#fff6d5"/><g fill="#d9b77e" stroke="#9a7640" stroke-width="2"><path d="M150 205 H450 V180 H420 V150 H390 V120 H210 V150 H180 V180 H150Z"/><rect x="270" y="92" width="60" height="28"/></g><path d="M300 205 V125" stroke="#9a7640" stroke-width="10"/><rect y="200" width="600" height="60" fill="#d8c28a"/><path d="M0 230 q150 -12 300 0 t300 0 V244 q-150 12 -300 0 t-300 0z" fill="#3d8fc4"/>`+palm(80,226,62)+palm(520,230,60)),
  egitto2:null,
  hall:sv(sky("#cfe7ff","#fff6e8")+`<g fill="#f2eadb"><path d="M150 100 L300 50 L450 100Z"/><rect x="146" y="100" width="308" height="12"/>${cols(160,215,9,14,100,"#f2eadb")}<rect x="140" y="215" width="320" height="12"/></g>`+
   `<rect x="200" y="125" width="20" height="60" fill="#d6334a" opacity=".85"/><rect x="290" y="125" width="20" height="60" fill="#c8743a" opacity=".85"/><rect x="380" y="125" width="20" height="60" fill="#d9a21b" opacity=".85"/>`+pine(80,240)+pine(530,240))
 }})();
BGS.egitto2=BGS.egitto3=BGS.egitto4=BGS.egitto5=BGS.egitto;BGS.sumeri2=BGS.sumeri3=BGS.sumeri4=BGS.sumeri5=BGS.sumeri;BGS.ext=BGS.hall;
const BGTINT={sumeri:"#fbf0dc",preistoria:"#fff1dc",roma:"#fdf1e4",egitto:"#fff6dd",hall:"#f6f2ff"};
function curReg(){try{return lastReg||room||"hall"}catch(e){return "hall"}}
function skinBox(key){key=String(key||"hall");const pf=(key.match(/^[a-z]+/)||["hall"])[0],k=BGS[key]?key:BGS[pf]?pf:"hall";
 if(box.dataset.bg==k)return;box.dataset.bg=k;box.style.setProperty("--bgimg",`url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(BGS[k])}")`);
 box.style.setProperty("--tint",BGTINT[k.replace(/\d+$/,"")]||"#fdf6e9")}
