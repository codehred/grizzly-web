/**
 * mascot-stage.js · Oso interactivo (cambio manual y automático), vidas y contador de monedas.
 */

import { MASCOT_CONFIG, MASCOT_MESSAGES, MASCOT_MOODS } from '../config/site-config.js';
import { $, $$, createIcon, replayClass, setBear } from '../core/dom.js';
import { REDUCE_MOTION, onVisibilityChange } from '../core/motion.js?v=2.2';

function initCoinCounter() {
  const coins = $('#coins');
  const stats = $('.stats');
  if (!coins || !stats) return;

  let completed = false;
  const { targetCoins, coinDurationMs } = MASCOT_CONFIG;

  const animateCoins = () => {
    if (completed) return;
    completed = true;

    if (REDUCE_MOTION) {
      coins.textContent = String(targetCoins);
      return;
    }

    const start = window.performance.now();
    const update = (now) => {
      const progress = Math.min((now - start) / coinDurationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      coins.textContent = String(Math.round(targetCoins * eased));
      if (progress < 1) window.requestAnimationFrame(update);
    };
    update(start);
  };

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(
      (entries, observer) => {
        if (entries[0].isIntersecting) {
          observer.disconnect();
          animateCoins();
        }
      },
      { threshold: 0.5 },
    ).observe(stats);
  } else {
    animateCoins();
  }
}

export function initMascotStage() {
  const bear = $('#bear');
  const bubble = $('#bub');
  const hearts = $('#hs');
  if (!bear || !bubble || !hearts) return;

  const stage = $('.stage');
  const buttons = $$('.mood button');

  let moodIndex = 0;
  let moodTimer = null;
  let stageVisible = true;
  let stageHovered = false;

  const renderHearts = (count) => {
    hearts.replaceChildren();
    for (let i = 0; i < 3; i += 1) {
      hearts.appendChild(createIcon('#hc', 30, 30, i < count ? '' : 'lost'));
    }
  };

  const setMood = (mood, animate = false) => {
    if (!Object.prototype.hasOwnProperty.call(MASCOT_MESSAGES, mood)) return;

    moodIndex = Math.max(0, MASCOT_MOODS.indexOf(mood));
    bear.dataset.mood = mood;
    setBear(bear, mood);
    bubble.textContent = MASCOT_MESSAGES[mood];

    if (animate) {
      replayClass(bear, 'swap');
      replayClass(bubble, 'swap');
    }

    renderHearts(mood === 'triste' ? 2 : 3);
    buttons.forEach((button) => {
      button.setAttribute('aria-pressed', button.dataset.m === mood ? 'true' : 'false');
    });
  };

  const stopMoodCycle = () => {
    if (moodTimer !== null) {
      window.clearInterval(moodTimer);
      moodTimer = null;
    }
  };

  const startMoodCycle = () => {
    if (REDUCE_MOTION || document.hidden || !stageVisible || stageHovered || moodTimer !== null) {
      return;
    }
    moodTimer = window.setInterval(() => {
      const next = MASCOT_MOODS[(moodIndex + 1) % MASCOT_MOODS.length];
      setMood(next, true);
    }, MASCOT_CONFIG.cycleMs);
  };

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      setMood(button.dataset.m, true);
      stopMoodCycle();
      startMoodCycle();
    });
  });

  setMood('guia', false);

  if (!REDUCE_MOTION) {
    if (stage) {
      stage.addEventListener('mouseenter', () => {
        stageHovered = true;
        stopMoodCycle();
      });
      stage.addEventListener('mouseleave', () => {
        stageHovered = false;
        startMoodCycle();
      });

      if ('IntersectionObserver' in window) {
        stageVisible = false;
        new IntersectionObserver(
          (entries) => {
            stageVisible = entries[0].isIntersecting;
            if (stageVisible) startMoodCycle();
            else stopMoodCycle();
          },
          { threshold: 0.2 },
        ).observe(stage);
      } else {
        startMoodCycle();
      }
    } else {
      startMoodCycle();
    }

    onVisibilityChange(startMoodCycle, stopMoodCycle);
  }

  initCoinCounter();
}
