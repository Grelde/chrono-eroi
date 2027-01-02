import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import MODELLI from './modelli.js';
import{inflateSync}from'fflate';
import {creaLuci} from './luci.js';
import {creaBagliore} from './effetti.js';
import ABITI from './abiti.js';
import {QUADRI,dipingi,DIPINTO_W,DIPINTO_H} from './dipinti.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {stileDi,pavimento,LATO,fregio,zoccolo,tappeto,passatoia,ombre,setAnisoAmb} from './ambienti.js';
import {setAniso,superficie,tipoDi,PER_NOME,rilievoDa,uvScatola} from './superfici.js';
// Motore 3D del museo: riceve dal gioco la descrizione della stanza e lo stato (persone, eroe) e disegna.
const api={ok:false,room:null};
// di sera il museo vive delle sue lampade; alla qualita' minima (senza luci vere) si torna al giorno
const SERA={cielo:[0xc4ccf0,0x7a6450,.4],sole:0xdfe0ff,forza:1.15,env:.2},GIORNO={cielo:[0xfff6e8,0xb89a6e,.7],sole:0xffe9c4,forza:2.7,env:.35};
const atmosfera=a=>{hemi.color.setHex(a.cielo[0]);hemi.groundColor.setHex(a.cielo[1]);hemi.intensity=a.cielo[2];sun.color.setHex(a.sole);sun.intensity=a.forza;scene.environmentIntensity=a.env};
// vetro delle teche: quasi invisibile al centro; si riconosce dagli spigoli chiari e da due riflessi di traverso
const VETRO=new THREE.MeshBasicMaterial({transparent:true,depthWrite:false});VETRO.userData.keep=1;
const giroUV=(g,n)=>{const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,u.getX(i)*n);return g};
const vetrata=()=>tex(256,256,(c,w,h)=>{c.fillStyle='rgba(190,230,255,.1)';c.fillRect(0,0,w,h);
 for(const[x,l,a]of[[.22,.12,.48],[.43,.045,.36]]){const g=c.createLinearGradient(0,h,0,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.6,`rgba(255,255,255,${a})`);g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.beginPath();c.moveTo(x*w,h);c.lineTo((x+l)*w,h);c.lineTo((x+l+.3)*w,0);c.lineTo((x+.3)*w,0);c.fill()}
 c.strokeStyle='rgba(225,246,255,.85)';c.lineWidth=8;c.strokeRect(4,4,w-8,h-8)},[1,1]);
// con il bagliore le parti che brillano vanno oltre il bianco
const brillare=q=>{BASIC.forEach(m=>m.color.copy(m.userData.base).multiplyScalar(q>=2?3.6:1))};
let ANISO=4,bagliore=null,riflessi=null,luci,hemi,fades=[],renderer,scene,camera,sun,host,glc,root,hl,pickables=[],people=new Map(),hero=null,dynObjs=[],spinners=[];
const cam={x:0,z:0,zoom:1},tmp=new THREE.Vector3();
const gm=new THREE.DataTexture(new Uint8Array([90,90,90,255,170,170,170,255,225,225,225,255,255,255,255,255]),4,1,THREE.RGBAFormat);gm.minFilter=gm.magFilter=THREE.NearestFilter;gm.needsUpdate=true;
const col=c=>{if(typeof c=='string'&&c[0]=='#'&&c.length==5)c=c.slice(0,4);return new THREE.Color(c||'#cccccc')};
const mats=new Map(),PBR=new Set();
// materiale PBR: colore + superficie (rilievo, ruvidezza, metallo). box = le UV si calcolano a scatola
// materiale con clearcoat se la superficie ne ha (costa di piu': spento alla qualita' minima)
function lucida(o,cc,ccr){if(!cc)return new THREE.MeshStandardMaterial(o);const m=new THREE.MeshPhysicalMaterial({...o,clearcoat:api.q===0?0:cc,clearcoatRoughness:ccr,envMap:riflessi,envMapIntensity:.42});m.userData.cc=cc;return m}
function pbr(c,o={},tipo){const t=superficie(tipo||tipoDi(c));const m=lucida({color:col(c),roughness:t.roughness,metalness:t.metalness,...o},t.cc,t.ccr);
 if(t.map&&!o.map){m.map=t.map;m.normalMap=t.normalMap;m.roughnessMap=t.roughnessMap;m.userData.box=1;m.userData.nm=t.normalMap}return m}
const M=(c,o={},tipo)=>{const k=c+JSON.stringify(o)+(tipo||'');if(!mats.has(k)){const m=pbr(c,o,tipo);m.userData.keep=1;mats.set(k,m)}return mats.get(k)};
let OLD=false;
const rbc=new Map();const RB=(w,h,d,r=.08)=>{const k=[w,h,d,r].join();if(!rbc.has(k)){const g=new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/2-.001,h/2-.001,d/2-.001));g.userData.keep=1;rbc.set(k,g)}return rbc.get(k)};
// modelli fatti con i Geometry Nodes di Blender (tools/blender/museo.py): si decodificano una volta sola
const gnc=new Map();
// ogni modello e' compresso (kit.comprimi): si scompatta la prima volta che serve
function scompatta({m,z}){const b=inflateSync(Uint8Array.from(atob(z),c=>c.charCodeAt(0)));let o=0;
 return m.map(([c,nv,ni])=>{const n=nv*3+ni,P=new Float32Array(nv*3),N=new Float32Array(nv*3),I=new Uint16Array(ni);
  const leggi=k=>{const u=b[o+k]|b[o+n+k]<<8;return(u>>>1)^-(u&1)};
  for(let a=0,k=0;a<3;a++){let q=0;for(let v=0;v<nv;v++,k++){q=(q+leggi(k))<<16>>16;P[v*3+a]=q/1000}}
  for(let j=0,nuovo=0;j<ni;j++){const i=nuovo-leggi(nv*3+j);I[j]=i;if(i===nuovo)nuovo++}
  o+=n*2;for(let a=0;a<3;a++){let q=0;for(let v=0;v<nv;v++){q=(q+b[o++])<<24>>24;N[v*3+a]=q/127}}
  return{c,P,N,I}})}
function gnParts(nome){if(!gnc.has(nome))gnc.set(nome,scompatta(MODELLI[nome]).map(p=>{const g=new THREE.BufferGeometry();
 g.setAttribute('position',new THREE.BufferAttribute(p.P,3));
 g.setAttribute('normal',new THREE.BufferAttribute(p.N,3));
 g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(g.attributes.position.count*2),2));
 g.setIndex(new THREE.BufferAttribute(p.I,1));const n=uvScatola(g.toNonIndexed());g.dispose();n.userData.keep=1;return{g:n,c:p.c}}));return gnc.get(nome)}
const BASIC=new Map();const luce=c=>{if(!BASIC.has(c)){const m=new THREE.MeshBasicMaterial({color:col(c)});m.userData.keep=1;m.userData.base=m.color.clone();if(api.q>=2)m.color.multiplyScalar(3.6);BASIC.set(c,m)}return BASIC.get(c)};
// monta un modello dentro un gruppo. pal = colori per i nomi '@...'; mat = materiale su misura (pareti che sfumano)
function gn(g,nome,{x=0,y=0,z=0,rx=0,ry=0,rz=0,s=1,sx,sy,sz,pal={},cast=true,rec=true,ol=OLD,mat}={}){const o=new THREE.Group();o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.scale.set(sx??s,sy??s,sz??s);
 const fatte=[];gnParts(nome).forEach(p=>{const em=p.c[0]=='!',c=p.c[0]=='@'?pal[p.c.slice(1)]||'#cccccc':em?'#'+p.c.slice(1):p.c;const tipo=p.c[0]=='@'?PER_NOME[p.c.slice(1)]:undefined;const m=mesh(p.g,mat?mat(c,{},tipo):em?luce(c):M(c,{},tipo),0,0,0,cast&&!em,rec,ol&&!em);o.add(m);fatte.push(m)});
 // le mesh vanno figlie dirette del gruppo, cosi' si possono unire per disegnare meno
 o.updateMatrix();fatte.forEach(m=>{m.applyMatrix4(o.matrix);g.add(m)});return fatte}
function mesh(g,m,x,y,z,cast=true,rec=true,ol=OLD){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=rec;return o}
function tex(w,h,fn,rep){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=ANISO;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(...rep)}return t}
const lbCache=new Map();
function label(text,{bg='rgba(30,25,20,.82)',fg:fgc='#fff',size=26,sc=95,dot,dn}={}){const key=text+bg+size+(dot||'')+(dn||'');let t=lbCache.get(key);
 if(!t){const c=document.createElement('canvas'),x=c.getContext('2d');x.font=`bold ${size}px system-ui,sans-serif`;const pad=dot?size+8:0,w=Math.ceil(x.measureText(text).width)+30+pad;c.width=w;c.height=size+20;
  x.font=`bold ${size}px system-ui,sans-serif`;x.fillStyle=bg;x.beginPath();x.roundRect(0,0,c.width,c.height,15);x.fill();x.fillStyle=fgc;x.textBaseline='middle';x.fillText(text,15+pad,c.height/2+1);if(dot){x.fillStyle=dot;x.beginPath();x.arc(15+size/2,c.height/2,size*.5,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=2.5;x.stroke();x.fillStyle=dot=='#eab308'?'#3a2a00':'#fff';x.font=`bold ${size*.7|0}px system-ui,sans-serif`;x.textAlign='center';x.fillText(dn,15+size/2,c.height/2+1);x.textAlign='left'}
  const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.userData.keep=1;t={tx,w:c.width,h:c.height};lbCache.set(key,t)}
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t.tx,depthTest:false,transparent:true}));s.scale.set(t.w/sc,t.h/sc,1);s.renderOrder=10;s.layers.set(1);return s}
const emCache=new Map();
function emojiTex(e){if(!emCache.has(e)){const t=tex(128,128,(c,w,h)=>{c.font='96px serif';c.textAlign='center';c.textBaseline='middle';c.fillText(e,w/2,h/2+6)});t.userData.keep=1;emCache.set(e,t)}return emCache.get(e)}
function emojiSprite(e,size){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:emojiTex(e),transparent:true}));s.scale.set(size,size,1);return s}
// ---------- reperti e quadri veri al posto delle emoji (per ora: Roma, Egitto e Sumeri) ----------
// modello 3D per ogni oggetto della sala (per id) e per gli espositori d'arredo (per emoji); 'lastra:x' = mosaico
const REPERTI={hindukush:{id:{popolibattriana:'hk_popoli',macedoneoasiatico:'hk_macedone',alessandroinbattriana:'hk_alessandro',monetaseleuco:'hk_seleuco',zatteraoxus:'hk_zattera',mappahindukush1:'hk_mappa_alessandro',grecibattriana:'hk_battriana',diodotooeutidemo:'hk_diodoto',reibattriana:'hk_re',tetradrammaeutidemo:'hk_tetradramma',teatroaikhanum:'hk_teatro',mappahindukush2:'hk_mappa_battriana',reiindogreci:'hk_indogreci',menandrooeucratide:'hk_menandro',carrodinagasena:'hk_nagasena',ventistateri:'hk_stateri',monetabilingue:'hk_bilingue',mappahindukush3:'hk_mappa_indogreci',popoligandhara:'hk_gandhara',sakaoparti:'hk_saka',attiditommaso:'hk_tommaso',reliquiariobimaran:'hk_bimaran',buddhagandhara:'hk_buddha',mappahindukush4:'hk_mappa_gandhara',tribuyuezhi:'hk_yuezhi',kujulaokanishka:'hk_kujula',reikushan:'hk_kushan',pietrarabatak:'hk_rabatak',monetekushan:'hk_monete_kushan',mappahindukush5:'hk_mappa_kushan'},
  em:{'🏔️':'hk_montagne','⚔️':'as_spade','🐎':'sc_cavallo','🛡️':'as_scudo','🏹':'sc_arco','🪨':'pr_pietre','🏛️':'pe_colonna','📜':'fe_rotolo','🏺':'fe_anfora','🍇':'hk_uva','🦉':'hk_gufo','☸️':'ma_ruota','🐘':'r_elefante','👑':'ce_corona','🪷':'ve_loto','🗿':'hk_statua','🐪':'hk_cammello','🔥':'as_braciere'},
  quadri:{}},
 han:{id:{unificazioneqin:'ha_unificazione',riformerivolta:'ha_riforme',ascesacadutaqin:'ha_ascesa',arciereinginocchiato:'ha_arciere',esercitoterracotta:'ha_esercito',mappaqin:'ha_mappa_qin',guerrachuhan:'ha_guerra',liubangxiangyu:'ha_liubang',nascitahan:'ha_nascita',sigilloimperatrice:'ha_sigillo',tavolamawangdui:'ha_mawangdui',mappahan2:'ha_mappa_han',viadellaseta:'ha_via_seta',merciviaseta:'ha_merci',imperowu:'ha_wu',sigillodian:'ha_dian',carovana:'ha_carovana',mappaviaseta:'ha_mappa_seta',hanorientali:'ha_orientali',ricettacarta:'ha_carta',dallaxinaglihan:'ha_xin',calibrowangmang:'ha_calibro',bottegacarta:'ha_bottega_carta',mappahan4:'ha_mappa_han_est',finehan:'ha_fine',storiaromanzo:'ha_romanzo',ultimihan:'ha_ultimi',vasoterremoti:'ha_terremoti',cinqueanimali:'ha_animali',mappahan5:'ha_mappa_regni'},
  em:{'⚔️':'as_spade','🐎':'sc_cavallo','🪙':'nk_moneta','🧱':'in_mattoni','🛡️':'as_scudo','🐉':'ci_drago','🏮':'ha_lanterna','🍵':'ci_te','🧵':'ha_filo','🏺':'fe_anfora','🎋':'ci_bambu','🌸':'ci_fiore','🏜️':'ha_deserto','🏹':'sc_arco','🌄':'ve_alba','🖌️':'ha_pennello','🌾':'pr_covone','🏯':'as_fortezza','🌏':'ha_mondo','🔭':'ha_mondo','⭐':'fe_bussola','🌿':'ha_erbe','⚕️':'ha_erbe','🦌':'sc_cervo'},
  quadri:{}},
 cina:{id:{giadeliangzhu:'ci_giade',banpoliangzhu:'ci_banpo',racconticina:'ci_racconti',dragoerlitou:'ci_erlitou',vasibanpo:'ci_vasi',mappafiumegiallo:'ci_mappa_fiume',ossaoracolari:'ci_ossa',shangsanxingdui:'ci_sanxingdui',scoperteanyang:'ci_anyang',ascefuhao:'ci_fuhao',fonderiashang:'ci_fonderia',mappashang:'ci_mappa_shang',mandatocielo:'ci_mandato',duezhou:'ci_duezhou',dinastiazhou:'ci_dinastia',piattolai:'ci_piatto',cortezhou:'ci_corte',mappazhou:'ci_mappa_zhou',centoscuole:'ci_scuole',confuciolaozi:'ci_confucio',egemoni:'ci_egemoni',spadagoujian:'ci_goujian',accademiajixia:'ci_jixia',mappaprimavere:'ci_mappa_primavere',settestati:'ci_stati',guerralegge:'ci_legge',versoil221:'ci_221',misurinoshang:'ci_misurino',barchedrago:'ci_barche',mappastaticombattenti:'ci_mappa_combattenti'},
  em:{'🌾':'ci_miglio','🍚':'ci_riso','🪨':'pr_pietre','🐟':'fe_pesce','🐖':'ci_maiale','🌿':'pe_haoma','🦴':'ci_ossa_grandi','🏺':'fe_anfora','🐘':'ci_elefante','🐎':'sc_cavallo','🛞':'ci_ruota','🗡️':'ci_spada','🐉':'ci_drago','☀️':'pe_sole','🎶':'ve_musica','📜':'fe_rotolo','🍵':'ci_te','🌸':'ci_fiore','🎋':'ci_bambu','🏹':'sc_arco','🛡️':'as_scudo','🧱':'in_mattoni','🔔':'ci_campana'},
  quadri:{}},
 maurya:{id:{alessandroindia:'ma_vet_alessandro',grecooindiano:'ma_greco_indiano',flottanearco:'ma_flotta',idaspetempo:'ma_idaspe',monetaelefante:'ma_moneta_elefante',mappamaurya1:'ma_mappa_alessandro',imperomaurya:'ma_vet_impero',grecooarthashastra:'ma_arthashastra',chandraguptatempo:'ma_chandragupta',colonnakumhrar:'ma_kumhrar',palibothramura:'ma_palibothra',mappamaurya2:'ma_mappa_impero',dharmaashoka:'ma_vet_dharma',editticronache:'ma_editti',viaggiobodhi:'ma_viaggio_bodhi',capitellosarnath:'ma_sarnath',alberobodhi:'ma_bodhi',mappamaurya3:'ma_mappa_dharma',dopoimaurya:'ma_vet_dopo',kalingaosatavahana:'ma_kalinga',annikharavela:'ma_kharavela',colonnaeliodoro:'ma_eliodoro',monetanave:'ma_moneta_nave',mappamaurya4:'ma_mappa_dopo',popolitamil:'ma_vet_tamil',akamopuram:'ma_poesie',vitadutugemunu:'ma_dutugemunu',iscrizionejambai:'ma_jambai',navipepe:'ma_pepe',mappamaurya5:'ma_mappa_tamil'},
  em:{'🐘':'r_elefante','⚔️':'as_spade','🏹':'sc_arco','🛡️':'as_scudo','🏯':'as_fortezza','🐎':'sc_cavallo','👑':'ce_corona','🪙':'nk_moneta','⚖️':'as_bilancia','🌾':'pr_covone','⭐':'fe_bussola','☸️':'ma_ruota','🪷':'ve_loto','🏛️':'pe_colonna','📜':'fe_rotolo','⛵':'fe_nave','🐚':'ma_conchiglia','🌴':'ma_palma','🙏':'ve_incenso'},
  quadri:{}},
 vedica:{id:{deivedici:'ve_vet_dei',indoovedico:'ve_indoveda',dallesteppealgange:'ve_steppe',carrovedico:'ve_carro',ritualefuoco:'ve_fuoco',mappavedica1:'ve_mappa_steppe',corteupanishad:'ve_corte',ritoodomanda:'ve_domanda',viaggioupanishad:'ve_viaggio',cornadoro:'ve_corna',scuolaforesta:'ve_scuola',mappavedica2:'ve_mappa_scuole',oggettimonaco:'ve_monaco',buddhaoupanishad:'ve_buddha_upanishad',vitadelbuddha:'ve_vita',ciotolamonaco:'ve_ciotola',stupareliquie:'ve_stupa',mappavedica3:'ve_mappa_buddha',cinquevoti:'ve_voti',pensatoriodestino:'ve_destino',vitadimahavira:'ve_mahavira',monetapunzonata:'ve_moneta',scopettagiaina:'ve_scopetta',mappavedica4:'ve_mappa_giaina',regnimagadha:'ve_magadha',repubblicaoregno:'ve_repubblica',elefanteguerra:'ve_elefante_guerra',daiharyankaainanda:'ve_dinastie',palopataliputra:'ve_palo',mappavedica5:'ve_mappa_magadha'},
  em:{'🐄':'ve_mucca','🐎':'sc_cavallo','🌄':'ve_alba','📿':'ve_rosario','🌿':'pe_haoma','🎶':'ve_musica','👑':'ce_corona','🌙':'fe_mezzaluna','☀️':'pe_sole','🌳':'ce_albero','🪷':'ve_loto','🙏':'ve_incenso','🦌':'sc_cervo','🐘':'r_elefante','🪙':'nk_moneta','📜':'fe_rotolo','⭐':'fe_bussola','🏯':'as_fortezza','⚔️':'as_spade','🌾':'pr_covone','🛡️':'as_scudo','🌊':'ce_acqua'},
  quadri:{}},
 indo:{id:{villaggiindo:'in_villaggio',mehrgarhkotdiji:'in_mehrgarh',dalvillaggioallacitta:'in_villaggio_citta',dentemehrgarh:'in_dente',giarakotdiji:'in_giara',mappaindo1:'in_mappa_villaggi',cittaindo:'in_vet_citta',cittadellabassa:'in_cittadella',mohenjodarotempo:'in_mohenjodaro',reisacerdotestatua:'in_re_sacerdote',stradaindo:'in_strada',mappaindo2:'in_mappa_citta',sigilliindo:'in_vet_sigilli',pesiomonete:'in_pesi',commerciotempo:'in_commercio',sigillounicorno:'in_unicorno',portolothal:'in_lothal',mappaindo3:'in_mappa_commercio',perlineindo:'in_vet_perle',rakhidholavira:'in_dholavira',dalcottoneallastoffa:'in_stoffe',ormecanegatto:'in_orme',cucinaindo:'in_cucina',mappaindo4:'in_mappa_vita',studiosiindo:'in_vet_studiosi',fattoipotesi:'in_ipotesi',scopertaindo:'in_scoperta',urnacimiteroh:'in_urna',scavoindo:'in_scavo',mappaindo5:'in_mappa_scoperte'},
  em:{'🧱':'in_mattoni','🐂':'pr_toro','💧':'ce_acqua','🦬':'in_zebu','🐘':'r_elefante','🪙':'nk_moneta','🌾':'pr_covone','🏺':'fe_anfora','🐐':'in_capra','🐟':'fe_pesce','🎲':'in_dado','📷':'in_fotocamera','🔏':'in_sigillo','📜':'fe_rotolo','🌊':'ce_acqua'},
  quadri:{}},
 giappone:{id:{vetrinajomon:'gi_vet_jomon',stagionijomon:'gi_bosco_acqua',bottegavasaio:'gi_vasaia',nascitavaso:'gi_nasce_vaso',scavoomori:'gi_omori',mappagiappone1:'gi_mappa_giappone',vetrinasannai:'gi_vet_sannai',trovatoimmaginato:'gi_trovato',bottegadogu:'gi_dogu_banco',storiasannai:'gi_storia_sannai',scavosannai:'gi_scavo_sannai',mappagiappone2:'gi_mappa_nord',vetrinayayoi:'gi_vet_yayoi',pietraometallo:'gi_pietra_metallo',officinabronzo:'gi_officina',annoriso:'gi_riso',scavotoro:'gi_toro',mappagiappone3:'gi_mappa_riso',vetrinadifese:'gi_vet_difese',difesaosegno:'gi_difesa_prestigio',torrevedetta:'gi_torre',storiayoshinogari:'gi_storia_yoshinogari',scavoyoshinogari:'gi_scavo_yoshinogari',mappagiappone4:'gi_mappa_villaggi',vetrinawa:'gi_vet_wa',fontioipotesi:'gi_cronaca',doniwei:'gi_doni_wei',storiahimiko:'gi_storia_himiko',scavomakimuku:'gi_makimuku',mappagiappone5:'gi_mappa_viaggio'},
  em:{'🌰':'gi_ghiande','🦌':'gi_cervo','🐗':'gi_cinghiale','🐟':'fe_pesce','🔥':'as_braciere','🛶':'gi_piroga','🏺':'gi_vaso_fiamma','🪨':'pr_pietre','🛖':'gi_capanna','🌙':'fe_mezzaluna','☀️':'pe_sole','⚒️':'ce_martello','🪵':'gi_legno','💧':'gi_acqua','🔔':'gi_campana','⚔️':'as_spade','🏹':'sc_arco','🛡️':'as_scudo','🌾':'pr_covone','🪞':'gi_specchio','👑':'ce_corona','📜':'fe_rotolo','⛵':'fe_nave','💍':'sc_torque'},
  quadri:{}},
 nok:{id:{vetrinanok:'nk_vet_nok',sapereipotesinok:'nk_si_sa',bottegaargilla:'nk_argilla',viaggiotesta:'nk_jemaa',scavonok:'nk_taruga',mappanok1:'nk_mappa_nok',vetrinaferro:'nk_vet_officina',ferropietra:'nk_ferro_pietra',officina:'nk_officina',dalminerale:'nk_minerale',scavovillaggio:'nk_buca',mappaferro:'nk_mappa_ferro',vetrinakush:'nk_vet_kush',dovekush:'nk_dove',accampamentokush:'nk_arcieri',storiakush:'nk_storia_kush',scavobarkal:'nk_barkal',mappakush:'nk_mappa_kush',vetrinameroe:'nk_vet_meroe',scritturameroe:'nk_parole',bancoscriba:'nk_scriba',leggeremeroe:'nk_leggere',scavomeroe:'nk_scavo_meroe',mappameroe:'nk_mappa_meroe',vetrinaguerra:'nk_vet_guerra',kushroma:'nk_kush_roma',campokush:'nk_guardia',guerrakush:'nk_guerra',scalameroe:'nk_scala',plasticopace:'nk_mappa_pace'},
  em:{'🌾':'pr_covone','🔥':'as_braciere','🐒':'nk_scimmia','🐘':'r_elefante','🐍':'nk_serpente','🥁':'nk_tamburo','🪨':'pr_pietre','🫘':'nk_legumi','🌳':'ce_albero','🏺':'fe_anfora','👑':'ce_corona','🔺':'nk_piramide','🐂':'pr_toro','🪙':'nk_moneta','🌊':'ce_acqua','⚒️':'ce_martello','🦁':'nk_leone','💍':'sc_torque','🏹':'sc_arco','🦅':'r_aquila','🗿':'nk_testa','⚔️':'as_spade'},
  quadri:{}},
 celti:{id:{vetrinasale:'ce_vet_sale',saleotomba:'ce_miniera_tomba',galleriasale:'ce_galleria',viasale:'ce_via_sale',scavohochdorf:'ce_hochdorf',mappahallstatt1:'ce_mappa_hallstatt',vetrinalatene:'ce_vet_latene',ferrobronzo:'ce_bottega_sacco',bottegaferro:'ce_bottega_fabbro',saccoroma:'ce_sacco_roma',scavolatene:'ce_scavo_latene',mappalatene:'ce_mappa_latene',vetrinabritannia:'ce_vet_britannia',casaocampo:'ce_casa_campi',fattoriabritanna:'ce_fattoria',viaggiopitea:'ce_pitea',scavowoodbury:'ce_woodbury',mappabritannia:'ce_mappa_britannia',vetrinadruidi:'ce_vet_druidi',certooipotesi:'ce_certo_ipotesi',boscosacro:'ce_bosco',viaggiotollund:'ce_tollund',scavotorbiera:'ce_torbiera',mappatorbiere:'ce_mappa_torbiere',vetrinaresistenza:'ce_vet_guerre',galloromano:'ce_gallia_britannia',campobattaglia:'ce_accampamento',storiaboudicca:'ce_boudicca',scavomaiden:'ce_maiden',mappaceltiroma:'ce_mappa_guerre'},
  em:{'🧂':'ce_sale','⛏️':'ce_piccone','👑':'ce_corona','🏺':'fe_anfora','🛖':'ce_capanna','🐂':'pr_toro','⚔️':'as_spade','🛡️':'as_scudo','🔨':'ce_martello','🐗':'ce_cinghiale','🌀':'ce_spirale','🐑':'pr_pecora','🌾':'pr_covone','⛵':'fe_nave','🪨':'pr_pietre','🌧️':'ce_nuvola','🌿':'pe_haoma','💧':'ce_acqua','🦌':'sc_cervo','🌙':'fe_mezzaluna','⭐':'fe_bussola','🐎':'sc_cavallo','🏛️':'pe_colonna','🔥':'as_braciere','🦅':'r_aquila'},
  quadri:{}},
 sciti:{id:{vetrinacavalieri:'sc_vet_cavalieri',scitiogreci:'sc_sciti_greci',carrocasa:'sc_campo',campagnadario:'sc_campagna_dario',scavokuloba:'sc_kuloba',mappascizia1:'sc_mappa_scizia',vetrinaoro:'sc_vet_oro',grecoscita:'sc_greco_scita',bottegaorafo:'sc_orafo',filippoateas:'sc_ateas',scavotovsta:'sc_tovsta',mappaoro1:'sc_mappa_oro',vetrinapazyryk:'sc_vet_altai',feltrovestiti:'sc_lana_seta',bottegafeltro:'sc_tenda_feltro',scavoghiaccio:'sc_ghiaccio',scavoukok:'sc_ukok',mappaaltai:'sc_mappa_altai',vetrinamarnero:'sc_vet_marnero',mercatoolbia:'sc_olbia_mercato',bottegaolbia:'sc_olbia_porto',storiaolbia:'sc_olbia_storia',scavoolbia:'sc_olbia_scavo',mappamarnero:'sc_mappa_marnero',vetrinasarmati:'sc_vet_sarmati',armisarmati:'sc_arma_ornamento',tendasarmati:'sc_campo_sarmati',fineSciti:'sc_ultimi',scavopokrovka:'sc_pokrovka',mappasarmati:'sc_mappa_steppe'},
  em:{'🐎':'sc_cavallo','🏹':'sc_arco','🌾':'pr_covone','🥛':'pr_scodella','⭐':'fe_bussola','🌙':'fe_mezzaluna','🦌':'sc_cervo','🐆':'sc_leopardo','💍':'sc_torque','🏺':'fe_anfora','⚱️':'et_urna','🧊':'sc_ghiacci','🏔️':'sc_monti','🧵':'sc_feltro','🌿':'pe_haoma','🏛️':'pe_colonna','⛵':'fe_nave','🌊':'fe_pesce','⚔️':'as_spade','🛡️':'as_scudo','🏚️':'sc_ultimi'},
  quadri:{}},
 etruschi:{id:{vetrinavillanova:'et_vet_villanova',lidiaoitalia:'et_lidia_italia',origininellastoria:'et_origini',urnabiconica:'et_urna',villaggiovillanoviano:'et_villaggio',mappavillanoviana1:'et_mappa_origini',vetrinacommerci:'et_vet_commerci',esportoimporto:'et_venduto_comprato',storiadicaere:'et_caere',tombafrancois:'et_francois',portopyrgi:'et_pyrgi',mappacommerci1:'et_mappa_commerci',vetrinatombe:'et_vet_tombe',festaoaldila:'et_festa_aldila',storiatarquinia:'et_storia_tombe',tombadellorco:'et_orco',tombaleopardi:'et_leopardi',mappatombe1:'et_mappa_tombe',vetrinadei:'et_vet_dei',etruscooromano:'et_etrusco_romano',storiaaruspici:'et_aruspici',fegatopiacenza:'et_fegato',sacrificio:'et_sacrificio',mappadei1:'et_mappa_dei',vetrinaroma:'et_vet_roma',leggendaostoria:'et_leggenda_storia',pontesublicio:'et_ponte',storiaconquista:'et_conquista',arringatore:'et_arringatore',mappaconquista1:'et_mappa_conquista'},
  em:{'🏺':'et_bucchero','🔨':'et_attrezzi','⚒️':'et_attrezzi','🪖':'et_elmo','🔥':'as_braciere','🌾':'pr_covone','🐎':'as_cavallo','⚱️':'et_urna','🪙':'et_monete','🏛️':'et_tempio','🍷':'pe_rhyton','🫒':'fe_olive','🎨':'et_pittura','🎶':'et_flauti','🍇':'et_uva','🛏️':'et_sposi','🪦':'et_cippo','⚡':'et_fulmine','🌩️':'et_fulmine','📜':'fe_rotolo','🔮':'et_specchio','🕊️':'et_colombe','⚔️':'as_spade','🐺':'r_lupa','🏰':'as_fortezza','⛵':'fe_nave','🌿':'pe_haoma'},
  quadri:{}},
 persia:{id:{vetrinaciro:'pe_vet_ciro',erodotoosenofonte:'pe_erodoto_senofonte',giardinopasargade:'pe_giardino',storiaciro:'pe_storia_ciro',tombaciro:'pe_tomba_ciro',mappaciro1:'pe_mappa_ciro',vetrinadario:'pe_vet_dario',ciroodario:'pe_ciro_dario',stazioneposta:'pe_posta',storiadario:'pe_storia_dario',scavodarico:'pe_darico',mappadario1:'pe_mappa_dario',vetrinapersepoli:'pe_vet_persepoli',muraotesoro:'pe_mura_tesoro',scalaapadana:'pe_scala_popoli',storiapersepoli:'pe_storia_persepoli',lamineapadana:'pe_lamine',mappapersepoli1:'pe_mappa_persepoli',vetrinafuoco:'pe_vet_fuoco',beneomale:'pe_bene_male',templofuoco:'pe_tempio_fuoco',storiaavesta:'pe_storia_avesta',placcaoxus:'pe_oxus',mappazarathustra1:'pe_mappa_fuoco',vetrinaguerre:'pe_vet_guerre',persianiogreci:'pe_persiani_greci',triremesalamina:'pe_trireme',storiaguerre:'pe_storia_guerre',elmomaratona:'pe_elmo_maratona',mappaguerre1:'pe_mappa_battaglie'},
  em:{'👑':'as_corona','🐑':'pr_pecora','🏹':'pr_arco','🐎':'as_cavallo','⛰️':'pe_monte','🏰':'as_fortezza','🛣️':'pe_via','📜':'fe_rotolo','⛵':'fe_nave','⚖️':'as_bilancia','🏛️':'pe_colonna','🌙':'fe_mezzaluna','🦁':'as_leone','🐂':'pr_toro','🪨':'pr_pietre','🍞':'pe_pane','🍷':'pe_rhyton','☀️':'pe_sole','🌿':'pe_haoma','🕯️':'pe_lampada','🐕':'pr_cane','💧':'pe_acqua','⚔️':'as_spade','🛡️':'as_scudo'},
  quadri:{}},
 fenici:{id:{vetrinatiro:'fe_vet_tiro',cedroopapiro:'fe_cedro_papiro',viaggiowenamun:'fe_wenamun',sarcofagoahiram:'fe_sarcofago_ahiram',portobiblo:'fe_porto_biblo',mappafenicia1:'fe_mappa_costa',vetrinaporpora:'fe_vet_porpora',mitoostoriacadmo:'fe_cadmo',viaggioalfabeto:'fe_alfabeto',cippimelqart:'fe_cippi',bottegaporpora:'fe_bottega_porpora',mappaporpora1:'fe_mappa_porpora',vetrinamozia:'fe_vet_mozia',madrioecolonie:'fe_madre_colonia',viaggioannone:'fe_annone',giovanemozia:'fe_giovane_mozia',navefenicia:'fe_nave',mappacolonie1:'fe_mappa_colonie',vetrinacartagine:'fe_vet_cartagine',leggendaostoria:'fe_elissa',viaggioelissa:'fe_elissa_tempo',segnotanit:'fe_segno_tanit',portocartagine:'fe_porto_cartagine',mappacartagine1:'fe_mappa_cartagine',vetrinapuniche:'fe_vet_guerre',romaocartagine:'fe_romano_cartaginese',viaggioannibale:'fe_annibale',statereazemilco:'fe_statere',assediotiro:'fe_assedio_tiro',mappaannibale1:'fe_mappa_guerre'},
  em:{'🌲':'fe_cedro','🏺':'fe_anfora','👑':'as_corona','🪵':'as_albero','⚓':'mi_ancora','🐚':'fe_murice','🟣':'fe_porpora','🔤':'fe_alfabeto_lastra','📜':'fe_rotolo','🧵':'pr_telaio','👘':'fe_manto','🌊':'fe_pesce','⭐':'fe_bussola','🧭':'fe_bussola','🐟':'fe_pesce','🏝️':'fe_isola','🌙':'fe_mezzaluna','🏛️':'fe_tempio','🌾':'pr_covone','🫒':'fe_olive','🐘':'r_elefante','🪙':'fe_statere','⚔️':'as_spade','🛡️':'as_scudo','🔥':'as_braciere','⛰️':'pr_vulcano','⛵':'fe_nave'},
  quadri:{}},
 micenei:{id:{vetrinacnosso:'mi_vet_cnosso',mitoostoriacreta:'mi_labirinto',storiacnosso:'mi_strati',discofesto:'mi_disco_festo',saltotoro:'lastra:salto_toro',mappacreta1:'mi_mappa_creta',vetrinathera:'mi_vet_thera',theraoegitto:'mi_akrotiri_egitto',eruzionethera:'mi_eruzione',stambeccooro:'mi_stambecco',affreschiakrotiri:'lastra:scimmie_blu',mappathera1:'mi_mappa_thera',vetrinamicene:'mi_vet_micene',mitoostoriamicene:'mi_agamennone',vitaschliemann:'mi_schliemann',mascheraoro:'mi_maschera',portaleoni:'mi_porta_leoni',mappamicene1:'mi_mappa_micene',vetrinapilo:'mi_vet_pilo',parolelineareb:'mi_lineare_b',decifrazione:'mi_decifrazione',agatapilo:'mi_agata',archiviopilo:'mi_archivio',mappapilo1:'mi_mappa_pilo',vetrinatroia:'mi_vet_troia',omeroottiti:'mi_omero',crolloetabronzo:'mi_carri',centaurolefkandi:'mi_centauro',popolidelmare:'lastra:medinet',mappatroia1:'mi_mappa_egeo'},
  em:{'🏺':'mi_anfora','🪓':'mi_ascia','🐬':'mi_delfini','👑':'mi_diadema','🌿':'mi_giglio','🐍':'mi_dea_serpenti','🌋':'pr_vulcano','🐟':'mi_delfini','⛵':'pr_canoa','🌸':'mi_giglio','🗡️':'mi_spade','🛡️':'mi_scudo','🪨':'pr_pietre','🐴':'as_cavallo','🦅':'mi_agata','🛁':'mi_vasca','🐑':'pr_pecora','⚔️':'mi_spade','💍':'mi_agata','🔥':'as_braciere','⚓':'mi_ancora'},
  quadri:{}},
 babilonesi:{id:{vetrinahammurabi:'ba_vet_hammurabi',hammurabiosamsuiluna:'ba_padre_figlio',regnohammurabi:'ba_regno',stelecodice:'ba_codice',gagumsippar:'ba_gagum',mappababilonia1:'ba_mappa1',vetrinacassiti:'ba_vet_cassiti',kurigalzuoburnaburiash:'ba_due_re',reicassiti:'ba_dinastia',kudurrulouvre:'ba_kudurru',donitrare:'ba_doni',mappababilonia2:'ba_mappa2',vetrinamarduk:'ba_vet_marduk',nabucodonosoroesagil:'ba_re_sapiente',ritornomarduk:'ba_carro_dio',kudurrushittimarduk:'ba_kudurru_arciere',tavolettesakikku:'ba_esorcista',mappababilonia3:'ba_mappa3',vetrinaishtar:'ba_vet_ishtar',storiaoleggenda:'ba_giardini',reggiodinabucodonosor:'ba_mattoni_re',tavolettarazioni:'ba_razioni',portaishtar:'ba_leone_smalto',mappababilonia4:'ba_mappa4',vetrinanabonido:'ba_vet_nabonido',mitoostoria:'ba_torre',finebabilonia:'ba_cilindro_ciro',museoennigaldi:'ba_museo',cielocaldeo:'ba_astrolabio',mappababilonia5:'ba_mappa5'},
  em:{'⚖️':'as_bilancia','📜':'as_contratto','🧱':'ba_mattone','🌾':'pr_covone','👑':'as_corona','🏺':'pr_giara','🐎':'as_cavallo','🌟':'ba_stella','⭐':'ba_stella','🌙':'ba_luna','🐉':'ba_drago','⚕️':'ba_fegato','🌿':'ba_palma','🔭':'ba_astrolabio'},
  quadri:{}},
 assiri:{id:{bustakanesh:'as_busta',caricoasino:'as_asino',viaggiocarovana:'as_contratto',pesiassur:'as_bilancia',sigillokanesh:'as_sigillo',mappakanesh:'as_mappakanesh',letteraamarna:'as_amarna',carroguerra:'as_carro',epopeatukulti:'as_epopea',prismatiglat:'as_prisma_t',altarenusku:'as_altare',mappamedio:'as_mappamedio',obelisconero:'as_obelisco',stelesemiramide:'as_stele',portebalawat:'as_porte',stelebanchetto:'lastra:banchetto_re',avorionimrud:'as_avori',mappaguerra:'as_mappaguerra',letterenimrud:'as_busta',lamassukhorsabad:'as_lamassu',rilievilachish:'lastra:lachish',prismataylor:'as_prisma',duescribi:'lastra:scribi',mappapalazzi:'as_mappapalazzi',bibliotecaninive:'as_biblioteca',sardanapalo:'lastra:sardanapalo',cadutaninive:'as_cronaca',portahalzi:'as_porta',festagiardino:'lastra:festa',mappacaduta:'as_mappacaduta'},
  em:{'🐪':'as_cammello','🧵':'as_stoffe','🪙':'as_lingotti','🏺':'pr_giara','📜':'as_contratto','🌾':'pr_covone','✉️':'as_busta','👑':'as_corona','🦁':'as_leone','🐎':'as_cavallo','🌳':'as_albero','🏹':'pr_arco','🛡️':'as_scudo','⚔️':'as_spade','🏰':'as_fortezza','🪖':'as_elmo','💧':'as_canale','🔥':'as_braciere'},
  quadri:{}},
 preistoria:{id:{ammonite:'pr_ammonite',trilobite:'pr_trilobite',uovo:'pr_uovo',tirex:'pr_tirex',ambra:'pr_ambra',orma:'pr_orma',lucy:'pr_lucy',neanderthal:'pr_neanderthal',selce:'pr_selce',fuoco:'pr_fuoco',zanna:'pr_zanna',cacciatore:'pr_cacciatore',erectus:'pr_erectus',bifacciale:'pr_bifacciale',flauto:'pr_flauto',venere:'pr_venere',grano:'pr_grano',cane:'pr_cane',vaso:'pr_vaso',fusaiolo:'pr_telaio',menhir:'pr_menhir',ascia:'pr_ascia',canoa:'pr_canoa',impronte:'pr_impronte'},
  em:{'🦴':'pr_osso','🪨':'pr_pietre','🌿':'pr_felce','🦕':'pr_sauro','🪶':'pr_archeopteryx','🌋':'pr_vulcano','🏹':'pr_arco','🐘':'pr_avorio','🎨':'pr_colori','🐾':'pr_zampa','🦌':'pr_corna','🌾':'pr_covone','🐑':'pr_pecora','🐐':'pr_capra','🛶':'pr_canoa','🎣':'pr_ami','🌱':'pr_semi','🥣':'pr_scodella','⚒️':'pr_attrezzi','🧵':'pr_aghi','🛖':'pr_capanna','🪙':'pr_lingotti','🐂':'pr_toro','🪵':'pr_tronco','🔨':'pr_martello','🏺':'pr_giara','🧭':'pr_disco','🗿':'pr_megaliti'},
  quadri:{ere:'ere',iridio:'iridio',grotta:'grotta',migrazioni:'migrazioni',gerico:'gerico',stonehenge:'stonehenge',viaggio:'viaggio'}},
 roma:{id:{armatura:'r_armatura',anfora:'r_anfora',monete:'r_denari',tavoletta:'r_tavoletta',lupa:'r_lupa',aquila:'r_aquila',busto:'r_busto',pugnale:'r_pugnale',calendario:'r_calendario',colosseo:'r_colosseo',alloro:'r_alloro',acquedotto:'r_acquedotto',elefante:'r_elefante',fichi:'r_fichi',catene:'r_catene',rostri:'r_rostro',plastico:'r_citta',mosaico:'lastra:cane',ferri:'r_ferri',solido:'r_solido',pesce:'lastra:pesce',plastico5:'r_forte',mura:'r_mura'},
 em:{'⚱️':'r_anfora','🏺':'r_anfora','🗿':'r_busto','🛡️':'r_scudo','⚔️':'r_gladi','🪖':'r_elmo','🦅':'r_aquila','🔱':'r_tridente','⚖️':'r_bilancia','🌿':'r_alloro','📜':'r_rotolo','🪙':'r_denari','⛪':'r_basilica','✝️':'r_basilica','📅':'r_calendario','🐺':'r_lupa','🪓':'r_fasci','🏟️':'r_colosseo'},
 quadri:{colli:'colli',fasci:'fasci',mappaimpero:'impero',commentari:'commentari'}},
 egitto:{id:{sarcofago:'e_sarcofago',papiro:'e_papiro',scarabeo:'e_scarabeo',gatto:'e_gatto',canopi:'e_canopi',bilancia:'e_pesatura',maschera:'e_maschera',corona:'e_corona',piramide:'e_taccuino',barca:'e_barca',rosetta:'e_rosetta',usekh:'e_usekh',regolo:'e_regolo',blocco:'e_blocco',amuleti:'e_amuleti',meketre:'e_meketre',pianta:'lastra:pianta',uncino:'e_uncino',lettera:'e_tavoletta',punt:'lastra:punt',asciaoro:'e_ascia',amarna:'e_citta',ostrakon:'lastra:ostrakon',qadesh:'lastra:qadesh',deirmedina:'e_villaggio',abbott:'lastra:abbott',sfingetaharqa:'e_sfinge',athlit:'e_rostro',gnomone:'e_gnomone',monetacleo:'e_moneta'},
 em:{'🌾':'e_papiri','🌿':'e_loto','🪷':'e_loto','🐊':'e_coccodrillo','🦅':'e_falco','🐍':'e_cobra','🦛':'e_ippopotamo','⚱️':'e_canopi','🏺':'e_giara','🏹':'e_arco','🐎':'e_cavallo','🛡️':'e_scudo','🔨':'e_mazzuolo','🪓':'e_ascia','🎨':'e_tavolozza','🧱':'e_mattoni','👁️':'e_wedjat','📜':'e_papiro','🏛️':'e_colonna','🌍':'e_sfera','🐬':'e_pesce','🐟':'e_pesce','⛵':'e_barca','🕯️':'e_lucerna','🌙':'e_luna','☀️':'e_sole','🪶':'e_piuma','🔑':'e_ankh','🐈':'e_micio','🍇':'e_uva','🪨':'e_pietra','🧺':'r_fichi','⚖️':'e_pesatura','🪙':'e_moneta','📐':'e_regolo','🐫':'e_cammello','🌊':'e_pesce','🐄':'e_mucca'},
 quadri:{nilo:'nilo',geroglifici:'geroglifici',tut:'akhenaton',djoser:'djoser'}},
 sumeri:{id:{tavkushim:'s_kushim',vasowarka:'s_warka',damauruk:'s_dama',sigillosum:'s_sigillo',stelecaccia:'s_caccia',falcettoubaid:'s_falcetto',statuadudu:'s_dudu',tavolettatonda:'s_tonda',bustaargilla:'s_busta',tabellina:'s_tabellina',pesoanatra:'s_anatra',behistun:'s_behistun',stelavvoltoi:'s_avvoltoi',tavolagilgamesh:'s_diluvio',copricapopuabi:'s_copricapo',liraur:'s_lira',giocour:'s_gioco',stendardour:'lastra:stendardo',sigilloaccadico:'s_sigilloaccadico',nomidanno:'s_nomidanno',discoenheduanna:'s_disco',vasomagan:'s_vasomagan',testabronzo:'s_testare',stelanaramsin:'lastra:naramsin',lamentour:'s_lamento',codiceurnammu:'s_leggi',cilindrogudea:'s_cilindro',statuettacesto:'s_cesto',statuagudea:'s_gudea',zigguratur:'s_ziggurat'},
 em:{'🌾':'s_orzo','🐑':'s_pecora','🐄':'s_toro','🐂':'s_toro','🌴':'s_palma','🧱':'e_mattoni','🛶':'s_canoa','✍️':'s_stilo','🪶':'s_stilo','📏':'e_regolo','📐':'e_regolo','🏺':'s_giara','🫙':'s_giara','🍺':'s_birra','🫘':'s_cesta','⚔️':'s_pugnale','🛡️':'s_scudo','💍':'s_gioielli','🪙':'s_argento','🏹':'e_arco','👑':'s_elmo','🦅':'s_aquila','⭐':'s_stella','🪨':'e_pietra','🌙':'e_luna','⚖️':'r_bilancia','🐟':'e_pesce','🔢':'s_tabellina','🎵':'s_lira','🦁':'s_leone','🐎':'e_cavallo','🔥':'e_lucerna'},
 quadri:{paludi:'paludi',apkallu:'apkallu',listareale:'listareale'}}};
const dpCache=new Map();
function dipintoTex(n){if(!dpCache.has(n)){const t=tex(DIPINTO_W,DIPINTO_H,c=>dipingi(c,n));t.userData.keep=1;dpCache.set(n,t)}return dpCache.get(n)}
const tela=(n,w,h,o={})=>new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:dipintoTex(n),roughness:.85,...o}));
// il reperto appoggiato con la base in y; scala s; guarda verso la camera
function reperto(g,nome,{y=0,z=0,s=1}={}){const o=new THREE.Group();o.position.set(0,y,z);o.scale.setScalar(s);const[mod,dis]=nome.split(':');
 if(dis){gn(o,'r_lastra',{ol:false});const p=tela(dis,.8,.72);p.position.set(0,.508,-.022);p.rotation.x=-.2;o.add(p)}else gn(o,mod,{ol:false});
 g.add(o);return o}
// ---------- inizializzazione ----------
api.attach=function(h){host=h;if(renderer){host.insertBefore(glc,host.firstChild);api.ok=true;api.resize();api.room=null;return true}try{
 renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});
 api.mobile=matchMedia('(pointer:coarse)').matches||innerWidth<760;api.q=api.mobile?1:2;renderer.setPixelRatio(Math.min(devicePixelRatio||1,api.mobile?1.5:2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;ANISO=renderer.capabilities.getMaxAnisotropy();setAniso(ANISO);setAnisoAmb(ANISO);renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.92;
 glc=renderer.domElement;glc.id='gl3d';glc.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;display:block';host.insertBefore(glc,host.firstChild);
 const w=host.clientWidth||900,hh=host.clientHeight||520;renderer.setSize(w,hh,false);
 scene=new THREE.Scene();scene.background=new THREE.Color(0x86c85a);camera=new THREE.PerspectiveCamera(28,w/hh,1,400);
 hemi=new THREE.HemisphereLight(...SERA.cielo);scene.add(hemi);
 {const pm=new THREE.PMREMGenerator(renderer);riflessi=pm.fromScene(new RoomEnvironment(),.04).texture;scene.environment=riflessi;scene.environmentIntensity=SERA.env;pm.dispose()}
 sun=new THREE.DirectionalLight(SERA.sole,SERA.forza);sun.castShadow=true;sun.shadow.mapSize.set(api.mobile?1024:2048,api.mobile?1024:2048);const sc=sun.shadow.camera;sc.left=-26;sc.right=26;sc.top=26;sc.bottom=-26;sc.near=1;sc.far=100;sun.shadow.radius=4;sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;scene.add(sun,sun.target);luci=creaLuci(scene,api.mobile?5:10,api.mobile);luci.livello(api.q);bagliore=creaBagliore(renderer,scene,camera);bagliore.misura();brillare(api.q);
 hl=new THREE.Mesh(new THREE.RingGeometry(.9,1.25,32),new THREE.MeshBasicMaterial({color:0xffe27a,transparent:true,opacity:.85,side:THREE.DoubleSide,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));hl.rotation.x=-Math.PI/2;hl.renderOrder=5;hl.visible=false;scene.add(hl);
 api.ok=true;api.glc=glc}catch(e){console.warn('3D non disponibile',e);api.ok=false}return api.ok};
api.resize=function(){if(!api.ok)return;const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();bagliore.misura()};
api.detach=function(){if(glc&&glc.parentNode)glc.parentNode.removeChild(glc);api.room=null;if(renderer){renderer.dispose()}api.ok=false};
// ---------- persone ----------
// gli abiti (tools/blender/abiti.py): ogni pezzo e' "tipo|colore", col chiaroscuro cotto sui vertici
const SUP={stoffa:'p_stoffa',ricamo:'p_ricamo',orlo:'p_stoffa',filo:'liscio',cuoio:'p_cuoio',metallo:'p_metallo',oro:'p_metallo',gemma:'lucido',pelle:'p_pelle',pelliccia:'p_pelliccia',osso:'osso',liscio:'liscio'},abitiGeo=new Map();
function abitoParti(nome){if(!abitiGeo.has(nome)){const b=x=>Uint8Array.from(atob(x),c=>c.charCodeAt(0)).buffer;abitiGeo.set(nome,Object.entries(ABITI[nome]).map(([k,d])=>{const g=new THREE.BufferGeometry(),c=new Uint8Array(b(d.c)),col3=new Float32Array(c.length*3);
  for(let i=0;i<c.length;i++)col3[i*3]=col3[i*3+1]=col3[i*3+2]=c[i]/200;
  g.setAttribute('position',new THREE.BufferAttribute(Float32Array.from(new Int16Array(b(d.p)),v=>v/8000),3));g.setAttribute('normal',new THREE.BufferAttribute(Float32Array.from(new Int8Array(b(d.n)),v=>v/127),3));g.setAttribute('color',new THREE.BufferAttribute(col3,3));
  g.setIndex(new THREE.BufferAttribute(d.u?new Uint32Array(b(d.i)):new Uint16Array(b(d.i)),1));const n=uvScatola(g.toNonIndexed());g.dispose();n.userData.keep=1;const[tipo,colore]=k.split('|');return{g:n,tipo,colore}}))}return abitiGeo.get(nome)}
function vesti(up,nome,pal){abitoParti(nome).forEach(p=>{const c=p.colore[0]=='@'?pal[p.colore.slice(1)]||'#cccccc':p.colore,o={vertexColors:true,side:THREE.DoubleSide};if(p.tipo=='oro')Object.assign(o,{metalness:1,roughness:.36});if(p.tipo=='metallo')Object.assign(o,{roughness:.34});
  const fine=p.tipo=='filo';up.add(mesh(p.g,M(c,o,SUP[p.tipo]),0,0,0,!fine,!fine))})}
// cartellino col nome e segnale sopra la testa
function insegne(g,name,lv,alto){const lb=label(name,lv?{size:24,dot:['#22c55e','#eab308','#ef4444'][lv[1]||0],dn:lv[0]}:{size:24});lb.position.set(0,3.5+alto,0);g.add(lb);
 const mk=new THREE.Sprite(new THREE.SpriteMaterial({transparent:true,depthTest:false}));mk.scale.set(1.1,1.1,1);mk.position.set(0,4.35+alto,0);mk.renderOrder=11;mk.visible=false;g.add(mk);return mk}
function person(look,name,lv){
 const o={skin:look.skin,hair:look.hair,cloth:look.c1,sec:look.c2};const g=new THREE.Group(),up=new THREE.Group();g.add(up);
 const out=look.outfit,sec=o.sec&&o.sec.length>5?o.sec:'#f5b800';
 const chiaro='#f7f7f2',blu='#1f3a6b';
 const pal={pelle:o.skin,veste:o.cloth,sec:out=='lorica'?o.sec||'#b8c0cc':out=='toga'?o.sec:sec,capelli:o.hair,metallo:sec=='#f5b800'&&!(o.sec&&o.sec.length>5)?'#b8c0cc':sec,
  manica:out=='coat'?chiaro:out=='uniform'?blu:['dress','lorica','kilt','pelt'].includes(out)?o.skin:o.cloth};
 pal.polso=pal.manica==o.skin?'#d4a017':pal.manica;
 pal.gamba=(out=='coat'||out=='uniform')?'#2e2e3a':['tunic','kilt','lorica','dress','toga','pelt'].includes(out)?o.skin:'#3a3550';
  // texture dedicate: piu' dense di quelle delle sale, e il colore secondario e' ricamato
 const PERS={stoffa:'p_stoffa',pelle:'p_pelle',capelli:'p_capelli',cuoio:'p_cuoio',metallo:'p_metallo',pelliccia:'p_pelliccia'};
 const mat=(c,o,tipo)=>{let k=tipo||tipoDi(c);if(c=='#ffffff'||c=='#1d1d1d')k='lucido';else if(c=='#e9967a'||c=='#8a3b2e')k='p_pelle';else if(c==pal.pelle)k='p_pelle';else if(c==pal.sec&&pal.sec!=pal.veste&&k=='stoffa')k='p_ricamo';return M(c,o,PERS[k]||k)};
 vesti(up,ABITI[out]?out:'tunic',pal);
 if(look.staff){up.add(mesh(RB(.24,.3,.05,.03),M('#ffffff'),-.17,1.12,.42,false,false,false));up.add(mesh(RB(.24,.08,.06,.02),M(look.staff=='guide'?'#d62839':'#2a6fd6'),-.17,1.24,.43,false,false,false));up.add(mesh(new THREE.CylinderGeometry(.008,.008,.5,4),M('#2a6fd6'),-.1,1.42,.34,false,false,false).rotateZ(.35))}
 const legs=[-1,1].map(q=>{const lg=new THREE.Group();lg.position.set(q*.17,.6,0);gn(lg,'gamba',{pal,mat,ol:false});g.add(lg);return lg});
 const arms=[-1,1].map(q=>{const a=new THREE.Group();a.position.set(q*.46,1.3,0);gn(a,'braccio',{pal,mat,ol:false});up.add(a);return a});
 const head=new THREE.Group();head.position.y=1.92;up.add(head);gn(head,'testa',{pal,mat,ol:true});
 const st=look.style,h=look.head;
 if(h!='helmet'&&h!='nemes')gn(head,'capelli_'+(st=='long'||st=='bob'||st=='bald'?st:'short'),{pal,mat,ol:false});
 if(MODELLI['capo_'+h])gn(head,'capo_'+h,{pal,mat,ol:false});
 const sh=mesh(new THREE.CircleGeometry(.6,16),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.22}),0,.02,0,false,false,false);sh.rotation.x=-Math.PI/2;g.add(sh);
 const mk=insegne(g,name,lv,0);
 [g,up,head,...legs,...arms].forEach(mergeKids);
 const p={g,up,legs,arms,head,mk,mkE:'',ph:Math.random()*6,hy:0};return p}
// unisce le mesh figlie dirette di un gruppo (con i loro contorni) per materiale: meno chiamate di disegno per persona
function mergeKids(grp){const by=new Map(),del=[],m4=new THREE.Matrix4();
 grp.children.forEach(o=>{if(!o.isMesh||o.userData.pick)return;o.updateMatrix();
  const push=(mesh,mat)=>{const k=mesh.material.uuid+(mesh.castShadow?'c':'')+(mesh.receiveShadow?'r':'');let e=by.get(k);if(!e){e={m:mesh.material,c:mesh.castShadow,r:mesh.receiveShadow,gs:[]};by.set(k,e)}
   const ge=mesh.geometry.index?mesh.geometry.toNonIndexed():mesh.geometry.clone();Object.keys(ge.attributes).forEach(a=>{if(a!='position'&&a!='normal'&&a!='uv'&&!(a=='color'&&mesh.material.vertexColors))ge.deleteAttribute(a)});if(!ge.attributes.uv)ge.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(ge.attributes.position.count*2),2));ge.applyMatrix4(mat);e.gs.push(ge)};
  push(o,o.matrix);o.children.forEach(ch=>{if(ch.isMesh){ch.updateMatrix();push(ch,m4.multiplyMatrices(o.matrix,ch.matrix).clone())}});del.push(o)});
 if(del.length<2)return;del.forEach(o=>grp.remove(o));
 by.forEach(e=>{const ge=mergeGeometries(e.gs,false);e.gs.forEach(x=>x.dispose());if(!ge)return;const me=new THREE.Mesh(ge,e.m);me.castShadow=e.c;me.receiveShadow=e.r;grp.add(me)})}
// unisce le mesh statiche per materiale e per zona: meno chiamate di disegno
function mergeStatic(){root.updateMatrixWorld(true);const groups=new Map(),del=[],v=new THREE.Vector3();
 root.traverse(o=>{if(!o.isMesh||o.userData.pick||o.userData.dyn||(o.parent&&o.parent.userData.nomerge)||!o.material||o.material.visible===false||o.geometry.attributes.position.count>40000)return;
  v.setFromMatrixPosition(o.matrixWorld);const big=o.geometry.parameters&&(o.geometry.parameters.width>60||o.geometry.parameters.height>60);
  const k=o.material.uuid+(o.castShadow?'c':'')+(o.receiveShadow?'r':'')+(big?'B':Math.floor(v.z/18)+'_'+Math.floor(v.x/30));
  let g=groups.get(k);if(!g){g={m:o.material,c:o.castShadow,r:o.receiveShadow,gs:[]};groups.set(k,g)}
  const ge=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();
  Object.keys(ge.attributes).forEach(a=>{if(a!='position'&&a!='normal'&&a!='uv')ge.deleteAttribute(a)});
  ge.applyMatrix4(o.matrixWorld);g.gs.push(ge);del.push(o)});
 del.forEach(o=>{o.parent.remove(o);if(!o.geometry.userData.keep)o.geometry.dispose()});
 groups.forEach(g=>{if(g.gs.length==1&&0)return;const ge=mergeGeometries(g.gs,false);g.gs.forEach(x=>x.dispose());if(!ge)return;if(g.m.userData.box)uvScatola(ge);const me=new THREE.Mesh(ge,g.m);me.castShadow=g.c;me.receiveShadow=g.r;root.add(me)})}
// ---------- costruzione stanza ----------
function clearRoom(){if(root){scene.remove(root);const ms=new Set(),gs=new Set();root.traverse(o=>{if(o.geometry&&!o.geometry.userData.keep)gs.add(o.geometry);const m=o.material;if(m)(Array.isArray(m)?m:[m]).forEach(x=>{if(!x.userData.keep)ms.add(x)})});gs.forEach(g=>g.dispose());ms.forEach(m=>{if(m.map&&!m.map.userData.keep)m.map.dispose();m.dispose()})}root=new THREE.Group();scene.add(root);pickables=[];fades=[];flames.length=0;if(luci)luci.svuota();people.clear();hero=null;spinners=[];dynObjs=[]}
const L_=(o,x,y,z)=>{o.position.set(x,y,z);return o};
api.build=function(spec){if(!api.ok)return;clearRoom();api.solidi=[];luci.ambiente(!spec.ext);api.room=spec.room;api.spec=spec;
 const {NX,NY,fam,regs,part,doors,objs,decor,themes,ext}=spec,WALL=3.4,add=o=>{root.add(o);return o},DES=fam=='egitto'||fam=='sumeri';
 const grassC=ext||!DES?'#86c85a':'#e8d49b';
 scene.background=new THREE.Color(DES?0xe6d29a:fam=='preistoria'?0x6fa152:0x86c85a);
 // terreno
 OLD=false;
 const grass=tex(512,512,(x,w,h)=>{x.fillStyle=DES?'#e8d49b':fam=='preistoria'?'#6fa152':'#86c85a';x.fillRect(0,0,w,h);for(let i=0;i<2400;i++){x.fillStyle=DES?`rgba(210,${180+Math.random()*30|0},120,.3)`:`rgba(${60+Math.random()*50|0},${150+Math.random()*50|0},${50+Math.random()*30|0},.35)`;x.fillRect(Math.random()*w,Math.random()*h,3+Math.random()*5,3+Math.random()*5)}},[70,70]);
 const gp=mesh(new THREE.PlaneGeometry(500,500),new THREE.MeshStandardMaterial({map:grass,roughness:.97,normalMap:rilievoDa(grass.image,DES?1.2:2.2),normalScale:new THREE.Vector2(.7,.7)}),NX/2,-.03,NY/2,false,true);gp.rotation.x=-Math.PI/2;add(gp);
 const stone=tex(256,256,(x,w,h)=>{x.fillStyle='#d9d1bf';x.fillRect(0,0,w,h);x.strokeStyle='#bdb49f';x.lineWidth=3;for(let i=0;i<=4;i++){x.beginPath();x.moveTo(0,i*64);x.lineTo(w,i*64);x.stroke();x.beginPath();x.moveTo(i*64,0);x.lineTo(i*64,h);x.stroke()}},[(NX+10)/4,(NY+10)/4]);
 // stanze e corridoi come rettangoli; pareti di fondo alte, bordi davanti bassi (a spaccato)
 const rects=[],segs=[],curbs=[],T0=.5;
 if(!ext){if(spec.lay){const L=spec.lay;
   L.rooms.forEach(r=>{rects.push({...r,room:1});
    const opR=[],opL=[],opF=[],opX=[];L.cors.forEach(c=>{if(c.ax=='z'&&Math.abs(c.z1-r.z0)<.01&&c.x0>=r.x0&&c.x1<=r.x1)opR.push([c.x0,c.x1]);if(c.ax=='x'&&Math.abs(c.x1-r.x0)<.01&&c.z0>=r.z0&&c.z1<=r.z1)opL.push([c.z0,c.z1]);
     if(c.ax=='z'&&Math.abs(c.z0-r.z1)<.01&&c.x0>=r.x0&&c.x1<=r.x1)opF.push([c.x0,c.x1]);if(c.ax=='x'&&Math.abs(c.x0-r.x1)<.01&&c.z0>=r.z0&&c.z1<=r.z1)opX.push([c.z0,c.z1])});
    const cc=r.c||0;segs.push({axis:'z',wall:'R',line:r.z0,a:r.x0+cc,b:r.x1-cc,key:r.key,open:opR},{axis:'x',wall:'L',line:r.x0,a:r.z0+cc,b:r.z1-cc,key:r.key,open:opL});
    curbs.push({axis:'z',line:r.z1,a:r.x0+cc,b:r.x1-cc+(cc?0:T0),open:opF,key:r.key},{axis:'x',line:r.x1,a:r.z0+cc,b:r.z1-cc,open:opX,key:r.key})});
   L.cors.forEach(c=>{rects.push({...c,cor:1});if(c.ax=='z'){segs.push({axis:'x',wall:'L',line:c.x0,a:c.z0,b:c.z1,key:c.key,open:[],cor:1});curbs.push({axis:'x',line:c.x1,a:c.z0,b:c.z1,open:[],key:c.key})}
    else{segs.push({axis:'z',wall:'R',line:c.z0,a:c.x0,b:c.x1,key:c.key,open:[],cor:1});curbs.push({axis:'z',line:c.z1,a:c.x0,b:c.x1,open:[],key:c.key})}})}
  else if(spec.cross){const X=spec.cross,N=X.N,c0=X.c0,c1=X.c1,a0=X.a0,a1=X.a1;
   // museo a croce: rotonda al centro e quattro bracci; pareti alte dietro (R, L), basse davanti (F, E) con le porte delle ali
   rects.push({x0:c0,z0:c0,x1:c1,z1:c1,key:'hall',room:1,hall:1},{x0:a0,z0:0,x1:a1,z1:c0,key:'hall_n',room:1,hall:1},{x0:0,z0:a0,x1:c0,z1:a1,key:'hall_w',room:1,hall:1},{x0:c1,z0:a0,x1:N,z1:a1,key:'hall_e',room:1,hall:1},{x0:a0,z0:c1,x1:a1,z1:N,key:'hall_s',room:1,hall:1});
   const S=(axis,wall,line,a,b,key,open=[])=>segs.push({axis,wall,line,a,b,key,open});
   const C=(axis,line,a,b,key,open=[])=>{const w=axis=='z'?'F':'E',f=doors.filter(d=>d.wall==w&&Math.abs((d.line||0)-line)<.01&&d.p>a&&d.p<b);curbs.push({axis,line,a,b:b+(axis=='z'?T0:0),key,open:[...open,...f.map(d=>[d.p-1.15,d.p+1.15])],fd:f})};
   S('z','R',c0,c0,c1,'hall_n',[[a0,a1]]);S('x','L',c0,c0,c1,'hall_w',[[a0,a1]]);C('z',c1,c0,c1,'hall',[[a0,a1]]);C('x',c1,c0,c1,'hall',[[a0,a1]]);
   S('x','L',a0,0,c0,'hall_n');S('z','R',0,a0,a1,'hall_n');C('x',a1,0,c0,'hall_n');
   S('z','R',a0,0,c0,'hall_w');S('x','L',0,a0,a1,'hall_w');C('z',a1,0,c0,'hall_w');
   S('z','R',a0,c1,N,'hall_e');C('z',a1,c1,N,'hall_e');C('x',N,a0,a1,'hall_e');
   S('x','L',a0,c1,N,'hall_s');C('x',a1,c1,N,'hall_s');C('z',N,a0,a1,'hall_s')}
  else{const r0=regs[0],RW=spec.ring?spec.ring.w:0;
   if(RW){[[0,0,NX,RW],[0,NY-RW,NX,NY],[0,RW,RW,NY-RW],[NX-RW,RW,NX,NY-RW]].forEach(([x0,z0,x1,z1])=>rects.push({x0,z0,x1,z1,key:r0.key,room:1,hall:1}))}
   else rects.push({x0:0,z0:0,x1:NX,z1:NY,key:r0.key,carpet:r0.carpet,rug:r0.rug,room:1,hall:1});
   segs.push({axis:'z',wall:'R',line:0,a:0,b:NX,key:r0.key,open:[]},{axis:'x',wall:'L',line:0,a:0,b:NY,key:r0.key,open:[]});
   const fds=doors.filter(d=>d.wall=='F'),eds=doors.filter(d=>d.wall=='E');curbs.push({axis:'z',line:NY,a:0,b:NX+T0,open:fds.map(d=>[d.p-1.15,d.p+1.15]),fd:fds,key:r0.key},{axis:'x',line:NX,a:0,b:NY,open:eds.map(d=>[d.p-1.15,d.p+1.15]),fd:eds,key:r0.key})}}
 const nearRect=(x,z,m)=>rects.some(r=>x>r.x0-m&&x<r.x1+m&&z>r.z0-m&&z<r.z1+m);
 let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 OLD=true;
 const bush=(x,z,s)=>{const g=new THREE.Group();g.position.set(x,0,z);gn(g,'cespuglio',{s,ry:(x*5.7+z*2.3)%6.28});add(g)};
 const tree=(x,z,s=1,kind=0)=>{const g=new THREE.Group();g.position.set(x,0,z);gn(g,DES?'palma':kind==1?'pino':'quercia',{s,ry:(x*7.3+z*3.1)%6.28});add(g);terra(x,z,(DES?2.4:3.6)*s)};
 const terra=(x,z,w)=>{const g=new THREE.PlaneGeometry(w,w);g.rotateX(-Math.PI/2);const q=new THREE.Mesh(g,ombre().tonda);q.position.set(x,-.005,z);root.add(q)};
 const erba=(x,z,s=1)=>{const g=new THREE.Group();g.position.set(x,0,z);gn(g,'ciuffo',{s,cast:false,rec:false,ry:(x*3.1+z*5.7)%6.28});add(g)};
 const flower=(x,z)=>{const c=['#ff6fa5','#ffd23f','#ffffff','#c77dff'][rnd()*4|0];const g=new THREE.Group();g.position.set(x,0,z);gn(g,'fiore',{pal:{petalo:c},cast:false,rec:false,ol:false,ry:(x+z)%6.28});add(g)};
 const siepe=(x,z)=>gn(root,'siepe',{x,z,ry:((x+z)%4)*1.5708,ol:true});
 const per=(NX+NY)*2;
 if(!ext&&!spec.lay&&!DES){for(let i=-4;i<NX+4;i++){for(const [x,z] of [[i,-4.5],[i,NY+4.5]])siepe(x+.5,z+.5)}
  for(let j=-4;j<NY+4;j++){for(const [x,z] of [[-4.5,j],[NX+4.5,j]])siepe(x+.5,z+.5)}}
 if(spec.lay){const nt=Math.min(140,(NX+30)*(NY+30)/90|0);for(let i=0;i<nt;i++){const x=-16+rnd()*(NX+32),z=-16+rnd()*(NY+32);if(nearRect(x,z,4.5))continue;tree(x,z,.9+rnd()*.7,rnd()<.3?1:0)}
  for(let i=0;i<220;i++){const x=-10+rnd()*(NX+20),z=-10+rnd()*(NY+20);if(nearRect(x,z,2.2)||DES)continue;flower(x,z)}
  if(!DES)for(let i=0;i<60;i++){const x=-10+rnd()*(NX+20),z=-10+rnd()*(NY+20);if(nearRect(x,z,2.6))continue;bush(x,z,.8+rnd()*.6)}}
 else{const nt=Math.min(90,22+per/4|0);
 for(let i=0;i<nt;i++){const a=rnd()*Math.PI*2,r=Math.max(NX,NY)*.5+12+rnd()*30;let x=NX/2+Math.cos(a)*(r+NX*.3*Math.abs(Math.cos(a))),z=NY/2+Math.sin(a)*(r*.8+NY*.45*Math.abs(Math.sin(a)));
  if(x>-7&&x<NX+7&&z>-7&&z<NY+7)continue;if(ext&&z<2)continue;tree(x,z,.9+rnd()*.7,rnd()<.3?1:0)}
 for(let i=0;i<Math.min(160,40+per);i++){const x=-14+rnd()*(NX+28),z=-14+rnd()*(NY+28);if(x>-5.5&&x<NX+5.5&&z>-5.5&&z<NY+5.5&&!ext)continue;if(ext&&(z<8||(x>-1&&x<NX+1&&z<14)))continue;if(DES)continue;flower(x,z)}}
 if(!DES&&!ext){let n=0;for(let i=0;i<1600&&n<150;i++){const x=-9+rnd()*(NX+18),z=-9+rnd()*(NY+18);if(nearRect(x,z,1.4))continue;erba(x,z,.8+rnd()*.8);n++}}
 OLD=false;
 // pavimento per regione
 const ST=stileDi(ext?'hall':fam),OM=ombre();
 // le UV seguono le coordinate del mondo: il disegno continua da sala a corridoio
 let pavM=null;const pav=()=>{if(!pavM){const P=pavimento(fam);pavM=lucida({map:P.map,normalMap:P.normalMap,roughnessMap:P.roughnessMap,roughness:1,metalness:0},.3,.22);pavM.userData.nm=P.normalMap;pavM.envMapIntensity=.25}return pavM};
 // decalcomania piatta a terra (ombre di contatto, tappeti)
 const aPiano=(m,x,y,z,w,l,ry=0,o=root)=>{const g=new THREE.PlaneGeometry(w,l);g.rotateX(-Math.PI/2);g.rotateY(ry);const q=new THREE.Mesh(g,m);q.position.set(x,y,z);q.receiveShadow=!m.isMeshBasicMaterial;o.add(q);return q};
 const macchia=(x,z,w,l,tipo='tonda')=>aPiano(OM[tipo],x,.075,z,w,l);
 const tap=new Map(),tMat=forma=>{if(!tap.has(forma)){const m=new THREE.MeshStandardMaterial({map:tappeto(fam,forma),roughness:.95,alphaTest:.5});tap.set(forma,m)}return tap.get(forma)};
 const medaglione=(forma,x,z,lato,y=.045)=>aPiano(tMat(forma),x,y,z,lato,lato);
 const pasM=new Map(),passa=(x,z,larga,lunga,asse,col)=>{const k=col||'';if(!pasM.has(k))pasM.set(k,new THREE.MeshStandardMaterial({map:passatoia(fam,col),roughness:.95}));
  const g=new THREE.PlaneGeometry(larga,lunga),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setY(i,uv.getY(i)*lunga/larga);g.rotateX(-Math.PI/2);if(asse=='x')g.rotateY(Math.PI/2);const q=new THREE.Mesh(g,pasM.get(k));q.position.set(x,.066,z);q.receiveShadow=true;add(q)};
 rects.forEach(r=>{const w=r.x1-r.x0,l=r.z1-r.z0;
  const g=new THREE.PlaneGeometry(w,l),uv=g.attributes.uv,P0=g.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(r.x0+w/2+P0.getX(i))/LATO,-(r.z0+l/2-P0.getY(i))/LATO);
  const f=mesh(g,pav(),r.x0+w/2,0,r.z0+l/2,false,true);f.rotation.x=-Math.PI/2;f.userData.dyn=1;add(f);
  const cc=r.carpet||(r.cor?{col:fam=='roma'?'#b3222f':fam=='preistoria'?'#9a4a2a':'#2a6fd6'}:null);
  if(cc){const ax=r.cor?r.ax:(cc.ax||'z'),cw=r.cor?4.4:cc.w,cl=ax=='z'?l+(r.cor?2:0):w+2,cx=r.cor||ax=='x'?r.x0+w/2:cc.x,cz=!r.cor&&ax=='x'&&cc.z!=null?cc.z:r.z0+l/2;
   const C=(a,b,c2,mm,dx)=>add(mesh(ax=='z'?RB(a,b,c2,.03):RB(c2,b,a,.03),mm,ax=='z'?cx+dx:cx,.03,ax=='z'?cz:cz+dx,false,true));
   C(cw,.06,cl,M(cc.col,{},'stoffa'),0);passa(cx,cz,cw,cl,ax,r.cor?null:cc.col);C(.1,.075,cl,M('#e2b53c'),-cw/2);C(.1,.075,cl,M('#e2b53c'),cw/2)}
  if(r.room&&!r.hall&&!ext){medaglione('quadro',r.x0+w/2,r.z0+l/2,3.4)}
  if(!ext){const tz=mesh(RB(w+2.4,.3,l+2.4,.1),new THREE.MeshStandardMaterial({map:stone,normalMap:rilievoDa(stone.image,3),roughness:.85}),r.x0+w/2,-.17,r.z0+l/2,false,true);add(tz)}});
 // anello del corridoio: tappeto rosso lungo la linea di mezzo dei quattro lati e cortile con siepe, aiuole e fontana (tutto basso, per non coprire chi cammina dietro)
 if(spec.ring&&!ext){const RW=spec.ring.w,c0=RW/2,c1=NX-RW/2,cm=M(spec.ring.col,{},'stoffa'),gold=M('#e2b53c');
  [[c0,c1,c0,'x'],[c0,c1,c1,'x'],[c0,c1,c0,'z'],[c0,c1,c1,'z']].forEach(([a,b,pos,ax])=>{const L=b-a+4,m=(a+b)/2,g=(w,y,ll)=>ax=='x'?RB(ll,y,w,.03):RB(w,y,ll,.03),X=ax=='x'?m:pos,Z=ax=='x'?pos:m;
   add(mesh(g(4,.06,L),cm,X,.03,Z,false,true));[-1,1].forEach(sg=>add(mesh(g(.18,.07,L),gold,ax=='x'?X:X+sg*1.8,.03,ax=='x'?Z+sg*1.8:Z,false,true)))});
  const k0=RW,k1=NX-RW;
  for(let i=k0;i<k1;i++){[[i+.5,k0+.5],[i+.5,k1-.5],[k0+.5,i+.5],[k1-.5,i+.5]].forEach(([x,z])=>siepe(x,z))}
  const cx=(k0+k1)/2;gn(root,'fontana',{x:cx,z:cx,ol:true});luci.fonte(root,'fontana',cx,1.3,cx+1.6);
  OLD=true;for(let i=0;i<260;i++){const x=k0+1.5+rnd()*(k1-k0-3),z=k0+1.5+rnd()*(k1-k0-3);if(Math.hypot(x-cx,z-cx)<5.6)continue;flower(x,z)}OLD=false}
 // sale di forma diversa: angoli tagliati (ottagonale), colonne (sala d'onore), tappeto tondo (salottino), passatoia (galleria)
 if(spec.lay&&!ext){spec.lay.rooms.forEach(r=>{const th=themes[r.key]||themes[Object.keys(themes)[0]],cx=(r.x0+r.x1)/2,cz=(r.z0+r.z1)/2;
  if(r.c){const c=r.c,tri=(pts,h,colr)=>{const sh=new THREE.Shape();pts.forEach(([x,z],i)=>i?sh.lineTo(x,-z):sh.moveTo(x,-z));const g=new THREE.ExtrudeGeometry(sh,{depth:h,bevelEnabled:false});g.rotateX(-Math.PI/2);const o=new THREE.Mesh(g,M(colr));o.castShadow=true;o.receiveShadow=true;add(o);
    const cap=new THREE.Mesh(g.clone().scale(1,.06/h,1),M('#9a7a4a'));cap.position.y=h;add(cap)};
   const e=.5,cwr=ST.m?ST.m[0]:th.wr,cwl=ST.m?ST.m[1]:th.wl;tri([[r.x0-e,r.z0-e],[r.x0+c,r.z0-e],[r.x0-e,r.z0+c]],WALL,cwl);tri([[r.x1-c,r.z0-e],[r.x1+e,r.z0-e],[r.x1+e,r.z0+c]],WALL,cwr);tri([[r.x0-e,r.z1-c],[r.x0+c,r.z1+e],[r.x0-e,r.z1+e]],WALL,cwl);
   // fascia lungo la diagonale da (ax,az) a (bx,bz), con la faccia verso il centro della sala
   const diag=(tex,passo,ax,az,bx,bz,y0,y1,sp)=>{const L=Math.hypot(bx-ax,bz-az),g=new THREE.BoxGeometry(L,y1-y0,sp),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)*L/passo);const o=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:tex,roughness:.7}));
    let nx=cx-(ax+bx)/2,nz=cz-(az+bz)/2;const n=Math.hypot(nx,nz);o.position.set((ax+bx)/2+nx/n*sp/2,(y0+y1)/2,(az+bz)/2+nz/n*sp/2);o.rotation.y=Math.atan2(nx,nz);o.receiveShadow=true;add(o)};
   [[r.x0,r.z0+c,r.x0+c,r.z0],[r.x1-c,r.z0,r.x1,r.z0+c],[r.x0,r.z1-c,r.x0+c,r.z1]].forEach(([ax,az,bx,bz])=>{diag(zoccolo(fam),1.6,ax,az,bx,bz,.28,.98,.07);diag(fregio(fam),6,ax,az,bx,bz,2.92,3.27,.05)});tri([[r.x1+e,r.z1-c],[r.x1+e,r.z1+e],[r.x1-c,r.z1+e]],.9,th.wr);
   medaglione('otto',cx,cz,12.4)}
  if(r.t=='grand'){[[.33,.33],[.78,.33],[.33,.78],[.78,.78]].forEach(([u,v])=>{const x=r.x0+u*(r.x1-r.x0),z=r.z0+v*(r.z1-r.z0);if(ST.l=='classica')gn(root,'colonna',{x,z,sy:WALL/3.4,ol:true});else for(const a of[0,Math.PI])gn(root,'lesena_'+ST.l,{x,z:z+(a?.05:-.05),ry:a,pal:{tinta:ST.z},ol:false});macchia(x,z,2.6,2.6,'quadra')})}
  if(r.t=='small')medaglione('tondo',cx,cz,9.4);
  if(r.t=='gallery'){const lx=r.x1-r.x0>r.z1-r.z0,L=(lx?r.x1-r.x0:r.z1-r.z0)-6;passa(cx,cz,2.4,L,lx?'x':'z')}})}
 // croce: tappeto rosso lungo i bracci, tappeto tondo e fontana nella rotonda, giardini negli angoli, insegne dei bracci
 if(spec.cross&&!ext){const X=spec.cross,N=X.N,m=(X.a0+X.a1)/2,cm=M(X.col,{},'stoffa'),gold=M('#e2b53c');
  [[1,X.c0+8,'z'],[X.c1-8,N-1,'z'],[1,X.c0+8,'x'],[X.c1-8,N-1,'x']].forEach(([a,b,ax])=>{const L=b-a,mm=(a+b)/2,g=(w,y,ll)=>ax=='x'?RB(ll,y,w,.03):RB(w,y,ll,.03),Xp=ax=='x'?mm:m,Zp=ax=='x'?m:mm;
   add(mesh(g(4,.06,L),cm,Xp,.03,Zp,false,true));[-1,1].forEach(sg=>add(mesh(g(.18,.07,L),gold,ax=='x'?Xp:Xp+sg*1.8,.03,ax=='x'?Zp+sg*1.8:Zp,false,true)))});
  medaglione('tondo',m,m,22.4,.05);
  gn(root,'fontana',{x:m,z:m,ol:true});luci.fonte(root,'fontana',m,1.3,m+1.6);
  OLD=true;const inC=(x,z,g)=>(x>X.c0-g&&x<X.c1+g&&z>X.c0-g&&z<X.c1+g)||(x>X.a0-g&&x<X.a1+g)||(z>X.a0-g&&z<X.a1+g);
  for(let i=0;i<70;i++){const x=-3+rnd()*(N+6),z=-3+rnd()*(N+6);if(inC(x,z,5))continue;tree(x,z,.9+rnd()*.6,rnd()<.35?1:0)}
  for(let i=0;i<260;i++){const x=rnd()*N,z=rnd()*N;if(inC(x,z,2.2))continue;flower(x,z)}
  for(let i=0;i<90;i++){const x=rnd()*N,z=rnd()*N;if(inC(x,z,2.6))continue;bush(x,z,.8+rnd()*.6)}OLD=false;
  const lab=(t,x,z)=>{const lb=label(t,{size:26,sc:60,bg:'rgba(90,55,25,.9)'});lb.position.set(x,3.9,z);add(lb)};
  const ar=id=>(X.arms.find(a=>a.id==id)||{name:''});lab(ar('e').emoji+' '+ar('e').name.toUpperCase(),X.c1+.6,m);lab(ar('s').emoji+' '+ar('s').name.toUpperCase(),m,X.c1+.6)}
 // bordi bassi davanti (a spaccato)
 const trM=M('#cdbf9f');
 const spans=(a,b,open)=>{const o=[...open].sort((u,v)=>u[0]-v[0]),out=[];let c=a;o.forEach(([p,q])=>{if(p>c)out.push([c,p]);c=Math.max(c,q)});if(b>c)out.push([c,b]);return out};
 let nq=0;const prossimo=()=>{const q=QUADRI[fam];return q[nq++%q.length]};
 const usedW={};const pickEm=key=>{const fpool={han:['🏯','🐎','📜','🪙','🏹','⚔️','🧵','🐫','🏮','🖌️','🔭','🌏','🐉','🏺','🎋','🍵','⭐','🌙','🧭','🛡️','🌾','📚','🪷','☸️'],indo:['🪷','🐘','☸️','🧱','🦁','🐂','🏺','🌳','🙏','📿','🪙','🔥','🐄','🐎','🌾','🦚','⭐','🌙','🏯','📜','🌊','🌿','💧','⚖️'],vedica:['🪷','🐘','☸️','🧱','🦁','🐂','🏺','🌳','🙏','📿','🪙','🔥','🐄','🐎','🌾','🦚','⭐','🌙','🏯','📜','🌊','🌿','💧','⚖️'],maurya:['🪷','🐘','☸️','🧱','🦁','🐂','🏺','🌳','🙏','📿','🪙','🔥','🐄','🐎','🌾','🦚','⭐','🌙','🏯','📜','🌊','🌿','💧','⚖️'],persia:['👑','🏹','🛣️','🔥','🐎','🪙','📜','🏛️','🦁','🐂','🌹','⚔️','🛡️','⛵','☀️','🍞','🍷','🐫','🗺️','⚖️','🦅','🌾','🏺','⭐'],giappone:['🏺','🌰','🐚','🦌','🐗','🐟','🔥','🛶','🌳','🌊','⭐'],nok:['🏺','🌾','🔥','⚒️','🐒','🐘','🐍','🥁','📿','🌳','🏹','👑','🔺','📜','🪙','🦁','⭐','🌙','🌿','🪨','🫘','🐆','🏞️','☀️'],celti:['🧂', '⛏️', '👑', '🏺', '🔥', '🛖', '🐂', '🌲', '⛰️', '🛡️', '⚔️', '🌿', '🌳', '💧', '🦌', '🌙', '⭐', '🐗', '🌀', '🔨'],sciti:['🐎','🏹','🥇','🦌','🐆','🌾','🛖','🥛','🧊','🏔️','⚓','🏺','🦅','🛡️','🌙','⭐'],etruschi:['🏺','⚱️','🎨','🐆','🎶','🍇','⚡','🐑','🛖','🔨','🪖','🏛️','🐺','⚔️','🛡️','🍷','🫒','🌾','🪙','📜','🔥','🐬','🌿','🐎'],fenici:['⛵','⚓','🌲','🐚','🔤','📜','🏺','👑','🌊','⭐','🧭','🐟','🌙','🐘','⚔️','🛡️','🫒','🌾','🪙','🏛️','🔥','🪵','🐬','🧵'],micenei:['🐂','🏺','🪓','🐬','👑','🌿','🐍','📜','🌸','⛵','🌋','🐟','🐒','🦁','🗡️','🛡️','🐴','🦅','🫒','🍷','🔥','⚓','⭐','🌙'],babilonesi:['⚖️','🐉','🦁','🌙','⭐','🧱','📜','👑','🐎','🪨','🏺','🌾','🔭','🌿','🐂','💧','🔏','🌟','🔥','⚕️','🐫','🏹','🛡️','🌴'],hindukush:['🏔️','🪙','🗿','👑','☸️','🐎','🐪','🏛️','🏺','🍇','🦉','🏹','⚔️','📜','🪷','🌙','⭐','🔥','🌾','🛡️','🎭','🌿','🐘','💧'],cina:['🐉','🏺','🌾','🐢','🦴','🔔','📜','🎋','🌸','🪷','🏯','☯️','🐎','🛞','🌙','☀️','⭐','🐟','🍵','🎶','⚔️','🏹','🧱','🪙'],assiri:['🦁','🐂','🏹','🐎','🏰','🌳','👑','🛡️','📜','🌙','⭐','🦅','🐪','🍇','🪙','🏺','💧','🔥','🌾','📚','🌊','🪨','⚔️','🐑'],sumeri:['🧱','🌾','🐂','🌙','⭐','🏺','🐑','🐟','🌴','🛶','🦁','🪙','🎵','🍺','🐐','🦅','🔥','🌊','🪨','🐄','🏹','💍','🛡️','📏'],preistoria:['🦴','🌋','🌿','🦕','🪨','🔥','🐚','🦣','🐾','🏔️','🦌','🐟','🌾','🏹','🎨','🪶','🐘','🦬','🐺','🌲','🍄','🐗','🪵','🌙'],roma:['🏛️','🏺','🗿','⚔️','🌿','🦅','🏟️','📜','⚖️','🔱','🛡️','🪙','🍇','🫒','🐺','⛵','🏹','🌋','🐎','🍷'],egitto:['👁️','🐍','🦅','🪲','🔺','🌊','🐊','🐈','☀️','📜','🏺','🌾','🐪','⚱️','🪶','🌙','🦁','🐄'],hall:['🖼️','🌄','🏰','🎨','📜','🌳','🗺️','⛵','🌍','🏺']}[fam]||['🖼️'];
  const u=usedW[key]||(usedW[key]=new Set(((spec.usedEm||{})[key]||[]).concat(objs.filter(o=>o.k=='wall').map(o=>o.emoji))));const e=fpool.find(x=>!u.has(x));if(e)u.add(e);return e||null};
 // pareti davanti: alte come le altre (finestre, quadri, stendardi), diventano trasparenti quando il personaggio ci passa dietro
 const FPAL=['#8aa7c7','#c79a6a','#7fae8a','#b46d6d','#a79ac7','#d9c27a'],FEM={roma:['🏛️','🏺','🗿','⚔️','🌿','🦅'],egitto:['👁️','🐍','🦅','🪲','🔺','🌊'],assiri:['🦁','🐂','🏹','🏰','🌳','📚'],cina:['🐉','🏺','📜','🔔','🎋','🏯'],han:['🏯','🐎','📜','🧭','🐫','🏮'],indo:['🧱','🐂','🏺','🌾','🐘','💧'],vedica:['☸️','🪷','🔥','🌳','📿','🦚'],maurya:['🦁','🐘','☸️','📜','🏯','🐚'],hindukush:['🏔️','🪙','🗿','👑','☸️','🐪'],babilonesi:['🦁','🐉','⚖️','🌙','⭐','🧱'],micenei:['🐂','🐬','🦁','🏺','🐴','🌸'],fenici:['⛵','🐚','🌲','🏺','🐘','🌙'],etruschi:['🏺','🐆','🍇','⚡','🎶','🐺'],persia:['👑','🏹','🔥','🦁','🌹','🐎'],celti:['🧂','🛡️','👑','🌿','⛏️','🏺'],giappone:['🏺','🐚','🦌','🌾','🔔','👑'],nok:['🏺','🌾','⚒️','👑','🔺','🏹'],sciti:['🐎','🏹','🥇','🦌','🌾','🛡️'],sumeri:['🧱','🌾','🐂','🌙','⭐','🏺'],preistoria:['🦴','🌋','🌿','🦕','🪨','🔥'],hall:['🖼️','🌄','🏰','🎨','📜','🌳']};
 curbs.forEach(cb=>{const th=themes[cb.key]||themes[Object.keys(themes)[0]],Z=cb.axis=='z',mats=[];
  const fm=(c,o={},tipo)=>{const m=pbr(c,{transparent:true,...o},tipo);mats.push(m);return m};
  const mt=fm(Z?th.wr:th.wl,{},'intonaco'),cap=fm('#9a7a4a'),jm=fm('#e2d6b8'),wd=fm('#8a5a2b'),sill=fm('#e8d3a8'),base=fm('#6b4a24'),gl=new THREE.MeshPhysicalMaterial({color:0xcfeaff,transparent:true,opacity:.22,roughness:.05,clearcoat:1});gl.userData.base=.22;mats.push(gl);
  const grp=new THREE.Group();grp.userData.nomerge=1;
  const at=(u,off)=>Z?[u,cb.line+off]:[cb.line+off,u],box=(L,H,D)=>Z?RB(L,H,D,.04):RB(D,H,L,.04);
  const pc=(p,q,y0,y1,m,d=.5,off=.25,sh=true)=>{if(q-p<.01)return;const[x,z]=at((p+q)/2,off);const o=new THREE.Mesh(m.userData.box?uvScatola((b=>b.index?b.toNonIndexed():b.clone())(box(q-p,y1-y0,d)),x,(y0+y1)/2,z):box(q-p,y1-y0,d),m);o.position.set(x,(y0+y1)/2,z);o.castShadow=sh;o.receiveShadow=true;grp.add(o)};
  const busy=p=>cb.open.some(([a,b])=>p>a-1.4&&p<b+1.4)||(cb.fd||[]).some(d=>d.per&&Math.abs(p-d.p)<3.4),wins=[];
  if(cb.b-cb.a>5)for(let p=cb.a+3.6;p<cb.b-1;p+=3.2){if(!busy(p))wins.push([p-.85,p+.85])}
  const holes=[...cb.open,...wins];
  spans(cb.a,cb.b,holes).forEach(([p,q])=>pc(p,q,0,WALL,mt));
  spans(cb.a,cb.b,cb.open).forEach(([p,q])=>{pc(p,q,WALL,WALL+.22,cap,.75);pc(p,q,0,.28,base,.62,.25,false)});
  const sfuma=new Map(),fc=(c,o,tipo)=>{const k=c+(tipo||'');if(!sfuma.has(k))sfuma.set(k,fm(c,o,tipo));return sfuma.get(k)},RY=Z?0:Math.PI/2;
  const pezzo=(nome,u,off,y,o={})=>{const[x,z]=at(u,off);return gn(grp,nome,{x,y,z,ry:RY,mat:fc,ol:false,...o})};
  wins.forEach(([p,q])=>{const m=(p+q)/2;pc(p,q,0,1.0,mt);pc(p,q,2.45,WALL,mt);pc(p,q,1.05,2.4,gl,.04,.25,false);
   pezzo('finestra',m,.25,0)});
  cb.open.forEach(([p,q])=>{pc(p,q,2.9,WALL,mt);pezzo('stipiti',(p+q)/2,.25,0,{sx:(q-p)/2.3})});
  // decorazioni sul lato interno (si vedono quando la parete diventa trasparente)
  let i=0;const ems=FEM[fam]||FEM.hall;
  for(let g=cb.a+2;g<cb.b-1;g+=3.2,i++){if(cb.open.some(([a,b])=>g>a-1&&g<b+1)||(cb.fd||[]).some(d=>Math.abs(g-d.p)<3.2))continue;const k=(i+1)%3,[x,z]=at(g,-.06),d=new THREE.Group();d.position.set(x,0,z);d.rotation.y=Z?Math.PI:-Math.PI/2;
   const RQ=REPERTI[fam],em=k==1||RQ?null:pickEm(cb.key);if(k!=1&&!em&&!RQ)continue;
   if(k==0){d.position.y=2.0;gn(d,'cornice',{mat:fm,ol:false});const cv=new THREE.Mesh(new THREE.PlaneGeometry(1.5,1.6),fm(fam=='egitto'?'#e9d9a6':fam=='preistoria'?'#d8c7a3':fam=='sumeri'?'#dcc6a0':FPAL[i%6]));cv.position.z=.07;d.add(cv);
    if(RQ){const p=tela(prossimo(),1.5,1.6,{transparent:true});p.position.z=.075;mats.push(p.material);d.add(p)}else{const e=new THREE.Sprite(new THREE.SpriteMaterial({map:emojiTex(em),transparent:true}));e.scale.set(1.2,1.2,1);e.position.z=.2;mats.push(e.material);d.add(e)}}
   else if(k==1){d.position.y=2.1;gn(d,'arazzo',{pal:{drappo:['#7b2d8e','#b3222f','#2a6fd6'][i%3]},mat:(c,o,tipo)=>fm(c,{side:THREE.DoubleSide},tipo),ol:false})}
   else{d.position.y=2.3;gn(d,'scudo',{mat:fm,ol:false});if(!RQ){const e=new THREE.Sprite(new THREE.SpriteMaterial({map:emojiTex(fam=='assiri'?'🦁':fam=='cina'?'🐉':fam=='han'?'🏯':fam=='indo'?'🧱':fam=='vedica'?'☸️':fam=='maurya'?'🦁':fam=='hindukush'?'🏔️':fam=='babilonesi'?'🐉':fam=='micenei'?'🐂':fam=='fenici'?'⛵':fam=='etruschi'?'🏺':fam=='persia'?'👑':fam=='sciti'?'🐎':fam=='celti'?'🛡️':fam=='nok'?'🏺':fam=='giappone'?'🌸':fam=='sumeri'?'🌙':fam=='egitto'?'☀️':fam=='preistoria'?'🦴':'🛡️'),transparent:true}));e.scale.set(.7,.7,1);e.position.z=.2;mats.push(e.material);d.add(e)}}
   grp.add(d)}
  // porte sul lato davanti del corridoio del museo
  (cb.fd||[]).forEach(d=>{const mid=d.p;pezzo('portone',mid,.32,0,{pal:{porta:d.locked?'#7a7a80':'#4a2c14',porta2:d.locked?'#8a8a90':'#5e3a1e'}});
   const spr=(em,s,u,y,off)=>{const e=new THREE.Sprite(new THREE.SpriteMaterial({map:emojiTex(em),transparent:true}));e.scale.set(s,s,1);const[x,z]=at(u,off);e.position.set(x,y,z);mats.push(e.material);grp.add(e)};
   if(d.per){const P=d.per;pc(mid-1.35,mid+1.35,2.95,3.35,fm(P.c),.12,-.1,false);
    [-1,1].forEach((sg,k)=>{const u=mid+sg*1.72;pc(u-.46,u+.46,.78,2.73,fm(P.c),.1,-.06,false);pc(u-.38,u+.38,.86,2.65,fm(d.locked?'#e7e2da':'#fbf3df'),.04,-.13,false);spr(P.em[k],1.0,u,2.2,-.45);spr(P.em[k+2]||P.em[k],.62,u,1.2,-.45)});
    {const lb=label(d.label,{size:30,sc:58,bg:P.bg}),[x,z]=at(mid,-.6);lb.position.set(x,4.25,z);add(lb)}
    {const lb=label(P.era,{size:20,sc:66,bg:'rgba(30,25,20,.78)'}),[x,z]=at(mid,-.6);lb.position.set(x,3.72,z);add(lb)}}
   else{const lb=label(d.label,{size:24,sc:62}),[x,z]=at(mid,-.6);lb.position.set(x,4.0,z);add(lb)}
   {const[x,z]=at(mid,-.55);add(mesh(RB(2.6,.12,1.1,.05),M('#e6dcc6'),x,.06,z))}
   const pk=new THREE.Mesh(RB(2.4,3,1.6,.01),new THREE.MeshBasicMaterial({visible:false}));const[x,z]=at(mid,-.8);pk.position.set(x,1.5,z);pk.userData.pick={kind:'door',id:d.id};add(pk);pickables.push(pk);d.gx3=x;d.gy3=z});
  mats.forEach(m=>{if(m.userData.base==null)m.userData.base=m.opacity});
  add(grp);fades.push({grp,mats,axis:cb.axis,line:cb.line,a:cb.a,b:cb.b,op:1})});
 // pareti
 const glass=new THREE.MeshPhysicalMaterial({color:0xcfeaff,transparent:true,opacity:.22,roughness:.05,clearcoat:1,depthWrite:false});
 const woodM=M('#8a5a2b'),capM=M('#e8d3a8');
 const wins=[],T=.5;
 // fonti di luce a parete: modello, luce davanti al muro e alone sull'intonaco
 const MURO={torcia:['torcia',2.0,.55,2.5,2.35,.02],applique:['applique',2.1,.55,2.45,2.4,.02],quadro:['lampada_quadro',3.02,.75,2.6,2.35,.17]};
 function aMuro(tipo,axis,u,line,alt){const [nome,y,off,ly,hy,ho]=MURO[tipo],Z=axis=='z',at=o=>Z?[u,line+o]:[line+o,u];
  {const[x,z]=at(0);gn(root,nome,{x,y:alt||y,z,ry:Z?0:Math.PI/2,cast:false})}
  const[x,z]=at(off),[hx,hz]=at(ho);luci.fonte(root,tipo,x,ly,z,{muro:{x:hx,y:hy,z:hz,ry:Z?0:Math.PI/2}})}
 const fascia=(nome,tex,passo)=>{if(!fasce.has(nome))fasce.set(nome,new THREE.MeshStandardMaterial({map:tex,roughness:.7}));return[fasce.get(nome),passo]},fasce=new Map();
 // striscia decorata appoggiata al muro (verso la sala)
 const striscia=([m,passo],Z,line,p,q,y0,y1,sp)=>{const L=q-p;if(L<.3)return;const g=new THREE.BoxGeometry(L,y1-y0,sp),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)*L/passo);if(!Z)g.rotateY(Math.PI/2);
  const o=new THREE.Mesh(g,m);o.position.set(Z?(p+q)/2:line+sp/2,(y0+y1)/2,Z?line+sp/2:(p+q)/2);o.receiveShadow=true;add(o)};
 const aoMuro=(Z,line,a,b,verso,largo=1.5)=>{const L=b-a,m=(a+b)/2,d=line+verso*largo/2,ry=Z?(verso>0?0:Math.PI):(verso>0?Math.PI/2:-Math.PI/2);const g=new THREE.PlaneGeometry(L,largo);g.rotateX(-Math.PI/2);g.rotateY(ry);const o=new THREE.Mesh(g,OM.bordo);o.position.set(Z?m:d,.012,Z?d:m);add(o)};
 const wallSeg=seg=>{const {axis,line,a,b}=seg,Z=axis=='z',th=themes[seg.key]||themes[Object.keys(themes)[0]],wc=ST.m?ST.m[Z?0:1]:Z?th.wr:th.wl;
  const at=(u,off)=>Z?[u,line+off]:[line+off,u],box=(L,H,D,r)=>Z?RB(L,H,D,r):RB(D,H,L,r);
  const torcia=u=>{if(u>a+.2&&u<b-.2)aMuro(/^hall/.test(seg.key)?'applique':'torcia',axis,u,line)};
  const ds=doors.filter(d=>d.wall==seg.wall&&Math.abs((d.line||0)-line)<.01&&d.p>a&&d.p<b),cuts=[];
  ds.forEach(d=>cuts.push({a:d.p-1.15,b:d.p+1.15,door:d}));seg.open.forEach(([p,q])=>cuts.push({a:p,b:q,open:1}));
  const busy=p=>cuts.some(c=>{const m=c.door&&c.door.per?2.4:1.4;return p>c.a-m&&p<c.b+m});
  if(!seg.cor)for(let p=a+3.6;p<b-1;p+=3.2){if(busy(p))continue;cuts.push({a:p-.85,b:p+.85,win:1})}
  cuts.sort((u,v)=>u.a-v.a);seg.cuts=cuts;
  const put=(p,q,y0,y1)=>{if(q-p<.01)return;const m=(p+q)/2,[x,z]=at(m,-T/2);add(mesh(box(q-p,y1-y0,T,.06),M(wc,{},'intonaco'),x,(y0+y1)/2,z))};
  let cur=a-(seg.wall=='R'&&!seg.cor?T:0);
  cuts.forEach(c=>{put(cur,c.a,0,WALL);cur=c.b;const mid=(c.a+c.b)/2,Lc=c.b-c.a;
   if(c.win){put(c.a,c.b,0,1.0);put(c.a,c.b,2.45,WALL);{const[x,z]=at(mid,-T/2);add(mesh(Z?new THREE.BoxGeometry(Lc,1.45,.04):new THREE.BoxGeometry(.04,1.45,Lc),glass,x,1.72,z,false,false,false))}
    {const[x,z]=at(mid,-T/2);gn(root,'finestra',{x,z,ry:Z?0:Math.PI/2,ol:false});}
    wins.push([axis,mid])}
   if(c.open){put(c.a,c.b,2.9,WALL);
    {const[x,z]=at(mid,-T/2+.05);gn(root,'stipiti',{x,z,ry:Z?0:Math.PI/2,sx:Lc/2.3,ol:true})}
    if(th.title){const lb=label(th.title.replace(/^[^·]*·\s*/,''),{size:22,sc:66,bg:'rgba(90,55,25,.88)'}),[x,z]=at(mid,.3);lb.position.set(x,3.7,z);add(lb)}}
   if(c.open||(c.door&&!c.door.per)){torcia(c.a-.38);torcia(c.b+.38)}
   if(c.door){const d=c.door;put(c.a,c.b,2.75,WALL);OLD=true;
    if(d.per)[-1.72,1.72].forEach(du=>aMuro('quadro',axis,mid+du,line,2.95));
    {const[x,z]=at(mid,-T/2+.1);gn(root,'portone',{x,z,ry:Z?0:Math.PI/2,pal:{porta:d.locked?'#7a7a80':'#4a2c14',porta2:d.locked?'#8a8a90':'#5e3a1e'},ol:true})}OLD=false;
    if(d.per){const P=d.per;{const lb=label(d.label,{size:30,sc:58,bg:P.bg}),[x,z]=at(mid,.4);lb.position.set(x,4.25,z);add(lb)}
     {const lb=label(P.era,{size:20,sc:66,bg:'rgba(30,25,20,.78)'}),[x,z]=at(mid,.4);lb.position.set(x,3.72,z);add(lb)}
     {const[x,z]=at(mid,.02);add(mesh(box(2.7,.42,.12,.04),M(P.c),x,3.12,z))}
     [-1,1].forEach((sg,k)=>{const u=mid+sg*1.72;{const[x,z]=at(u,.03);add(mesh(box(.92,1.95,.1,.04),M(P.c),x,1.75,z))}{const[x,z]=at(u,.09);add(mesh(box(.76,1.79,.04,.02),M(d.locked?'#e7e2da':'#fbf3df'),x,1.75,z))}
      const e=emojiSprite(P.em[k],1.0),[x,z]=at(u,.4);e.position.set(x,2.2,z);add(e);const e2=emojiSprite(P.em[k+2]||P.em[k],.62),[x2,z2]=at(u,.4);e2.position.set(x2,1.2,z2);add(e2)})}
    else{const lb=label(d.label,{size:24,sc:62}),[x,z]=at(mid,.4);lb.position.set(x,4.0,z);add(lb)}
    {const[x,z]=at(mid,.55);add(mesh(box(2.6,.12,1.1,.05),M('#e6dcc6'),x,.06,z))}
    const pk=new THREE.Mesh(box(2.4,3,1.6,.01),new THREE.MeshBasicMaterial({visible:false}));const[x,z]=at(mid,.8);pk.position.set(x,1.5,z);pk.userData.pick={kind:'door',id:d.id};add(pk);pickables.push(pk);d.gx3=x;d.gy3=z}});
  put(cur,b,0,WALL);
  {const Zc=fascia('z',zoccolo(fam),1.6),Fr=fascia('f',fregio(fam),6),a0=a,buchi=cuts.filter(c=>!c.win).map(c=>[c.a-.24,c.b+.24]);
   spans(a0,b,buchi).forEach(([p,q])=>striscia(Zc,Z,line,p,q,.28,.98,.07));
   spans(a0,b,cuts.filter(c=>c.door&&c.door.per).map(c=>[c.a-.9,c.b+.9])).forEach(([p,q])=>striscia(Fr,Z,line,p,q,2.92,3.27,.05));
   if(!seg.cor)for(const u of[a+.42,b-.42])if(!cuts.some(c=>!c.win&&u>c.a-.8&&u<c.b+.8)){const[x,z]=at(u,.02);gn(root,'lesena_'+ST.l,{x,z,ry:Z?0:Math.PI/2,pal:{tinta:ST.z,fondo:wc},ol:false})}
   spans(a,b,seg.open).forEach(([p,q])=>aoMuro(Z,line,p,q,1))}
  // nei corridoi non ci sono finestre: torce a passo regolare
  if(seg.cor)for(let u=a+3.6;u<b-1.5;u+=6.4)if(!busy(u))torcia(u);
  spans(a-(seg.wall=='R'&&!seg.cor?T:0),b,seg.open).forEach(([p,q])=>{const Lt=q-p;{const[x,z]=at(p+Lt/2,.1);add(mesh(box(Lt,.28,.2,.04),M('#6b4a24'),x,.14,z))}{const[x,z]=at(p+Lt/2,-T/2);add(mesh(box(Lt,.22,T+.25,.06),M('#9a7a4a'),x,WALL+.05,z))}for(let u=p+.5;u<q;u+=1){const[x,z]=at(u,.06);gn(root,'dentelli',{x,y:WALL-.14,z,ry:Z?0:Math.PI/2,cast:false,ol:false})}})};
 if(ext)buildExterior(spec,add,tree,doors,pickables);else segs.forEach(wallSeg);
 if(!ext)curbs.forEach(cb=>spans(cb.a,cb.b,cb.open).forEach(([p,q])=>aoMuro(cb.axis=='z',cb.line,p,q,-1,1.1)));
 // pareti basse (partizioni tra le sale)
 OLD=true;(part||[]).forEach(r=>{const [x0,x1,ya,yb]=r;const th=themes[(regs.find(q=>ya<q.y)||regs[0]).key];add(mesh(RB(x1-x0,1.7,yb-ya,.1),M(th.wr),(x0+x1)/2,.85,(ya+yb)/2));add(mesh(RB(x1-x0+.12,.16,yb-ya+.12,.06),M(th.a),(x0+x1)/2,1.75,(ya+yb)/2))});OLD=true;
 // decorazioni alle pareti
 const PAINT=['#8aa7c7','#c79a6a','#7fae8a','#b46d6d','#a79ac7','#d9c27a'],EMF={roma:['🏛️','🏺','🗿','⚔️','🌿','🦅'],egitto:['👁️','🐍','🦅','🪲','🔺','🌊'],assiri:['🦁','🐂','🏹','🏰','🌳','📚'],cina:['🐉','🏺','📜','🔔','🎋','🏯'],han:['🏯','🐎','📜','🧭','🐫','🏮'],indo:['🧱','🐂','🏺','🌾','🐘','💧'],vedica:['☸️','🪷','🔥','🌳','📿','🦚'],maurya:['🦁','🐘','☸️','📜','🏯','🐚'],hindukush:['🏔️','🪙','🗿','👑','☸️','🐪'],babilonesi:['🦁','🐉','⚖️','🌙','⭐','🧱'],micenei:['🐂','🐬','🦁','🏺','🐴','🌸'],fenici:['⛵','🐚','🌲','🏺','🐘','🌙'],etruschi:['🏺','🐆','🍇','⚡','🎶','🐺'],persia:['👑','🏹','🔥','🦁','🌹','🐎'],celti:['🧂','🛡️','👑','🌿','⛏️','🏺'],giappone:['🏺','🐚','🦌','🌾','🔔','👑'],nok:['🏺','🌾','⚒️','👑','🔺','🏹'],sciti:['🐎','🏹','🥇','🦌','🌾','🛡️'],sumeri:['🧱','🌾','🐂','🌙','⭐','🏺'],preistoria:['🦴','🌋','🌿','🦕','🪨','🔥'],hall:['🖼️','🌄','🏰','🎨','📜','🌳']};
 const place=(g3,axis,pos,h,ln=0)=>{g3.position.set(axis=='z'?pos:ln+.06,h,axis=='z'?ln+.06:pos);if(axis=='x')g3.rotation.y=Math.PI/2;if(axis=='p')g3.rotation.y=0;add(g3)};
 function picture(axis,pos,emoji,bg,wo,low,po,quadro){const g=new THREE.Group();const w=low?.9:1.5,h=low?.8:1.6;OLD=false;
  const Q=quadro||(wo&&REPERTI[fam]&&REPERTI[fam].quadri[wo.id]);
  gn(g,'cornice',{sx:w/1.5,sy:h/1.6,ol:false});g.add(mesh(new THREE.PlaneGeometry(w,h),M(bg),0,0,.07,false,true,false));
  if(Q){const p=tela(Q,w,h);p.position.z=.078;g.add(p)}else{const e=emojiSprite(emoji,Math.min(w,h)*.8);e.position.set(0,0,.2);g.add(e)}OLD=true;
  if(axis=='p'){g.position.set(pos,1.2,po+.06)}else{const ln=po||0;g.position.set(axis=='z'?pos:ln+.06,2.0,axis=='z'?ln+.06:pos);if(axis=='x')g.rotation.y=Math.PI/2}
  add(g);if(!low&&(axis=='z'||axis=='x'))aMuro('quadro',axis,pos,po||0);if(wo){const pk=new THREE.Mesh(new THREE.BoxGeometry(2,2.2,1.4),new THREE.MeshBasicMaterial({visible:false}));pk.position.copy(g.position);pk.userData.pick={kind:'obj',id:wo.id};add(pk);pickables.push(pk);dynObjs.push({id:wo.id,wall:true,x:g.position.x,y:g.position.y,z:g.position.z,axis})}}
 const segObjs=seg=>objs.filter(o=>o.k=='wall'&&o.wall==seg.wall&&Math.abs((o.wl||0)-seg.line)<.01&&o.p>seg.a&&o.p<seg.b);
 if(!ext)segs.forEach(seg=>segObjs(seg).forEach(o=>picture(seg.axis,o.p,o.emoji,fam=='egitto'?'#e9d9a6':fam=='preistoria'?'#d8c7a3':fam=='sumeri'?'#dcc6a0':'#d9c27a',o,false,seg.line)));
 if(!ext)segs.forEach(seg=>{const {axis,line,a,b}=seg,Z=axis=='z';let i=0;
  for(let g=a+2;g<b-1;g+=3.2,i++){if(seg.cuts.some(c=>!c.win&&g>c.a-(c.door&&c.door.per?2.3:1)&&g<c.b+(c.door&&c.door.per?2.3:1)))continue;
   if(segObjs(seg).some(o=>Math.abs(o.p-g)<1.7))continue;const wo=null,k=(i+(Z?0:2)+(seg.cor?1:0))%3,pf=fam=='egitto'||fam=='preistoria'||fam=='sumeri';
   if(k==1){const bb=new THREE.Group();gn(bb,'arazzo',{pal:{drappo:['#7b2d8e','#b3222f','#2a6fd6'][i%3]},ol:false,cast:false});place(bb,axis,g,2.1,line)}
   else if(REPERTI[fam])picture(axis,g,null,'#d9c27a',null,false,line,prossimo());
   else{const em=pickEm(seg.key);if(em)picture(axis,g,em,fam=='egitto'?'#e9d9a6':fam=='preistoria'?'#d8c7a3':fam=='sumeri'?'#dcc6a0':PAINT[i%6],null,false,line)}}
  // oggetti a parete che non cadono su uno slot (per sicurezza)
 });
 // oggetti a parete sulle partizioni
 objs.filter(o=>o.k=='wall'&&o.wall=='P').forEach(o=>picture('p',o.p,o.emoji,'#d9c27a',o,true,o.po));
 // arredi
 const S=[]; // solido -> gestito dal gioco
 const plantF=(x,z,s=1)=>{const g=new THREE.Group();g.position.set(x,0,z);gn(g,'vaso',{s,ol:true});add(g);macchia(x,z,1.5*s,1.5*s);return g};
 const bench=(x,z)=>{const g=new THREE.Group();g.position.set(x,0,z);gn(g,'panca',{ol:true});add(g);macchia(x,z,3.1,1.5,'quadra')};
 if(!VETRO.map){VETRO.map=vetrata();VETRO.needsUpdate=true}
 const glassM=VETRO,teca=(w,h,d)=>new THREE.BoxGeometry(w,h,d);
 // espositori: forme diverse a seconda dell'oggetto e dell'ala, per sale meno monotone
 const WOOD={roma:'#7a4a22',egitto:'#b08a4a',sumeri:'#8a6a3a',assiri:'#5b4636',cina:'#7f1d1d',han:'#3b2a1a',indo:'#7c3a12',vedica:'#7c3a12',maurya:'#3b2a1a',hindukush:'#4a3a2a',babilonesi:'#5b4636',micenei:'#6b3a2a',fenici:'#5b3a2a',etruschi:'#6b3a22',persia:'#5a3d1a',sciti:'#6b4a1f',celti:'#4a3a22',nok:'#6b3a1a',giappone:'#5a2a2a',preistoria:'#6b4a2a'}[fam]||'#7a4a22';
 const TRIM={roma:'#d4a017',egitto:'#2a9d8f',sumeri:'#1e40af',assiri:'#0f766e',cina:'#d4a017',han:'#c9a15a',indo:'#d4a017',vedica:'#d4a017',maurya:'#c9a15a',hindukush:'#1d4e89',babilonesi:'#facc15',micenei:'#be123c',fenici:'#7e22ce',etruschi:'#c2622d',persia:'#c9a15a',sciti:'#d4a017',celti:'#166534',nok:'#c2622d',giappone:'#be185d',preistoria:'#c9a15a'}[fam]||'#d4a017';
 const BOOKC=fam=='cina'||fam=='han'||fam=='indo'||fam=='vedica'||fam=='maurya'||fam=='hindukush'?['#c9a86a','#b7925a','#d9bf88','#a8844e']:fam=='egitto'||fam=='sumeri'?['#d8c08a','#c9a86a','#e2cfa0','#b89a62']:['#b3222f','#2a6fd6','#3f9d3a','#d4a017','#7b2d8e','#c2410c'];
 const hid=t=>{let h=7;for(const c of String(t||''))h=(h*31+c.charCodeAt(0))>>>0;return h};
 const emo=(g,e,sz,y)=>{const sp=emojiSprite(e,sz);sp.position.set(0,y,0);g.add(sp);return sp};
 const TECA={vetrina:2.4,rotonda:2.39,cassettiera:1.99,bacheca:1.3};
 const VC={};const VAR=(kind,id,emoji)=>{if(!id||emoji=='🟠')return 0;VC[kind]=(VC[kind]||0)+1;const h=hid(fam)+VC[kind]*(kind=='case'?2:1)+(hid(id)%2);if(kind=='case')return h%5;if(kind=='plinth')return fam=='preistoria'?[0,1,2,3][h%4]:h%3;return h%4};
 const R=REPERTI[fam],REP=(id,emoji)=>R&&(R.id[id]||R.em[emoji]);
 const pedestal=(x,z,kind,emoji,name,id)=>{let rep;const g=new THREE.Group();g.position.set(x,0,z);const v=VAR(kind,id,emoji);
  const pal={legno:WOOD,fregio:TRIM};BOOKC.slice(0,4).forEach((c,i)=>pal['libro'+i]=c);
  const nome=kind=='case'?['vetrina','libreria','bacheca','rotonda','cassettiera'][v]:kind=='plinth'?['piedistallo','rocco','gradini','masso'][v]:['asta','cavalletto','stendardo','stele'][v];
  gn(g,nome,{pal,ol:true});macchia(x,z,2.4,2.4,nome=='rotonda'||nome=='asta'||nome=='masso'?'tonda':'quadra');
  if(nome=='piedistallo')for(let a=0;a<4;a++){const[m]=fascia('p',fregio(fam),6),q=new THREE.Mesh(new THREE.PlaneGeometry(1.2,.2),m);q.position.set(Math.sin(a*Math.PI/2)*.655,1.16,Math.cos(a*Math.PI/2)*.655);q.rotation.y=a*Math.PI/2;const uv=q.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)*.3+a*.2);g.add(q)}
  // solo la luce, senza striscia: starebbe davanti al reperto
  if(TECA[nome])luci.fonte(root,'teca',x,TECA[nome]-.2,z);
  luci.piedistallo(root,x,z);
  // il vetro e' disegnato dal motore
  if(nome=='vetrina')g.add(mesh(teca(1.5,1.34,1.5),glassM,0,1.76,0,false,false,false));
  if(nome=='bacheca')g.add(mesh(teca(1.7,.35,1.2),glassM,0,1.15,0,false,false,false));
  if(nome=='rotonda')g.add(mesh(giroUV(new THREE.CylinderGeometry(.74,.74,1.34,20,1,true),4),glassM,0,1.75,0,false,false,false));
  if(nome=='cassettiera')g.add(mesh(teca(1.2,.84,.9),glassM,0,1.6,0,false,false,false));
  if(emoji=='🟠'){g.add(mesh(RB(.5,.12,.5,.04),M('#2b2b2b'),0,1.15,0));const am=mesh(new THREE.IcosahedronGeometry(.42,2),new THREE.MeshPhysicalMaterial({color:0xf29a12,transparent:true,opacity:.78,roughness:.15,clearcoat:1,emissive:0x5a2a00}),0,1.55,0,false,false,false);am.scale.set(1.2,.85,1);g.add(am);const bug=new THREE.Group();bug.position.set(0,1.55,0);[[0,0,.13],[0,0,-.08]].forEach(([x,y,r])=>bug.add(mesh(new THREE.SphereGeometry(.09,8,6),M('#2a1a0a'),x,y,r,false,false,false)));[-1,1].forEach(q=>{const w=mesh(new THREE.SphereGeometry(.1,8,6),M('#d8e8f0'),q*.1,.04,0,false,false,false);w.scale.set(1.2,.2,.7);bug.add(w)});g.add(bug)}
  else if(REP(id,emoji)){const[y,s,z=0]={libreria:[2.8,1],bacheca:[1.36,.85],rotonda:[1.09,1.1],cassettiera:[1.14,.95],vetrina:[1.09,1.15],piedistallo:[1.48,1.25],rocco:[1.51,1.2],gradini:[.98,1.3],masso:[1.24,1.15],asta:[1.81,1],cavalletto:[1,1.05,.35],stendardo:[1.1,1.1,.4],stele:[1.2,1.1,.45]}[nome];rep=reperto(g,REP(id,emoji),{y,s,z})}
  else{const Y={libreria:[1.1,3.45],bacheca:[1.1,1.85],rotonda:[1.1,1.7],cassettiera:[1,1.58],vetrina:[1.1,1.7],piedistallo:[1.7,2.4],rocco:[1.7,2.4],gradini:[1.7,1.95],masso:[1.7,2.0],asta:[1.7,2.55],cavalletto:[1.2,1.6],stendardo:[1.1,1.9],stele:[1.2,1.85]}[nome];
   const sp=emo(g,emoji,Y[0],Y[1]);if(nome=='stendardo')sp.position.z=.2;if(nome=='stele')sp.position.z=.3}
  if(id&&((kind=='case'&&(v==1||v==2||v==4))||(kind!='case'&&kind!='plinth'&&v>0))){const rr=rects.find(r=>!r.hall&&x>=r.x0&&x<=r.x1&&z>=r.z0&&z<=r.z1);if(rr){const cx=(rr.x0+rr.x1)/2,cz=(rr.z0+rr.z1)/2,ex=Math.min(x-rr.x0,rr.x1-x),ez=Math.min(z-rr.z0,rr.z1-z),CX=(rr.x1-rr.x0)*.46,CZ=(rr.z1-rr.z0)*.46;const sx=Math.sign(cx-x)||1,sz=Math.sign(cz-z)||1;let a;if(ex<CX&&ez<CZ)a=Math.atan2(sx,sz);else if(ex<=ez)a=Math.atan2(sx,0);else a=Math.atan2(0,sz);g.rotation.y=a}}
  // i sostegni piatti si girano verso la camera, se no il reperto finisce dietro
  if(rep){if(['cavalletto','stendardo','stele','asta'].includes(nome))g.rotation.y=Math.PI/4;rep.rotation.y=Math.PI/4-g.rotation.y}
  add(g);return g};
 decor.forEach(d=>{if(['trex','mammoth','eggs','camp','hut','trilithon','colli','ship','statue','colosseo','colossus','giza','anubis','chariot','abusimbel','faro','ziggurat','lamassu'].includes(d.k)){OLD=true;setPiece(d.k,d.gx,d.gy,add);OLD=false;return}if(d.k=='plant'){if(d.emoji=='🌳'){OLD=true;tree(d.gx,d.gy,.8,0);OLD=false}else plantF(d.gx,d.gy,1)}else if(d.k=='bench')bench(d.gx,d.gy);else if(d.k=='desk'){const g=new THREE.Group();g.position.set(d.gx,0,d.gy);gn(g,'reception',{ol:true});if(d.emoji){const e=emojiSprite(d.emoji,1.1);e.position.set(0,1.9,0);g.add(e);const lb=label('RECEPTION',{bg:'#2a6fd6',size:22});lb.position.set(0,.65,1);g.add(lb)}add(g)}else pedestal(d.gx,d.gy,d.k,d.emoji,null,(d.emoji||'')+d.k+d.gx+','+d.gy)});
 // vetrine doppie: ogni tanto due espositori vicini lungo la stessa parete (non negli angoli) diventano una sola grande vetrina
 const MRG=new Map();{const fl=objs.filter(o=>o.k!='wall'&&(o.k=='case'||o.k=='plinth')&&o.emoji!='🟠');const roomOf=o=>rects.find(r=>!r.hall&&r.room&&o.gx>=r.x0&&o.gx<=r.x1&&o.gy>=r.z0&&o.gy<=r.z1);
  const info=o=>{const r=roomOf(o);if(!r)return null;const ex=Math.min(o.gx-r.x0,r.x1-o.gx),ez=Math.min(o.gy-r.z0,r.z1-o.gy),W=r.x1-r.x0,D=r.z1-r.z0;return {r,ex,ez,corner:ex<W*.46&&ez<D*.46,tight:ex<W*.3&&ez<D*.3,wallX:ex<W*.3,wallZ:ez<D*.3}};
  fl.forEach((a,i)=>{if(MRG.has(a.id))return;const ia=info(a);if(!ia||ia.tight)return;for(const b of fl.slice(i+1)){if(MRG.has(b.id))continue;const ib=info(b);if(!ib||ib.tight||ib.r!==ia.r)continue;const d=Math.hypot(a.gx-b.gx,a.gy-b.gy);if(d<3.5||d>7.5)continue;
   const alongZ=Math.abs(a.gx-b.gx)<.6&&ia.wallX,alongX=Math.abs(a.gy-b.gy)<.6&&ia.wallZ;if(!alongZ&&!alongX)continue;{const r=ia.r,mx=(a.gx+b.gx)/2,mz=(a.gy+b.gy)/2;if(alongX?Math.abs(mx-(r.x0+r.x1)/2)>(r.x1-r.x0)*.2:Math.abs(mz-(r.z0+r.z1)/2)>(r.z1-r.z0)*.2)continue}if(hid(a.id+b.id)%2)continue;
   MRG.set(a.id,{lead:1,a,b,alongX});MRG.set(b.id,{lead:0});break}})}
 const bigCase=(m)=>{const {a,b,alongX}=m,cx=(a.gx+b.gx)/2,cz=(a.gy+b.gy)/2,L=Math.hypot(a.gx-b.gx,a.gy-b.gy)+1.8,g=new THREE.Group();g.position.set(cx,0,cz);if(!alongX)g.rotation.y=Math.PI/2;
  gn(g,'teca_grande',{sx:L/6,pal:{legno:WOOD,fregio:TRIM},ol:true});luci.fonte(root,'teca',cx,2.2,cz);api.solidi.push({gx:cx,gy:cz,hw:alongX?L/2+.4:1.15,hh:alongX?1.15:L/2+.4});luci.piedistallo(root,cx,cz);g.add(mesh(teca(L,1.34,1.5),glassM,0,1.76,0,false,false,false));add(g)};
 objs.filter(o=>o.k!='wall').forEach(o=>{const mg=MRG.get(o.id);let g;if(mg){if(mg.lead)bigCase(mg);g=new THREE.Group();g.position.set(o.gx,0,o.gy);const n=REP(o.id,o.emoji);if(n)reperto(g,n,{y:1.09,s:1.15}).rotation.y=Math.PI/4;else{const sp=emojiSprite(o.emoji,1.1);sp.position.set(0,1.7,0);g.add(sp)}add(g)}else g=pedestal(o.gx,o.gy,o.k,o.emoji,o.name,o.id);const pk=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.1,3,10),new THREE.MeshBasicMaterial({visible:false}));pk.position.set(o.gx,1.5,o.gy);pk.userData.pick={kind:'obj',id:o.id};add(pk);pickables.push(pk);dynObjs.push({id:o.id,x:o.gx,y:0,z:o.gy})});
 // cartelli degli allestimenti: leggio con titolo, si può leggere avvicinandosi
 (spec.signs||[]).forEach(o=>{const g=new THREE.Group();g.position.set(o.gx,0,o.gy);gn(g,'leggio',{ol:true});
  const pt=new THREE.Mesh(new THREE.PlaneGeometry(.95,.6),new THREE.MeshBasicMaterial({map:tex(256,160,(c,w,h)=>{c.fillStyle='#f6ecd2';c.fillRect(0,0,w,h);c.fillStyle='#5a3d24';c.font='bold 30px Georgia,serif';c.textAlign='center';c.fillText(o.name,w/2,52,w-16);c.fillStyle='#8a6a4a';for(let i=0;i<4;i++)c.fillRect(30,78+i*18,w-60-(i==3?70:0),6)})}));
  pt.position.set(0,1.25+.03,.05);pt.rotation.x=-.6;pt.translateZ(.05);g.add(pt);
  const pk=new THREE.Mesh(new THREE.CylinderGeometry(.8,.8,2,8),new THREE.MeshBasicMaterial({visible:false}));pk.position.y=1;pk.userData.pick={kind:'sign',id:o.id};g.add(pk);pickables.push(pk);
  add(g);dynObjs.push({id:o.id,x:o.gx,y:0,z:o.gy})});
 // lampade a terra, solo dove non c'e' nient'altro
 const occ=[...objs.filter(o=>o.k!='wall').map(o=>[o.gx,o.gy]),...decor.map(o=>[o.gx,o.gy,o.k=='plant'||o.k=='bench'?1.5:5]),...(spec.signs||[]).map(o=>[o.gx,o.gy]),...spec.npcs.map(o=>[o.gx,o.gy]),...doors.map(o=>[o.gx,o.gy,2.6])];
 const libero=(x,z)=>!occ.some(([u,v,r])=>u!=null&&Math.hypot(x-u,z-v)<(r||1.7));
 const aTerra=(tipo,nome,x,z,h)=>{if(!libero(x,z))return;gn(root,nome,{x,z});api.solidi.push({gx:x,gy:z,r:.75});luci.fonte(root,tipo,x,h,z)};
 if(!ext&&spec.lay)spec.lay.rooms.forEach(r=>{const d=r.c?r.c/2+.6:.85;[[r.x0,r.z0,1,1],[r.x1,r.z0,-1,1],[r.x0,r.z1,1,-1],[r.x1,r.z1,-1,-1]].forEach(([x,z,sx,sz])=>aTerra('braciere','braciere',x+sx*d,z+sz*d,1.9))});
 if(!ext&&spec.cross){const X=spec.cross,N=X.N,m=(X.a0+X.a1)/2;
  for(let k=4;k<X.c0-1;k+=7)[-2.8,2.8].forEach(o=>[[m+o,k],[m+o,N-k],[k,m+o],[N-k,m+o]].forEach(([x,z])=>aTerra('candelabro','candelabro',x,z,2.6)));
  for(let i=0;i<8;i++){const a=(i+.5)*Math.PI/4;aTerra('candelabro','candelabro',m+Math.cos(a)*7.6,m+Math.sin(a)*7.6,2.6)}}
 OLD=false;mergeStatic();
 // persone: create al primo frame
 spec.npcs.forEach(n=>{const p=person(n.look,n.name,n.lv?[n.lv,n.tier]:null);add(p.g);p.id=n.id;p.hy=n.hy||0;people.set(n.id,p);const pk=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,3.2,8),new THREE.MeshBasicMaterial({visible:false}));pk.position.y=1.6;pk.userData.pick={kind:'npc',id:n.id};p.g.add(pk);pickables.push(pk)});
 hero=person(spec.hero.look,spec.hero.name);add(hero.g);hero.id='hero';
 api.cam=cam;snapCam=true};
let snapCam=true;
// ---------- grandi allestimenti (Preistoria) ----------
// modello e cartello di ogni allestimento; giro = rotazione degli scheletri
const PEZZI={trex:['trex','🦖 Tirannosauro',6.6,-Math.PI/2],mammoth:['mammut','🦣 Mammut lanoso',6.6,-Math.PI/2],eggs:['uova','🥚 Uova di dinosauro',3.6],camp:['bivacco','🔥 Il fuoco dei primi uomini',3.6],hut:['capanna','🛖 Capanna del villaggio',5.6],trilithon:['megaliti','🗿 Menhir e megaliti',5.4],
 colli:['colli','🏛️ Plastico dei sette colli',3.4],ship:['nave','⛵ Quinquereme con il corvo',4.8],statue:['statua','🗣️ Statua di un oratore',5.0],colosseo:['colosseo','🏟️ Plastico del Colosseo',3.6],colossus:['colosso','🗿 Il colosso di Costantino',4.2],lamassu:['lamassu','🐂 Il toro alato (lamassu)',5.0],ziggurat:['ziggurat','🧱 La ziggurat di Ur',3.9],
 giza:['giza','🔺 Le piramidi di Giza',3.6],anubis:['anubi','🐕 Anubi, guardiano delle tombe',3.6,Math.PI],chariot:['carro','🏹 Carro da guerra egizio',3.0],abusimbel:['abusimbel','👑 Ramses II ad Abu Simbel',5.2,Math.PI],faro:['faro','🔥 Il Faro di Alessandria',7.0]};
function setPiece(kind,x,z,add){const g=new THREE.Group();g.position.set(x,0,z);const [nome,titolo,alto,giro=0]=PEZZI[kind];
 gn(g,nome,{ry:giro,ol:true});
 if(kind!='camp'&&kind!='faro'){const bb=new THREE.Box3().setFromObject(g);
  [bb.min.x+.5,bb.max.x-.5].forEach(fx=>{gn(root,'faretto',{x:fx,z:bb.max.z+.55,cast:false});luci.fonte(root,'faretto',fx,1.7,bb.max.z+.5,{terra:false})});
  luci.fonte(root,'faretto',x,.4,z,{terra:true})}
 if(kind=='faro')luci.fonte(root,'faro',x,6.2,z+.6);
 if(kind=='camp')luci.fonte(root,'fuoco',x,1.7,z);
 if(kind=='camp'){const f1=mesh(new THREE.ConeGeometry(.5,1.2,10),luce('#ff8a1f'),0,.9,0,false,false,false),f2=mesh(new THREE.ConeGeometry(.3,.8,10),luce('#ffe066'),0,.8,0,false,false,false);f1.userData.dyn=f2.userData.dyn=1;g.add(f1,f2);flames.push(f1,f2)}
 const lb=label(titolo,{bg:'rgba(180,70,20,.9)',size:26});lb.position.set(0,alto,0);g.add(lb);add(g)}
const flames=[];
// ---------- esterno: facciata del museo, strada, recinto ----------
function buildExterior(spec,add,tree,doors,pickablesRef){const {NX,NY}=spec;OLD=false;
 const road=M('#4a4d55',{},'asfalto'),curb=M('#cfc9ba',{},'pietra');
 add(mesh(new THREE.PlaneGeometry(NX+60,NY),M('#d8d0be',{},'pietra'),NX/2,.01,NY/2,false,true).rotateX(-Math.PI/2));
 const Pz=pavimento('ext'),pz=(w,l,x,y,z)=>{const g=new THREE.PlaneGeometry(w,l),uv=g.attributes.uv,p=g.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(x+p.getX(i))/LATO,-(z-p.getY(i))/LATO);g.rotateX(-Math.PI/2);const o=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:Pz.map,normalMap:Pz.normalMap,roughnessMap:Pz.roughnessMap}));o.position.set(x,y,z);o.receiveShadow=true;add(o)};
 pz(NX,11,NX/2,.02,5.5);
 // strada (fascia lungo x, esce dal riquadro)
 add(mesh(RB(NX+80,.08,5,.02),road,NX/2,.04,13.5,false,true));
 add(mesh(RB(NX+80,.1,1,.02),curb,NX/2,.05,11.5,false,true));
 for(let i=-30;i<NX+30;i+=2.4)add(mesh(RB(1.2,.09,.14,.02),M('#f2d64b'),i,.09,13.5,false,false));
 // edificio: volume, tetto a due falde, finestre
 OLD=true;const H=7.4,D=14,X0=-4,X1=NX+4,wallC=M('#e3d9c3');
 add(mesh(RB(X1-X0,H,D,.1),wallC,(X0+X1)/2,H/2,-D/2));
 gn(root,'tetto',{x:(X0+X1)/2,y:H,sx:(X1-X0+.8)/22.8,ol:true});
 for(let g=X0+2;g<X1-1;g+=3.4){if(Math.abs(g-6)<2.2)continue;gn(root,'facciata_finestra',{x:g,y:3.6,z:.04,ol:true})}
 [-1.5,-4.5,-7.5].forEach(z=>gn(root,'facciata_finestra',{x:X1+.04,y:3.6,z,ry:Math.PI/2,ol:true}));
 // lesene, fascia marcapiano e cornicione
 for(let g=X0+.3;g<X1;g+=3.4){if(Math.abs(g-6)<2.4)continue;gn(root,'lesena_classica',{x:g,z:.06,sx:1.1,sy:H/3.4,ol:false})}
 {const g=new THREE.BoxGeometry(X1-X0,.5,.1),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)*(X1-X0)/8);const f=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:fregio('ext'),roughness:.8}));f.position.set((X0+X1)/2,H-.55,.08);add(f)}
 add(mesh(RB(X1-X0+.5,.24,.6,.05),M('#e6dece'),(X0+X1)/2,H-.12,.15));add(mesh(RB(X1-X0+.2,.5,.2,.05),M('#b9ae97'),(X0+X1)/2,.25,.1));
 // ingresso
 const d=doors.find(q=>q.wall=='R');if(d){gn(root,'portale',{x:d.p,ol:true});
  const lb=label(d.label,{size:22});lb.position.set(d.p,5.2,1.2);add(lb);
  const pk=new THREE.Mesh(new THREE.BoxGeometry(3,3.4,2.4),new THREE.MeshBasicMaterial({visible:false}));pk.position.set(d.p,1.7,1.2);pk.userData.pick={kind:'door',id:d.id};add(pk);pickablesRef.push(pk);d.gx3=d.p;d.gy3=.8}
 if(d){const m=new THREE.Mesh(new THREE.PlaneGeometry(6.4,6.4),new THREE.MeshStandardMaterial({map:tappeto('ext','tondo'),roughness:.8,alphaTest:.5}));m.rotation.x=-Math.PI/2;m.position.set(d.p,.035,4.6);m.receiveShadow=true;add(m)}
 // cartellone sul tetto
 const bt=tex(512,96,(c,w,h)=>{c.fillStyle='#5a3f1f';c.fillRect(0,0,w,h);c.fillStyle='#1f5b3a';c.fillRect(8,8,w-16,h-16);c.strokeStyle='#f1c40f';c.lineWidth=4;c.strokeRect(14,14,w-28,h-28);c.fillStyle='#f6d860';c.font='bold 46px Georgia,serif';c.textAlign='center';c.textBaseline='middle';c.fillText('MUSEO DELLA STORIA',w/2,h/2+3)});
 add(mesh(new THREE.BoxGeometry(8,1.5,.25),new THREE.MeshStandardMaterial({map:bt,roughness:.8}),6,H+1.6,.5));gn(root,'insegna',{x:6,y:H+1.6,z:.5,ol:true});
 // recinto del piazzale: muretto con ringhiera, pilastri e cancello
 for(let j=0;j<11;j+=.8){gn(root,'muretto',{x:.1,z:j+.4,ry:Math.PI/2,ol:true});gn(root,'muretto',{x:NX-.1,z:j+.4,ry:Math.PI/2,ol:true})}
 for(let i=0;i<NX;i+=.8){if(i<5.0||i>8.4)gn(root,'muretto',{x:i+.4,z:11.1,ol:true})}
 [0,3.5,7,10.5].forEach(j=>{gn(root,'pilastro',{x:.1,z:j+.2,ol:true});gn(root,'pilastro',{x:NX-.1,z:j+.2,ol:true})});[2.8,5.0,9.0,11.2].forEach(i=>gn(root,'pilastro',{x:i,z:11.1,ol:true}));
 // lampioni nel piazzale e lungo la strada, candelabri all'ingresso
 const palo=(x,z)=>{gn(root,'lampione',{x,z});luci.fonte(root,'lampione',x,3.5,z)};
 [[3.4,2.4],[NX-3.4,2.4],[3.4,10.2],[NX-3.4,10.2]].forEach(([x,z])=>palo(x,z));
 for(let x=-12;x<NX+14;x+=9)palo(x,16.7);
 if(d)[-2.4,2.4].forEach(o=>{gn(root,'candelabro',{x:d.p+o,z:1.5});luci.fonte(root,'candelabro',d.p+o,2.6,1.5)});
 // fioriere ai piedi della facciata e lungo il recinto, ciuffi d'erba oltre la strada
 for(let x=1.4;x<NX-1;x+=2.3)if(!d||Math.abs(x-d.p)>3.6)gn(root,'aiuola',{x,z:.55,ol:false});
 for(const x of[.75,NX-.75])for(const z of[2.3,6.4])gn(root,'aiuola',{x,z,ry:Math.PI/2,ol:false});
 for(let i=0;i<70;i++){const x=-14+((i*47)%151)/151*(NX+28),z=17.6+((i*83)%157)/157*9;gn(root,'ciuffo',{x,z,s:.8+(i%5)*.18,ry:i,cast:false,rec:false})}
 // bus e taxi
 gn(root,'bus',{x:5,z:12.4,ol:true});gn(root,'taxi',{x:11,z:14.8,ol:true});
 // alberi decorativi
 OLD=true;[[1.5,4],[NX-1.5,4],[1.5,9.5],[NX-1.5,9.5]].forEach(([x,z])=>tree(x,z,.6));
 OLD=false}
// ---------- fotogramma ----------
const FW=new THREE.Vector3(-1,0,-1).normalize();
api.project=function(gx,gz,h){tmp.set(gx,h||0,gz).project(camera);const r=glc.getBoundingClientRect();return[(tmp.x*.5+.5)*r.width,(-tmp.y*.5+.5)*r.height,tmp.z]};
const ray=new THREE.Raycaster(),pv=new THREE.Vector2(),pl=new THREE.Plane(new THREE.Vector3(0,1,0),0);
api.pick=function(cx,cy){const r=glc.getBoundingClientRect();pv.set((cx-r.left)/r.width*2-1,-((cy-r.top)/r.height*2-1));ray.setFromCamera(pv,camera);
 const hits=ray.intersectObjects(pickables,false);let ent=null;if(hits.length)ent=hits[0].object.userData.pick;
 const g=new THREE.Vector3();const gr=ray.ray.intersectPlane(pl,g)?[g.x,g.z]:null;return{ent,ground:gr}};
const sp=(e)=>{};
const perf={acc:0,n:0,low:0};
function setQ(q){api.q=q;const pr=Math.min(devicePixelRatio||1,q>=2?2:q==1?1.5:1);renderer.setPixelRatio(pr);api.resize();
 renderer.shadowMap.enabled=q>=1;sun.castShadow=q>=1;
 // qualita' minima: niente luci puntiformi, sole di nuovo pieno
 luci.livello(q);brillare(q);atmosfera(q>=1?SERA:GIORNO);scene.traverse(o=>{if(o.material&&o.material.needsUpdate!==undefined)o.material.needsUpdate=true});
 mats.forEach(m=>{if(m.userData.nm)m.normalMap=q>=1?m.userData.nm:null;if(m.userData.cc)m.clearcoat=q>=1?m.userData.cc:0});
 scene.traverse(o=>{const m=o.material;if(m&&m.userData.cc)m.clearcoat=q>=1?m.userData.cc:0})}
api.setQ=setQ;
api.frame=function(st,dt){if(!api.ok||!api.room)return;const t=st.t;
 perf.acc+=dt;perf.n++;if(perf.n>=90&&api.auto!==false){const avg=perf.acc/perf.n;perf.acc=0;perf.n=0;
  if(avg>.026&&api.q>0){perf.low++;if(perf.low>=1){setQ(api.q-1);perf.low=0}}else if(avg<.0175&&api.q<(api.mobile?1:2)&&api.up!==false){perf.ok=(perf.ok||0)+1;if(perf.ok>=4){setQ(api.q+1);perf.ok=0;api.up=false}}}
 const sync=(p,s,hero)=>{p.g.position.set(s.gx,0,s.gy);
  const target=s.face!=null?s.face:p.g.rotation.y;let d=target-p.g.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));p.g.rotation.y+=d*Math.min(1,dt*10);
  const w=s.mv?Math.sin(t*10+p.ph)*.7:0,near=!!s.wave;
  p.legs[0].rotation.x=w;p.legs[1].rotation.x=-w;p.arms[0].rotation.x=-w*1.1;p.arms[0].rotation.z=.12+Math.sin(t*1.5+p.ph)*.03;p.arms[1].rotation.x=w*1.1;p.arms[1].rotation.z=-.12-Math.sin(t*1.5+p.ph)*.03;
  if(near&&!s.mv){p.arms[1].rotation.x=0;p.arms[1].rotation.z=-2.5+Math.sin(t*9)*.35}
  p.up.position.y=s.mv?Math.abs(Math.sin(t*10+p.ph))*.1:Math.sin(t*2+p.ph)*.02;p.up.rotation.z=s.mv?Math.sin(t*10+p.ph)*.05:0;p.head.rotation.y=near?Math.sin(t*2)*.15:Math.sin(t*.7+p.ph)*.12;
  if(!hero){if(s.marker!==p.mkE){p.mkE=s.marker;if(s.marker){p.mk.material.map=emojiTex(s.marker);p.mk.material.needsUpdate=true;p.mk.visible=true}else p.mk.visible=false}if(p.mk.visible)p.mk.position.y=4.3+Math.sin(t*3+p.ph)*.12}};
 st.npcs.forEach(s=>{const p=people.get(s.id);if(p)sync(p,s,false)});sync(hero,st.hero,true);
 // evidenziazione
 hl.visible=false;if(st.hl){const o=dynObjs.find(q=>q.id==st.hl),pp=people.get(st.hl);if(o&&!o.wall){hl.position.set(o.x,.05,o.z);hl.visible=true;hl.scale.setScalar(1+Math.sin(t*5)*.08)}else if(pp){hl.position.set(pp.g.position.x,.05,pp.g.position.z);hl.visible=true;hl.scale.setScalar(.8+Math.sin(t*5)*.06)}}
 flames.forEach((f,i)=>{f.scale.set(1,1+Math.sin(t*9+i)*.18,1);f.rotation.y=t*2})
 // pareti davanti trasparenti
 {const hx=st.hero.gx,hz=st.hero.gy;fades.forEach(f=>{const u=f.axis=='z'?hx:hz,v=f.axis=='z'?hz:hx,behind=u>f.a-2&&u<f.b+2&&v<f.line+.4&&v>f.line-6.5;const tg=behind?.16:1;if(Math.abs(f.op-tg)>.005){f.op+=(tg-f.op)*Math.min(1,dt*8);f.mats.forEach(m=>{m.opacity=f.op*m.userData.base;m.depthWrite=f.op>.95&&m.userData.base>.9});f.grp.traverse(o=>{if(o.isMesh&&o.userData.cs==null)o.userData.cs=o.castShadow;if(o.isMesh)o.castShadow=o.userData.cs&&f.op>.5})}})}
 // camera
 const hp=st.hero;if(snapCam){cam.x=hp.gx;cam.z=hp.gy;snapCam=false}else{const k=Math.min(1,dt*4);cam.x+=(hp.gx-cam.x)*k;cam.z+=(hp.gy-cam.z)*k}
 const asp=camera.aspect,k=cam.zoom*(asp<1?1.25/Math.max(.62,asp)*.78+.2:1);
 camera.position.set(cam.x+20*k,22*k,cam.z+20*k);camera.lookAt(cam.x,1.2,cam.z);
 sun.position.set(cam.x-14,26,cam.z-8);sun.target.position.set(cam.x,0,cam.z);
 luci.frame(t,cam.x,cam.z);
 if(api.q<2){camera.layers.enableAll();renderer.render(scene,camera);return}
 camera.layers.set(0);bagliore.disegna();
 // i cartellini si disegnano dopo, senza bagliore e con la loro trasparenza di sempre
 const sf=scene.background;scene.background=null;renderer.autoClear=false;renderer.shadowMap.autoUpdate=false;camera.layers.set(1);renderer.render(scene,camera);
 camera.layers.enableAll();scene.background=sf;renderer.autoClear=true;renderer.shadowMap.autoUpdate=true};
api.snap=()=>{snapCam=true};api.where=id=>{const o=dynObjs.find(q=>q.id==id);return o?[o.x,o.y,o.z]:null};api.gl=()=>renderer&&renderer.info;
api.zoom=d=>{cam.zoom=Math.max(.45,Math.min(1.6,cam.zoom*d));return cam.zoom};api.setZoom=z=>{cam.zoom=Math.max(.45,Math.min(1.6,+z||1))};
// ritratti 3D per le schermate (lezioni, dialoghi): stesso modello del museo, inquadrato a mezzo busto
let prR=null,prS=null,prC=null;const prCache=new Map();
function prInit(){if(prR)return;{const cv=document.createElement('canvas');cv.width=720;cv.height=840;prR=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,preserveDrawingBuffer:true});prR.setClearColor(0,0);prR.outputColorSpace=THREE.SRGBColorSpace;
   prS=new THREE.Scene();prS.add(new THREE.HemisphereLight(0xffffff,0xb9a58a,1.7));const d=new THREE.DirectionalLight(0xffffff,1.9);d.position.set(3,5,6);prS.add(d);const r=new THREE.DirectionalLight(0xfff0d8,.8);r.position.set(-4,3,-2);prS.add(r);
   prC=new THREE.PerspectiveCamera(30,360/420,.1,50)}}
api.portrait=(look,pose)=>{const key=JSON.stringify(look)+(pose||'');if(prCache.has(key))return prCache.get(key);
 try{prInit();
  const g=person(look,'',null).g;g.traverse(o=>{if(o.isSprite)o.visible=false;if(o.isMesh&&o.material&&o.material.transparent&&o.geometry.type=='CircleGeometry')o.visible=false});
  g.rotation.y=pose=='r'?0.45:-0.45;prS.add(g);prC.position.set(0,1.7,6.6);prC.lookAt(0,1.28,0);prR.render(prS,prC);
  const url=prR.domElement.toDataURL("image/png");prS.remove(g);prCache.set(key,url);return url}catch(e){console.warn("portrait",e);return null}};
// insegnante "vivo" nelle schermate: stesso ritratto, ridisegnato a ogni fotogramma (respira, sbatte gli occhi, gesticola, parla, reagisce)
let vivoG=null,vivoS=null;
api.vivo=(look,pose)=>{try{prInit();if(!vivoS){vivoS=new THREE.Scene();prS.children.forEach(l=>vivoS.add(l.clone()))}
  if(vivoG)vivoS.remove(vivoG.g);const p=person(look,'',null);vivoG=p;p.g.traverse(o=>{if(o.isSprite)o.visible=false});vivoS.add(p.g);
  const giro=pose=='r'?0.45:-0.45,pelle=M(look.skin,{},'p_pelle'),lids=[-1,1].map(q=>{const m=mesh(new THREE.SphereGeometry(.09,12,8),pelle,q*.187,.04,.545,false,false,false);m.scale.set(1,1.15,.65);m.visible=false;p.head.add(m);return m});
  const bocca=mesh(new THREE.SphereGeometry(.06,12,8),M('#5c1f1a'),0,-.215,.53,false,false,false);bocca.visible=false;p.head.add(bocca);
  let t0=null,batti=1.6,umore='',umT=0;
  const liscio=x=>x<=0?0:x>=1?1:x*x*(3-2*x),finestra=(t,da,a)=>liscio((t-da)/.35)*liscio((a-t)/.35);
  return{cv:prR.domElement,
   reagisci(u){umore=u;umT=null},
   disegna(ms,parla){const s=ms/1000;if(t0==null)t0=s;const t=s-t0;if(umT==null)umT=s;const r=umore?s-umT:9;
    // saluto all'arrivo, poi ogni tanto un gesto da chi spiega
    const saluto=finestra(t,.25,2),g=(t+3.5)%7,spiega=t>3?finestra(g,0,2.2):0;
    let ax=0,az=.12+Math.sin(t*1.7)*.035,bx=0,bz=-.12-Math.sin(t*1.7+1)*.035,hx=Math.sin(t*.9)*.04,hy=Math.sin(t*.6)*.16,hz=Math.sin(t*.43)*.05,su=0;
    bz+=(2.2+Math.sin(t*10)*.35-bz)*saluto;
    if(spiega){ax+=(-.95+Math.sin(t*4.5)*.18)*spiega;az-=(az+.45)*spiega;hy-=.12*spiega}
    if(parla){hx+=Math.sin(t*7.5)*.05;if(!spiega){bx-=.35+Math.sin(t*3.1)*.2}}
    if(umore=='si'&&r<1.6){const k=finestra(r,0,1.6);az+=(-2.3-Math.sin(r*14)*.2-az)*k;bz+=(2.3+Math.sin(r*14)*.2-bz)*k;ax*=1-k;bx*=1-k;su=Math.abs(Math.sin(r*7))*.16*k;hx-=.12*k}
    else if(umore=='no'&&r<1.5){const k=finestra(r,0,1.5);hy+=Math.sin(r*13)*.38*k;hx+=.16*k;az*=1-.6*k;bz*=1-.6*k}
    else if(umore)umore='';
    p.arms[0].rotation.set(ax,0,az);p.arms[1].rotation.set(bx,0,bz);p.head.rotation.set(hx,hy,hz);
    p.g.position.y=su;p.g.rotation.y=giro+Math.sin(t*.5)*.1;p.up.position.y=Math.sin(t*2.1)*.022;p.up.rotation.z=Math.sin(t*.8)*.02;
    if(t>batti+.13)batti=t+2+Math.random()*3;const chiusi=t>batti;lids.forEach(m=>m.visible=chiusi);
    const ap=parla?Math.abs(Math.sin(t*11)*Math.sin(t*4.3+1)):umore=='si'?.8:0;bocca.visible=ap>.12;bocca.scale.set(1.15,.25+ap*.95,.45);
    prC.position.set(0,1.7,6.6);prC.lookAt(0,1.28,0);prR.render(vivoS,prC)}}}catch(e){console.warn("vivo",e);return null}};
api.scene=()=>scene;window.W3D=api;
