// Smart mode helper: returns ONLY the name of the app in front (e.g. "Code").
// It never reads window titles, screen contents, or anything you type.
const { execFile } = require("child_process");

function run(cmd, args) {
  return new Promise(resolve => {
    execFile(cmd, args, { timeout: 4000, windowsHide: true }, (err, out) => resolve(err ? "" : String(out).trim()));
  });
}

async function frontAppMac() {
  // lsappinfo needs no special permission.
  const asn = await run("/usr/bin/lsappinfo", ["front"]);
  if (asn) {
    const info = await run("/usr/bin/lsappinfo", ["info", "-only", "name", asn]);
    const m = info.match(/"([^"]+)"\s*$/);
    if (m) return m[1];
  }
  return "";
}

const WIN_SCRIPT = `
Add-Type @"
using System;
using System.Runtime.InteropServices;
public class KalimaFg {
  [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
  [DllImport("user32.dll")] public static extern uint GetWindowThreadProcessId(IntPtr h, out uint p);
}
"@
$p = 0
[void][KalimaFg]::GetWindowThreadProcessId([KalimaFg]::GetForegroundWindow(), [ref]$p)
(Get-Process -Id $p).ProcessName
`;

async function frontAppWindows() {
  const encoded = Buffer.from(WIN_SCRIPT, "utf16le").toString("base64");
  return run("powershell.exe", ["-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-EncodedCommand", encoded]);
}

async function frontApp() {
  try {
    if (process.platform === "darwin") return await frontAppMac();
    if (process.platform === "win32") return await frontAppWindows();
  } catch (e) { /* ignore: smart mode just falls back to your chosen topics */ }
  return "";
}

module.exports = { frontApp };
