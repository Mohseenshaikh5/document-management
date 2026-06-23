import { app, BrowserWindow } from "electron";
import path from "path";

function createWindow() {
  const win = new BrowserWindow({
    width: 2000,
    height: 900,
    webPreferences: {
      preload: path.resolve("electron/preload.js"),
      contextIsolation: true,
      sandbox: false,
      nodeIntegration: false,
    },
  });

  win.loadURL("http://localhost:3000/");
   win.webContents.openDevTools();
}

app.whenReady().then(createWindow);