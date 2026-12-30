# Enalcadev portfolio

Portfolio y blog estático construido con Astro, React y Tailwind CSS. Incluye
páginas de proyectos, artículos Markdown, paginación, RSS, sitemap y robots.txt.

## Desarrollo local

| Comando | Acción |
| --- | --- |
| `npm ci` | Instala las dependencias fijadas en el lockfile |
| `npm run dev` | Inicia Astro en `localhost:4321` |
| `npm run build` | Genera el sitio estático en `dist/` |
| `npm run preview` | Sirve localmente la compilación |
| `npm run lint` | Ejecuta ESLint |
| `npm run build-types` | Comprueba los tipos TypeScript |

## Despliegue en AWS Amplify

La aplicación genera un sitio estático y no requiere adaptador de servidor.
Amplify debe ejecutar `npm ci` como comando de pre-build, `npm run build` como
build y publicar el directorio `dist`.
