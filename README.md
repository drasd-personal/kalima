# Kalima · كلمة

**Learn a little while you work.**

Kalima is a free, open-source app for Mac and Windows. You don't need to open it. It sits quietly next to your clock, and every so often a small card slides into the corner of your screen with one thing to learn: a word in a new language, a programming tip, a marketing idea, a medical term. Read it, tap **Got it**, and get back to work.

## ✨ Features

- 🪟 **Pops up by itself:** a small card in the corner of your screen, on a schedule you choose (every 15 min to 4 hours)
- 🧠 **Learning packs:**
  - 🌍 **Languages:** learn English, Arabic, Spanish, German, French or Turkish, with each word shown in *all* the languages you already know
  - 💻 **Programming tips:** JavaScript, Git, HTML/CSS, Python, VS Code
  - 📈 **Marketing tips:** local SEO, conversion, ads, key metrics
  - 🩺 **Medical terms:** terms, prefixes and abbreviations for students
- 🎯 **Smart mode (optional):** matches cards to what you're doing. In VS Code you get programming tips, in Canva marketing tips, in Complete Anatomy medical terms.
- 🔊 **Hear words** spoken with your computer's built-in voices
- ↔️ **Right-to-left support** for Arabic, with romanization (*marḥaban*) for beginners
- ✅ **Remembers what you've learned** and shows you new cards first
- ⏸️ **Pause for an hour** from the tray menu when you need to focus
- 🌙 Light and dark mode

## 🔒 Privacy

- No account, no internet connection needed, no tracking, no ads.
- Your settings and progress are saved only on your computer.
- **Smart mode is off by default.** When you turn it on, Kalima checks only the *name* of the app in front (for example "Code") when it's time for a card. It never reads your screen, window titles, web pages or what you type, and it never sends anything anywhere. You can read exactly how in [`src/active-app.js`](src/active-app.js).

## ⬇️ Download

Go to [**Releases**](../../releases) and download:

- **Mac:** `Kalima-…-mac-universal.dmg`. Open it and drag Kalima into Applications.
- **Windows:** `Kalima-…-win-….exe`. Double-click to install.

**First time opening it?** Kalima is free and not yet signed with a paid Apple/Microsoft certificate, so your computer will warn you once:

- **Mac:** right-click Kalima in Applications → **Open** → **Open**. If macOS still refuses, go to **System Settings → Privacy & Security** and click **Open Anyway**.
- **Windows:** if you see "Windows protected your PC", click **More info** → **Run anyway**.

Kalima then appears in your **menu bar** (Mac, top of the screen) or **system tray** (Windows, next to the clock). Click the icon for options.

## 🤝 Contribute

You don't need to be a programmer. Packs are plain text files in [`packs/`](packs/):

- Add words or tips to an existing pack
- Add a new language to the Languages pack
- Create a whole new pack: history, chemistry, law, design, cooking…
- Teach smart mode a new app in [`rules.json`](rules.json)
- Check and correct content as a native speaker or expert

See [CONTRIBUTING.md](CONTRIBUTING.md) for step-by-step instructions.

## 🛠️ For developers

```bash
npm install
npm start          # run Kalima from source
npm test           # check the packs and the logic
npm run dist:mac   # build a .dmg (on a Mac)
npm run dist:win   # build an .exe (on Windows)
```

Built with [Electron](https://www.electronjs.org/). Installers are built automatically by GitHub Actions (see `.github/workflows/build.yml`).

There's also a simple browser version in [`web/`](web/). Open `web/index.html` to try the word lists without installing anything.

## 📄 License

[MIT](LICENSE). Free to use, change and share.

Made in Abu Dhabi 🇦🇪 by [Abdelrahman Safaaeldin](https://github.com/drasd-personal) · Drasd
