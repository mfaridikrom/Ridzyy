/**
 * ==========================================================================
 * PORTOFOLIO M FARID IKROM — NETWORK ENGINEER
 * Gaya Navy-Blue Night: parallax hero, letter door, carousel, scrollspy
 * Pure Vanilla JavaScript, prefers-reduced-motion support
 * ==========================================================================
 */
(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Lucide icons ---------- */
  function initIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  /* ---------- Bubble cursor follower ---------- */
  function initBubbleCursor() {
    var bubble = document.getElementById('bubble-cursor');
    if (!bubble || prefersReducedMotion) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    var mouseX = -100, mouseY = -100, x = -100, y = -100, raf = null;

    function loop() {
      x += (mouseX - x) * 0.18;
      y += (mouseY - y) * 0.18;
      bubble.style.transform = 'translate(' + (x - bubble.offsetWidth / 2) + 'px,' + (y - bubble.offsetHeight / 2) + 'px)';
      raf = requestAnimationFrame(loop);
    }

    document.addEventListener('mousemove', function (e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      bubble.classList.add('is-on');
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });

    document.addEventListener('mouseleave', function () {
      bubble.classList.remove('is-on');
    });

    document.querySelectorAll('a, button, input, textarea, .work-card, .folder').forEach(function (el) {
      el.addEventListener('mouseenter', function () { bubble.classList.add('is-grow'); });
      el.addEventListener('mouseleave', function () { bubble.classList.remove('is-grow'); });
    });
  }

  /* ---------- Mobile nav ---------- */
  function initMobileNav() {
    var btn = document.getElementById('hamburger-btn');
    var menu = document.getElementById('nav-menu');
    if (!btn || !menu) return;

    function close() {
      menu.classList.remove('is-open');
      btn.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
    }

    btn.addEventListener('click', function () {
      var open = menu.classList.toggle('is-open');
      btn.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', close);
    });

    document.addEventListener('click', function (e) {
      if (!e.target.closest('.pill-nav')) close();
    });
  }

  /* ---------- Scrollspy ---------- */
  function initScrollspy() {
    var links = document.querySelectorAll('.nav-link[data-section]');
    if (!links.length) return;

    var map = {};
    links.forEach(function (l) { map[l.getAttribute('data-section')] = l; });

    function setActive(id) {
      links.forEach(function (l) { l.classList.remove('is-active'); });
      if (map[id]) map[id].classList.add('is-active');
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

    ['beranda', 'tentang', 'portofolio', 'kontak'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  }

  /* ---------- Hero reveal + parallax ---------- */
  function initHero() {
    var titleWrap = document.querySelector('.hero-title-wrap');
    var subtitle = document.querySelector('.hero-subtitle');
    var cta = document.querySelector('.hero-cta-group');
    var hero = document.querySelector('.hero');
    var layers = document.querySelectorAll('.hero-layer');

    // Reveal on load / first scroll
    function reveal() {
      if (titleWrap) titleWrap.classList.add('is-visible');
      if (subtitle) subtitle.classList.add('is-visible');
      if (cta) cta.classList.add('is-visible');
    }
    if (prefersReducedMotion) { reveal(); return; }
    setTimeout(reveal, 250);

    if (!hero || !layers.length) return;

    var target = 0, current = 0, raf = null;

    function loop() {
      current += (target - current) * 0.08;
      layers.forEach(function (layer) {
        var speed = parseFloat(layer.getAttribute('data-speed') || '0');
        layer.style.transform = 'translate3d(0,' + (current * speed) + 'px,0)';
      });
      if (Math.abs(target - current) > 0.1) {
        raf = requestAnimationFrame(loop);
      } else {
        raf = null;
      }
    }

    window.addEventListener('scroll', function () {
      var rect = hero.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        target = -rect.top;
        if (!raf) raf = requestAnimationFrame(loop);
      }
    }, { passive: true });
  }

  /* ---------- Fade-up reveal ---------- */
  function initReveal() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- Folder widget ---------- */
  function initFolders() {
    document.querySelectorAll('.folder-widget').forEach(function (widget) {
      var btn = widget.querySelector('.folder');
      var list = widget.querySelector('.folder-items');
      if (!btn || !list) return;
      btn.addEventListener('click', function () {
        var expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        list.hidden = expanded;
      });
    });
  }

  /* ---------- Letter door ---------- */
  function initLetterDoor() {
    var door = document.getElementById('letter-door');
    var reveal = door ? door.querySelector('.door-reveal') : null;
    var letters = door ? door.querySelectorAll('.door-letter') : [];
    var track = door ? door.querySelector('.letter-door-track') : null;
    if (!door || !reveal || !track) return;

    letters.forEach(function (letter) {
      letter.addEventListener('click', function () {
        letters.forEach(function (l) {
          l.classList.remove('is-selected');
          l.setAttribute('aria-checked', 'false');
        });
        letter.classList.add('is-selected');
        letter.setAttribute('aria-checked', 'true');
        // Nudge the scroll forward so the door starts opening
        var trackRect = track.getBoundingClientRect();
        var docTop = window.scrollY + trackRect.top;
        var targetY = docTop + (track.offsetHeight - window.innerHeight) * 0.35;
        window.scrollTo({ top: targetY, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      });
    });

    if (prefersReducedMotion) {
      reveal.style.transform = 'translate(-50%,-50%) scale(0)';
      return;
    }

    var ticking = false;
    function update() {
      ticking = false;
      var rect = track.getBoundingClientRect();
      var total = track.offsetHeight - window.innerHeight;
      var progress = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      // Curved white reveal: scale grows with an ease curve
      var eased = Math.pow(progress, 1.35);
      reveal.style.transform = 'translate(-50%,-50%) scale(' + (eased * 2.6) + ')';
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  /* ---------- Portfolio tabs + carousel ---------- */
  function initPortfolio() {
    var tabs = document.querySelectorAll('.tab-pill[data-tab]');
    var track = document.getElementById('carousel-track');
    var prevBtn = document.getElementById('carousel-prev');
    var nextBtn = document.getElementById('carousel-next');
    if (!track) return;

    var cards = Array.prototype.slice.call(track.querySelectorAll('.work-card'));

    function applyTab(category) {
      cards.forEach(function (card) {
        card.hidden = card.getAttribute('data-category') !== category;
      });
      track.scrollLeft = 0;
      updateButtons();
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        tabs.forEach(function (t) {
          t.classList.remove('is-active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');
        applyTab(tab.getAttribute('data-tab'));
      });
    });

    function cardStep() {
      var visible = cards.filter(function (c) { return !c.hidden; });
      if (!visible.length) return 320;
      var style = window.getComputedStyle(track);
      var gap = parseFloat(style.columnGap || style.gap || '24') || 24;
      return visible[0].offsetWidth + gap;
    }

    function updateButtons() {
      if (!prevBtn || !nextBtn) return;
      var maxScroll = track.scrollWidth - track.clientWidth;
      prevBtn.disabled = track.scrollLeft <= 4;
      nextBtn.disabled = track.scrollLeft >= maxScroll - 4;
    }

    if (prevBtn) prevBtn.addEventListener('click', function () {
      track.scrollBy({ left: -cardStep(), behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
    if (nextBtn) nextBtn.addEventListener('click', function () {
      track.scrollBy({ left: cardStep(), behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });

    track.addEventListener('scroll', function () {
      requestAnimationFrame(updateButtons);
    }, { passive: true });
    window.addEventListener('resize', updateButtons);
    updateButtons();
  }

  /* ---------- Contact form -> WhatsApp ---------- */
  function initContactForm() {
    var form = document.getElementById('contact-form');
    var errorEl = document.getElementById('form-error');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nama = (document.getElementById('form-nama') || {}).value || '';
      var email = (document.getElementById('form-email') || {}).value || '';
      var pesan = (document.getElementById('form-pesan') || {}).value || '';
      nama = nama.trim(); email = email.trim(); pesan = pesan.trim();

      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!nama || !email || !pesan || !emailOk) {
        if (errorEl) {
          errorEl.textContent = 'Mohon isi nama, email yang valid, dan pesan terlebih dahulu.';
          errorEl.hidden = false;
        }
        return;
      }
      if (errorEl) errorEl.hidden = true;

      var text = 'Halo Farid, saya ' + nama + ' (' + email + ').\n\n' + pesan;
      var url = 'https://wa.me/6287892739547?text=' + encodeURIComponent(text);
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  /* ---------- Back to top ---------- */
  function initBackToTop() {
    var btn = document.getElementById('back-to-top');
    if (!btn) return;
    window.addEventListener('scroll', function () {
      btn.classList.toggle('is-show', window.scrollY > 600);
    }, { passive: true });
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------- Init ---------- */
  function init() {
    initIcons();
    initBubbleCursor();
    initMobileNav();
    initScrollspy();
    initHero();
    initReveal();
    initFolders();
    initLetterDoor();
    initPortfolio();
    initContactForm();
    initBackToTop();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
