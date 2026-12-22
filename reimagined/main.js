const {app,BrowserWindow}=require('electron');
app.whenReady().then(()=>{
 const w=new BrowserWindow({width:1280,height:800,minWidth:900,minHeight:600,backgroundColor:'#171923',autoHideMenuBar:true});
 w.loadFile('index.html');
});
app.on('window-all-closed',()=>app.quit());