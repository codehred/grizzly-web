/**
 * reveal.js · Aparición escalonada al hacer scroll (.rv / [data-reveal]).
 */

import { $$ } from './dom.js';

export function initReveal() {
  const elements = $$('.rv, [data-reveal]');
  if (!elements.length) return;

  elements.forEach((element) => {
    if (!element.parentElement) return;
    const siblings = $$(':scope > .rv', element.parentElement);
    const position = siblings.indexOf(element);
    if (position > 0) {
      element.style.setProperty('--d', `${Math.min(position, 6) * 0.1}s`);
    }
  });

  const reveal = (element) => {
    element.classList.add('in');
    window.setTimeout(() => {
      element.style.removeProperty('--d');
    }, 1500);
  };

  if (!('IntersectionObserver' in window)) {
    elements.forEach(reveal);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          reveal(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
  );

  elements.forEach((element) => observer.observe(element));
}
