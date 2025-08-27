const textArea = document.getElementById('editor') as HTMLTextAreaElement;
const title = document.getElementById('title') as HTMLTitleElement;

(window as any).electronAPI.ipcRenderer.on('set-file', (event: any, file: any) => {
  textArea.value = file.content;
  title.textContent = `${file.name} - Notepad`;
  textArea.focus();
});

const minButton = document.getElementById('min-button');
const maxButton = document.getElementById('max-button');
const closeButton = document.getElementById('close-button');

minButton?.addEventListener('click', () => {
  (window as any).electronAPI.ipcRenderer.send('window-minimize');
});

maxButton?.addEventListener('click', () => {
  (window as any).electronAPI.ipcRenderer.send('window-maximize');
});

closeButton?.addEventListener('click', () => {
  (window as any).electronAPI.ipcRenderer.send('window-close');
});