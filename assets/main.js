document.addEventListener('DOMContentLoaded', () => {
  // Standalone static project page opt-in iframe toggle & share button (no inline scripts needed)
  const staticLoadBtn = document.getElementById('static-load-iframe-btn');
  const staticShareBtn = document.getElementById('static-share-btn');
  if (staticLoadBtn || staticShareBtn) {
    if (staticLoadBtn) {
      const staticImg = document.getElementById('static-preview-img');
      const staticIframe = document.getElementById('static-project-iframe');
      staticLoadBtn.addEventListener('click', () => {
        if (!staticIframe) return;
        const showingIframe = !staticIframe.classList.contains('hidden');
        if (showingIframe) {
          staticIframe.classList.add('hidden');
          staticIframe.src = 'about:blank';
          if (staticImg) staticImg.classList.remove('hidden');
          staticLoadBtn.textContent = 'Load Live Preview';
          staticLoadBtn.setAttribute('aria-pressed', 'false');
        } else {
          const liveUrl = staticLoadBtn.getAttribute('data-live-url');
          if (!liveUrl) return;
          if (staticImg) staticImg.classList.add('hidden');
          staticIframe.src = liveUrl;
          staticIframe.classList.remove('hidden');
          staticLoadBtn.textContent = 'Show Screenshot';
          staticLoadBtn.setAttribute('aria-pressed', 'true');
        }
      });
    }
    if (staticShareBtn) {
      staticShareBtn.addEventListener('click', async () => {
        const shareUrl = window.location.href;
        if (navigator.share) {
          try {
            await navigator.share({ title: document.title, url: shareUrl });
            return;
          } catch (err) {
            if (err && err.name === 'AbortError') return;
          }
        }
        try {
          await navigator.clipboard.writeText(shareUrl);
          staticShareBtn.textContent = 'Link Copied';
          setTimeout(() => { staticShareBtn.textContent = 'Share Link'; }, 2400);
        } catch (_) {
          staticShareBtn.textContent = 'Copy URL from bar';
        }
      });
    }
    return;
  }

  const hasGsap = typeof window.gsap !== 'undefined';
  const hasScrollTrigger = hasGsap && typeof window.ScrollTrigger !== 'undefined';
  const motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  let prefersReducedMotion = Boolean(motionQuery && motionQuery.matches);

  // =========================================================
  // WEBSITE LOADER ANIMATION (voldogfood-style reveal)
  // =========================================================
  const siteLoader = document.getElementById('site-loader');
  const loaderCard = document.getElementById('loader-card');
  const loaderText = document.getElementById('loader-text');
  const heroCardEl = document.getElementById('hero-card');

  if (siteLoader) {
    if (prefersReducedMotion || !hasGsap || !loaderCard || !loaderText || !heroCardEl) {
      siteLoader.style.display = 'none';
    } else {
      document.body.style.overflow = 'hidden';
      const heroRect = heroCardEl.getBoundingClientRect();
      const targetRadius = window.innerWidth >= 640 ? '38px' : '28px';
      const doodlePaths = siteLoader.querySelectorAll('.loader-doodle-path');
      const doodles = siteLoader.querySelectorAll('.loader-doodle');
      const loaderWave = document.getElementById('loader-wave');

      if (loaderWave) {
        window.gsap.to(loaderWave, {
          xPercent: -50,
          duration: 3.2,
          repeat: -1,
          ease: 'none'
        });
      }

      doodlePaths.forEach((path) => {
        if (typeof path.getTotalLength === 'function') {
          const len = path.getTotalLength();
          window.gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        }
      });

      const loaderTl = window.gsap.timeline({
        onComplete: () => {
          siteLoader.style.display = 'none';
          document.body.style.overflow = '';
        }
      });

      loaderTl
        .fromTo(
          loaderCard,
          { scale: 0.78, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.1, ease: 'power2.out' }
        )
        .to(doodlePaths, {
          strokeDashoffset: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: 'power2.out'
        }, '-=0.75')
        .fromTo(
          loaderText,
          { y: '115%', opacity: 0 },
          { y: '0%', opacity: 1, duration: 0.65, ease: 'power3.out' },
          '-=0.35'
        )
        .to(loaderText, {
          y: '115%',
          duration: 0.65,
          delay: 0.45,
          ease: 'power2.inOut'
        })
        .to(doodles, {
          opacity: 0,
          scale: 0.9,
          duration: 0.45,
          ease: 'power2.in'
        }, '-=0.45')
        .to(loaderCard, {
          width: heroRect.width,
          height: heroRect.height,
          borderRadius: targetRadius,
          duration: 1.15,
          ease: 'power3.inOut'
        }, '-=0.1')
        .to(siteLoader, {
          opacity: 0,
          duration: 0.55,
          ease: 'power2.out'
        });
    }
  }

  if (motionQuery && typeof motionQuery.addEventListener === 'function') {
    motionQuery.addEventListener('change', (e) => {
      prefersReducedMotion = e.matches;
      if (prefersReducedMotion && lenis) {
        lenis.destroy();
        lenis = null;
      }
    });
  }

  if (hasScrollTrigger) {
    try {
      gsap.registerPlugin(ScrollTrigger);
    } catch (err) {
      console.warn('ScrollTrigger registration failed:', err);
    }
  }

  /* -------------------------------------------------------
     1. PORTFOLIO DATA & RENDERING
  -------------------------------------------------------- */
  const projects = Array.isArray(window.__PROJECTS__) ? window.__PROJECTS__ : [];

  const emptyStates = {
    web: 'Coming Soon — New Web & Apps projects are on the way.',
    video: 'Video editing and shoot reels are being prepared for publication. Use the contact form below to request private links to recent work.',
    seo: 'Redacted technical SEO audit case studies are shared on request. Use the contact form below to ask about recent audit work.'
  };

  const portfolioGrid = document.getElementById('portfolio-grid');
  const portfolioStatus = document.getElementById('portfolio-status');

  function getDriveFileId(url) {
    if (!url) return null;
    const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
    return match ? match[1] : null;
  }

  function openFullscreenVideo(title, videoSrc, isLocal) {
    let modal = document.getElementById('video-fullscreen-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'video-fullscreen-modal';
      modal.className = 'fixed inset-0 z-[120] bg-black/95 flex flex-col items-center justify-center p-4 sm:p-8';
      modal.innerHTML = `
        <div class="w-full max-w-6xl flex items-center justify-between mb-3 text-white">
          <h3 id="video-modal-title" class="text-base sm:text-lg font-bold truncate pr-4"></h3>
          <button type="button" id="video-modal-close" class="px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-bold transition-colors">
            Close ✕
          </button>
        </div>
        <div id="video-modal-stage" class="w-full max-w-6xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10 flex items-center justify-center">
          <video id="video-modal-player" class="hidden w-full h-full object-contain" controls playsinline></video>
          <iframe id="video-modal-iframe" class="hidden w-full h-full" src="" allow="autoplay; fullscreen" allowfullscreen></iframe>
        </div>
      `;
      document.body.appendChild(modal);

      const closeModal = () => {
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        }
        modal.classList.add('hidden');
        const player = document.getElementById('video-modal-player');
        if (player) {
          player.pause();
          player.removeAttribute('src');
          player.load();
        }
        const iframe = document.getElementById('video-modal-iframe');
        if (iframe) iframe.src = '';
      };

      document.getElementById('video-modal-close').addEventListener('click', closeModal);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
      });
    }

    document.getElementById('video-modal-title').textContent = title || 'Video Player';
    const player = document.getElementById('video-modal-player');
    const iframe = document.getElementById('video-modal-iframe');

    if (isLocal) {
      iframe.classList.add('hidden');
      iframe.src = '';
      player.classList.remove('hidden');
      player.src = videoSrc;
      player.play().catch(() => {});
    } else {
      player.classList.add('hidden');
      player.pause();
      iframe.classList.remove('hidden');
      iframe.src = videoSrc;
    }

    modal.classList.remove('hidden');

    if (modal.requestFullscreen) {
      modal.requestFullscreen().catch(() => {});
    }
  }

  function bindCardClickHandlers() {
    document.querySelectorAll('.portfolio-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        const id = Number(card.getAttribute('data-id'));
        const project = projects.find(p => p.id === id);
        if (!project) return;
        if (project.category === 'video' && project.liveUrl) {
          const isLocal = project.liveUrl.endsWith('.mp4');
          const driveId = !isLocal ? getDriveFileId(project.liveUrl) : null;
          if (isLocal) {
            openFullscreenVideo(project.title, project.liveUrl, true);
          } else if (driveId) {
            openFullscreenVideo(project.title, `https://drive.google.com/file/d/${driveId}/preview`, false);
          } else {
            openProjectPage(project);
          }
        } else {
          openProjectPage(project);
        }
      });
    });
  }

  function renderPortfolio(filter = 'all') {
    if (!portfolioGrid) return;
    // Web & Apps temporarily hidden (Coming Soon)
    const filtered = filter === 'web'
      ? []
      : (filter === 'all'
        ? projects.filter(p => p.category !== 'web')
        : projects.filter(p => p.category === filter));
    if (portfolioStatus) {
      portfolioStatus.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? 'project' : 'projects'}.`;
    }

    if (filtered.length === 0) {
      const msg = emptyStates[filter] || 'No published projects in this category yet.';
      portfolioGrid.innerHTML = `
        <div class="col-span-full w-full justify-self-center rounded-[24px] bg-white p-12 sm:p-16 border border-ink/10 text-center max-w-2xl mx-auto flex flex-col items-center justify-center">
          <h3 class="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-ink uppercase">COMING SOON</h3>
          <p class="mt-4 text-sm sm:text-base font-medium text-ink/70">${msg}</p>
          <a href="#contact" class="inline-flex items-center gap-2 mt-6 px-6 py-3 rounded-full bg-limevolt hover:bg-limevolt-hover text-ink text-xs font-bold">
            Get in touch →
          </a>
        </div>
      `;
      return;
    }

    portfolioGrid.innerHTML = filtered.map((item) => {
      const isLocalVideo = item.category === 'video' && item.liveUrl && item.liveUrl.endsWith('.mp4');
      const driveId = item.category === 'video' && !isLocalVideo ? getDriveFileId(item.liveUrl) : null;
      const thumbSrc = item.cover || (driveId ? `https://drive.google.com/thumbnail?id=${driveId}&sz=w1000` : '');
      const isVideoPlayer = isLocalVideo || (item.category === 'video' && driveId);
      return `
      <a href="${isVideoPlayer ? item.liveUrl : `work/${item.slug}/index.html`}" data-id="${item.id}" data-slug="${item.slug}" class="portfolio-card group bg-white rounded-[24px] overflow-hidden border border-ink/5 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink">
        ${isLocalVideo ? `
          <div class="relative aspect-[16/10] w-full overflow-hidden bg-sage-deep">
            <video src="${item.liveUrl}#t=0.5" preload="metadata" muted playsinline class="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"></video>
            <div class="absolute inset-0 bg-black/25 group-hover:bg-black/15 transition-colors flex items-center justify-center">
              <span class="w-14 h-14 rounded-full bg-limevolt text-ink flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <svg class="w-6 h-6 ml-0.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
              </span>
            </div>
          </div>
        ` : thumbSrc ? `
          <div class="relative aspect-[16/10] w-full overflow-hidden bg-sage-deep">
            <img src="${thumbSrc}" alt="${item.title} preview" width="960" height="600" loading="lazy" decoding="async" class="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]" />
            ${isVideoPlayer ? `
              <div class="absolute inset-0 bg-black/25 group-hover:bg-black/15 transition-colors flex items-center justify-center">
                <span class="w-14 h-14 rounded-full bg-limevolt text-ink flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <svg class="w-6 h-6 ml-0.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
                </span>
              </div>
            ` : ''}
          </div>
        ` : `
          <div class="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br ${item.accent} p-6 flex flex-col justify-between text-white">
            <span class="text-[11px] font-mono uppercase tracking-widest text-white/75">${item.type}</span>
            <p class="text-sm text-white/90 max-w-xs">${item.desc}</p>
          </div>
        `}
        <div class="p-6 flex-1 flex flex-col justify-between">
          <div>
            <div class="text-xs font-semibold text-ink/70 mb-1">${item.role} · ${item.type}</div>
            <h3 class="text-xl font-bold text-ink tracking-tight group-hover:text-sage-dark transition-colors">${item.title}</h3>
            <p class="mt-2 text-sm text-ink/75 line-clamp-2">${item.desc}</p>
          </div>
          <div class="mt-5 pt-4 border-t border-ink/10 flex items-center justify-between">
            <span class="text-xs font-bold text-ink/70">${item.stack.slice(0, 2).join(' · ')}</span>
            <span class="inline-flex items-center gap-1 text-xs font-bold text-ink group-hover:translate-x-1 transition-transform">
              ${isVideoPlayer ? 'Play Fullscreen ▶' : 'View Details →'}
            </span>
          </div>
        </div>
      </a>
    `;
    }).join('');

    bindCardClickHandlers();
  }

  // Render default active category on load
  renderPortfolio('web');

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetFilter = btn.getAttribute('data-filter');
      document.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.remove('active', 'bg-ink', 'text-white');
        b.classList.add('text-ink/75');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active', 'bg-ink', 'text-white');
      btn.classList.remove('text-ink/75');
      btn.setAttribute('aria-pressed', 'true');

      const animateIn = () => {
        renderPortfolio(targetFilter);
        if (hasGsap && !prefersReducedMotion && document.querySelector('.portfolio-card')) {
          gsap.fromTo('.portfolio-card',
            { opacity: 0, y: 24, scale: 0.97 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.7,
              stagger: 0.06,
              ease: 'power4.out',
              clearProps: 'transform,opacity'
            }
          );
        }
        if (hasScrollTrigger) ScrollTrigger.refresh();
      };

      const existingCards = document.querySelectorAll('.portfolio-card');
      if (hasGsap && !prefersReducedMotion && existingCards.length) {
        gsap.killTweensOf(existingCards);
        gsap.to(existingCards, {
          opacity: 0,
          y: 10,
          duration: 0.18,
          ease: 'power2.in',
          onComplete: animateIn
        });
      } else {
        animateIn();
      }
    });
  });

  /* -------------------------------------------------------
     2. LENIS WEIGHTED SMOOTH SCROLL (Guarded)
  -------------------------------------------------------- */
  let lenis = null;
  if (typeof window.Lenis !== 'undefined' && !prefersReducedMotion) {
    try {
      lenis = new Lenis({
        duration: 1.25,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.4,
      });

      if (hasScrollTrigger) {
        lenis.on('scroll', ScrollTrigger.update);
      }
      // Heavy resistance on the first 1-2 scrolls from the landing page, then normal smooth scroll
      lenis.on('scroll', ({ scroll }) => {
        const inHeroZone = scroll < window.innerHeight * 1.1;
        lenis.options.wheelMultiplier = inHeroZone ? 0.55 : 0.95;
        lenis.options.duration = inHeroZone ? 1.95 : 1.25;
      });
      if (hasGsap) {
        gsap.ticker.add((time) => {
          if (lenis) lenis.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);
      } else {
        function rafLenis(time) {
          if (lenis) {
            lenis.raf(time);
            requestAnimationFrame(rafLenis);
          }
        }
        requestAnimationFrame(rafLenis);
      }
    } catch (err) {
      console.warn('Lenis fallback to native smooth scroll:', err);
      lenis = null;
    }
  }

  /* -------------------------------------------------------
     3. HERO ENTRANCE & VOLDOG-INSPIRED SCROLL CHOREOGRAPHY
  -------------------------------------------------------- */
  const heroCard = document.getElementById('hero-card');
  const nav = document.getElementById('main-nav');
  const navLinks = document.querySelectorAll('.nav-link');
  const navIcon = document.getElementById('nav-logo-icon');
  const navText = document.getElementById('nav-logo-text');

  function setNavScrolled(scrolled) {
    if (!nav) return;
    nav.classList.toggle('nav-scrolled', scrolled);
    navLinks.forEach(l => {
      l.classList.toggle('text-white', !scrolled);
      l.classList.toggle('text-ink', scrolled);
    });
    if (navIcon) {
      navIcon.classList.toggle('opacity-0', scrolled);
      navIcon.classList.toggle('-translate-y-2', scrolled);
      navIcon.classList.toggle('pointer-events-none', scrolled);
    }
    if (navText) {
      navText.classList.toggle('opacity-0', !scrolled);
      navText.classList.toggle('translate-y-2', !scrolled);
      navText.classList.toggle('pointer-events-none', !scrolled);
    }
  }

  function updateNavOnScroll() {
    const heroEl = document.getElementById('hero-wrapper');
    if (!heroEl) return;
    const rect = heroEl.getBoundingClientRect();
    setNavScrolled(rect.bottom <= window.innerHeight * 0.25);
  }
  window.addEventListener('scroll', updateNavOnScroll, { passive: true });
  updateNavOnScroll();

  function initMotionArchitecture() {
    if (!hasGsap) return;
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Initial hero entrance (non-blocking, smooth expo/quart)
      gsap.from('#hero-big-text', { y: 36, opacity: 0, duration: 0.95, ease: 'power4.out', clearProps: 'transform,opacity' });
      gsap.from('#hero-subject-wrap', { y: 42, opacity: 0, duration: 1.05, ease: 'power4.out', delay: 0.08, clearProps: 'transform,opacity' });

      if (!hasScrollTrigger) return;
      ScrollTrigger.defaults({ fastScrollEnd: true });

      // A. Hero scroll-linked heavy pin + scale-down + layered parallax
      gsap.to('#hero-card', {
        scale: 0.80,
        borderRadius: '54px',
        y: -36,
        ease: 'power2.inOut',
        scrollTrigger: {
          trigger: '#hero-wrapper',
          start: 'top top',
          end: '+=85%',
          pin: true,
          pinSpacing: true,
          scrub: 2.4
        }
      });

      gsap.to('#hero-big-text', {
        y: 78,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero-wrapper',
          start: 'top top',
          end: '+=85%',
          scrub: 2.4
        }
      });

      gsap.to('#hero-subject-wrap', {
        y: -24,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero-wrapper',
          start: 'top top',
          end: '+=85%',
          scrub: 2.4
        }
      });

      if (document.getElementById('hero-doodle')) {
        gsap.to('#hero-doodle', {
          y: -42,
          rotation: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero-wrapper',
            start: 'top top',
            end: '+=85%',
            scrub: 2.4
          }
        });
      }

      // B. Active section underline tracking in navbar
      ['work', 'services', 'about', 'contact'].forEach(secId => {
        const secEl = document.getElementById(secId);
        const linkEl = document.querySelector(`#nav-links-left a[href="#${secId}"]`);
        if (!secEl || !linkEl) return;
        ScrollTrigger.create({
          trigger: secEl,
          start: 'top 50%',
          end: 'bottom 50%',
          onToggle: (self) => linkEl.classList.toggle('is-active', self.isActive)
        });
      });

      // C. Continuous interconnected section expand (enter) & gentle contract (exit)
      const flowSections = ['#work', '#services', '#about', '#matcher', '#faq'];
      flowSections.forEach(selector => {
        const el = document.querySelector(selector);
        if (!el) return;
        gsap.fromTo(el,
          { scale: 0.91, y: 42, opacity: 0.85 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 95%',
              end: 'top 35%',
              scrub: selector === '#work' ? 1.8 : 1.1
            }
          }
        );

        gsap.fromTo(el,
          { scale: 1, y: 0 },
          {
            scale: 0.94,
            y: -22,
            ease: 'none',
            immediateRender: false,
            scrollTrigger: {
              trigger: el,
              start: 'bottom 55%',
              end: 'bottom top',
              scrub: 1.1
            }
          }
        );
      });

      // Contact card scroll-linked expansion
      const contactCardEl = document.getElementById('contact-card');
      if (contactCardEl) {
        gsap.fromTo(contactCardEl,
          { scale: 0.90, y: 40, borderRadius: '54px' },
          {
            scale: 1,
            y: 0,
            borderRadius: window.innerWidth >= 640 ? '42px' : '32px',
            ease: 'none',
            scrollTrigger: {
              trigger: contactCardEl,
              start: 'top 95%',
              end: 'top 38%',
              scrub: 1.1
            }
          }
        );

        gsap.from('#contact-form > *', {
          y: 22,
          opacity: 0,
          duration: 0.85,
          stagger: 0.07,
          ease: 'power4.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#contact-form',
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        });
      }

      // D. Masked typography reveals for section headings
      document.querySelectorAll('.section-heading').forEach(heading => {
        gsap.fromTo(heading,
          { clipPath: 'inset(0 0 100% 0)', y: 26, opacity: 0.2 },
          {
            clipPath: 'inset(0 0 0% 0)',
            y: 0,
            opacity: 1,
            duration: 0.95,
            ease: 'power4.out',
            clearProps: 'clipPath,transform,opacity',
            scrollTrigger: {
              trigger: heading,
              start: 'top 88%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });

      // E. Batched card reveals (Portfolio, Services, How I work)
      ['.portfolio-card', '.service-card', '.how-step-card'].forEach(selector => {
        if (!document.querySelector(selector)) return;
        ScrollTrigger.batch(selector, {
          interval: 0.08,
          batchMax: 3,
          start: 'top 88%',
          once: true,
          onEnter: (batch) => gsap.fromTo(batch,
            { y: 34, opacity: 0, scale: 0.96 },
            { y: 0, opacity: 1, scale: 1, duration: 0.9, stagger: 0.08, ease: 'power4.out', overwrite: true, clearProps: 'transform,opacity' }
          )
        });
      });
    });
  }
  initMotionArchitecture();

  /* -------------------------------------------------------
     4. HERO ROLE SWITCHER PILL (Web / Film / SEO) & DARK MODE
  -------------------------------------------------------- */
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const themeIconMoon = document.getElementById('theme-icon-moon');
  const themeIconSun = document.getElementById('theme-icon-sun');

  function applyTheme(isDark) {
    document.documentElement.classList.toggle('dark', isDark);
    if (themeToggleBtn) themeToggleBtn.setAttribute('aria-pressed', String(isDark));
    if (themeIconMoon) themeIconMoon.classList.toggle('hidden', isDark);
    if (themeIconSun) themeIconSun.classList.toggle('hidden', !isDark);
  }

  const savedTheme = localStorage.getItem('portfolio_theme');
  applyTheme(savedTheme === 'dark');

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const nextDark = !document.documentElement.classList.contains('dark');
      applyTheme(nextDark);
      localStorage.setItem('portfolio_theme', nextDark ? 'dark' : 'light');
    });
  }

  const modeConfigs = {
    web: {
      wordmark: 'AYUSH',
      intro: 'I build responsive websites, shoot and edit video, and fix technical SEO.',
      cta: 'Explore Web Work',
      href: '#work',
      gradient: 'from-[#788B66] via-[#687B57] to-[#46573B]'
    },
    video: {
      wordmark: 'FILMS',
      intro: 'Video shoots, editing, color grading, and sound design for brands and creators.',
      cta: 'See Video & Editing Services',
      href: '#services',
      gradient: 'from-[#4A252B] via-[#351B20] to-[#1F1013]'
    },
    seo: {
      wordmark: 'GROWTH',
      intro: 'Technical audits, speed improvements, schema, and clean site structure.',
      cta: 'See Technical SEO Services',
      href: '#services',
      gradient: 'from-[#1E4D5C] via-[#173B47] to-[#0F2730]'
    }
  };

  const heroBigText = document.getElementById('hero-big-text');
  const heroIntroLine = document.getElementById('hero-intro-line');
  const heroCtaLink = document.getElementById('hero-cta-link');
  const heroCtaLabel = document.getElementById('hero-cta-label');
  const allGradients = [
    'from-[#788B66]', 'via-[#687B57]', 'to-[#46573B]',
    'from-[#4A252B]', 'via-[#351B20]', 'to-[#1F1013]',
    'from-[#1E4D5C]', 'via-[#173B47]', 'to-[#0F2730]'
  ];

  function applyHeroMode(cfg, mode) {
    if (mode) {
      document.documentElement.setAttribute('data-discipline', mode);
    }
    if (heroBigText) heroBigText.textContent = cfg.wordmark;
    if (heroIntroLine) heroIntroLine.textContent = cfg.intro;
    if (heroCtaLabel) heroCtaLabel.textContent = cfg.cta;
    if (heroCtaLink) heroCtaLink.setAttribute('href', cfg.href);
    if (heroCard) {
      heroCard.classList.remove(...allGradients);
      heroCard.classList.add(...cfg.gradient.split(' '));
    }
  }

  document.documentElement.setAttribute('data-discipline', 'web');

  document.querySelectorAll('.mode-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      const mode = pill.getAttribute('data-mode');
      const cfg = modeConfigs[mode];
      if (!cfg) return;

      document.querySelectorAll('.mode-pill').forEach(p => {
        p.classList.remove('active', 'bg-limevolt', 'text-ink');
        p.classList.add('bg-transparent', 'text-ink/70');
        p.setAttribute('aria-pressed', 'false');
      });
      pill.classList.add('active', 'bg-limevolt', 'text-ink');
      pill.classList.remove('bg-transparent', 'text-ink/70');
      pill.setAttribute('aria-pressed', 'true');

      if (hasGsap && !prefersReducedMotion && heroBigText) {
        gsap.killTweensOf(heroBigText);
        gsap.to(heroBigText, {
          y: -12,
          opacity: 0,
          duration: 0.16,
          onComplete: () => {
            applyHeroMode(cfg, mode);
            gsap.fromTo(heroBigText, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.28, ease: 'power3.out' });
          }
        });
      } else {
        applyHeroMode(cfg, mode);
      }
    });
  });

  /* -------------------------------------------------------
     5. INTERACTIVE PROJECT MATCHER LOGIC
  -------------------------------------------------------- */
  const matchBtn = document.getElementById('match-submit-btn');
  const matchResetBtn = document.getElementById('match-reset-btn');
  const matchBookBtn = document.getElementById('match-book-btn');
  const matchResult = document.getElementById('match-result');
  const matchTitle = document.getElementById('match-result-title');
  const matchDesc = document.getElementById('match-result-desc');
  const matchTradeoff = document.getElementById('match-result-tradeoff');
  const matchTags = document.getElementById('match-result-tags');

  let lastMatcherSelection = null;

  function buildMatcherRecommendation(serviceVal, timelineVal, goalVal) {
    const goalAdditions = {
      conversions: {
        note: 'Prioritize clear page structure, concise offers, and friction-free inquiry actions.',
        tag: 'Inquiry Flow'
      },
      brand: {
        note: 'Focus on visual consistency, real project imagery or grading, and typography hierarchy.',
        tag: 'Visual Consistency'
      },
      traffic: {
        note: 'Prioritize crawlable page hierarchy, metadata, schema, and Core Web Vitals.',
        tag: 'Search Structure'
      }
    };

    const baseMap = {
      fullstack: {
        title: 'Website Build & Technical SEO',
        desc: 'Responsive static or web-app build with semantic HTML, metadata, and technical SEO setup.',
        tags: ['Responsive UI', 'Metadata & Schema', 'Performance Check'],
        checkboxes: ['Web Dev', 'SEO']
      },
      video: {
        title: 'Video Shoot & Post-Production',
        desc: 'On-location filming plus editing, DaVinci Resolve color grading, audio mixing, and aspect exports.',
        tags: ['Camera Shoot', 'Edit & Cut', 'Color & Audio'],
        checkboxes: ['Videography', 'Video Editing']
      },
      editing: {
        title: 'Editing Only (Existing Footage)',
        desc: 'Post-production from footage you already have: pacing cuts, audio cleanup, color grade, and titles. Share raw clip duration and delivery format first.',
        tags: ['Existing Footage', 'Color Grading', 'Audio & Titles'],
        checkboxes: ['Video Editing']
      },
      seo: {
        title: 'Technical SEO Audit & Fixes',
        desc: 'Crawl diagnostics, indexability review, page speed improvements, and heading/schema cleanup.',
        tags: ['Crawl Audit', 'Speed Fixes', 'Schema & Meta'],
        checkboxes: ['SEO']
      },
      all: {
        title: 'Website, Video & Technical SEO',
        desc: 'Coordinated website build, video production/editing, and technical SEO setup under one brief.',
        tags: ['Website', 'Video Production', 'Technical SEO'],
        checkboxes: ['Web Dev', 'Videography', 'Video Editing', 'SEO']
      }
    };

    const base = baseMap[serviceVal] || baseMap.fullstack;
    const goalInfo = goalAdditions[goalVal] || goalAdditions.conversions;

    let tradeoff = '';
    if (timelineVal === 'sprint' && (serviceVal === 'all' || (serviceVal === 'fullstack' && goalVal === 'traffic'))) {
      tradeoff = 'Timeline note: A 2–3 week sprint fits a focused landing page or Phase 1 launch; full multi-discipline builds or organic SEO traction require phased milestones beyond 3 weeks.';
    } else if (timelineVal === 'sprint' && serviceVal === 'video') {
      tradeoff = 'Timeline note: Shooting and final color/audio in 2–3 weeks requires shoot dates and location locked upfront.';
    } else if (timelineVal === 'retainer') {
      tradeoff = 'Retainer scope: Best suited to ongoing page updates, recurring edits, or iterative search audits rather than one-off launches.';
    }

    return {
      title: base.title,
      desc: `${base.desc} ${goalInfo.note}`,
      tradeoff,
      tags: [...base.tags, goalInfo.tag],
      checkboxes: base.checkboxes
    };
  }

  if (matchBtn) {
    matchBtn.addEventListener('click', () => {
      const serviceEl = document.getElementById('match-service');
      const timelineEl = document.getElementById('match-timeline');
      const goalEl = document.getElementById('match-goal');
      const rec = buildMatcherRecommendation(serviceEl.value, timelineEl.value, goalEl.value);

      matchTitle.textContent = rec.title;
      matchDesc.textContent = rec.desc;
      if (rec.tradeoff) {
        matchTradeoff.textContent = rec.tradeoff;
        matchTradeoff.classList.remove('hidden');
      } else {
        matchTradeoff.textContent = '';
        matchTradeoff.classList.add('hidden');
      }
      matchTags.innerHTML = rec.tags.map(t => `<span class="px-3 py-1 rounded-full bg-white/10 text-xs font-bold text-white/95">${t}</span>`).join('');

      lastMatcherSelection = {
        serviceLabel: serviceEl.options[serviceEl.selectedIndex].text,
        timelineLabel: timelineEl.options[timelineEl.selectedIndex].text,
        goalLabel: goalEl.options[goalEl.selectedIndex].text,
        checkboxes: rec.checkboxes
      };

      matchResult.classList.remove('hidden', 'match-result-animate');
      void matchResult.offsetWidth;
      matchResult.classList.add('match-result-animate');
      if (hasGsap && !prefersReducedMotion) {
        gsap.fromTo(matchResult, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.28, ease: 'power3.out' });
      }
      if (hasScrollTrigger) ScrollTrigger.refresh();
    });
  }

  if (matchResetBtn) {
    matchResetBtn.addEventListener('click', () => {
      ['match-service', 'match-timeline', 'match-goal'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          el.selectedIndex = 0;
          el.dispatchEvent(new Event('change'));
        }
      });
      matchResult.classList.add('hidden');
      lastMatcherSelection = null;
      if (hasScrollTrigger) ScrollTrigger.refresh();
    });
  }

  // Custom animated dropdowns for Scope Matcher
  (function initCustomSelects() {
    const selectIds = ['match-service', 'match-timeline', 'match-goal'];
    const instances = [];

    function closeAll(except) {
      instances.forEach(({ wrapper, trigger }) => {
        if (wrapper !== except) {
          wrapper.classList.remove('is-open');
          trigger.setAttribute('aria-expanded', 'false');
        }
      });
    }

    selectIds.forEach((id) => {
      const select = document.getElementById(id);
      if (!select) return;

      select.classList.add('sr-only');
      select.setAttribute('tabindex', '-1');

      const wrapper = document.createElement('div');
      wrapper.className = 'custom-select';

      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'custom-select-trigger';
      trigger.setAttribute('aria-haspopup', 'listbox');
      trigger.setAttribute('aria-expanded', 'false');

      const labelSpan = document.createElement('span');
      labelSpan.className = 'truncate';
      labelSpan.textContent = select.options[select.selectedIndex]?.text || '';

      const chevron = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      chevron.setAttribute('class', 'custom-select-chevron');
      chevron.setAttribute('fill', 'none');
      chevron.setAttribute('stroke', 'currentColor');
      chevron.setAttribute('stroke-width', '2.5');
      chevron.setAttribute('viewBox', '0 0 24 24');
      chevron.setAttribute('aria-hidden', 'true');
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('stroke-linecap', 'round');
      path.setAttribute('stroke-linejoin', 'round');
      path.setAttribute('d', 'm6 9 6 6 6-6');
      chevron.appendChild(path);

      trigger.appendChild(labelSpan);
      trigger.appendChild(chevron);

      const menu = document.createElement('div');
      menu.className = 'custom-select-menu';
      menu.setAttribute('role', 'listbox');

      const optionButtons = Array.from(select.options).map((opt, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'custom-select-option' + (idx === select.selectedIndex ? ' is-selected' : '');
        btn.setAttribute('role', 'option');
        btn.setAttribute('aria-selected', idx === select.selectedIndex ? 'true' : 'false');
        btn.textContent = opt.text;

        btn.addEventListener('click', () => {
          select.selectedIndex = idx;
          select.dispatchEvent(new Event('change'));
          closeAll();
          trigger.focus();
        });

        menu.appendChild(btn);
        return btn;
      });

      select.addEventListener('change', () => {
        const idx = select.selectedIndex;
        labelSpan.textContent = select.options[idx]?.text || '';
        optionButtons.forEach((btn, i) => {
          const selected = i === idx;
          btn.classList.toggle('is-selected', selected);
          btn.setAttribute('aria-selected', selected ? 'true' : 'false');
        });
      });

      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const willOpen = !wrapper.classList.contains('is-open');
        closeAll(wrapper);
        wrapper.classList.toggle('is-open', willOpen);
        trigger.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });

      wrapper.appendChild(trigger);
      wrapper.appendChild(menu);
      select.parentNode.insertBefore(wrapper, select.nextSibling);
      instances.push({ wrapper, trigger });
    });

    document.addEventListener('click', () => closeAll());
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAll();
    });
  })();

  if (matchBookBtn) {
    matchBookBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (lastMatcherSelection) {
        const contactFormEl = document.getElementById('contact-form');
        if (contactFormEl) {
          contactFormEl.querySelectorAll('input[name="service"]').forEach(cb => {
            cb.checked = lastMatcherSelection.checkboxes.includes(cb.value);
          });
          const msgEl = document.getElementById('input-message');
          const prefix = `Scope: ${lastMatcherSelection.serviceLabel} | Timeline: ${lastMatcherSelection.timelineLabel} | Goal: ${lastMatcherSelection.goalLabel}`;
          if (msgEl) {
            const existing = msgEl.value.trim();
            if (!existing || existing.startsWith('Scope:')) {
              msgEl.value = `${prefix}\n\n`;
            }
          }
        }
      }
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        if (lenis) lenis.scrollTo(contactEl, { offset: -70 });
        else contactEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        setTimeout(() => {
          document.getElementById('input-name')?.focus();
        }, prefersReducedMotion ? 0 : 280);
      }
    });
  }

  /* -------------------------------------------------------
     6. OVERLAY MANAGER, DRAWER, PROJECT DIALOG, DEEP LINKS
  -------------------------------------------------------- */
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-message');
  let toastTimer;

  function showToast(message) {
    if (!toast || !toastMsg) return;
    toastMsg.textContent = message;
    toast.classList.remove('translate-y-24', 'opacity-0');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.add('translate-y-24', 'opacity-0');
    }, 3200);
  }

  const mainContentEl = document.getElementById('main-content');
  const mainNavEl = document.getElementById('main-nav');

  function setBackgroundInert(isInert, includeNav = true) {
    if (mainContentEl) {
      if (isInert) mainContentEl.setAttribute('inert', '');
      else mainContentEl.removeAttribute('inert');
    }
    if (mainNavEl && includeNav) {
      if (isInert) mainNavEl.setAttribute('inert', '');
      else mainNavEl.removeAttribute('inert');
    }
  }

  function trapFocusInContainer(container, e) {
    if (e.key !== 'Tab') return;
    const focusables = Array.from(container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
      .filter(el => el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId && targetId.length > 1 && !targetId.startsWith('#project=')) {
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          closeDrawer(false);
          if (lenis) {
            lenis.scrollTo(targetEl, { offset: -70 });
          } else {
            targetEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
          }
        }
      }
    });
  });

  document.getElementById('open-estimator-btn')?.addEventListener('click', () => {
    const el = document.getElementById('matcher');
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -80 });
    else el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });

  const menuBtn = document.getElementById('menu-toggle-btn');
  const drawer = document.getElementById('mobile-drawer');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');
  let drawerOpen = false;

  function openDrawer() {
    drawerOpen = true;
    drawer.removeAttribute('inert');
    drawer.setAttribute('aria-hidden', 'false');
    drawer.classList.remove('opacity-0', 'pointer-events-none');
    menuBtn.setAttribute('aria-expanded', 'true');
    iconOpen.classList.add('hidden');
    iconClose.classList.remove('hidden');
    setBackgroundInert(true, false);
    if (lenis) lenis.stop();
    if (hasGsap && !prefersReducedMotion) {
      gsap.fromTo('#mobile-drawer .drawer-link',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: 'power4.out', clearProps: 'transform,opacity' }
      );
    }
    const firstLink = drawer.querySelector('a');
    if (firstLink) firstLink.focus();
  }

  function closeDrawer(restoreFocus = true) {
    if (!drawerOpen) return;
    drawerOpen = false;
    drawer.setAttribute('inert', '');
    drawer.setAttribute('aria-hidden', 'true');
    drawer.classList.add('opacity-0', 'pointer-events-none');
    menuBtn.setAttribute('aria-expanded', 'false');
    iconOpen.classList.remove('hidden');
    iconClose.classList.add('hidden');
    setBackgroundInert(false, false);
    if (lenis) lenis.start();
    if (restoreFocus) menuBtn.focus();
  }

  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      if (drawerOpen) closeDrawer(true);
      else openDrawer();
    });
  }

  const projectPage = document.getElementById('project-page');
  const previewImg = document.getElementById('project-preview-img');
  const iframeEl = document.getElementById('project-iframe');
  const loadIframeBtn = document.getElementById('project-load-iframe-btn');
  const shareBtn = document.getElementById('project-share-btn');
  const prevBtn = document.getElementById('project-prev-btn');
  const nextBtn = document.getElementById('project-next-btn');
  const prevLabel = document.getElementById('project-prev-label');
  const nextLabel = document.getElementById('project-next-label');
  const baseTitle = document.title;
  let projectPageScrollY = 0;
  let lastFocusedBeforeProject = null;
  let activeProject = null;

  function resetPreviewToCover(project) {
    iframeEl.classList.add('hidden');
    iframeEl.src = 'about:blank';
    if (project && project.cover) {
      previewImg.src = project.cover;
      previewImg.alt = `${project.title} screenshot`;
      previewImg.classList.remove('hidden');
    } else {
      previewImg.classList.add('hidden');
    }
    loadIframeBtn.textContent = 'Load Live Preview';
    loadIframeBtn.setAttribute('aria-pressed', 'false');
  }

  if (loadIframeBtn) {
    loadIframeBtn.addEventListener('click', () => {
      if (!activeProject || !activeProject.liveUrl) return;
      const showingIframe = !iframeEl.classList.contains('hidden');
      if (showingIframe) {
        resetPreviewToCover(activeProject);
      } else {
        previewImg.classList.add('hidden');
        iframeEl.title = `${activeProject.title} live site preview`;
        iframeEl.src = activeProject.liveUrl;
        iframeEl.classList.remove('hidden');
        loadIframeBtn.textContent = 'Show Screenshot';
        loadIframeBtn.setAttribute('aria-pressed', 'true');
      }
    });
  }

  function openProjectPage(project, pushHistory = true) {
    activeProject = project;
    lastFocusedBeforeProject = document.activeElement;
    const heroWrap = document.getElementById('project-hero-img-wrap');
    heroWrap.className = 'pb-6 border-b border-ink/10';

    document.getElementById('project-detail-title').textContent = project.title;
    const metaEl = document.getElementById('project-detail-meta');
    if (metaEl) metaEl.textContent = `${project.role} · ${project.type}`;
    document.getElementById('project-detail-desc').textContent = project.desc;
    document.getElementById('project-detail-highlights').innerHTML = (project.highlights || [])
      .map(h => `<li class="flex items-start gap-3 text-sm sm:text-base text-ink/75"><span class="mt-1.5 w-2 h-2 rounded-full bg-limevolt shrink-0"></span><span>${h}</span></li>`)
      .join('');
    document.getElementById('project-detail-stack').innerHTML = project.stack
      .map(s => `<span class="px-3 py-1.5 rounded-full bg-canvas text-xs font-bold text-ink/80 border border-ink/10">${s}</span>`)
      .join('');

    const liveLink = document.getElementById('project-detail-live');
    const liveTop = document.getElementById('project-live-top');
    const previewSection = document.getElementById('project-preview-section');
    const noPreviewNote = document.getElementById('project-no-preview-note');
    const urlBar = document.getElementById('project-url-bar');
    const previewOpen = document.getElementById('project-preview-open');

    if (project.liveUrl) {
      liveLink.href = project.liveUrl;
      liveLink.classList.remove('hidden');
      liveLink.classList.add('flex');
      liveTop.href = project.liveUrl;
      liveTop.classList.remove('hidden');
      liveTop.classList.add('inline-flex');
      previewSection.classList.remove('hidden');
      if (noPreviewNote) noPreviewNote.classList.add('hidden');
      urlBar.textContent = project.liveUrl;
      previewOpen.href = project.liveUrl;
      resetPreviewToCover(project);
    } else {
      liveLink.classList.add('hidden');
      liveLink.classList.remove('flex');
      liveTop.classList.add('hidden');
      liveTop.classList.remove('inline-flex');
      previewSection.classList.add('hidden');
      if (noPreviewNote) noPreviewNote.classList.remove('hidden');
      iframeEl.src = 'about:blank';
    }

    projectPageScrollY = window.scrollY;
    if (lenis) lenis.stop();
    document.body.style.overflow = 'hidden';
    setBackgroundInert(true, true);
    projectPage.style.display = 'block';
    projectPage.scrollTop = 0;
    document.title = `${project.title} — Ayush Tiwari`;

    if (pushHistory && location.hash !== `#project=${project.slug}`) {
      history.pushState({ projectSlug: project.slug }, '', `#project=${project.slug}`);
    }

    // Update Prev / Next project buttons
    const curIdx = projects.findIndex(p => p.id === project.id);
    if (curIdx !== -1 && prevBtn && nextBtn) {
      const prevProj = projects[(curIdx - 1 + projects.length) % projects.length];
      const nextProj = projects[(curIdx + 1) % projects.length];
      prevLabel.textContent = prevProj.title;
      nextLabel.textContent = nextProj.title;
      prevBtn.onclick = () => openProjectPage(prevProj, true);
      nextBtn.onclick = () => openProjectPage(nextProj, true);
    }

    document.getElementById('project-back-btn').focus();

    if (hasGsap && !prefersReducedMotion) {
      gsap.fromTo(heroWrap,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power4.out', clearProps: 'transform,opacity' }
      );
      gsap.fromTo('#project-page .project-page-inner > div:not(:first-child)',
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, stagger: 0.07, ease: 'power4.out', delay: 0.06, clearProps: 'transform,opacity' }
      );
    }
  }

  function closeProjectPage(restoreScroll = true, updateHistory = true) {
    if (!projectPage || projectPage.style.display === 'none') return;
    activeProject = null;
    const finishClose = () => {
      projectPage.style.display = 'none';
      iframeEl.src = 'about:blank';
      document.body.style.overflow = '';
      setBackgroundInert(false, true);
      document.title = baseTitle;
      if (updateHistory && location.hash.startsWith('#project=')) {
        history.replaceState(null, '', '#work');
      }
      if (lenis) lenis.start();
      if (restoreScroll) {
        window.scrollTo(0, projectPageScrollY);
      }
      if (hasGsap) {
        gsap.set('#project-page .project-page-inner', { opacity: 1, y: 0 });
        gsap.set('#project-hero-img-wrap', { opacity: 1, y: 0 });
      }
      if (restoreScroll && lastFocusedBeforeProject && typeof lastFocusedBeforeProject.focus === 'function') {
        lastFocusedBeforeProject.focus();
      }
    };

    if (hasGsap && !prefersReducedMotion) {
      gsap.to('#project-page .project-page-inner', {
        opacity: 0, y: -10, duration: 0.2, ease: 'power2.in',
        onComplete: finishClose
      });
    } else {
      finishClose();
    }
  }

  document.getElementById('project-back-btn')?.addEventListener('click', () => closeProjectPage(true, true));
  shareBtn?.addEventListener('click', async () => {
    if (!activeProject) return;
    const shareUrl = new URL(`work/${activeProject.slug}/index.html`, window.location.href).href;
    if (navigator.share) {
      try {
        await navigator.share({ title: `${activeProject.title} — Ayush Tiwari`, url: shareUrl });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    const ok = await copyTextSafe(shareUrl);
    showToast(ok ? 'Project link copied.' : `Link: ${shareUrl}`);
  });
  document.getElementById('project-contact-cta')?.addEventListener('click', (e) => {
    e.preventDefault();
    closeProjectPage(false, true);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      setTimeout(() => {
        if (lenis) lenis.scrollTo(contactEl, { offset: -70 });
        else contactEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        document.getElementById('input-name')?.focus();
      }, prefersReducedMotion ? 0 : 230);
    }
  });

  window.addEventListener('popstate', () => {
    if (location.hash.startsWith('#project=')) {
      const slug = location.hash.slice('#project='.length);
      const proj = projects.find(p => p.slug === slug);
      if (proj) openProjectPage(proj, false);
    } else if (projectPage && projectPage.style.display !== 'none') {
      closeProjectPage(true, false);
    }
  });

  if (location.hash.startsWith('#project=')) {
    const initSlug = location.hash.slice('#project='.length);
    const initProj = projects.find(p => p.slug === initSlug);
    if (initProj) openProjectPage(initProj, false);
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (projectPage && projectPage.style.display !== 'none') closeProjectPage(true, true);
      else if (drawerOpen) closeDrawer(true);
    } else if (e.key === 'Tab') {
      if (projectPage && projectPage.style.display !== 'none') trapFocusInContainer(projectPage, e);
      else if (drawerOpen) trapFocusInContainer(drawer, e);
    }
  });

  async function copyTextSafe(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {
        // Fall through to execCommand fallback
      }
    }
    const tempInput = document.createElement('textarea');
    tempInput.value = text;
    tempInput.setAttribute('readonly', '');
    tempInput.style.position = 'fixed';
    tempInput.style.opacity = '0';
    document.body.appendChild(tempInput);
    tempInput.select();
    let copied = false;
    try {
      copied = document.execCommand('copy') === true;
    } catch (_) {
      copied = false;
    }
    document.body.removeChild(tempInput);
    return copied;
  }

  document.getElementById('copy-email-btn')?.addEventListener('click', async () => {
    const email = document.getElementById('email-text').textContent.trim();
    const ok = await copyTextSafe(email);
    showToast(ok ? 'Email copied to clipboard.' : `Copy failed — email: ${email}`);
  });

  const contactForm = document.getElementById('contact-form');
  const contactStatus = document.getElementById('contact-status');

  function setContactStatus(isError, message, briefText = '') {
    contactStatus.classList.remove('hidden', 'bg-red-500/15', 'border-red-400/30', 'text-red-200', 'bg-white/10', 'border-limevolt/40', 'text-white');
    if (isError) {
      contactStatus.classList.add('bg-red-500/15', 'border-red-400/30', 'text-red-200');
      contactStatus.textContent = message;
    } else {
      contactStatus.classList.add('bg-white/10', 'border-limevolt/40', 'text-white');
      contactStatus.innerHTML = '';
      const msgP = document.createElement('p');
      msgP.textContent = message;
      contactStatus.appendChild(msgP);
      if (briefText) {
        const copyBtn = document.createElement('button');
        copyBtn.type = 'button';
        copyBtn.className = 'mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-limevolt text-ink text-xs font-bold hover:bg-limevolt-hover transition-colors';
        copyBtn.textContent = 'Copy Brief Text';
        copyBtn.addEventListener('click', async () => {
          const ok = await copyTextSafe(briefText);
          showToast(ok ? 'Project brief copied.' : 'Copy blocked by browser.');
        });
        contactStatus.appendChild(copyBtn);
      }
    }
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('input-name');
      const emailInput = document.getElementById('input-email');
      const msgInput = document.getElementById('input-message');

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const message = msgInput.value.trim();
      const services = Array.from(contactForm.querySelectorAll('input[name="service"]:checked')).map(el => el.value);

      if (!name || !email || !emailInput.checkValidity() || !message) {
        setContactStatus(true, 'Please enter your name, a valid email address, and project details.');
        if (!name) nameInput.focus();
        else if (!email || !emailInput.checkValidity()) emailInput.focus();
        else msgInput.focus();
        return;
      }

      const recipient = document.getElementById('email-text').textContent.trim();
      const selectedServices = services.length ? services.join(', ') : 'Not specified';
      const subject = `Project Inquiry from ${name} (${selectedServices})`;
      const body = `Name: ${name}\nEmail: ${email}\nServices: ${selectedServices}\n\nProject Details:\n${message}`;
      const mailtoHref = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      setContactStatus(
        false,
        `Opening your email app addressed to ${recipient}. Your form text has been kept intact—if no email app opens, copy your brief below or email ${recipient} directly.`,
        `To: ${recipient}\nSubject: ${subject}\n\n${body}`
      );
      window.location.href = mailtoHref;
    });
  }

  /* -------------------------------------------------------
     7. CUSTOM CURSOR & MAGNETIC BUTTONS (gsap.quickTo, Desktop fine-pointer)
  -------------------------------------------------------- */
  const cursor = document.getElementById('custom-cursor');
  const hasFinePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (cursor && hasFinePointer && !prefersReducedMotion && hasGsap) {
    gsap.set(cursor, { xPercent: -50, yPercent: -50, x: -100, y: -100 });
    const cursorXTo = gsap.quickTo(cursor, 'x', { duration: 0.35, ease: 'power3.out' });
    const cursorYTo = gsap.quickTo(cursor, 'y', { duration: 0.35, ease: 'power3.out' });

    window.addEventListener('mousemove', (e) => {
      cursor.style.opacity = '1';
      cursorXTo(e.clientX);
      cursorYTo(e.clientY);
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      cursor.style.opacity = '0';
    });

    document.addEventListener('mouseover', (e) => {
      if (e.target.closest('a, button, select, input, textarea, summary, .portfolio-card, label')) {
        cursor.classList.add('cursor-hover');
      }
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest('a, button, select, input, textarea, summary, .portfolio-card, label')) {
        cursor.classList.remove('cursor-hover');
      }
    });

    // Subtle magnetic pull on primary pill CTAs
    document.querySelectorAll('.magnetic-btn').forEach(btn => {
      const btnXTo = gsap.quickTo(btn, 'x', { duration: 0.35, ease: 'power3.out' });
      const btnYTo = gsap.quickTo(btn, 'y', { duration: 0.35, ease: 'power3.out' });
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const relX = (e.clientX - rect.left - rect.width / 2) * 0.14;
        const relY = (e.clientY - rect.top - rect.height / 2) * 0.18;
        btnXTo(Math.max(-6, Math.min(6, relX)));
        btnYTo(Math.max(-5, Math.min(5, relY)));
      });
      btn.addEventListener('mouseleave', () => {
        btnXTo(0);
        btnYTo(0);
      });
    });
  }
});
