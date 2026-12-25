# Xerox UAV — Official Landing Website

وب‌سایت رسمی تیم تحقیق و توسعه ربات‌های پرنده خودران **Xerox UAV** (دانشکده مهندسی برق، دانشگاه شهید بهشتی).

- **Live Site:** https://xeroxuav.github.io/xerox-uav-card/
- **Stack:** React 19 · TypeScript · Vite 7 · Responsive WebP Assets · Custom RTL Dark UI

## Project Structure

```text
xerox-uav-card/
├── src/                        # Editable React + TypeScript source (Vite root)
│   ├── index.html
│   ├── main.tsx
│   ├── App.tsx
│   ├── data/content.ts
│   ├── components/
│   ├── sections/
│   └── styles/main.css
├── public/                     # Source static WebP images & WOFF2 fonts
├── scripts/sync-pages.mjs      # Syncs built dist/ to root for branch-based GitHub Pages
├── index.html, assets/, fonts/ # Published static bundle (kept in sync via `npm run build:pages`)
└── .github/workflows/deploy.yml
```

## Development & Publishing

```bash
npm install
npm run dev          # Local dev server (serves src/)
npm run typecheck    # TypeScript check
npm run build        # Build dist/ (used by GitHub Actions)
npm run build:pages  # Build dist/ AND sync root static output for GitHub Pages
npm run preview      # Preview built dist/ locally
```
