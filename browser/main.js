// Navegador próprio do JARVIS — aplicativo de computador (Electron/Chromium)
const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
let win;
function createWindow() {
  win = new BrowserWindow({
    width: 1280, height: 820, backgroundColor: '#020617',
    webPreferences: { preload: path.join(__dirname, 'preload.js'), webviewTag: true, contextIsolation: true }
  });
  win.loadFile(path.join(__dirname, 'shell.html'));
}
app.whenReady().then(createWindow);
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
ipcMain.handle('jarvis:version', () => app.getVersion());
