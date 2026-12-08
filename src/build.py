import os;os.chdir(os.path.dirname(os.path.abspath(__file__)))
e2=open('engine2.js').read()
head=e2[:e2.index('function screenWorld')]
head=head.replace('const W=900,H=520;\nconst hero={x:450,y:440,tx:null,ty:null,flip:false,mv:false};\nconst keys=new Set();let pending=null,near=null,raf=0,last=0,cv,cx;\n','')
head=head.replace('les:{},games:{},voice:true};save();room="hall";screenCreate()','les:{},found:{},unlock:{},intro:false,briefed:false,games:{},voice:true};save();room="ext";screenCreate()')
tail=e2[e2.index('// ================= DIALOGO CON LE PERSONE'):]
tail=tail.replace(' keys.clear();hero.tx=null;\n const L=n.lessons',' keys.clear();hero.tx=null;\n if(n.chat){if(n.chat=="prof")return profTalk(n);return dialog([{who:n.id,txt:n.chat[Math.random()*n.chat.length|0]}],closeOv)}\n const L=n.lessons')
a=open('part_a.js').read()
bb=open('part_b.js').read().replace('les:{},games','les:{},found:{},unlock:{},intro:false,briefed:false,games').replace('save();screenWorld()};','save();S.intro?screenWorld():story()};')
c=open('part_c.js').read().replace('S.nome?screenWorld():screenCreate();','if(S.nome){room=S.briefed?"hall":"ext";[NX,NY]=DIMS[room];hero.gx=room=="hall"?7:6;hero.gy=room=="hall"?12.5:10.5;snapCam();S.intro?screenWorld():story()}else screenCreate();')
import re as _re
VER=_re.search(r'## v([0-9.]+)',open('../CHANGELOG.md').read()).group(1)
open('../game.js','w').write('const VERSION="%s";\n'%VER+a+open('content.js').read()+open('extras.js').read()+open('gaio_plus.js').read()+open('gaio_xs.js').read()+open('pre_l1.js').read()+open('pre_l2.js').read()+open('pre_l3.js').read()+open('pre_b1.js').read()+open('pre_b2.js').read()+open('pre_n1.js').read()+open('pre_n2.js').read()+open('pre_p1.js').read()+open('pre_p2.js').read()+open('pre_t1.js').read()+open('pre_t2.js').read()+open('pre_a1.js').read()+open('pre_a2.js').read()+open('pre_k1.js').read()+open('pre_k2.js').read()+open('pre_r1.js').read()+open('pre_r2.js').read()+open('pre_d1.js').read()+open('pre_d2.js').read()+open('pre_y1.js').read()+open('pre_y2.js').read()+open('pre_m1.js').read()+open('pre_m2.js').read()+open('pre_h_bruni.js').read()+open('pre_h_noor.js').read()+open('pre_h_tadesse.js').read()+open('pre_h_amina.js').read()+open('pre_h_lia.js').read()+open('pre_h_dag.js').read()+open('pre_world.js').read()+open('world_iso.js').read()+bb+open('account.js').read()+open('config.js').read()+head+open('world_iso2.js').read()+tail+open('objgames.js').read()+open('pre_games.js').read()+open('pre_games2.js').read()+open('engine3.js').read()+open('levels.js').read()+open('chars.js').read()+open('daily.js').read()+c)
open('../index.html','w').write(open('head.html').read()+open('../game.js').read()+'</script></body></html>')
