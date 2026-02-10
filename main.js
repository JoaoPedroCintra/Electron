const { app, BrowserWindow, nativeTheme,Menu } = require('electron')

// Janela Principal
const createWindow = () => {
  const win = new BrowserWindow({
    width: 800,
    height: 600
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

app.whenReady().then(() => {
  createWindow()
// aboutWindow()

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
    
        }]
    },
    {
        label: "Exibir"
    },
    {
        label: "Ajuda"
    }
]