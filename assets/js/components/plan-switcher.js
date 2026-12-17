/**
 * plan-switcher.js · Selector mensual / anual de Grizzly Pro (.sw).
 */

import { PRICING_PLANS } from '../config/site-config.js';
import { $, $$, replayClass } from '../core/dom.js';

export function initPlanSwitcher() {
  const priceEl = $('#pr');
  if (!priceEl) return;

  const periodEl = $('#pp');
  const badgeEl = $('#bdg');
  const detailEl = $('#pl');
  const buttons = $$('.sw button');

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const key = button.dataset.p;
      if (!Object.prototype.hasOwnProperty.call(PRICING_PLANS, key)) return;

      const plan = PRICING_PLANS[key];
      buttons.forEach((item) => {
        item.setAttribute('aria-pressed', item === button ? 'true' : 'false');
      });

      priceEl.textContent = plan.price;
      if (periodEl) periodEl.textContent = plan.period;
      if (badgeEl) badgeEl.textContent = plan.badge;
      if (detailEl) detailEl.textContent = plan.detail;

      replayClass(priceEl, 'flip');
    });
  });
}
