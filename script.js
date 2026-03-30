

/* ═══════════════════════════════════════════
   IRAM SHAHZADI — PORTFOLIO JAVASCRIPT
   Custom cursor · Typed text · Counter
   AOS scroll · Nav · Tilt · Form handler
═══════════════════════════════════════════ */
 
document.addEventListener('DOMContentLoaded', () => {
 
  /* ────────────────────────────────
     1. CERTIFICATE IMAGES (base64)
  ──────────────────────────────── */
  // Cert images are loaded via inline data URIs injected by build script.
  // If running directly, img elements will be empty (add your own images).
 
  /* ────────────────────────────────
     2. CUSTOM CURSOR
  ──────────────────────────────── */
  const cursor     = document.getElementById('cursor');
  const cursorRing = document.getElementById('cursor-ring');
 
  if (cursor && cursorRing && window.matchMedia('(pointer: fine)').matches) {
    let mx = 0, my = 0, rx = 0, ry = 0;
 
    document.addEventListener('mousemove', e => {
      mx = e.clientX;
      my = e.clientY;
      cursor.style.left = mx + 'px';
      cursor.style.top  = my + 'px';
    });
 
    // Smooth-follow ring
    function trackRing() {
      rx += (mx - rx) * 0.11;
      ry += (my - ry) * 0.11;
      cursorRing.style.left = rx + 'px';
      cursorRing.style.top  = ry + 'px';
      requestAnimationFrame(trackRing);
    }
    trackRing();
 
    // Hover expansion
    const hoverTargets = 'a, button, .skill-card, .cert-card, .proj-card, .tag, .ps, .nav-link, .social-icon-btn, .csoc-card, .footer-soc, .tl-card';
    document.querySelectorAll(hoverTargets).forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('hovered');
        cursorRing.classList.add('hovered');
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('hovered');
        cursorRing.classList.remove('hovered');
      });
    });
  }
 
  /* ────────────────────────────────
     3. NAVBAR — scroll + hamburger
  ──────────────────────────────── */
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');
 
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });
 
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
 
  // Close menu on link click
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });
 
  /* ────────────────────────────────
     4. TYPED ROLE TEXT
  ──────────────────────────────── */
  const roles = [
    'Full-Stack Developer',
    'Mobile App Enthusiast',
    'AI & CV Engineer',
    'Frontend Specialist',
    'MERN Stack Developer',
    'UI/UX Designer',
  ];
 
  const roleEl = document.getElementById('typed-role');
  if (roleEl) {
    let roleIdx = 0, charIdx = 0, deleting = false;
 
    function typeRole() {
      const current = roles[roleIdx];
      if (!deleting) {
        roleEl.textContent = current.slice(0, ++charIdx);
        if (charIdx === current.length) {
          setTimeout(() => { deleting = true; typeRole(); }, 1800);
          return;
        }
        setTimeout(typeRole, 65);
      } else {
        roleEl.textContent = current.slice(0, --charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx  = (roleIdx + 1) % roles.length;
          setTimeout(typeRole, 350);
          return;
        }
        setTimeout(typeRole, 35);
      }
    }
    setTimeout(typeRole, 900);
  }
 
  /* ────────────────────────────────
     5. AOS — SCROLL REVEAL
  ──────────────────────────────── */
  const aosEls = document.querySelectorAll('[data-aos]');
  const aosObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-animate');
        // Uncomment next line to animate only once:
        // aosObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
 
  aosEls.forEach(el => aosObserver.observe(el));
 
  /* ────────────────────────────────
     6. STATS COUNTER ANIMATION
  ──────────────────────────────── */
  function animateCounter(el, target, duration = 1800) {
    let start   = 0;
    const step  = 16;
    const steps = duration / step;
    const inc   = target / steps;
    const timer = setInterval(() => {
      start += inc;
      if (start >= target) {
        start = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(start);
    }, step);
  }
 
  const statsEl = document.getElementById('stats-strip');
  let statsAnimated = false;
  if (statsEl) {
    const statsObserver = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && !statsAnimated) {
        statsAnimated = true;
        document.querySelectorAll('.stat-number').forEach(el => {
          animateCounter(el, parseInt(el.dataset.target));
        });
        statsObserver.disconnect();
      }
    }, { threshold: 0.5 });
    statsObserver.observe(statsEl);
  }
 
  /* ────────────────────────────────
     7. SKILL CARD — MOUSE GLOW
  ──────────────────────────────── */
  document.querySelectorAll('.skill-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r  = card.getBoundingClientRect();
      const gx = ((e.clientX - r.left) / r.width)  * 100;
      const gy = ((e.clientY - r.top)  / r.height) * 100;
      card.style.setProperty('--gx', gx + '%');
      card.style.setProperty('--gy', gy + '%');
    });
  });
 
  /* ────────────────────────────────
     8. CARD TILT EFFECT (skill cards)
  ──────────────────────────────── */
  document.querySelectorAll('[data-tilt]').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r   = card.getBoundingClientRect();
      const x   = e.clientX - r.left - r.width  / 2;
      const y   = e.clientY - r.top  - r.height / 2;
      const rx  = (-y / r.height * 12).toFixed(2);
      const ry  = ( x / r.width  * 12).toFixed(2);
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-8px) scale(1.015)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
 
  /* ────────────────────────────────
     9. NAV ACTIVE LINK — SCROLL SPY
  ──────────────────────────────── */
  const sections    = document.querySelectorAll('section[id], div.section[id]');
  const navLinksAll = document.querySelectorAll('.nav-link');
 
  const spyObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinksAll.forEach(a => a.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px' });
 
  sections.forEach(sec => spyObserver.observe(sec));
 
  // Active nav link style
  const styleTag = document.createElement('style');
  styleTag.textContent = `.nav-link.active { color: var(--text) !important; } .nav-link.active::after { width: 55% !important; }`;
  document.head.appendChild(styleTag);
 
  /* ────────────────────────────────
     10. CONTACT FORM → MAILTO
  ──────────────────────────────── */
  const formSubmit = document.getElementById('form-submit');
  if (formSubmit) {
    formSubmit.addEventListener('click', () => {
      const name  = (document.getElementById('form-name')?.value  || '').trim();
      const email = (document.getElementById('form-email')?.value || '').trim();
      const msg   = (document.getElementById('form-msg')?.value   || '').trim();
 
      if (!name || !email || !msg) {
        shakeForm();
        return;
      }
 
      const subject = encodeURIComponent(`Portfolio Contact: Message from ${name}`);
      const body    = encodeURIComponent(
        `Hi Iram,\n\nMy name is ${name} (${email}).\n\n${msg}\n\nBest regards,\n${name}`
      );
      const mailto  = `mailto:iramshahzadishahzadi892@gmail.com?subject=${subject}&body=${body}`;
 
      formSubmit.classList.add('sending');
      formSubmit.textContent = '✉️ Opening Email App...';
      window.location.href = mailto;
 
      setTimeout(() => {
        formSubmit.classList.remove('sending');
        formSubmit.innerHTML = `
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="2" y="4" width="20" height="16" rx="2"/>
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
          </svg>
          Get In Touch`;
      }, 3000);
    });
  }
 
  function shakeForm() {
    const form = document.querySelector('.form-card');
    if (!form) return;
    form.style.animation = 'shake 0.4s ease';
    setTimeout(() => form.style.animation = '', 500);
    const shakeStyle = document.createElement('style');
    shakeStyle.textContent = `@keyframes shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-8px)}40%{transform:translateX(8px)}60%{transform:translateX(-5px)}80%{transform:translateX(5px)}}`;
    document.head.appendChild(shakeStyle);
  }
 
  /* ────────────────────────────────
     11. SMOOTH SCROLL for anchor links
  ──────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72;
        window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
      }
    });
  });
 
  /* ────────────────────────────────
     12. TIMELINE ITEMS — FADE IN
  ──────────────────────────────── */
  const tlObserver = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.style.opacity = '1', i * 120);
      }
    });
  }, { threshold: 0.15 });
 
  document.querySelectorAll('.timeline-item').forEach(item => {
    item.style.opacity = '0';
    item.style.transition = 'opacity 0.6s ease';
    tlObserver.observe(item);
  });
 
  /* ────────────────────────────────
     13. PROJ CARD — FLOAT ANIMATION
  ──────────────────────────────── */
  document.querySelectorAll('.proj-card').forEach((card, i) => {
    card.style.animationDelay = (i * 0.08) + 's';
  });
 
  console.log('%c🚀 Portfolio by Iram Shahzadi', 'color:#7c5cfc;font-size:14px;font-weight:bold');
  console.log('%c💼 github.com/Iram-Shahzadii', 'color:#00e5ff;font-size:12px');
});