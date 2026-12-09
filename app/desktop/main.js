// Chrono Eroi per computer: apre il gioco in una finestra con la grafica accelerata.
const {app,BrowserWindow,shell,Menu}=require('electron');const path=require('path');
app.commandLine.appendSwitch('ignore-gpu-blocklist');app.commandLine.appendSwitch('enable-gpu-rasterization');
function create(){const w=new BrowserWindow({width:1400,height:900,minWidth:800,minHeight:560,backgroundColor:'#fff8ec',title:'Chrono Eroi',autoHideMenuBar:true,
  icon:path.join(__dirname,'www','icon-512.png'),webPreferences:{contextIsolation:true,backgroundThrottling:false}});
 w.loadFile(path.join(__dirname,'www','index.html'));
 w.webContents.setWindowOpenHandler(({url})=>{shell.openExternal(url);return{action:'deny'}})}
Menu.setApplicationMenu(null);
app.whenReady().then(()=>{create();app.on('activate',()=>{if(!BrowserWindow.getAllWindows().length)create()})});
app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit()});
