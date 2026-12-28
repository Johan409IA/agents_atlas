# Revisión propuesta: Hooks

**Estado:** borrador para aprobación. El artículo publicado, la portada y los artículos relacionados permanecen sin cambios en este paso. El ejemplo es una simulación de un entorno de prueba; no se ejecutó ningún hook ni se probó su configuración en los cuatro productos. Las fuentes de producto son documentación viva, consultada el 27 de diciembre de 2026.

## Metadatos y glosario propuestos

- **Título:** Hooks.
- **Descripción:** «Cómo responder a eventos del agente con automatizaciones y comprobaciones configuradas».
- **Categoría, nivel, artículos relacionados y palabras clave:** se conservan.
- **Hook:** «Mecanismo que ejecuta un manejador configurado cuando ocurre un evento compatible durante la ejecución del agente».
- **Event Trigger:** «Evento que puede activar un hook, sujeto a los filtros y a la configuración del entorno».
- **Validación determinista:** «Comprobación que produce el mismo resultado para las mismas entradas y condiciones de ejecución».

Se conservan los tres `sectionId` y el alias existentes. El borrador mantiene todos los encabezados publicados y las cuatro subsecciones de producto.

## Texto propuesto

### Qué son los Hooks

Un agente va a modificar un archivo del glosario. Antes de la edición, el entorno puede ejecutar una comprobación de la ruta; después, puede lanzar un formateador. Cada acción ocurre en un momento distinto y sirve para una decisión distinta.

Un **hook** conecta un evento del ciclo de ejecución con un **manejador** configurado: código o alguna otra acción admitida por el producto. Según el evento y la implementación, el manejador puede registrar información, añadir contexto, ejecutar una comprobación o devolver una decisión que el entorno interprete antes de continuar.

Un hook no es necesariamente una validación: también puede automatizar una tarea o producir un aviso. Su ejecución, los datos que recibe y el efecto de su respuesta dependen del producto, de la versión y de la configuración. Los permisos y controles del entorno siguen limitando las acciones del agente.

### Eventos y disparadores

Un **evento** es un punto del ciclo que la aplicación hace observable. Un **disparador** es ese evento cuando activa un hook configurado. Algunos ejemplos son:

- **Antes de usar una herramienta:** el entorno puede consultar un manejador antes de ejecutar una llamada compatible.
- **Después de una herramienta:** puede examinar el resultado o iniciar una tarea posterior, como formatear un archivo editado.
- **Al enviar una petición:** puede registrar o revisar los datos que el producto entregue para ese evento.
- **Al terminar un turno o una sesión:** puede ejecutar tareas de cierre o comprobación. El fin de un turno no equivale necesariamente al cierre de toda la sesión.

Los nombres y la disponibilidad de estos eventos varían. Un **filtro** o _matcher_, cuando existe, limita qué eventos activan el manejador; por ejemplo, puede seleccionar una herramienta concreta. Si una llamada no pasa por el evento vigilado o no coincide con el filtro, esa comprobación no la cubre.

### Flujo de ejecución

Una forma de seguir un hook es separar cinco piezas:

1. **Evento:** ocurre un punto del ciclo compatible con el producto.
2. **Filtro:** la configuración decide si ese evento corresponde al manejador.
3. **Manejador:** el entorno ejecuta el código o mecanismo configurado y le proporciona los datos que admite ese evento.
4. **Resultado:** el manejador termina, devuelve información o produce un error.
5. **Continuación:** el entorno interpreta ese resultado según las reglas del evento y sigue, detiene o modifica el flujo si esa implementación lo permite.

Algunas herramientas ejecutan un comando y le entregan datos por entrada estándar; otras ofrecen callbacks de un plugin o manejadores de otro tipo. Los campos, códigos de salida y decisiones admitidas no forman un contrato universal: consulta la documentación del producto y del evento antes de escribir una configuración.

Un manejador **síncrono** termina antes de que el flujo que lo espera continúe. Uno **asíncrono** puede dejar que el trabajo siga mientras realiza su tarea. Un resultado que llega después de que una acción comience no puede impedirla retroactivamente. Para una decisión previa, comprueba que el evento espere el resultado y que la implementación permita denegar esa acción.

También hay que decidir qué sucede si el manejador falla o agota el tiempo: según el producto, el evento y la configuración, la acción puede continuar o bloquearse. Un error no equivale a una denegación válida. Comprueba la política efectiva, los avisos y las rutas cubiertas antes de confiar en ella.

### Validación determinista

Una **validación determinista** produce el mismo resultado si recibe las mismas entradas bajo las mismas condiciones. Por ejemplo, una comprobación de rutas puede comparar un destino resuelto con un directorio permitido. Que esa comprobación se invoque mediante un hook no garantiza que cubra todas las herramientas, ni que sus entradas o el entorno sean siempre iguales.

Un manejador que consulta a un modelo puede aportar juicio sobre una situación, pero su resultado no es necesariamente determinista. La ejecución automática de un hook y la naturaleza determinista de la comprobación son propiedades distintas.

Una comprobación anterior a una acción puede rechazar una llamada **si** el evento la intercepta y el producto respeta esa decisión. Una comprobación posterior puede detectar o señalar un problema y pedir corrección, pero la acción original ya ocurrió. Para límites importantes, combina las validaciones adecuadas con permisos, aislamiento y supervisión; no uses un hook como única frontera de seguridad.

### Casos de uso

- **Antes de editar:** revisar si la ruta solicitada está dentro de la zona de trabajo autorizada.
- **Después de editar:** ejecutar un formateador sobre el archivo cambiado, si el producto proporciona el evento y los datos necesarios.
- **Durante el trabajo:** recoger una señal o aportar contexto para una tarea, dentro de los límites del evento.
- **Al terminar un turno:** ejecutar una comprobación y devolver observaciones si la implementación admite ese flujo.

Registra solo los datos necesarios. Los eventos y salidas pueden contener rutas, fragmentos de código o información sensible; revisa dónde se guardan, quién puede verlos y durante cuánto tiempo. Antes de instalar un hook externo, inspecciona su procedencia, el código que ejecuta, sus dependencias y los permisos que recibe.

### Ejemplo de un hook

**Simulación en una copia de prueba.** Una persona autoriza al agente a corregir la entrada de «Tool Calling» en `src/content/articles/agent-loop.mdx`. En esa copia, el destino apunta a `#tokens` y debería apuntar a `#tool-calling`. El ejemplo describe una política supuesta; no es una configuración lista para copiar ni una ejecución real.

La aplicación de prueba tiene un hook síncrono **antes de editar** que recibe la ruta de una herramienta de edición cubierta por el filtro. Su política permite editar archivos dentro de `src/content/articles/` en la copia de prueba. La ruta se interpreta y normaliza respecto a la raíz configurada antes de compararla; una implementación real debe contemplar rutas absolutas, `..`, enlaces simbólicos, diferencias de sistema operativo y acceso por otras herramientas. Los permisos del entorno son un control separado.

| Situación simulada                                                                                       | Resultado del manejador                        | Continuación en este entorno ficticio                                                                     |
| -------------------------------------------------------------------------------------------------------- | ---------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| La edición solicita `src/content/articles/agent-loop.mdx` y la persona ya concedió el permiso necesario. | La ruta coincide con el ámbito de la política. | La aplicación permite continuar con esa edición cubierta.                                                 |
| La edición solicita una ruta fuera de `src/content/articles/`.                                           | El manejador devuelve una denegación válida.   | La aplicación rechaza esa llamada antes de editar.                                                        |
| El manejador falla antes de emitir una decisión.                                                         | No hay decisión válida.                        | En este ejemplo se ha configurado bloquear ante el fallo; otro producto o configuración podría continuar. |

En el primer caso, después de la edición, un hook **posterior** puede ejecutar un formateador sobre el archivo cambiado. Si el formateador falla, el informe debe indicarlo: la edición ya ocurrió y el fallo no la deshace automáticamente. El agente aún debe comprobar que `#tool-calling` existe y que la sección corresponde al término; el formateo por sí solo no verifica esa relación.

Esta simulación presupone que las llamadas atraviesan los eventos configurados y que los filtros y la política de fallo funcionan como se indica. Para proteger el directorio fuera de la simulación también hacen falta permisos y aislamiento adecuados. Las rutas, eventos y contratos concretos deben probarse en el producto elegido.

### Aplicación en agentes concretos

Estas notas resumen la documentación consultada; los eventos, ámbitos, contratos y cobertura dependen de la versión y configuración. No se han probado ejemplos ejecutables para los cuatro productos en esta revisión.

#### Claude Code

Configura hooks en archivos de ajustes, incluidos ámbitos de usuario y proyecto. Ofrece eventos como `PreToolUse`, `PostToolUse`, `Stop` y `SessionEnd`, y admite distintos tipos de manejador según el evento y la versión. En versiones compatibles, `onFailure` puede configurar el efecto del fallo de ciertos manejadores; hay excepciones por evento y entorno. [Referencia de hooks](https://code.claude.com/docs/en/hooks).

#### Codex

Admite configuración en `hooks.json` o `config.toml`, con manejadores de comando o herramientas MCP en los ámbitos documentados. Los hooks no administrados requieren revisión y confianza. `PreToolUse` puede interceptar llamadas compatibles, pero hay rutas que no lo atraviesan: no es una frontera completa. [Hooks de Codex](https://learn.chatgpt.com/docs/hooks).

#### Command Code

Documenta manejadores de comando en `settings.json` y eventos como `PreToolUse`, `PostToolUse`, `Stop` y `SessionStart`. La interpretación del resultado depende del evento: por ejemplo, un bloqueo previo puede omitir una herramienta, mientras que después la herramienta ya se ejecutó. `Stop` corresponde al fin de turno descrito por ese producto. [Hooks de Command Code](https://commandcode.ai/docs/hooks).

#### OpenCode

En la API de plugins de servidor documentada para OpenCode V2, `execute.before` permite inspeccionar o sustituir entradas de herramientas y `execute.after` observar resultados o errores. El mecanismo usa callbacks de plugin, no el mismo contrato de un comando por entrada y salida estándar. La compatibilidad y el efecto concreto deben revisarse para la versión elegida. [API de plugins de servidor](https://opencode.ai/docs/build/plugins/server/).

## Diferencias respecto al artículo actual

1. Distingue evento, filtro, manejador, resultado y continuación; elimina la afirmación de que todos los productos usan el mismo JSON y contrato.
2. Separa fin de turno y cierre de sesión, y evita prometer que cada evento incluye el contexto o la transcripción completos.
3. Sustituye la afirmación de fallo abierto universal por una explicación condicionada al producto, evento y política, con un ejemplo de fallo que bloquea en un entorno ficticio.
4. Aclara que un hook puede automatizar sin ser determinista y que un manejador con modelo no garantiza resultados idénticos.
5. Sustituye la búsqueda textual de `rm -rf` por una comprobación ilustrativa de rutas antes de editar y un formateador posterior. Muestra permiso concedido, rechazo y fallo del manejador sin presentar pseudocódigo como configuración ejecutable.
6. Explica que los permisos y el aislamiento siguen siendo necesarios; un hook anterior cubre solo las rutas y herramientas que realmente intercepta.
7. Mantiene las cuatro subsecciones de producto y elimina afirmaciones absolutas sobre cobertura, número de eventos y tipos de manejador.

## Cambios relacionados propuestos

Estos cambios son parte de la propuesta; **no se han aplicado**. Mantienen el alcance de la revisión al corregir afirmaciones que contradicen el texto propuesto:

- **Portada**, `src/pages/index.astro`, descripción del mapa para Hooks: sustituir «Cuando el agente termina una acción, un Hook puede ejecutar una validación automática —formato, pruebas, revisión— antes de continuar. No depende del modelo: ocurre siempre.» por «Un hook puede activar una comprobación o una tarea automática en un evento compatible, antes o después de una acción.» Sustituir «Control determinista en puntos concretos de la ejecución.» por «Automatización y comprobaciones en eventos configurados.»
- **Subagents**, `src/content/articles/subagents.mdx`, sección «Coordinación»: sustituir «se bloquea con un hook o una regla ejecutable, porque una instrucción se la puede saltar y un hook, no» por «se limita con permisos y controles ejecutables; un hook puede añadir una comprobación en las acciones y eventos que cubra».
- **Harness Engineering**, `src/content/articles/harness-engineering.mdx`, sección «Límites»: sustituir «pueden validarse de forma determinista con Hooks, sin depender del criterio del modelo» por «pueden someterse a comprobaciones deterministas mediante hooks compatibles, junto con permisos y otros controles del entorno».
- **MCP:** el texto actual ya aclara que los hooks dependen del evento y no sustituyen permisos; no se propone modificación.

## Visual y fases posteriores

`HookGate` muestra `rm -rf`, un script y una respuesta JSON como si fueran un contrato común, y no representa el fallo del manejador. Al aplicar el texto aprobado habrá que ajustar el diagrama al ejemplo de rutas, distinguir permiso, rechazo y fallo configurado, y aclarar que es una simulación. La interacción opcional y la revisión visual conjunta permanecen en fase 4.

En fase 3 quedan pendientes configuraciones y pruebas reales en entornos de prueba para los cuatro productos, sus requisitos de terminal e intérprete —incluido Windows y PowerShell cuando corresponda— y al menos un caso de error por tema.

## Fuentes consultadas

- [Claude Code: referencia de hooks](https://code.claude.com/docs/en/hooks): eventos, manejadores, contratos y opciones de fallo; `onFailure` tiene requisitos de versión y excepciones.
- [Codex: hooks](https://learn.chatgpt.com/docs/hooks): configuración, confianza, decisiones y límites de cobertura de herramientas.
- [Command Code: hooks](https://commandcode.ai/docs/hooks): eventos, códigos de salida y diferencias entre `PreToolUse`, `PostToolUse` y `Stop`.
- [OpenCode: API de plugins de servidor](https://opencode.ai/docs/build/plugins/server/): callbacks de herramientas y API documentada de V2.

Las fuentes describen productos concretos; sus nombres de eventos y comportamientos no se convierten por ello en reglas universales. Los ejemplos de esta propuesta no han sido ejecutados en esos productos.
