/* ============================================================
   SCRIPT.JS — Prajwal Hegde Personal Profile
   Handles: theme toggle, mobile nav, scroll-reveal, gallery lightbox
   NOTE: The no-flash theme script lives inline in <head> of
         each HTML file. This file wires everything up after
         DOMContentLoaded.
   ============================================================ */

'use strict';

/* ----------------------------------------------------------
   THEME TOGGLE
   ---------------------------------------------------------- */
function initTheme() {
  const toggle = document.querySelector('.theme-toggle');
  if (!toggle) return;

  const metaThemeColor = document.querySelector('meta[name="theme-color"]');
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (metaThemeColor) {
      metaThemeColor.setAttribute(
        'content',
        theme === 'dark' ? '#121214' : '#FFFFFF'
      );
    }
  }

  function updateLabel() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    toggle.setAttribute(
      'aria-label',
      isDark ? 'Switch to light theme' : 'Switch to dark theme'
    );
  }

  updateLabel(); // Set correct label on page load

  toggle.addEventListener('click', () => {
    const html  = document.documentElement;
    const isDark = html.getAttribute('data-theme') === 'dark';
    const next  = isDark ? 'light' : 'dark';

    applyTheme(next);
    updateLabel();

    try {
      localStorage.setItem('theme', next);
    } catch (e) {
      /* localStorage blocked — silently ignore */
    }
  });

  // Follow OS-level changes while the user has no saved choice
  systemDark.addEventListener('change', (e) => {
    let saved = null;
    try {
      saved = localStorage.getItem('theme');
    } catch (err) {
      /* localStorage blocked */
    }
    if (saved !== 'dark' && saved !== 'light') {
      applyTheme(e.matches ? 'dark' : 'light');
      updateLabel();
    }
  });
}

/* ----------------------------------------------------------
   MOBILE NAVIGATION
   ---------------------------------------------------------- */
function initMobileNav() {
  const hamburger = document.querySelector('.nav-toggle');
  const mobileMenu = document.getElementById('nav-mobile-menu');
  if (!hamburger || !mobileMenu) return;

  function focusables() {
    // Header controls + menu links — the whole keyboard-reachable
    // surface while the overlay is open.
    const toggleBtn = document.querySelector('.theme-toggle');
    const items = [];
    if (toggleBtn) items.push(toggleBtn);
    items.push(hamburger);
    mobileMenu
      .querySelectorAll('a[href]')
      .forEach((a) => items.push(a));
    return items;
  }

  function openMenu() {
    hamburger.setAttribute('aria-expanded', 'true');
    hamburger.setAttribute('aria-label', 'Close navigation menu');
    mobileMenu.classList.add('is-open');
    document.body.classList.add('menu-open');

    // Move focus to first focusable item
    const firstLink = mobileMenu.querySelector('a');
    if (firstLink) firstLink.focus();
  }

  function closeMenu() {
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'Open navigation menu');
    mobileMenu.classList.remove('is-open');
    document.body.classList.remove('menu-open');
    hamburger.focus();
  }

  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
    isOpen ? closeMenu() : openMenu();
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && hamburger.getAttribute('aria-expanded') === 'true') {
      closeMenu();
    }
  });

  // Focus trap: Tab cycles through header controls + menu links only
  document.addEventListener('keydown', (e) => {
    if (
      e.key !== 'Tab' ||
      hamburger.getAttribute('aria-expanded') !== 'true'
    ) {
      return;
    }

    const items = focusables();
    if (!items.length) return;

    const currentIndex = items.indexOf(document.activeElement);

    if (e.shiftKey) {
      // Shift+Tab from the first item (or outside) → wrap to last
      if (currentIndex <= 0) {
        e.preventDefault();
        items[items.length - 1].focus();
      }
    } else {
      // Tab from the last item (or outside) → wrap to first
      if (currentIndex === -1 || currentIndex >= items.length - 1) {
        e.preventDefault();
        items[0].focus();
      }
    }
  });

  // Close on tap outside menu/hamburger
  document.addEventListener('click', (e) => {
    if (
      hamburger.getAttribute('aria-expanded') === 'true' &&
      !hamburger.contains(e.target) &&
      !mobileMenu.contains(e.target)
    ) {
      closeMenu();
    }
  });

  // Close when a nav link is clicked
  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  // Close if viewport grows to desktop width
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768 && hamburger.getAttribute('aria-expanded') === 'true') {
      closeMenu();
    }
  });
}

/* ----------------------------------------------------------
   SCROLL REVEAL
   Uses IntersectionObserver; respects prefers-reduced-motion.
   CSS applies the hidden state ONLY when the <html> element
   has the .js class (set inline in <head>), so content is
   never lost when JavaScript doesn't run.
   ---------------------------------------------------------- */
function initScrollReveal() {
  // If the user prefers reduced motion, the CSS already shows
  // elements without animation — nothing else to do here.
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;
  if (prefersReducedMotion) return;

  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  // Fallback for older browsers
  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target); // Animate only once
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -48px 0px',
    }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ----------------------------------------------------------
   GALLERY LIGHTBOX
   Progressive enhancement: each thumbnail is a plain link to
   the full image. With JS (and <dialog> support) it opens in
   an overlay with previous/next, arrow keys and Escape.
   ---------------------------------------------------------- */
function initLightbox() {
  const dialog = document.querySelector('.lightbox');
  const links = Array.from(document.querySelectorAll('.gallery-link'));
  if (!dialog || !links.length || typeof dialog.showModal !== 'function') return;

  const img = dialog.querySelector('img');
  const caption = dialog.querySelector('figcaption');
  let index = 0;
  let opener = null;

  function show(i) {
    index = (i + links.length) % links.length;
    const link = links[index];
    const thumb = link.querySelector('img');
    img.src = link.getAttribute('href');
    img.alt = thumb ? thumb.alt : '';
    caption.textContent = link.dataset.caption || '';
  }

  links.forEach((link, i) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      opener = link;
      show(i);
      dialog.showModal();
    });
  });

  dialog.querySelector('.lightbox-prev').addEventListener('click', () => show(index - 1));
  dialog.querySelector('.lightbox-next').addEventListener('click', () => show(index + 1));
  dialog.querySelector('.lightbox-close').addEventListener('click', () => dialog.close());

  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft')  { e.preventDefault(); show(index - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); show(index + 1); }
  });

  // Click on the backdrop (outside the dialog box) closes it
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });

  dialog.addEventListener('close', () => {
    img.removeAttribute('src');
    if (opener) opener.focus();
  });
}

/* ----------------------------------------------------------
   INIT
   ---------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileNav();
  initScrollReveal();
  initLightbox();
});
