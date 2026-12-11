{
  const card = document.getElementById("card");
  const wrap = document.getElementById("wrap");
  let current = null, total = 0, left = 0, hovering = false, ticker = null;

  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function wordHTML(c) {
    const rows = c.rows.map(r => `<li><span class="lbl">${esc(r.label)}</span>
      <span class="t" dir="${esc(r.dir)}">${esc(r.text)}${r.roman ? `<small dir="ltr">${esc(r.roman)}</small>` : ""}</span></li>`).join("");
    return `<div class="main">
        <div>
          <div class="word" dir="${esc(c.dir)}">${esc(c.word)}</div>
          ${c.roman ? `<div class="roman">${esc(c.roman)}</div>` : ""}
        </div>
        ${"speechSynthesis" in window ? `<button class="speak" data-act="speak" title="Listen" aria-label="Listen">🔊</button>` : ""}
      </div>
      ${rows ? `<ul class="rows">${rows}</ul>` : ""}`;
  }

  function tipHTML(c) {
    return `<div class="title">${esc(c.title)}</div>
      <p class="body">${esc(c.body)}</p>
      ${c.example ? `<pre class="example${c.packId === "programming" ? " mono" : ""}">${esc(c.example)}</pre>` : ""}`;
  }

  function render(c, seconds) {
    current = c;
    card.classList.remove("in");
    card.innerHTML = `
      <div class="top">
        <span class="pack">${esc(c.icon)} ${esc(c.packName)}</span>
        ${c.reason ? `<span class="reason">· ${esc(c.reason)}</span>` : ""}
        <span class="sp"></span>
        <button class="x" data-act="settings" title="Settings" aria-label="Settings">⚙</button>
        <button class="x" data-act="close" title="Close" aria-label="Close">✕</button>
      </div>
      ${c.type === "word" ? wordHTML(c) : tipHTML(c)}
      <div class="actions">
        <button class="btn" data-act="later">Later</button>
        <button class="btn primary" data-act="got">Got it ✓</button>
      </div>
      <div class="timer" id="timer"></div>`;
    requestAnimationFrame(() => {
      window.kalima.resize(wrap.offsetHeight);
      setTimeout(() => card.classList.add("in"), 30);
    });
    total = left = Math.max(5, seconds || 20);
    clearInterval(ticker);
    ticker = setInterval(() => {
      if (hovering) return;
      left -= 0.1;
      const bar = document.getElementById("timer");
      if (bar) bar.style.width = Math.max(0, left / total * 100) + "%";
      if (left <= 0) close();
    }, 100);
  }

  function close() {
    clearInterval(ticker);
    card.classList.remove("in");
    setTimeout(() => window.kalima.hide(), 220);
  }

  function speak() {
    if (!current || current.type !== "word") return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(current.word);
    u.lang = current.voice;
    u.rate = 0.85;
    speechSynthesis.speak(u);
  }

  card.addEventListener("mouseenter", () => { hovering = true; });
  card.addEventListener("mouseleave", () => { hovering = false; });
  card.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    const act = b.dataset.act;
    if (act === "speak") speak();
    if (act === "close" || act === "later") close();
    if (act === "settings") { window.kalima.openSettings(); close(); }
    if (act === "got") { clearInterval(ticker); card.classList.remove("in"); setTimeout(() => window.kalima.gotIt(current.key), 220); }
  });

  window.kalima.onCard(render);
}
