/* ═══════════════════════════════════════════
   XENON PORTFOLIO — script.js
   ═══════════════════════════════════════════ */

/* ── NAVBAR: scroll shadow + active link highlight ── */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  highlightNavLink();
});

/* ── HAMBURGER MENU ── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileMenu.classList.toggle('open');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
  });
});

/* ── SCROLL REVEAL ── */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

revealEls.forEach(el => revealObserver.observe(el));

/* ── ACTIVE NAV LINK ── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

function highlightNavLink() {
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 100;
    if (window.scrollY >= top) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.style.opacity = '1';
    if (link.getAttribute('href') === `#${current}`) {
      link.style.opacity = '0.5';
    }
  });
}

/* ── SMOOTH SCROLL OFFSET (accounts for fixed nav) ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const navH = document.getElementById('navbar').offsetHeight;
    const targetY = target.getBoundingClientRect().top + window.scrollY - navH;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  });
});

/* ── THUMBNAIL HOVER: lift card ── */
document.querySelectorAll('.thumb-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'translateY(-4px)';
    card.style.transition = 'transform 0.3s ease';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'translateY(0)';
  });
});

/* ── SCROLL DOWN indicator pulse on home only ── */
window.addEventListener('scroll', () => {
  const indicator = document.querySelector('.scroll-indicator');
  if (!indicator) return;
  if (window.scrollY > 60) {
    indicator.style.opacity = '0';
    indicator.style.transition = 'opacity 0.4s ease';
  } else {
    indicator.style.opacity = '1';
  }
});

/* ── INIT ── */
highlightNavLink();
