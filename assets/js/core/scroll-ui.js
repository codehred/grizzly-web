/**
 * scroll-ui.js · Barra de progreso de lectura, menú fijo compacto y parallax del hero.
 */

import { $ } from './dom.js';

export function initScrollUI() {
  const progress = $('#progress');
  const nav = $('.nav');
  const hero = $('.hero');
  if (!progress && !nav && !hero) return;

  let ticking = false;

  const update = () => {
    ticking = false;
    const y = window.scrollY || window.pageYOffset;
    const max = document.documentElement.scrollHeight - window.innerHeight;

    if (progress) {
      progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    }
    if (nav) {
      nav.classList.toggle('scrolled', y > 40);
    }
    if (hero && y < hero.offsetHeight + 200) {
      hero.style.setProperty('--sy', String(Math.round(y)));
    }
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  window.addEventListener('resize', update);
  update();
}
