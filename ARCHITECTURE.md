# Arquitectura del sitio web estático · Grizzly

Sitio estático modular sin paso de compilación (*zero-build*), compatible con Apache/XAMPP, Cloudflare Pages y Netlify, bajo una política CSP estricta (`script-src 'self'`, `style-src 'self'`, sin `innerHTML` ni estilos/scripts inline).

## Estructura de directorios

```text
/
├── index.html                      # Landing principal
├── 403.html / 404.html             # Páginas de error
├── legal/                          # Centro legal y documentos
│   ├── index.html
│   ├── aviso-legal/index.html
│   ├── cookies/index.html
│   ├── privacidad/index.html
│   ├── proteccion-datos/index.html
│   └── terminos/index.html
├── .htaccess                       # Reglas Apache / XAMPP (rutas, compresión, caché, MIME)
├── _headers                        # Cabeceras de seguridad (Cloudflare Pages / Netlify)
├── _redirects                      # Redirecciones y 403/404 (Cloudflare Pages / Netlify)
├── robots.txt                      # Directivas de rastreo
├── sitemap.xml                     # Mapa del sitio
├── manifest.webmanifest            # Manifiesto Web App (PWA)
└── assets/
    ├── images/                     # Ilustraciones del oso Grizzly
    ├── css/
    │   ├── main.css                # Punto de entrada CSS (importa en orden de cascada)
    │   ├── base/
    │   │   ├── tokens.css          # Variables de marca, superficies y tema claro/oscuro
    │   │   ├── reset.css           # Tipografía base, accesibilidad (.skip) y contenedores
    │   │   └── animations.css      # Scroll reveal (.rv), marcatexto (.hl) y keyframes base
    │   ├── components/
    │   │   ├── buttons.css         # Botones planos, tiendas y etiquetas (.eyebrow)
    │   │   ├── nav.css             # Barra de lectura y navegación flotante
    │   │   └── footer.css          # Pie de página y diálogos
    │   ├── sections/
    │   │   ├── hero.css            # Portada, formas geométricas, palabra rotatoria
    │   │   ├── phone-preview.css   # Simulador de teléfono interactivo
    │   │   ├── ticker.css          # Cinta infinita de materias
    │   │   ├── bento.css           # Cuadrícula de materias y 5 demos animadas
    │   │   ├── flow.css            # Sección "Cómo funciona" (3 pasos)
    │   │   ├── mascot.css          # Sección interactiva "El oso"
    │   │   ├── plans.css           # Selector mensual/anual y planes
    │   │   ├── faq.css             # Preguntas frecuentes
    │   │   └── cta.css             # Llamado a la acción final
    │   └── pages/
    │       ├── legal.css           # Layout, TOC, tablas, bloques y estilos de impresión
    │       └── errors.css          # Estilos específicos de 403 y 404
    └── js/
        ├── config/
        │   └── site-config.js      # Datos centralizados (rutas, retos, osos, planes, temas)
        ├── core/
        │   ├── dom.js              # Utilidades DOM/SVG seguras ($, $$, setBear, replayClass)
        │   ├── motion.js           # Control de animaciones y visibilidad de pestaña
        │   ├── reveal.js           # Aparición escalonada al hacer scroll
        │   ├── route-guard.js      # Lista blanca de rutas en cliente (import.meta.url)
        │   └── scroll-ui.js        # Progreso de lectura, nav compacto y parallax
        ├── components/
        │   ├── word-rotator.js     # Palabra rotatoria del hero
        │   ├── ticker.js           # Pista duplicada de materias
        │   ├── phone-preview.js    # Diapositivas de retos en el teléfono
        │   ├── mascot-stage.js     # Oso interactivo/automático, vidas y monedas
        │   ├── plan-switcher.js    # Cambio de precios mensual/anual
        │   ├── legal-toc.js        # Índice desplegable y scroll-spy
        │   └── legal-tools.js      # Copiar anclas, imprimir y volver arriba
        └── pages/
            ├── home.js             # Entry point de index.html
            ├── legal.js            # Entry point de /legal/*
            └── error.js            # Entry point de 403.html y 404.html
```

## Convenciones clave

- **Separación de responsabilidades**: Cada sección visual tiene su propio archivo CSS y cada comportamiento interactivo su propio módulo ES (`export function init...()`).
- **Datos desacoplados**: Textos de retos, precios, mensajes del oso, rutas permitidas y rutas de imágenes viven en `assets/js/config/site-config.js`.
- **Seguridad (CSP estricta)**: Nunca usar `innerHTML`, `style=""` inline ni manejadores `onclick=""`. Todo el DOM dinámico se construye con `createElement` / `textContent`.
- **Rendimiento**: Los scripts se cargan como `<script type="module">` (diferidos por estándar) y cada página importa solo los módulos que necesita.
