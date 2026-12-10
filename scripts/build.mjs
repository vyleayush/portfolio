import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const projects = JSON.parse(fs.readFileSync(path.join(root, 'src', 'data', 'projects.json'), 'utf8'));

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

// 1. Copy pinned GSAP and Lenis bundles into assets/vendor/
const vendorDir = path.join(root, 'assets', 'vendor');
fs.mkdirSync(vendorDir, { recursive: true });
fs.copyFileSync(path.join(root, 'node_modules', 'gsap', 'dist', 'gsap.min.js'), path.join(vendorDir, 'gsap.min.js'));
fs.copyFileSync(path.join(root, 'node_modules', 'gsap', 'dist', 'ScrollTrigger.min.js'), path.join(vendorDir, 'ScrollTrigger.min.js'));
fs.copyFileSync(path.join(root, 'node_modules', 'lenis', 'dist', 'lenis.min.js'), path.join(vendorDir, 'lenis.min.js'));

// 2. Write assets/projects-data.js from src/data/projects.json
fs.writeFileSync(
  path.join(root, 'assets', 'projects-data.js'),
  `window.__PROJECTS__ = ${JSON.stringify(projects, null, 2)};\n`,
  'utf8'
);

// 3. Render static HTML portfolio cards inside index.html
const cardsHtml = projects.map((item) => {
  if (item.category === 'video' && item.liveUrl) {
    const driveIdMatch = item.liveUrl.match(/\/d\/([a-zA-Z0-9_-]+)/);
    const thumbUrl = driveIdMatch ? `https://drive.google.com/thumbnail?id=${driveIdMatch[1]}&sz=w800` : '';
    return `
        <div data-id="${item.id}" data-slug="${escapeHtml(item.slug)}" class="portfolio-card group bg-white rounded-[24px] overflow-hidden border border-ink/5 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
          <div class="relative aspect-video w-full overflow-hidden bg-ink">
            ${thumbUrl ? `<img src="${escapeHtml(thumbUrl)}" alt="${escapeHtml(item.title)} video thumbnail" loading="lazy" decoding="async" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />` : ''}
            <button type="button" onclick="this.parentElement.innerHTML='<iframe src=\\'${escapeHtml(item.liveUrl)}\\' title=\\'${escapeHtml(item.title)}\\' class=\\'w-full h-full border-0\\' allow=\\'autoplay; fullscreen\\' allowfullscreen></iframe>'" aria-label="Play ${escapeHtml(item.title)}" class="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/45 transition-colors cursor-pointer">
              <span class="w-14 h-14 rounded-full bg-white/95 text-ink flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
                <svg class="w-6 h-6 ml-0.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
              </span>
            </button>
          </div>
          <div class="p-5 flex-1 flex flex-col justify-between">
            <div>
              <div class="text-xs font-semibold text-ink/70 mb-1">${escapeHtml(item.role)} · ${escapeHtml(item.type)}</div>
              <h3 class="text-lg font-bold text-ink tracking-tight">${escapeHtml(item.title)}</h3>
            </div>
            <div class="mt-4 pt-3 border-t border-ink/10 flex items-center justify-between">
              <span class="text-xs font-bold text-ink/70">${escapeHtml(item.stack.slice(0, 2).join(' · '))}</span>
              <a href="work/${escapeHtml(item.slug)}/index.html" class="inline-flex items-center gap-1 text-xs font-bold text-ink hover:translate-x-1 transition-transform">
                View Details →
              </a>
            </div>
          </div>
        </div>`;
  }
  return `
        <a href="work/${escapeHtml(item.slug)}/index.html" data-id="${item.id}" data-slug="${escapeHtml(item.slug)}" class="portfolio-card group bg-white rounded-[24px] overflow-hidden border border-ink/5 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink">
          ${item.cover ? `
            <div class="relative aspect-[16/10] w-full overflow-hidden bg-sage-deep">
              <img src="${escapeHtml(item.cover)}" alt="${escapeHtml(item.title)} interface preview" width="960" height="600" loading="lazy" decoding="async" class="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
            </div>
          ` : `
            <div class="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br ${escapeHtml(item.accent)} p-6 flex flex-col justify-between text-white">
              <span class="text-[11px] font-mono uppercase tracking-widest text-white/75">${escapeHtml(item.type)}</span>
              <p class="text-sm text-white/90 max-w-xs">${escapeHtml(item.desc)}</p>
            </div>
          `}
          <div class="p-6 flex-1 flex flex-col justify-between">
            <div>
              <div class="text-xs font-semibold text-ink/70 mb-1">${escapeHtml(item.role)} · ${escapeHtml(item.type)}</div>
              <h3 class="text-xl font-bold text-ink tracking-tight group-hover:text-sage-dark transition-colors">${escapeHtml(item.title)}</h3>
              <p class="mt-2 text-sm text-ink/75 line-clamp-2">${escapeHtml(item.desc)}</p>
            </div>
            <div class="mt-5 pt-4 border-t border-ink/10 flex items-center justify-between">
              <span class="text-xs font-bold text-ink/70">${escapeHtml(item.stack.slice(0, 2).join(' · '))}</span>
              <span class="inline-flex items-center gap-1 text-xs font-bold text-ink group-hover:translate-x-1 transition-transform">
                View Details →
              </span>
            </div>
          </div>
        </a>`;
}).join('\n');

const indexPath = path.join(root, 'index.html');
let indexHtml = fs.readFileSync(indexPath, 'utf8');
const startMarker = '<!-- STATIC_PORTFOLIO_START -->';
const endMarker = '<!-- STATIC_PORTFOLIO_END -->';
const startIdx = indexHtml.indexOf(startMarker);
const endIdx = indexHtml.indexOf(endMarker);
if (startIdx === -1 || endIdx === -1) {
  throw new Error('Missing STATIC_PORTFOLIO_START / STATIC_PORTFOLIO_END markers in index.html');
}
indexHtml =
  indexHtml.slice(0, startIdx + startMarker.length) +
  '\n' +
  cardsHtml +
  '\n        ' +
  indexHtml.slice(endIdx);
fs.writeFileSync(indexPath, indexHtml, 'utf8');

// 4. Generate static shareable /work/<slug>/index.html pages
const faviconHref = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 36 36' fill='none'%3E%3Crect width='36' height='36' rx='10' fill='%231F2A24'/%3E%3Cpath d='M18 5L27 10.5V21.5L18 31L9 21.5V10.5L18 5Z' stroke='%23FFFFFF' stroke-width='2.4' stroke-linejoin='round'/%3E%3Cpath d='M13.5 14.5L18 19L22.5 14.5' stroke='%23FFFFFF' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3Ccircle cx='18' cy='10.5' r='2' fill='%23DDF247'/%3E%3C/svg%3E";

for (let idx = 0; idx < projects.length; idx++) {
  const project = projects[idx];
  const prevProject = projects[(idx - 1 + projects.length) % projects.length];
  const nextProject = projects[(idx + 1) % projects.length];
  const pageDir = path.join(root, 'work', project.slug);
  fs.mkdirSync(pageDir, { recursive: true });
  const coverSrc = project.cover ? `../../${project.cover}` : '';
  const ogImg = project.cover ? `../../${project.cover}` : '../../images/subject-still.webp';

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(project.title)} — Ayush Tiwari</title>
  <meta name="description" content="${escapeHtml(project.desc)}" />
  <meta property="og:type" content="article" />
  <meta property="og:title" content="${escapeHtml(project.title)} — Ayush Tiwari" />
  <meta property="og:description" content="${escapeHtml(project.desc)}" />
  <meta property="og:image" content="${escapeHtml(ogImg)}" />
  <link rel="icon" type="image/svg+xml" href="${faviconHref}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="../../assets/styles.css" />
  <script defer src="../../assets/main.js"></script>
</head>
<body class="bg-canvas text-ink selection:bg-limevolt selection:text-ink">
  <header class="sticky top-0 z-30 bg-canvas/95 backdrop-blur-md border-b border-ink/5">
    <div class="max-w-5xl mx-auto px-5 sm:px-10 py-4 flex items-center justify-between">
      <a href="../../index.html#work" class="inline-flex items-center gap-2 min-h-[44px] px-2 text-sm font-bold text-ink hover:text-sage-dark transition-colors">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M19 12H5m7-7-7 7 7 7"/></svg>
        Back to Work
      </a>
      <div class="flex items-center gap-2">
        <button id="static-share-btn" type="button" class="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-white border border-ink/10 hover:bg-ink hover:text-white text-ink text-xs font-bold transition-colors">
          Share Link
        </button>
        ${project.liveUrl ? `
        <a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-ink text-white hover:bg-limevolt hover:text-ink text-xs font-bold transition-colors">
          Visit Live Site
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M7 17 17 7M7 7h10v10"/></svg>
        </a>` : ''}
      </div>
    </div>
  </header>

  <main>
    <div class="max-w-5xl mx-auto px-5 sm:px-10 pt-8 pb-6">
      <div class="pb-6 border-b border-ink/10">
        <h1 class="font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink leading-[1.08]">${escapeHtml(project.title)}</h1>
        <p class="mt-2 text-xs sm:text-sm font-semibold text-ink/70">${escapeHtml(project.role)} · ${escapeHtml(project.type)}</p>
      </div>
    </div>

    ${project.liveUrl ? `
    <div class="max-w-5xl mx-auto px-5 sm:px-10 pb-10">
      <div class="rounded-2xl bg-white p-3 sm:p-4 shadow-sm border border-ink/10">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3 px-1">
          <div class="flex items-center gap-3 min-w-0 flex-1">
            <div class="flex gap-1.5 shrink-0" aria-hidden="true">
              <span class="w-2.5 h-2.5 rounded-full bg-ink/15"></span>
              <span class="w-2.5 h-2.5 rounded-full bg-ink/15"></span>
              <span class="w-2.5 h-2.5 rounded-full bg-ink/15"></span>
            </div>
            <div class="flex-1 px-3 py-1.5 rounded-lg bg-canvas text-xs font-mono text-ink/70 truncate">${escapeHtml(project.liveUrl)}</div>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <button id="static-load-iframe-btn" type="button" data-live-url="${escapeHtml(project.liveUrl)}" aria-pressed="false" class="min-h-[36px] px-3.5 py-1.5 rounded-full bg-limevolt hover:bg-limevolt-hover text-ink text-xs font-bold transition-colors">
              Load Live Preview
            </button>
            <a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="min-h-[36px] inline-flex items-center px-3.5 py-1.5 rounded-full bg-canvas hover:bg-ink hover:text-white text-ink text-xs font-bold transition-colors">
              Open ↗
            </a>
          </div>
        </div>
        <div class="relative rounded-xl overflow-hidden bg-canvas border border-ink/10">
          ${coverSrc ? `<img id="static-preview-img" src="${escapeHtml(coverSrc)}" alt="${escapeHtml(project.title)} screenshot" width="960" height="600" class="w-full h-auto max-h-[540px] object-cover object-top block" />` : ''}
          <iframe id="static-project-iframe" src="about:blank" title="${escapeHtml(project.title)} live site preview" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" referrerpolicy="no-referrer" class="hidden w-full h-[480px] sm:h-[560px] border-0"></iframe>
        </div>
        <p class="mt-2.5 px-1 text-xs text-ink/65">
          Screenshot shown by default. Click "Load Live Preview" for interactive preview, or "Open ↗" if a site blocks embedding.
        </p>
      </div>
    </div>` : `
    <div class="max-w-5xl mx-auto px-5 sm:px-10 pb-6">
      <div class="rounded-2xl bg-white px-5 py-4 border border-ink/10 text-sm text-ink/70">
        Desktop / local utility — no live browser deployment for this project.
      </div>
    </div>`}

    <div class="max-w-5xl mx-auto px-5 sm:px-10 py-6">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <div class="lg:col-span-7 space-y-7">
          <div>
            <h2 class="text-xs font-bold uppercase tracking-[0.2em] text-ink/60 mb-2.5">Overview</h2>
            <p class="text-base sm:text-lg text-ink/80 leading-relaxed">${escapeHtml(project.desc)}</p>
          </div>
          <div>
            <h2 class="text-xs font-bold uppercase tracking-[0.2em] text-ink/60 mb-3.5">What Was Built</h2>
            <ul class="space-y-2.5">
              ${project.highlights.map(h => `<li class="flex items-start gap-3 text-sm sm:text-base text-ink/75"><span class="mt-1.5 w-2 h-2 rounded-full bg-limevolt shrink-0"></span><span>${escapeHtml(h)}</span></li>`).join('\n              ')}
            </ul>
          </div>
        </div>
        <div class="lg:col-span-5">
          <div class="rounded-[24px] bg-white p-6 sm:p-7 shadow-sm border border-ink/5 space-y-6">
            <div>
              <h2 class="text-xs font-bold uppercase tracking-[0.2em] text-ink/60 mb-3.5">Tech Stack</h2>
              <div class="flex flex-wrap gap-2">
                ${project.stack.map(s => `<span class="px-3 py-1.5 rounded-full bg-canvas text-xs font-bold text-ink/80 border border-ink/10">${escapeHtml(s)}</span>`).join('\n                ')}
              </div>
            </div>
            ${project.liveUrl ? `
            <a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="group flex items-center justify-between p-4 rounded-2xl bg-limevolt text-ink hover:bg-ink hover:text-white transition-all duration-300">
              <span class="font-bold text-sm">Visit Live Site</span>
              <svg class="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M7 17 17 7M7 7h10v10"/></svg>
            </a>` : ''}
          </div>
        </div>
      </div>
    </div>

    <div class="max-w-5xl mx-auto px-5 sm:px-10 pb-8">
      <div class="flex items-center justify-between gap-4 pt-6 border-t border-ink/10">
        <a href="../${escapeHtml(prevProject.slug)}/index.html" class="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-white border border-ink/10 hover:bg-ink hover:text-white text-ink text-xs font-bold transition-colors">
          ← ${escapeHtml(prevProject.title)}
        </a>
        <a href="../${escapeHtml(nextProject.slug)}/index.html" class="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-white border border-ink/10 hover:bg-ink hover:text-white text-ink text-xs font-bold transition-colors">
          ${escapeHtml(nextProject.title)} →
        </a>
      </div>
    </div>

    <div class="max-w-5xl mx-auto px-5 sm:px-10 pb-16 pt-4">
      <div class="rounded-[24px] bg-sage-deep p-8 sm:p-12 text-center text-white">
        <h2 class="font-display text-2xl sm:text-3xl font-bold tracking-tight">Need something similar?</h2>
        <p class="mt-3 text-white/80 text-sm max-w-md mx-auto">I build websites, shoot videos, edit content, and fix technical SEO.</p>
        <a href="../../index.html#contact" class="inline-flex items-center gap-3 mt-6 px-6 py-3 rounded-full bg-limevolt text-ink font-bold text-sm hover:scale-105 transition-transform">
          Start a Project
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-6-6 6 6-6 6"/></svg>
        </a>
      </div>
    </div>
  </main>
</body>
</html>
`;
  fs.writeFileSync(path.join(pageDir, 'index.html'), html, 'utf8');
}

// 5. Generate robots.txt and sitemap.xml (uses verified Vercel deployment URL until custom domain is confirmed)
const siteOrigin = 'https://ayush-tiwari-flax.vercel.app';
fs.writeFileSync(
  path.join(root, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${siteOrigin}/sitemap.xml\n`,
  'utf8'
);

const urls = [
  `${siteOrigin}/`,
  ...projects.map(p => `${siteOrigin}/work/${p.slug}/`)
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>\n    <loc>${u}</loc>\n  </url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(root, 'sitemap.xml'), sitemap, 'utf8');

console.log(`Built ${projects.length} static cards, ${projects.length} /work/<slug>/ pages, vendor bundles, robots.txt, and sitemap.xml.`);
