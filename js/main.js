/**
 * ==========================================================================
 * PORTOFOLIO M FARID IKROM — NETWORK ENGINEER
 * 15 Sistem Animasi & Interaktivitas (Pure Vanilla JavaScript, 60fps)
 * Zero Framework, Failsafe Fallbacks, prefers-reduced-motion Support
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Render semua ikon Lucide bila CDN termuat
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }

  // --------------------------------------------------------------------------
  // 1. ANIMASI 1: PRELOADER SINEMATIK (MAKS 1.2 DETIK) + HERO REVEAL
  // --------------------------------------------------------------------------
  const preloader = document.getElementById('preloader');
  let heroRevealed = false;

  function triggerHeroReveal() {
    if (heroRevealed) return;
    heroRevealed = true;

    const headlineLines = document.querySelectorAll('.hero-headline-line');
    const heroFadeItems = document.querySelectorAll('.reveal-hero');
    const portraitImg = document.querySelector('.hero-portrait-img');

    headlineLines.forEach((line, idx) => {
      setTimeout(() => line.classList.add('revealed'), idx * 140 + 40);
    });

    heroFadeItems.forEach((item, idx) => {
      setTimeout(() => item.classList.add('revealed'), idx * 110 + 260);
    });

    if (portraitImg) {
      setTimeout(() => portraitImg.classList.add('is-visible'), 180);
    }
  }

  function dismissPreloader() {
    if (!preloader) {
      triggerHeroReveal();
      return;
    }
    preloader.classList.add('loaded');
    document.body.classList.remove('preloading');
    triggerHeroReveal();
    setTimeout(() => {
      preloader.style.display = 'none';
    }, 680);
  }

  if (prefersReducedMotion) {
    if (preloader) preloader.style.display = 'none';
    document.body.classList.remove('preloading');
    triggerHeroReveal();
  } else {
    document.body.classList.add('preloading');
    // Maksimal 1.05 detik agar konten tidak tertahan lama
    setTimeout(dismissPreloader, 1050);
  }

  // --------------------------------------------------------------------------
  // 2. THEME TOGGLE (DARK / LIGHT MODE) + LOCALSTORAGE
  // --------------------------------------------------------------------------
  const themeToggleBtn = document.getElementById('theme-toggle');
  const metaThemeColor = document.getElementById('meta-theme-color');
  const STORAGE_KEY = 'mfi_network_theme';

  const syncThemeUI = (theme) => {
    const isLight = theme === 'light';
    if (isLight) {
      document.documentElement.setAttribute('data-theme', 'light');
      if (metaThemeColor) metaThemeColor.setAttribute('content', '#F2F3F5');
      if (themeToggleBtn) {
        themeToggleBtn.setAttribute('aria-label', 'Beralih ke mode gelap');
        themeToggleBtn.setAttribute('title', 'Beralih ke mode gelap');
      }
    } else {
      document.documentElement.removeAttribute('data-theme');
      if (metaThemeColor) metaThemeColor.setAttribute('content', '#12151B');
      if (themeToggleBtn) {
        themeToggleBtn.setAttribute('aria-label', 'Beralih ke mode terang');
        themeToggleBtn.setAttribute('title', 'Beralih ke mode terang');
      }
    }
  };

  const initialTheme = localStorage.getItem(STORAGE_KEY) || 'dark';
  syncThemeUI(initialTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentlyLight = document.documentElement.getAttribute('data-theme') === 'light';
      const nextTheme = currentlyLight ? 'dark' : 'light';
      localStorage.setItem(STORAGE_KEY, nextTheme);
      syncThemeUI(nextTheme);
    });
  }

  // --------------------------------------------------------------------------
  // 3. ANIMASI 13: SCROLL PROGRESS BAR, DYNAMIC NAVBAR & SLIDING INDICATOR
  // --------------------------------------------------------------------------
  const scrollProgressBar = document.getElementById('scroll-progress-bar');
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const navIndicator = document.getElementById('nav-indicator');

  const moveNavIndicator = (activeLink) => {
    if (!navIndicator || window.innerWidth <= 768) return;
    if (!activeLink) {
      navIndicator.style.opacity = '0';
      return;
    }
    navIndicator.style.width = `${activeLink.offsetWidth}px`;
    navIndicator.style.transform = `translateX(${activeLink.offsetLeft}px)`;
    navIndicator.style.opacity = '1';
  };

  const onScrollUpdate = () => {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    // Progress Bar
    if (scrollProgressBar && docHeight > 0) {
      const percent = Math.min(Math.max((scrollY / docHeight) * 100, 0), 100);
      scrollProgressBar.style.width = `${percent}%`;
    }

    // Dynamic Navbar Glass
    if (navbar) {
      navbar.classList.toggle('scrolled', scrollY > 36);
    }

    // Scrollspy & Sliding Active Indicator
    let currentActive = null;
    const offset = 180;
    sections.forEach((sec) => {
      const top = sec.offsetTop - offset;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      const link = document.querySelector(`.nav-link[href="#${id}"]`);
      if (link) {
        if (scrollY >= top && scrollY < top + height) {
          link.classList.add('active');
          currentActive = link;
        } else {
          link.classList.remove('active');
        }
      }
    });

    moveNavIndicator(currentActive);
  };

  window.addEventListener('scroll', onScrollUpdate, { passive: true });
  window.addEventListener('resize', () => {
    const activeLink = document.querySelector('.nav-link.active');
    moveNavIndicator(activeLink);
  }, { passive: true });
  onScrollUpdate();

  // --------------------------------------------------------------------------
  // 4. MOBILE FULLSCREEN MENU
  // --------------------------------------------------------------------------
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const navMenu = document.getElementById('nav-menu');

  const setMobileMenu = (open) => {
    if (!hamburgerBtn || !navMenu) return;
    navMenu.classList.toggle('open', open);
    hamburgerBtn.classList.toggle('active', open);
    hamburgerBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  };

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !navMenu.classList.contains('open');
      setMobileMenu(willOpen);
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => setMobileMenu(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu && navMenu.classList.contains('open')) {
      setMobileMenu(false);
    }
  });

  // --------------------------------------------------------------------------
  // 5. ANIMASI 2: INTERACTIVE NETWORK NODE CANVAS (FULL-PAGE BACKGROUND)
  // --------------------------------------------------------------------------
  const canvas = document.getElementById('network-canvas');
  const heroSection = document.getElementById('beranda');

  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let nodes = [];
    let pageVisible = !document.hidden;
    const pointer = { x: null, y: null, radius: 150 };

    const initNodes = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      // Jumlah node mengikuti luas viewport, dibatasi agar tetap ringan
      const count = Math.min(70, Math.max(24, Math.floor((width * height) / 26000)));
      nodes = [];
      for (let i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.38,
          vy: (Math.random() - 0.5) * 0.38,
          r: Math.random() * 1.6 + 1.1
        });
      }
    };

    initNodes();

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(initNodes, 150);
    }, { passive: true });

    if (isFinePointer) {
      window.addEventListener('mousemove', (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
      }, { passive: true });

      document.documentElement.addEventListener('mouseleave', () => {
        pointer.x = null;
        pointer.y = null;
      });

      window.addEventListener('blur', () => {
        pointer.x = null;
        pointer.y = null;
      });
    }

    document.addEventListener('visibilitychange', () => {
      pageVisible = !document.hidden;
    });

    const drawNetwork = () => {
      if (pageVisible && ctx) {
        ctx.clearRect(0, 0, width, height);
        const isLight = document.documentElement.getAttribute('data-theme') === 'light';
        const rgb = isLight ? '35, 40, 51' : '201, 205, 212';
        const maxDist = window.innerWidth < 768 ? 100 : 135;

        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];

          // Reaksi halus mendekati kursor
          if (pointer.x !== null && pointer.y !== null) {
            const dxm = pointer.x - n.x;
            const dym = pointer.y - n.y;
            const distM = Math.sqrt(dxm * dxm + dym * dym);
            if (distM < pointer.radius && distM > 1) {
              n.x += (dxm / distM) * 0.35;
              n.y += (dym / distM) * 0.35;

              const pAlpha = (1 - distM / pointer.radius) * 0.35;
              ctx.beginPath();
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(pointer.x, pointer.y);
              ctx.strokeStyle = `rgba(${rgb}, ${pAlpha})`;
              ctx.lineWidth = 0.9;
              ctx.stroke();
            }
          }

          n.x += n.vx;
          n.y += n.vy;

          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;

          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb}, 0.52)`;
          ctx.fill();

          for (let j = i + 1; j < nodes.length; j++) {
            const n2 = nodes[j];
            const dx = n.x - n2.x;
            const dy = n.y - n2.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < maxDist) {
              const alpha = (1 - dist / maxDist) * 0.22;
              ctx.beginPath();
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(n2.x, n2.y);
              ctx.strokeStyle = `rgba(${rgb}, ${alpha})`;
              ctx.lineWidth = 0.75;
              ctx.stroke();
            }
          }
        }
      }
      requestAnimationFrame(drawNetwork);
    };

    requestAnimationFrame(drawNetwork);
  }

  // --------------------------------------------------------------------------
  // 6. ANIMASI 5: CURSOR SPOTLIGHT & GLASS CARD HOVER GLOW
  // --------------------------------------------------------------------------
  const spotlight = document.getElementById('cursor-spotlight');
  const glassCards = document.querySelectorAll('.glass-spotlight');

  if (isFinePointer && !prefersReducedMotion) {
    if (spotlight) {
      let targetX = window.innerWidth / 2;
      let targetY = window.innerHeight / 2;
      let currX = targetX;
      let currY = targetY;
      let active = false;

      window.addEventListener('mousemove', (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
        if (!active) {
          spotlight.classList.add('is-active');
          active = true;
        }
      }, { passive: true });

      const loopSpotlight = () => {
        currX += (targetX - currX) * 0.12;
        currY += (targetY - currY) * 0.12;
        spotlight.style.transform = `translate3d(${currX - 280}px, ${currY - 280}px, 0)`;
        requestAnimationFrame(loopSpotlight);
      };
      requestAnimationFrame(loopSpotlight);
    }

    glassCards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
      }, { passive: true });
    });
  }

  // --------------------------------------------------------------------------
  // 7. ANIMASI 4: HERO PHOTO PARALLAX (MOUSE & SCROLL)
  // --------------------------------------------------------------------------
  const photoParallaxEl = document.getElementById('hero-photo-parallax');
  if (photoParallaxEl && heroSection && isFinePointer && !prefersReducedMotion) {
    let targetPX = 0;
    let targetPY = 0;
    let curPX = 0;
    let curPY = 0;

    heroSection.addEventListener('mousemove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      targetPX = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
      targetPY = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
    }, { passive: true });

    heroSection.addEventListener('mouseleave', () => {
      targetPX = 0;
      targetPY = 0;
    });

    const loopParallax = () => {
      curPX += (targetPX - curPX) * 0.08;
      curPY += (targetPY - curPY) * 0.08;
      const scrollShift = Math.min((window.pageYOffset || 0) * 0.06, 48);
      photoParallaxEl.style.transform = `translate3d(${curPX}px, ${curPY + scrollShift}px, 0)`;
      requestAnimationFrame(loopParallax);
    };
    requestAnimationFrame(loopParallax);
  }

  // --------------------------------------------------------------------------
  // 8. ANIMASI 6: MAGNETIC BUTTONS
  // --------------------------------------------------------------------------
  const magneticBtns = document.querySelectorAll('.btn-magnetic');
  if (isFinePointer && !prefersReducedMotion) {
    magneticBtns.forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - rect.left - rect.width / 2) * 0.24;
        const dy = (e.clientY - rect.top - rect.height / 2) * 0.24;
        btn.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate3d(0, 0, 0)';
      });
    });
  }

  // --------------------------------------------------------------------------
  // 9. ANIMASI 7: 3D TILT + GLARE PADA KARTU KARYA
  // --------------------------------------------------------------------------
  const tiltCards = document.querySelectorAll('.project-glass-card');
  if (isFinePointer && !prefersReducedMotion) {
    tiltCards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rotX = ((y - rect.height / 2) / (rect.height / 2)) * -5.5;
        const rotY = ((x - rect.width / 2) / (rect.width / 2)) * 5.5;
        card.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-6px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
      });
    });
  }

  // --------------------------------------------------------------------------
  // 10. ANIMASI 8 & 12: SCROLL REVEAL, TITLE LINES & TOOLS WAVE STAGGER
  // --------------------------------------------------------------------------
  const revealEls = document.querySelectorAll('.reveal');
  const titleLines = document.querySelectorAll('.section-title-line');
  const toolsGrid = document.getElementById('tools-grid');
  const toolTiles = document.querySelectorAll('.tool-tile');

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const revObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0.1 }
    );
    revealEls.forEach((el) => revObserver.observe(el));

    const lineObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('drawn');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    titleLines.forEach((line) => lineObserver.observe(line));

    // Tools Wave Stagger
    if (toolsGrid) {
      const toolsObserver = new IntersectionObserver(
        (entries, obs) => {
          if (entries[0].isIntersecting) {
            toolTiles.forEach((tile, idx) => {
              setTimeout(() => tile.classList.add('is-visible'), idx * 65);
            });
            obs.unobserve(toolsGrid);
          }
        },
        { threshold: 0.18 }
      );
      toolsObserver.observe(toolsGrid);
    }
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    titleLines.forEach((line) => line.classList.add('drawn'));
    toolTiles.forEach((tile) => tile.classList.add('is-visible'));
  }

  // --------------------------------------------------------------------------
  // 11. ANIMASI 10: STATISTIK COUNT-UP + PULSE ICON
  // --------------------------------------------------------------------------
  const statsBar = document.querySelector('.stats-glass-bar');
  const statValues = document.querySelectorAll('.stat-num-value[data-target]');

  const animateCount = (el) => {
    const target = parseInt(el.getAttribute('data-target'), 10) || 0;
    const col = el.closest('.stat-col');

    if (prefersReducedMotion || target <= 0) {
      el.textContent = target;
      return;
    }

    const duration = 1400;
    const startTime = performance.now();

    const step = (now) => {
      const p = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(eased * target);
      if (p < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target;
        if (col) col.classList.add('counted');
      }
    };
    requestAnimationFrame(step);
  };

  if (statsBar && 'IntersectionObserver' in window) {
    let statsDone = false;
    const statsObs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !statsDone) {
          statsDone = true;
          statValues.forEach((el) => animateCount(el));
          statsObs.unobserve(statsBar);
        }
      },
      { threshold: 0.25 }
    );
    statsObs.observe(statsBar);
  } else {
    statValues.forEach((el) => {
      el.textContent = el.getAttribute('data-target') || '0';
    });
  }

  // --------------------------------------------------------------------------
  // 12. ANIMASI 11: PROSES KERJA SVG DRAW (HORIZONTAL & VERTICAL)
  // --------------------------------------------------------------------------
  const workflowSection = document.getElementById('proses');
  const lineH = document.getElementById('workflow-line-h');
  const lineV = document.getElementById('workflow-line-v');
  const workflowSteps = document.querySelectorAll('.workflow-step-item');

  if (workflowSection && !prefersReducedMotion) {
    const updateWorkflow = () => {
      const rect = workflowSection.getBoundingClientRect();
      const winH = window.innerHeight;
      const start = winH * 0.82;
      const span = rect.height + winH * 0.25;
      const progress = Math.max(0, Math.min(1, (start - rect.top) / span));

      if (lineH) {
        lineH.style.strokeDashoffset = `${1000 - progress * 1000}`;
      }
      if (lineV) {
        lineV.style.height = `${progress * 100}%`;
      }

      const thresholds = [0.08, 0.26, 0.46, 0.66, 0.84];
      workflowSteps.forEach((step, idx) => {
        step.classList.toggle('active', progress >= thresholds[idx]);
      });
    };

    window.addEventListener('scroll', updateWorkflow, { passive: true });
    updateWorkflow();
  } else {
    workflowSteps.forEach((step) => step.classList.add('active'));
  }

  // --------------------------------------------------------------------------
  // 13. TOMBOL KEMBALI KE ATAS
  // --------------------------------------------------------------------------
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});
