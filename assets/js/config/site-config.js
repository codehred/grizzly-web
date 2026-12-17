/**
 * site-config.js · Fuente única de verdad para datos, rutas y recursos del sitio.
 */

export const ASSET_VERSION = 'v2';

export const ALLOWED_ROUTES = Object.freeze([
  '/',
  '/index.html',
  '/403.html',
  '/404.html',
  '/legal',
  '/legal/',
  '/legal/index.html',
  '/legal/terminos',
  '/legal/terminos/',
  '/legal/terminos/index.html',
  '/legal/privacidad',
  '/legal/privacidad/',
  '/legal/privacidad/index.html',
  '/legal/aviso-legal',
  '/legal/aviso-legal/',
  '/legal/aviso-legal/index.html',
  '/legal/cookies',
  '/legal/cookies/',
  '/legal/cookies/index.html',
  '/legal/proteccion-datos',
  '/legal/proteccion-datos/',
  '/legal/proteccion-datos/index.html',
]);

export const FORBIDDEN_ROUTE_PATTERN = /^\/(\.|_headers|_redirects|assets(?:\/|$))/i;

export const BEAR_IMAGES = Object.freeze({
  guia: `assets/images/cabeza_oso.png?v=${ASSET_VERSION}`,
  fiesta: `assets/images/cabeza_oso_feliz.png?v=${ASSET_VERSION}`,
  bien: `assets/images/cabeza_oso_pulgar_b.png?v=${ASSET_VERSION}`,
  triste: `assets/images/oso-anima.png?v=${ASSET_VERSION}`,
});

export const TICKER_TOPICS = Object.freeze([
  'Sumas',
  'Restas',
  'Multiplicaciones',
  'Divisiones',
  'Fracciones',
  'Valor posicional',
  'Millones',
  'Números romanos',
]);

export const PHONE_CHALLENGES = Object.freeze([
  {
    question: '¿Cuánto es 1/4 + 2/4?',
    visual: 'fraction',
    answers: ['2/4', '3/4', '4/4'],
    correct: 1,
    mood: 'bien',
    feedback: '¡Muy bien! Son 3/4.',
  },
  {
    question: '¿Cuánto es 7 × 6?',
    visual: '42',
    answers: ['42', '36', '48'],
    correct: 0,
    mood: 'fiesta',
    feedback: '¡Muy bien! 7 × 6 es 42.',
  },
  {
    question: '¿Qué número es XIV?',
    visual: 'XIV',
    answers: ['4', '14', '16'],
    correct: 1,
    mood: 'bien',
    feedback: '¡Eso es! XIV es 14.',
  },
]);

export const MASCOT_MOODS = Object.freeze(['guia', 'fiesta', 'bien', 'triste']);

export const MASCOT_MESSAGES = Object.freeze({
  guia: 'Hola, yo te acompaño en cada nivel.',
  fiesta: '¡Nivel completado! ¡Vamos por otro!',
  bien: '¡Respuesta correcta! Sigue así.',
  triste: 'Estás aprendiendo y eso es bueno. Seguiremos practicando.',
});

export const MASCOT_CONFIG = Object.freeze({
  cycleMs: 2200,
  targetCoins: 250,
  coinDurationMs: 700,
});

export const PRICING_PLANS = Object.freeze({
  m: {
    price: '$49',
    period: 'MXN al mes',
    badge: 'Flexible',
    detail: 'Cancelas cuando quieras',
  },
  a: {
    price: '$249',
    period: 'MXN al año',
    badge: 'Mejor precio',
    detail: 'Un solo pago al año',
  },
});

export const CONTACT_CONFIG = Object.freeze({
  email: 'grizzlysoporte@gmail.com',
  // Al desplegar en Cloudflare Pages Functions o Formspree, coloca aquí la URL del endpoint (ej. '/api/contact')
  endpoint: '',
});

export const STORE_CONFIG = Object.freeze({
  // Cambiar a true y colocar URLs reales al publicar en Google Play y App Store
  live: false,
  googlePlayUrl: '',
  appStoreUrl: '',
});
