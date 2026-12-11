(function () {
  "use strict";

  const LANGS = window.KALIMA_LANGUAGES;
  const CATS = window.KALIMA_CATEGORIES;
  const WORDS = window.KALIMA_WORDS;
  const LANG = Object.fromEntries(LANGS.map(l => [l.code, l]));
  const STORE_KEY = "kalima:v1";

  // ---------- state ----------
  const state = Object.assign(
    { learn: "es", known: ["en", "ar"], learned: [], view: "today" },
    load()
  );
  state.learned = new Set(state.learned);

  function load() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; }
    catch (e) { return {}; }
  }
  function save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({
        learn: state.learn, known: state.known, learned: [...state.learned], view: state.view
      }));
    } catch (e) { /* storage not available: app still works for this visit */ }
  }

  // ---------- helpers ----------
  const $ = sel => document.querySelector(sel);
  const esc = s => String(s).replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function entry(word, code) {
    const v = word[code];
    if (v == null) return null;
    return Array.isArray(v) ? { text: v[0], roman: v[1] || "" } : { text: v, roman: "" };
  }
  const fold = s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ًͯ-ْ]/g, "");
  const knownLangs = () => state.known.filter(c => c !== state.learn && LANG[c]);
  const canSpeak = "speechSynthesis" in window;

  function speak(text, code) {
    if (!canSpeak) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = LANG[code].voice;
    u.rate = 0.85;
    window.speechSynthesis.speak(u);
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // ---------- rendering ----------
  function translationsHTML(word) {
    const rows = knownLangs().map(code => {
      const e = entry(word, code);
      if (!e) return "";
      const l = LANG[code];
      return `<li><span class="lang-tag">${esc(l.name)}</span>
        <span class="t-word" dir="${l.dir}" lang="${code}">${esc(e.text)}${e.roman ? `<small dir="ltr">${esc(e.roman)}</small>` : ""}</span></li>`;
    }).join("");
    return rows ? `<ul class="translations">${rows}</ul>` : `<p class="hint">Pick at least one language above to see translations.</p>`;
  }

  function headHTML(word) {
    const e = entry(word, state.learn) || { text: "—", roman: "" };
    const l = LANG[state.learn];
    return `<div class="card-head">
      <div>
        <div class="cat">${esc(CATS[word.cat] || word.cat)}</div>
        <div class="word" dir="${l.dir}" lang="${l.code}">${esc(e.text)}</div>
        ${e.roman ? `<div class="roman">${esc(e.roman)}</div>` : ""}
      </div>
      ${canSpeak ? `<button class="icon-btn" data-speak="${esc(word.id)}" title="Listen" aria-label="Listen to ${esc(e.text)}">🔊</button>` : ""}
    </div>`;
  }

  function cardHTML(word) {
    const done = state.learned.has(word.id);
    return `<article class="card${done ? " learned" : ""}">
      ${headHTML(word)}
      ${translationsHTML(word)}
      <button class="learn-btn" data-learn="${esc(word.id)}">${done ? "✓ Learned" : "Mark as learned"}</button>
    </article>`;
  }

  function renderSetup() {
    $("#learnSelect").innerHTML = LANGS.map(l =>
      `<option value="${l.code}" ${l.code === state.learn ? "selected" : ""}>${esc(l.name)} · ${esc(l.native)}</option>`).join("");
    $("#knownChips").innerHTML = LANGS.filter(l => l.code !== state.learn).map(l =>
      `<button class="chip" data-lang="${l.code}" aria-pressed="${state.known.includes(l.code)}">${esc(l.native)}</button>`).join("");
  }

  function renderProgress() {
    $("#progress").innerHTML = `<b>${state.learned.size}</b> / ${WORDS.length} words learned`;
  }

  function wordsOfTheDay() {
    const day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
    const i = (day * 2) % WORDS.length;
    return [WORDS[i], WORDS[(i + 1) % WORDS.length]];
  }

  function renderToday() {
    const date = new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" });
    $("#todayHint").textContent = `${date} · two new ${LANG[state.learn].name} words for you`;
    $("#todayCards").innerHTML = wordsOfTheDay().map(cardHTML).join("");
  }

  function renderBrowse() {
    const cat = $("#catSelect").value;
    const q = fold($("#search").value.trim());
    const list = WORDS.filter(w => (cat === "all" || w.cat === cat) &&
      (!q || LANGS.some(l => { const e = entry(w, l.code); return e && (fold(e.text).includes(q) || fold(e.roman).includes(q)); })));
    $("#browseCards").innerHTML = list.length ? list.map(cardHTML).join("") : `<p class="empty">No words found.</p>`;
  }

  // ---------- practice ----------
  let deck = [], revealed = false;
  function newDeck() {
    const left = WORDS.filter(w => !state.learned.has(w.id));
    deck = shuffle(left.length ? left : WORDS);
    revealed = false;
  }
  function renderPractice() {
    if (!deck.length) newDeck();
    const w = deck[0];
    const remaining = WORDS.filter(x => !state.learned.has(x.id)).length;
    $("#practiceArea").innerHTML = `<div class="flash">
      <div class="flash-count">${remaining ? `${remaining} words left to learn` : "You've learned every word! 🎉 Practising them again."}</div>
      ${headHTML(w)}
      ${revealed ? translationsHTML(w) : ""}
      <div class="flash-actions">
        ${revealed
          ? `<button class="btn" data-act="again">Again later</button><button class="btn primary" data-act="got">I knew it ✓</button>`
          : `<button class="btn primary" data-act="reveal">Show translations</button>`}
      </div>
    </div>`;
  }

  // ---------- views ----------
  function render() {
    renderSetup();
    renderProgress();
    document.querySelectorAll(".tab").forEach(t => t.setAttribute("aria-selected", t.dataset.view === state.view));
    ["today", "browse", "practice"].forEach(v => { $("#view-" + v).hidden = v !== state.view; });
    if (state.view === "today") renderToday();
    if (state.view === "browse") renderBrowse();
    if (state.view === "practice") renderPractice();
  }

  // ---------- events ----------
  $("#catSelect").innerHTML = `<option value="all">All topics</option>` +
    Object.entries(CATS).map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join("");

  $("#learnSelect").addEventListener("change", e => {
    state.learn = e.target.value;
    if (!knownLangs().length) state.known = [state.learn === "en" ? "ar" : "en"];
    deck = []; save(); render();
  });

  document.addEventListener("click", e => {
    const t = e.target.closest("button");
    if (!t) return;
    if (t.dataset.lang) {
      const c = t.dataset.lang;
      state.known = state.known.includes(c) ? state.known.filter(x => x !== c) : [...state.known, c];
      save(); render();
    } else if (t.dataset.view) {
      state.view = t.dataset.view; save(); render();
    } else if (t.dataset.speak) {
      const w = WORDS.find(x => x.id === t.dataset.speak);
      const en = w && entry(w, state.learn);
      if (en) speak(en.text, state.learn);
    } else if (t.dataset.learn) {
      const id = t.dataset.learn;
      state.learned.has(id) ? state.learned.delete(id) : state.learned.add(id);
      save(); render();
    } else if (t.dataset.act) {
      const w = deck[0];
      if (t.dataset.act === "reveal") revealed = true;
      if (t.dataset.act === "again") { deck.push(deck.shift()); revealed = false; }
      if (t.dataset.act === "got") { state.learned.add(w.id); deck.shift(); revealed = false; save(); }
      render();
    }
  });

  $("#search").addEventListener("input", renderBrowse);
  $("#catSelect").addEventListener("change", renderBrowse);

  render();
})();
