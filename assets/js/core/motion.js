/**
 * motion.js · Configuración de animaciones y utilidades de visibilidad.
 * Las animaciones son parte esencial del diseño educativo, por eso se activan siempre.
 */

export const REDUCE_MOTION = false;

export function enableMotion() {
  document.documentElement.classList.add('motion-ready');
}

export function onVisibilityChange(onVisible, onHidden) {
  const handler = () => {
    if (document.hidden) onHidden();
    else onVisible();
  };
  document.addEventListener('visibilitychange', handler);
  return () => document.removeEventListener('visibilitychange', handler);
}
