/**
 * ==========================================================================
 * PORTOFOLIO M FARID IKROM — NETWORK ENGINEER
 * 15 Sistem Animasi & Interaktivitas (Vanilla JavaScript 60fps)
 * Zero Dependency, Full Fallback, prefers-reduced-motion Support
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // --------------------------------------------------------------------------
  // 1. ANIMASI 1: PRELOADER SINGKAT (MAKS 1.2 DETIK)
  // --------------------------------------------------------------------------
  const preloader = document.getElementById('preloader');
  const body = document.body;

  const dismissPreloader = () => {
    if (preloader) {
      preloader.classList.add('loaded');
      body.classList.remove('preloading');
      setTimeout(() => {
        preloader.style.display = 'none';
        triggerHeroReveal();
      }, 650);
    } else {
      triggerHeroReveal();
    }
  };

  if (prefersReducedMotion) {
    if (preloader) preloader.style.display = 'none';
    body.classList.remove('preloading');
    triggerHeroReveal();
  } else {
    // Jalankan maksimal 1.1 detik agar tidak menahan pengguna
    setTimeout(dismissPreloader, 1050);
  }

  // --------------------------------------------------------------------------
  // 2. ANIMASI 2: HERO HEADLINE REVEAL
  // --------------------------------------------------------------------------
  function triggerHeroReveal() {
    const headlineLines = document.querySelectorAll('.hero-headline-line');
    const portraitImg = document.querySelector('.hero-portrait-img');

    headlineLines.forEach((line, index) => {
      setTimeout(() => {
        line.classList.add('revealed');
      }, index * 180 + 100);
    });

    if (portraitImg) {
      setTimeout(() => {
        portraitImg.classList.add('is-visible');
      }, 250);
    }
  }

  // --------------------------------------------------------------------------
  // 3. TEMA WARNA (DARK MONOCHROME / LIGHT MODE) + LOCALSTORAGE
  // --------------------------------------------------------------------------
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIcon = themeToggleBtn ? themeToggleBtn.querySelector('i') : null;
  const STORAGE_KEY = 'mfi_network_theme';

  const applyTheme = (theme) => {
    if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
      if (themeIcon) themeIcon.className = 'fa-solid fa-moon';
      if (themeToggleBtn) {
        themeToggleBtn.setAttribute('aria-label', 'Beralih ke mode gelap');
        themeToggleBtn.setAttribute('title', 'Beralih ke mode gelap');
      }
    } else {
      document.documentElement.removeAttribute('data-theme');
      if (themeIcon) themeIcon.className = 'fa-solid fa-sun';
      if (themeToggleBtn) {
        themeToggleBtn.setAttribute('aria-label', 'Beralih ke mode terang');
        themeToggleBtn.setAttribute('title', 'Beralih ke mode terang');
      }
    }
  };

  // Baca preferensi tersimpan (Default: dark mode)
  const savedTheme = localStorage.getItem(STORAGE_KEY) || 'dark';
  applyTheme(savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      const newTheme = isLight ? 'dark' : 'light';
      localStorage.setItem(STORAGE_KEY, newTheme);
      applyTheme(newTheme);
    });
  }

  // --------------------------------------------------------------------------
  // 4. ANIMASI 12: SCROLL PROGRESS BAR & ANIMASI 13: NAVBAR BLUR & SCROLLSPY
  // --------------------------------------------------------------------------
  const scrollProgressBar = document.getElementById('scroll-progress-bar');
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const onScrollUpdate = () => {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    // Progress Bar
    if (scrollProgressBar && docHeight > 0) {
      const progressPercent = Math.min((scrollY / docHeight) * 100, 100);
      scrollProgressBar.style.width = `${progressPercent}%`;
    }

    // Navbar Glass Effect
    if (navbar) {
      if (scrollY > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }

    // Scrollspy Menu Highlighter
    const offset = 140;
    sections.forEach((section) => {
      const top = section.offsetTop - offset;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      const matchingLink = document.querySelector(`.nav-link[href="#${id}"]`);

      if (matchingLink) {
        if (scrollY >= top && scrollY < top + height) {
          matchingLink.classList.add('active');
        } else {
          matchingLink.classList.remove('active');
        }
      }
    });
  };

  window.addEventListener('scroll', onScrollUpdate, { passive: true });
  onScrollUpdate();

  // --------------------------------------------------------------------------
  // 5. MOBILE HAMBURGER MENU (FULLSCREEN DRAWER)
  // --------------------------------------------------------------------------
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const navMenu = document.getElementById('nav-menu');

  const toggleMobileNav = (forceClose = false) => {
    if (!hamburgerBtn || !navMenu) return;
    const isOpen = forceClose ? false : !navMenu.classList.contains('open');
    navMenu.classList.toggle('open', isOpen);
    hamburgerBtn.classList.toggle('active', isOpen);
    hamburgerBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMobileNav();
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      toggleMobileNav(true);
    });
  });

  // --------------------------------------------------------------------------
  // 6. ANIMASI 4: BACKGROUND CANVAS JARINGAN NODE (LIGHTWEIGHT, 60FPS)
  // --------------------------------------------------------------------------
  const canvas = document.getElementById('network-canvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let width, height;
    let nodes = [];
    const isMobile = window.innerWidth < 768;
    const nodeCount = isMobile ? 16 : 38;
    const maxDistance = isMobile ? 85 : 120;
    let heroVisible = true;

    const resizeCanvas = () => {
      width = canvas.width = canvas.parentElement.offsetWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    // Inisialisasi node
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * (width || window.innerWidth),
        y: Math.random() * (height || window.innerHeight),
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: Math.random() * 1.8 + 1.2
      });
    }

    // Pause rendering jika hero keluar dari viewport untuk hemat baterai
    const heroSection = document.getElementById('beranda');
    if ('IntersectionObserver' in window && heroSection) {
      const heroObserver = new IntersectionObserver((entries) => {
        heroVisible = entries[0].isIntersecting;
      }, { threshold: 0.05 });
      heroObserver.observe(heroSection);
    }

    const animateNodes = () => {
      if (heroVisible) {
        ctx.clearRect(0, 0, width, height);

        // Update & gambar node
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;

          // Gambar titik node
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(201, 205, 212, 0.45)';
          ctx.fill();

          // Hubungkan garis ke node terdekat
          for (let j = i + 1; j < nodes.length; j++) {
            const n2 = nodes[j];
            const dx = n.x - n2.x;
            const dy = n.y - n2.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < maxDistance) {
              const alpha = (1 - dist / maxDistance) * 0.22;
              ctx.beginPath();
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(n2.x, n2.y);
              ctx.strokeStyle = `rgba(201, 205, 212, ${alpha})`;
              ctx.lineWidth = 0.8;
              ctx.stroke();
            }
          }
        }
      }
      requestAnimationFrame(animateNodes);
    };

    requestAnimationFrame(animateNodes);
  }

  // --------------------------------------------------------------------------
  // 7. ANIMASI 5: CURSOR SPOTLIGHT (DESKTOP)
  // --------------------------------------------------------------------------
  const spotlight = document.getElementById('cursor-spotlight');
  if (spotlight && isFinePointer && !prefersReducedMotion) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;
    let spotlightActive = false;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!spotlightActive) {
        spotlight.classList.add('is-active');
        spotlightActive = true;
      }
    }, { passive: true });

    const updateSpotlight = () => {
      currentX += (mouseX - currentX) * 0.12;
      currentY += (mouseY - currentY) * 0.12;
      spotlight.style.transform = `translate3d(${currentX - 300}px, ${currentY - 300}px, 0)`;
      requestAnimationFrame(updateSpotlight);
    };
    requestAnimationFrame(updateSpotlight);
  }

  // --------------------------------------------------------------------------
  // 8. ANIMASI 3: HERO PHOTO PARALLAX (MOUSE & SCROLL)
  // --------------------------------------------------------------------------
  const heroPortrait = document.querySelector('.hero-portrait-img');
  const heroSectionEl = document.getElementById('beranda');

  if (heroPortrait && heroSectionEl && isFinePointer && !prefersReducedMotion) {
    let pMouseX = 0;
    let pMouseY = 0;
    let currOffsetX = 0;
    let currOffsetY = 0;

    heroSectionEl.addEventListener('mousemove', (e) => {
      const rect = heroSectionEl.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      pMouseX = (x / rect.width) * 16;
      pMouseY = (y / rect.height) * 16;
    }, { passive: true });

    heroSectionEl.addEventListener('mouseleave', () => {
      pMouseX = 0;
      pMouseY = 0;
    });

    const updatePhotoParallax = () => {
      currOffsetX += (pMouseX - currOffsetX) * 0.08;
      currOffsetY += (pMouseY - currOffsetY) * 0.08;
      const scrollY = window.pageYOffset || document.documentElement.scrollTop;
      const scrollParallax = scrollY * 0.08;

      heroPortrait.style.transform = `translate3d(${currOffsetX}px, ${currOffsetY + scrollParallax}px, 0)`;
      requestAnimationFrame(updatePhotoParallax);
    };
    requestAnimationFrame(updatePhotoParallax);
  }

  // --------------------------------------------------------------------------
  // 9. ANIMASI 6: TOMBOL MAGNETIK (MAGNETIC BUTTON)
  // --------------------------------------------------------------------------
  const magneticButtons = document.querySelectorAll('.btn-magnetic');
  if (isFinePointer && !prefersReducedMotion) {
    magneticButtons.forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.24}px, ${y * 0.24}px)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0px, 0px)';
      });
    });
  }

  // --------------------------------------------------------------------------
  // 10. ANIMASI 7: KARTU KARYA 3D TILT
  // --------------------------------------------------------------------------
  const tiltCards = document.querySelectorAll('.project-glass-card');
  if (isFinePointer && !prefersReducedMotion) {
    tiltCards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -6;
        const rotateY = ((x - centerX) / centerX) * 6;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
      });
    });
  }

  // --------------------------------------------------------------------------
  // 11. ANIMASI 8: SCROLL REVEAL (INTERSECTION OBSERVER) & TITLE LINES
  // --------------------------------------------------------------------------
  const revealElements = document.querySelectorAll('.reveal');
  const sectionTitleLines = document.querySelectorAll('.section-title-line');

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0.12 }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    // Garis judul memanjang
    const lineObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('drawn');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    sectionTitleLines.forEach((line) => lineObserver.observe(line));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
    sectionTitleLines.forEach((line) => line.classList.add('drawn'));
  }

  // --------------------------------------------------------------------------
  // 12. ANIMASI 9: STATISTIK COUNT-UP DENGAN EASING
  // --------------------------------------------------------------------------
  const statNumbers = document.querySelectorAll('.stat-num-value[data-target]');
  const statsBox = document.querySelector('.stats-glass-bar');

  const runCountUp = (el) => {
    const target = parseInt(el.getAttribute('data-target'), 10) || 0;
    if (prefersReducedMotion || target <= 0) {
      el.textContent = target;
      return;
    }

    const duration = 1600;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Cubic easing
      const ease = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(ease * target);

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = target;
      }
    };
    requestAnimationFrame(tick);
  };

  if (statsBox && 'IntersectionObserver' in window) {
    let triggered = false;
    const statObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !triggered) {
          triggered = true;
          statNumbers.forEach((el) => runCountUp(el));
          statObserver.unobserve(entries[0].target);
        }
      },
      { threshold: 0.25 }
    );
    statObserver.observe(statsBox);
  } else {
    statNumbers.forEach((el) => {
      el.textContent = el.getAttribute('data-target') || '0';
    });
  }

  // --------------------------------------------------------------------------
  // 13. ANIMASI 10: PROSES KERJA (LINE DRAW ON SCROLL & STEP GLOW)
  // --------------------------------------------------------------------------
  const workflowSection = document.getElementById('proses');
  const activeLine = document.querySelector('.workflow-line-active');
  const workflowSteps = document.querySelectorAll('.workflow-step-item');

  if (workflowSection && activeLine && !prefersReducedMotion) {
    const onWorkflowScroll = () => {
      const rect = workflowSection.getBoundingClientRect();
      const windowH = window.innerHeight;

      // Hitung posisi scroll relatif di dalam workflow section (0 hingga 1)
      const start = windowH * 0.8;
      const totalDist = rect.height + windowH * 0.4;
      const progress = Math.max(0, Math.min(1, (start - rect.top) / totalDist));

      // Garis terlukis (dashoffset 1000 -> 0)
      const offset = 1000 - progress * 1000;
      activeLine.style.strokeDashoffset = offset;

      // Nyalakan step bubbles bertahap
      const thresholds = [0.1, 0.28, 0.48, 0.68, 0.88];
      workflowSteps.forEach((step, idx) => {
        if (progress >= thresholds[idx]) {
          step.classList.add('active');
        } else {
          step.classList.remove('active');
        }
      });
    };

    window.addEventListener('scroll', onWorkflowScroll, { passive: true });
    onWorkflowScroll();
  }

  // --------------------------------------------------------------------------
  // 14. TOMBOL KEMBALI KE ATAS
  // --------------------------------------------------------------------------
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
});
