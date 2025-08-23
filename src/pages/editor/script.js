const { ipcRenderer } = require('electron')

const textArea = document.getElementById('editor')
const title = document.getElementById('title')

ipcRenderer.on('set-file', (event, file) => {
  textArea.value = file.content
  title.textContent = `${file.name} - Notepad`

  textArea.focus()
})

document.getElementById('min-button').addEventListener('click', () => {
  ipcRenderer.send('window-minimize')
});

document.getElementById('max-button').addEventListener('click', () => {
  ipcRenderer.send('window-maximize')
});

document.getElementById('close-button').addEventListener('click', () => {
  ipcRenderer.send('window-close')
});