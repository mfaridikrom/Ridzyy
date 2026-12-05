/**
 * ==========================================================================
 * PORTOFOLIO M FARID IKROM — NETWORK ENGINEER
 * Gaya hitam + oranye: preloader dua tahap, starfield, typewriter,
 * kartu ID lanyard berayun (fisika pendulum), coverflow 3D, ikon mengorbit.
 * Vanilla JavaScript murni, menghormati prefers-reduced-motion.
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Jalankan tiap modul animasi terpisah: satu modul yang error
  // (mis. canvas diblokir ekstensi) tidak mematikan modul lainnya.
  const safe = (fn) => { try { fn(); } catch (e) { /* abaikan, modul lain tetap jalan */ } };

  // Render ikon Lucide bila CDN termuat
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }

  /* ========================================================================
     1. PRELOADER DUA TAHAP (PERSEN → "welcome to my website")
     ======================================================================== */
  const preloader = document.getElementById('preloader');
  const preloaderNum = document.getElementById('preloader-num');
  const preloaderBar = document.getElementById('preloader-bar');
  let preloaderDone = false;
  let preloaderRaf = null;

  document.body.classList.add('no-scroll');

  function finishPreloader() {
    if (preloaderDone) return;
    preloaderDone = true;
    if (preloaderRaf) cancelAnimationFrame(preloaderRaf);
    if (preloader) preloader.classList.add('done');
    document.body.classList.remove('no-scroll');
    startHeroTypewriter();
    // Hapus dari DOM setelah transisi selesai
    setTimeout(() => { if (preloader) preloader.remove(); }, 700);
  }

  if (!preloader || prefersReducedMotion) {
    // Tunda ke tick berikutnya: finishPreloader memanggil startHeroTypewriter
    // yang membaca const di bawah (roleEl, heroTyped). Dipanggil sinkron di
    // sini akan kena ReferenceError (TDZ) dan mematikan seluruh script.
    setTimeout(finishPreloader, 0);
  } else {
    const COUNT_MS = 1150;
    const WELCOME_MS = 650;
    const t0 = performance.now();

    function countStep(now) {
      const p = Math.min((now - t0) / COUNT_MS, 1);
      const eased = 1 - Math.pow(1 - p, 2); // easeOutQuad
      const val = Math.round(eased * 100);
      if (preloaderNum) preloaderNum.textContent = String(val);
      if (preloaderBar) preloaderBar.style.width = val + '%';
      if (p < 1) {
        preloaderRaf = requestAnimationFrame(countStep);
      } else {
        preloader.classList.add('show-welcome');
        setTimeout(finishPreloader, WELCOME_MS);
      }
    }
    preloaderRaf = requestAnimationFrame(countStep);

    // Klik untuk melewati
    preloader.addEventListener('click', finishPreloader);
    // Pengaman: paksa selesai maksimal 3,5 detik
    setTimeout(finishPreloader, 3500);
  }

  /* ========================================================================
     2. STARFIELD (LATAR BINTANG + BINTANG JATUH)
     ======================================================================== */
  safe(function initStarfield() {
    const canvas = document.getElementById('starfield');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let W = 0, H = 0, stars = [], shooting = null, nextShootAt = 0, rafId = null;

    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
      const count = Math.min(170, Math.floor((W * H) / 11000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 0.4 + Math.random() * 1.3,
        base: 0.25 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2,
        speed: 0.4 + Math.random() * 1.1
      }));
      if (prefersReducedMotion) drawStatic();
    }

    function drawStatic() {
      ctx.clearRect(0, 0, W, H);
      for (const s of stars) {
        ctx.globalAlpha = s.base;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    function spawnShooting(now) {
      const fromLeft = Math.random() > 0.5;
      shooting = {
        x: fromLeft ? -40 : W * (0.3 + Math.random() * 0.7),
        y: Math.random() * H * 0.35,
        vx: (fromLeft ? 1 : -1) * (7 + Math.random() * 4),
        vy: 3.5 + Math.random() * 2,
        life: 1
      };
      nextShootAt = now + 4000 + Math.random() * 5000;
    }

    function frame(now) {
      ctx.clearRect(0, 0, W, H);
      const t = now / 1000;
      for (const s of stars) {
        const tw = s.base * (0.65 + 0.35 * Math.sin(s.phase + t * s.speed));
        ctx.globalAlpha = Math.max(0.05, tw);
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!shooting && now > nextShootAt) spawnShooting(now);
      if (shooting) {
        const sh = shooting;
        const tailX = sh.x - sh.vx * 9;
        const tailY = sh.y - sh.vy * 9;
        const grad = ctx.createLinearGradient(sh.x, sh.y, tailX, tailY);
        grad.addColorStop(0, 'rgba(255,255,255,' + (0.9 * sh.life) + ')');
        grad.addColorStop(0.25, 'rgba(255,150,60,' + (0.55 * sh.life) + ')');
        grad.addColorStop(1, 'rgba(255,107,0,0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(sh.x, sh.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
        sh.x += sh.vx;
        sh.y += sh.vy;
        sh.life -= 0.012;
        if (sh.life <= 0 || sh.x < -120 || sh.x > W + 120 || sh.y > H + 60) shooting = null;
      }

      rafId = requestAnimationFrame(frame);
    }

    resize();
    window.addEventListener('resize', resize);

    if (!prefersReducedMotion) {
      nextShootAt = performance.now() + 2500;
      rafId = requestAnimationFrame(frame);
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          if (rafId) cancelAnimationFrame(rafId);
          rafId = null;
        } else if (!rafId) {
          rafId = requestAnimationFrame(frame);
        }
      });
    }
  });

  /* ========================================================================
     3. NAVBAR: GLASS SAAT SCROLL, MENU MOBILE, SCROLLSPY
     ======================================================================== */
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger-btn');
  const navMenu = document.getElementById('nav-menu');

  function onScrollNav() {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', onScrollNav, { passive: true });
  onScrollNav();

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      const open = navMenu.classList.toggle('open');
      hamburger.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', String(open));
    });
    navMenu.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Scrollspy
  const spyLinks = document.querySelectorAll('.nav-link[data-spy]');
  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        spyLinks.forEach((l) => l.classList.toggle('active', l.dataset.spy === entry.target.id));
      }
    });
  }, { rootMargin: '-38% 0px -55% 0px' });

  ['beranda', 'tentang', 'portofolio', 'keahlian', 'sertifikat', 'kontak'].forEach((id) => {
    const sec = document.getElementById(id);
    if (sec) spyObserver.observe(sec);
  });

  /* ========================================================================
     4. REVEAL SAAT SCROLL
     ======================================================================== */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  /* ========================================================================
     5. TYPEWRITER: NAMA HERO, ROTASI PERAN, JUDUL SEKSI
     ======================================================================== */
  function typeText(el, text, speed, done) {
    if (!el) { if (done) done(); return; }
    if (prefersReducedMotion) {
      el.textContent = text;
      if (done) done();
      return;
    }
    let i = 0;
    el.textContent = '';
    (function tick() {
      if (i <= text.length) {
        el.textContent = text.slice(0, i);
        i += 1;
        setTimeout(tick, speed);
      } else if (done) {
        done();
      }
    })();
  }

  function deleteText(el, speed, done) {
    if (!el) { if (done) done(); return; }
    let text = el.textContent;
    (function tick() {
      if (text.length > 0) {
        text = text.slice(0, -1);
        el.textContent = text;
        setTimeout(tick, speed);
      } else if (done) {
        done();
      }
    })();
  }

  // Rotasi peran di hero
  const ROLES = ['Network Engineering Student', 'Cisco & MikroTik', 'Routing & Switching', 'Subnetting & VLSM'];
  const roleEl = document.getElementById('hero-role-rotator');
  let roleIdx = 0;

  function cycleRole() {
    if (!roleEl || prefersReducedMotion) return;
    const next = ROLES[roleIdx % ROLES.length];
    roleIdx += 1;
    typeText(roleEl, next, 55, () => {
      setTimeout(() => deleteText(roleEl, 28, cycleRole), 1900);
    });
  }

  let heroTyped = false;
  function startHeroTypewriter() {
    if (heroTyped) return;
    heroTyped = true;
    const nameEl = document.getElementById('hero-typewriter');
    const name = nameEl ? (nameEl.dataset.text || 'M Farid Ikrom') : 'M Farid Ikrom';
    if (roleEl) roleEl.textContent = '';
    typeText(nameEl, name, 85, () => {
      setTimeout(cycleRole, 350);
    });
  }

  // Judul seksi: ketik sekali saat masuk viewport
  const headingObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        typeText(el, el.dataset.typewriter || '', 48);
        headingObserver.unobserve(el);
      }
    });
  }, { threshold: 0.4 });

  document.querySelectorAll('[data-typewriter]').forEach((el) => headingObserver.observe(el));

  /* ========================================================================
     6. KARTU ID LANYARD — FISIKA PENDULUM (SERET & LEMPAR)
     Kartu tergantung pada tali dari titik jangkar di atas panggung.
     Sudut θ diintegrasikan dengan gravitasi + redaman + hembusan halus;
     kartu mengikuti dengan pegas kedua (lag) agar terasa lentur.
     ======================================================================== */
  safe(function initLanyard() {
    const stage = document.getElementById('lanyard-stage');
    const card = document.getElementById('id-card');
    const strapLeft = document.getElementById('strap-left');
    const strapRight = document.getElementById('strap-right');
    const shine = card ? card.querySelector('.id-card-shine') : null;
    if (!stage || !card) return;

    stage.style.perspective = '1000px';

    const STRAP_LEN = 168;          // jarak jangkar → titik klip (px)
    const G_OVER_L = 14;            // gravitasi/panjang (periode ±1,7 dtk)
    const DAMPING = 0.22;           // redaman ayunan
    const MAX_ANGLE = 1.15;         // batas sudut saat diseret (rad)

    let stageW = 0, stageH = 0, cardW = 0, cardH = 0;
    let theta = 0.55;               // sudut awal agar langsung berayun
    let omega = 0;                  // kecepatan sudut
    let cardAngle = theta;          // sudut kartu (dengan lag pegas)
    let cardVel = 0;
    let dragging = false;
    let lastPointerAngle = theta;
    let lastPointerTime = 0;
    let tiltX = 0, tiltY = 0, targetTiltX = 0, targetTiltY = 0;
    let shineStart = performance.now() + 1800;
    let lastT = performance.now();
    let rafId = null;

    function measure() {
      stageW = stage.clientWidth;
      stageH = stage.clientHeight;
      cardW = card.offsetWidth;
      cardH = card.offsetHeight;
    }

    function anchor() {
      return { x: stageW / 2, y: 0 };
    }

    function strapPath(x1, y1, x2, y2, sag) {
      const mx = (x1 + x2) / 2 + Math.sin(theta) * 10;
      const my = (y1 + y2) / 2 + sag;
      return 'M ' + x1.toFixed(1) + ' ' + y1.toFixed(1) +
             ' Q ' + mx.toFixed(1) + ' ' + my.toFixed(1) +
             ' ' + x2.toFixed(1) + ' ' + y2.toFixed(1);
    }

    function render(now) {
      const a = anchor();
      const clipX = a.x + STRAP_LEN * Math.sin(theta);
      const clipY = a.y + STRAP_LEN * Math.cos(theta);
      const halfCard = cardH / 2 + 8;
      const cx = clipX + halfCard * Math.sin(cardAngle);
      const cy = clipY + halfCard * Math.cos(cardAngle);

      // Tali bentuk V dari dua titik atas ke klip
      if (strapLeft) strapLeft.setAttribute('d', strapPath(a.x - 46, 2, clipX, clipY, 12));
      if (strapRight) strapRight.setAttribute('d', strapPath(a.x + 46, 2, clipX, clipY, 12));

      const deg = cardAngle * (180 / Math.PI);
      card.style.transform =
        'translate(' + (cx - cardW / 2).toFixed(1) + 'px,' + (cy - cardH / 2).toFixed(1) + 'px)' +
        ' rotate(' + deg.toFixed(2) + 'deg)' +
        ' rotateY(' + tiltY.toFixed(2) + 'deg)' +
        ' rotateX(' + tiltX.toFixed(2) + 'deg)';

      // Sapuan kilau berkala
      if (shine && !prefersReducedMotion) {
        const cycle = 5600, dur = 950;
        const elapsed = (now - shineStart) % cycle;
        if (elapsed < dur) {
          const p = elapsed / dur;
          shine.style.transform = 'translateX(' + (-120 + p * 240) + '%)';
        } else {
          shine.style.transform = 'translateX(-120%)';
        }
      }
    }

    function step(now) {
      let dt = (now - lastT) / 1000;
      lastT = now;
      dt = Math.min(dt, 0.033); // batasi agar stabil

      if (!dragging) {
        if (prefersReducedMotion) {
          theta += (0 - theta) * Math.min(1, dt * 6);
          omega = 0;
          cardAngle = theta;
        } else {
          const breeze = 0.16 * Math.sin(now / 1000 * 0.55 + 1.3);
          const alpha = -G_OVER_L * Math.sin(theta) - DAMPING * omega + breeze;
          omega += alpha * dt;
          theta += omega * dt;
          // Pegas kedua: kartu mengejar sudut tali dengan sedikit lag
          const spring = (theta - cardAngle) * 26 - cardVel * 5.2;
          cardVel += spring * dt;
          cardAngle += cardVel * dt;
        }
      } else {
        cardAngle = theta;
        cardVel = 0;
      }

      // Tilt halus mengikuti kursor (desktop)
      tiltX += (targetTiltX - tiltX) * Math.min(1, dt * 8);
      tiltY += (targetTiltY - tiltY) * Math.min(1, dt * 8);

      render(now);
      rafId = requestAnimationFrame(step);
    }

    function pointerAngle(e) {
      const rect = stage.getBoundingClientRect();
      const a = anchor();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      let ang = Math.atan2(px - a.x, Math.max(py - a.y, 30));
      return Math.max(-MAX_ANGLE, Math.min(MAX_ANGLE, ang));
    }

    card.addEventListener('pointerdown', (e) => {
      dragging = true;
      card.setPointerCapture(e.pointerId);
      lastPointerAngle = pointerAngle(e);
      theta = lastPointerAngle;
      lastPointerTime = performance.now();
      omega = 0;
      e.preventDefault();
    });

    card.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const now = performance.now();
      const ang = pointerAngle(e);
      const dt = Math.max((now - lastPointerTime) / 1000, 0.008);
      const instOmega = (ang - lastPointerAngle) / dt;
      omega = omega * 0.55 + instOmega * 0.45; // haluskan kecepatan lemparan
      theta = ang;
      lastPointerAngle = ang;
      lastPointerTime = now;
    });

    function endDrag() {
      if (!dragging) return;
      dragging = false;
      omega = Math.max(-6.5, Math.min(6.5, omega)); // lemparan
      cardVel = omega * 0.6;
    }
    card.addEventListener('pointerup', endDrag);
    card.addEventListener('pointercancel', endDrag);

    // Tilt 3D mengikuti kursor di area panggung
    if (isFinePointer && !prefersReducedMotion) {
      stage.addEventListener('pointermove', (e) => {
        if (dragging) return;
        const rect = stage.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        targetTiltY = nx * 14;
        targetTiltX = -ny * 10;
      });
      stage.addEventListener('pointerleave', () => {
        targetTiltX = 0;
        targetTiltY = 0;
      });
    }

    measure();
    window.addEventListener('resize', measure);
    // Ukur ulang setelah font/gambar termuat agar tinggi kartu akurat
    window.addEventListener('load', measure);

    if (prefersReducedMotion) {
      theta = 0;
      cardAngle = 0;
      render(performance.now());
      // Tetap izinkan seret manual tanpa ayunan
      rafId = requestAnimationFrame(step);
    } else {
      rafId = requestAnimationFrame(step);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!rafId) {
        lastT = performance.now();
        rafId = requestAnimationFrame(step);
      }
    });
  });

  /* ========================================================================
     7. PORTOFOLIO — COVERFLOW 3D
     ======================================================================== */
  safe(function initCoverflow() {
    const wrap = document.getElementById('coverflow');
    if (!wrap) return;
    const cards = Array.from(wrap.querySelectorAll('.cover-card'));
    const prevBtn = document.getElementById('cover-prev');
    const nextBtn = document.getElementById('cover-next');
    const dotsBox = document.getElementById('cover-dots');
    const n = cards.length;
    let active = 0;

    // Buat titik indikator
    const dots = cards.map((_, i) => {
      const d = document.createElement('button');
      d.type = 'button';
      d.className = 'cover-dot';
      d.setAttribute('aria-label', 'Ke kartu ' + (i + 1));
      d.addEventListener('click', () => goTo(i));
      if (dotsBox) dotsBox.appendChild(d);
      return d;
    });

    function signedOffset(i) {
      let off = i - active;
      if (off > n / 2) off -= n;
      if (off < -n / 2) off += n;
      return off;
    }

    function layout() {
      cards.forEach((card, i) => {
        const off = signedOffset(i);
        const abs = Math.abs(off);
        const x = off * 60;                    // % geser horizontal
        const z = -abs * 190;                  // kedalaman
        const rot = off * -40;                 // putar Y
        const scale = 1 - abs * 0.07;
        card.style.transform =
          'translate(-50%, -50%) translateX(' + x + '%) translateZ(' + z + 'px)' +
          ' rotateY(' + rot + 'deg) scale(' + scale + ')';
        card.style.zIndex = String(20 - abs);
        card.style.opacity = abs >= 2 ? '0.35' : '1';
        card.classList.toggle('is-active', off === 0);
        card.setAttribute('aria-hidden', off === 0 ? 'false' : 'true');
        const link = card.querySelector('.cover-btn');
        if (link) link.tabIndex = off === 0 ? 0 : -1;
      });
      dots.forEach((d, i) => d.classList.toggle('active', i === active));
    }

    function goTo(i) {
      active = ((i % n) + n) % n;
      layout();
    }

    if (prevBtn) prevBtn.addEventListener('click', () => goTo(active - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(active + 1));

    cards.forEach((card, i) => {
      card.addEventListener('click', (e) => {
        if (i !== active) {
          e.preventDefault();
          goTo(i);
        }
      });
    });

    wrap.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(active - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(active + 1); }
    });

    // Geser sentuh
    let touchX = null;
    wrap.addEventListener('touchstart', (e) => {
      touchX = e.touches[0].clientX;
    }, { passive: true });
    wrap.addEventListener('touchend', (e) => {
      if (touchX === null) return;
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 42) goTo(active + (dx < 0 ? 1 : -1));
      touchX = null;
    }, { passive: true });

    layout();
  });

  /* ========================================================================
     8. KEAHLIAN — IKON MENGORBIT (ELIPS MIRING, LABEL TETAP TEGAK)
     ======================================================================== */
  safe(function initOrbit() {
    const stage = document.getElementById('orbit-stage');
    if (!stage) return;
    const items = Array.from(stage.querySelectorAll('[data-orbit]'));
    if (!items.length) return;

    const SPEED = 0.14; // rad/detik
    let angle = 0;
    let lastT = performance.now();
    let paused = false;
    let rafId = null;
    let sizes = [];

    function measure() {
      sizes = items.map((el) => ({ w: el.offsetWidth, h: el.offsetHeight }));
    }

    function place() {
      const W = stage.clientWidth;
      const H = stage.clientHeight;
      const cx = W / 2;
      const cy = H / 2;
      const rx = W * 0.40;
      const ry = H * 0.33;
      items.forEach((el, i) => {
        const a = angle + (i * Math.PI * 2) / items.length;
        const x = cx + rx * Math.cos(a);
        const y = cy + ry * Math.sin(a);
        const depth = (Math.sin(a) + 1) / 2; // 0 belakang, 1 depan
        const scale = 0.7 + depth * 0.42;
        const w = sizes[i] ? sizes[i].w : 110;
        const h = sizes[i] ? sizes[i].h : 38;
        el.style.transform =
          'translate(' + (x - w / 2).toFixed(1) + 'px,' + (y - h / 2).toFixed(1) + 'px) scale(' + scale.toFixed(3) + ')';
        el.style.opacity = (0.4 + depth * 0.6).toFixed(2);
        el.style.zIndex = String(2 + Math.round(depth * 8));
      });
    }

    function step(now) {
      const dt = Math.min((now - lastT) / 1000, 0.05);
      lastT = now;
      if (!paused) angle += SPEED * dt;
      place();
      rafId = requestAnimationFrame(step);
    }

    measure();
    place();
    window.addEventListener('resize', () => { measure(); place(); });
    window.addEventListener('load', () => { measure(); place(); });

    if (!prefersReducedMotion) {
      stage.addEventListener('mouseenter', () => { paused = true; });
      stage.addEventListener('mouseleave', () => { paused = false; });
      rafId = requestAnimationFrame(step);
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          if (rafId) cancelAnimationFrame(rafId);
          rafId = null;
        } else if (!rafId) {
          lastT = performance.now();
          rafId = requestAnimationFrame(step);
        }
      });
    }
  });

  /* ========================================================================
     9. FORM KONTAK → WHATSAPP
     ======================================================================== */
  safe(function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    const errorBox = document.getElementById('form-error');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nama = document.getElementById('form-nama').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const pesan = document.getElementById('form-pesan').value.trim();
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!nama || !emailOk || !pesan) {
        if (errorBox) errorBox.hidden = false;
        return;
      }
      if (errorBox) errorBox.hidden = true;

      const text = 'Halo Farid, saya ' + nama + ' (' + email + ').\n\n' + pesan;
      const url = 'https://wa.me/6287892739547?text=' + encodeURIComponent(text);
      window.open(url, '_blank', 'noopener');
    });
  });

  /* ========================================================================
     10. TOMBOL KEMBALI KE ATAS
     ======================================================================== */
  const backTop = document.getElementById('back-to-top');
  if (backTop) {
    window.addEventListener('scroll', () => {
      backTop.classList.toggle('show', window.scrollY > 600);
    }, { passive: true });
    backTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }
});
