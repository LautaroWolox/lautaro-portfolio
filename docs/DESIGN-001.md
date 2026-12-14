# DESIGN-001 — revisión cruzada y nueva interfaz
Fecha: 13 diciembre 2026.
Consultas efectivas: Claude Code mediante FreeLLMAPI (modelo subyacente no informado), y FreeLLMAPI directo (Mistral-Small-3.2-24B-Instruct-2506). Ambos procesos finalizaron con código 0.
Consenso: hero con propuesta de valor y CTA visible; categorías de stack y años verificables, sin porcentajes; casos de estudio con resultados sustentados; contraste, foco visible, traducción y diseño móvil.
Decisiones del coordinador: descartar las referencias erróneas a 30 años de Java, ejemplos no verificados de tamaño de equipo y mejoras porcentuales, y afirmación de CV de 2 páginas. Mantener 9+ años de Java según CV, cinco módulos, tres casos y siete experiencias. Diagramas conceptuales, no topología interna. Mantener solo PDF original en español; no etiquetarlo como CV en inglés.
Implementación: rama feat/portfolio-visual-v2; Vue 3, Pinia para idioma/tema, matriz filtrable de 16 tarjetas, casos, timeline expandible, responsive y CTA. Consentimiento analítico se conserva.
Validación: build Vite; prueba de navegador Edge/Playwright en 320,390,768,1024,1440px; filtro, idioma, persistencia, tema, menú móvil, responsabilidades, PDF, 16 tarjetas, 7 experiencias, 3 casos, sin excepciones JS. Se corrigió overflow de 5px en 320px. Capturas de escritorio y móvil inspeccionadas. No equivale a auditoría WCAG completa.
Pendiente: autenticación privada, conexión real de Netlify Functions con Supabase, antispam, revisión del contenido de PDF público, publicación, dominio y correo. Sin push ni despliegue.
