# Agent Atlas · Plan de mejoras

**Plan del 26 de diciembre de 2026.** Las fases 1, 2 y 3 están completadas y sus cierres confirmados. Las fases 4 a 6 se han implementado y revisado parcialmente; los resultados y las verificaciones pendientes se detallan en [resultados de fases 4 a 6](RESULTADOS_FASES_4_6.md).

## Objetivo y límites

El lector que empieza debe poder explicar cada concepto con un ejemplo y reconocer cuándo usarlo. El lector intermedio debe poder adaptar el ejemplo, comprobar el resultado y reconocer sus límites. Cada artículo debe funcionar por separado y como parte del recorrido.

- Conservar las cuatro categorías, los ocho artículos, su orden en `src/data/learning-path.ts`, las URL y las anclas publicadas. Mantener la identidad visual y el diseño de inicio. Solo ajustar el texto de otras páginas cuando contradiga a los artículos.
- Mantener Astro, TypeScript estricto, MDX, Tailwind y el sitio estático. No se prevén dependencias nuevas, cuentas, backend, base de datos ni cambios en los tokens de diseño.
- Conservar los 33 términos actuales. El glosario se deriva del frontmatter. Las correcciones se aplican en su artículo de origen. Un concepto nuevo se puede explicar en el texto sin ampliar la lista cerrada del MVP.
- Mantener Claude Code, Codex, Command Code y OpenCode en subsecciones propias al final de los cinco artículos aplicables. Reservar la teoría para explicaciones genéricas. Agent Loop seguirá sin productos concretos.
- Aprobar cada paso antes de iniciar el siguiente. En las revisiones por artículo, presentar el texto, las fuentes, el ejemplo y las diferencias relevantes. Distinguir lo aprobado, lo pendiente y lo opcional. La aprobación del documento no implica publicar cambios.

## Fase 1 · Fuentes, alcance y punto de partida

**Prioridad alta.** Evitar que un ejemplo, un gráfico o una definición reproduzca una afirmación incorrecta.

1. Registrar los cambios locales previos y distinguirlos del trabajo nuevo. Inventariar las anclas, los 33 destinos del glosario, los 12 componentes visuales y los enlaces entre artículos. Registrar el resultado inicial de los comandos de calidad y una referencia visual en móvil y escritorio.
2. Revisar primero los riesgos de interpretación en MCP, Hooks y Subagents. Para cada afirmación sensible anotar el fragmento, la fuente primaria, su fecha o versión, el alcance y la corrección propuesta. Clasificar cada afirmación como concepto general, convención, comportamiento de un producto o resultado de un estudio.
3. Comprobar las 20 combinaciones de cinco temas por cuatro agentes. Para AGENTS.md verificar descubrimiento y precedencia. Para Skills, rutas e invocación. Para MCP, configuración, transporte y autorización. Para Hooks, eventos y contrato de entrada y salida. Para Subagents, formato, permisos y delegación anidada. Omitir los detalles sin respaldo en el texto público.
4. Usar el caso transversal del enlace incorrecto del glosario aprobado para la fase 3. El dominio canónico confirmado es `https://agent-atlas-1i6.pages.dev`; la configuración de Astro aún señala `agentatlas.dev` y se actualizará en la fase SEO.

**Criterio de cierre.** Cada artículo tiene una pregunta que el lector debe poder responder, fuentes identificadas y una lista de correcciones. Las 20 combinaciones tienen un estado documentado. Las dudas quedan señaladas y fuera de los ejemplos ejecutables.

**Estado.** Investigación e inventario completados en [fuentes y riesgos](FASE_1_FUENTES_Y_RIESGOS.md) y [el inventario inicial](INVENTARIO_FASE_1.md); cierre confirmado. La revisión editorial y los cambios en artículos corresponden a la fase 2.

## Fase 2 · Revisión editorial de los ocho artículos

**Prioridad alta.** Seguir el orden de aprendizaje y revisar por separado cada artículo. En cada uno, abrir con una situación o una pregunta concreta, explicar el concepto, mostrar su aplicación y precisar sus límites. Conservar las secciones útiles y recortar repeticiones. Usar `taste-copywriting` para la redacción.

### 1. Agentes de IA · `ai-agents.mdx`

- Corregir la asociación entre autonomía y multimodalidad. Separar memoria, adaptación al contexto y entrenamiento del modelo. Evitar prometer éxito, aprendizaje persistente o ejecución sin supervisión.
- Comparar modelo, interfaz de chat, asistente, workflow fijo y agente con una misma petición. Explicar qué decisiones están predefinidas y cuáles dependen del resultado observado. Mostrar cuándo basta una respuesta o una automatización sencilla.
- Introducir los agentes de programación, el entorno que ejecuta las acciones y los distintos niveles de aprobación. Concentrar los riesgos en errores, privacidad, permisos, coste y cambios incorrectos.
- **Comprobación.** El lector puede explicar por qué consultar datos externos, por sí solo, no basta para identificar un agente y en qué punto pediría intervención humana.

### 2. Agent Loop · `agent-loop.mdx`

- Conservar observar, decidir, actuar y revisar como esquema didáctico. Diferenciar mensaje, iteración, llamada al modelo y llamada a una herramienta. Presentar el orden de ejecución y el conteo de turnos como decisiones del runtime.
- Distinguir contexto activo por petición, historial guardado, memoria persistente, compactación y caché. Explicar entrada, salida, razonamiento y tokens de entrada reutilizados sin sumarlos dos veces. Separar ventana de contexto y límite de salida. Matizar estimaciones por idioma, archivo y modelo.
- Mostrar una llamada con argumentos, comprobación de permisos, resultado y siguiente decisión. Incluir un intento fallido y un cambio de estrategia. Distinguir éxito verificado, solicitud de aclaración, denegación, interrupción y agotamiento del presupuesto.
- **Comprobación.** El lector puede seguir una ejecución, reconocer quién realiza la acción y explicar por qué terminar una respuesta no demuestra que la tarea se haya resuelto.

### 3. AGENTS.md · `agents-md.mdx`

- Usar [agents.md](https://agents.md/) como fuente oficial del formato general y la documentación de cada producto para sus reglas de descubrimiento y precedencia.

- Separar la convención del formato de las reglas de cada producto. Explicar los ámbitos de usuario, proyecto y subdirectorio, el directorio de trabajo, la combinación de instrucciones y los límites de los permisos. Revisar las condiciones de compatibilidad de Claude Code.
- Distinguir README, instrucciones del repositorio, documentación extensa y procedimientos reutilizables. Desaconsejar secretos, reglas contradictorias y copias de documentos completos.
- Contrastar una instrucción ambigua con otra verificable. Mostrar cómo comprobar qué instrucciones se cargaron y cómo informar si un comando no se pudo ejecutar.
- **Comprobación.** El lector puede colocar una regla en el ámbito adecuado y reconocer cuándo necesita un permiso o una comprobación ejecutable.

### 4. Agent Skills · `agent-skills.mdx`

- Separar los requisitos del formato de las recomendaciones sobre longitud, tokens y carga progresiva. Matizar la activación automática, el soporte de `allowed-tools` y la portabilidad de scripts, rutas y dependencias.
- Explicar cuándo reutilizar una skill, cuándo basta una instrucción y cómo se relaciona con una herramienta o un subagente. Incluir la revisión de procedencia, scripts y permisos de una skill externa.
- Conservar el dado como ejemplo mínimo si sigue aportando claridad. Añadir una skill de revisión de cambios con una lista de criterios en `references/` y una plantilla en `assets/`. Indicar qué debería activarla, qué petición debería quedar fuera y qué ocurre si falta un recurso.
- **Comprobación.** El lector puede evaluar por separado la validez del archivo, la selección de la skill y la calidad del resultado.

### 5. Model Context Protocol · `mcp.mdx`

- Contrastar el texto con la revisión 2026-07-28 citada en el artículo. Distinguir la relación lógica cliente-servidor de una sesión persistente del protocolo. Verificar el modelo sin estado, `server/discover`, los metadatos `_meta` y las suscripciones. Si el ejemplo omite campos, rotularlo como extracto. Diferenciar las versiones anteriores solo cuando aclare una incompatibilidad real.
- Comparar API directa, Tool Calling y MCP. Distinguir host, modelo, cliente y servidor. Mostrar las capacidades opcionales Tools, Resources y Prompts, quién las selecciona y qué decide exponer cada aplicación.
- Completar la petición con su respuesta y el resultado que vería el usuario. Explicar cuándo compensa integrar un servidor, local frente a remoto, soporte de OAuth, permisos mínimos, coste de contexto y tratamiento de instrucciones no confiables en datos externos. Distinguir tokens de acceso de los tokens del modelo.
- **Comprobación.** El lector puede seguir una llamada de ida y vuelta, reconocer qué componente autoriza y diagnosticar por qué una conexión activa podría no ofrecer la capacidad esperada.

### 6. Hooks · `hooks.mdx`

- Separar evento, filtro, manejador, resultado y continuación. Corregir el supuesto de un JSON universal y distinguir fin de turno de cierre de sesión. Explicar qué puede hacer cada evento antes y después de una acción.
- Diferenciar automatización y validación determinista. Contrastar manejadores síncronos y asíncronos, permitir o bloquear ante un fallo, y ámbitos global y de proyecto. Evitar garantías absolutas de seguridad. Explicar por qué conviene revisar el propio script y limitar los datos registrados.
- Sustituir la búsqueda textual de un comando destructivo como ejemplo central. Usar un formateador posterior y una comprobación previa de rutas en un entorno de prueba. Mostrar permiso concedido, rechazo y fallo del manejador. Revisar también la descripción, el glosario, la portada y los textos de otros artículos que atribuyen garantías a un hook.
- **Comprobación.** El lector identifica qué puede prevenir una acción, qué solo puede reaccionar después y qué protección aportan los permisos.

### 7. Subagents · `subagents.mdx`

- Separar contexto, permisos y espacio de trabajo. Explicar la posible herencia de instrucciones y herramientas, los distintos formatos de retorno y la diferencia entre rama y worktree. Presentar el orquestador dedicado como una opción.
- Comparar ejecución secuencial, paralela y en segundo plano. Distinguir perfiles integrados, agentes personalizados y anidamiento según el producto. Explicar cuándo una sola ejecución ahorra coordinación.
- Mostrar dos revisiones con responsabilidades diferentes y un informe consolidado. Incluir hallazgos duplicados, resultados contradictorios y una tarea incompleta. Atribuir las cifras de consumo 4× y 15× al estudio concreto, con el chat como referencia. Retirar cifras de rendimiento sin fuente verificable.
- **Comprobación.** El lector puede repartir tareas sin confundir aislamiento de contexto con aislamiento de archivos, y sabe qué hacer si los informes discrepan.

### 8. Harness Engineering · `harness-engineering.mdx`

- Definir el uso de los términos runtime y harness en el sitio. Separar lo que proporciona la herramienta de lo que configura el equipo. Relacionar guías previas, controles, observación y evaluación con los siete artículos anteriores.
- Explicar permisos, sandbox, trazas de acciones observables, límites de tiempo y coste, pruebas incompletas y revisión humana. Mostrar cómo un error recurrente se transforma en una guía o comprobación reutilizable.
- Abrir con un repositorio pequeño. Usar Agent Atlas como segundo ejemplo con sus instrucciones, diseño, modelo de contenido y comprobaciones reales. Reservar el estudio de OpenAI para una nota final con fuente, alcance y limitaciones. Corregir la descripción de las solicitudes de cambio y retirar superlativos sin respaldo.
- **Comprobación.** El lector puede proponer un entorno mínimo para su propio repositorio e identificar qué control añadiría ante un error recurrente.

### Cierre editorial común

- Incorporar fuentes al final de los ocho artículos. Enlazar cada cifra o afirmación sensible con su fuente y revisar las fechas `lastReviewed` solo después de la comprobación correspondiente.
- Consultar el formato en [AGENTS.md](https://agents.md/) y [Agent Skills](https://agentskills.io/specification), la [especificación MCP](https://modelcontextprotocol.io/specification/2026-07-28/basic), las guías de [agentes](https://www.anthropic.com/research/building-effective-agents), [contexto](https://developers.openai.com/api/docs/guides/conversation-state) y [sistemas multiagente](https://www.anthropic.com/research/multi-agent-research-system), y los estudios de [OpenAI](https://openai.com/index/harness-engineering/) y [Martin Fowler](https://martinfowler.com/articles/harness-engineering.html). Verificar la documentación de cada terminal por separado.
- Explicar cada tecnicismo en su primera aparición. Corregir erratas y expresiones como «esa límite», «unas 100 tokens» o «cuatro buckets». Evitar repetir una definición completa cuando basta enlazar su sección principal.
- Revisar título, descripción, nivel, alias, índice y glosario junto al cuerpo. Conservar los identificadores de secciones publicados al editar encabezados. Actualizar `CONTENT_MODEL.md` si cambia el contrato documentado.

**Criterio de cierre.** Los ocho textos y sus fuentes están revisados. Cada uno permite responder su pregunta de comprobación. No quedan contradicciones entre artículos, portada, glosario y pies de figura.

**Estado.** Las ocho revisiones individuales y la lectura conjunta están completadas. Se ajustó la portada, se añadieron las fuentes pendientes y se revisó el resultado en móvil y escritorio. Cierre confirmado por el usuario el 28 de diciembre de 2026.

## Fase 3 · Caso transversal y ejemplos en terminal

**Prioridad alta.** Caso ficticio aprobado: en una copia de prueba, el término «Tool Calling» del glosario apunta a `/articulos/agent-loop/#tokens`, una sección existente que explica otro concepto. El destino correcto es `/articulos/agent-loop/#tool-calling`. El agente investiga el frontmatter del artículo, corrige el `sectionId` y comprueba tanto la existencia del ancla como su correspondencia con el término. La incidencia y las salidas serán simuladas; no se afirma que el sitio actual tenga ese fallo.

| Artículo            | Fragmento del caso que se muestra                                     | Evidencia que recibe el lector                         |
| ------------------- | --------------------------------------------------------------------- | ------------------------------------------------------ |
| Agentes de IA       | Explicar el error frente a investigarlo con herramientas              | Qué hizo el agente y hasta dónde tenía autorización    |
| Agent Loop          | Reproducir el enlace, investigar el frontmatter y corregir el destino | Observación, acción y comprobación antes y después     |
| AGENTS.md           | Indicar la fuente del glosario, la zona editable y cómo comprobarla   | Instrucción concreta que puede verificarse             |
| Agent Skills        | Reutilizar el procedimiento para revisar destinos del glosario        | Lista de comprobaciones e informe de revisión          |
| MCP                 | Consultar una incidencia ficticia que describe el enlace incorrecto   | Petición y respuesta simuladas con el destino esperado |
| Hooks               | Comprobar rutas antes de editar y aplicar formato después             | Decisión y efecto de cada evento                       |
| Subagents           | Separar la revisión del frontmatter y la comprobación de las anclas   | Hallazgos con evidencia y consolidación                |
| Harness Engineering | Convertir el fallo en una comprobación de regresión                   | Regla, prueba, ejecución y criterio de aceptación      |

Cada fragmento debe entenderse sin visitar los anteriores. Conservar los ejemplos independientes que aclaran otra idea. Evitar duplicar la misma historia en el texto y el gráfico.

### Aplicación en agentes concretos

Conservar las cuatro subsecciones por producto en AGENTS.md, Agent Skills, MCP, Hooks y Subagents. Mostrar una tarea común por tema y solo las diferencias de cada terminal. Reservar los detalles extensos para la documentación oficial.

- Indicar ubicación, alcance, requisitos, terminal o intérprete, ejemplo mínimo, forma de comprobarlo y resultado esperado. En Command Code considerar Windows nativo y PowerShell. Identificar los ejemplos que requieren Bash u otras dependencias.
- Separar «probado en el entorno indicado», «basado en documentación» e «ilustrativo». Los dos últimos estados no equivalen a ejecución comprobada. No ofrecer pseudocódigo como configuración lista para copiar.
- Usar datos ficticios, sin secretos ni acciones sobre servicios reales. Contrastar cada aplicación y sus condiciones con documentación oficial; describir al menos un caso de error por tema. No ejecutar los cuatro agentes durante esta fase. Los fragmentos no ejecutados se identifican como basados en documentación o ilustrativos.

**Criterio de cierre.** El término, el destino incorrecto y el destino correcto son consistentes en toda la ruta; se distingue que un ID existente puede apuntar a una sección equivocada. Las 20 aplicaciones están contrastadas frase por frase con documentación oficial, identifican sus requisitos y su estado de verificación, y distinguen las simulaciones de los hechos. Cada tema incluye un caso de error y sus límites. Las pruebas prácticas de los productos no forman parte del cierre. El contenido de producto permanece más breve que la explicación conceptual.

**Estado.** Propuesta conjunta aprobada y textos comunes aplicados. Las 20 aplicaciones se contrastaron con documentación oficial sin utilizar Claude Code, Codex, Command Code ni OpenCode en esa revisión; el detalle figura en la [revisión documental](REVISION_DOCUMENTAL_FASE_3.md). El usuario confirmó el cierre de la fase 3. Los límites y las pruebas anteriores se documentan en [resultados de fase 3](RESULTADOS_FASE_3.md).

## Fase 4 · Diagramas, ejemplos de código e interacción

**Prioridad alta para la claridad visual.** Usar las explicaciones y ejemplos aprobados. Consultar la documentación oficial de Astro antes de implementar. Aplicar `design-taste-frontend` y `DESIGN.md` a los componentes. Conservar los tokens, el estilo editorial y los iconos del proyecto. Reutilizar los 12 visuales donde aporten información y revisar sus leyendas.

| Artículo            | Mejora principal                                                                                                                                                                                                                | Ampliación opcional                                                                        |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Agentes de IA       | Ajustar `AutonomySpectrum` y `AgentComponents` a la explicación revisada. Comparar la misma petición con y sin capacidad de actuar.                                                                                             | Mostrar qué cambia si hace falta aprobación.                                               |
| Agent Loop          | Unificar `LoopDiagram` y `TurnTrace` alrededor de una ejecución con un fallo. En `TokenScale` sustituir barras desproporcionadas por cantidades y razones explícitas. Revisar `TokenChips` y `ContextMeter` como ilustraciones. | Avanzar, retroceder y reiniciar la ejecución a voluntad.                                   |
| AGENTS.md           | Añadir un árbol de archivos con reglas generales y específicas, indicando la convención utilizada.                                                                                                                              | Seleccionar archivo y producto para ver las reglas aplicables, solo con casos verificados. |
| Agent Skills        | Relacionar `SkillLoading` con los archivos que se necesitan en cada momento. Comparar descripciones y ejemplos de activación.                                                                                                   | Probar peticiones predefinidas con explicaciones de selección.                             |
| MCP                 | Ajustar `McpFlow` y representar también la respuesta. Diferenciar las tres capacidades con un ejemplo de cada una.                                                                                                              | Alternar Tools, Resources y Prompts en el mismo recorrido.                                 |
| Hooks               | Ajustar `HookGate` para visualizar cuándo se toma la decisión y qué pasa si falla el manejador.                                                                                                                                 | Probar una ruta permitida, otra denegada y un fallo.                                       |
| Subagents           | Revisar `SubagentFlow` y `SubagentCost`. Mostrar dependencias, paralelismo y alcances del aislamiento. Incluir fuente y base de comparación junto a las barras.                                                                 | Comparar la distribución de una misma tarea entre uno o varios agentes.                    |
| Harness Engineering | Añadir un diagrama que conecte instrucciones, ejecución, observación, evaluación y corrección. Mostrar qué aporta el equipo y qué aporta el runtime.                                                                            | Seguir la comprobación del enlace del glosario a través del entorno.                       |

**Componentes compartidos.** Empezar por bloques de código con ruta, lenguaje, copia y confirmación accesible, árboles de archivos y comparaciones. Extraer avisos, ejemplos por agente, referencias, simuladores y preguntas a componentes Astro cuando se repitan. Conservar las subsecciones y anclas, incluso si se añade navegación rápida por agente.

**Criterio de cierre.** Los ocho artículos disponen de un recurso visual que responde a una pregunta concreta. Cada cifra indica unidad, referencia y si es una estimación. Los gráficos se entienden sin animación o color. Los controles admiten teclado y pantallas táctiles. Las simulaciones se identifican como tales y no invocan servicios. Se conserva una explicación estática accesible.

## Fase 5 · Lectura, práctica y continuidad

**Prioridad media.** Separar las mejoras de navegación de las funciones que amplían el MVP.

1. **Lectura.** En `ArticleLayout`, señalar la sección activa y mantener visible el foco. Revisar el índice móvil, las anclas con cabecera fija, la indicación de lección y la prioridad del enlace siguiente. Evitar que «Continúa explorando» repita sin aportar contexto la navegación anterior y siguiente.
2. **Comprensión.** Incluir un cierre breve con una idea clave y una decisión que el lector ya puede tomar. Enlazar la primera aparición útil de los términos con sus secciones originales. Mantener el texto introductorio suficiente para seguir leyendo sin abrir enlaces.
3. **Búsqueda por secciones, opcional.** Extender el índice estático común que consumen el buscador global y el de inicio. Evitar duplicar resultados de artículos, secciones y términos que remiten al mismo lugar. Probar términos con tildes, alias y nombres como `SKILL.md`. Distinguir los resultados de producto por tema.
4. **Autoevaluación, opcional.** Ensayar una o dos preguntas de aplicación en los artículos que más se confunden. Por ejemplo, elegir entre una instrucción, un hook y un permiso. Explicar aciertos y errores, permitir reintentar y mantener el avance libre.
5. **Progreso local, opcional.** Permitir marcar y desmarcar una lección desde el artículo y mostrar el estado en Aprender. Guardar solo identificadores de lecciones en `localStorage`, ofrecer reinicio y aclarar que el progreso pertenece a ese navegador. Mantener la navegación si no hay almacenamiento disponible.

**Criterio de cierre.** El lector puede empezar desde Aprender, llegar a un término desde un artículo, volver al punto de lectura y seguir la ruta. Si se aprueban las opciones, comprobar búsquedas directas, reintentos y persistencia tras recargar, además de la recuperación ante datos inválidos.

## Fase 6 · Verificación integral y preparación para publicación

**Prioridad alta para el cierre.** Revisar juntas las fases aprobadas y comparar el resultado con el punto de partida.

- **Contenido y enlaces.** Validar ocho artículos, cuatro categorías, orden fijo, 33 destinos del glosario, anclas únicas, índices, referencias, relacionados y navegación anterior/siguiente. Revisar los enlaces externos y las fechas de revisión. Comprobar que el tiempo de lectura no cuente importaciones MDX como prosa.
- **Accesibilidad y pantallas.** Probar con Playwright las 12 páginas en móvil y escritorio, incluyendo el índice más largo, tablas, bloques de código, foco, teclado, zoom, contraste, movimiento reducido y navegación sin JavaScript para el contenido esencial. Evitar desbordamiento horizontal de página.
- **Rendimiento.** Comparar tamaño de JavaScript, índice de búsqueda, estabilidad del diseño y carga de las páginas más pesadas. Conservar únicamente la interacción que aporte claridad. Comprobar que los diagramas fuera de pantalla no mantengan animaciones activas.
- **SEO.** Con el dominio confirmado, verificar URL canónicas, sitemap, Open Graph, títulos y descripciones de las páginas generadas. Evaluar metadatos de artículo e imagen para compartir sin inventar autorías, fechas o recursos.
- **Prueba de aprendizaje propuesta.** Pedir a una persona principiante que explique el caso del enlace del glosario y a una intermedia que adapte un ejemplo y justifique los permisos. Si no se dispone de lectores, registrar la prueba como pendiente y distinguirla de la revisión técnica.
- **Entrega.** Informar de resultados, limitaciones, ejemplos realmente ejecutados y opciones pospuestas. Solicitar aprobación antes de fusionar o publicar. Recordar que un push a `main` despliega producción.

**Criterio de cierre.** En cada paso de implementación ejecutar `pnpm check`, `pnpm build` y `pnpm format:check`. Documentar cualquier bloqueo y comprobar las interacciones afectadas. La revisión final exige los tres comandos limpios, enlaces internos válidos y ausencia de fallos que impidan leer, navegar o completar los ejercicios aprobados.

## Decisiones pendientes de aprobación

| Decisión              | Propuesta                                                                                                  | A qué afecta                       |
| --------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| Interactividad        | Empezar con Agent Loop y Hooks. Ampliar solo si el control aporta algo que una figura estática no muestra. | Complejidad, pruebas y rendimiento |
| Funciones adicionales | Valorar por separado búsqueda por secciones, autoevaluación y progreso local.                              | Alcance del MVP                    |

Se puede completar la revisión editorial, los ejemplos y los gráficos básicos aunque queden pendientes las funciones opcionales. Cualquier nueva dependencia, cambio de alcance o modificación de tokens de diseño requiere aprobación previa.
