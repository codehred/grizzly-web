/**
 * theme.js · Gestión de tema claro / oscuro con persistencia en localStorage.
 */

import { $ } from './dom.js';

const STORAGE_KEY = 'grizzly-theme';

function getStoredTheme() {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === 'dark' || value === 'light' ? value : null;
  } catch {
    return null;
  }
}

function saveTheme(theme) {
  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Modo privado o almacenamiento deshabilitado
  }
}

function applyTheme(theme, button) {
  document.documentElement.setAttribute('data-theme', theme);
  if (!button) return;
  const isDark = theme === 'dark';
  button.setAttribute('aria-pressed', String(isDark));
  button.setAttribute('aria-label', isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  button.setAttribute('title', isDark ? 'Modo claro' : 'Modo oscuro');
}

export function initTheme() {
  const button = $('#themeToggle');
  const stored = getStoredTheme();
  const initial = stored || document.documentElement.getAttribute('data-theme') || 'light';

  applyTheme(initial, button);

  if (!button) return;
  button.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next, button);
    saveTheme(next);
  });
}
