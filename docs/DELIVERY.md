# Entrega — Dashboard privado, contacto y hosting
## En qué se trabajó
Rama feat/private-dashboard sobre la versión visual anterior. ChatGPT coordinó y programó la interfaz, el backend y las pruebas. Claude Code escribió la propuesta de la función de serie diaria (docs/reviews/Claude-dashboard.md); se integró su enfoque de mapa y generación de fechas, corrigiendo filtro de page_view, retorno de totales, validación y fechas UTC en src/utils/analytics.ts. FreeLLMAPI (Nemotron free) revisó riesgos de permisos, cuotas y validación (docs/reviews/FreeModel-dashboard.md). Se aplicaron las comprobaciones pertinentes, no se ejecutaron ataques ni se expusieron datos. Ambos fueron invocados por CLI en procesos separados de Claude Desktop.
## Archivos
- src/App.vue, src/style.css, src/data/portfolio.ts: integración UI, accesos, formulario, filtros; años no verificados retirados.
- src/components/AdminDashboard.vue, RecruiterContact.vue: pantalla privada, gráfico y formulario.
- src/services/api.ts, supabase.ts: URL de funciones y cliente Supabase (solo clave publicable).
- src/utils/analytics.ts: serie diaria (aporte de Claude revisado).
- database/dashboard.sql: migración aplicada al proyecto dedicado; tablas de administradores/contactos, RLS y funciones.
- netlify/functions/track.mjs, contact.mjs, netlify/lib/portfolio.mjs: API serverless, validación, CORS y cuotas.
- tests/portfolio.test.mjs, package.json, package-lock.json, .github/workflows/ci.yml: pruebas y dependencias.
- .github/workflows/pages.yml: alternativa de publicación manual; no ejecutada.
- .env.example, docs/DEPLOYMENT.md, docs/HANDOFF.md, docs/DELIVERY.md, docs/reviews/*: configuración y registro.
## Verificación
SQL: migración aplicada, escritura con service_role en transacción revertida, permisos anon y authenticated comprobados, sin registros ficticios. Security advisors sin hallazgos. Pruebas Node: tres suites/puntos superados. Playwright: sitio original, responsive 320-1440, formulario con API simulada, login bloqueado, preview local sin datos y filtros 7/30/90, logout. No se probó autenticación con propietario real (no existe cuenta Auth) ni escritura HTTP real con credencial backend. No confundir el preview con acceso productivo.
## Próximos pasos antes de publicar
1. En Supabase Authentication, crear/invitar al dueño con su correo confirmado y contraseña elegida por él, desactivar registro público y añadir SU UUID verificado a portfolio_admins vía SQL editor: insert into public.portfolio_admins(user_id) values ('UUID-VERIFICADO'); Nunca otorgar acceso a todos los autenticados.
2. Conectar Netlify a repo privado, configurar SUPABASE_URL y SUPABASE_SECRET_KEY únicamente en Functions. Probar extremo a extremo con datos de prueba autorizados. Revisión de abuso (cuota global SQL no impide consumir invocaciones; añadir protección perimetral), retención y textos de privacidad. Revisar CV antes de exponerlo.
3. Elegir hosting. GitHub Pages es estático y gratuito con repo público; usar un repositorio separado de artefactos revisados, NO hacer público el repo privado que contiene historial del CV y notas de agentes. Si se elige Pages, desplegar API aparte y definir VITE_FUNCTIONS_BASE y PORTFOLIO_ALLOWED_ORIGINS; no habilitar workflow todavía. Netlify Free ofrece frontend y Functions con 300 créditos mensuales y límite duro. No comprar dominio ni activar pagos sin autorización.
4. Confirmar dominio/correo, generar CV inglés revisado, auditar accesibilidad y publicar con aprobación.
