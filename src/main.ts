const { app, BrowserWindow, Menu, ipcMain } = require('electron')
const path = require('path')

const isMac = process.platform === 'darwin'

let file = {}
let mainWindow: any = null

async function createWindow() {
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    titleBarStyle: 'hidden',
    frame: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
      preload: path.join(__dirname, 'preload.js')
    }
  })

  await mainWindow.loadFile('./pages/editor/index.html')

  createNewFile()
}

const createNewFile = () => {
  file = {
    name: 'Untitled',
    content: '',
    saved: false,
    path: `${app.getPath('documents')}/untitled.txt`,
  }

  mainWindow?.webContents.openDevTools()

  mainWindow?.webContents.send('set-file', file)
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
  mainWindow?.minimize();
});

ipcMain.on('window-maximize', () => {
  if (mainWindow?.isMaximized()) {
    mainWindow?.unmaximize();
  } else {
    mainWindow?.maximize();
  }
});

ipcMain.on('window-close', () => {
  mainWindow?.close();
});

const menu = Menu.buildFromTemplate(template as any[])
Menu.setApplicationMenu(menu)

app.whenReady().then(createWindow)

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow()
})
