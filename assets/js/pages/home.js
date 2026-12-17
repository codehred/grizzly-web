/**
 * pages/home.js · Punto de entrada de la página de inicio (index.html).
 */

import { initRouteGuard } from '../core/route-guard.js?v=2.2';
import { enableMotion } from '../core/motion.js?v=2.2';
import { initTheme } from '../core/theme.js?v=2.2';
import { initScrollUI } from '../core/scroll-ui.js?v=2.2';
import { initReveal } from '../core/reveal.js?v=2.2';

import { initMobileNav } from '../components/mobile-nav.js?v=2.2';
import { initWordRotator } from '../components/word-rotator.js?v=2.2';
import { initTicker } from '../components/ticker.js?v=2.2';
import { initPhonePreview } from '../components/phone-preview.js?v=2.2';
import { initMascotStage } from '../components/mascot-stage.js?v=2.2';
import { initPlanSwitcher } from '../components/plan-switcher.js?v=2.2';
import { initContactForm } from '../components/contact-form.js?v=2.2';

initRouteGuard();
initTheme();
enableMotion();
initScrollUI();
initReveal();

initMobileNav();
initWordRotator();
initTicker();
initPhonePreview();
initMascotStage();
initPlanSwitcher();
initContactForm();
