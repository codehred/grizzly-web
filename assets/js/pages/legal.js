/**
 * pages/legal.js · Punto de entrada de las páginas del centro legal (/legal/*).
 */

import { initRouteGuard } from '../core/route-guard.js';
import { enableMotion } from '../core/motion.js?v=2.2';
import { initTheme } from '../core/theme.js';
import { initScrollUI } from '../core/scroll-ui.js';
import { initReveal } from '../core/reveal.js';

import { initLegalToc } from '../components/legal-toc.js';
import { initLegalTools } from '../components/legal-tools.js';

initRouteGuard();
initTheme();
enableMotion();
initScrollUI();
initReveal();

initLegalToc();
initLegalTools();
