# Hosting y publicación
## Opción principal: Netlify Free + GitHub privado + Supabase
Build npm run build; publish dist; functions netlify/functions. Plan Free de créditos: 300/mes con límite duro. Mantener servicios pagos desactivados. Revisar uso, cuenta y límites antes de publicar.
## Alternativa: GitHub Pages
Build npm run build -- --base=./. El workflow manual está preparado, no habilitado. GitHub Free requiere repo público para Pages; NO convertir el repositorio privado actual a público. Crear un repo público separado de artefactos aprobados si elegimos Pages. Pages no ejecuta funciones server-side: requiere API aparte (Netlify Functions o adaptación a Supabase Edge) y CORS de origen exacto. Configurar VITE_FUNCTIONS_BASE con URL de Functions y PORTFOLIO_ALLOWED_ORIGINS del lado servidor. Sin esa API los formularios no funcionan. GitHub puede conservar IPs en logs de seguridad, aunque nuestra tabla no lo hace.
## Variables
SUPABASE_URL=https://rxmsonutdvuotaolcjll.supabase.co
SUPABASE_SECRET_KEY=solo en servidor; nunca VITE_ ni Git.
PORTFOLIO_ALLOWED_ORIGINS=https://dominio-aprobado.example (si frontend y API son distintos).
## Dominio y correo
Subdominios github.io y netlify.app gratis, disponibilidad por confirmar. Registrar .com, .ar, .com.ar y correo profesional por separado. No asumir registro gratis. Cloudflare Email Routing recibe/reenvía; Zoho Mail free sujeto a región y elegibilidad. Revisar MX, SPF, DKIM, DMARC, envío y recepción.
## Referencias
https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
https://docs.netlify.com/manage/billing/billing-for-credit-based-plans/credit-based-pricing-plans/
https://nic.ar/es/dominios/dominios_y_aranceles

## CV canonical link
The local PDF has no obsolete GitHub Pages link. Netlify builds replace its pending website line with the canonical HTTPS URL from the Netlify URL variable, in dist/cv.pdf. The source remains unchanged by deployment. Rebuild when changing the primary domain. Do not distribute the local PDF as a final public CV before deployment.
