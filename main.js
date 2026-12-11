const { app, BrowserWindow, Tray, Menu, ipcMain, screen, nativeImage } = require("electron");
const path = require("path");
const fs = require("fs");
const core = require("./src/core");
const { frontApp } = require("./src/active-app");

if (!app.requestSingleInstanceLock()) app.quit();

const PACKS = core.loadPacks(path.join(__dirname, "packs"));
const RULES = JSON.parse(fs.readFileSync(path.join(__dirname, "rules.json"), "utf8")).rules;
const POPUP_W = 400;
const isMac = process.platform === "darwin";

let settingsFile, progressFile, settings, learned;
let tray = null, popup = null, settingsWin = null, timer = null;

// ---------- storage ----------
function readJSON(f, fallback) {
  try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch (e) { return fallback; }
}
function writeJSON(f, data) {
  try {
    fs.mkdirSync(path.dirname(f), { recursive: true });
    fs.writeFileSync(f, JSON.stringify(data, null, 2));
  } catch (e) { console.error("Kalima could not save", f, e); }
}
const saveSettings = () => writeJSON(settingsFile, settings);
const saveProgress = () => writeJSON(progressFile, [...learned]);

// ---------- schedule ----------
function schedule() {
  clearTimeout(timer);
  timer = setTimeout(tick, settings.everyMinutes * 60 * 1000);
}
async function tick() {
  if (Date.now() >= settings.pausedUntil) await showCard();
  schedule();
}

// ---------- popup ----------
function createPopup() {
  if (popup && !popup.isDestroyed()) return;
  popup = new BrowserWindow({
    width: POPUP_W, height: 220, show: false,
    frame: false, transparent: true, resizable: false, movable: false,
    minimizable: false, maximizable: false, fullscreenable: false,
    skipTaskbar: true, alwaysOnTop: true, hasShadow: false,
    webPreferences: { preload: path.join(__dirname, "preload.js"), contextIsolation: true, nodeIntegration: false, sandbox: true }
  });
  popup.setAlwaysOnTop(true, "screen-saver");
  if (isMac) popup.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
  popup.loadFile(path.join(__dirname, "renderer", "popup.html"));
}

function placePopup(h) {
  const wa = screen.getPrimaryDisplay().workArea;
  popup.setBounds({
    x: Math.round(wa.x + wa.width - POPUP_W - 12),
    y: Math.round(wa.y + wa.height - h - 12),
    width: POPUP_W, height: Math.round(h)
  });
}

async function showCard() {
  const appName = settings.smartMode ? await frontApp() : "";
  const card = core.pickCard({ packs: PACKS, settings, learned, appName, rules: RULES });
  if (!card) return;
  createPopup();
  const send = () => popup.webContents.send("card", card, settings.showSeconds);
  if (popup.webContents.isLoading()) popup.webContents.once("did-finish-load", send);
  else send();
}

// ---------- settings window ----------
function openSettings() {
  if (settingsWin && !settingsWin.isDestroyed()) { settingsWin.show(); settingsWin.focus(); return; }
  settingsWin = new BrowserWindow({
    width: 560, height: 760, minWidth: 420, minHeight: 500,
    title: "Kalima settings", autoHideMenuBar: true, show: false,
    webPreferences: { preload: path.join(__dirname, "preload.js"), contextIsolation: true, nodeIntegration: false, sandbox: true }
  });
  settingsWin.loadFile(path.join(__dirname, "renderer", "settings.html"));
  settingsWin.once("ready-to-show", () => {
    settingsWin.show();
    if (isMac) app.focus({ steal: true });
  });
  if (isMac) app.dock.show();
  settingsWin.on("closed", () => { settingsWin = null; if (isMac) app.dock.hide(); });
}

// ---------- tray ----------
function trayImage() {
  if (isMac) {
    const img = nativeImage.createFromPath(path.join(__dirname, "assets", "trayTemplate.png"));
    img.setTemplateImage(true);
    return img;
  }
  return nativeImage.createFromPath(path.join(__dirname, "assets", "tray.png")).resize({ width: 16, height: 16 });
}

function updateTrayMenu() {
  if (!tray) return;
  const paused = Date.now() < settings.pausedUntil;
  tray.setContextMenu(Menu.buildFromTemplate([
    { label: "Show a card now", click: () => showCard() },
    paused
      ? { label: "Resume", click: () => { settings.pausedUntil = 0; saveSettings(); updateTrayMenu(); } }
      : { label: "Pause for 1 hour", click: () => { settings.pausedUntil = Date.now() + 3600 * 1000; saveSettings(); updateTrayMenu(); setTimeout(updateTrayMenu, 3600 * 1000 + 1000); } },
    { type: "separator" },
    { label: `Learned so far: ${learned.size}`, enabled: false },
    { label: "Settings…", click: openSettings },
    { type: "separator" },
    { label: "Quit Kalima", click: () => app.quit() }
  ]));
}

function applyLoginItem() {
  if (app.isPackaged) app.setLoginItemSettings({ openAtLogin: settings.startAtLogin });
}

// ---------- messages from the windows ----------
ipcMain.on("popup-resize", (_e, h) => {
  if (!popup || popup.isDestroyed()) return;
  placePopup(Math.min(560, Math.max(120, h)));
  if (!popup.isVisible()) popup.showInactive();
});
ipcMain.on("hide-popup", () => { if (popup && !popup.isDestroyed()) popup.hide(); });
ipcMain.on("got-it", (_e, key) => {
  learned.add(String(key)); saveProgress(); updateTrayMenu();
  if (popup && !popup.isDestroyed()) popup.hide();
});
ipcMain.on("open-settings", openSettings);
ipcMain.on("show-now", () => showCard());

ipcMain.handle("get-settings", () => ({
  settings,
  packs: Object.values(PACKS).map(p => ({ id: p.id, name: p.name, icon: p.icon, description: p.description, count: p.items.length })),
  languages: (PACKS.languages && PACKS.languages.languages) || [],
  learnedCount: learned.size,
  platform: process.platform
}));
ipcMain.handle("save-settings", (_e, patch) => {
  const oldEvery = settings.everyMinutes;
  settings = core.sanitize(Object.assign({}, settings, patch), PACKS);
  saveSettings();
  applyLoginItem();
  if (settings.everyMinutes !== oldEvery) schedule();
  updateTrayMenu();
  return settings;
});

// ---------- start ----------
app.on("second-instance", openSettings);
app.on("window-all-closed", () => { /* keep running in the tray */ });

app.whenReady().then(() => {
  settingsFile = path.join(app.getPath("userData"), "settings.json");
  progressFile = path.join(app.getPath("userData"), "progress.json");
  const firstRun = !fs.existsSync(settingsFile);
  settings = core.sanitize(readJSON(settingsFile, {}), PACKS);
  learned = new Set(readJSON(progressFile, []));

  if (isMac) app.dock.hide();
  tray = new Tray(trayImage());
  tray.setToolTip("Kalima");
  if (!isMac) tray.on("click", () => tray.popUpContextMenu());
  updateTrayMenu();
  applyLoginItem();
  schedule();

  if (firstRun) { saveSettings(); openSettings(); }
  setTimeout(showCard, firstRun ? 5000 : 15000);
});
