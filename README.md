# Saleh's Brain — PWA

Personal hub for notes, tasks, issues, and projects. Pairs with the Apps Script backend (`SalehsBrain.gs` + `API_addon.gs`).

## Files

- `index.html` — the whole app (HTML, CSS, JS in one file)
- `manifest.webmanifest` — PWA install metadata
- `sw.js` — service worker (shell cache, installability, offline UI load)
- `icon-192.png`, `icon-512.png` — app icons

## Deploy on GitHub Pages

1. Create a new repo: `salehs-brain` (or whatever name you want)
2. Drop these five files in the repo root and push
3. Repo Settings → Pages → Source: `Deploy from a branch`, Branch: `main` / `(root)` → Save
4. Wait ~30 seconds, then visit `https://<your-username>.github.io/salehs-brain/`

## First-run setup (in the PWA)

1. Paste the Apps Script Web App URL (the one ending in `/exec`)
2. Paste the API key from Script Properties
3. Tap **Test connection** — should show ✓ with the backend version
4. Set a 4–6 digit PIN (twice)
5. Save & continue

## Install to home screen

- **S25 Ultra / Tab S10+ (Chrome / Samsung Internet)**: open the URL → menu (⋮) → Install app / Add to home screen
- **Desktop (Chrome / Edge)**: install icon appears in the address bar

After install, the app launches in standalone mode (no browser chrome). PIN locks immediately when you switch away from the app.

## What's in v0.1

- First-run setup with connection test
- PIN lock with on-screen keypad and auto-lock after 5 min idle / on backgrounding
- **Today** — open due/overdue tasks, recent notes, open high-severity issues, all grouped by category
- **Projects** — list grouped by category, plus quick-create
- **Tasks** — list with subtask indentation, status changes, add subtask, delete with cascade/detach prompt
- **Settings** — change PIN, update API URL/key, clear local data

## Coming next

- Notes tab (text + handwritten — wires up the existing handwriting prototype)
- Issues tab
- Search across text + OCR'd handwritten content
- IndexedDB cache + offline write queue
- Calendar sync + Telegram digests (server-side cron in Apps Script)
- Cloud Vision "Convert to text" for handwritten notes

## Local development

Service workers don't run on `file://`. To test locally:

```bash
cd salehs-brain
python3 -m http.server 8000
# then open http://localhost:8000
```

Or use any other static server (`npx serve`, `caddy file-server`, etc.).
