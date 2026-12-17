/**
 * contact-form.js · Formulario de contacto accesible con validación y honeypot.
 * - Si CONTACT_CONFIG.endpoint está configurado, envía vía fetch POST JSON.
 * - Mientras no haya backend/endpoint, abre un borrador prellenado en correo (mailto:)
 *   y confirma al usuario, manteniendo 100% compatibilidad estática.
 */

import { CONTACT_CONFIG } from '../config/site-config.js';
import { $ } from '../core/dom.js';

export function initContactForm() {
  const form = $('#contactForm');
  if (!form) return;

  const status = $('#contactStatus');
  const submitBtn = $('button[type="submit"]', form);

  const setStatus = (message, state = '') => {
    if (!status) return;
    status.textContent = message;
    status.className = `form-status${state ? ` is-${state}` : ''}`;
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    // Honeypot anti-spam: si un bot llena el campo oculto, ignoramos silenciosamente
    const honey = $('[name="website"]', form);
    if (honey && honey.value.trim() !== '') {
      setStatus('¡Gracias! Tu mensaje fue recibido.', 'ok');
      form.reset();
      return;
    }

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const payload = {
      name: String(data.get('name') || '').trim(),
      email: String(data.get('email') || '').trim(),
      topic: String(data.get('topic') || 'Soporte').trim(),
      message: String(data.get('message') || '').trim(),
    };

    if (CONTACT_CONFIG.endpoint) {
      if (submitBtn) submitBtn.disabled = true;
      setStatus('Enviando mensaje...', 'pending');
      try {
        const response = await fetch(CONTACT_CONFIG.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!response.ok) throw new Error('HTTP error');
        setStatus('¡Listo! Recibimos tu mensaje y te responderemos pronto.', 'ok');
        form.reset();
      } catch {
        setStatus(
          `No pudimos enviarlo en este momento. Escríbenos directo a ${CONTACT_CONFIG.email}.`,
          'err',
        );
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
      return;
    }

    // Modo 100% estático sin endpoint: abre borrador prellenado en el cliente de correo
    const subject = encodeURIComponent(`[Grizzly · ${payload.topic}] Mensaje de ${payload.name}`);
    const body = encodeURIComponent(
      `Nombre: ${payload.name}\nCorreo: ${payload.email}\nMotivo: ${payload.topic}\n\nMensaje:\n${payload.message}`,
    );
    window.location.href = `mailto:${CONTACT_CONFIG.email}?subject=${subject}&body=${body}`;
    setStatus(
      `Abrimos tu app de correo con el mensaje listo para ${CONTACT_CONFIG.email}.`,
      'ok',
    );
  });
}
