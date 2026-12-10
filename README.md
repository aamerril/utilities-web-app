# Hub — Personal PWA launcher

A tiny Progressive Web App that acts as a launcher for self-contained mini-tools.
Install it to your iPhone home screen and it looks/behaves like a native app —
no App Store, no rebuilds, no provisioning profiles.

## Layout

```
pwa-hub/
├── index.html              # Launcher grid
├── styles.css              # Shared styles (tools can reuse)
├── app.js                  # Loads tools.json and renders tiles
├── manifest.webmanifest    # PWA metadata (name, icons, colors)
├── sw.js                   # Service worker (offline + cache)
├── tools.json              # Registry of tiles shown on the hub
├── about.html
├── icons/                  # Add icon-192.png, icon-512.png, icon-512-maskable.png
└── tools/
    ├── _template/          # Copy this to start a new tool
    ├── reading-drill/      # Full-screen reading practice
    ├── letters-and-numbers/ # Single-character practice for younger kids
    └── wordle-helper/      # Example tool
```

## Add a new tool (the Claude loop)

1. Ask Claude: *"Create a new tool under `tools/<name>/` that does X. It should be a single self-contained `index.html`."*
2. Add an entry to `tools.json`:
   ```json
   { "name": "...", "description": "...", "emoji": "🧠", "path": "./tools/<name>/" }
   ```
3. Commit & push. Your host redeploys. Pull-to-refresh on the phone.

### Update the reading drill

Edit `tools/reading-drill/words.json`, keeping one quoted word per line in the
JSON array with no duplicates, ignoring capitalization. The list includes
common early-reader words inspired by classic children's books. Each round
randomly samples up to 30 distinct words from the full list without replacement;
Practice again draws a fresh random sample. If the list has fewer than 30 words,
the round uses them all. Commit and push the change, then refresh the hub on the phone.

### Update letters and numbers

The Letters, Numbers & Shapes tool opens with colorful ABC, 123, and square
buttons. Pick one to practice only that topic: capital letters A-G, digits 1-9,
or five colorful shapes (square, triangle, circle, rectangle, and star).
It shows one card at a time and shuffles each round. Play again repeats the
selected topic; Choose another topic returns to the picker.
Edit `tools/letters-and-numbers/characters.json` to change the list, using one
quoted capital letter or digit per entry. Commit and push, then refresh the hub.
The tool, shapes, and character list are cached for offline practice.

### Drill controls and results

Both drills use white circular buttons at the bottom: a green check for Correct
and a red X for Incorrect. Both advance; only Correct triggers colorful confetti,
including on the final card. Back returns to the previous card. The right arrow
key acts as Correct, the left arrow goes back, and Escape exits. Buttons also
support Tab and Enter/Space. Confetti is skipped when reduced motion is enabled.

The end screen shows correct and incorrect totals, counting each card once.
Changing an answer after going back replaces that card's result. Starting a new
round resets the totals.

The drills share `tools/drill-feedback.css` and `tools/drill-feedback.js` for
controls, confetti, and results; these files are also cached for offline use.

## Run locally

Serve the folder over HTTP (service workers require it). From `pwa-hub/`:

```powershell
# Python 3
python -m http.server 8080

# or Node
npx serve .
```

Open `http://localhost:8080`.

## Deploy (pick one — all free)

### GitHub Pages
1. Push this folder to a repo (e.g. `pwa-hub` at the repo root).
2. Repo → Settings → Pages → Source: `main` branch, `/` root.
3. Visit `https://<you>.github.io/pwa-hub/`.

### Cloudflare Pages / Netlify / Vercel
- Connect the repo, set build command to *(none)*, publish directory to the folder containing `index.html`.

## Install on iPhone

1. Open the deployed URL in **Safari** (not Chrome — only Safari can install PWAs on iOS).
2. Share → **Add to Home Screen**.
3. Launch from the icon — it runs full-screen with no browser chrome.

## Icons

Drop three PNGs into `icons/`:

- `icon-192.png` (192×192)
- `icon-512.png` (512×512)
- `icon-512-maskable.png` (512×512, with ~10% safe padding)

Generate quickly: <https://realfavicongenerator.net/> or ask Claude to produce placeholder SVGs you rasterize.

## Notes / gotchas

- **iOS PWAs have limited background capability.** Fine for utilities; don't expect push reliability.
- **Storage:** use `localStorage` or `IndexedDB` per tool. iOS may evict data if the PWA is unused for weeks.
- **Updates:** the service worker uses network-first, so a refresh picks up new code. Bump `VERSION` in `sw.js` if you change the shell.
- **Cross-tool sharing:** tools can import `../../styles.css` to stay on-brand.
