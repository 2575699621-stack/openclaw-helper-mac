const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const FrpcManager = require('./services/frpc-manager');
const DeviceInfo = require('./services/device-info');

let mainWindow;
const frpcManager = new FrpcManager();
const deviceInfo = new DeviceInfo();

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 450,
    height: 600,
    resizable: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    },
    icon: path.join(__dirname, 'assets', 'icon.ico')
  });

  mainWindow.loadFile('renderer/index.html');
  
  // 开发模式打开 DevTools
  if (process.argv.includes('--dev')) {
    mainWindow.webContents.openDevTools();
  }
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// IPC 处理
ipcMain.handle('get-device-info', async () => {
  return await deviceInfo.getDeviceInfo();
});

ipcMain.handle('connect', async (event, studentId) => {
  try {
    const port = await frpcManager.start(studentId);
    return { success: true, port };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('disconnect', async () => {
  frpcManager.stop();
  return { success: true };
});
