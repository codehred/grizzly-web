/**
 * route-guard.js · Protección de rutas en cliente mediante lista blanca.
 * Evita que rutas inexistentes o carpetas internas muestren index.html.
 */

import { ALLOWED_ROUTES, FORBIDDEN_ROUTE_PATTERN } from '../config/site-config.js';
import { getSiteBasePath } from './dom.js';

export function initRouteGuard() {
  if (window.__grizzlyRouteChecked) return;
  window.__grizzlyRouteChecked = true;

  const { protocol, pathname } = window.location;
  if (protocol !== 'http:' && protocol !== 'https:') return;
  if (document.querySelector('.not-found')) return;

  const base = getSiteBasePath();
  const normalized = pathname.replace(/\/{2,}/g, '/');
  const rel = normalized.startsWith(base) ? '/' + normalized.slice(base.length) : normalized;

  if (FORBIDDEN_ROUTE_PATTERN.test(rel)) {
    window.location.replace(`${base}403.html`);
  } else if (!ALLOWED_ROUTES.includes(rel)) {
    window.location.replace(`${base}404.html`);
  }
}
