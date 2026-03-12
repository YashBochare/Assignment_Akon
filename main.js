/* ============================================================
   IDR — Main JavaScript
   Smooth scrolling, sticky nav, mobile menu, animations, form
   ============================================================ */

(function () {
  'use strict';

  /* ── DOM refs ── */
  const header      = document.getElementById('site-header');
  const hamburger   = document.getElementById('hamburger-btn');
  const navLinks    = document.getElementById('nav-links');
  const allNavLinks = document.querySelectorAll('.nav-link');
  const sections    = document.querySelectorAll('main section[id]');
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');

  /* ── Mobile menu toggle ── */
  hamburger.addEventListener('click', () => {
    const expanded = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', String(!expanded));
    hamburger.classList.toggle('is-active');
    navLinks.classList.toggle('is-open');
    document.body.classList.toggle('no-scroll');
  });

  /* Close menu on link click (mobile) */
  allNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.classList.remove('is-active');
      navLinks.classList.remove('is-open');
      document.body.classList.remove('no-scroll');
    });
  });

  /* ── Smooth scrolling ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      const headerOffset = header.offsetHeight + 8;
      const top = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ── Sticky header style on scroll ── */
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    header.classList.toggle('scrolled', currentScroll > 50);
    lastScroll = currentScroll;
  }, { passive: true });

  /* ── Active nav link highlight ── */
  const observerNav = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        allNavLinks.forEach(link => link.classList.remove('active'));
        const activeLink = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (activeLink) activeLink.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(sec => observerNav.observe(sec));

  /* ── Scroll-triggered fade-in ── */
  const fadeEls = document.querySelectorAll('.fade-in');
  const fadeObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  fadeEls.forEach(el => fadeObserver.observe(el));

  /* ── Contact form validation ── */
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      let valid = true;

      /* Name */
      const name = document.getElementById('contact-name');
      const errName = document.getElementById('error-name');
      if (!name.value.trim()) {
        errName.textContent = 'Please enter your name.';
        name.classList.add('input-error');
        valid = false;
      } else {
        errName.textContent = '';
        name.classList.remove('input-error');
      }

      /* Email */
      const email = document.getElementById('contact-email');
      const errEmail = document.getElementById('error-email');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email.value.trim() || !emailRegex.test(email.value.trim())) {
        errEmail.textContent = 'Please enter a valid email address.';
        email.classList.add('input-error');
        valid = false;
      } else {
        errEmail.textContent = '';
        email.classList.remove('input-error');
      }

      /* Message */
      const message = document.getElementById('contact-message');
      const errMsg = document.getElementById('error-message');
      if (!message.value.trim()) {
        errMsg.textContent = 'Please enter a message.';
        message.classList.add('input-error');
        valid = false;
      } else {
        errMsg.textContent = '';
        message.classList.remove('input-error');
      }

      if (!valid) return;

      /* Simulate submission */
      const btn = document.getElementById('contact-submit');
      btn.classList.add('is-loading');
      btn.disabled = true;

      setTimeout(() => {
        btn.classList.remove('is-loading');
        btn.disabled = false;
        contactForm.reset();
        formSuccess.classList.add('is-visible');
        setTimeout(() => formSuccess.classList.remove('is-visible'), 5000);
      }, 1200);
    });

    /* Clear errors on input */
    contactForm.querySelectorAll('input, textarea').forEach(field => {
      field.addEventListener('input', () => {
        field.classList.remove('input-error');
        const err = field.closest('.form-group').querySelector('.form-error');
        if (err) err.textContent = '';
      });
    });
  }
})();
