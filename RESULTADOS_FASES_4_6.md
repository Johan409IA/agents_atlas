# Fases 4 a 6: avance y verificación

## Implementado

- Figuras para el alcance de instrucciones y el ciclo de Harness; revisión de las figuras de autonomía, Agent Loop, Skills, MCP y Subagents.
- Controles de simulación en Agent Loop y Hooks. El contenido de las figuras sigue disponible sin ejecutar la simulación.
- Simulaciones en MCP (Tools, Resources y Prompts), Agent Skills (dos peticiones) y Harness Engineering (cinco etapas del caso ficticio). Sin JavaScript se muestran todas las alternativas.
- Copia progresiva en bloques de código, con confirmación y alternativa de selección manual.
- Índice de lectura con sección activa, resúmenes, dos ejercicios con reintentos y progreso local por lección.
- Búsqueda de artículos, términos y secciones con consolidación por destino; canónicas con el dominio confirmado.
- Navegación móvil alternativa sin JavaScript y tiempo de lectura sin importaciones MDX.

## Comprobado

- `pnpm check`, `pnpm build` y `pnpm format:check` sin errores.
- Playwright: 12 páginas a 390 y 1440 px sin desbordamiento horizontal de página; canónicas y descripciones presentes; sin IDs duplicados.
- Enlaces internos de las 12 páginas y destinos del índice: sin anclas ausentes en la comprobación automatizada. El glosario muestra 33 entradas y el índice contiene 105 destinos, de ellos 65 secciones.
- Índice móvil y sin JavaScript; navegación móvil sin JavaScript; copia de bloques; secciones activas.
- Progreso tras recarga, reinicio, recuperación de JSON inválido y lectura con almacenamiento bloqueado; respuesta incorrecta y reintento correcto; simulación de Hooks y controles del Loop.
- Búsquedas «ventana de contexto», «SKILL.md» y «Codex» con resultados y sin destinos duplicados en la lista observada.
- Revisión adicional a 320 px: se corrigió el desbordamiento de Aprender y se confirmó que desapareció. Se revisaron capturas de muestra en móvil y escritorio, no cada página a escala legible.
- La comprobación automatizada de contraste de texto visible no señaló pares por debajo del umbral en la última ejecución; no cubre de forma exhaustiva fondos con imágenes, estados interactivos ni todo el contraste de componentes.
- Las animaciones de figuras fuera de pantalla quedaron pausadas en la medición de las 12 rutas; en Agent Loop con movimiento reducido no quedaron animaciones activas. Se corrigió la portada para que sus secciones sean visibles sin JavaScript y se comprobó también su aparición al desplazarse con JavaScript.
- Las 40 URL externas distintas extraídas de los artículos respondieron HTTP 200. Es una comprobación de disponibilidad, no una nueva revisión semántica de las fuentes; por ello no se modificaron las fechas `lastReviewed`.
- Con teclado se abrieron y cerraron el menú móvil y el índice, se eligió un resultado de Hooks, se respondió un ejercicio y se marcó una lección. Esto no cubre todos los recorridos ni una prueba con lector de pantalla.
- Las nuevas simulaciones se verificaron a 390 y 1440 px con teclado, movimiento reducido y sin JavaScript; se inspeccionaron capturas de sus controles y no se observaron errores de página.
- Comparación orientativa con producción, bytes sin comprimir: índice de búsqueda 10.801 → 25.182; JavaScript inline de Agent Loop 2.594 → 6.591. Producción contiene contenido anterior, por lo que la diferencia no atribuye el aumento solo a esta fase.
- Una muestra por página en Chromium, durante la carga y 1,5 s posteriores, registró CLS 0 en portada, Agent Loop y MCP tanto localmente como en producción. Los tiempos de carga medidos no son comparables entre localhost y la red pública; esta muestra no sustituye una medición de campo ni cubre toda la interacción.

## Pendiente para cerrar el plan

- Inspección visual completa de las 12 páginas y sus figuras, prueba de zoom real y navegación integral con teclado; las mediciones, capturas parciales y recorridos probados no sustituyen esas pruebas.
- Medir rendimiento y estabilidad visual con una línea base y condiciones de red comparables. La muestra local y la comparación con producción se han registrado con sus límites arriba.
- La selección por producto y archivo de AGENTS.md sigue siendo opcional y requeriría verificar cada combinación específica antes de presentarla.
- Realizar la prueba con una persona principiante y otra intermedia. No se ha realizado; no confundirla con las pruebas técnicas.
- Revisar el conjunto final y solicitar aprobación antes de fusionar o publicar. Ninguno de los cuatro agentes de terminal se ha ejecutado para validar los ejemplos.
