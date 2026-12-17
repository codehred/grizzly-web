/**
 * word-rotator.js · Palabra animada que rota dentro del título principal (#rot).
 */

import { $, $$, replayClass } from '../core/dom.js';

export function initWordRotator() {
  const rot = $('#rot');
  if (!rot) return;

  const words = $$('span', rot);
  if (!words.length) return;

  let index = 0;

  const fit = (word) => {
    const style = window.getComputedStyle(rot);
    const padding = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
    rot.style.width = `${Math.ceil(word.offsetWidth + padding)}px`;
  };

  const sizeNow = () => fit(words[index]);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(sizeNow);
  }
  window.addEventListener('resize', sizeNow);
  window.addEventListener('load', sizeNow);
  sizeNow();

  if (words.length < 2) return;

  window.setInterval(() => {
    if (document.hidden) return;
    const outgoing = words[index];
    outgoing.classList.remove('on');
    outgoing.classList.add('out');

    index = (index + 1) % words.length;
    const incoming = words[index];
    incoming.classList.remove('out');
    incoming.classList.add('on');

    fit(incoming);
    replayClass(rot, 'bump');

    window.setTimeout(() => {
      outgoing.classList.remove('out');
    }, 650);
  }, 2600);
}
