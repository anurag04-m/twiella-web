// Twiella marketing site — no build step, no framework. Small, focused
// behaviors only: mobile nav, scroll-reveal, footer year, and a
// front-end-only waitlist form (see note below on wiring it up for real).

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

  // --- Waitlist form --------------------------------------------------
  // Front-end only for now: validates the email and stores it in
  // localStorage so nothing is lost before a real signup endpoint exists.
  // TODO: once twiella-api exposes a waitlist endpoint, POST to it here
  // instead of (or in addition to) localStorage.
  const form = document.getElementById('waitlistForm');
  const emailInput = document.getElementById('waitlistEmail');
  const message = document.getElementById('waitlistMessage');

  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setMessage(text, isError) {
    if (!message) return;
    message.textContent = text;
    message.classList.toggle('is-error', Boolean(isError));
  }

  if (form && emailInput) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const email = emailInput.value.trim();

      if (!EMAIL_PATTERN.test(email)) {
        setMessage('That doesn\u2019t look like a valid email \u2014 mind double-checking?', true);
        return;
      }

      try {
        const key = 'twiella_waitlist_emails';
        const existing = JSON.parse(window.localStorage.getItem(key) || '[]');
        if (!existing.includes(email)) {
          existing.push(email);
          window.localStorage.setItem(key, JSON.stringify(existing));
        }
      } catch (_err) {
        // localStorage can fail (private browsing, storage full, etc).
        // Not fatal \u2014 we still confirm to the user below.
      }

      setMessage('You\u2019re on the list! We\u2019ll email you the moment Twiella opens up. \uD83D\uDC9E', false);
      form.reset();
    });
  }
})();
