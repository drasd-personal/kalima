# Contributing to Kalima

Thank you for helping! 🙌 Every card you add will pop up on someone's screen and teach them something.

**You can do everything below on github.com, without installing anything:** open the file, click the ✏️ pencil, make your change, then click **Commit changes… → Propose changes → Create pull request**.

Not comfortable editing files? [Open an issue](../../issues/new) and describe what you'd like to add. We'll do it for you.

## Add a tip or term (programming, marketing, medical…)

Open the pack in [`packs/`](packs/) and add an item to `items`:

```json
{ "id": "short-unique-id", "title": "The title", "body": "One or two short sentences.", "example": "optional example" }
```

- `id`: lowercase words joined with dashes, unique inside the pack
- Keep it short. A card should be readable in about 10 seconds.
- Check facts carefully. For medical content, stick to standard textbook definitions.

## Add a word to the Languages pack

In [`packs/languages.json`](packs/languages.json), add an item with every language code:

```json
{ "id": "sun", "cat": "basics", "en": "sun", "ar": ["شمس", "shams"], "es": "sol", "de": "Sonne", "fr": "soleil", "tr": "güneş" }
```

For languages that don't use Latin letters, write `["word", "romanization"]` so beginners can read it.

## Add a new language

1. In `packs/languages.json`, add it to `languages`:
   ```json
   { "code": "it", "name": "Italian", "native": "Italiano", "dir": "ltr", "voice": "it-IT" }
   ```
   Use `"dir": "rtl"` for right-to-left languages like Urdu or Persian.
2. Add your language code to as many words as you can.

## Create a new pack

Copy [`packs/programming.json`](packs/programming.json) to a new file (e.g. `packs/history.json`) and change `id`, `name`, `icon`, `description` and `items`. It appears in Kalima's settings automatically.

## Teach smart mode a new app

In [`rules.json`](rules.json), add the app's name (lowercase) to the right pack's `apps` list. Use the name as it appears in your Dock or Task Manager.

## Before you submit

If you can run code, `npm test` checks that every pack is valid. If you can't, don't worry: GitHub runs the same check automatically on your pull request.

## Rules of thumb

- Only add content you're confident is correct.
- Use clear, everyday language.
- Keep it friendly and suitable for everyone.
