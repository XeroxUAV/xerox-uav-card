# Xerox UAV — Official Landing Website

وب‌سایت رسمی تیم تحقیق و توسعه ربات‌های پرنده خودران **Xerox UAV** (دانشکده مهندسی برق، دانشگاه شهید بهشتی).

- **Live Site:** https://xeroxuav.github.io/xerox-uav-card/
- **Stack:** React 19 · TypeScript · Vite 7 · Responsive WebP Assets · Custom RTL Dark UI

## Project Structure

```text
xerox-uav-card/
├── index.html                  # HTML entry, SEO/OG metadata, JSON-LD & preloads
├── public/
│   ├── .nojekyll
│   ├── assets/                 # Responsive WebP photos, logos, favicon & OG image
│   └── fonts/                  # Self-hosted Vazirmatn, Montserrat & Space Mono WOFF2
├── licenses/                   # Font OFL licenses
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── data/content.ts         # Structured site copy, links, capabilities & gallery data
│   ├── components/             # Header, Footer, ResponsiveImage, Lightbox, TechnicalGraphics
│   ├── sections/               # Hero, About, Capabilities, Applications, Showcase, Achievements, Team, Collaboration
│   └── styles/main.css         # Complete RTL-first responsive design system
└── .github/workflows/deploy.yml
```

## Development

```bash
npm install
npm run dev       # Start local dev server
npm run typecheck # Run TypeScript check
npm run build     # Typecheck + production build into dist/
npm run preview   # Preview built dist/ locally
```

## GitHub Pages Deployment

این مخزن از طریق GitHub Actions (`.github/workflows/deploy.yml`) به‌صورت خودکار پس از هر پوش روی `master` بیلد و روی GitHub Pages منتشر می‌شود.
برای جلوگیری از تداخل دیپلوی برنچ و Actions، در مسیر **Settings → Pages → Build and deployment → Source** گزینه **GitHub Actions** را فعال کنید.
