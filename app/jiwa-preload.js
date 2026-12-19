const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("pilot", {
  transcript: (fn) => ipcRenderer.on("jarvis:transcript", (_, text) => fn(text)),
  send: (op, data) => ipcRenderer.invoke("jarvis:action", op, data),
  watch: (fn) => ipcRenderer.on("jarvis:event", (_, data) => fn(data)),
});
