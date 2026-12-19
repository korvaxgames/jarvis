const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('jarvis', { version: () => ipcRenderer.invoke('jarvis:version') });
