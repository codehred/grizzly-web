/**
 * legal-tools.js · Copiar enlace de sección, imprimir documento y botón volver arriba.
 */

import { $, $$ } from '../core/dom.js';

function createNotifier() {
  const toast = $('#toast');
  let timer = null;

  return (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      toast.classList.remove('show');
    }, 1800);
  };
}

function initSectionAnchors(doc, notify) {
  if (!navigator.clipboard || !window.isSecureContext) return;

  const sections = $$('section[id]', doc);
  sections.forEach((section) => {
    const heading = $(':scope > h2', section);
    if (!heading) return;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'anchor';
    button.textContent = '#';
    button.setAttribute('aria-label', `Copiar enlace a la sección: ${heading.textContent.trim()}`);

    button.addEventListener('click', () => {
      const url = `${window.location.origin}${window.location.pathname}#${encodeURIComponent(section.id)}`;
      navigator.clipboard.writeText(url).then(
        () => notify('Enlace copiado'),
        () => notify('No se pudo copiar el enlace'),
      );
    });

    heading.appendChild(button);
  });
}

function initPrintButtons() {
  $$('[data-print]').forEach((button) => {
    button.hidden = false;
    button.addEventListener('click', () => window.print());
  });
}

function initBackToTop() {
  const toTop = $('#toTop');
  if (!toTop) return;

  toTop.hidden = false;
  const onScroll = () => {
    toTop.classList.toggle('show', (window.scrollY || window.pageYOffset) > 700);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  toTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const skipTarget = $('#contenido');
    if (skipTarget) skipTarget.focus({ preventScroll: true });
  });
}

export function initLegalTools() {
  const doc = $('.doc');
  if (!doc) return;

  const notify = createNotifier();
  initSectionAnchors(doc, notify);
  initPrintButtons();
  initBackToTop();
}
