{
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let data = null, savedT = null;

  async function save(patch) {
    data.settings = await window.kalima.saveSettings(patch);
    render();
    $("saved").textContent = "Saved ✓";
    clearTimeout(savedT);
    savedT = setTimeout(() => { $("saved").textContent = ""; }, 1500);
  }

  function render() {
    const s = data.settings;
    $("learned").textContent = `${data.learnedCount} learned`;
    $("packs").innerHTML = data.packs.map(p => `
      <button class="pack" data-pack="${esc(p.id)}" aria-pressed="${s.packs.includes(p.id)}">
        <span class="ic">${esc(p.icon)}</span>
        <span><b>${esc(p.name)}</b><small>${esc(p.count)} cards · ${esc(p.description)}</small></span>
        <span class="tick">✓</span>
      </button>`).join("");
    $("langSec").hidden = !s.packs.includes("languages");
    $("learn").innerHTML = data.languages.map(l =>
      `<option value="${esc(l.code)}" ${l.code === s.learn ? "selected" : ""}>${esc(l.name)} · ${esc(l.native)}</option>`).join("");
    $("known").innerHTML = data.languages.filter(l => l.code !== s.learn).map(l =>
      `<button class="chip" data-lang="${esc(l.code)}" aria-pressed="${s.known.includes(l.code)}">${esc(l.native)}</button>`).join("");
    $("smart").checked = s.smartMode;
    $("login").checked = s.startAtLogin;
    $("every").value = String(s.everyMinutes);
    $("secs").value = String(s.showSeconds);
    $("where").textContent = data.platform === "darwin" ? "menu bar (top of the screen)" : "system tray (next to the clock)";
  }

  document.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    const s = data.settings;
    if (b.dataset.pack) {
      const id = b.dataset.pack;
      save({ packs: s.packs.includes(id) ? s.packs.filter(x => x !== id) : [...s.packs, id] });
    } else if (b.dataset.lang) {
      const c = b.dataset.lang;
      save({ known: s.known.includes(c) ? s.known.filter(x => x !== c) : [...s.known, c] });
    } else if (b.id === "now") {
      window.kalima.showNow();
    }
  });

  $("learn").addEventListener("change", e => save({ learn: e.target.value }));
  $("smart").addEventListener("change", e => save({ smartMode: e.target.checked }));
  $("login").addEventListener("change", e => save({ startAtLogin: e.target.checked }));
  $("every").addEventListener("change", e => save({ everyMinutes: Number(e.target.value) }));
  $("secs").addEventListener("change", e => save({ showSeconds: Number(e.target.value) }));

  window.kalima.getSettings().then(d => { data = d; render(); });
}
