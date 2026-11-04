/**
 * ==========================================================================
 * PORTOFOLIO M FARID IKROM - MAIN.JS
 * Vanilla JavaScript (No Framework, No Dependency)
 * Fitur:
 * 1. Theme Toggle (Burgundy Dark / Light Mode) + LocalStorage
 * 2. Mobile Hamburger Menu Toggle
 * 3. Hero Typing Effect dengan Fallback prefers-reduced-motion
 * 4. Scroll Reveal Animations (IntersectionObserver)
 * 5. Active Navbar Link Highlighter on Scroll
 * 6. Smooth Back to Top Scroll
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. TEMA TAMPILAN (DARK / LIGHT MODE DENGAN LOCALSTORAGE)
  // --------------------------------------------------------------------------
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIcon = themeToggleBtn ? themeToggleBtn.querySelector('i') : null;
  const STORAGE_KEY = 'mfi_portfolio_theme';

  // Cek tema tersimpan di localStorage atau preferensi sistem
  const getSavedTheme = () => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return saved;
    // Default: dark mode (burgundy & gold)
    return 'dark';
  };

  const applyTheme = (theme) => {
    if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
      if (themeIcon) {
        themeIcon.className = 'fa-solid fa-moon';
      }
      if (themeToggleBtn) {
        themeToggleBtn.setAttribute('aria-label', 'Beralih ke tema gelap (Burgundy & Gold)');
        themeToggleBtn.setAttribute('title', 'Beralih ke mode gelap');
      }
    } else {
      document.documentElement.removeAttribute('data-theme');
      if (themeIcon) {
        themeIcon.className = 'fa-solid fa-sun';
      }
      if (themeToggleBtn) {
        themeToggleBtn.setAttribute('aria-label', 'Beralih ke tema terang (Krem)');
        themeToggleBtn.setAttribute('title', 'Beralih ke mode terang');
      }
    }
  };

  // Inisialisasi tema saat load
  let currentTheme = getSavedTheme();
  applyTheme(currentTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
      localStorage.setItem(STORAGE_KEY, currentTheme);
      applyTheme(currentTheme);
    });
  }

  // --------------------------------------------------------------------------
  // 2. MOBILE HAMBURGER MENU
  // --------------------------------------------------------------------------
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  const toggleMobileMenu = (forceClose = false) => {
    if (!hamburgerBtn || !navMenu) return;

    const isOpen = forceClose ? false : !navMenu.classList.contains('open');
    navMenu.classList.toggle('open', isOpen);
    hamburgerBtn.classList.toggle('active', isOpen);
    hamburgerBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  };

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMobileMenu();
    });
  }

  // Tutup menu mobile ketika link ditekan
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      toggleMobileMenu(true);
    });
  });

  // Tutup menu jika klik di luar area menu
  document.addEventListener('click', (e) => {
    if (navMenu && navMenu.classList.contains('open')) {
      if (!navMenu.contains(e.target) && !hamburgerBtn.contains(e.target)) {
        toggleMobileMenu(true);
      }
    }
  });

  // --------------------------------------------------------------------------
  // 3. TYPING EFFECT PADA HERO SECTION
  // --------------------------------------------------------------------------
  const typingTarget = document.getElementById('typing-text');
  const words = [
    'Mahasiswa Ilmu Komputer',
    'Web Enthusiast',
    'Creative Problem Solver',
    'Front-End Explorer'
  ];

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (typingTarget) {
    if (prefersReducedMotion) {
      // Jika pengguna memilih kurangi animasi, tampilkan teks pertama secara statis
      typingTarget.textContent = words[0];
    } else {
      let wordIndex = 0;
      let charIndex = 0;
      let isDeleting = false;
      const typeSpeed = 90;
      const deleteSpeed = 45;
      const pauseEnd = 1600;
      const pauseStart = 450;

      const typeLoop = () => {
        const currentWord = words[wordIndex];

        if (isDeleting) {
          charIndex--;
          typingTarget.textContent = currentWord.substring(0, charIndex);
        } else {
          charIndex++;
          typingTarget.textContent = currentWord.substring(0, charIndex);
        }

        let delay = isDeleting ? deleteSpeed : typeSpeed;

        if (!isDeleting && charIndex === currentWord.length) {
          // Selesai mengetik satu kata, tunggu sejenak sebelum menghapus
          delay = pauseEnd;
          isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
          // Selesai menghapus, lanjut ke kata berikutnya
          isDeleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          delay = pauseStart;
        }

        setTimeout(typeLoop, delay);
      };

      // Mulai efek ketik
      setTimeout(typeLoop, 500);
    }
  }

  // --------------------------------------------------------------------------
  // 4. ACTIVE NAVBAR LINK HIGHLIGHTER ON SCROLL
  // --------------------------------------------------------------------------
  const sections = document.querySelectorAll('section[id]');

  const highlightNavOnScroll = () => {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;
    const navOffset = 120; // Offset kompensasi tinggi navbar

    sections.forEach((section) => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - navOffset;
      const sectionId = section.getAttribute('id');
      const matchingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

      if (matchingLink) {
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
          matchingLink.classList.add('active');
        } else {
          matchingLink.classList.remove('active');
        }
      }
    });
  };

  window.addEventListener('scroll', highlightNavOnScroll, { passive: true });
  highlightNavOnScroll(); // Run saat awal load

  // --------------------------------------------------------------------------
  // 5. SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
  // --------------------------------------------------------------------------
  const revealElements = document.querySelectorAll('.reveal');

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            // Unobserve setelah animasi muncul satu kali
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: '0px 0px -40px 0px',
        threshold: 0.12
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    // Fallback langsung tampilkan semua elemen
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  // --------------------------------------------------------------------------
  // 6. TOMBOL KEMBALI KE ATAS (BACK TO TOP)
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

