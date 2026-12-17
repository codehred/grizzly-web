/**
 * mobile-nav.js · Menú desplegable accesible para pantallas móviles (<= 820px).
 */

import { $, $$ } from '../core/dom.js';

export function initMobileNav() {
  const toggle = $('#navToggle');
  const nav = $('#mainNav');
  if (!toggle || !nav) return;

  const close = () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menú de navegación');
  };

  const open = () => {
    nav.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Cerrar menú de navegación');
  };

  toggle.addEventListener('click', () => {
    if (nav.classList.contains('open')) close();
    else open();
  });

  $$('a', nav).forEach((link) => {
    link.addEventListener('click', close);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      close();
      toggle.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (!nav.classList.contains('open')) return;
    if (!nav.contains(event.target) && !toggle.contains(event.target)) {
      close();
    }
  });
}
