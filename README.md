# Lautaro Buson | Professional Portfolio

Portfolio bilingue de Tech Lead / Full Stack Engineer. Vue 3, TypeScript, Pinia, Vite, Supabase y Netlify Functions.

## Desarrollo local

```sh
npm ci
npm run dev
npm test
npm run build
```

## Funcionalidades

- Interfaz responsive para desktop, tablet y mobile; tema claro/oscuro e idiomas ES/EN.
- Experiencia profesional, proyectos, stack filtrable y CV descargable.
- Contacto directo por WhatsApp, Gmail y LinkedIn, con QR verificables.
- Dashboard privado en `/#admin`, protegido por Supabase Auth y RLS; formulario para reclutadores.

## Deploy en Netlify

Importar este repositorio privado, rama `main`. Usar la configuracion de `netlify.toml`: build con npm y Python, directorio `dist`, funciones en `netlify/functions`. El build actualiza el enlace del PDF con la URL canonica de Netlify. No publicar el sitio anterior de GitHub Pages.

Variables de servidor: `SUPABASE_URL`, `SUPABASE_SECRET_KEY`. Nunca incluir una clave secreta en Git o variables VITE_. Consultar `.env.example` y `docs/DEPLOYMENT.md`.

La migracion del dashboard ya fue aplicada al proyecto Supabase dedicado. Antes de publicar: configurar las variables del hosting, crear y autorizar el usuario propietario, revisar el CV y los datos de contacto que seran publicos, probar el formulario y las estadisticas de extremo a extremo, verificar los limites del plan gratuito.

## Calidad y documentacion

`npm test` verifica QR, estadisticas y contratos de funciones. GitHub Actions ejecuta pruebas y compilacion. Consultar `docs/DELIVERY.md`, `docs/DEPLOYMENT.md` y `docs/reviews/` para el historial de trabajo y las revisiones de Claude Code y FreeLLMAPI.
