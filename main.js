/* main.js — General English Platform Interactions */

// === NAVBAR SCROLL EFFECT ===
const navbar = document.getElementById('navbar');
const handleScroll = () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
};
window.addEventListener('scroll', handleScroll, { passive: true });

// === ACTIVE NAV LINK ON SCROLL ===
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}, { rootMargin: '-30% 0px -60% 0px' });

sections.forEach(s => sectionObserver.observe(s));

// === MOBILE MENU TOGGLE ===
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

hamburger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('active', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen.toString());
});

mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
  if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
  }
});

// === SCROLL ANIMATIONS (Intersection Observer) ===
const animateElements = document.querySelectorAll(
  '.level-card, .feature-card, .section-header, .cefr-item, .cta-card'
);

animateElements.forEach((el, i) => {
  el.classList.add('fade-in-up');
  el.style.transitionDelay = `${(i % 6) * 60}ms`;
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { rootMargin: '0px 0px -80px 0px', threshold: 0.1 });

animateElements.forEach(el => revealObserver.observe(el));

// === HERO BADGE ENTRANCE ANIMATION ===
const heroBadge = document.getElementById('hero-badge');
if (heroBadge) {
  heroBadge.style.opacity = '0';
  heroBadge.style.transform = 'translateY(-10px)';
  heroBadge.style.transition = 'opacity 0.6s ease 0.2s, transform 0.6s ease 0.2s';
  requestAnimationFrame(() => {
    heroBadge.style.opacity = '1';
    heroBadge.style.transform = 'translateY(0)';
  });
}

// === CURSOR GLOW EFFECT ON LEVEL CARDS ===
document.querySelectorAll('.level-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--mouse-x', `${x}%`);
    card.style.setProperty('--mouse-y', `${y}%`);
  });
});

// === SMOOTH SCROLL FOR ANCHOR LINKS ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// === CEFR ITEM CLICK → SCROLL TO LEVEL ===
const cefrToLevel = {
  'cefr-a0': '#level-a0',
  'cefr-a1': '#level-a1',
  'cefr-a2': '#level-a2',
  'cefr-b1': '#level-b1',
  'cefr-b2': '#level-b2',
  'cefr-c':  '#level-c1',
};

Object.entries(cefrToLevel).forEach(([cefrId, levelId]) => {
  const cefrEl = document.getElementById(cefrId);
  const levelEl = document.querySelector(levelId);
  if (cefrEl && levelEl) {
    cefrEl.style.cursor = 'pointer';
    cefrEl.addEventListener('click', () => {
      levelEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      // Highlight effect
      levelEl.style.transition = 'box-shadow 0.3s ease';
      levelEl.style.boxShadow = '0 0 0 2px rgba(124, 58, 237, 0.6), 0 16px 60px rgba(124, 58, 237, 0.25)';
      setTimeout(() => {
        levelEl.style.boxShadow = '';
      }, 2000);
    });
  }
});

// === RESOURCE CHIP HOVER SOUND EFFECT PREVENTION ===
// (no-op — ensures no sounds are triggered)

// === STATS COUNTER ANIMATION ===
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const statNumbers = entry.target.querySelectorAll('.stat-number');
      statNumbers.forEach(el => {
        const target = el.textContent;
        if (target.includes('+')) {
          const num = parseInt(target);
          animateCounter(el, 0, num, 1200, '+');
        }
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

function animateCounter(el, start, end, duration, suffix = '') {
  const startTime = performance.now();
  const update = (currentTime) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(start + (end - start) * eased);
    el.textContent = current + suffix;
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

console.log('%c🌟 General English Platform', 'font-size:20px; font-weight:bold; color:#7c3aed;');
console.log('%cBaku\'s #1 English Learning Hub', 'font-size:14px; color:#94a3b8;');
