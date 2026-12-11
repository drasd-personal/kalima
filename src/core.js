// Pure logic (no Electron) so it can be tested with plain Node.
const fs = require("fs");
const path = require("path");

const DEFAULTS = {
  packs: ["languages", "programming"],
  learn: "es",
  known: ["en", "ar"],
  everyMinutes: 30,
  showSeconds: 20,
  smartMode: false,
  startAtLogin: true,
  pausedUntil: 0
};

function loadPacks(dir) {
  const packs = {};
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith(".json"))) {
    const p = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
    packs[p.id] = p;
  }
  return packs;
}

function clamp(n, lo, hi, dflt) {
  n = Number(n);
  return Number.isFinite(n) ? Math.min(hi, Math.max(lo, Math.round(n))) : dflt;
}

function sanitize(s, packs) {
  const langs = (packs.languages && packs.languages.languages || []).map(l => l.code);
  const out = Object.assign({}, DEFAULTS, s);
  out.packs = (Array.isArray(out.packs) ? out.packs : []).filter(id => packs[id]);
  if (!langs.includes(out.learn)) out.learn = langs[0] || DEFAULTS.learn;
  out.known = (Array.isArray(out.known) ? out.known : []).filter(c => langs.includes(c) && c !== out.learn);
  if (!out.known.length) out.known = [out.learn === "en" ? "ar" : "en"];
  out.everyMinutes = clamp(out.everyMinutes, 5, 240, DEFAULTS.everyMinutes);
  out.showSeconds = clamp(out.showSeconds, 5, 120, DEFAULTS.showSeconds);
  out.smartMode = !!out.smartMode;
  out.startAtLogin = !!out.startAtLogin;
  out.pausedUntil = Number(out.pausedUntil) || 0;
  return out;
}

function normalizeApp(name) {
  return String(name || "").toLowerCase().replace(/\.exe$/, "").trim();
}

function matchPack(appName, rules) {
  const n = normalizeApp(appName);
  if (!n) return null;
  for (const r of rules) {
    for (const a of r.apps) {
      const re = new RegExp("(^|[^a-z0-9])" + a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "($|[^a-z0-9])");
      if (re.test(n)) return r.pack;
    }
  }
  return null;
}

function entry(word, code) {
  const v = word[code];
  if (v == null) return null;
  return Array.isArray(v) ? { text: v[0], roman: v[1] || "" } : { text: v, roman: "" };
}

function toCard(pack, item, settings, reason) {
  const base = { key: pack.id + ":" + item.id, packId: pack.id, packName: pack.name, icon: pack.icon, reason };
  if (pack.id === "languages") {
    const L = Object.fromEntries(pack.languages.map(l => [l.code, l]));
    const main = entry(item, settings.learn);
    return Object.assign(base, {
      type: "word",
      word: main.text, roman: main.roman,
      dir: L[settings.learn].dir, voice: L[settings.learn].voice, langName: L[settings.learn].name,
      rows: settings.known.filter(c => L[c] && entry(item, c)).map(c => {
        const e = entry(item, c);
        return { label: L[c].name, text: e.text, roman: e.roman, dir: L[c].dir };
      })
    });
  }
  return Object.assign(base, { type: "tip", title: item.title, body: item.body, example: item.example || "" });
}

// Picks the next card. learned: Set of "pack:item" keys.
function pickCard({ packs, settings, learned, appName, rules, rand = Math.random }) {
  let packId = null, reason = "";
  if (settings.smartMode) {
    const m = matchPack(appName, rules);
    if (m && packs[m]) { packId = m; reason = "Because you're in " + appName; }
  }
  if (!packId) {
    const chosen = settings.packs.filter(p => packs[p]);
    if (!chosen.length) return null;
    packId = chosen[Math.floor(rand() * chosen.length)];
  }
  const pack = packs[packId];
  let items = pack.items;
  if (packId === "languages") items = items.filter(w => w[settings.learn] != null);
  if (!items.length) return null;
  const fresh = items.filter(i => !learned.has(packId + ":" + i.id));
  const pool = fresh.length ? fresh : items;
  return toCard(pack, pool[Math.floor(rand() * pool.length)], settings, reason);
}

module.exports = { DEFAULTS, loadPacks, sanitize, matchPack, pickCard, normalizeApp };
