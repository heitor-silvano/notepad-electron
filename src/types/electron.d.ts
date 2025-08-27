declare global {
  interface Window {
    electronAPI: {
      ipcRenderer: {
        on: (channel: string, func: Function) => void;
        send: (channel: string, data?: any) => void;
      }
    }
  }
}

export {};
