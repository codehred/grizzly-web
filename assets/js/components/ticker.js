/**
 * ticker.js · Cinta infinita de temas matemáticos (#tk).
 */

import { TICKER_TOPICS } from '../config/site-config.js';
import { $ } from '../core/dom.js';

export function initTicker() {
  const ticker = $('#tk');
  if (!ticker) return;

  const track = document.createElement('div');
  track.className = 'ticker-track';

  TICKER_TOPICS.forEach((topic) => {
    const item = document.createElement('span');
    item.textContent = topic;
    track.appendChild(item);
  });

  // Duplicamos la pista para bucle continuo sin saltos
  ticker.replaceChildren(track, track.cloneNode(true));
}
