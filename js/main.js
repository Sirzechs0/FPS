/* ============================================================
   FILMING PASCIAN STORIES — Main JavaScript
   ============================================================ */

// ─── Page Loader ───────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const loader = document.getElementById('page-loader');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('hidden'), 800);
    });
    // Fallback if load event already fired
    if (document.readyState === 'complete') {
      setTimeout(() => loader.classList.add('hidden'), 800);
    }
  }

  initNav();
  initReveal();
  initFilmStrip();
  initCounters();
  initGalleryFilter();
  initContactForm();
  setActiveNav();
  initShutterTransitions();
});

// ─── Navigation ────────────────────────────────────────────
function initNav() {
  const navbar  = document.getElementById('navbar');
  const hamburger = document.querySelector('.nav-hamburger');
  const mobileMenu = document.querySelector('.nav-mobile-menu');

  // Scroll effect
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 40);

    // Hide on scroll down, show on scroll up
    if (y > lastScroll + 10 && y > 200) {
      navbar.style.transform = 'translateY(-100%)';
    } else if (y < lastScroll - 5) {
      navbar.style.transform = 'translateY(0)';
    }
    lastScroll = y;
  });

  // Hamburger toggle
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const open = hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });

    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }
}

// ─── Set Active Nav Link ───────────────────────────────────
function setActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .nav-mobile-menu a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
}

// ─── Scroll Reveal ─────────────────────────────────────────
function initReveal() {
  const targets = document.querySelectorAll('[data-reveal]');
  if (!targets.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  targets.forEach(t => observer.observe(t));

  // Stagger children
  document.querySelectorAll('.stagger-children').forEach(el => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('animated'); obs.unobserve(e.target); }
      });
    }, { threshold: 0.1 });
    obs.observe(el);
  });
}

// ─── Film Strip Marquee ────────────────────────────────────
function initFilmStrip() {
  const track = document.querySelector('.film-marquee-track');
  if (!track) return;
  // Clone content for infinite scroll
  const content = track.innerHTML;
  track.innerHTML = content + content;
}

// ─── Stat Counters ─────────────────────────────────────────
function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const duration = 1600;
      const start = performance.now();

      const animate = (now) => {
        const t = Math.min((now - start) / duration, 1);
        const ease = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.floor(ease * target) + suffix;
        if (t < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

// ─── Gallery Filter ────────────────────────────────────────
function initGalleryFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const items = document.querySelectorAll('.masonry-item[data-category]');
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      items.forEach(item => {
        const show = filter === 'all' || item.dataset.category === filter;
        item.style.opacity = '0';
        item.style.transform = 'scale(0.95)';
        setTimeout(() => {
          item.style.display = show ? '' : 'none';
          if (show) {
            requestAnimationFrame(() => {
              item.style.opacity = '1';
              item.style.transform = 'scale(1)';
            });
          }
        }, 200);
      });
    });
  });
}

// ─── Contact Form ──────────────────────────────────────────
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('.form-submit');
    btn.textContent = 'SENDING...';
    btn.style.opacity = '0.7';

    setTimeout(() => {
      btn.textContent = '✓ MESSAGE SENT';
      btn.style.opacity = '1';
      btn.style.background = '#2a7a2a';
      btn.style.borderColor = '#2a7a2a';
      form.reset();
      setTimeout(() => {
        btn.textContent = 'SEND MESSAGE';
        btn.style.background = '';
        btn.style.borderColor = '';
      }, 3500);
    }, 1800);
  });
}

// ─── Page Transition (Shutter) ─────────────────────────────
function initShuteTransitions() {
  const shutter = document.querySelector('.shutter');
  if (!shutter) return;

  // Animate in on page load
  gsapShutterIn(shutter);

  // On nav link click, animate out then navigate
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto')) return;
    if (!href.endsWith('.html')) return;

    link.addEventListener('click', (e) => {
      if (e.ctrlKey || e.metaKey) return;
      e.preventDefault();
      gsapShutterOut(shutter, () => window.location.href = href);
    });
  });
}

function gsapShutterIn(el) {
  el.style.transformOrigin = 'top';
  el.style.transition = 'transform 0.6s cubic-bezier(0.4,0,0.2,1)';
  el.style.transform = 'scaleY(0)';
}

function gsapShutterOut(el, callback) {
  el.style.transformOrigin = 'bottom';
  el.style.transition = 'transform 0.5s cubic-bezier(0.4,0,0.2,1)';
  el.style.transform = 'scaleY(1)';
  setTimeout(callback, 500);
}

// ─── Typing Effect ─────────────────────────────────────────
function typeWriter(element, text, speed = 80, callback) {
  if (!element) return;
  element.textContent = '';
  let i = 0;
  const interval = setInterval(() => {
    element.textContent += text[i];
    i++;
    if (i >= text.length) {
      clearInterval(interval);
      if (callback) callback();
    }
  }, speed);
}

// ─── Parallax ──────────────────────────────────────────────
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  document.querySelectorAll('[data-parallax]').forEach(el => {
    const speed = parseFloat(el.dataset.parallax) || 0.3;
    el.style.transform = `translateY(${y * speed}px)`;
  });
});

// ─── Cursor Glow (desktop only) ───────────────────────────
if (window.matchMedia('(pointer: fine)').matches) {
  const glow = document.createElement('div');
  glow.id = 'cursor-glow';
  glow.style.cssText = `
    position: fixed;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(212,175,55,0.06) 0%, transparent 70%);
    pointer-events: none;
    z-index: 0;
    transform: translate(-50%, -50%);
    transition: opacity 0.3s ease;
  `;
  document.body.appendChild(glow);

  document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  });
}

// ─── Smooth hash scroll ───────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});