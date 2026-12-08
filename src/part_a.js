// (contenuti: vedi content.js)
const CLOZE=[
 [`Roma sorge sulle rive del fiume ___.`,`Tevere`,[`Nilo`,`Po`,`Tigri`],"r"],
 [`Secondo la leggenda Roma fu fondata da ___.`,`Romolo`,[`Augusto`,`Cesare`,`Scipione`],"r"],
 [`La Repubblica era guidata da due ___ eletti ogni anno.`,`consoli`,[`re`,`dittatori`,`gladiatori`],"r"],
 [`L'ultimo imperatore d'Occidente fu Romolo ___.`,`Augustolo`,[`Superbo`,`Magno`,`Pio`],"r"],
 [`Giulio Cesare fu ucciso alle ___ di marzo.`,`Idi`,[`Calende`,`None`,`Feste`],"r"],
 [`Annibale era il generale di ___.`,`Cartagine`,[`Atene`,`Sparta`,`Troia`],"r"],
 [`Il primo imperatore di Roma fu ___.`,`Augusto`,[`Nerone`,`Traiano`,`Costantino`],"r"],
 [`La piazza principale di Roma era il ___.`,`Foro`,[`Circo`,`Porto`,`Teatro`],"r"],
 [`I plebei ottennero dei magistrati che li difendevano: i ___ della plebe.`,`tribuni`,[`consoli`,`senatori`,`littori`],"r"],
 [`I faraoni venivano sepolti nelle ___.`,`piramidi`,[`terme`,`arene`,`catacombe`],"e"],
 [`Il fiume che dà vita all'Egitto è il ___.`,`Nilo`,[`Tevere`,`Po`,`Danubio`],"e"],
 [`Gli antichi Egizi scrivevano su fogli di ___.`,`papiro`,[`plastica`,`pergamena`,`stoffa`],"e"],
 [`Gli obelischi erano dedicati al dio Sole ___.`,`Ra`,[`Zeus`,`Giove`,`Anubi`],"e"],
 [`La scrittura degli antichi Egizi si chiama ___.`,`geroglifica`,[`cuneiforme`,`alfabetica`,`latina`],"e"],
 [`Il re dell'antico Egitto si chiamava ___.`,`faraone`,[`console`,`imperatore`,`sultano`],"e"],
 [`Il dio dalla testa di sciacallo, protettore dei morti, è ___.`,`Anubi`,[`Ra`,`Zeus`,`Marte`],"e"],
 [`La Stele di ___ aiutò a decifrare i geroglifici.`,`Rosetta`,[`Giza`,`Menfi`,`Tebe`],"e"],
 [`La grande piramide di Cheope si trova a ___.`,`Giza`,[`Roma`,`Atene`,`Troia`],"e"]
];
const GL=[["🦉","M"],["🌊","N"],["🦅","A"],["🐍","F"],["🦶","B"],["👄","R"],["🏠","H"],["🧺","K"],["🌿","I"]];
const GWORDS=["RA","MANI","FAMA","RAMI","BRAMA","FIAMMA","BARBA","NAFA","KIRA"];
const OBE=[
 {w:200,n:"Basamento",f:`Ogni obelisco poggiava su un solido basamento di pietra.`},
 {w:168,n:"Blocco 1",f:`Gli obelischi erano scolpiti in un unico blocco di granito rosso di Assuan.`},
 {w:138,n:"Blocco 2",f:`Il blocco veniva trasportato lungo il Nilo su grandi barche.`},
 {w:108,n:"Blocco 3",f:`Gli obelischi erano dedicati al dio Sole, Ra.`},
 {w:78,n:"Blocco 4",f:`Sulle facce venivano incisi i geroglifici con i nomi dei faraoni.`},
 {w:48,n:"Punta",f:`In cima c'era il pyramidion, spesso rivestito d'oro: brillava ai primi raggi del sole!`}
];

// ================= PERSONAGGI =================
const SKINS=["#f2c7a0","#d9a273","#a8693f"],HAIRS=[["#5b3a1e","short"],["#e8c25a","short"],["#1a1a1a","long"],["#b5451b","short"]],TUNICS=["#e5484d","#3b82f6","#2fb344","#f5a623","#7c4dff","#14b8a6"];
