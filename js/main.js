// Twiella marketing site — no build step, no framework. Small, focused
// behaviors only: mobile nav, scroll-reveal, and footer year. The waitlist
// itself is a real, embedded Google Form (see index.html's
// `.google-form-embed` iframe) — Google handles its own validation and
// submission, so there's no JS to wire up for it here.

(function () {
  'use strict';

  // --- Mobile nav toggle -------------------------------------------------
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');

  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // --- Scroll reveal ------------------------------------------------------
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    // No IntersectionObserver support: just show everything.
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // --- Footer year ----------------------------------------------------
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
