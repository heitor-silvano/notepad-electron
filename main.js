const { app, BrowserWindow, Menu, ipcMain } = require('electron')

const isMac = process.platform === 'darwin'

let file = {}
let mainWindow = null

async function createWindow() {
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    titleBarStyle: 'hidden',
    frame: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    }
  })

  await mainWindow.loadFile('src/pages/editor/index.html')

  createNewFile()
}

const createNewFile = () => {
  file = {
    name: 'Untitled',
    content: '',
    saved: false,
    path: `${app.getPath('documents')}/untitled.txt`,
  }

  mainWindow.webContents.openDevTools()

  mainWindow.webContents.send('set-file', file)
}

const template = [
  {
    label: 'File',
    submenu: [
      {
        label: 'New File',
        accelerator: 'CmdOrCtrl+N',
        click() {
          createNewFile()
        }
      },
      {
        label: "Quit",
        accelerator: 'CmdOrCtrl+Q',
        role: isMac ? 'close' : 'quit'
      }
    ]
  }
]


ipcMain.on('window-minimize', () => {
  mainWindow.minimize();
});

ipcMain.on('window-maximize', () => {
  if (mainWindow.isMaximized()) {
    mainWindow.unmaximize();
  } else {
    mainWindow.maximize();
  }
});

ipcMain.on('window-close', () => {
  mainWindow.close();
});

const menu = Menu.buildFromTemplate(template)
Menu.setApplicationMenu(menu)

app.whenReady().then(createWindow)

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow()
})
