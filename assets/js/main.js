'use strict';

/* ─────────────────────────────────────────────────────────
   PatrimônioGlobal — main.js
   Scripts compartilhados por todas as páginas.
   ───────────────────────────────────────────────────────── */

/* ── Transição suave entre páginas (fade out → fade in via CSS) ── */
(function () {
  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[href]');
    if (!link) return;

    var href = link.getAttribute('href');

    /* Só para links internos .html (não âncoras, não externos) */
    if (
      href &&
      href.indexOf('.html') !== -1 &&
      href.indexOf('http') === -1 &&
      href.indexOf('//') === -1
    ) {
      e.preventDefault();
      document.body.classList.add('is-leaving');
      setTimeout(function () {
        window.location.href = href;
      }, 220);
    }
  });
})();

/* ── Ano dinâmico no footer ── */
(function () {
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();

/* ── Menu mobile (hamburguer) ── */
(function () {
  var toggle   = document.getElementById('nav-toggle');
  var navLinks = document.getElementById('nav-links');

  if (!toggle || !navLinks) return;

  function openMenu() {
    navLinks.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Fechar menu de navegação');
    toggle.classList.add('is-active');
  }

  function closeMenu() {
    navLinks.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menu de navegação');
    toggle.classList.remove('is-active');
  }

  toggle.addEventListener('click', function () {
    var isOpen = navLinks.classList.contains('is-open');
    if (isOpen) { closeMenu(); } else { openMenu(); }
  });

  /* Fechar ao clicar em um link (UX mobile) */
  navLinks.querySelectorAll('.nav__link').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  /* Fechar ao pressionar Escape (WCAG 2.1 – §2.1.2) */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navLinks.classList.contains('is-open')) {
      closeMenu();
      toggle.focus();
    }
  });

  /* Fechar ao clicar fora do menu */
  document.addEventListener('click', function (e) {
    if (
      navLinks.classList.contains('is-open') &&
      !navLinks.contains(e.target) &&
      !toggle.contains(e.target)
    ) {
      closeMenu();
    }
  });
})();
