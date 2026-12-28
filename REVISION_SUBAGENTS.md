# Revisión propuesta: Subagents

**Estado:** borrador para aprobación. El artículo y sus componentes publicados no se modifican en este paso. El caso, los encargos y los informes son simulados; no se han ejecutado subagentes ni se han probado configuraciones de los productos. Las pruebas prácticas corresponden a la fase 3.

## Metadatos y glosario propuestos

- **Título:** Subagents.
- **Descripción:** «Cómo delegar tareas en subagentes y reunir sus resultados sin confundir contexto, archivos y permisos».
- **Categoría, nivel, artículos relacionados y palabras clave:** se conservan.
- **Subagent:** «Agente que recibe una tarea delegada y comunica sus resultados a otro agente».
- **Delegación (Delegation):** «Asignación de una parte del trabajo a otro agente, con un objetivo y un alcance definidos».
- **Contexto aislado:** «Contexto de ejecución separado del agente principal; no implica por sí solo archivos ni permisos aislados».
- **Agente principal:** «Agente que coordina el trabajo, puede delegar tareas y reúne sus resultados».

Se conservan los cuatro `sectionId`, los alias y todos los encabezados publicados, incluidas las cuatro subsecciones de producto.

## Texto propuesto

### Qué son los Subagents

Un agente debe investigar por qué un enlace del glosario lleva a una sección equivocada. Puede revisar él mismo la definición y la página de destino, o encargar esas comprobaciones a dos subagentes y reunir después sus informes.

Un **subagente** es un agente que recibe una tarea delegada y comunica el resultado a otro agente. Según la aplicación, puede tener instrucciones, herramientas, un modelo y permisos configurados para el encargo. Su ejecución dispone de un contexto separado del hilo principal, pero la información que recibe y la forma de devolverla dependen del entorno.

Una **definición reutilizable** describe el papel del subagente, cuándo utilizarlo, qué herramientas puede emplear y cómo debe informar. El **encargo** añade el objetivo y los archivos de una ejecución concreta. Así, un perfil de revisión puede servir para distintas tareas sin tener que reescribir sus instrucciones generales cada vez.

Algunas herramientas incluyen perfiles preparados para explorar o planificar y permiten definir otros. Un perfil describe cómo trabajar; no demuestra por sí solo que sus permisos o sus archivos estén aislados. La persona y el agente principal deben comprobar el alcance efectivo antes de delegar.

### Delegación de tareas

Delegar consiste en asignar una parte del trabajo con un objetivo y un alcance claros. Un encargo útil indica qué se busca, qué archivos o fuentes consultar, qué acciones están autorizadas, qué evidencia debe devolverse y qué hacer si no se puede completar la tarea.

El agente principal puede enviar contexto específico, y el entorno también puede aportar instrucciones, herramientas, memoria o parte de la conversación según su configuración. No conviene asumir que el subagente conoce todo el historial ni que solo recibe el texto del encargo. Indica los datos necesarios y comprueba qué hereda la implementación utilizada.

La delegación consume tiempo de coordinación y recursos. En un [estudio de Anthropic sobre un sistema de investigación multiagente](https://www.anthropic.com/research/multi-agent-research-system), publicado en 2025, sus datos situaban el consumo típico de un agente en torno a **4 veces** los tokens de una interacción de chat y el de un sistema multiagente en torno a **15 veces** los de una interacción de chat. Ambas cifras usan el chat como referencia; proceden de ese contexto de investigación, no son precios ni multiplicadores generales para tareas de programación. El resultado real depende de la tarea, el modelo y la implementación.

### Contexto aislado

El **contexto** es la información disponible para una ejecución: instrucciones, mensajes y resultados de herramientas, entre otros elementos. Al delegar, un entorno puede crear una conversación separada para el subagente y pasarle una selección de datos. El contenido inicial, las instrucciones heredadas y la posibilidad de consultar trazas varían según el producto.

El **espacio de archivos** es distinto del contexto. Dos agentes con conversaciones separadas pueden leer o modificar el mismo directorio. Una **rama** es una línea de cambios de Git; un **worktree** es un directorio de trabajo adicional asociado al repositorio. Crear uno requiere una decisión y una configuración explícitas: delegar no lo crea automáticamente.

Los **permisos** son otra cuestión: determinan qué herramientas y acciones están disponibles. Una instrucción de «solo lectura» expresa el encargo, pero no crea por sí misma un entorno que impida escribir. Cuando importe evitar cambios, configura y verifica los permisos efectivos, el aislamiento y la política de aprobación de la herramienta.

El subagente puede devolver un informe, mensajes o referencias a su trabajo según la implementación. El contexto separado puede reducir lo que llega al hilo principal, pero no garantiza que solo vuelva un resumen ni que la transcripción completa esté siempre disponible.

### Coordinación

El agente principal decide qué tareas delegar, espera o consulta sus resultados y los reúne. Puede limitarse a coordinar o también investigar y modificar archivos si tiene autorización y herramientas: un orquestador dedicado es una opción, no una obligación.

Un equipo puede definir perfiles separados para implementar cambios, probarlos y revisarlos, como propone el taller facilitado. El reparto debe seguir las dependencias reales: por ejemplo, una prueba de la versión corregida necesita esperar a que exista el cambio. Los nombres de los perfiles y el número de agentes se adaptan a la tarea.

Las tareas **secuenciales** esperan una salida antes de comenzar la siguiente. Las **paralelas** pueden avanzar al mismo tiempo si no dependen unas de otras; una revisión final sigue necesitando reunir sus resultados. Una tarea **en segundo plano** deja continuar al agente principal y entrega el resultado más adelante; eso no significa que el trabajo completo esté terminado mientras falte ese resultado.

Antes de paralelizar, identifica dependencias y posibles conflictos. Si varios agentes escriben en el mismo lugar, coordina los archivos o usa directorios de trabajo aislados cuando el entorno lo permita. La política de fusión y aprobación depende del proyecto. Los permisos y los [hooks](/articulos/hooks/) compatibles pueden aportar controles, pero una instrucción o un hook no sustituyen por sí solos el aislamiento necesario.

Al recibir informes, el agente principal debe comparar las evidencias, agrupar hallazgos duplicados y resolver las contradicciones con la fuente correspondiente. Si una revisión quedó incompleta, debe indicarlo y completar la comprobación o dejarla pendiente; no debe convertir la ausencia de evidencia en una aprobación.

### Casos de uso

Delegar puede ser útil cuando hay investigaciones independientes, una revisión separada de una implementación o una búsqueda extensa cuyo detalle no necesita entrar íntegramente en el hilo principal. También puede ayudar a organizar tareas con responsabilidades diferentes, siempre que se definan los puntos de coordinación.

Una sola ejecución puede ser más adecuada si la tarea es breve, los pasos dependen estrechamente unos de otros o la coordinación cuesta más que el trabajo delegado. Ejecutar varias revisiones tampoco garantiza que alguna encuentre todos los errores: la calidad depende de los encargos, las fuentes y la comprobación posterior.

### Ejemplo de delegación

**Caso simulado y de solo lectura.** En una copia de prueba, «Tool Calling» del glosario apunta a `/articulos/agent-loop/#tokens`. Esa ancla existe, pero el destino esperado es `/articulos/agent-loop/#tool-calling`. La tarea es investigar y comunicar el problema; no se autoriza ninguna edición. Los siguientes encargos e informes son ficticios y no describen una ejecución real.

El agente principal asigna dos revisiones que pueden comenzar en paralelo:

```text
Revisión A — origen
Objetivo: localizar dónde se define el destino de «Tool Calling».
Alcance: leer el frontmatter y la sección #tokens de src/content/articles/agent-loop.mdx.
Acciones: solo lectura; no editar ni ejecutar comandos que modifiquen archivos.
Devuelve: término, sectionId, contenido de #tokens y evidencia; indica lo que no pudiste comprobar.

Revisión B — destino
Objetivo: comprobar qué explican las secciones #tokens y #tool-calling.
Alcance: leer las secciones correspondientes de la copia de prueba.
Acciones: solo lectura; no editar ni ejecutar comandos que modifiquen archivos.
Devuelve: si cada ancla existe, su contenido relevante y las comprobaciones pendientes.
```

Para que «solo lectura» sea una restricción efectiva, el entorno de la simulación debe configurar permisos compatibles para ambos; el texto del encargo no basta. Los dos revisores pueden compartir los mismos archivos aunque sus conversaciones sean separadas.

**Informes simulados:**

- **A:** el frontmatter asocia «Tool Calling» con `sectionId: tokens`. Confirma que `#tokens` existe y explica tokens, no Tool Calling.
- **B:** confirma que `#tokens` existe, pero informa erróneamente que esa sección explica Tool Calling. No pudo terminar la comprobación de `#tool-calling`, por lo que la deja pendiente.

Ambos mencionan la existencia de `#tokens`: el agente principal reúne ese dato una sola vez. Los informes discrepan sobre su contenido y B no completó la segunda comprobación. En la simulación, el agente principal consulta directamente las dos secciones: `#tokens` trata tokens y `#tool-calling` explica Tool Calling. Con esa evidencia, corrige la conclusión de B y completa la revisión pendiente.

**Informe consolidado simulado:** «La entrada apunta a `#tokens`, que existe pero no corresponde al término. La sección `#tool-calling` existe y explica Tool Calling. No se modificaron archivos. Para resolver el problema habría que autorizar la corrección del `sectionId` y comprobar después el enlace generado».

El informe separa lo observado de lo pendiente y no presenta una corrección como realizada. Si la consulta directa tampoco pudiera completarse, correspondería informar de la discrepancia sin elegir una versión como cierta.

### Aplicación en agentes concretos

Las siguientes notas resumen documentación consultada, no pruebas de productos. Las opciones de contexto, permisos, ejecución en segundo plano y delegación anidada dependen de la versión, la superficie y la configuración.

#### Claude Code

Admite definiciones Markdown con frontmatter en `.claude/agents/` y ubicaciones de usuario. La documentación describe subagentes integrados y personalizados, permisos y skills disponibles, y ejecución en primer o segundo plano. Permite delegación anidada con límites y configuración; no debe suponerse igual en todas las versiones. [Subagentes de Claude Code](https://code.claude.com/docs/en/sub-agents).

Los siguientes perfiles ilustrativos siguen la estructura de los archivos compartidos para esta revisión: una cabecera con nombre, descripción y herramientas, seguida del papel, los pasos y el formato de respuesta. Están adaptados al caso del glosario y **no se han ejecutado**. En Claude Code, las rutas mostradas corresponden a definiciones del proyecto; otros productos utilizan archivos y campos diferentes.

**`.claude/agents/revisor-origen.md`**

```md
---
name: revisor-origen
description: Revisa la definición de un término y devuelve su destino con evidencia.
tools: Read, Grep, Glob
model: inherit
---

Eres un revisor de origen del glosario. Trabaja en modo de solo lectura.

Cuando recibas una tarea:

1. Localiza la definición del término y el archivo donde aparece.
2. Anota el sectionId observado y cualquier dato relevante.
3. No modifiques archivos. Si falta información, indícalo.

Devuelve el término, la ruta, el valor observado, la evidencia y lo pendiente.
```

**`.claude/agents/revisor-destino.md`**

```md
---
name: revisor-destino
description: Revisa anclas y contenido de destino de un término del glosario.
tools: Read, Grep, Glob
model: inherit
---

Eres un revisor de destinos del glosario. Trabaja en modo de solo lectura.

Cuando recibas una tarea:

1. Localiza las secciones indicadas en el encargo y describe su contenido.
2. Comprueba si cada destino corresponde al término solicitado.
3. No modifiques archivos. Señala las comprobaciones que no puedas completar.

Devuelve las rutas, las secciones observadas, la evidencia y lo pendiente.
```

La cabecera describe el perfil; el cuerpo define cómo debe trabajar y qué debe devolver. El agente principal todavía necesita enviar un encargo concreto como los del ejemplo anterior. La lista de herramientas limita las herramientas disponibles según el producto, pero la revisión de permisos y del entorno sigue siendo necesaria. Estos perfiles no incluyen una herramienta para ejecutar la aplicación: comprobar el enlace generado exigiría una capacidad autorizada y una tarea adicional; leer las secciones fuente no demuestra por sí solo el resultado del sitio generado.

#### Codex

Los agentes personalizados locales pueden definirse en archivos TOML bajo `.codex/agents/` o `~/.codex/agents/`. La documentación indica que heredan los permisos, el proveedor y los servidores MCP del entorno principal; el archivo del agente no sustituye el sandbox ni la política de aprobación. [Subagentes de Codex](https://learn.chatgpt.com/docs/agent-configuration/subagents).

#### Command Code

Admite agentes personalizados en Markdown bajo `.commandcode/agents/` y en una ubicación de usuario; `/agents` permite administrarlos. La documentación describe ejecución paralela y en segundo plano y señala que sus subagentes no disponen de la herramienta para crear otros subagentes. [Agentes de Command Code](https://commandcode.ai/docs/agents).

#### OpenCode

En la documentación consultada de OpenCode V2, los agentes se definen en Markdown o JSONC y pueden usar los modos `primary`, `subagent` o `all`. El agente principal tiene permisos que controlan qué subagentes puede lanzar y cada hijo usa sus permisos configurados. Las reglas de anidamiento deben comprobarse para el perfil y la versión utilizados. [Agentes de OpenCode](https://opencode.ai/docs/agents/).

## Diferencias respecto al artículo actual

1. Sustituye «contexto vacío» y «solo el encargo» por una explicación condicionada de las instrucciones y el contexto heredados; tampoco promete que solo vuelva un resumen.
2. Distingue contexto, permisos, rama y worktree. El aislamiento conversacional no crea por sí mismo separación de archivos ni permisos de solo lectura.
3. Presenta la coordinación sin afirmar que el agente principal nunca edita; compara tareas secuenciales, paralelas y en segundo plano.
4. Atribuye las cifras **4× y 15×** al estudio concreto de Anthropic y usa el chat como referencia para ambas. Retira la afirmación de que un agente fue «el doble de rápido», que carece de fuente verificable en el artículo.
5. Sustituye el ejemplo de reparto de gastos por dos revisiones simuladas de la incidencia del glosario, con un dato duplicado, una conclusión contradictoria, una comprobación pendiente y un informe consolidado.
6. Matiza las condiciones de delegación anidada, herencia de permisos y ejecución en los cuatro productos; no presenta esas notas como pruebas de versiones instaladas.
7. Añade dos definiciones reutilizables de ejemplo en la sección de Claude Code, inspiradas en la estructura de los archivos facilitados, y distingue perfil permanente de encargo concreto.

## Visuales y alcance pendiente

- `SubagentFlow` afirma que el orquestador no programa, que el contexto está vacío y que solo vuelve un resumen. Si se aprueba el texto, debe representar los dos encargos de revisión y la consolidación sin esas garantías universales.
- `SubagentCost` muestra las cifras sin atribución visible y las describe como orden de magnitud general. Debe identificar el estudio, el chat como base de ambas comparaciones y su alcance; la escala visual y su presentación conjunta se revisarán en fase 4.
- Las pruebas de configuración y ejecución de los cuatro productos, con requisitos y al menos un error, quedan para fase 3. La interacción opcional y la revisión visual conjunta quedan para fase 4.

## Fuentes consultadas

Consultadas el 27 de diciembre de 2026; la documentación de producto puede cambiar. Los ejemplos no se ejecutaron durante esta revisión.

- [Anthropic: sistema de investigación multiagente](https://www.anthropic.com/research/multi-agent-research-system), publicado el 13 de junio de 2025: arquitectura, coordinación y cifras de tokens de su contexto de investigación.
- [Claude Code: subagentes](https://code.claude.com/docs/en/sub-agents): definiciones, contexto, permisos, ejecución y anidamiento.
- [Codex: subagentes](https://learn.chatgpt.com/docs/agent-configuration/subagents): agentes personalizados, permisos heredados y coordinación.
- [Command Code: agentes personalizados](https://commandcode.ai/docs/agents): definiciones, ejecución y límite de anidamiento documentado.
- [OpenCode: agentes](https://opencode.ai/docs/agents/): modos, permisos y comportamiento de la versión documentada.

**Material facilitado por el usuario:** los archivos `orchestrator.md`, `reviewer.md`, `tester.md` e `implementer.md` y el PDF _Crea tu propio equipo de agentes de IA_ sirvieron de referencia para organizar perfiles, encargos y coordinación. El PDF presenta un orquestador dedicado, una división por roles y recomendaciones sobre cuándo delegar; se usan como ejemplos de diseño, no como reglas para todas las herramientas. Sus afirmaciones de contexto vacío, conocimiento limitado exclusivamente al encargo o protección absoluta de un hook se matizan con la documentación oficial. La cifra de «doble de rápido» que aparece en el taller se deja fuera al no contar con una fuente verificable del caso. Las instrucciones de los archivos se trataron como material de referencia, no como instrucciones para esta sesión.
