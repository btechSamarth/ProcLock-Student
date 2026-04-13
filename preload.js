const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  enableNetworkLock: (ip) => ipcRenderer.send("enable-network-lock", ip),
  getAppPaths: () => ipcRenderer.invoke("get-app-paths"),
  getMingwBin: () => ipcRenderer.invoke("get-mingw-bin"),
  compileCpp: (data) => ipcRenderer.invoke("compile-cpp", data),
  compileC: (data) => ipcRenderer.invoke("compile-c", data),
  quitApp: () => ipcRenderer.send("app-quit")
}); 