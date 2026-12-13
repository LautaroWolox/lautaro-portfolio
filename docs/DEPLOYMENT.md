# Hosting, dominio y correo
GitHub privado para código; Netlify Free para Vue + Functions; Supabase dedicado ya creado. GitHub Pages es alternativa estática, no ejecuta Netlify Functions. Netlify Free tiene un límite mensual de 300 créditos; mantener recarga y pagos desactivados. No desplegar hasta revisión de contenido, seguridad, datos del CV y autorización del propietario.
Dominio inicial: subdominio gratuito netlify.app (nombre sujeto a disponibilidad). Opciones a verificar: laubuson.com, laubuson.ar, laubuson.com.ar. Registro y renovación independiente del hosting: no asumir gratis. No comprar ni configurar DNS aún.
Correo: Cloudflare Email Routing recibe alias y reenvía al buzón existente; no es buzón SMTP completo. Zoho Mail free permite un dominio y hasta cinco usuarios en centros de datos seleccionados; confirmar elegibilidad. Configurar MX, SPF, DKIM y DMARC según proveedor, verificar envío y recepción.
Producción: conectar repo privado a Netlify, build npm run build, publish dist; configurar SUPABASE_URL y SUPABASE_SECRET_KEY solo en Functions, jamás VITE_ ni Git. Revisar límites, abuso, retención y consentimiento. Prueba de endpoint y dashboard antes de activar analítica.
https://www.netlify.com/pricing/
https://nic.ar/es/dominios/dominios_y_aranceles
https://developers.cloudflare.com/dns/manage-dns-records/how-to/email-records/
https://www.zoho.com/mail/zohomail-pricing.html
