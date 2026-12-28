# Revisión propuesta: Agent Loop

**Estado:** borrador para aprobación. No sustituye todavía el artículo publicado. El ejemplo es una simulación; no describe un fallo comprobado del sitio. Se conservan todos los encabezados y anclas actuales.

## Metadatos y glosario propuestos

- **Descripción:** «Cómo un agente observa resultados, decide acciones y comprueba su trabajo dentro de los límites de su entorno».
- **Agent Loop:** ciclo en el que un agente usa observaciones para decidir acciones y evaluar sus resultados hasta detenerse.
- **Token:** unidad en que un modelo representa información; su recuento depende del contenido y del tokenizador.
- **Context Window:** límite de información que un modelo puede procesar en una petición, según las reglas de su implementación.
- **Tool Calling:** mecanismo por el que un modelo solicita una herramienta y recibe su resultado para continuar.

Se mantienen los cuatro `sectionId` y alias existentes. Título, categoría, nivel y artículos relacionados permanecen igual.

## Texto propuesto

### Qué es el Agent Loop

Una persona pide corregir un enlace del glosario. Para hacerlo, un agente puede comprobar el destino, buscar dónde se define, modificarlo y volver a verificarlo. Cada resultado influye en lo que decide hacer después.

El **Agent Loop** es ese ciclo de observación, decisión, acción y revisión. El modelo propone cómo continuar; el entorno de ejecución, o _runtime_, coordina las llamadas, aplica permisos y puede ejecutar herramientas. El proceso termina cuando se alcanza una condición de parada, aunque eso no garantiza que la tarea esté resuelta. [Agentes de IA](/articulos/ai-agents/) explica las piezas que participan.

Una **llamada al modelo** produce una respuesta a partir del contexto recibido. Esa respuesta puede incluir texto o solicitudes de herramientas. Una **llamada a una herramienta** solicita una acción concreta y sus argumentos. Un **mensaje** es una unidad de comunicación de la conversación. Para explicar el ciclo hablaremos de **iteración** como un paso de decisión y revisión; el significado de «turno» y su conteo dependen del runtime. Una respuesta puede solicitar varias herramientas y una tarea puede necesitar varias llamadas al modelo.

### El bucle paso a paso

#### Observar

El agente recibe la petición y la información que el runtime incorpora a cada llamada: instrucciones, mensajes pertinentes, herramientas disponibles y resultados anteriores. El resultado de una herramienta puede ser el contenido de un archivo, un error o una denegación.

#### Decidir

El modelo interpreta esa información y propone una respuesta o una acción. Puede pedir más datos, solicitar una o varias herramientas o informar del resultado. La decisión se basa en la información disponible y puede ser incorrecta.

#### Actuar

Cuando se solicita una herramienta, el runtime interpreta la solicitud, comprueba los permisos aplicables y ejecuta o deniega la acción. Según la implementación y las dependencias entre acciones, algunas llamadas pueden ejecutarse en paralelo y otras necesitan un orden. El modelo no lee ni modifica archivos por sí mismo: necesita acceso a la herramienta correspondiente.

#### Revisar

El runtime devuelve el resultado al modelo para que decida si debe continuar. Un error puede requerir una estrategia distinta; una salida aparentemente correcta puede necesitar otra comprobación. El agente debería distinguir lo que observó de lo que supone.

**Ejemplo simulado: un enlace a la sección equivocada.** En una copia de prueba, «Tool Calling» apunta a `/articulos/agent-loop/#tokens`. El ancla existe, pero explica otro concepto. La tarea consiste en dirigir el término a `/articulos/agent-loop/#tool-calling`.

1. **Observar:** el agente comprueba el enlace y encuentra la sección «Tokens». La existencia del ancla no demuestra que sea el destino correcto.
2. **Decidir y actuar:** solicita `buscar({ texto: "Tool Calling", ruta: "src/content" })`. El runtime comprueba que la lectura está permitida, ejecuta la búsqueda y devuelve una entrada del frontmatter con `sectionId: tokens`. Los nombres de herramientas y resultados son ilustrativos.
3. **Revisar un fallo:** busca una definición independiente del glosario y no encuentra ninguna. En vez de repetir la misma búsqueda, revisa el frontmatter y confirma que allí se deriva el destino.
4. **Corregir:** solicita cambiar el `sectionId` a `tool-calling`. El runtime aplica la política de edición y, si corresponde, pide aprobación antes de escribir. En esta simulación la edición está autorizada.
5. **Comprobar:** vuelve a consultar el término y verifica que la URL generada existe y que la sección trata Tool Calling. Solo entonces informa del cambio y de las comprobaciones realizadas.

Si se deniega la edición, el agente informa de la limitación; si necesita aclaración, la solicita. Ninguno de esos resultados equivale a una corrección verificada.

### Tokens

Los **tokens** son unidades que utiliza un modelo para representar información. En texto pueden corresponder a palabras completas, fragmentos, espacios o signos. El corte depende del tokenizador y del contenido; en otros formatos, como imágenes, el cómputo depende además del modelo y del servicio.

Como referencia aproximada para inglés, 100 tokens equivalen a unas 75 palabras. Esa relación no permite calcular con precisión el tamaño de un texto en español ni de un archivo de código. Para una cifra fiable hay que usar el contador del modelo y considerar también las instrucciones, las definiciones de herramientas y el formato de la petición.

Los tokens de **entrada** representan la información procesada en una petición. Los de **salida** corresponden a lo generado. Algunos modelos contabilizan tokens de razonamiento dentro de la salida aunque no se muestren como texto. Si el servicio informa de tokens de entrada reutilizados desde caché, son una parte de la entrada, no una tercera cantidad que deba sumarse otra vez al total. Tarifas, modalidades y límites dependen del proveedor y del modelo.

Un millón de tokens es una medida de capacidad, no una cantidad fija de libros o archivos. Su equivalencia cambia con el idioma, el formato y el tokenizador. Una ventana grande puede admitir más información, pero no garantiza que cada detalle se utilice correctamente.

### Context Window

La **ventana de contexto** limita la información que el modelo puede procesar en una petición. Puede incluir instrucciones, mensajes, definiciones y resultados de herramientas, además de la salida que se está generando; la contabilidad exacta depende del modelo. El límite de tokens de salida es otra restricción y puede ser menor que la ventana total.

El **contexto activo** es la información disponible en una llamada concreta. El **historial guardado** puede contener mensajes que no se envían íntegros en esa llamada. La **memoria persistente** es información que una aplicación conserva y recupera entre tareas o sesiones, si dispone de esa función. Ninguna de las dos implica que el modelo vea siempre todo lo guardado.

Para continuar una conversación larga, el runtime puede seleccionar mensajes o **compactar** parte del historial en una representación más breve. Esa reducción puede perder detalles: conviene comprobar las instrucciones y decisiones relevantes. No todos los entornos compactan igual ni vuelven a cargar automáticamente los mismos archivos.

La **caché** reutiliza procesamiento de partes coincidentes de una entrada cuando el servicio lo permite. Puede reducir coste o latencia, pero no amplía por sí sola la ventana ni sustituye al historial o a la memoria. En una sesión larga, limitar resultados demasiado extensos y recuperar solo la información pertinente ayuda a reservar espacio para la tarea.

### Tool Calling

El **Tool Calling** permite que un modelo solicite una herramienta mediante su nombre y argumentos. El runtime recibe la solicitud, aplica sus reglas y, si procede, ejecuta la herramienta. Después incorpora el resultado o el error para que el modelo pueda continuar. Algunos servicios gestionan ciertas herramientas internamente; en otros, la aplicación ejecuta el código. El mecanismo exacto depende de la integración.

Por ejemplo, `buscar({ texto: "Tool Calling", ruta: "src/content" })` expresa qué se quiere buscar y dónde. La solicitud no demuestra que la búsqueda se haya ejecutado: el runtime puede exigir aprobación, rechazarla o devolver un error. Los permisos, las rutas accesibles y la supervisión dependen de la configuración.

Las herramientas pueden leer o modificar archivos, ejecutar comandos o acceder a servicios externos, entre otras funciones. [MCP](/articulos/mcp/) es una forma de conectar capacidades externas; usarlo no elimina la necesidad de controlar permisos y revisar resultados.

### Criterio de parada

El runtime puede detener la ejecución cuando el modelo devuelve una respuesta final, cuando una persona interrumpe el trabajo o cuando se alcanza un límite. Una respuesta final indica que esa ejecución terminó; por sí sola no prueba que se haya cumplido el objetivo.

Conviene comunicar el estado con precisión:

- **Éxito verificado:** se realizó el cambio y las comprobaciones pertinentes respaldan el resultado.
- **Aclaración necesaria:** falta información para decidir cómo continuar.
- **Acción denegada:** un permiso impidió completar el paso; se informa de lo que sí se pudo comprobar.
- **Interrupción:** la ejecución se detuvo antes de finalizar.
- **Presupuesto agotado:** se alcanzó un límite de tiempo, coste o iteraciones; el trabajo puede quedar incompleto.

Definir comprobaciones observables y límites de reintento ayuda a detectar ciclos sin progreso. Si vuelve el mismo error, repetir la acción sin información nueva puede no aportar nada: corresponde cambiar de estrategia o pedir ayuda. Para el enlace del ejemplo, la condición de éxito incluye que el destino exista **y** que corresponda al término.

## Diferencias frente al artículo actual

- Sustituye la definición universal de turno y los cuatro turnos del ejemplo por términos separados y conteo dependiente del runtime.
- Corrige la afirmación de que lecturas y escrituras siguen siempre un orden fijo, y muestra quién solicita, autoriza y ejecuta.
- Sustituye equivalencias numéricas generales para español, novelas y archivos por una referencia acotada y la necesidad de medir.
- Distingue contexto activo, historial, memoria, compactación y caché; elimina la promesa de recarga automática de instrucciones.
- Distingue ventana y límite de salida, y aclara que los tokens de razonamiento o de entrada reutilizada no deben duplicarse al contabilizar.
- Añade el caso ficticio aprobado, con fallo, estrategia alternativa, permisos y verificación semántica. La fase 3 desarrollará el caso en el conjunto de artículos.
- Sustituye la idea de que una respuesta final significa éxito por resultados de terminación diferenciados.

## Recursos visuales y alcance

Los cinco componentes actuales se mantienen en el artículo publicado hasta aprobar la aplicación. `LoopDiagram` y `TurnTrace` muestran una secuencia anterior y `TokenScale` contiene equivalencias que deben revisarse junto con `TokenChips` y `ContextMeter`. Antes de aplicar este borrador habrá que comprobar sus textos y ajustar los que contradigan la nueva explicación; su rediseño e interacción conjunta siguen en fase 4.

## Fuentes consultadas

- [Ciclo de un agente, documentación de Agent SDK](https://code.claude.com/docs/en/agent-sdk/agent-loop): secuencia, herramientas y límites; los detalles específicos de ese SDK no se generalizan.
- [Function calling, OpenAI](https://developers.openai.com/api/docs/guides/function-calling): solicitud, ejecución por la aplicación y devolución del resultado; también describe variantes de integración.
- [Estado de conversación, OpenAI](https://developers.openai.com/api/docs/guides/conversation-state): gestión del historial, ventana y compactación.
- [Prompt caching, OpenAI](https://developers.openai.com/api/docs/guides/prompt-caching): reutilización de entrada y condiciones de caché.
- [Modelos de razonamiento, OpenAI](https://developers.openai.com/api/docs/guides/reasoning): tokens de razonamiento y su relación con la salida en esa API.
- [Tokenizador, OpenAI](https://platform.openai.com/tokenizer): estimación aproximada en inglés y variabilidad del recuento.

Las fuentes describen implementaciones concretas; el borrador solo generaliza el patrón cuando lo indica como posibilidad y no como comportamiento universal.
