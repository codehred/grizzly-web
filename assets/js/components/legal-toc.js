/**
 * legal-toc.js · Índice desplegable en móvil y resaltado de sección activa (scroll-spy).
 */

import { $, $$ } from '../core/dom.js';

export function initLegalToc() {
  const doc = $('.doc');
  const toc = $('.toc');
  if (!doc || !toc) return;

  const links = $$('a[href^="#"]', toc);
  const sections = $$('section[id]', doc);
  const narrow = window.matchMedia('(max-width: 960px)');

  if (narrow.matches) toc.removeAttribute('open');

  links.forEach((link) => {
    link.addEventListener('click', () => {
      if (narrow.matches) toc.removeAttribute('open');
    });
  });

  const setActive = (id) => {
    links.forEach((link) => {
      if (link.getAttribute('href') === `#${id}`) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  if ('IntersectionObserver' in window && links.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-25% 0px -65% 0px' },
    );
    sections.forEach((section) => spy.observe(section));
  }
}
