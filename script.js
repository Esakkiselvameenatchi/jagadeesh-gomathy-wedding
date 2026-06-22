/* =====================================================
   WEDDING INVITATION SCRIPT — ALL ANIMATIONS
   B. Jagadeesh ♥ U. Gomathy | June 25, 2026
   ===================================================== */

'use strict';

window.addEventListener("load", () => {
    const music = document.getElementById("bgMusic");

    if (music) {
        music.play().catch(() => {
            document.addEventListener("click", () => {
                music.play();
            }, { once: true });
        });
    }
});

/* ========================================
   ANIMATION 1 — INTRO CURTAIN OVERLAY
   ======================================== */
(function initIntro() {
  const overlay = document.getElementById('introOverlay');
  if (!overlay) return;

  // After a short display, open the curtains
  setTimeout(function () {
    overlay.classList.add('open');
  }, 600);

  // Fully remove after curtain exits + fade
  setTimeout(function () {
    overlay.style.display = 'none';
  }, 2000);
})();

/* ========================================
   ANIMATION 2 — PARALLAX BACKGROUNDS
   ======================================== */
(function initParallax() {
  const items = [
    { bg: document.getElementById('parallaxCouple'), section: document.getElementById('couple'), speed: 0.3 },
    { bg: document.getElementById('parallaxRsvp'),   section: document.getElementById('rsvp'),   speed: 0.25 }
  ];

  function updateParallax() {
    const scrollY = window.pageYOffset;
    items.forEach(function (item) {
      if (!item.bg || !item.section) return;
      const rect   = item.section.getBoundingClientRect();
      const inView = rect.bottom > 0 && rect.top < window.innerHeight;
      if (!inView) return;

      const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * item.speed;
      item.bg.querySelector('.parallax-img').style.transform =
        'translateY(' + offset + 'px)';
    });
  }

  let ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) {
      requestAnimationFrame(function () {
        updateParallax();
        ticking = false;
      });
      ticking = true;
    }
  });

  updateParallax(); // Initial call
})();

/* ========================================
   FLOATING PETALS (Enhanced)
   ======================================== */
(function initPetals() {
  const wrap = document.getElementById('petals');
  if (!wrap) return;

  const config = [
    { symbol: '🌸', class: 'petal-rose' },
    { symbol: '🌺', class: 'petal-rose' },
    { symbol: '✨', class: 'petal-gold' },
    { symbol: '🏵️', class: 'petal-gold' },
    { symbol: '💐', class: 'petal-rose' },
    { symbol: '🪷', class: 'petal-pale' },
    { symbol: '🌼', class: 'petal-gold' },
    { symbol: '❧',  class: 'petal-gold' },
    { symbol: '❦',  class: 'petal-pale' },
    { symbol: '🌹', class: 'petal-rose' },
  ];

  function spawnPetal() {
    const cfg = config[Math.floor(Math.random() * config.length)];
    const el  = document.createElement('span');
    el.classList.add('petal', cfg.class);
    el.textContent              = cfg.symbol;
    el.style.left               = (Math.random() * 100) + 'vw';
    el.style.fontSize           = (10 + Math.random() * 16) + 'px';
    el.style.animationDuration  = (9 + Math.random() * 14) + 's';
    el.style.animationDelay     = (Math.random() * 3) + 's';
    el.style.opacity            = '0';
    wrap.appendChild(el);
    setTimeout(function () { el.remove(); }, 25000);
  }

  // Initial burst
  for (let i = 0; i < 6; i++) spawnPetal();
  setInterval(spawnPetal, 750);
})();

/* ========================================
   NAVBAR — scroll + mobile toggle
   ======================================== */
(function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks  = document.getElementById('navLinks');
  if (!navbar) return;

  let ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) {
      requestAnimationFrame(function () {
        navbar.classList.toggle('scrolled', window.scrollY > 80);
        ticking = false;
      });
      ticking = true;
    }
  });

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', function (e) {
      if (!navbar.contains(e.target)) {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }
})();

/* ========================================
   ANIMATION 3 — TYPEWRITER EFFECT
   ======================================== */
(function initTypewriter() {
  const el     = document.getElementById('typewriterDate');
  const cursor = document.querySelector('.typewriter-cursor');
  if (!el) return;

  const text    = 'June 25, 2026';
  let   index   = 0;
  let   started = false;

  function type() {
    if (index < text.length) {
      el.textContent += text.charAt(index);
      index++;
      setTimeout(type, 90 + Math.random() * 40);
    } else {
      // Hide cursor after typing done
      if (cursor) {
        setTimeout(function () {
          cursor.style.opacity = '0';
        }, 1500);
      }
    }
  }

  // Start typewriter when hero is visible (after intro ends)
  setTimeout(function () {
    if (!started) { started = true; type(); }
  }, 2200);
})();

/* ========================================
   COUNTDOWN TIMER
   ======================================== */
(function initCountdown() {
  const weddingDateTime = new Date('2026-06-25T07:30:00').getTime();

  const elDays    = document.getElementById('cd-days');
  const elHours   = document.getElementById('cd-hours');
  const elMins    = document.getElementById('cd-mins');
  const elSecs    = document.getElementById('cd-secs');
  const timerWrap = document.getElementById('timerWrap');
  if (!elDays || !timerWrap) return;

  function pad(n) { return String(n).padStart(2, '0'); }

  function tick() {
    const distance = weddingDateTime - Date.now();
    if (distance <= 0) {
      timerWrap.innerHTML =
        '<p style="font-family:\'Cinzel Decorative\',serif;font-size:clamp(1.2rem,3vw,2rem);color:var(--gold-pale);padding:20px;">' +
        '🎊 The Wedding Has Begun! Congratulations! 🎊</p>';
      return;
    }

    elDays.textContent  = pad(Math.floor(distance / 86400000));
    elHours.textContent = pad(Math.floor((distance % 86400000) / 3600000));
    elMins.textContent  = pad(Math.floor((distance % 3600000)  / 60000));
    elSecs.textContent  = pad(Math.floor((distance % 60000)    / 1000));
  }

  tick();
  setInterval(tick, 1000);
})();

/* ========================================
   SCROLL REVEAL ANIMATION
   ======================================== */
(function initReveal() {
  const targets = document.querySelectorAll('.reveal');
  if (!targets.length) return;

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;

      const siblings = entry.target.parentElement
        ? Array.from(entry.target.parentElement.querySelectorAll('.reveal'))
        : [];
      const delay = Math.max(0, siblings.indexOf(entry.target)) * 130;

      setTimeout(function () {
        entry.target.classList.add('visible');
      }, delay);

      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(function (el) { observer.observe(el); });
})();

/* ========================================
   ANIMATION 7 — DRAW-BORDER ON EVENT CARDS
   ======================================== */
(function initDrawBorder() {
  const cards = document.querySelectorAll('.event-draw-border');
  if (!cards.length) return;

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        setTimeout(function () {
          entry.target.classList.add('border-drawn');
        }, 300);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.25 });

  cards.forEach(function (card) { observer.observe(card); });
})();

/* ========================================
   ANIMATION 8 — BUTTON RIPPLE EFFECT
   ======================================== */
(function initRipple() {
  const selectors = [
    '.btn-primary', '.btn-secondary', '.btn-gold',
    '.event-map-btn', '.venue-btn', '.whatsapp-btn', '.nav-rsvp'
  ];

  document.querySelectorAll(selectors.join(',')).forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      const rect   = btn.getBoundingClientRect();
      const size   = Math.max(rect.width, rect.height) * 2;
      const x      = e.clientX - rect.left - size / 2;
      const y      = e.clientY - rect.top  - size / 2;

      const ripple = document.createElement('span');
      ripple.classList.add('ripple-effect');
      ripple.style.cssText =
        'width:' + size + 'px;height:' + size + 'px;' +
        'left:' + x + 'px;top:' + y + 'px;';

      btn.appendChild(ripple);
      setTimeout(function () { ripple.remove(); }, 700);
    });
  });
})();

/* ========================================
   ACTIVE NAV LINK HIGHLIGHT
   ======================================== */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('#navLinks a');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      navLinks.forEach(function (link) { link.style.color = ''; });
      const active = document.querySelector('#navLinks a[href="#' + entry.target.id + '"]');
      if (active) active.style.color = 'var(--gold-light)';
    });
  }, { threshold: 0.45 });

  sections.forEach(function (sec) { observer.observe(sec); });
})();