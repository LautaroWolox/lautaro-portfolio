Modelo devuelto: nvidia/nemotron-3-ultra-550b-a55b:free
**Riesgos y casos de prueba:**

1. **RLS bypass via UUID enumeration** — Probar acceso a `SELECT * FROM events WHERE owner_id = 'uuid-ajeno'` con token válido pero UUID no permitido; verificar que RLS devuelve 0 filas.

2. **RPC injection en límites de fecha** — Invocar `get_event_counts('2024-01-01', '2024-12-31'; DROP TABLE events;--)` y confirmar que el *security invoker* rechaza parámetros malformados.

3. **Abuso de cuota global en Netlify Function** — Enviar 10,000 eventos anónimos válidos en <1 min; validar que la función retorna 429 y no persiste más allá del límite configurado.

4. **Fuga de UUID en logs del navegador** — Inspeccionar `console.log`, `network` y `localStorage` tras login y envío de eventos; asegurar que ningún `owner_id` ni `session_token` aparece en claro.

5. **Escalada de privilegio por *allowlist* estática** — Añadir UUID de atacante a la tabla `allowed_owners` vía SQL injection en panel admin; verificar que RLS bloquea escritura sin rol `service_role`.
