# Revisión propuesta: Harness Engineering

**Estado:** borrador para aprobación. El artículo publicado y la portada permanecen sin cambios. El caso del enlace equivocado y la prueba de regresión descritos a continuación son simulados o propuestos; no se ha implementado ni ejecutado esa prueba. Las observaciones sobre Agent Atlas se contrastaron con los archivos locales del proyecto.

## Metadatos y glosario propuestos

- **Título:** Harness Engineering.
- **Descripción:** «Cómo diseñar el entorno que guía, limita y evalúa el trabajo de un agente».
- **Categoría, nivel, artículos relacionados y palabras clave:** se conservan.
- **Harness Engineering:** «Diseño y mejora de las instrucciones, herramientas, límites y comprobaciones que sostienen el trabajo de un agente».
- **Agent Runtime:** «Entorno de ejecución que coordina las llamadas al modelo, las herramientas y las políticas durante una tarea».
- **Permisos:** «Reglas que determinan qué acciones están permitidas, denegadas o sujetas a aprobación».
- **Evaluación:** «Comprobación de resultados frente a criterios definidos, con indicación de sus límites».
- **Límites de seguridad:** «Restricciones configuradas para reducir el acceso y las acciones fuera del alcance autorizado».

Se conservan los cinco `sectionId`, sus alias y todos los encabezados publicados.

## Texto propuesto

### Qué es el Harness

Una persona pide a un agente que corrija un enlace en un repositorio pequeño. Para trabajar necesita algo más que una petición: acceso a los archivos adecuados, instrucciones sobre dónde se define el enlace, una forma de comprobar el resultado y límites sobre las acciones que puede realizar. [Agentes de IA](/articulos/ai-agents/) presenta las piezas básicas de ese trabajo.

Llamaremos **harness** al conjunto de mecanismos y contexto que sostienen ese trabajo: instrucciones, herramientas, permisos, señales y comprobaciones. **Harness Engineering** es diseñar y mejorar ese entorno para que el agente pueda actuar dentro de un alcance y para que sus resultados puedan revisarse. El término se usa con alcances diferentes; aquí lo aplicamos al trabajo de agentes de programación.

Una parte la proporciona la herramienta: por ejemplo, su bucle de ejecución y los mecanismos que ofrece para usar herramientas y gestionar permisos. Otra parte la configura el equipo en su proyecto: instrucciones, pruebas, documentación y políticas. La distribución exacta cambia según el producto y el entorno. En su análisis de agentes de programación, [Birgitta Böckeler](https://martinfowler.com/articles/harness-engineering.html) distingue estas capas y propone combinar orientación previa con señales sobre el resultado.

El objetivo es facilitar el trabajo y detectar problemas antes de entregar, no prometer que el agente acertará siempre. Una persona sigue siendo responsable de definir el objetivo, evaluar los riesgos y decidir qué resultados necesitan revisión o aprobación.

### Agent Runtime

En este sitio, **Agent Runtime** se refiere al entorno de ejecución que coordina las llamadas al modelo y a las herramientas durante una tarea, aplica las políticas configuradas y gestiona los resultados. El [Agent Loop](/articulos/agent-loop/) describe el ciclo de observación, decisión, acción y revisión que ese entorno puede sostener.

El harness es una noción más amplia: incluye también las guías y comprobaciones que el equipo añade alrededor de esa ejecución. No existe una frontera idéntica en todas las herramientas. Lo importante es reconocer qué aporta el producto y qué debe preparar el proyecto.

Para que el trabajo sea revisable, el entorno puede ofrecer señales como las salidas de comandos, errores de compilación, archivos modificados o registros. Una **traza** es un registro de acciones o resultados observables; no demuestra por sí sola que la tarea esté bien resuelta. Conviene evitar registrar secretos o información innecesaria y definir quién puede consultar esos datos.

### Componentes del entorno

Una forma de ordenar el harness es distinguir entre lo que **orienta antes** de actuar y lo que **informa después**. Las instrucciones y los criterios de aceptación ayudan a preparar la tarea. Las pruebas, salidas y revisiones permiten comparar el resultado con lo esperado. Algunos controles intervienen antes de una acción y pueden rechazarla, dependiendo de su cobertura y configuración.

Por ejemplo, [AGENTS.md](/articulos/agents-md/) puede describir normas del repositorio; una [Agent Skill](/articulos/agent-skills/) puede organizar un procedimiento reutilizable; [MCP](/articulos/mcp/) puede conectar herramientas externas; un [hook](/articulos/hooks/) puede activar comprobaciones en eventos compatibles; y los [subagentes](/articulos/subagents/) pueden asumir partes de una tarea. Ninguno de esos mecanismos es obligatorio en todos los proyectos ni sustituye por sí solo a los demás.

Las comprobaciones pueden ser **computacionales**, como una prueba o un analizador de tipos, o **inferenciales**, como una revisión asistida por un modelo. Las primeras pueden ser deterministas bajo las mismas condiciones; las segundas pueden ayudar con juicios semánticos y variar entre ejecuciones. Ambas tienen costes y límites: una prueba comprueba lo que se especificó en ella y una revisión automática puede pasar por alto un defecto.

#### Permisos

Los permisos determinan qué acciones están permitidas, denegadas o requieren aprobación. Un **sandbox** es un entorno que restringe recursos o acciones según una política; su cobertura depende de cómo esté configurado. Una instrucción escrita no crea por sí sola un sandbox ni concede permisos.

Para una tarea de documentación puede bastar acceso de lectura y edición en la copia de trabajo. Publicar el sitio o modificar un servicio externo puede requerir una aprobación distinta. Conviene conceder el acceso mínimo necesario y comprobar la política efectiva antes de ejecutar una acción sensible.

#### Evaluación

Evaluar es contrastar el resultado con criterios definidos: ejecutar las comprobaciones pertinentes, revisar sus salidas y, cuando corresponda, inspeccionar el comportamiento desde la perspectiva de quien usa el producto. Una comprobación aprobada informa sobre su alcance; no demuestra que todas las funciones sean correctas.

También hay límites de tiempo y coste. Se pueden fijar presupuestos de ejecución o reintentos y registrar qué ocurrió cuando se agotan. Si una prueba no se ejecutó, falló o no cubre el comportamiento relevante, el informe debe decirlo en vez de presentar el trabajo como completamente verificado.

#### Límites de seguridad

Un límite efectivo depende del mecanismo que lo impone y de las rutas que cubre. Los permisos del sistema, el sandbox y los controles de acceso pueden restringir acciones; los hooks compatibles pueden añadir comprobaciones en eventos concretos. Las instrucciones ayudan a orientar el trabajo, pero no deben tratarse como una barrera técnica infalible.

Una persona debe poder inspeccionar los cambios y decidir cuándo se requiere aprobación. Un entorno bien preparado reduce errores y facilita la revisión, pero no elimina la necesidad de vigilar sus propios controles ni garantiza que una tarea esté resuelta.

### Ejemplo de un harness

#### Un repositorio pequeño

Imagina un sitio estático con un glosario y un agente autorizado a trabajar en una copia local. Un entorno inicial puede incluir:

1. **Guía:** un archivo de instrucciones que identifique dónde se guardan los términos y cómo se construye el sitio.
2. **Herramientas y permisos:** lectura y edición de los archivos necesarios; publicación sujeta a una decisión aparte.
3. **Comprobaciones:** una construcción del sitio y una revisión del enlace afectado frente a su significado esperado.
4. **Entrega:** una lista de cambios, resultados observados y comprobaciones pendientes.

Ahora supón que se repite un fallo: «Tool Calling» apunta a `#tokens`. La sección existe, pero explica otro concepto. Corregir solo ese enlace resuelve la incidencia inmediata; una **prueba de regresión** puede ayudar a detectar que vuelva a aparecer.

Una propuesta de prueba para una copia de prueba usaría una expectativa independiente del dato que se comprueba: para «Tool Calling», el destino esperado es `#tool-calling`. Debe fallar si la entrada apunta a `#tokens`, incluso aunque esa ancla exista, y pasar cuando el destino generado sea el esperado y la sección correspondiente exista. También conviene probar un destino inexistente. La relación entre el término y el contenido de la sección debe revisarse frente a un criterio de contenido: comprobar solamente que existe un ID no demuestra que la explicación sea adecuada.

Este ejemplo es **simulado**: no presenta una prueba ya implementada ni un comando listo para ejecutar. La prueba evita una regresión concreta; no convierte en correcta toda la documentación ni reemplaza la revisión humana.

#### Agent Atlas: qué existe y qué falta

Agent Atlas es un sitio estático. Sus instrucciones de proyecto están en `AGENTS.md`; `DESIGN.md` describe la dirección visual y `CONTENT_MODEL.md` documenta la organización del contenido. Los artículos y las entradas del glosario viven en `src/content/articles/`; la página del glosario construye los enlaces a partir del `sectionId` de cada entrada.

El esquema de contenido comprueba que `sectionId` tenga un formato permitido. El proyecto también define `pnpm check`, `pnpm build` y `pnpm format:check` para verificar aspectos del código, la generación y el formato. Estas comprobaciones son útiles, pero por sí solas no establecen que «Tool Calling» apunte a la sección que lo explica. Que una compilación termine bien tampoco demuestra la correspondencia semántica de todos los enlaces.

El fallo descrito es ficticio y se sitúa en una copia de prueba: no se afirma que el sitio actual tenga ese enlace incorrecto. Como mejora futura, el equipo podría añadir la prueba de regresión descrita arriba y registrar su resultado junto a las demás comprobaciones. La prueba y su integración **aún no forman parte de este ejemplo como trabajo implementado**.

#### Un caso publicado

En 2026, [OpenAI describió un experimento](https://openai.com/index/harness-engineering/) en el que un equipo desarrolló un producto con código generado por agentes y preparó el repositorio con documentación, herramientas y mecanismos de comprobación. Tras cinco meses, informó de alrededor de un millón de líneas y unas 1.500 solicitudes de cambio abiertas y fusionadas. El artículo indica que las personas podían revisar esas solicitudes, pero que la revisión humana no era obligatoria; no afirma que las 1.500 fueran revisadas por personas.

Es un caso de un equipo y un entorno concretos, no una promesa de productividad ni una política de fusión aplicable a todos los proyectos. El aprendizaje útil es observar qué información o control faltó cuando aparece un fallo y decidir si conviene mejorar una instrucción, una herramienta, una prueba o un proceso de revisión.

### Fuentes

- [Birgitta Böckeler: Harness engineering for coding agent users](https://martinfowler.com/articles/harness-engineering.html): guías, señales y responsabilidad humana en agentes de programación.
- [OpenAI: Harness engineering](https://openai.com/index/harness-engineering/): experiencia de un equipo al preparar un entorno para agentes.
- [Anthropic: Effective harnesses for long-running agents](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents): un enfoque para conservar progreso y comprobar resultados entre sesiones.

## Diferencias respecto al artículo actual

1. Abre con un repositorio pequeño y define el uso de _runtime_ y _harness_ sin presentarlos como sinónimos universales.
2. Separa lo que puede aportar una herramienta de lo que configura el equipo y relaciona el concepto con los siete temas anteriores.
3. Añade señales observables, presupuesto, sandbox y tratamiento explícito de comprobaciones no ejecutadas; evita convertir pruebas o hooks en garantías absolutas.
4. Sustituye el experimento de OpenAI como ejemplo central por un caso ficticio y un análisis concreto de Agent Atlas, distinguiendo sus controles existentes de la prueba futura.
5. Corrige la descripción de las solicitudes de cambio del experimento: abiertas y fusionadas, sin afirmar que todas tuvieron revisión humana. Elimina superlativos y estimaciones de rendimiento que no son necesarias para comprender el concepto.
6. Atribuye correctamente a **Birgitta Böckeler** el artículo publicado en martinfowler.com.

## Cambio relacionado propuesto

La portada, en `src/pages/index.astro`, afirma que el harness es «el marco que hace fiable al agente». Para evitar una garantía absoluta, se propone cambiar ese texto por: «Un entorno con límites y comprobaciones para revisar el trabajo del agente». La descripción de la tarjeta podría decir: «El harness reúne herramientas, permisos, instrucciones y comprobaciones que ayudan a orientar y revisar el trabajo del agente».

Este cambio de portada forma parte de la propuesta y no se ha aplicado.

## Visual y fases posteriores

El artículo no tiene actualmente un componente visual propio. El plan propone para la fase 4 un diagrama que conecte instrucciones, ejecución, observación, evaluación y corrección. No se introduce un componente ni una interacción en esta revisión editorial; el recurso se preparará cuando corresponda la fase visual.

La prueba de regresión para el caso del glosario es una propuesta de fase 3, no una prueba existente. Deberá diseñarse con datos de prueba, un criterio independiente y resultados documentados antes de presentarse como ejecutada.

## Fuentes consultadas

Consultadas el 27 de diciembre de 2026. Los artículos describen experiencias y marcos concretos; no establecen que todas las herramientas funcionen igual.

- [Birgitta Böckeler: Harness engineering for coding agent users](https://martinfowler.com/articles/harness-engineering.html), 2 de abril de 2026: capas del harness, guías, sensores y papel de las personas.
- [OpenAI: Harness engineering](https://openai.com/index/harness-engineering/), 11 de febrero de 2026: experimento, entorno y política de revisión y fusión descritos por ese equipo.
- [Anthropic: Effective harnesses for long-running agents](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents), 26 de noviembre de 2025: progreso entre sesiones y comprobaciones en un entorno concreto.
- Archivos locales de Agent Atlas consultados: `AGENTS.md`, `DESIGN.md`, `CONTENT_MODEL.md`, `package.json`, `src/content.config.ts` y `src/pages/glosario.astro`. Sus descripciones reflejan el estado observado del repositorio durante esta revisión.
