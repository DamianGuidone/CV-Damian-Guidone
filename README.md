# Damián Guidone — Portafolio profesional

Sitio web profesional estático de Damián Guidone. Presenta experiencia, especialidades técnicas y casos de estudio de desarrollo Full Stack, arquitectura de software, SQL Server y herramientas para desarrolladores.

## Perfil

- **Stack principal:** C#/.NET 10, ASP.NET Core Web API, React, TypeScript, SQL Server, PostgreSQL, Docker, Swagger/OpenAPI, Polly.
- **Backend adicional:** Python (Django, Flask, FastAPI); Angular e Ionic en proyectos.
- **Seguridad y acceso:** autenticación JWT, BCrypt, MFA TOTP y permisos granulares por rol/acción (en la plataforma de gestión propia).
- **Arquitectura y calidad:** Clean Architecture, SOLID, CI/CD (Azure DevOps, GitHub Actions), pruebas unitarias, de integración y de estrés.
- **IA aplicada al desarrollo:** coding agents con revisión humana y validación automatizada.
- **Contacto:** damianguidone@gmail.com · LinkedIn: https://www.linkedin.com/in/guidone-damian · GitHub: https://github.com/DamianGuidone

## Tecnologías

- HTML5 semántico
- CSS3 responsive con variables de diseño
- JavaScript vanilla, sin frameworks ni dependencias de ejecución
- Google Fonts: Inter, Plus Jakarta Sans y JetBrains Mono
- GitHub Actions y GitHub Pages para publicación

## Publicación en GitHub Pages

El workflow `.github/workflows/pages.yml` publica el sitio al hacer push a `main` o al ejecutarlo manualmente desde GitHub Actions.

1. Abrir **Settings → Pages** en el repositorio.
2. En **Build and deployment**, seleccionar **GitHub Actions** como fuente.
3. Hacer push a `main` y comprobar el resultado en **Actions**.

No requiere compilación ni instalación de dependencias. Se utilizan rutas relativas para que el sitio funcione tanto en un dominio propio como en una URL de proyecto de GitHub Pages.

## Estructura

```text
.
├── index.html
├── README.md
├── css/
│   └── styles.css
├── script/
│   └── script.js
└── assets/
    ├── damian-guidone.jpg
    ├── CV_Damian_Guidone.pdf
    ├── Talentview3D.pdf
    ├── og-image.png
    └── favicon.svg
```

> La carpeta `assets/` contiene recursos existentes del repositorio. Al reemplazar los archivos de código, conservá esos recursos y sus nombres para que las rutas continúen funcionando. Actualizá el PDF cuando tengas el CV definitivo.

## Desarrollo local

Abrir `index.html` directamente o iniciar un servidor local:

```bash
python -m http.server 4173
```

Luego visitar `http://localhost:4173/`.

## Notas de mantenimiento

- Los datos estructurados `Person`, metadatos Open Graph y Twitter se encuentran en `index.html`.
- El formulario de contacto prepara un correo mediante `mailto:`; no envía información a un servidor.
- El año del footer se actualiza automáticamente con JavaScript.
- Las métricas se presentan dentro de los casos de estudio correspondientes, no como cifras globales en la presentación inicial.
