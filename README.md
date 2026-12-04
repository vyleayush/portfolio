# Ayush Tiwari — Portfolio

Personal portfolio covering web development, video editing, videography, and technical SEO.

## Structure

- `index.html` — Main portfolio landing page and interactive project dialog
- `src/data/projects.json` — Single source of truth for portfolio projects
- `src/styles/input.css` — Design tokens and Tailwind CSS source
- `assets/main.js` — Navigation, filters, project matcher, dialog/history, cursor, and inquiry fallback
- `assets/vendor/` — Pinned `gsap`, `ScrollTrigger`, and `lenis` bundles copied at build time
- `scripts/build.mjs` — Generates static cards inside `index.html`, `/work/<slug>/index.html` routes, `robots.txt`, and `sitemap.xml`
- `images/` — Compressed WebP portrait (`subject.webp`, `subject-still.webp`) and project screenshots (`images/projects/`)
- `vercel.json` — Hosting security headers including Content Security Policy

## Commands

```bash
npm install
npm run build
```

## Notes

- Contact submissions validate locally and open a prefilled `mailto:` draft with a one-click copy fallback until a server inquiry endpoint is connected.
- Video reels and redacted SEO audit artifacts are omitted from public listings until source media and owner approval are supplied.
