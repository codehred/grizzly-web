/**
 * dom.js · Utilidades seguras de manipulación DOM y SVG (sin innerHTML).
 */

import { BEAR_IMAGES } from '../config/site-config.js';

export const SVG_NS = 'http://www.w3.org/2000/svg';

export function $(selector, root = document) {
  return root.querySelector(selector);
}

export function $$(selector, root = document) {
  return Array.from(root.querySelectorAll(selector));
}

export function createSvg(tag, attributes = {}) {
  const element = document.createElementNS(SVG_NS, tag);
  for (const [name, value] of Object.entries(attributes)) {
    element.setAttribute(name, String(value));
  }
  return element;
}

export function createUse(symbol) {
  return createSvg('use', { href: symbol });
}

export function createIcon(symbol, width, height, className = '') {
  const icon = createSvg('svg', {
    width,
    height,
    'aria-hidden': 'true',
  });
  if (className) icon.setAttribute('class', className);
  icon.appendChild(createUse(symbol));
  return icon;
}

export function getSiteBasePath() {
  try {
    const modulePath = new URL(import.meta.url).pathname;
    const idx = modulePath.indexOf('assets/js/');
    if (idx !== -1) return modulePath.slice(0, idx);
  } catch {
    // Fallback a raíz
  }
  return '/';
}

export function setBear(element, mood) {
  if (!element) return;
  const src = Object.prototype.hasOwnProperty.call(BEAR_IMAGES, mood)
    ? BEAR_IMAGES[mood]
    : BEAR_IMAGES.guia;
  element.setAttribute('src', src);
}

export function replayClass(element, className) {
  if (!element) return;
  element.classList.remove(className);
  void element.getBoundingClientRect();
  element.classList.add(className);
}
