// Run with: npm test
const assert = require("assert");
const path = require("path");
const fs = require("fs");
const core = require("../src/core");

const packs = core.loadPacks(path.join(__dirname, "..", "packs"));
const rules = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "rules.json"), "utf8")).rules;
let checks = 0;
const ok = (cond, msg) => { assert.ok(cond, msg); checks++; };

// Every pack is well-formed
for (const p of Object.values(packs)) {
  ok(p.id && p.name && p.icon && Array.isArray(p.items) && p.items.length, `pack ${p.id} has basics`);
  const ids = new Set();
  for (const it of p.items) {
    ok(it.id && !ids.has(it.id), `${p.id}: unique id ${it.id}`);
    ids.add(it.id);
    if (p.id === "languages") {
      for (const l of p.languages) ok(it[l.code] != null, `languages: ${it.id} has ${l.code}`);
    } else {
      ok(typeof it.title === "string" && typeof it.body === "string", `${p.id}: ${it.id} has title and body`);
    }
  }
}
ok(["languages", "programming", "marketing", "medical"].every(id => packs[id]), "all four packs exist");

// Every smart-mode rule points to a real pack
for (const r of rules) ok(packs[r.pack], `rule pack ${r.pack} exists`);

// Smart-mode matching
ok(core.matchPack("Code", rules) === "programming", "VS Code (Mac name)");
ok(core.matchPack("Code.exe", rules) === "programming", "VS Code (Windows name)");
ok(core.matchPack("WindowsTerminal", rules) === "programming", "Windows Terminal");
ok(core.matchPack("Canva", rules) === "marketing", "Canva");
ok(core.matchPack("Complete Anatomy", rules) === "medical", "Complete Anatomy");
ok(core.matchPack("Google Chrome", rules) === null, "browser falls back");
ok(core.matchPack("Barcode Scanner", rules) === null, "no partial-word matches");
ok(core.matchPack("", rules) === null, "empty name");

// Settings are cleaned up
const s = core.sanitize({ packs: ["languages", "nope"], learn: "xx", known: ["es"], everyMinutes: 1, showSeconds: 999 }, packs);
ok(s.packs.length === 1 && s.learn === "en" && s.everyMinutes === 5 && s.showSeconds === 120, "sanitize");
ok(!s.known.includes(s.learn) && s.known.length, "known never includes learn language");

// Picking cards
const settings = core.sanitize({ packs: ["languages"], learn: "es", known: ["en", "ar", "de"] }, packs);
const w = core.pickCard({ packs, settings, learned: new Set(), appName: "", rules });
ok(w.type === "word" && w.word && w.rows.length === 3, "language card has 3 translations");
ok(w.rows.find(r => r.label === "Arabic").dir === "rtl", "Arabic row is RTL");

const smart = core.sanitize({ packs: ["languages"], smartMode: true }, packs);
const t = core.pickCard({ packs, settings: smart, learned: new Set(), appName: "Code", rules });
ok(t.packId === "programming" && t.type === "tip" && t.reason.includes("Code"), "smart mode picks programming in VS Code");
const f = core.pickCard({ packs, settings: smart, learned: new Set(), appName: "Safari", rules });
ok(f.packId === "languages" && !f.reason, "smart mode falls back to chosen packs");

const all = new Set(packs.medical.items.slice(1).map(i => "medical:" + i.id));
const med = core.sanitize({ packs: ["medical"] }, packs);
for (let i = 0; i < 20; i++) {
  ok(core.pickCard({ packs, settings: med, learned: all, appName: "", rules }).key === "medical:" + packs.medical.items[0].id, "prefers unlearned cards");
}
ok(core.pickCard({ packs, settings: core.sanitize({ packs: [] }, packs), learned: new Set(), appName: "", rules }) === null, "no packs → no card");

console.log(`✓ ${checks} checks passed`);
