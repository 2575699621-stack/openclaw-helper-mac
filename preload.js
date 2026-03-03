const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  getDeviceInfo: () => ipcRenderer.invoke('get-device-info'),
  connect: (studentId) => ipcRenderer.invoke('connect', studentId),
  disconnect: () => ipcRenderer.invoke('disconnect')
});
