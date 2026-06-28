const { app, BrowserWindow, Menu, dialog, shell } = require('electron');
const path = require('path');

function buildMenu(win) {
  return Menu.buildFromTemplate([
    {
      label: 'Sobre',
      click: () => {
        dialog.showMessageBox({
          type: 'info',
          title: 'Sobre',
          message: 'rest',
          detail: `Versão ${app.getVersion()}\n© ${new Date().getFullYear()} WISA`,
          buttons: ['OK'],
        });
      },
    },
  ]);
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 900,
    minHeight: 600,
    show: false,
    title: 'rest',
    icon: path.join(__dirname, 'assets', 'icon.ico'),
    backgroundColor: '#FFFFFF',
    webPreferences: {
      webviewTag: true,
      contextIsolation: false,
      nodeIntegration: false,
    },
  });

  win.loadFile(path.join(__dirname, 'renderer', 'index.html'));

  win.once('ready-to-show', () => {
    win.show();
    win.focus();
  });

  Menu.setApplicationMenu(buildMenu(win));

  win.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });
}

app.whenReady().then(createWindow);

app.on('browser-window-created', (_, window) => {
  window.setIcon(path.join(__dirname, 'assets', 'icon.ico'));
});

app.on('window-all-closed', () => {
  app.quit();
});
