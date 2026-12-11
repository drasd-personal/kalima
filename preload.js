const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("kalima", {
  onCard: cb => ipcRenderer.on("card", (_e, card, seconds) => cb(card, seconds)),
  resize: h => ipcRenderer.send("popup-resize", h),
  hide: () => ipcRenderer.send("hide-popup"),
  gotIt: key => ipcRenderer.send("got-it", key),
  openSettings: () => ipcRenderer.send("open-settings"),
  showNow: () => ipcRenderer.send("show-now"),
  getSettings: () => ipcRenderer.invoke("get-settings"),
  saveSettings: patch => ipcRenderer.invoke("save-settings", patch)
});
