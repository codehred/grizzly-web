/**
 * phone-preview.js · Vista previa interactiva y jugable de retos dentro del teléfono (#screen).
 * - Se reproduce automáticamente si el usuario no interactúa.
 * - Si el usuario toca una respuesta, evalúa al instante con retroalimentación del oso.
 */

import { PHONE_CHALLENGES } from '../config/site-config.js';
import { $, $$, createIcon, createSvg, setBear } from '../core/dom.js';
import { REDUCE_MOTION, onVisibilityChange } from '../core/motion.js?v=2.2';

function createFractionGraphic() {
  const visual = createSvg('svg', {
    width: 110,
    height: 110,
    viewBox: '0 0 64 64',
    class: 'fraction-visual',
    'aria-hidden': 'true',
  });
  visual.appendChild(
    createSvg('circle', {
      cx: 32,
      cy: 32,
      r: 16,
      fill: 'none',
      stroke: '#E5A971',
      'stroke-width': 30,
    }),
  );
  visual.appendChild(
    createSvg('circle', {
      cx: 32,
      cy: 32,
      r: 16,
      fill: 'none',
      stroke: '#EB4335',
      'stroke-width': 30,
      'stroke-dasharray': '75.4 100.5',
    }),
  );
  return visual;
}

function createSlide(challenge, onAnswer) {
  const slide = document.createElement('div');
  slide.className = 'slide';

  const top = document.createElement('div');
  top.className = 'sl-top';

  const hearts = document.createElement('div');
  hearts.className = 'hrt';
  for (let i = 0; i < 3; i += 1) {
    hearts.appendChild(createIcon('#hc', 20, 20));
  }

  const track = document.createElement('div');
  track.className = 'track';
  track.appendChild(document.createElement('i'));
  top.append(hearts, track);

  const question = document.createElement('div');
  question.className = 'q';
  question.textContent = challenge.question;

  const visual = document.createElement('div');
  visual.className = 'vis';
  if (challenge.visual === 'fraction') {
    visual.appendChild(createFractionGraphic());
  } else {
    visual.textContent = challenge.visual;
  }

  const answers = document.createElement('div');
  answers.className = 'ans';
  challenge.answers.forEach((answer, idx) => {
    const option = document.createElement('button');
    option.type = 'button';
    option.textContent = answer;
    if (idx === challenge.correct) option.className = 'r';
    option.addEventListener('click', () => onAnswer(slide, challenge, idx, option));
    answers.appendChild(option);
  });

  const say = document.createElement('div');
  say.className = 'say';
  const bear = document.createElement('img');
  bear.alt = '';
  bear.setAttribute('aria-hidden', 'true');
  setBear(bear, challenge.mood);

  const feedback = document.createElement('p');
  feedback.textContent = challenge.feedback;
  say.append(bear, feedback);

  slide.append(top, question, visual, answers, say);
  return slide;
}

export function initPhonePreview() {
  const screen = $('#screen');
  if (!screen) return;

  let slides = [];
  let index = 0;
  let solveTimer = null;
  let slideTimer = null;
  let manualNextTimer = null;

  const clearTimers = () => {
    if (solveTimer !== null) {
      window.clearTimeout(solveTimer);
      solveTimer = null;
    }
    if (manualNextTimer !== null) {
      window.clearTimeout(manualNextTimer);
      manualNextTimer = null;
    }
  };

  const stopSlideshow = () => {
    if (slideTimer !== null) {
      window.clearInterval(slideTimer);
      slideTimer = null;
    }
  };

  const resetSlideState = (slide, challenge) => {
    slide.classList.remove('on', 'solved', 'retry');
    $$('.ans button', slide).forEach((btn) => {
      btn.classList.remove('wrong');
      btn.disabled = false;
    });
    $$('.hrt svg', slide).forEach((heart) => heart.classList.remove('lost'));
    const bear = $('.say img', slide);
    const feedback = $('.say p', slide);
    if (bear) setBear(bear, challenge.mood);
    if (feedback) feedback.textContent = challenge.feedback;
  };

  const showSlide = (targetIndex) => {
    clearTimers();
    slides.forEach((slide, idx) => resetSlideState(slide, PHONE_CHALLENGES[idx]));

    const current = slides[targetIndex];
    void current.offsetWidth;
    current.classList.add('on');

    if (REDUCE_MOTION) {
      current.classList.add('solved');
    } else {
      solveTimer = window.setTimeout(() => {
        current.classList.add('solved');
      }, 3600);
    }

    index = (targetIndex + 1) % slides.length;
  };

  const startSlideshow = () => {
    if (!REDUCE_MOTION && !document.hidden && slideTimer === null) {
      slideTimer = window.setInterval(() => showSlide(index), 7000);
    }
  };

  const handleAnswer = (slide, challenge, selectedIdx, button) => {
    if (!slide.classList.contains('on') || slide.classList.contains('solved')) return;

    clearTimers();
    stopSlideshow();

    const bear = $('.say img', slide);
    const feedback = $('.say p', slide);

    if (selectedIdx === challenge.correct) {
      slide.classList.remove('retry');
      slide.classList.add('solved');
      if (bear) setBear(bear, challenge.mood);
      if (feedback) feedback.textContent = challenge.feedback;
      $$('.ans button', slide).forEach((btn) => {
        btn.disabled = true;
      });
      manualNextTimer = window.setTimeout(() => {
        showSlide(index);
        startSlideshow();
      }, 2200);
    } else {
      button.classList.add('wrong');
      slide.classList.add('retry');
      const heartIcons = $$('.hrt svg:not(.lost)', slide);
      if (heartIcons.length > 1) {
        heartIcons[heartIcons.length - 1].classList.add('lost');
      }
      if (bear) setBear(bear, 'triste');
      if (feedback) feedback.textContent = '¡Casi! Inténtalo otra vez.';
    }
  };

  const fragment = document.createDocumentFragment();
  PHONE_CHALLENGES.forEach((challenge) => {
    fragment.appendChild(createSlide(challenge, handleAnswer));
  });
  screen.replaceChildren(fragment);
  screen.setAttribute('aria-busy', 'false');

  slides = $$('.slide', screen);
  showSlide(0);

  if (!REDUCE_MOTION) {
    const phone = screen.closest('.phone');
    if ('IntersectionObserver' in window && phone) {
      new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) startSlideshow();
          else stopSlideshow();
        },
        { threshold: 0.1 },
      ).observe(phone);
    } else {
      startSlideshow();
    }
    onVisibilityChange(startSlideshow, stopSlideshow);
  }
}
