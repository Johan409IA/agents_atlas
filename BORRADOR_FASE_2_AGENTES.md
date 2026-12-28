# Propuesta editorial · Agentes de IA

Estado: **borrador para aprobación**. Este texto sustituiría el cuerpo de `ai-agents.mdx` en un paso posterior. El caso del enlace es ficticio y se desarrolla en una copia de prueba. Los encabezados existentes se conservan para mantener sus anclas.

## Qué es un agente de IA

Imagina que el enlace de un término del glosario abre una sección que explica otro concepto. Puedes pedir una explicación del problema o encargar a un agente que lo investigue. Para investigarlo, el agente podría leer los archivos, localizar de dónde sale el enlace y proponer una corrección. Según los permisos concedidos, también podría editar una copia de prueba y comprobar el resultado.

Un **agente de IA** es un sistema que utiliza un modelo y herramientas para avanzar hacia un objetivo. Puede elegir sus siguientes pasos a partir de la información que encuentra, dentro de los límites establecidos por quienes lo desarrollan y lo usan. El resultado no está garantizado: puede equivocarse, detenerse, necesitar más información o pedir aprobación.

Un modelo puede procesar texto y, según sus capacidades, otros formatos como imágenes o audio. Esa capacidad multimodal no determina por sí sola si un sistema es un agente. Lo que aquí nos interesa es cómo el sistema toma decisiones y utiliza las herramientas disponibles para una tarea.

## Agente vs. chatbot

Para ver las diferencias, partamos de la misma petición: «El enlace de Tool Calling abre la sección de tokens. Ayúdame a corregirlo». Las siguientes descripciones son ejemplos; los productos reales pueden combinar estas funciones.

- **Modelo de lenguaje:** genera una respuesta a partir de las instrucciones y del contexto que recibe. Por sí solo no abre archivos ni modifica el proyecto.
- **Interfaz de chat:** presenta la conversación y envía mensajes al modelo. Puede incorporar herramientas, pero consultar un archivo o buscar datos externos no convierte por sí solo toda interacción en un proceso autónomo.
- **Asistente:** ayuda a investigar y puede proponer una corrección o usar herramientas con la persona. La aplicación y sus permisos determinan qué hace y cuándo pide autorización.
- **Workflow fijo:** sigue pasos definidos de antemano. Por ejemplo, un programa comprueba que los destinos del glosario existan y muestra los que faltan. Si una ancla existe pero lleva a la sección equivocada, esa comprobación por sí sola puede no detectar el error.
- **Agente:** puede inspeccionar el término y el contenido de las secciones, decidir qué archivos revisar y adaptar su siguiente paso al resultado. Dentro de los permisos concedidos, puede proponer o aplicar una corrección y después comprobarla.

La diferencia práctica está en qué decisiones están previstas en el programa y cuáles se toman durante la ejecución. Una búsqueda externa también puede formar parte de un workflow fijo. En ambos casos, la aplicación controla el acceso a las herramientas y puede pedir aprobación antes de una acción.

**Visual existente:** `AutonomySpectrum`. Revisar sus etiquetas antes de incorporar este borrador: debe presentar el espectro como una ayuda didáctica, sin afirmar que todo chatbot carece de herramientas o que un agente siempre termina la tarea.

## Componentes básicos

Un agente combina varias piezas. Su organización cambia según la aplicación, pero estas ayudan a entender el recorrido de una petición. La repetición entre decisión, acción y resultado se explica en [Agent Loop](/articulos/agent-loop/).

**Visual existente:** `AgentComponents`. Comprobar que sus etiquetas y explicaciones coincidan con esta sección antes de publicar los cambios.

### Modelo

El **modelo de lenguaje** recibe instrucciones y contexto, genera respuestas y puede proponer llamadas a herramientas. Su respuesta puede ser incorrecta; el entorno y las comprobaciones ayudan a detectar y limitar esos errores.

Además del modelo, intervienen otras piezas:

- **Instrucciones y objetivo:** describen qué se necesita y qué límites debe respetar el agente. En el ejemplo, el objetivo es corregir el enlace sin cambiar términos que funcionan.
- **Herramientas y entorno:** permiten consultar archivos, ejecutar comandos o proponer cambios. El modelo solicita una acción; la aplicación que lo ejecuta comprueba los permisos y devuelve el resultado.
- **Contexto:** reúne la información disponible para una petición, como la conversación y los resultados de herramientas. Su capacidad es limitada; la [ventana de contexto](/articulos/agent-loop/#context-window) explica ese límite.
- **Memoria, cuando existe:** algunos sistemas guardan información para usarla más adelante. Guardar un dato o incluirlo en el contexto no significa que el modelo se haya entrenado de nuevo ni que vaya a recordarlo en todas las sesiones.
- **Planificación y revisión:** el agente puede organizar pasos y ajustar su estrategia al observar resultados. Una tarea sencilla puede resolverse sin un plan explícito; en cualquier caso conviene comprobar el resultado.

Un agente de programación trabaja con herramientas que pueden leer archivos, modificarlos o ejecutar comandos en un entorno. Sus capacidades concretas dependen de la aplicación, la configuración y los permisos. Una instrucción escrita ayuda a orientar el trabajo, pero no sustituye una restricción de acceso aplicada por el entorno.

## Cuándo usar un agente

Un agente puede resultar útil cuando no conoces de antemano todos los pasos y necesitas decidir qué hacer según lo que encuentres. En el ejemplo del glosario, podría localizar el origen del enlace, comparar el término con la sección de destino y revisar una corrección.

Para una pregunta que solo requiere una explicación, puede bastar una respuesta del modelo. Para comprobar de forma repetida si cada ancla existe, un programa con pasos definidos puede ser más sencillo y previsible. La elección depende de la tarea, del coste y de la supervisión disponible.

## Límites y riesgos

Un agente puede interpretar mal una petición, elegir una sección incorrecta o afirmar que resolvió el problema sin haberlo comprobado. También puede consumir tiempo y recursos en intentos que no avanzan. Limitar los pasos y revisar las pruebas ayuda a detectar esos casos; no elimina todos los errores.

El acceso a archivos y servicios introduce riesgos de privacidad y cambios no deseados. Conviene conceder solo los permisos necesarios, revisar qué información recibe el agente y definir qué acciones necesitan aprobación. Por ejemplo, puede ser razonable permitir la lectura del proyecto, revisar una edición propuesta y pedir confirmación antes de publicarla.

Antes de dar la tarea por terminada, una persona puede revisar la diferencia, comprobar que «Tool Calling» lleva a su sección y verificar que los demás enlaces relevantes siguen funcionando. Las instrucciones, los permisos y las pruebas que sostienen ese trabajo forman parte del entorno tratado en [Harness Engineering](/articulos/harness-engineering/).

## Fuentes propuestas

- [Anthropic, Building effective agents](https://www.anthropic.com/research/building-effective-agents), 19 de diciembre de 2024: distinción entre workflows con rutas predefinidas y sistemas donde el modelo dirige pasos y herramientas; recomienda empezar con la solución más sencilla que cubra la tarea. Es una distinción útil para el artículo, no una clasificación universal de productos.
- [IBM, What are AI agents?](https://www.ibm.com/think/topics/ai-agents), actualizado el 23 de noviembre de 2026: objetivos, herramientas, decisiones y límites de agentes de IA.
- [Google Cloud, What is an AI agent?](https://cloud.google.com/discover/what-are-ai-agents), actualizado el 21 de diciembre de 2026: definición general y capacidades posibles. El borrador trata memoria y multimodalidad como capacidades que dependen del sistema.

## Frontmatter y diferencias relevantes

- Mantener título, categoría, nivel, artículos relacionados, palabras clave y los tres términos actuales. Revisar `lastReviewed` cuando se aplique y compruebe el texto.
- Propuesta para **Agente de IA**: «Sistema que usa un modelo y herramientas para avanzar hacia un objetivo y adaptar sus acciones a los resultados, dentro de límites establecidos».
- Propuesta para **Chatbot**: «Sistema que permite interactuar mediante una conversación; sus capacidades dependen de la aplicación y las herramientas que tenga disponibles».
- Propuesta para **Modelo de lenguaje (LLM)**: «Modelo que procesa y genera lenguaje a partir de las instrucciones y el contexto que recibe».
- Mantener los `sectionId` actuales: `que-es-un-agente-de-ia`, `agente-vs-chatbot` y `modelo`. No se cambia el glosario hasta que se apruebe y aplique el artículo.
- El caso es ilustrativo; no se ha provocado ni corregido un fallo real. La comprobación semántica de un destino requiere revisar el contenido, además de verificar que existe el ID.
- `AutonomySpectrum` afirma que a más autonomía hay más memoria y planificación. Al aplicar el artículo, ajustar su texto para presentar ejemplos de sistemas y señalar que herramientas y grado de autonomía dependen de la configuración.
- `AgentComponents` presenta memoria y perfil como piezas obligatorias y dice que sin modelo no hay comprensión ni decisión. Al aplicar el artículo, ajustar sus etiquetas para mostrar modelo, herramientas, instrucciones y contexto, y aclarar que la memoria persistente es opcional. La revisión visual más amplia sigue en la fase 4.
