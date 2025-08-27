const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {
  ipcRenderer: {
    on: (channel, func) => ipcRenderer.on(channel, func),
    send: (channel, data) => ipcRenderer.send(channel, data)
  }
})
