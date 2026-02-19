const { app, BrowserWindow, nativeTheme, Menu , shell, ipcMain, dialog} = require('electron')
const path = require('node:path')

// Janela Principal
const createWindow = () => {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  })

// Menu personalziado
Menu.setApplicationMenu(Menu.buildFromTemplate(template))

  win.loadFile('./src/views/index.html')
}

// Janela Sobre
const aboutWindow = () => {
    const about = new BrowserWindow({
        width: 800,
        height: 600,
        autoHideMenuBar: true
    })

  about.loadFile('./src/views/sobre.html')
}

// Janela Secundária
const childWindow = () => {

  const father = BrowserWindow.getFocusedWindow()
    const child = new BrowserWindow({
        width: 800,
        height: 600,
        autoHideMenuBar: true,
        parent: father, //define hierarquia
        modal: true // não permite interação nas outras telas enquanto estiver aberta
    })

  child.loadFile('./src/views/child.html')
}

app.whenReady().then(() => {
  createWindow()
// aboutWindow()

//IPC >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
ipcMain.on("open-child", () =>{
  childWindow()
})

ipcMain.on('renderer-message', (event,message)=>{
console.log(`Processo Principal recebeu uma mensagem: ${message}`)
})

ipcMain.on('dialog-info', ()=>{
  dialog.showMessageBox({
    type:'info',
    title:'informação',
    message:'mensagem',
    buttons:['OK']

  })
})

ipcMain.on('dialog-warning', ()=>{
  dialog.showMessageBox({
    type:'warning',
    title:'Aviso!',
    message:'Confirma esta informação?',
    buttons:['Sim','Não'],
    defaultId:0
  }).then((result) => {
    console.log(result)
  })
})

ipcMain.on('dialog-select', ()=>{
  dialog.showOpenDialog({
    properties: ['openDirectory']
  }).then((result) => {
    console.log(result)
  }).catch( error => {
    console.log(error)
  })
})
//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})

const template = [
    {
        label: "Arquivo",
        submenu: [{
            label: "Sair",
            click: () => app.quit(),
            accelerator: "Alt+F4"
          },
          {
            label:"Janela Secundária",
            click: () => childWindow()
          }
        ]
    },
    {
      label: "Exibir",
      submenu: [
        {
          label: "Recarregar",
          role: "reload",
        },
        {
          label:"Ferramentas do Desenolvedor",
          role:"toggleDevTools"
        },
        {
          type:"separator"
        },
        {
          label:"Aplicar zoom",
          role:"zoomIn"
        },
        {
          label:"Remover zoom",
          role:"zoomOut"
        }

      ]
    },
    {
      label: "Ajuda",
        submenu: [
          {
            label: "docs",
            click: () => shell.openExternal('https://www.electronjs.org/pt/docs/latest/api/menu')
          },
          {
            type:"separator"
          },
          {
            label:"sobre",
            click: () => aboutWindow()
          }
        ]
    }
]