# Guidone Damián — Portafolio profesional

Portafolio web de Damián Guidone, Senior Full Stack .NET Developer. Sitio estático construido con HTML, CSS y JavaScript puro: sin frameworks, sin dependencias de iconos y con tipografías cargadas desde Google Fonts.

## Publicar en GitHub Pages

El workflow `.github/workflows/pages.yml` publica el sitio automáticamente al hacer push a `main` o al ejecutarlo manualmente desde GitHub Actions.

1. En el repositorio, abrir **Settings → Pages**.
2. En **Build and deployment**, seleccionar **GitHub Actions** como fuente.
3. Hacer push a `main` y comprobar el resultado en la pestaña **Actions**.

No requiere compilación ni instalación de dependencias. El sitio conserva rutas relativas para funcionar tanto en un dominio propio como en una URL de proyecto de GitHub Pages.

## Estructura

- `index.html` — contenido y estructura (hero, core stack, casos de estudio, trayectoria, contacto).
- `css/styles.css` — sistema visual: paleta navy, tipografías, conectores de red y diseño responsive.
- `script/script.js` — navegación móvil, sección activa y formulario de contacto vía `mailto:`.
- `assets/damian-guidone.jpg` — retrato profesional.
- `assets/CV_Damian_Guidone_Senior_NET.pdf` — CV descargable.
- `assets/og-image.png` — tarjeta social de 1200 × 630 px para Open Graph y Twitter.
- `assets/favicon.svg` — favicon con monograma DG.

> Al publicar en un dominio propio, reemplazar las rutas relativas de `og:image` y `twitter:image` por URLs absolutas para que LinkedIn y las demás plataformas generen la vista previa correctamente.

## Ver el sitio

Abrir `index.html` en el navegador o servir la carpeta:

```bash
python -m http.server 4173
```

Luego visitar `http://localhost:4173/`.
